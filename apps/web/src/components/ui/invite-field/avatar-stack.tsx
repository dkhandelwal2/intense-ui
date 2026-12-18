"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AVATAR_LAUNCH_SPRING,
  getInitials,
  pickGradient,
} from "./constants";
import type { TeamMember } from "./types";

interface AvatarCircleProps {
  readonly member: TeamMember;
  readonly size?: "sm" | "md";
  readonly showTooltip?: boolean;
  readonly isActive?: boolean;
  readonly onActivate?: () => void;
  readonly onDeactivate?: () => void;
  readonly onToggle?: () => void;
  readonly canRemove?: boolean;
  readonly onRemove?: (member: TeamMember) => void;
  readonly zIndex?: number;
}

export function AvatarCircle({
  member,
  size = "md",
  showTooltip = true,
  isActive,
  onActivate,
  onDeactivate,
  onToggle,
  canRemove = false,
  onRemove,
  zIndex,
}: AvatarCircleProps) {
  const [internalActive, setInternalActive] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const hovered = isActive ?? internalActive;
  const initials = getInitials(member.name);
  const gradient = member.gradient ?? pickGradient(member.email);
  const isSmall = size === "sm";

  const activate = () => (onActivate ? onActivate() : setInternalActive(true));
  const deactivate = () =>
    onDeactivate ? onDeactivate() : setInternalActive(false);

  return (
    <div
      className="relative shrink-0 cursor-pointer"
      style={zIndex !== undefined ? { zIndex } : undefined}
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") activate();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "touch") deactivate();
      }}
      onClick={() => {
        if (showTooltip) {
          if (onToggle) onToggle();
          else setInternalActive((prev) => !prev);
        }
      }}
      onFocus={activate}
      onBlur={deactivate}
      tabIndex={showTooltip ? 0 : undefined}
      aria-label={showTooltip ? `${member.name} (${member.email})` : undefined}
    >
      <div
        className={cn(
          "relative rounded-full overflow-hidden flex items-center justify-center border-[0.5px] border-neutral-200/60 dark:border-neutral-700/60",
          "shadow-[inset_0_1px_1.5px_0_rgba(255,255,255,0.65),inset_0_-1px_1px_0_rgba(0,0,0,0.12)]",
          "dark:shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.22),inset_0_-1px_1px_0_rgba(0,0,0,0.25)]",
          isSmall ? "h-6 w-6" : "h-8 w-8"
        )}
        style={{
          background: !member.avatarUrl || imgFailed ? gradient : undefined,
        }}
      >
        {member.avatarUrl && !imgFailed ? (
          <img
            src={member.avatarUrl}
            alt={member.name}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <span
            className={cn(
              "font-semibold uppercase text-white drop-shadow-xs select-none",
              isSmall ? "text-[9px]" : "text-[11px]"
            )}
          >
            {initials}
          </span>
        )}
      </div>

      <AnimatePresence>
        {canRemove && hovered && onRemove && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.12 }}
            onClick={(e) => {
              e.stopPropagation();
              onRemove(member);
            }}
            aria-label={`Remove ${member.name}`}
            className="absolute -top-1 -right-1 z-50 h-4 w-4 rounded-full bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 border border-white dark:border-neutral-900 flex items-center justify-center shadow-sm hover:bg-red-600 hover:text-white dark:hover:bg-red-500 dark:hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-2.5 w-2.5 stroke-[2.5]" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showTooltip && hovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.86, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 6, scale: 0.9, filter: "blur(4px)" }}
            transition={{
              type: "spring",
              stiffness: 420,
              damping: 24,
              mass: 0.7,
              filter: { duration: 0.18, ease: "easeOut" },
            }}
            role="tooltip"
            className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 z-50 whitespace-nowrap"
          >
            <div className="relative flex flex-col gap-0.5 rounded-full px-3.5 py-1.5 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-xl border border-zinc-200/80 dark:border-white/[0.14] shadow-[0_16px_36px_-8px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.6)] dark:shadow-[0_18px_40px_-8px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.12)] overflow-hidden">
              {/* Ambient Gradient Aura */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-3 -top-3 h-12 w-16 rounded-full opacity-30 blur-xl"
                style={{ background: gradient }}
              />

              {/* Specular Top Rim */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/50 dark:via-white/25 to-transparent"
              />

              {/* Name + Simple Role Text */}
              <div className="relative flex items-center gap-2">
                <span className="text-[11.5px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight">
                  {member.name}
                </span>
                {member.role && (
                  <span
                    style={{ color: "var(--invite-accent, #3074fe)" }}
                    className="text-[9.5px] font-mono font-semibold uppercase tracking-wider leading-none"
                  >
                    {member.role}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="relative text-[9.5px] font-mono text-zinc-500 dark:text-zinc-400 leading-tight">
                {member.email}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface AvatarStackProps {
  readonly members: readonly TeamMember[];
  readonly maxVisible: number;
  readonly canRemove?: boolean;
  readonly onRemove?: (member: TeamMember) => void;
  readonly overflowLabel?: (count: number) => string;
}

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
