export type Currency =
  | "USD"
  | "INR"
  | "EUR"
  | "GBP"
  | "CAD"
  | "AUD"
  | "SGD"
  | "AED"
  | "JPY";

export type BillingCycle = "monthly" | "yearly";

export interface CurrencyConfig {
  readonly code: Currency;
  readonly symbol: string;
  readonly label: string;
  readonly flag: string;
  readonly formatPrefix: boolean;
}

export type SponsorCategory = "community" | "silver" | "gold";

export interface SponsorTier {
  readonly id: string;
  readonly name: string;
  readonly category: SponsorCategory;
  readonly categoryLabel: string;
  readonly monthlyPriceUSD: number;
  readonly yearlyDiscountPercent: number;
  readonly iconName: "coffee" | "star" | "crown";
  readonly description: string;
  readonly benefits: readonly string[];
  readonly hasLogoPlacement: boolean;
  readonly logoPlacementDetails?: string;
  readonly highlight?: boolean;
  readonly badge?: string;
  readonly dodoPaymentLinks?: {
    readonly monthly?: string;
    readonly yearly?: string;
  };
}

export interface SponsorLogoSlot {
  readonly id: string;
  readonly tier: "gold" | "silver";
  readonly name?: string;
  readonly logoUrl?: string;
  readonly websiteUrl?: string;
  readonly tagline?: string;
  readonly isPlaceholder: boolean;
  readonly placementLocation: string;
}
