"use client";

import React, { useEffect } from "react";
import {
  AnimatePresence,
  motion,
  useDragControls,
  useReducedMotion,
} from "framer-motion";
import { cn } from "@/lib/utils";
import type { BottomSheetProps } from "./types";

const SHEET_SPRING = {
  type: "spring" as const,
  damping: 30,
  stiffness: 340,
  mass: 0.85,
};

const DEFAULT_DRAG_OFFSET = 90;
const DEFAULT_DRAG_VELOCITY = 320;
const INTERACTIVE_SELECTOR = "button, a, input, select, textarea";

/**
 * Reusable mobile/modal bottom sheet with spring motion, drag-to-dismiss handle,
 * backdrop click, Escape key handler, reduced-motion support, and body scroll lock.
 */
export function BottomSheet({
  isOpen,
  onClose,
  ariaLabel,
  header,
  footer,
  children,
  contentRef,
  backdropClassName,
  panelClassName,
  headerClassName,
  contentClassName,
  dragDismissOffset = DEFAULT_DRAG_OFFSET,
  dragDismissVelocity = DEFAULT_DRAG_VELOCITY,
  lockBodyScroll = true,
}: BottomSheetProps) {
  const dragControls = useDragControls();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    if (lockBodyScroll) {
      document.body.classList.add("overflow-hidden");
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      if (lockBodyScroll) {
        document.body.classList.remove("overflow-hidden");
      }
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, lockBodyScroll]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="bottom-sheet-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, pointerEvents: "none" }}
          transition={{ duration: shouldReduceMotion ? 0.1 : 0.22 }}
          onClick={onClose}
          aria-hidden="true"
          className={cn(
            "fixed inset-0 z-[150] bg-black/60 dark:bg-black/80 backdrop-blur-md",
            backdropClassName
          )}
        />
      )}

      {isOpen && (
        <motion.div
          key="bottom-sheet-panel"
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
          drag="y"
          dragControls={dragControls}
          dragListener={false}
          dragConstraints={{ top: 0 }}
          dragElastic={{ top: 0.04, bottom: 0.6 }}
          onDragEnd={(_e, info) => {
            if (
              info.offset.y > dragDismissOffset ||
              info.velocity.y > dragDismissVelocity
            ) {
              onClose();
            }
          }}
          initial={shouldReduceMotion ? { opacity: 0 } : { y: "100%" }}
          animate={shouldReduceMotion ? { opacity: 1 } : { y: 0 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0, pointerEvents: "none" }
              : { y: "100%", pointerEvents: "none" }
          }
          transition={shouldReduceMotion ? { duration: 0.12 } : SHEET_SPRING}
          className={cn(
            "fixed bottom-0 left-0 right-0 z-[151] mx-auto w-full max-w-lg max-h-[85dvh] rounded-t-[28px] sm:rounded-t-[32px] bg-white/95 dark:bg-zinc-950/95 backdrop-blur-2xl border-t border-x border-zinc-200/80 dark:border-zinc-800/80 shadow-[0_-20px_60px_rgba(0,0,0,0.35)] dark:shadow-[0_-20px_60px_rgba(0,0,0,0.75)] flex flex-col overflow-hidden will-change-transform",
            panelClassName
          )}
        >
          {/* Grab handle indicator zone */}
          <div
            onPointerDown={(e) => dragControls.start(e)}
            className="w-full flex flex-col items-center pt-3 pb-1.5 cursor-grab active:cursor-grabbing touch-none select-none shrink-0"
          >
            <div className="w-12 h-1.5 rounded-full bg-zinc-300 dark:bg-zinc-700/80 hover:bg-zinc-400 dark:hover:bg-zinc-600 transition-colors" />
          </div>

          {/* Optional draggable header */}
          {header && (
            <div
              onPointerDown={(e) => {
                const target = e.target as HTMLElement;
                if (!target.closest(INTERACTIVE_SELECTOR)) {
                  dragControls.start(e);
                }
              }}
              className={cn(
                "flex items-center justify-between px-5 pb-3.5 pt-1 border-b border-zinc-200/80 dark:border-zinc-800/80 cursor-grab active:cursor-grabbing touch-none select-none shrink-0",
                headerClassName
              )}
            >
              {header}
            </div>
          )}

          {/* Scrollable content body */}
          <div
            ref={contentRef}
            className={cn(
              "flex-1 min-h-0 overflow-y-auto overscroll-contain flex flex-col",
              contentClassName
            )}
          >
            {children}
          </div>

          {/* Optional footer */}
          {footer}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
