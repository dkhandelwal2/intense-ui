"use client";

import React, { memo } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { RevealCopyGroup } from "./types";

const CHAR_EASE = [0.22, 1, 0.36, 1] as const;

export interface RevealGroupItem {
  group: RevealCopyGroup;
  staggerDelay: number;
}

interface RevealValueProps {
  items: RevealGroupItem[];
  isMasked: boolean;
  reducedMotion: boolean;
  textClassName: string;
  groupGapClassName: string;
}

export const RevealValue = memo(function RevealValue({
  items,
  isMasked,
  reducedMotion,
  textClassName,
  groupGapClassName,
}: RevealValueProps) {
  return (
    <span
      className={cn(
        "inline-flex min-w-0 items-center font-mono font-medium tabular-nums select-text text-neutral-800 dark:text-neutral-100",
        textClassName,
        groupGapClassName
      )}
    >
      {items.map(({ group, staggerDelay }, groupIdx) => (
        <span key={groupIdx} className="inline-flex shrink-0">
          {group.chars.split("").map((char, charIdx) => {
            if (!group.isMaskedFlags[charIdx]) {
              return <span key={charIdx}>{char}</span>;
            }

            const displayChar = isMasked ? group.maskedChars[charIdx] : char;

            return (
              <span
                key={charIdx}
                className="relative inline-flex items-center justify-center"
              >
                <span className="invisible" aria-hidden="true">
                  {char}
                </span>
                <motion.span
                  key={`${charIdx}-${isMasked ? "m" : "r"}`}
                  initial={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, filter: "blur(3px)", y: isMasked ? -2 : 2 }
                  }
                  animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  transition={
                    reducedMotion
                      ? { duration: 0.12 }
                      : {
                          duration: 0.24,
                          delay: staggerDelay + charIdx * 0.02,
                          ease: CHAR_EASE,
                        }
                  }
                  className={cn(
                    "absolute inset-0 flex items-center justify-center",
                    isMasked && "text-neutral-400 dark:text-neutral-500"
                  )}
                >
                  {displayChar}
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
});
