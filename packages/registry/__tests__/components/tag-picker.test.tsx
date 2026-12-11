import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { TagPicker } from "../../src/components/tag-picker";

describe("TagPicker", () => {
  it("renders default selected tag (Node) and remaining tags in the tray", () => {
    render(<TagPicker />);

    expect(screen.getByText("TAGS")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Remove Node" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add React" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add Jest" })).toBeInTheDocument();
  });

  it("moves a tag from the tray to selected and back on remove", () => {
    const onChange = vi.fn();
    render(<TagPicker onChange={onChange} />);

    fireEvent.click(screen.getByRole("button", { name: "Add React" }));
    expect(onChange).toHaveBeenLastCalledWith(["Node", "React"]);
    expect(screen.getByRole("button", { name: "Remove React" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Add React" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Remove React" }));
    expect(onChange).toHaveBeenLastCalledWith(["Node"]);
    expect(screen.getByRole("button", { name: "Add React" })).toBeInTheDocument();
  });

  it("enforces maxTags, hides Select all, and disables all remaining tray tags uniformly", () => {
    const onChange = vi.fn();
    render(<TagPicker maxTags={2} onChange={onChange} />);

    expect(screen.queryByRole("button", { name: "Select all" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Add React" }));
    expect(onChange).toHaveBeenCalledTimes(1);

    const remainingButtons = screen.getAllByRole("button", { name: /^Add / });
    expect(remainingButtons.length).toBe(13);
    for (const btn of remainingButtons) {
      expect(btn).toBeDisabled();
    }

    fireEvent.click(screen.getByRole("button", { name: "Add Jest" }));
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("supports Select all and Remove all actions with prop overrides", () => {
    const onChange = vi.fn();
    render(
      <TagPicker
        tags={["Node", "React", "Vue"]}
        selectAllLabel="Pick all"
        removeAllLabel="Clear all"
        onChange={onChange}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Pick all" }));
    expect(onChange).toHaveBeenLastCalledWith(["Node", "React", "Vue"]);

    fireEvent.click(screen.getByRole("button", { name: "Clear all" }));
    expect(onChange).toHaveBeenLastCalledWith([]);
  });

  it("allows creating custom tags via Enter and hides bulk actions when disabled", () => {
    const onChange = vi.fn();
    const onCreateTag = vi.fn();
    render(
      <TagPicker
        showSelectAll={false}
        showRemoveAll={false}
        onChange={onChange}
        onCreateTag={onCreateTag}
      />
    );

    expect(screen.queryByRole("button", { name: "Select all" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Remove all" })).not.toBeInTheDocument();

    const input = screen.getByRole("textbox", { name: "Create new tag" });
    fireEvent.change(input, { target: { value: "Bun" } });
    fireEvent.keyDown(input, { key: "Enter" });

    expect(onCreateTag).toHaveBeenCalledWith("Bun");
    expect(onChange).toHaveBeenLastCalledWith(["Node", "Bun"]);
    expect(screen.getByRole("button", { name: "Remove Bun" })).toBeInTheDocument();
  });

  it("shows placeholder when allowCreate is false and all tags are removed", () => {
    render(<TagPicker allowCreate={false} placeholder="Pick tags..." />);

    fireEvent.click(screen.getByRole("button", { name: "Remove Node" }));
    expect(screen.getByText("Pick tags...")).toBeInTheDocument();
  });
});
