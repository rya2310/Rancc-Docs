import { useState } from "react";
import { Terminal, Copy, Check, ArrowRight, RefreshCw } from "lucide-react";

interface HeroProps {
  onGetStarted: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [isTransformed, setIsTransformed] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const installCmd = "npm install -g rancc";

  const handleCopyInstall = () => {
    navigator.clipboard.writeText(installCmd);
    setCopiedInstall(true);
    setTimeout(() => setCopiedInstall(false), 2000);
  };

  const beforeCode = `// src/components/HeroSection.tsx
function HeroSection() {
  return (
    <>
      <h1>Welcome Back</h1>
      <p>The fastest way to build your product</p>
      <button>Get Started</button>
      <input placeholder="Search products..." />
    </>
  );
}`;

  const afterCode = `// src/components/HeroSection.tsx
import { useTranslation } from "react-i18next";

function HeroSection() {
  const { t } = useTranslation();
  return (
    <>
      <h1>{t("Welcome Back")}</h1>
      <p>{t("The fastest way to build your product")}</p>
      <button>{t("Get Started")}</button>
      <input placeholder={t("Search products...")} />
    </>
  );
}`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(isTransformed ? afterCode : beforeCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section className="relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-24">
      {/* Background Radial Glow */}
      <div className="absolute top-0 left-1/2 -z-10 h-[500px] w-full max-w-7xl -translate-x-1/2 bg-[radial-gradient(circle_800px_at_50%_-100px,rgba(16,185,129,0.08),transparent_80%)]"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            
            {/* Command Pill */}
            <button
              onClick={handleCopyInstall}
              className="group flex items-center gap-2 rounded-full bg-[#070e0a] border border-brand-darkBorder px-4 py-1.5 font-mono text-xs text-neutral-400 hover:border-brand-emerald/30 hover:text-neutral-300 transition-all"
            >
              <Terminal className="h-3.5 w-3.5 text-brand-emerald" />
              <span>{installCmd}</span>
              {copiedInstall ? (
                <Check className="h-3 w-3 text-brand-mint" />
              ) : (
                <Copy className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              )}
            </button>

            {/* Title */}
            <h1 className="font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-tight">
              Stop Writing{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald via-brand-mint to-brand-lime">
                t("key")
              </span>{" "}
              By Hand
            </h1>

            {/* Subtext */}
            <p className="max-w-xl text-base sm:text-lg text-neutral-400 font-sans leading-relaxed">
              RanCC scans your React codebase, translates content with AI, configures react-i18next, and transforms your components automatically.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <button
                onClick={onGetStarted}
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg bg-brand-emerald hover:bg-brand-emerald/90 px-6 py-3 font-semibold text-brand-darkBg transition-all hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]"
              >
                Get Started
                <ArrowRight className="h-4.5 w-4.5" />
              </button>

              <button
                onClick={onGetStarted}
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg bg-[#070e0a] border border-brand-darkBorder hover:border-brand-emerald/30 px-6 py-3 font-semibold text-neutral-300 hover:text-white transition-all"
              >
                Documentation
              </button>

              <a
                href="https://github.com/ABHI-Theq/RanCC-Scan_Translate_Transform_i18n_for_React_on_autopilot"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg bg-[#070e0a] border border-brand-darkBorder hover:border-brand-emerald/30 px-6 py-3 font-semibold text-neutral-300 hover:text-white transition-all"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                GitHub
              </a>
            </div>

            {/* Tech Tags */}
            <div className="flex items-center gap-3 pt-4 text-xs text-neutral-500 font-mono">
              <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-brand-emerald"></span>React First</span>
              <span className="text-neutral-700">•</span>
              <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-brand-lime"></span>Babel AST</span>
              <span className="text-neutral-700">•</span>
              <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-brand-mint"></span>AI Engine</span>
            </div>

          </div>

          {/* Hero Visual Right: Code Editor Mockup */}
          <div className="lg:col-span-6 w-full">
            <div className="w-full rounded-xl border border-brand-darkBorder bg-[#020503] shadow-2xl overflow-hidden glass-panel">
              
              {/* Window Header */}
              <div className="flex items-center justify-between border-b border-brand-darkBorder/60 bg-[#050b07] px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-red-500/30"></span>
                  <span className="h-3 w-3 rounded-full bg-yellow-500/30"></span>
                  <span className="h-3 w-3 rounded-full bg-green-500/30"></span>
                  <span className="ml-2 font-mono text-[11px] text-neutral-500">HeroSection.tsx</span>
                </div>
                
                {/* Actions */}
                <div className="flex items-center gap-3">
                  {/* Transform Switcher */}
                  <button
                    onClick={() => setIsTransformed(!isTransformed)}
                    className="flex items-center gap-1.5 rounded bg-brand-emerald/10 hover:bg-brand-emerald/20 border border-brand-emerald/20 px-2.5 py-1 font-mono text-[10px] text-brand-mint transition-colors"
                  >
                    <RefreshCw className={`h-3 w-3 ${isTransformed ? "rotate-180" : ""} transition-transform duration-300`} />
                    {isTransformed ? "Undo AST" : "Run AST"}
                  </button>

                  <button
                    onClick={handleCopyCode}
                    className="rounded p-1 text-neutral-500 hover:text-neutral-400 hover:bg-neutral-800/30"
                    title="Copy Code"
                  >
                    {copiedCode ? <Check className="h-3.5 w-3.5 text-brand-emerald" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>

              {/* Code Display Area */}
              <div className="relative font-mono text-xs sm:text-[13px] leading-relaxed p-5 text-neutral-300 h-[280px] overflow-auto select-none">
                {isTransformed ? (
                  <pre className="animate-fade-in text-brand-mint/90">
                    <div>
                      <span className="text-neutral-600">1</span>{" "}
                      <span className="text-brand-lime">import</span>{" "}
                      <span className="text-white">{"{ useTranslation }"}</span>{" "}
                      <span className="text-brand-lime">from</span>{" "}
                      <span className="text-emerald-400">"react-i18next"</span>
                      <span className="text-white">;</span>
                    </div>
                    <div><span className="text-neutral-600">2</span></div>
                    <div>
                      <span className="text-neutral-600">3</span>{" "}
                      <span className="text-brand-lime">function</span>{" "}
                      <span className="text-white">HeroSection() {"{"}</span>
                    </div>
                    <div className="bg-brand-emerald/5 border-l-2 border-brand-emerald px-1">
                      <span className="text-neutral-600">4</span>{" "}
                      <span className="text-brand-emerald">  const</span>{" "}
                      <span className="text-white">{"{ t } = "}</span>
                      <span className="text-brand-lime">useTranslation</span>
                      <span className="text-white">();</span>
                    </div>
                    <div>
                      <span className="text-neutral-600">5</span>{" "}
                      <span className="text-brand-lime">  return</span>{" "}
                      <span className="text-white">{"("}</span>
                    </div>
                    <div>
                      <span className="text-neutral-600">6</span>{" "}
                      <span className="text-white">    &lt;&gt;</span>
                    </div>
                    <div className="bg-brand-emerald/5 border-l-2 border-brand-emerald px-1">
                      <span className="text-neutral-600">7</span>{" "}
                      <span className="text-white">      &lt;h1&gt;{"{"}</span>
                      <span className="text-brand-lime">t</span>
                      <span className="text-white">{"("}</span>
                      <span className="text-emerald-400">"Welcome Back"</span>
                      <span className="text-white font-bold">)</span>
                      <span className="text-white">{"}"}&lt;/h1&gt;</span>
                    </div>
                    <div className="bg-brand-emerald/5 border-l-2 border-brand-emerald px-1">
                      <span className="text-neutral-600">8</span>{" "}
                      <span className="text-white">      &lt;p&gt;{"{"}</span>
                      <span className="text-brand-lime">t</span>
                      <span className="text-white">{"("}</span>
                      <span className="text-emerald-400">"The fastest way to..."</span>
                      <span className="text-white">)</span>
                      <span className="text-white">{"}"}&lt;/p&gt;</span>
                    </div>
                    <div className="bg-brand-emerald/5 border-l-2 border-brand-emerald px-1">
                      <span className="text-neutral-600">9</span>{" "}
                      <span className="text-white">      &lt;button&gt;{"{"}</span>
                      <span className="text-brand-lime">t</span>
                      <span className="text-white">{"("}</span>
                      <span className="text-emerald-400">"Get Started"</span>
                      <span className="text-white">)</span>
                      <span className="text-white">{"}"}&lt;/button&gt;</span>
                    </div>
                    <div className="bg-brand-emerald/5 border-l-2 border-brand-emerald px-1">
                      <span className="text-neutral-600">10</span>{" "}
                      <span className="text-white">      &lt;input placeholder={"{"}</span>
                      <span className="text-brand-lime">t</span>
                      <span className="text-white">{"("}</span>
                      <span className="text-emerald-400">"Search products..."</span>
                      <span className="text-white">)</span>
                      <span className="text-white">{"}"} /&gt;</span>
                    </div>
                    <div>
                      <span className="text-neutral-600">11</span>{" "}
                      <span className="text-white">    &lt;/&gt;</span>
                    </div>
                    <div>
                      <span className="text-neutral-600">12</span>{" "}
                      <span className="text-white">  );</span>
                    </div>
                    <div>
                      <span className="text-neutral-600">13</span>{" "}
                      <span className="text-white">{"}"}</span>
                    </div>
                  </pre>
                ) : (
                  <pre className="text-neutral-400">
                    <div><span className="text-neutral-600">1</span> <span className="text-neutral-500">// src/components/HeroSection.tsx</span></div>
                    <div><span className="text-neutral-600">2</span> <span className="text-brand-lime">function</span> <span className="text-white">HeroSection() {"{"}</span></div>
                    <div><span className="text-neutral-600">3</span> <span className="text-brand-lime">  return</span> <span className="text-white">(</span></div>
                    <div><span className="text-neutral-600">4</span> <span className="text-white">    &lt;&gt;</span></div>
                    <div className="bg-red-950/20 border-l-2 border-red-500/40 px-1">
                      <span className="text-neutral-600">5</span>{" "}
                      <span className="text-white">      &lt;h1&gt;</span>
                      <span className="text-yellow-200">Welcome Back</span>
                      <span className="text-white">&lt;/h1&gt;</span>
                    </div>
                    <div className="bg-red-950/20 border-l-2 border-red-500/40 px-1">
                      <span className="text-neutral-600">6</span>{" "}
                      <span className="text-white">      &lt;p&gt;</span>
                      <span className="text-yellow-200">The fastest way to build your product</span>
                      <span className="text-white">&lt;/p&gt;</span>
                    </div>
                    <div className="bg-red-950/20 border-l-2 border-red-500/40 px-1">
                      <span className="text-neutral-600">7</span>{" "}
                      <span className="text-white">      &lt;button&gt;</span>
                      <span className="text-yellow-200">Get Started</span>
                      <span className="text-white">&lt;/button&gt;</span>
                    </div>
                    <div className="bg-red-950/20 border-l-2 border-red-500/40 px-1">
                      <span className="text-neutral-600">8</span>{" "}
                      <span className="text-white">      &lt;input placeholder=</span>
                      <span className="text-yellow-200">"Search products..."</span>
                      <span className="text-white"> /&gt;</span>
                    </div>
                    <div><span className="text-neutral-600">9</span> <span className="text-white">    &lt;/&gt;</span></div>
                    <div><span className="text-neutral-600">10</span> <span className="text-white">  );</span></div>
                    <div><span className="text-neutral-600">11</span> <span className="text-white">{"}"}</span></div>
                  </pre>
                )}
              </div>

              {/* Status bar */}
              <div className="border-t border-brand-darkBorder/60 bg-[#050b07] px-4 py-2 flex items-center justify-between text-[11px] text-neutral-500">
                <span className="flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${isTransformed ? "bg-brand-emerald animate-pulse" : "bg-neutral-600"}`}></span>
                  Status: {isTransformed ? "i18n Transformation Applied" : "Awaiting Transform"}
                </span>
                <span>UTF-8 • TSX</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
