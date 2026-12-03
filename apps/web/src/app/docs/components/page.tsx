"use client";

import { useState, useMemo } from "react";
import { SearchX } from "lucide-react";
import { componentsConfig } from "@/config/components";
import { componentPreviews } from "@/components/component-previews";
import { ShowcaseHero } from "@/components/components-showcase/showcase-hero";
import { ShowcaseCard } from "@/components/components-showcase/showcase-card";
import {
  BENTO_ORDER,
  computeBentoSpanClasses,
  getComponentCategory,
  type ComponentCategoryId,
} from "@/components/components-showcase/constants";

export default function ComponentsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] =
    useState<ComponentCategoryId>("all");

  const enabledComponents = useMemo(() => {
    const enabled = componentsConfig.filter((c) => c.enabled);
    return [...enabled].sort((a, b) => {
      const ia = BENTO_ORDER.indexOf(a.slug);
      const ib = BENTO_ORDER.indexOf(b.slug);
      if (ia === -1 && ib === -1) return a.name.localeCompare(b.name);
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });
  }, []);

  const isDefaultBento =
    activeCategory === "all" && searchQuery.trim().length === 0;

  const categoryCounts = useMemo(() => {
    const counts: Partial<Record<ComponentCategoryId, number>> = {
      all: enabledComponents.length,
    };
    for (const component of enabledComponents) {
      const cat = getComponentCategory(component.slug);
      counts[cat] = (counts[cat] ?? 0) + 1;
    }
    return counts;
  }, [enabledComponents]);

  const filteredComponents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enabledComponents.filter((component) => {
      if (
        activeCategory !== "all" &&
        getComponentCategory(component.slug) !== activeCategory
      ) {
        return false;
      }
      if (!q) return true;
      return (
        component.name.toLowerCase().includes(q) ||
        component.slug.toLowerCase().includes(q) ||
        component.description.toLowerCase().includes(q)
      );
    });
  }, [enabledComponents, activeCategory, searchQuery]);

  const bentoSpanClasses = useMemo(
    () =>
      computeBentoSpanClasses(
        filteredComponents.map((c) => c.slug),
        isDefaultBento
      ),
    [filteredComponents, isDefaultBento]
  );

  const handleResetFilters = () => {
    setSearchQuery("");
    setActiveCategory("all");
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-20 sm:pb-24 space-y-10 sm:space-y-12 overflow-x-hidden min-w-0">
      {/* Subtle Top Radial Atmosphere */}
      <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[520px] sm:w-[920px] h-[340px] bg-gradient-to-b from-[var(--theme-primary)]/[0.06] to-transparent blur-3xl -z-10" />

      {/* 1. Architectural Spotlight Hero + Category & Search Dock */}
      <ShowcaseHero
        totalCount={enabledComponents.length}
        visibleCount={filteredComponents.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        categoryCounts={categoryCounts}
      />

      {/* 2. Asymmetric Bento Component Grid */}
      {filteredComponents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5 sm:gap-6">
          {filteredComponents.map((component, idx) => {
            const preview = componentPreviews[component.name] ||
              componentPreviews[component.slug] || (
                <div className="text-xs font-mono text-zinc-400 dark:text-zinc-500">
                  Interactive preview coming soon
                </div>
              );

            return (
              <ShowcaseCard
                key={component.slug}
                component={component}
                index={idx}
                preview={preview}
                spanClass={bentoSpanClasses[idx]}
                searchQuery={searchQuery}
              />
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-zinc-200 dark:border-white/[0.1] bg-white/80 dark:bg-zinc-950/80 p-12 flex flex-col items-center text-center gap-4">
          <div className="h-11 w-11 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-500">
            <SearchX className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
              No components match &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Try another keyword or clear your active category filter.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-xs font-bold hover:opacity-90 transition-opacity cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
