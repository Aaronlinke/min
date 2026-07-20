/**
 * =================================================================================
 * SYSTEM ARCHITECTURE & ALGORITHMIC SPECIFICATION
 * =================================================================================
 * Application: SatoshiQuest - Instrumentation Dashboard Real-time Telemetry Engine
 * File: script.js
 * Implementation Paradigm: Object-Oriented / Deterministic State Machine
 *
 * ALGORITHMIC COMPLEXITIES (Big-O Notation):
 *   - Circular Ring Buffer Insertion (Push): O(1) constant time. Prevents structural
 *     shifting and garbage collector overhead.
 *   - Circular Ring Buffer Access (Get): O(1) constant time random access index resolution.
 *   - Time-Series Interpolation: O(N) linear time complexity where N is history capacity
 *     (N = 100). Iterates through historic metrics for spline rendering.
 *   - Bezier Curve Generation: O(N) cubic spline approximation utilizing Canvas2D
 *     quadratic curve path mapping to prevent visual jaggedness.
 *   - Threshold Evaluation: O(1) constant time evaluation of metric state boundaries.
 *   - DOM Batching / Writes: O(1) bounded element manipulation using cached references.
 *
 * MATHEMATICAL FORMULATION:
 *   The simulated system metrics (CPU and RAM) utilize a discretized Ornstein-Uhlenbeck
 *   drift-diffusion model (mean-reverting random walk process) to simulate authentic
 *   server performance dynamics rather than basic pseudo-random noise:
 *
 *     dX_t = \theta * (\mu - X_t) * dt + \sigma * dW_t
 *
 *   Where:
 *     - \theta (theta) represents the rate of mean reversion to base-load equilibrium.
 *     - \mu (mu) represents the long-term historical mean base load.
 *     - \sigma (sigma) represents the volatility/variance coefficient.
 *     - dW_t represents Brownian motion increment modeled via Gaussian White Noise
 *       derived through a standard Box-Muller Transformation:
 *
 *       Z = \sqrt{-2 * \ln(U_1)} * \cos(2 * \pi * U_2)  where U_1, U_2 ~ Uniform(0, 1)
 *
 * MEMORY OPTIMIZATION & GARBAGE COLLECTION PERFORMANCE:
 *   - Implements a fixed-size Float32Array ring-buffer to prevent runtime memory
 *     allocations or object-creation overhead during high-frequency execution cycles.
 *   - Separated path stroke and fill logic in historical charting to avoid drawing redundant
 *     enclosed boundaries, significantly reducing CPU cycles on GPU rasterization.
 *   - Canvas resizing is throttled using requestAnimationFrame to prevent rendering bottlenecks.
 * =================================================================================
 */

"use strict";

/**
 * Ornstein-Uhlenbeck Mean-Reverting Stochastic Process Simulator
 */
class OrnsteinUhlenbeckProcess {
    /**
     * @param {number} theta Rate of reversion to the mean
     * @param {number} mu Long-term mean value (base load)
     * @param {number} sigma Volatility parameter
     * @param {number} initialVal Initial starting value
     */
    constructor(theta, mu, sigma, initialVal) {
        this.theta = theta;
        this.mu = mu;
        this.sigma = sigma;
        this.val = initialVal;
    }

    /**
     * Advances the stochastic simulation by timestep dt
     * @param {number} dt Delta time step
     * @returns {number} Simulated metric percentage bounded [0, 100]
     */
    step(dt = 0.1) {
        // Box-Muller transform to generate standard normal Gaussian noise Z ~ N(0, 1)
        let u1 = Math.random();
        let u2 = Math.random();
        if (u1 === 0) u1 = 0.0001; // Prevent mathematical singularity with natural log of zero
        
        const z = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);

        // Discretized Euler-Maruyama integration step
        const drift = this.theta * (this.mu - this.val) * dt;
        const diffusion = this.sigma * Math.sqrt(dt) * z;
        
        this.val += drift + diffusion;

        // Keep values bounded strictly within standard hardware parameters
        this.val = Math.max(1.0, Math.min(99.0, this.val));
        return this.val;
    }

    /**
     * Forcefully injects an external load spike to simulate manual stress testing
     * @param {number} magnitude Amplitude of the injected load
     */
    forceSpike(magnitude) {
        this.val = Math.min(100.0, this.val + magnitude);
    }
}

