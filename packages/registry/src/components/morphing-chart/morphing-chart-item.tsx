"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { MorphingChartBrandIcon, MorphingChartWaterFill } from "@/assets/svg";
import { MORPH_BEZIER, resolveItemAccentColor, withColorAlpha } from "./constants";
import type { ItemMorphFrame, MorphPhase } from "./morph-geometry";
import type { MorphingChartItem } from "./types";

export interface MorphingChartItemNodeProps {
  item: MorphingChartItem;
  itemIndex: number;
  frame: ItemMorphFrame;
  phase: MorphPhase;
  listIndex: number;
  maxPercentage: number;
  isHighlighted: boolean;
  isDimmed: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
  shouldReduceMotion: boolean | null;
}

export const MorphingChartItemNode = React.memo(function MorphingChartItemNode({
  item,
  itemIndex,
  frame,
  phase,
  listIndex,
  maxPercentage,
  isHighlighted,
  isDimmed,
  onHover,
  onSelect,
  shouldReduceMotion,
}: MorphingChartItemNodeProps) {
  const showHatchedBg =
    item.hatched && (phase === "chart" || phase === "to-chart-move");
  const showChartPercent = phase === "chart";
  const showListContent = phase === "list";
  const isInteractivePhase = phase === "chart" || phase === "list";

  const accentColor = resolveItemAccentColor(item, itemIndex);
  const shareRatio = Math.max(0.08, Math.min(1, item.percentage / maxPercentage));

  return (
    <motion.div
      initial={false}
      role={isInteractivePhase ? "button" : undefined}
      tabIndex={isInteractivePhase ? 0 : -1}
      aria-pressed={isInteractivePhase ? isHighlighted : undefined}
      onMouseEnter={() => isInteractivePhase && onHover(item.id)}
      onMouseLeave={() => isInteractivePhase && onHover(null)}
      onClick={() => isInteractivePhase && onSelect(item.id)}
      onKeyDown={(e) => {
        if (isInteractivePhase && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onSelect(item.id);
        }
      }}
      animate={{
        x: frame.x,
        y: frame.y,
        width: frame.width,
        height: frame.height,
        borderRadius: frame.borderRadius,
        opacity: isDimmed ? 0.52 : 1,
        scale: isHighlighted && phase === "chart" ? 1.03 : 1,
      }}
      transition={
        shouldReduceMotion
          ? { duration: 0.01 }
          : {
              x: { duration: 0.34, ease: MORPH_BEZIER, delay: frame.delay },
              y: { type: "spring", stiffness: 280, damping: 26, delay: frame.delay },
              width: { duration: 0.32, ease: MORPH_BEZIER, delay: frame.delay },
              height: { duration: 0.32, ease: MORPH_BEZIER, delay: frame.delay },
              borderRadius: { duration: 0.28, ease: MORPH_BEZIER, delay: frame.delay },
              opacity: { duration: 0.18 },
              scale: { duration: 0.18 },
            }
      }
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        zIndex: isHighlighted ? 20 : 1,
        borderColor: isHighlighted ? withColorAlpha(accentColor, 44) : undefined,
        boxShadow: isHighlighted
          ? `0 10px 26px -6px ${withColorAlpha(accentColor, 26)}, 0 2px 10px rgba(0,0,0,0.06)`
          : undefined,
        backgroundImage: showHatchedBg
          ? "repeating-linear-gradient(-45deg, rgba(161,161,170,0.22) 0px, rgba(161,161,170,0.22) 2px, transparent 2px, transparent 6px)"
          : undefined,
      }}
      className={cn(
        "overflow-hidden flex items-start border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400",
        showHatchedBg
          ? "bg-[#EFEFF1] border-zinc-300/60 dark:bg-zinc-800/60 dark:border-zinc-700/60"
          : "bg-white border-black/[0.04] dark:bg-zinc-800/95 dark:border-white/[0.06] shadow-[0_2px_10px_rgba(0,0,0,0.04)] dark:shadow-[0_2px_12px_rgba(0,0,0,0.3)]"
      )}
    >
      {/* Bar Mode: vertical liquid water-flow indicator */}
      <AnimatePresence>
        {showChartPercent && (
          <MorphingChartWaterFill
            orientation="vertical"
            ratio={shareRatio}
            accentHex={accentColor}
            isHighlighted={isHighlighted}
            shouldReduceMotion={shouldReduceMotion}
          />
        )}
      </AnimatePresence>

      {/* List Mode: horizontal liquid water-flow indicator */}
      <AnimatePresence>
        {showListContent && (
          <MorphingChartWaterFill
            orientation="horizontal"
            ratio={shareRatio}
            accentHex={accentColor}
            isHighlighted={isHighlighted}
            shouldReduceMotion={shouldReduceMotion}
          />
        )}
      </AnimatePresence>

      {/* Unified Brand Icon (grouped with item, no isolated circle ring) */}
      <motion.div
        animate={
          isHighlighted && !shouldReduceMotion
            ? { scale: 1.06, y: phase === "chart" ? -1 : 0 }
            : { scale: 1, y: 0 }
        }
        transition={{ duration: 0.18 }}
        className={cn(
          "relative z-10 flex items-center justify-center shrink-0 transition-all duration-200",
          phase === "chart"
            ? "w-[46px] h-[42px]"
            : phase === "list"
            ? "w-[38px] h-[40px] pl-1"
            : "w-[38px] h-[38px]"
        )}
      >
        <div className="flex items-center justify-center shrink-0 w-7 h-7">
          {item.icon ??
            (item.iconKey ? <MorphingChartBrandIcon iconKey={item.iconKey} /> : null)}
        </div>
      </motion.div>

      {/* Bar Mode: Percentage pill anchored at bottom */}
      <AnimatePresence>
        {showChartPercent && (
          <motion.span
            initial={shouldReduceMotion ? false : { opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: 3 }}
            transition={{ duration: 0.16 }}
            style={isHighlighted ? { color: accentColor } : undefined}
            className={cn(
              "relative z-10 pointer-events-none absolute inset-x-0 bottom-2 text-center text-[10.5px] font-semibold tabular-nums transition-colors",
              !isHighlighted && "text-[#4A4A4F] dark:text-zinc-300"
            )}
          >
            {item.percentage}%
          </motion.span>
        )}
      </AnimatePresence>

      {/* List Mode: Label, Amount & Percentage Pill */}
      <AnimatePresence>
        {showListContent && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: isHighlighted ? 2 : 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, x: -4 }}
            transition={{
              duration: 0.18,
              delay: shouldReduceMotion ? 0 : 0.08 + listIndex * 0.035,
            }}
            className="relative z-10 flex flex-1 h-[40px] items-center justify-between pr-3 pl-1 min-w-0"
          >
            <span className="text-[12.5px] font-medium text-[#4A4A4F] dark:text-zinc-200 truncate">
              {item.name}
            </span>

            <div className="flex items-center shrink-0">
              <span className="text-[12.5px] font-semibold tabular-nums text-[#1C1C1E] dark:text-white">
                {item.formattedAmount}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
});
