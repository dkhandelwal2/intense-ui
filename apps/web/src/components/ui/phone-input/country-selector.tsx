"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useDragControls, useReducedMotion } from "framer-motion";
import { ArrowBigDown, ArrowBigUp, Check, ChevronDown, CornerDownLeft, Search, X } from "lucide-react";
import { PhoneFlagIcon, WavingFlagOutlineIcon } from "@/assets/svg";
import { cn } from "@/lib/utils";
import type { CountryOption } from "./types";

interface CountrySelectorProps {
  readonly countries: readonly CountryOption[];
  readonly selected: CountryOption;
  readonly onSelect: (country: CountryOption) => void;
  readonly hideFlag?: boolean;
  readonly isInvalid?: boolean;
  readonly allowSelect?: boolean;
  readonly disabled?: boolean;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightMatch(text: string, query: string): React.ReactNode {
  const q = query.trim();
  if (!q) return text;
  const regex = new RegExp(`(${escapeRegExp(q)})`, "ig");
  const parts = text.split(regex);
  if (parts.length === 1) return text;

  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <mark
        key={`${part}-${index}`}
        className="bg-amber-400/35 dark:bg-amber-300/25 text-zinc-950 dark:text-amber-100 rounded-[3px] px-0.5 font-medium"
      >
        {part}
      </mark>
    ) : (
      <React.Fragment key={`${part}-${index}`}>{part}</React.Fragment>
    )
  );
}

