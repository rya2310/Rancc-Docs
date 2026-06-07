import React from 'react';
import { Cpu, Zap, Eye, RefreshCw, Layers } from 'lucide-react';

interface ProviderCard {
  name: string;
  defaultModel: string;
  usedFor: string;
  badge: string;
  badgeColor: string;
  icon: React.ReactNode;
}

export const AIProvidersSection: React.FC = () => {
  const providers: ProviderCard[] = [
    {
      name: 'Groq Llama-3',
      defaultModel: 'llama-3-8b-8192',
      usedFor: 'Scan verification & rapid heuristic parses',
      badge: 'Ultra Fast',
      badgeColor: 'text-primary-lime bg-primary-lime/10 border-primary-lime/20',
      icon: <Zap className="w-5 h-5 text-primary-lime" />,
    },
    {
      name: 'OpenAI GPT',
      defaultModel: 'gpt-4o-mini',
      usedFor: 'Translates catalog JSON configurations',
      badge: 'Balanced',
      badgeColor: 'text-primary-emerald bg-primary-emerald/10 border-primary-emerald/20',
      icon: <Cpu className="w-5 h-5 text-primary-emerald" />,
    },
    {
      name: 'Google Gemini',
      defaultModel: 'gemini-1.5-flash',
      usedFor: 'Large context batch translation calls',
      badge: 'Large Context',
      badgeColor: 'text-primary-mint bg-primary-mint/10 border-primary-mint/20',
      icon: <Eye className="w-5 h-5 text-primary-mint" />,
    },
    {
      name: 'Anthropic Claude',
      defaultModel: 'claude-3-5-sonnet',
      usedFor: 'Nuanced layout & region-specific translations',
      badge: 'High Precision',
      badgeColor: 'text-primary-emerald bg-primary-emerald/10 border-primary-emerald/20',
      icon: <Layers className="w-5 h-5 text-primary-emerald" />,
    },
    {
      name: 'OpenRouter',
      defaultModel: 'openrouter/free',
      usedFor: 'Global developer fallback routing',
      badge: 'Dynamic',
      badgeColor: 'text-primary-lime bg-primary-lime/10 border-primary-lime/20',
      icon: <RefreshCw className="w-5 h-5 text-primary-lime" />,
    },
  ];

  return (
    <div className="space-y-12">
      <div className="text-center space-y-2 max-w-xl mx-auto">
        <span className="text-xs font-mono font-bold tracking-widest text-slate-500 uppercase">Provider Integrations</span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight font-heading">Flexible provider mapping</h2>
        <p className="text-sm text-slate-400 leading-relaxed font-sans">
          Plug in your preferred API key. RanCC manages model selections, batches requests efficiently, and formats target localized catalogs.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {providers.map((p, idx) => (
          <div 
            key={idx}
            className="group relative rounded-xl border border-white/5 bg-background-card/25 p-5 hover:border-primary-emerald/20 transition-all duration-300 flex flex-col justify-between glass-panel"
          >
            {/* Soft highlight gradient on hover */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.01] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-xl" />

            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div className="p-2 rounded-lg bg-white/5 border border-white/5 text-slate-300">
                  {p.icon}
                </div>
                <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full border ${p.badgeColor}`}>
                  {p.badge}
                </span>
              </div>

              <div>
                <h4 className="text-sm font-bold text-white font-mono tracking-tight">
                  {p.name}
                </h4>
                <div className="mt-2 space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 block uppercase">Default Model</span>
                  <code className="text-[10px] font-mono text-primary-mint bg-black/45 px-1.5 py-0.5 rounded border border-white/5 block truncate">
                    {p.defaultModel}
                  </code>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/5 font-mono">
              <span className="text-[9px] font-mono text-slate-500 block uppercase">Primary Use</span>
              <p className="text-[11px] text-slate-400 mt-0.5 leading-snug font-sans">
                {p.usedFor}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
