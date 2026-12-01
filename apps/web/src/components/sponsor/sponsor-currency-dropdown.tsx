"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Globe } from "lucide-react";
import { Currency } from "@/components/sponsor/sponsor-types";
import { CURRENCY_CONFIGS, SUPPORTED_CURRENCIES } from "@/config/sponsor";

interface SponsorCurrencyDropdownProps {
  readonly currency: Currency;
  readonly onCurrencyChange: (currency: Currency) => void;
  readonly rates?: Partial<Record<Currency, number>>;
  readonly isRatesLive?: boolean;
}

export function SponsorCurrencyDropdown({
  currency,
  onCurrencyChange,
  rates,
  isRatesLive,
}: SponsorCurrencyDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const currentConfig = CURRENCY_CONFIGS[currency];

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (cur: Currency) => {
    onCurrencyChange(cur);
    setIsOpen(false);
  };

  return (
    <div ref={dropdownRef} className="relative">
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Select currency"
        className="relative z-10 px-3.5 py-2 rounded-xl bg-white dark:bg-zinc-950/90 hover:bg-zinc-100/80 dark:hover:bg-zinc-900 border border-zinc-200 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/20 text-xs font-mono font-bold text-zinc-900 dark:text-white transition-all shadow-xs cursor-pointer flex items-center gap-2 group select-none"
      >
        <Globe className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400 group-hover:text-[var(--theme-primary)] transition-colors" />
        <span className="text-base leading-none">{currentConfig.flag}</span>
        <span>{currency}</span>
        <span className="text-[11px] font-sans text-zinc-600 dark:text-zinc-300 px-1.5 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800">
          {currentConfig.symbol}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Floating Menu Popover */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            role="listbox"
            aria-label="Available currencies"
            className="absolute right-0 top-full mt-2 w-64 z-50 p-1.5 rounded-2xl bg-white/95 dark:bg-[#18181B]/95 backdrop-blur-2xl border border-zinc-200 dark:border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.12)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.6)] space-y-0.5 max-h-[460px] overflow-y-auto"
          >
            {SUPPORTED_CURRENCIES.map((cur) => {
              const config = CURRENCY_CONFIGS[cur];
              const isSelected = currency === cur;

              return (
                <button
                  key={cur}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(cur)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-all text-left cursor-pointer group ${
                    isSelected
                      ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-semibold shadow-xs"
                      : "text-zinc-700 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800/80"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-base leading-none shrink-0">{config.flag}</span>
                    <span className="truncate">{config.label}</span>
                  </div>

                  <span
                    className={`text-sm font-mono shrink-0 pl-2 ${
                      isSelected
                        ? "text-zinc-300 dark:text-zinc-600 font-medium"
                        : "text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-200"
                    }`}
                  >
                    {config.symbol}
                  </span>
                </button>
              );
            })}

            {/* Live ExchangeRate-API Attribution Footer */}
            <div className="pt-2 pb-1 px-3 border-t border-zinc-200/80 dark:border-white/10 flex items-center justify-between text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>{isRatesLive ? "Live Rates" : "Cached Rates"}</span>
              </span>
              <span className="opacity-80">ExchangeRate-API</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
