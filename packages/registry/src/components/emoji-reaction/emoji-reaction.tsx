"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, SmilePlus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DEFAULT_QUICK_EMOJIS,
  DEFAULT_SPREAD_COUNT,
  EMOJI_SIZE_CONFIG,
} from "./constants";
import { EMOJI_BUNDLE } from "./emoji-bundle";
import { EmojiBundlePopover } from "./emoji-bundle-popover";
import { EmojiSpreadLayer } from "./emoji-spread-layer";
import type { EmojiReactionProps, SpreadParticle } from "./types";

let particleCounter = 0;

function createStreamParticles(
  emoji: string,
  originX: number,
  originY: number,
  count: number,
  spreadDistance: number,
  spreadHeight: number,
  enable3D: boolean
): SpreadParticle[] {
  const safeCount = Math.max(0, Math.round(count));
  const particles: SpreadParticle[] = [];
  const staggerStep = safeCount > 1 ? Math.min(0.16, 1.0 / safeCount) : 0;

  for (let i = 0; i < safeCount; i += 1) {
    particleCounter += 1;
    // Stratified fan lane so particles spread evenly without bunching in a column
    const ratio = safeCount > 1 ? i / (safeCount - 1) : 0.5;
    const lane = (ratio - 0.5) * 2 + (Math.random() - 0.5) * 0.35;
    const launchX = Math.max(-1, Math.min(1, lane)) * 6;
    const driftX = lane * spreadDistance;
    const travelY = -spreadHeight * (0.72 + Math.random() * 0.34);

    particles.push({
      id: `ep-${particleCounter}-${Date.now()}`,
      emoji,
      originX: originX + launchX,
      originY,
      targetX: driftX,
      targetY: travelY,
      targetZ: enable3D ? (Math.random() > 0.4 ? 1 : -1) * (35 + Math.random() * 65) : 0,
      // Gentle 3D tilt (never edge-on near 90deg) so emojis stay crisp & recognizable
      rotateX: enable3D ? (Math.random() - 0.5) * 34 : 0,
      rotateY: enable3D ? (Math.random() - 0.5) * 42 : 0,
      rotateZ: (Math.random() - 0.5) * 26,
      scalePeak: 0.85 + Math.random() * 0.28,
      duration: 1.15 + Math.random() * 0.35,
      delay: i * staggerStep,
    });
  }

  return particles;
}

