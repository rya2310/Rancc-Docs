export interface DocSection {
  id: string;
  title: string;
  category: string;
  description: string;
  toc: { id: string; text: string; level: number }[];
  contentHtml: string; // We can embed formatted HTML strings or structured content
  previousId?: string;
  nextId?: string;
}

export const docCategories = [
  { name: "Getting Started", items: ["introduction", "installation", "quick-start", "configuration"] },
  { name: "Core Commands", items: ["scan", "translate", "setup", "transform"] },
  { name: "Utility Commands", items: ["check", "clean", "stats"] },
  { name: "Reference", items: ["providers", "languages", "examples", "faq"] }
];

export const docsData: Record<string, DocSection> = {
  "introduction": {
    id: "introduction",
    title: "Introduction",
    category: "Getting Started",
    description: "Learn about RanCC, the React-first internationalization CLI.",
    previousId: undefined,
    nextId: "installation",
    toc: [
      { id: "what-is-rancc", text: "What is RanCC?", level: 2 },
      { id: "how-it-works", text: "How does it work?", level: 2 },
      { id: "why-rancc", text: "Why RanCC?", level: 2 }
    ],
    contentHtml: `
      <h2>What is RanCC?</h2>
      <p>RanCC is a <strong>React-first CLI tool</strong> designed to take the manual labor out of internationalizing your React applications. Rather than manually hunting down hardcoded strings, creating locale keys, configuring libraries, and translating files one line at a time, RanCC automates the entire flow from scanning to AST-based component rewriting and AI translations.</p>
      
      <div class="note-box my-6 p-4 rounded-lg bg-brand-emerald/10 border border-brand-emerald/30 text-brand-mint text-sm">
        <strong>React Exclusivity:</strong> RanCC is built strictly for React + react-i18next applications. It focuses 100% of its parsing intelligence on React component models, JSX/TSX syntax, and the useTranslation hooks API.
      </div>

      <h2>How does it work?</h2>
      <p>RanCC breaks the i18n setup down into four automated stages:</p>
      <ol class="list-decimal pl-6 space-y-2 my-4">
        <li><strong>Scan:</strong> Parses your codebase using Babel AST analysis to locate every hardcoded UI text node and translatable HTML attribute.</li>
        <li><strong>Translate:</strong> Batches identified strings and runs them through advanced AI models (Groq, OpenAI, Anthropic, Gemini, OpenRouter) to generate accurate, context-aware translations.</li>
        <li><strong>Setup:</strong> Installs required react-i18next setups, generates translations files, and links them to your app entry point automatically.</li>
        <li><strong>Transform:</strong> Uses Babel's AST transformation engine to rewrite your JSX files to use the <code>t()</code> translation hook.</li>
      </ol>

      <h2>Why RanCC?</h2>
      <p>Traditional internationalization requires developer days of repetitive, error-prone boilerplate. Developers must manually wrap text nodes, import translate hooks, keep separate locale JSON files synced, and translate strings out of context. RanCC does all this on autopilot, turning days of work into minutes.</p>
    `
  },
  "installation": {
    id: "installation",
    title: "Installation",
    category: "Getting Started",
    description: "Install RanCC globally or locally inside your React workspace.",
    previousId: "introduction",
    nextId: "quick-start",
    toc: [
      { id: "global-installation", text: "Global Installation", level: 2 },
      { id: "package-managers", text: "Alternative Package Managers", level: 2 },
      { id: "local-installation", text: "Local Installation", level: 2 }
    ],
    contentHtml: `
      <h2>Global Installation</h2>
      <p>Install RanCC globally using your preferred package manager to run the CLI commands from anywhere in your terminal.</p>
      
      <pre><code>npm install -g rancc</code></pre>
      
      <h2>Alternative Package Managers</h2>
      <p>If you use <strong>Bun</strong> or <strong>pnpm</strong>, install the package using the following commands:</p>
      
      <p><strong>Bun:</strong></p>
      <pre><code>bun add -g rancc</code></pre>
      
      <p><strong>pnpm:</strong></p>
      <pre><code>pnpm add -g rancc</code></pre>

      <h2>Local Installation</h2>
      <p>If you prefer to install it as a devDependency in your React project, run:</p>
      <pre><code>npm install --save-dev rancc</code></pre>
      <p>Once installed locally, you can trigger commands using <code>npx</code>:</p>
      <pre><code>npx rancc init</code></pre>
    `
  },
  "quick-start": {
    id: "quick-start",
    title: "Quick Start",
    category: "Getting Started",
    description: "Get your React app internationalized in 5 simple steps.",
    previousId: "installation",
    nextId: "configuration",
    toc: [
      { id: "step-1-init", text: "1. Initialize RanCC", level: 2 },
      { id: "step-2-scan", text: "2. Scan Codebase", level: 2 },
      { id: "step-3-translate", text: "3. Translate Content", level: 2 },
      { id: "step-4-setup", text: "4. Generate i18n Configuration", level: 2 },
      { id: "step-5-transform", text: "5. Rewrite Components", level: 2 }
    ],
    contentHtml: `
      <h2>5-Step Quick Start</h2>
      <p>Follow these steps from your React project's root folder to internationalize your codebase instantly:</p>

      <h3 id="step-1-init">1. Initialize RanCC</h3>
      <p>Run the setup wizard to answer config questions:</p>
      <pre><code>rancc init</code></pre>

      <h3 id="step-2-scan">2. Scan Codebase</h3>
      <p>Extract all hardcoded UI strings into translation keys:</p>
      <pre><code>rancc scan</code></pre>

      <h3 id="step-3-translate">3. Translate Content</h3>
      <p>Run AI translation to translate your extracted strings (make sure to set API keys in <code>.env</code>):</p>
      <pre><code>rancc translate</code></pre>

      <h3 id="step-4-setup">4. Generate i18n Configuration</h3>
      <p>Set up your locales directories and create the required <code>i18n.ts</code> bundle:</p>
      <pre><code>rancc setup</code></pre>

      <h3 id="step-5-transform">5. Rewrite Components</h3>
      <p>Automatically rewrite your files to use <code>useTranslation()</code> and the <code>t()</code> call. Preview first using <code>--dry-run</code>:</p>
      <pre><code>rancc transform --dry-run
rancc transform --backup</code></pre>
    `
  },
  "configuration": {
    id: "configuration",
    title: "Configuration",
    category: "Getting Started",
    description: "Details on auto-i18n-config.json and API environment variables.",
    previousId: "quick-start",
    nextId: "scan",
    toc: [
      { id: "config-file", text: "auto-i18n-config.json", level: 2 },
      { id: "config-fields", text: "Configuration Fields", level: 2 },
      { id: "api-keys", text: "API Keys & Environment Variables", level: 2 }
    ],
    contentHtml: `
      <h2>auto-i18n-config.json</h2>
      <p>Running <code>rancc init</code> creates an <code>auto-i18n-config.json</code> in your project root. This file tells RanCC how to process scans and translates.</p>

      <pre><code class="language-json">{
  "sourceLang": "en",
  "targetLang": ["hi", "fr", "de"],
  "provider": "groq",
  "scanProvider": "groq",
  "localeDir": "./locales",
  "i18nLibrary": "react-i18next",
  "ignore": [
    "**/node_modules/**",
    "**/.next/**",
    "**/dist/**",
    "**/build/**"
  ]
}</code></pre>

      <h2>Configuration Fields</h2>
      <table class="min-w-full border-collapse border border-brand-darkBorder text-sm text-left my-6">
        <thead>
          <tr class="bg-brand-darkCard text-white border-b border-brand-darkBorder">
            <th class="p-3 border-r border-brand-darkBorder">Field</th>
            <th class="p-3 border-r border-brand-darkBorder">Type</th>
            <th class="p-3">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="border-b border-brand-darkBorder">
            <td class="p-3 border-r border-brand-darkBorder font-mono text-brand-lime">sourceLang</td>
            <td class="p-3 border-r border-brand-darkBorder">string</td>
            <td class="p-3">The source language code (e.g. <code>"en"</code>).</td>
          </tr>
          <tr class="border-b border-brand-darkBorder">
            <td class="p-3 border-r border-brand-darkBorder font-mono text-brand-lime">targetLang</td>
            <td class="p-3 border-r border-brand-darkBorder">string[]</td>
            <td class="p-3">Array of target language ISO codes to translate into.</td>
          </tr>
          <tr class="border-b border-brand-darkBorder">
            <td class="p-3 border-r border-brand-darkBorder font-mono text-brand-lime">provider</td>
            <td class="p-3 border-r border-brand-darkBorder">string</td>
            <td class="p-3">AI provider for translation tasks (Groq, OpenAI, Gemini, etc.).</td>
          </tr>
          <tr class="border-b border-brand-darkBorder">
            <td class="p-3 border-r border-brand-darkBorder font-mono text-brand-lime">scanProvider</td>
            <td class="p-3 border-r border-brand-darkBorder">string</td>
            <td class="p-3">AI provider for verifying AST scan strings.</td>
          </tr>
          <tr class="border-b border-brand-darkBorder">
            <td class="p-3 border-r border-brand-darkBorder font-mono text-brand-lime">localeDir</td>
            <td class="p-3 border-r border-brand-darkBorder">string</td>
            <td class="p-3">Directory path where target translation JSONs are stored.</td>
          </tr>
        </tbody>
      </table>

      <h2>API Keys & Environment Variables</h2>
      <p>Make sure to add your AI keys in a <code>.env</code> file in your React project root. RanCC automatically loads them at execution time:</p>
      <pre><code>GROQ_API_KEY=your_key_here
OPENAI_API_KEY=your_key_here
GOOGLE_API_KEY=your_key_here
ANTHROPIC_API_KEY=your_key_here
OPENROUTER_API_KEY=your_key_here</code></pre>
    `
  },
  "scan": {
    id: "scan",
    title: "Scan",
    category: "Core Commands",
    description: "Scan your React codebase for hardcoded UI text.",
    previousId: "configuration",
    nextId: "translate",
    toc: [
      { id: "scan-behavior", text: "AST Parsing Behavior", level: 2 },
      { id: "scan-flags", text: "Command Flags", level: 2 },
      { id: "scan-filters", text: "Automatic Filters", level: 2 }
    ],
    contentHtml: `
      <h2>AST Parsing Behavior</h2>
      <p>The <code>rancc scan</code> command parses every <code>.js</code>, <code>.jsx</code>, <code>.ts</code>, and <code>.tsx</code> file using the Babel AST parser. It searches for:
      <ul class="list-disc pl-6 space-y-1 my-4">
        <li>JSX text content (e.g. <code>&lt;h1&gt;Welcome Back&lt;/h1&gt;</code>)</li>
        <li>Translatable attributes (<code>placeholder</code>, <code>alt</code>, <code>title</code>, <code>aria-label</code>)</li>
        <li>Object properties in mapping arrays (e.g. <code>label</code>, <code>description</code>, <code>title</code> keys)</li>
        <li>Notification or popup triggers (<code>toast.error()</code>, <code>alert()</code>)</li>
      </ul>
      </p>

      <h2>Command Flags</h2>
      <pre><code>rancc scan [flags]</code></pre>
      <ul class="list-disc pl-6 space-y-2 my-4">
        <li><code>--ai</code>: Runs an LLM-powered verification layer. Sends candidates in batches to verify whether a string is true UI text or a system config value.</li>
        <li><code>--review</code>: Interactive CLI flow. The terminal lets you review each candidate and approve/disapprove with arrow keys.</li>
      </ul>

      <h2>Automatic Filters</h2>
      <p>To avoid false positives, the scanner filters out:
      <ul class="list-disc pl-6 space-y-1 my-3">
        <li>Tailwind and standard CSS class names</li>
        <li>SVG path data (e.g. strings starting with "M 50,50 L...")</li>
        <li>URLs, paths, file extensions, and hex colors</li>
        <li>Cron expressions, shell commands, and UUIDs</li>
      </ul>
      </p>
    `
  },
  "translate": {
    id: "translate",
    title: "Translate",
    category: "Core Commands",
    description: "Translate your extracted strings into multiple target languages using AI.",
    previousId: "scan",
    nextId: "setup",
    toc: [
      { id: "translation-engine", text: "AI Translation Engine", level: 2 },
      { id: "batch-processing", text: "Batch Processing & Costs", level: 2 },
      { id: "translation-flags", text: "Command Flags", level: 2 }
    ],
    contentHtml: `
      <h2>AI Translation Engine</h2>
      <p>The <code>rancc translate</code> command takes the JSON of source strings created during the scan step and calls your chosen AI provider (e.g. Groq, OpenAI, Gemini) to translate into your configured target languages.</p>
      
      <p>Unlike simple dictionary lookups, the translation engine leverages LLMs to provide context-aware translations. It understands grammatical structure, formal/informal tone, and technical terminology in context.</p>

      <h2>Batch Processing & Costs</h2>
      <p>To prevent rate limits and save API costs, RanCC groups strings into batches of 40-80 candidates per call. This ensures translation speeds are maximized while minimizing token usage.</p>

      <h2>Command Flags</h2>
      <pre><code>rancc translate [flags]</code></pre>
      <ul class="list-disc pl-6 space-y-2 my-4">
        <li><code>--force</code>: Re-translates all strings, ignoring cached translation keys already stored in the locale files.</li>
        <li><code>--provider &lt;name&gt;</code>: Overrides the provider specified in <code>auto-i18n-config.json</code> temporarily.</li>
      </ul>
    `
  },
  "setup": {
    id: "setup",
    title: "Setup",
    category: "Core Commands",
    description: "Configure react-i18next setup files and link translation files.",
    previousId: "translate",
    nextId: "transform",
    toc: [
      { id: "what-setup-does", text: "What Setup Does", level: 2 },
      { id: "generated-files", text: "Generated Setup Output", level: 2 }
    ],
    contentHtml: `
      <h2>What Setup Does</h2>
      <p>The <code>rancc setup</code> command automates the boilerplate configuration of react-i18next in your codebase. Running it will:</p>
      <ol class="list-decimal pl-6 space-y-2 my-4">
        <li>Create the locales directory if it doesn't exist.</li>
        <li>Create standard JSON translation files (e.g. <code>en.json</code>, <code>fr.json</code>) loaded with your translations.</li>
        <li>Generate a clean <code>i18n.ts</code> configuration file mapping fallback languages, detection, and namespace loading.</li>
        <li>Link this configuration to your main entry point file (e.g. <code>index.tsx</code> or <code>main.tsx</code>) by injecting the import header.</li>
      </ol>

      <h2>Generated Setup Output</h2>
      <p>Running the command prints the required dependencies you should install:</p>
      <pre><code>npm install i18next react-i18next i18next-browser-languagedetector</code></pre>
    `
  },
  "transform": {
    id: "transform",
    title: "Transform",
    category: "Core Commands",
    description: "Rewrite React components to use t() hooks dynamically.",
    previousId: "setup",
    nextId: "check",
    toc: [
      { id: "ast-rewriting", text: "AST Rewriting Engine", level: 2 },
      { id: "safety-backups", text: "Safety & Backups", level: 2 },
      { id: "transform-flags", text: "Command Flags", level: 2 }
    ],
    contentHtml: `
      <h2>AST Rewriting Engine</h2>
      <p>The <code>rancc transform</code> command parses your source React components into an AST, locates approved hardcoded strings, wraps them in <code>{t("key")}</code> tags, inserts the <code>useTranslation()</code> hook call at the top of your function component, and imports it from <code>react-i18next</code> at the top of the file.</p>
      
      <p>Because it operates directly on the AST, it maintains formatting and doesn't rely on fragile regex string replacement. It works perfectly with TSX, nested JSX, and JSX fragments.</p>

      <h2>Safety & Backups</h2>
      <div class="note-box my-6 p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-200 text-sm">
        <strong>Warning:</strong> Code transformation changes your source files. Always run with <code>--dry-run</code> first, and compile using git or <code>--backup</code>.
      </div>

      <h2>Command Flags</h2>
      <pre><code>rancc transform [flags]</code></pre>
      <ul class="list-disc pl-6 space-y-2 my-4">
        <li><code>--dry-run</code>: Previews the edits in diff format without writing anything to disk.</li>
        <li><code>--backup</code>: Creates <code>*.bak</code> copies of your files before updating them.</li>
        <li><code>--no-import</code>: Skips adding the <code>import { useTranslation } from 'react-i18next'</code> if you handle it globally.</li>
      </ul>
    `
  },
  "check": {
    id: "check",
    title: "Check",
    category: "Utility Commands",
    description: "Validate i18n health and find untranslated keys.",
    previousId: "transform",
    nextId: "clean",
    toc: [
      { id: "i18n-validation", text: "Validation Checks", level: 2 },
      { id: "check-command", text: "Command Usage", level: 2 }
    ],
    contentHtml: `
      <h2>Validation Checks</h2>
      <p>The <code>rancc check</code> command validates the integrity of your internationalization setup. It analyzes:</p>
      <ul class="list-disc pl-6 space-y-2 my-4">
        <li><strong>Missing keys:</strong> Checks if any translation keys exist in your React codebase but are missing from target locale files.</li>
        <li><strong>Untranslated values:</strong> Highlights keys where the translated text matches the source text exactly, which may indicate a skipped AI translation.</li>
        <li><strong>Structural drift:</strong> Confirms if all target JSONs match the exact key-value outline of your primary source language file.</li>
      </ul>

      <h2>Command Usage</h2>
      <pre><code>rancc check</code></pre>
    `
  },
  "clean": {
    id: "clean",
    title: "Clean",
    category: "Utility Commands",
    description: "Prune unused keys from your locale translation files.",
    previousId: "check",
    nextId: "stats",
    toc: [
      { id: "why-clean", text: "Why Clean?", level: 2 },
      { id: "clean-usage", text: "Command Usage", level: 2 }
    ],
    contentHtml: `
      <h2>Why Clean?</h2>
      <p>As you build, update, and remove UI components, many translation keys become orphaned. Over time, these unused translation strings bloat your bundle size and increase cost of future translations.</p>
      <p>The <code>rancc clean</code> command parses your component code, cross-references all <code>t("key")</code> instances with your locale files, and safely prunes strings that are no longer referenced anywhere.</p>

      <h2>Command Usage</h2>
      <pre><code>rancc clean [flags]</code></pre>
      <ul class="list-disc pl-6 space-y-2 my-4">
        <li><code>--dry-run</code>: List orphaned keys without deleting them.</li>
        <li><code>--force</code>: Safely removes the keys from all target files immediately without prompting.</li>
      </ul>
    `
  },
  "stats": {
    id: "stats",
    title: "Stats",
    category: "Utility Commands",
    description: "Check the translation coverage and stats of your app.",
    previousId: "clean",
    nextId: "providers",
    toc: [
      { id: "stats-overview", text: "What stats reports", level: 2 },
      { id: "stats-usage", text: "Command Usage", level: 2 }
    ],
    contentHtml: `
      <h2>What Stats Reports</h2>
      <p>The <code>rancc stats</code> command builds an overview report of your internationalization coverage. It prints:</p>
      <ul class="list-disc pl-6 space-y-2 my-4">
        <li><strong>Coverage Percentage:</strong> Ratio of wrapped text to estimated hardcoded strings.</li>
        <li><strong>File Breakdown:</strong> List of components showing how many keys they reference.</li>
        <li><strong>Language Completeness:</strong> Progress meters for target translation completion rates.</li>
        <li><strong>Translation Cost Summary:</strong> Estimated token expenses spent on AI calls.</li>
      </ul>

      <h2>Command Usage</h2>
      <pre><code>rancc stats</code></pre>
    `
  },
  "providers": {
    id: "providers",
    title: "Providers",
    category: "Reference",
    description: "Manage LLM API providers and select models.",
    previousId: "stats",
    nextId: "languages",
    toc: [
      { id: "supported-providers", text: "Supported Providers", level: 2 },
      { id: "model-recommendations", text: "Model Recommendations", level: 2 }
    ],
    contentHtml: `
      <h2>Supported Providers</h2>
      <p>RanCC integrates with top-tier inference providers. Each provider uses custom prompt engineering to return clean, standardized translation JSON files without parsing errors.</p>
      
      <table class="min-w-full border-collapse border border-brand-darkBorder text-sm text-left my-6">
        <thead>
          <tr class="bg-brand-darkCard text-white border-b border-brand-darkBorder">
            <th class="p-3 border-r border-brand-darkBorder">Provider</th>
            <th class="p-3 border-r border-brand-darkBorder">Env Variable</th>
            <th class="p-3">Recommended Use Case</th>
          </tr>
        </thead>
        <tbody>
          <tr class="border-b border-brand-darkBorder">
            <td class="p-3 border-r border-brand-darkBorder font-bold text-brand-emerald">Groq</td>
            <td class="p-3 border-r border-brand-darkBorder font-mono text-xs">GROQ_API_KEY</td>
            <td class="p-3">Super-fast heuristic scans and low-latency translations. Very cheap.</td>
          </tr>
          <tr class="border-b border-brand-darkBorder">
            <td class="p-3 border-r border-brand-darkBorder font-bold text-brand-emerald">OpenAI</td>
            <td class="p-3 border-r border-brand-darkBorder font-mono text-xs">OPENAI_API_KEY</td>
            <td class="p-3">Extremely reliable translations using <code>gpt-4o-mini</code>.</td>
          </tr>
          <tr class="border-b border-brand-darkBorder">
            <td class="p-3 border-r border-brand-darkBorder font-bold text-brand-emerald">Google Gemini</td>
            <td class="p-3 border-r border-brand-darkBorder font-mono text-xs">GOOGLE_API_KEY</td>
            <td class="p-3">Large context window calls using <code>gemini-1.5-flash</code>.</td>
          </tr>
          <tr class="border-b border-brand-darkBorder">
            <td class="p-3 border-r border-brand-darkBorder font-bold text-brand-emerald">Anthropic</td>
            <td class="p-3 border-r border-brand-darkBorder font-mono text-xs">ANTHROPIC_API_KEY</td>
            <td class="p-3">Creative translations and high precision using <code>claude-3-5-sonnet</code>.</td>
          </tr>
        </tbody>
      </table>

      <h2>Model Recommendations</h2>
      <p>For best results:</p>
      <ul class="list-disc pl-6 space-y-1 my-3">
        <li><strong>For Scan verification:</strong> Use a fast, cost-effective model like Groq (<code>llama-3-8b-8192</code>) or OpenAI (<code>gpt-4o-mini</code>).</li>
        <li><strong>For Translation:</strong> Use high-accuracy models like Gemini 1.5 Flash or GPT-4o-mini to get natural idiomatic phrasing.</li>
      </ul>
    `
  },
  "languages": {
    id: "languages",
    title: "Languages",
    category: "Reference",
    description: "List of supported language codes and country formats.",
    previousId: "providers",
    nextId: "examples",
    toc: [
      { id: "supported-locales", text: "Supported Language List", level: 2 },
      { id: "custom-locales", text: "Custom Locale Formatting", level: 2 }
    ],
    contentHtml: `
      <h2>Supported Language List</h2>
      <p>RanCC natively configures and translates the following ISO-639-1 language codes:</p>
      <ul class="grid grid-cols-2 md:grid-cols-3 gap-2 my-4 text-brand-mint">
        <li>✓ English (<code>en</code>)</li>
        <li>✓ Hindi (<code>hi</code>)</li>
        <li>✓ French (<code>fr</code>)</li>
        <li>✓ German (<code>de</code>)</li>
        <li>✓ Spanish (<code>es</code>)</li>
        <li>✓ Italian (<code>it</code>)</li>
        <li>✓ Portuguese (<code>pt</code>)</li>
        <li>✓ Russian (<code>ru</code>)</li>
        <li>✓ Japanese (<code>ja</code>)</li>
        <li>✓ Korean (<code>ko</code>)</li>
        <li>✓ Chinese (<code>zh</code>)</li>
      </ul>

      <h2>Custom Locale Formatting</h2>
      <p>You can use standard country specifiers if you want to support region-specific locales, such as <code>zh-CN</code> (Simplified Chinese) or <code>pt-BR</code> (Brazilian Portuguese). Configure these codes within your <code>targetLang</code> array in the configuration file, and the translation engine will translate accordingly.</p>
    `
  },
  "examples": {
    id: "examples",
    title: "Examples",
    category: "Reference",
    description: "Review real-world AST code transformation examples.",
    previousId: "languages",
    nextId: "faq",
    toc: [
      { id: "simple-component", text: "Simple Component Translation", level: 2 },
      { id: "attributes-component", text: "Handling HTML Attributes", level: 2 }
    ],
    contentHtml: `
      <h2>Simple Component Translation</h2>
      <p>Before RanCC AST transform:</p>
      <pre><code class="language-tsx">function Card() {
  return (
    &lt;div class="border"&gt;
      &lt;h3&gt;New Feature&lt;/h3&gt;
      &lt;p&gt;Explore advanced options&lt;/p&gt;
    &lt;/div&gt;
  );
}</code></pre>
      <p>After RanCC AST transform:</p>
      <pre><code class="language-tsx">import { useTranslation } from "react-i18next";

function Card() {
  const { t } = useTranslation();
  return (
    &lt;div class="border"&gt;
      &lt;h3&gt;{t("New Feature")}&lt;/h3&gt;
      &lt;p&gt;{t("Explore advanced options")}&lt;/p&gt;
    &lt;/div&gt;
  );
}</code></pre>

      <h2>Handling HTML Attributes</h2>
      <p>Before RanCC AST transform:</p>
      <pre><code class="language-tsx">&lt;input type="text" placeholder="Search articles..." /&gt;</code></pre>
      <p>After RanCC AST transform:</p>
      <pre><code class="language-tsx">&lt;input type="text" placeholder={t("Search articles...")} /&gt;</code></pre>
    `
  },
  "faq": {
    id: "faq",
    title: "FAQ",
    category: "Reference",
    description: "Frequently Asked Questions regarding RanCC.",
    previousId: "examples",
    nextId: undefined,
    toc: [
      { id: "other-frameworks", text: "Does it support Vue or Next.js?", level: 2 },
      { id: "context-tokens", text: "How does it handle dynamic values?", level: 2 },
      { id: "api-cost", text: "How much do translations cost?", level: 2 }
    ],
    contentHtml: `
      <h2>Frequently Asked Questions</h2>
      
      <h3 id="other-frameworks">Does it support Vue or Next.js?</h3>
      <p>RanCC is built <strong>exclusively for React</strong> apps utilizing the <code>react-i18next</code> package. It doesn't support Vue, Angular, or other routing-based frameworks like Next.js App Router's custom ` + "`next-intl`" + ` setups yet. It is 100% focused on doing React client-side i18n perfectly.</p>

      <h3 id="context-tokens">How does it handle dynamic values?</h3>
      <p>The AST scanning engine detects variables inside text strings. It automatically extracts them and flags them for review. For template literals like ` + "`Hello ${name}`" + `, it maps them to standard react-i18next interpolation format: <code>t("Hello {{name}}", { name })</code>.</p>

      <h3 id="api-cost">How much do translations cost?</h3>
      <p>Because RanCC uses aggressive request batching and caching, translating a typical 100-string React application into three target languages costs less than $0.05 on OpenAI and is usually completely free when using Groq's free tier credits.</p>
    `
  }
};
