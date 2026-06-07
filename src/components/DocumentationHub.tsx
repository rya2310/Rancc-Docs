import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, BookOpen, Terminal, Settings, Cpu, Command, X, Check, Copy, 
  Play, ChevronRight, ShieldCheck, CpuIcon, 
  HelpCircle, Code, ListChecks, FileText, Menu, ChevronLeft, ExternalLink 
} from 'lucide-react';

interface DocsSection {
  id: string;
  title: string;
  category: string;
  breadcrumbs: string[];
  headings: { id: string; text: string }[];
  content: React.ReactNode;
}

export const DocumentationHub: React.FC = () => {
  const [activeDoc, setActiveDoc] = useState<string>('intro');
  const [isPaletteOpen, setIsPaletteOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [playgroundOutput, setPlaygroundOutput] = useState<string[]>([
    'Welcome to RanCC CLI Sandbox Console.',
    'Execute simulated workflows by clicking the buttons in the action pane below.'
  ]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Keyboard shortcut Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const runPlaygroundCommand = (cmd: string) => {
    if (isPlaying) return;
    setIsPlaying(true);
    setPlaygroundOutput(prev => [...prev, `\n$ ${cmd}`]);

    let logs: string[] = [];
    if (cmd === 'rancc init') {
      logs = [
        '🌐 Welcome to RanCC i18n Wizard',
        '? Enter primary codebase type: React Client-Side app',
        '? Select target languages: hi, fr, de',
        '? Select AI provider for translations: Groq (Llama-3)',
        '✔ auto-i18n-config.json generated successfully!',
        '✨ Ready to scan! Run "rancc scan --ai" to verify text.'
      ];
    } else if (cmd === 'rancc scan --ai') {
      logs = [
        '🔍 Parsing React files with Babel AST...',
        '✔ Found mismatch in src/components/Header.tsx:L42',
        '🤖 Running AI Verification Pass (Groq)...',
        '✓ Accepted "Welcome Back" (Header Text)',
        '✗ Rejected "flex items-center gap-2" (CSS string)',
        '✔ Scan Complete. 11 translatable strings extracted!'
      ];
    } else if (cmd === 'rancc translate') {
      logs = [
        '🌐 Fetching locale catalogs...',
        '🧠 Querying AI translation models (3 languages)...',
        '  └─ Translate en → hi (Hindi) [Done: 11 keys]',
        '  └─ Translate en → fr (French) [Done: 11 keys]',
        '  └─ Translate en → de (German) [Done: 11 keys]',
        '✔ locales/*.json synced. AI translation completed.'
      ];
    } else if (cmd === 'rancc transform') {
      logs = [
        '⚡ Executing AST Transformation Engine...',
        '✔ Created backup file: src/components/Hero.tsx.bak',
        '✔ Rewriting src/components/Hero.tsx [Added useTranslation, wrapped 4 elements]',
        '✔ Done. Components updated successfully. App is now localizable.'
      ];
    }

    logs.forEach((log, index) => {
      setTimeout(() => {
        setPlaygroundOutput(prev => [...prev, log]);
        if (index === logs.length - 1) {
          setIsPlaying(false);
        }
      }, (index + 1) * 300);
    });
  };

  const sections: DocsSection[] = [
    {
      id: 'intro',
      category: 'GETTING STARTED',
      breadcrumbs: ['Docs', 'Getting Started', 'Introduction'],
      title: 'Introduction to RanCC',
      headings: [
        { id: 'what-is-rancc', text: 'What is RanCC?' },
        { id: 'core-workflow', text: 'Core Workflow' },
        { id: 'why-rancc', text: 'Why RanCC?' }
      ],
      content: (
        <div className="space-y-6">
          <p id="what-is-rancc" className="text-slate-300 leading-relaxed font-sans text-sm">
            <strong>RanCC</strong> is a React-first internationalization CLI that automates the tedious boilerplate of i18n setup. Rather than wrapping strings and mapping JSONs manually, RanCC parses components at compiler level using Babel, translates catalogs using context-aware AI, and rewrites components on autopilot.
          </p>

          <div className="p-4 rounded-xl bg-primary-emerald/5 border border-primary-emerald/10 flex items-start gap-3 my-4">
            <Cpu className="w-5 h-5 text-primary-emerald mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">React-First Philosophy</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed font-sans">
                RanCC focuses strictly on React + react-i18next. By tailoring its parsing logic entirely to JSX/TSX syntax and useTranslation hooks, it ensures 100% accurate file transformations without cluttering code directories.
              </p>
            </div>
          </div>

          <h3 id="core-workflow" className="text-sm font-bold text-white uppercase tracking-widest font-mono">Core Workflow</h3>
          <ul className="list-disc pl-5 space-y-2 text-xs text-slate-400 leading-relaxed font-sans">
            <li><strong>Scan</strong>: AST-based search finds raw JSX text nodes and translatable HTML attribute keys.</li>
            <li><strong>Translate</strong>: Context-aware AI handles language mapping in structured token batches.</li>
            <li><strong>Setup</strong>: Bootstrap config files and entry file link imports automatically.</li>
            <li><strong>Transform</strong>: Babel engines rewrite components to inject hooks and translation tags safely.</li>
          </ul>

          <h3 id="why-rancc" className="text-sm font-bold text-white uppercase tracking-widest font-mono">Why RanCC?</h3>
          <div className="p-4 rounded-xl bg-black/45 border border-white/5 font-mono text-[11px] leading-relaxed text-slate-400">
            <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg mb-2">
              <span className="text-primary-emerald">1. No Regex replacements</span>
              <span>Operates at compiler AST level</span>
            </div>
            <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg mb-2">
              <span className="text-primary-lime">2. Low API costs</span>
              <span>Batched payloads & cached logs</span>
            </div>
            <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg">
              <span className="text-primary-mint">3. Safety dry-runs</span>
              <span>Compiles and checks code syntax first</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'install',
      category: 'GETTING STARTED',
      breadcrumbs: ['Docs', 'Getting Started', 'Installation'],
      title: 'Installation Guide',
      headings: [
        { id: 'global-install', text: 'Global Install' },
        { id: 'local-install', text: 'Local Install' }
      ],
      content: (
        <div className="space-y-6">
          <h3 id="global-install" className="text-sm font-bold text-white uppercase tracking-widest font-mono">Global Install</h3>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            Deploy RanCC globally to access CLI commands from any terminal shell in your workstation:
          </p>

          <div className="relative group">
            <pre className="bg-black/60 border border-white/5 p-3.5 rounded-xl font-mono text-xs text-slate-200 overflow-x-auto">
              <code>npm install -g rancc</code>
            </pre>
            <button
              onClick={() => copyToClipboard('npm install -g rancc', 'global-npm')}
              className="absolute right-3 top-3.5 p-1 rounded bg-white/5 border border-white/5 text-slate-400 hover:text-white opacity-0 group-hover:opacity-100 transition-all"
            >
              {copiedCode === 'global-npm' ? <Check className="w-3.5 h-3.5 text-primary-emerald" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          <h3 id="local-install" className="text-sm font-bold text-white uppercase tracking-widest font-mono">Local Install</h3>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            Alternatively, deploy as a devDependency in your local React package:
          </p>

          <div className="relative group">
            <pre className="bg-black/60 border border-white/5 p-3.5 rounded-xl font-mono text-xs text-slate-200 overflow-x-auto">
              <code>npm install --save-dev rancc</code>
            </pre>
            <button
              onClick={() => copyToClipboard('npm install --save-dev rancc', 'local-npm')}
              className="absolute right-3 top-3.5 p-1 rounded bg-white/5 border border-white/5 text-slate-400 hover:text-white opacity-0 group-hover:opacity-100 transition-all"
            >
              {copiedCode === 'local-npm' ? <Check className="w-3.5 h-3.5 text-primary-emerald" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      )
    },
    {
      id: 'quickstart',
      category: 'GETTING STARTED',
      breadcrumbs: ['Docs', 'Getting Started', 'Quick Start'],
      title: 'Quick Start Guide',
      headings: [
        { id: 'step-1', text: '1. Initialize Config' },
        { id: 'step-2', text: '2. Scan Files' },
        { id: 'step-3', text: '3. Translate JSONs' },
        { id: 'step-4', text: '4. Transform Code' }
      ],
      content: (
        <div className="space-y-6">
          <h3 id="step-1" className="text-sm font-bold text-white uppercase tracking-widest font-mono">1. Initialize Config</h3>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            Run the interactive configuration wizard to generate config schemas:
          </p>
          <pre className="bg-black/60 border border-white/5 p-3.5 rounded-xl font-mono text-xs text-slate-200">
            <code>rancc init</code>
          </pre>

          <h3 id="step-2" className="text-sm font-bold text-white uppercase tracking-widest font-mono">2. Scan Files</h3>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            Search components and collect hardcoded UI labels:
          </p>
          <pre className="bg-black/60 border border-white/5 p-3.5 rounded-xl font-mono text-xs text-slate-200">
            <code>rancc scan --ai</code>
          </pre>

          <h3 id="step-3" className="text-sm font-bold text-white uppercase tracking-widest font-mono">3. Translate JSONs</h3>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            Call AI translator engines to generate translation catalogs:
          </p>
          <pre className="bg-black/60 border border-white/5 p-3.5 rounded-xl font-mono text-xs text-slate-200">
            <code>rancc translate</code>
          </pre>

          <h3 id="step-4" className="text-sm font-bold text-white uppercase tracking-widest font-mono">4. Transform Code</h3>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            Apply AST mutations to wrap labels in t() translation tags:
          </p>
          <pre className="bg-black/60 border border-white/5 p-3.5 rounded-xl font-mono text-xs text-slate-200">
            <code>rancc transform --backup</code>
          </pre>
        </div>
      )
    },
    {
      id: 'config',
      category: 'GETTING STARTED',
      breadcrumbs: ['Docs', 'Getting Started', 'Configuration'],
      title: 'Configuration Settings Schema',
      headings: [
        { id: 'config-json', text: 'auto-i18n-config.json' },
        { id: 'env-keys', text: 'API Keys Environment' }
      ],
      content: (
        <div className="space-y-6">
          <h3 id="config-json" className="text-sm font-bold text-white uppercase tracking-widest font-mono">auto-i18n-config.json</h3>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            Local setup variables are written to `auto-i18n-config.json` inside your project root:
          </p>
          <pre className="bg-black/60 border border-white/5 p-3.5 rounded-xl font-mono text-xs text-slate-200">
            {`{\n  "sourceLang": "en",\n  "targetLang": ["hi", "fr", "de"],\n  "provider": "groq",\n  "scanProvider": "groq",\n  "localeDir": "./locales",\n  "i18nLibrary": "react-i18next",\n  "ignore": ["**/node_modules/**", "**/dist/**"]\n}`}
          </pre>

          <h3 id="env-keys" className="text-sm font-bold text-white uppercase tracking-widest font-mono">API Keys Environment</h3>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            Set API credentials in a root `.env` file where you run commands. RanCC loads variables dynamically:
          </p>
          <pre className="bg-black/60 border border-white/5 p-3.5 rounded-xl font-mono text-xs text-slate-200">
            <code>GROQ_API_KEY=your_key_here\nOPENAI_API_KEY=your_key_here</code>
          </pre>
        </div>
      )
    },
    {
      id: 'scan',
      category: 'CLI COMMANDS',
      breadcrumbs: ['Docs', 'CLI Commands', 'rancc scan'],
      title: 'rancc scan',
      headings: [
        { id: 'scan-opts', text: 'Scan flags' },
        { id: 'ast-filters', text: 'Tailwind & SVG Filtering' }
      ],
      content: (
        <div className="space-y-6">
          <h3 id="scan-opts" className="text-sm font-bold text-white uppercase tracking-widest font-mono">Scan flags</h3>
          <div className="space-y-2 font-sans text-slate-300 text-xs">
            <pre className="bg-black/60 border border-white/5 p-3 rounded-xl font-mono text-xs">
              <code>rancc scan [flags]</code>
            </pre>
            <p><strong>--ai</strong>: Triggers LLM validation to confirm true UI text segments.</p>
            <p><strong>--review</strong>: Launches an interactive console prompt to approve candidates.</p>
          </div>

          <h3 id="ast-filters" className="text-sm font-bold text-white uppercase tracking-widest font-mono">Tailwind & SVG Filtering</h3>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            Babel AST engines parse components and filter out system parameters, including CSS styles (e.g. Tailwind tags), URL routes, Hex colors, file extensions, and SVG paths, matching only true UI text segments.
          </p>
        </div>
      )
    },
    {
      id: 'translate',
      category: 'CLI COMMANDS',
      breadcrumbs: ['Docs', 'CLI Commands', 'rancc translate'],
      title: 'rancc translate',
      headings: [
        { id: 'translate-info', text: 'AI Payloads' },
        { id: 'translate-flags', text: 'CLI flags' }
      ],
      content: (
        <div className="space-y-6">
          <h3 id="translate-info" className="text-sm font-bold text-white uppercase tracking-widest font-mono">AI Payloads</h3>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            Translates extracted keys using context-aware translation LLMs. Items are grouped in batches of 40-80 candidates to minimize API request speeds and token rates.
          </p>

          <h3 id="translate-flags" className="text-sm font-bold text-white uppercase tracking-widest font-mono">CLI flags</h3>
          <div className="space-y-2 font-mono text-xs text-slate-400">
            <div className="p-3 bg-black/45 border border-white/5 rounded-xl">
              <span className="text-primary-emerald font-bold">rancc translate --force</span>
              <p className="text-slate-400 mt-1 font-sans">Forces re-translation of all values, disregarding cached local maps.</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'setup',
      category: 'CLI COMMANDS',
      breadcrumbs: ['Docs', 'CLI Commands', 'rancc setup'],
      title: 'rancc setup',
      headings: [
        { id: 'i18n-setup', text: 'i18n.ts Configuration' },
        { id: 'main-inject', text: 'main.tsx Injection' }
      ],
      content: (
        <div className="space-y-6">
          <h3 id="i18n-setup" className="text-sm font-bold text-white uppercase tracking-widest font-mono">i18n.ts Configuration</h3>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            Generates standardized locale JSON files inside the locales directory and sets up the bootstrapping file `src/i18n.ts` linking active modules.
          </p>

          <h3 id="main-inject" className="text-sm font-bold text-white uppercase tracking-widest font-mono">main.tsx Injection</h3>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            Injects `import "./i18n"` directly inside your app entry file (e.g. `main.tsx` or `index.tsx`), completing bootstrap configurations in one pass.
          </p>
        </div>
      )
    },
    {
      id: 'transform',
      category: 'CLI COMMANDS',
      breadcrumbs: ['Docs', 'CLI Commands', 'rancc transform'],
      title: 'rancc transform',
      headings: [
        { id: 'transform-run', text: 'Code Mutation' },
        { id: 'backups', text: 'Backup Safety' }
      ],
      content: (
        <div className="space-y-6">
          <h3 id="transform-run" className="text-sm font-bold text-white uppercase tracking-widest font-mono">Code Mutation</h3>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            Rewrites React elements using AST transformations. The engine imports the `useTranslation()` hook inside components and wraps text segments inside JSX templates:
          </p>
          <pre className="bg-black/60 border border-white/5 p-3.5 rounded-xl font-mono text-xs text-slate-200">
            <code>rancc transform --dry-run\nrancc transform --backup</code>
          </pre>

          <h3 id="backups" className="text-sm font-bold text-white uppercase tracking-widest font-mono">Backup Safety</h3>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            To prevent code regression, RanCC generates `.bak` backup copies of original components before running transformation scripts.
          </p>
        </div>
      )
    },
    {
      id: 'check',
      category: 'CLI COMMANDS',
      breadcrumbs: ['Docs', 'CLI Commands', 'rancc check'],
      title: 'rancc check',
      headings: [
        { id: 'check-behavior', text: 'Validation Auditing' }
      ],
      content: (
        <div className="space-y-6">
          <h3 id="check-behavior" className="text-sm font-bold text-white uppercase tracking-widest font-mono">Validation Auditing</h3>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            Validates i18n health across target translation files. Highlights missing keys, structural catalog drift, and untranslated keys matching source values.
          </p>
          <pre className="bg-black/60 border border-white/5 p-3.5 rounded-xl font-mono text-xs text-slate-200">
            <code>rancc check</code>
          </pre>
        </div>
      )
    },
    {
      id: 'clean',
      category: 'CLI COMMANDS',
      breadcrumbs: ['Docs', 'CLI Commands', 'rancc clean'],
      title: 'rancc clean',
      headings: [
        { id: 'clean-behavior', text: 'Orphaned Key Pruning' }
      ],
      content: (
        <div className="space-y-6">
          <h3 id="clean-behavior" className="text-sm font-bold text-white uppercase tracking-widest font-mono">Orphaned Key Pruning</h3>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            Cross-references code calls with translation files and safely prunes orphaned strings to decrease bundle footprints.
          </p>
          <pre className="bg-black/60 border border-white/5 p-3.5 rounded-xl font-mono text-xs text-slate-200">
            <code>rancc clean --dry-run\nrancc clean --force</code>
          </pre>
        </div>
      )
    },
    {
      id: 'stats',
      category: 'CLI COMMANDS',
      breadcrumbs: ['Docs', 'CLI Commands', 'rancc stats'],
      title: 'rancc stats',
      headings: [
        { id: 'stats-behavior', text: 'i18n Coverage Reports' }
      ],
      content: (
        <div className="space-y-6">
          <h3 id="stats-behavior" className="text-sm font-bold text-white uppercase tracking-widest font-mono">i18n Coverage Reports</h3>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            Prints out local coverage percentage meters, file summaries, and target language sync statistics.
          </p>
          <pre className="bg-black/60 border border-white/5 p-3.5 rounded-xl font-mono text-xs text-slate-200">
            <code>rancc stats</code>
          </pre>
        </div>
      )
    },
    {
      id: 'providers',
      category: 'REFERENCE',
      breadcrumbs: ['Docs', 'Reference', 'AI Providers'],
      title: 'AI Providers & Models',
      headings: [
        { id: 'model-mapping', text: 'Default Model Keys' }
      ],
      content: (
        <div className="space-y-6">
          <h3 id="model-mapping" className="text-sm font-bold text-white uppercase tracking-widest font-mono">Default Model Keys</h3>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            RanCC prompts support Groq (Llama-3), OpenAI (GPT-4o-mini), Gemini (Gemini-1.5-flash), and Anthropic (Claude-3-5-sonnet). Select provider configurations inside your json config sheet.
          </p>
        </div>
      )
    },
    {
      id: 'languages',
      category: 'REFERENCE',
      breadcrumbs: ['Docs', 'Reference', 'Supported Languages'],
      title: 'Supported Language Locales',
      headings: [
        { id: 'iso-codes', text: 'Natively Supported Locales' }
      ],
      content: (
        <div className="space-y-6">
          <h3 id="iso-codes" className="text-sm font-bold text-white uppercase tracking-widest font-mono">Natively Supported Locales</h3>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            Supports 11 locales natively: English (en), Hindi (hi), French (fr), German (de), Spanish (es), Italian (it), Portuguese (pt), Russian (ru), Japanese (ja), Korean (ko), and Chinese (zh).
          </p>
        </div>
      )
    },
    {
      id: 'examples',
      category: 'REFERENCE',
      breadcrumbs: ['Docs', 'Reference', 'AST Examples'],
      title: 'AST Transformation Examples',
      headings: [
        { id: 'jsx-text', text: 'Simple JSX text' },
        { id: 'attr-labels', text: 'Attribute Labels' }
      ],
      content: (
        <div className="space-y-6">
          <h3 id="jsx-text" className="text-sm font-bold text-white uppercase tracking-widest font-mono">Simple JSX text</h3>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            Before AST Mutation:
          </p>
          <pre className="bg-black/60 border border-white/5 p-3 rounded-xl font-mono text-xs text-slate-200">
            <code>{`<h1>Welcome Back</h1>`}</code>
          </pre>
          <p className="text-slate-300 text-sm font-sans leading-relaxed mt-2">
            After AST Mutation:
          </p>
          <pre className="bg-black/60 border border-white/5 p-3 rounded-xl font-mono text-xs text-slate-200">
            <code>{`<h1>{t("Welcome Back")}</h1>`}</code>
          </pre>

          <h3 id="attr-labels" className="text-sm font-bold text-white uppercase tracking-widest font-mono">Attribute Labels</h3>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            Attributes like placeholders are mapped automatically:
          </p>
          <pre className="bg-black/60 border border-white/5 p-3 rounded-xl font-mono text-xs text-slate-200">
            <code>{`<input placeholder="Search..." />  ==>  <input placeholder={t("Search...")} />`}</code>
          </pre>
        </div>
      )
    },
    {
      id: 'faq',
      category: 'REFERENCE',
      breadcrumbs: ['Docs', 'Reference', 'FAQ'],
      title: 'Frequently Asked Questions',
      headings: [
        { id: 'qa-1', text: 'Vue support?' },
        { id: 'qa-2', text: 'Dynamic values?' }
      ],
      content: (
        <div className="space-y-6 font-sans">
          <h3 id="qa-1" className="text-sm font-bold text-white uppercase tracking-widest font-mono">Vue support?</h3>
          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
            Q: Does RanCC support Vue or Angular components?<br />
            A: No, RanCC is built exclusively for React + react-i18next client setups. It focuses entirely on optimizing JSX element structures.
          </p>

          <h3 id="qa-2" className="text-sm font-bold text-white uppercase tracking-widest font-mono">Dynamic values?</h3>
          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
            Q: How are variables handled inside strings?<br />
            A: For template literals like `Hello ${'{'}name{'}'}`, the AST scan maps them to standard react-i18next interpolation syntax: `t("Hello {'{{'}name{'}}'}",  {'{ name }'})`.
          </p>
        </div>
      )
    }
  ];

  const currentDoc = sections.find(s => s.id === activeDoc) || sections[0];
  const currentIndex = sections.findIndex(s => s.id === activeDoc);
  const prevDoc = currentIndex > 0 ? sections[currentIndex - 1] : null;
  const nextDoc = currentIndex < sections.length - 1 ? sections[currentIndex + 1] : null;

  const searchResults = sections.filter(s =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative select-none">
      
      {/* Mobile Sidebar Hamburger Toggle */}
      <div className="lg:hidden flex items-center justify-between w-full p-3 bg-black/40 border border-white/5 rounded-xl mb-4">
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="flex items-center gap-2 text-xs font-mono text-slate-300 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5"
        >
          <Menu className="w-4 h-4 text-primary-mint" />
          <span>Documentation Menu</span>
        </button>
        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{currentDoc.title}</span>
      </div>

      {/* Left Navigation Sidebar */}
      <div className={`lg:col-span-3 flex flex-col gap-5 bg-background-card/20 border border-white/5 rounded-2xl p-4 transition-all duration-300 lg:flex ${
        isMobileMenuOpen ? 'flex absolute left-0 right-0 z-30 bg-slate-950/95 top-16 border-white/10 shadow-2xl' : 'hidden lg:relative lg:top-0'
      }`}>
        {/* Interactive Search Box trigger */}
        <button
          onClick={() => {
            setIsPaletteOpen(true);
            setIsMobileMenuOpen(false);
          }}
          className="flex items-center justify-between w-full px-3 py-2 bg-black/40 hover:bg-black/60 transition-all rounded-xl border border-white/5 text-xs text-slate-400"
        >
          <div className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5 text-slate-500" />
            <span>Search docs...</span>
          </div>
          <span className="flex items-center gap-0.5 px-1.5 py-0.5 bg-white/5 rounded text-[10px] font-mono border border-white/5 select-none">
            <Command className="w-2.5 h-2.5" />K
          </span>
        </button>

        {/* Categories */}
        <div className="flex flex-col gap-4">
          {['GETTING STARTED', 'CLI COMMANDS', 'REFERENCE'].map((category) => {
            const catDocs = sections.filter(s => s.category === category);
            if (catDocs.length === 0) return null;
            return (
              <div key={category} className="flex flex-col gap-1.5 font-mono">
                <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase px-2">
                  {category}
                </span>
                {catDocs.map(doc => (
                  <button
                    key={doc.id}
                    onClick={() => {
                      setActiveDoc(doc.id);
                      setIsMobileMenuOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition-all text-left ${
                      activeDoc === doc.id
                        ? 'bg-gradient-to-r from-primary-emerald/10 to-primary-lime/10 border border-primary-emerald/20 text-white font-semibold'
                        : 'text-slate-400 hover:text-slate-200 border border-transparent'
                    }`}
                  >
                    {doc.id === 'intro' && <BookOpen className="w-3.5 h-3.5" />}
                    {doc.id === 'install' && <Settings className="w-3.5 h-3.5" />}
                    {doc.id === 'quickstart' && <Play className="w-3.5 h-3.5" />}
                    {doc.id === 'config' && <Settings className="w-3.5 h-3.5" />}
                    {doc.id === 'scan' && <Search className="w-3.5 h-3.5" />}
                    {doc.id === 'translate' && <Sparkles className="w-3.5 h-3.5" />}
                    {doc.id === 'setup' && <Settings className="w-3.5 h-3.5" />}
                    {doc.id === 'transform' && <Code className="w-3.5 h-3.5" />}
                    {doc.id === 'check' && <ListChecks className="w-3.5 h-3.5" />}
                    {doc.id === 'clean' && <ListChecks className="w-3.5 h-3.5" />}
                    {doc.id === 'stats' && <ListChecks className="w-3.5 h-3.5" />}
                    {doc.id === 'providers' && <CpuIcon className="w-3.5 h-3.5" />}
                    {doc.id === 'languages' && <Globe className="w-3.5 h-3.5" />}
                    {doc.id === 'examples' && <FileText className="w-3.5 h-3.5" />}
                    {doc.id === 'faq' && <HelpCircle className="w-3.5 h-3.5" />}
                    <span className="font-sans">{doc.title}</span>
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Docs Content area */}
      <div className="lg:col-span-5 flex flex-col bg-background-card/10 border border-white/5 rounded-3xl p-5 md:p-8 min-h-[500px] glass-panel">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-500 mb-2.5">
          {currentDoc.breadcrumbs.map((crumb, cidx) => (
            <React.Fragment key={cidx}>
              {cidx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-600" />}
              <span className={cidx === currentDoc.breadcrumbs.length - 1 ? 'text-primary-mint font-bold' : ''}>
                {crumb}
              </span>
            </React.Fragment>
          ))}
        </div>

        <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-5 border-b border-white/5 pb-4 font-heading">
          {currentDoc.title}
        </h1>

        {/* Content body */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDoc}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {currentDoc.content}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Next / Previous Page Navigation */}
        <div className="flex items-center justify-between border-t border-white/5 pt-6 mt-10 text-xs font-mono select-none">
          {prevDoc ? (
            <button
              onClick={() => {
                setActiveDoc(prevDoc.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors bg-white/5 border border-white/5 px-3.5 py-2 rounded-xl"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          {nextDoc ? (
            <button
              onClick={() => {
                setActiveDoc(nextDoc.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors bg-white/5 border border-white/5 px-3.5 py-2 rounded-xl ml-auto"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <div />
          )}
        </div>
      </div>

      {/* Right Sidebar: Table of Contents & Sandbox console */}
      <div className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-24">
        
        {/* Table of Contents */}
        <div className="bg-background-card/20 border border-white/5 rounded-2xl p-5 flex flex-col gap-3 glass-panel">
          <span className="text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase">
            On this page
          </span>
          <div className="flex flex-col gap-2">
            {currentDoc.headings.map((head) => (
              <a
                key={head.id}
                href={`#${head.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById(head.id);
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-xs text-slate-400 hover:text-white hover:underline transition-all flex items-center gap-1.5 font-sans"
              >
                <ChevronRight className="w-3.5 h-3.5 text-slate-600 flex-shrink-0" />
                <span>{head.text}</span>
              </a>
            ))}
          </div>
        </div>

        {/* CLI Live Playground Pane */}
        <div className="flex flex-col bg-black/60 rounded-3xl border border-white/5 overflow-hidden h-[410px] glass-panel">
          {/* Terminal Header */}
          <div className="px-4 py-3 bg-background-card/85 border-b border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-primary-mint" />
              CLI Playground
            </span>
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-primary-emerald border border-emerald-500/20 font-bold uppercase select-none">
              Sandbox Online
            </span>
          </div>

          {/* Terminal Console log */}
          <div className="flex-1 p-4 font-mono text-[11px] leading-relaxed overflow-y-auto bg-black/40 text-slate-300">
            <div className="flex flex-col gap-1.5 whitespace-pre-line">
              {playgroundOutput.map((log, idx) => (
                <div key={idx} className={log.startsWith('$') ? 'text-primary-mint font-bold' : 'text-slate-300'}>
                  {log}
                </div>
              ))}
              {isPlaying && (
                <div className="text-slate-500 animate-pulse mt-1">⠋ Executing command wizard...</div>
              )}
            </div>
          </div>

          {/* Playground commands list */}
          <div className="p-3.5 bg-background-card/45 border-t border-white/5 flex flex-col gap-2">
            <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">
              Interactive Commands
            </span>
            <div className="grid grid-cols-2 gap-2 font-mono">
              <button
                onClick={() => runPlaygroundCommand('rancc init')}
                disabled={isPlaying}
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[10px] text-slate-300 text-left border border-white/5 disabled:opacity-50"
              >
                <span>rancc init</span>
                <Play className="w-2.5 h-2.5 text-primary-lime" />
              </button>
              <button
                onClick={() => runPlaygroundCommand('rancc scan --ai')}
                disabled={isPlaying}
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[10px] text-slate-300 text-left border border-white/5 disabled:opacity-50"
              >
                <span>rancc scan</span>
                <Play className="w-2.5 h-2.5 text-primary-mint" />
              </button>
              <button
                onClick={() => runPlaygroundCommand('rancc translate')}
                disabled={isPlaying}
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[10px] text-slate-300 text-left border border-white/5 disabled:opacity-50"
              >
                <span>rancc sync</span>
                <Play className="w-2.5 h-2.5 text-primary-emerald" />
              </button>
              <button
                onClick={() => runPlaygroundCommand('rancc transform')}
                disabled={isPlaying}
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[10px] text-slate-300 text-left border border-white/5 disabled:opacity-50"
              >
                <span>rancc transform</span>
                <Play className="w-2.5 h-2.5 text-primary-lime" />
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Command Palette Modal */}
      <AnimatePresence>
        {isPaletteOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-xl bg-background-card rounded-2xl border border-white/10 overflow-hidden shadow-2xl relative"
            >
              <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/5 bg-black/40">
                <div className="flex items-center gap-2 flex-1">
                  <Search className="w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search documentation guides..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent border-none outline-none text-slate-200 text-xs w-full font-sans"
                    autoFocus
                  />
                </div>
                <button
                  onClick={() => setIsPaletteOpen(false)}
                  className="p-1 rounded bg-white/5 border border-white/5 text-slate-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Suggestions */}
              <div className="max-h-[300px] overflow-y-auto p-2 flex flex-col gap-1">
                {searchResults.length > 0 ? (
                  searchResults.map(res => (
                    <button
                      key={res.id}
                      onClick={() => {
                        setActiveDoc(res.id);
                        setIsPaletteOpen(false);
                        setSearchQuery('');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="flex items-center justify-between w-full p-3 rounded-xl hover:bg-white/5 text-xs text-slate-300 hover:text-white text-left transition-all"
                    >
                      <div className="flex items-center gap-2.5">
                        <BookOpen className="w-4 h-4 text-slate-500" />
                        <div className="flex flex-col font-sans">
                          <span className="font-bold">{res.title}</span>
                          <span className="text-[10px] text-slate-500 uppercase font-mono mt-0.5">{res.category}</span>
                        </div>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                    </button>
                  ))
                ) : (
                  <div className="p-4 text-center text-xs text-slate-500 font-mono">
                    No matching guides found.
                  </div>
                )}
              </div>

              {/* Command Palette footer */}
              <div className="px-4 py-2 bg-black/40 border-t border-white/5 flex items-center justify-between text-[9px] font-mono text-slate-500 select-none">
                <span>Use mouse or Enter to select</span>
                <span>ESC to close</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
