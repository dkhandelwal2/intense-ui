"use client";

import React, { useRef } from "react";
import { usePathname } from "next/navigation";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { SiteHeader } from "@/components/layout/site-header";
import { ExpandingFooter } from "@/components/layout/expanding-footer";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { APP_ROUTES } from "@/config/routes";
import { SidebarProvider } from "@/context";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPreviewRevamp = pathname?.startsWith("/preview-revamp");
  const isComponentDocs = pathname?.startsWith(`${APP_ROUTES.COMPONENTS}/`);
  const isErrorPage = pathname === "/404" || pathname === "/500" || pathname === "/503";
  const mainRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress: mainExitProgress } = useScroll({
    target: mainRef,
    offset: ["end end", "end start"],
  });

  const mainOpacity = useTransform(mainExitProgress, [0, 0.55], [1, 0.65]);
  const mainBackdropOpacity = useTransform(mainExitProgress, [0, 0.55], [0, 1]);

  return (
    <SidebarProvider>
      {isPreviewRevamp || isComponentDocs ? (
        <div className="relative h-dvh max-h-dvh w-full flex flex-col bg-background overflow-hidden">
          <SiteHeader />
          <main id="main-content" role="main" className="flex-1 min-h-0 pt-19 md:pt-20 flex flex-col overflow-hidden">
            {children}
          </main>
        </div>
      ) : (
        <div className="relative flex min-h-screen flex-col overflow-clip">
          <SmoothScroll />
          {!isErrorPage && <SiteHeader />}
          <motion.main
            ref={mainRef}
            id="main-content"
            role="main"
            style={
              shouldReduceMotion || isErrorPage
                ? undefined
                : { opacity: mainOpacity }
            }
            className={`relative flex-1 ${!isErrorPage ? "pt-20 z-1" : ""}`}
          >
            {children}
          </motion.main>
          {!shouldReduceMotion && !isErrorPage && (
            <motion.div
              aria-hidden="true"
              style={{ opacity: mainBackdropOpacity }}
              className="pointer-events-none fixed inset-0 z-[5] backdrop-blur-[6px]"
            />
          )}
          {!isPreviewRevamp && !isComponentDocs && !isErrorPage && <ExpandingFooter />}
        </div>
      )}
    </SidebarProvider>
  );
}
