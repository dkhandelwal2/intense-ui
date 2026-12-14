"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { APP_ROUTES } from "@/config/routes";
import { componentsConfig, type ComponentConfig } from "@/config/components";
import { getComponentIcon } from "@/config/component-icons";
import { useSpotlight } from "@/hooks/use-spotlight";

interface ExploreBannerProps {
  readonly className?: string;
  readonly badge?: string;
  readonly title?: string;
  readonly description?: string;
  readonly buttonText?: string;
  readonly buttonHref?: string;
  readonly accentColor?: string;
}

function MarqueeChip({ component }: { readonly component: ComponentConfig }) {
  const Icon = getComponentIcon(component.slug);
  return (
    <Link
      href={component.href}
      className="group/chip inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl border border-zinc-200/90 dark:border-white/[0.1] bg-white/90 dark:bg-zinc-900/90 hover:border-[var(--explore-accent)]/60 hover:bg-white dark:hover:bg-zinc-800 shadow-xs transition-all shrink-0 whitespace-nowrap"
    >
      <span className="h-6 w-6 rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200/80 dark:border-white/10 flex items-center justify-center text-zinc-600 dark:text-zinc-300 group-hover/chip:text-[var(--explore-accent)] transition-colors">
        <Icon className="w-3.5 h-3.5" />
      </span>
      <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
        {component.name}
      </span>
      <ArrowUpRight className="w-3 h-3 text-zinc-400 group-hover/chip:text-[var(--explore-accent)] transition-colors" />
    </Link>
  );
}

function MarqueeRow({
  items,
  reverse = false,
  duration = 28,
}: {
  readonly items: readonly ComponentConfig[];
  readonly reverse?: boolean;
  readonly duration?: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const doubled = [...items, ...items];

  if (shouldReduceMotion) {
    return (
      <div className="flex flex-wrap gap-2">
        {items.slice(0, 4).map((c) => (
          <MarqueeChip key={c.slug} component={c} />
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]">
      <motion.div
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
        className="flex items-center gap-2.5 w-max hover:[animation-play-state:paused]"
      >
        {doubled.map((comp, idx) => (
          <MarqueeChip key={`${comp.slug}-${idx}`} component={comp} />
        ))}
      </motion.div>
    </div>
  );
}

export function ExploreBanner({
  className,
  badge = "Explore Library",
  title = "Ready to craft intense web experiences?",
  description = "Every component is interactive, accessible, and customizable. Browse live demos, properties, and variations.",
  buttonText = "Browse Components",
  buttonHref = APP_ROUTES.COMPONENTS,
  accentColor = "var(--theme-primary)",
}: ExploreBannerProps) {
  const { ref, spotlightProps } = useSpotlight<HTMLElement>();
  const shouldReduceMotion = useReducedMotion();
  const enabled = componentsConfig.filter((c) => c.enabled);
  const mid = Math.ceil(enabled.length / 2);
  const topRow = enabled.slice(0, mid);
  const bottomRow = enabled.slice(mid);

  return (
    <section
      ref={ref}
      {...spotlightProps}
      style={{ "--explore-accent": accentColor } as React.CSSProperties}
      className={cn(
        "group/explore relative rounded-2xl sm:rounded-[28px] border border-zinc-200/90 dark:border-white/[0.1] bg-white/95 dark:bg-zinc-950/95 shadow-xl shadow-black/[0.04] dark:shadow-[0_24px_80px_-20px_rgba(0,0,0,0.9)] overflow-hidden w-full min-w-0",
        className
      )}
    >
      {/* Interactive Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/explore:opacity-100 motion-safe:transition-opacity motion-safe:duration-300"
        style={{
          background:
            "radial-gradient(520px circle at var(--spot-x, 50%) var(--spot-y, 50%), color-mix(in srgb, var(--explore-accent) 13%, transparent), transparent 70%)",
        }}
      />

      {/* Specular Top Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[var(--explore-accent)]/60 to-transparent"
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center">
        {/* Left: Editorial Copy + Magnetic CTA */}
        <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col items-start space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-white/10 text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[var(--explore-accent)]">
            <Sparkles className="w-3 h-3 shrink-0" />
            <span>{badge}</span>
            <span className="text-zinc-400 dark:text-zinc-600">•</span>
            <span className="text-zinc-600 dark:text-zinc-400">
              {enabled.length}+ Components
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-zinc-950 dark:text-white leading-[1.05]">
            {title}
          </h3>

          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-md">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={buttonHref}
              className="group/cta relative inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-bold text-xs sm:text-sm shadow-lg hover:opacity-95 transition-all shrink-0 active:scale-95 overflow-hidden"
            >
              {!shouldReduceMotion && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover/cta:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 dark:via-black/15 to-transparent skew-x-12"
                />
              )}
              <span className="relative z-10">{buttonText}</span>
              <ArrowRight className="relative z-10 w-4 h-4 text-[var(--explore-accent)] group-hover/cta:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              href={APP_ROUTES.INSTALLATION}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 sm:py-3 rounded-full border border-zinc-200 dark:border-white/[0.12] bg-white/80 dark:bg-zinc-900/70 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:border-[var(--explore-accent)]/50 hover:text-zinc-950 dark:hover:text-white transition-colors"
            >
              <span>CLI Setup</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
            </Link>
          </div>
        </div>

        {/* Right: Kinetic Dual-Lane Infinite Component Ribbon */}
        <div
          className="lg:col-span-6 relative py-6 sm:py-8 border-t lg:border-t-0 lg:border-l border-zinc-200/70 dark:border-white/[0.06] bg-zinc-50/70 dark:bg-zinc-900/35 overflow-hidden flex flex-col justify-center gap-3"
          style={{
            backgroundImage:
              "radial-gradient(rgba(128,128,128,0.18) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          <div className="-rotate-2 space-y-3 py-2">
            <MarqueeRow items={topRow} duration={26} />
            <MarqueeRow items={bottomRow} reverse duration={30} />
          </div>
        </div>
      </div>
    </section>
  );
}
