"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Check, Copy, FileCode2 } from "lucide-react";
import { MCP_CLIENTS, type McpClientId } from "@/config/mcp";

export function McpClientSetup() {
  const [selectedId, setSelectedId] = useState<McpClientId>("cursor");
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeClient =
    MCP_CLIENTS.find((c) => c.id === selectedId) ?? MCP_CLIENTS[0];

  useEffect(() => {
    const list = tabListRef.current;
    const btn = tabRefs.current[selectedId];
    if (!list || !btn || list.scrollWidth <= list.clientWidth) return;

    const targetLeft = btn.offsetLeft - (list.clientWidth - btn.offsetWidth) / 2;
    list.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  }, [selectedId, shouldReduceMotion]);

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(activeClient.snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <section id="setup" className="w-full space-y-8 scroll-mt-24">
      {/* Editorial Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-200/80 dark:border-white/[0.08] pb-6">
        <div className="space-y-2 max-w-xl">
          <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-[var(--theme-primary)] uppercase block">
            02 / CLIENT CONFIGURATION
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-[1.05]">
            One server. Every agent.
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-sm leading-relaxed">
          Select your editor or AI assistant below to get the exact config path and drop-in JSON snippet.
        </p>
      </div>

      {/* Unified Setup Card */}
      <div className="rounded-2xl lg:rounded-[24px] border border-zinc-200 dark:border-white/[0.1] bg-white/85 dark:bg-zinc-950/90 shadow-lg shadow-black/[0.03] dark:shadow-black/40 overflow-hidden">
        {/* Integrated Client Tab Bar */}
        <div
          ref={tabListRef}
          role="tablist"
          aria-label="Select MCP client"
          className="flex items-center gap-1 px-3 sm:px-5 py-2.5 border-b border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50/90 dark:bg-zinc-900/70 overflow-x-auto"
        >
          {MCP_CLIENTS.map((client) => {
            const isActive = client.id === activeClient.id;
            return (
              <button
                key={client.id}
                ref={(el) => {
                  tabRefs.current[client.id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedId(client.id);
                  setCopied(false);
                }}
                className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${
                  isActive
                    ? "text-zinc-950 dark:text-white"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="mcp-client-tab"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-white/10 shadow-xs"
                  />
                )}
                <span className="relative z-10">{client.name}</span>
                <span className="relative z-10 hidden sm:inline-flex px-1.5 py-0.5 rounded-md text-[10px] font-mono bg-zinc-100 dark:bg-zinc-950/70 text-zinc-500 dark:text-zinc-400">
                  {client.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Body: Steps (Left) + JSON Snippet (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Setup Steps */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-zinc-200/80 dark:border-white/[0.08]">
            <div className="space-y-4">
              <span className="text-[10px] font-mono font-bold tracking-[0.16em] uppercase text-zinc-400 dark:text-zinc-500 block">
                QUICK SETUP
              </span>

              <AnimatePresence mode="wait">
                <motion.ol
                  key={activeClient.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-3.5"
                >
                  {activeClient.steps.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed"
                    >
                      <span className="h-5 w-5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-[10px] font-mono font-bold text-zinc-700 dark:text-zinc-300 flex items-center justify-center shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </motion.ol>
              </AnimatePresence>
            </div>

            <div className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500">
              Requires Node.js 18+ • Auto-updates via npx @latest
            </div>
          </div>

          {/* Right: JSON Configuration Code Block */}
          <div className="lg:col-span-7 bg-zinc-50/90 dark:bg-black flex flex-col justify-between">
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-zinc-100/90 dark:bg-zinc-900/80 border-b border-zinc-200/80 dark:border-zinc-800 text-xs font-mono text-zinc-600 dark:text-zinc-300">
              <div className="flex items-center gap-2 min-w-0">
                <FileCode2 className="w-3.5 h-3.5 text-[var(--theme-primary)] shrink-0" />
                <span className="truncate">{activeClient.configPath}</span>
              </div>
              <button
                type="button"
                onClick={handleCopySnippet}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-800 hover:bg-zinc-200/70 dark:hover:bg-zinc-700 border border-zinc-200/80 dark:border-transparent text-zinc-700 dark:text-zinc-200 transition-colors cursor-pointer shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                      Copied
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy JSON</span>
                  </>
                )}
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.pre
                key={activeClient.id}
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="p-5 sm:p-6 text-xs sm:text-sm font-mono text-zinc-800 dark:text-zinc-100 overflow-x-auto leading-relaxed flex-1"
              >
                <code>{activeClient.snippet}</code>
              </motion.pre>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
