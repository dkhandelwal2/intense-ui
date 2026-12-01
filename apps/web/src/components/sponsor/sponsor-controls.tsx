"use client";

import { motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { Currency, BillingCycle } from "@/components/sponsor/sponsor-types";
import { CURRENCY_CONFIGS, YEARLY_DISCOUNT_PERCENT } from "@/config/sponsor";
import { SponsorCurrencyDropdown } from "@/components/sponsor/sponsor-currency-dropdown";
import { getSponsorBrandLogo } from "@/assets/icons";

const BRAND_PRESETS = ["Raycast", "Linear", "Supabase"] as const;

interface SponsorControlsProps {
  readonly billingCycle: BillingCycle;
  readonly onBillingCycleChange: (cycle: BillingCycle) => void;
  readonly currency: Currency;
  readonly onCurrencyChange: (currency: Currency) => void;
  readonly previewBrand: string;
  readonly onPreviewBrandChange: (brand: string) => void;
  readonly rates?: Partial<Record<Currency, number>>;
  readonly isRatesLive?: boolean;
}

export function SponsorControls({
  billingCycle,
  onBillingCycleChange,
  currency,
  onCurrencyChange,
  previewBrand,
  onPreviewBrandChange,
  rates,
  isRatesLive,
}: SponsorControlsProps) {
  const currentConfig = CURRENCY_CONFIGS[currency];
  const trimmedBrand = previewBrand.trim();

  return (
    <div className="w-full flex flex-col items-center gap-3">
      {/* Unified Command Dock: Billing Cycle + Live Brand Preview + Currency */}
      <div className="relative z-30 w-full p-2 rounded-2xl border border-zinc-200 dark:border-white/[0.1] bg-zinc-50/90 dark:bg-zinc-900/80 backdrop-blur-2xl shadow-lg dark:shadow-[0_16px_40px_rgba(0,0,0,0.4)] flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-2.5">
        {/* 1. Cadence Switch */}
        <div
          role="group"
          aria-label="Billing cadence selector"
          className="relative flex items-center p-1 rounded-xl bg-zinc-200/70 dark:bg-zinc-950 border border-zinc-300/60 dark:border-white/[0.06] shrink-0"
        >
          <button
            type="button"
            onClick={() => onBillingCycleChange("monthly")}
            className={`relative z-10 flex-1 lg:flex-initial px-4 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer select-none ${billingCycle === "monthly"
              ? "text-zinc-950 dark:text-white"
              : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
              }`}
          >
            {billingCycle === "monthly" && (
              <motion.div
                layoutId="billing-cycle-indicator"
                className="absolute inset-0 rounded-lg bg-white dark:bg-zinc-800 shadow-xs border border-zinc-200/80 dark:border-white/10"
                transition={{ type: "spring", stiffness: 450, damping: 32 }}
              />
            )}
            <span className="relative z-10">Monthly</span>
          </button>

          <button
            type="button"
            onClick={() => onBillingCycleChange("yearly")}
            className={`relative z-10 flex-1 lg:flex-initial px-4 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer select-none inline-flex items-center justify-center gap-1.5 ${billingCycle === "yearly"
              ? "text-zinc-950 dark:text-white"
              : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
              }`}
          >
            {billingCycle === "yearly" && (
              <motion.div
                layoutId="billing-cycle-indicator"
                className="absolute inset-0 rounded-lg bg-white dark:bg-zinc-800 shadow-xs border border-emerald-500/35"
                transition={{ type: "spring", stiffness: 450, damping: 32 }}
              />
            )}
            <span className="relative z-10">Yearly</span>
            <span className="relative z-10 px-1.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-[10px] font-mono font-black">
              -{YEARLY_DISCOUNT_PERCENT}%
            </span>
          </button>
        </div>

        {/* 2. Live Brand Preview Input + Presets */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3 py-1.5 sm:py-1 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-white/[0.08] flex-1 max-w-full lg:max-w-lg mx-auto w-full min-w-0">
          <div className="flex items-center gap-2 min-w-0 flex-1 overflow-hidden">
            <Sparkles className="w-3.5 h-3.5 text-[var(--theme-primary)] shrink-0" />
            <input
              type="text"
              value={previewBrand}
              onChange={(e) => onPreviewBrandChange(e.target.value)}
              maxLength={22}
              aria-label="Preview your brand on the podium"
              placeholder="Try your brand on podium..."
              className="w-full min-w-0 bg-transparent text-xs font-medium text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none py-1"
            />
            {trimmedBrand.length > 0 && (
              <button
                type="button"
                onClick={() => onPreviewBrandChange("")}
                aria-label="Clear brand preview"
                className="p-0.5 rounded-md text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-1 shrink-0">
            {BRAND_PRESETS.map((preset) => {
              const isActive = trimmedBrand.toLowerCase() === preset.toLowerCase();
              const presetLogo = getSponsorBrandLogo(preset, "w-3 h-3 shrink-0");
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onPreviewBrandChange(isActive ? "" : preset)}
                  className={`px-2 py-1 rounded-md text-[10px] font-mono font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${isActive
                    ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 shadow-xs"
                    : "bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
                    }`}
                >
                  {presetLogo}
                  <span>{preset}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Currency Dropdown */}
        <div className="flex items-center justify-center lg:justify-end shrink-0">
          <SponsorCurrencyDropdown
            currency={currency}
            onCurrencyChange={onCurrencyChange}
            rates={rates}
            isRatesLive={isRatesLive}
          />
        </div>
      </div>

      {/* Concise Status Line */}
      <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 text-center">
        {billingCycle === "yearly"
          ? `Annual billing (${YEARLY_DISCOUNT_PERCENT}% savings) shown in ${currentConfig.label}`
          : `Flexible monthly billing shown in ${currentConfig.label} • Cancel anytime`}
      </div>
    </div>
  );
}
