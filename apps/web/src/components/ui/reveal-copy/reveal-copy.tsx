"use client";

import React, { useMemo } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Copy, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { CountdownRing } from "@/assets/svg";
import {
  ACCENT_TOKENS,
  BUTTON_SPRING,
  DEFAULT_COPIED_DURATION,
  DEFAULT_GROUP_SIZE,
  DEFAULT_MASK_CHAR,
  DEFAULT_REVEAL_DURATION,
  DEFAULT_REVEAL_VALUE,
  DEFAULT_VISIBLE_END,
  DEFAULT_VISIBLE_START,
  ICON_SPRING,
  MASKED_BUTTON_CLASSES,
  SIZE_TOKENS,
} from "./constants";
import { RevealValue, type RevealGroupItem } from "./reveal-value";
import { useRevealCopy } from "./use-reveal-copy";
import { buildRevealGroups } from "./utils";
import type { RevealCopyProps, RevealCopyState } from "./types";

const ACTION_ICON_CONFIG: Record<
  RevealCopyState,
  { icon: typeof Eye; key: string; strokeWidth: number; initialScale: number }
> = {
  masked: { icon: Eye, key: "eye", strokeWidth: 2.2, initialScale: 0.72 },
  revealed: { icon: Copy, key: "copy", strokeWidth: 2.2, initialScale: 0.72 },
  copied: { icon: Check, key: "check", strokeWidth: 2.75, initialScale: 0.6 },
};

const GROUP_STAGGER_STEP = 0.055;

export function RevealCopy({
  value = DEFAULT_REVEAL_VALUE,
  visibleStart = DEFAULT_VISIBLE_START,
  visibleEnd = DEFAULT_VISIBLE_END,
  groupSize = DEFAULT_GROUP_SIZE,
  maskChar = DEFAULT_MASK_CHAR,
  revealDuration = DEFAULT_REVEAL_DURATION,
  copiedDuration = DEFAULT_COPIED_DURATION,
  hideAfterCopy = true,
  size = "md",
  accent = "emerald",
  labels = {},
  disabled = false,
  className,
  onReveal,
  onHide,
  onCopy,
}: RevealCopyProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const sizeToken = SIZE_TOKENS[size];
  const accentToken = ACCENT_TOKENS[accent];

  const { state, revealKey, announcement, handleAction, handleKeyDown } =
    useRevealCopy({
      value,
      revealDuration,
      copiedDuration,
      hideAfterCopy,
      disabled,
      labels,
      onReveal,
      onHide,
      onCopy,
    });

  const groupItems = useMemo<RevealGroupItem[]>(() => {
    const groups = buildRevealGroups(value, {
      visibleStart,
      visibleEnd,
      groupSize,
      maskChar,
    });

    let hiddenIndex = 0;
    return groups.map((group) => ({
      group,
      staggerDelay: group.hasMasked ? hiddenIndex++ * GROUP_STAGGER_STEP : 0,
    }));
  }, [value, visibleStart, visibleEnd, groupSize, maskChar]);

  const isMasked = state === "masked";
  const isRevealed = state === "revealed";
  const isCopied = state === "copied";
  const iconConfig = ACTION_ICON_CONFIG[state];
  const ActionIcon = iconConfig.icon;

  const buttonLabel = isMasked
    ? labels.reveal ?? "Reveal value"
    : isRevealed
      ? labels.copy ?? "Copy value to clipboard"
      : labels.copied ?? "Copied to clipboard";

  const buttonStyleClass = isMasked
    ? MASKED_BUTTON_CLASSES
    : isRevealed
      ? cn(
          accentToken.revealedBg,
          accentToken.revealedText,
          accentToken.revealedHover
        )
      : cn(accentToken.copiedBg, accentToken.copiedText);

  const iconEdgeState = shouldReduceMotion
    ? { opacity: 0 }
    : { opacity: 0, scale: iconConfig.initialScale };

  return (
    <div
      onKeyDown={handleKeyDown}
      className={cn(
        "relative inline-flex max-w-full items-center justify-between border bg-white shadow-[0_2px_10px_-3px_rgba(0,0,0,0.08),0_1px_2px_-1px_rgba(0,0,0,0.04)] transition-shadow duration-200 dark:bg-neutral-900 dark:shadow-[0_2px_14px_-4px_rgba(0,0,0,0.5)]",
        "border-neutral-200/90 dark:border-neutral-800",
        sizeToken.container,
        disabled && "opacity-60 pointer-events-none",
        className
      )}
    >
      <RevealValue
        items={groupItems}
        isMasked={isMasked}
        reducedMotion={shouldReduceMotion}
        textClassName={sizeToken.text}
        groupGapClassName={sizeToken.groupGap}
      />

      <motion.button
        type="button"
        onClick={handleAction}
        disabled={disabled || isCopied}
        aria-label={buttonLabel}
        title={buttonLabel}
        whileTap={shouldReduceMotion || isCopied ? undefined : { scale: 0.92 }}
        transition={BUTTON_SPRING}
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500 dark:focus-visible:ring-offset-neutral-900",
          isCopied && "cursor-default",
          sizeToken.buttonClass,
          buttonStyleClass
        )}
      >
        {isRevealed && revealDuration > 0 && (
          <CountdownRing
            key={revealKey}
            size={sizeToken.buttonSize}
            radius={sizeToken.buttonRadius}
            strokeWidth={sizeToken.strokeWidth}
            strokeColor={accentToken.ringStroke}
            trackColor={accentToken.ringTrack}
            durationMs={revealDuration}
            reducedMotion={shouldReduceMotion}
          />
        )}

        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={iconConfig.key}
            initial={iconEdgeState}
            animate={{ opacity: 1, scale: 1 }}
            exit={iconEdgeState}
            transition={shouldReduceMotion ? { duration: 0.1 } : ICON_SPRING}
            className="flex items-center justify-center"
          >
            <ActionIcon
              className={sizeToken.iconClass}
              strokeWidth={iconConfig.strokeWidth}
            />
          </motion.span>
        </AnimatePresence>
      </motion.button>

      <span className="sr-only" aria-live="polite">
        {announcement}
      </span>
    </div>
  );
}
