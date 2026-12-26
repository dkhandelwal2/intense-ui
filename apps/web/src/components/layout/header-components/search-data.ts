import {
  BookOpen,
  Copy,
  Cpu,
  ExternalLink,
  Heart,
  Home,
  LayoutGrid,
  Terminal,
} from "lucide-react";
import { componentsConfig } from "@/config/components";
import { getComponentIcon } from "@/config/component-icons";
import { APP_ROUTES } from "@/config/routes";
import { siteConfig } from "@/config/site";
import type { HeaderSearchItem, SearchFilterOption, SearchTokens } from "./types";

const COMPONENT_ICON_GRADIENTS: ReadonlyArray<string> = [
  "from-[#E10075] to-fuchsia-600",
  "from-indigo-500 to-blue-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
  "from-violet-500 to-purple-600",
  "from-cyan-500 to-sky-600",
  "from-rose-500 to-pink-600",
];

export const GROUP_ORDER: ReadonlyArray<HeaderSearchItem["group"]> = [
  "Pages",
  "Guides",
  "Components",
  "Elsewhere",
];

export const SEARCH_FILTERS: ReadonlyArray<SearchFilterOption> = [
  { value: "All", label: "All" },
  { value: "Component", label: "Components" },
  { value: "Guide", label: "Guides" },
  { value: "Page", label: "Pages" },
  { value: "Action", label: "Actions" },
];

export const FALLBACK_ITEM_IDS: ReadonlyArray<string> = [
  "guide-installation",
  "page-components",
  "guide-docs",
  "page-sponsor",
];

const STATIC_SEARCH_ITEMS: ReadonlyArray<HeaderSearchItem> = [
  {
    id: "page-home",
    title: "Home",
    href: APP_ROUTES.HOME,
    category: "Page",
    group: "Pages",
    icon: Home,
    iconBg: "from-sky-500 to-blue-600",
    description: "Motion-first React UI primitives built for tactile interfaces.",
    ctaLabel: "Open Page",
  },
  {
    id: "page-components",
    title: "All Components",
    href: APP_ROUTES.COMPONENTS,
    category: "Page",
    group: "Pages",
    icon: LayoutGrid,
    iconBg: "from-violet-500 to-purple-600",
    description: "Browse the full catalog of live interactive UI primitives.",
    ctaLabel: "Open Page",
  },
  {
    id: "page-mcp",
    title: "MCP Server",
    href: APP_ROUTES.MCP,
    category: "Page",
    group: "Pages",
    icon: Cpu,
    iconBg: "from-emerald-500 to-teal-600",
    description: "Connect Intense UI docs and registry to AI coding tools.",
    ctaLabel: "Open Page",
  },
  {
    id: "page-sponsor",
    title: "Sponsor",
    href: APP_ROUTES.SPONSOR,
    category: "Page",
    group: "Pages",
    icon: Heart,
    iconBg: "from-[#E10075] to-rose-600",
    description: "Support open-source motion engineering and reserve a slot.",
    ctaLabel: "Open Page",
  },
  {
    id: "guide-docs",
    title: "Documentation",
    href: APP_ROUTES.DOCS,
    category: "Guide",
    group: "Guides",
    icon: BookOpen,
    iconBg: "from-amber-500 to-orange-600",
    description: "Overview, architecture, principles, and design guidelines.",
    ctaLabel: "Open Guide",
  },
  {
    id: "guide-installation",
    title: "Installation",
    href: APP_ROUTES.INSTALLATION,
    category: "Guide",
    group: "Guides",
    icon: Terminal,
    iconBg: "from-zinc-700 to-zinc-900",
    description: "Set up Intense UI CLI, React 19, and Tailwind CSS v4.",
    ctaLabel: "Open Guide",
  },
];

const ELSEWHERE_ITEMS: ReadonlyArray<HeaderSearchItem> = [
  {
    id: "link-github",
    title: "GitHub",
    href: siteConfig.links.github,
    category: "Link",
    group: "Elsewhere",
    icon: ExternalLink,
    iconBg: "from-zinc-700 to-neutral-900",
    description: "View source code, stars, releases, and open issues.",
    external: true,
    ctaLabel: "Open GitHub",
  },
  {
    id: "action-copy-install",
    title: "Copy install command",
    href: APP_ROUTES.INSTALLATION,
    category: "Action",
    group: "Elsewhere",
    icon: Copy,
    iconBg: "from-emerald-500 to-green-600",
    description: "Copy the base Intense UI CLI setup command to your clipboard.",
    copyText: "npx shadcn@latest init",
    ctaLabel: "Copy Command",
  },
];

export const SEARCH_ITEMS: HeaderSearchItem[] = [
  ...STATIC_SEARCH_ITEMS,
  ...componentsConfig
    .filter((c) => c.enabled)
    .map((c, index): HeaderSearchItem => ({
      id: `component-${c.slug}`,
      title: c.name,
      href: c.href,
      category: "Component",
      group: "Components",
      icon: getComponentIcon(c.slug),
      iconBg: COMPONENT_ICON_GRADIENTS[index % COMPONENT_ICON_GRADIENTS.length],
      description: c.description,
      slug: c.slug,
      copyText: `npx shadcn@latest add @intense-ui/${c.slug}`,
      ctaLabel: "Open Component",
    })),
  ...ELSEWHERE_ITEMS,
];

export const SEARCH_TOKENS = new WeakMap<HeaderSearchItem, SearchTokens>(
  SEARCH_ITEMS.map((item) => [
    item,
    {
      title: item.title.toLowerCase(),
      slug: item.slug?.toLowerCase() ?? "",
      category: item.category.toLowerCase(),
      description: item.description.toLowerCase(),
    },
  ])
);