export function CountrySelector({
  countries,
  selected,
  onSelect,
  hideFlag = false,
  isInvalid = false,
  allowSelect = true,
  disabled = false,
}: CountrySelectorProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const dragControls = useDragControls();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const wrapRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const scrollByKeyRef = useRef(false);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        !wrapRef.current?.contains(target) &&
        !sheetRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    const focusId = setTimeout(() => searchRef.current?.focus(), 40);
    return () => {
      clearTimeout(focusId);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return countries;
    return countries.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.dialCode.includes(q)
    );
  }, [countries, query]);

  const grouped = useMemo(() => {
    const groups: { letter: string; items: CountryOption[] }[] = [];
    for (const country of filtered) {
      const letter = country.name.charAt(0).toUpperCase();
      const last = groups[groups.length - 1];
      if (last && last.letter === letter) {
        last.items.push(country);
      } else {
        groups.push({ letter, items: [country] });
      }
    }
    return groups;
  }, [filtered]);

  useEffect(() => {
    if (!open || !hoveredCode || !scrollByKeyRef.current) return;
    scrollByKeyRef.current = false;
    if (filtered[0]?.code === hoveredCode && listRef.current) {
      listRef.current.scrollTop = 0;
      return;
    }
    optionRefs.current[hoveredCode]?.scrollIntoView?.({
      block: "nearest",
    });
  }, [open, hoveredCode, filtered]);

  return (
    <div ref={wrapRef} className="relative shrink-0 flex items-center">
      <button
        type="button"
        disabled={disabled || !allowSelect}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        onClick={() => {
          if (!allowSelect || disabled) return;
          setHovered(false);
          setQuery("");
          setOpen((prev) => {
            const next = !prev;
            if (next) {
              setHoveredCode(hideFlag ? null : selected.code);
              scrollByKeyRef.current = !hideFlag;
            }
            return next;
          });
        }}
        aria-expanded={allowSelect ? open : undefined}
        aria-haspopup={allowSelect ? "listbox" : undefined}
        aria-label={
          hideFlag
            ? "No country selected"
            : `Country: ${selected.name} (${selected.dialCode})`
        }
        className={cn(
          "inline-flex items-center gap-1.5 py-1 rounded-full transition-opacity focus-visible:outline-none",
          allowSelect && !disabled
            ? "cursor-pointer hover:opacity-90"
            : "cursor-default"
        )}
      >
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          aria-hidden={hideFlag || undefined}
          className="relative w-6 h-4 flex items-center justify-center"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {hideFlag ? (
              <motion.span
                key="flag-skeleton"
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.72, filter: "blur(4px)" }
                }
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.72, filter: "blur(4px)" }
                }
                whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "inline-flex items-center justify-center w-6 h-4 transition-colors",
                  isInvalid
                    ? "text-rose-500 dark:text-rose-400"
                    : "text-zinc-500 dark:text-zinc-400"
                )}
              >
                <WavingFlagOutlineIcon className="w-[18px] h-[18px]" />
              </motion.span>
            ) : (
              <motion.span
                key={selected.code}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.72, filter: "blur(4px)" }
                }
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.72, filter: "blur(4px)" }
                }
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center justify-center"
              >
                <PhoneFlagIcon code={selected.code} />
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {allowSelect && (
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 text-[#9999A1] dark:text-zinc-500 transition-transform duration-200",
              open && "rotate-180"
            )}
          />
        )}
      </button>

      {/* Country Name Tooltip on Flag Hover */}
      <AnimatePresence>
        {hovered && !open && (
          <motion.div
            role="tooltip"
            initial={{ opacity: 0, y: 6, scale: 0.92, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 4, scale: 0.94, filter: "blur(4px)" }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            className="pointer-events-none absolute bottom-full left-0 mb-2.5 z-[110] whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-medium bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-zinc-200/80 dark:border-white/[0.12] text-zinc-900 dark:text-zinc-100 shadow-lg"
          >
            {hideFlag ? (
              <span
                className={
                  isInvalid
                    ? "text-rose-500 dark:text-rose-400"
                    : "text-zinc-600 dark:text-zinc-300"
                }
              >
                Pick a country
              </span>
            ) : (
              <>
                <span>{selected.name}</span>
                <span className="ml-1.5 font-mono text-[10px] text-zinc-400">
                  {selected.dialCode}
                </span>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Searchable Country Bottom Sheet (All Viewports) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                key="country-sheet-root"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, pointerEvents: "none" }}
                transition={{ duration: 0.18 }}
                className="fixed inset-0 z-[200] flex items-end justify-center"
              >
                <div
                  aria-hidden="true"
                  onClick={() => setOpen(false)}
                  className="absolute inset-0 bg-black/55 backdrop-blur-xs"
                />
                <motion.div
                  ref={sheetRef}
                  role="listbox"
                  aria-label="Select country"
                  drag={shouldReduceMotion ? false : "y"}
                  dragListener={false}
                  dragControls={dragControls}
                  dragConstraints={{ top: 0, bottom: 0 }}
                  dragElastic={{ top: 0, bottom: 0.45 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.y > 90 || info.velocity.y > 400) {
                      setOpen(false);
                    }
                  }}
                  initial={shouldReduceMotion ? { opacity: 0 } : { y: "100%" }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { y: "100%" }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 w-full max-w-md rounded-t-3xl border-t border-x border-zinc-200/80 dark:border-white/[0.12] bg-white/[0.99] dark:bg-zinc-950/[0.99] px-3 pt-2.5 pb-4 shadow-2xl"
                >
                  <div
                    onPointerDown={(e) => dragControls.start(e)}
                    className="touch-none cursor-grab active:cursor-grabbing"
                  >
                    <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                    <div className="mb-2 flex items-center justify-between px-1">
                      <span className="text-xs font-semibold tracking-tight text-zinc-800 dark:text-zinc-200">
                        Select Country
                      </span>
                      <button
                        type="button"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={() => setOpen(false)}
                        aria-label="Close country picker"
                        className="rounded-full p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
            {/* Search Input Bar */}
            <div className="flex items-center gap-2 px-2.5 py-1.5 mb-2 rounded-xl bg-zinc-100/90 dark:bg-white/[0.05] border border-zinc-200/70 dark:border-white/[0.06] focus-within:border-zinc-400/70 dark:focus-within:border-white/20 focus-within:ring-2 focus-within:ring-zinc-400/15 dark:focus-within:ring-white/[0.08] transition-all">
              <Search className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setHoveredCode(null);
                }}
                onKeyDown={(e) => {
                  if (filtered.length === 0) return;
                  const idx = hoveredCode
                    ? filtered.findIndex((c) => c.code === hoveredCode)
                    : -1;
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    scrollByKeyRef.current = true;
                    const next = filtered[(idx + 1) % filtered.length];
                    setHoveredCode(next.code);
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    scrollByKeyRef.current = true;
                    const prev =
                      filtered[(idx - 1 + filtered.length) % filtered.length];
                    setHoveredCode(prev.code);
                  } else if (e.key === "Enter" && idx >= 0) {
                    e.preventDefault();
                    onSelect(filtered[idx]);
                    setOpen(false);
                  }
                }}
                placeholder="Search country or code..."
                aria-label="Search country"
                className="w-full bg-transparent border-0 outline-none text-base sm:text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setHoveredCode(null);
                    searchRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="p-0.5 rounded-full text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-200/60 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            {/* Scrollable Country List */}
            <div
              ref={listRef}
              onMouseLeave={() => setHoveredCode(null)}
              className="max-h-[52vh] overflow-y-auto space-y-1.5 pr-0.5"
            >
              {grouped.length === 0 ? (
                <div className="py-6 text-center text-xs text-zinc-400">
                  No matching countries
                </div>
              ) : (
                grouped.map((group) => (
                  <div key={group.letter} className="relative">
                    {/* Sticky Alphabet Section Header */}
                    <div className="sticky top-0 z-10 flex items-center gap-2 px-2 py-1 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md">
                      <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-md bg-zinc-200/75 dark:bg-white/[0.08] px-1 text-[10px] font-mono font-semibold text-zinc-600 dark:text-zinc-300">
                        {group.letter}
                      </span>
                      <span className="h-px flex-1 bg-gradient-to-r from-zinc-200/80 dark:from-white/[0.08] to-transparent" />
                      <span className="text-[9px] font-mono text-zinc-400/80">
                        {group.items.length} {group.items.length === 1 ? "country" : "countries"}
                      </span>
                    </div>

                    <div className="space-y-0.5 pt-0.5">
                      {group.items.map((country) => {
                        const isActive = country.code === selected.code;
                        const isHighlighted = hoveredCode === country.code;
                        return (
                          <button
                            key={country.code}
                            ref={(el) => {
                              optionRefs.current[country.code] = el;
                            }}
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            onMouseEnter={() => {
                              scrollByKeyRef.current = false;
                              setHoveredCode(country.code);
                            }}
                            onClick={() => {
                              onSelect(country);
                              setOpen(false);
                            }}
                            className={cn(
                              "group relative scroll-mt-7 w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl text-left text-xs transition-colors cursor-pointer",
                              isActive
                                ? "text-zinc-950 dark:text-white font-medium"
                                : "text-zinc-700 dark:text-zinc-300"
                            )}
                          >
                            {(isHighlighted || isActive) && (
                              <motion.span
                                layoutId={
                                  isHighlighted
                                    ? "phone-country-hover"
                                    : undefined
                                }
                                transition={{
                                  type: "spring",
                                  stiffness: 460,
                                  damping: 34,
                                }}
                                className={cn(
                                  "absolute inset-0 rounded-xl -z-10",
                                  isActive
                                    ? "bg-zinc-100 dark:bg-white/[0.09] border border-zinc-200/70 dark:border-white/[0.08]"
                                    : "bg-zinc-100/80 dark:bg-white/[0.05]"
                                )}
                              />
                            )}
                            <span className="flex items-center gap-2.5 min-w-0">
                              <span className="transition-transform duration-200 group-hover:scale-110">
                                <PhoneFlagIcon code={country.code} wave={false} />
                              </span>
                              <span className="truncate">
                                {highlightMatch(country.name, query)}
                              </span>
                            </span>
                            <span className="flex items-center gap-1.5 shrink-0">
                              {isActive && (
                                <Check className="h-3 w-3 text-emerald-500" />
                              )}
                              <span
                                className={cn(
                                  "rounded-md px-1.5 py-0.5 font-mono text-[10px] transition-colors",
                                  isActive || isHighlighted
                                    ? "bg-zinc-200/70 dark:bg-white/[0.09] text-zinc-700 dark:text-zinc-200"
                                    : "text-zinc-400"
                                )}
                              >
                                {highlightMatch(country.dialCode, query)}
                              </span>

                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Subtle Keyboard Hint Footer */}
            <div className="mt-1.5 pt-1.5 px-2 border-t border-zinc-200/60 dark:border-white/[0.06] flex items-center justify-between text-[10px] text-zinc-400">
              <div className="flex items-center gap-1">
                <span className="border border-zinc-200/60 dark:border-white/[0.06] px-1 py-1 rounded-sm bg-zinc-100/60 dark:bg-white/[0.06]"><ArrowBigUp className="w-[8px] h-[8px]" /></span>
                <span className="border border-zinc-200/60 dark:border-white/[0.06] px-1 py-1 rounded-sm bg-zinc-100/60 dark:bg-white/[0.06]"><ArrowBigDown className="w-[8px] h-[8px]" /></span>
                <span className="font-mono mr-2">Navigate</span> /
                <span className="ml-2 border border-zinc-200/60 dark:border-white/[0.06] px-1 py-1 rounded-sm bg-zinc-100/60 dark:bg-white/[0.06]"><CornerDownLeft className="w-[8px] h-[8px]" /></span>
                <span className="font-mono">Select</span>
              </div>
              <div>
                <span className="font-mono flex items-center gap-1.5">
                  <span className="inline-flex items-center justify-center border border-zinc-200/60 dark:border-white/[0.06] px-1 py-1 rounded-sm bg-zinc-100/60 dark:bg-white/[0.06]" title="Number of Countries">
                    <WavingFlagOutlineIcon className="w-[8px] h-[8px]" />
                  </span>
                  {filtered.length}+
                </span>
              </div>
            </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
