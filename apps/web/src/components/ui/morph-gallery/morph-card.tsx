"use client";

import React, { memo, useCallback } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  CARD_SPRING,
  DEFAULT_FALLBACK_TONE,
  DRAG_LAYOUTS,
  FAN_PEEK_SPRING,
} from "./constants";
import type { CardGeometry, MorphItem, MorphLayout } from "./types";

interface MorphCardProps {
  item: MorphItem;
  index: number;
  layout: MorphLayout;
  geometry: CardGeometry;
  isOpen: boolean;
  isFanPeeking?: boolean;
  isFanReturning?: boolean;
  isTabStop: boolean;
  isDragging: boolean;
  reducedMotion: boolean;
  onActivate: (id: string, index: number) => void;
  onHoverStart: (id: string) => void;
  onHoverEnd: (id: string) => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => void;
  registerRef: (index: number, node: HTMLButtonElement | null) => void;
}

export const MorphCard = memo(function MorphCard({
  item,
  index,
  layout,
  geometry,
  isOpen,
  isFanPeeking = false,
  isFanReturning = false,
  isTabStop,
  isDragging,
  reducedMotion,
  onActivate,
  onHoverStart,
  onHoverEnd,
  onKeyDown,
  registerRef,
}: MorphCardProps) {
  const isList = layout === "list" && !isOpen;
  const isCarousel = layout === "carousel" && !isOpen;

  const setRef = useCallback(
    (node: HTMLButtonElement | null) => registerRef(index, node),
    [index, registerRef]
  );
  const handleClick = useCallback(
    () => onActivate(item.id, index),
    [index, item.id, onActivate]
  );
  const handleEnter = useCallback(
    () => onHoverStart(item.id),
    [item.id, onHoverStart]
  );
  const handleLeave = useCallback(
    () => onHoverEnd(item.id),
    [item.id, onHoverEnd]
  );
  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>) => onKeyDown(event, index),
    [index, onKeyDown]
  );

  const transition = reducedMotion
    ? { duration: 0 }
    : isDragging && DRAG_LAYOUTS.has(layout)
      ? { duration: 0.06, ease: "linear" as const }
      : layout === "fan" && (isFanPeeking || isFanReturning)
        ? FAN_PEEK_SPRING
        : {
            ...CARD_SPRING,
            delay: isOpen || layout === "fan" ? 0 : Math.min(index * 0.012, 0.14),
          };

  return (
    <motion.button
      ref={setRef}
      type="button"
      tabIndex={isTabStop ? 0 : -1}
      aria-expanded={isOpen}
      aria-label={`${item.title}${item.subtitle ? `, ${item.subtitle}` : ""}`}
      onClick={handleClick}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      onKeyDown={handleKeyDown}
      initial={false}
      animate={{
        x: geometry.x,
        y: geometry.y,
        width: geometry.width,
        height: geometry.height,
        rotate: geometry.rotate,
        rotateY: geometry.rotateY,
        scale: geometry.scale,
        opacity: geometry.opacity,
      }}
      transition={transition}
      style={{
        zIndex: isFanReturning && !isOpen ? 390 : geometry.zIndex,
        pointerEvents: geometry.pointerEvents,
        transformPerspective: 900,
        willChange: "transform",
      }}
      className={cn(
        "group absolute left-0 top-0 select-none overflow-hidden text-left outline-none",
        "focus-visible:ring-2 focus-visible:ring-zinc-900/40 dark:focus-visible:ring-white/40",
        isOpen
          ? "flex flex-col rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-white/15 dark:bg-zinc-900"
          : isList
            ? "flex items-center gap-3 rounded-xl border border-zinc-200/80 bg-zinc-50/90 px-2.5 shadow-sm hover:border-zinc-300 hover:bg-white dark:border-white/10 dark:bg-zinc-900/80 dark:hover:border-white/20 dark:hover:bg-zinc-800/90"
            : "rounded-xl border border-black/5 bg-zinc-900 shadow-md ring-1 ring-inset ring-white/10 dark:border-white/10"
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden",
          isOpen
            ? "h-[46%] w-full shrink-0"
            : isList
              ? "h-8 w-8 shrink-0 rounded-lg"
              : "h-full w-full"
        )}
        style={{
          background: item.image ? undefined : (item.tone ?? DEFAULT_FALLBACK_TONE),
        }}
      >
        {item.image ? (
          <img
            src={item.image}
            alt=""
            decoding="async"
            draggable={false}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.28),transparent_58%)]" />
        )}

        {isOpen && (
          <span
            aria-hidden="true"
            className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition-transform group-hover:scale-105"
          >
            <X className="h-4 w-4" />
          </span>
        )}

        {isCarousel && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-3.5 pt-10 text-white">
            <p className="truncate text-sm font-semibold leading-tight">{item.title}</p>
            {item.subtitle && (
              <p className="mt-0.5 truncate text-[11px] text-white/80">{item.subtitle}</p>
            )}
            {item.meta && (
              <span className="mt-1.5 inline-block rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-medium text-white/95 backdrop-blur-sm">
                {item.meta}
              </span>
            )}
          </div>
        )}

        {!isOpen && !isList && !isCarousel && !item.image && (
          <div className="absolute inset-x-2 bottom-2 flex items-end justify-between text-white">
            <span className="truncate text-[10px] font-semibold tracking-tight drop-shadow-sm">
              {item.title}
            </span>
          </div>
        )}
      </div>

      {isList && (
        <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              {item.title}
            </p>
            {item.subtitle && (
              <p className="truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                {item.subtitle}
              </p>
            )}
          </div>
          {item.meta && (
            <span className="shrink-0 rounded-md bg-zinc-200/70 px-1.5 py-0.5 text-[10px] font-medium text-zinc-700 tabular-nums dark:bg-white/10 dark:text-zinc-300">
              {item.meta}
            </span>
          )}
        </div>
      )}

      {isOpen && (
        <div className="flex min-h-0 flex-1 flex-col justify-between gap-1.5 px-4 py-3">
          <div className="min-w-0 space-y-1 overflow-hidden">
            <h3 className="truncate text-sm font-semibold tracking-tight text-zinc-950 dark:text-white">
              {item.title}
            </h3>
            {item.subtitle && (
              <p className="truncate text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                {item.subtitle}
              </p>
            )}
            {item.description && (
              <p className="line-clamp-2 pt-0.5 text-[11px] leading-snug text-zinc-600 dark:text-zinc-300">
                {item.description}
              </p>
            )}
          </div>
          <div className="flex items-center justify-between gap-2 pt-1 text-[10px]">
            {item.meta ? (
              <span className="shrink-0 rounded-full bg-zinc-100 px-2 py-0.5 font-medium text-zinc-700 tabular-nums dark:bg-white/10 dark:text-zinc-200">
                {item.meta}
              </span>
            ) : (
              <span />
            )}
            <span className="truncate text-zinc-400 dark:text-zinc-500">
              Click or press Esc to close
            </span>
          </div>
        </div>
      )}
    </motion.button>
  );
});
