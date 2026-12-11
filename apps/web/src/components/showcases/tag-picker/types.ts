import type { TagPickerSize } from "@/components/ui/tag-picker";

export interface TagPickerCustomProps {
  size: TagPickerSize;
  label: string;
  allowCreate: boolean;
  showSelectAll: boolean;
  showRemoveAll: boolean;
  maxTags: number | undefined;
}

export const DEFAULT_TAG_PICKER_PROPS: TagPickerCustomProps = {
  size: "md",
  label: "TAGS",
  allowCreate: true,
  showSelectAll: true,
  showRemoveAll: true,
  maxTags: undefined,
};
