"use client";

import React from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { AccordionShowcase } from "@/components/showcases/accordion/accordion-showcase";
import { BreadcrumbShowcase } from "@/components/showcases/breadcrumb/breadcrumb-showcase";
import { NavbarShowcase } from "@/components/showcases/nav-bar/navbar-showcase";
import { NavbarGooey } from "@/components/ui/nav-bar";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Skeleton } from "@/components/ui/skeleton";
import { ColorGrid } from "@/components/ui/color-grid";
import { toast } from "@/components/ui/toast";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Tooltip } from "@/components/ui/tooltip";
import { GithubActivityHeatmap } from "@/components/ui/github-activity";
import { SignaturePad } from "@/components/ui/signature-pad";
import { Barcode } from "@/components/ui/barcode";
import { ProgressCircular } from "@/components/ui/progress";
import { StepCarousel } from "@/components/ui/step-carousel";
import { Timer } from "@/components/ui/timer";
import { Recorder } from "@/components/ui/recorder";
import { ScratchCard } from "@/components/ui/scratch-card";
import { EmojiReaction } from "@/components/ui/emoji-reaction";
import { TagPicker } from "@/components/ui/tag-picker";
import { InviteField } from "@/components/ui/invite-field";
import { MorphGallery } from "@/components/ui/morph-gallery";
import { RevealCopy } from "@/components/ui/reveal-copy";
import { PhoneInput } from "@/components/ui/phone-input";
import { MorphingChart } from "@/components/ui/morphing-chart";

// ---------------------------------------------------------------------------
// Compact mini-card previews (used in index grid / listing cards)
// ---------------------------------------------------------------------------

function SliderInteractivePreview() {
  const [val, setVal] = React.useState(50);
  return (
    <div className="w-full max-w-[220px] flex flex-col gap-2 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-background/50">
      <div className="flex justify-between text-[11px] font-mono text-zinc-500">
        <span>Volume</span>
        <span>{val}%</span>
      </div>
      <Slider value={val} min={0} max={100} onChange={setVal} />
    </div>
  );
}

const AccordionMiniCardPreview = (
  <div className="w-full max-w-[220px] text-xs">
    <Accordion type="single" defaultValue="preview" className="w-full">
      <AccordionItem value="preview" className="border-b border-zinc-200 dark:border-zinc-800">
        <AccordionTrigger className="py-2 px-1 text-xs hover:no-underline font-medium">
          Is it animated?
        </AccordionTrigger>
        <AccordionContent className="px-1 pb-2 text-[11px] text-zinc-500 dark:text-zinc-400">
          Yes, smoothly animated with Framer Motion physics.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  </div>
);

const ButtonCardPreview = (
  <div className="flex flex-wrap items-center justify-center gap-3 p-4">
    <Button variant="default">Default</Button>
    <Button variant="glow">Glowing Hover</Button>
  </div>
);

function SwitchInteractivePreview() {
  const [checked, setChecked] = React.useState(true);
  return (
    <div className="flex items-center justify-center scale-90">
      <Switch checked={checked} onChange={setChecked} size="md" />
    </div>
  );
}

const TooltipCardPreview = (
  <div className="flex items-center justify-center p-4">
    <Tooltip content="3D Interactive Tooltip" position="top">
      <button className="px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-background/80 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-medium transition-colors cursor-pointer">
        Hover over me
      </button>
    </Tooltip>
  </div>
);

const SeparatorCardPreview = (
  <div className="w-full max-w-[220px] flex flex-col gap-3 py-2 items-center justify-center">
    <div className="w-full flex items-center justify-between text-[10px] font-mono text-zinc-500">
      <span>gradient</span>
      <span>glow</span>
    </div>
    <Separator />
    <Separator glow />
    <Separator variant="dashed" />
  </div>
);

const BreadcrumbCardPreview = (
  <div className="w-full max-w-[280px] p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-background/50 backdrop-blur-xs flex items-center justify-center">
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild><span>Docs</span></BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink asChild><span>Components</span></BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  </div>
);

const SkeletonCardPreview = (
  <div className="w-full max-w-[240px] p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-background/50 backdrop-blur-xs flex items-center gap-3">
    <Skeleton className="w-10 h-10 rounded-full" />
    <div className="flex-1 flex flex-col gap-2">
      <Skeleton className="h-3.5 w-3/4 rounded-md" />
      <Skeleton className="h-3 w-1/2 rounded-md" />
    </div>
  </div>
);

const ColorGridCardPreview = (
  <div className="p-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-background/50 backdrop-blur-xs flex items-center justify-center">
    <ColorGrid value="var(--theme-primary)" onChange={() => { }} onClear={() => { }} />
  </div>
);

const NavBarCardPreview = (
  <NavbarGooey
    items={[
      { id: "home", label: "Home", icon: "🏠" },
      { id: "explore", label: "Explore", icon: "🧭" },
      { id: "profile", label: "Profile", icon: "👤" },
    ]}
    size="sm"
  />
);

