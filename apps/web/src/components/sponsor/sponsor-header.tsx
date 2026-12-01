"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useGitHubStars } from "@/hooks/use-github-stars";
import { useSpotlight } from "@/hooks/use-spotlight";
import { componentsConfig } from "@/config/components";
import { SPONSOR_STATS_CONFIG } from "@/config/sponsor";
import { EXTERNAL_LINKS } from "@/config/links";

interface SponsorHeaderProps {
  readonly onBecomeSponsor?: () => void;
}

export function SponsorHeader({ onBecomeSponsor }: SponsorHeaderProps) {
  const { stars, isLoading } = useGitHubStars();
  const { ref, spotlightProps } = useSpotlight<HTMLElement>();
  const activeComponentCount = componentsConfig.filter((c) => c.enabled).length;

  const metrics: {
    label: string;
    value: string;
    subValue?: string;
    detail: string;
    isLive?: boolean;
  }[] = [
      {
        label: "MONTHLY PAGEVIEWS",
        value: SPONSOR_STATS_CONFIG.monthlyPageviews,
        detail: "Vercel Analytics",
      },
      {
        label: "GITHUB STARS",
        value: isLoading ? "..." : `${stars ?? 1}`,
        detail: "Live API",
        isLive: true,
      },
      {
        label: "COMPONENTS",
        value: `${activeComponentCount}+`,
        detail: "MIT Open Source",
      },
      {
        label: "UPTIME & LICENSE",
        value: "100%",
        subValue: "Free",
        detail: "Zero Paywalls",
      },
    ];

  return (
    <section
      ref={ref}
      {...spotlightProps}
      className="group/hero relative w-full rounded-[16px] sm:rounded-[28px] border border-zinc-200 dark:border-white/[0.1] bg-white/90 dark:bg-zinc-950/90 shadow-xl shadow-black/[0.04] dark:shadow-[0_24px_80px_-20px_rgba(0,0,0,0.9)]"
    >
      {/* Clipped Interior Effects */}
      <div className="relative overflow-hidden rounded-[27px]">
        {/* Architectural Grid Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.16]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(128,128,128,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(128,128,128,0.12) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse 75% 70% at 50% 35%, #000 30%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 75% 70% at 50% 35%, #000 30%, transparent 100%)",
          }}
        />

        {/* Interactive Cursor Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover/hero:opacity-100 motion-safe:transition-opacity motion-safe:duration-300"
          style={{
            background:
              "radial-gradient(520px circle at var(--spot-x, 50%) var(--spot-y, 25%), color-mix(in srgb, var(--theme-primary) 12%, transparent), transparent 70%)",
          }}
        />

        {/* Top Specular Edge Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-[var(--theme-primary)]/50 to-transparent"
        />

        {/* Top Editorial Telemetry Bar */}
        <div className="relative z-10 px-6 sm:px-10 py-4 border-b border-zinc-200/80 dark:border-white/[0.08] flex items-center justify-between gap-4 text-[11px] font-mono tracking-wider uppercase text-zinc-500 dark:text-zinc-400">
          <span>01 / SPONSORSHIP</span>
          <span className="inline-flex items-center gap-2 text-zinc-700 dark:text-zinc-300 font-semibold">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--theme-primary)]" />
            <span>INDEPENDENT OPEN SOURCE</span>
          </span>
        </div>

        {/* Hero Typography & Actions */}
        <div className="relative z-10 px-6 sm:px-12 md:px-16 py-12 sm:py-16 flex flex-col items-center text-center space-y-6 max-w-3xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl font-black tracking-[-0.04em] text-zinc-950 dark:text-white leading-[0.98]"
          >
            Back the craft of{" "}
            <span className="text-[var(--theme-primary)]">fluid UI.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl"
          >
            Your sponsorship funds 60 FPS spring physics, interactive architecture, and production components kept free under MIT for developers worldwide.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-center gap-3 pt-1"
          >
            <button
              type="button"
              onClick={onBecomeSponsor}
              className="px-6 py-3 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-xs sm:text-sm font-bold hover:opacity-90 transition-opacity inline-flex items-center gap-2 cursor-pointer group shadow-md"
            >
              <span>Explore Podium Tiers</span>
              <ArrowDown className="w-3.5 h-3.5 translate-y-0 motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5" />
            </button>

            <a
              href={EXTERNAL_LINKS.GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-full border border-zinc-200 dark:border-white/[0.12] bg-white/70 dark:bg-zinc-900/70 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:border-[var(--theme-primary)]/50 hover:text-zinc-950 dark:hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <span>GitHub Sponsors</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
            </a>

            <a
              href={EXTERNAL_LINKS.MAILTO}
              className="px-4 py-3 text-xs sm:text-sm font-mono font-medium text-zinc-500 dark:text-zinc-400 hover:text-[var(--theme-primary)] transition-colors"
            >
              Custom inquiry
            </a>
          </motion.div>
        </div>

        {/* Integrated Architectural Hairline Telemetry Strip */}
        <div className="relative z-10 border-t border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50/70 dark:bg-zinc-900/40 grid grid-cols-2 lg:grid-cols-4 border-zinc-200/80 dark:border-white/[0.08]">
          {metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`px-4 sm:px-6 py-4 sm:py-5 flex flex-col justify-between gap-1.5 transition-colors hover:bg-zinc-100/70 dark:hover:bg-white/[0.02] border-zinc-200/80 dark:border-white/[0.08] ${idx % 2 === 1 ? "border-l" : ""} ${idx > 0 ? "lg:border-l" : ""} ${idx >= 2 ? "border-t lg:border-t-0" : ""}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono font-bold tracking-[0.14em] sm:tracking-[0.16em] text-zinc-500 dark:text-zinc-400 uppercase">
                  {metric.label}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row items-baseline justify-between gap-x-2 gap-y-0.5">
                <span className="text-xl sm:text-2xl xl:text-3xl font-black tracking-tight text-zinc-950 dark:text-white tabular-nums whitespace-nowrap">
                  {metric.value}
                  {metric.subValue && (
                    <span className="ml-1 text-xs sm:text-sm font-bold text-zinc-500 dark:text-zinc-400">
                      {metric.subValue}
                    </span>
                  )}
                </span>
                <span className="text-[10px] sm:text-[11px] font-mono text-zinc-400 dark:text-zinc-500 whitespace-nowrap">
                  {metric.detail}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
