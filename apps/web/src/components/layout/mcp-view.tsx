"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Cpu,
  Terminal,
  Copy,
  Check,
  Search,
  Sparkles,
  Layers,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Bot,
} from "lucide-react";
import { APP_ROUTES } from "@/config/routes";
import { siteConfig } from "@/config/site";

const MCP_CONFIG_SNIPPET = `{
  "mcpServers": {
    "intense-ui": {
      "command": "npx",
      "args": ["-y", "@intense-ui/mcp@latest"]
    }
  }
}`;

const MCP_COMMAND = "npx -y @intense-ui/mcp";

export function McpView() {
  const [copiedSnippet, setCopiedSnippet] = useState(false);
  const [copiedCommand, setCopiedCommand] = useState(false);

  const copySnippet = () => {
    navigator.clipboard.writeText(MCP_CONFIG_SNIPPET);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  const copyCommand = () => {
    navigator.clipboard.writeText(MCP_COMMAND);
    setCopiedCommand(true);
    setTimeout(() => setCopiedCommand(false), 2000);
  };

  return (
    <div className="relative w-full flex flex-col items-center justify-start px-4 sm:px-6 md:px-8 pt-8 sm:pt-12 pb-16 sm:pb-24">
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 w-[340px] sm:w-[700px] h-[300px] sm:h-[450px] bg-gradient-to-tr from-[var(--theme-primary)]/15 via-purple-500/10 to-transparent blur-3xl -z-10 rounded-full" />
      <div className="pointer-events-none absolute bottom-12 right-1/4 w-[260px] sm:w-[480px] h-[260px] sm:h-[480px] bg-pink-500/10 blur-3xl -z-10 rounded-full" />

      <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center text-center space-y-8 sm:space-y-10">
        {/* Badge & Icon */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center space-y-3 sm:space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-white/10 shadow-xs text-xs font-mono font-semibold text-zinc-700 dark:text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--theme-primary)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--theme-primary)]" />
            </span>
            <span>MODEL CONTEXT PROTOCOL • AGENT-NATIVE</span>
          </div>

          <div
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--theme-primary) 12%, transparent)",
              color: "var(--theme-primary)",
            }}
            className="h-14 w-14 sm:h-18 sm:w-18 rounded-2xl sm:rounded-3xl border border-[var(--theme-primary)]/20 flex items-center justify-center shadow-lg shadow-[var(--theme-primary)]/10"
          >
            <Cpu className="w-7 h-7 sm:w-9 sm:h-9" />
          </div>
        </motion.div>

        {/* Header Typography */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4 max-w-2xl"
        >
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-zinc-950 dark:text-white">
            Intense UI MCP
          </h1>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 text-xs font-mono font-bold uppercase tracking-wider text-[var(--theme-primary)]">
            <Bot className="w-3.5 h-3.5" />
            <span>AI Coding Agent Integration</span>
          </div>

          <p className="text-base sm:text-xl font-medium text-zinc-600 dark:text-zinc-300 leading-relaxed pt-2">
            Supercharge Cursor, Claude, Antigravity, and AI assistants with native access to the Intense UI registry.
          </p>

          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-normal leading-relaxed max-w-xl mx-auto">
            The Intense UI Model Context Protocol (MCP) server allows AI agents to inspect component contracts, preview motion physics, and scaffold zero-bloat, production-ready React components directly into your codebase.
          </p>
        </motion.div>

        {/* Quick Launch Command Bar */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-xl"
        >
          <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-zinc-950 dark:bg-zinc-900 text-zinc-100 border border-zinc-800 shadow-xl font-mono text-xs sm:text-sm">
            <div className="flex items-center gap-2.5 truncate">
              <Terminal className="w-4 h-4 text-[var(--theme-primary)] shrink-0" />
              <span className="text-zinc-400 select-none">$</span>
              <span className="truncate">{MCP_COMMAND}</span>
            </div>
            <button
              type="button"
              onClick={copyCommand}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-zinc-200 transition-colors shrink-0 cursor-pointer"
            >
              {copiedCommand ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-bold">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Capabilities 3-Grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 text-left"
        >
          <div className="p-5 sm:p-6 rounded-2xl bg-white/70 dark:bg-zinc-900/60 backdrop-blur-xl border border-zinc-200/80 dark:border-white/10 shadow-lg dark:shadow-2xl dark:shadow-black/40 flex flex-col justify-between space-y-3">
            <div className="flex items-center gap-2 text-[var(--theme-primary)]">
              <Search className="w-4 h-4 shrink-0" />
              <span className="text-xs font-mono uppercase tracking-wider font-bold">
                Smart Registry Search
              </span>
            </div>
            <div className="space-y-1.5">
              <h3 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
                Physics-Aware Querying
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Agents query components by motion model, layout paradigm, or keyword (e.g. &quot;fluid stacking card with spring damping&quot;).
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-white/70 dark:bg-zinc-900/60 backdrop-blur-xl border border-zinc-200/80 dark:border-white/10 shadow-lg dark:shadow-2xl dark:shadow-black/40 flex flex-col justify-between space-y-3">
            <div className="flex items-center gap-2 text-emerald-500 dark:text-emerald-400">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span className="text-xs font-mono uppercase tracking-wider font-bold">
                Zero Hallucinations
              </span>
            </div>
            <div className="space-y-1.5">
              <h3 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
                Validated AST Source
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Fetches pristine, compiler-verified TypeScript code with verified Tailwind classes and Framer Motion spring presets.
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-white/70 dark:bg-zinc-900/60 backdrop-blur-xl border border-zinc-200/80 dark:border-white/10 shadow-lg dark:shadow-2xl dark:shadow-black/40 flex flex-col justify-between space-y-3">
            <div className="flex items-center gap-2 text-purple-500 dark:text-purple-400">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span className="text-xs font-mono uppercase tracking-wider font-bold">
                Schema &amp; Prop Injection
              </span>
            </div>
            <div className="space-y-1.5">
              <h3 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
                Contextual Contracts
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Provides explicit prop typings, accessibility keys, and variant definitions directly into your agent&apos;s context window.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Configuration Snippet Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-2xl text-left"
        >
          <div className="rounded-2xl bg-zinc-950 dark:bg-black border border-zinc-800 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-900/80 border-b border-zinc-800 text-xs font-mono text-zinc-400">
              <span>claude_desktop_config.json / .cursor/mcp.json</span>
              <button
                type="button"
                onClick={copySnippet}
                className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
              >
                {copiedSnippet ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedSnippet ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <pre className="p-4 sm:p-5 text-xs sm:text-sm font-mono text-zinc-200 overflow-x-auto leading-relaxed">
              <code>{MCP_CONFIG_SNIPPET}</code>
            </pre>
          </div>
        </motion.div>

        {/* Navigation Actions */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-3 pt-2"
        >
          <Link
            href={APP_ROUTES.DOCS}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-xs sm:text-sm font-semibold hover:opacity-90 transition-all shadow-md cursor-pointer group"
          >
            <BookOpen className="w-4 h-4" />
            <span>Documentation</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          <Link
            href={APP_ROUTES.COMPONENTS}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200 hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/50 transition-all shadow-xs cursor-pointer"
          >
            <Layers className="w-4 h-4" />
            <span>Browse Components</span>
          </Link>

          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200 hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/50 transition-all shadow-xs cursor-pointer"
          >
            <span>GitHub Repository</span>
          </a>
        </motion.div>
      </div>
    </div>
  );
}
