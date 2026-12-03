"use client";

import React from "react";
import { Mic, MicOff, Pause, Play, Video, VideoOff } from "lucide-react";
import { cn } from "@/lib/utils";
import type { RecorderStatus } from "./types";

interface RecorderControlsProps {
  status: RecorderStatus;
  isMuted: boolean;
  isCameraOn: boolean;
  showCamera?: boolean;
  buttonSizeClass: string;
  onStopOrStart: () => void;
  onPauseOrResume: () => void;
  onToggleMute: () => void;
  onToggleCamera: () => void;
  className?: string;
}

export function RecorderControls({
  status,
  isMuted,
  isCameraOn,
  showCamera = true,
  buttonSizeClass,
  onStopOrStart,
  onPauseOrResume,
  onToggleMute,
  onToggleCamera,
  className,
}: RecorderControlsProps) {
  const isIdle = status === "idle";
  const isPaused = status === "paused";
  const canStart = !isMuted || (showCamera && isCameraOn);

  const btnBase =
    "flex items-center justify-center rounded-full transition-all duration-150 active:scale-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full bg-black/65 px-2 py-1.5 backdrop-blur-xl ring-1 ring-white/15 shadow-[0_12px_32px_rgba(0,0,0,0.5)]",
        className
      )}
    >
      {/* Stop / Start Recording */}
      <button
        type="button"
        onClick={onStopOrStart}
        disabled={isIdle && !canStart}
        aria-label={
          isIdle
            ? canStart
              ? "Start recording"
              : "Enable microphone or camera to start recording"
            : "Stop recording"
        }
        title={isIdle && !canStart ? "Enable microphone or camera to record" : undefined}
        className={cn(
          btnBase,
          "disabled:opacity-35 disabled:cursor-not-allowed disabled:active:scale-100",
          isIdle
            ? "bg-[#ff2d20]/20 hover:bg-[#ff2d20]/35 ring-1 ring-[#ff2d20]/45"
            : "bg-[#ff2d20] hover:bg-[#ff3b30] shadow-[0_0_20px_rgba(255,45,32,0.55)]",
          buttonSizeClass
        )}
      >
        {isIdle ? (
          <span className="h-3.5 w-3.5 rounded-full bg-[#ff2d20] shadow-[0_0_10px_rgba(255,45,32,0.85)]" />
        ) : (
          <span className="h-3 w-3 rounded-[3px] bg-white" />
        )}
      </button>

      {/* Pause / Resume */}
      <button
        type="button"
        onClick={onPauseOrResume}
        disabled={isIdle}
        aria-label={isPaused ? "Resume recording" : "Pause recording"}
        aria-pressed={isPaused}
        className={cn(
          btnBase,
          "bg-white/[0.1] text-white hover:bg-white/[0.18] disabled:opacity-35 disabled:text-zinc-500 disabled:cursor-not-allowed",
          buttonSizeClass
        )}
      >
        {isPaused ? (
          <Play className="h-4 w-4 fill-current translate-x-[1px]" />
        ) : (
          <Pause className="h-4 w-4 fill-current" />
        )}
      </button>

      {/* Microphone Toggle */}
      <button
        type="button"
        onClick={onToggleMute}
        aria-label={isMuted ? "Unmute microphone" : "Mute microphone"}
        aria-pressed={isMuted}
        className={cn(
          btnBase,
          isMuted
            ? "bg-white/[0.06] text-zinc-400 hover:bg-white/[0.14] hover:text-white"
            : "bg-white text-zinc-950 hover:bg-zinc-100 shadow-sm",
          buttonSizeClass
        )}
      >
        {isMuted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
      </button>

      {/* Camera Toggle */}
      {showCamera && (
        <button
          type="button"
          onClick={onToggleCamera}
          aria-label={isCameraOn ? "Turn camera off" : "Turn camera on"}
          aria-pressed={!isCameraOn}
          className={cn(
            btnBase,
            !isCameraOn
              ? "bg-white/[0.06] text-zinc-400 hover:bg-white/[0.14] hover:text-white"
              : "bg-white text-zinc-950 hover:bg-zinc-100 shadow-sm",
            buttonSizeClass
          )}
        >
          {isCameraOn ? (
            <Video className="h-4 w-4 fill-current" />
          ) : (
            <VideoOff className="h-4 w-4" />
          )}
        </button>
      )}
    </div>
  );
}
