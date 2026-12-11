"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";

export interface MorphingChartWaterFillProps {
  orientation: "horizontal" | "vertical";
  /** Fill ratio between 0 and 1 */
  ratio: number;
  accentHex: string;
  isHighlighted: boolean;
  shouldReduceMotion?: boolean | null;
}

/**
 * Dual-layer animated liquid wave fill for MorphingChart bars (vertical) and list rows (horizontal).
 * Hidden at rest; surges from 0% on hover/selection and recedes symmetrically to 0% on leave.
 */
export function MorphingChartWaterFill({
  orientation,
  ratio,
  accentHex,
  isHighlighted,
  shouldReduceMotion = false,
}: MorphingChartWaterFillProps) {
  const clamped = Math.max(0.12, Math.min(1, ratio));
  const shouldFlow = isHighlighted && !shouldReduceMotion;

  if (orientation === "vertical") {
    const targetHeight = `${Math.round(clamped * 78 + 14)}%`;
    return (
      <AnimatePresence>
        {isHighlighted && (
          <motion.div
            key="vertical-hover-surge"
            aria-hidden="true"
            initial={shouldReduceMotion ? false : { height: "0%", opacity: 0.2 }}
            animate={{ height: targetHeight, opacity: 0.2 }}
            exit={shouldReduceMotion ? undefined : { height: "0%", opacity: 0 }}
            transition={{
              height: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.38, ease: "easeOut" },
            }}
            style={{ backgroundColor: accentHex, color: accentHex }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-visible"
          >
            <motion.svg
              viewBox="0 0 120 20"
              preserveAspectRatio="none"
              animate={shouldFlow ? { x: ["0%", "-50%"] } : undefined}
              transition={
                shouldFlow
                  ? { repeat: Infinity, duration: 2.0, ease: "linear" }
                  : undefined
              }
              className="absolute bottom-[calc(100%-1px)] left-0 h-3 w-[200%] opacity-50"
            >
              <path
                d="M0,20 L0,10 Q15,2 30,10 T60,10 T90,10 T120,10 L120,20 Z"
                fill="currentColor"
              />
            </motion.svg>
            <motion.svg
              viewBox="0 0 120 20"
              preserveAspectRatio="none"
              animate={shouldFlow ? { x: ["-50%", "0%"] } : undefined}
              transition={
                shouldFlow
                  ? { repeat: Infinity, duration: 1.5, ease: "linear" }
                  : undefined
              }
              className="absolute bottom-[calc(100%-1px)] left-0 h-2.5 w-[200%]"
            >
              <path
                d="M0,20 L0,12 Q15,4 30,12 T60,12 T90,12 T120,12 L120,20 Z"
                fill="currentColor"
              />
            </motion.svg>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  const targetWidth = `${Math.round(clamped * 100)}%`;
  return (
    <AnimatePresence>
      {isHighlighted && (
        <motion.div
          key="horizontal-hover-surge"
          aria-hidden="true"
          initial={shouldReduceMotion ? false : { width: "0%", opacity: 0.2 }}
          animate={{ width: targetWidth, opacity: 0.2 }}
          exit={shouldReduceMotion ? undefined : { width: "0%", opacity: 0 }}
          transition={{
            width: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: 0.38, ease: "easeOut" },
          }}
          style={{ backgroundColor: accentHex, color: accentHex }}
          className="pointer-events-none absolute inset-y-0 left-0 z-0 overflow-visible"
        >
          <motion.svg
            viewBox="0 0 24 120"
            preserveAspectRatio="none"
            animate={shouldFlow ? { y: ["0%", "-50%"] } : undefined}
            transition={
              shouldFlow
                ? { repeat: Infinity, duration: 2.0, ease: "linear" }
                : undefined
            }
            className="absolute left-[calc(100%-1px)] top-0 h-[200%] w-4 opacity-50"
          >
            <path
              d="M0,0 L12,0 Q20,15 12,30 T12,60 T12,90 T12,120 L0,120 Z"
              fill="currentColor"
            />
          </motion.svg>
          <motion.svg
            viewBox="0 0 24 120"
            preserveAspectRatio="none"
            animate={shouldFlow ? { y: ["-50%", "0%"] } : undefined}
            transition={
              shouldFlow
                ? { repeat: Infinity, duration: 1.5, ease: "linear" }
                : undefined
            }
            className="absolute left-[calc(100%-1px)] top-0 h-[200%] w-3"
          >
            <path
              d="M0,0 L10,0 Q18,15 10,30 T10,60 T10,90 T10,120 L0,120 Z"
              fill="currentColor"
            />
          </motion.svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
