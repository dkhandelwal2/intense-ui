"use client";

import React from "react";
import { motion } from "framer-motion";

export interface CountdownRingProps {
  /** Outer button size in px (square). */
  size: number;
  /** Corner radius matching the action button. */
  radius: number;
  /** Stroke thickness of the progress ring. */
  strokeWidth: number;
  /** Active stroke color (hex/CSS color). */
  strokeColor: string;
  /** Subtle background track color. */
  trackColor: string;
  /** Duration of the countdown in ms. */
  durationMs: number;
  /** When true, skips continuous animation and renders a static ring. */
  reducedMotion: boolean;
}

/**
 * Generates a rounded-rectangle SVG path starting at the top-center edge
 * so the countdown ring depletes cleanly clockwise from 12 o'clock.
 */
function buildTopStartRoundedRectPath(
  size: number,
  radius: number,
  inset: number
): string {
  const s = size - inset * 2;
  const r = Math.min(radius, s / 2);
  const left = inset;
  const top = inset;
  const right = left + s;
  const bottom = top + s;
  const midX = size / 2;

  return [
    `M ${midX} ${top}`,
    `H ${right - r}`,
    `A ${r} ${r} 0 0 1 ${right} ${top + r}`,
    `V ${bottom - r}`,
    `A ${r} ${r} 0 0 1 ${right - r} ${bottom}`,
    `H ${left + r}`,
    `A ${r} ${r} 0 0 1 ${left} ${bottom - r}`,
    `V ${top + r}`,
    `A ${r} ${r} 0 0 1 ${left + r} ${top}`,
    `Z`,
  ].join(" ");
}

export function CountdownRing({
  size,
  radius,
  strokeWidth,
  strokeColor,
  trackColor,
  durationMs,
  reducedMotion,
}: CountdownRingProps) {
  const inset = strokeWidth / 2;
  const pathD = buildTopStartRoundedRectPath(size, radius, inset);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-visible"
    >
      <path
        d={pathD}
        stroke={trackColor}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <motion.path
        d={pathD}
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        initial={{ strokeDasharray: 1, strokeDashoffset: 0 }}
        animate={
          reducedMotion
            ? { strokeDasharray: 1, strokeDashoffset: 0 }
            : { strokeDasharray: 1, strokeDashoffset: 1 }
        }
        transition={
          reducedMotion
            ? { duration: 0.15 }
            : { duration: Math.max(0.1, durationMs / 1000), ease: "linear" }
        }
      />
    </svg>
  );
}
