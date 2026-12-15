"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { AvatarStack } from "./avatar-stack";
import { InviteForm } from "./invite-form";
import { useInviteField } from "./use-invite-field";
import { CAPSULE_SPRING, DEFAULT_MEMBERS, DEFAULT_ROLES } from "./constants";
import type { InviteFieldProps } from "./types";

export function InviteField({
  members: initialMembers = DEFAULT_MEMBERS,
  onInvite,
  onRemove,
  maxVisible = 4,
  maxMembers,
  roles = DEFAULT_ROLES,
  defaultRole = "Member",
  isAdmin = true,
  allowRemove = true,
  accentColor = "var(--theme-primary)",
  labels = {},
  disabled = false,
  className,
}: InviteFieldProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const {
    containerRef,
    inputRef,
    members,
    isOpen,
    email,
    setEmail,
    selectedRole,
    setSelectedRole,
    stage,
    errorMsg,
    setErrorMsg,
    announcement,
    vaporizeText,
    isBusy,
    isSuccess,
    isAtLimit,
    canSubmit,
    closeField,
    handleOpen,
    handleRemoveMember,
    handleSendInvite,
  } = useInviteField({
    initialMembers,
    roles,
    defaultRole,
    isAdmin,
    allowRemove,
    disabled,
    maxMembers,
    shouldReduceMotion,
    onInvite,
    onRemove,
  });

  const triggerLabel = labels.trigger ?? "Invite";
  const seatLimitText =
    maxMembers !== undefined
      ? labels.seatLimitLabel
        ? labels.seatLimitLabel(members.length, maxMembers)
        : `${members.length}/${maxMembers} full`
      : "";

  return (
    <div
      ref={containerRef}
      style={{ "--invite-accent": accentColor } as React.CSSProperties}
      className={cn(
        "relative inline-flex max-w-full items-center select-none",
        disabled && "opacity-60 pointer-events-none",
        className
      )}
    >
        <div
          className={cn(
            "inline-flex max-w-full min-w-0 h-12 items-center rounded-full px-[3px] bg-white border border-neutral-200 shadow-[inset_0_1px_2px_0_rgba(255,255,255,0.85)] dark:bg-neutral-900 dark:border-neutral-700 dark:shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.12)]",
            members.length > 0 && "gap-1.5 sm:gap-2"
          )}
        >
          <AvatarStack
            members={members}
            maxVisible={maxVisible}
            canRemove={isAdmin && allowRemove}
            onRemove={handleRemoveMember}
            overflowLabel={labels.overflowLabel}
          />

          <motion.div
            initial={false}
            animate={{ width: isOpen ? 356 : 88 }}
            transition={
              shouldReduceMotion ? { duration: 0.15 } : CAPSULE_SPRING
            }
            className={cn(
              "relative h-10 rounded-full border flex items-center min-w-0",
              !isOpen && "shrink-0",
              "bg-neutral-50/90 border-neutral-200/90 dark:bg-neutral-950/90 dark:border-neutral-800"
            )}
          >
            {!isOpen ? (
              <motion.button
                type="button"
                whileTap={
                  shouldReduceMotion || isAtLimit ? undefined : { scale: 0.97 }
                }
                onClick={handleOpen}
                disabled={disabled || isAtLimit}
                title={
                  isAtLimit
                    ? `Seat limit reached (${members.length}/${maxMembers})`
                    : undefined
                }
                aria-label={isAtLimit ? "Seat limit reached" : triggerLabel}
                className={cn(
                  "w-full h-full flex items-center justify-center gap-1.5 text-xs font-medium transition-colors rounded-full",
                  isAtLimit
                    ? "text-neutral-400 dark:text-neutral-500 cursor-not-allowed"
                    : "text-neutral-700 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white cursor-pointer"
                )}
              >
                {isAtLimit ? (
                  <span className="text-[11px] font-mono">
                    {seatLimitText}
                  </span>
                ) : (
                  <>
                    <Plus className="h-4 w-4 stroke-[2.5]" />
                    <span>{triggerLabel}</span>
                  </>
                )}
              </motion.button>
            ) : (
              <InviteForm
                inputRef={inputRef}
                email={email}
                onEmailChange={(value) => {
                  setEmail(value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder={labels.placeholder ?? "email@gmail.com"}
                sendLabel={labels.send ?? "Send"}
                sendingLabel={labels.sending ?? "Sending..."}
                stage={stage}
                vaporizeText={vaporizeText}
                errorMsg={errorMsg}
                roles={roles}
                selectedRole={selectedRole}
                onSelectRole={setSelectedRole}
                isAdmin={isAdmin}
                isBusy={isBusy}
                isSuccess={isSuccess}
                canSubmit={canSubmit}
                disabled={disabled}
                onCancel={closeField}
                onSubmit={handleSendInvite}
              />
            )}
          </motion.div>
        </div>

        <span className="sr-only" aria-live="polite">
          {announcement}
        </span>
      </div>
  );
}
