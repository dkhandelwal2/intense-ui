"use client";

import React, { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Check, Copy, Terminal } from "lucide-react";
import { APP_ROUTES } from "@/config/routes";
import { ENABLED_COMPONENTS_COUNT } from "@/config/components";
import { siteConfig } from "@/config/site";
import { HOME_EASE, HOME_INSTALL_TABS } from "./constants";
import { HeroMagneticGrid } from "./hero-magnetic-grid";
import { useHeroScrollProgress } from "./use-hero-scroll-progress";

const WORD_TOP = ["I", "N", "T", "E", "N", "S", "E"] as const;
const WORD_BOTTOM = ["M", "O", "T", "I", "O", "N"] as const;
const INITIAL_PROGRESS_VARS = {
  "--p1": 0,
  "--p2": 0,
} as React.CSSProperties;

export function HomeHero() {
  const [copied, setCopied] = useState(false);
  const runwayRef = useRef<HTMLElement>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const cliCommand = HOME_INSTALL_TABS[0].command;

  useHeroScrollProgress(runwayRef, reducedMotion);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(cliCommand);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }, [cliCommand]);

  return (
    <section
      ref={runwayRef}
      style={INITIAL_PROGRESS_VARS}
      className="relative h-[210svh] w-full overflow-x-clip select-none sm:h-[235svh]"
    >
      {/* Sticky Full-Viewport Portal Stage (no overflow on outer section) */}
      <div className="sticky top-20 flex h-[calc(100svh-5rem)] w-full flex-col items-center justify-between overflow-hidden px-4 pb-8 pt-6 sm:px-6 md:pb-10 md:pt-8">
        {/* Live Magnetic Dot Canvas */}
        <div
          style={{ opacity: "calc(1 - var(--p1) * 0.65)" }}
          className="absolute inset-0 z-0"
        >
          <HeroMagneticGrid accentColor="#FF0084" />
        </div>

        {/* Ambient Center Glow */}
        <div
          aria-hidden="true"
          style={{
            opacity: "calc(0.95 - var(--p1) * 0.85)",
            transform:
              "translate(-50%, -50%) scale(calc(1 + var(--p1) * 1.15))",
          }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] rounded-full bg-[var(--theme-primary)]/16 blur-[140px] dark:bg-[var(--theme-primary)]/22"
        />

        {/* Top Metadata */}
        <div
          style={{ opacity: "clamp(0, calc(1 - var(--p1) * 3.8), 1)" }}
          className="relative z-10 w-full max-w-[1440px]"
        >
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: HOME_EASE }}
            className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground"
          >
            <span>{ENABLED_COMPONENTS_COUNT}+ Primitives</span>
            <span className="hidden sm:inline">Scroll to enter</span>
            <span>React · Tailwind · MIT</span>
          </motion.div>
        </div>

        {/* Lenis-Style Zooming Vector Wordmark (sharp DOM text, no will-change bitmap) */}
        <div
          style={{
            transformOrigin: "50% 28%",
            transform: "scale(calc(1 + var(--p1) * 9))",
            opacity: "clamp(0, calc(1 - var(--p2) * 0.85), 1)",
          }}
          className="relative z-10 my-auto flex w-full flex-col items-center text-center"
        >
          <h1
            aria-label="Intense Motion"
            className="flex flex-col items-center leading-[0.88] tracking-[-0.055em]"
          >
            {/* Row 1: Solid interactive letters (CSS theme colors only) */}
            <span className="flex items-center justify-center text-[clamp(3.3rem,12.5vw,9.8rem)] font-bold text-zinc-950 dark:text-white">
              {WORD_TOP.map((letter, idx) => (
                <motion.span
                  key={`top-${idx}`}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.04,
                    ease: HOME_EASE,
                  }}
                  whileHover={{
                    y: -14,
                    scale: 1.08,
                    rotate: idx % 2 === 0 ? -4 : 4,
                    transition: { type: "spring", stiffness: 420, damping: 16 },
                  }}
                  className="inline-block cursor-pointer transition-colors duration-200 hover:text-[var(--theme-primary)]"
                >
                  {letter}
                </motion.span>
              ))}
            </span>

            {/* Row 2: Stroke-outline interactive letters */}
            <span className="flex items-center justify-center text-[clamp(3.3rem,12.5vw,9.8rem)] font-bold">
              {WORD_BOTTOM.map((letter, idx) => (
                <motion.span
                  key={`bot-${idx}`}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.16 + idx * 0.04,
                    ease: HOME_EASE,
                  }}
                  whileHover={{
                    y: -12,
                    scale: 1.06,
                    rotate: idx % 2 === 0 ? 4 : -4,
                    transition: { type: "spring", stiffness: 420, damping: 16 },
                  }}
                  className="inline-block cursor-pointer text-transparent [-webkit-text-stroke:1.5px_var(--theme-primary)] sm:[-webkit-text-stroke:2px_var(--theme-primary)] transition-[color] duration-200 hover:text-[var(--theme-primary)]"
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          </h1>

          {/* Dimension Spec Bar */}
          <div style={{ opacity: "clamp(0, calc(1 - var(--p1) * 4), 1)" }}>
            <motion.div
              initial={{ opacity: 0, scaleX: 0.92 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.55, delay: 0.35, ease: HOME_EASE }}
              className="mt-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:gap-5"
            >
              <span className="hidden h-px w-10 bg-zinc-300 sm:block dark:bg-white/20" />
              <span>Spring Physics</span>
              <span className="h-1 w-1 rounded-full bg-[var(--theme-primary)]" />
              <span>Copy &amp; Paste</span>
              <span className="h-1 w-1 rounded-full bg-[var(--theme-primary)]" />
              <span>Free Forever</span>
              <span className="hidden h-px w-10 bg-zinc-300 sm:block dark:bg-white/20" />
            </motion.div>
          </div>
        </div>

        {/* Bottom Floating Glass Command Dock + Scroll Hint */}
        <div
          style={{
            opacity: "clamp(0, calc(1 - var(--p1) * 3.8), 1)",
            transform: "translateY(calc(var(--p1) * 24px))",
          }}
          className="relative z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42, ease: HOME_EASE }}
            className="flex flex-col items-center gap-4"
          >
          <div className="flex w-full max-w-fit flex-wrap items-center justify-center gap-2 rounded-full border border-zinc-200/90 bg-white/80 p-2 shadow-xl shadow-black/[0.06] backdrop-blur-2xl dark:border-white/12 dark:bg-[#121216]/85 dark:shadow-black/50">
            <Link
              href={APP_ROUTES.DOCS}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--theme-primary)] px-6 text-sm font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied ? "Command copied" : "Copy install command"}
              className="hidden h-11 cursor-pointer items-center gap-2 rounded-full bg-zinc-100/90 px-4 font-mono text-xs text-foreground transition-colors hover:bg-zinc-200/80 sm:inline-flex dark:bg-white/[0.06] dark:hover:bg-white/[0.12]"
            >
              <Terminal className="h-3.5 w-3.5 text-muted-foreground" />
              <span>{cliCommand}</span>
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-muted-foreground" />
              )}
            </button>

            <Link
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center rounded-full px-4 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              GitHub
            </Link>
          </div>

          <a
            href="#playroom"
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-[var(--theme-primary)]"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3 w-3 animate-bounce" />
          </a>
          </motion.div>
        </div>

        {/* Phase 2 Horizontal Curtain Wipe (matches HomePlayroom bg-background) */}
        <div
          aria-hidden="true"
          style={{ transform: "scaleX(var(--p2))" }}
          className="pointer-events-none absolute inset-0 z-20 origin-center bg-background"
        />
      </div>
    </section>
  );
}
