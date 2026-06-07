import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileCode, Shield, Terminal, ArrowRight, CheckCircle2, Copy, Check } from 'lucide-react';

interface ASTExample {
  id: string;
  name: string;
  tagline: string;
  icon: React.ReactNode;
  color: string;
  description: string;
  steps: string[];
  before: string;
  after: string;
  logs: string[];
}

export const AutomationsShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('card');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [codeView, setCodeView] = useState<'before' | 'after'>('after');

  const examples: ASTExample[] = [
    {
      id: 'card',
      name: 'Card Labels',
      tagline: 'Extracts standard text children nodes in JSX.',
      icon: <FileCode className="w-4 h-4" />,
      color: 'from-primary-emerald to-primary-mint',
      description: 'Scans text segments nestled directly inside JSX nodes (e.g. h1, button, span) and wraps them inside braces t() tags.',
      steps: ['Scan JSXText nodes', 'Prune CSS class targets', 'Generate translation key', 'Inject hooks and t()'],
      before: `function HeroSection() {\n  return (\n    <div className="flex flex-col">\n      <h1>Welcome Back</h1>\n      <button>Get Started</button>\n    </div>\n  );\n}`,
      after: `import { useTranslation } from "react-i18next";\n\nfunction HeroSection() {\n  const { t } = useTranslation();\n  return (\n    <div className="flex flex-col">\n      <h1>{t("Welcome Back")}</h1>\n      <button>{t("Get Started")}</button>\n    </div>\n  );\n}`,
      logs: [
        'Babel AST: Found text child "Welcome Back" on L4',
        'Babel AST: Found text child "Get Started" on L5',
        'Babel Mutation: Injected useTranslation hook import',
        'Babel Mutation: Injected const { t } = useTranslation()',
        'Babel Mutation: Wrapped 2 text nodes. Write completed.'
      ]
    },
    {
      id: 'inputs',
      name: 'Form Inputs',
      tagline: 'Translates placeholder and title attributes.',
      icon: <Terminal className="w-4 h-4" />,
      color: 'from-primary-lime to-primary-mint',
      description: 'Identifies translatable attributes such as placeholders, alt text, title labels, and aria-labels inside standard HTML/JSX input tags.',
      steps: ['Scan JSXAttributes', 'Match translatable keys', 'Map string values', 'Inject wrapper brace'],
      before: `function SearchBar() {\n  return (\n    <input\n      type="text"\n      placeholder="Search articles..."\n      title="Query box"\n    />\n  );\n}`,
      after: `import { useTranslation } from "react-i18next";\n\nfunction SearchBar() {\n  const { t } = useTranslation();\n  return (\n    <input\n      type="text"\n      placeholder={t("Search articles...")}\n      title={t("Query box")}\n    />\n  );\n}`,
      logs: [
        'Babel AST: Found translatable attribute placeholder="Search articles..." L5',
        'Babel AST: Found translatable attribute title="Query box" L6',
        'Babel Mutation: Injected hook headers and import tags',
        'Babel Mutation: Substituted 2 attributes with braced t().'
      ]
    },
    {
      id: 'arrays',
      name: 'Data Arrays',
      tagline: 'Handles object properties in maps.',
      icon: <Shield className="w-4 h-4" />,
      color: 'from-primary-emerald to-primary-lime',
      description: 'Locates raw text inside arrays of objects commonly used for rendering feature list grids or link sidebars.',
      steps: ['Scan ObjectProperties', 'Filter structural keys', 'Verify context labels', 'Wrap variables in t()'],
      before: `const features = [\n  { title: "AI Agent", desc: "Autopilot code" },\n  { title: "Scheduler", desc: "Edge functions" }\n];`,
      after: `import { useTranslation } from "react-i18next";\n\n// Run inside component hook context:\nconst { t } = useTranslation();\nconst features = [\n  { title: t("AI Agent"), desc: t("Autopilot code") },\n  { title: t("Scheduler"), desc: t("Edge functions") }\n];`,
      logs: [
        'Babel AST: Detected array object keys: "title", "desc"',
        'Babel AST: Verified L2 title: "AI Agent" (Keep)',
        'Babel AST: Verified L3 desc: "Edge functions" (Keep)',
        'Babel Mutation: Wrapped 4 array strings successfully.'
      ]
    }
  ];

  const currentEx = examples.find(e => e.id === activeTab) || examples[0];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(codeView === 'after' ? currentEx.after : currentEx.before);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="space-y-12">
      <div className="text-center space-y-2 max-w-xl mx-auto">
        <span className="text-xs font-mono font-bold tracking-widest text-slate-500 uppercase">Transformation Showcase</span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight font-heading">Autopilot component rewriting</h2>
        <p className="text-sm text-slate-400 leading-relaxed font-sans">
          RanCC handles code substitutions using compiler AST manipulation, protecting component structures.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Side Tab Selector */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          {examples.map((a) => {
            const isActive = a.id === activeTab;
            return (
              <button
                key={a.id}
                onClick={() => {
                  setActiveTab(a.id);
                  setCodeView('after');
                }}
                className={`flex items-start gap-4 p-4 rounded-2xl border transition-all text-left relative overflow-hidden ${
                  isActive
                    ? 'bg-black/50 border-white/10 shadow-lg'
                    : 'bg-transparent border-transparent hover:bg-white/[0.02]'
                }`}
              >
                {/* Visual bar */}
                {isActive && (
                  <motion.div
                    layoutId="auto-indicator"
                    className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${a.color}`}
                  />
                )}

                <div className={`p-2.5 rounded-xl ${
                  isActive ? `bg-gradient-to-br ${a.color} text-black font-bold` : 'bg-white/5 text-slate-400'
                }`}>
                  {a.icon}
                </div>

                <div>
                  <span className={`text-sm font-semibold block transition-colors ${
                    isActive ? 'text-white font-bold' : 'text-slate-400'
                  }`}>
                    {a.name}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 mt-1 block">
                    {a.tagline}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Side Workflow Canvas */}
        <div className="lg:col-span-7 flex flex-col bg-black/60 rounded-2xl border border-white/5 overflow-hidden glass-panel">
          {/* Header tab */}
          <div className="px-4 py-3 bg-background-card/85 border-b border-white/5 flex items-center justify-between text-xs font-mono text-slate-400 select-none">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-primary-mint" />
              rancc_rewriter --mode transform
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCodeView('before')}
                className={`px-2 py-0.5 rounded text-[10px] ${codeView === 'before' ? 'bg-white/10 text-white font-bold' : 'text-slate-500'}`}
              >
                Before
              </button>
              <button
                onClick={() => setCodeView('after')}
                className={`px-2 py-0.5 rounded text-[10px] ${codeView === 'after' ? 'bg-primary-emerald/10 text-primary-mint font-bold border border-primary-emerald/20' : 'text-slate-500'}`}
              >
                After
              </button>
              <button onClick={handleCopyCode} className="text-slate-500 hover:text-slate-300">
                {copiedCode ? <Check className="w-3.5 h-3.5 text-primary-emerald" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <div className="p-6 flex-1 flex flex-col justify-between min-h-[300px]">
            {/* Steps & Description */}
            <div className="space-y-4">
              <p className="text-xs text-slate-300 leading-relaxed font-sans border-b border-white/5 pb-4">
                {currentEx.description}
              </p>

              <div className="space-y-2.5">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold block">
                  AST Rewrite Code Workspace
                </span>
                
                {/* Embedded Code View */}
                <pre className="bg-[#020403] border border-white/5 p-4 rounded-xl font-mono text-[11px] leading-relaxed text-primary-mint overflow-x-auto h-[130px]">
                  <code>{codeView === 'after' ? currentEx.after : currentEx.before}</code>
                </pre>
              </div>
            </div>

            {/* Simulated Live Console Logs */}
            <div className="mt-6 pt-4 border-t border-white/5 space-y-2 font-mono text-[10px] leading-relaxed">
              <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold block mb-1">
                Rewriter compilation logs
              </span>
              <div className="space-y-1 max-h-[100px] overflow-y-auto">
                {currentEx.logs.map((log, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <span className="text-slate-500 font-bold">&gt;</span>
                    <span className={log.includes('Mutation') ? 'text-primary-lime' : log.includes('Babel') ? 'text-slate-300' : 'text-primary-emerald'}>
                      {log}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
