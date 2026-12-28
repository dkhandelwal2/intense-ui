"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Terminal } from "lucide-react";
import type { ComponentConfig } from "@/config/components";
import { getComponentIcon } from "@/config/component-icons";
import { getComponentAddCommand } from "@/config/registry";
import { useSpotlight } from "@/hooks/use-spotlight";
import { getCategoryLabel } from "./constants";

interface ShowcaseCardProps {
  readonly component: ComponentConfig;
  readonly index: number;
  readonly preview: React.ReactNode;
  readonly spanClass?: string;
  readonly searchQuery?: string;
}

function HighlightText({
  text,
  query,
}: {
  readonly text: string;
  readonly query?: string;
}) {
  const trimmed = query?.trim();
  if (!trimmed) return <>{text}</>;

  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));
  const lowerQuery = trimmed.toLowerCase();

  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === lowerQuery ? (
          <mark
            key={`${i}-${part}`}
            className="bg-[var(--theme-primary)]/20 text-[var(--theme-primary)] rounded px-0.5 font-semibold"
          >
            {part}
          </mark>
        ) : (
          <span key={`${i}-${part}`}>{part}</span>
        )
      )}
    </>
  );
}

export function ShowcaseCard({
  component,
  index,
  preview,
  spanClass = "md:col-span-3 lg:col-span-4",
  searchQuery,
}: ShowcaseCardProps) {
  const [copiedCli, setCopiedCli] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);
  const { ref, spotlightProps } = useSpotlight<HTMLDivElement>();
  const shouldReduceMotion = useReducedMotion();

  const Icon = getComponentIcon(component.slug);
  const categoryLabel = getCategoryLabel(component.slug);
  const numberLabel = String(index + 1).padStart(2, "0");

  const handleCopyCli = async () => {
    try {
      await navigator.clipboard.writeText(
        getComponentAddCommand("npm", component.slug)
      );
      setCopiedCli(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => {
        setCopiedCli(false);
        copyTimerRef.current = null;
      }, 1800);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <motion.div
      ref={ref}
      {...spotlightProps}
      layout={!shouldReduceMotion}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`group/card relative flex flex-col justify-between rounded-2xl border border-zinc-200/90 dark:border-white/[0.1] bg-white/90 dark:bg-zinc-950/90 shadow-sm hover:z-30 focus-within:z-30 hover:shadow-xl hover:shadow-black/[0.05] dark:hover:shadow-black/50 hover:border-[var(--theme-primary)]/40 transition-all duration-200 overflow-hidden ${spanClass}`}
    >
      {/* Card Spotlight Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/card:opacity-100 motion-safe:transition-opacity motion-safe:duration-300"
        style={{
          background:
            "radial-gradient(360px circle at var(--spot-x, 50%) var(--spot-y, 30%), color-mix(in srgb, var(--theme-primary) 10%, transparent), transparent 70%)",
        }}
      />

      {/* Top Metadata Strip */}
      <div className="relative z-10 rounded-t-2xl px-4 py-2.5 border-b border-zinc-200/70 dark:border-white/[0.06] flex items-center justify-between gap-2 bg-zinc-50/70 dark:bg-zinc-900/50">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[10px] font-mono font-bold text-zinc-400 dark:text-zinc-500">
            {numberLabel}
          </span>
          <span className="text-zinc-300 dark:text-zinc-700">/</span>
          <Icon className="w-3.5 h-3.5 text-[var(--theme-primary)] shrink-0" />
          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 truncate">
            {categoryLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopyCli}
          title={`Copy install command for ${component.name}`}
          aria-label={`Copy CLI install command for ${component.name}`}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-white/10 text-[10px] font-mono text-zinc-600 dark:text-zinc-400 hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/40 transition-colors cursor-pointer shrink-0"
        >
          {copiedCli ? (
            <>
              <Check className="w-3 h-3 text-emerald-500" />
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                Copied
              </span>
            </>
          ) : (
            <>
              <Terminal className="w-3 h-3" />
              <span>CLI</span>
            </>
          )}
        </button>
      </div>

      {/* Interactive Live Preview Canvas (z-20, overflow-visible so expanding widgets don't clip) */}
      <div
        className="relative z-20 flex-1 flex min-h-[240px] sm:min-h-[260px] w-full items-center justify-center p-5 sm:p-6 border-b border-zinc-200/70 dark:border-white/[0.06] bg-white dark:bg-[#09090b]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(128,128,128,0.18) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      >
        {preview}
      </div>

      {/* Footer Info & Docs Link */}
      <Link
        href={component.href}
        className="relative z-10 shrink-0 p-5 flex flex-col justify-between gap-3 group/link focus:outline-none"
      >
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-bold text-base sm:text-lg tracking-tight text-zinc-950 dark:text-white group-hover/link:text-[var(--theme-primary)] transition-colors">
              <HighlightText text={component.name} query={searchQuery} />
            </h3>
            <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover/link:text-[var(--theme-primary)] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all shrink-0" />
          </div>
          <p
            className={`text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed ${searchQuery?.trim() ? "" : "line-clamp-2 min-h-[2.5rem]"
              }`}
          >
            <HighlightText text={component.description} query={searchQuery} />
          </p>
        </div>

        <span className="text-[11px] font-mono font-semibold text-zinc-500 dark:text-zinc-400 group-hover/link:text-zinc-900 dark:group-hover/link:text-zinc-200 transition-colors">
          Open docs &amp; props →
        </span>
      </Link>
    </motion.div>
  );
}
