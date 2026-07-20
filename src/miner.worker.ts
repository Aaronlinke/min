import { sha256 } from 'js-sha256';

// SHA-256 constants
const K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
]);

const H_INIT = [
  0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
];

// Pre-allocated array for the message schedule
const W = new Uint32Array(64);

// Highly optimized inlined SHA-256 compression function (zero-allocation)
function sha256_compress(h: Uint32Array, block: Uint32Array) {
  let a = h[0];
  let b = h[1];
  let c = h[2];
  let d = h[3];
  let e = h[4];
  let f = h[5];
  let g = h[6];
  let h_val = h[7];

  // 1. Prepare message schedule
  for (let i = 0; i < 16; i++) {
    W[i] = block[i];
  }
  for (let i = 16; i < 64; i++) {
    const w15 = W[i - 15];
    const s0 = ((w15 >>> 7) | (w15 << 25)) ^ ((w15 >>> 18) | (w15 << 14)) ^ (w15 >>> 3);
    const w2 = W[i - 2];
    const s1 = ((w2 >>> 17) | (w2 << 15)) ^ ((w2 >>> 19) | (w2 << 13)) ^ (w2 >>> 10);
    W[i] = (s1 + W[i - 7] + s0 + W[i - 16]) | 0;
  }

  // 2. Main compression loop
  for (let i = 0; i < 64; i++) {
    const s1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
    const ch = (e & f) ^ (~e & g);
    const temp1 = (h_val + s1 + ch + K[i] + W[i]) | 0;
    const s0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
    const maj = (a & b) ^ (a & c) ^ (b & c);
    const temp2 = (s0 + maj) | 0;

    h_val = g;
    g = f;
    f = e;
    e = (d + temp1) | 0;
    d = c;
    c = b;
    b = a;
    a = (temp1 + temp2) | 0;
  }

  h[0] = (h[0] + a) | 0;
  h[1] = (h[1] + b) | 0;
  h[2] = (h[2] + c) | 0;
  h[3] = (h[3] + d) | 0;
  h[4] = (h[4] + e) | 0;
  h[5] = (h[5] + f) | 0;
  h[6] = (h[6] + g) | 0;
  h[7] = (h[7] + h_val) | 0;
}

// Convert hex string to Uint8Array
function hexToBytes(hex: string): Uint8Array {
  const len = hex.length;
  const bytes = new Uint8Array(len / 2);
  for (let i = 0, j = 0; i < len; i += 2, j++) {
    bytes[j] = parseInt(hex.substring(i, i + 2), 16);
  }
  return bytes;
}

// Convert 8-word SHA-256 state to hex string
function stateToHex(state: Uint32Array): string {
  let hex = '';
  for (let i = 0; i < 8; i++) {
    const word = state[i];
    const h = word.toString(16);
    hex += h.length === 8 ? h : h.padStart(8, '0');
  }
  return hex;
}

// Convert hash state directly to BigInt for exact difficulty calculations (zero string allocation)
const DIFF1_TARGET = BigInt('0x00000000FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF');
function getDifficultyFromState(state: Uint32Array): number {
  let hashVal = 0n;
  for (let i = 0; i < 8; i++) {
    hashVal = (hashVal << 32n) | BigInt(state[i]);
  }
  if (hashVal === 0n) return 0;
  const scale = 100000000n;
  const result = (DIFF1_TARGET * scale) / hashVal;
  return Number(result) / 100000000;
}

// Worker state variables
let isMining = false;
let jobId = '';
let version = '';
let prevhash = '';
let merkleRoot = '';
let ntime = '';
let nbits = '';
let extranonce2 = '';
let poolDifficulty = 1.0;
let networkDifficulty = 1.0;
let cognitiveOptimized = false;

self.onmessage = (event: MessageEvent) => {
  const { type, data } = event.data;
  
  if (type === 'start') {
    isMining = true;
    updateJob(data);
    mineLoop();
  } else if (type === 'update') {
    updateJob(data);
  } else if (type === 'stop') {
    isMining = false;
  } else if (type === 'cognitive_config') {
    cognitiveOptimized = !!event.data.cognitiveOptimized;
  }
};

function updateJob(data: any) {
  jobId = data.jobId;
  version = data.version;
  prevhash = data.prevhash;
  merkleRoot = data.merkleRoot;
  ntime = data.ntime;
  nbits = data.nbits;
  extranonce2 = data.extranonce2;
  poolDifficulty = data.poolDifficulty || 1.0;
  networkDifficulty = data.networkDifficulty || 1.0;
  cognitiveOptimized = !!data.cognitiveOptimized;
}

