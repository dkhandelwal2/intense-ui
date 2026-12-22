"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  hasLiveTrack,
  rebuildLiveStream,
  stopAndRemoveTracks,
} from "./recorder-media-utils";
import type { UseMediaStreamOptions } from "./types";

export function useMediaStream({
  externalStream,
  status,
  isMuted,
  isCameraOn,
  isAudioVariant,
  isUnmountedRef,
  setPermissionError,
}: UseMediaStreamOptions) {
  const [internalStream, setInternalStream] = useState<MediaStream | null>(null);
  const internalStreamRef = useRef<MediaStream | null>(null);
  internalStreamRef.current = internalStream;

  const activeStream = externalStream ?? internalStream;

  useEffect(() => {
    if (!activeStream) return;
    activeStream.getAudioTracks().forEach((track) => {
      track.enabled = !isMuted;
    });

    const ownedStream = internalStreamRef.current;
    if (!ownedStream) return;

    const removedVideo =
      (!isCameraOn || isAudioVariant) &&
      stopAndRemoveTracks(ownedStream, ownedStream.getVideoTracks());
    const removedAudio =
      status === "idle" &&
      stopAndRemoveTracks(ownedStream, ownedStream.getAudioTracks());

    if ((removedVideo || removedAudio) && typeof MediaStream !== "undefined") {
      setInternalStream(rebuildLiveStream(ownedStream));
    }
  }, [activeStream, status, isMuted, isCameraOn, isAudioVariant]);

  useEffect(() => {
    return () => {
      internalStreamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const releaseIdleAudioTracks = useCallback(() => {
    const ownedStream = internalStreamRef.current;
    if (!ownedStream) return;
    if (!stopAndRemoveTracks(ownedStream, ownedStream.getAudioTracks())) return;
    if (isUnmountedRef.current || typeof MediaStream === "undefined") return;
    setInternalStream(rebuildLiveStream(ownedStream));
  }, [isUnmountedRef]);

  const requestMediaStream = useCallback(
    async (withAudio: boolean, withVideo: boolean): Promise<MediaStream | null> => {
      if (!withAudio && !withVideo) return null;
      if (externalStream) return externalStream;

      const hasAudio = hasLiveTrack(internalStream, "audio");
      const hasVideo = hasLiveTrack(internalStream, "video");
      if (internalStream && (!withAudio || hasAudio) && (!withVideo || hasVideo)) {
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
    [externalStream, internalStream, setPermissionError]
  );

  return {
    activeStream,
    releaseIdleAudioTracks,
    requestMediaStream,
  };
}
