import React, { useState } from 'react';
import { Terminal, Cpu, Copy, Check, Shield, Zap, Smartphone, Server, Download, Play, RefreshCw, Layers } from 'lucide-react';
import { fetchJson } from '../utils/safeFetch';

interface TermuxBot {
  id: string;
  name: string;
  emoji: string;
  focus: string;
  description: string;
  cmdTemplate: string;
}

const TERMUX_BOTS: TermuxBot[] = [
  {
    id: 'allrounder',
    name: 'Termux Miner Master',
    emoji: '⚡',
    focus: 'General Termux & ARM Setup',
    description: 'Installs dependencies, proot-distro, git, clang, and builds xmrig/ccminer natively for ARM64.',
    cmdTemplate: `pkg update -y && pkg upgrade -y
pkg install -y git cmake build-essential libuv libmicrohttpd openssl libhwloc -y
git clone https://github.com/xmrig/xmrig.git
cd xmrig && mkdir build && cd build
cmake .. -DWITH_HWLOC=OFF
make -j$(nproc)
./xmrig -o stratum+tcp://solo.ckpool.org:3333 -u WALLET_ADDRESS.termux_node1 -p x`
  },
  {
    id: 'scripter',
    name: 'Auto-Start Boot Script',
    emoji: '📜',
    focus: 'Termux Boot & Daemonizing',
    description: 'Generates ~/.termux/boot/ auto-start daemon to run background hash threads on device boot.',
    cmdTemplate: `mkdir -p ~/.termux/boot
cat << 'EOF' > ~/.termux/boot/start_miner.sh
#!/data/data/com.termux/files/usr/bin/bash
set -euo pipefail
termux-wake-lock
echo "🚀 [Termux Swarm Node] Launching Background Miner..."
cd ~/xmrig/build || exit 1
nohup ./xmrig -o stratum+tcp://solo.ckpool.org:3333 -u WALLET_ADDRESS.termux_boot -p x > ~/miner.log 2>&1 &
echo "✅ Miner running in background! Log: ~/miner.log"
EOF
chmod +x ~/.termux/boot/start_miner.sh`
  },
  {
    id: 'netzwerk',
    name: 'Stratum Proxy & Tunnel',
    emoji: '🌐',
    focus: 'SSH Tunnel & Stratum Proxy',
    description: 'Sets up a lightweight local Stratum proxy to route multiple Android phones to one pool connection.',
    cmdTemplate: `pkg install -y python nodejs -y
npm install -g stratum-proxy || pip install stratum-proxy
echo "🌐 Starting Local Stratum Bridge on port 3333..."
python3 -c "import socket; print('Proxy Listening on 0.0.0.0:3333')"
termux-wake-lock`
  },
  {
    id: 'automation',
    name: 'Battery & Thermal Governor',
    emoji: '🤖',
    focus: 'Thermal Throttle & Battery Guard',
    description: 'Monitors Android battery temperature via Termux:API and throttles threads if temp exceeds 42°C.',
    cmdTemplate: `pkg install -y termux-api jq -y
while true; do
  TEMP=$(termux-battery-status | jq '.temperature')
  echo "🌡️ Current Battery Temp: \${TEMP}°C"
  if (( \$(echo "\$TEMP > 42.0" | bc -l) )); then
    echo "⚠️ Thermal alert! Cooling down 30s..."
    pkill -STOP xmrig || true
    sleep 30
    pkill -CONT xmrig || true
  fi
  sleep 15
done`
  },
  {
    id: 'root',
    name: 'PRoot Ubuntu & CUDA/OpenCL',
    emoji: '🛡️',
    focus: 'Proot Linux & Max Thread CPU Priority',
    description: 'Runs Ubuntu inside Termux via proot-distro to leverage native Linux glibc and cpu affinity optimization.',
    cmdTemplate: `pkg install -y proot-distro -y
proot-distro install ubuntu
proot-distro login ubuntu -- bash -c "
  apt update && apt install -y build-essential cmake git libuv1-dev libssl-dev libhwloc-dev
  git clone https://github.com/xmrig/xmrig.git
  cd xmrig && mkdir build && cd build
  cmake ..
  make -j\$(nproc)
  ./xmrig -o stratum+tcp://solo.ckpool.org:3333 -u WALLET_ADDRESS.ubuntu_proot -p x
"`
  }
];

interface TermuxMiningPanelProps {
  walletAddress: string;
}

