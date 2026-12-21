export interface RevealCopyExample {
  readonly id: string;
  readonly label: string;
  readonly emoji: string;
  readonly description: string;
  readonly code: string;
}

export const REVEAL_COPY_EXAMPLES: readonly RevealCopyExample[] = [
  {
    id: "card-number",
    label: "Card Number",
    emoji: "💳",
    description:
      "Classic 16-digit card number masked in the middle with staggered reveal and a clockwise countdown ring.",
    code: `"use client";

import { RevealCopy } from "@/components/ui/reveal-copy";

export default function RevealCopyCardDemo() {
  return (
    <RevealCopy
      value="4485 1996 2057 7516"
      visibleStart={4}
      visibleEnd={4}
      groupSize={4}
      revealDuration={5000}
    />
  );
}`,
  },
  {
    id: "api-key",
    label: "API Key",
    emoji: "🔑",
    description:
      "Mask secret API tokens while keeping the prefix and trailing characters recognizable.",
    code: `"use client";

import { RevealCopy } from "@/components/ui/reveal-copy";

export default function RevealCopyApiKeyDemo() {
  return (
    <RevealCopy
      value="sklive9f4a2c8e1b7d30a5"
      visibleStart={6}
      visibleEnd={4}
      groupSize={0}
      maskChar="•"
      accent="indigo"
    />
  );
}`,
  },
  {
    id: "recovery-code",
    label: "Recovery Code",
    emoji: "🛡️",
    description:
      "Compact recovery code with bullet masking and a longer 8-second reveal window.",
    code: `"use client";

import { RevealCopy } from "@/components/ui/reveal-copy";

export default function RevealCopyRecoveryDemo() {
  return (
    <RevealCopy
      value="9482 7103 5529"
      visibleStart={0}
      visibleEnd={4}
      groupSize={4}
      maskChar="*"
      accent="sky"
      size="lg"
      revealDuration={8000}
    />
  );
}`,
  },
] as const;
