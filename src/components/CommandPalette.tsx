import React, { useState, useEffect, useRef } from "react";
import { Search, FileText, CornerDownLeft, X } from "lucide-react";
import { docsData } from "../docsData";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (id: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelect
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Filter doc pages based on search query
  const filteredDocs = Object.values(docsData).filter(
    (doc) =>
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setSearchQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredDocs.length));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex(
          (prev) => (prev - 1 + filteredDocs.length) % Math.max(1, filteredDocs.length)
        );
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filteredDocs[selectedIndex]) {
          onSelect(filteredDocs[selectedIndex].id);
          onClose();
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filteredDocs, selectedIndex, onSelect, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-brand-darkBg/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Dialog */}
      <div className="relative w-full max-w-xl overflow-hidden rounded-xl border border-brand-darkBorder bg-brand-darkCard shadow-2xl transition-all animate-fade-in">
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-brand-darkBorder px-4 py-3.5">
          <Search className="h-5 w-5 text-neutral-500" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or search documentation..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSelectedIndex(0);
            }}
            className="flex-1 bg-transparent text-sm text-white placeholder-neutral-500 outline-none"
          />
          <button
            onClick={onClose}
            className="rounded p-1 text-neutral-500 hover:bg-neutral-800/50 hover:text-neutral-400"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[320px] overflow-y-auto p-2">
          {filteredDocs.length > 0 ? (
            filteredDocs.map((doc, index) => (
              <button
                key={doc.id}
                onClick={() => {
                  onSelect(doc.id);
                  onClose();
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-3 text-left transition-colors ${
                  index === selectedIndex
                    ? "bg-brand-emerald/10 text-white"
                    : "text-neutral-400 hover:bg-neutral-900/40 hover:text-white"
                }`}
              >
                <FileText className={`h-4.5 w-4.5 ${index === selectedIndex ? "text-brand-emerald" : "text-neutral-500"}`} />
                <div className="flex-1">
                  <div className="text-xs font-semibold text-brand-mint/90 tracking-wide uppercase mb-0.5">
                    {doc.category}
                  </div>
                  <div className="text-sm font-medium">{doc.title}</div>
                  <div className="text-xs text-neutral-500 mt-0.5 line-clamp-1">{doc.description}</div>
                </div>
                {index === selectedIndex && (
                  <span className="flex items-center gap-1 text-[10px] font-mono text-brand-emerald opacity-80">
                    select <CornerDownLeft className="h-3 w-3" />
                  </span>
                )}
              </button>
            ))
          ) : (
            <div className="py-12 text-center text-sm text-neutral-500">
              No results found for "{searchQuery}"
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="flex items-center justify-between border-t border-brand-darkBorder bg-[#050b07] px-4 py-2 text-[10px] text-neutral-500">
          <div className="flex gap-3">
            <span>
              <kbd className="rounded bg-brand-darkBorder px-1 py-0.5 font-mono text-[9px]">↓↑</kbd> Navigate
            </span>
            <span>
              <kbd className="rounded bg-brand-darkBorder px-1 py-0.5 font-mono text-[9px]">Enter</kbd> Select
            </span>
          </div>
          <span>
            <kbd className="rounded bg-brand-darkBorder px-1 py-0.5 font-mono text-[9px]">ESC</kbd> Close
          </span>
        </div>
      </div>
    </div>
  );
};
