export interface TagPickerExample {
  id: string;
  label: string;
  emoji: string;
  description: string;
  code: string;
}

export const TAG_PICKER_EXAMPLES: readonly TagPickerExample[] = [
  {
    id: "interactive-flight",
    label: "Flying Tag Picker",
    emoji: "🏷️",
    description: "Manual selection, custom tag creation, and shared-element spring flight.",
    code: `"use client";

import { TagPicker } from "@/components/ui/tag-picker";

export default function TagPickerDemo() {
  return <TagPicker />;
}`,
  },
  {
    id: "max-tags",
    label: "Max Selection Limit",
    emoji: "🔒",
    description: "Restrict selection to at most 4 tags and dim all remaining tray tags.",
    code: `"use client";

import { TagPicker } from "@/components/ui/tag-picker";

export default function TagPickerMaxLimit() {
  return <TagPicker maxTags={4} label="STACK (MAX 4)" />;
}`,
  },
  {
    id: "compact-size",
    label: "Compact Size",
    emoji: "📐",
    description: "Dense sm preset for tight toolbars and filter drawers.",
    code: `"use client";

import { TagPicker } from "@/components/ui/tag-picker";

export default function TagPickerCompact() {
  return <TagPicker size="sm" label="TOPICS" />;
}`,
  },
] as const;