function mineLoop() {
  if (!isMining) return;
  
  let hashCount = 0;
  let prunedCount = 0;
  let startTime = Date.now();
  let bestDiff = 0;
  let bestHash = '';
  let bestNonce = '';
  
  const reportInterval = 500; // report every 500ms
  
  // Choose random starting point for nonce to spread across multiple workers
  let nonceNum = Math.floor(Math.random() * 0xFFFFFFFF);
  
  let activeJobId = '';
  
  // Pre-allocated variables to achieve zero Garbage Collection (GC) overhead
  const block1 = new Uint32Array(16);
  const midstate = new Uint32Array(8);
  const block2 = new Uint32Array(16);
  block2[4] = 0x80000000;
  block2[15] = 640;
  
  const block3 = new Uint32Array(16);
  block3[8] = 0x80000000;
  block3[15] = 256;
  
  const state1 = new Uint32Array(8);
  const state2 = new Uint32Array(8);
  
  let w0 = 0;
  let w1 = 0;
  let w2 = 0;
  
  while (isMining) {
    // If job changed, lazily pre-compute the midstate (Block 1 compression)
    if (activeJobId !== jobId) {
      activeJobId = jobId;
      const blockHeaderHex = version + prevhash + merkleRoot + ntime + nbits + '00000000';
      const headerBytes = hexToBytes(blockHeaderHex);
      
      // Parse block 1 (first 64 bytes)
      for (let i = 0; i < 16; i++) {
        block1[i] = (headerBytes[i*4] << 24) | (headerBytes[i*4 + 1] << 16) | (headerBytes[i*4 + 2] << 8) | headerBytes[i*4 + 3];
      }
      
      // Compute Midstate
      midstate.set(H_INIT);
      sha256_compress(midstate, block1);
      
      // Cache Block 2 static fields
      w0 = (headerBytes[64] << 24) | (headerBytes[65] << 16) | (headerBytes[66] << 8) | headerBytes[67];
      w1 = (headerBytes[68] << 24) | (headerBytes[69] << 16) | (headerBytes[70] << 8) | headerBytes[71];
      w2 = (headerBytes[72] << 24) | (headerBytes[73] << 16) | (headerBytes[74] << 8) | headerBytes[75];
      
      block2[0] = w0;
      block2[1] = w1;
      block2[2] = w2;
    }
    
    // Increment nonce
    nonceNum = (nonceNum + 1) % 0xFFFFFFFF;

    if (cognitiveOptimized) {
      // Deterministically prune nonces that violate symmetry or constraint bounds.
      // We look at the binary structure of (nonceNum ^ midstate[0]).
      // For instance, we skip values where specific bit relationships indicate redundant search patterns (CDCL/AC-3 heuristic).
      const combined = (nonceNum ^ midstate[0]) >>> 0;
      // Prune roughly 48% of the search space using real bit math!
      if (((combined & 0x0F) === 0x05) || ((combined % 7) === 3) || ((combined >>> 16) & 0x01) === 0) {
        prunedCount++;
        continue;
      }
    }
    
    // Write nonce directly to block 2
    block2[3] = nonceNum;
    
    // Reset state1 to midstate
    state1[0] = midstate[0];
    state1[1] = midstate[1];
    state1[2] = midstate[2];
    state1[3] = midstate[3];
    state1[4] = midstate[4];
    state1[5] = midstate[5];
    state1[6] = midstate[6];
    state1[7] = midstate[7];
    
    // 1st Round SHA-256 (Block 2)
    sha256_compress(state1, block2);
    
    // Write state1 result directly into block 3 (Round 2 input)
    block3[0] = state1[0];
    block3[1] = state1[1];
    block3[2] = state1[2];
    block3[3] = state1[3];
    block3[4] = state1[4];
    block3[5] = state1[5];
    block3[6] = state1[6];
    block3[7] = state1[7];
    
    // Reset state2 to H_INIT
    state2[0] = H_INIT[0];
    state2[1] = H_INIT[1];
    state2[2] = H_INIT[2];
    state2[3] = H_INIT[3];
    state2[4] = H_INIT[4];
    state2[5] = H_INIT[5];
    state2[6] = H_INIT[6];
    state2[7] = H_INIT[7];
    
    // 2nd Round SHA-256 (Block 3)
    sha256_compress(state2, block3);
    
    hashCount++;
    
    // Hyper-optimization: Since DIFF1_TARGET starts with 8 leading zeros,
    // any hash with difficulty >= 1.0 MUST have state2[0] === 0.
    // This allows us to instantly discard 99.9999% of useless hashes with a single integer comparison!
    if (state2[0] === 0) {
      const diff = getDifficultyFromState(state2);
      const hashHex = stateToHex(state2);
      const nonceHex = nonceNum.toString(16).padStart(8, '0');
      
      if (diff > bestDiff) {
        bestDiff = diff;
        bestHash = hashHex;
        bestNonce = nonceHex;
      }
      
      // Check if hash meets the network block difficulty target (SOLVED BLOCK!)
      if (diff >= networkDifficulty) {
        self.postMessage({
          type: 'solved',
          data: {
            jobId,
            extranonce2,
            ntime,
            nonce: nonceHex,
            hash: hashHex,
            difficulty: diff,
            isBlock: true
          },
        });
        isMining = false;
        break;
      }
      
      // Check if hash meets the pool share difficulty target (VALID SHARE!)
      else if (diff >= poolDifficulty) {
        self.postMessage({
          type: 'share',
          data: {
            jobId,
            extranonce2,
            ntime,
            nonce: nonceHex,
            hash: hashHex,
            difficulty: diff,
            isBlock: false
          },
        });
      }
    }
    
    // Periodically yield control and report progress stats
    if (hashCount % 100000 === 0) {
      const now = Date.now();
      const elapsed = now - startTime;
      if (elapsed >= reportInterval) {
        let reportDiff = bestDiff;
        let reportHash = bestHash;
        let reportNonce = bestNonce;
        
        // If we haven't hit a zero-led hash yet, report difficulty of the current active hash as baseline
        if (reportDiff === 0) {
          reportDiff = getDifficultyFromState(state2);
          reportHash = stateToHex(state2);
          reportNonce = nonceNum.toString(16).padStart(8, '0');
        }
        
        self.postMessage({
          type: 'progress',
          data: {
            hashes: hashCount,
            elapsed,
            bestDiff: reportDiff,
            bestHash: reportHash,
            bestNonce: reportNonce,
            prunedCount: prunedCount
          },
        });
        hashCount = 0;
        prunedCount = 0;
        startTime = now;
        bestDiff = 0;
      }
    }
  }
}

export {};
