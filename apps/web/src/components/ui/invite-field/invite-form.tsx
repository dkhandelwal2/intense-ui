"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { InviteSpinnerIcon } from "@/assets/svg";
import { cn } from "@/lib/utils";
import { RoleSelector } from "./role-selector";
import type { InviteSubmitStage, MemberRole } from "./types";

interface InviteFormProps {
  readonly inputRef: React.RefObject<HTMLInputElement | null>;
  readonly email: string;
  readonly onEmailChange: (value: string) => void;
  readonly placeholder: string;
  readonly sendLabel: string;
  readonly sendingLabel: string;
  readonly stage: InviteSubmitStage;
  readonly vaporizeText: string;
  readonly errorMsg: string | null;
  readonly roles: readonly MemberRole[];
  readonly selectedRole: MemberRole;
  readonly onSelectRole: (role: MemberRole) => void;
  readonly isAdmin: boolean;
  readonly isBusy: boolean;
  readonly isSuccess: boolean;
  readonly canSubmit: boolean;
  readonly disabled: boolean;
  readonly onCancel: () => void;
  readonly onSubmit: (e: React.FormEvent) => void;
}

export function InviteForm({
  inputRef,
  email,
  onEmailChange,
  placeholder,
  sendLabel,
  sendingLabel,
  stage,
  vaporizeText,
  errorMsg,
  roles,
  selectedRole,
  onSelectRole,
  isAdmin,
  isBusy,
  isSuccess,
  canSubmit,
  disabled,
  onCancel,
  onSubmit,
}: InviteFormProps) {
  return (
    <motion.form
      noValidate
      onSubmit={onSubmit}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.18, delay: 0.05, ease: "easeOut" }}
      className="w-full h-full flex items-center gap-1 sm:gap-1.5 pl-2.5 sm:pl-3.5 pr-1 min-w-0"
    >
      {/* Email Input + Anchored Validation Tooltip */}
      <div className="relative flex-1 min-w-0 flex items-center">
        {stage === "vaporizing" ? (
          <div
            aria-hidden="true"
            className="flex items-center overflow-hidden text-xs text-neutral-900 dark:text-neutral-100 whitespace-pre"
          >
            {vaporizeText.split("").map((char, idx) => (
              <motion.span
                key={`${char}-${idx}`}
                initial={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                animate={{
                  opacity: 0,
                  y: -14,
                  scale: 1.25,
                  filter: "blur(8px)",
                }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.014,
                  ease: "easeOut",
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </div>
        ) : (
          <input
            ref={inputRef}
            type="email"
            value={email}
            disabled={isBusy || disabled}
            aria-invalid={Boolean(errorMsg)}
            aria-label="Invite team member email"
            placeholder={placeholder}
            onChange={(e) => onEmailChange(e.target.value)}
            className="w-full bg-transparent border-0 outline-none ring-0 focus:ring-0 text-xs text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 disabled:opacity-70"
          />
        )}

        <AnimatePresence>
          {errorMsg && (
            <motion.div
              role="alert"
              initial={{ opacity: 0, y: -4, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.95 }}
              transition={{ duration: 0.14 }}
              className="absolute top-full left-0 mt-3 z-50 whitespace-nowrap"
            >
              <div className="relative rounded-md bg-red-600 px-2.5 py-1 text-[10.5px] font-medium text-white shadow-lg">
                <span
                  aria-hidden="true"
                  className="absolute -top-1 left-3 h-2 w-2 rotate-45 bg-red-600"
                />
                <span className="relative">{errorMsg}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Inline Role Selector */}
      {roles.length > 0 && !isBusy && (
        <>
          <span
            aria-hidden="true"
            className="h-4 w-px bg-neutral-200 dark:bg-neutral-800 shrink-0"
          />
          <RoleSelector
            roles={roles}
            selectedRole={selectedRole}
            onSelectRole={onSelectRole}
            isAdmin={isAdmin}
            disabled={isBusy || disabled}
          />
        </>
      )}

      {!isBusy && (
        <button
          type="button"
          onClick={onCancel}
          aria-label="Cancel invite"
          className="h-6 w-6 rounded-full flex items-center justify-center text-neutral-400 hover:text-neutral-700 hover:bg-neutral-200/70 dark:hover:text-neutral-200 dark:hover:bg-neutral-800 transition-colors cursor-pointer shrink-0"
        >
          <X className="h-3.5 w-3.5 stroke-2" />
        </button>
      )}

      <button
        type="submit"
        disabled={!canSubmit}
        aria-label={stage === "loading" ? sendingLabel : sendLabel}
        className={cn(
          "h-8 min-w-[46px] sm:min-w-[56px] rounded-full px-2.5 sm:px-3 text-xs font-medium text-white flex items-center justify-center transition-all shrink-0",
          "shadow-[inset_0_1px_2px_0_rgba(255,255,255,0.45),inset_0_-1px_1px_0_rgba(255,255,255,0.2)]",
          isSuccess
            ? "bg-emerald-500 opacity-100"
            : "bg-[var(--invite-accent)] hover:brightness-110",
          !canSubmit && !isBusy && "opacity-40 cursor-not-allowed",
          isBusy && !isSuccess && "opacity-90 cursor-wait",
          canSubmit && "opacity-100 cursor-pointer"
        )}
      >
        {stage === "loading" ? (
          <InviteSpinnerIcon />
        ) : isSuccess ? (
          <motion.span
            initial={{ scale: 0.5, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 25 }}
          >
            <Check className="h-3.5 w-3.5 stroke-[2.8]" />
          </motion.span>
        ) : (
          <span>{sendLabel}</span>
        )}
      </button>
    </motion.form>
  );
}
