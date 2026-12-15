"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  deriveNameFromEmail,
  isValidEmail,
  pickGradient,
} from "./constants";
import type {
  InviteFieldProps,
  InviteSubmitStage,
  MemberRole,
  TeamMember,
} from "./types";

interface UseInviteFieldOptions {
  readonly initialMembers: readonly TeamMember[];
  readonly roles: readonly MemberRole[];
  readonly defaultRole: MemberRole;
  readonly isAdmin: boolean;
  readonly allowRemove: boolean;
  readonly disabled: boolean;
  readonly maxMembers?: number;
  readonly shouldReduceMotion: boolean;
  readonly onInvite?: InviteFieldProps["onInvite"];
  readonly onRemove?: InviteFieldProps["onRemove"];
}

export function useInviteField({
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
}: UseInviteFieldOptions) {
  const [members, setMembers] = useState<readonly TeamMember[]>(initialMembers);
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [selectedRole, setSelectedRole] = useState<MemberRole>(
    roles.includes(defaultRole) ? defaultRole : roles[0] ?? "Member"
  );
  const [stage, setStage] = useState<InviteSubmitStage>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [vaporizeText, setVaporizeText] = useState("");

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const scheduleTimer = useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    setMembers(initialMembers);
  }, [initialMembers]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const closeField = useCallback(() => {
    if (stage !== "idle") return;
    setIsOpen(false);
    scheduleTimer(() => {
      setEmail("");
      setErrorMsg(null);
    }, 320);
  }, [stage, scheduleTimer]);

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        closeField();
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeField();
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeField]);

  const isBusy = stage !== "idle";
  const isSuccess = stage === "success" || stage === "vaporizing";
  const isEmailValid = isValidEmail(email);
  const isAtLimit = maxMembers !== undefined && members.length >= maxMembers;
  const canSubmit = isEmailValid && !isAtLimit && !isBusy && !disabled;

  const handleOpen = useCallback(() => {
    if (disabled || isAtLimit || isOpen) return;
    setIsOpen(true);
    scheduleTimer(() => inputRef.current?.focus({ preventScroll: true }), 180);
  }, [disabled, isAtLimit, isOpen, scheduleTimer]);

  const handleRemoveMember = useCallback(
    async (member: TeamMember) => {
      if (!isAdmin || !allowRemove || disabled) return;
      if (onRemove) {
        try {
          const result = await onRemove(member);
          if (result === false) return;
        } catch {
          return;
        }
      }
      setMembers((prev) => prev.filter((m) => m.id !== member.id));
      setAnnouncement(`Removed ${member.name}.`);
    },
    [isAdmin, allowRemove, disabled, onRemove]
  );

  const handleSendInvite = useCallback(
    async (e?: React.FormEvent) => {
      e?.preventDefault();
      if (disabled || isAtLimit || stage !== "idle") return;

      const trimmed = email.trim();
      if (!trimmed) {
        setErrorMsg("Enter an email");
        return;
      }
      if (!isValidEmail(trimmed)) {
        setErrorMsg("Invalid email");
        return;
      }
      const isDuplicate = members.some(
        (m) => m.email.toLowerCase() === trimmed.toLowerCase()
      );
      if (isDuplicate) {
        setErrorMsg("Already invited");
        return;
      }

      setErrorMsg(null);
      setStage("loading");
      setAnnouncement("Sending invite...");

      let accepted = true;
      try {
        if (onInvite) {
          const result = await onInvite(trimmed, selectedRole);
          if (result === false) accepted = false;
        } else {
          await new Promise((resolve) => setTimeout(resolve, 650));
        }
      } catch {
        accepted = false;
      }

      if (!accepted) {
        setStage("idle");
        setErrorMsg("Failed to send");
        setAnnouncement("Failed to send invite.");
        return;
      }

      setStage("success");
      setAnnouncement("Invite sent!");

      const finishLaunch = () => {
        const name = deriveNameFromEmail(trimmed);
        const newMember: TeamMember = {
          id: `${trimmed.toLowerCase()}-${Date.now()}`,
          name,
          email: trimmed,
          role: selectedRole,
          gradient: pickGradient(trimmed),
        };
        setMembers((prev) => [newMember, ...prev]);
        setAnnouncement(`Invited ${name}! Added to avatar stack.`);
        setStage("idle");
        setEmail("");
        setVaporizeText("");
        setIsOpen(false);
      };

      scheduleTimer(() => {
        setVaporizeText(trimmed);
        setStage("vaporizing");
        scheduleTimer(finishLaunch, shouldReduceMotion ? 120 : 400);
      }, 450);
    },
    [
      disabled,
      isAtLimit,
      stage,
      email,
      members,
      onInvite,
      selectedRole,
      scheduleTimer,
      shouldReduceMotion,
    ]
  );

  return {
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
  };
}
