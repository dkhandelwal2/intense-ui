import type React from "react";
import type { SupportedPackageManager } from "@/config/registry";
import type { AccordionChatItem } from "@/components/ui/accordion";
import type { MorphingChartItem } from "@/components/ui/morphing-chart";

export type HomeInstallTabId = SupportedPackageManager;

export interface HomeInstallTab {
  id: HomeInstallTabId;
  label: string;
  command: string;
}

export interface HomeKpiStat {
  id: string;
  value: string;
  unit: string;
  caption: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface HomePillarItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  highlights: readonly string[];
  icon: React.ComponentType<{ className?: string }>;
}

export interface HomePlayroomConfig {
  chatItems: readonly AccordionChatItem[];
  chartItems: readonly MorphingChartItem[];
  sampleSecret: string;
  initialEmojiCounts: Record<string, number>;
  emojis: readonly string[];
}

export interface HomeSpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

export interface HomePlayroomHeaderProps {
  tag: string;
  title: string;
  href: string;
}

export type HomeSponsorTierKey = "gold" | "silver" | "bronze";

export interface HomeSponsorCardSpec {
  id: HomeSponsorTierKey;
  rank: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  slotTag: string;
}

export interface HeroMagneticGridProps {
  accentColor: string;
}

export interface HeroAccentOption {
  id: string;
  label: string;
  hex: string;
}

export type HeroDemoId = "chart" | "scratch" | "reveal" | "emoji";

export interface HeroScrollRefs {
  runwayRef: React.RefObject<HTMLElement | null>;
  gridRef: React.RefObject<HTMLDivElement | null>;
  glowRef: React.RefObject<HTMLDivElement | null>;
  wordRef: React.RefObject<HTMLDivElement | null>;
  topChromeRef: React.RefObject<HTMLDivElement | null>;
  specRef: React.RefObject<HTMLDivElement | null>;
  dockRef: React.RefObject<HTMLDivElement | null>;
  curtainRef: React.RefObject<HTMLDivElement | null>;
}
