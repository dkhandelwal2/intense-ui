"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  detectCountryFromInput,
  findCountryByCode,
  formatNationalDigits,
} from "./constants";
import type { CountryOption, PhoneInputChangeResult } from "./types";

interface UsePhoneInputOptions {
  readonly defaultCountry: string;
  readonly defaultValue: string;
  readonly countries: readonly CountryOption[];
  readonly autoFocus: boolean;
  readonly blurOnValid: boolean;
  readonly disabled: boolean;
  readonly onChange?: (result: PhoneInputChangeResult) => void;
}

export function usePhoneInput({
  defaultCountry,
  defaultValue,
  countries,
  autoFocus,
  blurOnValid,
  disabled,
  onChange,
}: UsePhoneInputOptions) {
  const initialCountry = findCountryByCode(defaultCountry, countries);
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(
    () => initialCountry
  );
  const [displayValue, setDisplayValue] = useState(() =>
    defaultValue ? defaultValue : initialCountry.dialCode
  );
  const [dialLength, setDialLength] = useState(() =>
    defaultValue ? 0 : initialCountry.dialCode.length
  );
  const [isValid, setIsValid] = useState(false);
  const [hasInvalidCode, setHasInvalidCode] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const manuallySelectedRef = useRef(false);

  const emitChange = useCallback(
    (formatted: string, country: CountryOption, nationalDigits: string) => {
      const valid = nationalDigits.length >= country.maxDigits;
      setIsValid(valid);
      onChange?.({
        formatted,
        e164: nationalDigits ? `${country.dialCode}${nationalDigits}` : "",
        country,
        isValid: valid,
      });
      return valid;
    },
    [onChange]
  );

  useEffect(() => {
    if (!autoFocus || disabled) return;
    const el = inputRef.current;
    if (!el) return;
    const len = el.value.length;
    el.setSelectionRange?.(len, len);
    el.focus({ preventScroll: true });
    el.setSelectionRange?.(len, len);
  }, [autoFocus, disabled]);

  useEffect(() => {
    if (!defaultValue) return;
    const detected = detectCountryFromInput(
      defaultValue,
      countries,
      selectedCountry
    );
    if (detected) {
      const nat = formatNationalDigits(
        detected.nationalDigits,
        detected.country
      );
      const formatted = nat
        ? `${detected.matchedDial} ${nat}`
        : detected.matchedDial;
      setSelectedCountry(detected.country);
      setDisplayValue(formatted);
      setDialLength(detected.matchedDial.length);
      setIsValid(detected.nationalDigits.length >= detected.country.maxDigits);
    }
    // Only process initial defaultValue on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (!raw.trim()) {
      manuallySelectedRef.current = false;
      const fallbackCountry = findCountryByCode(defaultCountry, countries);
      setSelectedCountry(fallbackCountry);
      setDisplayValue("");
      setDialLength(0);
      setHasInvalidCode(false);
      emitChange("", fallbackCountry, "");
      return;
    }

    const cleanInput = raw.trim();
    const normalized = cleanInput.startsWith("+")
      ? cleanInput
      : cleanInput.startsWith("00")
        ? `+${cleanInput.slice(2).replace(/\D/g, "")}`
        : `+${cleanInput.replace(/\D/g, "")}`;

    const detected = detectCountryFromInput(
      normalized,
      countries,
      selectedCountry
    );

    if (detected) {
      manuallySelectedRef.current = false;
      setHasInvalidCode(false);
      setSelectedCountry(detected.country);
      const formattedNational = formatNationalDigits(
        detected.nationalDigits,
        detected.country
      );
      const nextDisplay = formattedNational
        ? `${detected.matchedDial} ${formattedNational}`
        : detected.matchedDial;
      setDisplayValue(nextDisplay);
      setDialLength(detected.matchedDial.length);
      const valid = emitChange(
        nextDisplay,
        detected.country,
        detected.nationalDigits
      );
      if (blurOnValid && valid) {
        inputRef.current?.blur();
      }
      return;
    }

    const partialDigits = normalized.slice(1).replace(/\D/g, "").slice(0, 4);
    const partial = `+${partialDigits}`;
    const isKnownPrefix =
      partialDigits.length === 0 ||
      countries.some((c) => c.dialCode.slice(1).startsWith(partialDigits));
    setHasInvalidCode(!isKnownPrefix);
    if (!manuallySelectedRef.current) {
      setSelectedCountry(findCountryByCode(defaultCountry, countries));
    }
    setDisplayValue(partial);
    setDialLength(0);
    emitChange(partial, selectedCountry, "");
  };

  const handleCountrySelect = (country: CountryOption) => {
    manuallySelectedRef.current = true;
    setHasInvalidCode(false);
    const detected = detectCountryFromInput(
      displayValue,
      countries,
      selectedCountry
    );
    const existingNational = detected
      ? detected.nationalDigits
      : displayValue.replace(/\D/g, "");

    setSelectedCountry(country);

    const formattedNational = existingNational
      ? formatNationalDigits(existingNational, country)
      : "";
    const nextDisplay = formattedNational
      ? `${country.dialCode} ${formattedNational}`
      : country.dialCode;
    setDisplayValue(nextDisplay);
    setDialLength(country.dialCode.length);
    const valid = emitChange(nextDisplay, country, existingNational);

    if (blurOnValid && valid) {
      inputRef.current?.blur();
    } else {
      inputRef.current?.focus({ preventScroll: true });
    }
  };

  return {
    inputRef,
    selectedCountry,
    displayValue,
    dialLength,
    isValid,
    hasInvalidCode,
    handleInputChange,
    handleCountrySelect,
  };
}
