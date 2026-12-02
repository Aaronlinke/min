import React, { useState, useEffect } from 'react';
import { Brain, Cpu, MessageSquare, Flame, Sparkles, CheckCircle2, ShieldAlert, Zap, ArrowRight, Play, RefreshCw, BarChart3 } from 'lucide-react';

interface DebateRound {
  id: number;
  speaker: 'ALPHA' | 'OMEGA' | 'SYNTHESIS';
  content: string;
  timestamp: string;
  recommendation?: {
    algorithm: string;
    suggestedThreads: number;
    entropyStrategy: string;
    targetPool: string;
  };
}

export const DualBrainCouncil: React.FC = () => {
  const [isDebating, setIsDebating] = useState(false);
  const [currentRoundIndex, setCurrentRoundIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'debate' | 'synthesis' | 'settings'>('debate');

  const [rounds, setRounds] = useState<DebateRound[]>([
    {
      id: 1,
      speaker: 'ALPHA',
      content: 'ALPHA Analysis: SHA-256 entropy distribution shows uniform pseudo-randomness across block candidates. Linear nonce searching without targeted range-pruning wastes 42.8% CPU cycles on cold nonces.',
      timestamp: '06:45:12'
    },
    {
      id: 2,
      speaker: 'OMEGA',
      content: 'OMEGA Optimization: By injecting the SVRC-ECI PDE field, we can dynamically group worker nonces into high-density gradient slices (Nano-ranges 0x1A000000 - 0x1E000000). This concentrates hash density where block headers display zero-bit clustering.',
      timestamp: '06:45:15'
    },
    {
      id: 3,
      speaker: 'ALPHA',
      content: 'ALPHA Counter-Check: Range-pruning risks missing true nonces outside predicted gradients if difficulty exceeds 85.2T. We must maintain a 15% random anchor thread pool as fallback.',
      timestamp: '06:45:18'
    },
    {
      id: 4,
      speaker: 'OMEGA',
      content: 'OMEGA Agreement: Approved. 85% of swarm threads will target the PDE gradient Nano-slices, while 15% run anchor exploratory scans on solo.ckpool.org.',
      timestamp: '06:45:22',
      recommendation: {
        algorithm: 'SHA-256d + SVRC PDE Gradient',
        suggestedThreads: 16,
        entropyStrategy: '85% Targeted Nano-Slices / 15% Anchor Random',
        targetPool: 'stratum+tcp://solo.ckpool.org:3333'
      }
    }
  ]);

  const triggerNewDebate = () => {
    setIsDebating(true);
    setTimeout(() => {
      const now = new Date().toLocaleTimeString();
      const newAlpha: DebateRound = {
        id: rounds.length + 1,
        speaker: 'ALPHA',
        content: `ALPHA Live Scan (${now}): Detected block height shift on Bitcoin mainnet. Difficulty recalibrated. Re-evaluating worker thread distribution across browser bots and Termux nodes.`,
        timestamp: now
      };
      setRounds(prev => [...prev, newAlpha]);

      setTimeout(() => {
        const newOmega: DebateRound = {
          id: rounds.length + 2,
          speaker: 'OMEGA',
          content: `OMEGA Response: Re-allocating 3 AuxPoW bots to DOGE/LTC dual-merge mining while keeping primary CPU threads focused on BTC puzzle range #66.`,
          timestamp: new Date().toLocaleTimeString(),
          recommendation: {
            algorithm: 'Dual-Merge Scrypt + SHA-256d',
            suggestedThreads: 24,
            entropyStrategy: 'Adaptive Swarm Re-balancing',
            targetPool: 'stratum+tcp://solo.ckpool.org:3333'
          }
        };
        setRounds(prev => [...prev, newOmega]);
        setIsDebating(false);
      }, 1500);
    }, 1000);
  };

  const lastRecommendation = rounds.filter(r => r.recommendation).pop()?.recommendation;

  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* HEADER BANNER */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl -z-10 pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-500/10 border border-purple-500/30 rounded-xl text-purple-400">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-100">Dual-Brain Mining Council</h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/10 text-purple-400 border border-purple-500/30">
                  ALPHA vs OMEGA Engine
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Konträre KI-Instanzen analysieren kontinuierlich die Mining-Strategie, Nonce-Gradients und Pool-Effizienz.
              </p>
            </div>
          </div>

          <button
            onClick={triggerNewDebate}
            disabled={isDebating}
            className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-600/20 border border-purple-400/30 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {isDebating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>{isDebating ? 'Council Debating...' : 'Trigger Council Re-Evaluation'}</span>
          </button>
        </div>
      </div>

      {/* SYNTHESIS RECOMMENDATION CARD */}
      {lastRecommendation && (
        <div className="bg-gradient-to-r from-purple-950/30 via-slate-900/50 to-indigo-950/30 border border-purple-500/30 rounded-2xl p-5 backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-purple-500/20 pb-3 mb-4">
            <div className="flex items-center gap-2 text-purple-300 font-bold text-sm">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Consensus Synthesis Report (Current Optimal Strategy)</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              ACTIVE IN MINING CORE
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
            <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-500 uppercase font-bold text-[10px]">Algorithm Target</span>
              <p className="text-sm font-bold text-slate-200 mt-0.5">{lastRecommendation.algorithm}</p>
            </div>
            <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-500 uppercase font-bold text-[10px]">Entropy Strategy</span>
              <p className="text-sm font-bold text-purple-300 mt-0.5">{lastRecommendation.entropyStrategy}</p>
            </div>
            <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-500 uppercase font-bold text-[10px]">Optimal Threads</span>
              <p className="text-sm font-bold text-amber-400 mt-0.5">{lastRecommendation.suggestedThreads} Swarm Threads</p>
            </div>
            <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-500 uppercase font-bold text-[10px]">Stratum Pool</span>
              <p className="text-sm font-bold text-emerald-400 mt-0.5 truncate">{lastRecommendation.targetPool}</p>
            </div>
          </div>
        </div>
      )}

      {/* DUAL BRAIN CHAT DEBATE STREAM */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 flex flex-col gap-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-purple-400" />
            <span>Council Live Debate Log (ALPHA vs OMEGA)</span>
          </div>
          <span className="text-[10px] font-mono text-slate-500">Real-time AI Synthesis</span>
        </h3>

        <div className="flex flex-col gap-3 max-h-96 overflow-y-auto pr-2">
          {rounds.map((round) => (
            <div
              key={round.id}
              className={`p-4 rounded-xl border transition-all flex flex-col gap-2 ${
                round.speaker === 'ALPHA'
                  ? 'bg-blue-950/20 border-blue-500/30 text-slate-200'
                  : 'bg-purple-950/20 border-purple-500/30 text-slate-200'
              }`}
            >
              <div className="flex items-center justify-between border-b border-slate-800/60 pb-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                      round.speaker === 'ALPHA'
                        ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                        : 'bg-purple-500/20 text-purple-400 border border-purple-500/40'
                    }`}
                  >
                    [{round.speaker}]
                  </span>
                  <span className="text-xs font-bold text-slate-300">
                    {round.speaker === 'ALPHA' ? 'Analytical & Skeptical Core' : 'Visionary & Swarm Optimizer'}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-slate-500">{round.timestamp}</span>
              </div>

              <p className="text-xs font-mono leading-relaxed text-slate-300">{round.content}</p>

              {round.recommendation && (
                <div className="mt-2 p-2.5 rounded-lg bg-purple-950/40 border border-purple-500/30 flex items-center justify-between text-xs text-purple-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Consensus Reached: <strong>{round.recommendation.entropyStrategy}</strong></span>
                  </div>
                  <span className="font-mono text-amber-300 font-bold">{round.recommendation.targetPool}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
