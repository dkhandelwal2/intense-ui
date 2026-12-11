"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface MorphingChartSwitcherIconProps {
  view: "chart" | "list";
  playTrigger: number;
}

/**
 * Keyframe-accurate animated icons derived from the provided Lottie JSONs:
 * - "chart": bar-chart-2.json (vertical bars at x=6,12,18 from y=20)
 * - "list": bar-chart.json rotated horizontally (horizontal bars at y=6,12,18 from x=4)
 */
export function MorphingChartSwitcherIcon({
  view,
  playTrigger,
}: MorphingChartSwitcherIconProps) {
  const shouldReduceMotion = useReducedMotion();

  if (view === "chart") {
    return (
      <svg
        key={`chart-${playTrigger}`}
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <motion.line
          x1="6"
          y1="20"
          x2="6"
          initial={{ y2: 14 }}
          animate={
            shouldReduceMotion
              ? { y2: 14 }
              : { y2: [14, 18.5, 18.5, 12.5, 14] }
          }
          transition={{
            duration: 0.8,
            times: [0, 0.25, 0.33, 0.75, 1],
            ease: [0.42, 0, 0.58, 1],
          }}
        />
        <motion.line
          x1="12"
          y1="20"
          x2="12"
          initial={{ y2: 4 }}
          animate={
            shouldReduceMotion
              ? { y2: 4 }
              : { y2: [4, 18.5, 18.5, 2.5, 4] }
          }
          transition={{
            duration: 0.9,
            times: [0, 0.22, 0.41, 0.78, 1],
            ease: [0.42, 0, 0.58, 1],
          }}
        />
        <motion.line
          x1="18"
          y1="20"
          x2="18"
          initial={{ y2: 10 }}
          animate={
            shouldReduceMotion
              ? { y2: 10 }
              : { y2: [10, 18.5, 18.5, 8.5, 10] }
          }
          transition={{
            duration: 1.0,
            times: [0, 0.2, 0.47, 0.8, 1],
            ease: [0.42, 0, 0.58, 1],
          }}
        />
      </svg>
    );
  }

  return (
    <svg
      key={`list-${playTrigger}`}
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <motion.line
        x1="4"
        y1="6"
        y2="6"
        initial={{ x2: 20 }}
        animate={
          shouldReduceMotion
            ? { x2: 20 }
            : { x2: [20, 5.5, 5.5, 21.5, 20] }
        }
        transition={{
          duration: 1.0,
          times: [0, 0.2, 0.47, 0.8, 1],
          ease: [0.42, 0, 0.58, 1],
        }}
      />
      <motion.line
        x1="4"
        y1="12"
        y2="12"
        initial={{ x2: 14 }}
        animate={
          shouldReduceMotion
            ? { x2: 14 }
            : { x2: [14, 5.5, 5.5, 15.5, 14] }
        }
        transition={{
          duration: 0.9,
          times: [0, 0.22, 0.41, 0.78, 1],
          ease: [0.42, 0, 0.58, 1],
        }}
      />
      <motion.line
        x1="4"
        y1="18"
        y2="18"
        initial={{ x2: 8 }}
        animate={
          shouldReduceMotion
            ? { x2: 8 }
            : { x2: [8, 5.5, 5.5, 9.5, 8] }
        }
        transition={{
          duration: 0.8,
          times: [0, 0.25, 0.33, 0.75, 1],
          ease: [0.42, 0, 0.58, 1],
        }}
      />
    </svg>
  );
}
