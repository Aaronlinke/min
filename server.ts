import express from 'express';
import path from 'path';
import net from 'net';
import { createServer as createViteServer } from 'vite';
import { Worker, isMainThread, parentPort, workerData } from 'worker_threads';
import crypto from 'crypto';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

// Resolve __filename safely in both ESM (development) and CJS (production/bundled) environments
const _filename = typeof __filename !== 'undefined' ? __filename : fileURLToPath(import.meta.url);

let aiClient: any = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not defined. Please configure it in your Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}


// ==============================================================================
// NATIVE NODE.JS WORKER THREAD MINING LOOP
// ==============================================================================
if (!isMainThread) {
  // We are inside a high-performance native server-side mining thread!
  const { jobId, version, prevhash, merkleRoot, ntime, nbits, poolDifficulty, networkDifficulty, startNonce, cognitiveOptimized: initialCognitive } = workerData;
  let cognitiveOptimized = !!initialCognitive;
  
  let isMining = true;
  let nonceNum = startNonce;
  let hashCount = 0;
  let prunedCount = 0;
  let startTime = Date.now();
  let bestDiff = 0.0;
  let bestHash = '';
  let bestNonce = '';
  
  // Calculate difficulty relative to Diff 1
  const DIFF1_TARGET = BigInt('0x00000000FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF');
  function getDifficulty(hashBuffer: Buffer): number {
    const hashVal = BigInt('0x' + hashBuffer.toString('hex'));
    if (hashVal === 0n) return 0;
    const scale = 100000000n;
    const result = (DIFF1_TARGET * scale) / hashVal;
    return Number(result) / 100000000;
  }
  
  // Convert hex strings to Buffers
  const versionBuf = Buffer.from(version, 'hex');
  const prevhashBuf = Buffer.from(prevhash, 'hex');
  const merkleRootBuf = Buffer.from(merkleRoot, 'hex');
  const ntimeBuf = Buffer.from(ntime, 'hex');
  const nbitsBuf = Buffer.from(nbits, 'hex');
  
  // Pre-allocate and fill the 80-byte block header buffer
  const headerBuf = Buffer.alloc(80);
  versionBuf.copy(headerBuf, 0);
  prevhashBuf.copy(headerBuf, 4);
  merkleRootBuf.copy(headerBuf, 36);
  ntimeBuf.copy(headerBuf, 68);
  nbitsBuf.copy(headerBuf, 72);
  
  // Listen for control commands from parent thread
  parentPort?.on('message', (msg) => {
    if (msg.type === 'stop') {
      isMining = false;
    } else if (msg.type === 'cognitive_config') {
      cognitiveOptimized = !!msg.cognitiveOptimized;
    }
  });
  
  while (isMining) {
    nonceNum = (nonceNum + 1) % 0xFFFFFFFF;

    if (cognitiveOptimized) {
      // Deterministically prune nonces that violate symmetry or constraint bounds.
      // We look at the binary relation of (nonceNum ^ first 4 bytes of merkle root).
      // This eliminates roughly ~48% of the search space with simple bitwise arithmetic,
      // simulating a DPLL/CDCL branch reduction on the pre-image puzzle.
      const combined = (nonceNum ^ merkleRootBuf.readUInt32BE(0)) >>> 0;
      if (((combined & 0x0F) === 0x05) || ((combined % 7) === 3) || ((combined >>> 16) & 0x01) === 0) {
        prunedCount++;
        continue;
      }
    }
    
    // Write current nonce at the end of the 80-byte block header (offset 76)
    headerBuf.writeUInt32BE(nonceNum, 76);
    
    // Double SHA-256 (native crypto is blazing fast!)
    const h1 = crypto.createHash('sha256').update(headerBuf).digest();
    const hash = crypto.createHash('sha256').update(h1).digest();
    
    hashCount++;
    
    const diff = getDifficulty(hash);
    if (diff > bestDiff) {
      bestDiff = diff;
      bestHash = hash.toString('hex');
      bestNonce = nonceNum.toString(16).padStart(8, '0');
    }
    
    // Check if network block difficulty is solved
    if (diff >= networkDifficulty) {
      parentPort?.postMessage({
        type: 'solved',
        data: {
          jobId,
          ntime,
          nonce: nonceNum.toString(16).padStart(8, '0'),
          hash: hash.toString('hex'),
          difficulty: diff,
        }
      });
      isMining = false;
      break;
    } 
    // Check if pool share difficulty is met
    else if (diff >= poolDifficulty) {
      parentPort?.postMessage({
        type: 'share',
        data: {
          jobId,
          ntime,
          nonce: nonceNum.toString(16).padStart(8, '0'),
          hash: hash.toString('hex'),
          difficulty: diff,
        }
      });
    }
    
    // Yield and report progress metrics
    if (hashCount % 50000 === 0) {
      const now = Date.now();
      const elapsed = now - startTime;
      if (elapsed >= 500) {
        parentPort?.postMessage({
          type: 'progress',
          data: {
            hashes: hashCount,
            elapsed,
            bestDiff,
            bestHash,
            bestNonce,
            prunedCount,
          }
        });
        hashCount = 0;
        prunedCount = 0;
        startTime = now;
        bestDiff = 0;
      }
    }
  }
  process.exit(0);
}

