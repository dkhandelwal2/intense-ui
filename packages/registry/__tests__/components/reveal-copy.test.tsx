import React from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import {
  RevealCopy,
  buildRevealGroups,
} from "../../src/components/reveal-copy";

describe("buildRevealGroups", () => {
  it("masks the middle digits of a grouped 16-digit card number", () => {
    const groups = buildRevealGroups("4485 1996 2057 7516", {
      visibleStart: 4,
      visibleEnd: 4,
      groupSize: 4,
      maskChar: "x",
    });

    expect(groups).toHaveLength(4);
    expect(groups.map((g) => g.maskedChars)).toEqual([
      "4485",
      "xxxx",
      "xxxx",
      "7516",
    ]);
    expect(groups.map((g) => g.chars)).toEqual([
      "4485",
      "1996",
      "2057",
      "7516",
    ]);
  });

  it("supports ungrouped masking with custom glyph", () => {
    const groups = buildRevealGroups("sklive9f4a", {
      visibleStart: 3,
      visibleEnd: 2,
      groupSize: 0,
      maskChar: "•",
    });

    expect(groups).toHaveLength(1);
    expect(groups[0].maskedChars).toBe("skl•••••4a");
  });
});

describe("RevealCopy", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    Object.defineProperty(window, "isSecureContext", {
      value: true,
      configurable: true,
    });
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: vi.fn().mockResolvedValue(undefined),
      },
      configurable: true,
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("renders masked initially with Reveal button", () => {
    render(<RevealCopy value="4485 1996 2057 7516" />);

    expect(
      screen.getByRole("button", { name: "Reveal value" })
    ).toBeInTheDocument();
  });

  it("reveals on click, auto-hides after revealDuration, and fires callbacks", () => {
    const onReveal = vi.fn();
    const onHide = vi.fn();

    render(
      <RevealCopy
        value="4485 1996 2057 7516"
        revealDuration={5000}
        onReveal={onReveal}
        onHide={onHide}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Reveal value" }));

    expect(onReveal).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole("button", { name: "Copy value to clipboard" })
    ).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(onHide).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole("button", { name: "Reveal value" })
    ).toBeInTheDocument();
  });

  it("copies unmasked value, shows Copied state, and re-masks after copiedDuration", async () => {
    const onCopy = vi.fn();
    const onHide = vi.fn();

    render(
      <RevealCopy
        value="4485 1996 2057 7516"
        copiedDuration={1600}
        hideAfterCopy
        onCopy={onCopy}
        onHide={onHide}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Reveal value" }));

    await act(async () => {
      fireEvent.click(
        screen.getByRole("button", { name: "Copy value to clipboard" })
      );
    });

    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
      "4485 1996 2057 7516"
    );
    expect(onCopy).toHaveBeenCalledWith("4485 1996 2057 7516");
    expect(
      screen.getByRole("button", { name: "Copied to clipboard" })
    ).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1600);
    });

    expect(onHide).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole("button", { name: "Reveal value" })
    ).toBeInTheDocument();
  });

  it("re-masks immediately on Escape key", () => {
    const onHide = vi.fn();
    render(<RevealCopy value="4485 1996 2057 7516" onHide={onHide} />);

    fireEvent.click(screen.getByRole("button", { name: "Reveal value" }));
    const copyBtn = screen.getByRole("button", {
      name: "Copy value to clipboard",
    });

    fireEvent.keyDown(copyBtn, { key: "Escape" });

    expect(onHide).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole("button", { name: "Reveal value" })
    ).toBeInTheDocument();
  });
});
