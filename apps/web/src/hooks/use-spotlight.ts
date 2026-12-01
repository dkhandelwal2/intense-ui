"use client";

import { useRef, useCallback, useEffect } from "react";

interface SpotlightPosition {
  x: number;
  y: number;
}

/**
 * Lightweight 60 FPS cursor spotlight tracker updating CSS custom properties
 * (--spot-x, --spot-y) directly on the host element without React re-renders.
 */
export function useSpotlight<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  const frameRef = useRef<number | null>(null);
  const nextPosRef = useRef<SpotlightPosition | null>(null);

  const flushPosition = useCallback(() => {
    frameRef.current = null;
    const el = ref.current;
    const pos = nextPosRef.current;
    if (!el || !pos) return;
    el.style.setProperty("--spot-x", `${pos.x}px`);
    el.style.setProperty("--spot-y", `${pos.y}px`);
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<T>) => {
      if (e.pointerType === "touch") return;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      nextPosRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
      if (frameRef.current === null) {
        frameRef.current = window.requestAnimationFrame(flushPosition);
      }
    },
    [flushPosition]
  );

  const handlePointerLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.removeProperty("--spot-x");
    el.style.removeProperty("--spot-y");
  }, []);

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return {
    ref,
    spotlightProps: {
      onPointerMove: handlePointerMove,
      onPointerLeave: handlePointerLeave,
    },
  } as const;
}
