import React from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import {
  DEFAULT_MORPHING_CHART_ITEMS,
  MorphingChart,
} from "../../src/components/morphing-chart";

describe("MorphingChart", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders bar percentages and header controls without footer text", () => {
    render(<MorphingChart />);

    expect(screen.queryByText("Deals amount")).not.toBeInTheDocument();
    expect(screen.getByText("43%")).toBeInTheDocument();
    expect(screen.getByText("27%")).toBeInTheDocument();
    expect(screen.getByText("12%")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Filters/i })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Switch to list view" })
    ).toBeInTheDocument();
  });

  it("renders all 5 ranked list items without inline % and shows % in header on hover", () => {
    render(<MorphingChart defaultView="list" />);

    expect(screen.getByText("Dribbble")).toBeInTheDocument();
    expect(screen.getByText("$227,459")).toBeInTheDocument();
    expect(screen.queryByText("43%")).not.toBeInTheDocument();
    expect(screen.getByText("Instagram")).toBeInTheDocument();
    expect(screen.getByText("Behance")).toBeInTheDocument();
    expect(screen.getByText("Direct Store")).toBeInTheDocument();
    expect(screen.getByText("Google")).toBeInTheDocument();

    fireEvent.mouseEnter(screen.getByRole("button", { name: /Dribbble/i }));
    expect(screen.getByText("43%")).toBeInTheDocument();
  });

  it("morphs from chart to list view on switcher click and fires onViewChange", () => {
    const onViewChange = vi.fn();
    render(<MorphingChart onViewChange={onViewChange} />);

    fireEvent.click(screen.getByRole("button", { name: "Switch to list view" }));
    expect(onViewChange).toHaveBeenCalledWith("list");

    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(screen.getByText("Dribbble")).toBeInTheDocument();
    expect(screen.getByText("Direct Store")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Switch to bar chart view" })
    ).toBeInTheDocument();
  });

  it("highlights Filters button when a sort filter is applied and allows reset", () => {
    render(
      <MorphingChart
        filterLabel="Sort"
        sortDescLabel="Top revenue"
        sortAscLabel="Lowest revenue"
        resetFilterLabel="Reset"
      />
    );

    const filtersBtn = screen.getByRole("button", { name: /Sort/i });
    expect(filtersBtn).toHaveAttribute("data-active", "false");
    expect(screen.queryByText("Sort")).not.toBeInTheDocument();

    fireEvent.click(filtersBtn);
    expect(filtersBtn).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(screen.getByRole("button", { name: "Lowest revenue" }));

    expect(filtersBtn).toHaveAttribute("data-active", "true");
    expect(filtersBtn).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(filtersBtn);
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(filtersBtn).toHaveAttribute("data-active", "false");
  });

  it("supports more than 5 items with a scrollable stage container", () => {
    const extraItems = [
      ...DEFAULT_MORPHING_CHART_ITEMS,
      {
        id: "youtube",
        name: "YouTube",
        amount: 51000,
        formattedAmount: "$51,000",
        percentage: 9,
        barHeightPercent: 52,
        iconKey: "google" as const,
      },
    ];
    render(<MorphingChart defaultView="list" items={extraItems} />);

    expect(screen.getByText("YouTube")).toBeInTheDocument();
  });

  it("caps and normalizes total item percentages to at most 100%", () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const overLimitItems = [
      {
        id: "a",
        name: "Alpha",
        amount: 600,
        formattedAmount: "$600",
        percentage: 60,
        barHeightPercent: 60,
      },
      {
        id: "b",
        name: "Beta",
        amount: 500,
        formattedAmount: "$500",
        percentage: 50,
        barHeightPercent: 50,
      },
      {
        id: "c",
        name: "Gamma",
        amount: 400,
        formattedAmount: "$400",
        percentage: 40,
        barHeightPercent: 40,
      },
    ];

    render(<MorphingChart items={overLimitItems} />);

    expect(warnSpy).toHaveBeenCalledTimes(1);
    expect(screen.getByText("40%")).toBeInTheDocument();
    expect(screen.getByText("33%")).toBeInTheDocument();
    expect(screen.getByText("27%")).toBeInTheDocument();
    warnSpy.mockRestore();
  });
});
