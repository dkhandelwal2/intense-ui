import type { MorphLayout } from "@/components/ui/morph-gallery";

export interface MorphGalleryCustomProps {
  defaultLayout: MorphLayout;
  showCaption: boolean;
  showHeader: boolean;
  itemCount: number;
}

export const DEFAULT_MORPH_GALLERY_PROPS: MorphGalleryCustomProps = {
  defaultLayout: "grid",
  showCaption: true,
  showHeader: false,
  itemCount: 12,
};
