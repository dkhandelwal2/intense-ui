import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { ColorGrid, ColorPalette } from "../../src/components/color-grid";

describe("ColorGrid & ColorPalette Component", () => {
  it("renders color swatches and responds to selection", () => {
    const handleChange = vi.fn();
    const testColors = ["#ff0000", "#00ff00", "#0000ff"];
    render(<ColorGrid colors={testColors} onChange={handleChange} />);

    const buttons = screen.getAllByRole("button");
    // testColors buttons
    expect(buttons.length).toBeGreaterThanOrEqual(3);
    fireEvent.click(buttons[0]);
    expect(handleChange).toHaveBeenCalledWith("#ff0000");
  });

  it("highlights selected color swatch", () => {
    const testColors = ["#ff0000", "#00ff00"];
    render(<ColorGrid colors={testColors} value="#00ff00" />);
    const activeBtn = screen.getByRole("button", { name: /select color #00ff00/i });
    expect(activeBtn.className).toContain("ring-2");
  });

  it("handles custom color picker input change", () => {
    const handleChange = vi.fn();
    render(<ColorGrid onChange={handleChange} showCustomPicker />);
    const colorInput = screen.getByLabelText(/pick custom color/i);
    expect(colorInput).toBeInTheDocument();
    fireEvent.change(colorInput, { target: { value: "#123456" } });
    expect(handleChange).toHaveBeenCalledWith("#123456");
  });

  it("displays reset button when value differs from default and onClear is passed", () => {
    const handleClear = vi.fn();
    render(
      <ColorGrid
        value="#ff0000"
        defaultValue="#000000"
        onClear={handleClear}
      />
    );
    const resetBtn = screen.getByRole("button", { name: /reset color/i });
    expect(resetBtn).toBeInTheDocument();
    fireEvent.click(resetBtn);
    expect(handleClear).toHaveBeenCalledTimes(1);
  });

  it("ColorPalette alias renders properly", () => {
    render(<ColorPalette colors={["#aabbcc"]} />);
    expect(screen.getByRole("button", { name: /select color #aabbcc/i })).toBeInTheDocument();
  });

  it("renders radial variant and blooms petals on click", () => {
    const handleChange = vi.fn();
    render(
      <ColorGrid
        variant="radial"
        colors={["#ff0000", "#00ff00", "#0000ff"]}
        value="#ff0000"
        onChange={handleChange}
      />
    );
    const trigger = screen.getByRole("button", { name: /open radial color picker/i });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(trigger);
    const closeTrigger = screen.getByRole("button", { name: /close radial color picker/i });
    expect(closeTrigger).toHaveAttribute("aria-expanded", "true");
    const greenPetal = screen.getByRole("button", { name: /select color #00ff00/i });
    fireEvent.click(greenPetal);
    expect(handleChange).toHaveBeenCalledWith("#00ff00");
  });

  it("supports inline hex editing in radial variant closed pill", () => {
    const handleChange = vi.fn();
    render(
      <ColorGrid
        variant="radial"
        value="#F7C13F"
        onChange={handleChange}
      />
    );
    fireEvent.click(screen.getByRole("button", { name: /edit hex color/i }));
    const input = screen.getByLabelText(/enter hex color/i);
    fireEvent.change(input, { target: { value: "#112233" } });
    fireEvent.click(screen.getByRole("button", { name: /apply hex color/i }));
    expect(handleChange).toHaveBeenCalledWith("#112233");
  });

  it("rejects invalid hex values in radial inline editor", () => {
    const handleChange = vi.fn();
    render(<ColorGrid variant="radial" value="#F7C13F" onChange={handleChange} />);
    fireEvent.click(screen.getByRole("button", { name: /edit hex color/i }));
    const input = screen.getByLabelText(/enter hex color/i);
    fireEvent.change(input, { target: { value: "#ZZZZZ" } });
    expect(input).toHaveValue("#");
    expect(input).toHaveAttribute("aria-invalid", "true");
    const submitBtn = screen.getByRole("button", { name: /apply hex color/i });
    expect(submitBtn).toBeDisabled();
    fireEvent.click(submitBtn);
    expect(handleChange).not.toHaveBeenCalled();
  });

  it("shows reset button and clears on re-click in radial variant", () => {
    const handleClear = vi.fn();
    render(
      <ColorGrid
        variant="radial"
        colors={["#ff0000", "#00ff00"]}
        value="#00ff00"
        defaultValue="#ff0000"
        onClear={handleClear}
      />
    );
    fireEvent.click(screen.getByRole("button", { name: /open radial color picker/i }));
    fireEvent.click(screen.getByRole("button", { name: /reset color/i }));
    expect(handleClear).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: /select color #00ff00/i }));
    expect(handleClear).toHaveBeenCalledTimes(2);
  });

  it("hides lightness arc slider when showLightnessSlider is false", () => {
    render(<ColorGrid variant="radial" value="#3B82F6" showLightnessSlider={false} />);
    fireEvent.click(screen.getByRole("button", { name: /open radial color picker/i }));
    expect(screen.queryByRole("slider", { name: /adjust color lightness/i })).not.toBeInTheDocument();
  });
});