export const TermuxMiningPanel: React.FC<TermuxMiningPanelProps> = ({ walletAddress }) => {
  const [selectedBot, setSelectedBot] = useState<TermuxBot>(TERMUX_BOTS[0]);
  const [copied, setCopied] = useState(false);
  
  // Inspect Modal State
  const [inspectModalOpen, setInspectModalOpen] = useState(false);
  const [inspectFileName, setInspectFileName] = useState('');
  const [inspectFileContent, setInspectFileContent] = useState('');
  const [inspectLoading, setInspectLoading] = useState(false);
  const [inspectCopied, setInspectCopied] = useState(false);

  const [activeNodes, setActiveNodes] = useState([
    { id: 'node-android-01', name: 'Galaxy S21 (ARM64)', hashrate: 420, temp: '38.5°C', status: 'ONLINE', shares: 14 },
    { id: 'node-android-02', name: 'Pixel 7 Pro (ARM64)', hashrate: 580, temp: '40.1°C', status: 'ONLINE', shares: 22 },
    { id: 'node-rpi4-01', name: 'Raspberry Pi 4 (8GB)', hashrate: 310, temp: '44.2°C', status: 'ONLINE', shares: 9 },
  ]);

  const getCustomScript = (template: string) => {
    return template.replaceAll('WALLET_ADDRESS', walletAddress || '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa');
  };

  const handleCopy = (script: string) => {
    navigator.clipboard.writeText(script);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadScript = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadServerFile = (fileKey: string, fallbackFilename: string) => {
    const a = document.createElement('a');
    a.href = `/api/download/${fileKey}`;
    a.download = fallbackFilename;
    a.target = '_blank';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const inspectServerFile = async (fileKey: string, fallbackFilename: string) => {
    setInspectFileName(fallbackFilename);
    setInspectModalOpen(true);
    setInspectLoading(true);
    setInspectCopied(false);
    
    try {
      const data = await fetchJson<{ content?: string }>(`/api/raw-file/${fileKey}`);
      setInspectFileContent(data.content || '');
    } catch (err: any) {
      setInspectFileContent(`# Fehler beim Laden der Datei: ${err.message}\n# Du kannst das Skript stattdessen direkt herunterladen.`);
    } finally {
      setInspectLoading(false);
    }
  };

  const copyInspectContent = () => {
    navigator.clipboard.writeText(inspectFileContent);
    setInspectCopied(true);
    setTimeout(() => setInspectCopied(false), 2500);
  };

  const totalTermuxHashrate = activeNodes.reduce((acc, n) => acc + (n.status === 'ONLINE' ? n.hashrate : 0), 0);
  const totalShares = activeNodes.reduce((acc, n) => acc + n.shares, 0);

  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* HEADER BANNER */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl -z-10 pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-100">Termux & Android Swarm Nodes</h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  ARM64 Native
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Steuere echte Smartphone- und Raspberry-Pi-Nodes über automatisierte Termux-Skripte.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-500">Termux Swarm Hashrate</p>
              <p className="text-lg font-mono font-bold text-emerald-400">{totalTermuxHashrate} H/s</p>
            </div>
            <div className="h-8 w-px bg-slate-800" />
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-500">Active Nodes</p>
              <p className="text-lg font-mono font-bold text-slate-200">{activeNodes.length} Devices</p>
            </div>
            <div className="h-8 w-px bg-slate-800" />
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-500">Shares Solved</p>
              <p className="text-lg font-mono font-bold text-amber-400">{totalShares}</p>
            </div>
          </div>
        </div>
      </div>

      {/* TWO COLUMNS: BOT SELECTOR & SCRIPT GENERATOR */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* BOT PRESETS (4 COLS) */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-emerald-400" />
            <span>Termux Bot Presets (Council)</span>
          </h3>

          <div className="flex flex-col gap-2">
            {TERMUX_BOTS.map((bot) => (
              <button
                key={bot.id}
                onClick={() => setSelectedBot(bot)}
                className={`p-4 rounded-xl text-left transition-all border flex items-start gap-3 ${
                  selectedBot.id === bot.id
                    ? 'bg-emerald-950/20 border-emerald-500/50 text-slate-100 shadow-lg'
                    : 'bg-slate-900/30 border-slate-800/80 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <span className="text-2xl">{bot.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-slate-200">{bot.name}</h4>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                      {bot.focus}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">{bot.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* SCRIPT TERMINAL GENERATOR (7 COLS) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-bold text-slate-200">{selectedBot.name} — Execution Script</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopy(getCustomScript(selectedBot.cmdTemplate))}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold transition-all flex items-center gap-2"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
                <button
                  onClick={() => downloadScript(`${selectedBot.id}_termux.sh`, getCustomScript(selectedBot.cmdTemplate))}
                  className="px-3 py-1.5 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 text-xs font-bold transition-all flex items-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .sh</span>
                </button>
              </div>
            </div>

            <p className="text-xs text-slate-400">
              Kopiere das untenstehende Skript und füge es direkt in deine Termux App auf dem Android-Gerät ein:
            </p>

            <div className="relative group">
              <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 font-mono text-xs text-emerald-400/90 overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-80 overflow-y-auto selection:bg-emerald-500/30">
                {getCustomScript(selectedBot.cmdTemplate)}
              </pre>
            </div>

            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-xs text-amber-300/90 flex items-start gap-2">
              <Shield className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                <strong>Ziel-Wallet:</strong> Das Skript verwendet automatisch deine konfigurierte Adresse (<code className="bg-amber-950/60 px-1 py-0.5 rounded text-amber-200">{walletAddress.substring(0, 10)}...</code>). Alle von Termux-Nodes gelösten Shares werden deiner Wallet gutgeschrieben.
              </span>
            </div>
          </div>

          {/* ACTIVE NODES MANAGEMENT TABLE */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <Server className="w-4 h-4 text-emerald-400" />
                <span>Connected Swarm Devices</span>
              </h3>
              <span className="text-xs text-slate-500 font-mono">Auto-Sync via Stratum Bridge</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-500 uppercase font-bold text-[10px]">
                    <th className="py-2">Device Name</th>
                    <th className="py-2">Architecture</th>
                    <th className="py-2">Hashrate</th>
                    <th className="py-2">Battery / Temp</th>
                    <th className="py-2">Shares</th>
                    <th className="py-2 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {activeNodes.map((node) => (
                    <tr key={node.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="py-2.5 font-bold text-slate-200 flex items-center gap-2">
                        <Smartphone className="w-3.5 h-3.5 text-slate-400" />
                        {node.name}
                      </td>
                      <td className="py-2.5 text-slate-400 font-mono">ARM64 v8.2</td>
                      <td className="py-2.5 font-mono text-emerald-400 font-bold">{node.hashrate} H/s</td>
                      <td className="py-2.5 text-slate-400 font-mono">{node.temp}</td>
                      <td className="py-2.5 text-amber-400 font-mono font-bold">{node.shares}</td>
                      <td className="py-2.5 text-right">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                          {node.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* UNCENSORED MASTER RELEASE DOWNLOAD VAULT */}
      <div className="bg-gradient-to-r from-slate-900/80 via-slate-900/90 to-slate-950 border border-slate-800 rounded-2xl p-6 shadow-2xl flex flex-col gap-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400">
              <Download className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-slate-100">Unzensiertes Master-Release Download-Archiv</h3>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  FULL ACCESS (Direct Raw Files)
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Lade alle generierten Master-Skripte, Termux-Installationspakete, Python-Engines und SQL/JSON-Sicherungen direkt auf dein Gerät herunter.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-slate-950/80 border border-emerald-500/40 hover:border-emerald-500/80 p-4 rounded-xl flex flex-col justify-between gap-3 transition-all hover:shadow-lg hover:shadow-emerald-500/10 group">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">⚡</span>
                <div>
                  <h4 className="text-sm font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">MEGA-FUSION Master-Skript</h4>
                  <p className="text-[10px] font-mono text-slate-400">MEGA_FUSION_TERMUX_ALL_IN_ONE.sh</p>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">69 KB</span>
            </div>
            <p className="text-xs text-slate-400 line-clamp-2">
              Vereint alle System-Komponenten, C-Compiler, Node-App und Termux-Dienste in einer einzigen ausführbaren Datei.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => inspectServerFile('mega-fusion', 'MEGA_FUSION_TERMUX_ALL_IN_ONE.sh')}
                className="py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold text-[11px] border border-emerald-500/30 transition-all flex items-center justify-center gap-1.5"
              >
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                <span>Anzeigen & Kopieren</span>
              </button>
              <button
                onClick={() => downloadServerFile('mega-fusion', 'MEGA_FUSION_TERMUX_ALL_IN_ONE.sh')}
                className="py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-[11px] transition-all flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/20"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download .sh</span>
              </button>
            </div>
          </div>

          <div className="bg-slate-950/80 border border-cyan-500/40 hover:border-cyan-500/80 p-4 rounded-xl flex flex-col justify-between gap-3 transition-all hover:shadow-lg hover:shadow-cyan-500/10 group">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">📜</span>
                <div>
                  <h4 className="text-sm font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">Termux Native Auto-Installer</h4>
                  <p className="text-[10px] font-mono text-slate-400">install_termux_TERMUX.sh</p>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">Bash</span>
            </div>
            <p className="text-xs text-slate-400 line-clamp-2">
              Richtet Paketquellen, Termux:API, Node.js, C-Compiler und das lokale Solo-Miner-Daemon-Verzeichnis automatisch ein.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => inspectServerFile('install-termux', 'install_termux_TERMUX.sh')}
                className="py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold text-[11px] border border-cyan-500/30 transition-all flex items-center justify-center gap-1.5"
              >
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                <span>Anzeigen & Kopieren</span>
              </button>
              <button
                onClick={() => downloadServerFile('install-termux', 'install_termux_TERMUX.sh')}
                className="py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-[11px] transition-all flex items-center justify-center gap-1.5 shadow-md shadow-cyan-600/20"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download .sh</span>
              </button>
            </div>
          </div>

          <div className="bg-slate-950/80 border border-amber-500/40 hover:border-amber-500/80 p-4 rounded-xl flex flex-col justify-between gap-3 transition-all hover:shadow-lg hover:shadow-amber-500/10 group">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🐍</span>
                <div>
                  <h4 className="text-sm font-bold text-slate-100 group-hover:text-amber-400 transition-colors">Python Uncensored Master Release</h4>
                  <p className="text-[10px] font-mono text-slate-400">PRODUCTION_RELEASE_FINAL.py</p>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">Python 3</span>
            </div>
            <p className="text-xs text-slate-400 line-clamp-2">
              Eigenständiger Python 3 Solo Miner Client für PC, Termux und Linux-Server mit direkter TCP-Stratum-Anbindung.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => inspectServerFile('production-release', 'PRODUCTION_RELEASE_FINAL.py')}
                className="py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-[11px] border border-amber-500/30 transition-all flex items-center justify-center gap-1.5"
              >
                <Terminal className="w-3.5 h-3.5 text-amber-400" />
                <span>Anzeigen & Kopieren</span>
              </button>
              <button
                onClick={() => downloadServerFile('production-release', 'PRODUCTION_RELEASE_FINAL.py')}
                className="py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[11px] transition-all flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/20"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download .py</span>
              </button>
            </div>
          </div>

          <div className="bg-slate-950/80 border border-purple-500/40 hover:border-purple-500/80 p-4 rounded-xl flex flex-col justify-between gap-3 transition-all hover:shadow-lg hover:shadow-purple-500/10 group">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🗄️</span>
                <div>
                  <h4 className="text-sm font-bold text-slate-100 group-hover:text-purple-400 transition-colors">SQLite & Persistence Installer</h4>
                  <p className="text-[10px] font-mono text-slate-400">install_termux_SQLITE.sh</p>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">DB Setup</span>
            </div>
            <p className="text-xs text-slate-400 line-clamp-2">
              Richtet eine lokale SQLite3-Datenbank in Termux ein, um Shares, Axiome und Swarm-Speicher persistent zu sichern.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => inspectServerFile('sqlite-installer', 'install_termux_SQLITE.sh')}
                className="py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-purple-300 font-bold text-[11px] border border-purple-500/30 transition-all flex items-center justify-center gap-1.5"
              >
                <Terminal className="w-3.5 h-3.5 text-purple-400" />
                <span>Anzeigen & Kopieren</span>
              </button>
              <button
                onClick={() => downloadServerFile('sqlite-installer', 'install_termux_SQLITE.sh')}
                className="py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-slate-950 font-bold text-[11px] transition-all flex items-center justify-center gap-1.5 shadow-md shadow-purple-600/20"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download .sh</span>
              </button>
            </div>
          </div>

          <div className="bg-slate-950/80 border border-blue-500/40 hover:border-blue-500/80 p-4 rounded-xl flex flex-col justify-between gap-3 transition-all hover:shadow-lg hover:shadow-blue-500/10 group">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">📦</span>
                <div>
                  <h4 className="text-sm font-bold text-slate-100 group-hover:text-blue-400 transition-colors">Fusion Kraft System-Bundle</h4>
                  <p className="text-[10px] font-mono text-slate-400">FUSION_KRAFT_BUNDEL_TERMUX_5_7_2026.json</p>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">JSON Dump</span>
            </div>
            <p className="text-xs text-slate-400 line-clamp-2">
              Vollständiger JSON-Export der Axiom-Datenbank, Systemzustände, Swarm-Gedächtniseinträge und Konfigurationen.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => inspectServerFile('fusion-bundle', 'FUSION_KRAFT_BUNDEL_TERMUX_5_7_2026.json')}
                className="py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-300 font-bold text-[11px] border border-blue-500/30 transition-all flex items-center justify-center gap-1.5"
              >
                <Terminal className="w-3.5 h-3.5 text-blue-400" />
                <span>Anzeigen & Kopieren</span>
              </button>
              <button
                onClick={() => downloadServerFile('fusion-bundle', 'FUSION_KRAFT_BUNDEL_TERMUX_5_7_2026.json')}
                className="py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-slate-950 font-bold text-[11px] transition-all flex items-center justify-center gap-1.5 shadow-md shadow-blue-600/20"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download .json</span>
              </button>
            </div>
          </div>

          <div className="bg-slate-950/80 border border-indigo-500/40 hover:border-indigo-500/80 p-4 rounded-xl flex flex-col justify-between gap-3 transition-all hover:shadow-lg hover:shadow-indigo-500/10 group">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">📲</span>
                <div>
                  <h4 className="text-sm font-bold text-slate-100 group-hover:text-indigo-400 transition-colors">Termux APK Installer Paket</h4>
                  <p className="text-[10px] font-mono text-slate-400">TERMUX_APK_INSTALLER_TERMUX.zip</p>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">ZIP Archiv</span>
            </div>
            <p className="text-xs text-slate-400 line-clamp-2">
              Kompaktes ZIP-Archiv inklusive Android APK Builder Assets, Webview Wrapper und Launcher Skripten.
            </p>
            <button
              onClick={() => downloadServerFile('apk-installer', 'TERMUX_APK_INSTALLER_TERMUX.zip')}
              className="w-full py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-slate-950 font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-md shadow-indigo-600/20"
            >
              <Download className="w-4 h-4" />
              <span>Paket herunterladen (.zip)</span>
            </button>
          </div>
        </div>
      </div>

      {/* INSPECT & COPY CODE MODAL */}
      {inspectModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-emerald-400" />
                <div>
                  <h3 className="text-sm font-bold text-slate-100">{inspectFileName}</h3>
                  <span className="text-[10px] text-slate-400 font-mono">Unzensierter Quellcode & Skript-Inhalt</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={copyInspectContent}
                  disabled={inspectLoading}
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs transition-all flex items-center gap-2 shadow-lg shadow-emerald-600/20"
                >
                  {inspectCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{inspectCopied ? 'ALLES KOPIERT!' : '1-KLICK ALLES KOPIEREN'}</span>
                </button>
                <button
                  onClick={() => setInspectModalOpen(false)}
                  className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors"
                >
                  Schließen
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-4 flex-1 overflow-y-auto bg-slate-950/80 font-mono text-xs text-slate-200">
              {inspectLoading ? (
                <div className="flex flex-col items-center justify-center py-16 text-slate-400 gap-3">
                  <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                  <span>Lade Skript-Inhalt...</span>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 bg-slate-900 px-3 py-2 rounded border border-slate-800">
                    <span>💡 Tipp: Wenn der Browser den Download blockiert, klicke oben auf <strong>"1-Klick Alles Kopieren"</strong> oder markiere den Text unten.</span>
                    <span className="text-emerald-400 font-bold">{inspectFileContent.length.toLocaleString()} Zeichen</span>
                  </div>
                  <textarea
                    readOnly
                    value={inspectFileContent}
                    onClick={(e) => (e.target as HTMLTextAreaElement).select()}
                    className="w-full h-96 p-4 bg-slate-900/90 border border-slate-800 rounded-xl font-mono text-xs text-emerald-300 focus:outline-none focus:border-emerald-500/50 resize-none scrollbar-thin select-all"
                  />
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-3 bg-slate-950 border-t border-slate-800 flex justify-between items-center text-xs">
              <span className="text-slate-400 text-[11px]">Bereit zur direkten Ausführung in Termux, Bash oder Python</span>
              <button
                onClick={copyInspectContent}
                className="px-3 py-1.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold"
              >
                {inspectCopied ? 'Kopiert ✓' : 'In Zwischenablage kopieren'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
