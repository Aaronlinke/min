import React, { useState } from 'react';
import { ShieldCheck, Plus, Brain, Sparkles, AlertTriangle, Terminal, Cpu } from 'lucide-react';
import { Axiom, AxiomStatus } from '../types';

interface SVRCVerifierProps {
  axioms: Axiom[];
  onAddAxiom: (formula: string, source: string, status: AxiomStatus) => void;
  systemMetrics: {
    energy: number;
    entropy: number;
    novelty: number;
    minerActive: boolean;
    hashrate: number;
  };
}

export function SVRCVerifier({ axioms, onAddAxiom, systemMetrics }: SVRCVerifierProps) {
  const [newFormula, setNewFormula] = useState('');
  const [aiPrompt, setAiPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Assert standard user-defined axiom
  const handleAssertAxiom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFormula.trim()) return;
    onAddAxiom(newFormula.trim(), 'User Assertion', AxiomStatus.ASSERTED);
    setNewFormula('');
  };

  // Interact with server-side Gemini Logical Oracle
  const handleConsultOracle = async () => {
    if (!aiPrompt.trim()) return;
    setIsLoading(true);
    setErrorMsg(null);
    setAiResponse(null);

    try {
      const response = await fetch('/api/gemini/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: aiPrompt.trim(),
          metrics: systemMetrics,
          axioms: axioms.map(a => a.formula),
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || 'Server error consulting Gemini Logical Oracle.');
      }

      const data = await response.json();
      
      setAiResponse(data.analysis);
      
      // If the Oracle generated a derived theorem, register it
      if (data.derivedAxiom) {
        onAddAxiom(data.derivedAxiom, 'Gemini Oracle', AxiomStatus.DERIVED);
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Error communicating with Gemini.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-5 backdrop-blur-md flex flex-col gap-5">
      <div className="flex items-center justify-between border-b border-slate-900/60 pb-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-indigo-400" />
          <div>
            <h3 className="font-semibold text-white text-sm">SVRC: Truth Verifier & Gemini Oracle</h3>
            <span className="text-[10px] text-slate-400">Formal Axiom consistency & AI theorem proving</span>
          </div>
        </div>
        <div className="flex items-center gap-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded text-[10px] font-mono">
          <Cpu className="w-3 h-3" />
          <span>SVRC-ECI Verified</span>
        </div>
      </div>

      {/* Axiom list and assert form */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="space-y-3">
          <div className="text-slate-400 font-mono text-xs flex justify-between items-center">
            <span>Axiomatic Base Store</span>
            <span className="text-slate-500 text-[10px]">{axioms.length} registered</span>
          </div>

          <div className="bg-slate-950/60 border border-slate-950 rounded-xl p-3.5 max-h-[190px] overflow-y-auto space-y-2 font-mono text-xs">
            {axioms.map((ax) => (
              <div 
                key={ax.id} 
                className="flex items-center justify-between border-b border-slate-900 pb-1.5 last:border-0 last:pb-0"
              >
                <div className="flex flex-col">
                  <span className="text-slate-200 break-all">{ax.formula}</span>
                  <span className="text-[9px] text-slate-500 mt-0.5">
                    Source: {ax.source} • {new Date(ax.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${
                  ax.status === AxiomStatus.ASSERTED ? 'bg-slate-800 text-slate-300' :
                  ax.status === AxiomStatus.DERIVED ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/10' :
                  'bg-cyan-500/10 text-cyan-400 border border-cyan-500/10'
                }`}>
                  {ax.status}
                </span>
              </div>
            ))}
          </div>

          <form onSubmit={handleAssertAxiom} className="flex gap-2">
            <input
              type="text"
              placeholder="e.g. FORALL P Q ((P & (P -> Q)) -> Q)"
              value={newFormula}
              onChange={(e) => setNewFormula(e.target.value)}
              className="flex-1 px-3 py-2 text-xs bg-slate-950/80 border border-slate-900 rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 font-mono transition-colors"
            />
            <button
              type="submit"
              className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white font-semibold text-xs flex items-center gap-1 transition-colors shrink-0 shadow-lg"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Assert</span>
            </button>
          </form>
        </div>

        {/* Gemini Oracle Area */}
        <div className="space-y-3 flex flex-col justify-between">
          <div>
            <div className="text-slate-400 font-mono text-xs flex justify-between items-center mb-3">
              <span className="flex items-center gap-1">
                <Brain className="w-3.5 h-3.5 text-cyan-400" />
                <span>Gemini Logical Oracle</span>
              </span>
              <span className="text-slate-500 text-[10px]">Server-side AI proving</span>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Query Oracle or input logic puzzle to solve..."
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                className="flex-1 px-3 py-2 text-xs bg-slate-950/80 border border-slate-900 rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 font-mono transition-colors"
                onKeyDown={(e) => e.key === 'Enter' && handleConsultOracle()}
              />
              <button
                type="button"
                onClick={handleConsultOracle}
                disabled={isLoading}
                className="px-3.5 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-800 disabled:text-slate-500 rounded-xl text-slate-950 font-bold text-xs flex items-center gap-1 transition-colors shrink-0 shadow-lg"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isLoading ? 'Thinking...' : 'Consult'}</span>
              </button>
            </div>
          </div>

          <div className="bg-slate-950/60 border border-slate-950 rounded-xl p-3.5 flex-1 min-h-[145px] max-h-[190px] overflow-y-auto font-mono text-xs text-slate-300 flex flex-col justify-between">
            {errorMsg ? (
              <div className="text-red-400 flex items-start gap-2 bg-red-950/20 border border-red-500/20 p-2 rounded">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Verification Error:</span>
                  <p className="text-[11px] mt-0.5">{errorMsg}</p>
                </div>
              </div>
            ) : aiResponse ? (
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-cyan-400 border-b border-slate-900 pb-1 mb-1 font-semibold text-[11px]">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Oracle Response log</span>
                </div>
                <p className="leading-relaxed text-slate-200 text-[11px] whitespace-pre-wrap">{aiResponse}</p>
              </div>
            ) : (
              <div className="text-slate-600 flex flex-col items-center justify-center py-6 gap-2 h-full">
                <Brain className="w-7 h-7 text-slate-800 animate-pulse" />
                <span className="text-[11px]">Awaiting system queries or theorem conjectures</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
