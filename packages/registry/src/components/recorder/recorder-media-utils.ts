export function selectSupportedMimeType(hasAudio: boolean, hasVideo: boolean): string {
  if (
    typeof MediaRecorder === "undefined" ||
    typeof MediaRecorder.isTypeSupported !== "function"
  ) {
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

export function stopAndRemoveTracks(
  stream: MediaStream,
  tracks: MediaStreamTrack[]
): boolean {
  if (tracks.length === 0) return false;
  tracks.forEach((track) => {
    track.stop();
    stream.removeTrack(track);
  });
  return true;
}

export function rebuildLiveStream(stream: MediaStream): MediaStream | null {
  if (typeof MediaStream === "undefined") return null;
  const remaining = stream.getTracks().filter((t) => t.readyState === "live");
  return remaining.length > 0 ? new MediaStream(remaining) : null;
}

export function hasLiveTrack(
  stream: MediaStream | null | undefined,
  kind: "audio" | "video"
): boolean {
  if (!stream) return false;
  const tracks = kind === "audio" ? stream.getAudioTracks() : stream.getVideoTracks();
  return tracks.some((t) => t.readyState === "live");
}
