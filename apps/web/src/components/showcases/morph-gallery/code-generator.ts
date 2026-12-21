import {
  DEFAULT_MORPH_GALLERY_PROPS,
  type MorphGalleryCustomProps,
} from "./types";

export function generateMorphGalleryCode(
  props: MorphGalleryCustomProps
): string {
  const lines: string[] = [];

  if (props.defaultLayout !== DEFAULT_MORPH_GALLERY_PROPS.defaultLayout) {
    lines.push(`      defaultLayout="${props.defaultLayout}"`);
  }
  if (!props.showCaption) {
    lines.push(`      showCaption={false}`);
  }
  if (props.showHeader) {
    lines.push(`      title="Visual archive"`);
    lines.push(`      lede="Switch layouts or drag the carousel and helix."`);
  }

  const propBlock = lines.length > 0 ? `\n${lines.join("\n")}\n    ` : " ";

  return `"use client";

import { MorphGallery } from "@/components/ui/morph-gallery";

export default function MorphGalleryDemo() {
  return (
    <MorphGallery${propBlock}/>
  );
}`;
}