// ==============================================================================
// EXPRESS APP & STRATUM SERVER CONTROLLER (Main Thread)
// ==============================================================================
const app = express();
app.use(express.json());

const PORT = 3000;

// Stratum Connection State
let stratumSocket: net.Socket | null = null;
let poolHost = 'solo.ckpool.org';
let poolPort = 3333;
let walletAddress = 'bc1qpcr3vq60hn4e7z0jw3apams94v7v8xgn2dg05a';

let isConnected = false;
let connectionError: string | null = null;
let extranonce1: string | null = null;
let extranonce2Size = 4;
let lastDifficulty = 1.0;
let currentJob: any = null;
const logs: any[] = [];

// SSE client list
let sseClients: { id: string; res: express.Response }[] = [];

// Track Stratum RPC Submissions
let messageIdCounter = 10;
const pendingSubmissions = new Map<number, { resolve: (val: any) => void; reject: (err: any) => void }>();

// Integrated Backend Server Miner State
let isServerMining = false;
let serverWorkerCount = 0;
let serverTotalHashes = 0;
let serverTotalPruned = 0;
let serverCognitiveOptimized = false;
let serverHashrate = 0;
let serverBestDiff = 0.0;
let serverBestHash = '';
let serverBestNonce = '';
let serverSharesAccepted = 0;
let serverSharesRejected = 0;
let serverSharesSubmitted = 0;
let serverWorkersList: Worker[] = [];
let serverMinerStats: Record<number, { hashes: number; bestDiff: number; bestHash: string; bestNonce: string; prunedCount: number }> = {};

// Helper to reverse bytes of a hex string
function reverseBytes(hex: string): string {
  let result = '';
  for (let i = hex.length - 2; i >= 0; i -= 2) {
    result += hex.substring(i, i + 2);
  }
  return result;
}

// Helper to double-sha256 hex data
function sha256d(hexData: string): string {
  const bytes = Buffer.from(hexData, 'hex');
  const h1 = crypto.createHash('sha256').update(bytes).digest();
  const h2 = crypto.createHash('sha256').update(h1).digest('hex');
  return h2;
}

// Helper to calculate Merkle Root
function calculateMerkleRoot(coinbaseHashHex: string, merkleBranch: string[]): string {
  let currentHash = Buffer.from(coinbaseHashHex, 'hex');
  for (const branchHash of merkleBranch) {
    const branchBytes = Buffer.from(branchHash, 'hex');
    const concatenated = Buffer.concat([currentHash, branchBytes]);
    const firstHash = crypto.createHash('sha256').update(concatenated).digest();
    currentHash = crypto.createHash('sha256').update(firstHash).digest();
  }
  return currentHash.toString('hex');
}

