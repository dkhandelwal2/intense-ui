export interface ScratchCardExample {
  readonly id: string;
  readonly label: string;
  readonly emoji: string;
  readonly code: string;
}

export const SCRATCH_CARD_EXAMPLES: readonly ScratchCardExample[] = [
  {
    id: "gift-ribbon",
    label: "Gift Ribbon",
    emoji: "🎁",
    code: `"use client";

import { ScratchCard } from "@/components/ui/scratch-card";

export default function GiftScratchCardDemo() {
  return (
    <ScratchCard
      variant="gift-ribbon"
      coverText=""
      showProgress
    >
      <div className="text-center space-y-1">
        <p className="text-[11px] font-mono uppercase tracking-widest text-rose-500">
          Gift Card
        </p>
        <p className="text-2xl font-black tracking-tight">$50 Credit</p>
        <p className="text-xs font-mono text-zinc-500">CODE: GIFT-50</p>
      </div>
    </ScratchCard>
  );
}`,
  },
  {
    id: "lottery-ticket",
    label: "Lottery Ticket",
    emoji: "🎟️",
    code: `"use client";

import { ScratchCard } from "@/components/ui/scratch-card";

export default function LotteryScratchCardDemo() {
  return (
    <ScratchCard
      variant="lottery-ticket"
      foilPreset="gold"
      coverText="Scratch Golden Ticket"
      finishPercent={50}
    >
      <div className="text-center space-y-1">
        <p className="text-[11px] font-mono uppercase tracking-widest text-amber-500">
          Jackpot Match
        </p>
        <p className="text-2xl font-black tracking-tight">VIP Pass</p>
        <p className="text-xs text-zinc-500">Early access granted</p>
      </div>
    </ScratchCard>
  );
}`,
  },
  {
    id: "holographic",
    label: "Holographic",
    emoji: "🌈",
    code: `"use client";

import { ScratchCard } from "@/components/ui/scratch-card";

export default function HolographicScratchCardDemo() {
  return (
    <ScratchCard
      variant="holographic"
      brushSize={34}
      coverText="Swipe prism foil"
    >
      <div className="text-center space-y-1">
        <p className="text-[11px] font-mono uppercase tracking-widest text-[var(--theme-primary)]">
          Prism Edition
        </p>
        <p className="text-2xl font-black tracking-tight">50% OFF</p>
        <p className="text-xs text-zinc-500">Claim within 24 hours</p>
      </div>
    </ScratchCard>
  );
}`,
  },
  {
    id: "default",
    label: "Stitched Gold",
    emoji: "🪙",
    code: `"use client";

import { ScratchCard } from "@/components/ui/scratch-card";

export default function ScratchCardDemo() {
  return (
    <ScratchCard
      variant="classic"
      foilPreset="gold"
      coverText="SCRATCH ME"
      showProgress
    >
      <div className="text-center space-y-1">
        <p className="text-xs font-mono uppercase tracking-widest text-zinc-500">
          Reward Unlocked
        </p>
        <p className="text-2xl font-black tracking-tight">Free Pro Month</p>
        <p className="text-xs font-mono text-[var(--theme-primary)]">
          CODE: INTENSE50
        </p>
      </div>
    </ScratchCard>
  );
}`,
  },
];
