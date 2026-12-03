import type {
  RecorderSize,
  RecorderStatus,
  RecorderVariant,
} from "@/components/ui/recorder";
import { DEFAULT_GENERIC_PROPS, type GenericCustomProps } from "@/components/layout/bento";

export interface RecorderCustomProps extends GenericCustomProps {
  variant: RecorderVariant;
  status: RecorderStatus;
  title: string;
  size: RecorderSize;
  defaultCameraOn: boolean;
  defaultMuted: boolean;
  initialSeconds: number;
}

export const DEFAULT_RECORDER_PROPS: RecorderCustomProps = {
  ...DEFAULT_GENERIC_PROPS,
  variant: "video",
  status: "idle",
  title: "",
  size: "md",
  defaultCameraOn: false,
  defaultMuted: false,
  initialSeconds: 0,
};
