"use client";

import React, { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { CountrySelector } from "./country-selector";
import { DEFAULT_COUNTRIES, PHONE_INPUT_SIZE_STYLES } from "./constants";
import {
  PhoneFeedbackLine,
  PhoneStatusIcon,
  PhoneValueOverlay,
} from "./phone-input-parts";
import { usePhoneInput } from "./use-phone-input";
import type { PhoneInputProps } from "./types";

export function PhoneInput({
  defaultCountry = "US",
  defaultValue = "",
  onChange,
  placeholder = "Phone number",
  countries = DEFAULT_COUNTRIES,
  allowCountrySelect = true,
  showValidation = true,
  helperText = "Type your country code (e.g. +91) — the flag updates automatically.",
  invalidCodeMessage = "Invalid country code — pick a country.",
  autoFocus = true,
  blurOnValid = true,
  caretColor = "var(--theme-primary, #FF0084)",
  disabled = false,
  size = "md",
  className,
}: PhoneInputProps) {
  const helperId = useId();
  const errorId = useId();
  const shouldReduceMotion = Boolean(useReducedMotion());
  const sizeStyles = PHONE_INPUT_SIZE_STYLES[size];

  const {
    inputRef,
    selectedCountry,
    displayValue,
    dialLength,
    isValid,
    hasInvalidCode,
    handleInputChange,
    handleCountrySelect,
  } = usePhoneInput({
    defaultCountry,
    defaultValue,
    countries,
    autoFocus,
    blurOnValid,
    disabled,
    onChange,
  });

  return (
    <div className={cn("inline-flex flex-col w-full", sizeStyles.wrapper)}>
      <motion.div
        initial={false}
        animate={
          hasInvalidCode && !shouldReduceMotion
            ? { x: [0, -4, 4, -2.5, 2.5, 0] }
            : { x: 0 }
        }
        transition={{ duration: 0.34, ease: "easeInOut" }}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("button,[role='listbox']")) return;
          inputRef.current?.focus();
        }}
        className={cn(
          "relative inline-flex w-full items-center rounded-full transition-all duration-300 border",
          sizeStyles.capsule,
          hasInvalidCode
            ? "bg-rose-500/[0.04] dark:bg-rose-500/[0.07] border-rose-500/70 dark:border-rose-400/60 shadow-[0_0_24px_-6px_rgba(244,63,94,0.28)]"
            : "bg-[#F3F3F5] dark:bg-zinc-900/90 border-transparent dark:border-white/[0.08]",
          disabled && "opacity-60 pointer-events-none",
          className
        )}
      >
        <CountrySelector
          countries={countries}
          selected={selectedCountry}
          onSelect={handleCountrySelect}
          hideFlag={hasInvalidCode || dialLength === 0}
          isInvalid={hasInvalidCode}
          allowSelect={allowCountrySelect}
          disabled={disabled}
          size={size}
        />

        <div className="relative flex-1 min-w-0 h-full flex items-center">
          <PhoneValueOverlay
            displayValue={displayValue}
            dialLength={dialLength}
            placeholder={placeholder}
            shouldReduceMotion={shouldReduceMotion}
            size={size}
          />

          <input
            ref={inputRef}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={displayValue}
            disabled={disabled}
            onChange={handleInputChange}
            aria-label={placeholder}
            aria-invalid={hasInvalidCode || undefined}
            aria-describedby={
              hasInvalidCode ? errorId : helperText ? helperId : undefined
            }
            style={{ caretColor }}
            className={cn(
              "relative z-10 w-full bg-transparent border-0 outline-none ring-0 focus:ring-0 p-0 font-medium tabular-nums tracking-normal",
              sizeStyles.text,
              "text-transparent selection:bg-zinc-500/20"
            )}
          />
        </div>

        <PhoneStatusIcon
          hasInvalidCode={hasInvalidCode}
          showValidation={showValidation}
          isValid={isValid}
          shouldReduceMotion={shouldReduceMotion}
          size={size}
        />
      </motion.div>

      <PhoneFeedbackLine
        hasInvalidCode={hasInvalidCode}
        invalidCodeMessage={invalidCodeMessage}
        helperText={helperText}
        errorId={errorId}
        helperId={helperId}
        shouldReduceMotion={shouldReduceMotion}
        size={size}
      />
    </div>
  );
}
