import type {
  ScratchCardFoilPreset,
  ScratchCardVariant,
} from "@/components/ui/scratch-card";
import { DEFAULT_GENERIC_PROPS, type GenericCustomProps } from "@/components/layout/bento";

export interface ScratchCardCustomProps extends GenericCustomProps {
  variant: ScratchCardVariant;
  foilPreset: ScratchCardFoilPreset;
  brushSize: number;
  finishPercent: number;
  width: number;
  height: number;
  coverText: string;
  showProgress: boolean;
  showReset: boolean;
}

export const DEFAULT_SCRATCH_CARD_PROPS: ScratchCardCustomProps = {
  ...DEFAULT_GENERIC_PROPS,
  variant: "gift-ribbon",
  foilPreset: "silver",
  brushSize: 28,
  finishPercent: 55,
  width: 320,
  height: 200,
  coverText: "",
  showProgress: true,
  showReset: true,
};
