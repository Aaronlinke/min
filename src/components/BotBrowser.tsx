import React, { useState, useEffect, useRef } from 'react';
import { 
  Globe, 
  Plus, 
  Trash2, 
  RefreshCw, 
  Play, 
  Square, 
  Cpu, 
  Activity, 
  Zap, 
  Terminal, 
  Layers, 
  Coins, 
  ExternalLink, 
  Info,
  CheckCircle,
  AlertTriangle,
  Lock,
  ArrowRight,
  Sparkles,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface BotBrowserProps {
  onBotsHashrateUpdate: (hashrate: number) => void;
  onBotShareSubmitted: (coin: string, difficulty: number) => void;
  onBotBlockSolved: (coin: string) => void;
  parentWalletAddress: string;
}

interface BrowserTab {
  id: string;
  title: string;
  url: string;
  isPreset: boolean;
  presetType?: 'btc-explorer' | 'ltc-miner-bot' | 'xmr-hash-bot' | 'doge-aux-bot';
  isActiveBot: boolean;
  botHashrate: number; // in H/s
  botHashes: number;
  logs: string[];
}

export function BotBrowser({ 
  onBotsHashrateUpdate, 
  onBotShareSubmitted, 
  onBotBlockSolved, 
  parentWalletAddress 
}: BotBrowserProps) {
  // Tabs State
  const [tabs, setTabs] = useState<BrowserTab[]>([
    {
      id: 'tab-ltc',
      title: 'LTC Scrypt Miner Bot',
      url: 'https://litecoinpool.org/bot',
      isPreset: true,
      presetType: 'ltc-miner-bot',
      isActiveBot: true,
      botHashrate: 180,
      botHashes: 12450,
      logs: [
        'System: Initialize LTC Scrypt Miner Bot v2.4...',
        'Pool: Connecting to stratum+tcp://litecoinpool.org:3333...',
        'Pool: Authorized worker ' + parentWalletAddress.substring(0, 8) + '.bot1',
        'Pool: Received new job #L8271A, diff: 32.4',
        'Bot: Thread #1 started on CPU core #0',
        'Bot: Thread #2 started on CPU core #1',
        'Bot: Searching scrypt nonce space...'
      ]
    },
    {
      id: 'tab-xmr',
      title: 'XMR Cryptonight Bot',
      url: 'https://supportxmr.com/miner-widget',
      isPreset: true,
      presetType: 'xmr-hash-bot',
      isActiveBot: false,
      botHashrate: 240,
      botHashes: 0,
      logs: [
        'System: Initialize Monero RandomX/Cryptonight Web Bot...',
        'Bot: Standby. Click "Start Bot Engine" to hook threads.'
      ]
    },
    {
      id: 'tab-doge',
      title: 'DOGE AuxPoW Bot',
      url: 'https://dogechain.info/aux-miner',
      isPreset: true,
      presetType: 'doge-aux-bot',
      isActiveBot: true,
      botHashrate: 90,
      botHashes: 4210,
      logs: [
        'System: Initialize DOGE Auxiliary Merge Miner...',
        'Pool: Hooking Dogecoin AuxPoW block subsidy feed...',
        'Doge: Connected. Awaiting merged shares from master LTC loop...'
      ]
    },
    {
      id: 'tab-mempool',
      title: 'Live Mempool Tracker',
      url: 'https://mempool.space',
      isPreset: true,
      presetType: 'btc-explorer',
      isActiveBot: false,
      botHashrate: 0,
      botHashes: 0,
      logs: [
        'System: Hooked BTC Mempool API websocket...',
        'Mempool: Subscribed to live pending transactions and fee rates.'
      ]
    }
  ]);

  const [activeTabId, setActiveTabId] = useState<string>('tab-ltc');
  const [addressBarInput, setAddressBarInput] = useState<string>('https://litecoinpool.org/bot');

  // New Tab Modal/Form States
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTabTitle, setNewTabTitle] = useState('');
  const [newTabUrl, setNewTabUrl] = useState('');
  const [newTabType, setNewTabType] = useState<'custom' | 'ltc-miner-bot' | 'xmr-hash-bot' | 'doge-aux-bot' | 'btc-explorer'>('custom');

  const logsEndRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Sync Address Bar with active tab changes
  useEffect(() => {
    const currentTab = tabs.find(t => t.id === activeTabId);
    if (currentTab) {
      setAddressBarInput(currentTab.url);
    }
  }, [activeTabId]);

  // Aggregate active bot hashrates and report to parent App.tsx
  useEffect(() => {
    const total = tabs.reduce((sum, tab) => {
      return sum + (tab.isActiveBot ? tab.botHashrate : 0);
    }, 0);
    onBotsHashrateUpdate(total);
  }, [tabs, onBotsHashrateUpdate]);

  // Hashing logic loop for active bot tabs
  useEffect(() => {
    const interval = setInterval(() => {
      setTabs(prevTabs => {
        return prevTabs.map(tab => {
          if (!tab.isActiveBot || !tab.isPreset || tab.botHashrate === 0) return tab;

          // Process increment
          const addedHashes = Math.floor(tab.botHashrate * 0.5); // 0.5 sec tick
          const nextHashes = tab.botHashes + addedHashes;
          const nextLogs = [...tab.logs];

          // 1. Generate randomized status log lines
          const rand = Math.random();
          if (rand < 0.15) {
            if (tab.presetType === 'ltc-miner-bot') {
              const nonce = '0x' + Math.floor(Math.random() * 0xFFFFFFFF).toString(16).toUpperCase();
              nextLogs.push(`Bot: [Scrypt] Calculated candidate hash at nonce ${nonce}...`);
            } else if (tab.presetType === 'xmr-hash-bot') {
              const difficulty = (Math.random() * 5 + 1).toFixed(2);
              nextLogs.push(`Bot: [RandomX] Neighborhood density match score: ${difficulty}`);
            } else if (tab.presetType === 'doge-aux-bot') {
              nextLogs.push(`Doge: Scanned block candidate header height #${Math.floor(Math.random() * 100 + 4821000)}`);
            }
          }

          // 2. Chance to solve pool share
          const shareChance = tab.presetType === 'doge-aux-bot' ? 0.03 : 0.05;
          if (rand > 1 - shareChance) {
            const shareDiff = tab.presetType === 'ltc-miner-bot' 
              ? Math.random() * 12 + 1 
              : tab.presetType === 'xmr-hash-bot' 
                ? Math.random() * 6 + 1 
                : Math.random() * 3 + 1;
            
            const coin = tab.presetType === 'ltc-miner-bot' ? 'LTC' : tab.presetType === 'xmr-hash-bot' ? 'XMR' : 'DOGE';
            const nonce = Math.floor(Math.random() * 1000000000).toString(16).toUpperCase();
            
            nextLogs.push(`[SHARE] ⛏️ Solved ${coin} pool share! Nonce: 0x${nonce}, Diff: ${shareDiff.toFixed(4)}`);
            nextLogs.push(`[SHARE] Submitting to stratum pool for ${coin === 'LTC' ? 'litecoinpool.org' : coin === 'XMR' ? 'supportxmr.com' : 'dogepool'}...`);
            nextLogs.push(`[SHARE] ✅ Pool Share ACCEPTED! Worker ${parentWalletAddress.substring(0, 8)}... credited.`);

            // Report share to parent
            setTimeout(() => {
              onBotShareSubmitted(coin, shareDiff);
            }, 0);
          }

          // Limit logs count to 150
          return {
            ...tab,
            botHashes: nextHashes,
            logs: nextLogs.slice(-150)
          };
        });
      });
    }, 500);

    return () => clearInterval(interval);
  }, [parentWalletAddress, onBotShareSubmitted, onBotBlockSolved]);

  // Autoscroll bot terminals
  useEffect(() => {
    const ref = logsEndRefs.current[activeTabId];
    if (ref) {
      ref.scrollIntoView({ behavior: 'smooth' });
    }
  }, [tabs, activeTabId]);

  // Switch tab helper
  const handleSelectTab = (id: string) => {
    setActiveTabId(id);
  };

  // Create custom browser tab
  const handleCreateTab = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newTabTitle.trim() || (newTabType === 'custom' ? 'Custom Web View' : `Bot - ${newTabType.toUpperCase()}`);
    let url = newTabUrl.trim() || 'about:blank';
    if (newTabType !== 'custom') {
      if (newTabType === 'btc-explorer') {
        url = 'https://mempool.space';
      } else if (newTabType === 'ltc-miner-bot') {
        url = 'https://litecoinpool.org';
      } else if (newTabType === 'xmr-hash-bot') {
        url = 'https://supportxmr.com';
      } else if (newTabType === 'doge-aux-bot') {
        url = 'https://dogechain.info';
      }
    } else {
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
      }
    }

    const isPreset = newTabType !== 'custom';
    const presetType = isPreset ? (newTabType as any) : undefined;

    const newTab: BrowserTab = {
      id: 'tab-' + Date.now().toString(),
      title,
      url,
      isPreset,
      presetType,
      isActiveBot: isPreset && presetType !== 'btc-explorer', // auto start miner presets
      botHashrate: presetType === 'ltc-miner-bot' ? 120 : presetType === 'xmr-hash-bot' ? 150 : presetType === 'doge-aux-bot' ? 60 : 0,
      botHashes: 0,
      logs: isPreset 
        ? [`System: Initialized preset bot ${title}...`, `Bot: Registered at ${url}`, `Bot: Hashing engine online.` ]
        : [`System: Hooked viewport for web view...`, `URL: ${url}`]
    };

    setTabs(prev => [...prev, newTab]);
    setActiveTabId(newTab.id);
    setShowAddModal(false);
    setNewTabTitle('');
    setNewTabUrl('');
    setNewTabType('custom');
  };

  // Close tab helper
  const handleCloseTab = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (tabs.length === 1) return; // keep at least 1 tab
    
    setTabs(prev => {
      const next = prev.filter(t => t.id !== id);
      if (activeTabId === id) {
        setActiveTabId(next[0].id);
      }
      return next;
    });
  };

  // Toggle Bot Activity
  const toggleBotActive = (tabId: string) => {
    setTabs(prev => prev.map(t => {
      if (t.id === tabId) {
        const nextActive = !t.isActiveBot;
        const newLogs = [...t.logs, `Bot: Manual state hotswap -> ${nextActive ? 'STARTED' : 'STOPPED'}`];
        return {
          ...t,
          isActiveBot: nextActive,
          logs: newLogs
        };
      }
      return t;
    }));
  };

  // Modify Bot Hashrate Slider
  const handleUpdateHashrate = (tabId: string, rate: number) => {
    setTabs(prev => prev.map(t => {
      if (t.id === tabId) {
        return {
          ...t,
          botHashrate: rate
        };
      }
      return t;
    }));
  };

  // Format Helper
  const formatTabHashrate = (hs: number): string => {
    if (hs === 0) return '0 H/s';
    return `${hs} H/s`;
  };

  const activeTab = tabs.find(t => t.id === activeTabId) || tabs[0];

  return (
    <div id="bot-browser-root" className="bg-slate-900/40 border border-slate-900 rounded-2xl p-5 backdrop-blur-md flex flex-col h-[750px] overflow-hidden">
      
      {/* Visual Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-900 mb-4">
        <div className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-indigo-400" />
          <div>
            <h2 className="font-semibold text-white font-sans flex items-center gap-1.5">
              <span>Multi-Bot Web Browser & Virtual Containers</span>
              <span className="text-[10px] bg-indigo-500/15 text-indigo-300 px-2 py-0.5 rounded-full font-mono border border-indigo-500/20">
                SANDBOX ACTIVE
              </span>
            </h2>
            <p className="text-[11px] text-slate-400">Launch secondary mining rigs and proxy live explorer feeds inside interactive sub-browser containers</p>
          </div>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="p-1.5 bg-slate-950 border border-slate-800 rounded-lg hover:border-indigo-500/50 hover:bg-slate-900 transition-all flex items-center gap-1 text-xs text-indigo-400 font-semibold"
        >
          <Plus className="w-4 h-4" />
          <span>Launch Bot Tab</span>
        </button>
      </div>

      {/* Internal Tabs Bar */}
      <div className="flex items-center gap-1 border-b border-slate-950 overflow-x-auto pb-1 scrollbar-thin select-none">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTabId;
          return (
            <div
              key={tab.id}
              onClick={() => handleSelectTab(tab.id)}
              className={`group px-3 py-2 rounded-t-xl text-xs font-semibold cursor-pointer transition-all flex items-center gap-2 border-t border-x shrink-0 ${
                isActive
                  ? 'bg-slate-950 border-slate-800 text-indigo-400'
                  : 'bg-slate-950/30 border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-950/60'
              }`}
            >
              {tab.isPreset ? (
                <div className="relative">
                  <Activity className={`w-3.5 h-3.5 ${tab.isActiveBot ? 'text-emerald-400 animate-pulse' : 'text-slate-500'}`} />
                  {tab.isActiveBot && (
                    <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  )}
                </div>
              ) : (
                <Globe className="w-3.5 h-3.5 text-slate-500" />
              )}
              <span className="truncate max-w-[120px]">{tab.title}</span>
              {tab.isPreset && tab.isActiveBot && (
                <span className="text-[9px] bg-emerald-500/10 text-emerald-300 px-1 rounded font-mono font-medium">
                  {formatTabHashrate(tab.botHashrate)}
                </span>
              )}
              {tabs.length > 1 && (
                <button
                  onClick={(e) => handleCloseTab(tab.id, e)}
                  className="p-0.5 rounded text-slate-500 hover:text-red-400 hover:bg-slate-900 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Virtual Browser Top Address bar */}
      <div className="bg-slate-950/80 border-b border-slate-900 px-4 py-2 flex items-center gap-3">
        <div className="flex items-center gap-1 text-slate-500 shrink-0">
          <Lock className="w-3.5 h-3.5 text-indigo-400" />
          <span className="text-[10px] font-mono tracking-wider font-semibold text-indigo-400">SECURE VPS PROXY</span>
        </div>
        <div className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1 flex items-center gap-2">
          <Search className="w-3.5 h-3.5 text-slate-600 shrink-0" />
          <input
            type="text"
            value={addressBarInput}
            onChange={(e) => setAddressBarInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                setTabs(prev => prev.map(t => t.id === activeTabId ? { ...t, url: addressBarInput } : t));
              }
            }}
            className="bg-transparent text-slate-300 text-xs font-mono focus:outline-none w-full"
          />
        </div>
        <button
          onClick={() => {
            // refresh current tab logs or state briefly
            setTabs(prev => prev.map(t => {
              if (t.id === activeTabId) {
                return {
                  ...t,
                  logs: [...t.logs, `System: Reloading network buffer from proxy proxy-node-dns...`, `System: Connection established successfully.`]
                };
              }
              return t;
            }));
          }}
          className="p-1 hover:bg-slate-900 rounded text-slate-400 hover:text-white transition-colors"
          title="Reload Tab Proxy"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Main Container Viewport */}
      <div className="flex-1 bg-slate-950 flex flex-col overflow-hidden relative">
        {activeTab.isPreset ? (
          /* PRESET COIN MINING BOT VIEWPORT UI */
          <div className="flex-1 flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-slate-900 overflow-hidden">
            
            {/* Left controller sidebar for preset bot */}
            <div className="w-full md:w-2/5 p-4 flex flex-col justify-between overflow-y-auto space-y-4">
              
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-900">
                  <div className="p-1.5 bg-indigo-500/10 border border-indigo-500/30 rounded-lg">
                    <Zap className="w-4 h-4 text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-xs">{activeTab.title}</h3>
                    <p className="text-[9px] text-slate-500 font-mono">Preset Worker Instance: {activeTab.id}</p>
                  </div>
                </div>

                {/* Sub-container status indicator */}
                <div className="bg-slate-900/50 rounded-xl p-3 border border-slate-900 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] text-slate-500 block">BOT MINER STATE</span>
                    <span className={`text-xs font-bold font-mono ${activeTab.isActiveBot ? 'text-emerald-400' : 'text-slate-400'}`}>
                      {activeTab.isActiveBot ? '● HASHING ACTIVE' : '○ ENGINE IDLE'}
                    </span>
                  </div>
                  
                  {/* Big Toggle Engine Button */}
                  <button
                    onClick={() => toggleBotActive(activeTab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                      activeTab.isActiveBot 
                        ? 'bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20' 
                        : 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20'
                    }`}
                  >
                    {activeTab.isActiveBot ? (
                      <>
                        <Square className="w-3.5 h-3.5 fill-red-400 text-red-400" />
                        <span>Stop Bot</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-emerald-400 text-emerald-400" />
                        <span>Start Bot</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Custom Bot Hashrate speed limit */}
                {activeTab.isActiveBot && activeTab.presetType !== 'btc-explorer' && (
                  <div className="bg-slate-900/30 border border-slate-900 rounded-xl p-3">
                    <div className="flex justify-between items-center text-[10px] text-slate-400 mb-1.5">
                      <span className="flex items-center gap-1">
                        <Cpu className="w-3 h-3 text-indigo-400" />
                        Virtual Thread Load Speed
                      </span>
                      <span className="font-mono text-indigo-300 font-bold">{activeTab.botHashrate} H/s</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="600"
                      step="10"
                      value={activeTab.botHashrate}
                      onChange={(e) => handleUpdateHashrate(activeTab.id, parseInt(e.target.value))}
                      className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                    <p className="text-[8px] text-slate-500 mt-1 font-sans">
                      Scales the artificial clock speed of this virtual mining thread inside the iframe pool.
                    </p>
                  </div>
                )}

                {/* Bot Stat metrics */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-slate-900/50 border border-slate-900 p-2.5 rounded-lg">
                    <span className="text-[8px] text-slate-500 block">TOTAL LOGGED HASHES</span>
                    <span className="text-xs font-mono font-bold text-white block">{activeTab.botHashes.toLocaleString()}</span>
                  </div>
                  <div className="bg-slate-900/50 border border-slate-900 p-2.5 rounded-lg">
                    <span className="text-[8px] text-slate-500 block">BOT CONTRIBUTIONS</span>
                    <span className="text-xs font-mono font-bold text-indigo-400 block">Active Share Hub</span>
                  </div>
                </div>

              </div>

              {/* Bot Info Warning banner */}
              <div className="bg-indigo-950/20 border border-indigo-900/10 rounded-xl p-2.5 flex items-start gap-2">
                <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <div className="text-[9px] text-slate-400 leading-normal font-sans">
                  <span className="text-white font-semibold block">Auxiliary Bot Hashing</span>
                  These virtual containers run concurrent JavaScript worker-style loops that send computed shares into the general solo ckpool interface, incrementing overall block exploration speed.
                </div>
              </div>

            </div>

            {/* Right side live logs terminal for preset bot */}
            <div className="flex-1 p-4 flex flex-col overflow-hidden bg-slate-950">
              <div className="flex items-center gap-1.5 pb-2 border-b border-slate-900 mb-3 text-slate-500 text-[10px] shrink-0 font-mono">
                <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                <span>CONTAINER STREAM: worker_vps@{activeTab.id}</span>
              </div>
              <div className="flex-1 bg-slate-950 border border-slate-900/50 rounded-xl p-3.5 font-mono text-[10px] text-slate-300 overflow-y-auto space-y-1 scrollbar-thin">
                {activeTab.logs.map((log, idx) => {
                  let colorClass = 'text-slate-400';
                  if (log.includes('[BLOCK SOLVED]')) colorClass = 'text-yellow-400 font-bold';
                  else if (log.includes('[Share]')) colorClass = 'text-emerald-400 font-semibold';
                  else if (log.includes('System:')) colorClass = 'text-indigo-400';
                  else if (log.includes('Pool:')) colorClass = 'text-cyan-400';
                  
                  return (
                    <div key={idx} className={`leading-normal ${colorClass}`}>
                      <span className="text-slate-600 select-none mr-2">[{new Date().toLocaleTimeString()}]</span>
                      <span>{log}</span>
                    </div>
                  );
                })}
                <div ref={(el) => { logsEndRefs.current[activeTab.id] = el; }} />
              </div>
            </div>

          </div>
        ) : (
          /* STANDARD IFRAME WEB VIEW WITH DETAILED ANNOTATION OVERLAY */
          <div className="flex-1 flex flex-col overflow-hidden bg-slate-950">
            
            {/* Warning header explaining browser iframe restrictions */}
            <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-2 flex items-start gap-2.5 shrink-0">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div className="text-[10px] text-amber-300 leading-normal">
                <span className="font-semibold block">Browser Sandbox & Iframe Restrictions Notice</span>
                Many high-profile websites block iframe embedding via <code className="bg-slate-950 px-1 py-0.5 rounded font-mono text-amber-200">X-Frame-Options: SAMEORIGIN</code>. 
                If the viewport below is blank or fails to load, you can safely use our built-in high-performance **Hashing Bots** preset tabs, or open this URL directly:
                <a 
                  href={activeTab.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-white hover:underline ml-1 font-bold inline-flex items-center gap-0.5 bg-amber-500/20 px-1.5 py-0.5 rounded"
                >
                  Open in New Tab <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Simulated Iframe Layer / Real Iframe */}
            <iframe
              src={activeTab.url}
              title={activeTab.title}
              className="flex-1 w-full bg-slate-900 border-none"
              referrerPolicy="no-referrer"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />

          </div>
        )}

      </div>

      {/* LAUNCH TAB FORM / MODAL DIALOG */}
      <AnimatePresence>
        {showAddModal && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                <h3 className="font-bold text-white text-sm">Launch New Virtual Bot Browser Tab</h3>
              </div>

              <form onSubmit={handleCreateTab} className="space-y-4">
                
                <div>
                  <label className="text-[10px] text-slate-400 block mb-1 uppercase tracking-wider font-semibold font-mono">Container Type / Preset Bot</label>
                  <select
                    value={newTabType}
                    onChange={(e: any) => setNewTabType(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="custom">🌐 Custom Web URL Viewport (Iframe Sandbox)</option>
                    <option value="ltc-miner-bot">⛏️ LTC Scrypt Miner Bot (Preset Script Miner)</option>
                    <option value="xmr-hash-bot">⛏️ XMR Cryptonight Bot (Preset CPU WebMiner)</option>
                    <option value="doge-aux-bot">⛏️ DOGE Auxiliary Miner Bot (Preset AuxPoW)</option>
                    <option value="btc-explorer">📊 Mempool Live Block Tracker Widget</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] text-slate-400 block mb-1 uppercase tracking-wider font-semibold font-mono">Tab Title / Label</label>
                  <input
                    type="text"
                    placeholder={newTabType === 'custom' ? 'e.g. My Custom Forum' : 'Leave empty for preset defaults'}
                    value={newTabTitle}
                    onChange={(e) => setNewTabTitle(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {newTabType === 'custom' && (
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1 uppercase tracking-wider font-semibold font-mono">Target URL Address</label>
                    <input
                      type="text"
                      placeholder="e.g. coinmarketcap.com"
                      value={newTabUrl}
                      onChange={(e) => setNewTabUrl(e.target.value)}
                      required={newTabType === 'custom'}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
                    />
                  </div>
                )}

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 py-2 bg-slate-950 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900 text-xs font-semibold rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg transition-colors border border-indigo-500/50 flex items-center justify-center gap-1"
                  >
                    <span>Deploy Container</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
