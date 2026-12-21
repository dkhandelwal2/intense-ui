import React from "react";
import type { ShowcaseDefinition } from "../registry-types";
import {
  DEFAULT_MORPH_GALLERY_PROPS,
  type MorphGalleryCustomProps,
} from "./types";
import { MorphGalleryPreview } from "./morph-gallery-preview";
import { generateMorphGalleryCode } from "./code-generator";
import { MorphGalleryPlaygroundStudio } from "../playground-studio";

export const morphGalleryShowcaseDefinition: ShowcaseDefinition<MorphGalleryCustomProps> =
  {
    slug: "morph-gallery",
    defaultProps: DEFAULT_MORPH_GALLERY_PROPS,
    renderPreview: ({ customProps, activeTocId, isCustomizing }) => (
      <MorphGalleryPreview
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
      <MorphGalleryPlaygroundStudio
        customProps={customProps}
        onChange={onChange}
        onViewCode={onViewCode}
        hidePreview={hidePreview}
        className="flex h-full min-h-0 w-full flex-1 flex-col"
      />
    ),
    generateCode: ({ customProps }) => generateMorphGalleryCode(customProps),
    getMeta: (props) => ({
      activeScale: props.defaultLayout.toUpperCase(),
      activeColor: `${props.itemCount} cards`,
    }),
  };
