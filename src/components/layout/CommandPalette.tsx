"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import { searchAlgoVerse, type SearchItemCategory } from "@/lib/search";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

const CATEGORY_TONE: Record<
  SearchItemCategory,
  "violet" | "cyan" | "amber" | "pink" | "lime"
> = {
  Algorithm: "violet",
  Scenario: "cyan",
  Practice: "amber",
  Arcade: "pink",
  Tool: "lime",
};

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const results = React.useMemo(() => searchAlgoVerse(query, 8), [query]);

  React.useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  React.useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleSelect = React.useCallback(
    (href: string) => {
      onClose();
      router.push(href);
    },
    [onClose, router]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        results.length > 0 ? (prev + 1) % results.length : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        results.length > 0 ? (prev - 1 + results.length) % results.length : 0
      );
    } else if (e.key === "Enter" && results[activeIndex]) {
      e.preventDefault();
      handleSelect(results[activeIndex].href);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
          role="dialog"
          aria-modal="true"
          aria-label="Search AlgoVerse"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            onKeyDown={handleKeyDown}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-[22px] border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
          >
            {/* Input Bar */}
            <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
              <Search className="h-5 w-5 shrink-0 text-[var(--accent-cyan)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search algorithms, scenarios, quizzes, or tools..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none sm:text-base"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[380px] overflow-y-auto p-2">
              {!query && (
                <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Popular quick jumps
                </div>
              )}

              {results.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-[var(--text-secondary)]">
                  No matches for &ldquo;{query}&rdquo;. Try &ldquo;dijkstra&rdquo;,
                  &ldquo;knapsack&rdquo;, &ldquo;shortest path&rdquo;, or
                  &ldquo;bubble&rdquo;.
                </div>
              ) : (
                <ul role="listbox" className="space-y-1">
                  {results.map((item, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => handleSelect(item.href)}
                          className={cn(
                            "flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer",
                            active
                              ? "bg-[var(--accent-primary)]/15 text-[var(--text-primary)]"
                              : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]"
                          )}
                        >
                          <div className="min-w-0">
                            <div className="truncate font-heading text-sm font-bold text-[var(--text-primary)]">
                              {item.title}
                            </div>
                            <div className="truncate text-xs text-[var(--text-muted)]">
                              {item.subtitle}
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            <Badge tone={CATEGORY_TONE[item.category]}>
                              {item.category}
                            </Badge>
                            {active && (
                              <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                            )}
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer Hints */}
            <div className="hidden sm:flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]/50 px-4 py-2 text-[11px] text-[var(--text-muted)]">
              <span>↑↓ Navigate · Enter Open · Esc Close</span>
              <span>Tip: Press / anywhere to search</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
