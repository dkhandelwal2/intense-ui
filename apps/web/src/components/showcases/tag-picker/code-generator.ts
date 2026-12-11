import type { TagPickerCustomProps } from "./types";

export function generateTagPickerCode(props: TagPickerCustomProps): string {
  const propLines: string[] = [];

  if (props.size !== "md") {
    propLines.push(`  size="${props.size}"`);
  }
  if (props.label !== "TAGS") {
    propLines.push(`  label="${props.label}"`);
  }
  if (!props.allowCreate) {
    propLines.push(`  allowCreate={false}`);
  }
  if (!props.showSelectAll) {
    propLines.push(`  showSelectAll={false}`);
  }
  if (!props.showRemoveAll) {
    propLines.push(`  showRemoveAll={false}`);
  }
  if (props.maxTags !== undefined) {
    propLines.push(`  maxTags={${props.maxTags}}`);
  }

  const jsx =
    propLines.length === 0
      ? `      <TagPicker />`
      : `      <TagPicker\n${propLines.map((l) => `      ${l}`).join("\n")}\n      />`;

  return `"use client";

import { TagPicker } from "@/components/ui/tag-picker";

export default function TagPickerDemo() {
  return (
    <div className="flex items-center justify-center p-6">
${jsx}
    </div>
  );
}`;
}
