"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { HOME_EASE, HOME_KPI_STATS, HOME_PILLARS } from "./constants";

export function HomeKineticPillars() {
  const [activeId, setActiveId] = useState<string>(HOME_PILLARS[0].id);
  const active =
    HOME_PILLARS.find((item) => item.id === activeId) ?? HOME_PILLARS[0];
  const ActiveIcon = active.icon;

  return (
    <section className="mx-auto w-full max-w-[1320px] px-4 py-14 sm:px-6 md:py-24">
      <div className="overflow-hidden rounded-[32px] border border-zinc-200/85 bg-zinc-50/70 p-6 sm:p-10 dark:border-white/10 dark:bg-[#111115]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left: Interactive Pillar Tabs */}
          <div className="flex flex-col gap-2.5 lg:col-span-5">
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[var(--theme-primary)]">
              Why Intense UI
            </p>
            {HOME_PILLARS.map((pillar) => {
              const isActive = pillar.id === active.id;
              const Icon = pillar.icon;

              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveId(pillar.id)}
                  className={cn(
                    "relative flex w-full cursor-pointer items-center gap-3.5 rounded-2xl p-4 text-left transition-colors",
                    isActive
                      ? "bg-white text-foreground shadow-sm dark:bg-white/[0.08]"
                      : "text-muted-foreground hover:bg-white/60 hover:text-foreground dark:hover:bg-white/[0.04]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="home-pillar-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute left-0 top-3 bottom-3 w-1 rounded-full bg-[var(--theme-primary)]"
                    />
                  )}
                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors",
                      isActive
                        ? "bg-[var(--theme-primary)] text-white"
                        : "bg-zinc-200/70 text-foreground dark:bg-white/10"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">
                      {pillar.title}
                    </p>
                    <p className="truncate text-xs opacity-75">
                      {pillar.tagline}
                    </p>
                  </div>
                  <span className="ml-auto font-mono text-[11px] opacity-60 tabular-nums">
                    {pillar.number}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Animated Detail Card + KPI Strip */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div className="min-h-[240px] rounded-[24px] bg-[#16151a] p-7 text-white sm:p-9 dark:bg-black/60">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: HOME_EASE }}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--theme-primary)]/20 text-[var(--theme-primary)]">
                      <ActiveIcon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-white/50 tabular-nums">
                      PILLAR {active.number} / 04
                    </span>
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">
                    {active.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-[15px]">
                    {active.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {active.highlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/90"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[var(--theme-primary)]" />
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {HOME_KPI_STATS.map((stat) => (
                <div
                  key={stat.id}
                  className="rounded-2xl border border-zinc-200/80 bg-white p-4 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <p className="text-2xl font-bold tracking-tight text-foreground tabular-nums">
                    {stat.value}
                    <span className="text-[var(--theme-primary)]">
                      {stat.unit}
                    </span>
                  </p>
                  <p className="mt-1 text-[11px] font-mono text-muted-foreground">
                    {stat.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
