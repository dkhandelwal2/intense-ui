import type { FlagCountryCode } from "@/assets/svg";
import type { PhoneInputSize } from "@/components/ui/phone-input";

export interface PhoneInputCustomProps {
  defaultCountry: FlagCountryCode;
  size: PhoneInputSize;
  caretColor: string;
  allowCountrySelect: boolean;
  showValidation: boolean;
  disabled: boolean;
}

export const DEFAULT_PHONE_INPUT_PROPS: PhoneInputCustomProps = {
  defaultCountry: "US",
  size: "md",
  caretColor: "var(--theme-primary, #FF0084)",
  allowCountrySelect: true,
  showValidation: true,
  disabled: false,
};
