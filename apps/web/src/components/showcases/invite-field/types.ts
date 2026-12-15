import type { MemberRole } from "@/components/ui/invite-field";

export interface InviteFieldCustomProps {
  maxVisible: number;
  maxMembers: number | undefined;
  defaultRole: MemberRole;
  isAdmin: boolean;
  allowRemove: boolean;
  accentColor: string;
  triggerLabel: string;
  sendLabel: string;
  disabled: boolean;
}

export const DEFAULT_INVITE_FIELD_PROPS: InviteFieldCustomProps = {
  maxVisible: 4,
  maxMembers: undefined,
  defaultRole: "Member",
  isAdmin: true,
  allowRemove: true,
  accentColor: "var(--theme-primary)",
  triggerLabel: "Invite",
  sendLabel: "Send",
  disabled: false,
};
