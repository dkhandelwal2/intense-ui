"use client";

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { CheckCheck, RotateCcw, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DEFAULT_SELECTED_TAGS,
  DEFAULT_TAG_PICKER_TAGS,
  TAG_FLIGHT_SPRING,
  TAG_SIZE_CLASSES,
} from "./constants";
import type { TagPickerProps } from "./types";

export function TagPicker({
  tags = DEFAULT_TAG_PICKER_TAGS,
  selected: controlledSelected,
  defaultSelected = DEFAULT_SELECTED_TAGS,
  onChange,
  label = "TAGS",
  placeholder = "Add tag...",
  maxTags,
  size = "md",
  allowCreate = true,
  onCreateTag,
  showSelectAll = true,
  showRemoveAll = true,
  selectAllLabel = "Select all",
  removeAllLabel = "Remove all",
  disabled = false,
  className,
}: TagPickerProps) {
  const instanceId = useId();
  const shouldReduceMotion = useReducedMotion();
  const isControlled = controlledSelected !== undefined;

  const [internalSelected, setInternalSelected] = useState<string[]>(() => [
    ...defaultSelected,
  ]);
  const [customTags, setCustomTags] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [flyingTags, setFlyingTags] = useState<Record<string, true>>({});
  const inputRef = useRef<HTMLInputElement>(null);
  const flightTimersRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const selectedTags = isControlled ? controlledSelected : internalSelected;
  const sizeConfig = TAG_SIZE_CLASSES[size];

  const allTags = useMemo(() => {
    const merged = [...tags];
    for (const custom of customTags) {
      if (!merged.some((t) => t.toLowerCase() === custom.toLowerCase())) {
        merged.push(custom);
      }
    }
    for (const sel of selectedTags) {
      if (!merged.some((t) => t.toLowerCase() === sel.toLowerCase())) {
        merged.push(sel);
      }
    }
    return merged;
  }, [tags, customTags, selectedTags]);

  const availableTags = useMemo(
    () => allTags.filter((tag) => !selectedTags.includes(tag)),
    [allTags, selectedTags]
  );

  const markFlying = useCallback((tag: string) => {
    if (flightTimersRef.current[tag]) {
      clearTimeout(flightTimersRef.current[tag]);
    }
    setFlyingTags((prev) => ({ ...prev, [tag]: true }));
    flightTimersRef.current[tag] = setTimeout(() => {
      setFlyingTags((prev) => {
        if (!prev[tag]) return prev;
        const next = { ...prev };
        delete next[tag];
        return next;
      });
      delete flightTimersRef.current[tag];
    }, 460);
  }, []);

  useEffect(() => {
    const timers = flightTimersRef.current;
    return () => {
      Object.values(timers).forEach(clearTimeout);
    };
  }, []);

  const updateSelected = useCallback(
    (next: string[]) => {
      if (!isControlled) {
        setInternalSelected(next);
      }
      onChange?.(next);
    },
    [isControlled, onChange]
  );

  const isMaxReached = maxTags !== undefined && selectedTags.length >= maxTags;

  const handleSelectTag = useCallback(
    (tag: string) => {
      if (disabled) return;
      if (selectedTags.includes(tag)) return;
      if (maxTags !== undefined && selectedTags.length >= maxTags) return;

      markFlying(tag);
      updateSelected([...selectedTags, tag]);
    },
    [disabled, markFlying, maxTags, selectedTags, updateSelected]
  );

  const handleDeselectTag = useCallback(
    (tag: string) => {
      if (disabled) return;
      if (!selectedTags.includes(tag)) return;

      markFlying(tag);
      updateSelected(selectedTags.filter((item) => item !== tag));
    },
    [disabled, markFlying, selectedTags, updateSelected]
  );

  const handleSelectAll = useCallback(() => {
    if (disabled || isMaxReached || availableTags.length === 0) return;

    const remainingSlots =
      maxTags !== undefined
        ? Math.max(0, maxTags - selectedTags.length)
        : availableTags.length;
    const toAdd = availableTags.slice(0, remainingSlots);
    if (toAdd.length === 0) return;

    toAdd.forEach((tag) => markFlying(tag));
    updateSelected([...selectedTags, ...toAdd]);
  }, [availableTags, disabled, isMaxReached, markFlying, maxTags, selectedTags, updateSelected]);

  const handleRemoveAll = useCallback(() => {
    if (disabled || selectedTags.length === 0) return;

    selectedTags.forEach((tag) => markFlying(tag));
    updateSelected([]);
  }, [disabled, markFlying, selectedTags, updateSelected]);

  const handleCreateOrSelect = useCallback(
    (rawValue: string) => {
      const trimmed = rawValue.trim().replace(/,+$/, "").trim();
      if (!trimmed || disabled || isMaxReached) return;

      const alreadySelected = selectedTags.some(
        (t) => t.toLowerCase() === trimmed.toLowerCase()
      );
      if (alreadySelected) {
        setInputValue("");
        return;
      }

      const existingAvailable = availableTags.find(
        (t) => t.toLowerCase() === trimmed.toLowerCase()
      );
      if (existingAvailable) {
        handleSelectTag(existingAvailable);
        setInputValue("");
        return;
      }

      setCustomTags((prev) =>
        prev.some((t) => t.toLowerCase() === trimmed.toLowerCase())
          ? prev
          : [...prev, trimmed]
      );
      markFlying(trimmed);
      onCreateTag?.(trimmed);
      updateSelected([...selectedTags, trimmed]);
      setInputValue("");
    },
    [
      availableTags,
      disabled,
      handleSelectTag,
      isMaxReached,
      markFlying,
      onCreateTag,
      selectedTags,
      updateSelected,
    ]
  );

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      if (inputValue.trim()) {
        e.preventDefault();
        handleCreateOrSelect(inputValue);
      }
    } else if (
      e.key === "Backspace" &&
      inputValue === "" &&
      selectedTags.length > 0
    ) {
      e.preventDefault();
      handleDeselectTag(selectedTags[selectedTags.length - 1]);
    }
  };

  const springTransition = shouldReduceMotion
    ? { duration: 0.01 }
    : TAG_FLIGHT_SPRING;

  const canSelectAll =
    showSelectAll && maxTags === undefined && availableTags.length > 0;
  const showSelectAllAction = showSelectAll && maxTags === undefined;
  const canRemoveAll = showRemoveAll && selectedTags.length > 0;
  const showTrayFooter = showSelectAllAction || showRemoveAll || maxTags !== undefined;

  return (
    <LayoutGroup id={instanceId}>
      <div
        className={cn(
          "w-full max-w-[400px] select-none",
          disabled && "opacity-60 pointer-events-none",
          className
        )}
      >
        {label && (
          <div className="mb-2 flex items-center justify-between gap-2">
            <div
              className={cn(
                "font-semibold uppercase tracking-[0.06em] text-[#4A4A52] dark:text-zinc-400",
                sizeConfig.label
              )}
            >
              {label}
            </div>
            {maxTags !== undefined && (
              <span className="text-[11px] font-medium tabular-nums text-zinc-400 dark:text-zinc-500">
                {selectedTags.length} / {maxTags}
              </span>
            )}
          </div>
        )}

        {/* Selected tags input container */}
        <motion.div
          layout
          transition={{ layout: springTransition }}
          onClick={() => {
            if (allowCreate && !disabled && !isMaxReached) {
              inputRef.current?.focus();
            }
          }}
          className={cn(
            "relative flex flex-wrap items-center border transition-colors",
            "bg-white border-[#E2E4E8] dark:bg-zinc-950 dark:border-zinc-800",
            allowCreate && !isMaxReached && "cursor-text focus-within:border-zinc-400 dark:focus-within:border-zinc-600",
            sizeConfig.input
          )}
        >
          {selectedTags.map((tag) => {
            const isFlying = Boolean(flyingTags[tag]);
            return (
              <motion.div
                key={tag}
                layout
                layoutId={`tag-pill-${instanceId}-${tag}`}
                transition={{ layout: springTransition }}
                animate={
                  isFlying && !shouldReduceMotion
                    ? {
                        rotate: [0, -5, 0],
                        scale: [1, 1.04, 1],
                      }
                    : { rotate: 0, scale: 1 }
                }
                style={{
                  zIndex: isFlying ? 50 : 1,
                  transformOrigin: "center center",
                }}
                className={cn(
                  "inline-flex items-center font-medium border transition-shadow",
                  "bg-[#F5F6F8] border-[#D8DCE3] text-[#2C2E35]",
                  "dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100",
                  isFlying
                    ? "shadow-[0_10px_24px_rgba(0,0,0,0.14)] dark:shadow-[0_10px_24px_rgba(0,0,0,0.55)]"
                    : "shadow-[0_1px_2px_rgba(0,0,0,0.05)]",
                  sizeConfig.selectedPill
                )}
              >
                <span>{tag}</span>
                <motion.button
                  type="button"
                  initial={{ opacity: 0, scale: 0.65 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.16 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeselectTag(tag);
                  }}
                  aria-label={`Remove ${tag}`}
                  className={cn(
                    "inline-flex items-center justify-center rounded-sm cursor-pointer",
                    "text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-200",
                    "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400 transition-colors"
                  )}
                >
                  <X className={sizeConfig.icon} strokeWidth={2} />
                </motion.button>
              </motion.div>
            );
          })}

          {allowCreate ? (
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              disabled={disabled || isMaxReached}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder={
                isMaxReached
                  ? `Max ${maxTags} selected`
                  : selectedTags.length === 0
                  ? placeholder
                  : "Type tag..."
              }
              aria-label="Create new tag"
              className={cn(
                "min-w-[84px] flex-1 bg-transparent text-[13px] outline-none",
                "text-[#2C2E35] placeholder:text-zinc-400",
                "dark:text-zinc-100 dark:placeholder:text-zinc-500",
                isMaxReached && "cursor-not-allowed opacity-50"
              )}
            />
          ) : (
            selectedTags.length === 0 && (
              <span className="px-1 text-[13px] text-zinc-400 dark:text-zinc-500">
                {placeholder}
              </span>
            )
          )}
        </motion.div>

        {/* Available tags tray */}
        <motion.div
          layout
          transition={{ layout: springTransition }}
          className={cn(
            "mt-2 border",
            "bg-white border-[#E5E7EB] shadow-[0_10px_30px_rgba(0,0,0,0.07)]",
            "dark:bg-zinc-950 dark:border-zinc-800 dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)]",
            sizeConfig.tray
          )}
        >
          <div className="flex flex-wrap items-center gap-[inherit]">
            {availableTags.length === 0 ? (
              <span className="text-[12px] text-zinc-400 dark:text-zinc-500 py-1 px-1">
                All tags selected
              </span>
            ) : (
              availableTags.map((tag) => {
                const isFlying = Boolean(flyingTags[tag]);
                return (
                  <motion.button
                    key={tag}
                    type="button"
                    layout
                    layoutId={`tag-pill-${instanceId}-${tag}`}
                    transition={{ layout: springTransition }}
                    animate={
                      isFlying && !shouldReduceMotion
                        ? {
                            rotate: [0, -5, 0],
                            scale: [1, 1.04, 1],
                            opacity: isMaxReached ? 0.45 : 1,
                          }
                        : {
                            rotate: 0,
                            scale: 1,
                            opacity: isMaxReached ? 0.45 : 1,
                          }
                    }
                    whileTap={shouldReduceMotion || isMaxReached ? undefined : { scale: 0.96 }}
                    style={{
                      zIndex: isFlying ? 50 : 1,
                      transformOrigin: "center center",
                    }}
                    disabled={isMaxReached}
                    onClick={() => handleSelectTag(tag)}
                    aria-label={`Add ${tag}`}
                    className={cn(
                      "inline-flex items-center font-medium border-[1.5px] transition-colors cursor-pointer",
                      "bg-[#ECEEF3] text-[#2C2E35] border-transparent",
                      "hover:border-[#2C2E35] focus-visible:outline-none focus-visible:border-[#2C2E35]",
                      "dark:bg-zinc-800/90 dark:text-zinc-200 dark:border-transparent",
                      "dark:hover:border-zinc-200 dark:focus-visible:border-zinc-200",
                      isFlying &&
                        "shadow-[0_10px_24px_rgba(0,0,0,0.14)] dark:shadow-[0_10px_24px_rgba(0,0,0,0.55)]",
                      isMaxReached && "cursor-not-allowed hover:border-transparent dark:hover:border-transparent",
                      sizeConfig.trayChip
                    )}
                  >
                    {tag}
                  </motion.button>
                );
              })
            )}
          </div>

          {showTrayFooter && (
            <div className="mt-3 pt-2.5 border-t border-[#ECEEF3] dark:border-zinc-800/80 flex items-center justify-between gap-2 min-h-[28px]">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-1.5 w-1.5 rounded-full transition-colors duration-200",
                    selectedTags.length > 0
                      ? "bg-[var(--theme-primary)]"
                      : "bg-zinc-300 dark:bg-zinc-700"
                  )}
                />
                <span>
                  {maxTags !== undefined
                    ? `${selectedTags.length} of ${maxTags} selected`
                    : `${selectedTags.length} selected · ${availableTags.length} left`}
                </span>
              </div>

              {(showSelectAllAction || showRemoveAll) && (
                <div className="flex items-center gap-1.5">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {canSelectAll && (
                      <motion.button
                        key="select-all-btn"
                        type="button"
                        layout
                        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.9 }}
                        whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                        transition={{ duration: 0.16, ease: "easeOut" }}
                        onClick={handleSelectAll}
                        className={cn(
                          "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer",
                          "bg-[#F5F6F8] border-[#D8DCE3] text-[#2C2E35] hover:border-[#2C2E35] hover:bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]",
                          "dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-400 dark:hover:bg-zinc-800"
                        )}
                      >
                        <CheckCheck className="w-3 h-3 opacity-75" strokeWidth={2.2} />
                        <span>{selectAllLabel}</span>
                      </motion.button>
                    )}

                    {canRemoveAll && (
                      <motion.button
                        key="remove-all-btn"
                        type="button"
                        layout
                        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.9 }}
                        whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                        transition={{ duration: 0.16, ease: "easeOut" }}
                        onClick={handleRemoveAll}
                        className={cn(
                          "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer",
                          "bg-white border-[#E2E4E8] text-zinc-600 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200",
                          "dark:bg-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-rose-950/40 dark:hover:text-rose-400 dark:hover:border-rose-900/60"
                        )}
                      >
                        <RotateCcw className="w-3 h-3 opacity-75" strokeWidth={2.2} />
                        <span>{removeAllLabel}</span>
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </LayoutGroup>
  );
}
