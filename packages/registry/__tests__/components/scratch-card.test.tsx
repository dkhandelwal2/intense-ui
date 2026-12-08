import React, { createRef } from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import {
  ScratchCard,
  type ScratchCardRef,
} from "../../src/components/scratch-card";

describe("ScratchCard", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders hidden reward children and accessible canvas surface", () => {
    render(
      <ScratchCard coverText="Scratch here">
        <div>SECRET-CODE-99</div>
      </ScratchCard>
    );

    expect(screen.getByText("SECRET-CODE-99")).toBeInTheDocument();
    const canvas = screen.getByRole("img", { name: "Scratch here" });
    expect(canvas).toBeInTheDocument();
    expect(canvas).toHaveClass("opacity-100");
  });

  it("reveals card via keyboard Reveal reward button and triggers onComplete", () => {
    const onComplete = vi.fn();
    render(
      <ScratchCard onComplete={onComplete}>
        <div>YOU WON</div>
      </ScratchCard>
    );

    const revealBtn = screen.getByRole("button", { name: "Reveal reward" });
    fireEvent.click(revealBtn);

    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Revealed")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Reset" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Scratch to reveal" })).toHaveClass(
      "opacity-0",
      "pointer-events-none"
    );
  });

  it("resets revealed state back to unrevealed and triggers onReset", () => {
    const onReset = vi.fn();
    render(
      <ScratchCard onReset={onReset}>
        <div>REWARD</div>
      </ScratchCard>
    );

    fireEvent.click(screen.getByRole("button", { name: "Reveal reward" }));
    expect(screen.getByText("Revealed")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(onReset).toHaveBeenCalledTimes(1);
    expect(screen.queryByText("Revealed")).not.toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Scratch to reveal" })).toHaveClass(
      "opacity-100"
    );
  });

  it("hides keyboard reveal button and marks canvas not-allowed when disabled", () => {
    render(
      <ScratchCard disabled>
        <div>LOCKED</div>
      </ScratchCard>
    );

    expect(
      screen.queryByRole("button", { name: "Reveal reward" })
    ).not.toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Scratch to reveal" })).toHaveClass(
      "cursor-not-allowed"
    );
  });

  it("supports imperative ref methods reveal, reset, and getProgress", () => {
    const ref = createRef<ScratchCardRef>();
    const onComplete = vi.fn();
    const onReset = vi.fn();

    render(
      <ScratchCard ref={ref} onComplete={onComplete} onReset={onReset}>
        <div>IMPERATIVE</div>
      </ScratchCard>
    );

    expect(ref.current?.getProgress()).toBe(0);

    act(() => {
      ref.current?.reveal();
    });

    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(ref.current?.getProgress()).toBe(100);
    expect(screen.getByText("Revealed")).toBeInTheDocument();

    act(() => {
      ref.current?.reset();
    });

    expect(onReset).toHaveBeenCalledTimes(1);
    expect(ref.current?.getProgress()).toBe(0);
    expect(screen.queryByText("Revealed")).not.toBeInTheDocument();
  });
});
