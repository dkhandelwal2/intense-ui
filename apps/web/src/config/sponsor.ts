import {
  Currency,
  BillingCycle,
  CurrencyConfig,
  SponsorTier,
  SponsorLogoSlot,
} from "@/components/sponsor/sponsor-types";

export const CURRENCY_CONFIGS: Record<Currency, CurrencyConfig> = {
  USD: {
    code: "USD",
    symbol: "$",
    label: "US Dollar",
    flag: "🇺🇸",
    formatPrefix: true,
  },
  INR: {
    code: "INR",
    symbol: "₹",
    label: "Indian Rupee",
    flag: "🇮🇳",
    formatPrefix: true,
  },
  EUR: {
    code: "EUR",
    symbol: "€",
    label: "Euro",
    flag: "🇪🇺",
    formatPrefix: true,
  },
  GBP: {
    code: "GBP",
    symbol: "£",
    label: "British Pound",
    flag: "🇬🇧",
    formatPrefix: true,
  },
  CAD: {
    code: "CAD",
    symbol: "CA$",
    label: "Canadian Dollar",
    flag: "🇨🇦",
    formatPrefix: true,
  },
  AUD: {
    code: "AUD",
    symbol: "A$",
    label: "Australian Dollar",
    flag: "🇦🇺",
    formatPrefix: true,
  },
  SGD: {
    code: "SGD",
    symbol: "S$",
    label: "Singapore Dollar",
    flag: "🇸🇬",
    formatPrefix: true,
  },
  AED: {
    code: "AED",
    symbol: "AED ",
    label: "UAE Dirham",
    flag: "🇦🇪",
    formatPrefix: true,
  },
  JPY: {
    code: "JPY",
    symbol: "¥",
    label: "Japanese Yen",
    flag: "🇯🇵",
    formatPrefix: true,
  },
} as const;

/**
 * Emergency offline fallback rates used ONLY if the client is completely offline
 * or if the live ExchangeRate-API endpoint fails to respond.
 */
export const OFFLINE_FALLBACK_RATES: Record<Currency, number> = {
  USD: 1,
  INR: 87.15,
  EUR: 0.95,
  GBP: 0.79,
  CAD: 1.4,
  AUD: 1.55,
  SGD: 1.35,
  AED: 3.67,
  JPY: 155.0,
};

export const DEFAULT_CURRENCY: Currency = "USD";
export const YEARLY_DISCOUNT_PERCENT = 20;

/**
 * Dynamic Exchange Rate API Configuration (ExchangeRate-API)
 * Free endpoint: https://www.exchangerate-api.com/docs/free
 * Can be overridden via NEXT_PUBLIC_EXCHANGE_RATE_API_URL in .env.local / Vercel
 */
export const FREE_EXCHANGE_RATE_API =
  process.env.NEXT_PUBLIC_EXCHANGE_RATE_API_URL ||
  "https://open.er-api.com/v6/latest/USD";

export const CACHE_KEY = "intense_ui_exchange_rates_usd";
export const EXCHANGE_RATES_CACHE_KEY = CACHE_KEY;
export const EXCHANGE_RATES_CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour client cache

export const EXCHANGE_RATE_CONFIG = {
  apiUrl: FREE_EXCHANGE_RATE_API,
  cacheKey: CACHE_KEY,
  cacheTtlMs: EXCHANGE_RATES_CACHE_TTL_MS,
} as const;

export const SUPPORTED_CURRENCIES: readonly Currency[] = [
  "USD",
  "INR",
  "EUR",
  "GBP",
  "CAD",
  "AUD",
  "SGD",
  "AED",
  "JPY",
] as const;

