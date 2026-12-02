import React, { useEffect, useRef, useState } from 'react';
import { Compass, RefreshCw, BarChart3, Sliders, TrendingUp, Info } from 'lucide-react';

interface StateNode {
  id: number;
  x: number; // Projected coordinate X
  y: number; // Projected coordinate Y
  novelty: number;
  energy: number;
  pecScore: number;
  timestamp: number;
}

interface PECOptimizerProps {
  currentMetrics: {
    energy: number;
    entropy: number;
    minerActive: boolean;
    hashrate: number;
  };
  onStateRecorded?: (novelty: number, score: number) => void;
}

export function PECOptimizer({ currentMetrics, onStateRecorded }: PECOptimizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [history, setHistory] = useState<StateNode[]>([]);
  const [noveltyScore, setNoveltyScore] = useState(0);
  const [pecScore, setPecScore] = useState(0);
  
  // Custom exploration coefficients
  const [gamma, setGamma] = useState(1.2); // Novelty multiplier exponent
  const [epsilon, setEpsilon] = useState(0.1); // Avoid division by zero
  const [creativeBeta, setCreativeBeta] = useState(0.5); // Beta parameter controlling exploratory noise
  const [rigidAlpha, setRigidAlpha] = useState(0.5); // Alpha parameter controlling constraint satisfaction

  const maxHistorySize = 100;
  const stateIdCounter = useRef(0);

  const historyRef = useRef<StateNode[]>([]);
  useEffect(() => {
    historyRef.current = history;
  }, [history]);

  // Record a new state point based on current system conditions
  const recordNewState = () => {
    // Construct a pseudo high-dimensional feature vector:
    // f = [hashrate, energy, entropy, activeStatus]
    // Project using standard normalized transformations to [0, 1] 2D space
    const xVal = 0.1 + (Math.sin(currentMetrics.energy * 0.1) + 1) * 0.4 + (Math.random() - 0.5) * creativeBeta * 0.15;
    const yVal = 0.1 + (Math.cos(currentMetrics.entropy * 0.2) + 1) * 0.4 + (Math.random() - 0.5) * (1 - rigidAlpha) * 0.15;

    // Constrain to canvas boundaries
    const finalX = Math.max(0.05, Math.min(0.95, xVal));
    const finalY = Math.max(0.05, Math.min(0.95, yVal));

    const prev = historyRef.current;
    // Calculate Novelty (nearest-neighbor distance in history)
    let minDistance = 1.0; // Max possible distance on unit square
    
    if (prev.length > 0) {
      prev.forEach(node => {
        const dx = finalX - node.x;
        const dy = finalY - node.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < minDistance) {
          minDistance = dist;
        }
      });
    } else {
      minDistance = 0.5; // Default for first node
    }

    // Compute PEC Score = (Novelty^gamma) / (Effort + epsilon)
    // Effort is proportional to energy level and system load
    const simulatedEffort = 0.1 + currentMetrics.energy * 0.05 + (currentMetrics.minerActive ? 0.4 : 0);
    const computedPEC = Math.pow(minDistance, gamma) / (simulatedEffort + epsilon);

    const newNode: StateNode = {
      id: stateIdCounter.current++,
      x: finalX,
      y: finalY,
      novelty: minDistance,
      energy: simulatedEffort,
      pecScore: computedPEC,
      timestamp: Date.now()
    };

    const updated = [...prev, newNode];
    if (updated.length > maxHistorySize) {
      updated.shift();
    }

    setHistory(updated);
    setNoveltyScore(minDistance * 100);
    setPecScore(computedPEC * 100);

    if (onStateRecorded) {
      onStateRecorded(minDistance * 100, computedPEC * 100);
    }
  };

  // Trigger state recordings on active intervals
  useEffect(() => {
    const interval = setInterval(() => {
      recordNewState();
    }, 2000);

    return () => clearInterval(interval);
  }, [currentMetrics, gamma, epsilon, creativeBeta, rigidAlpha]);

  // Handle manual consolidation of search space
  const handleConsolidate = () => {
    setHistory([]);
    stateIdCounter.current = 0;
    recordNewState();
  };

  // Render 2D Projection Space
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear and draw grid background
    ctx.fillStyle = '#020617';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 0.5;
    
    // Grid horizontal lines
    for (let i = 1; i < 6; i++) {
      const y = (canvas.height / 6) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();

      const x = (canvas.width / 6) * i;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }

    if (history.length === 0) return;

    // Render historical trajectory line
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.15)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    history.forEach((node, idx) => {
      const cx = node.x * canvas.width;
      const cy = node.y * canvas.height;
      if (idx === 0) {
        ctx.moveTo(cx, cy);
      } else {
        ctx.lineTo(cx, cy);
      }
    });
    ctx.stroke();

    // Render history scatter/bubbles
    history.forEach((node, idx) => {
      const cx = node.x * canvas.width;
      const cy = node.y * canvas.height;
      const isLast = idx === history.length - 1;
      
      const rad = isLast ? 7 : 3 + node.novelty * 8;
      
      // Node color: cyan gradient for latest, dark cyan/indigo for history
      if (isLast) {
        ctx.fillStyle = '#22d3ee';
        ctx.shadowColor = '#22d3ee';
        ctx.shadowBlur = 8;
      } else {
        const opacity = 0.1 + (idx / history.length) * 0.6;
        ctx.fillStyle = `rgba(99, 102, 241, ${opacity})`;
        ctx.shadowBlur = 0;
      }

      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();
    });

    // Reset shadow
    ctx.shadowBlur = 0;

  }, [history]);

  return (
    <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-5 backdrop-blur-md flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-slate-900/60 pb-3">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-cyan-400 animate-spin-slow" />
          <div>
            <h3 className="font-semibold text-white text-sm">PEC: Innovation & Novelty Engine</h3>
            <span className="text-[10px] text-slate-400">Continuous state-space exploration & density tracking</span>
          </div>
        </div>
        <button
          onClick={handleConsolidate}
          className="p-1.5 bg-slate-950 border border-slate-800 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
          title="Consolidate state trace"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Trajectory projection space */}
        <div className="md:col-span-2 relative">
          <canvas
            ref={canvasRef}
            width={340}
            height={200}
            className="w-full h-auto bg-slate-950 rounded-xl border border-slate-900 shadow-inner"
          />
          <div className="absolute top-2 left-2 flex gap-3 text-[9px] font-mono text-slate-500 bg-slate-950/80 border border-slate-900 rounded px-2 py-0.5">
            <span>X: Hamiltonian Energy</span>
            <span>Y: Shannon Entropy</span>
          </div>
        </div>

        {/* Sliders & details */}
        <div className="space-y-3 flex flex-col justify-between">
          <div className="space-y-2.5">
            <span className="text-slate-400 font-mono text-xs flex items-center gap-1">
              <Sliders className="w-3.5 h-3.5 text-cyan-400" />
              <span>Exploration Drivers</span>
            </span>

            <div className="space-y-1">
              <label className="text-[11px] text-slate-500 flex justify-between items-center">
                <span>Creativity (Beta)</span>
                <span className="font-mono text-cyan-400">{creativeBeta.toFixed(2)}</span>
              </label>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                value={creativeBeta}
                onChange={(e) => setCreativeBeta(parseFloat(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded accent-cyan-400"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-slate-500 flex justify-between items-center">
                <span>Constraints (Alpha)</span>
                <span className="font-mono text-indigo-400">{rigidAlpha.toFixed(2)}</span>
              </label>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                value={rigidAlpha}
                onChange={(e) => setRigidAlpha(parseFloat(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded accent-indigo-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-slate-500 flex justify-between items-center">
                <span>Novelty Exponent (γ)</span>
                <span className="font-mono text-emerald-400">{gamma.toFixed(2)}</span>
              </label>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.05"
                value={gamma}
                onChange={(e) => setGamma(parseFloat(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded accent-emerald-500"
              />
            </div>
          </div>

          <div className="bg-slate-950/60 border border-slate-950 rounded-xl p-3 grid grid-cols-2 gap-2 text-center text-xs">
            <div>
              <span className="text-[9px] text-slate-500 block">State Novelty</span>
              <span className="font-mono font-bold text-cyan-400">{noveltyScore.toFixed(1)}%</span>
            </div>
            <div>
              <span className="text-[9px] text-slate-500 block">PEC Score</span>
              <span className="font-mono font-bold text-indigo-400">{pecScore.toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