const GithubActivityCardPreview = (
  <div className="w-full max-w-[440px] flex items-center justify-center overflow-x-auto no-scrollbar">
    <GithubActivityHeatmap weeksCount={14} showLegend={false} showMonthLabels={false} />
  </div>
);

const SignaturePadCardPreview = (
  <div className="w-full flex items-center justify-center">
    <SignaturePad buttonLabel="Start Signing" />
  </div>
);

const BarcodeCardPreview = (
  <div className="flex items-center justify-center scale-90">
    <Barcode
      value="https://intense-ui.vercel.app"
      format="qr"
      height={96}
    />
  </div>
);

const ProgressCardPreview = (
  <div className="flex items-center justify-center gap-4">
    <ProgressCircular value={74} size={84} strokeWidth={8} showValue />
  </div>
);

const StepCarouselCardPreview = (
  <div className="flex items-center justify-center scale-90">
    <StepCarousel totalSteps={4} defaultStep={1} size="sm" />
  </div>
);

const TimerCardPreview = (
  <div className="flex items-center justify-center scale-[0.72]">
    <Timer variant="island" initialSeconds={90} />
  </div>
);

const RecorderCardPreview = (
  <div className="flex items-center justify-center scale-[0.75]">
    <Recorder />
  </div>
);

const ScratchCardCardPreview = (
  <div className="flex items-center justify-center scale-[0.72]">
    <ScratchCard
      width={240}
      height={140}
      variant="gift-ribbon"
      foilPreset="silver"
      coverText="Scratch to unwrap"
      showProgress={false}
      showReset={false}
    >
      <div className="flex flex-col items-center justify-center gap-1 p-3 text-center">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-amber-500">
          Reward
        </span>
        <span className="font-mono text-lg font-bold tracking-wider text-foreground">
          INTENSE30
        </span>
      </div>
    </ScratchCard>
  </div>
);

const EmojiReactionCardPreview = (
  <div className="flex items-center justify-center scale-[0.82]">
    <EmojiReaction
      variant="bar"
      size="sm"
      spreadCount={8}
      showCounts={false}
      emojis={["❤️", "🔥", "🎉", "😂", "🚀"]}
    />
  </div>
);

const TagPickerCardPreview = (
  <div className="flex w-full max-w-[320px] items-center justify-center scale-[0.82]">
    <TagPicker
      size="sm"
      tags={[
        "Node",
        "JavaScript",
        "Express",
        "React",
        "Vue",
        "Next",
        "TypeScript",
        "Svelte",
      ]}
    />
  </div>
);

const InviteFieldCardPreview = (
  <div className="flex w-full items-center justify-center scale-[0.84]">
    <InviteField />
  </div>
);

const RevealCopyCardPreview = (
  <div className="flex w-full items-center justify-center scale-[0.9]">
    <RevealCopy value="4485 1996 2057 7516" />
  </div>
);

const MorphGalleryCardPreview = (
  <div className="pointer-events-none flex h-full w-full items-center justify-center overflow-hidden">
    <div className="w-[460px] shrink-0 origin-center scale-[0.68]">
      <MorphGallery
        maxItems={5}
        layouts={["fan"]}
        showCaption={false}
      />
    </div>
  </div>
);

const PhoneInputCardPreview = (
  <div className="flex w-full items-center justify-center scale-[0.82]">
    <PhoneInput defaultCountry="US" defaultValue="+14155550132" />
  </div>
);

const MorphingChartCardPreview = (
  <div className="flex w-full items-center justify-center scale-[0.76]">
    <MorphingChart />
  </div>
);

const ToastCardPreview = (
  <div className="relative flex w-full max-w-[230px] flex-col items-center justify-center pt-3">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 h-11 w-[82%] rounded-2xl border border-zinc-200/70 bg-white/70 dark:border-white/[0.08] dark:bg-zinc-900/70"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-1.5 h-11 w-[91%] rounded-2xl border border-zinc-200/80 bg-white/85 dark:border-white/[0.1] dark:bg-zinc-900/85"
    />
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toast.success("Copied to clipboard!", {
          description: "Ready to paste in your project.",
        });
      }}
      className="relative z-10 flex h-12 w-full cursor-pointer items-center gap-2.5 overflow-hidden rounded-2xl border border-emerald-500/25 bg-white px-3 text-left shadow-md transition-transform hover:-translate-y-0.5 active:scale-[0.98] dark:bg-[#141418]"
    >
      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[11.5px] font-semibold text-zinc-900 dark:text-zinc-100">
          Changes saved
        </p>
        <p className="truncate text-[10px] text-zinc-500 dark:text-zinc-400">
          Click to fire live toast
        </p>
      </div>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[2px] bg-emerald-500/70"
      />
    </button>
  </div>
);

