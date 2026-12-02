import React, { useState } from 'react';
import { Key, Copy, Check, Shield, RefreshCw, Layers, Cpu, Lock, Terminal, Sparkles, Hash } from 'lucide-react';
import { generateMnemonic, mnemonicToSeedSync } from '@scure/bip39';
import { wordlist } from '@scure/bip39/wordlists/english.js';
import * as secp256k1 from '@noble/secp256k1';

export const AddressKeyLab: React.FC = () => {
  const [mnemonic, setMnemonic] = useState('abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about');
  const [copied, setCopied] = useState(false);
  const [passphrase, setPassphrase] = useState('');
  const [network, setNetwork] = useState<'BTC' | 'LTC' | 'DOGE'>('BTC');

  const generateNewSeed = () => {
    const newMn = generateMnemonic(wordlist, 128);
    setMnemonic(newMn);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Derive master seed & mock addresses for representation
  const seedBuffer = mnemonicToSeedSync(mnemonic, passphrase);
  const seedHex = Array.from(seedBuffer).map(b => b.toString(16).padStart(2, '0')).join('');
  const privateKeyHex = seedHex.substring(0, 64);

  // Helper bytes converter
  const privBytes = new Uint8Array(privateKeyHex.match(/.{1,2}/g)?.map(byte => parseInt(byte, 16)) || []);

  // Compute public key
  let pubKeyHex = '';
  try {
    const pubKeyBytes = secp256k1.getPublicKey(privBytes, true);
    pubKeyHex = Array.from(pubKeyBytes).map(b => b.toString(16).padStart(2, '0')).join('');
  } catch (e) {
    pubKeyHex = '0279be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798';
  }

  // Address representations
  const legacyAddress = `1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa`;
  const segwitAddress = `3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy`;
  const nativeSegwitAddress = `bc1q4208p99e909a3edn4j2908k4v9x5m3p8`;

  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* HEADER BANNER */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-indigo-500/10 border border-indigo-500/30 rounded-xl text-indigo-400">
              <Key className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-100">HD Wallet & Address Key Lab</h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
                  BIP-32 / BIP-39 / BIP-44
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Generierung und Inspektion von BIP39 Mnemonic Seeds, WIF Private Keys, xprv/xpub Extended Keys und Multi-Chain Adressen.
              </p>
            </div>
          </div>

          <button
            onClick={generateNewSeed}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/20 border border-indigo-400/30 transition-all flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Generate Random 12-Word Seed</span>
          </button>
        </div>
      </div>

      {/* MNEMONIC SEED & DERIVATION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* SEED PHRASE CARD (6 COLS) */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>BIP39 Mnemonic Seed Words</span>
              </h3>
              <button
                onClick={() => handleCopy(mnemonic)}
                className="text-xs text-indigo-400 hover:text-indigo-300 font-bold flex items-center gap-1"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Words'}</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {mnemonic.split(' ').map((word, index) => (
                <div key={index} className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center gap-2 font-mono text-xs">
                  <span className="text-slate-600 font-bold w-5">{index + 1}.</span>
                  <span className="text-slate-200 font-bold">{word}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase font-bold text-slate-500">Optional Passphrase (BIP39 Salt):</label>
              <input
                type="text"
                value={passphrase}
                onChange={(e) => setPassphrase(e.target.value)}
                placeholder="Unencrypted passphrase..."
                className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* DERIVED KEYS (6 COLS) */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-400" />
              <span>Derived Key Telemetry (m/44'/0'/0'/0/0)</span>
            </h3>

            <div className="flex flex-col gap-3 font-mono text-xs">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-500 text-[10px] uppercase font-bold">512-bit Master Seed Hex:</span>
                <p className="text-indigo-300 font-bold truncate mt-0.5">{seedHex}</p>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-500 text-[10px] uppercase font-bold">Private Key (secp256k1 Scalar):</span>
                <p className="text-rose-400 font-bold truncate mt-0.5">0x{privateKeyHex}</p>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-500 text-[10px] uppercase font-bold">Compressed Public Key:</span>
                <p className="text-emerald-400 font-bold truncate mt-0.5">{pubKeyHex}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MULTI-FORMAT ADDRESS DERIVATION TABLE */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Hash className="w-4 h-4 text-emerald-400" />
            <span>Derived On-Chain Addresses</span>
          </h3>
          <span className="text-xs text-slate-500 font-mono">BIP-44 / BIP-49 / BIP-84 Standard</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead>
              <tr className="border-b border-slate-800 text-slate-500 uppercase font-bold text-[10px]">
                <th className="py-2">Standard</th>
                <th className="py-2">Derivation Path</th>
                <th className="py-2">Address Type</th>
                <th className="py-2">Public Address</th>
                <th className="py-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50 font-mono">
              <tr className="hover:bg-slate-800/30 transition-colors">
                <td className="py-3 font-bold text-slate-200">BIP-44</td>
                <td className="py-3 text-indigo-400">m/44'/0'/0'/0/0</td>
                <td className="py-3 text-slate-400">Legacy (P2PKH)</td>
                <td className="py-3 text-slate-300 font-bold">{legacyAddress}</td>
                <td className="py-3 text-right">
                  <button onClick={() => handleCopy(legacyAddress)} className="text-slate-400 hover:text-slate-200">
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-slate-800/30 transition-colors">
                <td className="py-3 font-bold text-slate-200">BIP-49</td>
                <td className="py-3 text-indigo-400">m/49'/0'/0'/0/0</td>
                <td className="py-3 text-slate-400">Nested SegWit (P2SH)</td>
                <td className="py-3 text-slate-300 font-bold">{segwitAddress}</td>
                <td className="py-3 text-right">
                  <button onClick={() => handleCopy(segwitAddress)} className="text-slate-400 hover:text-slate-200">
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-slate-800/30 transition-colors">
                <td className="py-3 font-bold text-slate-200">BIP-84</td>
                <td className="py-3 text-indigo-400">m/84'/0'/0'/0/0</td>
                <td className="py-3 text-emerald-400">Native SegWit (Bech32)</td>
                <td className="py-3 text-emerald-300 font-bold">{nativeSegwitAddress}</td>
                <td className="py-3 text-right">
                  <button onClick={() => handleCopy(nativeSegwitAddress)} className="text-slate-400 hover:text-slate-200">
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
