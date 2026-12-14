import { EXTERNAL_LINKS, GITHUB_URL } from "./links";
import { APP_ROUTES } from "./routes";
import { SITE_URL } from "./site";

export type LegalDocType = "privacy" | "terms";

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
}

export interface LegalHighlight {
  title: string;
  description: string;
}

export interface LegalDocumentConfig {
  type: LegalDocType;
  badge: string;
  title: string;
  tagline: string;
  lastUpdated: string;
  summary: string;
  highlights: readonly LegalHighlight[];
  sections: readonly LegalSection[];
  crossLink: {
    label: string;
    href: string;
  };
}

export const PRIVACY_POLICY_DOC: LegalDocumentConfig = {
  type: "privacy",
  badge: "PRIVACY POLICY • DATA SOVEREIGNTY",
  title: "Privacy Policy",
  tagline: "Zero telemetry. Zero cookies. 100% developer respect.",
  lastUpdated: "December 14, 2026",
  summary:
    "Intense UI is an open-source React, Tailwind CSS, and Framer Motion component library and registry. We respect your privacy by keeping telemetry out of our components and collecting only the minimum information needed when you explicitly interact with optional website features.",
  highlights: [
    {
      title: "Zero Component Telemetry",
      description:
        "Components you install via @intense-ui/mcp or copy-paste contain zero tracking scripts, analytics beacons, or hidden network calls.",
    },
    {
      title: "Local-First Preferences",
      description:
        "Theme mode (light/dark), accent color, and interactive Playground Studio settings are stored locally in browser localStorage.",
    },
    {
      title: "Minimal Optional Data",
      description:
        "Only explicit actions—like subscribing via /api/newsletter, sponsoring on /sponsor, or triggering live API demos—send network requests.",
    },
  ],
  sections: [
    {
      id: "overview",
      title: "1. Overview & Scope",
      paragraphs: [
        `This Privacy Policy explains how Intense UI (${SITE_URL}) handles information when you browse our documentation website, use the interactive Playground Studio, sponsor the project on /sponsor, or install components via our registry and @intense-ui/mcp server.`,
        "Intense UI is an open-source project maintained by dkhandelwal. The UI components themselves execute entirely on your client or server inside your own application and never transmit usage data back to us.",
      ],
    },
    {
      id: "information-we-collect",
      title: "2. Information We Collect",
      paragraphs: [
        "We do not require user accounts, logins, or tracking cookies to browse documentation, preview components, or install packages.",
      ],
      bullets: [
        "Newsletter Subscriptions: If you voluntarily submit your email address through our footer newsletter form (/api/newsletter), we use that email solely to send Intense UI release updates and announcements.",
        "Browser Preferences (Local Storage): Your selected theme (light/dark) and accent color preferences are saved locally in your browser's localStorage and are never transmitted to our servers.",
        "Standard Hosting Logs: Like most web applications hosted on Vercel, standard server access logs (such as IP address, user-agent, and request timestamps) may be processed temporarily by our hosting infrastructure for security, rate-limiting, and reliability.",
      ],
    },
    {
      id: "sponsorship-payments",
      title: "3. Sponsorship & Payment Processing",
      paragraphs: [
        "Intense UI offers optional project sponsorships on /sponsor to support ongoing open-source maintenance.",
      ],
      bullets: [
        "Merchant of Record (Dodo Payments): All sponsorship checkouts (including UPI, cards, NetBanking, Apple Pay, and Google Pay) are processed externally by Dodo Payments. Intense UI never collects, sees, or stores your payment card, bank, or UPI credentials.",
        "Public Sponsor Listings: If you select a tier on /sponsor that includes a logo and website link placement, only the brand name, logo asset, and destination URL you explicitly provide for public display are published on /sponsor.",
        "Currency Display: Live currency conversion on /sponsor uses public exchange-rate data with offline fallback rates and does not store financial profiling data.",
      ],
    },
    {
      id: "third-party-demos",
      title: "4. Optional Interactive Demos & Third-Party APIs",
      paragraphs: [
        "Certain documentation demos and optional header widgets fetch public data directly from third-party APIs only when rendered or triggered:",
      ],
      bullets: [
        "GitHub Stars & Activity Demo: Fetches public repository star counts (/api/github-stars) and public GitHub user contribution/profile data from api.github.com and github-contributions-api.jogruber.de when you preview or customize the GitHub Activity component.",
        "Weather & Location Widget: If you grant browser geolocation permission for the optional docs header weather widget, coordinates are used only in-browser to query api.open-meteo.com and api.bigdatacloud.net for display and are not stored by Intense UI.",
        "Component Code & CLI/MCP: Fetching registry JSON files (/registry/[name]) or running @intense-ui/mcp serves static component definitions without user profiling.",
      ],
    },
    {
      id: "how-we-use-data",
      title: "5. How We Use Information",
      paragraphs: ["Any limited information processed is used strictly to:"],
      bullets: [
        "Deliver newsletter updates you explicitly opted into via /api/newsletter.",
        "Display approved sponsor logos and links on /sponsor.",
        "Serve documentation pages, component previews, and CLI/MCP registry schemas reliably.",
        "Protect the site against abuse, automated scraping, or denial-of-service attacks.",
      ],
    },
    {
      id: "data-retention-rights",
      title: "6. Data Retention & Your Rights",
      paragraphs: [
        "We do not sell, rent, or trade personal information to third parties. You may request removal of your newsletter email address, sponsor listing, or ask any privacy-related questions at any time.",
        `To unsubscribe or request deletion, email us at ${EXTERNAL_LINKS.EMAIL} or open an issue via ${GITHUB_URL}/issues.`,
      ],
    },
    {
      id: "changes",
      title: "7. Changes to This Policy",
      paragraphs: [
        "We may update this Privacy Policy as Intense UI evolves with new components or services. Any updates will be reflected by the 'Last updated' date at the top of this page.",
      ],
    },
  ],
  crossLink: {
    label: "Read Terms and Conditions",
    href: APP_ROUTES.TERMS,
  },
};

