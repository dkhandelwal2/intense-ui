import { DEFAULT_REVEAL_COPY_PROPS, type RevealCopyCustomProps } from "./types";

export function generateRevealCopyCode(
  props: RevealCopyCustomProps
): string {
  const lines: string[] = [];

  lines.push(`      value="${props.value}"`);
  if (props.visibleStart !== DEFAULT_REVEAL_COPY_PROPS.visibleStart) {
    lines.push(`      visibleStart={${props.visibleStart}}`);
  }
  if (props.visibleEnd !== DEFAULT_REVEAL_COPY_PROPS.visibleEnd) {
    lines.push(`      visibleEnd={${props.visibleEnd}}`);
  }
  if (props.groupSize !== DEFAULT_REVEAL_COPY_PROPS.groupSize) {
    lines.push(`      groupSize={${props.groupSize}}`);
  }
  if (props.maskChar !== DEFAULT_REVEAL_COPY_PROPS.maskChar) {
    lines.push(`      maskChar="${props.maskChar}"`);
  }
  if (props.revealDuration !== DEFAULT_REVEAL_COPY_PROPS.revealDuration) {
    lines.push(`      revealDuration={${props.revealDuration}}`);
  }
  if (props.copiedDuration !== DEFAULT_REVEAL_COPY_PROPS.copiedDuration) {
    lines.push(`      copiedDuration={${props.copiedDuration}}`);
  }
  if (!props.hideAfterCopy) {
    lines.push(`      hideAfterCopy={false}`);
  }
  if (props.size !== DEFAULT_REVEAL_COPY_PROPS.size) {
    lines.push(`      size="${props.size}"`);
  }
  if (props.accent !== DEFAULT_REVEAL_COPY_PROPS.accent) {
    lines.push(`      accent="${props.accent}"`);
  }
  if (props.disabled) {
    lines.push(`      disabled`);
  }

  return `"use client";

import { RevealCopy } from "@/components/ui/reveal-copy";

export default function RevealCopyDemo() {
  return (
    <RevealCopy
${lines.join("\n")}
      onCopy={(val) => console.log("Copied:", val)}
    />
  );
}`;
}
