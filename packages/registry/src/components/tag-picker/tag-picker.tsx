"use client";

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DEFAULT_SELECTED_TAGS,
  DEFAULT_TAG_PICKER_TAGS,
  TAG_FLIGHT_SPRING,
  TAG_SIZE_CLASSES,
} from "./constants";
import { TagTray } from "./tag-tray";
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

        <TagTray
          instanceId={instanceId}
          availableTags={availableTags}
          selectedCount={selectedTags.length}
          flyingTags={flyingTags}
          maxTags={maxTags}
          isMaxReached={isMaxReached}
          shouldReduceMotion={shouldReduceMotion}
          springTransition={springTransition}
          trayClassName={sizeConfig.tray}
          trayChipClassName={sizeConfig.trayChip}
          showSelectAllAction={showSelectAllAction}
          canSelectAll={canSelectAll}
          showRemoveAll={showRemoveAll}
          canRemoveAll={canRemoveAll}
          selectAllLabel={selectAllLabel}
          removeAllLabel={removeAllLabel}
          showTrayFooter={showTrayFooter}
          onSelectTag={handleSelectTag}
          onSelectAll={handleSelectAll}
          onRemoveAll={handleRemoveAll}
        />
      </div>
    </LayoutGroup>
  );
}
