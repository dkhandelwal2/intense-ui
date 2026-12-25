"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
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

export function HomeHero() {
  const [copied, setCopied] = useState(false);
  const runwayRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const topChromeRef = useRef<HTMLDivElement>(null);
  const specRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);

  const reducedMotion = Boolean(useReducedMotion());
  const cliCommand = HOME_INSTALL_TABS[0].command;

  const scrollRefs = useMemo(
    () => ({
      runwayRef,
      gridRef,
      glowRef,
      wordRef,
      topChromeRef,
      specRef,
      dockRef,
      curtainRef,
    }),
    []
  );

  useHeroScrollProgress(scrollRefs, reducedMotion);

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
      className="relative h-[210svh] w-full overflow-x-clip select-none sm:h-[235svh]"
    >
      {/* Sticky Full-Viewport Portal Stage (no overflow on outer section) */}
      <div className="sticky top-20 flex h-[calc(100svh-5rem)] w-full flex-col items-center justify-between overflow-hidden px-4 pb-8 pt-6 [contain:layout_paint] sm:px-6 md:pb-10 md:pt-8">
        {/* Live Magnetic Dot Canvas */}
        <div ref={gridRef} className="absolute inset-0 z-0">
          <HeroMagneticGrid accentColor="#FF0084" />
        </div>

        {/* GPU-Free Radial Ambient Glow (zero filter: blur cost on mobile) */}
        <div
          ref={glowRef}
          aria-hidden="true"
          style={{ transform: "translate3d(-50%, -50%, 0) scale(1)" }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[780px] rounded-full bg-[radial-gradient(ellipse_closest-side,rgba(255,0,132,0.18),transparent_100%)] dark:bg-[radial-gradient(ellipse_closest-side,rgba(255,0,132,0.24),transparent_100%)]"
        />

        {/* Top Metadata */}
        <div ref={topChromeRef} className="relative z-10 w-full max-w-[1440px]">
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

        {/* Lenis-Style Zooming Vector Wordmark (sharp DOM text, direct ref transforms) */}
        <div
          ref={wordRef}
          style={{ transformOrigin: "50% 28%" }}
          className="relative z-10 my-auto flex w-full flex-col items-center text-center"
        >
          <h1
            aria-label="Intense Motion"
            className="flex flex-col items-center leading-[0.88] tracking-[-0.055em]"
          >
            {/* Row 1: Solid interactive letters (pure CSS hover, zero scroll overhead) */}
            <span className="flex items-center justify-center text-[clamp(3.3rem,12.5vw,9.8rem)] font-bold text-zinc-950 dark:text-white">
              {WORD_TOP.map((letter, idx) => (
                <span
                  key={`top-${idx}`}
                  className={`inline-block cursor-pointer transition-[color,transform] duration-200 ease-out hover:-translate-y-3 hover:scale-[1.06] hover:text-[var(--theme-primary)] ${
                    idx % 2 === 0 ? "hover:-rotate-3" : "hover:rotate-3"
                  }`}
                >
                  {letter}
                </span>
              ))}
            </span>

            {/* Row 2: Stroke-outline interactive letters */}
            <span className="flex items-center justify-center text-[clamp(3.3rem,12.5vw,9.8rem)] font-bold">
              {WORD_BOTTOM.map((letter, idx) => (
                <span
                  key={`bot-${idx}`}
                  className={`inline-block cursor-pointer text-transparent [-webkit-text-stroke:1.5px_var(--theme-primary)] sm:[-webkit-text-stroke:2px_var(--theme-primary)] transition-[color,transform] duration-200 ease-out hover:-translate-y-2.5 hover:scale-[1.05] hover:text-[var(--theme-primary)] ${
                    idx % 2 === 0 ? "hover:rotate-3" : "hover:-rotate-3"
                  }`}
                >
                  {letter}
                </span>
              ))}
            </span>
          </h1>

          {/* Dimension Spec Bar */}
          <div ref={specRef}>
            <motion.div
              initial={{ opacity: 0, scaleX: 0.92 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.55, delay: 0.35, ease: HOME_EASE }}
              className="mt-6 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 px-2 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground sm:mt-8 sm:gap-5 sm:text-[10px] sm:tracking-[0.2em]"
            >
              <span className="hidden h-px w-10 bg-zinc-300 sm:block dark:bg-white/20" />
              <span className="whitespace-nowrap">Spring Physics</span>
              <span className="h-1 w-1 shrink-0 rounded-full bg-[var(--theme-primary)]" />
              <span className="whitespace-nowrap">Copy &amp; Paste</span>
              <span className="h-1 w-1 shrink-0 rounded-full bg-[var(--theme-primary)]" />
              <span className="whitespace-nowrap">Free Forever</span>
              <span className="hidden h-px w-10 bg-zinc-300 sm:block dark:bg-white/20" />
            </motion.div>
          </div>
        </div>

        {/* Bottom Floating Glass Command Dock + Scroll Hint */}
        <div ref={dockRef} className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42, ease: HOME_EASE }}
            className="flex flex-col items-center gap-4"
          >
            <div className="flex w-full max-w-fit flex-wrap items-center justify-center gap-2 rounded-full border border-zinc-200/90 bg-white/92 p-2 shadow-xl shadow-black/[0.06] backdrop-blur-sm dark:border-white/12 dark:bg-[#121216]/94 dark:shadow-black/50">
              <Link
                href={APP_ROUTES.DOCS}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#C80067] px-6 text-sm font-semibold text-white transition-transform hover:scale-[1.02] hover:bg-[#B0005B] active:scale-[0.98]"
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
          ref={curtainRef}
          aria-hidden="true"
          style={{ transform: "scaleX(0) translateZ(0)" }}
          className="pointer-events-none absolute inset-0 z-20 origin-center bg-background"
        />
      </div>
    </section>
  );
}
