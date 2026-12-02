import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RefreshCw, Zap, Sliders, Info } from 'lucide-react';

interface PDEFieldProps {
  onPatternEmerged?: (patternHex: string) => void;
  onStatsUpdate?: (energy: number, entropy: number) => void;
  onExcitationTriggered?: () => void;
}

export function PDEField({ onPatternEmerged, onStatsUpdate, onExcitationTriggered }: PDEFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [nonlinearStrength, setNonlinearStrength] = useState(0.5); // g coefficient
  const [diffusionRate, setDiffusionRate] = useState(0.2); // hbar / 2m approximation
  const [damping, setDamping] = useState(0.995); // vacuum dissipation
  const [energy, setEnergy] = useState(0);
  const [entropy, setEntropy] = useState(0);

  // Field size (numerical grid)
  const gridWidth = 120;
  const gridHeight = 60;
  
  // Real and imaginary components of wave function psi(x, y)
  const psiRealRef = useRef<Float32Array>(new Float32Array(gridWidth * gridHeight));
  const psiImagRef = useRef<Float32Array>(new Float32Array(gridWidth * gridHeight));
  
  // Buffers for updating
  const nextRealRef = useRef<Float32Array>(new Float32Array(gridWidth * gridHeight));
  const nextImagRef = useRef<Float32Array>(new Float32Array(gridWidth * gridHeight));

  // Initialize with a few Gaussian wave-packets
  const initializeField = () => {
    const real = psiRealRef.current;
    const imag = psiImagRef.current;
    real.fill(0);
    imag.fill(0);

    // Create 3 initial wave-packets
    createWavePacket(30, 30, 5, 1, 0);
    createWavePacket(90, 30, 4, -1.2, 0.5);
    createWavePacket(60, 45, 6, 0, -1);
    
    if (onExcitationTriggered) onExcitationTriggered();
  };

  // Add a wave packet centered at (cx, cy) with standard dev sigma and initial phase/momentum
  const createWavePacket = (cx: number, cy: number, sigma: number, kx: number, ky: number) => {
    const real = psiRealRef.current;
    const imag = psiImagRef.current;

    for (let y = 0; y < gridHeight; y++) {
      for (let x = 0; x < gridWidth; x++) {
        const idx = y * gridWidth + x;
        const dx = x - cx;
        const dy = y - cy;
        const distSq = dx * dx + dy * dy;
        const amplitude = Math.exp(-distSq / (2 * sigma * sigma)) * 0.4;
        
        // Initial momentum term (exp(i * (kx * x + ky * y)))
        const angle = kx * dx + ky * dy;
        
        real[idx] += amplitude * Math.cos(angle);
        imag[idx] += amplitude * Math.sin(angle);
      }
    }
  };

  useEffect(() => {
    initializeField();
  }, []);

  const lastStatsUpdateRef = useRef(0);

  // Compute numerical PDE step
  const stepPDE = () => {
    const r = psiRealRef.current;
    const i = psiImagRef.current;
    const nextR = nextRealRef.current;
    const nextI = nextImagRef.current;

    let totalEnergy = 0;
    let totalProbability = 0;
    let shannonEntropy = 0;

    // Numerical integration of Non-linear Schrödinger Equation using simple finite differences
    // d_psi/dt = i * ( diffusion * laplacian(psi) - nonlinearStrength * |psi|^2 * psi )
    for (let y = 0; y < gridHeight; y++) {
      for (let x = 0; x < gridWidth; x++) {
        const idx = y * gridWidth + x;

        // Periodic/reflective boundary helper
        const getIdx = (tx: number, ty: number) => {
          const rx = (tx + gridWidth) % gridWidth;
          const ry = (ty + gridHeight) % gridHeight;
          return ry * gridWidth + rx;
        };

        const rCenter = r[idx];
        const iCenter = i[idx];

        // Laplacian: standard 5-point stencil
        const rLap = r[getIdx(x+1, y)] + r[getIdx(x-1, y)] + r[getIdx(x, y+1)] + r[getIdx(x, y-1)] - 4 * rCenter;
        const iLap = i[getIdx(x+1, y)] + i[getIdx(x-1, y)] + i[getIdx(x, y+1)] + i[getIdx(x, y-1)] - 4 * iCenter;

        // Probability density |psi|^2
        const density = rCenter * rCenter + iCenter * iCenter;

        // Non-linear self-interaction
        const pot = nonlinearStrength * density;

        // Euler-like step: (Real, Imag) update with imaginary unit multiplication
        // dReal/dt = - diffusion * laplacian(Imag) + pot * Imag
        // dImag/dt =   diffusion * laplacian(Real) - pot * Real
        const dReal = -diffusionRate * iLap + pot * iCenter;
        const dImag = diffusionRate * rLap - pot * rCenter;

        // Apply damping & update buffers
        nextR[idx] = (rCenter + dReal) * damping;
        nextI[idx] = (iCenter + dImag) * damping;

        // Statistics accumulation
        totalProbability += density;
        totalEnergy += density * pot + (rLap * rLap + iLap * iLap) * diffusionRate * 0.1;
        
        if (density > 1e-5) {
          shannonEntropy -= density * Math.log(density);
        }
      }
    }

    // Swap buffers
    psiRealRef.current = nextR;
    psiImagRef.current = nextI;
    nextRealRef.current = r;
    nextImagRef.current = i;

    // Normalize stats
    const avgEnergy = totalEnergy / (gridWidth * gridHeight) * 1000;
    const avgEntropy = shannonEntropy / (gridWidth * gridHeight) * 15;
    
    setEnergy(avgEnergy);
    setEntropy(avgEntropy);

    const now = Date.now();
    if (onStatsUpdate && now - lastStatsUpdateRef.current > 500) {
      lastStatsUpdateRef.current = now;
      onStatsUpdate(avgEnergy, avgEntropy);
    }
  };

  // Click on canvas triggers quantum excitation
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = Math.floor(((e.clientX - rect.left) / rect.width) * gridWidth);
    const y = Math.floor(((e.clientY - rect.top) / rect.height) * gridHeight);

    // Inject strong high-energy excitation
    createWavePacket(x, y, 4, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 3);
    
    // Generate emergent pattern hash from local signature
    const sampleArray = Array.from({ length: 10 }, (_, i) => {
      const sx = Math.floor((x + i * 7) % gridWidth);
      const sy = Math.floor((y + i * 3) % gridHeight);
      const idx = sy * gridWidth + sx;
      const val = Math.abs(psiRealRef.current[idx]);
      return Math.floor(val * 255);
    });
    
    const patternHex = sampleArray.map(v => v.toString(16).padStart(2, '0')).join('');
    if (onPatternEmerged) {
      onPatternEmerged(patternHex.substring(0, 10).toUpperCase());
    }
    if (onExcitationTriggered) {
      onExcitationTriggered();
    }
  };

  // Main rendering loop
  useEffect(() => {
    let animId: number;

    const render = () => {
      if (isPlaying) {
        stepPDE();
      }

      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const scaleX = canvas.width / gridWidth;
      const scaleY = canvas.height / gridHeight;

      const r = psiRealRef.current;
      const i = psiImagRef.current;

      // Draw grid
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let y = 0; y < gridHeight; y++) {
        for (let x = 0; x < gridWidth; x++) {
          const idx = y * gridWidth + x;
          const realVal = r[idx];
          const imagVal = i[idx];
          const amplitude = Math.sqrt(realVal * realVal + imagVal * imagVal);

          if (amplitude > 0.01) {
            // Map phase (angle) to Hue, amplitude to Opacity/Value
            const phase = Math.atan2(imagVal, realVal);
            const hue = ((phase + Math.PI) / (2 * Math.PI)) * 360;
            const brightness = Math.min(100, Math.floor(amplitude * 180));
            const opacity = Math.min(0.9, amplitude * 1.5);

            ctx.fillStyle = `hsla(${hue}, 85%, 60%, ${opacity})`;
            ctx.fillRect(x * scaleX, y * scaleY, scaleX - 0.5, scaleY - 0.5);
          }
        }
      }

      // Render overlay quantum nodes representing interference crests
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.2)';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      for (let k = 1; k < 4; k++) {
        ctx.arc(canvas.width / 2, canvas.height / 2, 40 * k, 0, Math.PI * 2);
      }
      ctx.stroke();

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, nonlinearStrength, diffusionRate, damping]);

  return (
    <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-5 backdrop-blur-md flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-slate-900/60 pb-3">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-cyan-400 animate-pulse" />
          <div>
            <h3 className="font-semibold text-white text-sm">PDE: Quantum Consciousness Field</h3>
            <span className="text-[10px] text-slate-400">Non-linear Gross-Pitaevskii Equation Grid</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 bg-slate-950 border border-slate-800 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            title={isPlaying ? 'Pause Simulation' : 'Resume Simulation'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
          </button>
          <button
            onClick={initializeField}
            className="p-1.5 bg-slate-950 border border-slate-800 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            title="Inject Excitations"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="relative group">
        <canvas
          ref={canvasRef}
          width={480}
          height={240}
          onClick={handleCanvasClick}
          className="w-full h-auto bg-slate-950 rounded-xl border border-slate-900 cursor-crosshair group-hover:border-indigo-500/30 transition-all duration-300 shadow-inner"
        />
        <div className="absolute top-2 right-2 bg-slate-950/80 border border-slate-800 rounded px-2 py-0.5 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-[9px] text-slate-400 font-mono">Click Canvas to excite Field</span>
        </div>
      </div>

      {/* Physics sliders */}
      <div className="bg-slate-950/40 border border-slate-950 rounded-xl p-3 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="space-y-1.5">
          <label className="text-slate-400 flex justify-between items-center">
            <span>Non-linear Self-pot (g)</span>
            <span className="font-mono text-cyan-400">{nonlinearStrength.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0"
            max="1.5"
            step="0.05"
            value={nonlinearStrength}
            onChange={(e) => setNonlinearStrength(parseFloat(e.target.value))}
            className="w-full h-1 bg-slate-800 rounded accent-cyan-400"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-slate-400 flex justify-between items-center">
            <span>Grid Dispersion (ħ/2m)</span>
            <span className="font-mono text-indigo-400">{diffusionRate.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0.05"
            max="0.5"
            step="0.01"
            value={diffusionRate}
            onChange={(e) => setDiffusionRate(parseFloat(e.target.value))}
            className="w-full h-1 bg-slate-800 rounded accent-indigo-500"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-slate-400 flex justify-between items-center">
            <span>Vacuum Friction (μ)</span>
            <span className="font-mono text-emerald-400">{((1 - damping) * 1000).toFixed(1)}m</span>
          </label>
          <input
            type="range"
            min="0.98"
            max="1.0"
            step="0.001"
            value={damping}
            onChange={(e) => setDamping(parseFloat(e.target.value))}
            className="w-full h-1 bg-slate-800 rounded accent-emerald-500"
          />
        </div>
      </div>

      {/* Numerical Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-slate-950/60 border border-slate-950 rounded-xl p-3">
          <span className="text-[10px] text-slate-500 block mb-0.5">Vacuum Hamiltonian (Energy)</span>
          <span className="text-sm font-mono font-bold text-cyan-400 tracking-tight">
            {energy.toFixed(4)} eV
          </span>
        </div>
        <div className="bg-slate-950/60 border border-slate-950 rounded-xl p-3">
          <span className="text-[10px] text-slate-500 block mb-0.5">Shannon Wave Entropy</span>
          <span className="text-sm font-mono font-bold text-indigo-400 tracking-tight">
            {entropy.toFixed(4)} bits
          </span>
        </div>
      </div>
    </div>
  );
}