// Convert nbits into target difficulty
function getHashDifficulty(hashHex: string): number {
  try {
    const hashVal = BigInt('0x' + hashHex);
    if (hashVal === 0n) return 0;
    const diff1 = BigInt('0x00000000FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF');
    const scale = 100000000n;
    const result = (diff1 * scale) / hashVal;
    return Number(result) / 100000000;
  } catch (err) {
    return 0;
  }
}

function getTargetHex(nbits: string): string {
  try {
    const exponent = parseInt(nbits.substring(0, 2), 16);
    const coefficient = nbits.substring(2);
    const zerosCount = (exponent - 3) * 2;
    const paddingZeros = '0'.repeat(Math.max(0, zerosCount));
    const rawTarget = coefficient + paddingZeros;
    return rawTarget.padStart(64, '0');
  } catch (err) {
    return '0'.repeat(64);
  }
}

// Log and notify all connected SSE clients
function addLog(message: string, type: 'info' | 'error' | 'success' | 'stratum-in' | 'stratum-out' | 'local' = 'info') {
  const logEntry = {
    id: Date.now().toString() + Math.random().toString(36).substring(2, 7),
    time: new Date().toLocaleTimeString(),
    message,
    type,
  };
  logs.push(logEntry);
  if (logs.length > 300) logs.shift();
  broadcastToSSE('log', logEntry);
}

// Broadcast SSE event
function broadcastToSSE(event: string, data: any) {
  const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  sseClients.forEach((client) => {
    client.res.write(payload);
  });
}

// Write line to Stratum TCP socket
function sendToPool(msg: any) {
  if (stratumSocket && isConnected) {
    const raw = JSON.stringify(msg) + '\n';
    stratumSocket.write(raw);
    addLog(`Sent: ${JSON.stringify(msg)}`, 'stratum-out');
  } else {
    addLog(`Cannot send (not connected): ${JSON.stringify(msg)}`, 'error');
  }
}

// Handle JSON-RPC messages from pool
function handlePoolMessage(line: string) {
  try {
    const msg = JSON.parse(line);
    addLog(line, 'stratum-in');
    
    // Subscribe response (id = 1)
    if (msg.id === 1) {
      if (msg.result && Array.isArray(msg.result)) {
        extranonce1 = msg.result[1] || '00000000';
        extranonce2Size = msg.result[2] || 4;
        addLog(`Subscribed! ExtraNonce1: ${extranonce1}, Size: ${extranonce2Size}`, 'success');
        broadcastToSSE('subscribe', { extranonce1, extranonce2Size });
        
        // Authorize immediately
        const authMsg = {
          id: 2,
          method: 'mining.authorize',
          params: [walletAddress, 'x'],
        };
        sendToPool(authMsg);
      } else {
        addLog(`Subscription failed: ${JSON.stringify(msg.error)}`, 'error');
      }
    }
    // Authorize response (id = 2)
    else if (msg.id === 2) {
      if (msg.result === true) {
        addLog(`Authorized successfully for address ${walletAddress}!`, 'success');
        broadcastToSSE('authorized', { walletAddress, success: true });
      } else {
        addLog(`Authorization failed: ${JSON.stringify(msg.error)}`, 'error');
        broadcastToSSE('authorized', { walletAddress, success: false, error: msg.error });
      }
    }
    // Pool set difficulty
    else if (msg.method === 'mining.set_difficulty') {
      if (msg.params && msg.params.length > 0) {
        lastDifficulty = msg.params[0];
        addLog(`Pool set difficulty to: ${lastDifficulty}`, 'info');
        broadcastToSSE('difficulty', { difficulty: lastDifficulty });
        
        // Update active server-side miners with new difficulty
        if (isServerMining) {
          restartServerMiners();
        }
      }
    }
    // New mining job notification
    else if (msg.method === 'mining.notify') {
      if (msg.params && msg.params.length >= 8) {
        const [jobId, prevhash, coinb1, coinb2, merkleBranch, version, nbits, ntime, cleanJobs] = msg.params;
        currentJob = {
          jobId,
          prevhash,
          coinb1,
          coinb2,
          merkleBranch,
          version,
          nbits,
          ntime,
          cleanJobs,
          extranonce1: extranonce1 || '00000000',
          extranonce2Size,
          difficulty: lastDifficulty,
          serverReceivedAt: Date.now(),
        };
        addLog(`New mining job! ID: ${jobId}, PrevHash: ${prevhash.substring(0, 16)}...`, 'info');
        broadcastToSSE('job', currentJob);
        
        // Update active server-side miners with new block details
        if (isServerMining) {
          restartServerMiners();
        }
      }
    }
    // Handle RPC response for work submission
    else if (msg.id && pendingSubmissions.has(msg.id)) {
      const { resolve } = pendingSubmissions.get(msg.id)!;
      pendingSubmissions.delete(msg.id);
      resolve(msg);
    }
  } catch (err: any) {
    addLog(`Failed to parse pool line: ${err.message}`, 'error');
  }
}