export function EmojiReaction({
  emojis = DEFAULT_QUICK_EMOJIS,
  emojiBundle = EMOJI_BUNDLE,
  spreadCount = DEFAULT_SPREAD_COUNT,
  size = "md",
  variant = "trigger",
  defaultOpen = false,
  showBundlePicker = true,
  showCounts = true,
  enable3D = true,
  initialCounts = {},
  onReact,
  className,
}: EmojiReactionProps) {
  const sizeConfig = EMOJI_SIZE_CONFIG[size];

  const [isBarOpen, setIsBarOpen] = useState(
    variant === "bar" ? true : defaultOpen
  );
  const [isBundleOpen, setIsBundleOpen] = useState(false);
  const [popoverCoords, setPopoverCoords] = useState<{
    left: number;
    top: number;
    placement: "top" | "bottom" | "right";
  } | null>(null);
  const [counts, setCounts] = useState<Record<string, number>>(initialCounts);
  const [activeEmoji, setActiveEmoji] = useState<string | null>(null);
  const [particles, setParticles] = useState<SpreadParticle[]>([]);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const plusBtnRef = useRef<HTMLButtonElement | null>(null);
  const holdTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const didHoldStreamRef = useRef(false);
  const cleanupTimersRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  useEffect(() => {
    if (variant === "bar") {
      setIsBarOpen(true);
    }
  }, [variant]);

  useEffect(() => {
    const handleOutside = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        !rootRef.current?.contains(target) &&
        !popoverRef.current?.contains(target)
      ) {
        setIsBundleOpen(false);
        if (variant === "trigger") {
          setIsBarOpen(false);
        }
      }
    };
    document.addEventListener("pointerdown", handleOutside);
    return () => document.removeEventListener("pointerdown", handleOutside);
  }, [variant]);

  const updatePopoverPosition = useCallback(() => {
    const anchor = barRef.current ?? rootRef.current;
    if (!anchor || typeof window === "undefined") return;
    const rect = anchor.getBoundingClientRect();
    const isDesktop = window.innerWidth >= 768;
    const popoverWidth = Math.min(324, window.innerWidth - 24);
    const popoverHeight = 300;

    if (isDesktop) {
      const rightLeft = rect.right + 12;
      const fitsRight = rightLeft + popoverWidth <= window.innerWidth - 12;
      const left = fitsRight
        ? rightLeft
        : Math.max(12, rect.left - popoverWidth - 12);
      const centeredTop = rect.top + rect.height / 2 - popoverHeight / 2;
      const top = Math.max(
        88,
        Math.min(centeredTop, window.innerHeight - popoverHeight - 16)
      );
      setPopoverCoords({ left, top, placement: "right" });
      return;
    }

    const centeredLeft = rect.left + rect.width / 2 - popoverWidth / 2;
    const left = Math.max(
      12,
      Math.min(centeredLeft, window.innerWidth - popoverWidth - 12)
    );
    const headerClearance = 84;
    const fitsAbove = rect.top - popoverHeight - 10 >= headerClearance;
    if (fitsAbove) {
      setPopoverCoords({ left, top: rect.top - 10, placement: "top" });
      return;
    }
    const bottomTop = Math.min(
      rect.bottom + 10,
      window.innerHeight - popoverHeight - 16
    );
    setPopoverCoords({
      left,
      top: Math.max(headerClearance, bottomTop),
      placement: "bottom",
    });
  }, []);

  useEffect(() => {
    if (!isBundleOpen) return;
    updatePopoverPosition();
    window.addEventListener("resize", updatePopoverPosition);
    window.addEventListener("scroll", updatePopoverPosition, true);
    return () => {
      window.removeEventListener("resize", updatePopoverPosition);
      window.removeEventListener("scroll", updatePopoverPosition, true);
    };
  }, [isBundleOpen, updatePopoverPosition]);

  useEffect(() => {
    const timers = cleanupTimersRef.current;
    return () => {
      if (holdTimerRef.current) clearInterval(holdTimerRef.current);
      timers.forEach((t) => clearTimeout(t));
      timers.clear();
    };
  }, []);

  /**
   * Computes local (x, y) inside the pill bar (`barRef`) so particles always
   * launch dead-center from behind the clicked emoji button even inside
   * transformed or scaled ancestors.
   */
  const getLocalOrigin = useCallback((el: HTMLElement | null) => {
    const bar = barRef.current;
    if (!bar) return { x: 100, y: 24 };
    const target = el && bar.contains(el) ? el : plusBtnRef.current;
    if (!target) {
      return { x: bar.offsetWidth / 2, y: bar.offsetHeight / 2 };
    }
    return {
      x: target.offsetLeft + target.offsetWidth / 2,
      y: target.offsetTop + target.offsetHeight / 2,
    };
  }, []);

  const spawnBurstAtElement = useCallback(
    (emoji: string, el: HTMLElement | null) => {
      const { x, y } = getLocalOrigin(el);
      const batch = createStreamParticles(
        emoji,
        x,
        y,
        spreadCount,
        sizeConfig.spreadDistance,
        sizeConfig.spreadHeight,
        enable3D
      );
      if (batch.length === 0) return;

      const ids = new Set(batch.map((p) => p.id));
      setParticles((prev) => [...prev.slice(-60), ...batch]);

      const maxLifetimeMs =
        Math.max(...batch.map((p) => p.duration + p.delay)) * 1000 + 250;
      const timer = setTimeout(() => {
        setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
        cleanupTimersRef.current.delete(timer);
      }, maxLifetimeMs);
      cleanupTimersRef.current.add(timer);
    },
    [
      getLocalOrigin,
      spreadCount,
      sizeConfig.spreadDistance,
      sizeConfig.spreadHeight,
      enable3D,
    ]
  );

  const triggerReaction = useCallback(
    (emoji: string, el: HTMLElement | null) => {
      setActiveEmoji(emoji);
      spawnBurstAtElement(emoji, el);
      setCounts((prev) => {
        const next = { ...prev, [emoji]: (prev[emoji] ?? 0) + 1 };
        onReact?.(emoji, next);
        return next;
      });
    },
    [onReact, spawnBurstAtElement]
  );

  const stopHoldStream = useCallback(() => {
    if (holdTimerRef.current) {
      clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  }, []);

  const startHoldStream = useCallback(
    (emoji: string, el: HTMLElement) => {
      stopHoldStream();
      didHoldStreamRef.current = false;
      holdTimerRef.current = setInterval(() => {
        didHoldStreamRef.current = true;
        spawnBurstAtElement(emoji, el);
      }, 520);
    },
    [spawnBurstAtElement, stopHoldStream]
  );

  const reactedEntries = Object.entries(counts).filter(([, count]) => count > 0);

  const reactionBarNode = (
    <AnimatePresence>
      {isBarOpen && (
        <motion.div
          ref={barRef}
          role="toolbar"
          aria-label="Emoji reactions"
          initial={
            variant === "trigger"
              ? { opacity: 0, y: 10, scale: 0.85 }
              : false
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 520, damping: 30 }}
          className={cn(
            "inline-flex items-center gap-0.5 sm:gap-1 max-w-[calc(100vw-2.5rem)] rounded-full border border-zinc-200/80 dark:border-white/10 bg-[#F4F4F9] dark:bg-[#262626] p-1 sm:p-1.5 shadow-xl overflow-visible",
            variant === "trigger"
              ? "absolute bottom-full left-1/2 -translate-x-1/2 mb-3.5 z-30"
              : "relative"
          )}
        >
          {/* 3D Spreading Particle Layer anchored inside the pill at z-0 */}
          <EmojiSpreadLayer
            particles={particles}
            fontSizePx={sizeConfig.particleFontPx}
            enable3D={enable3D}
          />

          {emojis.map((emoji, index) => {
            const isSelected = activeEmoji === emoji;
            return (
              <motion.button
                key={emoji}
                type="button"
                aria-label={`React with ${emoji}`}
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 800,
                  damping: 25,
                  delay: variant === "trigger" ? 0.04 + index * 0.035 : 0,
                }}
                whileHover={{ y: -4, scale: 1.28 }}
                whileTap={{ scale: 0.92 }}
                onPointerDown={(e) => {
                  startHoldStream(emoji, e.currentTarget);
                }}
                onPointerUp={stopHoldStream}
                onPointerLeave={stopHoldStream}
                onPointerCancel={stopHoldStream}
                onClick={(e) => {
                  if (didHoldStreamRef.current) {
                    didHoldStreamRef.current = false;
                    return;
                  }
                  triggerReaction(emoji, e.currentTarget);
                }}
                className={cn(
                  "relative z-10 flex items-center justify-center rounded-full p-1 transition-colors cursor-pointer shrink-0",
                  sizeConfig.buttonClass,
                  isSelected
                    ? "bg-black/8 dark:bg-white/15"
                    : "hover:bg-black/5 dark:hover:bg-white/10"
                )}
              >
                <span className="leading-none">{emoji}</span>
              </motion.button>
            );
          })}

          {showBundlePicker && (
            <>
              <span
                aria-hidden="true"
                className="relative z-10 mx-0.5 h-5 w-px bg-zinc-300 dark:bg-white/15 shrink-0"
              />
              <motion.button
                ref={plusBtnRef}
                type="button"
                aria-label="Open emoji bundle"
                aria-expanded={isBundleOpen}
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => {
                  setIsBundleOpen((prev) => {
                    const next = !prev;
                    if (next) updatePopoverPosition();
                    return next;
                  });
                }}
                className={cn(
                  "relative z-10 flex items-center justify-center rounded-full bg-black/5 dark:bg-white/10 text-zinc-700 dark:text-zinc-200 hover:bg-black/10 dark:hover:bg-white/20 transition-colors cursor-pointer shrink-0",
                  sizeConfig.buttonClass
                )}
              >
                <Plus className="h-4 w-4" />
              </motion.button>
            </>
          )}

          {/* Tapback Tail (two circular dots when in trigger mode) */}
          {variant === "trigger" && (
            <>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-[#F4F4F9] dark:bg-[#262626]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3.5 left-[calc(50%+6px)] -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-[#F4F4F9] dark:bg-[#262626]"
              />
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div
      ref={rootRef}
      className={cn(
        "relative inline-flex flex-col items-center gap-3 select-none max-w-full",
        className
      )}
    >
      {/* Searchable Emoji Bundle Popover via body portal to escape overflow/stacking contexts */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {isBundleOpen && popoverCoords && (
              <div
                ref={popoverRef}
                style={{
                  position: "fixed",
                  left: popoverCoords.left,
                  top: popoverCoords.top,
                  transform:
                    popoverCoords.placement === "top"
                      ? "translateY(-100%)"
                      : undefined,
                }}
                className="z-50"
              >
                <EmojiBundlePopover
                  bundle={emojiBundle}
                  onSelect={(emoji) => {
                    triggerReaction(emoji, plusBtnRef.current);
                    setIsBundleOpen(false);
                  }}
                  onClose={() => setIsBundleOpen(false)}
                />
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}

      {/* Inline Reaction Pill Bar */}
      {variant === "bar" && reactionBarNode}

      {/* Trigger & Reaction Count Pills Row */}
      <div
        className={cn(
          "flex items-center justify-center gap-2",
          variant === "trigger" ? "flex-col" : "flex-wrap gap-1.5"
        )}
      >
        {variant === "trigger" && (
          <div className="relative inline-flex items-center justify-center">
            {reactionBarNode}
            <motion.button
              type="button"
              aria-label={isBarOpen ? "Close reactions" : "Toggle emoji reactions"}
              aria-expanded={isBarOpen}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                setIsBarOpen((prev) => {
                  if (prev) setIsBundleOpen(false);
                  return !prev;
                });
              }}
              className={cn(
                "inline-flex items-center justify-center rounded-full bg-[#F4F4F9] dark:bg-[#262626] border border-zinc-200/80 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white shadow-sm transition-colors cursor-pointer",
                sizeConfig.triggerClass
              )}
            >
              {isBarOpen ? (
                <X className="h-4 w-4" />
              ) : activeEmoji ? (
                <span className="leading-none">{activeEmoji}</span>
              ) : (
                <SmilePlus className="h-4 w-4" />
              )}
            </motion.button>
          </div>
        )}

        {showCounts && reactedEntries.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {reactedEntries.map(([emoji, count]) => (
              <motion.button
                key={emoji}
                type="button"
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                whileTap={{ scale: 0.92 }}
                onClick={(e) => triggerReaction(emoji, e.currentTarget)}
                aria-label={`${emoji} count ${count}`}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-mono font-medium transition-colors cursor-pointer",
                  activeEmoji === emoji
                    ? "border-[var(--theme-primary)]/40 bg-[var(--theme-primary)]/10 text-foreground"
                    : "border-zinc-200 dark:border-white/10 bg-[#F4F4F9] dark:bg-[#262626] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200/70 dark:hover:bg-zinc-800"
                )}
              >
                <span className="leading-none text-base">{emoji}</span>
                <span>{count}</span>
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
