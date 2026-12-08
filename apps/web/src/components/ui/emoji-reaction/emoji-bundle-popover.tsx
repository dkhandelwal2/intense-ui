"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { EMOJI_CATEGORIES } from "./emoji-bundle";
import type { EmojiCategoryId, EmojiItem } from "./types";

interface EmojiBundlePopoverProps {
  bundle: readonly EmojiItem[];
  onSelect: (emoji: string, event: React.MouseEvent<HTMLButtonElement>) => void;
  onClose: () => void;
}

const PAGE_SIZE = 240;

export function EmojiBundlePopover({
  bundle,
  onSelect,
  onClose,
}: EmojiBundlePopoverProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<EmojiCategoryId>("all");
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);

  useEffect(() => {
    setVisibleLimit(PAGE_SIZE);
  }, [query, category]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bundle.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.emoji.includes(q) ||
        item.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [bundle, category, query]);

  const visibleItems = useMemo(
    () => filtered.slice(0, visibleLimit),
    [filtered, visibleLimit]
  );

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    if (
      visibleLimit < filtered.length &&
      el.scrollTop + el.clientHeight >= el.scrollHeight - 48
    ) {
      setVisibleLimit((prev) => Math.min(filtered.length, prev + PAGE_SIZE));
    }
  };

  return (
    <motion.div
      role="dialog"
      aria-label="Emoji bundle picker"
      initial={{ opacity: 0, y: 8, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.96 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      className="w-[300px] sm:w-[324px] rounded-2xl border border-zinc-200 dark:border-white/12 bg-white/95 dark:bg-zinc-950/95 p-3 shadow-2xl backdrop-blur-xl"
    >
      {/* Search Header */}
      <div className="flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-zinc-900/80 px-2.5 py-1.5">
        <Search className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search ${bundle.length} emojis...`}
          aria-label="Search emojis"
          className="w-full bg-transparent text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close emoji picker"
            className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Category Tabs */}
      <div className="mt-2 flex items-center gap-1 overflow-x-auto pb-1 no-scrollbar">
        {EMOJI_CATEGORIES.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              title={cat.label}
              className={cn(
                "inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer",
                active
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                  : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/80"
              )}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Emoji Grid */}
      <div
        onScroll={handleScroll}
        className="mt-2 grid max-h-44 grid-cols-7 gap-1 overflow-y-auto pr-0.5"
      >
        {visibleItems.length > 0 ? (
          visibleItems.map((item) => (
            <button
              key={`${item.category}-${item.emoji}-${item.name}`}
              type="button"
              title={item.name}
              aria-label={item.name}
              onClick={(e) => onSelect(item.emoji, e)}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-xl transition-transform hover:scale-125 hover:bg-zinc-100 dark:hover:bg-zinc-800 active:scale-95 cursor-pointer"
            >
              {item.emoji}
            </button>
          ))
        ) : (
          <div className="col-span-7 py-6 text-center text-xs text-zinc-400">
            No matching emojis
          </div>
        )}
      </div>

      {/* Count Footer */}
      <div className="mt-1.5 flex items-center justify-between text-[10px] font-mono text-zinc-400">
        <span>
          Showing {visibleItems.length} of {filtered.length}
        </span>
        {visibleLimit < filtered.length && <span>Scroll for more</span>}
      </div>
    </motion.div>
  );
}
