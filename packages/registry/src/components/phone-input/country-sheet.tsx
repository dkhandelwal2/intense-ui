"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useDragControls } from "framer-motion";
import { ArrowBigDown, ArrowBigUp, CornerDownLeft, Search, X } from "lucide-react";
import { WavingFlagOutlineIcon } from "@/assets/svg";
import { CountryList, type CountryGroup } from "./country-list";
import type { CountryOption } from "./types";

interface VisualViewportRect {
  readonly height: number;
  readonly offsetTop: number;
}

function useVisualViewport(): VisualViewportRect | null {
  const [rect, setRect] = useState<VisualViewportRect | null>(null);

  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;

    const update = () => {
      setRect((prev) => {
        if (
          prev &&
          Math.abs(prev.height - vv.height) < 1 &&
          Math.abs(prev.offsetTop - vv.offsetTop) < 1
        ) {
          return prev;
        }
        return { height: vv.height, offsetTop: vv.offsetTop };
      });
    };

    update();
    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    return () => {
      vv.removeEventListener("resize", update);
      vv.removeEventListener("scroll", update);
    };
  }, []);

  return rect;
}

interface CountrySheetProps {
  readonly open: boolean;
  readonly countries: readonly CountryOption[];
  readonly selectedCode: string;
  readonly hideFlag: boolean;
  readonly shouldReduceMotion: boolean;
  readonly wrapRef: React.RefObject<HTMLDivElement | null>;
  readonly onClose: () => void;
  readonly onSelect: (country: CountryOption) => void;
}

export function CountrySheet({
  open,
  countries,
  selectedCode,
  hideFlag,
  shouldReduceMotion,
  wrapRef,
  onClose,
  onSelect,
}: CountrySheetProps) {
  const [openSession, setOpenSession] = useState(0);

  useEffect(() => {
    if (open) {
      setOpenSession((prev) => prev + 1);
    }
  }, [open]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <CountrySheetContent
          key="country-sheet-root"
          openSession={openSession}
          countries={countries}
          selectedCode={selectedCode}
          hideFlag={hideFlag}
          shouldReduceMotion={shouldReduceMotion}
          wrapRef={wrapRef}
          onClose={onClose}
          onSelect={onSelect}
        />
      )}
    </AnimatePresence>,
    document.body
  );
}

interface CountrySheetContentProps extends Omit<CountrySheetProps, "open"> {
  readonly openSession: number;
}

