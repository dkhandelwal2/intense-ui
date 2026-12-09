"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface HoldWaveFillProps {
  progress: number;
  isHolding: boolean;
  holdFillClass: string;
}

/**
 * Dual-layer liquid wave fill SVG rendered along the leading edge of hold-to-confirm buttons.
 */
export function HoldWaveFill({
  progress,
  isHolding,
  holdFillClass,
}: HoldWaveFillProps) {
  if (progress <= 0) return null;

  const waveColorClass = holdFillClass.replace("bg-", "text-");

  return (
    <div
      aria-hidden="true"
      style={{
        width: `${progress}%`,
        transition: isHolding ? "none" : "width 220ms ease-out",
      }}
      className={cn(
        "pointer-events-none absolute inset-y-0 left-0 z-0 overflow-visible",
        holdFillClass
      )}
    >
      {/* Back translucent water wave */}
      <motion.svg
        viewBox="0 0 24 120"
        preserveAspectRatio="none"
        animate={{ y: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 1.15, ease: "linear" }}
        className={cn(
          "absolute left-[calc(100%-2px)] top-0 h-[200%] w-5 opacity-45",
          waveColorClass
        )}
        fill="currentColor"
      >
        <path d="M0,0 L8,0 Q18,15 8,30 Q-2,45 8,60 Q18,75 8,90 Q-2,105 8,120 L0,120 Z" />
      </motion.svg>

      {/* Primary foreground water wave */}
      <motion.svg
        viewBox="0 0 24 120"
        preserveAspectRatio="none"
        animate={{ y: ["-50%", "0%"] }}
        transition={{ repeat: Infinity, duration: 0.85, ease: "linear" }}
        className={cn(
          "absolute left-[calc(100%-2px)] top-0 h-[200%] w-4",
          waveColorClass
        )}
        fill="currentColor"
      >
        <path d="M0,0 L6,0 Q16,15 6,30 Q-4,45 6,60 Q16,75 6,90 Q-4,105 6,120 L0,120 Z" />
      </motion.svg>
    </div>
  );
}
