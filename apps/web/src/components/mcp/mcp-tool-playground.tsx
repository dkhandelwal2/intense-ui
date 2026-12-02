"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Bot, Pause, Play, Terminal } from "lucide-react";
import { CodeBlock } from "@/components/docs";
import { MCP_TOOLS, MCP_TOOLS_AUTO_PLAY_INTERVAL_MS } from "@/config/mcp";

export function McpToolPlayground() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeTab, setActiveTab] = useState<"response" | "request">("response");
  const shouldReduceMotion = useReducedMotion();
  const toolListRef = useRef<HTMLDivElement>(null);
  const toolRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const list = toolListRef.current;
    const btn = toolRefs.current[selectedIndex];
    if (!list || !btn || list.scrollWidth <= list.clientWidth) return;

    const targetLeft = btn.offsetLeft - (list.clientWidth - btn.offsetWidth) / 2;
    list.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  }, [selectedIndex, shouldReduceMotion]);

  useEffect(() => {
    if (!isPlaying || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setSelectedIndex((prev) => (prev + 1) % MCP_TOOLS.length);
    }, MCP_TOOLS_AUTO_PLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, shouldReduceMotion]);

  const handleSelectTool = (index: number) => {
    if (index === selectedIndex) {
      setIsPlaying((prev) => !prev);
      return;
    }
    setSelectedIndex(index);
    setIsPlaying(true);
  };

  const activeTool = MCP_TOOLS[selectedIndex] ?? MCP_TOOLS[0];
  const displayedJson =
    activeTab === "response"
      ? activeTool.responsePayload
      : activeTool.requestPayload;

  return (
    <section className="w-full space-y-8">
      {/* Editorial Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-200/80 dark:border-white/[0.08] pb-6">
        <div className="space-y-2 max-w-xl">
          <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-[var(--theme-primary)] uppercase block">
            03 / EXPOSED TOOLS &amp; INSPECTOR
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-[1.05]">
            Inspect what your agent sees.
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-sm leading-relaxed">
          Click any MCP tool to preview the prompt trigger, JSON-RPC call, and structured registry payload returned to your AI assistant.
        </p>
      </div>

      {/* Interactive Split Grid */}
      <div className="rounded-2xl lg:rounded-[24px] border border-zinc-200 dark:border-white/[0.1] bg-white/85 dark:bg-zinc-950/90 shadow-lg shadow-black/[0.03] dark:shadow-black/40 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Tool Selector List (horizontal compact strip on <lg, vertical list on lg+) */}
        <div
          ref={toolListRef}
          className="lg:col-span-5 flex lg:flex-col overflow-x-auto lg:overflow-visible divide-x lg:divide-x-0 lg:divide-y divide-zinc-200/80 dark:divide-white/[0.08] border-b lg:border-b-0 lg:border-r border-zinc-200/80 dark:border-white/[0.08] hide-scrollbar"
        >
          {MCP_TOOLS.map((tool, index) => {
            const isSelected = index === selectedIndex;
            const showPause = isSelected && isPlaying && !shouldReduceMotion;
            return (
              <button
                key={tool.name}
                ref={(el) => {
                  toolRefs.current[index] = el;
                }}
                type="button"
                aria-pressed={isSelected}
                aria-label={
                  showPause ? `Pause ${tool.name}` : `Play ${tool.name}`
                }
                onClick={() => handleSelectTool(index)}
                className={`relative shrink-0 lg:shrink lg:w-full text-left px-4 py-3.5 lg:p-6 transition-colors cursor-pointer flex items-center lg:items-start justify-between gap-3 lg:gap-4 overflow-hidden ${isSelected
                  ? ""
                  : "hover:bg-zinc-50 dark:hover:bg-white/[0.02]"
                  }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId={shouldReduceMotion ? undefined : "mcp-tool-active-bg"}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-zinc-100/80 dark:bg-white/[0.04] pointer-events-none"
                  />
                )}
                <div className="relative z-10 space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full shrink-0 transition-colors duration-200 ${isSelected
                        ? "bg-[var(--theme-primary)]"
                        : "bg-zinc-300 dark:bg-zinc-700"
                        }`}
                    />
                    <span className="font-mono text-xs sm:text-sm font-bold text-zinc-950 dark:text-white whitespace-nowrap lg:truncate">
                      {tool.name}
                    </span>
                  </div>
                  <p className="hidden lg:block text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed pl-4">
                    {tool.summary}
                  </p>
                </div>
                {showPause ? (
                  <Pause
                    className="relative z-10 w-3.5 h-3.5 shrink-0 lg:mt-1 text-[var(--theme-primary)]"
                    aria-hidden="true"
                  />
                ) : (
                  <Play
                    className={`relative z-10 w-3.5 h-3.5 shrink-0 lg:mt-1 transition-colors ${isSelected
                      ? "text-[var(--theme-primary)]"
                      : "text-zinc-400 dark:text-zinc-600"
                      }`}
                    aria-hidden="true"
                  />
                )}
                {showPause && (
                  <motion.div
                    key={`progress-${selectedIndex}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: MCP_TOOLS_AUTO_PLAY_INTERVAL_MS / 1000,
                      ease: "linear",
                    }}
                    style={{ transformOrigin: "left center" }}
                    className="z-10 absolute inset-x-0 bottom-0 h-[2px] bg-[var(--theme-primary)]/70"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Right: Simulated Agent Prompt + JSON-RPC Payload */}
        <div className="lg:col-span-7 bg-zinc-50/80 dark:bg-black flex flex-col">
          {/* Prompt Banner */}
          <div className="px-4 sm:px-5 py-4 border-b border-zinc-200/80 dark:border-zinc-800/90 bg-zinc-100/70 dark:bg-zinc-900/60 flex items-start gap-3">
            <div className="h-7 w-7 rounded-lg bg-[var(--theme-primary)]/12 dark:bg-[var(--theme-primary)]/15 border border-[var(--theme-primary)]/25 dark:border-[var(--theme-primary)]/30 text-[var(--theme-primary)] flex items-center justify-center shrink-0 mt-0.5">
              <Bot className="w-3.5 h-3.5" />
            </div>
            <div className="space-y-1 min-w-0 flex-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block">
                Sample Agent Prompt
              </span>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTool.name}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-1"
                >
                  <p className="text-xs sm:text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    &ldquo;{activeTool.samplePrompt}&rdquo;
                  </p>
                  <p className="lg:hidden text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {activeTool.summary}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Request / Response Tabs */}
          <div className="flex items-center justify-between gap-2 px-5 py-2.5 bg-zinc-100/90 dark:bg-zinc-900/90 border-b border-zinc-200/80 dark:border-zinc-800 text-xs font-mono">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setActiveTab("response")}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${activeTab === "response"
                  ? "bg-white dark:bg-zinc-800 text-emerald-600 dark:text-emerald-400 font-semibold shadow-xs border border-zinc-200/70 dark:border-transparent"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
              >
                Response
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("request")}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${activeTab === "request"
                  ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-semibold shadow-xs border border-zinc-200/70 dark:border-transparent"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
              >
                tools/call
              </button>
            </div>

            <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
              application/json
            </span>
          </div>

          {/* JSON Payload Output */}
          <div className="flex-1 flex flex-col min-h-[260px] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeTool.name}-${activeTab}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 flex flex-col min-h-0"
              >
                <CodeBlock
                  code={displayedJson}
                  language="json"
                  showLineNumbers
                  className="flex-1 rounded-none border-0 shadow-none"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="px-5 py-2.5 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between text-[11px] font-mono text-zinc-500">
            <span className="inline-flex items-center gap-1.5">
              <Terminal className="w-3 h-3 text-[var(--theme-primary)]" />
              <span>stdio transport</span>
            </span>
            <span>200 OK • JSON-RPC 2.0</span>
          </div>
        </div>
      </div>
    </section>
  );
}
