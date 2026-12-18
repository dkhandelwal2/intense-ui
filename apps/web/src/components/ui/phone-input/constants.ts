import type { FlagCountryCode } from "@/assets/svg";
import type { CountryOption, PhoneInputSize } from "./types";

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

export const PHONE_INPUT_SIZE_STYLES: Record<
  PhoneInputSize,
  PhoneInputSizeTokens
> = {
  sm: {
    wrapper: "max-w-[310px]",
    capsule: "h-11 gap-2.5 px-3.5",
    text: "text-sm",
    selectorButton: "gap-1",
    flagBox: "w-5 h-3.5",
    flagSvg: "w-5 h-3.5",
    outlineIcon: "w-4 h-4",
    chevron: "h-3 w-3",
    statusBox: "w-4 h-4",
    alertIcon: "h-3.5 w-3.5",
    checkIcon: "h-4 w-4",
    feedbackWrap: "mt-1.5 min-h-[18px]",
    feedbackText: "inset-x-2.5 text-[10px]",
  },
  md: {
    wrapper: "max-w-[360px]",
    capsule: "h-14 gap-3.5 px-5",
    text: "text-base",
    selectorButton: "gap-1.5",
    flagBox: "w-6 h-4",
    flagSvg: "w-6 h-4",
    outlineIcon: "w-[18px] h-[18px]",
    chevron: "h-3.5 w-3.5",
    statusBox: "w-5 h-5",
    alertIcon: "h-4 w-4",
    checkIcon: "h-4.5 w-4.5",
    feedbackWrap: "mt-2 min-h-[20px]",
    feedbackText: "inset-x-3 text-[11px]",
  },
  lg: {
    wrapper: "max-w-[420px]",
    capsule: "h-16 gap-4 px-6",
    text: "text-lg",
    selectorButton: "gap-2",
    flagBox: "w-7 h-[18px]",
    flagSvg: "w-7 h-[18px]",
    outlineIcon: "w-5 h-5",
    chevron: "h-4 w-4",
    statusBox: "w-6 h-6",
    alertIcon: "h-5 w-5",
    checkIcon: "h-5 w-5",
    feedbackWrap: "mt-2.5 min-h-[22px]",
    feedbackText: "inset-x-4 text-xs",
  },
};

type CountryTuple = readonly [
  code: FlagCountryCode,
  name: string,
  dialCode: string,
  groups?: readonly number[],
  maxDigits?: number,
  useParens?: boolean,
];

