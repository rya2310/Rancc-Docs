import React, { useState } from "react";
import { Search, Sparkles, Settings, FileCode2, ArrowRight } from "lucide-react";

export const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "Scan",
      command: "rancc scan",
      description: "Babel AST engine scans your React codebase, extracts hardcoded UI strings, and automatically filters out system strings like CSS class names or hex colors.",
      icon: Search,
      badge: "AST Extraction",
      glowColor: "from-brand-emerald to-transparent"
    },
    {
      title: "Translate",
      command: "rancc translate",
      description: "Translates the extracted strings using your chosen AI model (Groq, OpenAI, Gemini, Claude). Groups values in batches of 40-80 for cost-efficiency and speed.",
      icon: Sparkles,
      badge: "AI Engine",
      glowColor: "from-brand-mint to-transparent"
    },
    {
      title: "Setup",
      command: "rancc setup",
      description: "Generates locales directories, outputs translated JSON sheets, builds the configuration script, and links it directly to your main index/main app entry file.",
      icon: Settings,
      badge: "Bundler config",
      glowColor: "from-brand-lime to-transparent"
    },
    {
      title: "Transform",
      command: "rancc transform",
      description: "Rewrites your JSX/TSX components to import useTranslation hooks and wrap all approved hardcoded content with the translation function automatically.",
      icon: FileCode2,
      badge: "Code Injection",
      glowColor: "from-brand-emerald to-transparent"
    }
  ];

  return (
    <section className="py-20 bg-[#040906] border-y border-brand-darkBorder/60 relative">
      <div className="absolute inset-0 bg-grid-bg opacity-30"></div>
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            How RanCC Works
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg">
            The entire internationalization lifecycle is automated. Just four commands, and your React app goes global.
          </p>
        </div>

        {/* Stepper Pipeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Timeline Selector - Left (4 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.title}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full flex items-start text-left p-5 rounded-xl border transition-all duration-300 ${
                    isActive
                      ? "bg-brand-darkCard border-brand-emerald/40 shadow-[0_0_15px_rgba(16,185,129,0.06)]"
                      : "bg-transparent border-brand-darkBorder hover:border-brand-emerald/20"
                  }`}
                >
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border mr-4 transition-colors ${
                    isActive
                      ? "bg-brand-emerald/10 border-brand-emerald text-brand-emerald"
                      : "bg-[#070e0a] border-brand-darkBorder text-neutral-500"
                  }`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-semibold text-brand-emerald tracking-wider uppercase">
                      Stage 0{idx + 1} • {step.badge}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-0.5 flex items-center gap-2">
                      {step.title}
                      {isActive && <ArrowRight className="h-4 w-4 text-brand-lime" />}
                    </h3>
                    <code className="inline-block mt-2 font-mono text-xs px-2 py-0.5 rounded bg-[#020503] border border-brand-darkBorder text-brand-lime">
                      {step.command}
                    </code>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Stepper Display Card - Right (7 cols) */}
          <div className="lg:col-span-7 h-full flex flex-col justify-between">
            <div className="relative w-full rounded-2xl border border-brand-darkBorder bg-[#020503] p-8 overflow-hidden h-[360px] flex flex-col justify-between glass-panel">
              {/* Decorative side color bars */}
              <div className="absolute top-0 right-0 w-[300px] h-[300px] -mr-32 -mt-32 rounded-full bg-brand-emerald/5 blur-3xl -z-10"></div>
              
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="rounded-full bg-brand-emerald/15 border border-brand-emerald/30 px-3 py-1 font-mono text-[10px] text-brand-mint uppercase tracking-wider">
                    {steps[activeStep].badge}
                  </div>
                  <span className="font-mono text-3xl font-extrabold text-brand-darkBorder">
                    0{activeStep + 1}
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-white mb-4">
                  {steps[activeStep].title} Engine
                </h3>

                <p className="text-neutral-400 text-sm sm:text-base leading-relaxed mb-6">
                  {steps[activeStep].description}
                </p>
              </div>

              {/* Console preview block */}
              <div className="w-full rounded-lg bg-[#050b07] border border-brand-darkBorder p-4 font-mono text-xs text-brand-mint/90">
                <div className="flex items-center gap-1.5 mb-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-brand-emerald/40"></span>
                  <span className="text-[10px] text-neutral-500 uppercase tracking-wide">Terminal Output</span>
                </div>
                <div className="space-y-1">
                  <div className="text-neutral-500">$ {steps[activeStep].command}</div>
                  {activeStep === 0 && (
                    <>
                      <div className="text-brand-lime">✓ Parsed 24 component files</div>
                      <div className="text-[#eceff1]">→ Extracted 56 unique translatable candidates</div>
                      <div className="text-neutral-500">→ Saved candidates to .rancc/candidates.json</div>
                    </>
                  )}
                  {activeStep === 1 && (
                    <>
                      <div className="text-brand-lime">✓ Batching 56 strings into 2 API payloads</div>
                      <div className="text-neutral-400">Calling Groq Llama-3-8b-8192... [Done in 1.4s]</div>
                      <div className="text-[#eceff1]">✓ Generated files: fr.json, de.json, hi.json</div>
                    </>
                  )}
                  {activeStep === 2 && (
                    <>
                      <div className="text-brand-lime">✓ Locale catalogs outputted to src/locales/</div>
                      <div className="text-neutral-400">✓ Injected import "./i18n" into src/main.tsx</div>
                      <div className="text-brand-mint">⚡ react-i18next fully initialized</div>
                    </>
                  )}
                  {activeStep === 3 && (
                    <>
                      <div className="text-[#eceff1]">Scanning AST candidates for component substitution...</div>
                      <div className="text-brand-lime">✓ Rewrote src/components/Hero.tsx [8 replacements]</div>
                      <div className="text-brand-lime">✓ Rewrote src/components/Footer.tsx [4 replacements]</div>
                      <div className="text-neutral-400">Transform completed. Clean diff saved to git.</div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
