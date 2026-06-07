import React from "react";
import { Cpu, Zap, Coins, Key } from "lucide-react";

interface Provider {
  name: string;
  defaultModel: string;
  speed: string;
  cost: string;
  envVar: string;
  desc: string;
}

export const AIProviders: React.FC = () => {
  const providers: Provider[] = [
    {
      name: "Groq Llama-3",
      defaultModel: "llama-3-70b-8192",
      speed: "Ultra Fast (~0.4s)",
      cost: "Free / Micro cents",
      envVar: "GROQ_API_KEY",
      desc: "Ideal scan verification provider. Fast inference speeds keep CLI waiting times virtually zero."
    },
    {
      name: "OpenAI GPT",
      defaultModel: "gpt-4o-mini",
      speed: "Fast (~1.2s)",
      cost: "Very Low ($0.15/1M tokens)",
      envVar: "OPENAI_API_KEY",
      desc: "Outstanding idiomatic accuracy. Perfect standard engine for translating components into target locales."
    },
    {
      name: "Google Gemini",
      defaultModel: "gemini-1.5-flash",
      speed: "Fast (~1.0s)",
      cost: "Free tier / Low ($0.075/1M)",
      envVar: "GOOGLE_API_KEY",
      desc: "Unbeatable context windows. Send all strings in one payload to maintain absolute semantic coherence."
    },
    {
      name: "Anthropic Claude",
      defaultModel: "claude-3-5-sonnet",
      speed: "Medium (~2.2s)",
      cost: "Standard ($3.00/1M)",
      envVar: "ANTHROPIC_API_KEY",
      desc: "Premier quality. Handles complicated layout text and nuanced region-specific formatting flawlessly."
    },
    {
      name: "OpenRouter",
      defaultModel: "openrouter/free",
      speed: "Variable (~1.5s)",
      cost: "Dynamic / Free models",
      envVar: "OPENROUTER_API_KEY",
      desc: "Aggregates 100+ models. Direct fallback system to hook up open-source LLMs in seconds."
    }
  ];

  return (
    <section className="py-20 bg-[#040906] border-y border-brand-darkBorder/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold text-brand-mint uppercase tracking-wider">
            Translation Engines
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-4">
            AI Translation Engine
          </h2>
          <p className="text-neutral-400">
            Plug in your preferred API key and let RanCC optimize batch requests to provide clean, context-rich translations.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {providers.map((p) => (
            <div
              key={p.name}
              className="rounded-xl border border-brand-darkBorder bg-brand-darkCard p-6 flex flex-col justify-between glass-panel glass-panel-hover"
            >
              <div>
                <h3 className="text-lg font-bold text-white mb-1.5 flex items-center justify-between">
                  {p.name}
                  <span className="rounded bg-brand-emerald/10 px-2 py-0.5 text-[10px] font-medium tracking-normal text-brand-mint border border-brand-emerald/10">
                    Active
                  </span>
                </h3>
                <code className="text-[10px] font-mono text-neutral-500 flex items-center gap-1.5 mb-4">
                  <Key className="h-3 w-3 text-brand-lime" />
                  {p.envVar}
                </code>
                
                <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {p.desc}
                </p>
              </div>

              {/* Specs */}
              <div className="border-t border-brand-darkBorder/60 pt-4 mt-auto space-y-2 font-mono text-[11px] text-neutral-500">
                <div className="flex justify-between items-center">
                  <span className="flex items-center gap-1"><Cpu className="h-3 w-3" /> Model:</span>
                  <span className="text-brand-lime">{p.defaultModel}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center gap-1"><Zap className="h-3 w-3" /> Speed:</span>
                  <span className="text-[#eceff1]">{p.speed}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center gap-1"><Coins className="h-3 w-3" /> Cost:</span>
                  <span className="text-brand-mint">{p.cost}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
