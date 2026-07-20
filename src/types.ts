export interface LogEntry {
  id: string;
  time: string;
  message: string;
  type: 'info' | 'error' | 'success' | 'stratum-in' | 'stratum-out' | 'local' | 'cognitive';
}

export interface MiningJob {
  jobId: string;
  prevhash: string;
  coinb1: string;
  coinb2: string;
  merkleBranch: string[];
  version: string;
  nbits: string;
  ntime: string;
  cleanJobs: boolean;
  extranonce1: string;
  extranonce2Size: number;
  difficulty: number;
}

export enum AxiomStatus {
  ASSERTED = "ASSERTED",
  DERIVED = "DERIVED",
  EMERGENT = "EMERGENT",
  CONTRADICTED = "CONTRADICTED",
  SUSPENDED = "SUSPENDED"
}

export interface Axiom {
  id: string;
  formula: string;
  source: string;
  status: AxiomStatus;
  timestamp: number;
}

export interface CognitiveState {
  coherenceScore: number;
  energyLevel: number;
  entropyValue: number;
  noveltyScore: number;
  deltaStability: number;
  activeAxioms: number;
  solvedClausesCount: number;
  betaCreativity: number;
}
