"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { PhoneFlagIcon, WavingFlagOutlineIcon } from "@/assets/svg";
import { cn } from "@/lib/utils";
import { CountrySheet } from "./country-sheet";
import { PHONE_INPUT_SIZE_STYLES } from "./constants";
import type { CountryOption, PhoneInputSize } from "./types";

interface CountrySelectorProps {
  readonly countries: readonly CountryOption[];
  readonly selected: CountryOption;
  readonly onSelect: (country: CountryOption) => void;
  readonly hideFlag?: boolean;
  readonly isInvalid?: boolean;
  readonly allowSelect?: boolean;
  readonly disabled?: boolean;
  readonly size?: PhoneInputSize;
}

export function CountrySelector({
  countries,
  selected,
  onSelect,
  hideFlag = false,
  isInvalid = false,
  allowSelect = true,
  disabled = false,
  size = "md",
}: CountrySelectorProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const sizeStyles = PHONE_INPUT_SIZE_STYLES[size];
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const handleClose = useCallback(() => setOpen(false), []);

  const flagTransition = shouldReduceMotion
    ? { opacity: 0 }
    : { opacity: 0, scale: 0.72, filter: "blur(4px)" };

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
          setOpen((prev) => !prev);
        }}
        aria-expanded={allowSelect ? open : undefined}
        aria-haspopup={allowSelect ? "listbox" : undefined}
        aria-label={
          hideFlag
            ? "No country selected"
            : `Country: ${selected.name} (${selected.dialCode})`
        }
        className={cn(
          "inline-flex items-center py-1 rounded-full transition-opacity focus-visible:outline-none",
          sizeStyles.selectorButton,
          allowSelect && !disabled
            ? "cursor-pointer hover:opacity-90"
            : "cursor-default"
        )}
      >
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          aria-hidden={hideFlag || undefined}
          className={cn(
            "relative flex items-center justify-center",
            sizeStyles.flagBox
          )}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {hideFlag ? (
              <motion.span
                key="flag-skeleton"
                initial={flagTransition}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={flagTransition}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "inline-flex items-center justify-center transition-colors",
                  sizeStyles.flagBox,
                  isInvalid
                    ? "text-rose-500 dark:text-rose-400"
                    : "text-zinc-500 dark:text-zinc-400"
                )}
              >
                <WavingFlagOutlineIcon className={sizeStyles.outlineIcon} />
              </motion.span>
            ) : (
              <motion.span
                key={selected.code}
                initial={flagTransition}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={flagTransition}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center justify-center"
              >
                <PhoneFlagIcon
                  code={selected.code}
                  svgClassName={sizeStyles.flagSvg}
                />
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {allowSelect && (
          <ChevronDown
            className={cn(
              "text-[#9999A1] dark:text-zinc-500 transition-transform duration-200",
              sizeStyles.chevron,
              open && "rotate-180"
            )}
          />
        )}
      </button>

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

      <CountrySheet
        open={open}
        countries={countries}
        selectedCode={selected.code}
        hideFlag={hideFlag}
        shouldReduceMotion={shouldReduceMotion}
        wrapRef={wrapRef}
        onClose={handleClose}
        onSelect={onSelect}
      />
    </div>
  );
}
