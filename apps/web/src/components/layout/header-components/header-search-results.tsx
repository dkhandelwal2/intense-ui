"use client";

import React from "react";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import type { HeaderSearchResultsProps } from "./types";

const ACTIVE_PILL_SPRING = {
  type: "spring" as const,
  stiffness: 520,
  damping: 38,
  mass: 0.6,
};

function HighlightedText({ text, query }: { text: string; query: string }) {
  const trimmed = query.trim();
  if (!trimmed) return <>{text}</>;
  const lowerText = text.toLowerCase();
  const lowerQuery = trimmed.toLowerCase();
  const matchIndex = lowerText.indexOf(lowerQuery);
  if (matchIndex === -1) return <>{text}</>;

  const before = text.slice(0, matchIndex);
  const match = text.slice(matchIndex, matchIndex + trimmed.length);
  const after = text.slice(matchIndex + trimmed.length);

  return (
    <>
      {before}
      <mark className="bg-[#E10075]/15 dark:bg-[#FF1F91]/20 text-[#B8005F] dark:text-[#FF5CAE] rounded-sm px-0.5 font-semibold">
        {match}
      </mark>
      {after}
    </>
  );
}

export function HeaderSearchResults({
  groups,
  query,
  selectedIndex,
  currentPath,
  listboxId,
  optionIdPrefix,
  isFallback,
  onSelectIndex,
  onSelectItem,
  onClearRecent,
  itemRefs,
}: HeaderSearchResultsProps) {
  return (
    <div
      id={listboxId}
      role="listbox"
      aria-label="Search results"
      className="h-full overflow-y-auto overscroll-contain px-2.5 py-2.5 space-y-3"
    >
      {isFallback && query.trim() && (
        <p className="px-2.5 pt-1 text-[12.5px] text-zinc-500 dark:text-zinc-400">
          No results for <span className="text-zinc-900 dark:text-zinc-200">&ldquo;{query}&rdquo;</span>
        </p>
      )}

      {groups.map((group) => (
        <div key={group.label} role="group" aria-label={group.label}>
          <div className="flex items-center justify-between px-2.5 pb-1 pt-0.5">
            <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              {group.label}
            </span>
            {group.label === "Recent" && (
              <button
                type="button"
                onClick={onClearRecent}
                className="text-[11px] font-medium text-zinc-400 hover:text-[#C80067] dark:text-zinc-500 dark:hover:text-[#FF4DA6] transition-colors cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex flex-col gap-0.5">
            {group.items.map(({ item, flatIndex, isRecent }) => {
              const isSelected = flatIndex === selectedIndex;
              const isCurrent =
                !item.external && item.category !== "Action" && currentPath === item.href;
              const Icon = isRecent ? Clock : item.icon;

              return (
                <button
                  key={`${group.label}-${item.id}`}
                  id={`${optionIdPrefix}-${flatIndex}`}
                  ref={(el) => {
                    itemRefs.current[flatIndex] = el;
                  }}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => onSelectItem(item)}
                  onMouseEnter={() => onSelectIndex(flatIndex)}
                  className={cn(
                    "relative w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-[10px] text-left transition-colors cursor-pointer",
                    isSelected
                      ? "text-zinc-950 dark:text-white"
                      : "text-zinc-700 dark:text-zinc-300 hover:bg-black/[0.035] dark:hover:bg-white/[0.045]"
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="header-search-active-pill"
                      transition={ACTIVE_PILL_SPRING}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[10px] bg-black/[0.06] dark:bg-white/[0.09] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_0_0_0.5px_rgba(255,255,255,0.1)] pointer-events-none"
                    />
                  )}
                  <div className="relative z-10 flex items-center gap-2.5 min-w-0">
                    <div
                      className={cn(
                        "h-7 w-7 rounded-[8px] bg-gradient-to-br flex items-center justify-center shrink-0 text-white shadow-xs ring-1 ring-white/20",
                        isRecent ? "from-zinc-500 to-zinc-700" : item.iconBg
                      )}
                    >
                      <Icon className="w-3.5 h-3.5" strokeWidth={2} />
                    </div>
                    <span className="text-[13px] font-medium truncate text-zinc-900 dark:text-zinc-100">
                      <HighlightedText text={item.title} query={isFallback ? "" : query} />
                    </span>
                  </div>

                  <span
                    className={cn(
                      "relative z-10 text-[11px] shrink-0 font-normal",
                      isCurrent
                        ? "text-[#C80067] dark:text-[#FF4DA6] font-medium"
                        : "text-zinc-400 dark:text-zinc-500"
                    )}
                  >
                    {isCurrent ? "Current" : item.category}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
