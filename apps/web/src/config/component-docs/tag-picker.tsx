import React from "react";
import type { ComponentDocData } from "./types";
import { TAG_PICKER_EXAMPLES } from "@/components/showcases/tag-picker/constants";

export { TAG_PICKER_EXAMPLES };

export const TAG_PICKER_USAGE = `"use client";

import { TagPicker } from "@/components/ui/tag-picker";

export default function TagPickerDemo() {
  return (
    <div className="flex items-center justify-center p-8">
      <TagPicker />
    </div>
  );
}`;

export const tagPickerDoc: ComponentDocData = {
  usageCode: TAG_PICKER_USAGE,
  codeContent: TAG_PICKER_USAGE,
  codes: TAG_PICKER_EXAMPLES.reduce((acc, ex) => {
    acc[ex.id] = ex.code;
    return acc;
  }, {} as Record<string, string>),
  tocItems: TAG_PICKER_EXAMPLES.map((ex) => ({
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
      title: "Tag Picker Props",
      props: [
        { prop: "tags", type: "readonly string[]", defaultValue: "15 tech tags", description: "All available tag labels shown across the input and tray." },
        { prop: "selected", type: "readonly string[]", defaultValue: "-", description: "Controlled list of currently selected tags." },
        { prop: "defaultSelected", type: "readonly string[]", defaultValue: '["Node"]', description: "Initial selected tags when uncontrolled." },
        { prop: "onChange", type: "(selected: string[]) => void", defaultValue: "-", description: "Callback fired whenever tags are selected, created, or removed." },
        { prop: "label", type: "string", defaultValue: '"TAGS"', description: "Uppercase heading rendered above the selected tags box." },
        { prop: "placeholder", type: "string", defaultValue: '"Add tag..."', description: "Placeholder text shown when no tags are selected." },
        { prop: "maxTags", type: "number", defaultValue: "-", description: "Optional maximum number of selectable tags." },
        { prop: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "Controls padding, border radius, and typography scale." },
        { prop: "allowCreate", type: "boolean", defaultValue: "true", description: "Enables typing and creating custom tags with Enter or comma." },
        { prop: "onCreateTag", type: "(tag: string) => void", defaultValue: "-", description: "Callback fired when a brand-new custom tag is created." },
        { prop: "showSelectAll", type: "boolean", defaultValue: "true", description: "Shows the Select all action in the header row." },
        { prop: "showRemoveAll", type: "boolean", defaultValue: "true", description: "Shows the Remove all action in the header row." },
        { prop: "selectAllLabel", type: "string", defaultValue: '"Select all"', description: "Custom label text for the Select all action." },
        { prop: "removeAllLabel", type: "string", defaultValue: '"Remove all"', description: "Custom label text for the Remove all action." },
        { prop: "disabled", type: "boolean", defaultValue: "false", description: "Disables adding, creating, or removing tags." },
      ],
    },
  ],
};
