import { sha256 } from 'js-sha256';

// Helper to reverse bytes of a hex string (little-endian conversion)
export function reverseBytes(hex: string): string {
  const len = hex.length;
  let result = '';
  for (let i = len - 2; i >= 0; i -= 2) {
    result += hex.substring(i, i + 2);
  }
  return result;
}

// Convert nbits (hex string of 4 bytes) into a 32-byte hex target
export function getTargetHex(nbits: string): string {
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

// Calculate difficulty of a given hash hex string relative to pool Diff 1 target
export function getHashDifficulty(hashHex: string): number {
  try {
    const hashVal = BigInt('0x' + hashHex);
    if (hashVal === 0n) return 0;
    const diff1 = BigInt('0x00000000FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF');
    // Scale up by 10^8 for fractional division, then convert to float
    const scale = 100000000n;
    const result = (diff1 * scale) / hashVal;
    return Number(result) / 100000000;
  } catch (err) {
    return 0;
  }
}

// Perform double-SHA256 on a hex string (converts hex to bytes, hashes, hashes again, returns hex)
export function sha256d(hexData: string): string {
  const bytes = hexToBytes(hexData);
  const firstHash = sha256.create().update(bytes).array();
  const secondHash = sha256.create().update(firstHash).hex();
  return secondHash;
}

// Convert a hex string to a Uint8Array
export function hexToBytes(hex: string): Uint8Array {
  const len = hex.length;
  const bytes = new Uint8Array(len / 2);
  for (let i = 0, j = 0; i < len; i += 2, j++) {
    bytes[j] = parseInt(hex.substring(i, i + 2), 16);
  }
  return bytes;
}

// Convert a Uint8Array to a hex string
export function bytesToHex(bytes: Uint8Array): string {
  let hex = '';
  for (let i = 0; i < bytes.length; i++) {
    const b = bytes[i].toString(16);
    hex += b.length === 1 ? '0' + b : b;
  }
  return hex;
}

// Calculate the Merkle Root from Coinbase hex and Merkle Branch (array of hex strings)
export function calculateMerkleRoot(coinbaseHashHex: string, merkleBranch: string[]): string {
  let currentHash = hexToBytes(coinbaseHashHex);
  
  for (const branchHash of merkleBranch) {
    const branchBytes = hexToBytes(branchHash);
    const concatenated = new Uint8Array(currentHash.length + branchBytes.length);
    concatenated.set(currentHash);
    concatenated.set(branchBytes, currentHash.length);
    
    // Double SHA256 of the concatenated hashes
    const firstHash = sha256.create().update(concatenated).array();
    currentHash = new Uint8Array(sha256.create().update(firstHash).array());
  }
  
  return bytesToHex(currentHash);
}

// Construct Coinbase transaction from pool params and extranonce2
export function constructCoinbase(coinb1: string, extranonce1: string, extranonce2: string, coinb2: string): string {
  return coinb1 + extranonce1 + extranonce2 + coinb2;
}

// Generate a random extranonce2 hex string of the specified byte size
export function generateExtranonce2(byteSize: number): string {
  const chars = '0123456789abcdef';
  let result = '';
  for (let i = 0; i < byteSize * 2; i++) {
    result += chars[Math.floor(Math.random() * 16)];
  }
  return result;
}
