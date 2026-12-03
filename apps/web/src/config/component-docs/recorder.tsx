import React from "react";
import type { ComponentDocData } from "./types";
import { RECORDER_EXAMPLES } from "@/components/showcases/recorder/constants";

export { RECORDER_EXAMPLES };

export const RECORDER_USAGE = `"use client";

import { Recorder } from "@/components/ui/recorder";

export default function RecorderDemo() {
  return (
    <div className="flex items-center justify-center p-8">
      <Recorder variant="video" />
    </div>
  );
}`;

export const recorderDoc: ComponentDocData = {
  usageCode: RECORDER_USAGE,
  codeContent: RECORDER_USAGE,
  codes: RECORDER_EXAMPLES.reduce((acc, ex) => {
    acc[ex.id] = ex.code;
    return acc;
  }, {} as Record<string, string>),
  tocItems: RECORDER_EXAMPLES.map((ex) => ({
    id: ex.id,
    label: ex.label,
    icon: (
      <span role="img" aria-label={ex.label} className="inline-flex items-center justify-center select-none leading-none">
        {ex.emoji}
      </span>
    ),
  })),
  dependencies: [
    { name: "framer-motion", command: "npm install framer-motion" },
    { name: "lucide-react", command: "npm install lucide-react" },
    { name: "clsx", command: "npm install clsx" },
    { name: "tailwind-merge", command: "npm install tailwind-merge" },
  ],
  propGroups: [
    {
      title: "Recorder Props",
      props: [
        { prop: "variant", type: '"audio" | "video"', defaultValue: '"video"', description: "Separates voice-only audio recorder from camera + audio video recorder." },
        { prop: "status", type: '"idle" | "recording" | "paused"', defaultValue: "-", description: "Controlled recording status." },
        { prop: "defaultStatus", type: '"idle" | "recording" | "paused"', defaultValue: '"idle"', description: "Initial recording status when uncontrolled." },
        { prop: "onStatusChange", type: "(status: RecorderStatus) => void", defaultValue: "-", description: "Callback fired when recording status changes." },
        { prop: "onStart", type: "() => void", defaultValue: "-", description: "Callback fired when recording starts from idle." },
        { prop: "onPause", type: "() => void", defaultValue: "-", description: "Callback fired when recording is paused." },
        { prop: "onResume", type: "() => void", defaultValue: "-", description: "Callback fired when recording resumes from paused." },
        { prop: "onStop", type: "(durationSeconds: number, result?: RecorderResult) => void", defaultValue: "-", description: "Callback fired when recording stops, receiving elapsed seconds and recorded Blob/URL." },
        { prop: "isMuted", type: "boolean", defaultValue: "-", description: "Controlled microphone mute state." },
        { prop: "isCameraOn", type: "boolean", defaultValue: "false", description: "Controlled camera enabled state (defaults to false)." },
        { prop: "title", type: "string", defaultValue: '"Record 2"', description: "Recording label displayed in expanded mode." },
        { prop: "stream", type: "MediaStream | null", defaultValue: "-", description: "Optional external MediaStream; otherwise requested via getUserMedia." },
        { prop: "initialSeconds", type: "number", defaultValue: "0", description: "Initial elapsed duration in seconds." },
        { prop: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "Visual size preset." },
      ],
    },
  ],
};
