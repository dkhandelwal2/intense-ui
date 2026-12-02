"use client";

import React from "react";
import { usePathname } from "next/navigation";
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
          <main id="main-content" role="main" className={`relative flex-1 min-h-dvh ${!isErrorPage ? "pt-20 z-1" : ""}`}>
            {children}
          </main>
          {!isPreviewRevamp && !isComponentDocs && !isErrorPage && <ExpandingFooter />}
        </div>
      )}
    </SidebarProvider>
  );
}
