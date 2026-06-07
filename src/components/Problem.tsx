import React from "react";
import { AlertCircle, FileSearch, RefreshCw, Layers, KeyRound } from "lucide-react";

export const Problem: React.FC = () => {
  return (
    <section className="py-20 bg-brand-darkBg relative overflow-hidden">
      {/* Background glowing blob */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-red-950/5 blur-3xl -z-10"></div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-mono font-bold text-red-400 uppercase tracking-widest flex items-center gap-1.5 mb-2">
            <AlertCircle className="h-4 w-4" />
            The Developer Pain
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            React i18n is Painful to Write by Hand
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg">
            Supporting multiple languages should not require rewriting your entire codebase manually.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* React Component with Hardcoded Text (Left - 7 cols) */}
          <div className="lg:col-span-7">
            <div className="w-full rounded-xl border border-red-500/10 bg-[#070404] shadow-2xl overflow-hidden">
              {/* Window Header */}
              <div className="flex items-center justify-between border-b border-red-500/10 bg-[#0c0707] px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-red-500/40"></span>
                  <span className="h-3 w-3 rounded-full bg-yellow-500/40"></span>
                  <span className="h-3 w-3 rounded-full bg-green-500/40"></span>
                  <span className="ml-2 font-mono text-[11px] text-red-400/70">DashboardHeader.tsx (Hardcoded UI Text)</span>
                </div>
              </div>

              {/* Code */}
              <div className="font-mono text-xs sm:text-[13px] leading-relaxed p-5 text-neutral-400 overflow-x-auto select-none">
                <div>
                  <span className="text-neutral-600">1</span>{" "}
                  <span className="text-neutral-500">export function DashboardHeader() {"{"}</span>
                </div>
                <div>
                  <span className="text-neutral-600">2</span>{" "}
                  <span className="text-neutral-500">  return (</span>
                </div>
                <div>
                  <span className="text-neutral-600">3</span>{" "}
                  <span className="text-neutral-500">    &lt;div className="flex justify-between"&gt;</span>
                </div>
                
                {/* Highlighted hardcoded block 1 */}
                <div className="bg-red-500/5 border-l-2 border-red-500 px-1.5">
                  <span className="text-neutral-600">4</span>{" "}
                  <span className="text-neutral-500">      &lt;h1&gt;</span>
                  <span className="text-yellow-100 bg-red-500/10 font-semibold px-1 rounded">Overview Dashboard</span>
                  <span className="text-neutral-500">&lt;/h1&gt;</span>
                </div>
                
                <div className="bg-red-500/5 border-l-2 border-red-500 px-1.5">
                  <span className="text-neutral-600">5</span>{" "}
                  <span className="text-neutral-500">      &lt;p&gt;</span>
                  <span className="text-yellow-100 bg-red-500/10 font-semibold px-1 rounded">Welcome back to your workspace</span>
                  <span className="text-neutral-500">&lt;/p&gt;</span>
                </div>

                <div>
                  <span className="text-neutral-600">6</span>{" "}
                  <span className="text-neutral-500">      &lt;div className="flex gap-2"&gt;</span>
                </div>

                {/* Highlighted hardcoded block 2 */}
                <div className="bg-red-500/5 border-l-2 border-red-500 px-1.5">
                  <span className="text-neutral-600">7</span>{" "}
                  <span className="text-neutral-500">        &lt;button&gt;</span>
                  <span className="text-yellow-100 bg-red-500/10 font-semibold px-1 rounded">Create Project</span>
                  <span className="text-neutral-500">&lt;/button&gt;</span>
                </div>
                
                <div className="bg-red-500/5 border-l-2 border-red-500 px-1.5">
                  <span className="text-neutral-600">8</span>{" "}
                  <span className="text-neutral-500">        &lt;input placeholder=</span>
                  <span className="text-yellow-100 bg-red-500/10 font-semibold px-1 rounded">"Search analytics..."</span>
                  <span className="text-neutral-500"> /&gt;</span>
                </div>

                <div>
                  <span className="text-neutral-600">9</span>{" "}
                  <span className="text-neutral-500">      &lt;/div&gt;</span>
                </div>
                <div>
                  <span className="text-neutral-600">10</span>{" "}
                  <span className="text-neutral-500">    &lt;/div&gt;</span>
                </div>
                <div>
                  <span className="text-neutral-600">11</span>{" "}
                  <span className="text-neutral-500">  );</span>
                </div>
                <div>
                  <span className="text-neutral-600">12</span>{" "}
                  <span className="text-neutral-500">{"}"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pain Point List (Right - 5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Pain Point 1 */}
            <div className="flex items-start gap-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
                <FileSearch className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Manual Code Hunting</h4>
                <p className="text-neutral-400 text-xs sm:text-sm mt-1">
                  Inspecting dozens of files to extract strings by hand is error-prone and takes days of tedious searching.
                </p>
              </div>
            </div>

            {/* Pain Point 2 */}
            <div className="flex items-start gap-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Endless Hook Boilerplate</h4>
                <p className="text-neutral-400 text-xs sm:text-sm mt-1">
                  Injecting `useTranslation()` hooks and `import` statements at the top of every component file manually.
                </p>
              </div>
            </div>

            {/* Pain Point 3 */}
            <div className="flex items-start gap-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
                <KeyRound className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Inconsistent Locale Keys</h4>
                <p className="text-neutral-400 text-xs sm:text-sm mt-1">
                  Maintaining `en.json`, `fr.json`, and `hi.json` files in sync with identical keys is a maintenance nightmare.
                </p>
              </div>
            </div>

            {/* Pain Point 4 */}
            <div className="flex items-start gap-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
                <RefreshCw className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Static Out-of-Context Translators</h4>
                <p className="text-neutral-400 text-xs sm:text-sm mt-1">
                  Translating strings word-by-word with translation tools loses sentence context, leading to poor UI phrasing.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
