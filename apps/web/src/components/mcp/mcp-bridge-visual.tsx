"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Bot, CheckCircle2, Sparkles, Terminal } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";

type DemoKey = "switch" | "slider" | "button";

interface DemoScenario {
  readonly key: DemoKey;
  readonly label: string;
  readonly prompt: string;
  readonly toolCall: string;
  readonly resolvedFile: string;
  readonly jsxPreview: string;
}

const SCENARIOS: readonly DemoScenario[] = [
  {
    key: "switch",
    label: "3D Switch",
    prompt: "Add a tactile 3D rocker switch with spring physics",
    toolCall: 'get_component_source({ slug: "switch" })',
    resolvedFile: "components/ui/switch/index.tsx",
    jsxPreview: `<Switch
  variant="rocker"
  checked={enabled}
  onChange={setEnabled}
/>`,
  },
  {
    key: "slider",
    label: "Spring Slider",
    prompt: "Give me a smooth spring-tracked slider for opacity",
    toolCall: 'get_component_source({ slug: "slider" })',
    resolvedFile: "components/ui/slider/index.tsx",
    jsxPreview: `<Slider
  value={opacity}
  onChange={setOpacity}
  min={0}
  max={100}
/>`,
  },
  {
    key: "button",
    label: "Confirm Button",
    prompt: "Scaffold a two-step confirmation action button",
    toolCall: 'get_component_source({ slug: "button" })',
    resolvedFile: "components/ui/button/index.tsx",
    jsxPreview: `<Button
  variant="confirm"
  confirmAction="confirm"
  onConfirm={handleConfirm}
/>`,
  },
] as const;

export function McpBridgeVisual() {
  const [activeKey, setActiveKey] = useState<DemoKey>("switch");
  const [switchChecked, setSwitchChecked] = useState(true);
  const [sliderValue, setSliderValue] = useState(68);
  const [confirmCount, setConfirmCount] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const current = SCENARIOS.find((s) => s.key === activeKey) ?? SCENARIOS[0];

  return (
    <div className="relative w-full max-w-5xl mx-auto">
      {/* Ambient Halo Behind Window */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 bg-gradient-to-tr from-[var(--theme-primary)]/15 via-purple-500/10 to-emerald-500/10 blur-3xl opacity-60 dark:opacity-45 -z-10 rounded-[36px]"
      />

      <div className="rounded-2xl lg:rounded-[24px] border border-zinc-200/90 dark:border-white/[0.12] bg-white/95 dark:bg-zinc-950/95 backdrop-blur-2xl shadow-2xl shadow-black/[0.08] dark:shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)] overflow-hidden">
        {/* Top Window Chrome + Scenario Tabs */}
        <div className="px-4 sm:px-5 py-3 border-b border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50/90 dark:bg-zinc-900/70 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            </div>
            <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
              @intense-ui/mcp • agent-sandbox
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Choose MCP component example"
            className="flex items-center gap-1 p-1 rounded-xl bg-zinc-200/70 dark:bg-zinc-950 border border-zinc-200 dark:border-white/[0.08] overflow-x-auto max-w-full"
          >
            {SCENARIOS.map((item) => {
              const isActive = item.key === activeKey;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveKey(item.key)}
                  className={`relative px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? "text-zinc-950 dark:text-white"
                      : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="mcp-hero-demo-tab"
                      transition={{ type: "spring", stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-white dark:bg-zinc-800 shadow-xs border border-zinc-200/80 dark:border-white/10"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Prompt Input Strip */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-zinc-200/80 dark:border-white/[0.08] flex items-center justify-between gap-3 bg-white dark:bg-zinc-950">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-7 w-7 rounded-lg bg-[var(--theme-primary)]/12 text-[var(--theme-primary)] border border-[var(--theme-primary)]/25 flex items-center justify-center shrink-0">
              <Bot className="w-3.5 h-3.5" />
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={current.key}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="text-xs sm:text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate"
              >
                &ldquo;{current.prompt}&rdquo;
              </motion.p>
            </AnimatePresence>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono font-semibold text-emerald-600 dark:text-emerald-400 shrink-0">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>MCP Resolved</span>
          </span>
        </div>

        {/* Split Stage: MCP Trace & Code (Left) | Live Interactive Component (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Agent MCP Trace & Generated Code */}
          <div className="lg:col-span-6 p-5 sm:p-6 bg-zinc-50/80 dark:bg-black/60 border-b lg:border-b-0 lg:border-r border-zinc-200/80 dark:border-white/[0.08] flex flex-col justify-between gap-5 text-left">
            <div className="space-y-2.5 font-mono text-[11px]">
              <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span className="truncate">{current.toolCall}</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
                <Terminal className="w-3.5 h-3.5 text-[var(--theme-primary)] shrink-0" />
                <span className="truncate">Fetched {current.resolvedFile}</span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.pre
                key={current.key}
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="p-4 rounded-xl bg-white dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-white/[0.08] font-mono text-xs text-zinc-800 dark:text-zinc-200 overflow-x-auto leading-relaxed"
              >
                <code>{current.jsxPreview}</code>
              </motion.pre>
            </AnimatePresence>
          </div>

          {/* Right: Live Interactive Component Canvas */}
          <div
            className="lg:col-span-6 p-8 sm:p-10 flex flex-col items-center justify-center gap-4 min-h-[220px] relative bg-white dark:bg-zinc-950"
            style={{
              backgroundImage:
                "radial-gradient(rgba(128,128,128,0.2) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          >
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-[10px] font-mono font-semibold text-zinc-500 dark:text-zinc-400">
              <Sparkles className="w-3 h-3 text-[var(--theme-primary)]" />
              <span>LIVE INTERACTIVE OUTPUT — TRY IT</span>
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.key}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="w-full flex flex-col items-center justify-center gap-3 py-2"
              >
                {activeKey === "switch" && (
                  <div className="flex flex-col items-center gap-3">
                    <Switch
                      variant="rocker"
                      size="lg"
                      checked={switchChecked}
                      onChange={setSwitchChecked}
                    />
                    <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                      state: {switchChecked ? "enabled" : "disabled"}
                    </span>
                  </div>
                )}

                {activeKey === "slider" && (
                  <div className="w-full max-w-[260px] space-y-2">
                    <Slider
                      value={sliderValue}
                      onChange={setSliderValue}
                      min={0}
                      max={100}
                    />
                    <div className="text-center text-[11px] font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
                      opacity: {sliderValue}%
                    </div>
                  </div>
                )}

                {activeKey === "button" && (
                  <div className="flex flex-col items-center gap-3">
                    <Button
                      variant="confirm"
                      confirmAction="confirm"
                      onConfirm={() => setConfirmCount((c) => c + 1)}
                    />
                    <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
                      confirmed {confirmCount}x
                    </span>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
