import type { ScratchCardCustomProps } from "./types";

export function generateScratchCardCode(props: ScratchCardCustomProps): string {
  const lines = [
    `"use client";`,
    ``,
    `import { ScratchCard } from "@/components/ui/scratch-card";`,
    ``,
    `export default function ScratchCardExample() {`,
    `  return (`,
    `    <ScratchCard`,
    `      variant="${props.variant}"`,
    `      foilPreset="${props.foilPreset}"`,
    `      width={${props.width}}`,
    `      height={${props.height}}`,
    `      brushSize={${props.brushSize}}`,
    `      finishPercent={${props.finishPercent}}`,
    `      coverText="${props.coverText}"`,
    `      showProgress={${props.showProgress}}`,
    `      showReset={${props.showReset}}`,
    `    >`,
    `      <div className="text-center space-y-1">`,
    `        <p className="text-2xl font-black tracking-tight">50% OFF</p>`,
    `        <p className="text-xs font-mono text-[var(--theme-primary)]">CODE: INTENSE50</p>`,
    `      </div>`,
    `    </ScratchCard>`,
    `  );`,
    `}`,
  ];
  return lines.join("\n");
}
