"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { HOME_KPI_STATS, HOME_PILLARS } from "./constants";
import { usePillarsCarousel } from "./use-pillars-carousel";

const TOTAL_PILLARS = HOME_PILLARS.length;
const INDICATOR_SPRING = { type: "spring", stiffness: 360, damping: 32 } as const;
const DRAG_CONSTRAINTS = { left: 0, right: 0 } as const;

export function HomeKineticPillars() {
  const {
    activeIndex,
    paused,
    setPaused,
    tabsContainerRef,
    setTabRef,
    goTo,
    step,
    handleDragEnd,
    autoplaySeconds,
  } = usePillarsCarousel(TOTAL_PILLARS);

  const active = HOME_PILLARS[activeIndex] ?? HOME_PILLARS[0];
  const ActiveIcon = active.icon;

  return (
    <section
      aria-label="Why Intense UI"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="mx-auto w-full max-w-[1320px] px-4 py-14 sm:px-6 md:py-24"
    >
      <div className="overflow-hidden rounded-[32px] border border-zinc-200/85 bg-zinc-50/70 p-6 sm:p-10 dark:border-white/10 dark:bg-[#111115]">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
          {/* Left on desktop / Edge-to-edge horizontal strip on responsive */}
          <div className="min-w-0 lg:col-span-5">
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-[#C80067] dark:text-[#FF4DA6]">
              Why Intense UI
            </p>

            <div
              ref={tabsContainerRef}
              role="tablist"
              aria-label="Intense UI pillars"
              className="-mx-6 flex flex-row gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-10 sm:px-10 lg:mx-0 lg:flex-col lg:gap-2.5 lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {HOME_PILLARS.map((pillar, idx) => {
                const isActive = idx === activeIndex;
                const Icon = pillar.icon;

                return (
                  <button
                    key={pillar.id}
                    ref={setTabRef(idx)}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => goTo(idx)}
                    className={cn(
                      "relative flex shrink-0 cursor-pointer items-center gap-3 overflow-hidden rounded-2xl px-4 py-3 text-left transition-colors last:mr-6 sm:last:mr-10 lg:w-full lg:gap-3.5 lg:p-4 lg:last:mr-0",
                      isActive
                        ? "bg-white text-foreground shadow-sm dark:bg-white/[0.08]"
                        : "text-muted-foreground hover:bg-white/60 hover:text-foreground dark:hover:bg-white/[0.04]"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="home-pillar-indicator"
                        transition={INDICATOR_SPRING}
                        className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-[var(--theme-primary)] lg:inset-x-auto lg:bottom-3 lg:left-0 lg:top-3 lg:h-auto lg:w-1"
                      />
                    )}
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors lg:h-9 lg:w-9",
                        isActive
                          ? "bg-[#C80067] text-white"
                          : "bg-zinc-200/70 text-foreground dark:bg-white/10"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="whitespace-nowrap text-sm font-semibold lg:truncate">
                        {pillar.title}
                      </p>
                      <p className="hidden truncate text-xs opacity-75 lg:block">
                        {pillar.tagline}
                      </p>
                    </div>
                    <span className="ml-auto hidden font-mono text-[11px] opacity-60 tabular-nums lg:inline">
                      {pillar.number}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Pure GPU Horizontal Slide Track + KPI Strip */}
          <div className="flex min-w-0 flex-col gap-5 lg:col-span-7">
            <div className="relative overflow-hidden rounded-[24px] border border-zinc-200/85 bg-white p-6 text-zinc-950 shadow-sm sm:p-9 dark:border-white/10 dark:bg-black/60 dark:text-white dark:shadow-none">
              <div className="relative z-10 flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#C80067]/10 text-[#C80067] dark:bg-[var(--theme-primary)]/20 dark:text-[#FF4DA6]">
                  <ActiveIcon className="h-5 w-5" />
                </span>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-zinc-500 tabular-nums dark:text-white/60">
                    PILLAR {active.number} / 0{TOTAL_PILLARS}
                  </span>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous pillar"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:border-white/15 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/15 dark:hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next pillar"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:border-white/15 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/15 dark:hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Zero-mount GPU horizontal slide track */}
              <motion.div
                drag="x"
                dragConstraints={DRAG_CONSTRAINTS}
                dragElastic={0.12}
                onDragEnd={handleDragEnd}
                className="mt-6 overflow-hidden cursor-grab active:cursor-grabbing"
              >
                <div
                  style={{
                    transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
                  }}
                  className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  {HOME_PILLARS.map((pillar, idx) => (
                    <div
                      key={pillar.id}
                      aria-hidden={idx !== activeIndex}
                      className="w-full shrink-0 pr-1"
                    >
                      <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-[15px] dark:text-white/75">
                        {pillar.description}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {pillar.highlights.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-800 dark:border-transparent dark:bg-white/10 dark:text-white/90"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#C80067] dark:text-[#FF4DA6]" />
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-zinc-200/80 dark:bg-white/10">
                <div
                  key={`progress-${activeIndex}`}
                  style={{
                    transformOrigin: "left center",
                    animation: `pillars-progress ${autoplaySeconds}s linear forwards`,
                    animationPlayState: paused ? "paused" : "running",
                  }}
                  className="h-full w-full bg-[#C80067] dark:bg-[#FF4DA6]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {HOME_KPI_STATS.map((stat, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stat.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-pressed={isActive}
                    className={cn(
                      "group relative cursor-pointer p-[1px] text-left transition-all duration-300 [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,14px_100%,0_calc(100%-14px))]",
                      isActive
                        ? "bg-gradient-to-br from-[#C80067] via-[#FF4DA6]/60 to-zinc-300 dark:from-[#FF4DA6] dark:via-[#FF4DA6]/40 dark:to-white/10"
                        : "bg-zinc-200/90 hover:bg-[#C80067]/50 dark:bg-white/10 dark:hover:bg-[#FF4DA6]/50"
                    )}
                  >
                    <div
                      className={cn(
                        "relative flex h-full flex-col justify-between gap-2 px-4 py-3.5 transition-colors duration-300 [clip-path:polygon(0_0,calc(100%-13.5px)_0,100%_13.5px,100%_100%,13.5px_100%,0_calc(100%-13.5px))]",
                        isActive
                          ? "bg-white dark:bg-[#1a161d]"
                          : "bg-zinc-50/90 group-hover:bg-white dark:bg-[#141418] dark:group-hover:bg-[#18171c]"
                      )}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-2xl font-bold leading-none tracking-tight text-foreground tabular-nums">
                          {stat.value}
                          <span className="text-[#C80067] dark:text-[#FF4DA6]">
                            {stat.unit}
                          </span>
                        </p>
                        <span
                          className={cn(
                            "h-1.5 w-1.5 shrink-0 rounded-full transition-colors",
                            isActive
                              ? "bg-[#C80067] dark:bg-[#FF4DA6]"
                              : "bg-zinc-300 dark:bg-white/20"
                          )}
                        />
                      </div>
                      <p className="font-mono text-[10px] leading-snug text-zinc-600 dark:text-zinc-400">
                        {stat.caption}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
