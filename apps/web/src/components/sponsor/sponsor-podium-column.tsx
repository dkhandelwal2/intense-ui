"use client";

import React, { useCallback } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useSpotlight } from "@/hooks/use-spotlight";

export type PodiumRank = 1 | 2 | 3;

interface PodiumThemeTokens {
  readonly orderClass: string;
  readonly metalLabel: string;
  readonly pedestalHeightClass: string;
  readonly cardBorderClass: string;
  readonly cardBgClass: string;
  readonly topSpecularClass: string;
  readonly deckGradientClass: string;
  readonly deckSeamClass: string;
  readonly frontFaceGradientClass: string;
  readonly frontBorderClass: string;
  readonly rankTextClass: string;
  readonly labelTextClass: string;
  readonly ambientGlowClass: string;
  readonly spotlightTint: string;
}

const PODIUM_THEMES: Record<PodiumRank, PodiumThemeTokens> = {
  // 1st Place — Center (Active "Maximum Visibility" Gold Stage, Tallest)
  1: {
    orderClass: "order-1 lg:order-2",
    metalLabel: "GOLD",
    pedestalHeightClass: "h-20 lg:h-40",
    cardBorderClass:
      "border-2 border-amber-500/80 dark:border-amber-400/80 shadow-xl shadow-amber-500/15 ring-1 ring-amber-500/20",
    cardBgClass:
      "bg-gradient-to-b from-amber-50 via-white to-white dark:from-amber-500/[0.09] dark:via-zinc-950 dark:to-zinc-950",
    topSpecularClass:
      "from-transparent via-amber-400 to-transparent",
    deckGradientClass:
      "from-amber-200 via-amber-300/65 to-amber-400/75 dark:from-amber-400/30 dark:via-amber-500/20 dark:to-amber-600/35",
    deckSeamClass: "bg-amber-300/90 dark:bg-amber-300/60",
    frontFaceGradientClass:
      "from-amber-200/75 via-amber-100/50 to-amber-200/35 dark:from-amber-500/25 dark:via-amber-600/10 dark:to-zinc-950/95",
    frontBorderClass: "border-x border-b border-amber-400/60 dark:border-amber-400/35",
    rankTextClass:
      "bg-gradient-to-b from-amber-500 via-amber-500 to-amber-700 dark:from-amber-200 dark:via-amber-400 dark:to-amber-600 bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(245,158,11,0.25)]",
    labelTextClass: "text-amber-800/80 dark:text-amber-300/80",
    ambientGlowClass: "bg-amber-400/20",
    spotlightTint: "rgba(245, 158, 11, 0.14)",
  },
  // 2nd Place — Left (Silver Stage, Medium)
  2: {
    orderClass: "order-2 lg:order-1",
    metalLabel: "SILVER",
    pedestalHeightClass: "h-16 lg:h-28",
    cardBorderClass:
      "border border-zinc-300/90 dark:border-white/[0.12] shadow-lg shadow-black/[0.05] dark:shadow-black/60 hover:border-zinc-400 dark:hover:border-zinc-500",
    cardBgClass:
      "bg-white dark:bg-zinc-950",
    topSpecularClass:
      "from-transparent via-zinc-400/60 dark:via-zinc-300/40 to-transparent",
    deckGradientClass:
      "from-zinc-100 via-zinc-200/90 to-zinc-300/90 dark:from-zinc-500/30 dark:via-zinc-600/20 dark:to-zinc-700/40",
    deckSeamClass: "bg-white dark:bg-zinc-300/45",
    frontFaceGradientClass:
      "from-zinc-200/80 via-zinc-100/70 to-zinc-200/60 dark:from-zinc-600/25 dark:via-zinc-800/35 dark:to-zinc-950/95",
    frontBorderClass: "border-x border-b border-zinc-300 dark:border-zinc-700/80",
    rankTextClass:
      "bg-gradient-to-b from-zinc-700 via-zinc-500 to-zinc-800 dark:from-white dark:via-zinc-300 dark:to-zinc-600 bg-clip-text text-transparent",
    labelTextClass: "text-zinc-600 dark:text-zinc-400",
    ambientGlowClass: "bg-zinc-400/10",
    spotlightTint: "rgba(161, 161, 170, 0.12)",
  },
  // 3rd Place — Right (Bronze Stage, Compact)
  3: {
    orderClass: "order-3 lg:order-3",
    metalLabel: "BRONZE",
    pedestalHeightClass: "h-14 lg:h-16",
    cardBorderClass:
      "border border-[#c4783c]/45 dark:border-[#d98b50]/30 shadow-lg shadow-black/[0.05] dark:shadow-black/60 hover:border-[#c4783c]/75 dark:hover:border-[#d98b50]/60",
    cardBgClass:
      "bg-white dark:bg-zinc-950",
    topSpecularClass:
      "from-transparent via-[#c4783c]/60 dark:via-[#d98b50]/50 to-transparent",
    deckGradientClass:
      "from-[#f6dfd0] via-[#ebc4a6] to-[#dfb08b] dark:from-[#d98b50]/30 dark:via-[#c4783c]/20 dark:to-[#8c4b1b]/40",
    deckSeamClass: "bg-[#f5d5bd] dark:bg-[#e6a470]/45",
    frontFaceGradientClass:
      "from-[#f2d6c0]/80 via-[#f7e5d6]/65 to-[#ebd0ba]/70 dark:from-[#d98b50]/20 dark:via-[#a85f28]/10 dark:to-zinc-950/95",
    frontBorderClass: "border-x border-b border-[#c4783c]/40 dark:border-[#d98b50]/30",
    rankTextClass:
      "bg-gradient-to-b from-[#c4783c] via-[#a85d26] to-[#7a3f15] dark:from-[#f0ae78] dark:via-[#d98b50] dark:to-[#8f4c1c] bg-clip-text text-transparent",
    labelTextClass: "text-[#9c5823] dark:text-[#d98b50]/80",
    ambientGlowClass: "bg-[#c4783c]/10",
    spotlightTint: "rgba(217, 139, 80, 0.12)",
  },
};

