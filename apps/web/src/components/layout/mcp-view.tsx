"use client";

import { useRef } from "react";
import { McpHero } from "@/components/mcp/mcp-hero";
import { McpClientSetup } from "@/components/mcp/mcp-client-setup";
import { McpToolPlayground } from "@/components/mcp/mcp-tool-playground";
import { McpCapabilities } from "@/components/mcp/mcp-capabilities";

export function McpView() {
  const setupRef = useRef<HTMLDivElement>(null);

  const handleScrollToSetup = () => {
    setupRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative w-full flex flex-col items-center justify-start px-4 sm:px-6 md:px-8 pt-6 sm:pt-10 pb-20 sm:pb-28">
      {/* Subtle Top Radial Atmosphere */}
      <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[520px] sm:w-[920px] h-[340px] bg-gradient-to-b from-[var(--theme-primary)]/[0.06] to-transparent blur-3xl -z-10" />

      <div className="relative w-full max-w-6xl mx-auto flex flex-col items-center space-y-20 sm:space-y-24">
        <McpHero onConnectClick={handleScrollToSetup} />

        <div ref={setupRef} className="w-full scroll-mt-24">
          <McpClientSetup />
        </div>

        <McpToolPlayground />

        <McpCapabilities />
      </div>
    </div>
  );
}
