import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, Settings, Code, ListChecks, ChevronRight, Eye, GitBranch, ArrowRight } from 'lucide-react';

interface FeatureItem {
  id: string;
  title: string;
  tagline: string;
  badge: string;
  icon: React.ReactNode;
  color: string;
  glow: string;
  details: string[];
}

export const ImmersiveFeatures: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<string>('scan');

  const features: FeatureItem[] = [
    {
      id: 'scan',
      title: '🔍 AST Scan',
      tagline: 'Babel AST scanning automatically extracts all hardcoded JSX string values.',
      badge: 'AST Scanning',
      icon: <Search className="w-5 h-5" />,
      color: 'from-primary-emerald via-primary-mint to-primary-lime',
      glow: 'rgba(16, 185, 129, 0.2)',
      details: [
        'Scans JSX text structures and translatable properties',
        'Automatic filter prunes Tailwind CSS class names',
        'Batches candidates into review buffers',
        'Resolves interpolation variables natively'
      ]
    },
    {
      id: 'translate',
      title: '🧠 AI Translate',
      tagline: 'Sleek translations processed in batches using advanced AI models.',
      badge: 'Contextual AI',
      icon: <Sparkles className="w-5 h-5" />,
      color: 'from-primary-lime via-primary-mint to-primary-emerald',
      glow: 'rgba(163, 230, 53, 0.2)',
      details: [
        'Feeds context (file and line) to LLM translation engines',
        'Groups string arrays in payloads to cut API rates',
        'Natively outputs JSON sheets in target directory',
        'Supports 11+ languages with regional formatters'
      ]
    },
    {
      id: 'setup',
      title: '⚙️ Setup i18n',
      tagline: 'Automated react-i18next bootstrapping and asset linking.',
      badge: 'Config Bundler',
      icon: <Settings className="w-5 h-5" />,
      color: 'from-primary-mint via-primary-emerald to-primary-lime',
      glow: 'rgba(52, 211, 153, 0.2)',
      details: [
        'Generates translation file folder structures',
        'Creates unified i18n.ts configuration code',
        'Injects setup import header inside main.tsx',
        'Minimizes initial module imports boilerplate'
      ]
    },
    {
      id: 'transform',
      title: '⚡ Transform Code',
      tagline: 'Direct code mutation rewriting React components to use hooks.',
      badge: 'Code Mutation',
      icon: <Code className="w-5 h-5" />,
      color: 'from-primary-emerald via-primary-lime to-primary-mint',
      glow: 'rgba(16, 185, 129, 0.2)',
      details: [
        'Imports useTranslation hook directly from react-i18next',
        'Injects const { t } hook call at top of components',
        'Safely substitutes text labels with curly bracket t() wrappers',
        'Creates backup copies to prevent code regression'
      ]
    },
    {
      id: 'check',
      title: '📋 Health Checks',
      tagline: 'Prune unused keys and analyze L10n coverage rates.',
      badge: 'Workspace Health',
      icon: <ListChecks className="w-5 h-5" />,
      color: 'from-primary-lime via-primary-emerald to-primary-mint',
      glow: 'rgba(163, 230, 53, 0.2)',
      details: [
        'Scans locale catalogs to find orphaned keys',
        'Prunes unused strings from target sheets autonomously',
        'Flags untranslated keys matching source values',
        'Builds coverage report tables in terminal output'
      ]
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveFeature((prev) => {
        const currentIndex = features.findIndex((f) => f.id === prev);
        const nextIndex = (currentIndex + 1) % features.length;
        return features[nextIndex].id;
      });
    }, 9000);
    return () => clearInterval(timer);
  }, []);

  const activeData = features.find((f) => f.id === activeFeature) || features[0];

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative overflow-visible">
      {/* Sticky Dock Navigation (left side) */}
      <div className="lg:col-span-5 flex flex-col gap-3 lg:sticky lg:top-24">
        <div className="text-xs font-mono font-bold tracking-widest text-slate-500 px-2 uppercase">
          OPERATIONAL CAPABILITIES
        </div>
        
        {features.map((feat) => {
          const isSelected = activeFeature === feat.id;
          return (
            <button
              key={feat.id}
              onClick={() => setActiveFeature(feat.id)}
              className={`group flex items-start gap-4 p-4 rounded-2xl border transition-all text-left relative overflow-hidden ${
                isSelected
                  ? 'bg-background-card border-white/10 shadow-lg shadow-primary-emerald/5'
                  : 'bg-transparent border-transparent hover:bg-white/[0.02]'
              }`}
            >
              {/* Highlight bar */}
              {isSelected && (
                <motion.div
                  layoutId="accent-bar"
                  className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${feat.color}`}
                />
              )}

              <div className={`p-2.5 rounded-xl transition-all duration-300 ${
                isSelected
                  ? `bg-gradient-to-br ${feat.color} text-black font-bold`
                  : 'bg-white/5 text-slate-400 group-hover:text-slate-200'
              }`}>
                {feat.icon}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className={`text-[15px] font-bold transition-colors ${
                    isSelected ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                  }`}>
                    {feat.title}
                  </span>
                  {isSelected && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-slate-300 border border-white/5">
                      {feat.badge}
                    </span>
                  )}
                </div>
                <p className={`text-xs mt-1.5 leading-relaxed transition-colors ${
                  isSelected ? 'text-slate-300' : 'text-slate-500 font-sans'
                }`}>
                  {feat.tagline}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Cinematic Showcase Pane (right side) */}
      <div className="lg:col-span-7 h-[460px] md:h-[500px] w-full rounded-2xl glass-panel overflow-hidden border border-white/5 relative flex flex-col">
        {/* Dynamic Glow backing */}
        <div 
          className="absolute inset-0 transition-opacity duration-1000 opacity-20 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 70% 30%, ${activeData.glow} 0%, transparent 60%)`
          }}
        />

        {/* Dynamic Frame Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-black/40 border-b border-white/5 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-primary-mint animate-pulse" />
            <span>rancc://visualizer/{activeFeature}</span>
          </div>
          <span className="text-[10px] text-slate-500 uppercase tracking-widest">interactive sandbox</span>
        </div>

        {/* Content Showcase Area */}
        <div className="flex-1 p-5 md:p-6 overflow-hidden relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFeature}
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -10 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="w-full h-full flex flex-col justify-between"
            >
              {/* Top part: details list */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-primary-mint font-semibold">
                    Capabilities
                  </div>
                  <ul className="flex flex-col gap-2.5">
                    {activeData.details.map((detail, index) => (
                      <li key={index} className="flex items-start gap-2 text-xs text-slate-300 font-sans">
                        <ChevronRight className="w-3.5 h-3.5 mt-0.5 text-slate-500 flex-shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right text box */}
                <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5 flex flex-col justify-between min-h-[120px] md:min-h-0">
                  <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                    Operational Status
                  </div>
                  <div className="text-xl font-bold tracking-tight text-white mt-1 leading-snug">
                    Seamless local execution.
                  </div>
                  <div className="text-[11px] text-slate-400 mt-2 leading-relaxed font-sans">
                    Designed to work with clean sandboxed AST manipulation, protecting your original files with automated git checks.
                  </div>
                </div>
              </div>

              {/* Bottom part: Live Mode Simulation */}
              <div className="w-full mt-6 h-[200px] md:h-[240px] bg-black/50 border border-white/5 rounded-xl overflow-hidden relative flex flex-col font-mono text-xs shadow-inner">
                {/* Mode Simulations */}
                {activeFeature === 'scan' && (
                  <div className="flex-1 flex flex-col p-4">
                    {/* Simulated Code Editor */}
                    <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] px-1.5 py-0.5 bg-primary-emerald/10 text-primary-mint rounded border border-primary-emerald/20 font-bold">SCANNER</span>
                        <span className="text-slate-400">src/components/Header.tsx</span>
                      </div>
                      <span className="text-[10px] text-primary-lime font-bold flex items-center gap-1">
                        <GitBranch className="w-3 h-3" /> scanning...
                      </span>
                    </div>
                    <pre className="text-[11px] leading-relaxed text-slate-400 overflow-x-auto">
                      <span className="text-yellow-200">🔍 Matches found:</span><br />
                      <span className="text-slate-500">L12: &lt;h1&gt;</span><span className="text-yellow-100 bg-brand-emerald/10">Welcome Back</span><span className="text-slate-500">&lt;/h1&gt;</span><br />
                      <span className="text-slate-500">L18: &lt;input placeholder=</span><span className="text-yellow-100 bg-brand-emerald/10">"Search products..."</span><span className="text-slate-500"> /&gt;</span><br />
                      <span className="text-slate-600">L22: (ignored CSS flex items-center gap-4)</span>
                    </pre>
                    <div className="mt-auto pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-500">
                      <span>Babel AST Matcher active</span>
                      <span className="animate-pulse text-primary-mint">inspecting JSX nodes...</span>
                    </div>
                  </div>
                )}

                {activeFeature === 'translate' && (
                  <div className="flex-1 flex flex-col p-4 justify-between">
                    <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] px-1.5 py-0.5 bg-primary-lime/10 text-primary-lime rounded border border-primary-lime/20 font-bold">TRANSLATE</span>
                        <span className="text-slate-400">payload_batch_1.json</span>
                      </div>
                    </div>
                    <pre className="text-[11px] leading-relaxed text-slate-400 overflow-x-auto">
                      {`{
  "source": "Welcome Back",
  "translations": {
    "hi": "स्वागत हे",
    "fr": "Bienvenue de nouveau",
    "de": "Willkommen zurück"
  }
}`}
                    </pre>
                    <div className="mt-auto pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-500">
                      <span>Inference: Groq-Llama3</span>
                      <span className="text-primary-emerald font-bold">✓ Synced 100%</span>
                    </div>
                  </div>
                )}

                {activeFeature === 'setup' && (
                  <div className="flex-1 flex flex-col p-4">
                    <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] px-1.5 py-0.5 bg-primary-mint/10 text-primary-mint rounded border border-primary-mint/20 font-bold">SETUP</span>
                        <span className="text-slate-400">src/i18n.ts</span>
                      </div>
                    </div>
                    <pre className="text-[10px] leading-relaxed text-slate-400 overflow-x-auto">
                      {`import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';

i18n.use(initReactI18next).init({
  resources: { en: { translation: en } },
  fallbackLng: 'en',
  interpolation: { escapeValue: false }
});`}
                    </pre>
                  </div>
                )}

                {activeFeature === 'transform' && (
                  <div className="flex-1 flex flex-col p-4 justify-center">
                    <div className="flex flex-col md:flex-row items-center justify-center gap-3">
                      <div className="px-3 py-2 bg-red-950/20 rounded-lg border border-red-500/20 text-center w-full md:w-36">
                        <span className="block text-[9px] text-slate-500 uppercase">Original</span>
                        <span className="font-bold text-red-400 text-xs">"Welcome Back"</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-600 hidden md:block" />
                      <div className="px-3 py-2 bg-brand-emerald/10 rounded-lg border border-brand-emerald/20 text-center w-full md:w-36 relative">
                        <span className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-primary-mint animate-ping" />
                        <span className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-primary-mint" />
                        <span className="block text-[9px] text-slate-500 uppercase">AST Mutated</span>
                        <span className="font-bold text-primary-mint text-xs">{"{t(\"Welcome Back\")}"}</span>
                      </div>
                    </div>
                    <div className="mt-6 text-center text-[10px] text-slate-500">
                      Injected: import {"{ useTranslation }"} from "react-i18next";
                    </div>
                  </div>
                )}

                {activeFeature === 'check' && (
                  <div className="flex-1 flex flex-col p-4 justify-center">
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between items-center p-2 rounded bg-white/[0.02] border border-white/5">
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary-emerald animate-pulse" />
                          <span className="font-bold text-xs">translation-coverage-rate</span>
                        </div>
                        <span className="text-[10px] font-mono text-primary-emerald font-bold">100.0% coverage</span>
                      </div>
                      <div className="flex justify-between items-center p-2 rounded bg-white/[0.02] border border-white/5">
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary-lime animate-pulse" />
                          <span className="font-bold text-xs">orphaned-key-pruner</span>
                        </div>
                        <span className="text-[10px] font-mono text-primary-lime font-bold">3 keys pruned</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
