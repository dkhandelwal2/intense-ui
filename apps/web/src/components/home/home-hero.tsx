"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check, Copy, Terminal } from "lucide-react";
import { APP_ROUTES } from "@/config/routes";
import { ENABLED_COMPONENTS_COUNT } from "@/config/components";
import { getComponentAddCommand, getShadcnInitCommand } from "@/config/registry";
import { siteConfig } from "@/config/site";
import type { PackageManager } from "@/components/docs/package-manager";
import type { ShadcnSetupMode } from "@/components/docs/shadcn-init-info-tooltip";
import { useHeroScrollProgress } from "./use-hero-scroll-progress";

const HeroMagneticGrid = dynamic(
  () => import("./hero-magnetic-grid").then((mod) => mod.HeroMagneticGrid),
  { ssr: false }
);

const PackageManagerDropdown = dynamic(
  () =>
    import("@/components/docs/package-manager").then(
      (mod) => mod.PackageManagerDropdown
    ),
  {
    ssr: false,
    loading: () => (
      <span className="inline-flex h-7 w-[84px] items-center justify-center rounded-lg border border-black/10 bg-black/5 px-2 font-mono text-[11px] font-medium text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
        npm
      </span>
    ),
  }
);

const ShadcnInitInfoTooltip = dynamic(
  () =>
    import("@/components/docs/shadcn-init-info-tooltip").then(
      (mod) => mod.ShadcnInitInfoTooltip
    ),
  { ssr: false }
);

const WORD_TOP = ["I", "N", "T", "E", "N", "S", "E"] as const;
const WORD_BOTTOM = ["M", "O", "T", "I", "O", "N"] as const;

