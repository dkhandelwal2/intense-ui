"use client";

import React, { useEffect, useRef } from "react";
import { Video, VideoOff } from "lucide-react";
import { cn } from "@/lib/utils";
import type { RecorderStatus } from "./types";

interface RecorderAvatarProps {
  avatarAlt: string;
  stream?: MediaStream | null;
  isCameraOn: boolean;
  status?: RecorderStatus;
  hasPermissionError?: boolean;
  onRequestCamera?: () => void;
  className?: string;
  compact?: boolean;
}

export function RecorderAvatar({
  avatarAlt,
  stream,
  isCameraOn,
  status = "idle",
  hasPermissionError = false,
  onRequestCamera,
  className,
  compact = false,
}: RecorderAvatarProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hasVideoTrack = Boolean(
    stream && stream.getVideoTracks().some((t) => t.readyState === "live")
  );
  const isRecording = status === "recording";

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (stream && isCameraOn && hasVideoTrack) {
      videoEl.srcObject = stream;
      void videoEl.play?.()?.catch(() => { });
    } else {
      videoEl.srcObject = null;
    }
  }, [stream, isCameraOn, hasVideoTrack]);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-zinc-950 shrink-0 select-none",
        className
      )}
    >
      {!isCameraOn ? (
        compact ? (
          <div className="flex h-full w-full items-center justify-center bg-zinc-800 text-zinc-400">
            <VideoOff className="h-3.5 w-3.5" />
          </div>
        ) : (
          <button
            type="button"
            onClick={onRequestCamera}
            aria-label="Enable camera preview"
            className="group relative flex h-full w-full flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.08),transparent_65%)] px-4 text-center transition-all hover:bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.14),transparent_65%)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          >
            <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.08] text-zinc-200 ring-1 ring-white/15 backdrop-blur-md transition-transform duration-200 group-hover:scale-105 group-hover:text-white">
              <VideoOff className="h-4.5 w-4.5" />
            </span>
            <span className="relative text-xs font-medium tracking-tight text-zinc-300 group-hover:text-white transition-colors">
              Camera off
            </span>
          </button>
        )
      ) : stream && hasVideoTrack ? (
        <>
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            aria-label={avatarAlt}
            className="h-full w-full object-cover -scale-x-100"
          />
          {!compact && !isRecording && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-t from-black/50 via-transparent to-black/35"
            />
          )}
        </>
      ) : compact ? (
        <div className="flex h-full w-full items-center justify-center bg-zinc-800 text-zinc-200">
          <Video className="h-3.5 w-3.5" />
        </div>
      ) : (
        <button
          type="button"
          onClick={onRequestCamera}
          className="group relative flex h-full w-full flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_50%_42%,rgba(255,45,32,0.12),transparent_65%)] px-4 text-center text-zinc-200 transition-all hover:bg-[radial-gradient(circle_at_50%_42%,rgba(255,45,32,0.2),transparent_65%)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 backdrop-blur-md transition-transform duration-200 group-hover:scale-105">
            <Video className="h-4.5 w-4.5" />
          </span>
          <span className="text-xs font-medium leading-tight text-zinc-200">
            {hasPermissionError ? "Camera blocked" : "Enable camera"}
          </span>
        </button>
      )}
    </div>
  );
}
