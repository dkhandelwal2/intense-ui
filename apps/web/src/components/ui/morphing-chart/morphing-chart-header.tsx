"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ListFilter } from "lucide-react";
import { cn } from "@/lib/utils";
import { MorphingChartBrandIcon, MorphingChartSwitcherIcon } from "@/assets/svg";
import { MORPH_BEZIER, resolveItemAccentColor, withColorAlpha } from "./constants";
import type { SortOrder } from "./morph-geometry";
import type { MorphingChartItem, MorphingChartView } from "./types";

export interface MorphingChartHeaderProps {
  activeView: MorphingChartView;
  iconPlayTrigger: number;
  onReplayIcon: () => void;
  onToggleView: () => void;
  switchToListLabel: string;
  switchToChartLabel: string;
  activeItem: MorphingChartItem | null;
  activeItemIndex: number;
  showFilters: boolean;
  showFilterLabel: boolean;
  filterLabel: string;
  sortOrder: SortOrder;
  onSortChange: (order: SortOrder) => void;
  filterOpen: boolean;
  onFilterOpenChange: React.Dispatch<React.SetStateAction<boolean>>;
  sortDescLabel: string;
  sortAscLabel: string;
  resetFilterLabel: string;
  shouldReduceMotion: boolean | null;
}

export const MorphingChartHeader = React.memo(function MorphingChartHeader({
  activeView,
  iconPlayTrigger,
  onReplayIcon,
  onToggleView,
  switchToListLabel,
  switchToChartLabel,
  activeItem,
  activeItemIndex,
  showFilters,
  showFilterLabel,
  filterLabel,
  sortOrder,
  onSortChange,
  filterOpen,
  onFilterOpenChange,
  sortDescLabel,
  sortAscLabel,
  resetFilterLabel,
  shouldReduceMotion,
}: MorphingChartHeaderProps) {
  const filterWrapRef = useRef<HTMLDivElement>(null);
  const isFilterActive = sortOrder !== "default";

  useEffect(() => {
    if (!filterOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (filterWrapRef.current && !filterWrapRef.current.contains(e.target as Node)) {
        onFilterOpenChange(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onFilterOpenChange(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [filterOpen, onFilterOpenChange]);

  const selectSort = (order: SortOrder) => {
    onSortChange(order);
    onFilterOpenChange(false);
  };

  const accentColor = activeItem
    ? resolveItemAccentColor(activeItem, activeItemIndex)
    : "#FF0084";

  return (
    <div className="relative mb-4 flex items-center justify-between gap-2">
      <button
        type="button"
        onClick={onToggleView}
        onMouseEnter={onReplayIcon}
        aria-label={activeView === "chart" ? switchToListLabel : switchToChartLabel}
        className={cn(
          "group inline-flex h-8 items-center gap-1 rounded-full px-2.5 transition-colors cursor-pointer shrink-0",
          "bg-[#E5E5E7] text-[#1C1C1E] hover:bg-[#DCDCDF]",
          "dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
        )}
      >
        <span className="relative flex h-4 w-4 items-center justify-center">
          <MorphingChartSwitcherIcon view={activeView} playTrigger={iconPlayTrigger} />
        </span>
        <motion.span
          animate={{ rotate: activeView === "list" ? 180 : 0 }}
          transition={{ duration: 0.28, ease: MORPH_BEZIER }}
          className="inline-flex text-zinc-500 dark:text-zinc-400"
        />
      </button>

      {/* Mathematically centered live interactive item readout pill */}
      <div className="pointer-events-none absolute inset-x-14 flex justify-center min-w-0">
        <AnimatePresence mode="wait">
          {activeItem && (
            <motion.div
              key={activeItem.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 4, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4, scale: 0.94 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              style={{ borderColor: withColorAlpha(accentColor, 22) }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 border text-[11px] font-medium max-w-full shadow-xs",
                "bg-white/90 text-zinc-800 dark:bg-zinc-800/90 dark:text-zinc-100"
              )}
            >
              {(activeItem.icon || activeItem.iconKey) && (
                <span className="scale-75 -mx-0.5 shrink-0 inline-flex items-center">
                  {activeItem.icon ??
                    (activeItem.iconKey ? (
                      <MorphingChartBrandIcon iconKey={activeItem.iconKey} />
                    ) : null)}
                </span>
              )}
              <span className="truncate">{activeItem.name}</span>
              <span className="font-semibold tabular-nums" style={{ color: accentColor }}>
                {activeView === "list"
                  ? `${activeItem.percentage}%`
                  : activeItem.formattedAmount}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {showFilters && (
        <div ref={filterWrapRef} className="relative shrink-0">
          <button
            type="button"
            onClick={() => onFilterOpenChange((prev) => !prev)}
            aria-label={filterLabel}
            aria-expanded={filterOpen}
            data-active={isFilterActive ? "true" : "false"}
            className={cn(
              "relative inline-flex items-center justify-center gap-1.5 rounded-full text-[12px] font-medium border transition-colors cursor-pointer",
              showFilterLabel ? "px-3 py-1.5" : "h-8 w-8",
              isFilterActive
                ? "bg-[var(--theme-primary)]/12 border-[var(--theme-primary)]/40 text-[var(--theme-primary)]"
                : "bg-[#E5E5E7] border-transparent text-[#1C1C1E] hover:bg-[#DCDCDF] dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
            )}
          >
            {isFilterActive && (
              <span
                aria-hidden="true"
                className={cn(
                  "h-1.5 w-1.5 rounded-full bg-[var(--theme-primary)]",
                  !showFilterLabel && "absolute top-1 right-1"
                )}
              />
            )}
            {showFilterLabel && <span>{filterLabel}</span>}
            <ListFilter className="w-3.5 h-3.5 opacity-85" strokeWidth={2} />
          </button>

          <AnimatePresence>
            {filterOpen && (
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: -4, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4, scale: 0.96 }}
                transition={{ duration: 0.16 }}
                className={cn(
                  "absolute right-0 top-full mt-1.5 z-40 w-44 rounded-xl p-1.5 border shadow-lg",
                  "bg-white border-zinc-200 dark:bg-zinc-900 dark:border-zinc-700"
                )}
              >
                {(
                  [
                    { id: "desc", label: sortDescLabel },
                    { id: "asc", label: sortAscLabel },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => selectSort(opt.id)}
                    className={cn(
                      "w-full text-left px-2.5 py-1.5 rounded-lg text-[11.5px] font-medium transition-colors cursor-pointer",
                      sortOrder === opt.id
                        ? "bg-[var(--theme-primary)]/12 text-[var(--theme-primary)]"
                        : "text-zinc-600 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:bg-zinc-800/60"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
                {isFilterActive && (
                  <button
                    type="button"
                    onClick={() => selectSort("default")}
                    className="mt-1 pt-1.5 w-full text-left px-2.5 py-1 border-t border-zinc-100 dark:border-zinc-800 text-[11px] font-medium text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors cursor-pointer"
                  >
                    {resetFilterLabel}
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
});
