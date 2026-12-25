"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubActivity } from "@/components/ui/github-activity";
import { MorphingChart } from "@/components/ui/morphing-chart";
import { InviteField } from "@/components/ui/invite-field";
import { Separator } from "@/components/ui/separator";
import { EmojiReaction } from "@/components/ui/emoji-reaction";
import { MorphGallery } from "@/components/ui/morph-gallery";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { APP_ROUTES } from "@/config/routes";
import { ENABLED_COMPONENTS_COUNT } from "@/config/components";
import { HOME_PLAYROOM_DATA } from "./constants";
import { HomeSpotlightCard } from "./home-spotlight-card";
import type { HomePlayroomHeaderProps } from "./types";
import Image from "next/image";

function PlayroomTileHeader({ tag, title, href }: HomePlayroomHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#C80067] dark:text-[#FF4DA6]">
          {tag}
        </span>
        <h3 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
          {title}
        </h3>
      </div>
      <Link
        href={href}
        aria-label={`Open ${title} documentation`}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-colors hover:border-[var(--theme-primary)]/60 hover:text-[var(--theme-primary)] dark:border-white/12 dark:text-zinc-300"
      >
        <ArrowUpRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}

function MiniControlsBlock() {
  const [active, setActive] = useState(true);

  return (
    <HomeSpotlightCard className="h-full p-5">
      <div className="flex h-full flex-col gap-5">
        <PlayroomTileHeader
          tag="05 · Core UI"
          title="Switch & Button"
          href={`${APP_ROUTES.COMPONENTS}/button`}
        />

        <div className="flex flex-1 flex-col items-center justify-center gap-4 rounded-2xl border border-zinc-200/70 bg-zinc-50/70 p-4 dark:border-white/8 dark:bg-black/30">
          <Switch checked={active} onChange={setActive} size="md" />
          <Separator variant="gradient" className="max-w-[140px]" />
          <Button
            variant="confirmation"
            confirmType="pill"
            confirmAction="confirm"
            size="md"
            className="bg-[var(--theme-primary)] hover:bg-[var(--theme-primary)]/90"
          />
        </div>
      </div>
    </HomeSpotlightCard>
  );
}

export function HomePlayroom() {
  return (
    <section
      id="playroom"
      className="mx-auto w-full max-w-[1320px] px-4 py-14 sm:px-6 md:py-24"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#C80067] dark:text-[#FF4DA6]">
            Interactive Playroom
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-5xl">
            Don&apos;t just read it.{" "}
            <span className="text-muted-foreground">Play with it.</span>
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          Real, live components rendered with the exact source code you install
          from the registry—no static screenshots.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* 01 · Github Activity */}
        <HomeSpotlightCard className="p-6 lg:col-span-7">
          <div className="flex h-full flex-col gap-5">
            <PlayroomTileHeader
              tag="01 · Contribution Graph"
              title="Github Activity"
              href={`${APP_ROUTES.COMPONENTS}/github-activity`}
            />
            <div className="flex flex-1 min-h-[320px] w-full items-center justify-center overflow-hidden rounded-2xl border border-zinc-200/70 bg-zinc-50/70 p-3 sm:p-4 dark:border-white/8 dark:bg-black/30">
              <div className="w-full max-w-full overflow-x-auto">
                <GithubActivity
                  username="octocat"
                  variant="heatmap"
                  showTabs={false}
                  className="mx-auto"
                />
              </div>
            </div>
          </div>
        </HomeSpotlightCard>

        {/* 02 · Morph Gallery */}
        <HomeSpotlightCard className="p-6 lg:col-span-5">
          <div className="flex h-full flex-col gap-5">
            <PlayroomTileHeader
              tag="02 · Spatial Layout"
              title="Morph Gallery"
              href={`${APP_ROUTES.COMPONENTS}/morph-gallery`}
            />
            <div className="flex flex-1 min-h-[320px] w-full items-center justify-center overflow-hidden rounded-2xl border border-zinc-200/70 bg-zinc-50/70 p-3 sm:p-4 dark:border-white/8 dark:bg-black/30">
              <div className="w-full">
                <MorphGallery maxItems={6} switchOrientation="horizontal" />
              </div>
            </div>
          </div>
        </HomeSpotlightCard>

        {/* 03 · Invite Field + Emoji Reaction */}
        <HomeSpotlightCard className="p-6 lg:col-span-5">
          <div className="flex h-full flex-col gap-5">
            <PlayroomTileHeader
              tag="03 · Collaboration"
              title="Invite Field & Emoji Reaction"
              href={`${APP_ROUTES.COMPONENTS}/invite-field`}
            />
            <div className="flex flex-1 min-h-[320px] w-full flex-col items-center justify-center gap-7 overflow-visible rounded-2xl border border-zinc-200/70 bg-zinc-50/70 p-4 sm:p-5 dark:border-white/8 dark:bg-black/30">
              <div className="flex w-full justify-center overflow-visible py-4">
                <div className="origin-center scale-[0.6] min-[420px]:scale-[0.7] sm:scale-[0.86] xl:scale-[0.9]">
                  <InviteField />
                </div>
              </div>
              <Separator variant="gradient" className="max-w-[200px]" />
              <div className="flex justify-center">
                <EmojiReaction
                  variant="bar"
                  size="sm"
                  emojis={HOME_PLAYROOM_DATA.emojis}
                  initialCounts={HOME_PLAYROOM_DATA.initialEmojiCounts}
                  spreadCount={8}
                />
              </div>
            </div>
          </div>
        </HomeSpotlightCard>

        {/* 04 · Morphing Chart */}
        <HomeSpotlightCard className="p-6 lg:col-span-4">
          <div className="flex h-full flex-col gap-5">
            <PlayroomTileHeader
              tag="04 · Data Morph"
              title="Morphing Chart"
              href={`${APP_ROUTES.COMPONENTS}/morphing-chart`}
            />
            <div className="flex flex-1 min-h-[320px] items-center justify-center overflow-hidden rounded-2xl border border-zinc-200/70 bg-zinc-50/70 p-4 dark:border-white/8 dark:bg-black/30">
              <div className="scale-[0.82] sm:scale-[0.9]">
                <MorphingChart items={HOME_PLAYROOM_DATA.chartItems} />
              </div>
            </div>
          </div>
        </HomeSpotlightCard>

        {/* Right Column: Two Equal-Height Stacked Blocks */}
        <div className="grid grid-rows-2 gap-5 lg:col-span-3">
          <MiniControlsBlock />

          <Link href={APP_ROUTES.COMPONENTS} className="block h-full">
            <HomeSpotlightCard className="flex h-full flex-col justify-between overflow-hidden p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--theme-primary)]/45">
              <div className="relative flex h-full w-full flex-col justify-end">
                <p className="text-4xl font-semibold tracking-[-0.04em] text-foreground tabular-nums">
                  {ENABLED_COMPONENTS_COUNT} +
                </p>
                <h3 className="mt-1 flex items-center gap-1 text-base font-semibold tracking-tight text-foreground">
                  View all components <ExternalLink className="size-4 text-[var(--palette-5)] transition-transform duration-200" />
                </h3>
                <Image
                  src="/logo-icon.png"
                  alt=""
                  width={256}
                  height={256}
                  loading="lazy"
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 h-48 w-48 max-w-none aspect-square object-contain select-none opacity-20 sm:-top-16 sm:-right-16 sm:h-72 sm:w-72 lg:h-88 lg:w-88"
                />
              </div>
            </HomeSpotlightCard>
          </Link>
        </div>
      </div>
    </section>
  );
}
