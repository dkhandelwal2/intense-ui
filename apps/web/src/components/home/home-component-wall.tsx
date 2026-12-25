"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import {
  componentsConfig,
  ENABLED_COMPONENTS_COUNT,
} from "@/config/components";
import { getComponentIcon } from "@/config/component-icons";
import { APP_ROUTES } from "@/config/routes";
import { HomeSpotlightCard } from "./home-spotlight-card";

const ENABLED_COMPONENTS = componentsConfig.filter((item) => item.enabled);

export function HomeComponentWall() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return ENABLED_COMPONENTS;
    return ENABLED_COMPONENTS.filter(
      (item) =>
        item.name.toLowerCase().includes(term) ||
        item.slug.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term)
    );
  }, [query]);

  return (
    <section className="mx-auto w-full max-w-[1320px] px-4 py-14 sm:px-6 md:py-24">
      <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--theme-primary)]">
            Complete Registry
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-5xl">
            {ENABLED_COMPONENTS_COUNT} components, ready to copy.
          </h2>
        </div>

        {/* Live Search Filter */}
        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter components..."
              aria-label="Filter components"
              className="h-11 w-full rounded-full border border-zinc-200 bg-white pl-10 pr-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-[var(--theme-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/20 dark:border-white/12 dark:bg-[#141418]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <Link
            href={APP_ROUTES.COMPONENTS}
            className="hidden h-11 shrink-0 items-center gap-1.5 rounded-full bg-foreground px-5 text-xs font-semibold text-background transition-opacity hover:opacity-90 sm:inline-flex"
          >
            View all
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-zinc-300 py-14 text-center text-sm text-muted-foreground dark:border-white/15">
          No components match &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((component, idx) => {
            const Icon = getComponentIcon(component.slug);
            const padded = String(idx + 1).padStart(2, "0");

            return (
              <Link key={component.slug} href={component.href}>
                <HomeSpotlightCard className="h-full rounded-2xl p-4 transition-transform duration-200 hover:-translate-y-0.5 hover:border-[var(--theme-primary)]/40">
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-100 text-foreground dark:bg-white/[0.07]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                      {padded}
                    </span>
                  </div>
                  <h3 className="mt-4 flex items-center justify-between text-sm font-semibold text-foreground">
                    <span className="truncate">{component.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover/spot:translate-x-0.5 group-hover/spot:-translate-y-0.5 group-hover/spot:text-[var(--theme-primary)]" />
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {component.description}
                  </p>
                </HomeSpotlightCard>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
