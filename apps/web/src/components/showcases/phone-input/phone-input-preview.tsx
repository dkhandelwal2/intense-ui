"use client";

import React from "react";
import { PhoneInput } from "@/components/ui/phone-input";
import type { PhoneInputCustomProps } from "./types";

interface PhoneInputPreviewProps {
  customProps: PhoneInputCustomProps;
  activeTocId?: string;
  isCustomizing?: boolean;
}

export function PhoneInputPreview({
  customProps,
  isCustomizing = false,
}: PhoneInputPreviewProps) {
  return (
    <div
      className={
        isCustomizing
          ? "flex w-full items-center justify-center px-3 py-6"
          : "flex w-full items-center justify-center px-4 pt-6 pb-8 sm:pt-10 sm:pb-48"
      }
    >
      <PhoneInput
        key={customProps.defaultCountry}
        defaultCountry={customProps.defaultCountry}
        caretColor={customProps.caretColor}
        allowCountrySelect={customProps.allowCountrySelect}
        showValidation={customProps.showValidation}
        disabled={customProps.disabled}
      />
    </div>
  );
}
