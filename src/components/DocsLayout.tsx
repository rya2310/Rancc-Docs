import { useEffect } from "react";
import { ChevronRight, ArrowLeft, ArrowRight, CornerDownRight } from "lucide-react";
import { docsData, docCategories } from "../docsData";
import type { DocSection } from "../docsData";

interface DocsLayoutProps {
  selectedDocId: string;
  setSelectedDocId: (id: string) => void;
  isMobileSidebarOpen: boolean;
  setIsMobileSidebarOpen: (open: boolean) => void;
}

export const DocsLayout: React.FC<DocsLayoutProps> = ({
  selectedDocId,
  setSelectedDocId,
  isMobileSidebarOpen,
  setIsMobileSidebarOpen
}) => {
  const currentDoc: DocSection = docsData[selectedDocId] || docsData["introduction"];

  // Handle page changes - scroll main content to top
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setIsMobileSidebarOpen(false); // Close sidebar on mobile after selection
  }, [selectedDocId]);

  const handleNextPage = () => {
    if (currentDoc.nextId) {
      setSelectedDocId(currentDoc.nextId);
    }
  };

  const handlePrevPage = () => {
    if (currentDoc.previousId) {
      setSelectedDocId(currentDoc.previousId);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Sidebar Index (3 cols) */}
        <aside
          className={`md:col-span-3 md:sticky md:top-24 max-h-[80vh] overflow-y-auto pr-4 md:block ${
            isMobileSidebarOpen
              ? "fixed inset-0 top-16 z-30 bg-[#030704]/95 px-6 py-6 border-r border-brand-darkBorder overflow-y-auto block"
              : "hidden"
          }`}
        >
          <div className="space-y-6">
            {docCategories.map((cat) => (
              <div key={cat.name} className="space-y-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500">
                  {cat.name}
                </h4>
                <ul className="space-y-1.5 border-l border-brand-darkBorder pl-2.5">
                  {cat.items.map((itemId) => {
                    const item = docsData[itemId];
                    if (!item) return null;
                    const isSelected = selectedDocId === itemId;
                    return (
                      <li key={itemId}>
                        <button
                          onClick={() => setSelectedDocId(itemId)}
                          className={`w-full text-left rounded-md px-2.5 py-1 text-sm font-sans transition-colors ${
                            isSelected
                              ? "bg-brand-emerald/10 text-brand-mint font-semibold"
                              : "text-neutral-400 hover:text-white"
                          }`}
                        >
                          {item.title}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </aside>

        {/* Central Main MDX Reader (6 cols) */}
        <main className="md:col-span-6 lg:col-span-7 border-brand-darkBorder/40 pb-20">
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-xs font-mono text-neutral-500 mb-6 border-b border-brand-darkBorder/40 pb-4">
            <span className="text-neutral-400">Docs</span>
            <ChevronRight className="h-3 w-3" />
            <span className="text-neutral-400">{currentDoc.category}</span>
            <ChevronRight className="h-3 w-3" />
            <span className="text-brand-mint">{currentDoc.title}</span>
          </div>

          {/* Heading Description */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
              {currentDoc.title}
            </h1>
            <p className="text-neutral-400 text-sm sm:text-base font-sans font-medium">
              {currentDoc.description}
            </p>
          </div>

          {/* Rendered HTML content with beautiful prose overrides */}
          <div className="prose-custom text-neutral-300 font-sans text-sm sm:text-[15px] leading-relaxed space-y-6">
            {/* Custom styled elements rendered cleanly */}
            <div
              dangerouslySetInnerHTML={{ __html: currentDoc.contentHtml }}
              className="docs-prose-container"
            />
          </div>

          {/* Prev/Next Page Navigation */}
          <div className="flex items-center justify-between border-t border-brand-darkBorder pt-8 mt-12">
            {currentDoc.previousId ? (
              <button
                onClick={handlePrevPage}
                className="flex items-center gap-2 rounded-lg bg-[#070e0a] border border-brand-darkBorder hover:border-brand-emerald/20 px-4 py-2 text-sm text-neutral-300 hover:text-white transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{docsData[currentDoc.previousId]?.title || "Previous"}</span>
              </button>
            ) : (
              <div></div>
            )}

            {currentDoc.nextId ? (
              <button
                onClick={handleNextPage}
                className="flex items-center gap-2 rounded-lg bg-[#070e0a] border border-brand-darkBorder hover:border-brand-emerald/20 px-4 py-2 text-sm text-neutral-300 hover:text-white transition-colors"
              >
                <span>{docsData[currentDoc.nextId]?.title || "Next"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <div></div>
            )}
          </div>
        </main>

        {/* Right Table of Contents (3 cols) */}
        <aside className="hidden lg:block lg:col-span-2 sticky top-24 max-h-[70vh] overflow-y-auto border-l border-brand-darkBorder/40 pl-4">
          <div className="space-y-4">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-500">
              On This Page
            </h4>
            <ul className="space-y-2.5">
              {currentDoc.toc.map((t) => (
                <li key={t.id} style={{ paddingLeft: `${(t.level - 2) * 12}px` }}>
                  <a
                    href={`#${t.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(t.id)?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="group flex items-start gap-1.5 text-xs text-neutral-400 hover:text-brand-mint transition-colors leading-normal"
                  >
                    <CornerDownRight className="h-3.5 w-3.5 shrink-0 text-neutral-600 group-hover:text-brand-emerald" />
                    <span>{t.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

      </div>

      {/* Global CSS injection inside React for docs elements */}
      <style>{`
        .docs-prose-container h2 {
          font-size: 1.35rem;
          font-weight: 700;
          color: white;
          margin-top: 2rem;
          margin-bottom: 0.75rem;
          border-bottom: 1px solid rgba(16, 185, 129, 0.1);
          padding-bottom: 0.5rem;
          font-family: 'Outfit', sans-serif;
        }
        .docs-prose-container h3 {
          font-size: 1.15rem;
          font-weight: 600;
          color: #e2e8f0;
          margin-top: 1.5rem;
          margin-bottom: 0.5rem;
          font-family: 'Outfit', sans-serif;
        }
        .docs-prose-container p {
          margin-bottom: 1.25rem;
          color: #94a3b8;
          font-family: 'Inter', sans-serif;
        }
        .docs-prose-container pre {
          background-color: #020403;
          border: 1px solid #13231a;
          border-radius: 8px;
          padding: 1rem;
          overflow-x: auto;
          margin-bottom: 1.25rem;
          font-family: 'JetBrains Mono', monospace;
          color: #34d399;
          font-size: 0.85rem;
        }
        .docs-prose-container code:not(pre code) {
          background-color: #070e0a;
          border: 1px solid #13231a;
          color: #a3e635;
          padding: 0.15rem 0.35rem;
          border-radius: 4px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.825rem;
        }
      `}</style>
    </div>
  );
};