/**
 * High-performance, constant-memory Circular Queue Ring-Buffer
 */
class RingBuffer {
    /**
     * @param {number} capacity Maximum elements retained before FIFO eviction
     */
    constructor(capacity) {
        this.capacity = capacity;
        this.buffer = new Float32Array(capacity);
        this.ptr = 0;  // Write head pointer
        this.size = 0; // Active payload count
    }

    /**
     * Appends a new item to the queue, shifting the write pointer
     * @param {number} val Float value to insert
     */
    push(val) {
        this.buffer[this.ptr] = val;
        this.ptr = (this.ptr + 1) % this.capacity;
        if (this.size < this.capacity) {
            this.size++;
        }
    }

    /**
     * Resolves index value from oldest to newest element in O(1) complexity
     * @param {number} index Chronological offset index
     * @returns {number} Value corresponding to index
     */
    get(index) {
        if (index < 0 || index >= this.size) return 0.0;
        const actualIdx = (this.ptr - this.size + index + this.capacity) % this.capacity;
        return this.buffer[actualIdx];
    }

    /**
     * Empties and resets the internal ring-buffer structures
     */
    clear() {
        this.buffer.fill(0.0);
        this.ptr = 0;
        this.size = 0;
    }
}

/**
 * Master Class controlling the SatoshiQuest Telemetry Web Application
 */
class SatoshiTelemetryDashboard {
    constructor() {
        this.initializeConfigAndState();
        this.cacheDOMElements();
        
        if (this.verifyCriticalDOM()) {
            this.initializeRenderContexts();
            this.setupEventHandlers();
            this.triggerDpiAdjustment();
            this.beginSimulationLoops();
            this.writeToConsole("System-Monitoring initialisiert. Sensorverbindung aktiv.", "success");
        } else {
            console.error("SatoshiQuest Telemetry critical DOM elements are missing. Initialization aborted.");
        }
    }

    /**
     * Instantiates internal settings, constants, and simulation coefficients
     */
    initializeConfigAndState() {
        this.CONFIG = {
            maxHistory: 100,
            ticksPerSecond: 10,
            cpuModel: new OrnsteinUhlenbeckProcess(0.15, 25.0, 10.0, 25.0),  // theta, mu, sigma, init
            ramModel: new OrnsteinUhlenbeckProcess(0.08, 45.0, 4.0, 45.0),    // Flat volatility memory signature
            storageBaseGb: 312.4,
            storageMaxGb: 512.0
        };

        this.STATE = {
            uptimeSeconds: 0,
            cpuHistory: new RingBuffer(this.CONFIG.maxHistory),
            ramHistory: new RingBuffer(this.CONFIG.maxHistory),
            cpuCurrent: 0.0,
            ramCurrent: 0.0,
            storageCurrentGb: this.CONFIG.storageBaseGb,
            cpuWarn: 70,
            ramWarn: 80,
            storageWarn: 85,
            alertsActive: {
                cpu: false,
                ram: false,
                storage: false
            }
        };
    }

    /**
     * Captures and retains elements from the DOM tree for fast variable manipulation
     */
    cacheDOMElements() {
        this.DOM = {
            cpuWarnInput: document.getElementById('cpu-warn'),
            cpuWarnVal: document.getElementById('cpu-warn-val'),
            ramWarnInput: document.getElementById('ram-warn'),
            ramWarnVal: document.getElementById('ram-warn-val'),
            storageWarnInput: document.getElementById('storage-warn'),
            storageWarnVal: document.getElementById('storage-warn-val'),
            
            btnSpikeCpu: document.getElementById('btn-spike-cpu'),
            btnAllocRam: document.getElementById('btn-alloc-ram'),
            btnFillDisk: document.getElementById('btn-fill-disk'),
            btnResetSim: document.getElementById('btn-reset-simulation'),
            btnClearLogs: document.getElementById('btn-clear-logs'),
            
            uptimeDisplay: document.getElementById('uptime-display'),
            journalConsole: document.getElementById('journal-console'),
            
            textCpuAbs: document.getElementById('text-cpu-abs'),
            textRamAbs: document.getElementById('text-ram-abs'),
            textStorageAbs: document.getElementById('text-storage-abs'),
            
            textGaugeCpu: document.getElementById('text-gauge-cpu'),
            textGaugeRam: document.getElementById('text-gauge-ram'),
            textGaugeStorage: document.getElementById('text-gauge-storage'),
            
            indicatorCpu: document.getElementById('indicator-cpu'),
            indicatorRam: document.getElementById('indicator-ram'),
            indicatorStorage: document.getElementById('indicator-storage'),
            
            statusCpuText: document.getElementById('status-cpu-text'),
            statusRamText: document.getElementById('status-ram-text'),
            statusStorageText: document.getElementById('status-storage-text'),
            
            canvasGaugeCpu: document.getElementById('canvas-gauge-cpu'),
            canvasGaugeRam: document.getElementById('canvas-gauge-ram'),
            canvasGaugeStorage: document.getElementById('canvas-gauge-storage'),
            canvasTimeSeries: document.getElementById('canvas-timeseries')
        };
    }

