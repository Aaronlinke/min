import React, { useState } from 'react';
import { Layers, Database, Activity, GitBranch, Cpu, CheckCircle, ShieldCheck, Share2, RefreshCw, Zap, Award } from 'lucide-react';

interface SwarmEntry {
  id: string;
  sourceNode: string;
  type: 'SHARE_FOUND' | 'RANGE_PRUNED' | 'SOLO_HEADER' | 'SWARM_SYNC';
  coin: string;
  detail: string;
  difficulty: number;
  timestamp: string;
}

export const SwarmMemoryHub: React.FC = () => {
  const [memoryEntries, setMemoryEntries] = useState<SwarmEntry[]>([
    {
      id: 'mem-101',
      sourceNode: 'Virtual Bot (LTC Scrypt)',
      type: 'SHARE_FOUND',
      coin: 'LTC',
      detail: 'AuxPoW partial share verified on Scrypt target 0x0000ffff',
      difficulty: 1.482,
      timestamp: '06:48:10'
    },
    {
      id: 'mem-102',
      sourceNode: 'Termux Node (Galaxy S21)',
      type: 'RANGE_PRUNED',
      coin: 'BTC',
      detail: 'Pruned unpromising entropy subspace 0x00000000 - 0x08000000 via DeltaSolver',
      difficulty: 0.0,
      timestamp: '06:48:15'
    },
    {
      id: 'mem-103',
      sourceNode: 'Browser Worker #4',
      type: 'SHARE_FOUND',
      coin: 'BTC',
      detail: 'Valid SHA256 share submitted to solo.ckpool.org',
      difficulty: 4.120,
      timestamp: '06:48:22'
    },
    {
      id: 'mem-104',
      sourceNode: 'Dual-Brain Council',
      type: 'SWARM_SYNC',
      coin: 'ALL',
      detail: 'Re-synchronized thread weights across 8 active swarm workers',
      difficulty: 0.0,
      timestamp: '06:48:30'
    }
  ]);

  const totalEntries = memoryEntries.length;
  const sharesInMemory = memoryEntries.filter(e => e.type === 'SHARE_FOUND').length;

  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* HEADER BANNER */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl -z-10 pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-xl text-cyan-400">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-100">Swarm Memory & Collective Intelligence</h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  Shared Agent State
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Zentrales kollektives Gedächtnis aller Browser-Bots, Termux-Nodes und des Dual-Brain Councils.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-500">Memory Entries</p>
              <p className="text-lg font-mono font-bold text-cyan-400">{totalEntries}</p>
            </div>
            <div className="h-8 w-px bg-slate-800" />
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-500">Shares Logged</p>
              <p className="text-lg font-mono font-bold text-amber-400">{sharesInMemory}</p>
            </div>
            <div className="h-8 w-px bg-slate-800" />
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-500">Sync Status</p>
              <p className="text-lg font-mono font-bold text-emerald-400 flex items-center gap-1">
                <CheckCircle className="w-4 h-4" /> 100%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SWARM INTELLIGENCE ARCHITECTURE GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase">
            <Share2 className="w-4 h-4" />
            <span>Cross-Node Synchronization</span>
          </div>
          <p className="text-xs text-slate-400">
            Keine doppelten Nonce-Scans. Termux-Nodes, Browser-Bots und WebWorker teilen gelöste Subspaces in Millisekunden.
          </p>
        </div>

        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase">
            <Award className="w-4 h-4" />
            <span>Solo Block Vault</span>
          </div>
          <p className="text-xs text-slate-400">
            Jede verifizierte Share mit Diff &gt; 1.0 wird direkt im kollektiven Gedächtnis indiziert und an den Stratum Hub übermittelt.
          </p>
        </div>

        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-purple-400 font-bold text-xs uppercase">
            <GitBranch className="w-4 h-4" />
            <span>Evolutionary Feed</span>
          </div>
          <p className="text-xs text-slate-400">
            Das Swarm Memory speist kontinuierlich den Dual-Brain Council mit Real-Time-Messdaten der Hardware-Temperaturen und Hashrates.
          </p>
        </div>
      </div>

      {/* MEMORY ENTRIES TABLE */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 flex flex-col gap-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <Activity className="w-4 h-4 text-cyan-400" />
          <span>Live Swarm Memory Stream</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead>
              <tr className="border-b border-slate-800 text-slate-500 uppercase font-bold text-[10px]">
                <th className="py-2">Timestamp</th>
                <th className="py-2">Source Node</th>
                <th className="py-2">Event Type</th>
                <th className="py-2">Target Coin</th>
                <th className="py-2">Difficulty</th>
                <th className="py-2">Telemetry Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {memoryEntries.map((entry) => (
                <tr key={entry.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-2.5 font-mono text-slate-500">{entry.timestamp}</td>
                  <td className="py-2.5 font-bold text-slate-200">{entry.sourceNode}</td>
                  <td className="py-2.5">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                        entry.type === 'SHARE_FOUND'
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                          : entry.type === 'RANGE_PRUNED'
                          ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                          : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                      }`}
                    >
                      {entry.type}
                    </span>
                  </td>
                  <td className="py-2.5 font-mono font-bold text-slate-300">{entry.coin}</td>
                  <td className="py-2.5 font-mono font-bold text-amber-400">
                    {entry.difficulty > 0 ? entry.difficulty.toFixed(3) : '-'}
                  </td>
                  <td className="py-2.5 text-slate-400 font-mono text-[11px]">{entry.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
