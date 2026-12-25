"use client";

import React, { useId } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { CaptionBar } from "./caption-bar";
import { DEFAULT_MORPH_ITEMS } from "./constants";
import { LayoutSwitch } from "./layout-switch";
import { MorphCard } from "./morph-card";
import { useMorphGallery } from "./use-morph-gallery";
import type { MorphGalleryProps } from "./types";

export function MorphGallery({
  items = DEFAULT_MORPH_ITEMS,
  maxItems,
  layouts,
  showSwitch,
  switchOrientation = "vertical",
  title,
  lede,
  defaultLayout = "grid",
  layout: controlledLayout,
  onLayoutChange,
  onOpen,
  showCaption = true,
  className,
}: MorphGalleryProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const captionId = useId();
  const state = useMorphGallery({
    items,
    maxItems,
    layouts,
    defaultLayout,
    controlledLayout,
    onLayoutChange,
    onOpen,
  });
  const shouldShowSwitch =
    (showSwitch ?? true) && state.availableOptions.length > 1;

  return (
    <div className={cn("flex w-full max-w-[740px] flex-col gap-2.5", className)}>
      {(title || lede) && (
        <header className="space-y-0.5">
          {title && (
            <h2 className="text-base font-semibold tracking-tight text-zinc-950 dark:text-white">
              {title}
            </h2>
          )}
          {lede && (
            <p className="text-xs text-zinc-500 dark:text-zinc-400">{lede}</p>
          )}
        </header>
      )}

      <div
        className={cn(
          "flex flex-col gap-2.5",
          switchOrientation === "vertical" && "md:flex-row md:items-start"
        )}
      >
        {shouldShowSwitch && (
          <LayoutSwitch
            value={state.activeLayout}
            options={state.availableOptions}
            onChange={state.setLayout}
            orientation={switchOrientation}
            reducedMotion={reducedMotion}
          />
        )}

        <div className="flex min-w-0 flex-1 flex-col gap-2.5">
          <div
            ref={state.stageRef}
            role="group"
            aria-roledescription="gallery"
            aria-describedby={showCaption ? captionId : undefined}
            aria-label={`${state.visibleItems.length} cards in ${state.activeLayout} layout`}
            onPointerDown={state.handlePointerDown}
            onPointerMove={state.handlePointerMove}
            onPointerUp={state.endDrag}
            onPointerCancel={state.endDrag}
            onPointerLeave={state.handlePointerLeave}
            onClick={state.handleStageClick}
            className={cn(
              "relative h-[260px] w-full rounded-2xl border border-zinc-200/90 bg-white shadow-sm sm:h-[310px]",
              "dark:border-white/10 dark:bg-zinc-950/90",
              state.isScrollableList
                ? "overflow-y-auto overflow-x-hidden overscroll-contain [scrollbar-width:thin]"
                : "overflow-hidden",
              state.isDragLayout &&
                !state.openId &&
                (state.isDragging ? "cursor-grabbing" : "cursor-grab")
            )}
            style={{ touchAction: state.isDragLayout ? "none" : "auto" }}
          >
            {state.isScrollableList && (
              <div
                aria-hidden="true"
                className="pointer-events-none w-full"
                style={{ height: state.listContentHeight }}
              />
            )}
            {state.visibleItems.map((item, index) => (
              <MorphCard
                key={item.id}
                item={item}
                index={index}
                layout={state.activeLayout}
                geometry={state.geometries[index]}
                isOpen={state.openId === item.id}
                isFanPeeking={state.activeFanPeekId === item.id}
                isFanReturning={
                  state.fanReturningId === item.id &&
                  state.activeFanPeekId !== item.id
                }
                isTabStop={index === state.safeActiveIndex}
                isDragging={state.isDragging}
                reducedMotion={reducedMotion}
                onActivate={state.handleCardActivate}
                onHoverStart={state.handleCardHoverStart}
                onHoverEnd={state.handleCardHoverEnd}
                onKeyDown={state.handleCardKeyDown}
                registerRef={state.registerCardRef}
              />
            ))}
          </div>

          {showCaption && (
            <CaptionBar
              id={captionId}
              item={state.captionItem}
              itemCount={state.visibleItems.length}
              isOpen={Boolean(state.openId)}
              useFanClickPeek={state.useFanClickPeek}
              layoutMeta={state.activeLayoutMeta}
            />
          )}
        </div>
      </div>
    </div>
  );
}
