"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity } from "lucide-react";
import { cn } from "@/lib/utils";
import { useComponentPlayground } from "@/context/playground-context";
import { PlaygroundReorderIcon } from "@/components/showcases/common";
import { StagePreviewCardProps } from "../types";
import { AnimatedCodeIcon, AnimatedTerminalIcon } from "@/assets/icons";
import { STEP_CAROUSEL_ANIMATIONS } from "@/components/ui/step-carousel";
import { WidgetCapsule } from "../widgets";
import { useWidgetSettings } from "@/hooks/use-widget-settings";

export const StagePreviewCard = React.memo(function StagePreviewCard({
  slug,
  title,
  activeTocId,
  currentTocLabel,
  isCustomizing,
  setIsCustomizing,
  activeVariantName,
  activeScale,
  renderStagePreview,
  handleViewCode,
  onOpenPlayground,
  isCodeOpened,
  isDesktop = false,
  animation,
  className,
  children,
}: StagePreviewCardProps) {
  const displayLabel = currentTocLabel || title;
  const { activeDeckCard, isBottomSheetOpen, bottomSheetTab } = useComponentPlayground();
  const { settings } = useWidgetSettings();
  const showIslandNotch = !isDesktop && settings.showDynamicIsland;
  const isCodeOpen = isCodeOpened !== undefined ? isCodeOpened : isDesktop ? activeDeckCard === 6 : isBottomSheetOpen && bottomSheetTab === "code";
  const isFirstMountRef = React.useRef(true);

  React.useEffect(() => {
    isFirstMountRef.current = false;
  }, []);

  return (
    <div
      className={cn(
        "flex flex-col justify-between relative select-none w-full p-4",
        isDesktop
          ? "h-full rounded-3xl overflow-visible"
          : cn(
              "px-2 min-h-[calc(100vh-180px)] h-auto rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 shadow-sm gap-2 sm:gap-4 shrink-0 sm-container overflow-visible",
              showIslandNotch ? "pt-12 sm:pt-12" : "pt-4"
            ),
        className
      )}
    >
      {/* Dynamic Island Notch on top of the larger card (Responsive Mode) */}
      {showIslandNotch && (
        <div className="absolute top-[8px] left-1/2 -translate-x-1/2 z-30 pointer-events-auto">
          <WidgetCapsule variant="island" />
        </div>
      )}

      {/* Background Dot Grid for Mobile Mode */}
      {!isDesktop && (
        <div aria-hidden="true" className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06] pointer-events-none [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:16px_16px]" />
      )}

      {/* Stage Header */}
      <div className="relative z-10 flex items-center justify-between w-full shrink-0">
        <div className="flex items-center gap-2 sm:gap-2.5">
          <div className="px-3 py-1 rounded-full bg-zinc-100/90 dark:bg-black/70 border border-zinc-700/60 dark:border-zinc-800 text-[11px] font-mono flex items-center gap-1.5 shadow-xs backdrop-blur-md">
            {/* <Terminal className="w-3.5 h-3.5 text-[var(--theme-primary)] shrink-0 animate-pulse" /> */}
            <AnimatedTerminalIcon size="sm" lineStroke="var(--theme-primary)" polylineStroke="var(--palette-1)" />
            <span className="text-black dark:text-white font-medium">{title || slug}</span>
            {/* <span className="font-bold text-white tracking-wide">{isCustomizing ? "customization" : activeTocId}</span> */}
          </div>
        </div>

        <div className="text-[11px] font-mono text-muted-foreground flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
          <span className="text-foreground/90 font-medium cursor-pointer">{displayLabel}</span>
        </div>
      </div>

      {/* Center Presentation Stage */}
      <div className={cn(
        "relative z-10 flex flex-col items-center justify-center py-1 sm:py-2",
        isDesktop ? "flex-1 min-h-0 overflow-visible" : "w-full my-auto"
      )}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={isCustomizing ? "customization" : activeTocId}
            variants={animation ? STEP_CAROUSEL_ANIMATIONS[animation] : undefined}
            initial={isFirstMountRef.current ? false : (animation ? "initial" : false)}
            animate={animation ? "animate" : { opacity: 1, scale: 1, y: 0 }}
            exit={animation ? "exit" : { opacity: 0, scale: 0.94, y: -8 }}
            transition={animation ? { type: "spring", stiffness: 320, damping: 26 } : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center justify-center w-full my-auto"
          >
            <div
              className={cn(
                "relative z-30 rounded-3xl transition-all duration-300 flex items-center justify-center",
                isDesktop
                  ? "w-full max-w-[890px] h-full shadow-md backdrop-blur-xl p-2 overflow-visible"
                  : "w-full max-w-[620px] rounded-2xl shadow-xs backdrop-blur-xl"
              )}
            >
              <div className={cn(
                "w-full flex items-start justify-center",
                isDesktop ? "h-full overflow-visible" : "h-auto"
              )}>
                {renderStagePreview()}
              </div>
            </div>

            {/* Live Feedback Status Pill */}
            <div className="mt-2.5 sm:mt-3 flex items-center gap-2 px-3 py-1 rounded-full bg-muted/80 border border-border text-[10.5px] font-mono text-muted-foreground shrink-0 z-10">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Variant:</span>
              <strong className="text-foreground capitalize">{activeVariantName}</strong>
              <span className="text-muted-foreground/60">•</span>
              <span>Scale:</span>
              <strong className="text-foreground uppercase">{activeScale}</strong>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Quick Action Controls */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-2 pt-2 pb-1 shrink-0">
        {isCustomizing && (
          <button type="button" onClick={() => setIsCustomizing(false)} className="px-3.5 py-1.5 rounded-xl bg-zinc-900/90 text-white hover:bg-zinc-800 text-xs font-mono border border-zinc-700 shadow-md transition-all cursor-pointer">
            Exit to {displayLabel}
          </button>
        )}
        {onOpenPlayground && (
          <button type="button" onClick={onOpenPlayground} className="px-3.5 py-1.5 border border-zinc-200 dark:border-zinc-800 rounded-lg text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-all cursor-pointer">
            <PlaygroundReorderIcon size="sm" className="text-white dark:text-black" />
            <span>Playground Studio</span>
          </button>
        )}
        {handleViewCode && (
          <button
            type="button"
            onClick={isCodeOpen ? undefined : handleViewCode}
            disabled={isCodeOpen}
            className={cn("px-3.5 py-1.5 rounded-xl text-xs font-medium border shadow-xs flex items-center gap-1.5 transition-all select-none", isCodeOpen ? "bg-zinc-100/50 dark:bg-zinc-800/40 text-muted-foreground/40 border-border/40 opacity-40 cursor-not-allowed pointer-events-none" : "bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-foreground border-border cursor-pointer hover:scale-105 active:scale-95")}
            title={isCodeOpen ? "Source code is already open" : "View source code"}
            aria-disabled={isCodeOpen}
          >
            <AnimatedCodeIcon size="sm" />
            <span>View Code</span>
          </button>
        )}
      </div>

      {children}
    </div>
  );
});
