import React from "react";
import type { ShowcaseDefinition } from "../registry-types";
import { RecorderCustomProps, DEFAULT_RECORDER_PROPS } from "./types";
import { RecorderPreview } from "./recorder-preview";
import { generateRecorderCode } from "./code-generator";
import { RecorderPlaygroundStudio } from "../playground-studio";

export const recorderShowcaseDefinition: ShowcaseDefinition<RecorderCustomProps> = {
  slug: "recorder",
  defaultProps: DEFAULT_RECORDER_PROPS,
  renderPreview: ({ customProps, activeTocId, isCustomizing }) => (
    <RecorderPreview
      customProps={customProps}
      activeTocId={activeTocId}
      isCustomizing={isCustomizing}
    />
  ),
  renderPlayground: ({ customProps, onChange, onViewCode, hidePreview = true }) => (
    <RecorderPlaygroundStudio
      customProps={customProps}
      onChange={onChange}
      onViewCode={onViewCode}
      hidePreview={hidePreview}
      className="w-full h-full flex-1 min-h-0 flex flex-col"
    />
  ),
  generateCode: ({ customProps }) => generateRecorderCode(customProps),
  getMeta: (props) => ({
    activeScale: props.size.toUpperCase(),
    activeColor: "",
  }),
};
