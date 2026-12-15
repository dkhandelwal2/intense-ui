import React from "react";
import type { ComponentDocData } from "./types";
import { INVITE_FIELD_EXAMPLES } from "@/components/showcases/invite-field/constants";

export { INVITE_FIELD_EXAMPLES };

export const INVITE_FIELD_USAGE = `"use client";

import { InviteField } from "@/components/ui/invite-field";

export default function InviteFieldDemo() {
  return (
    <div className="flex items-center justify-center p-8">
      <InviteField
        onInvite={async (email, role) => {
          console.log("Invited", email, "as", role);
        }}
      />
    </div>
  );
}`;

export const inviteFieldDoc: ComponentDocData = {
  usageCode: INVITE_FIELD_USAGE,
  codeContent: INVITE_FIELD_USAGE,
  codes: INVITE_FIELD_EXAMPLES.reduce((acc, ex) => {
    acc[ex.id] = ex.code;
    return acc;
  }, {} as Record<string, string>),
  tocItems: INVITE_FIELD_EXAMPLES.map((ex) => ({
    id: ex.id,
    label: ex.label,
    icon: (
      <span
        role="img"
        aria-label={ex.label}
        className="inline-flex items-center justify-center select-none leading-none"
      >
        {ex.emoji}
      </span>
    ),
  })),
  dependencies: [
    { name: "framer-motion", command: "npm install framer-motion" },
    { name: "lucide-react", command: "npm install lucide-react" },
    { name: "clsx", command: "npm install clsx" },
    { name: "tailwind-merge", command: "npm install tailwind-merge" },
  ],
  propGroups: [
    {
      title: "Invite Field Props",
      props: [
        {
          prop: "members",
          type: "readonly TeamMember[]",
          defaultValue: "DEFAULT_MEMBERS (3)",
          description:
            "Initial array of team members rendered in the overlapping avatar stack.",
        },
        {
          prop: "onInvite",
          type: "(email: string, role: MemberRole) => Promise<boolean | void> | boolean | void",
          defaultValue: "-",
          description:
            "Async or sync callback fired on submission. Return false to show an error state.",
        },
        {
          prop: "onRemove",
          type: "(member: TeamMember) => Promise<boolean | void> | boolean | void",
          defaultValue: "-",
          description:
            "Async or sync callback fired when an admin removes a member. Return false to cancel removal.",
        },
        {
          prop: "maxVisible",
          type: "number",
          defaultValue: "4",
          description:
            "Maximum number of avatar circles shown before collapsing remaining members into +N.",
        },
        {
          prop: "maxMembers",
          type: "number",
          defaultValue: "-",
          description:
            "Optional seat cap limiting the total number of team members that can be invited.",
        },
        {
          prop: "roles",
          type: "readonly MemberRole[]",
          defaultValue: '["Member", "Admin", "Viewer"]',
          description:
            "Allowed permission roles selectable in the dropdown below the expanded pill.",
        },
        {
          prop: "defaultRole",
          type: "MemberRole",
          defaultValue: '"Member"',
          description:
            "Initially selected role when the invite field opens.",
        },
        {
          prop: "isAdmin",
          type: "boolean",
          defaultValue: "true",
          description:
            "Allows assigning roles and removing members. When false, role selection is locked and remove controls are hidden.",
        },
        {
          prop: "allowRemove",
          type: "boolean",
          defaultValue: "true",
          description:
            "Enables or disables admin member removal controls on avatar hover and overflow list (requires isAdmin).",
        },
        {
          prop: "accentColor",
          type: "string",
          defaultValue: '"var(--theme-primary)"',
          description:
            "Custom CSS color for the send button and active role dropdown highlight.",
        },
        {
          prop: "labels",
          type: "InviteFieldLabels",
          defaultValue: "{}",
          description:
            "Custom UI copy for trigger, placeholder, send, sending, overflowLabel, and seatLimitLabel.",
        },
        {
          prop: "disabled",
          type: "boolean",
          defaultValue: "false",
          description: "Disables user interaction and opening.",
        },
        {
          prop: "className",
          type: "string",
          defaultValue: "-",
          description: "Additional Tailwind CSS classes applied to the root element.",
        },
      ],
    },
  ],
};
