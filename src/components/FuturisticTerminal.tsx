import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Copy, Check, Activity, ShieldCheck } from 'lucide-react';

interface TerminalTab {
  id: string;
  label: string;
  command: string;
  output: {
    type: 'input' | 'system' | 'success' | 'warn' | 'info' | 'code' | 'prompt';
    text: string;
  }[];
}

export const FuturisticTerminal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('init');
  const [copied, setCopied] = useState<boolean>(false);
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(true);

  const tabs: TerminalTab[] = [
    {
      id: 'init',
      label: '1. Init Wizard',
      command: 'rancc init',
      output: [
        { type: 'input', text: '$ rancc init' },
        { type: 'system', text: '🌐 Welcome to RanCC i18n Wizard' },
        { type: 'prompt', text: '? Choose primary codebase: ⚛  React client' },
        { type: 'prompt', text: '? Select target languages: [hi, fr, de]' },
        { type: 'prompt', text: '? Select AI Translation provider: Groq (Llama-3)' },
        { type: 'system', text: '⠋ Verifying local environmental variables...' },
        { type: 'info', text: 'ℹ Checked .env: GROQ_API_KEY detected.' },
        { type: 'success', text: '✔ Saved config settings to auto-i18n-config.json' },
        { type: 'success', text: '🎉 Initialization complete! Ready to scan components.' }
      ]
    },
    {
      id: 'scan',
      label: '2. AST Scan',
      command: 'rancc scan --ai',
      output: [
        { type: 'input', text: '$ rancc scan --ai' },
        { type: 'system', text: '🔍 Parsing React files with Babel AST...' },
        { type: 'info', text: 'ℹ Scanning L10n targets in src/components/...' },
        { type: 'info', text: 'ℹ Parsed: src/components/HeroSection.tsx [8 strings]' },
        { type: 'info', text: 'ℹ Parsed: src/components/Navbar.tsx [3 strings]' },
        { type: 'system', text: '⠋ Running AI Verification Pass (Groq / Llama-3-8b)...' },
        { type: 'success', text: '✔ Kept "Welcome Back" (line 12)' },
        { type: 'warn', text: '✗ Ignored "flex gap-2 items-center" (CSS utility)' },
        { type: 'success', text: '✔ Kept "Search products..." (line 18)' },
        { type: 'success', text: '✔ Scan complete: 11 translatable strings extracted.' }
      ]
    },
    {
      id: 'translate',
      label: '3. Translate',
      command: 'rancc translate',
      output: [
        { type: 'input', text: '$ rancc translate' },
        { type: 'system', text: '🌐 Fetching locale catalogs...' },
        { type: 'info', text: 'Found 11 source strings in locales/en.json' },
        { type: 'system', text: '🧠 Querying AI translation models (3 languages)...' },
        { type: 'info', text: '  ├─ Translate en → hi (Hindi) [Done: 11 keys]' },
        { type: 'info', text: '  ├─ Translate en → fr (French) [Done: 11 keys]' },
        { type: 'info', text: '  └─ Translate en → de (German) [Done: 11 keys]' },
        { type: 'success', text: '✔ locales/hi.json synced.' },
        { type: 'success', text: '✔ locales/fr.json synced.' },
        { type: 'success', text: '✔ locales/de.json synced.' },
        { type: 'success', text: '🎉 AI translation matching completed successfully.' }
      ]
    },
    {
      id: 'setup',
      label: '4. Setup i18n',
      command: 'rancc setup',
      output: [
        { type: 'input', text: '$ rancc setup' },
        { type: 'system', text: '⚙  Configuring react-i18next library...' },
        { type: 'info', text: 'ℹ Output directory: locales/*' },
        { type: 'info', text: 'ℹ Created configuration file: src/i18n.ts' },
        { type: 'system', text: '⠋ Injecting link in entry point...' },
        { type: 'success', text: '✔ Injected import "./i18n" in src/main.tsx' },
        { type: 'info', text: 'ℹ Please run: npm install i18next react-i18next' }
      ]
    },
    {
      id: 'transform',
      label: '5. Transform Code',
      command: 'rancc transform --backup',
      output: [
        { type: 'input', text: '$ rancc transform --backup' },
        { type: 'system', text: '⚡ Running AST Transformation engine...' },
        { type: 'info', text: '✔ Created backup: src/components/HeroSection.tsx.bak' },
        { type: 'info', text: '✔ Rewrote components/HeroSection.tsx (Injected t() and hook)' },
        { type: 'info', text: '✔ Created backup: src/components/Navbar.tsx.bak' },
        { type: 'info', text: '✔ Rewrote components/Navbar.tsx (Injected t() and hook)' },
        { type: 'success', text: '✔ Babel code mutation pass: 0 errors' },
        { type: 'success', text: '🎉 React app successfully internationalized!' }
      ]
    }
  ];

  const currentTab = tabs.find(t => t.id === activeTab) || tabs[0];

  useEffect(() => {
    setIsRunning(true);
    setVisibleLines(0);
    const intervals: any[] = [];
    
    currentTab.output.forEach((_, idx) => {
      const timeout = setTimeout(() => {
        setVisibleLines(prev => prev + 1);
        if (idx === currentTab.output.length - 1) {
          setIsRunning(false);
        }
      }, (idx + 1) * 300);
      intervals.push(timeout);
    });

    return () => {
      intervals.forEach(clearTimeout);
    };
  }, [activeTab]);

  const handleCopy = () => {
    navigator.clipboard.writeText(currentTab.command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto glass-panel glass-panel-glow rounded-2xl overflow-hidden shadow-2xl border border-primary-emerald/10 relative">
      {/* Top Bar / Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-background-card/85 border-b border-white/5">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500/80" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <span className="w-3 h-3 rounded-full bg-green-500/80" />
          <span className="text-xs font-mono text-slate-500 ml-2 select-none">rancc-cli@react-app:~</span>
        </div>

        {/* Command Display */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-black/40 rounded-lg border border-white/5 max-w-[400px]">
          <Terminal className="w-3.5 h-3.5 text-primary-mint animate-pulse" />
          <span className="text-[11px] font-mono text-slate-400 truncate">{currentTab.command}</span>
        </div>

        {/* Action Button */}
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-md border border-white/5"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-primary-emerald" />
              <span className="text-primary-emerald">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Main Terminal Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 min-h-[360px] bg-black/60 backdrop-blur-md">
        {/* Terminal Sidebar Modes */}
        <div className="flex md:flex-col border-b md:border-b-0 md:border-r border-white/5 p-2 gap-1 overflow-x-auto md:overflow-x-visible select-none bg-background-card/25">
          <div className="hidden md:block text-[9px] font-mono font-bold tracking-widest text-slate-500 px-3 py-1.5 uppercase">
            CLI COMMANDS
          </div>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-mono transition-all text-left whitespace-nowrap md:w-full ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-primary-emerald/10 to-primary-lime/10 border border-primary-emerald/30 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${
                activeTab === tab.id ? 'bg-primary-mint animate-pulse' : 'bg-slate-600'
              }`} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Console Log Screen */}
        <div className="col-span-3 p-4 md:p-6 font-mono text-[13px] leading-relaxed overflow-y-auto max-h-[380px] min-h-[300px]">
          <div className="flex flex-col gap-2">
            <AnimatePresence mode="popLayout">
              {currentTab.output.slice(0, visibleLines).map((line, index) => {
                let colorClass = 'text-slate-300';
                if (line.type === 'input') colorClass = 'text-primary-mint font-bold';
                else if (line.type === 'system') colorClass = 'text-slate-500';
                else if (line.type === 'success') colorClass = 'text-primary-emerald';
                else if (line.type === 'warn') colorClass = 'text-yellow-400';
                else if (line.type === 'info') colorClass = 'text-primary-lime';
                else if (line.type === 'prompt') colorClass = 'text-emerald-400 font-semibold';

                return (
                  <motion.div
                    key={`${activeTab}-line-${index}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className={colorClass}
                  >
                    {line.text}
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isRunning && (
              <div className="flex items-center gap-1 text-slate-500 text-xs mt-1 animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-mint animate-ping" />
                <span>RanCC execution trace active...</span>
              </div>
            )}

            {/* Static command prompt with blinking cursor */}
            {!isRunning && (
              <div className="flex items-center gap-1.5 text-primary-mint mt-2">
                <span>$</span>
                <span className="w-2 h-4 bg-primary-mint animate-pulse" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Terminal Footer Status Bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-background-card/50 border-t border-white/5 text-[10px] font-mono text-slate-500">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <Activity className="w-3 h-3 text-primary-mint" />
            Vite Project Linked
          </span>
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-primary-emerald" />
            Babel Core parser active
          </span>
        </div>
        <span>v1.0.0</span>
      </div>
    </div>
  );
};
