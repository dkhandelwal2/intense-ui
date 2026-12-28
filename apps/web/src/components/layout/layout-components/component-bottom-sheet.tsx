"use client";

import React, { useRef, useEffect, useState } from "react";
import { X } from "lucide-react";
import { SCREEN_BREAKPOINTS } from "../constants";
import { BottomSheet } from "./bottom-sheet";
import { ComponentActiveTab } from "./types";
import { ComponentTabControls } from "./component-tab-controls";
import { ComponentTitleBadge } from "./component-title-badge";

export interface ComponentBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  slug?: string;
  icon?: React.ComponentType<{ className?: string }>;
  activeTab: ComponentActiveTab;
  onTabChange: (tab: ComponentActiveTab) => void;
  children: React.ReactNode;
  hasPlayground?: boolean;
}

export function ComponentBottomSheet({
  isOpen,
  onClose,
  title,
  slug,
  icon,
  activeTab,
  onTabChange,
  children,
  hasPlayground = true,
}: ComponentBottomSheetProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [isMobileViewport, setIsMobileViewport] = useState(true);

  useEffect(() => {
    const syncViewport = () => {
      const mobile = window.innerWidth < SCREEN_BREAKPOINTS.XL;
      setIsMobileViewport(mobile);
      if (!mobile && isOpen) onClose();
    };
    syncViewport();
    window.addEventListener("resize", syncViewport);
    return () => window.removeEventListener("resize", syncViewport);
  }, [isOpen, onClose]);

  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTab, isOpen]);

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      ariaLabel={`${title} inspector`}
      contentRef={contentRef}
      lockBodyScroll={isMobileViewport}
      dragDismissOffset={100}
      dragDismissVelocity={350}
      backdropClassName="z-[60] backdrop-blur-xs xl:hidden"
      panelClassName="z-[71] max-w-none h-[96dvh] sm:h-[88dvh] max-h-[96dvh] rounded-t-[32px] sm:rounded-t-[36px] bg-background/95 dark:bg-[#0c0c0e]/98 border-x-0 border-black/10 dark:border-white/10 shadow-[0_-20px_60px_rgba(0,0,0,0.5)] xl:hidden"
      headerClassName="px-3 sm:px-6 pb-2.5 pt-1 gap-1.5 sm:gap-3 border-zinc-200/80 dark:border-white/10 relative z-20 min-w-0"
      contentClassName="p-3 sm:p-6 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] hide-scrollbar"
      header={
        <>
          <div className="flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden">
            <ComponentTitleBadge
              title={title}
              slug={slug}
              icon={icon}
              showStudioTag={false}
            />
          </div>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <ComponentTabControls
              activeTab={activeTab}
              onTabChange={onTabChange}
              hasPlayground={hasPlayground}
              isBottomBar={true}
              layoutIdPrefix="bottom-sheet"
            />
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors cursor-pointer ml-0.5 touch-manipulation"
              aria-label="Close bottom sheet"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </>
      }
    >
      {children}
    </BottomSheet>
  );
}
