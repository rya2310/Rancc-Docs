import React from "react";
import { Globe2 } from "lucide-react";

interface Language {
  name: string;
  code: string;
  native: string;
}

export const Languages: React.FC = () => {
  const languages: Language[] = [
    { name: "English", code: "en", native: "English" },
    { name: "Hindi", code: "hi", native: "हिन्दी" },
    { name: "French", code: "fr", native: "Français" },
    { name: "German", code: "de", native: "Deutsch" },
    { name: "Spanish", code: "es", native: "Español" },
    { name: "Italian", code: "it", native: "Italiano" },
    { name: "Portuguese", code: "pt", native: "Português" },
    { name: "Russian", code: "ru", native: "Русский" },
    { name: "Japanese", code: "ja", native: "日本語" },
    { name: "Korean", code: "ko", native: "한국어" },
    { name: "Chinese", code: "zh", native: "中文" }
  ];

  return (
    <section className="py-20 bg-brand-darkBg relative overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-brand-emerald/5 blur-3xl -z-10"></div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono font-bold text-brand-lime uppercase tracking-wider flex items-center justify-center gap-1.5">
            <Globe2 className="h-4 w-4 text-brand-emerald" />
            Global Reach
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-4">
            Supported Languages
          </h2>
          <p className="text-neutral-400">
            Natively configure and translate your React app into major languages with zero setup.
          </p>
        </div>

        {/* Chips Grid */}
        <div className="flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto">
          {languages.map((lang) => (
            <div
              key={lang.code}
              className="flex items-center gap-2.5 rounded-full bg-brand-darkCard border border-brand-darkBorder hover:border-brand-emerald/40 px-5 py-2.5 transition-all hover:-translate-y-0.5 select-none hover:shadow-[0_4px_12px_rgba(16,185,129,0.06)]"
            >
              <span className="font-mono text-xs font-bold text-brand-lime bg-brand-emerald/10 border border-brand-emerald/10 rounded px-1.5 py-0.5">
                {lang.code}
              </span>
              <div>
                <span className="text-sm font-semibold text-white mr-1.5">{lang.name}</span>
                <span className="text-xs text-neutral-500 font-mono">({lang.native})</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
