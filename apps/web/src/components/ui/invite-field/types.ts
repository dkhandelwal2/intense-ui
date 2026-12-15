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
