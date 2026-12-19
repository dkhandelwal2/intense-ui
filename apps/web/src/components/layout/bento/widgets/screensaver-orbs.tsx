"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ScreensaverThemeConfig } from "./screensaver-helpers";

interface ScreensaverOrbsProps {
  theme: ScreensaverThemeConfig;
  isMotionPaused: boolean;
}

export const ScreensaverOrbs = React.memo(function ScreensaverOrbs({
  theme,
  isMotionPaused,
}: ScreensaverOrbsProps) {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = !isMotionPaused && !prefersReducedMotion;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
      {/* Interactive pointer-revealed dot matrix */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-80 transition-opacity duration-300"
        style={{
          backgroundImage: `radial-gradient(${theme.dotColor} 1.25px, transparent 1.25px)`,
          backgroundSize: "26px 26px",
          maskImage:
            "radial-gradient(320px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), black 0%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(320px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), black 0%, transparent 100%)",
        }}
      />

      {/* Interactive pointer spotlight aura */}
      <div
        aria-hidden="true"
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(560px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${theme.spotlightColor}, transparent 75%)`,
        }}
      />

      {/* Ambient drifting aurora orbs */}
      <motion.div
        animate={
          shouldAnimate
            ? {
                x: [0, 40, -30, 0],
                y: [0, -50, 20, 0],
                scale: [1, 1.15, 0.95, 1],
              }
            : { x: 0, y: 0, scale: 1 }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className={cn(
          "absolute -top-32 -left-32 w-96 sm:w-[500px] h-96 sm:h-[500px] rounded-full blur-[130px] transition-colors duration-700",
          theme.orbPrimary
        )}
      />
      <motion.div
        animate={
          shouldAnimate
            ? {
                x: [0, -40, 30, 0],
                y: [0, 40, -30, 0],
                scale: [1, 1.1, 0.9, 1],
              }
            : { x: 0, y: 0, scale: 1 }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className={cn(
          "absolute -bottom-32 -right-32 w-96 sm:w-[500px] h-96 sm:h-[500px] rounded-full blur-[140px] transition-colors duration-700",
          theme.orbSecondary
        )}
      />
      <motion.div
        animate={
          shouldAnimate
            ? {
                x: [0, 25, -20, 0],
                y: [0, -30, 40, 0],
              }
            : { x: 0, y: 0 }
        }
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className={cn(
          "absolute top-1/2 right-1/4 w-80 sm:w-[400px] h-80 sm:h-[400px] rounded-full blur-[120px] transition-colors duration-700",
          theme.orbTertiary
        )}
      />
    </div>
  );
});