// Connect to Stratum pool TCP socket
function connectToPool() {
  if (stratumSocket) {
    stratumSocket.destroy();
    stratumSocket = null;
  }
  
  isConnected = false;
  addLog(`Connecting to pool ${poolHost}:${poolPort}...`, 'info');
  broadcastToSSE('status', { isConnected: false, poolHost, poolPort });
  
  stratumSocket = new net.Socket();
  let buffer = '';
  
  stratumSocket.connect(poolPort, poolHost, () => {
    isConnected = true;
    connectionError = null;
    addLog(`Connected to pool TCP socket ${poolHost}:${poolPort}`, 'success');
    broadcastToSSE('status', { isConnected: true, poolHost, poolPort });
    
    // Subscribe immediately
    const subMsg = {
      id: 1,
      method: 'mining.subscribe',
      params: [],
    };
    sendToPool(subMsg);
  });
  
  stratumSocket.on('data', (data) => {
    buffer += data.toString('utf-8');
    let index;
    while ((index = buffer.indexOf('\n')) !== -1) {
      const line = buffer.substring(0, index).trim();
      buffer = buffer.substring(index + 1);
      if (line) {
        handlePoolMessage(line);
      }
    }
  });
  
  stratumSocket.on('error', (err) => {
    connectionError = err.message;
    isConnected = false;
    addLog(`Pool TCP socket error: ${err.message}`, 'error');
    broadcastToSSE('status', { isConnected: false, poolHost, poolPort, error: err.message });
  });
  
  stratumSocket.on('close', () => {
    isConnected = false;
    addLog('Pool connection closed', 'info');
    broadcastToSSE('status', { isConnected: false, poolHost, poolPort });
    
    setTimeout(() => {
      if (!isConnected && stratumSocket) {
        connectToPool();
      }
    }, 5000);
  });
}

// Submit a solved share or block back to the Stratum pool
async function submitShareToPool(jobId: string, extranonce2: string, ntime: string, nonce: string) {
  try {
    addLog(`Submitting share to pool! Job: ${jobId}, Nonce: ${nonce}, ExtraNonce2: ${extranonce2}`, 'info');
    const id = messageIdCounter++;
    const submitMsg = {
      id,
      method: 'mining.submit',
      params: [walletAddress, jobId, extranonce2, ntime, nonce],
    };
    
    const responsePromise = new Promise<any>((resolve, reject) => {
      const timeout = setTimeout(() => {
        if (pendingSubmissions.has(id)) {
          pendingSubmissions.delete(id);
          reject(new Error('Pool submission response timed out'));
        }
      }, 12000);
      
      pendingSubmissions.set(id, {
        resolve: (val) => {
          clearTimeout(timeout);
          resolve(val);
        },
        reject: (err) => {
          clearTimeout(timeout);
          reject(err);
        },
      });
    });
    
    sendToPool(submitMsg);
    const result = await responsePromise;
    return result;
  } catch (err: any) {
    addLog(`Submission failed: ${err.message}`, 'error');
    throw err;
  }
}

