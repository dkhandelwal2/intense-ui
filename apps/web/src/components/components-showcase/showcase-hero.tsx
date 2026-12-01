"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Cpu, Search, Terminal, X } from "lucide-react";
import { APP_ROUTES } from "@/config/routes";
import {
  COMPONENT_CATEGORIES,
  type ComponentCategoryId,
} from "./constants";

const QUICK_INIT_CMD = "npx intense-ui@latest init";

interface ShowcaseHeroProps {
  readonly totalCount: number;
  readonly visibleCount: number;
  readonly searchQuery: string;
  readonly onSearchChange: (q: string) => void;
  readonly activeCategory: ComponentCategoryId;
  readonly onCategoryChange: (category: ComponentCategoryId) => void;
  readonly categoryCounts?: Readonly<Partial<Record<ComponentCategoryId, number>>>;
}

export function ShowcaseHero({
  totalCount,
  visibleCount,
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  categoryCounts,
}: ShowcaseHeroProps) {
  const [copiedInit, setCopiedInit] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      searchInputRef.current?.focus();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleCopyInit = async () => {
    try {
      await navigator.clipboard.writeText(QUICK_INIT_CMD);
      setCopiedInit(true);
      window.setTimeout(() => setCopiedInit(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <header className="w-full space-y-8 pt-2 sm:pt-4">
      {/* Top Open Editorial Header + Quick-Install Cluster */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4 max-w-2xl"
        >
          {/* Minimal Telemetry Eyebrow */}
          <div className="inline-flex items-center gap-2.5 text-[11px] font-mono tracking-wider uppercase text-zinc-500 dark:text-zinc-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--theme-primary)] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--theme-primary)]" />
            </span>
            <span className="text-zinc-900 dark:text-zinc-200 font-semibold">
              Open Source Registry
            </span>
            <span className="text-zinc-300 dark:text-zinc-700">/</span>
            <span className="tabular-nums">{totalCount} Modules</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-black tracking-[-0.04em] text-zinc-950 dark:text-white leading-[0.98]">
            Components{" "}
            <span className="bg-gradient-to-r from-[var(--theme-primary)] via-fuchsia-500 to-violet-500 bg-clip-text text-transparent">
              built to feel alive.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl">
            Interactive React &amp; Tailwind primitives with tactile physics, full
            accessibility, and instant CLI installation.
          </p>
        </motion.div>

        {/* Right: Sleek Quick-Install Terminal Pill + Utility Links */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0"
        >
          {/* Frosted CLI Quick-Copy Pill */}
          <div className="relative group/cli">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-0.5 rounded-xl bg-gradient-to-r from-[var(--theme-primary)]/30 via-fuchsia-500/20 to-violet-500/30 opacity-0 group-hover/cli:opacity-100 blur-md transition-opacity duration-300"
            />
            <button
              type="button"
              onClick={handleCopyInit}
              aria-label="Copy init command"
              className="relative flex items-center gap-3 pl-3.5 pr-2.5 py-2 rounded-xl bg-zinc-100/90 dark:bg-zinc-900/90 backdrop-blur-md border border-zinc-200/90 dark:border-white/[0.1] hover:border-[var(--theme-primary)]/50 transition-colors cursor-pointer"
            >
              <span className="font-mono text-xs text-[var(--theme-primary)] font-bold select-none">
                $
              </span>
              <code className="font-mono text-xs text-zinc-800 dark:text-zinc-200">
                {QUICK_INIT_CMD}
              </code>
              <span className="inline-flex items-center justify-center h-6 px-2 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-white/10 text-[10px] font-mono font-semibold text-zinc-600 dark:text-zinc-300">
                {copiedInit ? (
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <Check className="w-3 h-3" />
                    Copied
                  </span>
                ) : (
                  <Copy className="w-3 h-3" />
                )}
              </span>
            </button>
          </div>

          {/* Minimal Action Links */}
          <div className="flex items-center gap-4 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <Link
              href={APP_ROUTES.INSTALLATION}
              className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-white transition-colors"
            >
              <Terminal className="w-3.5 h-3.5 text-[var(--theme-primary)]" />
              <span>CLI Guide</span>
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </Link>
            <span className="h-3 w-px bg-zinc-200 dark:bg-zinc-800" />
            <Link
              href={APP_ROUTES.MCP}
              className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-white transition-colors"
            >
              <Cpu className="w-3.5 h-3.5 text-[var(--theme-primary)]" />
              <span>MCP Server</span>
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Modern Glassmorphic Command Dock: Category Tabs + Keyboard Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2 p-1.5 rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/65 backdrop-blur-xl border border-zinc-200/80 dark:border-white/[0.08] shadow-xs">
        {/* Segmented Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter components by category"
          className="flex items-center gap-1 overflow-x-auto max-w-full"
        >
          {COMPONENT_CATEGORIES.map((cat) => {
            const isActive = cat.id === activeCategory;
            const count =
              cat.id === "all" ? totalCount : (categoryCounts?.[cat.id] ?? 0);

            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(cat.id)}
                className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? "text-zinc-950 dark:text-white"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="showcase-category-tab"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-white/10 shadow-xs"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
                <span
                  className={`relative z-10 text-[10px] font-mono tabular-nums px-1.5 py-0.5 rounded-md ${
                    isActive
                      ? "bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200"
                      : "text-zinc-400 dark:text-zinc-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Integrated Command Search Input */}
        <div className="flex items-center gap-2 w-full lg:w-auto">
          <div className="relative flex-1 lg:w-72">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape" && searchQuery.length > 0) {
                  onSearchChange("");
                }
              }}
              placeholder="Search components..."
              aria-label="Filter components"
              className="w-full pl-8.5 pr-14 py-1.5 rounded-xl bg-white/90 dark:bg-zinc-950/80 border border-zinc-200/80 dark:border-white/[0.08] text-xs sm:text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-[var(--theme-primary)]/60 transition-colors"
            />
            {searchQuery.length > 0 ? (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded-md text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <kbd className="pointer-events-none hidden sm:inline-flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 h-5 px-1.5 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-white/10 text-[10px] font-mono text-zinc-400 dark:text-zinc-500">
                /
              </kbd>
            )}
          </div>

          <span className="px-2.5 py-1 rounded-xl bg-white/70 dark:bg-zinc-950/60 border border-zinc-200/60 dark:border-white/[0.06] text-[11px] font-mono text-zinc-500 dark:text-zinc-400 whitespace-nowrap shrink-0 tabular-nums">
            {visibleCount}/{totalCount}
          </span>
        </div>
      </div>
    </header>
  );
}