function formatCurrencyAmount(amount: number): string {
  if (Number.isInteger(amount)) {
    return amount.toLocaleString();
  }
  const rounded = Math.round((amount + Number.EPSILON) * 100) / 100;
  if (Number.isInteger(rounded)) {
    return rounded.toLocaleString();
  }
  return rounded.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/**
 * Calculates localized price, savings amount, and annual breakdown.
 */
export function calculateTierPrice(
  monthlyPriceUSD: number,
  currency: Currency,
  billingCycle: BillingCycle,
  rates?: Partial<Record<Currency, number>>
): {
  readonly displayPrice: string;
  readonly periodLabel: string;
  readonly totalBilledAnnually?: string;
  readonly savingsLabel?: string;
  readonly saveAmountBadge?: string;
  readonly rawMonthlyAmount: number;
} {
  const config = CURRENCY_CONFIGS[currency];
  const rate = rates?.[currency] ?? OFFLINE_FALLBACK_RATES[currency];

  if (billingCycle === "monthly") {
    const amount = Math.round((monthlyPriceUSD * rate + Number.EPSILON) * 100) / 100;
    return {
      displayPrice: `${config.symbol}${formatCurrencyAmount(amount)}`,
      periodLabel: "mo",
      rawMonthlyAmount: amount,
    };
  }

  // Yearly: 20% discount on monthly effective rate
  const discountedMonthly = monthlyPriceUSD * (1 - YEARLY_DISCOUNT_PERCENT / 100);
  const effectiveMonthlyAmount = Math.round((discountedMonthly * rate + Number.EPSILON) * 100) / 100;
  const annualTotal = Math.round((monthlyPriceUSD * 12 * (1 - YEARLY_DISCOUNT_PERCENT / 100) * rate + Number.EPSILON) * 100) / 100;
  const regularAnnualTotal = Math.round((monthlyPriceUSD * 12 * rate + Number.EPSILON) * 100) / 100;
  const savings = Math.round((regularAnnualTotal - annualTotal + Number.EPSILON) * 100) / 100;

  return {
    displayPrice: `${config.symbol}${formatCurrencyAmount(effectiveMonthlyAmount)}`,
    periodLabel: "mo",
    totalBilledAnnually: `Billed annually at ${config.symbol}${formatCurrencyAmount(annualTotal)}/yr`,
    savingsLabel: `Save ${config.symbol}${formatCurrencyAmount(savings)} (20% off)`,
    saveAmountBadge: `Save ${config.symbol}${formatCurrencyAmount(savings)}/yr`,
    rawMonthlyAmount: effectiveMonthlyAmount,
  };
}

export const SPONSOR_STATS_CONFIG = {
  // Specific actual metrics from Vercel Analytics (or configurable via env)
  monthlyVisitors: process.env.NEXT_PUBLIC_MONTHLY_VISITORS || "1,240",
  monthlyPageviews: process.env.NEXT_PUBLIC_MONTHLY_PAGEVIEWS || "4,850",
} as const;

export const SPONSOR_TIERS: readonly SponsorTier[] = [
  {
    id: "community",
    name: "Community Backer",
    category: "community",
    categoryLabel: "Individual & Indie",
    monthlyPriceUSD: 99,
    yearlyDiscountPercent: YEARLY_DISCOUNT_PERCENT,
    iconName: "coffee",
    description: "Support independent open-source craft, fluid spring physics, and zero-bloat UI.",
    benefits: [
      "Logo in the README",
      "Listed on the sponsors page with a link",
      "Name in the release notes",
    ],
    hasLogoPlacement: true,
    logoPlacementDetails: "GitHub README + Sponsors Page Link + Release Notes",
    badge: "Open Source",
  },
  {
    id: "silver",
    name: "Silver Startup Sponsor",
    category: "silver",
    categoryLabel: "Startups & Dev Tools",
    monthlyPriceUSD: 199,
    yearlyDiscountPercent: YEARLY_DISCOUNT_PERCENT,
    iconName: "star",
    description: "Targeted brand visibility across our interactive component documentation.",
    benefits: [
      "Logo on the sponsors page",
      "Logo on the home page",
      "Logo on docs",
      "Larger logo in the README",
      "Shoutout on X",
      "Your issues and requests get answered first",
    ],
    hasLogoPlacement: true,
    logoPlacementDetails: "Sponsors Page + Home Page + Docs + Larger README Logo",
    badge: "Most Popular",
  },
  {
    id: "gold",
    name: "Title / Gold Partner",
    category: "gold",
    categoryLabel: "Enterprise & Platforms",
    monthlyPriceUSD: 299,
    yearlyDiscountPercent: YEARLY_DISCOUNT_PERCENT,
    iconName: "crown",
    description: "Prime headline visibility across the entire Intense UI ecosystem for market leaders.",
    benefits: [
      "Largest logo on the sponsors page",
      "Largest logo on the home page and README",
      "Logo on docs",
      "Shoutout on X and LinkedIn",
      "Follow on X",
      "Direct line for feedback and requests",
      "Your top feature request gets built first",
    ],
    hasLogoPlacement: true,
    logoPlacementDetails: "Sponsors Page + Home Page + Docs + README (Largest Logo)",
    highlight: true,
    badge: "Maximum Visibility",
  },
] as const;

export const SPONSOR_LOGO_SLOTS: readonly SponsorLogoSlot[] = [
  {
    id: "title-slot-1",
    tier: "gold",
    isPlaceholder: true,
    placementLocation: "Homepage Hero & Header",
    tagline: "Prime placement visible to thousands of developers daily",
  },
  {
    id: "title-slot-2",
    tier: "gold",
    isPlaceholder: true,
    placementLocation: "Homepage Footer & Docs Header",
    tagline: "High-contrast brand card with direct do-follow link",
  },
  {
    id: "silver-slot-1",
    tier: "silver",
    isPlaceholder: true,
    placementLocation: "Documentation Sidebar",
    tagline: "Seen on every component page & docs guide",
  },
  {
    id: "silver-slot-2",
    tier: "silver",
    isPlaceholder: true,
    placementLocation: "Documentation Footer",
    tagline: "Persistent footer sponsor badge across all docs",
  },
  {
    id: "silver-slot-3",
    tier: "silver",
    isPlaceholder: true,
    placementLocation: "GitHub README Sponsors Wall",
    tagline: "Linked logo in the official GitHub repository",
  },
  {
    id: "silver-slot-4",
    tier: "silver",
    isPlaceholder: true,
    placementLocation: "Release Notes & Changelog",
    tagline: "Featured in component update announcements",
  },
] as const;

/**
 * Returns available placeholder slots for a given tier.
 */
export function getAvailableSlotsCount(tier: "gold" | "silver"): number {
  return SPONSOR_LOGO_SLOTS.filter(
    (slot) => slot.tier === tier && slot.isPlaceholder
  ).length;
}

export const SPONSOR_FAQS = [
  {
    question: "How does payment processing work with Dodo Payments?",
    answer:
      "All sponsorship payments are securely handled by Dodo Payments as our official Merchant of Record (MoR). Dodo supports Indian payment methods (UPI, domestic debit/credit cards, NetBanking) as well as global payment methods (international cards, Apple Pay, Google Pay). Dodo automatically generates GST/VAT-compliant receipts and invoices.",
  },
  {
    question: "What is your refund & cancellation policy?",
    answer:
      "Sponsorships offer complete flexibility to cancel anytime before your next renewal cycle with a single click from your receipt email or customer billing portal. Active logo placements and backlink perks are honored through the full duration of your active billing period.",
  },
  {
    question: "How do I submit my company logo and link after sponsoring?",
    answer:
      "Upon successful checkout through Dodo Payments, you will receive an automated confirmation email with a direct link to submit your SVG/PNG logo, brand title, and target URL. Our team will verify and place your logo within 24 hours.",
  },
  {
    question: "Can I pay in INR via UPI or Indian cards?",
    answer:
      "Yes! Simply select 'Indian Rupee (₹)' in the currency dropdown above. At checkout, Dodo Payments will present UPI (Google Pay, PhonePe, Paytm, BHIM) along with RuPay and Indian cards with zero international conversion fees.",
  },
  {
    question: "Can I receive a business invoice for company tax deductions?",
    answer:
      "Yes. Dodo Payments acts as a compliant Merchant of Record in 190+ countries, automatically providing compliant invoices with your company's tax ID (GSTIN, VAT ID, or EIN) ready for your accounting department.",
  },
] as const;

/**
 * Dodo Payments Gateway Configuration
 * Products can be created in the Dodo Payments dashboard (https://app.dodopayments.com).
 * Supports both test and live environments.
 */
export const DODO_CONFIG = {
  checkoutBaseUrl:
    process.env.NEXT_PUBLIC_DODO_CHECKOUT_URL ||
    "https://checkout.dodopayments.com/buy",
  productIds: {
    community: {
      monthly: process.env.NEXT_PUBLIC_DODO_COMMUNITY_MONTHLY || "pdt_community_mo",
      yearly: process.env.NEXT_PUBLIC_DODO_COMMUNITY_YEARLY || "pdt_community_yr",
    },
    silver: {
      monthly: process.env.NEXT_PUBLIC_DODO_SILVER_MONTHLY || "pdt_silver_mo",
      yearly: process.env.NEXT_PUBLIC_DODO_SILVER_YEARLY || "pdt_silver_yr",
    },
    gold: {
      monthly: process.env.NEXT_PUBLIC_DODO_GOLD_MONTHLY || "pdt_gold_mo",
      yearly: process.env.NEXT_PUBLIC_DODO_GOLD_YEARLY || "pdt_gold_yr",
    },
  },
} as const;

/**
 * Returns the direct payment gateway checkout URL for a tier on Dodo Payments.
 * Routes directly to the payment gateway with currency & cadence.
 */
export function getTierCheckoutUrl(
  tier: SponsorTier,
  currency: Currency,
  billingCycle: BillingCycle
): string {
  const tierKey = tier.id as keyof typeof DODO_CONFIG.productIds;
  const products = DODO_CONFIG.productIds[tierKey];
  const productId = products ? products[billingCycle] : `pdt_${tier.id}_${billingCycle}`;

  // Routes directly to the Dodo Payments gateway checkout session
  return `${DODO_CONFIG.checkoutBaseUrl}/${productId}?currency=${currency}&billing=${billingCycle}`;
}
