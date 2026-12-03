import React from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Recorder } from "../../src/components/recorder";

function createMockStream(withAudio = true, withVideo = true) {
  const audioTracks = withAudio
    ? [{ enabled: true, readyState: "live", stop: vi.fn() }]
    : [];
  const videoTracks = withVideo
    ? [{ enabled: true, readyState: "live", stop: vi.fn() }]
    : [];
  return {
    getAudioTracks: () => audioTracks,
    getVideoTracks: () => videoTracks,
    getTracks: () => [...audioTracks, ...videoTracks],
    removeTrack: vi.fn(),
  } as unknown as MediaStream;
}

function setupMediaMocks(streamFactory: () => MediaStream) {
  let latestStream = streamFactory();
  const getUserMedia = vi.fn().mockImplementation(async () => {
    latestStream = streamFactory();
    return latestStream;
  });
  Object.defineProperty(navigator, "mediaDevices", {
    value: { getUserMedia },
    configurable: true,
  });

  class MockMediaStream {
    private tracks: unknown[];
    constructor(tracks: unknown[] = []) {
      this.tracks = tracks;
    }
    getAudioTracks = () =>
      latestStream.getAudioTracks().filter((t) => this.tracks.includes(t));
    getVideoTracks = () =>
      latestStream.getVideoTracks().filter((t) => this.tracks.includes(t));
    getTracks = () => [...this.getAudioTracks(), ...this.getVideoTracks()];
    removeTrack = (track: unknown) => {
      this.tracks = this.tracks.filter((t) => t !== track);
    };
  }

  class MockMediaRecorder {
    state = "inactive";
    mimeType = "video/webm";
    ondataavailable: ((e: { data: Blob }) => void) | null = null;
    onstop: (() => void) | null = null;
    static isTypeSupported = () => true;

    start = vi.fn(() => {
      this.state = "recording";
    });
    pause = vi.fn(() => {
      this.state = "paused";
    });
    resume = vi.fn(() => {
      this.state = "recording";
    });
    requestData = vi.fn();
    stop = vi.fn(() => {
      this.state = "inactive";
      this.ondataavailable?.({ data: new Blob(["mock"], { type: "video/webm" }) });
      this.onstop?.();
    });
  }

  vi.stubGlobal("MediaStream", MockMediaStream);
  vi.stubGlobal("MediaRecorder", MockMediaRecorder);
  return { getUserMedia, getLatestStream: () => latestStream };
}

