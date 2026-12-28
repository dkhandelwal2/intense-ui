"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ShadcnInitInfoTooltipProps {
  position?: "top" | "bottom" | "left" | "right";
  className?: string;
}

const TOOLTIP_WIDTH = 240;
const VIEWPORT_PADDING = 12;

/**
 * Portal-rendered info tooltip explaining that `shadcn@latest init`
 * is only needed for first-time project setup. Clamped to the viewport
 * so rounded corners never clip near card or screen edges.
 */
export function ShadcnInitInfoTooltip({
  position = "top",
  className,
}: ShadcnInitInfoTooltipProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [coords, setCoords] = useState<{
    top?: number;
    bottom?: number;
    left: number;
    arrowLeft: number;
    placeBelow: boolean;
  }>({ top: 0, left: 0, arrowLeft: TOOLTIP_WIDTH / 2, placeBelow: false });

  useEffect(() => {
    setMounted(true);
  }, []);

  const updateCoords = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const width = Math.min(TOOLTIP_WIDTH, window.innerWidth - VIEWPORT_PADDING * 2);
    const left = Math.max(
      VIEWPORT_PADDING,
      Math.min(window.innerWidth - width - VIEWPORT_PADDING, centerX - width / 2)
    );
    const arrowLeft = Math.max(14, Math.min(width - 14, centerX - left));
    const placeBelow = position === "bottom" || rect.top < 110;

    setCoords(
      placeBelow
        ? {
            top: rect.bottom + 8,
            left,
            arrowLeft,
            placeBelow: true,
          }
        : {
            bottom: window.innerHeight - rect.top + 8,
            left,
            arrowLeft,
            placeBelow: false,
          }
    );
  }, [position]);

  useEffect(() => {
    if (!isOpen) return;
    updateCoords();
    const handleScroll = () => setIsOpen(false);
    window.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", updateCoords);
    return () => {
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", updateCoords);
    };
  }, [isOpen, updateCoords]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label="About this init command"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setIsOpen(false)}
        className={cn(
          "inline-flex h-6 w-6 items-center justify-center rounded-full text-zinc-400 hover:text-[var(--theme-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0",
          className
        )}
      >
        <Info className="h-3.5 w-3.5" />
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.div
                role="tooltip"
                initial={{ opacity: 0, y: coords.placeBelow ? -4 : 4, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: coords.placeBelow ? -4 : 4, scale: 0.97 }}
                transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  position: "fixed",
                  top: coords.top,
                  bottom: coords.bottom,
                  left: coords.left,
                  width: Math.min(TOOLTIP_WIDTH, window.innerWidth - VIEWPORT_PADDING * 2),
                  zIndex: 9999,
                }}
                className="pointer-events-none rounded-xl border border-white/10 bg-zinc-900/95 px-3 py-2.5 text-[11px] leading-relaxed text-zinc-200 shadow-xl backdrop-blur-md"
              >
                <p>
                  <strong className="font-semibold text-white">First-time setup:</strong>{" "}
                  initializes shadcn in your project. Already done? Add any Intense UI
                  component directly.
                </p>
                <span
                  aria-hidden="true"
                  style={{ left: coords.arrowLeft }}
                  className={cn(
                    "absolute h-2 w-2 -translate-x-1/2 rotate-45 bg-zinc-900/95 border-white/10",
                    coords.placeBelow
                      ? "-top-[5px] border-l border-t"
                      : "-bottom-[5px] border-r border-b"
                  )}
                />
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