export const TERMS_AND_CONDITIONS_DOC: LegalDocumentConfig = {
  type: "terms",
  badge: "TERMS & CONDITIONS • MIT LICENSE",
  title: "Terms and Conditions",
  tagline: "Permissive MIT License. Unrestricted commercial creation.",
  lastUpdated: "December 14, 2026",
  summary:
    "Intense UI is free and open-source software licensed under the MIT License. By accessing this website, installing components via CLI/MCP, sponsoring on /sponsor, or copying code from our registry, you agree to the terms below.",
  highlights: [
    {
      title: "MIT Open-Source License",
      description:
        "Use, copy, modify, merge, publish, distribute, and sell software built with Intense UI components with zero royalty fees.",
    },
    {
      title: "Full Code Ownership",
      description:
        "Components copied or installed via /registry/[name] belong to your codebase—customize styling, motion physics, and logic freely.",
    },
    {
      title: "Voluntary Sponsorships",
      description:
        "Sponsorships on /sponsor support open-source development and are processed securely via Dodo Payments with zero component lock-in.",
    },
  ],
  sections: [
    {
      id: "acceptance",
      title: "1. Acceptance of Terms",
      paragraphs: [
        `By accessing Intense UI (${SITE_URL}), using our documentation, Playground Studio, CLI registry (/registry/[name]), or @intense-ui/mcp server, you agree to these Terms and Conditions and our /privacy policy.`,
      ],
    },
    {
      id: "open-source-license",
      title: "2. Open-Source License (MIT)",
      paragraphs: [
        `All UI components, utilities, and source code published in the Intense UI repository (${GITHUB_URL}) are provided under the permissive MIT License unless explicitly noted otherwise.`,
      ],
      bullets: [
        "Commercial & Personal Use: You may freely use Intense UI components in personal projects, client work, SaaS products, and commercial applications.",
        "Modification & Distribution: You may modify, adapt, and redistribute components as part of your applications or derivative works, provided the original copyright and MIT permission notice are included where required.",
        "Dependencies: Certain components rely on open-source packages (such as React, Framer Motion, Lucide React, Tailwind CSS, clsx, and tailwind-merge), which remain subject to their respective licenses.",
      ],
    },
    {
      id: "sponsorships",
      title: "3. Sponsorships & Voluntary Support",
      paragraphs: [
        "Financial sponsorships made through /sponsor are voluntary contributions that help fund ongoing component development, maintenance, and hosting.",
      ],
      bullets: [
        "Payment & Billing: Sponsorship transactions, recurring billing cycles (monthly or annual), and GST/VAT invoices are handled by Dodo Payments as our Merchant of Record.",
        "No Feature Gating: Every component in the Intense UI registry remains free and MIT-licensed regardless of sponsorship status.",
        "Sponsor Placements: Logo and link placements on /sponsor are subject to basic moderation to ensure links are safe, lawful, and accurately represent the sponsoring brand. We reserve the right to decline or remove unsuitable listings.",
        `Cancellations & Refunds: Billing inquiries or sponsor listing updates can be requested anytime via ${EXTERNAL_LINKS.EMAIL}.`,
      ],
    },
    {
      id: "brand-assets",
      title: "4. Brand Name & Trademarks",
      paragraphs: [
        "While the component source code is MIT-licensed, the 'Intense UI' name, logo mark, and website design presentation may not be used to misrepresent official endorsement or redistribute an identical clone of this documentation site under the Intense UI brand.",
      ],
    },
    {
      id: "acceptable-use",
      title: "5. Acceptable Use of Website & Registry",
      paragraphs: ["When interacting with our website, API routes, or public registry endpoints, you agree not to:"],
      bullets: [
        "Attempt to disrupt, overload, or bypass rate limits on /api/newsletter, /api/github-stars, or /registry/[name] endpoints.",
        "Use the website or interactive demos to distribute malicious payloads, spam, or unlawful content.",
      ],
    },
    {
      id: "disclaimer",
      title: "6. Disclaimer of Warranties & Limitation of Liability",
      paragraphs: [
        'THE SOFTWARE AND WEBSITE ARE PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NONINFRINGEMENT.',
        "In no event shall the authors or copyright holders of Intense UI be liable for any claim, damages, or other liability arising from the use of the components, documentation, or website.",
      ],
    },
    {
      id: "contact",
      title: "7. Contact & Support",
      paragraphs: [
        `For licensing questions, sponsorship inquiries, bug reports, or legal notices, please contact us at ${EXTERNAL_LINKS.EMAIL} or open a discussion on ${GITHUB_URL}/discussions.`,
      ],
    },
  ],
  crossLink: {
    label: "Read Privacy Policy",
    href: APP_ROUTES.PRIVACY,
  },
};
