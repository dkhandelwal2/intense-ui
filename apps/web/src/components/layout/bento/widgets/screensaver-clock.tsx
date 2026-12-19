"use client";

import React from "react";
import { AnimatePresence, motion, MotionValue, useReducedMotion } from "framer-motion";
import { ScreensaverThemeConfig } from "./screensaver-helpers";

interface ScreensaverClockProps {
  hoursStr: string;
  minutesStr: string;
  secondsStr: string;
  seconds: number;
  periodLabel: string | null;
  theme: ScreensaverThemeConfig;
  isMotionPaused: boolean;
  tiltX: MotionValue<number>;
  tiltY: MotionValue<number>;
}

function RollingDigit({
  digit,
  animate,
}: {
  digit: string;
  animate: boolean;
}) {
  if (!animate) {
    return (
      <span className="inline-block w-[1ch] text-center tabular-nums leading-none">
        {digit}
      </span>
    );
  }

  return (
    <span className="relative inline-flex h-[1em] w-[1ch] items-center justify-center overflow-hidden tabular-nums leading-none">
      <AnimatePresence mode="sync" initial={false}>
        <motion.span
          key={digit}
          initial={{ y: "0.55em", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-0.55em", opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-center justify-center leading-none will-change-transform"
        >
          {digit}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function ScreensaverClock({
  hoursStr,
  minutesStr,
  secondsStr,
  seconds,
  periodLabel,
  theme,
  isMotionPaused,
  tiltX,
  tiltY,
}: ScreensaverClockProps) {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = !isMotionPaused && !prefersReducedMotion;

  return (
    <motion.div
      style={
        shouldAnimate
          ? {
              rotateX: tiltX,
              rotateY: tiltY,
              transformPerspective: 1100,
            }
          : undefined
      }
      onClick={(e) => e.stopPropagation()}
      className="flex flex-col items-center gap-3 sm:gap-4"
    >
      <div className="flex items-end justify-center gap-2 sm:gap-4 font-mono font-black tracking-tighter text-zinc-900 dark:text-white">
        <span className="text-7xl sm:text-9xl md:text-[12rem] xl:text-[14rem] leading-none drop-shadow-[0_15px_45px_rgba(0,0,0,0.06)] dark:drop-shadow-[0_15px_45px_rgba(0,0,0,0.9)] flex items-center">
          <RollingDigit digit={hoursStr[0] ?? "0"} animate={shouldAnimate} />
          <RollingDigit digit={hoursStr[1] ?? "0"} animate={shouldAnimate} />
          <span
            aria-hidden="true"
            className="mx-1.5 sm:mx-3 md:mx-4 flex flex-col items-center justify-center gap-2.5 sm:gap-4 md:gap-6 self-center opacity-90"
          >
            <span className="size-2.5 sm:size-3.5 md:size-4 xl:size-5 rounded-full bg-current" />
            <span className="size-2.5 sm:size-3.5 md:size-4 xl:size-5 rounded-full bg-current" />
          </span>
          <RollingDigit digit={minutesStr[0] ?? "0"} animate={shouldAnimate} />
          <RollingDigit digit={minutesStr[1] ?? "0"} animate={shouldAnimate} />
        </span>

        <div className="flex flex-col items-start gap-2 pb-3 sm:pb-6 md:pb-8">
          <span className="text-2xl sm:text-4xl md:text-6xl text-zinc-400 font-bold flex items-center">
            <span
              aria-hidden="true"
              className="mr-1.5 sm:mr-2 md:mr-2.5 flex flex-col items-center justify-center gap-1.5 sm:gap-2.5 md:gap-3"
            >
              <span className="size-1.5 sm:size-2 md:size-2.5 rounded-full bg-current" />
              <span className="size-1.5 sm:size-2 md:size-2.5 rounded-full bg-current" />
            </span>
            <RollingDigit digit={secondsStr[0] ?? "0"} animate={shouldAnimate} />
            <RollingDigit digit={secondsStr[1] ?? "0"} animate={shouldAnimate} />
          </span>
          {periodLabel && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-900/5 dark:bg-white/[0.08] border border-zinc-300/70 dark:border-white/15 backdrop-blur-md shadow-xs text-[11px] sm:text-xs font-mono font-bold tracking-[0.18em] text-zinc-700 dark:text-zinc-100">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-[var(--theme-primary)] shadow-[0_0_6px_var(--theme-primary)]"
              />
              <span>{periodLabel}</span>
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
