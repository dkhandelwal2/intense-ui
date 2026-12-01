"use client";

import {
  Coffee,
  Star,
  Crown,
  Check,
  ArrowRight,
  Sparkles,
  Layers,
} from "lucide-react";
import {
  Currency,
  BillingCycle,
  SponsorCategory,
  SponsorTier,
} from "@/components/sponsor/sponsor-types";
import { calculateTierPrice, getTierCheckoutUrl } from "@/config/sponsor";
import { getSponsorBrandLogo } from "@/assets/icons";
import { AnimatedPrice } from "@/components/sponsor/animated-price";
import {
  SponsorPodiumColumn,
  PodiumRank,
} from "@/components/sponsor/sponsor-podium-column";

interface SponsorTierCardProps {
  readonly tier: SponsorTier;
  readonly currency: Currency;
  readonly billingCycle: BillingCycle;
  readonly previewBrand?: string;
  readonly rates?: Partial<Record<Currency, number>>;
}

interface TierPodiumMeta {
  readonly rank: PodiumRank;
  readonly eyebrow: string;
  readonly iconBoxClass: string;
  readonly emblemClass: string;
  readonly checkClass: string;
  readonly previewAccentClass: string;
  readonly ctaClass: string;
  readonly ctaLabel: string;
}

const TIER_ICONS = {
  coffee: Coffee,
  star: Star,
  crown: Crown,
} as const;