function CountrySheetContent({
  openSession,
  countries,
  selectedCode,
  hideFlag,
  shouldReduceMotion,
  wrapRef,
  onClose,
  onSelect,
}: CountrySheetContentProps) {
  const dragControls = useDragControls();
  const visualViewport = useVisualViewport();
  const [query, setQuery] = useState("");
  const [hoveredCode, setHoveredCode] = useState<string | null>(
    hideFlag ? null : selectedCode
  );
  const sheetRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const scrollByKeyRef = useRef(!hideFlag);
  const prevSessionRef = useRef(openSession);

  // Reset search & highlight when reopened before the exit animation finishes
  useEffect(() => {
    if (prevSessionRef.current === openSession) return;
    prevSessionRef.current = openSession;
    setQuery("");
    setHoveredCode(hideFlag ? null : selectedCode);
    scrollByKeyRef.current = !hideFlag;
    const focusId = setTimeout(
      () => searchRef.current?.focus({ preventScroll: true }),
      40
    );
    return () => clearTimeout(focusId);
  }, [openSession, hideFlag, selectedCode]);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        !wrapRef.current?.contains(target) &&
        !sheetRef.current?.contains(target)
      ) {
        onClose();
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("intense-ui:screensaver-open", onClose);
    const focusId = setTimeout(
      () => searchRef.current?.focus({ preventScroll: true }),
      40
    );
    return () => {
      clearTimeout(focusId);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("intense-ui:screensaver-open", onClose);
    };
  }, [onClose, wrapRef]);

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
    const groups: CountryGroup[] = [];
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
    if (!hoveredCode || !scrollByKeyRef.current) return;
    scrollByKeyRef.current = false;
    if (filtered[0]?.code === hoveredCode && listRef.current) {
      listRef.current.scrollTop = 0;
      return;
    }
    optionRefs.current[hoveredCode]?.scrollIntoView?.({ block: "nearest" });
  }, [hoveredCode, filtered]);

  const handleHover = useCallback((code: string) => {
    scrollByKeyRef.current = false;
    setHoveredCode(code);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHoveredCode(null);
  }, []);

  const handleSelectOption = useCallback(
    (country: CountryOption) => {
      onSelect(country);
      onClose();
    },
    [onSelect, onClose]
  );

  const registerRef = useCallback(
    (code: string, el: HTMLButtonElement | null) => {
      optionRefs.current[code] = el;
    },
    []
  );

  if (typeof document === "undefined") return null;

  return (
    <div
      style={
        visualViewport
          ? {
            top: `${visualViewport.offsetTop}px`,
            height: `${visualViewport.height}px`,
            bottom: "auto",
          }
          : undefined
      }
      className="fixed inset-0 z-[200] flex items-end justify-center pointer-events-none"
    >
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, pointerEvents: "none" }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="absolute inset-0 bg-black/55 backdrop-blur-xs pointer-events-auto"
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
            onClose();
          }
        }}
        initial={shouldReduceMotion ? { opacity: 0 } : { y: "100%" }}
        animate={shouldReduceMotion ? { opacity: 1 } : { y: 0 }}
        exit={
          shouldReduceMotion
            ? { opacity: 0, pointerEvents: "none" }
            : { y: "100%", pointerEvents: "none" }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0.15 }
            : { duration: 0.45, ease: [0.32, 0.72, 0, 1] }
        }
        className="pointer-events-auto relative z-10 flex flex-col max-h-[calc(100%-0.75rem)] w-full max-w-md rounded-t-3xl border-t border-x border-zinc-200/80 dark:border-white/[0.12] bg-white/[0.99] dark:bg-zinc-950/[0.99] px-3 pt-2.5 pb-[max(1rem,env(safe-area-inset-bottom,0px))] shadow-2xl"
      >
        <div
          onPointerDown={(e) => dragControls.start(e)}
          className="touch-none cursor-grab active:cursor-grabbing"
        >
          <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          <div className="mb-2 flex items-center justify-between px-1">
            <span className="text-md font-semibold tracking-tight text-zinc-800 dark:text-zinc-200">
              Select Country
            </span>
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={onClose}
              aria-label="Close country picker"
              className="rounded-full p-1 text-zinc-400 bg-zinc-100 dark:bg-white/10 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 px-2.5 py-1.5 mb-2 h-[36px] rounded-full bg-zinc-100/90 dark:bg-white/[0.05] border border-zinc-200/70 dark:border-white/[0.06] transition-all">
          <Search className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
          <input
            ref={searchRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setHoveredCode(null);
              if (listRef.current) {
                listRef.current.scrollTop = 0;
              }
            }}
            onKeyDown={(e) => {
              if (filtered.length === 0) return;
              const idx = hoveredCode
                ? filtered.findIndex((c) => c.code === hoveredCode)
                : -1;
              if (e.key === "ArrowDown") {
                e.preventDefault();
                scrollByKeyRef.current = true;
                setHoveredCode(filtered[(idx + 1) % filtered.length].code);
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                scrollByKeyRef.current = true;
                setHoveredCode(
                  filtered[(idx - 1 + filtered.length) % filtered.length].code
                );
              } else if (e.key === "Enter" && idx >= 0) {
                e.preventDefault();
                handleSelectOption(filtered[idx]);
              }
            }}
            placeholder="Search country or code..."
            aria-label="Search country"
            className="w-full bg-transparent border-0 outline-none text-base sm:text-xs font-mono text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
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

        <CountryList
          listRef={listRef}
          grouped={grouped}
          selectedCode={selectedCode}
          hoveredCode={hoveredCode}
          query={query}
          onHover={handleHover}
          onMouseLeave={handleMouseLeave}
          onSelect={handleSelectOption}
          registerRef={registerRef}
        />

        <div className="mt-1.5 pt-1.5 px-2 border-t border-zinc-200/60 dark:border-white/[0.06] flex items-center justify-between text-[10px] text-zinc-400">
          <div className="flex items-center gap-1">
            <span className="border border-zinc-200/60 dark:border-white/[0.06] px-1 py-1 rounded-sm bg-zinc-100/60 dark:bg-white/[0.06]">
              <ArrowBigUp className="w-[8px] h-[8px]" />
            </span>
            <span className="border border-zinc-200/60 dark:border-white/[0.06] px-1 py-1 rounded-sm bg-zinc-100/60 dark:bg-white/[0.06]">
              <ArrowBigDown className="w-[8px] h-[8px]" />
            </span>
            <span className="font-mono mr-2">Navigate</span> /
            <span className="ml-2 border border-zinc-200/60 dark:border-white/[0.06] px-1 py-1 rounded-sm bg-zinc-100/60 dark:bg-white/[0.06]">
              <CornerDownLeft className="w-[8px] h-[8px]" />
            </span>
            <span className="font-mono">Select</span>
          </div>
          <span className="font-mono flex items-center gap-1.5">
            <span
              className="inline-flex items-center justify-center border border-zinc-200/60 dark:border-white/[0.06] px-1 py-1 rounded-sm bg-zinc-100/60 dark:bg-white/[0.06]"
              title="Number of Countries"
            >
              <WavingFlagOutlineIcon className="w-[8px] h-[8px]" />
            </span>
            {filtered.length}+ countries
          </span>
        </div>
      </motion.div>
    </div>
  );
}