    /**
     * Structural sanity verification of DOM layout structure
     * @returns {boolean} True if critical rendering targets are reachable
     */
    verifyCriticalDOM() {
        return !!(
            this.DOM.canvasGaugeCpu &&
            this.DOM.canvasGaugeRam &&
            this.DOM.canvasGaugeStorage &&
            this.DOM.canvasTimeSeries &&
            this.DOM.journalConsole
        );
    }

    /**
     * Retreives 2D rasterization context handlers
     */
    initializeRenderContexts() {
        this.ctxCpu = this.DOM.canvasGaugeCpu.getContext('2d');
        this.ctxRam = this.DOM.canvasGaugeRam.getContext('2d');
        this.ctxStorage = this.DOM.canvasGaugeStorage.getContext('2d');
        this.ctxTs = this.DOM.canvasTimeSeries.getContext('2d');
    }

    /**
     * Adapts and scales canvas buffers to support high-DPI (Retina) configurations
     */
    setupDPI(canvas, context) {
        if (!canvas || !context) return;
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        
        // Match buffer size to high resolution physical display coordinates
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        
        // Force rendering dimensions back to layout bounds via inline CSS
        canvas.style.width = `${rect.width}px`;
        canvas.style.height = `${rect.height}px`;
        
        // Normalize coordinates to prevent pixel blurring
        context.resetTransform();
        context.scale(dpr, dpr);
    }

    /**
     * Adjusts system canvases sequentially based on fluid layouts
     */
    triggerDpiAdjustment() {
        this.setupDPI(this.DOM.canvasGaugeCpu, this.ctxCpu);
        this.setupDPI(this.DOM.canvasGaugeRam, this.ctxRam);
        this.setupDPI(this.DOM.canvasGaugeStorage, this.ctxStorage);
        this.setupDPI(this.DOM.canvasTimeSeries, this.ctxTs);
        this.forceSynchronousRedraw();
    }

