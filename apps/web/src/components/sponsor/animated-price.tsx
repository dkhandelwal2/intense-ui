"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

interface AnimatedPriceProps {
  readonly value: string;
  readonly className?: string;
}

/**
 * Spring-animated price display that slides cleanly on currency or cadence changes.
 */
export function AnimatedPrice({ value, className = "" }: AnimatedPriceProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <span className={`tabular-nums ${className}`}>{value}</span>;
  }

  return (
    <span className="relative inline-flex overflow-hidden align-baseline">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: 18, opacity: 0, filter: "blur(4px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: -18, opacity: 0, filter: "blur(4px)" }}
          transition={{
            type: "spring",
            stiffness: 420,
            damping: 30,
            mass: 0.8,
          }}
          className={`inline-block tabular-nums ${className}`}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
