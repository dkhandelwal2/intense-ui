import type { Transition } from "framer-motion";

export type TagPickerSize = "sm" | "md" | "lg";

export interface TagPickerProps {
  /** All available tag labels */
  tags?: readonly string[];
  /** Controlled selected tags */
  selected?: readonly string[];
  /** Initial selected tags when uncontrolled */
  defaultSelected?: readonly string[];
  /** Callback fired when selected tags change */
  onChange?: (selected: string[]) => void;
  /** Uppercase section label above the selected tags input box */
  label?: string;
  /** Placeholder shown when no tags are selected or inside the inline create input */
  placeholder?: string;
  /** Maximum number of selectable tags */
  maxTags?: number;
  /** Visual size preset */
  size?: TagPickerSize;
  /** Allow users to type and create custom tags inside the input box */
  allowCreate?: boolean;
  /** Callback fired when a brand-new custom tag is created */
  onCreateTag?: (tag: string) => void;
  /** Show the "Select all" action button */
  showSelectAll?: boolean;
  /** Show the "Remove all" action button */
  showRemoveAll?: boolean;
  /** Custom label for the Select all action */
  selectAllLabel?: string;
  /** Custom label for the Remove all action */
  removeAllLabel?: string;
  /** Disable interactions */
  disabled?: boolean;
  /** Additional root className */
  className?: string;
}

export interface TagTrayProps {
  instanceId: string;
  availableTags: string[];
  selectedCount: number;
  flyingTags: Record<string, true>;
  maxTags?: number;
  isMaxReached: boolean;
  shouldReduceMotion: boolean | null;
  springTransition: Transition;
  trayClassName: string;
  trayChipClassName: string;
  showSelectAllAction: boolean;
  canSelectAll: boolean;
  showRemoveAll: boolean;
  canRemoveAll: boolean;
  selectAllLabel: string;
  removeAllLabel: string;
  showTrayFooter: boolean;
  onSelectTag: (tag: string) => void;
  onSelectAll: () => void;
  onRemoveAll: () => void;
}
