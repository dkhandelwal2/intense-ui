import { Layers, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { DOC_FAQS, DOC_PILLARS } from "@/app/docs/(sidebar)/_components/constants";
import { ENABLED_COMPONENTS_COUNT } from "@/config/components";
import { getShadcnInitCommand } from "@/config/registry";
import type {
  HomeInstallTab,
  HomeKpiStat,
  HomePillarItem,
  HomePlayroomConfig,
} from "./types";

export const HOME_EASE = [0.22, 1, 0.36, 1] as const;

export const HOME_INSTALL_TABS: readonly HomeInstallTab[] = [
  { id: "npm", label: "npm", command: getShadcnInitCommand("npm") },
  { id: "pnpm", label: "pnpm", command: getShadcnInitCommand("pnpm") },
  { id: "bun", label: "bun", command: getShadcnInitCommand("bun") },
  { id: "yarn", label: "yarn", command: getShadcnInitCommand("yarn") },
];

export const HOME_KPI_STATS: readonly HomeKpiStat[] = [
  {
    id: "primitives",
    value: `${ENABLED_COMPONENTS_COUNT}`,
    unit: "+",
    caption: "Live UI Primitives",
    icon: Layers,
  },
  {
    id: "fps",
    value: "60",
    unit: "+",
    caption: "FPS Composited Physics",
    icon: Sparkles,
  },
  {
    id: "ownership",
    value: "100",
    unit: "%",
    caption: "Direct Code Ownership",
    icon: ShieldCheck,
  },
  {
    id: "ssg",
    value: "<50",
    unit: "ms",
    caption: "Edge Pre-Render SSG",
    icon: Zap,
  },
];

export const HOME_PILLARS: readonly HomePillarItem[] = DOC_PILLARS.map(
  (pillar) => ({
    id: pillar.id,
    number: pillar.number,
    title: pillar.title,
    tagline: pillar.tagline,
    description: pillar.description,
    highlights: pillar.highlights,
    icon: pillar.icon,
  })
);

export const HOME_PLAYROOM_DATA: HomePlayroomConfig = {
  chatItems: DOC_FAQS.slice(0, 3).map((faq, idx) => ({
    id: `faq-${idx}`,
    question: faq.question,
    answer: faq.answer,
  })),
  chartItems: [
    {
      id: "dribbble",
      name: "Dribbble",
      amount: 4300,
      formattedAmount: "$4.3k",
      percentage: 43,
      barHeightPercent: 92,
      iconKey: "dribbble",
    },
    {
      id: "instagram",
      name: "Instagram",
      amount: 2700,
      formattedAmount: "$2.7k",
      percentage: 27,
      barHeightPercent: 64,
      iconKey: "instagram",
    },
    {
      id: "store",
      name: "Store",
      amount: 1200,
      formattedAmount: "$1.2k",
      percentage: 12,
      barHeightPercent: 42,
      iconKey: "store",
    },
    {
      id: "behance",
      name: "Behance",
      amount: 1100,
      formattedAmount: "$1.1k",
      percentage: 11,
      barHeightPercent: 38,
      iconKey: "behance",
    },
    {
      id: "google",
      name: "Google",
      amount: 700,
      formattedAmount: "$700",
      percentage: 7,
      barHeightPercent: 28,
      iconKey: "google",
    },
  ],
  sampleSecret: "INT-8492-X7Q1",
  initialEmojiCounts: { "🔥": 14, "🚀": 9, "✨": 12 },
  emojis: ["🔥", "🚀", "✨", "❤️", "🎉", "👏"],
};
