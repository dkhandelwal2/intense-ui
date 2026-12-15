import type { InviteFieldCustomProps } from "./types";

export function generateInviteFieldCode(props: InviteFieldCustomProps): string {
  const propLines: string[] = [];

  if (props.maxVisible !== 4) {
    propLines.push(`maxVisible={${props.maxVisible}}`);
  }
  if (props.maxMembers !== undefined) {
    propLines.push(`maxMembers={${props.maxMembers}}`);
  }
  if (props.defaultRole !== "Member") {
    propLines.push(`defaultRole="${props.defaultRole}"`);
  }
  if (!props.isAdmin) {
    propLines.push(`isAdmin={false}`);
  }
  if (!props.allowRemove) {
    propLines.push(`allowRemove={false}`);
  }
  if (props.accentColor !== "var(--theme-primary)") {
    propLines.push(`accentColor="${props.accentColor}"`);
  }
  if (props.triggerLabel !== "Invite" || props.sendLabel !== "Send") {
    const labelEntries: string[] = [];
    if (props.triggerLabel !== "Invite") {
      labelEntries.push(`trigger: "${props.triggerLabel}"`);
    }
    if (props.sendLabel !== "Send") {
      labelEntries.push(`send: "${props.sendLabel}"`);
    }
    propLines.push(`labels={{ ${labelEntries.join(", ")} }}`);
  }
  if (props.disabled) {
    propLines.push(`disabled`);
  }

  const jsx =
    propLines.length === 0
      ? `      <InviteField />`
      : `      <InviteField\n${propLines.map((l) => `        ${l}`).join("\n")}\n      />`;

  return `"use client";

import { InviteField } from "@/components/ui/invite-field";

export default function InviteFieldDemo() {
  return (
    <div className="flex items-center justify-center p-6">
${jsx}
    </div>
  );
}`;
}