const COUNTRY_TUPLES: readonly CountryTuple[] = [
  ["US", "United States", "+1", [3, 3, 4], 10, true],
  ["IN", "India", "+91", [5, 5], 10],
  ["JP", "Japan", "+81", [2, 4, 4], 10],
  ["NG", "Nigeria", "+234", [3, 3, 4], 10],
  ["BR", "Brazil", "+55", [2, 5, 4], 11, true],
  ["GB", "United Kingdom", "+44", [4, 6], 10],
  ["DE", "Germany", "+49", [3, 4, 4], 11],
  ["FR", "France", "+33", [1, 2, 2, 2, 2], 9],
  ["AU", "Australia", "+61", [3, 3, 3], 9],
  ["CA", "Canada", "+1", [3, 3, 4], 10, true],
  ["AE", "United Arab Emirates", "+971", [2, 3, 4], 9],
  ["SG", "Singapore", "+65", [4, 4], 8],
  ["TR", "Turkey", "+90", [3, 3, 4], 10],
  ["ES", "Spain", "+34", [3, 3, 3], 9],
  ["IT", "Italy", "+39", [3, 3, 4], 10],
  ["CN", "China", "+86", [3, 4, 4], 11],
  ["KR", "South Korea", "+82", [2, 4, 4], 10],
  ["RU", "Russia", "+7", [3, 3, 4], 10],
  ["MX", "Mexico", "+52", [2, 4, 4], 10],
  ["ID", "Indonesia", "+62", [3, 4, 4], 11],
  ["PK", "Pakistan", "+92", [3, 7], 10],
  ["BD", "Bangladesh", "+880", [4, 6], 10],
  ["SA", "Saudi Arabia", "+966", [2, 3, 4], 9],
  ["NL", "Netherlands", "+31", [2, 3, 4], 9],
  ["SE", "Sweden", "+46", [2, 3, 4], 9],
  ["NO", "Norway", "+47", [3, 2, 3], 8],
  ["DK", "Denmark", "+45", [2, 2, 2, 2], 8],
  ["FI", "Finland", "+358", [2, 3, 4], 9],
  ["CH", "Switzerland", "+41", [2, 3, 4], 9],
  ["BE", "Belgium", "+32", [3, 3, 3], 9],
  ["AT", "Austria", "+43", [3, 3, 4], 10],
  ["PL", "Poland", "+48", [3, 3, 3], 9],
  ["PT", "Portugal", "+351", [3, 3, 3], 9],
  ["IE", "Ireland", "+353", [2, 3, 4], 9],
  ["GR", "Greece", "+30", [3, 3, 4], 10],
  ["UA", "Ukraine", "+380", [2, 3, 4], 9],
  ["ZA", "South Africa", "+27", [2, 3, 4], 9],
  ["EG", "Egypt", "+20", [3, 3, 4], 10],
  ["AR", "Argentina", "+54", [2, 4, 4], 10],
  ["CO", "Colombia", "+57", [3, 3, 4], 10],
  ["TH", "Thailand", "+66", [2, 3, 4], 9],
  ["VN", "Vietnam", "+84", [2, 3, 4], 9],
  ["PH", "Philippines", "+63", [3, 3, 4], 10],
  ["MY", "Malaysia", "+60", [2, 3, 4], 9],
  ["NZ", "New Zealand", "+64", [2, 3, 4], 9],
  ["IL", "Israel", "+972", [2, 3, 4], 9],
  ["AF", "Afghanistan", "+93", [2, 3, 4], 9],
  ["AL", "Albania", "+355", [2, 3, 4], 9],
  ["DZ", "Algeria", "+213", [3, 2, 2, 2], 9],
  ["AD", "Andorra", "+376", [3, 3], 6],
  ["AO", "Angola", "+244", [3, 3, 3], 9],
  ["AG", "Antigua & Barbuda", "+1268", [3, 4], 7],
  ["AM", "Armenia", "+374", [2, 3, 3], 8],
  ["AZ", "Azerbaijan", "+994", [2, 3, 2, 2], 9],
  ["BS", "Bahamas", "+1242", [3, 4], 7],
  ["BH", "Bahrain", "+973", [4, 4], 8],
  ["BB", "Barbados", "+1246", [3, 4], 7],
  ["BY", "Belarus", "+375", [2, 3, 2, 2], 9],
  ["BZ", "Belize", "+501", [3, 4], 7],
  ["BJ", "Benin", "+229", [2, 2, 2, 2], 8],
  ["BT", "Bhutan", "+975", [2, 3, 3], 8],
  ["BO", "Bolivia", "+591", [1, 3, 4], 8],
  ["BA", "Bosnia & Herzegovina", "+387", [2, 3, 3], 8],
  ["BW", "Botswana", "+267", [2, 3, 3], 8],
  ["BN", "Brunei", "+673", [3, 4], 7],
  ["BG", "Bulgaria", "+359", [2, 3, 4], 9],
  ["BF", "Burkina Faso", "+226", [2, 2, 2, 2], 8],
  ["BI", "Burundi", "+257", [2, 2, 2, 2], 8],
  ["KH", "Cambodia", "+855", [2, 3, 4], 9],
  ["CM", "Cameroon", "+237", [1, 2, 2, 2, 2], 9],
  ["CV", "Cape Verde", "+238", [3, 2, 2], 7],
  ["CF", "Central African Republic", "+236", [2, 2, 2, 2], 8],
  ["TD", "Chad", "+235", [2, 2, 2, 2], 8],
  ["CL", "Chile", "+56", [1, 4, 4], 9],
  ["KM", "Comoros", "+269", [3, 2, 2], 7],
  ["CG", "Congo", "+242", [2, 3, 4], 9],
  ["CD", "Congo (DRC)", "+243", [3, 3, 3], 9],
  ["CR", "Costa Rica", "+506", [4, 4], 8],
  ["CI", "Côte d'Ivoire", "+225", [2, 2, 2, 2, 2], 10],
  ["HR", "Croatia", "+385", [2, 3, 4], 9],
  ["CU", "Cuba", "+53", [1, 3, 4], 8],
  ["CY", "Cyprus", "+357", [2, 6], 8],
  ["CZ", "Czechia", "+420", [3, 3, 3], 9],
  ["DJ", "Djibouti", "+253", [2, 2, 2, 2], 8],
  ["DM", "Dominica", "+1767", [3, 4], 7],
  ["DO", "Dominican Republic", "+1809", [3, 4], 7],
  ["EC", "Ecuador", "+593", [2, 3, 4], 9],
  ["SV", "El Salvador", "+503", [4, 4], 8],
  ["GQ", "Equatorial Guinea", "+240", [3, 3, 3], 9],
  ["ER", "Eritrea", "+291", [1, 3, 3], 7],
  ["EE", "Estonia", "+372", [4, 4], 8],
  ["SZ", "Eswatini", "+268", [4, 4], 8],
  ["ET", "Ethiopia", "+251", [2, 3, 4], 9],
  ["FJ", "Fiji", "+679", [3, 4], 7],
  ["GA", "Gabon", "+241", [1, 2, 2, 2], 7],
  ["GM", "Gambia", "+220", [3, 4], 7],
  ["GE", "Georgia", "+995", [3, 2, 2, 2], 9],
  ["GH", "Ghana", "+233", [2, 3, 4], 9],
  ["GD", "Grenada", "+1473", [3, 4], 7],
  ["GT", "Guatemala", "+502", [4, 4], 8],
  ["GN", "Guinea", "+224", [3, 2, 2, 2], 9],
  ["GW", "Guinea-Bissau", "+245", [3, 4], 7],
  ["GY", "Guyana", "+592", [3, 4], 7],
  ["HT", "Haiti", "+509", [2, 2, 4], 8],
  ["HN", "Honduras", "+504", [4, 4], 8],
  ["HK", "Hong Kong", "+852", [4, 4], 8],
  ["HU", "Hungary", "+36", [2, 3, 4], 9],
  ["IS", "Iceland", "+354", [3, 4], 7],
  ["IR", "Iran", "+98", [3, 3, 4], 10],
  ["IQ", "Iraq", "+964", [3, 3, 4], 10],
  ["JM", "Jamaica", "+1876", [3, 4], 7],
  ["JO", "Jordan", "+962", [1, 4, 4], 9],
  ["KZ", "Kazakhstan", "+7", [3, 3, 4], 10],
  ["KE", "Kenya", "+254", [3, 6], 9],
  ["KI", "Kiribati", "+686", [5], 5],
  ["XK", "Kosovo", "+383", [2, 3, 3], 8],
  ["KW", "Kuwait", "+965", [4, 4], 8],
  ["KG", "Kyrgyzstan", "+996", [3, 3, 3], 9],
  ["LA", "Laos", "+856", [2, 2, 3, 3], 10],
  ["LV", "Latvia", "+371", [2, 3, 3], 8],
  ["LB", "Lebanon", "+961", [2, 3, 3], 8],
  ["LS", "Lesotho", "+266", [4, 4], 8],
  ["LR", "Liberia", "+231", [2, 3, 3], 8],
  ["LY", "Libya", "+218", [2, 3, 4], 9],
  ["LI", "Liechtenstein", "+423", [3, 2, 2], 7],
  ["LT", "Lithuania", "+370", [3, 5], 8],
  ["LU", "Luxembourg", "+352", [3, 3, 3], 9],
  ["MO", "Macau", "+853", [4, 4], 8],
  ["MG", "Madagascar", "+261", [2, 2, 3, 2], 9],
  ["MW", "Malawi", "+265", [3, 3, 3], 9],
  ["MV", "Maldives", "+960", [3, 4], 7],
  ["ML", "Mali", "+223", [2, 2, 2, 2], 8],
  ["MT", "Malta", "+356", [4, 4], 8],
  ["MH", "Marshall Islands", "+692", [3, 4], 7],
  ["MR", "Mauritania", "+222", [2, 2, 2, 2], 8],
  ["MU", "Mauritius", "+230", [4, 4], 8],
  ["FM", "Micronesia", "+691", [3, 4], 7],
  ["MD", "Moldova", "+373", [2, 3, 3], 8],
  ["MC", "Monaco", "+377", [2, 3, 3], 8],
  ["MN", "Mongolia", "+976", [4, 4], 8],
  ["ME", "Montenegro", "+382", [2, 3, 3], 8],
  ["MA", "Morocco", "+212", [3, 6], 9],
  ["MZ", "Mozambique", "+258", [2, 3, 4], 9],
  ["MM", "Myanmar", "+95", [2, 3, 4], 9],
  ["NA", "Namibia", "+264", [2, 3, 4], 9],
  ["NR", "Nauru", "+674", [3, 4], 7],
  ["NP", "Nepal", "+977", [3, 3, 4], 10],
  ["NI", "Nicaragua", "+505", [4, 4], 8],
  ["NE", "Niger", "+227", [2, 2, 2, 2], 8],
  ["KP", "North Korea", "+850", [3, 3, 4], 10],
  ["MK", "North Macedonia", "+389", [2, 3, 3], 8],
  ["OM", "Oman", "+968", [4, 4], 8],
  ["PW", "Palau", "+680", [3, 4], 7],
  ["PS", "Palestine", "+970", [3, 3, 3], 9],
  ["PA", "Panama", "+507", [4, 4], 8],
  ["PG", "Papua New Guinea", "+675", [3, 4], 7],
  ["PY", "Paraguay", "+595", [3, 3, 3], 9],
  ["PE", "Peru", "+51", [3, 3, 3], 9],
  ["PR", "Puerto Rico", "+1787", [3, 4], 7],
  ["QA", "Qatar", "+974", [4, 4], 8],
  ["RO", "Romania", "+40", [3, 3, 3], 9],
  ["RW", "Rwanda", "+250", [3, 3, 3], 9],
  ["KN", "Saint Kitts & Nevis", "+1869", [3, 4], 7],
  ["LC", "Saint Lucia", "+1758", [3, 4], 7],
  ["VC", "Saint Vincent & Grenadines", "+1784", [3, 4], 7],
  ["WS", "Samoa", "+685", [5], 5],
  ["SM", "San Marino", "+378", [4, 4], 8],
  ["ST", "Sao Tome & Principe", "+239", [3, 4], 7],
  ["SN", "Senegal", "+221", [2, 3, 2, 2], 9],
  ["RS", "Serbia", "+381", [2, 3, 4], 9],
  ["SC", "Seychelles", "+248", [1, 3, 3], 7],
  ["SL", "Sierra Leone", "+232", [2, 6], 8],
  ["SK", "Slovakia", "+421", [3, 3, 3], 9],
  ["SI", "Slovenia", "+386", [2, 3, 3], 8],
  ["SB", "Solomon Islands", "+677", [5], 5],
  ["SO", "Somalia", "+252", [2, 3, 3], 8],
  ["SS", "South Sudan", "+211", [3, 3, 3], 9],
  ["LK", "Sri Lanka", "+94", [2, 3, 4], 9],
  ["SD", "Sudan", "+249", [2, 3, 4], 9],
  ["SR", "Suriname", "+597", [3, 4], 7],
  ["SY", "Syria", "+963", [3, 3, 3], 9],
  ["TW", "Taiwan", "+886", [3, 3, 3], 9],
  ["TJ", "Tajikistan", "+992", [2, 3, 4], 9],
  ["TZ", "Tanzania", "+255", [3, 3, 3], 9],
  ["TL", "Timor-Leste", "+670", [4, 4], 8],
  ["TG", "Togo", "+228", [2, 2, 2, 2], 8],
  ["TO", "Tonga", "+676", [5], 5],
  ["TT", "Trinidad & Tobago", "+1868", [3, 4], 7],
  ["TN", "Tunisia", "+216", [2, 3, 3], 8],
  ["TM", "Turkmenistan", "+993", [2, 6], 8],
  ["TV", "Tuvalu", "+688", [5], 5],
  ["UG", "Uganda", "+256", [3, 6], 9],
  ["UY", "Uruguay", "+598", [1, 3, 4], 8],
  ["UZ", "Uzbekistan", "+998", [2, 3, 2, 2], 9],
  ["VU", "Vanuatu", "+678", [5], 5],
  ["VA", "Vatican City", "+379", [3, 3, 4], 10],
  ["VE", "Venezuela", "+58", [3, 3, 4], 10],
  ["YE", "Yemen", "+967", [3, 3, 3], 9],
  ["ZM", "Zambia", "+260", [2, 3, 4], 9],
  ["ZW", "Zimbabwe", "+263", [2, 3, 4], 9],
];

