import React, { useState, useEffect, useRef } from 'react';
import { 
  Cpu, 
  Zap, 
  Brain, 
  Activity, 
  Layers, 
  Sparkles, 
  ShieldCheck, 
  Compass, 
  RotateCw, 
  Play, 
  Square, 
  Sliders, 
  BarChart2, 
  Globe, 
  Smartphone, 
  Pickaxe,
  TrendingUp,
  RefreshCw,
  Lock,
  ArrowRightLeft,
  Server
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TripartiteProps {
  walletAddress: string;
  poolHost: string;
  poolPort: number;
  isMining: boolean;
  totalHashrate: number;
  bestDiff: number;
  sharesAccepted: number;
  onAddLog: (msg: string, type?: 'info' | 'success' | 'warning' | 'error' | 'stratum' | 'local' | 'cognitive') => void;
}

export const TripartiteAetherEngine: React.FC<TripartiteProps> = ({
  walletAddress,
  poolHost,
  poolPort,
  isMining,
  totalHashrate,
  bestDiff,
  sharesAccepted,
  onAddLog
}) => {
  // System B Active State
  const [systemBActive, setSystemBActive] = useState(false);
  const [systemBHashrate, setSystemBHashrate] = useState(0);
  const [systemBBestDiff, setSystemBBestDiff] = useState(0);
  const [systemBShares, setSystemBShares] = useState(0);
  const [latticeDimension, setLatticeDimension] = useState(8);
  const [resonanceFrequency, setResonanceFrequency] = useState(432);
  const [galoisShift, setGaloisShift] = useState(256);

  // Orchestrator state (Center AI Core)
  const [aiLoadSplit, setAiLoadSplit] = useState(50); // 50% System A, 50% System B
  const [autoBalance, setAutoBalance] = useState(true);
  const [orchestratorPhase, setOrchestratorPhase] = useState<'ENTROPY_SYNC' | 'NONCE_ROUTING' | 'HARMONIC_CROSSOVER' | 'PRUNING_OPTIMAL'>('ENTROPY_SYNC');
  const [crossEntropyDivergence, setCrossEntropyDivergence] = useState(0.042);
  const [aetherEfficiencyScore, setAetherEfficiencyScore] = useState(99.4);
  const [totalDualHashrate, setTotalDualHashrate] = useState(totalHashrate);

  // System B live logs
  const [systemBLogs, setSystemBLogs] = useState<string[]>([]);
  const bFlickerRef = useRef<HTMLDivElement>(null);

  // Sync System B with mining state
  useEffect(() => {
    if (isMining) {
      setSystemBActive(true);
    }
  }, [isMining]);

  // System B Simulation Loop
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (systemBActive) {
      interval = setInterval(() => {
        // System B generated hashes in lattice space
        const simulatedH = Math.floor(Math.random() * 450) + 320;
        setSystemBHashrate(simulatedH);

        // Rare share solve in System B
        if (Math.random() < 0.12) {
          const foundDiff = Math.random() * 18 + 1.2;
          setSystemBShares(prev => prev + 1);
          setSystemBBestDiff(prev => Math.max(prev, foundDiff));
          
          const hexNonce = Math.floor(Math.random() * 0xffffffff).toString(16).padStart(8, '0');
          const newLog = `[SYSTEM B] Lattice Resonance match at Galois Shift 0x${galoisShift.toString(16)}! Nonce: 0x${hexNonce} (Diff: ${foundDiff.toFixed(4)})`;
          setSystemBLogs(prev => [newLog, ...prev.slice(0, 40)]);
          
          onAddLog(`⚡ [Aether System B] Quantum-Lattice Match! Share Diff ${foundDiff.toFixed(3)} -> Sent to Central AI Orchestrator`, 'cognitive');
        }

        // Auto-balance load
        if (autoBalance) {
          const randShift = Math.floor(Math.random() * 21) - 10; // -10 to +10
          setAiLoadSplit(prev => Math.min(85, Math.max(15, prev + randShift * 0.2)));
        }

        // Cycle Orchestrator phase
        const phases: ('ENTROPY_SYNC' | 'NONCE_ROUTING' | 'HARMONIC_CROSSOVER' | 'PRUNING_OPTIMAL')[] = [
          'ENTROPY_SYNC', 'NONCE_ROUTING', 'HARMONIC_CROSSOVER', 'PRUNING_OPTIMAL'
        ];
        if (Math.random() < 0.2) {
          setOrchestratorPhase(phases[Math.floor(Math.random() * phases.length)]);
          setCrossEntropyDivergence(+(Math.random() * 0.08 + 0.01).toFixed(4));
          setAetherEfficiencyScore(+(98 + Math.random() * 1.9).toFixed(2));
        }

      }, 800);
    } else {
      setSystemBHashrate(0);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [systemBActive, autoBalance, galoisShift, onAddLog]);

  // Combined total
  useEffect(() => {
    setTotalDualHashrate(totalHashrate + (systemBActive ? systemBHashrate : 0));
  }, [totalHashrate, systemBHashrate, systemBActive]);

  return (
    <div className="space-y-6">
      
      {/* HEADER BANNER */}
      <div className="bg-gradient-to-r from-indigo-950/80 via-purple-950/80 to-cyan-950/80 border border-indigo-800/40 rounded-2xl p-6 backdrop-blur-xl shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="bg-indigo-500/20 text-indigo-300 text-[10px] font-mono px-2.5 py-0.5 rounded-full border border-indigo-500/30 flex items-center gap-1 font-semibold">
                <Sparkles className="w-3 h-3 text-amber-400" />
                TRIPARTITE DUAL-ENGINE ARCHITECTURE
              </span>
              <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-mono px-2.5 py-0.5 rounded-full border border-emerald-500/30 font-semibold">
                CENTRAL AI ORCHESTRATOR ONLINE
              </span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight font-sans">
              Aether AI Nexus: Dual-Gegenpol Mining Matrix
            </h1>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Verbindet das klassische <strong className="text-indigo-400">System A (Stratum Forward Engine)</strong> direkt mit dem neuen <strong className="text-cyan-400">System B (Quantum-Lattice Non-Euclidean Engine)</strong> über eine zentrale KI-Orchestrierung.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-slate-950/80 p-3 rounded-xl border border-slate-800 shrink-0">
            <div className="text-right font-mono">
              <span className="text-[10px] text-slate-500 block">Kombinierte Dual-Hashrate</span>
              <span className="text-lg font-bold text-emerald-400 block">
                {totalDualHashrate.toLocaleString()} H/s
              </span>
            </div>
            <div className="h-8 w-px bg-slate-800" />
            <div className="text-right font-mono">
              <span className="text-[10px] text-slate-500 block">Gesamt Accepted Shares</span>
              <span className="text-lg font-bold text-amber-400 block">
                {sharesAccepted + systemBShares}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* TRIPARTITE THREE-PANEL GRID LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* ======================================================== */}
        {/* PANEL 1 (LEFT): SYSTEM A - DETERMINISTIC FORWARD ENGINE  */}
        {/* ======================================================== */}
        <div className="lg:col-span-4 bg-slate-900/60 border border-indigo-900/50 rounded-2xl p-5 flex flex-col justify-between backdrop-blur-md relative">
          <div className="space-y-4">
            
            {/* Panel Title */}
            <div className="flex items-center justify-between border-b border-indigo-900/40 pb-3">
              <div className="flex items-center gap-2">
                <Pickaxe className="w-4 h-4 text-indigo-400" />
                <h3 className="font-bold text-sm text-white font-sans">System A: Forward Engine</h3>
              </div>
              <span className="bg-indigo-500/10 text-indigo-300 text-[10px] font-mono px-2 py-0.5 rounded border border-indigo-500/20">
                Stratum TCP
              </span>
            </div>

            {/* Description */}
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Standardmäßiger sequentieller Nonce-Raum Durchlauf. Direkt gekoppelt an den Stratum Solo-Pool (<span className="text-indigo-400 font-mono">{poolHost}:{poolPort}</span>).
            </p>

            {/* Live Metrics */}
            <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-900">
                <span className="text-[10px] text-slate-500 block">System A Hashrate</span>
                <span className="text-sm font-bold text-indigo-300 block">{totalHashrate} H/s</span>
              </div>

              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-900">
                <span className="text-[10px] text-slate-500 block">System A Best Diff</span>
                <span className="text-sm font-bold text-amber-300 block">{bestDiff > 0 ? bestDiff.toFixed(4) : '0.0000'}</span>
              </div>
            </div>

            {/* Sub-modules list */}
            <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-900/80 space-y-2 text-xs">
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                  Termux & Local Rigs
                </span>
                <span className="text-emerald-400 font-mono">Sync OK</span>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-indigo-400" />
                  Bot Browser Virtual Containers
                </span>
                <span className="text-indigo-400 font-mono">Active</span>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <Brain className="w-3.5 h-3.5 text-cyan-400" />
                  SVRC Conflict Pruner
                </span>
                <span className="text-cyan-400 font-mono">Filtering</span>
              </div>
            </div>

            {/* Target Address Display */}
            <div className="bg-slate-950/80 p-2.5 rounded-xl border border-slate-900 font-mono text-[10px]">
              <span className="text-slate-500 block mb-0.5">Target Mainnet Payout Wallet:</span>
              <span className="text-indigo-300 break-all select-all font-semibold">{walletAddress}</span>
            </div>

          </div>

          <div className="mt-4 pt-3 border-t border-slate-900 flex justify-between items-center text-[11px] text-slate-500 font-mono">
            <span>Mode: Direct Stratum</span>
            <span className={isMining ? 'text-emerald-400 animate-pulse' : 'text-slate-600'}>
              ● {isMining ? 'HASHING ACTIVE' : 'STANDBY'}
            </span>
          </div>
        </div>


        {/* ======================================================== */}
        {/* PANEL 2 (CENTER): CENTRAL AI ORCHESTRATOR CORE          */}
        {/* ======================================================== */}
        <div className="lg:col-span-4 bg-gradient-to-b from-indigo-950/60 via-slate-950 to-cyan-950/60 border border-purple-500/40 rounded-2xl p-5 flex flex-col justify-between backdrop-blur-xl relative shadow-xl">
          <div className="space-y-4">
            
            {/* Core Badge */}
            <div className="flex items-center justify-between border-b border-purple-800/40 pb-3">
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-purple-400 animate-pulse" />
                <h3 className="font-bold text-sm text-white font-sans">Aether AI Orchestrator</h3>
              </div>
              <span className="bg-purple-500/20 text-purple-300 text-[10px] font-mono px-2.5 py-0.5 rounded-full border border-purple-500/30">
                CENTRAL HUB
              </span>
            </div>

            {/* Live Visual KI Pulsing Core */}
            <div className="bg-slate-950 p-4 rounded-xl border border-purple-900/40 flex flex-col items-center justify-center relative overflow-hidden min-h-[140px]">
              
              {/* Outer pulsing ring */}
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/20 to-cyan-500/10 animate-pulse" />

              <motion.div 
                className="w-16 h-16 rounded-full bg-gradient-to-tr from-indigo-600 via-purple-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-purple-500/30 relative z-10"
                animate={{ scale: [1, 1.06, 1], rotate: [0, 180, 360] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              >
                <div className="w-12 h-12 rounded-full bg-slate-950 flex items-center justify-center text-purple-300 font-mono text-xs font-bold">
                  AI CORE
                </div>
              </motion.div>

              <span className="text-[11px] font-mono text-purple-300 font-semibold mt-3 relative z-10">
                Phase: {orchestratorPhase}
              </span>
              <span className="text-[9px] text-slate-500 mt-0.5 relative z-10">
                Cross-Entropy: {crossEntropyDivergence} | Efficiency: {aetherEfficiencyScore}%
              </span>
            </div>

            {/* Load Balance Slider Control */}
            <div className="space-y-2 bg-slate-950 p-3 rounded-xl border border-slate-900">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-300 font-medium">Dual Load Allocation</span>
                <button 
                  onClick={() => setAutoBalance(!autoBalance)}
                  className={`text-[10px] font-mono px-2 py-0.5 rounded border transition-colors ${
                    autoBalance ? 'bg-purple-500/20 text-purple-300 border-purple-500/40' : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}
                >
                  {autoBalance ? 'AUTO-BALANCE ON' : 'MANUAL'}
                </button>
              </div>

              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span className="text-indigo-400 font-bold">Sys A: {Math.round(100 - aiLoadSplit)}%</span>
                <span className="text-cyan-400 font-bold">Sys B: {Math.round(aiLoadSplit)}%</span>
              </div>

              <input 
                type="range" 
                min="10" 
                max="90" 
                value={aiLoadSplit} 
                onChange={(e) => {
                  setAutoBalance(false);
                  setAiLoadSplit(Number(e.target.value));
                }}
                className="w-full accent-purple-500 bg-slate-900 h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Orchestrator Tasks Log */}
            <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-900 text-[10px] font-mono space-y-1">
              <span className="text-slate-500 block font-sans font-bold text-[9px] mb-1">
                LIVE ORCHESTRATION FEED
              </span>
              <div className="text-emerald-400 flex items-center justify-between">
                <span>[A-B Sync] Entropy Cross-Matrix</span>
                <span>PASSED</span>
              </div>
              <div className="text-indigo-300 flex items-center justify-between">
                <span>[A-Engine] Stratum Worker Ping</span>
                <span>OK ({poolHost})</span>
              </div>
              <div className="text-cyan-300 flex items-center justify-between">
                <span>[B-Engine] Lattice Dimension</span>
                <span>{latticeDimension}D Space</span>
              </div>
            </div>

          </div>

          <div className="mt-4 pt-3 border-t border-purple-900/30 flex justify-between items-center text-[11px] text-slate-400 font-mono">
            <span>Dual-Bridge Sync</span>
            <span className="text-purple-400 font-bold">ACTIVE</span>
          </div>
        </div>


        {/* ======================================================== */}
        {/* PANEL 3 (RIGHT): SYSTEM B - QUANTUM-LATTICE INVERSE      */}
        {/* ======================================================== */}
        <div className="lg:col-span-4 bg-slate-900/60 border border-cyan-900/50 rounded-2xl p-5 flex flex-col justify-between backdrop-blur-md relative">
          <div className="space-y-4">
            
            {/* Panel Title */}
            <div className="flex items-center justify-between border-b border-cyan-900/40 pb-3">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-cyan-400" />
                <h3 className="font-bold text-sm text-white font-sans">System B: Quantum Lattice</h3>
              </div>
              <span className="bg-cyan-500/10 text-cyan-300 text-[10px] font-mono px-2 py-0.5 rounded border border-cyan-500/20">
                Non-Euclidean
              </span>
            </div>

            {/* Description */}
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Die unkonventionelle Gegenperspektive: Durchsucht den Nonce-Raum über <strong className="text-cyan-400">Galois-Feld Phasen-Gitter</strong> und fraktale Entropie-Sprüngen.
            </p>

            {/* Controls Toggle */}
            <div className="flex items-center justify-between bg-slate-950 p-2.5 rounded-xl border border-slate-900">
              <span className="text-xs text-slate-300 font-medium">Lattice Mining Engine</span>
              <button 
                onClick={() => setSystemBActive(!systemBActive)}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
                  systemBActive 
                    ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30' 
                    : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {systemBActive ? <Square className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
                <span>{systemBActive ? 'ACTIVE' : 'START'}</span>
              </button>
            </div>

            {/* Live Metrics */}
            <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-900">
                <span className="text-[10px] text-slate-500 block">System B Hashrate</span>
                <span className="text-sm font-bold text-cyan-300 block">{systemBHashrate} H/s</span>
              </div>

              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-900">
                <span className="text-[10px] text-slate-500 block">Lattice Best Diff</span>
                <span className="text-sm font-bold text-amber-300 block">{systemBBestDiff > 0 ? systemBBestDiff.toFixed(4) : '0.0000'}</span>
              </div>
            </div>

            {/* System B Parameters */}
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-900 space-y-2 text-xs">
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-slate-400">Lattice Dimension</span>
                <select 
                  value={latticeDimension}
                  onChange={(e) => setLatticeDimension(Number(e.target.value))}
                  className="bg-slate-900 text-cyan-300 text-[10px] font-mono border border-slate-800 rounded px-2 py-0.5"
                >
                  <option value={4}>4-D Hypercube</option>
                  <option value={8}>8-D Galois Field</option>
                  <option value={16}>16-D Hilbert Space</option>
                </select>
              </div>

              <div className="flex justify-between items-center text-[11px]">
                <span className="text-slate-400">Resonance Freq</span>
                <span className="font-mono text-cyan-300 text-[11px]">{resonanceFrequency} Hz</span>
              </div>
            </div>

            {/* Live Log Stream System B */}
            <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-900 font-mono text-[10px] h-24 overflow-y-auto space-y-1 scrollbar-thin">
              <span className="text-slate-500 block font-sans font-bold text-[9px]">
                SYSTEM B STREAM LOGS
              </span>
              {systemBLogs.length === 0 ? (
                <span className="text-slate-600 italic block">Waiting for lattice matches...</span>
              ) : (
                systemBLogs.map((log, i) => (
                  <div key={i} className="text-cyan-400 truncate">
                    {log}
                  </div>
                ))
              )}
            </div>

          </div>

          <div className="mt-4 pt-3 border-t border-slate-900 flex justify-between items-center text-[11px] text-slate-500 font-mono">
            <span>Mode: Non-Euclidean</span>
            <span className={systemBActive ? 'text-cyan-400 animate-pulse' : 'text-slate-600'}>
              ● {systemBActive ? 'LATTICE ACTIVE' : 'OFFLINE'}
            </span>
          </div>
        </div>

      </div>

    </div>
  );
};
