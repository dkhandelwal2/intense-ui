"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertCircle, AlertTriangle, CheckCircle2, Info, Loader2, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  dismissToast,
  pauseAllToastTimers,
  resumeAllToastTimers,
  subscribeToasts,
} from "./toast-store";
import type {
  ToastConfig,
  ToasterProps,
  ToastItem,
  ToastPosition,
  ToastVariant,
} from "./types";

const POSITION_CLASSES: Record<ToastPosition, string> = {
  "top-left": "top-5 left-5 items-start",
  "top-center": "top-5 left-1/2 -translate-x-1/2 items-center",
  "top-right": "top-5 right-5 items-end",
  "bottom-left": "bottom-5 left-5 items-start",
  "bottom-center": "bottom-5 left-1/2 -translate-x-1/2 items-center",
  "bottom-right": "bottom-5 right-5 items-end",
};

const VARIANT_STYLES: Record<
  ToastVariant,
  {
    icon: React.ComponentType<{ className?: string }>;
    iconClass: string;
    ringClass: string;
    barClass: string;
    coloredClass: string;
  }
> = {
  default: {
    icon: Sparkles,
    iconClass: "text-[var(--theme-primary)]",
    ringClass: "border-zinc-200/90 dark:border-white/12",
    barClass: "bg-[var(--theme-primary)]",
    coloredClass:
      "border-[var(--theme-primary)]/40 bg-[#FDF2F8]/95 text-[#83004A] dark:bg-[#2B0B1E]/95 dark:text-pink-100",
  },
  success: {
    icon: CheckCircle2,
    iconClass: "text-emerald-500 dark:text-emerald-400",
    ringClass: "border-emerald-500/25 dark:border-emerald-400/25",
    barClass: "bg-emerald-500",
    coloredClass:
      "border-emerald-500/40 bg-emerald-50/95 text-emerald-950 dark:bg-emerald-950/92 dark:text-emerald-100",
  },
  error: {
    icon: AlertCircle,
    iconClass: "text-rose-500 dark:text-rose-400",
    ringClass: "border-rose-500/25 dark:border-rose-400/25",
    barClass: "bg-rose-500",
    coloredClass:
      "border-rose-500/40 bg-rose-50/95 text-rose-950 dark:bg-rose-950/92 dark:text-rose-100",
  },
  warning: {
    icon: AlertTriangle,
    iconClass: "text-amber-500 dark:text-amber-400",
    ringClass: "border-amber-500/25 dark:border-amber-400/25",
    barClass: "bg-amber-500",
    coloredClass:
      "border-amber-500/40 bg-amber-50/95 text-amber-950 dark:bg-amber-950/92 dark:text-amber-100",
  },
  info: {
    icon: Info,
    iconClass: "text-sky-500 dark:text-sky-400",
    ringClass: "border-sky-500/25 dark:border-sky-400/25",
    barClass: "bg-sky-500",
    coloredClass:
      "border-sky-500/40 bg-sky-50/95 text-sky-950 dark:bg-sky-950/92 dark:text-sky-100",
  },
  loading: {
    icon: Loader2,
    iconClass: "text-[var(--theme-primary)] animate-spin",
    ringClass: "border-zinc-200/90 dark:border-white/12",
    barClass: "bg-[var(--theme-primary)]",
    coloredClass:
      "border-[var(--theme-primary)]/40 bg-[#FDF2F8]/95 text-[#83004A] dark:bg-[#2B0B1E]/95 dark:text-pink-100",
  },
};

const VARIANT_ICON_ANIMATE: Record<
  ToastVariant,
  { initial: Record<string, number>; animate: Record<string, number | number[]>; duration: number }
> = {
  default: {
    initial: { scale: 0.6, rotate: -20 },
    animate: { scale: [0.6, 1.15, 1], rotate: [-20, 8, 0] },
    duration: 0.45,
  },
  success: {
    initial: { scale: 0.5 },
    animate: { scale: [0.5, 1.2, 1] },
    duration: 0.42,
  },
  error: {
    initial: { scale: 0.85 },
    animate: { scale: 1, x: [0, -3, 3, -2, 2, 0] },
    duration: 0.42,
  },
  warning: {
    initial: { scale: 0.75 },
    animate: { scale: 1, rotate: [0, -12, 10, -6, 6, 0] },
    duration: 0.48,
  },
  info: {
    initial: { scale: 0.65, y: 3 },
    animate: { scale: [0.65, 1.1, 1], y: [3, 0] },
    duration: 0.36,
  },
  loading: {
    initial: { scale: 0.85 },
    animate: { scale: 1 },
    duration: 0.25,
  },
};

