"use client";

import { useEffect } from "react";
import type { HeroScrollRefs } from "./types";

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
 * Updates only direct GPU-composited properties (transform / opacity) on the
 * specific hero layer refs—no CSS custom-property cascade across descendants,
 * no React re-renders, and cached layout geometry so mobile address-bar shifts
 * cannot cause scroll jank.
 */
export function useHeroScrollProgress(
  refs: HeroScrollRefs
): void {
  useEffect(() => {
    const runway = refs.runwayRef.current;
    if (!runway) return;

    const disabled = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const resetLayers = () => {
      if (refs.gridRef.current) refs.gridRef.current.style.opacity = "1";
      if (refs.glowRef.current) {
        refs.glowRef.current.style.opacity = "0.95";
        refs.glowRef.current.style.transform = "translate3d(-50%, -50%, 0) scale(1)";
      }
      if (refs.wordRef.current) {
        refs.wordRef.current.style.opacity = "1";
        refs.wordRef.current.style.transform = "scale(1)";
      }
      if (refs.topChromeRef.current) refs.topChromeRef.current.style.opacity = "1";
      if (refs.specRef.current) refs.specRef.current.style.opacity = "1";
      if (refs.dockRef.current) {
        refs.dockRef.current.style.opacity = "1";
        refs.dockRef.current.style.transform = "translate3d(0, 0, 0)";
      }
      if (refs.curtainRef.current) {
        refs.curtainRef.current.style.transform = "scaleX(0) translateZ(0)";
      }
    };

    if (disabled) {
      resetLayers();
      return;
    }

    let totalScrollable = 1;
    let startOffset = 0;
    let maxScaleDelta = 7.5;

    const measure = () => {
      const isNarrow = window.innerWidth < 768;
      maxScaleDelta = isNarrow ? 3.2 : 7.5;
      const stageHeight = window.visualViewport?.height ?? window.innerHeight;
      const visibleHeight = stageHeight - STICKY_TOP_PX;
      totalScrollable = Math.max(1, runway.offsetHeight - visibleHeight);
      startOffset = runway.offsetTop - STICKY_TOP_PX;
    };

    const applyProgress = () => {
      const raw = clampUnit((window.scrollY - startOffset) / totalScrollable);

      const p1 = smoothStep(clampUnit(raw / PHASE_ONE_END));
      const p2 = smoothStep(
        clampUnit((raw - PHASE_TWO_START) / (1 - PHASE_TWO_START))
      );

      if (refs.gridRef.current) {
        refs.gridRef.current.style.opacity = (1 - p1 * 0.65).toFixed(3);
      }
      if (refs.glowRef.current) {
        refs.glowRef.current.style.opacity = (0.95 - p1 * 0.85).toFixed(3);
        refs.glowRef.current.style.transform = `translate3d(-50%, -50%, 0) scale(${(
          1 +
          p1 * 1.1
        ).toFixed(3)})`;
      }
      if (refs.wordRef.current) {
        refs.wordRef.current.style.opacity = clampUnit(1 - p2 * 0.85).toFixed(3);
        refs.wordRef.current.style.transform = `scale(${(
          1 +
          p1 * maxScaleDelta
        ).toFixed(3)})`;
      }

      const chromeOpacity = clampUnit(1 - p1 * 3.8).toFixed(3);
      if (refs.topChromeRef.current) {
        refs.topChromeRef.current.style.opacity = chromeOpacity;
      }
      if (refs.specRef.current) {
        refs.specRef.current.style.opacity = clampUnit(1 - p1 * 4).toFixed(3);
      }
      if (refs.dockRef.current) {
        refs.dockRef.current.style.opacity = chromeOpacity;
        refs.dockRef.current.style.transform = `translate3d(0, ${(
          p1 * 24
        ).toFixed(1)}px, 0)`;
      }
      if (refs.curtainRef.current) {
        refs.curtainRef.current.style.transform = `scaleX(${p2.toFixed(
          4
        )}) translateZ(0)`;
      }
    };

    const scheduleUpdate = () => {
      applyProgress();
    };

    const handleResize = () => {
      measure();
      applyProgress();
    };

    measure();
    applyProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", handleResize);
    };
  }, [refs]);
}
