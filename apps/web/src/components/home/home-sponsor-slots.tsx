"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Coffee, Crown, Star } from "lucide-react";
import { SPONSOR_TIERS, calculateTierPrice } from "@/config/sponsor";
import { APP_ROUTES } from "@/config/routes";
import { cn } from "@/lib/utils";
import type { BillingCycle } from "@/components/sponsor/sponsor-types";
import type { HomeSponsorCardSpec, HomeSponsorTierKey } from "./types";

const GOLD_TIER = SPONSOR_TIERS.find((t) => t.category === "gold");
const SILVER_TIER = SPONSOR_TIERS.find((t) => t.category === "silver");
const BRONZE_TIER = SPONSOR_TIERS.find((t) => t.category === "community");

const FAN_ORDER: readonly HomeSponsorTierKey[] = ["silver", "gold", "bronze"];

const CARD_ICON = {
  gold: Crown,
  silver: Star,
  bronze: Coffee,
} as const;

const CARD_VISUALS = {
  gold: {
    rim: "from-amber-200 via-yellow-500/70 to-[var(--theme-primary)]",
    body: "bg-[radial-gradient(ellipse_90%_80%_at_50%_0%,rgba(251,191,36,0.22),transparent_62%),linear-gradient(160deg,#1c1914_0%,#111015_55%,#160e18_100%)]",
    badge: "bg-amber-400/15 text-amber-200 border-amber-300/30",
    glow: "bg-amber-400/25",
    cta: "bg-gradient-to-r from-amber-300 to-yellow-500 text-[#141210]",
    accentText: "text-amber-300",
    chip: "bg-amber-400",
  },
  silver: {
    rim: "from-white via-zinc-400/60 to-zinc-700/50",
    body: "bg-[radial-gradient(ellipse_90%_80%_at_50%_0%,rgba(228,228,231,0.18),transparent_62%),linear-gradient(160deg,#202229_0%,#111216_58%,#16181f_100%)]",
    badge: "bg-white/10 text-zinc-200 border-white/20",
    glow: "bg-zinc-300/20",
    cta: "bg-white text-zinc-950",
    accentText: "text-zinc-200",
    chip: "bg-zinc-300",
  },
  bronze: {
    rim: "from-orange-300 via-amber-700/70 to-stone-700/60",
    body: "bg-[radial-gradient(ellipse_90%_80%_at_50%_0%,rgba(249,115,22,0.22),transparent_62%),linear-gradient(160deg,#211713_0%,#121012_58%,#191112_100%)]",
    badge: "bg-orange-400/15 text-orange-200 border-orange-300/30",
    glow: "bg-orange-500/22",
    cta: "bg-gradient-to-r from-orange-300 to-amber-500 text-[#1a110b]",
    accentText: "text-orange-300",
    chip: "bg-orange-400",
  },
} as const;

