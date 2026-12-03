"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  RECORDER_SIZE_CLASSES,
  formatRecorderDuration,
} from "./constants";
import { RecorderAvatar } from "./recorder-avatar";
import { RecorderControls } from "./recorder-controls";
import { RecorderPlayback } from "./recorder-playback";
import { RecorderWaveform } from "./recorder-waveform";
import type {
  RecorderProps,
  RecorderResult,
  RecorderStatus,
} from "./types";

function selectSupportedMimeType(hasAudio: boolean, hasVideo: boolean): string {
  if (typeof MediaRecorder === "undefined" || typeof MediaRecorder.isTypeSupported !== "function") {
    return "";
  }
  const candidates =
    hasVideo && hasAudio
      ? ["video/webm;codecs=vp8,opus", "video/webm", "video/mp4"]
      : hasVideo
        ? ["video/webm;codecs=vp8", "video/webm", "video/mp4"]
        : ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"];

  return candidates.find((type) => MediaRecorder.isTypeSupported(type)) ?? "";
}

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

  const [internalStatus, setInternalStatus] = useState<RecorderStatus>(defaultStatus);
  const [internalMuted, setInternalMuted] = useState(defaultMuted);
  const [internalCameraOn, setInternalCameraOn] = useState(defaultCameraOn);
  const [elapsedSeconds, setElapsedSeconds] = useState(initialSeconds);

  const [internalStream, setInternalStream] = useState<MediaStream | null>(null);
  const [permissionError, setPermissionError] = useState<string | null>(null);
  const [recordingResult, setRecordingResult] = useState<RecorderResult | null>(null);
  const [recordCount, setRecordCount] = useState(1);

  const displayTitle = title ?? `Record ${recordCount}`;

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const internalStreamRef = useRef<MediaStream | null>(null);
  internalStreamRef.current = internalStream;
  const recordingUrlRef = useRef<string | null>(null);
  recordingUrlRef.current = recordingResult?.url ?? null;
  const stoppedDurationRef = useRef(0);
  const isUnmountedRef = useRef(false);

  const status = controlledStatus ?? internalStatus;
  const isMuted = controlledMuted ?? internalMuted;
  const isCameraOn = controlledCameraOn ?? internalCameraOn;
  const activeStream = externalStream ?? internalStream;

  const isAudioVariant = variant === "audio";
  const sizeConfig = RECORDER_SIZE_CLASSES[size];

  // Timer tick only while actively recording
  useEffect(() => {
    if (status !== "recording") return;
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [status]);

  // Sync mute state & release hardware tracks when camera is off or recorder is idle
  useEffect(() => {
    if (!activeStream) return;
    activeStream.getAudioTracks().forEach((track) => {
      track.enabled = !isMuted;
    });

    if (!internalStreamRef.current) return;

    let changed = false;
    if (!isCameraOn || isAudioVariant) {
      const videoTracks = internalStreamRef.current.getVideoTracks();
      if (videoTracks.length > 0) {
        videoTracks.forEach((track) => {
          track.stop();
          internalStreamRef.current?.removeTrack(track);
        });
        changed = true;
      }
    }

    if (status === "idle") {
      const audioTracks = internalStreamRef.current.getAudioTracks();
      if (audioTracks.length > 0) {
        audioTracks.forEach((track) => {
          track.stop();
          internalStreamRef.current?.removeTrack(track);
        });
        changed = true;
      }
    }

    if (changed && typeof MediaStream !== "undefined") {
      const remaining = internalStreamRef.current
        .getTracks()
        .filter((t) => t.readyState === "live");
      setInternalStream(remaining.length > 0 ? new MediaStream(remaining) : null);
    }
  }, [activeStream, status, isMuted, isCameraOn, isAudioVariant]);

  // Cleanup owned MediaStream & Blob URL on unmount only (StrictMode-safe)
  useEffect(() => {
    isUnmountedRef.current = false;
    return () => {
      isUnmountedRef.current = true;
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
      }
      internalStreamRef.current?.getTracks().forEach((track) => track.stop());
      if (recordingUrlRef.current) {
        URL.revokeObjectURL(recordingUrlRef.current);
      }
    };
  }, []);

  const releaseIdleAudioTracks = useCallback(() => {
    if (!internalStreamRef.current) return;
    const audioTracks = internalStreamRef.current.getAudioTracks();
    if (audioTracks.length === 0) return;

    audioTracks.forEach((track) => {
      track.stop();
      internalStreamRef.current?.removeTrack(track);
    });
    if (isUnmountedRef.current || typeof MediaStream === "undefined") return;
    const remaining = internalStreamRef.current
      .getTracks()
      .filter((t) => t.readyState === "live");
    setInternalStream(remaining.length > 0 ? new MediaStream(remaining) : null);
  }, []);

  const setStatus = useCallback(
    (nextStatus: RecorderStatus) => {
      if (controlledStatus === undefined) {
        setInternalStatus(nextStatus);
      }
      onStatusChange?.(nextStatus);
    },
    [controlledStatus, onStatusChange]
  );

  const requestMediaStream = useCallback(
    async (withAudio: boolean, withVideo: boolean): Promise<MediaStream | null> => {
      if (!withAudio && !withVideo) return null;
      if (externalStream) return externalStream;

      const existingHasAudio = Boolean(
        internalStream &&
          internalStream.getAudioTracks().some((t) => t.readyState === "live")
      );
      const existingHasVideo = Boolean(
        internalStream &&
          internalStream.getVideoTracks().some((t) => t.readyState === "live")
      );

      if (
        internalStream &&
        (!withAudio || existingHasAudio) &&
        (!withVideo || existingHasVideo)
      ) {
        return internalStream;
      }

      if (
        typeof navigator === "undefined" ||
        typeof navigator.mediaDevices?.getUserMedia !== "function"
      ) {
        setPermissionError("Media devices are not supported in this browser.");
        return null;
      }

      try {
        setPermissionError(null);
        internalStream?.getTracks().forEach((t) => t.stop());
        const acquired = await navigator.mediaDevices.getUserMedia({
          audio: withAudio,
          video: withVideo,
        });
        acquired.getAudioTracks().forEach((t) => {
          t.enabled = withAudio;
        });
        acquired.getVideoTracks().forEach((t) => {
          t.enabled = withVideo;
        });
        setInternalStream(acquired);
        return acquired;
      } catch {
        if (withVideo && withAudio) {
          try {
            const audioOnly = await navigator.mediaDevices.getUserMedia({
              audio: true,
              video: false,
            });
            audioOnly.getAudioTracks().forEach((t) => {
              t.enabled = true;
            });
            setInternalStream(audioOnly);
            return audioOnly;
          } catch {
            setPermissionError("Camera & microphone permission denied.");
            return null;
          }
        }
        setPermissionError(
          withVideo ? "Camera permission denied." : "Microphone permission denied."
        );
        return null;
      }
    },
    [externalStream, internalStream]
  );

  const handleRequestCamera = useCallback(async () => {
    if (isAudioVariant) return;
    if (controlledCameraOn === undefined) {
      setInternalCameraOn(true);
    }
    onCameraChange?.(true);
    await requestMediaStream(status !== "idle" && !isMuted, true);
  }, [isAudioVariant, controlledCameraOn, onCameraChange, requestMediaStream, status, isMuted]);

  const startMediaRecorder = useCallback(
    (mediaStream: MediaStream, captureAudio: boolean, captureVideo: boolean) => {
      if (typeof MediaRecorder === "undefined") return false;

      const selectedTracks: MediaStreamTrack[] = [];
      if (captureAudio) selectedTracks.push(...mediaStream.getAudioTracks());
      if (captureVideo) selectedTracks.push(...mediaStream.getVideoTracks());

      if (selectedTracks.length === 0) {
        setPermissionError("No active audio or video track available.");
        return false;
      }

      const recordStream = new MediaStream(selectedTracks);
      const hasAudio = captureAudio && recordStream.getAudioTracks().length > 0;
      const hasVideo = captureVideo && recordStream.getVideoTracks().length > 0;

      chunksRef.current = [];
      const fallbackMimeType = selectSupportedMimeType(hasAudio, hasVideo);

      try {
        // Let the browser choose its native codec for the tracks in recordStream
        const recorder = new MediaRecorder(recordStream);

        recorder.ondataavailable = (event) => {
          if (event.data && event.data.size > 0) {
            chunksRef.current.push(event.data);
          }
        };

        recorder.onstop = () => {
          if (isUnmountedRef.current) return;
          const duration = stoppedDurationRef.current;
          const blobType =
            recorder.mimeType || fallbackMimeType || (hasVideo ? "video/webm" : "audio/webm");
          const blob = new Blob(chunksRef.current, { type: blobType });
          if (blob.size === 0) {
            releaseIdleAudioTracks();
            setPermissionError("No media data captured. Please check camera/mic permissions.");
            onStop?.(duration);
            return;
          }
          const url = URL.createObjectURL(blob);
          const result: RecorderResult = {
            blob,
            url,
            durationSeconds: duration,
            hasAudio,
            hasVideo,
          };
          setRecordingResult((prev) => {
            if (prev?.url) URL.revokeObjectURL(prev.url);
            return result;
          });
          releaseIdleAudioTracks();
          onStop?.(duration, result);
        };

        mediaRecorderRef.current = recorder;
        recorder.start();
        return true;
      } catch {
        setPermissionError("Unable to start recording in this browser.");
        return false;
      }
    },
    [onStop, releaseIdleAudioTracks]
  );

  const handleStopOrStart = useCallback(async () => {
    if (status === "idle") {
      const captureAudio = !isMuted;
      const captureVideo = !isAudioVariant && isCameraOn;

      if (!captureAudio && !captureVideo) {
        setPermissionError(
          isAudioVariant
            ? "Unmute microphone to start recording."
            : "Enable microphone or camera to start recording."
        );
        return;
      }

      if (recordingResult?.url) {
        URL.revokeObjectURL(recordingResult.url);
        setRecordCount((c) => c + 1);
      }
      setRecordingResult(null);
      setElapsedSeconds(0);

      const mediaStream = await requestMediaStream(captureAudio, captureVideo);
      if (mediaStream) {
        const started = startMediaRecorder(mediaStream, captureAudio, captureVideo);
        if (!started) return;
      } else if (
        typeof navigator !== "undefined" &&
        typeof navigator.mediaDevices?.getUserMedia === "function"
      ) {
        return;
      }

      setStatus("recording");
      onStart?.();
      return;
    }

    // Stop recording and reset timer back to 00:00
    const finalDuration = elapsedSeconds;
    stoppedDurationRef.current = finalDuration;
    setStatus("idle");
    setElapsedSeconds(0);

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    } else {
      releaseIdleAudioTracks();
      onStop?.(finalDuration);
    }
  }, [
    status,
    elapsedSeconds,
    recordingResult,
    isMuted,
    isAudioVariant,
    isCameraOn,
    requestMediaStream,
    startMediaRecorder,
    setStatus,
    onStart,
    onStop,
    releaseIdleAudioTracks,
  ]);

  const handlePauseOrResume = useCallback(() => {
    if (status === "recording") {
      if (mediaRecorderRef.current?.state === "recording") {
        mediaRecorderRef.current.pause();
      }
      setStatus("paused");
      onPause?.();
    } else if (status === "paused") {
      if (mediaRecorderRef.current?.state === "paused") {
        mediaRecorderRef.current.resume();
      }
      setStatus("recording");
      onResume?.();
    }
  }, [status, setStatus, onPause, onResume]);

  const handleToggleMute = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      const next = !isMuted;
      if (controlledMuted === undefined) {
        setInternalMuted(next);
      }
      if (!next) setPermissionError(null);
      onMuteChange?.(next);
    },
    [isMuted, controlledMuted, onMuteChange]
  );

  const handleToggleCamera = useCallback(async () => {
    if (isAudioVariant) return;
    const next = !isCameraOn;
    if (controlledCameraOn === undefined) {
      setInternalCameraOn(next);
    }
    if (next) setPermissionError(null);
    onCameraChange?.(next);
    if (next) {
      const hasLiveVideo = Boolean(
        activeStream?.getVideoTracks().some((t) => t.readyState === "live")
      );
      if (!hasLiveVideo) {
        await requestMediaStream(status !== "idle" && !isMuted, true);
      }
    }
  }, [
    isAudioVariant,
    isCameraOn,
    controlledCameraOn,
    onCameraChange,
    activeStream,
    requestMediaStream,
    status,
    isMuted,
  ]);

  const handleClearRecording = useCallback(() => {
    if (recordingResult?.url) {
      URL.revokeObjectURL(recordingResult.url);
    }
    setRecordingResult(null);
    setElapsedSeconds(0);
  }, [recordingResult]);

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
            {/* Top Header: Title on left, Timer on right */}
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

            {/* Centerpiece: Full-width Sonic Waveform */}
            <RecorderWaveform
              stream={activeStream}
              status={status}
              isMuted={isMuted}
            />

            {/* Centered Floating Transport Dock */}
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
            {/* Full-bleed live camera viewfinder stage */}
            <RecorderAvatar
              avatarAlt={avatarAlt}
              stream={activeStream}
              isCameraOn={isCameraOn}
              status={status}
              hasPermissionError={Boolean(permissionError)}
              onRequestCamera={handleRequestCamera}
              className="h-full w-full"
            />

            {/* Top Floating HUD */}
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

            {/* Bottom Floating Glass Control Dock */}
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
