export interface RecorderExample {
  readonly id: string;
  readonly label: string;
  readonly emoji: string;
  readonly code: string;
}

export const RECORDER_EXAMPLES: readonly RecorderExample[] = [
  {
    id: "video",
    label: "Video Recorder",
    emoji: "🎬",
    code: `"use client";

import { Recorder } from "@/components/ui/recorder";

export default function VideoRecorderDemo() {
  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <Recorder
        variant="video"
        onStop={(seconds, result) => {
          console.log("Recorded video:", seconds, "s", result?.url);
        }}
      />
    </div>
  );
}`,
  },
  {
    id: "audio",
    label: "Audio Recorder",
    emoji: "🎙️",
    code: `"use client";

import { Recorder } from "@/components/ui/recorder";

export default function AudioRecorderDemo() {
  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <Recorder
        variant="audio"
        onStop={(seconds, result) => {
          console.log("Recorded audio:", seconds, "s", result?.url);
        }}
      />
    </div>
  );
}`,
  },
];
