export interface PhoneInputExample {
  readonly id: string;
  readonly label: string;
  readonly emoji: string;
  readonly description: string;
  readonly code: string;
}

export const PHONE_INPUT_EXAMPLES: readonly PhoneInputExample[] = [
  {
    id: "animated-phone",
    label: "Animated Phone Field",
    emoji: "📞",
    description:
      "Borderless pill input with 3D waving flags, live dial-code detection, and per-character blur transitions.",
    code: `"use client";

import { PhoneInput } from "@/components/ui/phone-input";

export default function PhoneInputDemo() {
  return (
    <PhoneInput
      onChange={({ formatted, e164, isValid }) => {
        console.log({ formatted, e164, isValid });
      }}
    />
  );
}`,
  },
] as const;
