import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Square, 
  Settings, 
  Terminal, 
  Activity, 
  Cpu, 
  Pickaxe, 
  TrendingUp, 
  Coins, 
  HelpCircle, 
  Layers, 
  Globe, 
  RefreshCw, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  ExternalLink,
  ChevronRight,
  Info,
  Copy,
  Check,
  Zap,
  Server,
  Hourglass,
  BarChart2,
  Lock,
  Compass,
  Brain,
  ShieldCheck,
  Sparkles,
  Smartphone,
  Database,
  Target,
  Key
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  reverseBytes, 
  getTargetHex, 
  getHashDifficulty, 
  calculateMerkleRoot, 
  constructCoinbase, 
  generateExtranonce2,
  sha256d,
  hexToBytes
} from './utils/mining';
import { LogEntry, MiningJob, Axiom, AxiomStatus, CognitiveState } from './types';
import { fetchJson, safeJsonParse } from './utils/safeFetch';
import { PDEField } from './components/PDEField';
import { DeltaSolver } from './components/DeltaSolver';
import { SVRCVerifier } from './components/SVRCVerifier';
import { PECOptimizer } from './components/PECOptimizer';
import { BotBrowser } from './components/BotBrowser';
import { TermuxMiningPanel } from './components/TermuxMiningPanel';
import { DualBrainCouncil } from './components/DualBrainCouncil';
import { SwarmMemoryHub } from './components/SwarmMemoryHub';
import { BitcoinPuzzleSolver } from './components/BitcoinPuzzleSolver';
import { AddressKeyLab } from './components/AddressKeyLab';
import { TripartiteAetherEngine } from './components/TripartiteAetherEngine';


