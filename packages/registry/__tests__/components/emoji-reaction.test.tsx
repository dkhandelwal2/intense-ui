import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { EmojiReaction } from "../../src/components/emoji-reaction";

describe("EmojiReaction", () => {
  it("opens reaction bar from trigger button and increments count on click", () => {
    const onReact = vi.fn();
    render(<EmojiReaction variant="trigger" onReact={onReact} />);

    expect(
      screen.queryByRole("toolbar", { name: "Emoji reactions" })
    ).not.toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Toggle emoji reactions" })
    );
    expect(
      screen.getByRole("toolbar", { name: "Emoji reactions" })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "React with 🔥" }));
    expect(onReact).toHaveBeenCalledWith("🔥", { "🔥": 1 });
    expect(
      screen.getByRole("button", { name: "🔥 count 1" })
    ).toBeInTheDocument();
  });

  it("opens searchable emoji bundle and lets user react with any bundle emoji", () => {
    const onReact = vi.fn();
    render(<EmojiReaction variant="bar" onReact={onReact} />);

    fireEvent.click(
      screen.getByRole("button", { name: "Open emoji bundle" })
    );

    const search = screen.getByRole("textbox", { name: "Search emojis" });
    fireEvent.change(search, { target: { value: "unicorn" } });

    const unicornBtn = screen.getByRole("button", { name: /Unicorn/i });
    fireEvent.click(unicornBtn);

    expect(onReact).toHaveBeenCalledWith("🦄", { "🦄": 1 });
    expect(
      screen.getByRole("button", { name: "🦄 count 1" })
    ).toBeInTheDocument();
  });

  it("supports size variants (sm, md, lg, xl) and custom spreadCount", () => {
    const { rerender } = render(
      <EmojiReaction variant="bar" size="sm" spreadCount={5} />
    );
    expect(screen.getByRole("button", { name: "React with 😍" })).toHaveClass(
      "h-8",
      "w-8"
    );

    rerender(<EmojiReaction variant="bar" size="xl" spreadCount={20} />);
    expect(screen.getByRole("button", { name: "React with 😍" })).toHaveClass(
      "sm:h-14",
      "sm:w-14"
    );
  });
});
