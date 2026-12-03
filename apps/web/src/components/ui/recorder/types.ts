export type RecorderVariant = "audio" | "video";

export type RecorderStatus = "idle" | "recording" | "paused";

export type RecorderSize = "sm" | "md" | "lg";

export interface RecorderResult {
  blob: Blob;
  url: string;
  durationSeconds: number;
  hasAudio: boolean;
  hasVideo: boolean;
}

export interface RecorderProps {
  /** Recorder variant: "audio" (voice-only) or "video" (camera + mic). Defaults to "video". */
  variant?: RecorderVariant;

  /** Controlled recording status. */
  status?: RecorderStatus;
  /** Initial recording status when uncontrolled. Defaults to "idle". */
  defaultStatus?: RecorderStatus;
  /** Callback fired when recording status changes. */
  onStatusChange?: (status: RecorderStatus) => void;

  /** Callback fired when recording starts. */
  onStart?: () => void;
  /** Callback fired when recording is paused. */
  onPause?: () => void;
  /** Callback fired when recording is resumed. */
  onResume?: () => void;
  /** Callback fired when recording is stopped, receiving elapsed seconds and optional media result. */
  onStop?: (durationSeconds: number, result?: RecorderResult) => void;

  /** Controlled microphone mute state. */
  isMuted?: boolean;
  /** Initial microphone mute state when uncontrolled. Defaults to false. */
  defaultMuted?: boolean;
  /** Callback fired when microphone mute state toggles. */
  onMuteChange?: (muted: boolean) => void;

  /** Controlled camera enabled state. */
  isCameraOn?: boolean;
  /** Initial camera enabled state when uncontrolled. Defaults to false. */
  defaultCameraOn?: boolean;
  /** Callback fired when camera enabled state toggles. */
  onCameraChange?: (cameraOn: boolean) => void;

  /** Recording title displayed on the recorder. Defaults to auto-incrementing "Record 1", "Record 2", ... */
  title?: string;
  /** Accessible alt text for the camera preview. */
  avatarAlt?: string;
  /** Optional external MediaStream for webcam/mic preview. */
  stream?: MediaStream | null;
  /** Initial elapsed time in seconds. Defaults to 0. */
  initialSeconds?: number;
  /** Visual size preset. Defaults to "md". */
  size?: RecorderSize;
  /** Additional CSS classes for the root container. */
  className?: string;
}
