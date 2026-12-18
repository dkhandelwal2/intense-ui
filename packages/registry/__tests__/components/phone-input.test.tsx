import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { PhoneInput, DEFAULT_COUNTRIES } from "../../src/components/phone-input";

describe("PhoneInput", () => {
  it("renders US flag selector, shows country tooltip on hover, and displays placeholder", () => {
    render(<PhoneInput />);

    const trigger = screen.getByRole("button", {
      name: "Country: United States (+1)",
    });
    expect(trigger).toBeInTheDocument();

    fireEvent.mouseEnter(trigger);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

    const flagWrapper = trigger.querySelector("div");
    expect(flagWrapper).not.toBeNull();
    fireEvent.mouseEnter(flagWrapper!);
    expect(screen.getByRole("tooltip")).toHaveTextContent("United States");

    const input = screen.getByRole("textbox", { name: "Phone number" });
    expect(input).toBeInTheDocument();
    expect(input).toHaveValue("+1");
    expect(input).toHaveFocus();
    expect(input).toHaveStyle({ caretColor: "var(--theme-primary, #FF0084)" });
    expect(
      screen.getByText(/type your country code/i)
    ).toBeInTheDocument();
  });

  it("formats national digits and shows valid checkmark when complete", () => {
    const onChange = vi.fn();
    render(<PhoneInput onChange={onChange} />);

    const input = screen.getByRole("textbox", { name: "Phone number" });
    fireEvent.change(input, { target: { value: "14155550132" } });

    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({
        formatted: "+1 (415) 555-0132",
        e164: "+14155550132",
        isValid: true,
      })
    );
    expect(screen.getByLabelText("Valid phone number")).toBeInTheDocument();
  });

  it("auto-detects country from typed dial code with or without '+' (91 -> India)", () => {
    const onChange = vi.fn();
    render(<PhoneInput onChange={onChange} />);

    const input = screen.getByRole("textbox", { name: "Phone number" });
    fireEvent.change(input, { target: { value: "919876543210" } });

    expect(
      screen.getByRole("button", { name: "Country: India (+91)" })
    ).toBeInTheDocument();
    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({
        formatted: "+91 98765 43210",
        e164: "+919876543210",
        isValid: true,
      })
    );
  });

  it("allows searching and selecting a country from the dropdown", () => {
    render(<PhoneInput />);

    fireEvent.click(
      screen.getByRole("button", { name: "Country: United States (+1)" })
    );
    const search = screen.getByRole("textbox", { name: "Search country" });
    fireEvent.change(search, { target: { value: "Japan" } });
    fireEvent.click(screen.getByRole("option", { name: /Japan/i }));

    expect(
      screen.getByRole("button", { name: "Country: Japan (+81)" })
    ).toBeInTheDocument();

    // Re-opening the bottom sheet after selecting a country works cleanly
    fireEvent.click(
      screen.getByRole("button", { name: "Country: Japan (+81)" })
    );
    expect(
      screen.getByRole("listbox", { name: "Select country" })
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("option", { name: /India/i }));
    expect(
      screen.getByRole("button", { name: "Country: India (+91)" })
    ).toBeInTheDocument();

    // Typing a new dial code dynamically updates the flag
    const input = screen.getByRole("textbox", { name: "Phone number" });
    fireEvent.change(input, { target: { value: "+905551234567" } });
    expect(
      screen.getByRole("button", { name: "Country: Turkey (+90)" })
    ).toBeInTheDocument();
  });

  it("highlights matching text when searching in the country dropdown", () => {
    render(<PhoneInput />);

    fireEvent.click(
      screen.getByRole("button", { name: "Country: United States (+1)" })
    );
    const search = screen.getByRole("textbox", { name: "Search country" });
    fireEvent.change(search, { target: { value: "Ind" } });

    const indiaOption = screen.getByRole("option", { name: /India/i });
    const mark = indiaOption.querySelector("mark");
    expect(mark).not.toBeNull();
    expect(mark).toHaveTextContent("Ind");

    // Keyboard navigation with ArrowDown + ArrowUp + Enter scrolls & selects the highlighted item
    const scrollIntoViewMock = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoViewMock;
    fireEvent.keyDown(search, { key: "ArrowDown" }); // India (top)
    fireEvent.keyDown(search, { key: "ArrowDown" }); // Indonesia
    expect(scrollIntoViewMock).toHaveBeenCalled();
    fireEvent.keyDown(search, { key: "ArrowUp" }); // Back to India
    fireEvent.keyDown(search, { key: "Enter" });
    expect(
      screen.getByRole("button", { name: "Country: India (+91)" })
    ).toBeInTheDocument();
  });

  it("keeps countries in alphabetical order without unintended duplicate dial codes", () => {
    const names = DEFAULT_COUNTRIES.map((c) => c.name);
    const sorted = [...names].sort((a, b) => a.localeCompare(b, "en"));
    expect(names).toEqual(sorted);

    const byDial = new Map<string, string[]>();
    for (const country of DEFAULT_COUNTRIES) {
      const list = byDial.get(country.dialCode) ?? [];
      list.push(country.code);
      byDial.set(country.dialCode, list);
    }

    const duplicates = [...byDial.entries()]
      .filter(([, codes]) => codes.length > 1)
      .map(([dial, codes]) => [dial, codes.sort()] as const);

    // Only genuine shared root codes (+1 US/CA, +7 RU/KZ) may share a dialCode
    expect(duplicates).toEqual([
      ["+1", ["CA", "US"]],
      ["+7", ["KZ", "RU"]],
    ]);
  });

  it("shows red border and error message on unrecognized country code and allows hiding helperText", async () => {
    const { rerender } = render(<PhoneInput />);

    const input = screen.getByRole("textbox", { name: "Phone number" });
    fireEvent.change(input, { target: { value: "+999" } });

    expect(input).toHaveAttribute("aria-invalid", "true");
    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent(/invalid country code/i);
    expect(
      screen.getByRole("button", { name: "No country selected" })
    ).toBeInTheDocument();

    fireEvent.change(input, { target: { value: "+91" } });
    expect(input).not.toHaveAttribute("aria-invalid");
    await waitFor(() => {
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });
    expect(
      screen.getByRole("button", { name: "Country: India (+91)" })
    ).toBeInTheDocument();

    rerender(<PhoneInput helperText={false} />);
    await waitFor(() => {
      expect(
        screen.queryByText(/type your country code/i)
      ).not.toBeInTheDocument();
    });
  });

  it("hides the flag when country code digits are deleted", () => {
    render(<PhoneInput />);

    const input = screen.getByRole("textbox", { name: "Phone number" });
    // Clearing default +1 hides the US flag
    fireEvent.change(input, { target: { value: "" } });
    expect(
      screen.getByRole("button", { name: "No country selected" })
    ).toBeInTheDocument();

    // Entering a single digit automatically prepends '+'
    fireEvent.change(input, { target: { value: "9" } });
    expect(input).toHaveValue("+9");

    fireEvent.change(input, { target: { value: "91" } });
    expect(
      screen.getByRole("button", { name: "Country: India (+91)" })
    ).toBeInTheDocument();

    // Remove '1' -> "+9" (partial prefix, no longer India)
    fireEvent.change(input, { target: { value: "+9" } });
    expect(
      screen.getByRole("button", { name: "No country selected" })
    ).toBeInTheDocument();

    // Remove '9' -> empty
    fireEvent.change(input, { target: { value: "" } });
    expect(
      screen.getByRole("button", { name: "No country selected" })
    ).toBeInTheDocument();
  });

  it("highlights and scrolls to the currently active country when opening the dropdown", () => {
    const scrollIntoViewMock = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoViewMock;

    render(<PhoneInput defaultCountry="IN" />);

    fireEvent.click(
      screen.getByRole("button", { name: "Country: India (+91)" })
    );

    const indiaOption = screen.getByRole("option", { name: /India/i });
    expect(indiaOption).toHaveAttribute("aria-selected", "true");
    expect(scrollIntoViewMock).toHaveBeenCalled();
  });

  it("blurs input when phone number becomes valid by default", () => {
    render(<PhoneInput defaultCountry="US" />);
    const input = screen.getByRole("textbox", { name: "Phone number" });
    expect(input).toHaveFocus();

    fireEvent.change(input, { target: { value: "14155550132" } });
    expect(input).not.toHaveFocus();
  });

  it("keeps input focused when blurOnValid is false", () => {
    render(<PhoneInput defaultCountry="US" blurOnValid={false} />);
    const input = screen.getByRole("textbox", { name: "Phone number" });
    expect(input).toHaveFocus();

    fireEvent.change(input, { target: { value: "14155550132" } });
    expect(input).toHaveFocus();
  });
});
