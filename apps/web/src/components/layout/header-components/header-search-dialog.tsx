"use client";

import React, { useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowBigDown, ArrowBigUp, Search, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { useHeaderSearch } from "@/hooks/use-header-search";
import { SEARCH_FILTERS } from "./search-utils";
import { HeaderSearchResults } from "./header-search-results";
import { HeaderSearchPreview } from "./header-search-preview";
import type { HeaderSearchDialogProps } from "./types";

/**
 * Liquid-glass two-pane command palette with live preview inspector,
 * Tab scope cycling, recent history, copyable CLI snippets, and full keyboard navigation.
 */
export function HeaderSearchDialog({
  isOpen,
  onOpen,
  onClose,
  onNavigate,
}: HeaderSearchDialogProps) {
  const instanceId = useId();
  const listboxId = `${instanceId}-listbox`;
  const optionIdPrefix = `${instanceId}-option`;

  const {
    pathname,
    searchInputRef,
    itemRefs,
    searchQuery,
    setSearchQuery,
    activeFilter,
    cycleFilter,
    filterCounts,
    selectedSearchIndex,
    setSelectedSearchIndex,
    groups,
    flatItems,
    isFallback,
    activeItem,
    copiedId,
    handleCopy,
    handleSelectItem,
    handleClearRecent,
  } = useHeaderSearch({ isOpen, onOpen, onClose, onNavigate });

  const activeDescendantId =
    flatItems.length > 0 ? `${optionIdPrefix}-${selectedSearchIndex}` : undefined;
  const activeFilterLabel =
    SEARCH_FILTERS.find((f) => f.value === activeFilter)?.label ?? "All";
  const showScopePill = searchQuery.trim().length > 0 || activeFilter !== "All";
  const isActiveCopied = activeItem ? copiedId === activeItem.id : false;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="header-search-dialog-root"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, pointerEvents: "none" }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[150] flex items-start md:items-center justify-center pt-4 md:pt-0 px-3 sm:px-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-zinc-950/35 dark:bg-black/65 backdrop-blur-[3px]"
          />

          {/* Liquid-Glass Two-Pane Command Palette */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search components, guides, and pages"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[760px] h-[min(536px,80dvh)] flex flex-col rounded-[22px] bg-white/92 dark:bg-[#17171a]/92 backdrop-blur-xl ring-1 ring-black/[0.08] dark:ring-white/[0.11] shadow-[0_1px_0_0_rgba(255,255,255,0.8)_inset,0_28px_80px_-18px_rgba(0,0,0,0.28)] dark:shadow-[0_1px_0_0_rgba(255,255,255,0.14)_inset,0_34px_90px_-14px_rgba(0,0,0,0.9)] overflow-hidden z-10"
          >
            {/* Top Search Input Row */}
            <div className="shrink-0 flex items-center gap-2.5 px-4 sm:px-5 h-14">
              <Search className="w-[18px] h-[18px] text-zinc-400 dark:text-zinc-500 shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-autocomplete="list"
                aria-controls={listboxId}
                aria-activedescendant={activeDescendantId}
                aria-label="Search components, guides, and pages"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search components, guides, pages..."
                className="w-full h-full bg-transparent text-[15px] outline-none text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-500"
              />

              {/* Inline Scope Pill (cycles on click or Tab) */}
              {showScopePill && (
                <button
                  type="button"
                  onClick={() => {
                    cycleFilter(1);
                    searchInputRef.current?.focus();
                  }}
                  aria-label={`Filter scope: ${activeFilterLabel} (${filterCounts[activeFilter]}). Click or press Tab to switch.`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium text-zinc-700 dark:text-zinc-300 bg-black/[0.04] dark:bg-white/[0.07] hover:bg-black/[0.08] dark:hover:bg-white/[0.12] transition-colors cursor-pointer shrink-0"
                >
                  <span>{activeFilterLabel}</span>
                  <span className="font-mono text-[11px] tabular-nums text-zinc-400 dark:text-zinc-500">
                    {filterCounts[activeFilter]}
                  </span>
                  <kbd className="hidden sm:inline-flex items-center justify-center h-4 px-1 rounded bg-black/[0.06] dark:bg-white/[0.08] font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                    ⇥
                  </kbd>
                </button>
              )}

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear search query"
                  title="Clear search query"
                  className="p-1.5 rounded-full hover:bg-black/[0.06] dark:hover:bg-white/[0.08] text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Split Two-Pane Body */}
            <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
              {/* Left Pane: Results List */}
              <div className="relative min-h-0 md:border-r md:border-black/[0.06] md:dark:border-white/[0.07]">
                <HeaderSearchResults
                  groups={groups}
                  query={searchQuery}
                  selectedIndex={selectedSearchIndex}
                  currentPath={pathname}
                  listboxId={listboxId}
                  optionIdPrefix={optionIdPrefix}
                  isFallback={isFallback}
                  onSelectIndex={setSelectedSearchIndex}
                  onSelectItem={handleSelectItem}
                  onClearRecent={handleClearRecent}
                  itemRefs={itemRefs}
                />
              </div>

              {/* Right Pane: Live Preview Inspector */}
              <HeaderSearchPreview
                item={activeItem}
                currentPath={pathname}
                copiedId={copiedId}
                onCopy={handleCopy}
              />
            </div>

            {/* Bottom Utility Bar (non-overlapping flex footer) */}
            <div className="shrink-0 px-3.5 py-2.5 flex items-center justify-between gap-2 relative md:absolute bottom-0 w-full z-11 bg-linear-to-b from-transparent to-white dark:bg-linear-to-b dark:from-transparent dark:to-zinc-900">
              {/* Left: Quick theme toggle pill */}
              <div className="flex items-center gap-1.5">
                <ThemeToggle className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-white/90 dark:bg-zinc-800/90 text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white shadow-xs transition-colors cursor-pointer p-0" />
              </div>

              {/* Right: Contextual Primary Action + Close */}
              <div className="flex items-center gap-1.5">
                <span className="border border-zinc-200/60 dark:border-white/[0.06] px-1 py-1 rounded-sm bg-zinc-100/60 dark:bg-white/[0.06]">
                  <ArrowBigUp className="w-[8px] h-[8px]" />
                </span>
                <span className="border border-zinc-200/60 dark:border-white/[0.06] px-1 py-1 rounded-sm bg-zinc-100/60 dark:bg-white/[0.06]">
                  <ArrowBigDown className="w-[8px] h-[8px]" />
                </span>
                <span className="font-mono text-[12px] text-zinc-900 dark:text-zinc-100 mr-2">Navigate</span>
                {activeItem && (
                  <button
                    type="button"
                    onClick={() => handleSelectItem(activeItem)}
                    className="inline-flex items-center gap-1.5 h-8 text-[12px] font-mono text-zinc-900 dark:text-zinc-100 shadow-xs transition-colors cursor-pointer"
                  >
                    <kbd className="inline-flex items-center justify-center h-4 px-1 rounded bg-black/[0.06] dark:bg-white/[0.1] font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                      ↵
                    </kbd>
                    <span>{isActiveCopied ? "Copied" : activeItem.ctaLabel}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close search dialog"
                  className="inline-flex items-center gap-1.5 h-8 text-[12px] font-mono text-zinc-600 dark:text-zinc-300 shadow-xs transition-colors cursor-pointer"
                >
                  <kbd className="inline-flex items-center justify-center h-4 px-1.5 rounded bg-black/[0.06] dark:bg-white/[0.1] font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                    esc
                  </kbd>
                  <span>Close</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
