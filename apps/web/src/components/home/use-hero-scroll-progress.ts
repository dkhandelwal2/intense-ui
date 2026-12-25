"use client";

import { useEffect } from "react";
import type { RefObject } from "react";

const STICKY_TOP_PX = 80;
const PHASE_ONE_END = 0.88;
const PHASE_TWO_START = 0.66;

function clampUnit(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function smoothStep(value: number): number {
  return value * value * (3 - 2 * value);
}

/**
 * Drives Lenis-style two-phase CSS custom properties (--p1, --p2) directly on
 * the hero runway element via rAF-throttled passive scroll events so the zoom
 * and curtain wipe run purely on the compositor with zero React re-renders.
 */
export function useHeroScrollProgress(
  runwayRef: RefObject<HTMLElement | null>,
  disabled: boolean
): void {
  useEffect(() => {
    const runway = runwayRef.current;
    if (!runway) return;

    if (disabled) {
      runway.style.setProperty("--p1", "0");
      runway.style.setProperty("--p2", "0");
      return;
    }

    let rafId: number | null = null;

    const applyProgress = () => {
      rafId = null;
      const rect = runway.getBoundingClientRect();
      const viewportHeight = window.innerHeight - STICKY_TOP_PX;
      const totalScrollable = Math.max(1, rect.height - viewportHeight);
      const raw = clampUnit((STICKY_TOP_PX - rect.top) / totalScrollable);

      const p1 = smoothStep(clampUnit(raw / PHASE_ONE_END));
      const p2 = smoothStep(
        clampUnit((raw - PHASE_TWO_START) / (1 - PHASE_TWO_START))
      );

      runway.style.setProperty("--p1", p1.toFixed(4));
      runway.style.setProperty("--p2", p2.toFixed(4));
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(applyProgress);
    };

    applyProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [runwayRef, disabled]);
}
