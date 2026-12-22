import type React from "react";
import type { FlagCountryCode } from "@/assets/svg";

export type PhoneInputSize = "sm" | "md" | "lg";

export interface CountryOption {
  readonly code: FlagCountryCode;
  readonly name: string;
  readonly dialCode: string;
  readonly groups: readonly number[];
  readonly maxDigits: number;
  readonly useParens?: boolean;
}

export interface PhoneInputChangeResult {
  readonly formatted: string;
  readonly e164: string;
  readonly country: CountryOption;
  readonly isValid: boolean;
}

export interface PhoneInputProps {
  /** Initial or default country ISO code (default "US"). */
  readonly defaultCountry?: FlagCountryCode;
  /** Controlled or initial raw/formatted phone value. */
  readonly defaultValue?: string;
  /** Callback fired on every change with formatted value, E.164 value, country, and validity. */
  readonly onChange?: (result: PhoneInputChangeResult) => void;
  /** Placeholder text when empty (default "Phone number"). */
  readonly placeholder?: string;
  /** Custom list of countries supported for dial-code detection & dropdown selection. */
  readonly countries?: readonly CountryOption[];
  /** Enables or disables the searchable country dropdown on flag click (default true). */
  readonly allowCountrySelect?: boolean;
  /** Shows the emerald checkmark when the phone number reaches valid length (default true). */
  readonly showValidation?: boolean;
  /** Optional helper text shown below the input; pass false to hide. */
  readonly helperText?: string | false;
  /** Error message shown when an unrecognized country code is entered. */
  readonly invalidCodeMessage?: string;
  /** Automatically focuses the phone input on mount (default true). */
  readonly autoFocus?: boolean;
  /** Automatically blurs the input (closing the mobile keyboard) once the number reaches valid length (default true). */
  readonly blurOnValid?: boolean;
  /** Caret/cursor color CSS value (default "var(--theme-primary, #FF0084)"). */
  readonly caretColor?: string;
  /** Disables the input and country selector. */
  readonly disabled?: boolean;
  /** Visual size variant of the phone input (default "md"). */
  readonly size?: PhoneInputSize;
  /** Additional Tailwind CSS classes applied to the outer capsule. */
  readonly className?: string;
}

export interface PhoneInputSizeTokens {
  readonly wrapper: string;
  readonly capsule: string;
  readonly text: string;
  readonly selectorButton: string;
  readonly flagBox: string;
  readonly flagSvg: string;
  readonly outlineIcon: string;
  readonly chevron: string;
  readonly statusBox: string;
  readonly alertIcon: string;
  readonly checkIcon: string;
  readonly feedbackWrap: string;
  readonly feedbackText: string;
}

export type CountryTuple = readonly [
  code: FlagCountryCode,
  name: string,
  dialCode: string,
  groups?: readonly number[],
  maxDigits?: number,
  useParens?: boolean,
];

export interface CountryOptionRowProps {
  readonly country: CountryOption;
  readonly isActive: boolean;
  readonly isHighlighted: boolean;
  readonly highlightRegex: RegExp | null;
  readonly onHover: (code: string) => void;
  readonly onSelect: (country: CountryOption) => void;
  readonly registerRef: (code: string, el: HTMLButtonElement | null) => void;
}

export interface CountryGroup {
  readonly letter: string;
  readonly items: CountryOption[];
}

export interface CountryListProps {
  readonly listRef: React.RefObject<HTMLDivElement | null>;
  readonly grouped: readonly CountryGroup[];
  readonly selectedCode: string;
  readonly hoveredCode: string | null;
  readonly query: string;
  readonly onHover: (code: string) => void;
  readonly onMouseLeave: () => void;
  readonly onSelect: (country: CountryOption) => void;
  readonly registerRef: (code: string, el: HTMLButtonElement | null) => void;
}

export interface CountrySelectorProps {
  readonly countries: readonly CountryOption[];
  readonly selected: CountryOption;
  readonly onSelect: (country: CountryOption) => void;
  readonly hideFlag?: boolean;
  readonly isInvalid?: boolean;
  readonly allowSelect?: boolean;
  readonly disabled?: boolean;
  readonly size?: PhoneInputSize;
}

export interface VisualViewportRect {
  readonly height: number;
  readonly offsetTop: number;
}

export interface CountrySheetProps {
  readonly open: boolean;
  readonly countries: readonly CountryOption[];
  readonly selectedCode: string;
  readonly hideFlag: boolean;
  readonly shouldReduceMotion: boolean;
  readonly wrapRef: React.RefObject<HTMLDivElement | null>;
  readonly onClose: () => void;
  readonly onSelect: (country: CountryOption) => void;
}

export interface CountrySheetContentProps extends Omit<CountrySheetProps, "open"> {
  readonly openSession: number;
}

export interface UsePhoneInputOptions {
  readonly defaultCountry: string;
  readonly defaultValue: string;
  readonly countries: readonly CountryOption[];
  readonly autoFocus: boolean;
  readonly blurOnValid: boolean;
  readonly disabled: boolean;
  readonly onChange?: (result: PhoneInputChangeResult) => void;
}
