"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  CornerDownLeft,
  Info,
  Layers,
  Loader2,
  RotateCcw,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  subscribeToasts,
  toast,
  type ToastPosition,
  type ToastVariant,
} from "@/components/ui/toast";
import { cn } from "@/lib/utils";

const POSITION_NODES: ReadonlyArray<{
  id: ToastPosition;
  label: string;
  dotClass: string;
}> = [
  { id: "top-left", label: "Top Left", dotClass: "top-3 left-3" },
  { id: "top-center", label: "Top Center", dotClass: "top-3 left-1/2 -translate-x-1/2" },
  { id: "top-right", label: "Top Right", dotClass: "top-3 right-3" },
  { id: "bottom-left", label: "Bottom Left", dotClass: "bottom-3 left-3" },
  { id: "bottom-center", label: "Bottom Center", dotClass: "bottom-3 left-1/2 -translate-x-1/2" },
  { id: "bottom-right", label: "Bottom Right", dotClass: "bottom-3 right-3" },
];

const VARIANT_OPTIONS: ReadonlyArray<{
  id: Exclude<ToastVariant, "loading">;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  activeClass: string;
  defaultMsg: string;
  defaultDesc: string;
}> = [
  {
    id: "default",
    label: "Default",
    icon: Sparkles,
    activeClass: "bg-[var(--theme-primary)] text-white",
    defaultMsg: "Changes saved",
    defaultDesc: "Your preferences have been updated.",
  },
  {
    id: "success",
    label: "Success",
    icon: CheckCircle2,
    activeClass: "bg-emerald-500 text-white",
    defaultMsg: "Copied to clipboard!",
    defaultDesc: "Ready to paste in your project.",
  },
  {
    id: "warning",
    label: "Warning",
    icon: AlertTriangle,
    activeClass: "bg-amber-500 text-zinc-950",
    defaultMsg: "Storage almost full",
    defaultDesc: "92% of your quota has been used.",
  },
  {
    id: "error",
    label: "Error",
    icon: AlertCircle,
    activeClass: "bg-rose-500 text-white",
    defaultMsg: "Something went wrong",
    defaultDesc: "Please try again in a moment.",
  },
  {
    id: "info",
    label: "Info",
    icon: Info,
    activeClass: "bg-sky-500 text-white",
    defaultMsg: "New update available",
    defaultDesc: "Refresh to load the latest build.",
  },
];

function fireStackedBurst(position: ToastPosition) {
  toast.configure({ position });
  toast.info("Syncing components...", {
    description: "Checking latest registry metadata.",
    duration: 4200,
  });
  toast.success("Build complete", {
    description: "All 24 primitives passed checks.",
    duration: 4800,
  });
  toast("Ready to deploy", {
    description: "Hover the stack to expand & focus.",
    duration: 5400,
  });
}

