import type {
  EmojiReactionSize,
  EmojiReactionVariant,
} from "@/components/ui/emoji-reaction";
import {
  DEFAULT_GENERIC_PROPS,
  type GenericCustomProps,
} from "@/components/layout/bento";

export interface EmojiReactionCustomProps extends GenericCustomProps {
  emojiSize: EmojiReactionSize;
  variant: EmojiReactionVariant;
  spreadCount: number;
  enable3D: boolean;
  showBundlePicker: boolean;
  showCounts: boolean;
}

export const DEFAULT_EMOJI_REACTION_PROPS: EmojiReactionCustomProps = {
  ...DEFAULT_GENERIC_PROPS,
  emojiSize: "md",
  variant: "bar",
  spreadCount: 12,
  enable3D: true,
  showBundlePicker: true,
  showCounts: true,
};
