import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { InviteField, DEFAULT_MEMBERS } from "../../src/components/invite-field";

describe("InviteField", () => {
  it("renders default avatar initials and the Invite trigger button", () => {
    render(<InviteField />);

    expect(screen.getByText("RM")).toBeInTheDocument();
    expect(screen.getByText("CL")).toBeInTheDocument();
    expect(screen.getByText("DK")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Invite" })).toBeInTheDocument();
  });

  it("shows member name, role, and email in avatar tooltip on click or pointer hover", async () => {
    render(<InviteField />);

    const secondAvatar = screen.getByLabelText(
      `${DEFAULT_MEMBERS[1].name} (${DEFAULT_MEMBERS[1].email})`
    );
    fireEvent.click(secondAvatar);

    const tooltip = screen.getByRole("tooltip");
    expect(tooltip).toHaveTextContent(DEFAULT_MEMBERS[1].name);
    expect(tooltip).toHaveTextContent(String(DEFAULT_MEMBERS[1].role));
    expect(tooltip).toHaveTextContent(DEFAULT_MEMBERS[1].email);

    // Clicking again toggles it closed
    fireEvent.click(secondAvatar);
    await waitFor(() => {
      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    });

    // Pointer hover also opens tooltip
    fireEvent.pointerEnter(secondAvatar, { pointerType: "mouse" });
    expect(screen.getByRole("tooltip")).toHaveTextContent(
      DEFAULT_MEMBERS[1].name
    );
  });

  it("expands the capsule with inline role selector in the same input row", () => {
    render(<InviteField />);

    fireEvent.click(screen.getByRole("button", { name: "Invite" }));

    expect(
      screen.getByRole("textbox", { name: "Invite team member email" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Select role: Member" })
    ).toBeInTheDocument();
  });

  it("keeps send button disabled until email format is valid", () => {
    render(<InviteField />);

    fireEvent.click(screen.getByRole("button", { name: "Invite" }));
    const input = screen.getByRole("textbox", {
      name: "Invite team member email",
    });
    const sendBtn = screen.getByRole("button", { name: /^send$/i });

    expect(sendBtn).toBeDisabled();

    fireEvent.change(input, { target: { value: "yo@g" } });
    expect(sendBtn).toBeDisabled();

    fireEvent.submit(input.closest("form")!);
    expect(screen.getByRole("alert")).toHaveTextContent("Invalid email");

    fireEvent.change(input, { target: { value: "r@gmail.com.cksj" } });
    expect(sendBtn).toBeDisabled();

    fireEvent.change(input, { target: { value: "a..b@gmail.com" } });
    expect(sendBtn).toBeDisabled();

    fireEvent.change(input, { target: { value: "yo@gmail.com" } });
    expect(sendBtn).toBeEnabled();

    fireEvent.change(input, { target: { value: "dev@acme.co.uk" } });
    expect(sendBtn).toBeEnabled();
  });

  it("shows 'Already invited' alert when submitting an existing member email", () => {
    render(<InviteField />);

    fireEvent.click(screen.getByRole("button", { name: "Invite" }));
    const input = screen.getByRole("textbox", {
      name: "Invite team member email",
    });
    fireEvent.change(input, { target: { value: DEFAULT_MEMBERS[0].email } });
    fireEvent.submit(input.closest("form")!);

    expect(screen.getByRole("alert")).toHaveTextContent("Already invited");
  });

  it("calls onInvite with trimmed email and selected role", async () => {
    const onInvite = vi.fn().mockResolvedValue(true);
    render(<InviteField onInvite={onInvite} />);

    fireEvent.click(screen.getByRole("button", { name: "Invite" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Select role: Member" })
    );
    fireEvent.click(screen.getByRole("option", { name: "Admin" }));

    const input = screen.getByRole("textbox", {
      name: "Invite team member email",
    });
    fireEvent.change(input, { target: { value: "  sam.lee@acme.dev  " } });
    fireEvent.submit(input.closest("form")!);

    await waitFor(() => {
      expect(onInvite).toHaveBeenCalledWith("sam.lee@acme.dev", "Admin");
    });
  });

  it("collapses extra members into +N overflow button and opens member popover", () => {
    render(<InviteField maxVisible={2} />);

    const overflowBtn = screen.getByRole("button", {
      name: "Show 1 more members",
    });
    expect(overflowBtn).toHaveTextContent("+1");

    fireEvent.click(overflowBtn);
    expect(screen.getByText("Members (1)")).toBeInTheDocument();
    expect(screen.getByText(DEFAULT_MEMBERS[2].name)).toBeInTheDocument();
  });

  it("locks role selection when isAdmin is false and applies accentColor", () => {
    const { container } = render(
      <InviteField isAdmin={false} defaultRole="Member" accentColor="#10b981" />
    );

    const root = container.querySelector('[style*="--invite-accent"]');
    expect(root).toHaveStyle({ "--invite-accent": "#10b981" });

    fireEvent.click(screen.getByRole("button", { name: "Invite" }));
    expect(
      screen.getByLabelText("Role locked to Member (Admin only)")
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Select role/i })
    ).not.toBeInTheDocument();

    const firstAvatar = screen.getByLabelText(
      `${DEFAULT_MEMBERS[0].name} (${DEFAULT_MEMBERS[0].email})`
    );
    fireEvent.mouseEnter(firstAvatar);
    expect(
      screen.queryByRole("button", { name: `Remove ${DEFAULT_MEMBERS[0].name}` })
    ).not.toBeInTheDocument();
  });

  it("allows admins to remove members via avatar hover or overflow popover", async () => {
    const onRemove = vi.fn().mockResolvedValue(true);
    render(<InviteField maxVisible={2} onRemove={onRemove} />);

    // Remove visible member on hover
    const firstAvatar = screen.getByLabelText(
      `${DEFAULT_MEMBERS[0].name} (${DEFAULT_MEMBERS[0].email})`
    );
    fireEvent.click(firstAvatar);
    fireEvent.click(
      screen.getByRole("button", { name: `Remove ${DEFAULT_MEMBERS[0].name}` })
    );

    await waitFor(() => {
      expect(onRemove).toHaveBeenCalledWith(DEFAULT_MEMBERS[0]);
      expect(
        screen.queryByLabelText(
          `${DEFAULT_MEMBERS[0].name} (${DEFAULT_MEMBERS[0].email})`
        )
      ).not.toBeInTheDocument();
    });
  });

  it("hides remove controls when allowRemove is false even for admins", () => {
    render(<InviteField isAdmin allowRemove={false} />);

    const firstAvatar = screen.getByLabelText(
      `${DEFAULT_MEMBERS[0].name} (${DEFAULT_MEMBERS[0].email})`
    );
    fireEvent.mouseEnter(firstAvatar);
    expect(
      screen.queryByRole("button", { name: `Remove ${DEFAULT_MEMBERS[0].name}` })
    ).not.toBeInTheDocument();
  });

  it("enforces maxMembers seat cap and unlocks when a member is removed", async () => {
    render(<InviteField maxMembers={3} />);

    const limitBtn = screen.getByRole("button", { name: "Seat limit reached" });
    expect(limitBtn).toBeDisabled();
    expect(limitBtn).toHaveTextContent("3/3 full");

    const firstAvatar = screen.getByLabelText(
      `${DEFAULT_MEMBERS[0].name} (${DEFAULT_MEMBERS[0].email})`
    );
    fireEvent.click(firstAvatar);
    fireEvent.click(
      screen.getByRole("button", { name: `Remove ${DEFAULT_MEMBERS[0].name}` })
    );

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Invite" })).toBeEnabled();
    });
  });
});
