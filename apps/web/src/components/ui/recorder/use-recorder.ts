"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { hasLiveTrack, selectSupportedMimeType } from "./recorder-media-utils";
import { useMediaStream } from "./use-media-stream";
import type { RecorderResult, RecorderStatus, UseRecorderOptions } from "./types";
export type { UseRecorderOptions } from "./types";

export function useRecorder({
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
}: UseRecorderOptions) {
  const [internalStatus, setInternalStatus] = useState<RecorderStatus>(defaultStatus);
  const [internalMuted, setInternalMuted] = useState(defaultMuted);
  const [internalCameraOn, setInternalCameraOn] = useState(defaultCameraOn);
  const [elapsedSeconds, setElapsedSeconds] = useState(initialSeconds);
  const [permissionError, setPermissionError] = useState<string | null>(null);
  const [recordingResult, setRecordingResult] = useState<RecorderResult | null>(null);
  const [recordCount, setRecordCount] = useState(1);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const recordingUrlRef = useRef<string | null>(null);
  recordingUrlRef.current = recordingResult?.url ?? null;
  const stoppedDurationRef = useRef(0);
  const isUnmountedRef = useRef(false);

  const status = controlledStatus ?? internalStatus;
  const isMuted = controlledMuted ?? internalMuted;
  const isCameraOn = controlledCameraOn ?? internalCameraOn;

  const { activeStream, releaseIdleAudioTracks, requestMediaStream } = useMediaStream({
    externalStream,
    status,
    isMuted,
    isCameraOn,
    isAudioVariant,
    isUnmountedRef,
    setPermissionError,
  });

  useEffect(() => {
    if (status !== "recording") return;
    const id = window.setInterval(() => setElapsedSeconds((prev) => prev + 1), 1000);
    return () => window.clearInterval(id);
  }, [status]);

  useEffect(() => {
    isUnmountedRef.current = false;
    return () => {
      isUnmountedRef.current = true;
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
      }
      if (recordingUrlRef.current) URL.revokeObjectURL(recordingUrlRef.current);
    };
  }, []);

  const setStatus = useCallback(
    (nextStatus: RecorderStatus) => {
      if (controlledStatus === undefined) setInternalStatus(nextStatus);
      onStatusChange?.(nextStatus);
    },
    [controlledStatus, onStatusChange]
  );

  const startMediaRecorder = useCallback(
    (mediaStream: MediaStream, captureAudio: boolean, captureVideo: boolean) => {
      if (typeof MediaRecorder === "undefined") return false;
      const selectedTracks: MediaStreamTrack[] = [
        ...(captureAudio ? mediaStream.getAudioTracks() : []),
        ...(captureVideo ? mediaStream.getVideoTracks() : []),
      ];
      if (selectedTracks.length === 0) {
        setPermissionError("No active audio or video track available.");
        return false;
      }

      const recordStream = new MediaStream(selectedTracks);
      const hasAudio = captureAudio && recordStream.getAudioTracks().length > 0;
      const hasVideo = captureVideo && recordStream.getVideoTracks().length > 0;
      const fallbackMimeType = selectSupportedMimeType(hasAudio, hasVideo);
      chunksRef.current = [];

      try {
        const recorder = new MediaRecorder(recordStream);
        recorder.ondataavailable = (event) => {
          if (event.data?.size > 0) chunksRef.current.push(event.data);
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
          const result: RecorderResult = {
            blob,
            url: URL.createObjectURL(blob),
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
        if (!startMediaRecorder(mediaStream, captureAudio, captureVideo)) return;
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
    status, elapsedSeconds, recordingResult, isMuted, isAudioVariant, isCameraOn,
    requestMediaStream, startMediaRecorder, setStatus, onStart, onStop, releaseIdleAudioTracks,
  ]);

  const handlePauseOrResume = useCallback(() => {
    if (status === "recording") {
      if (mediaRecorderRef.current?.state === "recording") mediaRecorderRef.current.pause();
      setStatus("paused");
      onPause?.();
    } else if (status === "paused") {
      if (mediaRecorderRef.current?.state === "paused") mediaRecorderRef.current.resume();
      setStatus("recording");
      onResume?.();
    }
  }, [status, setStatus, onPause, onResume]);

  const handleToggleMute = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      const next = !isMuted;
      if (controlledMuted === undefined) setInternalMuted(next);
      if (!next) setPermissionError(null);
      onMuteChange?.(next);
    },
    [isMuted, controlledMuted, onMuteChange]
  );

  const handleRequestCamera = useCallback(async () => {
    if (isAudioVariant) return;
    if (controlledCameraOn === undefined) setInternalCameraOn(true);
    onCameraChange?.(true);
    await requestMediaStream(status !== "idle" && !isMuted, true);
  }, [isAudioVariant, controlledCameraOn, onCameraChange, requestMediaStream, status, isMuted]);

  const handleToggleCamera = useCallback(async () => {
    if (isAudioVariant) return;
    const next = !isCameraOn;
    if (controlledCameraOn === undefined) setInternalCameraOn(next);
    if (next) setPermissionError(null);
    onCameraChange?.(next);
    if (next && !hasLiveTrack(activeStream, "video")) {
      await requestMediaStream(status !== "idle" && !isMuted, true);
    }
  }, [isAudioVariant, isCameraOn, controlledCameraOn, onCameraChange, activeStream, requestMediaStream, status, isMuted]);

  const handleClearRecording = useCallback(() => {
    if (recordingResult?.url) URL.revokeObjectURL(recordingResult.url);
    setRecordingResult(null);
    setElapsedSeconds(0);
  }, [recordingResult]);

  return {
    status, isMuted, isCameraOn, elapsedSeconds, activeStream, permissionError,
    recordingResult, recordCount, handleRequestCamera, handleStopOrStart,
    handlePauseOrResume, handleToggleMute, handleToggleCamera, handleClearRecording,
  };
}
