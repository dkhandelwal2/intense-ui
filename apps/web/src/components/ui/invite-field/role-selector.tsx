"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MemberRole } from "./types";

interface RoleSelectorProps {
  readonly roles: readonly MemberRole[];
  readonly selectedRole: MemberRole;
  readonly onSelectRole: (role: MemberRole) => void;
  readonly isAdmin?: boolean;
  readonly disabled?: boolean;
}

export function RoleSelector({
  roles,
  selectedRole,
  onSelectRole,
  isAdmin = true,
  disabled = false,
}: RoleSelectorProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!isAdmin) {
    return (
      <span
        title="Only admins can change invite roles"
        aria-label={`Role locked to ${selectedRole} (Admin only)`}
        className="inline-flex items-center gap-1 h-7 px-2 rounded-full text-[11px] font-medium bg-neutral-200/40 text-neutral-500 dark:bg-neutral-800/50 dark:text-neutral-400 shrink-0 select-none"
      >
        <Lock className="h-2.5 w-2.5 opacity-70" />
        <span>{selectedRole}</span>
      </span>
    );
  }

  return (
    <div ref={wrapRef} className="relative shrink-0 flex items-center">
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`Select role: ${selectedRole}`}
        className={cn(
          "inline-flex items-center gap-1 h-7 px-2 rounded-full text-[11px] font-medium transition-colors cursor-pointer disabled:opacity-50",
          open
            ? "bg-neutral-200/80 text-neutral-900 dark:bg-neutral-800 dark:text-white"
            : "bg-neutral-200/50 text-neutral-600 hover:bg-neutral-200/80 hover:text-neutral-900 dark:bg-neutral-800/70 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white"
        )}
      >
        <span>{selectedRole}</span>
        <ChevronDown
          className={cn(
            "h-3 w-3 opacity-70 transition-transform duration-150",
            open && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            initial={{ opacity: 0, y: -4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.96 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            className="absolute right-0 top-full mt-2 min-w-[112px] rounded-xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-1 shadow-xl z-50"
          >
            {roles.map((role) => {
              const isActive = role === selectedRole;
              return (
                <button
                  key={role}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onClick={() => {
                    onSelectRole(role);
                    setOpen(false);
                  }}
                  style={
                    isActive
                      ? {
                          backgroundColor:
                            "color-mix(in srgb, var(--invite-accent) 14%, transparent)",
                          color: "var(--invite-accent)",
                        }
                      : undefined
                  }
                  className={cn(
                    "w-full flex items-center justify-between gap-2 px-2.5 py-1 rounded-lg text-left text-[11px] transition-colors cursor-pointer",
                    isActive
                      ? "font-semibold"
                      : "text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                  )}
                >
                  <span>{role}</span>
                  {isActive && <Check className="h-3 w-3 shrink-0" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
