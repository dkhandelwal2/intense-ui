"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Download, Pause, Play, Trash2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatRecorderDuration } from "./constants";
import type { RecorderResult } from "./types";

interface RecorderPlaybackProps {
  result: RecorderResult;
  title: string;
  onClear: () => void;
}

const WAVEFORM_BARS = [0.35, 0.7, 0.5, 0.95, 0.65, 0.4, 0.85, 0.6, 1, 0.55, 0.75, 0.45, 0.8, 0.4];

export function RecorderPlayback({ result, title, onClear }: RecorderPlaybackProps) {
  const shouldReduceMotion = useReducedMotion();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(result.durationSeconds);
  const [playbackError, setPlaybackError] = useState(false);

  useEffect(() => {
    setIsPlaying(false);
    setPlaybackError(false);
    setRemainingSeconds(result.durationSeconds);
    videoRef.current?.load?.();
  }, [result.url, result.durationSeconds]);

  const ext = result.blob.type.includes("mp4") ? "mp4" : "webm";
  const downloadName = `${title.toLowerCase().replace(/\s+/g, "-") || "recording"}.${ext}`;

  const syncRemainingTime = useCallback(
    (media: HTMLMediaElement) => {
      const total =
        Number.isFinite(media.duration) && media.duration > 0
          ? media.duration
          : result.durationSeconds;
      const left = Math.max(0, Math.ceil(total - media.currentTime));
      setRemainingSeconds(left);
    },
    [result.durationSeconds]
  );

  const handleToggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      void audio.play()?.catch(() => { });
      setIsPlaying(true);
    }
  }, [isPlaying]);

  if (result.hasVideo) {
    return (
      <div
        data-playback-type={result.hasAudio ? "video-audio" : "video-only"}
        className="w-[320px] sm:w-[340px] shrink-0 overflow-hidden rounded-[24px] bg-[#070708] text-white shadow-xl ring-1 ring-white/10"
      >
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 text-xs">
          <div className="flex items-center gap-2 font-medium text-zinc-200">
            <span>{result.hasAudio ? "Video Recording" : "Video Only"}</span>
            {!result.hasAudio && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-zinc-300">
                <VolumeX className="h-3 w-3" />
                Muted
              </span>
            )}
            <span
              data-testid="playback-timer"
              className="text-zinc-400 tabular-nums"
            >
              {formatRecorderDuration(remainingSeconds)}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <a
              href={result.url}
              download={downloadName}
              aria-label="Download recording"
              className="flex h-7 w-7 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Download className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onClear}
              aria-label="Discard recording"
              className="flex h-7 w-7 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-red-400 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
        {playbackError ? (
          <div className="flex h-[180px] items-center justify-center px-4 text-center text-xs text-zinc-400">
            Unable to decode recorded video in this browser. Try downloading it.
          </div>
        ) : (
          <video
            ref={videoRef}
            key={result.url}
            src={result.url}
            controls
            playsInline
            preload="auto"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onTimeUpdate={(e) => syncRemainingTime(e.currentTarget)}
            onLoadedMetadata={(e) => syncRemainingTime(e.currentTarget)}
            onError={() => setPlaybackError(true)}
            onEnded={() => {
              setIsPlaying(false);
              setRemainingSeconds(result.durationSeconds);
            }}
            aria-label="Recorded video playback"
            className="w-full max-h-[220px] bg-black object-cover relative z-10"
          />
        )}
      </div>
    );
  }

  return (
    <div
      data-playback-type="audio-only"
      className="flex items-center gap-3 rounded-full bg-[#070708] px-3.5 py-2 text-xs text-white shadow-lg ring-1 ring-white/10"
    >
      <audio
        ref={audioRef}
        src={result.url}
        preload="metadata"
        onTimeUpdate={(e) => syncRemainingTime(e.currentTarget)}
        onLoadedMetadata={(e) => syncRemainingTime(e.currentTarget)}
        onEnded={() => {
          setIsPlaying(false);
          setRemainingSeconds(result.durationSeconds);
        }}
        className="hidden"
      />
      <button
        type="button"
        onClick={handleToggleAudio}
        aria-label={isPlaying ? "Pause playback" : "Listen to recording"}
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-zinc-950 transition-transform active:scale-92 cursor-pointer"
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5 fill-current" />
        ) : (
          <Play className="h-3.5 w-3.5 fill-current translate-x-[1px]" />
        )}
      </button>

      {/* Audio Waveform Bars */}
      <div
        aria-label="Audio waveform"
        className="flex h-5 items-center gap-[3px] px-1"
      >
        {WAVEFORM_BARS.map((heightRatio, idx) => (
          <motion.span
            key={idx}
            className={cn(
              "w-[2.5px] rounded-full transition-colors",
              isPlaying ? "bg-[#ff2d20]" : "bg-zinc-400"
            )}
            initial={false}
            animate={
              isPlaying && !shouldReduceMotion
                ? {
                  height: [
                    `${Math.max(4, Math.round(heightRatio * 10))}px`,
                    `${Math.max(6, Math.round(heightRatio * 20))}px`,
                    `${Math.max(4, Math.round(heightRatio * 12))}px`,
                  ],
                }
                : { height: `${Math.max(4, Math.round(heightRatio * 18))}px` }
            }
            transition={
              isPlaying && !shouldReduceMotion
                ? {
                  duration: 0.55 + (idx % 4) * 0.12,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                }
                : { duration: 0.2 }
            }
          />
        ))}
      </div>

      <span
        data-testid="playback-timer"
        className="font-medium text-zinc-300 tabular-nums"
      >
        {formatRecorderDuration(remainingSeconds)}
      </span>

      <a
        href={result.url}
        download={downloadName}
        aria-label="Download recording"
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
      >
        <Download className="h-3.5 w-3.5" />
      </a>
      <button
        type="button"
        onClick={onClear}
        aria-label="Discard recording"
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-red-400 cursor-pointer"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
