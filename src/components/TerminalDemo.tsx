import { useState, useEffect } from "react";
import { Terminal as TerminalIcon } from "lucide-react";

interface CLICommand {
  cmd: string;
  desc: string;
  output: string[];
}

export const TerminalDemo: React.FC = () => {
  const [selectedCmdIdx, setSelectedCmdIdx] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showOutput, setShowOutput] = useState(false);

  const commands: CLICommand[] = [
    {
      cmd: "rancc init",
      desc: "Run the interactive wizard to set up the configuration",
      output: [
        "🌐 RanCC Configuration Wizard v1.0.0",
        "Source language: en",
        "Target languages: hi, fr, de",
        "Locale folder: ./locales",
        "Translation provider: groq",
        "Scan provider: groq",
        "",
        "✓ auto-i18n-config.json generated successfully!",
        "✨ Ready to scan! Run 'rancc scan' to extract strings."
      ]
    },
    {
      cmd: "rancc scan --ai",
      desc: "Extract UI strings using AST parsing validated by AI",
      output: [
        "🔍 Scanning project for translatable strings...",
        "Babel AST parsed: src/components/Hero.tsx [8 candidates]",
        "Babel AST parsed: src/components/Navbar.tsx [3 candidates]",
        "Babel AST parsed: src/components/Button.tsx [0 candidates]",
        "",
        "🤖 Running AI Verification Pass (Groq / llama-3-8b)...",
        "✓ Accepted 'Welcome Back' (Header Text)",
        "✗ Rejected 'flex items-center gap-2' (CSS string)",
        "✓ Accepted 'Search products...' (Placeholder)",
        "",
        "✓ Scan Complete. 11 translatable strings extracted!"
      ]
    },
    {
      cmd: "rancc translate",
      desc: "Batch translate content with context-aware AI translation",
      output: [
        "🌐 Loading cached translation keys...",
        "Found 11 source strings in locales/en.json",
        "",
        "Calling Groq Translation API (3 target languages)...",
        "  └─ Translate en → hi (Hindi) [Done: 11 keys]",
        "  └─ Translate en → fr (French) [Done: 11 keys]",
        "  └─ Translate en → de (German) [Done: 11 keys]",
        "",
        "✓ locales/hi.json updated.",
        "✓ locales/fr.json updated.",
        "✓ locales/de.json updated.",
        "🎉 Translations successfully synced."
      ]
    },
    {
      cmd: "rancc setup",
      desc: "Output translation catalogs and generate setup module",
      output: [
        "⚙️ Configuring i18n package...",
        "✓ Created src/locales/en.json",
        "✓ Created src/locales/fr.json",
        "✓ Created src/locales/hi.json",
        "✓ Created src/locales/de.json",
        "✓ Generated src/i18n.ts config file",
        "",
        "Injecting import in App EntryPoint:",
        "  Added import './i18n'; at top of src/main.tsx",
        "",
        "✓ Done. Please install dependencies: npm install i18next react-i18next"
      ]
    },
    {
      cmd: "rancc transform --backup",
      desc: "AST rewrite of components to use translation tags",
      output: [
        "⚡ Executing AST Transformation Engine...",
        "✓ Created backup file: src/components/Hero.tsx.bak",
        "✓ Rewriting src/components/Hero.tsx [Added useTranslation, wrapped 4 elements]",
        "✓ Created backup file: src/components/Navbar.tsx.bak",
        "✓ Rewriting src/components/Navbar.tsx [Wrapped 2 elements]",
        "",
        "✓ Done. 2 files updated successfully. App is now localizable."
      ]
    },
    {
      cmd: "rancc check",
      desc: "Verify i18n health and check translation gaps",
      output: [
        "📋 Checking i18n integrity...",
        "Checking src/locales/ for structural drifts...",
        "  └─ hi.json: All 11 keys present.",
        "  └─ fr.json: All 11 keys present.",
        "  └─ de.json: All 11 keys present.",
        "",
        "✓ All keys are in sync. 0 missing translations found."
      ]
    },
    {
      cmd: "rancc stats",
      desc: "Report coverage percentage and completion details",
      output: [
        "📊 RanCC Translation Coverage Report",
        "========================================",
        "Project Coverage : 100.0% (11 / 11 UI strings internationalized)",
        "Components Scan  : 2 / 2 components utilizing t()",
        "Languages Count  : 4 (en, hi, fr, de)",
        "Target Sync Rate : 100.0% complete",
        "========================================"
      ]
    }
  ];

  useEffect(() => {
    // Reset states when a command is selected
    setTypedText("");
    setIsTyping(true);
    setShowOutput(false);

    let currentString = commands[selectedCmdIdx].cmd;
    let idx = 0;
    let timer = setInterval(() => {
      setTypedText((prev) => prev + currentString[idx]);
      idx++;
      if (idx >= currentString.length) {
        clearInterval(timer);
        setIsTyping(false);
        setTimeout(() => {
          setShowOutput(true);
        }, 300);
      }
    }, 40);

    return () => clearInterval(timer);
  }, [selectedCmdIdx]);

  return (
    <section className="py-20 bg-[#040906] border-b border-brand-darkBorder/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono font-bold text-brand-emerald uppercase tracking-wider">
            Interactive Console
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-4">
            Automated CLI Workflow
          </h2>
          <p className="text-neutral-400">
            Click a command from the list below to see how the RanCC engine processes it in the terminal.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* CLI Commands Switcher - Left (4 cols) */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-2 pb-4 lg:pb-0">
            {commands.map((c, idx) => (
              <button
                key={c.cmd}
                onClick={() => {
                  if (!isTyping) setSelectedCmdIdx(idx);
                }}
                disabled={isTyping}
                className={`flex-1 lg:flex-none text-left px-4 py-3 rounded-lg border text-xs sm:text-sm font-mono transition-all shrink-0 ${
                  selectedCmdIdx === idx
                    ? "bg-brand-emerald/10 border-brand-emerald/40 text-brand-mint"
                    : "bg-[#070e0a] border-brand-darkBorder text-neutral-400 hover:border-brand-emerald/20 hover:text-neutral-200"
                }`}
              >
                <div className="font-bold mb-1 flex items-center gap-1.5">
                  <TerminalIcon className="h-3.5 w-3.5" />
                  {c.cmd.split(" ")[1]}
                </div>
                <div className="text-[11px] text-neutral-500 line-clamp-1 leading-normal">
                  {c.desc}
                </div>
              </button>
            ))}
          </div>

          {/* Terminal Box - Right (8 cols) */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="flex-1 w-full rounded-xl border border-brand-darkBorder bg-brand-darkCodeBg shadow-2xl overflow-hidden flex flex-col justify-between">
              
              {/* Window Header */}
              <div className="flex items-center justify-between border-b border-brand-darkBorder/60 bg-[#050b07] px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-neutral-800 border border-brand-darkBorder"></span>
                  <span className="h-2.5 w-2.5 rounded-full bg-neutral-800 border border-brand-darkBorder"></span>
                  <span className="h-2.5 w-2.5 rounded-full bg-neutral-800 border border-brand-darkBorder"></span>
                  <span className="ml-2 font-mono text-[10px] text-neutral-500">rancc-terminal (~/my-react-app)</span>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-neutral-600">
                  <span>bash</span>
                  <span>•</span>
                  <span>1200 x 400</span>
                </div>
              </div>

              {/* Console Body */}
              <div className="flex-1 font-mono text-xs sm:text-sm leading-relaxed p-6 text-neutral-300 min-h-[300px] overflow-y-auto">
                <div className="flex items-center gap-2 text-neutral-500 mb-4">
                  <span>Last login: Sun Jun 7 14:44:02 on ttys001</span>
                </div>

                <div className="space-y-3">
                  {/* Command Row */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-brand-emerald">~</span>
                    <span className="text-brand-lime font-semibold">$</span>
                    <span className="text-white font-medium">{typedText}</span>
                    {isTyping && <span className="h-4 w-1.5 bg-brand-emerald animate-cursor-blink"></span>}
                  </div>

                  {/* Output block */}
                  {showOutput && (
                    <div className="space-y-1 animate-fade-in pl-4 border-l border-brand-darkBorder text-[#eceff1]">
                      {commands[selectedCmdIdx].output.map((line, lineIdx) => {
                        // Color formatting heuristics for logs
                        let lineClass = "text-[#eceff1]";
                        if (line.startsWith("✓")) lineClass = "text-brand-emerald font-medium";
                        else if (line.startsWith("✗") || line.startsWith("Warning") || line.startsWith("🤖")) lineClass = "text-yellow-400";
                        else if (line.startsWith("Calling") || line.startsWith("🔍") || line.startsWith("⚡")) lineClass = "text-brand-mint";
                        else if (line.includes("Done") || line.includes("100%")) lineClass = "text-brand-lime";
                        else if (line.startsWith("  └─") || line.startsWith("Babel AST")) lineClass = "text-neutral-400";
                        
                        return (
                          <div key={lineIdx} className={`${lineClass} min-h-[16px]`}>
                            {line}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Console Footer */}
              <div className="border-t border-brand-darkBorder/60 bg-[#050b07] px-4 py-2 flex items-center justify-between text-[10px] text-neutral-600">
                <span>RanCC Terminal Host</span>
                <span>Active Model: Groq-Llama3</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
