import React, { useState, useEffect } from "react";
import { Cpu, FileCode2, Binary, Settings2, Code, ArrowDown } from "lucide-react";

interface DiagramNode {
  title: string;
  subtitle: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const ASTDiagram: React.FC = () => {
  const [activeNode, setActiveNode] = useState(0);

  const nodes: DiagramNode[] = [
    {
      title: "React Component",
      subtitle: "Source TSX/JSX Input",
      desc: "Raw React component containing standard text nodes and HTML attributes.",
      icon: FileCode2
    },
    {
      title: "Babel Parser",
      subtitle: "Tokenization Pass",
      desc: "Parses the source code into an Abstract Syntax Tree (AST) structure of nodes.",
      icon: Binary
    },
    {
      title: "AST Analysis",
      subtitle: "Pattern Matching",
      desc: "Filters Tailwind class names, URLs, paths, and queries out, matching only valid UI strings.",
      icon: Cpu
    },
    {
      title: "Transformation Engine",
      subtitle: "AST Nodes Re-Write",
      desc: "Injects useTranslation hook statements, react-i18next import header, and wraps text in t().",
      icon: Settings2
    },
    {
      title: "i18n Component",
      subtitle: "Output React File",
      desc: "The fully modified component is generated from the mutated AST, preserving all styles.",
      icon: Code
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % nodes.length);
    }, 2800);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-brand-darkBg relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold text-brand-lime uppercase tracking-wider">
            Compilation Engine
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-4">
            AST-Powered Transformation
          </h2>
          <p className="text-neutral-400">
            RanCC uses Babel parsers to safely modify your React codebase at the compiler level instead of relying on fragile regular expressions.
          </p>
        </div>

        {/* Pipeline Diagram Grid */}
        <div className="flex flex-col items-center max-w-lg mx-auto relative">
          {nodes.map((node, idx) => {
            const Icon = node.icon;
            const isActive = activeNode === idx;
            return (
              <React.Fragment key={node.title}>
                {/* Node Box */}
                <div
                  className={`w-full p-5 rounded-xl border transition-all duration-500 flex items-center gap-4 ${
                    isActive
                      ? "bg-brand-emerald/10 border-brand-emerald shadow-[0_0_25px_rgba(16,185,129,0.12)] scale-[1.02]"
                      : "bg-[#070e0a] border-brand-darkBorder hover:border-brand-emerald/15 opacity-70"
                  }`}
                >
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border transition-all ${
                    isActive
                      ? "bg-brand-emerald/20 border-brand-emerald text-brand-mint"
                      : "bg-brand-darkBg border-brand-darkBorder text-neutral-500"
                  }`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-semibold text-brand-emerald tracking-wide uppercase">
                        Step 0{idx + 1} • {node.subtitle}
                      </span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-brand-lime animate-pulse"></span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-white mt-0.5">{node.title}</h3>
                    <p className="text-neutral-400 text-xs mt-1 leading-normal">
                      {node.desc}
                    </p>
                  </div>
                </div>

                {/* Connecting arrow if not the last node */}
                {idx < nodes.length - 1 && (
                  <div className="py-4 flex flex-col items-center justify-center">
                    <ArrowDown className={`h-5 w-5 transition-colors duration-500 ${
                      isActive ? "text-brand-lime animate-bounce" : "text-brand-darkBorder"
                    }`} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

      </div>
    </section>
  );
};
