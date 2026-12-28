"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { componentsConfig, type ComponentConfig } from "@/config/components";
import { getComponentIcon } from "@/config/component-icons";

const ENABLED_COMPONENTS = componentsConfig.filter((item) => item.enabled);
const MID = Math.ceil(ENABLED_COMPONENTS.length / 2);
const TOP_ROW = ENABLED_COMPONENTS.slice(0, MID);
const BOTTOM_ROW = ENABLED_COMPONENTS.slice(MID);

function MarqueePill({ component }: { component: ComponentConfig }) {
  const Icon = getComponentIcon(component.slug);
  return (
    <Link
      href={component.href}
      className="group inline-flex shrink-0 items-center gap-2.5 rounded-2xl border border-white/10 bg-[#1a1920]/90 px-3.5 py-2.5 text-sm font-medium text-white/90 transition-colors hover:border-[var(--theme-primary)]/50 hover:bg-[#22202a] hover:text-white"
    >
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-white/80 transition-colors group-hover:bg-[var(--theme-primary)]/20 group-hover:text-[var(--theme-primary)]">
        <Icon className="h-3.5 w-3.5" />
      </span>
      <span className="whitespace-nowrap">{component.name}</span>
      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--theme-primary)]" />
    </Link>
  );
}

function MarqueeRow({
  items,
  direction,
}: {
  items: ComponentConfig[];
  direction: "rtl" | "ltr";
}) {
  const animClass =
    direction === "rtl" ? "animate-marquee-rtl" : "animate-marquee-ltr";

  return (
    <div className="marquee-track flex overflow-hidden">
      {[0, 1].map((copy) => (
        <div
          key={copy}
          aria-hidden={copy === 1 ? "true" : undefined}
          className={`marquee-group flex shrink-0 items-center ${animClass}`}
        >
          {items.map((component) => (
            <MarqueePill key={`${copy}-${component.slug}`} component={component} />
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * Dual-row tilted infinite component marquee for the Home CTA section.
 * Uses CSS-only GPU keyframes from globals.css and pauses cleanly on hover.
 */
export function HomeCtaMarquee() {
  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      style={{
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <div className="flex flex-col gap-3 -rotate-[2.5deg] scale-[1.04]">
        <MarqueeRow items={TOP_ROW} direction="rtl" />
        <MarqueeRow items={BOTTOM_ROW} direction="ltr" />
      </div>
    </div>
  );
}
