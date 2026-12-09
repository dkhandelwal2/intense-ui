import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Button } from "../../src/components/button";

describe("Button Component", () => {
  it("renders children text correctly", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole("button", { name: /click me/i })).toBeInTheDocument();
  });

  it("handles click events", () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Submit</Button>);
    fireEvent.click(screen.getByRole("button", { name: /submit/i }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("disables the button when disabled prop is true", () => {
    const handleClick = vi.fn();
    render(<Button disabled onClick={handleClick}>Disabled</Button>);
    const btn = screen.getByRole("button", { name: /disabled/i });
    expect(btn).toBeDisabled();
    fireEvent.click(btn);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("renders loading spinner and suppresses clicks when loading", () => {
    const handleClick = vi.fn();
    render(<Button loading onClick={handleClick}>Processing</Button>);
    const btn = screen.getByRole("button");
    expect(btn).toBeDisabled();
    fireEvent.click(btn);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("applies rounded-full class when rounded is true", () => {
    render(<Button rounded>Pill Button</Button>);
    const btn = screen.getByRole("button");
    expect(btn.className).toContain("rounded-full");
  });

  it("supports hold-to-confirm mode and cancels on early release", () => {
    vi.useFakeTimers();
    const onConfirm = vi.fn();
    render(
      <Button
        variant="confirmation"
        confirmAction="delete"
        confirmType="hold"
        holdDuration={600}
        onConfirm={onConfirm}
      />
    );

    const btn = screen.getByRole("button", { name: "Hold to Delete" });
    fireEvent.pointerDown(btn);
    act(() => {
      vi.advanceTimersByTime(200);
    });
    fireEvent.pointerUp(btn);
    expect(onConfirm).not.toHaveBeenCalled();

    fireEvent.pointerDown(btn);
    act(() => {
      vi.advanceTimersByTime(700);
    });
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Deleted!")).toBeInTheDocument();

    vi.useRealTimers();
  });
});
