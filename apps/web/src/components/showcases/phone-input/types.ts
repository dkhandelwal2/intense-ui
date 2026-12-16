import type { FlagCountryCode } from "@/assets/svg";

export interface PhoneInputCustomProps {
  defaultCountry: FlagCountryCode;
  caretColor: string;
  allowCountrySelect: boolean;
  showValidation: boolean;
  disabled: boolean;
}

export const DEFAULT_PHONE_INPUT_PROPS: PhoneInputCustomProps = {
  defaultCountry: "US",
  caretColor: "var(--theme-primary, #FF0084)",
  allowCountrySelect: true,
  showValidation: true,
  disabled: false,
};