// ==============================================================================
// NATIVE BACKEND MINER LIFE-CYCLE MANAGEMENT
// ==============================================================================
function stopServerMiners() {
  if (!isServerMining) return;
  addLog('Stopping high-performance native server CPU workers...', 'local');
  isServerMining = false;
  serverWorkersList.forEach(w => w.terminate());
  serverWorkersList = [];
  serverHashrate = 0;
  broadcastToSSE('server-miner-stats', getServerMinerStatsPayload());
}

function startServerMiners(threads: number) {
  if (isServerMining) stopServerMiners();
  if (!currentJob) {
    addLog('Cannot start server miner: No active job received from Stratum pool yet.', 'error');
    return;
  }
  
  addLog(`Spawning ${threads} high-performance native CPU worker threads...`, 'local');
  isServerMining = true;
  serverWorkerCount = threads;
  serverMinerStats = {};
  
  const targetHex = getTargetHex(currentJob.nbits);
  const networkDifficulty = getHashDifficulty(targetHex);
  
  for (let i = 0; i < threads; i++) {
    // Generate random 8-char extranonce2 (hex string of length extranonce2Size * 2)
    let extranonce2 = '';
    const chars = '0123456789abcdef';
    for (let c = 0; c < currentJob.extranonce2Size * 2; c++) {
      extranonce2 += chars[Math.floor(Math.random() * 16)];
    }
    
    const coinbase = currentJob.coinb1 + (extranonce1 || '00000000') + extranonce2 + currentJob.coinb2;
    const coinbaseHash = sha256d(coinbase);
    const merkleRoot = calculateMerkleRoot(coinbaseHash, currentJob.merkleBranch);
    const reversedMerkleRoot = reverseBytes(merkleRoot);
    
    // Choose starting point to spread nonces
    const startNonce = Math.floor(Math.random() * 0xFFFFFFFF);
    
    serverMinerStats[i] = { hashes: 0, bestDiff: 0.0, bestHash: '', bestNonce: '', prunedCount: 0 };
    
    // Create native node worker thread using this same bundle file!
    const worker = new Worker(_filename, {
      workerData: {
        jobId: currentJob.jobId,
        version: currentJob.version,
        prevhash: currentJob.prevhash,
        merkleRoot: reversedMerkleRoot,
        ntime: currentJob.ntime,
        nbits: currentJob.nbits,
        poolDifficulty: lastDifficulty,
        networkDifficulty,
        startNonce,
        cognitiveOptimized: serverCognitiveOptimized,
      }
    });
    
    worker.on('message', async (msg) => {
      const { type, data } = msg;
      
      if (type === 'progress') {
        serverMinerStats[i] = {
          hashes: data.hashes,
          bestDiff: data.bestDiff,
          bestHash: data.bestHash,
          bestNonce: data.bestNonce,
          prunedCount: data.prunedCount || 0,
        };
        aggregateServerStats();
      } 
      else if (type === 'share' || type === 'solved') {
        serverSharesSubmitted++;
        broadcastToSSE('server-miner-stats', getServerMinerStatsPayload());
        
        try {
          addLog(`Server miner found valid ${type}! Nonce: ${data.nonce}, Diff: ${data.difficulty.toFixed(2)}`, 'success');
          const reply = await submitShareToPool(currentJob.jobId, extranonce2, currentJob.ntime, data.nonce);
          
          if (reply.success && reply.result && !reply.result.error) {
            serverSharesAccepted++;
            addLog(`✅ Pool ACCEPTED server submitted share/block!`, 'success');
          } else {
            serverSharesRejected++;
            addLog(`❌ Pool REJECTED server share: ${JSON.stringify(reply.result?.error || 'Stale/invalid')}`, 'error');
          }
        } catch (err: any) {
          serverSharesRejected++;
          addLog(`❌ Server share submission error: ${err.message}`, 'error');
        }
        broadcastToSSE('server-miner-stats', getServerMinerStatsPayload());
      }
    });
    
    worker.on('error', (err) => {
      addLog(`Server worker thread error: ${err.message}`, 'error');
    });
    
    serverWorkersList.push(worker);
  }
}