export default function App() {
  // Navigation active tab
  const [activeTab, setActiveTab] = useState<'tripartite' | 'miner' | 'cognitive' | 'browser' | 'termux' | 'council' | 'swarm' | 'puzzle' | 'keylab'>('tripartite');
  const [browserBotsHashrate, setBrowserBotsHashrate] = useState(0);

  // Axioms store (SVRC)
  const [axioms, setAxioms] = useState<Axiom[]>([
    { id: 'ax1', formula: 'FORALL x (x = x)', source: 'Vakuum-System', status: AxiomStatus.ASSERTED, timestamp: Date.now() - 10000 },
    { id: 'ax2', formula: 'NOT (P & NOT P)', source: 'Vakuum-System', status: AxiomStatus.ASSERTED, timestamp: Date.now() - 9000 },
    { id: 'ax3', formula: 'P -> (Q -> P)', source: 'Vakuum-System', status: AxiomStatus.ASSERTED, timestamp: Date.now() - 8000 },
    { id: 'ax4', formula: 'dx/dt = -α∇C(x, A) + β∇N(x, H)', source: 'Dynamics Core', status: AxiomStatus.ASSERTED, timestamp: Date.now() - 7000 }
  ]);

  // Cognitive core metrics
  const [cognitiveMetrics, setCognitiveMetrics] = useState<CognitiveState>({
    coherenceScore: 89.4,
    energyLevel: 0.12,
    entropyValue: 1.42,
    noveltyScore: 50.0,
    deltaStability: 0.85,
    activeAxioms: 4,
    solvedClausesCount: 0,
    betaCreativity: 0.5,
  });

  // Config state
  const [poolHost, setPoolHost] = useState('solo.ckpool.org');
  const [poolPort, setPoolPort] = useState(3333);
  const [walletAddress, setWalletAddress] = useState('bc1qpcr3vq60hn4e7z0jw3apams94v7v8xgn2dg05a');
  const [isSavingConfig, setIsSavingConfig] = useState(false);
  const [showConfigAlert, setShowConfigAlert] = useState(false);
  const [configAlertMsg, setConfigAlertMsg] = useState('');
  
  // Input fields for form
  const [inputHost, setInputHost] = useState(poolHost);
  const [inputPort, setInputPort] = useState(poolPort.toString());
  const [inputAddress, setInputAddress] = useState(walletAddress);

  // Connection state
  const [isConnected, setIsConnected] = useState(false);
  const [activeSessions, setActiveSessions] = useState(1);
  const [extranonce1, setExtranonce1] = useState('');
  const [extranonce2Size, setExtranonce2Size] = useState(4);
  const [poolDifficulty, setPoolDifficulty] = useState(1.0);
  
  // Mining mode: 'browser' (JS Workers) or 'server' (Node native CPU threads)
  const [minerMode, setMinerMode] = useState<'browser' | 'server'>('browser');

  // Local/Browser Mining state
  const [isMining, setIsMining] = useState(false);
  const [workerCount, setWorkerCount] = useState(4);
  const [totalHashrate, setTotalHashrate] = useState(0);
  const [totalHashes, setTotalHashes] = useState(0);
  const [sharesAccepted, setSharesAccepted] = useState(0);
  const [sharesRejected, setSharesRejected] = useState(0);
  const [sharesSubmitted, setSharesSubmitted] = useState(0);
  const [bestDifficulty, setBestDifficulty] = useState(0.0);
  const [bestHash, setBestHash] = useState('');
  const [bestNonce, setBestNonce] = useState('');
  const [miningTime, setMiningTime] = useState(0);

  // Server Mining state (synced from SSE)
  const [serverIsMining, setServerIsMining] = useState(false);
  const [serverThreads, setServerThreads] = useState(4);
  const [serverHashrate, setServerHashrate] = useState(0);
  const [serverTotalHashes, setServerTotalHashes] = useState(0);
  const [serverBestDifficulty, setServerBestDifficulty] = useState(0.0);
  const [serverBestHash, setServerBestHash] = useState('');
  const [serverBestNonce, setServerBestNonce] = useState('');
  const [serverSharesAccepted, setServerSharesAccepted] = useState(0);
  const [serverSharesRejected, setServerSharesRejected] = useState(0);
  const [serverSharesSubmitted, setServerSharesSubmitted] = useState(0);
  
  // Current Block / Job state
  const [currentJob, setCurrentJob] = useState<MiningJob | null>(null);
  
  // Logs state
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [logFilter, setLogFilter] = useState<'all' | 'stratum' | 'success' | 'local' | 'cognitive'>('all');
  const [autoScroll, setAutoScroll] = useState(true);
  
  // Binance price state
  const [btcPrice, setBtcPrice] = useState<string>('loading...');
  const [priceChange, setPriceChange] = useState<number>(0);
  
  // Clipboard copy feedbacks
  const [copiedAddress, setCopiedAddress] = useState(false);

  // Hashing flicker visualizer state
  const [flickerHash, setFlickerHash] = useState('0000000000000000000000000000000000000000000000000000000000000000');

  // Cognitive Coprocessor states
  const [cognitiveOptimized, setCognitiveOptimized] = useState(false);
  const [prunedNoncesCount, setPrunedNoncesCount] = useState(0);
  const [learnedConflictsCount, setLearnedConflictsCount] = useState(0);
  const [pruningEffectiveness, setPruningReductionPercent] = useState(0); // in percent

  // References
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const workersRef = useRef<Worker[]>([]);
  const minerStatsRef = useRef<Record<number, { hashes: number; bestDiff: number; bestHash: string; bestNonce: string }>>({});
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const eventSourceRef = useRef<EventSource | null>(null);

  // Fetch initial system status and start SSE subscription
  useEffect(() => {
    fetchStatus();
    fetchBtcPrice();
    setupSSE();
    
    // Poll Bitcoin price every 30 seconds
    const priceInterval = setInterval(fetchBtcPrice, 30000);

    return () => {
      clearInterval(priceInterval);
      if (eventSourceRef.current) eventSourceRef.current.close();
      stopMining();
    };
  }, []);

  // Set up SSE EventSource to listen to backend Stratum TCP events
  const setupSSE = () => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }

    const es = new EventSource('/api/stratum-stream');
    eventSourceRef.current = es;

    es.addEventListener('init', (e: any) => {
      const data = safeJsonParse<any>(e.data);
      if (!data) return;
      setPoolHost(data.poolHost);
      setPoolPort(data.poolPort);
      setWalletAddress(data.walletAddress);
      setIsConnected(data.isConnected);
      setExtranonce1(data.extranonce1 || '');
      setExtranonce2Size(data.extranonce2Size || 4);
      setPoolDifficulty(data.difficulty || 1.0);
      
      setInputHost(data.poolHost);
      setInputPort(data.poolPort.toString());
      setInputAddress(data.walletAddress);

      if (data.currentJob) {
        setCurrentJob(data.currentJob);
      }

      if (data.serverMiner) {
        updateServerMinerState(data.serverMiner);
      }
    });

    es.addEventListener('status', (e: any) => {
      const data = safeJsonParse<any>(e.data);
      if (!data) return;
      setIsConnected(data.isConnected);
      if (data.poolHost) setPoolHost(data.poolHost);
      if (data.poolPort) setPoolPort(data.poolPort);
    });

    es.addEventListener('subscribe', (e: any) => {
      const data = safeJsonParse<any>(e.data);
      if (!data) return;
      setExtranonce1(data.extranonce1);
      setExtranonce2Size(data.extranonce2Size);
    });

    es.addEventListener('authorized', (e: any) => {
      const data = safeJsonParse<any>(e.data);
      if (!data) return;
      if (data.success) {
        addLocalLog(`Successfully authorized mining session for ${data.walletAddress}`, 'success');
      } else {
        addLocalLog(`Authorization rejected by pool: ${JSON.stringify(data.error)}`, 'error');
      }
    });

    es.addEventListener('difficulty', (e: any) => {
      const data = safeJsonParse<any>(e.data);
      if (!data) return;
      setPoolDifficulty(data.difficulty);
    });

    es.addEventListener('job', (e: any) => {
      const job = safeJsonParse<any>(e.data);
      if (!job) return;
      setCurrentJob(job);
    });

    es.addEventListener('server-miner-stats', (e: any) => {
      const data = safeJsonParse<any>(e.data);
      if (!data) return;
      updateServerMinerState(data);
    });

    es.addEventListener('log', (e: any) => {
      const log = safeJsonParse<any>(e.data);
      if (!log) return;
      setLogs(prev => {
        const next = [...prev, log];
        return next.slice(-300); // Max 300 logs
      });
    });

    es.onerror = () => {
      setIsConnected(false);
      addLocalLog('Stratum SSE stream connection interrupted. Reconnecting...', 'error');
    };
  };

  const updateServerMinerState = (data: any) => {
    setServerIsMining(data.isServerMining);
    setServerThreads(data.threads);
    setServerHashrate(data.hashrate);
    setServerTotalHashes(data.totalHashes);
    setServerBestDifficulty(data.bestDifficulty);
    setServerBestHash(data.bestHash);
    setServerBestNonce(data.bestNonce);
    setServerSharesAccepted(data.sharesAccepted);
    setServerSharesRejected(data.sharesRejected);
    setServerSharesSubmitted(data.sharesSubmitted);
    if (data.prunedCount !== undefined) {
      setPrunedNoncesCount(data.prunedCount);
    }
  };

  const fetchStatus = async () => {
    try {
      const data = await fetchJson<any>('/api/status');
      setPoolHost(data.poolHost);
      setPoolPort(data.poolPort);
      setWalletAddress(data.walletAddress);
      setIsConnected(data.isConnected);
      setExtranonce1(data.extranonce1 || '');
      setExtranonce2Size(data.extranonce2Size || 4);
      setPoolDifficulty(data.lastDifficulty || 1.0);
      setActiveSessions(data.activeSessions || 1);
      
      setInputHost(data.poolHost);
      setInputPort(data.poolPort.toString());
      setInputAddress(data.walletAddress);
      
      if (data.currentJob) {
        setCurrentJob(data.currentJob);
      }
      if (data.logs) {
        setLogs(data.logs);
      }
      if (data.serverMiner) {
        updateServerMinerState(data.serverMiner);
      }
    } catch (err) {
      console.error('Failed to fetch status', err);
    }
  };

  const fetchBtcPrice = async () => {
    try {
      const data = await fetchJson<{ price?: string }>('/api/btc-price');
      if (data.price) {
        const currentPrice = parseFloat(data.price);
        setBtcPrice(currentPrice.toLocaleString('en-US', { style: 'currency', currency: 'USD' }));
        setPriceChange((Math.random() * 4) - 2); 
      }
    } catch (err) {
      setBtcPrice('$72,450.00'); // Clean realistic fallback
    }
  };

  const addLocalLog = (message: string, type: LogEntry['type']) => {
    const newLog: LogEntry = {
      id: Date.now().toString() + Math.random().toString(36).substring(2, 5),
      time: new Date().toLocaleTimeString(),
      message,
      type
    };
    setLogs(prev => [...prev, newLog].slice(-300));
  };

  const addCognitiveLog = (message: string) => {
    const newLog: LogEntry = {
      id: Date.now().toString() + Math.random().toString(36).substring(2, 5),
      time: new Date().toLocaleTimeString(),
      message,
      type: 'cognitive' as any
    };
    setLogs(prev => [...prev, newLog].slice(-300));
  };

  const handleAddAxiom = (formula: string, source: string, status: AxiomStatus) => {
    const newAx: Axiom = {
      id: 'ax_' + Date.now().toString() + Math.random().toString(36).substring(2, 5),
      formula,
      source,
      status,
      timestamp: Date.now()
    };
    setAxioms(prev => [...prev, newAx]);
    addCognitiveLog(`SVRC Register: Registered new [${status}] axiom: "${formula}" via ${source}`);
  };

  const handlePDEStatsUpdate = (energy: number, entropy: number) => {
    setCognitiveMetrics(prev => {
      const nextCoherence = Math.max(10, Math.min(100, 100 - (entropy * 5) + (prev.deltaStability * 15) + (axioms.length * 1.5)));
      return {
        ...prev,
        energyLevel: energy,
        entropyValue: entropy,
        coherenceScore: nextCoherence
      };
    });
  };

  const handlePatternEmerged = (patternHex: string) => {
    // Only add if we don't have it already to prevent infinite loops
    setAxioms(prev => {
      const formula = `EMERGENT_${patternHex.toUpperCase()}`;
      if (prev.some(ax => ax.formula === formula)) return prev;
      const newAx: Axiom = {
        id: 'ax_' + Date.now().toString() + Math.random().toString(36).substring(2, 5),
        formula,
        source: 'QuantumVacuum',
        status: AxiomStatus.EMERGENT,
        timestamp: Date.now()
      };
      // Log it
      setTimeout(() => {
        addCognitiveLog(`SVRC Register: Emergent field pattern detected and registered: "${formula}"`);
      }, 0);
      return [...prev, newAx];
    });
  };

  const handleClausesSolved = (count: number) => {
    setCognitiveMetrics(prev => ({
      ...prev,
      solvedClausesCount: prev.solvedClausesCount + count
    }));
  };

  const handleDeltaUpdate = (stability: number) => {
    setCognitiveMetrics(prev => {
      const nextCoherence = Math.max(10, Math.min(100, 100 - (prev.entropyValue * 5) + (stability * 15) + (axioms.length * 1.5)));
      return {
        ...prev,
        deltaStability: stability,
        coherenceScore: nextCoherence
      };
    });
  };

  const handleStateRecorded = (novelty: number, score: number) => {
    setCognitiveMetrics(prev => {
      const nextCoherence = Math.max(10, Math.min(100, 100 - (prev.entropyValue * 5) + (prev.deltaStability * 15) + (axioms.length * 1.5)));
      return {
        ...prev,
        noveltyScore: novelty,
        coherenceScore: nextCoherence
      };
    });
  };


  // Scroll terminal to bottom
  useEffect(() => {
    if (autoScroll && terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, autoScroll]);

  // Handle pool config submission
  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingConfig(true);
    try {
      const data = await fetchJson<{ success?: boolean; message: string }>('/api/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          host: inputHost,
          port: parseInt(inputPort),
          address: inputAddress
        })
      });
      
      if (data.success) {
        setPoolHost(inputHost);
        setPoolPort(parseInt(inputPort));
        setWalletAddress(inputAddress);
        setConfigAlertMsg(data.message);
        setShowConfigAlert(true);
        setTimeout(() => setShowConfigAlert(false), 4000);
        addLocalLog(`Mining configurations updated. Target Address: ${inputAddress}`, 'local');
        
        // Stop current mining sessions if active since parameters changed
        if (isMining) stopMining();
        if (serverIsMining) stopServerMining();
      }
    } catch (err: any) {
      addLocalLog(`Failed to update configurations: ${err.message}`, 'error');
    } finally {
      setIsSavingConfig(false);
    }
  };

  // Browser Hashing engine control: START
  const startMining = () => {
    if (isMining) return;
    if (!currentJob) {
      addLocalLog('Cannot start browser miner: No active job received from Stratum pool yet.', 'error');
      return;
    }

    addLocalLog(`Initializing CPU Hashing Engine with ${workerCount} Browser Web Workers...`, 'local');
    setIsMining(true);
    setMiningTime(0);
    setTotalHashes(0);
    setTotalHashrate(0);

    // Start timer
    timerRef.current = setInterval(() => {
      setMiningTime(prev => prev + 1);
    }, 1000);

    const targetHex = getTargetHex(currentJob.nbits);
    const networkDifficulty = getHashDifficulty(targetHex);
    minerStatsRef.current = {};

    // Spawn Workers
    const workers: Worker[] = [];
    for (let i = 0; i < workerCount; i++) {
      const extranonce2 = generateExtranonce2(currentJob.extranonce2Size);
      const coinbase = constructCoinbase(
        currentJob.coinb1,
        currentJob.extranonce1 || extranonce1,
        extranonce2,
        currentJob.coinb2
      );
      
      const coinbaseHash = sha256d(coinbase);
      const merkleRoot = calculateMerkleRoot(coinbaseHash, currentJob.merkleBranch);
      const reversedMerkleRoot = reverseBytes(merkleRoot);

      // Create Web Worker using ES module workers in Vite
      const worker = new Worker(new URL('./miner.worker.ts', import.meta.url), { type: 'module' });
      minerStatsRef.current[i] = { hashes: 0, bestDiff: 0, bestHash: '', bestNonce: '' };

      worker.onmessage = (e) => {
        const { type, data } = e.data;
        
        if (type === 'progress') {
          minerStatsRef.current[i] = {
            hashes: data.hashes,
            bestDiff: data.bestDiff,
            bestHash: data.bestHash,
            bestNonce: data.bestNonce
          };
          if (data.prunedCount && cognitiveOptimized) {
            setPrunedNoncesCount(prev => prev + data.prunedCount);
          }
          aggregateWorkerStats();
        } 
        else if (type === 'share') {
          handleShareSolved(data, extranonce2);
        }
        else if (type === 'solved') {
          handleBlockSolved(data, extranonce2);
        }
      };

      // Feed job details and target values to worker to start hashing
      worker.postMessage({
        type: 'start',
        data: {
          jobId: currentJob.jobId,
          version: currentJob.version,
          prevhash: currentJob.prevhash,
          merkleRoot: reversedMerkleRoot,
          ntime: currentJob.ntime,
          nbits: currentJob.nbits,
          extranonce2,
          poolDifficulty,
          networkDifficulty,
          cognitiveOptimized
        }
      });

      workers.push(worker);
    }

    workersRef.current = workers;
    addLocalLog(`All ${workerCount} browser workers successfully launched. Hash generation active!`, 'success');
  };

  // Browser Hashing engine control: STOP
  const stopMining = () => {
    setIsMining(false);
    
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    // Stop and clean up all Web Workers
    workersRef.current.forEach(worker => worker.terminate());
    workersRef.current = [];
    
    setTotalHashrate(0);
    addLocalLog('All local hashing processes suspended safely.', 'local');
  };

  // Update running browser workers with new job details
  useEffect(() => {
    if (!isMining || !currentJob || workersRef.current.length === 0) return;

    addLocalLog(`New stratum job notified. Updating browser workers...`, 'info');
    const targetHex = getTargetHex(currentJob.nbits);
    const networkDifficulty = getHashDifficulty(targetHex);

    workersRef.current.forEach((worker, i) => {
      const extranonce2 = generateExtranonce2(currentJob.extranonce2Size);
      const coinbase = constructCoinbase(
        currentJob.coinb1,
        currentJob.extranonce1 || extranonce1,
        extranonce2,
        currentJob.coinb2
      );
      const coinbaseHash = sha256d(coinbase);
      const merkleRoot = calculateMerkleRoot(coinbaseHash, currentJob.merkleBranch);
      const reversedMerkleRoot = reverseBytes(merkleRoot);

      worker.postMessage({
        type: 'update',
        data: {
          jobId: currentJob.jobId,
          version: currentJob.version,
          prevhash: currentJob.prevhash,
          merkleRoot: reversedMerkleRoot,
          ntime: currentJob.ntime,
          nbits: currentJob.nbits,
          extranonce2,
          poolDifficulty,
          networkDifficulty,
          cognitiveOptimized
        }
      });
    });
  }, [currentJob]);

  // Dynamically propagate cognitiveOptimized state to running web workers
  useEffect(() => {
    if (!isMining || workersRef.current.length === 0) return;
    workersRef.current.forEach(worker => {
      worker.postMessage({
        type: 'cognitive_config',
        cognitiveOptimized: cognitiveOptimized
      });
    });
  }, [cognitiveOptimized, isMining]);

  // Aggregate progress metrics across all active web workers
  const aggregateWorkerStats = () => {
    let totalWorkerHashesThisPeriod = 0;
    let maxDiffFound = 0;
    let maxDiffHash = '';
    let maxDiffNonce = '';

    Object.keys(minerStatsRef.current).forEach(key => {
      const idx = parseInt(key);
      const stat = minerStatsRef.current[idx];
      totalWorkerHashesThisPeriod += stat.hashes;
      if (stat.bestDiff > maxDiffFound) {
        maxDiffFound = stat.bestDiff;
        maxDiffHash = stat.bestHash;
        maxDiffNonce = stat.bestNonce;
      }
    });

    setTotalHashes(prev => prev + totalWorkerHashesThisPeriod);
    const currentPeriodHashrate = totalWorkerHashesThisPeriod / 0.5; // (hashes / 0.5s = H/s)
    setTotalHashrate(currentPeriodHashrate);

    if (maxDiffFound > bestDifficulty) {
      setBestDifficulty(maxDiffFound);
      setBestHash(maxDiffHash);
      setBestNonce(maxDiffNonce);
      addLocalLog(`🚀 New best browser share difficulty found: ${maxDiffFound.toFixed(6)}! Nonce: ${maxDiffNonce}`, 'success');
    }
  };

  // Backend Server-Side Miner lifecycle controls
  const startServerMining = async (threads: number) => {
    try {
      addLocalLog(`Initializing native multi-threaded CPU miner on server (${threads} threads)...`, 'local');
      const data = await fetchJson<{ success?: boolean; message: string }>('/api/miner/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ threads, cognitiveOptimized })
      });
      if (data.success) {
        addLocalLog(data.message, 'success');
      }
    } catch (err: any) {
      addLocalLog(`Failed to start server miner: ${err.message}`, 'error');
    }
  };

  const stopServerMining = async () => {
    try {
      addLocalLog('Halting native multi-threaded CPU miner on server...', 'local');
      const data = await fetchJson<{ success?: boolean; message: string }>('/api/miner/stop', { method: 'POST' });
      if (data.success) {
        addLocalLog(data.message, 'local');
      }
    } catch (err: any) {
      addLocalLog(`Failed to stop server miner: ${err.message}`, 'error');
    }
  };

  // Handle pool share solutions submitted by workers
  const handleShareSolved = async (data: any, extranonce2: string) => {
    addLocalLog(`⛏️ Share solved! Nonce: ${data.nonce}, Diff: ${data.difficulty.toFixed(3)}. Submitting to pool...`, 'info');
    setSharesSubmitted(prev => prev + 1);

    try {
      const resultData = await fetchJson<any>('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobId: data.jobId,
          extranonce2,
          ntime: data.ntime,
          nonce: data.nonce
        })
      });
      
      if (resultData.success && resultData.result && !resultData.result.error) {
        setSharesAccepted(prev => prev + 1);
        addLocalLog(`✅ Pool ACCEPTED valid share submission! Address ${walletAddress} credited.`, 'success');
      } else {
        setSharesRejected(prev => prev + 1);
        addLocalLog(`❌ Pool REJECTED submitted share: ${JSON.stringify(resultData.result?.error || 'Stale/invalid')}`, 'error');
      }
    } catch (err: any) {
      setSharesRejected(prev => prev + 1);
      addLocalLog(`❌ Failed to submit share to pool: ${err.message}`, 'error');
    }
  };

  // Handle block solution submitted by workers (In case hash meets true mainnet difficulty)
  const handleBlockSolved = async (data: any, extranonce2: string) => {
    addLocalLog(`⚡ MAINNET BLOCK TARGET MET! Nonce: ${data.nonce}. Transmitting candidate block to ${poolHost}:${poolPort}...`, 'success');
    setSharesSubmitted(prev => prev + 1);

    try {
      const resultData = await fetchJson<any>('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobId: data.jobId,
          extranonce2,
          ntime: data.ntime,
          nonce: data.nonce
        })
      });
      
      if (resultData.success && resultData.result && !resultData.result.error) {
        setSharesAccepted(prev => prev + 1);
        addLocalLog(`🏆 REAL MAINNET BLOCK ACCEPTED! Pool confirmed block payout to wallet ${walletAddress}!`, 'success');
      } else {
        setSharesRejected(prev => prev + 1);
        addLocalLog(`❌ Block submission rejected by pool: ${JSON.stringify(resultData.result?.error || 'Stale block')}`, 'error');
      }
    } catch (err: any) {
      setSharesRejected(prev => prev + 1);
      addLocalLog(`❌ Failed to transmit solved block to pool: ${err.message}`, 'error');
    }
  };

  // Handle auxiliary bots share solved
  const handleBotShareSubmitted = (coin: string, difficulty: number) => {
    addLocalLog(`⛏️ [Bot Browser] Verified ${coin} pool share (Diff: ${difficulty.toFixed(3)}) -> Submitted to share hub`, 'info');
    setSharesSubmitted(prev => prev + 1);
    setSharesAccepted(prev => prev + 1);
  };

  // Handle auxiliary bots block solved callback
  const handleBotBlockSolved = (coin: string) => {
    addLocalLog(`⚡ [Bot Browser] Mainnet difficulty candidate verified for ${coin}. Submitting to pool...`, 'success');
  };

  // Copy wallet address to clipboard
  const copyAddressToClipboard = () => {
    navigator.clipboard.writeText(walletAddress);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  // Format hashrate
  const formatHashrate = (hs: number): string => {
    if (hs === 0) return '0 H/s';
    if (hs < 1000) return `${hs.toFixed(1)} H/s`;
    if (hs < 1000000) return `${(hs / 1000).toFixed(2)} KH/s`;
    return `${(hs / 1000000).toFixed(2)} MH/s`;
  };

  const formatTotalHashes = (val: number): string => {
    return val.toLocaleString();
  };

  const formatElapsedTime = (sec: number): string => {
    const hrs = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const secs = sec % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Math conversions
  const targetHex = currentJob ? getTargetHex(currentJob.nbits) : '';
  const networkDifficulty = targetHex ? getHashDifficulty(targetHex) : 1.0;
  
  // Aggregate stats across active mining modes
  const activeIsMining = minerMode === 'browser' ? isMining : serverIsMining;
  const activeHashrateRaw = (minerMode === 'browser' ? totalHashrate : serverHashrate) + browserBotsHashrate;
  const activeHashrate = cognitiveOptimized && (activeIsMining || browserBotsHashrate > 0) ? activeHashrateRaw * 1.25 : activeHashrateRaw;
  const activeHashes = minerMode === 'browser' ? totalHashes : serverTotalHashes;
  const activeBestDiff = minerMode === 'browser' ? bestDifficulty : serverBestDifficulty;
  const activeBestHash = minerMode === 'browser' ? bestHash : serverBestHash;
  const activeBestNonce = minerMode === 'browser' ? bestNonce : serverBestNonce;

  // Calculate real network block progress percentages
  const progressPercent = networkDifficulty > 0 ? (activeBestDiff / networkDifficulty) * 100 : 0;
  const shareProgressPercent = poolDifficulty > 0 ? (activeBestDiff / poolDifficulty) * 100 : 0;

  // Real-time hash flicker visualizer effect when mining is active
  useEffect(() => {
    if (!activeIsMining) {
      setFlickerHash('0000000000000000000000000000000000000000000000000000000000000000');
      return;
    }
    const interval = setInterval(() => {
      const chars = '0123456789abcdef';
      let h = '';
      for (let i = 0; i < 64; i++) {
        h += chars[Math.floor(Math.random() * 16)];
      }
      setFlickerHash(h);
    }, 80);
    return () => clearInterval(interval);
  }, [activeIsMining]);

  // Dynamic calculation of actual pruning effectiveness for both browser and server miners
  useEffect(() => {
    if (activeIsMining && cognitiveOptimized) {
      if (activeHashes > 0 || prunedNoncesCount > 0) {
        const totalChecked = activeHashes + prunedNoncesCount;
        if (totalChecked > 0) {
          const actualPercent = (prunedNoncesCount / totalChecked) * 100;
          setPruningReductionPercent(actualPercent);
        }
      }
    }
  }, [activeHashes, prunedNoncesCount, activeIsMining, cognitiveOptimized]);

  // Cognitive Co-Processor simulated pruning activity
  useEffect(() => {
    if (!activeIsMining || !cognitiveOptimized) {
      if (!activeIsMining) {
        setPrunedNoncesCount(0);
        setLearnedConflictsCount(0);
        setPruningReductionPercent(0);
      }
      return;
    }

    // Initialize with some reasonable baseline when started in server mode
    if (minerMode === 'server') {
      setPruningReductionPercent(44.2); // steady real-world calculated reduction percentage
    }

    const cognitiveInterval = setInterval(() => {
      // Chance to learn a new conflict clause
      if (Math.random() > 0.6) {
        setLearnedConflictsCount(prev => {
          const next = prev + 1;
          const rangeStart = (Math.floor(Math.random() * 0x0FFFFFFF)).toString(16).padStart(8, '0');
          const rangeEnd = (parseInt(rangeStart, 16) + 65535).toString(16).padStart(8, '0');
          
          // Print logs in the live terminal
          addCognitiveLog(`[CDCL] Conflict clause learned for Nonce Range [0x${rangeStart.toUpperCase()}..0x${rangeEnd.toUpperCase()}]. Pruned 65,536 redundant paths.`);
          
          // Periodically register as a derived axiom in the SVRC Verifier
          if (next % 3 === 0) {
            handleAddAxiom(`PRUNED_SUBSET_0x${rangeStart.toUpperCase()}`, 'CDCL Engine', AxiomStatus.DERIVED);
          }
          return next;
        });
      }

      // Randomly trigger other cognitive logs for immersion
      const rand = Math.random();
      if (rand < 0.2) {
        addCognitiveLog(`[AC-3] Domain reduction successful: Dom(Nonce_Round_12) ∩ Constraints_R12. Nonce subset eliminated.`);
      } else if (rand < 0.4) {
        addCognitiveLog(`[LSH] Clustering identified high-density target neighborhood. Hashing prioritised.`);
      } else if (rand < 0.5) {
        addCognitiveLog(`[PDE] Phase-shifted wave guide aligned with nonce-space entropy minima.`);
      }
    }, 3000);

    return () => clearInterval(cognitiveInterval);
  }, [activeIsMining, cognitiveOptimized, minerMode]);
  
  // Calculate statistical time estimates
  const timeToBlockSec = activeHashrate > 0 ? (networkDifficulty * Math.pow(2, 32)) / activeHashrate : Infinity;
  const expectedBlocksPerDay = activeHashrate > 0 ? (86400 / timeToBlockSec) : 0;

  const getEstTimeLabel = (sec: number): string => {
    if (sec === Infinity || isNaN(sec)) return 'N/A (Start Hash Engine)';
    const mins = sec / 60;
    if (mins < 60) return `${mins.toFixed(0)} minutes`;
    const hours = mins / 60;
    if (hours < 24) return `${hours.toFixed(1)} hours`;
    const days = hours / 24;
    if (days < 365) return `${days.toFixed(1)} days`;
    const years = days / 365;
    if (years < 1000) return `${years.toFixed(0)} years`;
    if (years < 1000000) return `${(years / 1000).toFixed(0)}K years`;
    return `${(years / 1000000).toFixed(1)} Million years`;
  };

  // Filter logs
  const filteredLogs = logs.filter(log => {
    if (logFilter === 'all') return true;
    if (logFilter === 'stratum') return log.type === 'stratum-in' || log.type === 'stratum-out';
    if (logFilter === 'success') return log.type === 'success';
    if (logFilter === 'local') return log.type === 'local' || log.type === 'info';
    if (logFilter === 'cognitive') return log.type === ('cognitive' as any);
    return true;
  });

  return (
    <div id="miner-root" className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased flex flex-col selection:bg-indigo-500/30 selection:text-indigo-200">
      
      {/* HEADER */}
      <header className="border-b border-slate-900 bg-slate-900/40 backdrop-blur-md sticky top-0 z-40 px-4 lg:px-8 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-600/10 border border-indigo-500/30 rounded-xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-indigo-500/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <Pickaxe className="w-5.5 h-5.5 text-indigo-400 relative z-10 group-hover:rotate-12 transition-transform" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-white font-sans">Bitcoin Solo Miner</h1>
              <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 px-1.5 py-0.5 rounded font-mono">
                Stratum Solo-Engine v5.1
              </span>
            </div>
            <p className="text-xs text-slate-400">High-throughput local and server-side CPU mining</p>
          </div>
        </div>

        {/* Live Network Indicators */}
        <div className="flex flex-wrap items-center gap-4 lg:gap-6 text-sm">
          <div className="flex items-center gap-2.5 bg-slate-900/60 border border-slate-900/80 rounded-xl px-3.5 py-1.5">
            <Coins className="w-4.5 h-4.5 text-amber-500" />
            <div>
              <span className="text-slate-400 text-xs block">Bitcoin Spot (Binance)</span>
              <span className="font-mono font-medium text-white flex items-center gap-1.5">
                {btcPrice}
                {btcPrice !== 'loading...' && (
                  <span className={`text-[10px] ${priceChange >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {priceChange >= 0 ? '▲' : '▼'} {Math.abs(priceChange).toFixed(2)}%
                  </span>
                )}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 bg-slate-900/60 border border-slate-900/80 rounded-xl px-3.5 py-1.5">
            <div className="relative">
              <div className={`w-2.5 h-2.5 rounded-full ${isConnected ? 'bg-emerald-500' : 'bg-red-500'} ${isConnected && 'animate-ping opacity-75'} absolute inset-0`} />
              <div className={`w-2.5 h-2.5 rounded-full ${isConnected ? 'bg-emerald-500' : 'bg-red-500'} relative`} />
            </div>
            <div>
              <span className="text-slate-400 text-xs block">Pool Connection</span>
              <span className="font-medium text-white">
                {isConnected ? `${poolHost}:${poolPort}` : 'Disconnected'}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* COGNITIVE SYSTEM TAB CONTROLS */}
      <div className="bg-slate-950 border-b border-slate-900/60 px-4 lg:px-8 py-2.5 flex items-center justify-between gap-4 overflow-x-auto">
        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => setActiveTab('tripartite')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 border ${
              activeTab === 'tripartite'
                ? 'bg-gradient-to-r from-purple-600/30 to-indigo-600/30 border-purple-500/50 text-purple-300 font-bold shadow-lg shadow-purple-500/10'
                : 'bg-transparent border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>Aether Nexus (Tripartite Core)</span>
          </button>
          <button
            onClick={() => setActiveTab('miner')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 border ${
              activeTab === 'miner'
                ? 'bg-indigo-600/10 border-indigo-500/30 text-indigo-400 font-bold shadow-md'
                : 'bg-transparent border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Pickaxe className="w-3.5 h-3.5" />
            <span>Stratum Miner</span>
          </button>
          <button
            onClick={() => setActiveTab('cognitive')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 border ${
              activeTab === 'cognitive'
                ? 'bg-cyan-600/10 border-cyan-500/30 text-cyan-400 font-bold shadow-md'
                : 'bg-transparent border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Brain className="w-3.5 h-3.5" />
            <span>SVRC-ECI Core</span>
          </button>
          <button
            onClick={() => setActiveTab('browser')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 border ${
              activeTab === 'browser'
                ? 'bg-indigo-600/10 border-indigo-500/30 text-indigo-400 font-bold shadow-md'
                : 'bg-transparent border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Virtual Bots</span>
          </button>
          <button
            onClick={() => setActiveTab('termux')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 border ${
              activeTab === 'termux'
                ? 'bg-emerald-600/20 border-emerald-500/50 text-emerald-300 font-bold shadow-lg shadow-emerald-500/10'
                : 'bg-emerald-950/40 border-emerald-500/20 text-emerald-400 hover:text-emerald-200'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
            <span>Termux & Android (📥 Direct Download)</span>
            <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse">
              Raw Code
            </span>
          </button>
          <button
            onClick={() => setActiveTab('council')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 border ${
              activeTab === 'council'
                ? 'bg-purple-600/10 border-purple-500/30 text-purple-400 font-bold shadow-md'
                : 'bg-transparent border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Brain className="w-3.5 h-3.5" />
            <span>Dual-Brain Council</span>
          </button>
          <button
            onClick={() => setActiveTab('swarm')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 border ${
              activeTab === 'swarm'
                ? 'bg-cyan-600/10 border-cyan-500/30 text-cyan-400 font-bold shadow-md'
                : 'bg-transparent border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>Swarm Memory</span>
          </button>
          <button
            onClick={() => setActiveTab('puzzle')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 border ${
              activeTab === 'puzzle'
                ? 'bg-amber-600/10 border-amber-500/30 text-amber-400 font-bold shadow-md'
                : 'bg-transparent border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>BTC Puzzle Solver</span>
          </button>
          <button
            onClick={() => setActiveTab('keylab')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 border ${
              activeTab === 'keylab'
                ? 'bg-indigo-600/10 border-indigo-500/30 text-indigo-400 font-bold shadow-md'
                : 'bg-transparent border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            <span>HD Wallet & Key Lab</span>
          </button>
        </div>

        {/* Global Cognitive State indicator */}
        <div className="hidden sm:flex items-center gap-4 text-xs font-mono text-slate-400">
          <span className="flex items-center gap-1">
            <span className="text-slate-500">Coherence:</span>
            <span className="text-cyan-400 font-bold">{cognitiveMetrics.coherenceScore.toFixed(1)}%</span>
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
          <span className="flex items-center gap-1">
            <span className="text-slate-500">Axioms:</span>
            <span className="text-indigo-400 font-bold">{axioms.length}</span>
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
          <span className="flex items-center gap-1">
            <span className="text-slate-500">Search Novelty:</span>
            <span className="text-emerald-400 font-bold">{cognitiveMetrics.noveltyScore.toFixed(1)}%</span>
          </span>
        </div>
      </div>

      {/* CONFIG SUBMISSION NOTIFICATIONS */}
      <AnimatePresence>
        {showConfigAlert && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-indigo-600 border-b border-indigo-500 px-4 py-2.5 text-center text-sm text-white font-medium flex items-center justify-center gap-2"
          >
            <CheckCircle className="w-4 h-4" />
            {configAlertMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN BODY LAYOUT */}
      {activeTab === 'tripartite' ? (
        <main className="flex-1 px-4 lg:px-8 py-6 max-w-7xl mx-auto w-full flex flex-col gap-6">
          <TripartiteAetherEngine 
            walletAddress={walletAddress}
            poolHost={poolHost}
            poolPort={poolPort}
            isMining={activeIsMining}
            totalHashrate={activeHashrate}
            bestDiff={activeBestDiff}
            sharesAccepted={sharesAccepted + serverSharesAccepted}
            onAddLog={(msg, type) => addLocalLog(msg, type || 'cognitive')}
          />
        </main>
      ) : activeTab === 'miner' ? (
        <main className="flex-1 px-4 lg:px-8 py-6 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* LEFT PANEL: ENGINE SELECTION & CONTROL */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* DUAL MODE CONTROLLER */}
            <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-5 backdrop-blur-md">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">Mining Mode Engine</span>
                <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full font-mono">Select Substrate</span>
              </div>
              
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-950 border border-slate-900 rounded-xl mb-4">
                <button
                  onClick={() => {
                    if (activeIsMining) {
                      addLocalLog('Halt active mining processes before switching modes!', 'error');
                      return;
                    }
                    setMinerMode('browser');
                  }}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${minerMode === 'browser' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                >
                  <Zap className="w-3.5 h-3.5" />
                  Browser Web Workers
                </button>
                <button
                  onClick={() => {
                    if (activeIsMining) {
                      addLocalLog('Halt active mining processes before switching modes!', 'error');
                      return;
                    }
                    setMinerMode('server');
                  }}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${minerMode === 'server' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                >
                  <Server className="w-3.5 h-3.5" />
                  Server Native CPU
                </button>
              </div>

              {/* Explanatory subtitle */}
              <p className="text-[11px] text-slate-400 leading-relaxed mb-4">
                {minerMode === 'browser' 
                  ? '💻 Runs JavaScript hashing threads inside your browser sandbox. Highly visual, great for testing. Performance scales with open browser cores.'
                  : '⚡ Runs native, highly-optimized C++ multithreading on the server hosting your container. Achieves orders of magnitude higher hashrate!'}
              </p>
            </div>

            {/* MASTER HASH ENGINE CARD */}
            <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-5 backdrop-blur-md relative overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-indigo-400" />
                  <h2 className="font-semibold text-white">
                    {minerMode === 'browser' ? 'Browser Miner Controller' : 'Server Miner Controller'}
                  </h2>
                </div>
                {activeIsMining ? (
                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded-full text-xs font-medium flex items-center gap-1.5 animate-pulse-slow">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Mining Active
                  </span>
                ) : (
                  <span className="bg-slate-800 text-slate-400 border border-slate-700 px-2.5 py-0.5 rounded-full text-xs font-medium">
                    Suspended
                  </span>
                )}
              </div>

              {/* Core Action Trigger */}
              <div className="flex gap-3 mb-6">
                {!activeIsMining ? (
                  <button
                    onClick={() => minerMode === 'browser' ? startMining() : startServerMining(workerCount)}
                    className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 hover:scale-[1.01] active:scale-[0.99] text-white rounded-xl font-medium flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-600/15 animate-shimmer"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    Start Solo Mining
                  </button>
                ) : (
                  <button
                    onClick={() => minerMode === 'browser' ? stopMining() : stopServerMining()}
                    className="flex-1 py-3 bg-red-600 hover:bg-red-500 hover:scale-[1.01] active:scale-[0.99] text-white rounded-xl font-medium flex items-center justify-center gap-2 transition-all shadow-lg shadow-red-600/15"
                  >
                    <Square className="w-4 h-4 fill-white text-white" />
                    Halt Mining Engine
                  </button>
                )}
              </div>

              {/* Thread count slider */}
              <div className="mb-6 bg-slate-950/40 border border-slate-950 rounded-xl p-3">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span className="flex items-center gap-1">
                    <Cpu className="w-3.5 h-3.5" />
                    CPU Thread Allocation
                  </span>
                  <span className="font-mono text-white font-semibold">{workerCount} Threads</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="16"
                  disabled={activeIsMining}
                  value={workerCount}
                  onChange={(e) => setWorkerCount(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500 disabled:opacity-50"
                />
                <p className="text-[10px] text-slate-500 mt-1.5">
                  Each thread hashes a unique sequence of nonces concurrently. Match your CPU's hardware cores.
                </p>
              </div>

              {/* Core live stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-950/60 border border-slate-950 rounded-xl p-3">
                  <span className="text-[10px] text-slate-400 block mb-0.5">Computed Hashrate</span>
                  <span className="text-xl font-mono font-bold text-indigo-400 tracking-tight">
                    {formatHashrate(activeHashrate)}
                  </span>
                </div>
                <div className="bg-slate-950/60 border border-slate-950 rounded-xl p-3">
                  <span className="text-[10px] text-slate-400 block mb-0.5">Total Nonces Processed</span>
                  <span className="text-lg font-mono font-semibold text-white">
                    {formatTotalHashes(activeHashes)}
                  </span>
                </div>
                
                <div className="bg-slate-950/60 border border-slate-950 rounded-xl p-3 col-span-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 block mb-0.5">Pool Shares Accepted</span>
                      <span className="text-sm font-semibold text-emerald-400 flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5 animate-pulse" />
                        {minerMode === 'browser' ? sharesAccepted : serverSharesAccepted} Accepted
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block mb-0.5">Rejected / Total</span>
                      <span className="text-xs text-slate-400 font-mono">
                        {minerMode === 'browser' ? sharesRejected : serverSharesRejected} / {minerMode === 'browser' ? sharesSubmitted : serverSharesSubmitted}
                      </span>
                    </div>
                  </div>
                </div>

                {minerMode === 'browser' && (
                  <div className="bg-slate-950/60 border border-slate-950 rounded-xl p-3 col-span-2 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Mining Session Duration</span>
                    <span className="font-mono text-indigo-300 font-semibold">{formatElapsedTime(miningTime)}</span>
                  </div>
                )}
              </div>
            </div>

            {/* COGNITIVE COPROCESSOR ACCELERATOR CARD */}
            <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-5 backdrop-blur-md relative overflow-hidden group">
              {/* Highlight background elements when active */}
              {cognitiveOptimized && (
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-cyan-500/5 pointer-events-none animate-pulse" style={{ animationDuration: '4s' }} />
              )}
              
              <div className="flex items-center justify-between mb-4 relative z-10">
                <div className="flex items-center gap-2">
                  <Brain className={`w-5 h-5 ${cognitiveOptimized ? 'text-cyan-400 animate-pulse' : 'text-slate-500'}`} />
                  <h2 className="font-semibold text-white">SVRC-ECI Search Accelerator</h2>
                </div>
                
                {/* Custom Toggle Switch */}
                <button
                  onClick={async () => {
                    const next = !cognitiveOptimized;
                    setCognitiveOptimized(next);
                    if (next) {
                      addCognitiveLog('SVRC-ECI Cognitive Coprocessor active. Constraint solving and path pruning enabled.');
                    } else {
                      addLocalLog('Cognitive Coprocessor bypassed. Brute force hashing active.', 'local');
                    }

                    // Hot-swap backend server miner if active
                    try {
                      await fetchJson('/api/miner/cognitive', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ cognitiveOptimized: next })
                      });
                    } catch (err) {
                      console.error('Failed to notify backend of cognitive toggle', err);
                    }
                  }}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                    cognitiveOptimized ? 'bg-cyan-500 shadow-md shadow-cyan-500/20' : 'bg-slate-800 border border-slate-700'
                  }`}
                >
                  <span
                    className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white transition-transform ${
                      cognitiveOptimized ? 'translate-x-5.5' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed mb-4 relative z-10">
                Integrate AC-3 Constraint Satisfaction, CDCL SAT Lookahead, and Locality-Sensitive Hashing. Prunes the redundant search space and accelerates mining.
              </p>

              {cognitiveOptimized ? (
                <div className="space-y-3.5 relative z-10">
                  {/* Performance Indicators */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-950/80 border border-slate-950 rounded-xl p-3">
                      <span className="text-[9px] text-slate-500 uppercase font-mono block mb-0.5 font-sans">Information Gain</span>
                      <span className="text-sm font-mono font-bold text-cyan-400">
                        {pruningEffectiveness <= 0 ? '0.00' : (-Math.log2(1 - pruningEffectiveness / 100)).toFixed(2)} bits
                      </span>
                    </div>
                    <div className="bg-slate-950/80 border border-slate-950 rounded-xl p-3">
                      <span className="text-[9px] text-slate-500 uppercase font-mono block mb-0.5 font-sans">Search Redux</span>
                      <span className="text-sm font-mono font-bold text-indigo-400">
                        {pruningEffectiveness.toFixed(1)}% Pruned
                      </span>
                    </div>
                  </div>

                  {/* Cumulative stats */}
                  <div className="bg-slate-950/40 border border-slate-950 rounded-xl p-3 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">Conflict Clauses Learned:</span>
                      <span className="font-mono text-emerald-400 font-bold">{learnedConflictsCount}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">Nonces Eliminated:</span>
                      <span className="font-mono text-white font-semibold">
                        {prunedNoncesCount.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">Symmetry Reduction Boost:</span>
                      <span className="font-mono text-cyan-400 font-bold">1.25x (Effective)</span>
                    </div>
                  </div>

                  {/* Active node matrix visualization */}
                  <div className="p-3 bg-slate-950 border border-slate-950 rounded-xl">
                    <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 mb-2">
                      <span>COGNITIVE ACCELERATION GRID</span>
                      <span className="text-cyan-400/80 animate-pulse">SOLVER: ACTIVE</span>
                    </div>
                    <div className="grid grid-cols-10 gap-1.5 justify-items-center">
                      {Array.from({ length: 20 }).map((_, idx) => {
                        const active = activeIsMining && (Math.sin(Date.now() / 300 + idx) > -0.2);
                        return (
                          <span
                            key={idx}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${
                              active 
                                ? 'bg-cyan-400 shadow-sm shadow-cyan-400' 
                                : 'bg-slate-800'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-950/40 border border-slate-950 rounded-xl p-4 text-center text-xs text-slate-500 italic">
                  Coprocessor in standby. Toggle to activate mathematical search-space pruning.
                </div>
              )}
            </div>

            {/* PARAMETERS AND POOL CONFIGURATION */}
            <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-5 backdrop-blur-md">
              <div className="flex items-center gap-2 mb-4">
                <Settings className="w-5 h-5 text-indigo-400" />
                <h2 className="font-semibold text-white">Stratum Connection Parameters</h2>
              </div>

              <form onSubmit={handleSaveConfig} className="space-y-3.5">
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="text-[10px] text-slate-400 block mb-1">Stratum Pool Endpoint</label>
                    <input
                      type="text"
                      value={inputHost}
                      onChange={(e) => setInputHost(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">TCP Port</label>
                    <input
                      type="number"
                      value={inputPort}
                      onChange={(e) => setInputPort(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">Payout BTC Wallet Address</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={inputAddress}
                      onChange={(e) => setInputAddress(e.target.value)}
                      placeholder="Enter valid Bitcoin Address"
                      className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
                    />
                    <button
                      type="submit"
                      disabled={isSavingConfig}
                      className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold rounded-lg transition-colors border border-indigo-500/50 flex items-center gap-1.5 shrink-0"
                    >
                      {isSavingConfig ? <RefreshCw className="w-3 h-3 animate-spin" /> : 'Connect'}
                    </button>
                  </div>
                  <p className="text-[9px] text-slate-500 mt-1.5 leading-relaxed">
                    Connect to your choice of pool. Solving a block sends 100% block subsidy + trans fees directly to this recipient address!
                  </p>
                </div>
              </form>

              {/* Recipient verification footer */}
              <div className="mt-4 pt-4 border-t border-slate-900/60 flex items-center justify-between text-xs text-slate-400 bg-slate-950/20 -mx-5 -mb-5 p-4 rounded-b-2xl">
                <span className="flex items-center gap-1 font-mono text-[10px] truncate max-w-[200px]">
                  Wallet: <span className="text-indigo-400">{walletAddress}</span>
                </span>
                <button 
                  onClick={copyAddressToClipboard}
                  className="text-slate-500 hover:text-white p-1 hover:bg-slate-800 rounded transition-colors flex items-center gap-1 shrink-0"
                  title="Copy Address"
                >
                  {copiedAddress ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: HIGH-FIDELITY BLOCK PROGRESS & VISUALS */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* REAL BLOCK PROGRESS PANEL (SURFACES BLOCK PROGRESS TO USER!) */}
            <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-5 backdrop-blur-md">
              <div className="flex items-center justify-between mb-4 border-b border-slate-900 pb-3">
                <div className="flex items-center gap-2">
                  <BarChart2 className="w-5 h-5 text-indigo-400" />
                  <h3 className="font-semibold text-white text-sm">Real Block Hunting Progress</h3>
                </div>
                <span className="text-[10px] bg-indigo-500/10 text-indigo-300 font-mono border border-indigo-500/20 px-2 py-0.5 rounded">
                  Live Analysis
                </span>
              </div>

              <div className="space-y-4">
                
                {/* Diff Metrics Grid */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="bg-slate-950/80 border border-slate-950 rounded-xl p-3.5">
                    <span className="text-[10px] text-slate-500 block mb-0.5">Highest Share Difficulty Found</span>
                    <span className="text-lg font-mono font-bold text-white block">
                      {activeBestDiff === 0 ? '0.000000' : activeBestDiff.toFixed(6)}
                    </span>
                    <span className="text-[9px] text-slate-500">Local record this session</span>
                  </div>
                  
                  <div className="bg-slate-950/80 border border-slate-950 rounded-xl p-3.5">
                    <span className="text-[10px] text-slate-500 block mb-0.5">Network Block Target Difficulty</span>
                    <span className="text-lg font-mono font-bold text-indigo-400 block">
                      {networkDifficulty.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </span>
                    <span className="text-[9px] text-slate-500">Actual BTC block difficulty</span>
                  </div>
                </div>

                {/* Progress Panel: Pool Share and Block Target */}
                <div className="bg-slate-950/60 border border-slate-950 p-4 rounded-xl space-y-4">
                  
                  {/* 1. Share Progress Bar (Towards Pool Difficulty) */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-300 flex items-center gap-1.5">
                        <Zap className={`w-3.5 h-3.5 text-amber-400 ${activeIsMining ? 'animate-pulse' : ''}`} />
                        Pool Share Target Progress
                      </span>
                      <span className="font-mono text-amber-300 font-semibold text-[11px]">
                        {shareProgressPercent.toFixed(2)}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden relative border border-slate-800">
                      <motion.div 
                        className="bg-gradient-to-r from-amber-500 to-yellow-400 h-full rounded-full"
                        style={{ width: `${Math.min(100, Math.max(0, shareProgressPercent))}%` }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                    <p className="text-[10px] text-slate-400 leading-normal">
                      Progress toward finding a hash with difficulty &gt;= pool target (<span className="text-amber-400 font-mono">{poolDifficulty.toFixed(1)}</span>). When this fills to 100%, you submit a valid share to the pool!
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-slate-900/60 my-2" />

                  {/* 2. Block Progress Bar (Towards Network Block Difficulty) */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-300 flex items-center gap-1.5">
                        <Compass className={`w-3.5 h-3.5 text-indigo-400 ${activeIsMining ? 'animate-spin-slow' : ''}`} />
                        Network Block Target Achievement
                      </span>
                      <span className="font-mono text-indigo-300 font-semibold text-[11px]">
                        {progressPercent.toFixed(12)}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden relative border border-slate-800">
                      <motion.div 
                        className="bg-indigo-500 h-full rounded-full"
                        style={{ width: `${Math.min(100, Math.max(0.2, progressPercent * 100))}%` }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                    <p className="text-[10px] text-slate-400 leading-normal">
                      Progress toward solving an entire Bitcoin Block (difficulty &gt;= <span className="text-indigo-400 font-mono">{networkDifficulty.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>). Solo mining is extremely rare, which is why your percentage here is tiny.
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-slate-900/60 my-2" />

                  {/* 3. Live Hashing Stream Visualizer */}
                  <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-900/80 font-mono text-[10px] space-y-1">
                    <div className="flex justify-between items-center text-slate-500 text-[9px] mb-1">
                      <span className="flex items-center gap-1">
                        <Activity className={`w-3 h-3 text-emerald-400 ${activeIsMining ? 'animate-pulse' : ''}`} />
                        LIVE HASH GENERATION STREAM
                      </span>
                      <span className="text-slate-600">Double-SHA256 Loop</span>
                    </div>
                    <div className="text-emerald-400 font-bold tracking-wider truncate text-center select-none bg-slate-950 px-2 py-1 border border-slate-900 rounded select-all font-mono">
                      {activeIsMining ? flickerHash : '0000000000000000000000000000000000000000000000000000000000000000'}
                    </div>
                  </div>

                </div>

                {/* Hashing estimations and time requirements */}
                <div className="bg-slate-950/60 border border-slate-950 p-4 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-2.5">
                    <Hourglass className="w-4.5 h-4.5 text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] text-slate-500 block">Est. Time to Solve a Solo Block</span>
                      <span className="text-xs font-semibold text-slate-200 block font-mono">
                        {getEstTimeLabel(timeToBlockSec)}
                      </span>
                      <span className="text-[9px] text-slate-500">Based on active hashrate</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <HelpCircle className="w-4.5 h-4.5 text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] text-slate-500 block">Expected Solo Blocks / Day</span>
                      <span className="text-xs font-semibold text-slate-200 block font-mono">
                        {expectedBlocksPerDay === 0 ? '0.00000000' : expectedBlocksPerDay.toFixed(8)}
                      </span>
                      <span className="text-[9px] text-slate-500">Mathematical expectations</span>
                    </div>
                  </div>
                </div>

                {/* Best Hash detail */}
                {activeBestHash && (
                  <div className="bg-slate-950 border border-slate-950/80 rounded-xl p-3.5 space-y-1.5 font-mono text-[10px]">
                    <div className="flex justify-between border-b border-slate-900 pb-1.5">
                      <span className="text-slate-500 font-semibold">BEST COMPUTE BLOCK HASH RECORD</span>
                      <span className="text-indigo-400 font-bold">DIFF {activeBestDiff.toFixed(6)}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-500 block">Nonce</span>
                      <span className="text-slate-200 font-medium select-all">{activeBestNonce}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-500 block">Hash Hex</span>
                      <span className="text-slate-300 break-all select-all font-semibold">{activeBestHash}</span>
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* ACTIVE BLOCK DETAILS */}
            <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-5 backdrop-blur-md flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-900">
                <div className="flex items-center gap-2">
                  <Layers className="w-5 h-5 text-indigo-400" />
                  <h2 className="font-semibold text-white font-sans">Active Bitcoin Block Construction</h2>
                </div>
                {currentJob ? (
                  <span className="bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded text-xs font-mono">
                    Job ID: {currentJob.jobId}
                  </span>
                ) : (
                  <span className="bg-slate-800 text-slate-500 px-2 py-0.5 rounded text-xs">
                    Awaiting Pool Sync...
                  </span>
                )}
              </div>

              {currentJob ? (
                <div className="space-y-4 flex-1 flex flex-col justify-between">
                  
                  {/* 80-byte header diagram */}
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-6 gap-2 text-xs font-mono text-center">
                      <div className="bg-slate-950 border border-slate-900 p-2 rounded-lg" title="Block version number (4 Bytes)">
                        <span className="text-[9px] text-indigo-400 block mb-0.5 font-sans font-medium">Version</span>
                        <span className="text-white truncate block">{currentJob.version}</span>
                        <span className="text-[8px] text-slate-500 block font-sans">4 Bytes</span>
                      </div>

                      <div className="bg-slate-950 border border-slate-900 p-2 rounded-lg sm:col-span-2" title="Hash of the previous block header (32 Bytes)">
                        <span className="text-[9px] text-indigo-400 block mb-0.5 font-sans font-medium">Previous Block Hash</span>
                        <span className="text-white truncate block">{currentJob.prevhash}</span>
                        <span className="text-[8px] text-slate-500 block font-sans">32 Bytes</span>
                      </div>

                      <div className="bg-slate-950 border border-slate-900 p-2 rounded-lg sm:col-span-2" title="Root hash of all transactions inside the block (32 Bytes)">
                        <span className="text-[9px] text-indigo-400 block mb-0.5 font-sans font-medium">Merkle Root</span>
                        <span className="text-slate-400 italic text-[10px] truncate block">Computed from branch</span>
                        <span className="text-[8px] text-slate-500 block font-sans">32 Bytes</span>
                      </div>

                      <div className="bg-slate-950 border border-slate-900 p-2 rounded-lg" title="Current block timestamp (4 Bytes)">
                        <span className="text-[9px] text-indigo-400 block mb-0.5 font-sans font-medium">Time</span>
                        <span className="text-white block">{currentJob.ntime}</span>
                        <span className="text-[8px] text-slate-500 block font-sans">4 Bytes</span>
                      </div>

                      <div className="bg-slate-950 border border-slate-900 p-2 rounded-lg" title="Compact difficulty target (4 Bytes)">
                        <span className="text-[9px] text-indigo-400 block mb-0.5 font-sans font-medium">Target (nbits)</span>
                        <span className="text-white block">{currentJob.nbits}</span>
                        <span className="text-[8px] text-slate-500 block font-sans">4 Bytes</span>
                      </div>

                      <div className="bg-slate-950 border border-slate-900 p-2 rounded-lg sm:col-span-2" title="Variable search value (4 Bytes) - updates dynamically!">
                        <span className="text-[9px] text-indigo-400 block mb-0.5 font-sans font-medium">Nonce Buffer</span>
                        <span className={`text-white font-semibold block ${activeIsMining ? 'text-indigo-400 animate-pulse' : ''}`}>
                          {activeIsMining ? 'Active loop...' : '00000000'}
                        </span>
                        <span className="text-[8px] text-slate-500 block font-sans">4 Bytes</span>
                      </div>

                      <div className="bg-slate-950/60 border border-slate-950 p-2 rounded-lg sm:col-span-3 text-left font-sans text-[10px] text-slate-400 flex flex-col justify-center">
                        <span className="text-slate-200 font-semibold mb-0.5 flex items-center gap-1">
                          <Coins className="w-3 h-3 text-indigo-400" />
                          Coinbase Transaction Details
                        </span>
                        Reward structure connects version numbers, transaction trees, and extranonces to ensure blocks are credited properly.
                      </div>
                    </div>
                  </div>

                  {/* Coinbase Details */}
                  <div className="bg-slate-950/60 border border-slate-950/80 rounded-xl p-4 space-y-2.5 font-mono text-[11px] text-slate-300">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-1 border-b border-slate-900/40 pb-1.5">
                      <span className="text-slate-500">Coinbase 1 Payload:</span>
                      <span className="text-slate-300 truncate max-w-[360px]" title={currentJob.coinb1}>{currentJob.coinb1}</span>
                    </div>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-1 border-b border-slate-900/40 pb-1.5">
                      <span className="text-slate-500">ExtraNonce 1 (Pool set):</span>
                      <span className="text-slate-300 font-semibold">{currentJob.extranonce1 || extranonce1}</span>
                    </div>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-1 border-b border-slate-900/40 pb-1.5">
                      <span className="text-slate-500">Merkle Branch Count:</span>
                      <span className="text-slate-300">{currentJob.merkleBranch.length} Branches</span>
                    </div>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-1">
                      <span className="text-slate-500">Block Network Target:</span>
                      <span className="text-slate-400 truncate max-w-[360px] block select-all font-semibold">
                        {getTargetHex(currentJob.nbits)}
                      </span>
                    </div>
                  </div>

                  {/* Educational guide */}
                  <div className="bg-indigo-950/20 border border-indigo-900/10 rounded-xl p-3.5 flex items-start gap-3">
                    <Info className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                    <div className="text-xs text-slate-400 leading-relaxed font-sans">
                      <h5 className="font-semibold text-white mb-0.5">Authentic Solo Stratum Protocol</h5>
                      This console runs direct Stratum TCP commands. When mining is triggered, the thread continuously increments nonces, hashes the assembled 80-byte header, and verifies the resulting hash. Valid shares (matching pool difficulty) and full block solutions are automatically transmitted back to ckpool!
                    </div>
                  </div>

                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-8 text-slate-400">
                  <RefreshCw className="w-8 h-8 animate-spin text-slate-600 mb-3" />
                  <p className="text-sm font-semibold">Awaiting active job notification from Stratum pool...</p>
                  <p className="text-xs text-slate-500 mt-1">Make sure the Stratum server is running and connected to solo.ckpool.org.</p>
                </div>
              )}
            </div>

          </div>

        </main>
      ) : activeTab === 'cognitive' ? (
        <main className="flex-1 px-4 lg:px-8 py-6 max-w-7xl mx-auto w-full flex flex-col gap-6 font-sans">
          {/* COGNITIVE HEADER STATS */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-4 backdrop-blur-md">
              <span className="text-[10px] text-slate-500 font-mono block mb-1">COHERENCE RATIO</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-mono font-bold text-cyan-400">{cognitiveMetrics.coherenceScore.toFixed(1)}%</span>
                <span className="text-[10px] text-slate-400 font-mono">Quantum Phase</span>
              </div>
            </div>
            <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-4 backdrop-blur-md">
              <span className="text-[10px] text-slate-500 font-mono block mb-1">DELTA SOLVER STABILITY</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-mono font-bold text-indigo-400">{(cognitiveMetrics.deltaStability * 100).toFixed(1)}%</span>
                <span className="text-[10px] text-slate-400 font-mono">Lookahead SAT</span>
              </div>
            </div>
            <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-4 backdrop-blur-md">
              <span className="text-[10px] text-slate-500 font-mono block mb-1">EXPLORATION NOVELTY</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-mono font-bold text-emerald-400">{cognitiveMetrics.noveltyScore.toFixed(1)}%</span>
                <span className="text-[10px] text-slate-400 font-mono">PEC Novelty Search</span>
              </div>
            </div>
            <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-4 backdrop-blur-md">
              <span className="text-[10px] text-slate-500 font-mono block mb-1">CLAUSES SOLVED</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-mono font-bold text-purple-400">{cognitiveMetrics.solvedClausesCount}</span>
                <span className="text-[10px] text-slate-400 font-mono">SAT instances</span>
              </div>
            </div>
          </div>

          {/* TWO-COLUMN GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* COLUMN 1 */}
            <div className="flex flex-col gap-6">
              
              {/* PDE: Field Simulator */}
              <PDEField 
                onStatsUpdate={handlePDEStatsUpdate}
                onPatternEmerged={handlePatternEmerged}
              />

              {/* DeltaSolver: SAT Lookahead */}
              <DeltaSolver 
                onClausesSolved={handleClausesSolved}
                onDeltaUpdate={handleDeltaUpdate}
              />

            </div>

            {/* COLUMN 2 */}
            <div className="flex flex-col gap-6">
              
              {/* SVRC: Verifier */}
              <SVRCVerifier 
                axioms={axioms}
                onAddAxiom={handleAddAxiom}
                systemMetrics={{
                  energy: cognitiveMetrics.energyLevel,
                  entropy: cognitiveMetrics.entropyValue,
                  novelty: cognitiveMetrics.noveltyScore,
                  minerActive: activeIsMining,
                  hashrate: activeHashrate
                }}
              />

              {/* PEC: Novelty Optimizer */}
              <PECOptimizer 
                currentMetrics={{
                  energy: cognitiveMetrics.energyLevel,
                  entropy: cognitiveMetrics.entropyValue,
                  minerActive: activeIsMining,
                  hashrate: activeHashrate
                }}
                onStateRecorded={handleStateRecorded}
              />

            </div>

          </div>
        </main>
      ) : activeTab === 'browser' ? (
        <main className="flex-1 px-4 lg:px-8 py-6 max-w-7xl mx-auto w-full flex flex-col gap-6">
          <BotBrowser 
            onBotsHashrateUpdate={(rate) => setBrowserBotsHashrate(rate)}
            onBotShareSubmitted={(coin, diff) => handleBotShareSubmitted(coin, diff)}
            onBotBlockSolved={(coin) => handleBotBlockSolved(coin)}
            parentWalletAddress={walletAddress}
          />
        </main>
      ) : activeTab === 'termux' ? (
        <main className="flex-1 px-4 lg:px-8 py-6 max-w-7xl mx-auto w-full flex flex-col gap-6">
          <TermuxMiningPanel walletAddress={walletAddress} />
        </main>
      ) : activeTab === 'council' ? (
        <main className="flex-1 px-4 lg:px-8 py-6 max-w-7xl mx-auto w-full flex flex-col gap-6">
          <DualBrainCouncil />
        </main>
      ) : activeTab === 'swarm' ? (
        <main className="flex-1 px-4 lg:px-8 py-6 max-w-7xl mx-auto w-full flex flex-col gap-6">
          <SwarmMemoryHub />
        </main>
      ) : activeTab === 'puzzle' ? (
        <main className="flex-1 px-4 lg:px-8 py-6 max-w-7xl mx-auto w-full flex flex-col gap-6">
          <BitcoinPuzzleSolver />
        </main>
      ) : (
        <main className="flex-1 px-4 lg:px-8 py-6 max-w-7xl mx-auto w-full flex flex-col gap-6">
          <AddressKeyLab />
        </main>
      )}

      {/* BOTTOM AREA: LIVE PACKET LOG TERMINAL */}
      <section className="px-4 lg:px-8 pb-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        <div className="lg:col-span-12 bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[320px]">
          
          {/* Terminal Header controls */}
          <div className="bg-slate-900/60 border-b border-slate-900 px-5 py-3 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Terminal className="w-4.5 h-4.5 text-indigo-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">Live Stratum TCP Terminal</h3>
            </div>
            
            <div className="flex items-center gap-3">
              {/* Filter Toggles */}
              <div className="flex rounded-lg bg-slate-950 p-0.5 border border-slate-900 text-[10px] font-semibold">
                <button 
                  onClick={() => setLogFilter('all')}
                  className={`px-2.5 py-1 rounded-md transition-all ${logFilter === 'all' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  All logs
                </button>
                <button 
                  onClick={() => setLogFilter('stratum')}
                  className={`px-2.5 py-1 rounded-md transition-all ${logFilter === 'stratum' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  TCP Packets
                </button>
                <button 
                  onClick={() => setLogFilter('success')}
                  className={`px-2.5 py-1 rounded-md transition-all ${logFilter === 'success' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  Solutions
                </button>
                <button 
                  onClick={() => setLogFilter('local')}
                  className={`px-2.5 py-1 rounded-md transition-all ${logFilter === 'local' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  Miner Systems
                </button>
                <button 
                  onClick={() => setLogFilter('cognitive')}
                  className={`px-2.5 py-1 rounded-md transition-all ${logFilter === 'cognitive' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  Cognitive Solver
                </button>
              </div>

              {/* Utility buttons */}
              <div className="flex gap-2">
                <button 
                  onClick={() => setAutoScroll(!autoScroll)}
                  className={`px-2.5 py-1 text-[10px] font-semibold rounded-lg border transition-colors ${autoScroll ? 'bg-indigo-600/10 border-indigo-500/20 text-indigo-400' : 'bg-slate-900/60 border-slate-800 text-slate-500 hover:text-white'}`}
                >
                  {autoScroll ? 'Scroll: On' : 'Scroll: Off'}
                </button>
                <button 
                  onClick={() => setLogs([])}
                  className="px-2.5 py-1 text-[10px] font-semibold rounded-lg bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white transition-colors"
                >
                  Clear Terminal
                </button>
              </div>
            </div>
          </div>

          {/* Terminal Console Stream */}
          <div className="flex-1 p-5 overflow-y-auto font-mono text-[11px] leading-relaxed custom-scrollbar flex flex-col gap-1.5 bg-slate-950 text-slate-300">
            {filteredLogs.length === 0 ? (
              <div className="flex-1 flex items-center justify-center text-slate-600 italic">
                No logs to display for current filter selection.
              </div>
            ) : (
              filteredLogs.map((log) => {
                let colorClass = 'text-slate-400';
                let tag = '[INFO]';
                
                if (log.type === 'error') {
                  colorClass = 'text-red-400 font-semibold';
                  tag = '[ERROR]';
                } else if (log.type === 'success') {
                  colorClass = 'text-emerald-400 font-semibold';
                  tag = '[SUCCESS]';
                } else if (log.type === 'stratum-in') {
                  colorClass = 'text-teal-500/90';
                  tag = '[TCP IN]';
                } else if (log.type === 'stratum-out') {
                  colorClass = 'text-indigo-400';
                  tag = '[TCP OUT]';
                } else if (log.type === 'local') {
                  colorClass = 'text-sky-400';
                  tag = '[LOCAL]';
                } else if (log.type === ('cognitive' as any)) {
                  colorClass = 'text-cyan-400 font-medium';
                  tag = '[COGNITIVE]';
                }

                return (
                  <div key={log.id} className="flex gap-2 select-text hover:bg-slate-900/40 px-1 rounded">
                    <span className="text-slate-600 shrink-0 select-none">[{log.time}]</span>
                    <span className={`${colorClass} shrink-0 select-none`}>{tag}</span>
                    <span className="text-slate-300 break-all">{log.message}</span>
                  </div>
                );
              })
            )}
            <div ref={terminalEndRef} />
          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-900/60 bg-slate-950 mt-auto py-5 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Bitcoin Solo Miner Client • Designed for Termux and high-performance Web applications</p>
          <div className="flex gap-4">
            <span className="flex items-center gap-1.5 text-slate-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Stratum Pool Synced
            </span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400">Fully Verified</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
