"use client";

import * as React from "react";
import { useId, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { renderFlagArtwork } from "./phone-flag-artwork";

export type FlagCountryCode = string;

export interface PhoneFlagIconProps {
  readonly code: FlagCountryCode;
  readonly className?: string;
  readonly svgClassName?: string;
  readonly wave?: boolean;
}

const WAVE_ANIMATE = {
  rotateY: [-6, 6, -6],
  skewY: [-1.4, 1.4, -1.4],
  y: [0, -0.6, 0],
};

const WAVE_TRANSITION = {
  duration: 2.8,
  repeat: Infinity,
  ease: "easeInOut" as const,
};

const WAVE_STYLE = { transformPerspective: 120 };

export const PhoneFlagIcon = React.memo(function PhoneFlagIcon({
  code,
  className,
  svgClassName,
  wave = true,
}: PhoneFlagIconProps) {
  const sheenId = useId();
  const clipId = useId();
  const shouldReduceMotion = Boolean(useReducedMotion());
  const shouldWave = wave && !shouldReduceMotion;
  const artwork = useMemo(() => renderFlagArtwork(code), [code]);

  return (
    <motion.span
      animate={shouldWave ? WAVE_ANIMATE : undefined}
      transition={shouldWave ? WAVE_TRANSITION : undefined}
      style={shouldWave ? WAVE_STYLE : undefined}
      className={cn(
        "relative inline-flex items-center justify-center shrink-0 select-none will-change-transform",
        className
      )}
    >
      <svg
        viewBox="0 0 36 24"
        className={cn(
          "w-6 h-4 rounded-[4px] overflow-hidden drop-shadow-[0_3px_5px_rgba(0,0,0,0.18)]",
          svgClassName
        )}
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            <rect width="36" height="24" rx="4" ry="4" />
          </clipPath>
          <linearGradient id={sheenId} x1="0%" y1="0%" x2="100%" y2="20%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="25%" stopColor="#000000" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.34" />
            <stop offset="75%" stopColor="#000000" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            {shouldWave && (
              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                from="-1 0"
                to="1.2 0"
                dur="2.4s"
                repeatCount="indefinite"
              />
            )}
          </linearGradient>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          {artwork}
          <rect width="36" height="24" fill={`url(#${sheenId})`} />
          <rect
            x="0.35"
            y="0.35"
            width="35.3"
            height="23.3"
            rx="3.7"
            fill="none"
            stroke="#000000"
            strokeOpacity="0.08"
            strokeWidth="0.7"
          />
        </g>
      </svg>
    </motion.span>
  );
});

const FLAG_WAVE_A =
  "M4 15C4 15 5 14 8 14C11 14 13 16 16 16C19 16 20 15 20 15L20 3C20 3 19 4 16 4C13 4 11 2 8 2C5 2 4 3 4 3Z";
const FLAG_WAVE_B =
  "M4 15C4 15 5 16 8 16C11 16 13 14 16 14C19 14 20 15 20 15L20 3C20 3 19 2 16 2C13 2 11 4 8 4C5 4 4 3 4 3Z";

const OUTLINE_WAVE_INITIAL = { d: FLAG_WAVE_A };
const OUTLINE_WAVE_ANIMATE = { d: [FLAG_WAVE_A, FLAG_WAVE_B, FLAG_WAVE_A] };
const OUTLINE_WAVE_TRANSITION = {
  duration: 1.33,
  repeat: Infinity,
  ease: "easeInOut" as const,
};

export const WavingFlagOutlineIcon = React.memo(function WavingFlagOutlineIcon({
  className,
}: {
  readonly className?: string;
}) {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("w-4.5 h-4.5 shrink-0", className)}
    >
      <motion.path
        d={FLAG_WAVE_A}
        initial={OUTLINE_WAVE_INITIAL}
        animate={shouldReduceMotion ? undefined : OUTLINE_WAVE_ANIMATE}
        transition={shouldReduceMotion ? undefined : OUTLINE_WAVE_TRANSITION}
      />
      <path d="M4 22L4 15" />
    </svg>
  );
});