export function HomeHero() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [packageManager, setPackageManager] = useState<PackageManager>("npm");
  const [setupMode, setSetupMode] = useState<ShadcnSetupMode>("new");

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);
  const runwayRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const topChromeRef = useRef<HTMLDivElement>(null);
  const specRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);

  const cliCommand =
    setupMode === "new"
      ? getShadcnInitCommand(packageManager)
      : getComponentAddCommand(packageManager, "<component>");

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

  useHeroScrollProgress(scrollRefs);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(cliCommand);
      setCopied(true);
      import("@/components/ui/toast").then(({ toast }) => {
        toast.info(
          setupMode === "new" ? "Init command copied" : "Add command copied",
          {
            description:
              setupMode === "new"
                ? "Run once to set up shadcn — skip if already done."
                : "Replace <component> with any Intense UI slug.",
          }
        );
      });
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 1800);
    } catch {
      setCopied(false);
    }
  }, [cliCommand]);

  const handleScrollToPlayroom = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      const target = document.getElementById("playroom");
      if (!target) return;
      e.preventDefault();
      const headerOffset = 72;
      const top =
        target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    },
    []
  );

  return (
    <section
      ref={runwayRef}
      className="relative h-[210svh] w-full overflow-x-clip select-none sm:h-[235svh]"
    >
      {/* Sticky Full-Viewport Portal Stage (no overflow on outer section) */}
      <div className="sticky top-20 flex h-[calc(100svh-5rem)] w-full flex-col items-center justify-between overflow-hidden px-4 pb-8 pt-6 [contain:layout_paint] sm:px-6 md:pb-10 md:pt-8">
        {/* Live Magnetic Dot Canvas (lazy-loaded off critical LCP path) */}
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
          <div className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            <span>{ENABLED_COMPONENTS_COUNT}+ Primitives</span>
            <span className="hidden sm:inline">Scroll to enter</span>
            <span>React · Tailwind · MIT</span>
          </div>
        </div>

        {/* Lenis-Style Zooming Vector Wordmark (instant SSR LCP, zero Framer Motion) */}
        <div
          ref={wordRef}
          style={{ transformOrigin: "50% 28%" }}
          className="relative z-10 my-auto flex w-full flex-col items-center text-center"
        >
          <h1
            aria-label="Intense Motion"
            className="flex flex-col items-center leading-[0.88] tracking-[-0.055em]"
          >
            {/* Row 1: Solid interactive letters */}
            <span className="flex items-center justify-center text-[clamp(3.3rem,12.5vw,9.8rem)] font-bold text-zinc-950 dark:text-white">
              {WORD_TOP.map((letter, idx) =>
                idx === 0 ? (
                  <span
                    key={`top-${idx}`}
                    className="group/letter relative inline-block cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-3 hover:scale-[1.06] hover:-rotate-3"
                  >
                    <span className="block bg-[linear-gradient(to_right,var(--theme-primary)_50%,#09090b_50%)] dark:bg-[linear-gradient(to_right,var(--theme-primary)_50%,#ffffff_50%)] bg-clip-text text-transparent transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/letter:opacity-0">
                      {letter}
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 block bg-[linear-gradient(to_right,#09090b_50%,var(--theme-primary)_50%)] dark:bg-[linear-gradient(to_right,#ffffff_50%,var(--theme-primary)_50%)] bg-clip-text text-transparent opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/letter:opacity-100"
                    >
                      {letter}
                    </span>
                  </span>
                ) : (
                  <span
                    key={`top-${idx}`}
                    className={`inline-block cursor-pointer transition-[color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-3 hover:scale-[1.06] hover:text-[var(--theme-primary)] ${
                      idx % 2 === 0 ? "hover:-rotate-3" : "hover:rotate-3"
                    }`}
                  >
                    {letter}
                  </span>
                )
              )}
            </span>

            {/* Row 2: Stroke-outline interactive letters */}
            <span className="flex items-center justify-center text-[clamp(3.3rem,12.5vw,9.8rem)] font-bold">
              {WORD_BOTTOM.map((letter, idx) => (
                <span
                  key={`bot-${idx}`}
                  className={`inline-block cursor-pointer text-transparent [-webkit-text-stroke:1.5px_var(--theme-primary)] sm:[-webkit-text-stroke:2px_var(--theme-primary)] transition-[color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2.5 hover:scale-[1.05] hover:text-[var(--theme-primary)] ${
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
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 px-2 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground sm:mt-8 sm:gap-5 sm:text-[10px] sm:tracking-[0.2em]">
              <span className="hidden h-px w-10 bg-zinc-300 sm:block dark:bg-white/20" />
              <span className="whitespace-nowrap">Spring Physics</span>
              <span className="h-1 w-1 shrink-0 rounded-full bg-[var(--theme-primary)]" />
              <span className="whitespace-nowrap">Copy &amp; Paste</span>
              <span className="h-1 w-1 shrink-0 rounded-full bg-[var(--theme-primary)]" />
              <span className="whitespace-nowrap">Free Forever</span>
              <span className="hidden h-px w-10 bg-zinc-300 sm:block dark:bg-white/20" />
            </div>
          </div>
        </div>

        {/* Bottom Floating Glass Command Dock + Scroll Hint */}
        <div ref={dockRef} className="relative z-10">
          <div className="flex flex-col items-center gap-4">
            <div className="flex w-full max-w-fit flex-wrap items-center justify-center gap-2 rounded-full border border-zinc-200/90 bg-white/92 p-2 shadow-xl shadow-black/[0.06] backdrop-blur-sm dark:border-white/12 dark:bg-[#121216]/94 dark:shadow-black/50">
              <Link
                href={APP_ROUTES.DOCS}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#C80067] px-6 text-sm font-semibold text-white transition-transform hover:scale-[1.02] hover:bg-[#B0005B] active:scale-[0.98]"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <div className="hidden h-11 items-center gap-2 rounded-full bg-zinc-100/90 pl-2 pr-3 font-mono text-xs text-foreground sm:inline-flex dark:bg-white/[0.06]">
                <PackageManagerDropdown
                  value={packageManager}
                  onChange={setPackageManager}
                  size="sm"
                />
                <span className="h-4 w-px bg-zinc-300 dark:bg-white/15" />
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label={copied ? "Command copied" : "Copy install command"}
                  className="inline-flex w-[206px] cursor-pointer items-center gap-2 overflow-x-auto rounded-full py-1 pl-1 pr-1.5 transition-colors hover:text-[var(--theme-primary)] hide-scrollbar"
                >
                  <Terminal className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  <span className="whitespace-nowrap">{cliCommand}</span>
                </button>
                <ShadcnInitInfoTooltip
                  position="top"
                  mode={setupMode}
                  onModeChange={setSetupMode}
                />
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label={copied ? "Command copied" : "Copy install command"}
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-black/5 hover:text-[var(--theme-primary)] dark:hover:bg-white/10"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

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
              onClick={handleScrollToPlayroom}
              className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-[var(--theme-primary)]"
            >
              <span>Scroll</span>
              <ArrowDown className="h-3 w-3 animate-bounce" />
            </a>
          </div>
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
