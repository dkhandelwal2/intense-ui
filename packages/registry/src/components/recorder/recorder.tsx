"use client";

import React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { RECORDER_SIZE_CLASSES, formatRecorderDuration } from "./constants";
import { RecorderAvatar } from "./recorder-avatar";
import { RecorderControls } from "./recorder-controls";
import { RecorderPlayback } from "./recorder-playback";
import { RecorderWaveform } from "./recorder-waveform";
import { useRecorder } from "./use-recorder";
import type { RecorderProps } from "./types";

export function Recorder({
  variant = "video",
  status: controlledStatus,
  defaultStatus = "idle",
  onStatusChange,
  onStart,
  onPause,
  onResume,
  onStop,
  isMuted: controlledMuted,
  defaultMuted = false,
  onMuteChange,
  isCameraOn: controlledCameraOn,
  defaultCameraOn = false,
  onCameraChange,
  title,
  avatarAlt = "Your camera preview",
  stream: externalStream,
  initialSeconds = 0,
  size = "md",
  className,
}: RecorderProps) {
  const shouldReduceMotion = useReducedMotion();
  const isAudioVariant = variant === "audio";
  const sizeConfig = RECORDER_SIZE_CLASSES[size];

  const {
    status,
    isMuted,
    isCameraOn,
    elapsedSeconds,
    activeStream,
    permissionError,
    recordingResult,
    recordCount,
    handleRequestCamera,
    handleStopOrStart,
    handlePauseOrResume,
    handleToggleMute,
    handleToggleCamera,
    handleClearRecording,
  } = useRecorder({
    isAudioVariant,
    controlledStatus,
    defaultStatus,
    onStatusChange,
    onStart,
    onPause,
    onResume,
    onStop,
    controlledMuted,
    defaultMuted,
    onMuteChange,
    controlledCameraOn,
    defaultCameraOn,
    onCameraChange,
    externalStream,
    initialSeconds,
  });

  const displayTitle = title ?? `Record ${recordCount}`;
  const formattedTime = formatRecorderDuration(elapsedSeconds);

  const statusDot = (
    <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
      {status === "recording" && !shouldReduceMotion && (
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff2d20] opacity-60" />
      )}
      <span
        className={cn(
          "relative inline-flex h-2.5 w-2.5 rounded-full transition-colors",
          status === "recording"
            ? "bg-[#ff2d20]"
            : status === "paused"
              ? "bg-amber-400"
              : "bg-zinc-500"
        )}
      />
    </span>
  );

  const stageSizeClass =
    size === "sm"
      ? "w-[300px] h-[230px] rounded-[28px]"
      : size === "lg"
        ? "w-[400px] max-w-full h-[300px] rounded-[34px]"
        : "w-[350px] max-w-full h-[265px] rounded-[32px]";

  const audioDeckSizeClass =
    size === "sm"
      ? "w-[290px] p-4 rounded-[26px]"
      : size === "lg"
        ? "w-[370px] max-w-full p-6 rounded-[34px]"
        : "w-[330px] max-w-full p-5 rounded-[30px]";

  return (
    <div
      className={cn(
        "relative inline-flex flex-col md:flex-row items-center justify-center gap-4",
        className
      )}
    >
      <div
        data-variant={variant}
        data-status={status}
        className={cn(
          "relative shrink-0 bg-[#08080a] text-white ring-1 shadow-[0_28px_70px_-14px_rgba(0,0,0,0.7)] select-none overflow-hidden transition-[box-shadow] duration-300",
          status === "recording"
            ? "ring-[#ff2d20]/60 shadow-[0_28px_70px_-14px_rgba(255,45,32,0.3)]"
            : status === "paused"
              ? "ring-amber-400/50"
              : "ring-white/15",
          isAudioVariant
            ? cn("flex flex-col justify-between gap-4", audioDeckSizeClass)
            : cn("relative", stageSizeClass)
        )}
      >
        {isAudioVariant ? (
          <div className="flex w-full flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="truncate text-lg font-bold tracking-tight text-white">
                  {displayTitle}
                </h3>
                <span className="block text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                  {status === "recording"
                    ? "Recording Audio"
                    : status === "paused"
                      ? "Paused"
                      : "Voice Studio"}
                </span>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-2.5 py-1 ring-1 ring-white/10 shrink-0">
                {statusDot}
                <span className="text-xs font-semibold text-zinc-100 tabular-nums">
                  {formattedTime}
                </span>
              </div>
            </div>

            <RecorderWaveform
              stream={activeStream}
              status={status}
              isMuted={isMuted}
            />

            <div className="flex justify-center">
              <RecorderControls
                status={status}
                isMuted={isMuted}
                isCameraOn={isCameraOn}
                showCamera={false}
                buttonSizeClass={sizeConfig.button}
                onStopOrStart={handleStopOrStart}
                onPauseOrResume={handlePauseOrResume}
                onToggleMute={handleToggleMute}
                onToggleCamera={handleToggleCamera}
              />
            </div>
          </div>
        ) : (
          <div className="relative h-full w-full">
            <RecorderAvatar
              avatarAlt={avatarAlt}
              stream={activeStream}
              isCameraOn={isCameraOn}
              status={status}
              hasPermissionError={Boolean(permissionError)}
              onRequestCamera={handleRequestCamera}
              className="h-full w-full"
            />

            <div className="pointer-events-none absolute inset-x-3.5 top-3.5 z-20 flex items-center justify-between gap-2">
              <div className="pointer-events-auto flex items-center gap-2">
                <div className="inline-flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 backdrop-blur-xl ring-1 ring-white/15">
                  {statusDot}
                  <span className="text-xs font-semibold tracking-tight text-white tabular-nums">
                    {formattedTime}
                  </span>
                </div>

                <span className="rounded-full bg-black/50 px-2.5 py-1 text-xs font-semibold tracking-tight text-zinc-100 backdrop-blur-xl ring-1 ring-white/10">
                  {displayTitle}
                </span>
              </div>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-3.5 z-20 flex justify-center">
              <div className="pointer-events-auto">
                <RecorderControls
                  status={status}
                  isMuted={isMuted}
                  isCameraOn={isCameraOn}
                  showCamera={true}
                  buttonSizeClass={sizeConfig.button}
                  onStopOrStart={handleStopOrStart}
                  onPauseOrResume={handlePauseOrResume}
                  onToggleMute={handleToggleMute}
                  onToggleCamera={handleToggleCamera}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {permissionError && (
        <p role="alert" className="text-xs font-medium text-red-500">
          {permissionError}
        </p>
      )}

      {recordingResult && status === "idle" && (
        <RecorderPlayback
          result={recordingResult}
          title={displayTitle}
          onClear={handleClearRecording}
        />
      )}
    </div>
  );
}
