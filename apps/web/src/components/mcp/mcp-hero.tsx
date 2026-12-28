"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Terminal,
} from "lucide-react";
import { componentsConfig } from "@/config/components";
import { MCP_PACKAGE_NAME, MCP_QUICK_COMMAND } from "@/config/mcp";
import { APP_ROUTES } from "@/config/routes";
import { McpBridgeVisual } from "./mcp-bridge-visual";

interface McpHeroProps {
  readonly onConnectClick: () => void;
}

export function McpHero({ onConnectClick }: McpHeroProps) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);
  const activeCount = componentsConfig.filter((c) => c.enabled).length;

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(MCP_QUICK_COMMAND);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2000);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <section className="relative w-full pt-4 sm:pt-8 space-y-12 sm:space-y-14">
      {/* Open, Full-Bleed Editorial Header */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100/90 dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-white/10 text-[11px] font-mono font-semibold text-zinc-700 dark:text-zinc-300 shadow-xs">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--theme-primary)] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--theme-primary)]" />
          </span>
          <span>MODEL CONTEXT PROTOCOL • {MCP_PACKAGE_NAME}</span>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl font-black tracking-[-0.045em] text-zinc-950 dark:text-white leading-[0.96]"
        >
          Prompt your agent.{" "}
          <span className="text-[var(--theme-primary)] block sm:inline">
            Render Intense UI.
          </span>
        </motion.h1>

        <p className="text-sm sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
          Connect Cursor, Claude, Antigravity, or Windsurf to {activeCount}+ physics-driven React components with strict TypeScript contracts and zero hallucinations.
        </p>

        {/* Unified Command & Action Dock */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={handleCopyCommand}
            aria-label="Copy MCP launch command"
            className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-white/10 font-mono text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 transition-colors cursor-pointer shadow-xs"
          >
            <Terminal className="w-3.5 h-3.5 text-[var(--theme-primary)] shrink-0" />
            <span>{MCP_QUICK_COMMAND}</span>
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
            )}
          </button>

          <button
            type="button"
            onClick={onConnectClick}
            className="px-5 py-2.5 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-xs sm:text-sm font-bold hover:opacity-90 transition-opacity inline-flex items-center gap-2 cursor-pointer group shadow-md"
          >
            <span>Connect Client</span>
            <ArrowDown className="w-3.5 h-3.5 translate-y-0 motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5" />
          </button>

          <Link
            href={APP_ROUTES.COMPONENTS}
            className="px-4 py-2.5 rounded-full border border-zinc-200 dark:border-white/[0.12] bg-white/80 dark:bg-zinc-900/70 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:border-[var(--theme-primary)]/50 hover:text-zinc-950 dark:hover:text-white transition-colors inline-flex items-center gap-1.5"
          >
            <span>Registry</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
          </Link>
        </div>
      </div>

      {/* Floating Prompt-to-Component Interactive Sandbox */}
      <McpBridgeVisual />
    </section>
  );
}