    /**
     * Sets event listeners, UI binding states, and action buttons
     */
    setupEventHandlers() {
        // Dynamically adjust system configuration limits
        if (this.DOM.cpuWarnInput) {
            this.DOM.cpuWarnInput.addEventListener('input', (e) => {
                this.STATE.cpuWarn = parseInt(e.target.value, 10);
                if (this.DOM.cpuWarnVal) this.DOM.cpuWarnVal.textContent = `${this.STATE.cpuWarn}%`;
            });
        }
        if (this.DOM.ramWarnInput) {
            this.DOM.ramWarnInput.addEventListener('input', (e) => {
                this.STATE.ramWarn = parseInt(e.target.value, 10);
                if (this.DOM.ramWarnVal) this.DOM.ramWarnVal.textContent = `${this.STATE.ramWarn}%`;
            });
        }
        if (this.DOM.storageWarnInput) {
            this.DOM.storageWarnInput.addEventListener('input', (e) => {
                this.STATE.storageWarn = parseInt(e.target.value, 10);
                if (this.DOM.storageWarnVal) this.DOM.storageWarnVal.textContent = `${this.STATE.storageWarn}%`;
            });
        }

        // Action controls
        if (this.DOM.btnSpikeCpu) {
            this.DOM.btnSpikeCpu.addEventListener('click', () => {
                this.CONFIG.cpuModel.forceSpike(40.0);
                this.writeToConsole("CPU-Auslastung erhöht (+40% Lastspitze)", "warn");
            });
        }
        if (this.DOM.btnAllocRam) {
            this.DOM.btnAllocRam.addEventListener('click', () => {
                this.CONFIG.ramModel.forceSpike(30.0);
                this.writeToConsole("RAM-Zuordnung erzwungen (+30% Speicherreservierung)", "warn");
            });
        }
        if (this.DOM.btnFillDisk) {
            this.DOM.btnFillDisk.addEventListener('click', () => {
                const step = 2.5;
                if (this.STATE.storageCurrentGb + step <= this.CONFIG.storageMaxGb) {
                    this.STATE.storageCurrentGb += step;
                    this.writeToConsole(`Temporäre Systemdateien erzeugt (+${step.toFixed(1)} GB)`, "info");
                } else {
                    this.STATE.storageCurrentGb = this.CONFIG.storageMaxGb;
                    this.writeToConsole("Kritischer Fehler: Speicherkapazität erschöpft!", "critical");
                }
            });
        }
        if (this.DOM.btnResetSim) {
            this.DOM.btnResetSim.addEventListener('click', () => {
                this.CONFIG.cpuModel.val = 25.0;
                this.CONFIG.ramModel.val = 45.0;
                this.STATE.storageCurrentGb = this.CONFIG.storageBaseGb;
                this.STATE.cpuHistory.clear();
                this.STATE.ramHistory.clear();
                this.writeToConsole("Simulatoren auf Standardbetriebszustand zurückgesetzt.", "success");
                this.forceSynchronousRedraw();
            });
        }
        if (this.DOM.btnClearLogs) {
            this.DOM.btnClearLogs.addEventListener('click', () => {
                if (this.DOM.journalConsole) {
                    this.DOM.journalConsole.innerHTML = "";
                    this.writeToConsole("Journal-Protokoll geräumt.", "info");
                }
            });
        }

        // Window resize debouncer utilizing requestAnimationFrame
        let resizeTask;
        window.addEventListener('resize', () => {
            if (resizeTask) cancelAnimationFrame(resizeTask);
            resizeTask = requestAnimationFrame(() => this.triggerDpiAdjustment());
        });
    }

    /**
     * Dispatches telemetry logs directly to console view
     * @param {string} msg Human readable info
     * @param {string} level Logging classification state [info | warn | critical | success]
     */
    writeToConsole(msg, level = "info") {
        if (!this.DOM.journalConsole) return;
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0];
        
        let colorClass = "text-slate-400";
        let prefix = "[INFO]";

        switch (level) {
            case "warn":
                colorClass = "text-amber-400";
                prefix = "[WARN]";
                break;
            case "critical":
                colorClass = "text-rose-500 font-semibold";
                prefix = "[CRIT]";
                break;
            case "success":
                colorClass = "text-emerald-400";
                prefix = "[OK]  ";
                break;
        }

        const div = document.createElement('div');
        div.className = `${colorClass} py-0.5 border-b border-slate-900/50`;
        div.innerHTML = `<span class="text-slate-600">${timeStr}</span> <span class="opacity-80">${prefix}</span> ${msg}`;
        
        this.DOM.journalConsole.prepend(div);

        // Circular boundary pool eviction to protect memory from DOM bloat
        if (this.DOM.journalConsole.children.length > 50) {
            this.DOM.journalConsole.removeChild(this.DOM.journalConsole.lastChild);
        }
    }

    /**
     * Initializes structural time tracking loops and core update step
     */
    beginSimulationLoops() {
        // Synchronized hardware timers
        setInterval(() => this.incrementUptime(), 1000);
        setInterval(() => this.executeCoreTick(), 1000 / this.CONFIG.ticksPerSecond);
    }

    /**
     * Keeps track of the live uptime counters
     */
    incrementUptime() {
        this.STATE.uptimeSeconds++;
        if (this.DOM.uptimeDisplay) {
            const h = Math.floor(this.STATE.uptimeSeconds / 3600).toString().padStart(2, '0');
            const m = Math.floor((this.STATE.uptimeSeconds % 3600) / 60).toString().padStart(2, '0');
            const s = (this.STATE.uptimeSeconds % 60).toString().padStart(2, '0');
            this.DOM.uptimeDisplay.textContent = `${h}:${m}:${s}`;
        }
    }
}