"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { RevealCopyLabels, RevealCopyState } from "./types";
import { copyToClipboard } from "./utils";

interface UseRevealCopyOptions {
  value: string;
  revealDuration: number;
  copiedDuration: number;
  hideAfterCopy: boolean;
  disabled: boolean;
  labels: RevealCopyLabels;
  onReveal?: () => void;
  onHide?: () => void;
  onCopy?: (value: string) => void;
}

export function useRevealCopy({
  value,
  revealDuration,
  copiedDuration,
  hideAfterCopy,
  disabled,
  labels,
  onReveal,
  onHide,
  onCopy,
}: UseRevealCopyOptions) {
  const [state, setState] = useState<RevealCopyState>("masked");
  const [revealKey, setRevealKey] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const hideValue = useCallback(() => {
    clearTimer();
    setState("masked");
    setAnnouncement(labels.announcedHide ?? "Value hidden");
    onHide?.();
  }, [clearTimer, labels.announcedHide, onHide]);

  const scheduleHide = useCallback(() => {
    clearTimer();
    if (revealDuration <= 0) return;
    timerRef.current = window.setTimeout(() => {
      hideValue();
    }, revealDuration);
  }, [clearTimer, hideValue, revealDuration]);

  const revealValue = useCallback(() => {
    setState("revealed");
    setRevealKey((k) => k + 1);
    setAnnouncement(labels.announcedReveal ?? "Value revealed");
    onReveal?.();
    scheduleHide();
  }, [labels.announcedReveal, onReveal, scheduleHide]);

  const handleAction = useCallback(async () => {
    if (disabled) return;

    if (state === "masked") {
      revealValue();
      return;
    }

    if (state === "revealed") {
      clearTimer();
      await copyToClipboard(value);
      setState("copied");
      setAnnouncement(labels.announcedCopy ?? "Copied to clipboard");
      onCopy?.(value);

      timerRef.current = window.setTimeout(() => {
        if (hideAfterCopy) {
          hideValue();
        } else {
          setState("revealed");
          setRevealKey((k) => k + 1);
          scheduleHide();
        }
      }, copiedDuration);
    }
  }, [
    clearTimer,
    copiedDuration,
    disabled,
    hideAfterCopy,
    hideValue,
    labels.announcedCopy,
    onCopy,
    revealValue,
    scheduleHide,
    state,
    value,
  ]);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === "Escape" && state !== "masked") {
        event.preventDefault();
        hideValue();
      }
    },
    [hideValue, state]
  );

  useEffect(() => clearTimer, [clearTimer]);

  return {
    state,
    revealKey,
    announcement,
    handleAction,
    handleKeyDown,
  };
}
