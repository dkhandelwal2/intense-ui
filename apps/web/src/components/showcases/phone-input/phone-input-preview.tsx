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
}: PhoneInputPreviewProps) {
  return (
    <div className="flex w-full items-center justify-center px-4 pt-10 pb-64">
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