export function ToastPreview() {
  const [variant, setVariant] = useState<Exclude<ToastVariant, "loading">>("success");
  const [position, setPosition] = useState<ToastPosition>("bottom-right");
  const [message, setMessage] = useState("Copied to clipboard!");
  const [activeCount, setActiveCount] = useState(0);
  const promiseTimersRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  useEffect(() => subscribeToasts((items) => setActiveCount(items.length)), []);

  useEffect(() => {
    const timers = promiseTimersRef.current;
    return () => {
      timers.forEach((id) => clearTimeout(id));
      timers.clear();
    };
  }, []);

  const currentVariant =
    VARIANT_OPTIONS.find((v) => v.id === variant) ?? VARIANT_OPTIONS[1];

  const sendToast = (
    targetVariant = variant,
    targetPos = position,
    customMsg = message
  ) => {
    toast.configure({ position: targetPos });
    const meta =
      VARIANT_OPTIONS.find((v) => v.id === targetVariant) ?? VARIANT_OPTIONS[0];
    const title = customMsg.trim() || meta.defaultMsg;
    const opts = { description: meta.defaultDesc };

    if (targetVariant === "success") toast.success(title, opts);
    else if (targetVariant === "error") toast.error(title, opts);
    else if (targetVariant === "warning") toast.warning(title, opts);
    else if (targetVariant === "info") toast.info(title, opts);
    else toast(title, opts);
  };

  const triggerPromiseDemo = () => {
    toast.configure({ position });
    const task = new Promise<string>((resolve) => {
      const timerId = setTimeout(() => {
        promiseTimersRef.current.delete(timerId);
        resolve("24 components");
      }, 1800);
      promiseTimersRef.current.add(timerId);
    });
    toast.promise(task, {
      loading: "Publishing registry...",
      success: (res) => `Published ${res} successfully!`,
      error: "Publish failed. Please retry.",
    });
  };

  const triggerUndoDemo = () => {
    toast.configure({ position });
    toast("Item moved to trash", {
      description: "Deleted from your collection.",
      duration: 5000,
      action: {
        label: "Undo",
        onClick: () => toast.success("Item restored!"),
      },
    });
  };

  return (
    <div className="mx-auto flex w-full max-w-[480px] flex-col gap-4 p-4 sm:p-6">
      {/* Interactive Mini Viewport Position Radar */}
      <div className="relative h-36 w-full rounded-2xl bg-zinc-100/80 ring-1 ring-black/[0.06] dark:bg-white/[0.03] dark:ring-white/[0.08]">
        {/* Subtle inner screen frame */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1 text-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400 dark:text-zinc-500">
            Click corner to fire toast
          </span>
          <span className="font-mono text-xs font-semibold text-zinc-700 dark:text-zinc-200">
            {position}
          </span>
        </div>

        {POSITION_NODES.map((node) => {
          const isActive = node.id === position;
          return (
            <button
              key={node.id}
              type="button"
              aria-label={`Set position to ${node.label}`}
              onClick={() => {
                setPosition(node.id);
                sendToast(variant, node.id, message);
              }}
              className={cn(
                "absolute flex h-7 w-12 cursor-pointer items-center justify-center rounded-lg transition-all duration-200",
                node.dotClass,
                isActive
                  ? "bg-[var(--theme-primary)] text-white shadow-md shadow-[var(--theme-primary)]/35 scale-105"
                  : "bg-white/90 text-zinc-500 ring-1 ring-black/[0.08] hover:scale-105 hover:text-zinc-900 dark:bg-zinc-900/90 dark:text-zinc-400 dark:ring-white/10 dark:hover:text-white"
              )}
            >
              <span
                className={cn(
                  "h-1.5 w-5 rounded-full transition-colors",
                  isActive ? "bg-white/90" : "bg-current opacity-40"
                )}
              />
            </button>
          );
        })}
      </div>

      {/* Inline Toast Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendToast();
        }}
        className="flex flex-col gap-3 rounded-2xl bg-white/90 p-3 ring-1 ring-black/[0.06] dark:bg-white/[0.03] dark:ring-white/[0.08]"
      >
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a toast message..."
            aria-label="Toast message"
            className="min-w-0 flex-1 bg-transparent px-1.5 text-sm font-medium text-zinc-900 outline-none placeholder:text-zinc-400 dark:text-zinc-100 dark:placeholder:text-zinc-500"
          />
          <button
            type="submit"
            className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--theme-primary)] px-3 text-xs font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.97]"
          >
            <span>Fire</span>
            <CornerDownLeft className="h-3 w-3" />
          </button>
        </div>

        {/* Variant selector row */}
        <div className="flex flex-wrap items-center gap-1 border-t border-black/[0.05] pt-2.5 dark:border-white/[0.06]">
          {VARIANT_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const active = opt.id === variant;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setVariant(opt.id);
                  setMessage(opt.defaultMsg);
                  sendToast(opt.id, position, opt.defaultMsg);
                }}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all",
                  active
                    ? opt.activeClass
                    : "text-zinc-600 hover:bg-black/5 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.08] dark:hover:text-white"
                )}
              >
                <Icon className="h-3 w-3" />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </form>

      {/* Scenario presets strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => fireStackedBurst(position)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-zinc-900 px-3 py-1.5 text-[11.5px] font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.97] dark:bg-white dark:text-zinc-950"
          >
            <Layers className="h-3 w-3" />
            Stack ×3
          </button>
          <button
            type="button"
            onClick={triggerPromiseDemo}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-black/[0.05] px-3 py-1.5 text-[11.5px] font-medium text-zinc-700 transition-colors hover:bg-black/[0.1] dark:bg-white/[0.06] dark:text-zinc-200 dark:hover:bg-white/[0.12]"
          >
            <Loader2 className="h-3 w-3" />
            Promise
          </button>
          <button
            type="button"
            onClick={triggerUndoDemo}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-black/[0.05] px-3 py-1.5 text-[11.5px] font-medium text-zinc-700 transition-colors hover:bg-black/[0.1] dark:bg-white/[0.06] dark:text-zinc-200 dark:hover:bg-white/[0.12]"
          >
            <RotateCcw className="h-3 w-3" />
            Undo
          </button>
        </div>

        <button
          type="button"
          onClick={() => toast.dismiss()}
          disabled={activeCount === 0}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-mono text-zinc-500 transition-colors hover:bg-black/5 hover:text-zinc-900 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-zinc-500 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white dark:disabled:hover:bg-transparent dark:disabled:hover:text-zinc-400"
        >
          <Trash2 className="h-3 w-3" />
          Clear
        </button>
      </div>
    </div>
  );
}
