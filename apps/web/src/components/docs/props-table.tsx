"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Component, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PropDefinition {
  prop: string;
  type: string;
  defaultValue?: string;
  description: React.ReactNode;
}

export interface PropGroup {
  title?: string;
  description?: string;
  props: PropDefinition[];
}

export interface PropsTableProps {
  groups?: PropGroup[];
  props?: PropDefinition[];
  className?: string;
}

function HighlightText({ text, query }: { text: string; query?: string }) {
  const q = query?.trim();
  if (!q) return <>{text}</>;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));
  const lowerQ = q.toLowerCase();
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === lowerQ ? (
          <mark
            key={i}
            className="rounded-xs bg-amber-300/60 text-amber-950 dark:bg-amber-400/25 dark:text-amber-300 px-0.5 font-semibold"
          >
            {part}
          </mark>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

export function PropItemRow({
  item,
  delay = 0,
  highlightQuery,
}: {
  item: PropDefinition;
  delay?: number;
  highlightQuery?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1],
        delay,
      }}
      className="flex flex-col gap-1.5 border-b border-black/5 dark:border-white/5 pb-3.5 pt-1.5"
    >
      <div className="flex items-center justify-between gap-2 min-w-0">
        <span className="font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">
          <HighlightText text={item.prop} query={highlightQuery} />
        </span>
        <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] border border-[var(--theme-primary)]/20 truncate max-w-[65%] text-right font-medium">
          <HighlightText text={item.type} query={highlightQuery} />
        </span>
      </div>
      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
        {typeof item.description === "string" ? (
          <HighlightText text={item.description} query={highlightQuery} />
        ) : (
          item.description
        )}
      </p>
      {item.defaultValue && item.defaultValue !== "-" && (
        <div className="text-[10px] text-zinc-400 font-mono flex items-center gap-1 pt-0.5">
          <span>default:</span>
          <span className="text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-white/5 px-2 py-0.2 rounded-full">
            <HighlightText text={item.defaultValue} query={highlightQuery} />
          </span>
        </div>
      )}
    </motion.div>
  );
}

function formatComponentTag(title: string) {
  const trimmed = title.trim();
  if (trimmed.startsWith("<") && trimmed.endsWith(">")) {
    return trimmed;
  }
  if (/^[A-Za-z][a-zA-Z0-9]*$/.test(trimmed)) {
    return `<${trimmed} />`;
  }
  return trimmed;
}

function matchesPropQuery(item: PropDefinition, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  const desc = typeof item.description === "string" ? item.description : "";
  return (
    item.prop.toLowerCase().includes(q) ||
    item.type.toLowerCase().includes(q) ||
    (item.defaultValue?.toLowerCase().includes(q) ?? false) ||
    desc.toLowerCase().includes(q)
  );
}

export function PropsTable({ groups, props, className }: PropsTableProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const trimmedQuery = searchQuery.trim();

  const filteredGroups = useMemo(() => {
    if (!groups) return undefined;
    if (!trimmedQuery) return groups;
    return groups
      .map((group) => ({
        ...group,
        props: group.props.filter((item) => matchesPropQuery(item, trimmedQuery)),
      }))
      .filter((group) => group.props.length > 0);
  }, [groups, trimmedQuery]);

  const filteredProps = useMemo(() => {
    if (!props) return undefined;
    if (!trimmedQuery) return props;
    return props.filter((item) => matchesPropQuery(item, trimmedQuery));
  }, [props, trimmedQuery]);

  const hasSource =
    (groups && groups.length > 0) || (props && props.length > 0);

  if (!hasSource) return null;

  const searchBar = (
    <div className="sticky top-0 z-20 -mx-3 px-3 pt-3 pb-2.5 bg-background border-b border-black/5 dark:border-white/[0.06]">
      <div className="relative flex items-center">
        <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-zinc-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search props..."
          aria-label="Search props"
          className="w-full rounded-full border border-zinc-200/80 dark:border-zinc-700/70 bg-zinc-100/85 dark:bg-zinc-800/80 py-1.5 pl-8 pr-8 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-500 transition-colors"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            aria-label="Clear props search"
            className="absolute right-2.5 inline-flex items-center justify-center rounded-full p-0.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
          >
            <X className="h-3 w-3" />
          </button>
        )}
      </div>
    </div>
  );

  if (filteredGroups) {
    return (
      <div className={cn("flex flex-col gap-5 w-full", className)}>
        {searchBar}
        {filteredGroups.length === 0 ? (
          <p className="py-4 text-center text-xs text-zinc-400">
            No props matching &ldquo;{trimmedQuery}&rdquo;
          </p>
        ) : (
          filteredGroups.map((group, groupIdx) => {
            const displayTitle = group.title ? formatComponentTag(group.title) : "";

            return (
              <div key={group.title || groupIdx} className="space-y-2.5">
                {group.title && (
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-center justify-between px-3 py-1.5 rounded-full bg-zinc-100/80 dark:bg-zinc-800/60 border border-zinc-200/70 dark:border-zinc-700/60 shadow-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="p-1 rounded-full bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 border border-indigo-500/20 shrink-0 flex items-center justify-center">
                        <Component className="w-3.5 h-3.5" />
                      </div>
                      <h4 className="font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight truncate">
                        {displayTitle}
                      </h4>
                    </div>
                    <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-zinc-200/70 dark:bg-zinc-700/70 text-zinc-600 dark:text-zinc-300 border border-black/5 dark:border-white/5 shrink-0">
                      {group.props.length} {group.props.length === 1 ? "prop" : "props"}
                    </span>
                  </motion.div>
                )}
                {group.description && (
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 px-1">
                    {group.description}
                  </p>
                )}
                <div className="flex flex-col">
                  {group.props.map((item, itemIdx) => (
                    <PropItemRow
                      key={item.prop}
                      item={item}
                      delay={Math.min(itemIdx * 0.03, 0.12)}
                      highlightQuery={trimmedQuery}
                    />
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
    );
  }

  if (filteredProps) {
    return (
      <div className={cn("flex flex-col gap-4 w-full", className)}>
        {searchBar}
        {filteredProps.length === 0 ? (
          <p className="py-4 text-center text-xs text-zinc-400">
            No props matching &ldquo;{trimmedQuery}&rdquo;
          </p>
        ) : (
          <div className="flex flex-col">
            {filteredProps.map((item, itemIdx) => (
              <PropItemRow
                key={item.prop}
                item={item}
                delay={Math.min(itemIdx * 0.03, 0.12)}
                highlightQuery={trimmedQuery}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return null;
}
