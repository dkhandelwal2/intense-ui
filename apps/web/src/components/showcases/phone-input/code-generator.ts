import type { PhoneInputCustomProps } from "./types";

export function generatePhoneInputCode(props: PhoneInputCustomProps): string {
  const propLines: string[] = [];

  if (props.defaultCountry !== "US") {
    propLines.push(`defaultCountry="${props.defaultCountry}"`);
  }
  if (props.size !== "md") {
    propLines.push(`size="${props.size}"`);
  }
  if (props.caretColor !== "var(--theme-primary, #FF0084)") {
    propLines.push(`caretColor="${props.caretColor}"`);
  }
  if (!props.allowCountrySelect) {
    propLines.push(`allowCountrySelect={false}`);
  }
  if (!props.showValidation) {
    propLines.push(`showValidation={false}`);
  }
  if (props.disabled) {
    propLines.push(`disabled`);
  }

  const jsx =
    propLines.length === 0
      ? `      <PhoneInput />`
      : `      <PhoneInput\n${propLines.map((l) => `        ${l}`).join("\n")}\n      />`;

  return `"use client";

import { PhoneInput } from "@/components/ui/phone-input";

export default function PhoneInputDemo() {
  return (
    <div className="flex items-center justify-center p-6">
${jsx}
    </div>
  );
}`;
}