const SONNER_TRANSITION = {
  duration: 0.4,
  ease: [0.22, 1, 0.36, 1] as const,
};

const SONNER_EXIT_COLLAPSED = {
  duration: 0.25,
  ease: [0.22, 1, 0.36, 1] as const,
};

const TOAST_HEIGHT_PX = 64;
const STACK_GAP_PX = 14;
const EXPANDED_STEP_PX = TOAST_HEIGHT_PX + STACK_GAP_PX;
const COLLAPSED_STEP_PX = STACK_GAP_PX;

export function Toaster({
  position = "bottom-right",
  maxVisible = 4,
  stacked = true,
  showTimer = true,
  showIcon = true,
  showCloseButton = true,
  rounded = false,
  colored = false,
  backdropBlurOnHover = true,
  icons,
  className,
}: ToasterProps) {
  const [items, setItems] = useState<ReadonlyArray<ToastItem>>([]);
  const [runtimeConfig, setRuntimeConfig] = useState<ToastConfig>({});
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(
    () =>
      subscribeToasts((nextItems, nextConfig) => {
        setItems(nextItems);
        setRuntimeConfig(nextConfig);
      }),
    []
  );

  const activePosition = runtimeConfig.position ?? position;
  const activeStacked = runtimeConfig.stacked ?? stacked;
  const activeShowTimer = runtimeConfig.showTimer ?? showTimer;
  const activeShowIcon = runtimeConfig.showIcon ?? showIcon;
  const activeShowClose = runtimeConfig.showCloseButton ?? showCloseButton;
  const activeRounded = runtimeConfig.rounded ?? rounded;
  const activeColored = runtimeConfig.colored ?? colored;
  const isTop = activePosition.startsWith("top");
  const isCollapsed = activeStacked && !isHovered;
  const visible = (isCollapsed ? items.slice(-maxVisible) : items).slice().reverse();
  const dir = isTop ? 1 : -1;

  useEffect(() => {
    if (items.length === 0 && isHovered) {
      setIsHovered(false);
      resumeAllToastTimers();
    }
  }, [items.length, isHovered]);

  // Keep a stable hover hit area matching the expanded stack so the cursor never drops out
  const expandedHeight =
    visible.length > 0 ? Math.max(72, visible.length * EXPANDED_STEP_PX) : 0;

  const handleMouseEnter = () => {
    setIsHovered(true);
    pauseAllToastTimers();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    resumeAllToastTimers();
  };

  const showFocusBackdrop = backdropBlurOnHover && isHovered && visible.length > 0;

  return (
    <>
      <AnimatePresence>
        {showFocusBackdrop && (
          <motion.div
            key="toast-focus-backdrop"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed inset-0 z-[219] bg-black/15 dark:bg-black/35 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>

      <div
        aria-live="polite"
        aria-atomic="false"
        className={cn(
          "pointer-events-none fixed z-[220] w-full max-w-[360px] px-4 sm:px-0 flex flex-col",
          POSITION_CLASSES[activePosition],
          className
        )}
      >
        <div
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          style={{ height: expandedHeight }}
          className={cn(
            "relative w-full",
            isHovered && visible.length > 0
              ? "pointer-events-auto"
              : "pointer-events-none"
          )}
        >
          <AnimatePresence>
          {visible.map((item, depth) => {
            const style = VARIANT_STYLES[item.variant];
            const DefaultIcon = style.icon;
            const resolvedIcon =
              item.icon !== undefined
                ? item.icon
                : icons?.[item.variant] !== undefined
                  ? icons[item.variant]
                  : <DefaultIcon className={cn("h-4 w-4 shrink-0", style.iconClass)} />;
            const isFront = depth === 0;
            const edgeY = isTop ? -TOAST_HEIGHT_PX - 12 : TOAST_HEIGHT_PX + 12;
            const targetY = isCollapsed
              ? depth * COLLAPSED_STEP_PX * dir
              : depth * EXPANDED_STEP_PX * dir;
            const targetScale = isCollapsed
              ? Math.max(0.85, 1 - depth * 0.05)
              : 1;
            const hideInnerContent = isCollapsed && !isFront;
            const hasTimer = activeShowTimer && item.showTimer && item.duration > 0;
            const itemShowIcon = item.showIcon ?? activeShowIcon;
            const itemShowClose = item.showCloseButton ?? activeShowClose;
            const itemRounded = item.rounded ?? activeRounded;
            const itemColored = item.colored ?? activeColored;

            return (
              <motion.div
                key={item.id}
                role="status"
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: edgeY, scale: 1 }
                }
                animate={{
                  opacity: 1,
                  y: targetY,
                  scale: targetScale,
                  transition: shouldReduceMotion ? { duration: 0.1 } : SONNER_TRANSITION,
                }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0, transition: { duration: 0.1 } }
                    : isFront
                      ? {
                          opacity: 0,
                          y: edgeY,
                          scale: 1,
                          transition: SONNER_TRANSITION,
                        }
                      : isCollapsed
                        ? {
                            opacity: 0,
                            y: targetY + (isTop ? 24 : -24),
                            scale: targetScale,
                            transition: SONNER_EXIT_COLLAPSED,
                          }
                        : {
                            opacity: 0,
                            y: targetY + (isTop ? -TOAST_HEIGHT_PX : TOAST_HEIGHT_PX),
                            scale: 1,
                            transition: SONNER_TRANSITION,
                          }
                }
                style={{
                  zIndex: visible.length - depth,
                  position: "absolute",
                  [isTop ? "top" : "bottom"]: 0,
                  left: 0,
                  right: 0,
                  transformOrigin: isTop ? "top center" : "bottom center",
                }}
                className={cn(
                  "pointer-events-auto relative overflow-hidden flex h-[64px] w-full items-center gap-2.5 border text-sm shadow-[0_14px_38px_-12px_rgba(0,0,0,0.22)] backdrop-blur-xl dark:shadow-[0_18px_48px_-12px_rgba(0,0,0,0.8)] will-change-transform",
                  itemRounded ? "rounded-full px-5" : "rounded-2xl px-3.5",
                  itemColored
                    ? style.coloredClass
                    : cn(
                        "bg-white/98 text-zinc-900 dark:bg-[#141418]/98 dark:text-zinc-100",
                        style.ringClass
                      )
                )}
              >
                <div
                  className={cn(
                    "flex min-w-0 flex-1 items-center gap-2.5 transition-opacity duration-300",
                    hideInnerContent ? "opacity-0" : "opacity-100"
                  )}
                >
                  {itemShowIcon && resolvedIcon !== null && (() => {
                    const iconAnim = VARIANT_ICON_ANIMATE[item.variant];
                    return (
                      <motion.span
                        key={item.variant}
                        initial={shouldReduceMotion ? false : iconAnim.initial}
                        animate={shouldReduceMotion ? undefined : iconAnim.animate}
                        transition={{ duration: iconAnim.duration, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-flex shrink-0 items-center justify-center"
                      >
                        {resolvedIcon}
                      </motion.span>
                    );
                  })()}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold leading-snug">
                      {item.message}
                    </p>
                    {item.description && (
                      <p
                        className={cn(
                          "mt-0.5 truncate text-xs",
                          itemColored
                            ? "opacity-75"
                            : "text-zinc-500 dark:text-zinc-400"
                        )}
                      >
                        {item.description}
                      </p>
                    )}
                  </div>
                  {item.action && (
                    <button
                      type="button"
                      onClick={() => {
                        item.action?.onClick();
                        dismissToast(item.id);
                      }}
                      className="shrink-0 cursor-pointer rounded-lg bg-zinc-900 px-2.5 py-1 text-[11px] font-semibold text-white transition-opacity hover:opacity-85 dark:bg-white dark:text-zinc-950"
                    >
                      {item.action.label}
                    </button>
                  )}
                  {itemShowClose && (
                    <button
                      type="button"
                      onClick={() => dismissToast(item.id)}
                      aria-label="Dismiss notification"
                      className="inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-black/5 hover:text-zinc-800 dark:hover:bg-white/10 dark:hover:text-zinc-100"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>

                {hasTimer && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-black/[0.06] dark:bg-white/[0.08]"
                  >
                    <span
                      className={cn("block h-full origin-left", style.barClass)}
                      style={{
                        animation: `toast-progress ${item.duration}ms linear forwards`,
                        animationPlayState: isHovered ? "paused" : "running",
                      }}
                    />
                  </span>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
    </>
  );
}
