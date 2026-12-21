import React from "react";
import type { ShowcaseDefinition } from "../registry-types";
import {
  DEFAULT_REVEAL_COPY_PROPS,
  type RevealCopyCustomProps,
} from "./types";
import { RevealCopyPreview } from "./reveal-copy-preview";
import { generateRevealCopyCode } from "./code-generator";
import { RevealCopyPlaygroundStudio } from "../playground-studio";

export const revealCopyShowcaseDefinition: ShowcaseDefinition<RevealCopyCustomProps> =
  {
    slug: "reveal-copy",
    defaultProps: DEFAULT_REVEAL_COPY_PROPS,
    renderPreview: ({ customProps, activeTocId, isCustomizing }) => (
      <RevealCopyPreview
        customProps={customProps}
        activeTocId={activeTocId}
        isCustomizing={isCustomizing}
      />
    ),
    renderPlayground: ({
      customProps,
      onChange,
      onViewCode,
      hidePreview = true,
    }) => (
      <RevealCopyPlaygroundStudio
        customProps={customProps}
        onChange={onChange}
        onViewCode={onViewCode}
        hidePreview={hidePreview}
        className="w-full h-full flex-1 min-h-0 flex flex-col"
      />
    ),
    generateCode: ({ customProps }) => generateRevealCopyCode(customProps),
    getMeta: (props) => ({
      activeScale: props.size.toUpperCase(),
      activeColor: props.accent,
    }),
  };
