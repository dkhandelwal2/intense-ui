"use client";

import React, { memo, useMemo } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { PhoneFlagIcon } from "@/assets/svg";
import { cn } from "@/lib/utils";
import type { CountryOption } from "./types";

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightMatch(text: string, regex: RegExp | null): React.ReactNode {
  if (!regex) return text;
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

interface CountryOptionRowProps {
  readonly country: CountryOption;
  readonly isActive: boolean;
  readonly isHighlighted: boolean;
  readonly highlightRegex: RegExp | null;
  readonly onHover: (code: string) => void;
  readonly onSelect: (country: CountryOption) => void;
  readonly registerRef: (code: string, el: HTMLButtonElement | null) => void;
}

const CountryOptionRow = memo(function CountryOptionRow({
  country,
  isActive,
  isHighlighted,
  highlightRegex,
  onHover,
  onSelect,
  registerRef,
}: CountryOptionRowProps) {
  return (
    <button
      ref={(el) => registerRef(country.code, el)}
      type="button"
      role="option"
      aria-selected={isActive}
      onMouseEnter={() => onHover(country.code)}
      onClick={() => onSelect(country)}
      className={cn(
        "group relative scroll-mt-7 w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl text-left text-sm transition-colors cursor-pointer",
        isActive
          ? "text-zinc-950 dark:text-white font-medium"
          : "text-zinc-700 dark:text-zinc-300"
      )}
    >
      {(isHighlighted || isActive) && (
        <motion.span
          layoutId={isHighlighted ? "phone-country-hover" : undefined}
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
          {highlightMatch(country.name, highlightRegex)}
        </span>
      </span>
      <span className="flex items-center gap-1.5 shrink-0">
        {isActive && <Check className="h-3 w-3 text-emerald-500" />}
        <span
          className={cn(
            "rounded-md px-1.5 py-0.5 font-mono text-[10px] transition-colors",
            isActive || isHighlighted
              ? "bg-zinc-200/70 dark:bg-white/[0.09] text-zinc-700 dark:text-zinc-200"
              : "text-zinc-400"
          )}
        >
          {highlightMatch(country.dialCode, highlightRegex)}
        </span>
      </span>
    </button>
  );
});

export interface CountryGroup {
  readonly letter: string;
  readonly items: CountryOption[];
}

interface CountryListProps {
  readonly listRef: React.RefObject<HTMLDivElement | null>;
  readonly grouped: readonly CountryGroup[];
  readonly selectedCode: string;
  readonly hoveredCode: string | null;
  readonly query: string;
  readonly onHover: (code: string) => void;
  readonly onMouseLeave: () => void;
  readonly onSelect: (country: CountryOption) => void;
  readonly registerRef: (code: string, el: HTMLButtonElement | null) => void;
}

export function CountryList({
  listRef,
  grouped,
  selectedCode,
  hoveredCode,
  query,
  onHover,
  onMouseLeave,
  onSelect,
  registerRef,
}: CountryListProps) {
  const highlightRegex = useMemo(() => {
    const q = query.trim();
    return q ? new RegExp(`(${escapeRegExp(q)})`, "ig") : null;
  }, [query]);

  return (
    <div
      ref={listRef}
      onMouseLeave={onMouseLeave}
      className="flex-1 min-h-0 max-h-[52dvh] overflow-y-auto overscroll-contain space-y-1.5 pr-0.5"
    >
      {grouped.length === 0 ? (
        <div className="py-6 text-center text-xs text-zinc-400">
          No matching countries
        </div>
      ) : (
        grouped.map((group) => (
          <div key={group.letter} className="relative">
            <div className="sticky top-0 z-10 flex items-center gap-2 px-2 py-1 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md">
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-md bg-zinc-200/75 dark:bg-white/[0.08] px-1 text-[10px] font-mono font-semibold text-zinc-600 dark:text-zinc-300">
                {group.letter}
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-zinc-200/80 dark:from-white/[0.08] to-transparent" />
              <span className="text-[9px] font-mono text-zinc-400/80">
                {group.items.length}{" "}
                {group.items.length === 1 ? "country" : "countries"}
              </span>
            </div>

            <div className="space-y-0.5 pt-0.5">
              {group.items.map((country) => (
                <CountryOptionRow
                  key={country.code}
                  country={country}
                  isActive={country.code === selectedCode}
                  isHighlighted={hoveredCode === country.code}
                  highlightRegex={highlightRegex}
                  onHover={onHover}
                  onSelect={onSelect}
                  registerRef={registerRef}
                />
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
