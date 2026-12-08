import React from "react";
import type { ShowcaseDefinition } from "../registry-types";
import { ScratchCardCustomProps, DEFAULT_SCRATCH_CARD_PROPS } from "./types";
import { ScratchCardPreview } from "./scratch-card-preview";
import { generateScratchCardCode } from "./code-generator";
import { ScratchCardPlaygroundStudio } from "../playground-studio";

export const scratchCardShowcaseDefinition: ShowcaseDefinition<ScratchCardCustomProps> = {
  slug: "scratch-card",
  defaultProps: DEFAULT_SCRATCH_CARD_PROPS,
  renderPreview: ({ customProps, activeTocId, isCustomizing }) => (
    <ScratchCardPreview
      customProps={customProps}
      activeTocId={activeTocId}
      isCustomizing={isCustomizing}
    />
  ),
  renderPlayground: ({ customProps, onChange, onViewCode, hidePreview = true }) => (
    <ScratchCardPlaygroundStudio
      customProps={customProps}
      onChange={onChange}
      onViewCode={onViewCode}
      hidePreview={hidePreview}
      className="w-full h-full flex-1 min-h-0 flex flex-col"
    />
  ),
  generateCode: ({ customProps }) => generateScratchCardCode(customProps),
  getMeta: (props) => ({
    activeScale: `${props.width}×${props.height}`,
    activeColor: `${props.variant} • ${props.foilPreset}`,
  }),
};
