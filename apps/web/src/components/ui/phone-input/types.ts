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
