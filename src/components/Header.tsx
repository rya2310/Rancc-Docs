import { Search, Menu, X, Globe, BookOpen } from "lucide-react";

interface HeaderProps {
  currentView: "landing" | "docs";
  setView: (view: "landing" | "docs", docPageId?: string) => void;
  openCommandPalette: () => void;
  toggleMobileSidebar?: () => void;
  isMobileSidebarOpen?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  setView,
  openCommandPalette,
  toggleMobileSidebar,
  isMobileSidebarOpen
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-brand-darkBorder bg-brand-darkBg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo and Brand */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => setView("landing")}
            className="flex items-center gap-2.5 transition-opacity hover:opacity-95"
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-brand-emerald/10 border border-brand-emerald/30 text-brand-emerald">
              <Globe className="h-5 w-5" />
              <div className="absolute inset-0 -z-10 rounded-lg bg-brand-emerald/20 blur-sm opacity-50"></div>
            </div>
            <span className="font-sans font-bold text-xl tracking-tight text-white flex items-center gap-1.5">
              RanCC
              <span className="rounded bg-brand-emerald/10 px-1.5 py-0.5 text-[10px] font-medium tracking-normal text-brand-mint border border-brand-emerald/20">
                v1.0.0
              </span>
            </span>
          </button>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => setView("docs", "introduction")}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                currentView === "docs"
                  ? "text-brand-mint"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Docs
            </button>
            <button
              onClick={() => setView("docs", "quick-start")}
              className="rounded-md px-3 py-1.5 text-sm font-medium text-neutral-400 hover:text-white transition-colors"
            >
              Quick Start
            </button>
          </nav>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          {/* Search Button */}
          <button
            onClick={openCommandPalette}
            className="hidden sm:flex items-center gap-3 w-64 rounded-lg bg-[#070e0a] border border-brand-darkBorder px-3 py-1.5 text-left text-xs text-neutral-400 hover:border-brand-emerald/30 hover:text-neutral-300 transition-colors"
          >
            <Search className="h-4 w-4 text-neutral-500" />
            <span className="flex-1">Search documentation...</span>
            <kbd className="pointer-events-none select-none rounded bg-[#13231a] px-1.5 py-0.5 font-mono text-[10px] text-neutral-400 border border-brand-emerald/10">
              Ctrl K
            </kbd>
          </button>

          {/* Mobile Search Button Icon only */}
          <button
            onClick={openCommandPalette}
            className="sm:hidden flex h-9 w-9 items-center justify-center rounded-lg bg-[#070e0a] border border-brand-darkBorder text-neutral-400 hover:text-white hover:border-brand-emerald/30 transition-colors"
          >
            <Search className="h-4 w-4" />
          </button>

          {/* Github Link */}
          <a
            href="https://github.com/ABHI-Theq/RanCC-Scan_Translate_Transform_i18n_for_React_on_autopilot"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#070e0a] border border-brand-darkBorder text-neutral-400 hover:text-white hover:border-brand-emerald/30 transition-all hover:bg-neutral-900/50"
            aria-label="GitHub Repository"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>

          {/* Docs Switch Button */}
          <button
            onClick={() => setView(currentView === "landing" ? "docs" : "landing", "introduction")}
            className="hidden sm:flex items-center gap-1.5 rounded-lg bg-brand-emerald/10 border border-brand-emerald/20 hover:border-brand-emerald/40 hover:bg-brand-emerald/20 px-3.5 py-1.5 text-sm font-medium text-brand-mint transition-colors"
          >
            <BookOpen className="h-4 w-4" />
            {currentView === "landing" ? "Documentation" : "Homepage"}
          </button>

          {/* Mobile Doc Sidebar Toggle */}
          {currentView === "docs" && toggleMobileSidebar && (
            <button
              onClick={toggleMobileSidebar}
              className="md:hidden flex h-9 w-9 items-center justify-center rounded-lg bg-[#070e0a] border border-brand-darkBorder text-neutral-400 hover:text-white hover:border-brand-emerald/30 transition-colors"
              aria-label="Toggle Documentation Sidebar"
            >
              {isMobileSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
