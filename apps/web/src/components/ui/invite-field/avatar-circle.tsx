"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { getInitials, pickGradient } from "./constants";
import type { AvatarCircleProps } from "./types";

export type { AvatarCircleProps } from "./types";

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
            width={isSmall ? 24 : 32}
            height={isSmall ? 24 : 32}
            loading="lazy"
            decoding="async"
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
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-3 -top-3 h-12 w-16 rounded-full opacity-30 blur-xl"
                style={{ background: gradient }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/50 dark:via-white/25 to-transparent"
              />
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
