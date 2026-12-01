"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Layers,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { APP_ROUTES } from "@/config/routes";
import { siteConfig } from "@/config/site";

const CAPABILITIES = [
  {
    eyebrow: "01 • DISCOVERY",
    title: "Physics-Aware Querying",
    description:
      "Agents search components by interaction paradigm, spring stiffness, or UI category instead of guessing file paths.",
    icon: Search,
    accentClass: "text-[var(--theme-primary)]",
  },
  {
    eyebrow: "02 • ACCURACY",
    title: "Compiler-Verified AST",
    description:
      "Pulls strict TypeScript source, Tailwind classes, and exact Framer Motion configs straight from the build registry.",
    icon: ShieldCheck,
    accentClass: "text-emerald-500 dark:text-emerald-400",
  },
  {
    eyebrow: "03 • CONTRACTS",
    title: "Typed Prop Injection",
    description:
      "Streams explicit prop interfaces, variant unions, and ARIA defaults directly into your AI assistant context window.",
    icon: Sparkles,
    accentClass: "text-amber-500 dark:text-amber-400",
  },
] as const;

export function McpCapabilities() {
  return (
    <div className="w-full space-y-20 sm:space-y-24">
      {/* 4. Capabilities Architectural Grid */}
      <section className="w-full space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-200/80 dark:border-white/[0.08] pb-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-[var(--theme-primary)] uppercase block">
              04 / ARCHITECTURE
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-[1.05]">
              Built for deterministic codegen.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-sm leading-relaxed">
            No stale docs or invented prop names. Every response is grounded in the live Intense UI component registry.
          </p>
        </div>

        <div className="rounded-2xl lg:rounded-[24px] border border-zinc-200 dark:border-white/[0.1] bg-white/85 dark:bg-zinc-950/90 overflow-hidden grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-zinc-200/80 dark:divide-white/[0.08]">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="p-6 sm:p-8 flex flex-col justify-between gap-5 transition-colors hover:bg-zinc-50/80 dark:hover:bg-white/[0.02]"
              >
                <div className={`inline-flex items-center gap-2 text-[11px] font-mono font-bold tracking-wider uppercase ${cap.accentClass}`}>
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{cap.eyebrow}</span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-black tracking-tight text-zinc-950 dark:text-white">
                    {cap.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Bottom Context Strip (Docs + Components + GitHub) */}
      <section className="relative w-full rounded-2xl lg:rounded-[28px] border border-zinc-200 dark:border-white/[0.1] bg-white/85 dark:bg-zinc-950/90 px-6 sm:px-12 py-10 sm:py-12 shadow-xl shadow-black/[0.04] dark:shadow-black/50 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
        <div className="space-y-2 max-w-xl">
          <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-[var(--theme-primary)] uppercase block">
            05 / NEXT STEPS
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white tracking-tight">
            Ready to scaffold with your agent?
          </h3>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Explore the interactive component library, read the installation guide, or feed{" "}
            <a
              href={APP_ROUTES.LLMS}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-zinc-400 hover:text-[var(--theme-primary)]"
            >
              /llms.txt
            </a>{" "}
            directly into any LLM context window.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2.5 shrink-0">
          <Link
            href={APP_ROUTES.DOCS}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-xs sm:text-sm font-bold hover:opacity-90 transition-opacity shadow-md cursor-pointer group"
          >
            <BookOpen className="w-4 h-4" />
            <span>Documentation</span>
            <ArrowRight className="w-3.5 h-3.5 translate-x-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
          </Link>

          <Link
            href={APP_ROUTES.COMPONENTS}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/50 transition-colors cursor-pointer"
          >
            <Layers className="w-4 h-4" />
            <span>Components</span>
          </Link>

          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/50 transition-colors"
          >
            <span>GitHub</span>
          </a>
        </div>
      </section>
    </div>
  );
}
