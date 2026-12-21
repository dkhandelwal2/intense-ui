"use client";

import { useEffect, useState, type RefObject } from "react";
import { DEFAULT_DESKTOP_STAGE } from "./constants";
import type { StageSize } from "./types";

const HOVER_MEDIA_QUERY = "(hover: hover) and (pointer: fine)";

/**
 * Tracks unscaled inner stage dimensions (via clientWidth/clientHeight so
 * CSS-transformed previews stay aligned) and client hover capability.
 */
export function useStageMetrics(stageRef: RefObject<HTMLDivElement | null>) {
  const [stageSize, setStageSize] = useState<StageSize>(DEFAULT_DESKTOP_STAGE);
  const [canHover, setCanHover] = useState(true);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }
    const mq = window.matchMedia(HOVER_MEDIA_QUERY);
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const update = () => {
      const width = el.clientWidth;
      const height = el.clientHeight;
      if (width > 0 && height > 0) {
        setStageSize((prev) =>
          prev.width === width && prev.height === height
            ? prev
            : { width, height }
        );
      }
    };
    update();

    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [stageRef]);

  return { stageSize, canHover };
}
