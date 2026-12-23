import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  AccordionChat,
} from "../../src/components/accordion";

describe("Accordion Component", () => {
  it("renders closed by default with content hidden", () => {
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger>Section 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    expect(screen.getByRole("button", { name: /section 1/i })).toBeInTheDocument();
    expect(screen.queryByText("Content 1")).not.toBeInTheDocument();
  });

  it("expands content on trigger click", () => {
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger>Section 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    const trigger = screen.getByRole("button", { name: /section 1/i });
    fireEvent.click(trigger);
    expect(screen.getByText("Content 1")).toBeInTheDocument();
  });

  it("collapses content when clicked again in collapsible mode", async () => {
    render(
      <Accordion type="single" collapsible defaultValue="item-1">
        <AccordionItem value="item-1">
          <AccordionTrigger>Section 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    expect(screen.getByText("Content 1")).toBeInTheDocument();
    const trigger = screen.getByRole("button", { name: /section 1/i });
    fireEvent.click(trigger);

    await waitFor(() => {
      expect(screen.queryByText("Content 1")).not.toBeInTheDocument();
    });
  });
});

describe("AccordionChat Component", () => {
  const sampleItems = [
    { id: "q1", question: "Is it free?", answer: "Yes, completely open source." },
    { id: "q2", question: "Is it accessible?", answer: "Yes, full keyboard navigation." },
  ];

  it("renders collapsed by default and toggles answers on click", async () => {
    render(<AccordionChat items={sampleItems} />);

    const q1 = screen.getByRole("button", { name: "Is it free?" });
    const q2 = screen.getByRole("button", { name: "Is it accessible?" });
    expect(q1).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("Yes, completely open source.")).not.toBeInTheDocument();

    fireEvent.click(q1);
    expect(q1).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Yes, completely open source.")).toBeInTheDocument();

    // Single-open: opening q2 closes q1
    fireEvent.click(q2);
    expect(q2).toHaveAttribute("aria-expanded", "true");
    expect(q1).toHaveAttribute("aria-expanded", "false");
    await waitFor(() => {
      expect(screen.queryByText("Yes, completely open source.")).not.toBeInTheDocument();
    });
  });

  it("supports ArrowDown, ArrowUp, Home, and End keyboard navigation", () => {
    render(<AccordionChat items={sampleItems} />);

    const q1 = screen.getByRole("button", { name: "Is it free?" });
    const q2 = screen.getByRole("button", { name: "Is it accessible?" });

    q1.focus();
    fireEvent.keyDown(q1, { key: "ArrowDown" });
    expect(q2).toHaveFocus();

    fireEvent.keyDown(q2, { key: "ArrowDown" });
    expect(q1).toHaveFocus();

    fireEvent.keyDown(q1, { key: "End" });
    expect(q2).toHaveFocus();

    fireEvent.keyDown(q2, { key: "Home" });
    expect(q1).toHaveFocus();
  });

  it("hides avatar when avatar={null} is passed and respects custom accentColor", () => {
    const { container } = render(
      <AccordionChat items={sampleItems} defaultValue="q1" avatar={null} accentColor="#10b981" />
    );

    const root = container.querySelector('[data-slot="accordion-chat"]');
    expect(root).toHaveStyle({ "--chat-accent": "#10b981" });
    expect(container.querySelector('[data-slot="accordion-chat-answer"] span[aria-hidden="true"]')).toBeNull();
  });
});