// ---------------------------------------------------------------------------
// Card-grid mini previews — keyed by both title-case name and slug
// ---------------------------------------------------------------------------
export const componentPreviews: Record<string, React.ReactNode> = {
  // Title-cased
  "Accordion": AccordionMiniCardPreview,
  "Barcode / QR Code": BarcodeCardPreview,
  "Button": ButtonCardPreview,
  "Switch": <SwitchInteractivePreview />,
  "Slider": <SliderInteractivePreview />,
  "Tooltip": TooltipCardPreview,
  "Separator": SeparatorCardPreview,
  "Breadcrumb": BreadcrumbCardPreview,
  "Skeleton": SkeletonCardPreview,
  "Color Grid": ColorGridCardPreview,
  "Color Palette": ColorGridCardPreview,
  "Nav Bar": NavBarCardPreview,
  "Navbar": NavBarCardPreview,
  "Progress": ProgressCardPreview,
  "Step Carousel": StepCarouselCardPreview,
  "Timer": TimerCardPreview,
  "Github Activity": GithubActivityCardPreview,
  "GitHub Activity": GithubActivityCardPreview,
  // Slug-cased
  "accordion": AccordionMiniCardPreview,
  "barcode": BarcodeCardPreview,
  "button": ButtonCardPreview,
  "switch": <SwitchInteractivePreview />,
  "slider": <SliderInteractivePreview />,
  "tooltip": TooltipCardPreview,
  "separator": SeparatorCardPreview,
  "breadcrumb": BreadcrumbCardPreview,
  "skeleton": SkeletonCardPreview,
  "progress": ProgressCardPreview,
  "step-carousel": StepCarouselCardPreview,
  "timer": TimerCardPreview,
  "color-grid": ColorGridCardPreview,
  "color-palette": ColorGridCardPreview,
  "nav-bar": NavBarCardPreview,
  "navbar": NavBarCardPreview,
  "github-activity": GithubActivityCardPreview,
  "Signature Pad": SignaturePadCardPreview,
  "signature-pad": SignaturePadCardPreview,
  "Recorder": RecorderCardPreview,
  "recorder": RecorderCardPreview,
  "Scratch Card": ScratchCardCardPreview,
  "scratch-card": ScratchCardCardPreview,
  "Emoji Reaction": EmojiReactionCardPreview,
  "emoji-reaction": EmojiReactionCardPreview,
  "Tag Picker": TagPickerCardPreview,
  "tag-picker": TagPickerCardPreview,
  "Invite Field": InviteFieldCardPreview,
  "invite-field": InviteFieldCardPreview,
  "Reveal Copy": RevealCopyCardPreview,
  "reveal-copy": RevealCopyCardPreview,
  "Morph Gallery": MorphGalleryCardPreview,
  "morph-gallery": MorphGalleryCardPreview,
  "Phone Input": PhoneInputCardPreview,
  "phone-input": PhoneInputCardPreview,
  "Morphing Chart": MorphingChartCardPreview,
  "morphing-chart": MorphingChartCardPreview,
  "Toast": ToastCardPreview,
  "toast": ToastCardPreview,
};

// ---------------------------------------------------------------------------
// Full-page rich showcase registry (used on /docs/components/[slug] pages)
// Each entry is a zero-arg React component that renders the full showcase.
// To add a new component: add one entry here — no if-chains needed.
// ---------------------------------------------------------------------------
const FULL_PAGE_SHOWCASE_REGISTRY: Record<string, React.ComponentType> = {
  "accordion": AccordionShowcase,
  "breadcrumb": BreadcrumbShowcase,
  "nav-bar": NavbarShowcase,
  "navbar": NavbarShowcase,
};

// ---------------------------------------------------------------------------
// ComponentPreview — entry point for /docs/components/[slug]/page.tsx
// ---------------------------------------------------------------------------
export function ComponentPreview({
  name,
  slug,
}: {
  name?: string;
  slug?: string;
}) {
  const cleanSlug = (slug || "").toLowerCase().trim();
  const cleanName = (name || "").toLowerCase().replace(/\s+/g, "-").trim();

  // 1. Check full-page showcase registry first (rich multi-card interactive views)
  const FullPageShowcase =
    FULL_PAGE_SHOWCASE_REGISTRY[cleanSlug] ||
    FULL_PAGE_SHOWCASE_REGISTRY[cleanName];

  if (FullPageShowcase) {
    return <FullPageShowcase />;
  }

  // 2. Fall back to compact mini-card preview wrapped in a centred container
  const preview =
    componentPreviews[name || ""] ||
    componentPreviews[slug || ""] ||
    componentPreviews[cleanName] ||
    componentPreviews[cleanSlug];

  return (
    <div className="flex items-center justify-center min-h-[50vh] w-full p-4 lg:p-10">
      {preview ?? (
        <div className="text-muted-foreground text-center">
          Interactive preview coming soon
        </div>
      )}
    </div>
  );
}
