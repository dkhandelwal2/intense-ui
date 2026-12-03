import { APP_ROUTES } from "./routes";
import { EXTERNAL_LINKS } from "./links";

export interface FooterLink {
  readonly label: string;
  readonly href: string;
  readonly isExternal?: boolean;
}

export interface FooterSection {
  readonly title: string;
  readonly links: readonly FooterLink[];
}

export interface FooterSocialLink {
  readonly label: string;
  readonly href: string;
  readonly type: "x" | "github" | "email";
}

export interface FooterOriginConfig {
  readonly prefix: string;
  readonly highlight: string;
  readonly suffix: string;
}

export interface FooterBrandConfig {
  readonly badge?: string;
  readonly origin: FooterOriginConfig;
  readonly description: string;
  readonly email?: string;
}

export interface FooterWordmarkConfig {
  readonly text: string;
  readonly height: number;
}

export interface FooterConfig {
  readonly brand: FooterBrandConfig;
  readonly navigation: readonly FooterSection[];
  readonly resources: readonly FooterLink[];
  readonly copyright: string;
  readonly socials: readonly FooterSocialLink[];
  readonly wordmark: FooterWordmarkConfig;
}

export const FOOTER_CONFIG: FooterConfig = {
  brand: {
    origin: {
      prefix: "Made with",
      highlight: "❤️",
      suffix: "from India 🇮🇳",
    },
    description:
      "Fluid spring physics, zero bloat, and enterprise-grade craftsmanship. Accessible React & Tailwind components engineered to feel alive.",
  },
  navigation: [
    {
      title: "Explore",
      links: [
        { label: "Components", href: APP_ROUTES.COMPONENTS },
        { label: "Documentation", href: APP_ROUTES.DOCS },
        { label: "Installation", href: APP_ROUTES.INSTALLATION },
      ],
    },
    {
      title: "Ecosystem",
      links: [
        { label: "MCP Server", href: APP_ROUTES.MCP },
        { label: "Sponsor", href: APP_ROUTES.SPONSOR },
        { label: "GitHub Repo", href: EXTERNAL_LINKS.GITHUB, isExternal: true },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: APP_ROUTES.PRIVACY },
        { label: "Terms of Service", href: APP_ROUTES.TERMS },
      ],
    },
  ],
  resources: [
    { label: "LLMs / AI Context", href: APP_ROUTES.LLMS, isExternal: true },
    { label: "RSS Feed", href: APP_ROUTES.RSS, isExternal: true },
    { label: "Sitemap", href: APP_ROUTES.SITEMAP, isExternal: true },
    { label: "Robots Directives", href: APP_ROUTES.ROBOTS, isExternal: true },
  ],
  copyright: `© ${new Date().getFullYear()} Intense UI. All rights reserved.`,
  socials: [
    { label: "Twitter/X", href: EXTERNAL_LINKS.X, type: "x" },
    { label: "GitHub", href: EXTERNAL_LINKS.GITHUB, type: "github" },
    { label: "Email", href: `mailto:${EXTERNAL_LINKS.EMAIL}`, type: "email" },
  ],
  wordmark: {
    text: "INTENSE UI",
    height: 220,
  },
} as const;

export type FooterConfigType = typeof FOOTER_CONFIG;

export const QUICK_EMAIL_CMD = EXTERNAL_LINKS.EMAIL;
