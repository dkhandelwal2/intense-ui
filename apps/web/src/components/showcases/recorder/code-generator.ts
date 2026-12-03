import type { RecorderCustomProps } from "./types";

export function generateRecorderCode(props: RecorderCustomProps): string {
  const lines = [
    `"use client";`,
    ``,
    `import { Recorder } from "@/components/ui/recorder";`,
    ``,
    `export default function RecorderExample() {`,
    `  return (`,
    `    <Recorder`,
    `      variant="${props.variant}"`,
    ...(props.title ? [`      title="${props.title}"`] : []),
    `      size="${props.size}"`,
    ...(props.variant === "video"
      ? [`      defaultCameraOn={${props.defaultCameraOn}}`]
      : []),
    `      defaultMuted={${props.defaultMuted}}`,
    `    />`,
    `  );`,
    `}`,
  ];
  return lines.join("\n");
}