export function HomeSponsorSlots() {
  const [active, setActive] = useState<HomeSponsorTierKey>("gold");
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");

  const goldPrice = GOLD_TIER
    ? calculateTierPrice(GOLD_TIER.monthlyPriceUSD, "USD", billingCycle)
        .displayPrice
    : "$299";
  const silverPrice = SILVER_TIER
    ? calculateTierPrice(SILVER_TIER.monthlyPriceUSD, "USD", billingCycle)
        .displayPrice
    : "$199";
  const bronzePrice = BRONZE_TIER
    ? calculateTierPrice(BRONZE_TIER.monthlyPriceUSD, "USD", billingCycle)
        .displayPrice
    : "$99";

  const cards: Record<HomeSponsorTierKey, HomeSponsorCardSpec> = {
    gold: {
      id: "gold",
      rank: "01",
      title: "Gold Partner",
      subtitle: "Prime headline presence",
      priceLabel: goldPrice,
      slotTag: "MAX VISIBILITY",
    },
    silver: {
      id: "silver",
      rank: "02",
      title: "Silver Sponsor",
      subtitle: "Docs & home spotlight",
      priceLabel: silverPrice,
      slotTag: "MOST POPULAR",
    },
    bronze: {
      id: "bronze",
      rank: "03",
      title: "Bronze Backer",
      subtitle: "Open-source supporter",
      priceLabel: bronzePrice,
      slotTag: "COMMUNITY",
    },
  };

  // Compute relative slot position (-1 left, 0 center active, +1 right)
  const getFanPose = (tier: HomeSponsorTierKey) => {
    if (tier === active) {
      return { x: 0, y: 0, rotate: 0, scale: 1, zIndex: 30, opacity: 1 };
    }
    const others = FAN_ORDER.filter((id) => id !== active);
    const isLeft = others[0] === tier;
    return {
      x: isLeft ? -210 : 210,
      y: 26,
      rotate: isLeft ? -11 : 11,
      scale: 0.86,
      zIndex: 10,
      opacity: 0.72,
    };
  };

  const activeVisual = CARD_VISUALS[active];

  return (
    <section
      id="sponsors"
      className="relative mx-auto w-full max-w-[1240px] overflow-x-clip px-4 py-20 sm:px-6 md:py-28"
    >
      {/* Minimal Editorial Heading */}
      <div className="mx-auto max-w-xl text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--theme-primary)]">
          Become a Sponsor
        </p>
        <h2 className="mt-2.5 text-balance text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
          Claim your card.
        </h2>
        <p className="mt-3 text-sm text-muted-foreground sm:text-base">
          Back open-source craft. Tap a card to bring it forward.
        </p>
      </div>

      {/* 3D Collectible Card Fan Stage */}
      <div className="relative mx-auto mt-12 flex h-[380px] w-full max-w-[820px] items-center justify-center sm:mt-14 sm:h-[420px]">
        {/* Dynamic Ambient Spotlight behind active card */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none h-72 w-72 rounded-full blur-[110px] transition-colors duration-700",
            activeVisual.glow
          )}
        />

        {FAN_ORDER.map((tierKey) => {
          const card = cards[tierKey];
          const visual = CARD_VISUALS[tierKey];
          const Icon = CARD_ICON[tierKey];
          const isActive = active === tierKey;
          const pose = getFanPose(tierKey);

          return (
            <motion.div
              key={card.id}
              onClick={() => setActive(tierKey)}
              animate={pose}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              whileHover={!isActive ? { y: 12, scale: 0.9, opacity: 0.95 } : undefined}
              className="absolute w-[270px] cursor-pointer select-none sm:w-[320px]"
            >
              {/* Luminous Metallic Rim */}
              <div
                className={cn(
                  "rounded-[28px] bg-gradient-to-br p-[1.5px] shadow-2xl shadow-black/35 transition-shadow duration-300",
                  visual.rim,
                  isActive && "shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)]"
                )}
              >
                <div
                  className={cn(
                    "relative flex h-[340px] flex-col justify-between overflow-hidden rounded-[26.5px] p-6 text-white sm:h-[372px] sm:p-7",
                    visual.body
                  )}
                >
                  {/* Specular Sweeping Sheen on active card */}
                  {isActive && (
                    <motion.div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.11] to-transparent"
                      animate={{ x: ["-160%", "340%"] }}
                      transition={{
                        duration: 4.4,
                        repeat: Infinity,
                        repeatDelay: 2.4,
                        ease: "easeInOut",
                      }}
                    />
                  )}

                  {/* Card Top Header */}
                  <div className="relative flex items-center justify-between">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em]",
                        visual.badge
                      )}
                    >
                      <Icon className="h-3 w-3" />
                      {card.slotTag}
                    </span>
                    <span className="font-mono text-xs text-white/45 tabular-nums">
                      {card.rank}
                    </span>
                  </div>

                  {/* Center Embossed Identity */}
                  <div className="relative">
                    <p
                      className={cn(
                        "font-mono text-[10px] uppercase tracking-[0.22em]",
                        visual.accentText
                      )}
                    >
                      Intense UI · Pass
                    </p>
                    <h3 className="mt-1.5 text-3xl font-bold tracking-[-0.04em] text-white">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs text-white/60">
                      {card.subtitle}
                    </p>
                  </div>

                  {/* Bottom Price + Action */}
                  <div className="relative flex items-end justify-between border-t border-white/10 pt-4">
                    <div>
                      <p className="text-2xl font-bold tracking-tight text-white tabular-nums">
                        {card.priceLabel}
                        <span className="text-xs font-normal text-white/50">
                          /mo
                        </span>
                      </p>
                      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">
                        Open Slot
                      </p>
                    </div>

                    {isActive ? (
                      <Link
                        href={`${APP_ROUTES.SPONSOR}#tiers`}
                        onClick={(e) => e.stopPropagation()}
                        className={cn(
                          "inline-flex h-10 items-center gap-1 rounded-full px-4 text-xs font-bold transition-transform hover:scale-105 active:scale-95",
                          visual.cta
                        )}
                      >
                        Book
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                        Preview
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Razor-Sharp Selector + Billing Toggle */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <div
          role="tablist"
          aria-label="Select sponsor tier"
          className="inline-flex items-center gap-1 rounded-full border border-zinc-200/90 bg-white/85 p-1 backdrop-blur-md dark:border-white/12 dark:bg-[#141418]"
        >
          {FAN_ORDER.map((tierKey) => {
            const isActive = active === tierKey;
            const visual = CARD_VISUALS[tierKey];
            return (
              <button
                key={tierKey}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(tierKey)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition-colors",
                  isActive
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span className={cn("h-1.5 w-1.5 rounded-full", visual.chip)} />
                {tierKey}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() =>
            setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")
          }
          className="cursor-pointer rounded-full border border-zinc-200/90 bg-white/85 px-4 py-2 font-mono text-[11px] font-semibold text-muted-foreground transition-colors hover:border-[var(--theme-primary)]/50 hover:text-foreground dark:border-white/12 dark:bg-[#141418]"
        >
          {billingCycle === "monthly" ? "Yearly −20%" : "Monthly"}
        </button>
      </div>
    </section>
  );
}
