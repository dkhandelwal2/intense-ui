import React from "react";
import type { ShowcaseDefinition } from "../registry-types";
import {
  DEFAULT_PHONE_INPUT_PROPS,
  type PhoneInputCustomProps,
} from "./types";
import { PhoneInputPreview } from "./phone-input-preview";
import { generatePhoneInputCode } from "./code-generator";
import { PhoneInputPlaygroundStudio } from "../playground-studio";

export const phoneInputShowcaseDefinition: ShowcaseDefinition<PhoneInputCustomProps> =
  {
    slug: "phone-input",
    defaultProps: DEFAULT_PHONE_INPUT_PROPS,
    renderPreview: ({ customProps, activeTocId, isCustomizing }) => (
      <PhoneInputPreview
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
      <PhoneInputPlaygroundStudio
        customProps={customProps}
        onChange={onChange}
        onViewCode={onViewCode}
        hidePreview={hidePreview}
        className="w-full h-full flex-1 min-h-0 flex flex-col"
      />
    ),
    generateCode: ({ customProps }) => generatePhoneInputCode(customProps),
    getMeta: (props) => ({
      activeScale: props.defaultCountry,
      activeColor: props.showValidation ? "Validated" : "Plain",
    }),
  };
