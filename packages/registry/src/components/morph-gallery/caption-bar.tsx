"use client";

import React, { memo } from "react";
import type { LayoutOption, MorphItem } from "./types";

interface CaptionBarProps {
  id: string;
  item: MorphItem | null;
  itemCount: number;
  isOpen: boolean;
  useFanClickPeek: boolean;
  layoutMeta?: LayoutOption;
}

export const CaptionBar = memo(function CaptionBar({
  id,
  item,
  itemCount,
  isOpen,
  useFanClickPeek,
  layoutMeta,
}: CaptionBarProps) {
  const subtitle = item
    ? (isOpen ? item.description : item.subtitle) ?? layoutMeta?.hint
    : useFanClickPeek
      ? "Tap a card to preview, tap again to open"
      : layoutMeta?.hint ?? "Point at a card for its details";

  return (
    <div
      id={id}
      aria-live="polite"
      className="flex min-h-[48px] items-center justify-between gap-3 rounded-2xl border border-zinc-200/90 bg-white px-3.5 py-2 shadow-sm dark:border-white/10 dark:bg-zinc-900/90"
    >
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-zinc-950 tabular-nums dark:text-white">
          {item ? item.title : `${itemCount} cards`}
        </p>
        <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
          {subtitle}
        </p>
      </div>
      <span className="shrink-0 rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-600 tabular-nums dark:bg-white/10 dark:text-zinc-300">
        {item?.meta ?? layoutMeta?.label ?? "Gallery"}
      </span>
    </div>
  );
});
