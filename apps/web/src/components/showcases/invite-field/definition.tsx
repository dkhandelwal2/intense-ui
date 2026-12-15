import React from "react";
import type { ShowcaseDefinition } from "../registry-types";
import {
  DEFAULT_INVITE_FIELD_PROPS,
  type InviteFieldCustomProps,
} from "./types";
import { InviteFieldPreview } from "./invite-field-preview";
import { generateInviteFieldCode } from "./code-generator";
import { InviteFieldPlaygroundStudio } from "../playground-studio";

export const inviteFieldShowcaseDefinition: ShowcaseDefinition<InviteFieldCustomProps> =
  {
    slug: "invite-field",
    defaultProps: DEFAULT_INVITE_FIELD_PROPS,
    renderPreview: ({ customProps, activeTocId, isCustomizing }) => (
      <InviteFieldPreview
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
      <InviteFieldPlaygroundStudio
        customProps={customProps}
        onChange={onChange}
        onViewCode={onViewCode}
        hidePreview={hidePreview}
        className="w-full h-full flex-1 min-h-0 flex flex-col"
      />
    ),
    generateCode: ({ customProps }) => generateInviteFieldCode(customProps),
    getMeta: (props) => ({
      activeScale: `Max ${props.maxVisible}`,
      activeColor: props.defaultRole,
    }),
  };
