"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

export type ShadcnSetupMode = "new" | "existing";

export interface ShadcnInitInfoTooltipProps {
  position?: "top" | "bottom" | "left" | "right";
  mode?: ShadcnSetupMode;
  onModeChange?: (mode: ShadcnSetupMode) => void;
  className?: string;
}

const POPOVER_WIDTH = 248;
const VIEWPORT_PADDING = 12;

/**
 * Minimal frosted popover toggled by the `i` icon beside init commands.
 * Switches the parent command bar directly between `init` (new project)
 * and `add <component>` (already set up) with no duplicate command box.
 */
export function ShadcnInitInfoTooltip({
  position = "top",
  mode = "new",
  onModeChange,
  className,
}: ShadcnInitInfoTooltipProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{
    top?: number;
    bottom?: number;
    left: number;
    arrowLeft: number;
    placeBelow: boolean;
  }>({ top: 0, left: 0, arrowLeft: POPOVER_WIDTH / 2, placeBelow: false });

  useEffect(() => {
    setMounted(true);
  }, []);

  const updateCoords = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const width = Math.min(POPOVER_WIDTH, window.innerWidth - VIEWPORT_PADDING * 2);
    const left = Math.max(
      VIEWPORT_PADDING,
      Math.min(window.innerWidth - width - VIEWPORT_PADDING, centerX - width / 2)
    );
    const arrowLeft = Math.max(16, Math.min(width - 16, centerX - left));
    const placeBelow = position === "bottom" || rect.top < 140;

    setCoords(
      placeBelow
        ? { top: rect.bottom + 10, left, arrowLeft, placeBelow: true }
        : {
          bottom: window.innerHeight - rect.top + 10,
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
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        !triggerRef.current?.contains(target) &&
        !popoverRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", updateCoords);
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleOutside);
    return () => {
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", updateCoords);
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleOutside);
    };
  }, [isOpen, updateCoords]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label="Switch between init and add command"
        aria-expanded={isOpen}
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen((prev) => !prev);
        }}
        className={cn(
          "inline-flex h-6 w-6 items-center justify-center rounded-full transition-colors cursor-pointer shrink-0",
          isOpen
            ? "bg-[var(--theme-primary)]/15 text-[var(--theme-primary)]"
            : "text-zinc-400 hover:text-[var(--theme-primary)] hover:bg-black/5 dark:hover:bg-white/10",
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
                ref={popoverRef}
                role="dialog"
                aria-label="Command mode"
                initial={{ opacity: 0, y: coords.placeBelow ? -5 : 5, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: coords.placeBelow ? -5 : 5, scale: 0.96 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  position: "fixed",
                  top: coords.top,
                  bottom: coords.bottom,
                  left: coords.left,
                  width: Math.min(POPOVER_WIDTH, window.innerWidth - VIEWPORT_PADDING * 2),
                  zIndex: 9999,
                }}
                className="rounded-xl bg-white/95 p-2.5 text-[11.5px] leading-relaxed text-zinc-600 shadow-[0_18px_50px_-12px_rgba(0,0,0,0.22)] ring-1 ring-black/[0.08] backdrop-blur-xl dark:bg-[#16161a]/95 dark:text-zinc-300 dark:shadow-[0_22px_60px_-12px_rgba(0,0,0,0.8)] dark:ring-white/[0.12]"
              >
                <div
                  role="tablist"
                  aria-label="Project setup status"
                  className="grid grid-cols-2 gap-0.5 rounded-xl bg-zinc-100 p-0.5 dark:bg-white/[0.06]"
                >
                  {(
                    [
                      { id: "new", label: "New project" },
                      { id: "existing", label: "Already set up" },
                    ] as const
                  ).map((tab) => {
                    const active = mode === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => onModeChange?.(tab.id)}
                        className={cn(
                          "cursor-pointer rounded-xl px-2 py-1.5 text-[11px] font-semibold transition-all",
                          active
                            ? "bg-white text-zinc-950 shadow-md dark:bg-zinc-800 dark:text-white border border-[var(--theme-primary)]/25"
                            : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                        )}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <p className="mt-2 px-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                  {mode === "new"
                    ? "Run once to initialize shadcn in a new project."
                    : "Skip init and add any Intense UI component directly."}
                </p>

                <span
                  aria-hidden="true"
                  style={{ left: coords.arrowLeft }}
                  className={cn(
                    "absolute h-2 w-2 -translate-x-1/2 rotate-45 bg-white/95 dark:bg-[#16161a]/95",
                    coords.placeBelow
                      ? "-top-1 border-l border-t border-black/[0.08] dark:border-white/[0.12]"
                      : "-bottom-1 border-r border-b border-black/[0.08] dark:border-white/[0.12]"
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
