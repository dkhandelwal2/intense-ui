"use client";

import React from "react";
import {
  ScratchCard,
  type ScratchCardFoilPreset,
  type ScratchCardVariant,
} from "@/components/ui/scratch-card";
import { cn } from "@/lib/utils";
import type { ScratchCardCustomProps } from "./types";

export interface ScratchCardPreviewProps {
  customProps: ScratchCardCustomProps;
  activeTocId?: string;
  isCustomizing?: boolean;
  className?: string;
}

const VARIANT_CONTENT: Record<
  ScratchCardVariant,
  { badge: string; title: string; subtitle: string }
> = {
  "gift-ribbon": {
    badge: "Gift Card",
    title: "$50 Credit",
    subtitle: "CODE: GIFT-50",
  },
  "lottery-ticket": {
    badge: "Jackpot Match",
    title: "VIP Pass",
    subtitle: "Early access granted",
  },
  holographic: {
    badge: "Prism Edition",
    title: "50% OFF",
    subtitle: "CODE: INTENSE50",
  },
  classic: {
    badge: "Reward Unlocked",
    title: "Free Pro Month",
    subtitle: "CODE: INTENSE50",
  },
};

export function ScratchCardPreview({
  customProps,
  activeTocId = "gift-ribbon",
  isCustomizing = false,
  className,
}: ScratchCardPreviewProps) {
  const activeVariant: ScratchCardVariant = isCustomizing
    ? customProps.variant
    : activeTocId === "lottery-ticket"
      ? "lottery-ticket"
      : activeTocId === "holographic"
        ? "holographic"
        : activeTocId === "default"
          ? "classic"
          : "gift-ribbon";

  const activeFoil: ScratchCardFoilPreset = isCustomizing
    ? customProps.foilPreset
    : activeVariant === "classic"
      ? "gold"
      : activeVariant === "lottery-ticket"
        ? "gold"
        : "silver";

  const activeCoverText = isCustomizing
    ? customProps.coverText
    : activeVariant === "gift-ribbon"
      ? ""
      : activeVariant === "lottery-ticket"
        ? ""
        : activeVariant === "holographic"
          ? "Swipe prism foil"
          : "SCRATCH ME";

  const reward = VARIANT_CONTENT[activeVariant];

  return (
    <div className={cn("w-full flex items-center justify-center p-4", className)}>
      <ScratchCard
        key={`scratch-${activeTocId}-${activeVariant}-${activeFoil}-${customProps.width}-${customProps.height}-${customProps.brushSize}-${customProps.finishPercent}`}
        variant={activeVariant}
        foilPreset={activeFoil}
        width={customProps.width}
        height={customProps.height}
        brushSize={customProps.brushSize}
        finishPercent={customProps.finishPercent}
        coverText={activeCoverText}
        showProgress={customProps.showProgress}
        showReset={customProps.showReset}
      >
        <div className="flex flex-col items-center justify-center text-center gap-1.5">
          <span className="rounded-full bg-[var(--theme-primary)]/10 px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-widest text-[var(--theme-primary)]">
            {reward.badge}
          </span>
          <p className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white">
            {reward.title}
          </p>
          <p className="text-xs font-mono font-semibold text-zinc-500 dark:text-zinc-400">
            {reward.subtitle}
          </p>
        </div>
      </ScratchCard>
    </div>
  );
}