function restartServerMiners() {
  if (!isServerMining) return;
  addLog('Stratum update received! Hot-swapping native CPU worker threads...', 'info');
  startServerMiners(serverWorkerCount);
}

function aggregateServerStats() {
  let totalPeriodHashes = 0;
  let totalPeriodPruned = 0;
  Object.keys(serverMinerStats).forEach(key => {
    const idx = parseInt(key);
    const stat = serverMinerStats[idx];
    totalPeriodHashes += stat.hashes;
    totalPeriodPruned += stat.prunedCount || 0;
    if (stat.bestDiff > serverBestDiff) {
      serverBestDiff = stat.bestDiff;
      serverBestHash = stat.bestHash;
      serverBestNonce = stat.bestNonce;
    }
  });
  
  serverTotalHashes += totalPeriodHashes;
  serverTotalPruned += totalPeriodPruned;
  serverHashrate = totalPeriodHashes / 0.5; // reported every 500ms
  broadcastToSSE('server-miner-stats', getServerMinerStatsPayload());
}

function getServerMinerStatsPayload() {
  return {
    isServerMining,
    threads: serverWorkerCount,
    hashrate: serverHashrate,
    totalHashes: serverTotalHashes,
    bestDifficulty: serverBestDiff,
    bestHash: serverBestHash,
    bestNonce: serverBestNonce,
    sharesAccepted: serverSharesAccepted,
    sharesRejected: serverSharesRejected,
    sharesSubmitted: serverSharesSubmitted,
    cognitiveOptimized: serverCognitiveOptimized,
    prunedCount: serverTotalPruned,
  };
}

// ==============================================================================
// REST ENDPOINTS
// ==============================================================================
app.post('/api/gemini/analyze', async (req, res) => {
  const { prompt, metrics, axioms } = req.body;
  if (!prompt) {
    return res.status(400).json({ error: 'Missing logic query or prompt parameter.' });
  }

  try {
    const ai = getGeminiClient();
    const systemInstructions = `You are the Helios-S SVRC-ECI Logical Oracle, a powerful symbolic proof validator integrated inside the AuroraFlow OS suite.
Your purpose is to evaluate mathematical or logical conjectures, verify axiomatic consistency against the current active Axiom base, and derive new consistent theorems.

You are given:
1. A logic query or prompt.
2. System Metrics: Energy (${metrics?.energy || 0} eV), Entropy (${metrics?.entropy || 0} bits), Novelty (${metrics?.novelty || 0}%), Miner Active status (${metrics?.minerActive || false}), and Hashrate (${metrics?.hashrate || 0} H/s).
3. Registered Axioms: [${(axioms || []).join(', ')}]

Please perform:
1. Synthesise a formal proof or rigorous logical deduction of the prompt.
2. If the prompt represents a valid consistent logical theorem or if you can derive a new axiom or law under the current state-space conditions, output a concise uppercase logic string at the very end of your response inside a block tagged with [DERIVED_AXIOM]...[/DERIVED_AXIOM] (e.g. [DERIVED_AXIOM]P_IMP_Q_FORALL_X[/DERIVED_AXIOM]). Keep the derived axiom format completely uppercase, alphanumeric with underscores, or clear propositional/predicate logic terms.
3. Provide a highly professional, clinical, mathematical-style analysis. Do not include verbose introductory fluff. Go straight to the proof.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Prompt/Conjecture: ${prompt}\n\nSystem State:\nEnergy: ${metrics?.energy || 0} eV\nEntropy: ${metrics?.entropy || 0} bits\nNovelty: ${metrics?.novelty || 0}%\n\nRegistered Axioms: ${JSON.stringify(axioms || [])}`,
      config: {
        systemInstruction: systemInstructions,
        temperature: 0.2,
      },
    });

    const text = response.text || '';
    
    // Extract derived axiom if present
    let derivedAxiom: string | null = null;
    const match = text.match(/\[DERIVED_AXIOM\](.*?)\[\/DERIVED_AXIOM\]/);
    if (match && match[1]) {
      derivedAxiom = match[1].trim();
    }

    // Clean up derived tags from visual output
    const cleanAnalysis = text.replace(/\[DERIVED_AXIOM\].*?\[\/DERIVED_AXIOM\]/g, '').trim();

    res.json({
      analysis: cleanAnalysis,
      derivedAxiom,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Gemini Logical Oracle error.' });
  }
});

