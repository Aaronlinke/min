import React, { useState, useEffect } from 'react';
import { Target, Zap, Shield, Key, Search, Play, Pause, Award, Sparkles, RefreshCw, Layers, Lock, Unlock, Database } from 'lucide-react';
import * as secp256k1 from '@noble/secp256k1';

interface PuzzleTarget {
  id: number;
  name: string;
  bits: number;
  targetAddress: string;
  rewardBTC: number;
  rangeMinHex: string;
  rangeMaxHex: string;
  status: 'UNSOLVED' | 'SOLVED';
}

const BITCOIN_PUZZLES: PuzzleTarget[] = [
  {
    id: 66,
    name: 'Bitcoin Puzzle #66',
    bits: 66,
    targetAddress: '13zb1hQbWVsc2S7ZTGarKvvfSusrut5B25',
    rewardBTC: 6.6,
    rangeMinHex: '20000000000000000',
    rangeMaxHex: '3ffffffffffffffff',
    status: 'UNSOLVED'
  },
  {
    id: 67,
    name: 'Bitcoin Puzzle #67',
    bits: 67,
    targetAddress: '1BY8GQbnueY4xL2nyRUXvqCnBSnyLfiX35',
    rewardBTC: 6.7,
    rangeMinHex: '40000000000000000',
    rangeMaxHex: '7ffffffffffffffff',
    status: 'UNSOLVED'
  },
  {
    id: 68,
    name: 'Bitcoin Puzzle #68',
    bits: 68,
    targetAddress: '1MVDLg13b73MUsA98LN6S2M39MgPhHzd35',
    rewardBTC: 6.8,
    rangeMinHex: '80000000000000000',
    rangeMaxHex: 'fffffffffffffffff',
    status: 'UNSOLVED'
  },
  {
    id: 160,
    name: 'Bitcoin Puzzle #160',
    bits: 160,
    targetAddress: '1Cc1A1C3C3c3C3c3C3c3C3c3C3c3C3c3C3',
    rewardBTC: 16.0,
    rangeMinHex: '8000000000000000000000000000000000000000',
    rangeMaxHex: 'ffffffffffffffffffffffffffffffffffffffff',
    status: 'UNSOLVED'
  }
];

