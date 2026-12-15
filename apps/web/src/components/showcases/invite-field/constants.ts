import type { TeamMember } from "@/components/ui/invite-field";
import { DIVERSE_GRADIENTS } from "@/components/ui/invite-field";

export interface InviteFieldExample {
  readonly id: string;
  readonly label: string;
  readonly emoji: string;
  readonly description: string;
  readonly code: string;
}

export const OVERFLOW_DEMO_MEMBERS: readonly TeamMember[] = [
  {
    id: "rohan",
    name: "Rohan Mehta",
    email: "rohan@intenseui.dev",
    role: "Admin",
    gradient: DIVERSE_GRADIENTS[0],
  },
  {
    id: "clara",
    name: "Clara Lindholm",
    email: "clara@craftlabs.io",
    role: "Member",
    gradient: DIVERSE_GRADIENTS[1],
  },
  {
    id: "dev",
    name: "Dev Kapoor",
    email: "dev@pixelworks.co",
    role: "Viewer",
    gradient: DIVERSE_GRADIENTS[2],
  },
  {
    id: "nadia",
    name: "Nadia Benali",
    email: "nadia@launchpad.dev",
    role: "Member",
    gradient: DIVERSE_GRADIENTS[3],
  },
  {
    id: "toby",
    name: "Toby Brooks",
    email: "toby@verge.design",
    role: "Admin",
    gradient: DIVERSE_GRADIENTS[4],
  },
  {
    id: "hannah",
    name: "Hannah Park",
    email: "hannah@northstar.co",
    role: "Viewer",
    gradient: DIVERSE_GRADIENTS[5],
  },
];

export const INVITE_FIELD_EXAMPLES: readonly InviteFieldExample[] = [
  {
    id: "morphing-capsule",
    label: "Morphing Invite Capsule",
    emoji: "✉️",
    description:
      "Spring-animated invite pill that vaporizes sent emails and launches new avatars into the stack.",
    code: `"use client";

import { InviteField } from "@/components/ui/invite-field";

export default function InviteFieldDemo() {
  return (
    <InviteField
      onInvite={async (email, role) => {
        console.log("Invited", email, "as", role);
      }}
    />
  );
}`,
  },
  {
    id: "overflow-stack",
    label: "Overflow Members Popover",
    emoji: "👥",
    description:
      "Collapses extra teammates into a +N counter with an interactive overflow member directory.",
    code: `"use client";

import { InviteField } from "@/components/ui/invite-field";
import { OVERFLOW_DEMO_MEMBERS } from "./members";

export default function InviteFieldOverflow() {
  return <InviteField members={OVERFLOW_DEMO_MEMBERS} maxVisible={3} />;
}`,
  },
  {
    id: "admin-only",
    label: "Admin-Only Role Control",
    emoji: "🔒",
    description:
      "Lock role selection to defaultRole when isAdmin is false so only admins can assign roles.",
    code: `"use client";

import { InviteField } from "@/components/ui/invite-field";

export default function InviteFieldAdminOnly() {
  return <InviteField isAdmin={false} defaultRole="Member" />;
}`,
  },
] as const;
