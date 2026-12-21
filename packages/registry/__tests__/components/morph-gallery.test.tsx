import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import {
  DEFAULT_MORPH_ITEMS,
  LAYOUT_OPTIONS,
  MorphGallery,
  computeCardGeometries,
  getOpenGeometry,
} from "../../src/components/morph-gallery";

describe("computeCardGeometries", () => {
  const sampleItems = DEFAULT_MORPH_ITEMS.slice(0, 6);
  const stage = { width: 600, height: 480 };

  it("produces geometry for every item across all 9 layout modes", () => {
    for (const option of LAYOUT_OPTIONS) {
      const result = computeCardGeometries(
        sampleItems,
        option.id,
        stage,
        0,
        null
      );
      expect(result).toHaveLength(sampleItems.length);
      for (const geo of result) {
        expect(Number.isFinite(geo.x)).toBe(true);
        expect(Number.isFinite(geo.y)).toBe(true);
        expect(geo.width).toBeGreaterThan(0);
        expect(geo.height).toBeGreaterThan(0);
      }
    }
  });

  it("expands the open card in place and dims background cards", () => {
    const openId = sampleItems[1].id;
    const result = computeCardGeometries(
      sampleItems,
      "grid",
      stage,
      0,
      openId
    );
    const expectedOpen = getOpenGeometry(stage);

    expect(result[1]).toEqual(expectedOpen);
    expect(result[0].pointerEvents).toBe("none");
    expect(result[0].opacity).toBeLessThan(0.25);
  });

  it("returns unique rotation angles across fan cards", () => {
    const result = computeCardGeometries(sampleItems, "fan", stage, 0, null);
    expect(result[0].rotate).toBeLessThan(0);
    expect(result[result.length - 1].rotate).toBeGreaterThan(0);
  });

  it("lifts the peeked/hovered fan card above neighbors", () => {
    const base = computeCardGeometries(sampleItems, "fan", stage, 0, null);
    const peeked = computeCardGeometries(
      sampleItems,
      "fan",
      stage,
      0,
      null,
      sampleItems[2].id
    );

    expect(peeked[2].y).toBeLessThan(base[2].y);
    expect(peeked[2].scale).toBeGreaterThan(base[2].scale);
    expect(peeked[2].zIndex).toBe(400);
  });

  it("provides image URLs for default sample items", () => {
    for (const item of DEFAULT_MORPH_ITEMS) {
      expect(item.image).toMatch(/^https:\/\//);
    }
  });

  it("keeps all list items visible for scrolling on compact viewports", () => {
    const result = computeCardGeometries(
      DEFAULT_MORPH_ITEMS,
      "list",
      { width: 320, height: 260 },
      0,
      null
    );
    expect(result).toHaveLength(DEFAULT_MORPH_ITEMS.length);
    for (const geo of result) {
      expect(geo.opacity).toBe(1);
      expect(geo.pointerEvents).toBe("auto");
    }
    expect(result[result.length - 1].y).toBeGreaterThan(260);
  });
});

describe("MorphGallery", () => {
  it("renders the 9-mode radiogroup switcher, stage, and caption bar", () => {
    render(
      <MorphGallery
        title="Visual archive"
        lede="Browse it your way."
        items={DEFAULT_MORPH_ITEMS.slice(0, 6)}
      />
    );

    expect(screen.getByText("Visual archive")).toBeInTheDocument();
    expect(screen.getByRole("radiogroup", { name: "Layout" })).toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(9);
    expect(screen.getByRole("radio", { name: "Grid" })).toHaveAttribute(
      "aria-checked",
      "true"
    );
    expect(screen.getByRole("group")).toHaveAttribute(
      "aria-roledescription",
      "gallery"
    );
    expect(screen.getByText("6 cards")).toBeInTheDocument();
  });

  it("switches layouts on click and keyboard arrows and invokes onLayoutChange", () => {
    const onLayoutChange = vi.fn();
    render(
      <MorphGallery
        items={DEFAULT_MORPH_ITEMS.slice(0, 6)}
        onLayoutChange={onLayoutChange}
      />
    );

    const masonryRadio = screen.getByRole("radio", { name: "Masonry" });
    fireEvent.click(masonryRadio);

    expect(onLayoutChange).toHaveBeenCalledWith("masonry");
    expect(masonryRadio).toHaveAttribute("aria-checked", "true");

    fireEvent.keyDown(masonryRadio, { key: "ArrowRight" });
    expect(onLayoutChange).toHaveBeenCalledWith("list");
    expect(screen.getByRole("radio", { name: "List" })).toHaveAttribute(
      "aria-checked",
      "true"
    );
  });

  it("opens a card in place on click and closes on Escape", () => {
    const items = DEFAULT_MORPH_ITEMS.slice(0, 4);
    const onOpen = vi.fn();
    render(<MorphGallery items={items} onOpen={onOpen} />);

    const card = screen.getByRole("button", {
      name: `${items[0].title}, ${items[0].subtitle}`,
    });
    fireEvent.click(card);

    expect(onOpen).toHaveBeenCalledWith(items[0]);
    expect(card).toHaveAttribute("aria-expanded", "true");

    fireEvent.keyDown(card, { key: "Escape" });

    expect(onOpen).toHaveBeenLastCalledWith(null);
    expect(card).toHaveAttribute("aria-expanded", "false");
  });

  it("limits rendered items when maxItems is provided", () => {
    render(<MorphGallery items={DEFAULT_MORPH_ITEMS} maxItems={5} />);

    expect(screen.getByText("5 cards")).toBeInTheDocument();
    expect(screen.getByRole("group")).toHaveAttribute(
      "aria-label",
      "5 cards in grid layout"
    );
  });

  it("locks to a single layout and auto-hides the switcher", () => {
    render(
      <MorphGallery
        items={DEFAULT_MORPH_ITEMS.slice(0, 6)}
        layouts={["fan"]}
        defaultLayout="grid"
      />
    );

    expect(
      screen.queryByRole("radiogroup", { name: "Layout" })
    ).not.toBeInTheDocument();
    expect(screen.getByRole("group")).toHaveAttribute(
      "aria-label",
      "6 cards in fan layout"
    );
  });

  it("renders only the specified subset of layouts", () => {
    render(
      <MorphGallery
        items={DEFAULT_MORPH_ITEMS.slice(0, 6)}
        layouts={["masonry", "list"]}
        defaultLayout="grid"
      />
    );

    const radios = screen.getAllByRole("radio");
    expect(radios).toHaveLength(2);
    expect(screen.getByRole("radio", { name: "Masonry" })).toHaveAttribute(
      "aria-checked",
      "true"
    );
    expect(screen.getByRole("radio", { name: "List" })).toBeInTheDocument();
  });

  it("hides the switcher when showSwitch is false", () => {
    render(
      <MorphGallery
        items={DEFAULT_MORPH_ITEMS.slice(0, 6)}
        showSwitch={false}
      />
    );

    expect(
      screen.queryByRole("radiogroup", { name: "Layout" })
    ).not.toBeInTheDocument();
  });
});
