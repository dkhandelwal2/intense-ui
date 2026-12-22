import type React from "react";

export type MemberRole = "Member" | "Admin" | "Viewer" | (string & {});

export interface TeamMember {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly role?: MemberRole;
  readonly avatarUrl?: string;
  readonly gradient?: string;
}

export interface InviteFieldLabels {
  readonly trigger?: string;
  readonly placeholder?: string;
  readonly send?: string;
  readonly sending?: string;
  readonly overflowLabel?: (count: number) => string;
  readonly seatLimitLabel?: (count: number, max: number) => string;
}

export interface InviteFieldProps {
  /** Initial list of team members rendered in the overlapping avatar stack. */
  readonly members?: readonly TeamMember[];
  /** Async or sync callback fired upon invite submission. Return false to trigger an error state. */
  readonly onInvite?: (
    email: string,
    role: MemberRole
  ) => Promise<boolean | void> | boolean | void;
  /** Async or sync callback fired when an admin removes a member. Return false to cancel removal. */
  readonly onRemove?: (
    member: TeamMember
  ) => Promise<boolean | void> | boolean | void;
  /** Maximum number of avatars shown before collapsing into the +N overflow counter. */
  readonly maxVisible?: number;
  /** Optional maximum number of total team members allowed (seat cap). */
  readonly maxMembers?: number;
  /** Allowed permission roles selectable in the dropdown. */
  readonly roles?: readonly MemberRole[];
  /** Initially selected role when the invite field opens. */
  readonly defaultRole?: MemberRole;
  /** Restricts role selection and member removal to admins only. When false, role is locked and remove controls are hidden. */
  readonly isAdmin?: boolean;
  /** Enables or disables the admin member removal controls (requires isAdmin to be true). */
  readonly allowRemove?: boolean;
  /** Accent color for the send button and active role highlight (defaults to var(--theme-primary)). */
  readonly accentColor?: string;
  /** Custom UI labels for localization or branding. */
  readonly labels?: InviteFieldLabels;
  /** Disables user interaction and opening. */
  readonly disabled?: boolean;
  /** Additional Tailwind CSS classes applied to the root element. */
  readonly className?: string;
}

export type InviteSubmitStage = "idle" | "loading" | "success" | "vaporizing";

export interface AvatarCircleProps {
  readonly member: TeamMember;
  readonly size?: "sm" | "md";
  readonly showTooltip?: boolean;
  readonly isActive?: boolean;
  readonly onActivate?: () => void;
  readonly onDeactivate?: () => void;
  readonly onToggle?: () => void;
  readonly canRemove?: boolean;
  readonly onRemove?: (member: TeamMember) => void;
  readonly zIndex?: number;
}

export interface AvatarStackProps {
  readonly members: readonly TeamMember[];
  readonly maxVisible: number;
  readonly canRemove?: boolean;
  readonly onRemove?: (member: TeamMember) => void;
  readonly overflowLabel?: (count: number) => string;
}

export interface InviteFormProps {
  readonly inputRef: React.RefObject<HTMLInputElement | null>;
  readonly email: string;
  readonly onEmailChange: (value: string) => void;
  readonly placeholder: string;
  readonly sendLabel: string;
  readonly sendingLabel: string;
  readonly stage: InviteSubmitStage;
  readonly vaporizeText: string;
  readonly errorMsg: string | null;
  readonly roles: readonly MemberRole[];
  readonly selectedRole: MemberRole;
  readonly onSelectRole: (role: MemberRole) => void;
  readonly isAdmin: boolean;
  readonly isBusy: boolean;
  readonly isSuccess: boolean;
  readonly canSubmit: boolean;
  readonly disabled: boolean;
  readonly onCancel: () => void;
  readonly onSubmit: (e: React.FormEvent) => void;
}

export interface RoleSelectorProps {
  readonly roles: readonly MemberRole[];
  readonly selectedRole: MemberRole;
  readonly onSelectRole: (role: MemberRole) => void;
  readonly isAdmin?: boolean;
  readonly disabled?: boolean;
}

export interface UseInviteFieldOptions {
  readonly initialMembers: readonly TeamMember[];
  readonly roles: readonly MemberRole[];
  readonly defaultRole: MemberRole;
  readonly isAdmin: boolean;
  readonly allowRemove: boolean;
  readonly disabled: boolean;
  readonly maxMembers?: number;
  readonly shouldReduceMotion: boolean;
  readonly onInvite?: InviteFieldProps["onInvite"];
  readonly onRemove?: InviteFieldProps["onRemove"];
}
