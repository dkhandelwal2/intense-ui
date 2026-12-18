import React from "react";
import type { ComponentDocData } from "./types";
import { PHONE_INPUT_EXAMPLES } from "@/components/showcases/phone-input/constants";

export { PHONE_INPUT_EXAMPLES };

export const PHONE_INPUT_USAGE = `"use client";

import { PhoneInput } from "@/components/ui/phone-input";

export default function PhoneInputDemo() {
  return (
    <div className="flex items-center justify-center p-8">
      <PhoneInput
        onChange={({ formatted, e164, isValid }) => {
          console.log({ formatted, e164, isValid });
        }}
      />
    </div>
  );
}`;

export const phoneInputDoc: ComponentDocData = {
  usageCode: PHONE_INPUT_USAGE,
  codeContent: PHONE_INPUT_USAGE,
  codes: PHONE_INPUT_EXAMPLES.reduce((acc, ex) => {
    acc[ex.id] = ex.code;
    return acc;
  }, {} as Record<string, string>),
  tocItems: PHONE_INPUT_EXAMPLES.map((ex) => ({
    id: ex.id,
    label: ex.label,
    icon: (
      <span
        role="img"
        aria-label={ex.label}
        className="inline-flex items-center justify-center select-none leading-none"
      >
        {ex.emoji}
      </span>
    ),
  })),
  dependencies: [
    { name: "framer-motion", command: "npm install framer-motion" },
    { name: "lucide-react", command: "npm install lucide-react" },
    { name: "clsx", command: "npm install clsx" },
    { name: "tailwind-merge", command: "npm install tailwind-merge" },
  ],
  propGroups: [
    {
      title: "Phone Input Props",
      props: [
        {
          prop: "defaultCountry",
          type: "FlagCountryCode",
          defaultValue: '"US"',
          description:
            "Initial country ISO code used for the waving flag and national number formatting.",
        },
        {
          prop: "defaultValue",
          type: "string",
          defaultValue: '""',
          description: "Initial raw or E.164 phone number string.",
        },
        {
          prop: "onChange",
          type: "(result: PhoneInputChangeResult) => void",
          defaultValue: "-",
          description:
            "Callback fired on input or country changes with { formatted, e164, country, isValid }.",
        },
        {
          prop: "placeholder",
          type: "string",
          defaultValue: '"Phone number"',
          description: "Muted placeholder text shown when the field is empty.",
        },
        {
          prop: "countries",
          type: "readonly CountryOption[]",
          defaultValue: "DEFAULT_COUNTRIES (200)",
          description:
            "Supported countries for dial-code auto-detection and the searchable selector.",
        },
        {
          prop: "allowCountrySelect",
          type: "boolean",
          defaultValue: "true",
          description:
            "Enables or disables opening the searchable country selector popover on flag click.",
        },
        {
          prop: "showValidation",
          type: "boolean",
          defaultValue: "true",
          description:
            "Shows the emerald checkmark on the right once the number reaches valid length.",
        },
        {
          prop: "caretColor",
          type: "string",
          defaultValue: '"var(--theme-primary, #FF0084)"',
          description:
            "CSS color value for the input text cursor (defaults to the active theme primary color).",
        },
        {
          prop: "helperText",
          type: "string | false",
          defaultValue:
            '"Type your country code (e.g. +91) — the flag updates automatically."',
          description:
            "Helper line shown below the input; pass false to hide it.",
        },
        {
          prop: "invalidCodeMessage",
          type: "string",
          defaultValue: '"Invalid country code — pick a country."',
          description:
            "Error message displayed when an unrecognized country calling code is entered.",
        },
        {
          prop: "autoFocus",
          type: "boolean",
          defaultValue: "true",
          description:
            "Automatically focuses the input on mount and places the caret after the dial code.",
        },
        {
          prop: "size",
          type: '"sm" | "md" | "lg"',
          defaultValue: '"md"',
          description:
            "Controls the capsule height, horizontal padding, flag dimensions, and font size.",
        },
        {
          prop: "disabled",
          type: "boolean",
          defaultValue: "false",
          description: "Disables typing and country selection.",
        },
      ],
    },
  ],
};