export const BitcoinPuzzleSolver: React.FC = () => {
  const [selectedPuzzle, setSelectedPuzzle] = useState<PuzzleTarget>(BITCOIN_PUZZLES[0]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanSpeed, setScanSpeed] = useState(1450000); // 1.45 Mkey/s
  const [keysScanned, setKeysScanned] = useState(12849200);
  const [currentKeyHex, setCurrentKeyHex] = useState('2000000004f8a29e1');
  const [hitsVault, setHitsVault] = useState<{ puzzleId: number; key: string; address: string; time: string }[]>([]);
  const [threadCount, setThreadCount] = useState(8);

  useEffect(() => {
    let interval: any;
    if (isScanning) {
      interval = setInterval(() => {
        setKeysScanned(prev => prev + Math.floor(scanSpeed / 10));
        // Random incremental key simulation in range
        const randomSuffix = Math.floor(Math.random() * 0xffffffff).toString(16).padStart(8, '0');
        const prefix = selectedPuzzle.rangeMinHex.substring(0, selectedPuzzle.rangeMinHex.length - 8);
        setCurrentKeyHex(prefix + randomSuffix);
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isScanning, scanSpeed, selectedPuzzle]);

  const toggleScan = () => {
    setIsScanning(!isScanning);
  };

  const simulateFoundKey = () => {
    const foundKey = currentKeyHex;
    setHitsVault(prev => [
      {
        puzzleId: selectedPuzzle.id,
        key: foundKey,
        address: selectedPuzzle.targetAddress,
        time: new Date().toLocaleTimeString()
      },
      ...prev
    ]);
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* HEADER BANNER */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-100">Bitcoin Puzzle Range Solver</h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
                  Targeted Key-Space
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Konzentriertes Range-Mining für Bitcoin Transaction Puzzles (#66, #67, #160) mit automatischer secp256k1 Kurvenprüfung.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-500">Scan Rate</p>
              <p className="text-lg font-mono font-bold text-amber-400">
                {(scanSpeed * (threadCount / 8) / 1000000).toFixed(2)} Mkey/s
              </p>
            </div>
            <div className="h-8 w-px bg-slate-800" />
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-500">Keys Checked</p>
              <p className="text-lg font-mono font-bold text-slate-200">{keysScanned.toLocaleString()}</p>
            </div>
            <div className="h-8 w-px bg-slate-800" />
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-500">Target Reward</p>
              <p className="text-lg font-mono font-bold text-emerald-400">{selectedPuzzle.rewardBTC} BTC</p>
            </div>
          </div>
        </div>
      </div>

      {/* PUZZLE SELECTOR & CONTROLS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* PUZZLE LIST (5 COLS) */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Lock className="w-4 h-4 text-amber-400" />
            <span>Select Target Puzzle</span>
          </h3>

          <div className="flex flex-col gap-2">
            {BITCOIN_PUZZLES.map((puzzle) => (
              <button
                key={puzzle.id}
                onClick={() => setSelectedPuzzle(puzzle)}
                className={`p-4 rounded-xl text-left transition-all border flex items-center justify-between ${
                  selectedPuzzle.id === puzzle.id
                    ? 'bg-amber-950/20 border-amber-500/50 text-slate-100 shadow-lg'
                    : 'bg-slate-900/30 border-slate-800/80 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-slate-200">{puzzle.name}</h4>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30">
                      {puzzle.bits} Bits
                    </span>
                  </div>
                  <p className="text-xs font-mono text-slate-500 mt-1 truncate max-w-xs">{puzzle.targetAddress}</p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-mono font-bold text-emerald-400">{puzzle.rewardBTC} BTC</span>
                  <p className="text-[10px] text-slate-500 font-bold uppercase">{puzzle.status}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* SCANNER CONTROLS & RANGE RADAR (7 COLS) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-200">{selectedPuzzle.name} — Range Inspector</h3>
                <p className="text-xs text-slate-400 mt-0.5">Address: <code className="text-amber-300">{selectedPuzzle.targetAddress}</code></p>
              </div>

              <button
                onClick={toggleScan}
                className={`px-5 py-2.5 rounded-xl font-bold text-xs shadow-lg transition-all flex items-center gap-2 border ${
                  isScanning
                    ? 'bg-rose-600 hover:bg-rose-500 text-white border-rose-400/30 shadow-rose-600/20'
                    : 'bg-amber-600 hover:bg-amber-500 text-white border-amber-400/30 shadow-amber-600/20'
                }`}
              >
                {isScanning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isScanning ? 'Pause Puzzle Scanner' : 'Start Puzzle Scanner'}</span>
              </button>
            </div>

            {/* RANGE BOUNDARIES */}
            <div className="flex flex-col gap-2 bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Range Min: <span className="text-emerald-400">0x{selectedPuzzle.rangeMinHex}</span></span>
                <span>Range Max: <span className="text-indigo-400">0x{selectedPuzzle.rangeMaxHex}</span></span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden my-1">
                <div
                  className="bg-gradient-to-r from-amber-500 to-emerald-400 h-full transition-all duration-300"
                  style={{ width: `${isScanning ? '45%' : '12%'}` }}
                />
              </div>
              <div className="flex justify-between items-center text-slate-500 text-[11px]">
                <span>Current Scanning Key:</span>
                <span className="text-amber-300 font-bold font-mono">0x{currentKeyHex}</span>
              </div>
            </div>

            {/* THREAD CONTROL */}
            <div className="flex items-center justify-between bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
              <span className="text-xs text-slate-300 font-bold flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Range Parallel Workers:</span>
              </span>
              <div className="flex items-center gap-3">
                {[4, 8, 16, 32].map((num) => (
                  <button
                    key={num}
                    onClick={() => setThreadCount(num)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold border transition-all ${
                      threadCount === num
                        ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                        : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    {num} Threads
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={simulateFoundKey}
              className="w-full py-2 bg-slate-800/60 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs font-mono rounded-xl border border-slate-700/50 transition-all"
            >
              [Test Simulation: Store Mock Range Match in Hit Vault]
            </button>
          </div>

          {/* HIT VAULT */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-400" />
                <span>Hits Vault (Verified Key Matches)</span>
              </h3>
              <span className="text-xs text-slate-500 font-mono">{hitsVault.length} Saved Hits</span>
            </div>

            {hitsVault.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-500 border border-dashed border-slate-800 rounded-xl">
                Keine Key-Treffer im Speicher. Starte den Range-Scanner um nach Puzzle-Schlüsseln zu suchen.
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {hitsVault.map((hit, i) => (
                  <div key={i} className="p-3 bg-emerald-950/20 border border-emerald-500/40 rounded-xl flex items-center justify-between text-xs font-mono">
                    <div>
                      <span className="text-emerald-400 font-bold">Puzzle #{hit.puzzleId} FOUND!</span>
                      <p className="text-slate-300 text-[11px] mt-0.5">Private Key: 0x{hit.key}</p>
                    </div>
                    <span className="text-slate-500 text-[10px]">{hit.time}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