const TIER_META: Record<SponsorCategory, TierPodiumMeta> = {
  gold: {
    rank: 1,
    eyebrow: "01 / GOLD • MAXIMUM VISIBILITY",
    iconBoxClass:
      "bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30",
    emblemClass: "bg-amber-500 text-zinc-950",
    checkClass: "text-amber-500 dark:text-amber-400",
    previewAccentClass:
      "border-amber-500/35 bg-amber-500/[0.08] text-amber-600 dark:text-amber-400",
    ctaClass:
      "bg-amber-500 text-zinc-950 hover:bg-amber-400 shadow-lg shadow-amber-500/25",
    ctaLabel: "Claim Title / Gold",
  },
  silver: {
    rank: 2,
    eyebrow: "02 / SILVER • MOST POPULAR",
    iconBoxClass:
      "bg-zinc-200/80 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 border border-zinc-300/80 dark:border-zinc-700",
    emblemClass:
      "bg-zinc-900 dark:bg-white text-white dark:text-zinc-950",
    checkClass: "text-zinc-500 dark:text-zinc-300",
    previewAccentClass:
      "border-zinc-300 dark:border-white/15 bg-zinc-100/80 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-200",
    ctaClass:
      "bg-zinc-100 hover:bg-zinc-200 text-zinc-900 border border-zinc-300 dark:bg-zinc-100 dark:hover:bg-white dark:text-zinc-950 dark:border-transparent shadow-xs",
    ctaLabel: "Sponsor Silver Tier",
  },
  community: {
    rank: 3,
    eyebrow: "03 / BRONZE • OPEN SOURCE",
    iconBoxClass:
      "bg-[#c4783c]/12 text-[#c4783c] dark:text-[#d98b50] border border-[#c4783c]/25",
    emblemClass:
      "bg-[#c4783c]/20 border border-[#c4783c]/40 text-[#c4783c] dark:text-[#d98b50]",
    checkClass: "text-[#c4783c] dark:text-[#d98b50]",
    previewAccentClass:
      "border-[#c4783c]/30 bg-[#c4783c]/[0.06] text-[#9c5823] dark:text-[#d98b50]",
    ctaClass:
      "bg-[#c4783c]/12 hover:bg-[#c4783c] text-[#8f4c1c] hover:text-white border border-[#c4783c]/35 dark:bg-[#d98b50]/12 dark:hover:bg-[#d98b50] dark:text-[#e6a470] dark:hover:text-zinc-950 dark:border-[#d98b50]/35",
    ctaLabel: "Become a Backer",
  },
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "IU";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function SponsorTierCard({
  tier,
  currency,
  billingCycle,
  previewBrand = "",
  rates,
}: SponsorTierCardProps) {
  const Icon = TIER_ICONS[tier.iconName] || Star;
  const meta = TIER_META[tier.category];
  const pricing = calculateTierPrice(
    tier.monthlyPriceUSD,
    currency,
    billingCycle,
    rates
  );
  const checkoutUrl = getTierCheckoutUrl(tier, currency, billingCycle);
  const trimmedBrand = previewBrand.trim();
  const hasBrandPreview = trimmedBrand.length > 0;
  const brandLogo = getSponsorBrandLogo(trimmedBrand, "w-4 h-4 shrink-0");
  const initials = getInitials(trimmedBrand);

  return (
    <SponsorPodiumColumn rank={meta.rank}>
      <div className="space-y-4">
        {/* Top Row: Architectural Rank + Emblem */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={`text-[10px] font-mono font-bold tracking-[0.16em] uppercase inline-flex items-center gap-1.5 ${tier.highlight
                ? "text-amber-600 dark:text-amber-400"
                : "text-zinc-500 dark:text-zinc-400"
              }`}
          >
            {tier.highlight && <Sparkles className="w-3 h-3 shrink-0" />}
            <span>{meta.eyebrow}</span>
          </span>

          <div
            className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 scale-100 motion-safe:transition-transform motion-safe:group-hover/podium:scale-105 ${meta.iconBoxClass}`}
          >
            <Icon className="w-4 h-4" />
          </div>
        </div>

        {/* Tier Title & Dynamic Price */}
        <div>
          <h3 className="text-lg sm:text-xl font-black text-zinc-950 dark:text-white tracking-tight">
            {tier.name}
          </h3>

          <div className="flex items-baseline gap-1.5 mt-2 flex-wrap">
            <AnimatedPrice
              value={pricing.displayPrice}
              className="text-3xl sm:text-4xl font-black text-zinc-950 dark:text-white tracking-tight"
            />
            <span className="text-xs font-mono text-zinc-500">
              /{pricing.periodLabel}
            </span>
            {billingCycle === "yearly" && pricing.saveAmountBadge && (
              <span className="ml-1 px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-[10px] font-mono font-bold">
                {pricing.saveAmountBadge}
              </span>
            )}
          </div>

          {billingCycle === "yearly" && pricing.totalBilledAnnually ? (
            <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mt-1">
              {pricing.totalBilledAnnually}
            </p>
          ) : (
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed">
              {tier.description}
            </p>
          )}
        </div>

        {/* Live Brand Preview / Placement Slot (Solid 1px Hairline Plate) */}
        <div
          className={`p-3 rounded-xl border transition-colors ${hasBrandPreview
              ? meta.previewAccentClass
              : "border-zinc-200/80 dark:border-white/[0.08] bg-zinc-100/70 dark:bg-white/[0.03]"
            }`}
        >
          {hasBrandPreview ? (
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`h-7 w-7 rounded-lg text-[10px] font-mono font-black flex items-center justify-center shrink-0 ${brandLogo
                      ? "bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-white/15 shadow-xs"
                      : meta.emblemClass
                    }`}
                >
                  {brandLogo ?? initials}
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-zinc-950 dark:text-white truncate">
                    {trimmedBrand}
                  </div>
                  <div className="text-[10px] font-mono opacity-80 truncate">
                    {tier.hasLogoPlacement
                      ? tier.logoPlacementDetails
                      : "Sponsors Directory & Backer Badge"}
                  </div>
                </div>
              </div>
              <span className="text-[9px] font-mono font-bold uppercase tracking-wider shrink-0">
                LIVE
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-[11px]">
              <Layers className={`w-3.5 h-3.5 shrink-0 ${meta.checkClass}`} />
              <span className="font-mono text-zinc-600 dark:text-zinc-300 truncate">
                {tier.hasLogoPlacement
                  ? tier.logoPlacementDetails
                  : "Directory Crest • GitHub Badge • Discord Role"}
              </span>
            </div>
          )}
        </div>

        {/* Concise Hairline Benefits */}
        <ul className="space-y-2 pt-3 border-t border-zinc-200/70 dark:border-white/[0.08] text-xs text-zinc-600 dark:text-zinc-300">
          {tier.benefits.map((benefit, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <Check className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${meta.checkClass}`} />
              <span className="leading-snug">{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Primary Dodo Checkout CTA */}
      <a
        href={checkoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold text-center transition-all cursor-pointer inline-flex items-center justify-center gap-2 group/btn ${meta.ctaClass}`}
      >
        <span>
          {hasBrandPreview ? `${meta.ctaLabel} (${trimmedBrand})` : meta.ctaLabel}
        </span>
        <ArrowRight className="w-3.5 h-3.5 translate-x-0 motion-safe:transition-transform motion-safe:group-hover/btn:translate-x-0.5" />
      </a>
    </SponsorPodiumColumn>
  );
}