interface SponsorPodiumColumnProps {
  readonly rank: PodiumRank;
  readonly children: React.ReactNode;
}

/**
 * Interactive 3D Olympic podium step unifying showcase card, cursor-tracked
 * metallic glare, spring tilt, and chamfered architectural plinth.
 */
export function SponsorPodiumColumn({
  rank,
  children,
}: SponsorPodiumColumnProps) {
  const theme = PODIUM_THEMES[rank];
  const shouldReduceMotion = useReducedMotion();
  const { ref, spotlightProps } = useSpotlight<HTMLDivElement>();

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothRotateX = useSpring(tiltX, { stiffness: 260, damping: 24 });
  const smoothRotateY = useSpring(tiltY, { stiffness: 260, damping: 24 });

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      spotlightProps.onPointerMove(e);
      if (shouldReduceMotion || e.pointerType === "touch") return;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      tiltY.set(px * 4.5);
      tiltX.set(py * -4);
    },
    [spotlightProps, shouldReduceMotion, ref, tiltX, tiltY]
  );

  const handlePointerLeave = useCallback(() => {
    spotlightProps.onPointerLeave();
    tiltX.set(0);
    tiltY.set(0);
  }, [spotlightProps, tiltX, tiltY]);

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        shouldReduceMotion
          ? undefined
          : {
            transformPerspective: 1200,
            rotateX: smoothRotateX,
            rotateY: smoothRotateY,
          }
      }
      className={`group/podium relative flex flex-col justify-end will-change-transform ${theme.orderClass}`}
    >
      {/* Subtle Radial Stage Glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 w-3/4 h-36 blur-3xl opacity-55 group-hover/podium:opacity-90 transition-opacity rounded-full -z-10 ${theme.ambientGlowClass}`}
      />

      {/* Unified Upper Interactive Tier Card */}
      <div
        className={`relative z-20 overflow-hidden flex flex-col justify-between p-6 sm:p-7 rounded-[26px] backdrop-blur-xl lg:min-h-[505px] translate-y-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover/podium:-translate-y-1.5 ${theme.cardBorderClass} ${theme.cardBgClass}`}
      >
        {/* Top Specular Edge Hairline */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r ${theme.topSpecularClass}`}
        />

        {/* Cursor-Tracked Radial Glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover/podium:opacity-100 motion-safe:transition-opacity motion-safe:duration-300"
          style={{
            background: `radial-gradient(300px circle at var(--spot-x, 50%) var(--spot-y, 25%), ${theme.spotlightTint}, transparent 75%)`,
          }}
        />

        <div className="relative z-10 flex flex-col justify-between flex-1 space-y-5">
          {children}
        </div>
      </div>

      {/* 3D Architectural Podium Plinth */}
      <div
        aria-hidden="true"
        className="relative z-10 -mt-3 mx-1.5 sm:mx-2 flex flex-col items-stretch select-none"
      >
        {/* Angled Chamfered Top Deck */}
        <div
          className={`relative h-5 sm:h-6 w-full bg-gradient-to-b ${theme.deckGradientClass}`}
          style={{
            clipPath: "polygon(3.5% 0%, 96.5% 0%, 100% 100%, 0% 100%)",
          }}
        >
          <div className="absolute inset-x-4 top-0 h-3 bg-gradient-to-b from-zinc-900/12 dark:from-black/55 to-transparent" />
        </div>

        {/* Specular Front Seam */}
        <div className={`h-px w-full opacity-90 ${theme.deckSeamClass}`} />

        {/* Vertical Brushed Metal Front Wall */}
        <div
          className={`relative w-full overflow-hidden rounded-b-2xl bg-gradient-to-b backdrop-blur-md flex items-center justify-center shadow-[inset_10px_0_24px_rgba(0,0,0,0.05),inset_-10px_0_24px_rgba(0,0,0,0.05),inset_0_-14px_28px_rgba(0,0,0,0.16)] ${theme.pedestalHeightClass} ${theme.frontFaceGradientClass} ${theme.frontBorderClass}`}
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/10 via-white/20 dark:via-white/[0.06] to-transparent opacity-60" />

          <div className="relative flex items-baseline gap-2.5 lg:flex-col lg:items-center lg:gap-0.5 leading-none">
            <span
              className={`font-black tracking-tighter ${rank === 1
                ? "text-4xl lg:text-6xl"
                : rank === 2
                  ? "text-3xl lg:text-5xl"
                  : "text-2xl lg:text-4xl"
                } ${theme.rankTextClass}`}
            >
              {rank}
            </span>
            <span
              className={`text-[9px] font-mono font-bold tracking-[0.22em] uppercase ${theme.labelTextClass}`}
            >
              {theme.metalLabel}
            </span>
          </div>
        </div>

        <div className="mx-3 h-2 rounded-full bg-black/15 dark:bg-black/70 blur-sm" />
      </div>
    </motion.div>
  );
}
