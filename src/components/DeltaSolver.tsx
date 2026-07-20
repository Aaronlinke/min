import React, { useEffect, useState, useRef } from 'react';
import { Activity, Play, RefreshCw, Layers, ShieldAlert, CheckCircle, Info } from 'lucide-react';

interface Clause {
  id: number;
  literals: number[]; // e.g. [1, -2, 3] represents (v1 or not v2 or v3)
}

interface DeltaSolverProps {
  onClausesSolved?: (count: number) => void;
  onDeltaUpdate?: (stability: number) => void;
}

export function DeltaSolver({ onClausesSolved, onDeltaUpdate }: DeltaSolverProps) {
  const [variablesCount, setVariablesCount] = useState(8);
  const [clauses, setClauses] = useState<Clause[]>([]);
  const [assignments, setAssignments] = useState<Record<number, boolean>>({}); // varIndex -> bool
  const [conflictsCount, setConflictsCount] = useState(0);
  const [step, setStep] = useState(0);
  const [isSolving, setIsSolving] = useState(false);
  const [solvingStatus, setSolvingStatus] = useState<'idle' | 'solving' | 'satisfied' | 'backtracking' | 'unsatisfiable'>('idle');
  const [lookaheadK, setLookaheadK] = useState(3);
  const [deltaValues, setDeltaValues] = useState<Record<number, number>>({}); // varIndex -> delta
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Generate random 3-SAT clauses
  const generateFormula = () => {
    const numClauses = Math.floor(variablesCount * 2.8); // Satisfiability phase transition is near 4.26, 2.8 is mostly satisfiable
    const newClauses: Clause[] = [];
    
    for (let i = 0; i < numClauses; i++) {
      const literals: number[] = [];
      const usedVars = new Set<number>();
      
      while (literals.length < 3) {
        const varIdx = Math.floor(Math.random() * variablesCount) + 1;
        if (!usedVars.has(varIdx)) {
          usedVars.add(varIdx);
          const sign = Math.random() > 0.5 ? 1 : -1;
          literals.push(varIdx * sign);
        }
      }
      newClauses.push({ id: i, literals });
    }
    
    setClauses(newClauses);
    setAssignments({});
    setConflictsCount(0);
    setStep(0);
    setSolvingStatus('idle');
    setIsSolving(false);
    computeDeltaValues(newClauses, {});
    
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  // Helper to compute Out_free^(k)(literal) in an implication graph approximation
  // Out_free calculates how many free variables are reachable or affected by an assignment
  const getOutFree = (literal: number, activeClauses: Clause[], currentAssign: Record<number, boolean>, k: number): number => {
    const affectedVars = new Set<number>();
    const queue: { lit: number; depth: number }[] = [{ lit: literal, depth: 0 }];
    const visited = new Set<number>([literal]);

    while (queue.length > 0) {
      const { lit, depth } = queue.shift()!;
      if (depth >= k) continue;

      const varIdx = Math.abs(lit);
      
      // Find implication routes: clauses where this literal's negation is present, forcing other variables
      activeClauses.forEach(clause => {
        if (clause.literals.includes(-lit)) {
          // The remaining literals in the clause are implied if others are false
          clause.literals.forEach(otherLit => {
            if (otherLit !== -lit) {
              const otherVar = Math.abs(otherLit);
              if (currentAssign[otherVar] === undefined && !visited.has(otherLit)) {
                affectedVars.add(otherVar);
                visited.add(otherLit);
                queue.push({ lit: otherLit, depth: depth + 1 });
              }
            }
          });
        }
      });
    }

    return affectedVars.size;
  };

  // Compute Delta values for all variables: Delta(v) = Out_free(v) - Out_free(-v)
  const computeDeltaValues = (activeClauses: Clause[], currentAssign: Record<number, boolean>) => {
    const deltas: Record<number, number> = {};
    for (let v = 1; v <= variablesCount; v++) {
      if (currentAssign[v] !== undefined) {
        deltas[v] = 0;
        continue;
      }
      const outPos = getOutFree(v, activeClauses, currentAssign, lookaheadK);
      const outNeg = getOutFree(-v, activeClauses, currentAssign, lookaheadK);
      deltas[v] = outPos - outNeg;
    }
    setDeltaValues(deltas);
    
    // Stability is standard deviation of deltas
    const vals = Object.values(deltas).filter(val => val !== 0);
    if (vals.length > 0) {
      const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
      const variance = vals.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / vals.length;
      const stability = Math.sqrt(variance);
      if (onDeltaUpdate) {
        onDeltaUpdate(stability);
      }
    }
  };

  // Perform single step of the Delta-heuristic DPLL SAT solver
  const solveStep = () => {
    setStep(prev => prev + 1);

    // Copy assignments
    const nextAssign = { ...assignments };

    // Check satisfied status
    let satisfiedClauses = 0;
    const unsatisfiedClausesList: Clause[] = [];

    clauses.forEach(clause => {
      let isClauseSatisfied = false;
      let hasFreeLiterals = false;
      
      clause.literals.forEach(lit => {
        const v = Math.abs(lit);
        const sign = lit > 0;
        if (nextAssign[v] !== undefined) {
          if (nextAssign[v] === sign) {
            isClauseSatisfied = true;
          }
        } else {
          hasFreeLiterals = true;
        }
      });

      if (isClauseSatisfied) {
        satisfiedClauses++;
      } else {
        unsatisfiedClausesList.push(clause);
      }
    });

    if (satisfiedClauses === clauses.length) {
      setSolvingStatus('satisfied');
      setIsSolving(false);
      if (onClausesSolved) onClausesSolved(clauses.length);
      return;
    }

    // Check for explicit conflict (unsatisfiable clause with all assigned literals failing)
    const conflictExist = unsatisfiedClausesList.some(clause => 
      clause.literals.every(lit => {
        const v = Math.abs(lit);
        const sign = lit > 0;
        return nextAssign[v] !== undefined && nextAssign[v] !== sign;
      })
    );

    if (conflictExist) {
      setConflictsCount(prev => prev + 1);
      setSolvingStatus('backtracking');
      
      // Simple backtracking: clear half of randomized assignments
      const keys = Object.keys(nextAssign).map(Number);
      if (keys.length > 0) {
        for (let i = 0; i < Math.max(1, Math.floor(keys.length / 2)); i++) {
          const randKey = keys[Math.floor(Math.random() * keys.length)];
          delete nextAssign[randKey];
        }
      }
      setAssignments(nextAssign);
      computeDeltaValues(clauses, nextAssign);
      return;
    }

    setSolvingStatus('solving');

    // Select the best free variable using the Delta Heuristic
    // Delta^(k)(v) = Out_free(v) - Out_free(-v)
    // Rule: True if Delta < 0, False if Delta > 0, arbitrary/true if Delta = 0 (minimizing conflict risk)
    let bestVar = -1;
    let maxDeltaAbs = -1;

    for (let v = 1; v <= variablesCount; v++) {
      if (nextAssign[v] === undefined) {
        const delta = deltaValues[v] || 0;
        if (Math.abs(delta) >= maxDeltaAbs) {
          maxDeltaAbs = Math.abs(delta);
          bestVar = v;
        }
      }
    }

    if (bestVar !== -1) {
      const delta = deltaValues[bestVar] || 0;
      let valAssignment = true;
      if (delta > 0) {
        valAssignment = false; // Delta > 0 implies Out_free(v) > Out_free(-v), assign False
      } else if (delta < 0) {
        valAssignment = true;  // Delta < 0 implies Out_free(v) < Out_free(-v), assign True
      } else {
        valAssignment = Math.random() > 0.5;
      }

      nextAssign[bestVar] = valAssignment;
      setAssignments(nextAssign);
      computeDeltaValues(clauses, nextAssign);
    } else {
      // All variables assigned but not fully satisfied (unusual)
      setSolvingStatus('unsatisfiable');
      setIsSolving(false);
    }
  };

  useEffect(() => {
    generateFormula();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [variablesCount]);

  useEffect(() => {
    if (isSolving) {
      timerRef.current = setInterval(() => {
        solveStep();
      }, 350);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isSolving, assignments, deltaValues]);

  return (
    <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-5 backdrop-blur-md flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-slate-900/60 pb-3">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-emerald-400" />
          <div>
            <h3 className="font-semibold text-white text-sm">Delta: SAT Heuristic Decision Engine</h3>
            <span className="text-[10px] text-slate-400">Conflict-Free Implication Lookahead solver</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIsSolving(!isSolving)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-all ${
              isSolving 
                ? 'bg-red-600/10 border-red-500/30 text-red-400' 
                : 'bg-emerald-600/10 border-emerald-500/30 text-emerald-400'
            }`}
          >
            {isSolving ? 'Halt Solver' : 'Solve Engine'}
          </button>
          <button
            onClick={generateFormula}
            className="p-1.5 bg-slate-950 border border-slate-800 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors animate-pulse"
            title="Randomize SAT formula"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Grid of variables status */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Array.from({ length: variablesCount }).map((_, i) => {
          const varIndex = i + 1;
          const assignedVal = assignments[varIndex];
          const delta = deltaValues[varIndex] || 0;
          
          return (
            <div 
              key={varIndex} 
              className={`border rounded-xl p-3 flex flex-col justify-between transition-all duration-300 ${
                assignedVal === undefined
                  ? 'bg-slate-950/40 border-slate-900'
                  : assignedVal
                    ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400'
                    : 'bg-red-500/5 border-red-500/20 text-red-400'
              }`}
            >
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="font-mono font-bold text-slate-300">v{varIndex}</span>
                <span className={`text-[10px] uppercase font-semibold ${assignedVal === undefined ? 'text-slate-500' : ''}`}>
                  {assignedVal === undefined ? 'free' : assignedVal ? 'true' : 'false'}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono mt-1 pt-1.5 border-t border-slate-900/60">
                <span className="text-slate-500">Δ({lookaheadK}):</span>
                <span className={delta > 0 ? 'text-red-400' : delta < 0 ? 'text-emerald-400' : 'text-slate-400'}>
                  {delta > 0 ? `+${delta}` : delta}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Logic Formulas Display */}
      <div className="bg-slate-950/60 border border-slate-950 rounded-xl p-4 space-y-2 max-h-[140px] overflow-y-auto font-mono text-xs">
        <div className="text-slate-500 flex items-center justify-between border-b border-slate-900 pb-1.5 mb-1.5">
          <span>Active 3-CNF Clauses</span>
          <span className="text-[10px] text-indigo-400">Lookahead steps: {lookaheadK}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {clauses.map((clause) => {
            // Determine satisfaction status
            let isSatisfied = false;
            clause.literals.forEach(lit => {
              const v = Math.abs(lit);
              const sign = lit > 0;
              if (assignments[v] !== undefined && assignments[v] === sign) {
                isSatisfied = true;
              }
            });

            return (
              <span
                key={clause.id}
                className={`px-2 py-0.5 rounded text-[11px] transition-all duration-300 border ${
                  isSatisfied
                    ? 'bg-emerald-500/10 border-emerald-500/10 text-emerald-400/80 line-through'
                    : 'bg-slate-900 border-slate-800 text-slate-300'
                }`}
              >
                (
                {clause.literals.map((lit, idx) => {
                  const varStr = `v${Math.abs(lit)}`;
                  const litStr = lit > 0 ? varStr : `¬${varStr}`;
                  return (
                    <span key={idx}>
                      <span className={assignments[Math.abs(lit)] !== undefined ? (assignments[Math.abs(lit)] === (lit > 0) ? 'text-emerald-400 font-bold' : 'text-red-400/60') : ''}>
                        {litStr}
                      </span>
                      {idx < 2 && <span className="text-slate-500 font-sans mx-1">∨</span>}
                    </span>
                  );
                })}
                )
              </span>
            );
          })}
        </div>
      </div>

      {/* Decision rule explanations and status */}
      <div className="bg-slate-950/40 border border-slate-950 rounded-xl p-3.5 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between text-xs text-slate-400">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-slate-200 font-semibold">
            <Layers className="w-4 h-4 text-emerald-400" />
            <span>Delta DPLL Solver Status</span>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <span>Steps: <strong className="font-mono text-white">{step}</strong></span>
            <span>Conflicts: <strong className="font-mono text-red-400">{conflictsCount}</strong></span>
            <span className="flex items-center gap-1">
              State:{' '}
              {solvingStatus === 'satisfied' && <span className="text-emerald-400 font-bold flex items-center gap-0.5"><CheckCircle className="w-3 h-3" /> SATISFIED</span>}
              {solvingStatus === 'solving' && <span className="text-cyan-400 font-bold">SOLVING</span>}
              {solvingStatus === 'backtracking' && <span className="text-amber-400 font-bold flex items-center gap-0.5"><ShieldAlert className="w-3 h-3" /> BACKTRACKING</span>}
              {solvingStatus === 'idle' && <span className="text-slate-500 font-bold">IDLE</span>}
            </span>
          </div>
        </div>

        <div className="text-[10px] border-l border-slate-900 pl-4 space-y-1">
          <div className="font-semibold text-slate-300">Decision rule:</div>
          <div>If Δ(v) &lt; 0 ⇒ assign <strong className="text-emerald-400">TRUE</strong> (minimizes conflict propagation)</div>
          <div>If Δ(v) &gt; 0 ⇒ assign <strong className="text-red-400">FALSE</strong> (maximizes lookahead constraint)</div>
        </div>
      </div>
    </div>
  );
}
