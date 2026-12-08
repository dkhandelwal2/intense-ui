import React from "react";
import type { ShowcaseDefinition } from "../registry-types";
import {
  EmojiReactionCustomProps,
  DEFAULT_EMOJI_REACTION_PROPS,
} from "./types";
import { EmojiReactionPreview } from "./emoji-reaction-preview";
import { generateEmojiReactionCode } from "./code-generator";
import { EmojiReactionPlaygroundStudio } from "../playground-studio";

export const emojiReactionShowcaseDefinition: ShowcaseDefinition<EmojiReactionCustomProps> = {
  slug: "emoji-reaction",
  defaultProps: DEFAULT_EMOJI_REACTION_PROPS,
  renderPreview: ({ customProps, activeTocId, isCustomizing }) => (
    <EmojiReactionPreview
      customProps={customProps}
      activeTocId={activeTocId}
      isCustomizing={isCustomizing}
    />
  ),
  renderPlayground: ({ customProps, onChange, onViewCode, hidePreview = true }) => (
    <EmojiReactionPlaygroundStudio
      customProps={customProps}
      onChange={onChange}
      onViewCode={onViewCode}
      hidePreview={hidePreview}
      className="w-full h-full flex-1 min-h-0 flex flex-col"
    />
  ),
  generateCode: ({ customProps }) => generateEmojiReactionCode(customProps),
  getMeta: (props) => ({
    activeScale: props.emojiSize.toUpperCase(),
    activeColor: `${props.spreadCount}× 3D`,
  }),
};
