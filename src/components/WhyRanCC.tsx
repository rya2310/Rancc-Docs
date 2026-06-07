import React from 'react';
import { Terminal, Shield, Cpu, RefreshCw, Layers, KeyRound } from 'lucide-react';

interface GridItem {
  title: string;
  description: string;
  icon: React.ReactNode;
  tag: string;
}

export const WhyRanCC: React.FC = () => {
  const items: GridItem[] = [
    {
      title: 'Unified CLI Experience',
      description: 'Run the entire react-i18next lifecycle under a single terminal shell. Transition seamlessly between initialization, scanning, translating, and component rewriting.',
      icon: <Terminal className="w-5 h-5 text-primary-emerald" />,
      tag: 'One CLI',
    },
    {
      title: 'Multi-Model Mappings',
      description: 'Hook up your chosen AI endpoint. RanCC configures API routes dynamically across Groq, OpenAI, Gemini, Claude, and OpenRouter, with fallback support.',
      icon: <Cpu className="w-5 h-5 text-primary-lime" />,
      tag: 'AI Integration',
    },
    {
      title: 'AST-Based Precision',
      description: 'Parses code using Babel compilation engines. Recognizes true JSX UI text nodes and HTML attributes while discarding CSS, SVG, and command classes.',
      icon: <Layers className="w-5 h-5 text-primary-mint" />,
      tag: 'Babel AST',
    },
    {
      title: 'Approval-Gated Rewrites',
      description: 'No code changes occur without your direct consent. Preview component mutations in unified git-style terminal diffs, or execute with --dry-run.',
      icon: <Shield className="w-5 h-5 text-primary-emerald" />,
      tag: 'Safe Transforms',
    },
    {
      title: 'Boilerplate Pruning',
      description: 'Say goodbye to manually writing react-i18next initializers. RanCC sets up folders, generates JSON catalogs, and injects entry ports automatically.',
      icon: <RefreshCw className="w-5 h-5 text-primary-lime" />,
      tag: 'Auto Setup',
    },
    {
      title: 'Token-Optimized Caching',
      description: 'Translating doesn\'t have to be expensive. Local cache directories ensure that already translated strings are never sent to AI endpoints twice, saving API costs.',
      icon: <KeyRound className="w-5 h-5 text-primary-mint" />,
      tag: 'Cache Optimization',
    },
  ];

  return (
    <div className="space-y-12">
      <div className="text-center space-y-2 max-w-xl mx-auto">
        <span className="text-xs font-mono font-bold tracking-widest text-slate-500 uppercase">CLI Advantage</span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">Built for React workflows</h2>
        <p className="text-sm text-slate-400 leading-relaxed font-sans">
          An open-source terminal system that blends speed, AST compiler precision, multi-model redundancy, and security gates.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, index) => (
          <div 
            key={index} 
            className="group relative rounded-2xl border border-white/5 bg-background-card/25 p-6 hover:border-primary-emerald/20 transition-all duration-300 overflow-hidden flex flex-col justify-between glass-panel"
          >
            {/* Hover glow backing */}
            <div className="absolute -inset-px bg-gradient-to-tr from-primary-emerald/[0.02] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-slate-300 group-hover:text-white transition-all">
                  {item.icon}
                </div>
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest bg-white/[0.02] px-2 py-0.5 rounded border border-white/5">
                  {item.tag}
                </span>
              </div>

              <h3 className="text-base font-bold text-white tracking-tight group-hover:text-primary-mint transition-colors">
                {item.title}
              </h3>
              
              <p className="text-xs text-slate-400 leading-relaxed mt-2.5 font-sans">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