describe("Recorder Component", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    if (!URL.createObjectURL) {
      URL.createObjectURL = vi.fn(() => "blob:mock-recording");
    } else {
      vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:mock-recording");
    }
    if (!URL.revokeObjectURL) {
      URL.revokeObjectURL = vi.fn();
    } else {
      vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
    }
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("renders expanded mode in idle state at 00:00 with camera off by default", () => {
    render(<Recorder title="Record 2" />);

    expect(screen.getByText("00:00")).toBeInTheDocument();
    expect(screen.getByText("Record 2")).toBeInTheDocument();
    expect(screen.getByText("Camera off")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /turn camera on/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /start recording/i })).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(screen.getByText("00:00")).toBeInTheDocument();
  });

  it("prevents starting recording when both microphone and camera are off", () => {
    const handleStart = vi.fn();
    render(<Recorder defaultMuted={true} onStart={handleStart} />);

    const startBtn = screen.getByRole("button", {
      name: /enable microphone or camera to start recording/i,
    });
    expect(startBtn).toBeDisabled();
    fireEvent.click(startBtn);
    expect(handleStart).not.toHaveBeenCalled();
  });

  it("shows audio waveform bars after audio-only recording", async () => {
    setupMediaMocks(() => createMockStream(true, false));
    render(<Recorder />);

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /start recording/i }));
    });
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /stop recording/i }));
    });

    expect(screen.getByLabelText("Audio waveform")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /listen to recording/i })).toBeInTheDocument();
  });

  it("shows video player after video-only recording", async () => {
    setupMediaMocks(() => createMockStream(false, true));
    render(<Recorder defaultMuted={true} defaultCameraOn={true} />);

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /start recording/i }));
    });
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /stop recording/i }));
    });

    expect(screen.getByLabelText("Recorded video playback")).toBeInTheDocument();
    expect(screen.getByText("Video Only")).toBeInTheDocument();
  });

  it("shows video player with audio after audio+video recording", async () => {
    const { getUserMedia } = setupMediaMocks(() => createMockStream(true, true));
    const handleStop = vi.fn();
    render(<Recorder defaultCameraOn={true} onStop={handleStop} />);

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /start recording/i }));
    });
    expect(getUserMedia).toHaveBeenCalledWith({ audio: true, video: true });

    act(() => {
      vi.advanceTimersByTime(3000);
    });
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /stop recording/i }));
    });

    expect(handleStop).toHaveBeenCalledWith(
      3,
      expect.objectContaining({
        url: "blob:mock-recording",
        durationSeconds: 3,
        hasAudio: true,
        hasVideo: true,
      })
    );
    expect(screen.getByLabelText("Recorded video playback")).toBeInTheDocument();
    expect(screen.getByText("Video Recording")).toBeInTheDocument();
    expect(URL.revokeObjectURL).not.toHaveBeenCalled();
  });

  it("stops video tracks when turned off and keeps new video track enabled when turned back on", async () => {
    const { getUserMedia, getLatestStream } = setupMediaMocks(() =>
      createMockStream(false, true)
    );
    render(<Recorder />);

    // Turn camera ON while idle -> requests video only (does not open mic)
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /turn camera on/i }));
    });
    expect(getUserMedia).toHaveBeenCalledWith({ audio: false, video: true });
    const firstStream = getLatestStream();
    expect(firstStream.getVideoTracks()[0].enabled).toBe(true);

    // Turn camera OFF -> stops hardware video track
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /turn camera off/i }));
    });
    expect(firstStream.getVideoTracks()[0].stop).toHaveBeenCalled();

    // Turn camera BACK ON -> fresh video track must be enabled (not black screen)
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /turn camera on/i }));
    });
    const secondStream = getLatestStream();
    expect(secondStream.getVideoTracks()[0].enabled).toBe(true);
    expect(screen.getByLabelText("Your camera preview")).toBeInTheDocument();
  });

  it("renders audio variant with live voice modulation waveform and no camera controls", async () => {
    const { getUserMedia } = setupMediaMocks(() => createMockStream(true, false));
    render(<Recorder variant="audio" />);

    expect(screen.getByLabelText("Live voice modulation")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /turn camera/i })).not.toBeInTheDocument();
    expect(screen.queryByText("Camera off")).not.toBeInTheDocument();

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /start recording/i }));
    });
    expect(getUserMedia).toHaveBeenCalledWith({ audio: true, video: false });
  });

  it("resets recorder timer to 00:00 on stop and counts down playback timer while playing", async () => {
    setupMediaMocks(() => createMockStream(true, false));
    render(<Recorder variant="audio" />);

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /start recording/i }));
    });
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(screen.getByText("00:05")).toBeInTheDocument();

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /stop recording/i }));
    });

    // Recorder header timer resets to 00:00 while playback bar shows 00:05
    expect(screen.getByText("00:00")).toBeInTheDocument();
    const playbackTimer = screen.getByTestId("playback-timer");
    expect(playbackTimer).toHaveTextContent("00:05");

    const audioEl = document.querySelector("audio") as HTMLAudioElement;
    Object.defineProperty(audioEl, "duration", { value: 5, configurable: true });
    Object.defineProperty(audioEl, "currentTime", { value: 2, configurable: true });
    fireEvent.timeUpdate(audioEl);
    expect(playbackTimer).toHaveTextContent("00:03");

    fireEvent.ended(audioEl);
    expect(playbackTimer).toHaveTextContent("00:05");
  });
});
