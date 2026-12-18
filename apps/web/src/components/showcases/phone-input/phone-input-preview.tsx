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
          : "flex w-full items-center justify-center px-4 py-8"
      }
    >
      <PhoneInput
        key={customProps.defaultCountry}
        defaultCountry={customProps.defaultCountry}
        size={customProps.size}
        caretColor={customProps.caretColor}
        allowCountrySelect={customProps.allowCountrySelect}
        showValidation={customProps.showValidation}
        disabled={customProps.disabled}
      />
    </div>
  );
}
