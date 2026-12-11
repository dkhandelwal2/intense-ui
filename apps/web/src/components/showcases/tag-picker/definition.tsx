import React from "react";
import type { ShowcaseDefinition } from "../registry-types";
import { DEFAULT_TAG_PICKER_PROPS, TagPickerCustomProps } from "./types";
import { TagPickerPreview } from "./tag-picker-preview";
import { generateTagPickerCode } from "./code-generator";
import { TagPickerPlaygroundStudio } from "../playground-studio";

export const tagPickerShowcaseDefinition: ShowcaseDefinition<TagPickerCustomProps> = {
  slug: "tag-picker",
  defaultProps: DEFAULT_TAG_PICKER_PROPS,
  renderPreview: ({ customProps, activeTocId, isCustomizing }) => (
    <TagPickerPreview
      customProps={customProps}
      activeTocId={activeTocId}
      isCustomizing={isCustomizing}
    />
  ),
  renderPlayground: ({ customProps, onChange, onViewCode, hidePreview = true }) => (
    <TagPickerPlaygroundStudio
      customProps={customProps}
      onChange={onChange}
      onViewCode={onViewCode}
      hidePreview={hidePreview}
      className="w-full h-full flex-1 min-h-0 flex flex-col"
    />
  ),
  generateCode: ({ customProps }) => generateTagPickerCode(customProps),
  getMeta: (props) => ({
    activeScale: props.size.toUpperCase(),
    activeColor: props.maxTags ? `Max ${props.maxTags}` : "Unlimited",
  }),
};