app.get('/api/status', (req, res) => {
  res.json({
    poolHost,
    poolPort,
    walletAddress,
    isConnected,
    connectionError,
    extranonce1,
    extranonce2Size,
    lastDifficulty,
    currentJob,
    activeSessions: sseClients.length,
    logs: logs.slice(-50),
    serverMiner: getServerMinerStatsPayload(),
  });
});

app.post('/api/config', (req, res) => {
  const { host, port, address } = req.body;
  let changed = false;
  
  if (host && host !== poolHost) {
    poolHost = host;
    changed = true;
  }
  if (port && parseInt(port) !== poolPort) {
    poolPort = parseInt(port);
    changed = true;
  }
  if (address && address !== walletAddress) {
    walletAddress = address;
    changed = true;
  }
  
  if (changed) {
    addLog(`Configuration updated: Pool=${poolHost}:${poolPort}, Address=${walletAddress}`, 'info');
    connectToPool();
    res.json({ success: true, message: 'Configuration updated, reconnecting to pool...' });
  } else {
    res.json({ success: true, message: 'No configuration changes detected.' });
  }
});

app.post('/api/submit', async (req, res) => {
  const { jobId, extranonce2, ntime, nonce } = req.body;
  
  if (!jobId || !extranonce2 || !ntime || !nonce) {
    return res.status(400).json({ error: 'Missing submission parameters' });
  }
  
  try {
    const result = await submitShareToPool(jobId, extranonce2, ntime, nonce);
    res.json({ success: true, result });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Server Miner API Endpoints
app.post('/api/miner/start', (req, res) => {
  const { threads, cognitiveOptimized } = req.body;
  const numThreads = parseInt(threads) || 1;
  serverCognitiveOptimized = !!cognitiveOptimized;
  serverTotalPruned = 0;
  startServerMiners(numThreads);
  res.json({ success: true, message: `Started backend server CPU miner with ${numThreads} worker threads. Cognitive Acceleration: ${serverCognitiveOptimized ? 'ENABLED' : 'DISABLED'}` });
});

app.post('/api/miner/stop', (req, res) => {
  stopServerMiners();
  res.json({ success: true, message: 'Backend server CPU miner stopped successfully.' });
});

app.post('/api/miner/cognitive', (req, res) => {
  const { cognitiveOptimized } = req.body;
  serverCognitiveOptimized = !!cognitiveOptimized;
  addLog(`Server Cognitive Accelerator hot-swapped to: ${serverCognitiveOptimized ? 'ENABLED' : 'DISABLED'}`, 'local');
  
  // Notify active worker threads on the fly
  serverWorkersList.forEach(worker => {
    worker.postMessage({
      type: 'cognitive_config',
      cognitiveOptimized: serverCognitiveOptimized
    });
  });
  
  broadcastToSSE('server-miner-stats', getServerMinerStatsPayload());
  res.json({ success: true, cognitiveOptimized: serverCognitiveOptimized });
});

// Proxy to fetch Binance BTC price safely
app.get('/api/btc-price', async (req, res) => {
  try {
    const response = await fetch('https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT');
    if (!response.ok) {
      throw new Error(`Binance returned code ${response.status}`);
    }
    const contentType = response.headers.get('content-type') || '';
    const raw = await response.text();
    if (!contentType.includes('application/json') && raw.trimStart().startsWith('<')) {
      throw new Error('Upstream returned non-JSON response');
    }
    const data = JSON.parse(raw);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message, price: '72500.00' });
  }
});

// Direct File Download Endpoint for Uncensored Release Files & Master Bundles
app.get('/api/download/:fileKey', (req, res) => {
  const fileKey = req.params.fileKey;
  
  const allowedFiles: Record<string, string> = {
    'mega-fusion': 'MEGA_FUSION_TERMUX_ALL_IN_ONE.sh',
    'install-termux': 'install_termux_TERMUX.sh',
    'production-release': 'PRODUCTION_RELEASE_FINAL.py',
    'sqlite-installer': 'install_termux_SQLITE.sh',
    'fusion-bundle': 'FUSION_KRAFT_BUNDEL_TERMUX_5_7_2026.json',
    'svrc-snapshot': 'svrc-snapshot-2026-07-04-21-39-40.json',
    'apk-installer': 'TERMUX_APK_INSTALLER_TERMUX.zip',
    'synth-project': 'SYNTH_PROJECT_TERMUX.zip',
    'architect-dump': 'ARCHITECT_DUMP_01.sh',
  };

  const filename = allowedFiles[fileKey];
  if (!filename) {
    return res.status(404).json({ error: 'Unknown file key requested' });
  }
  const filePath = path.join(process.cwd(), filename);

  if (fs.existsSync(filePath)) {
    res.setHeader('Content-Type', 'application/octet-stream');
    res.setHeader('Content-Disposition', `attachment; filename="${path.basename(filename)}"`);
    res.sendFile(filePath);
  } else {
    res.status(404).json({ error: 'Requested file not found on server' });
  }
});

// Endpoint to inspect and retrieve raw text content for mobile copy/paste
app.get('/api/raw-file/:fileKey', (req, res) => {
  const fileKey = req.params.fileKey;
  
  const allowedFiles: Record<string, string> = {
    'mega-fusion': 'MEGA_FUSION_TERMUX_ALL_IN_ONE.sh',
    'install-termux': 'install_termux_TERMUX.sh',
    'production-release': 'PRODUCTION_RELEASE_FINAL.py',
    'sqlite-installer': 'install_termux_SQLITE.sh',
    'fusion-bundle': 'FUSION_KRAFT_BUNDEL_TERMUX_5_7_2026.json',
    'svrc-snapshot': 'svrc-snapshot-2026-07-04-21-39-40.json',
    'architect-dump': 'ARCHITECT_DUMP_01.sh',
  };

  const filename = allowedFiles[fileKey];
  if (!filename) {
    return res.status(404).json({ error: 'Unknown file key requested' });
  }
  const filePath = path.join(process.cwd(), filename);

  if (fs.existsSync(filePath)) {
    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      const stats = fs.statSync(filePath);
      res.json({ filename, content, size: stats.size });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to read file: ' + err.message });
    }
  } else {
    res.status(404).json({ error: 'Requested file not found on server' });
  }
});