export const DEFAULT_COUNTRIES: readonly CountryOption[] = COUNTRY_TUPLES.map(
  ([code, name, dialCode, groups = [3, 3, 4], maxDigits = 9, useParens]) => ({
    code,
    name,
    dialCode,
    groups,
    maxDigits,
    ...(useParens ? { useParens: true } : {}),
  })
).sort((a, b) => a.name.localeCompare(b.name, "en"));

export function findCountryByCode(
  code: FlagCountryCode,
  countries: readonly CountryOption[] = DEFAULT_COUNTRIES
): CountryOption {
  return countries.find((c) => c.code === code) ?? countries[0];
}

export function detectCountryFromInput(
  raw: string,
  countries: readonly CountryOption[],
  fallback: CountryOption
): { country: CountryOption; matchedDial: string; nationalDigits: string } | null {
  const trimmed = raw.trim();
  if (!trimmed.startsWith("+")) return null;

  const digitsAfterPlus = trimmed.slice(1).replace(/\D/g, "");
  // Sort longest dial code first so +234 matches before +2, +971 before +97, etc.
  const sorted = [...countries].sort(
    (a, b) => b.dialCode.length - a.dialCode.length
  );

  for (const country of sorted) {
    const codeDigits = country.dialCode.slice(1);
    if (digitsAfterPlus.startsWith(codeDigits)) {
      const resolved =
        country.dialCode === fallback.dialCode ? fallback : country;
      return {
        country: resolved,
        matchedDial: resolved.dialCode,
        nationalDigits: digitsAfterPlus.slice(codeDigits.length),
      };
    }
  }

  return null;
}

export function formatNationalDigits(
  digits: string,
  country: CountryOption
): string {
  const clean = digits.replace(/\D/g, "").slice(0, country.maxDigits);
  if (!clean) return "";

  const parts: string[] = [];
  let cursor = 0;

  for (let i = 0; i < country.groups.length && cursor < clean.length; i += 1) {
    const size = country.groups[i];
    const chunk = clean.slice(cursor, cursor + size);
    cursor += size;

    if (i === 0 && country.useParens) {
      parts.push(
        chunk.length === size && cursor < clean.length ? `(${chunk})` : `(${chunk}`
      );
    } else {
      parts.push(chunk);
    }
  }

  if (country.useParens && parts.length >= 2) {
    const [first, second, ...rest] = parts;
    return rest.length > 0
      ? `${first} ${second}-${rest.join("-")}`
      : `${first} ${second}`;
  }

  return parts.join(" ");
}
