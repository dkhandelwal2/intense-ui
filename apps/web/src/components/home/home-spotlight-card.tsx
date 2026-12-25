"use client";

import React, { useCallback, useRef } from "react";
import { cn } from "@/lib/utils";
import type { HomeSpotlightCardProps } from "./types";

/**
 * Pure CSS-variable pointer spotlight container (zero React re-renders on mousemove).
 */
export function HomeSpotlightCard({
  children,
  className,
}: HomeSpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    node.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }, []);

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      className={cn(
        "group/spot relative overflow-hidden rounded-[26px] border border-zinc-200/85 dark:border-white/5",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 0, 132, 0.12), transparent 58%)",
        }}
      />
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
}
