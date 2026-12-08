"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { SpreadParticle } from "./types";

interface EmojiSpreadLayerProps {
  particles: readonly SpreadParticle[];
  fontSizePx: number;
  enable3D: boolean;
}

const CLIMB_EASE = [0.22, 1, 0.36, 1] as const;

export function EmojiSpreadLayer({
  particles,
  fontSizePx,
  enable3D,
}: EmojiSpreadLayerProps) {
  if (particles.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        perspective: enable3D ? 700 : undefined,
        transformStyle: enable3D ? "preserve-3d" : undefined,
      }}
      className="pointer-events-none absolute inset-0 z-0 overflow-visible"
    >
      <AnimatePresence>
        {particles.map((p) => (
          <motion.span
            key={p.id}
            initial={{
              x: p.originX,
              y: p.originY,
              z: 0,
              scale: 0.55,
              opacity: 0,
              rotateX: 0,
              rotateY: 0,
              rotateZ: 0,
              filter: "blur(0px)",
            }}
            animate={{
              x: p.originX + p.targetX,
              y: p.originY + p.targetY,
              z: enable3D ? [0, p.targetZ, p.targetZ * 0.4] : 0,
              scale: [0.55, p.scalePeak * 1.12, p.scalePeak, p.scalePeak * 0.72],
              opacity: [0, 1, 1, 0],
              rotateX: enable3D ? [0, p.rotateX, p.rotateX * 0.5] : 0,
              rotateY: enable3D ? [0, p.rotateY, p.rotateY * 0.5] : 0,
              rotateZ: [0, p.rotateZ, -p.rotateZ * 0.45],
              filter: ["blur(0px)", "blur(0px)", "blur(0px)", "blur(3px)"],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: CLIMB_EASE,
              times: [0, 0.16, 0.72, 1],
            }}
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              marginLeft: -(fontSizePx / 2),
              marginTop: -(fontSizePx / 2),
              fontSize: fontSizePx,
              lineHeight: 1,
              transformStyle: enable3D ? "preserve-3d" : undefined,
              filter: enable3D
                ? "drop-shadow(0 8px 14px rgba(0, 0, 0, 0.22))"
                : "drop-shadow(0 4px 8px rgba(0, 0, 0, 0.12))",
              willChange: "transform, opacity",
            }}
            className="select-none"
          >
            {p.emoji}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}