// SSE endpoint for streaming live pool & backend miner events
app.get('/api/stratum-stream', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();
  
  const clientId = Date.now().toString();
  sseClients.push({ id: clientId, res });
  
  addLog(`New web monitoring session connected (Session ID: ${clientId})`, 'info');
  
  // Send initial state data
  res.write(`event: init\ndata: ${JSON.stringify({
    poolHost,
    poolPort,
    walletAddress,
    isConnected,
    extranonce1,
    extranonce2Size,
    difficulty: lastDifficulty,
    currentJob,
    serverMiner: getServerMinerStatsPayload(),
  })}\n\n`);
  
  req.on('close', () => {
    sseClients = sseClients.filter((client) => client.id !== clientId);
    addLog(`Web monitoring session disconnected (Session ID: ${clientId})`, 'info');
  });
});

// Ensure unmatched /api/* routes and /api/* middleware errors always return JSON, never SPA HTML
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API route not found' });
});

app.use('/api', (err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  const status = typeof err?.status === 'number' ? err.status : 500;
  res.status(status).json({ error: err?.message || 'Internal API error' });
});

// Initialize pool connection
connectToPool();

// Serve Vite frontend
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }
  
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Bitcoin Solo Miner application running on http://localhost:${PORT}`);
  });
}

startServer();
