"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import {
  AVATAR_LAUNCH_SPRING,
} from "./constants";
import { AvatarCircle } from "./avatar-circle";
import type { AvatarStackProps } from "./types";

export { AvatarCircle } from "./avatar-circle";
export type { AvatarCircleProps } from "./types";

export function AvatarStack({
  members,
  maxVisible,
  canRemove = true,
  onRemove,
  overflowLabel,
}: AvatarStackProps) {
  const shouldReduceMotion = useReducedMotion();
  const [overflowOpen, setOverflowOpen] = useState(false);
  const [hoveredMemberId, setHoveredMemberId] = useState<string | null>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const overflowWrapRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const visibleMembers = members.slice(0, maxVisible);
  const overflowMembers = members.slice(maxVisible);
  const overflowCount = overflowMembers.length;
  const hoveredIndex = hoveredMemberId
    ? visibleMembers.findIndex((m) => m.id === hoveredMemberId)
    : -1;

  useEffect(() => {
    if (!hoveredMemberId) return;
    const onPointerDown = (e: PointerEvent) => {
      if (stackRef.current && !stackRef.current.contains(e.target as Node)) {
        setHoveredMemberId(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setHoveredMemberId(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [hoveredMemberId]);

  useEffect(() => {
    if (!overflowOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (
        overflowWrapRef.current &&
        !overflowWrapRef.current.contains(e.target as Node)
      ) {
        setOverflowOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOverflowOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [overflowOpen]);

  const scheduleClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setOverflowOpen(false), 180);
  };

  const cancelClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  if (members.length === 0) return null;

  return (
    <div
      ref={stackRef}
      className="flex h-12 shrink-0 items-center -space-x-1.5 self-center pl-0.5"
    >
      <AnimatePresence initial={false} mode="popLayout">
        {visibleMembers.map((member, index) => (
          <motion.div
            key={member.id}
            layout
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { scale: 0.5, opacity: 0, x: 120 }
            }
            animate={{ scale: 1, opacity: 1, x: 0 }}
            exit={{ scale: 0.6, opacity: 0 }}
            transition={
              shouldReduceMotion ? { duration: 0.15 } : AVATAR_LAUNCH_SPRING
            }
            style={{
              zIndex:
                hoveredIndex !== -1
                  ? 40 - Math.abs(index - hoveredIndex)
                  : 10 + index,
            }}
          >
            <AvatarCircle
              member={member}
              size="md"
              isActive={hoveredMemberId === member.id}
              onActivate={() => setHoveredMemberId(member.id)}
              onDeactivate={() =>
                setHoveredMemberId((prev) => (prev === member.id ? null : prev))
              }
              onToggle={() =>
                setHoveredMemberId((prev) =>
                  prev === member.id ? null : member.id
                )
              }
              canRemove={canRemove}
              onRemove={onRemove}
            />
          </motion.div>
        ))}
      </AnimatePresence>

      {overflowCount > 0 && (
        <div
          ref={overflowWrapRef}
          className="relative"
          style={{ zIndex: 10 + visibleMembers.length }}
          onPointerEnter={(e) => {
            if (e.pointerType !== "touch") {
              cancelClose();
              setOverflowOpen(true);
            }
          }}
          onPointerLeave={(e) => {
            if (e.pointerType !== "touch") scheduleClose();
          }}
        >
          <motion.button
            type="button"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
            onClick={() => setOverflowOpen((prev) => !prev)}
            aria-expanded={overflowOpen}
            aria-label={`Show ${overflowCount} more members`}
            className="h-8 w-8 rounded-full text-[11px] font-semibold tracking-tight flex items-center justify-center bg-neutral-100 text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700 border-[0.5px] border-neutral-200/80 dark:border-neutral-700/80 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--invite-accent)]"
          >
            {overflowLabel ? overflowLabel(overflowCount) : `+${overflowCount}`}
          </motion.button>

          <AnimatePresence>
            {overflowOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.96 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                onMouseEnter={cancelClose}
                onMouseLeave={scheduleClose}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 mb-1.5 z-50 w-56 rounded-xl p-1.5 max-h-44 overflow-y-auto bg-white border border-neutral-200/90 shadow-xl shadow-black/10 dark:bg-neutral-900 dark:border-neutral-800 dark:shadow-black/50"
              >
                <div className="flex items-center justify-between px-2 py-1 mb-1">
                  <span className="text-[9.5px] font-semibold uppercase tracking-wide text-neutral-400 dark:text-neutral-500">
                    Members ({overflowCount})
                  </span>
                  <button
                    type="button"
                    onClick={() => setOverflowOpen(false)}
                    aria-label="Close members list"
                    className="h-4 w-4 rounded-full flex items-center justify-center text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>

                <div className="space-y-0.5">
                  {overflowMembers.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center gap-2 px-1.5 py-1 rounded-lg hover:bg-neutral-100/80 dark:hover:bg-neutral-800/70"
                    >
                      <AvatarCircle
                        member={member}
                        size="sm"
                        showTooltip={false}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] font-medium text-neutral-900 dark:text-neutral-100 truncate leading-tight">
                          {member.name}
                        </div>
                        <div className="text-[9px] font-mono text-neutral-400 dark:text-neutral-500 truncate leading-tight">
                          {member.email}
                        </div>
                      </div>
                      {member.role && (
                        <span className="text-[9px] font-medium text-neutral-500 dark:text-neutral-400 shrink-0">
                          {member.role}
                        </span>
                      )}
                      {canRemove && onRemove && (
                        <button
                          type="button"
                          onClick={() => onRemove(member)}
                          aria-label={`Remove ${member.name}`}
                          className="h-5 w-5 rounded-full flex items-center justify-center text-neutral-400 hover:text-red-600 hover:bg-red-500/10 dark:hover:text-red-400 transition-colors cursor-pointer shrink-0"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
