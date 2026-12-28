import { ComponentDocData } from "./types";
import { buttonDoc } from "./button";
import { switchDoc } from "./switch";
import { sliderDoc } from "./slider";
import { tooltipDoc } from "./tooltip";
import { separatorDoc } from "./separator";
import { breadcrumbDoc } from "./breadcrumb";
import { skeletonDoc } from "./skeleton";
import { colorGridDoc } from "./color-grid";
import { emojiReactionDoc } from "./emoji-reaction";
import { accordionDoc } from "./accordion";
import { navBarDoc } from "./nav-bar";
import { stepCarouselDoc } from "./step-carousel";
import { barcodeDoc } from "./barcode";
import { progressDoc } from "./progress";
import { recorderDoc } from "./recorder";
import { scratchCardDoc } from "./scratch-card";
import { tagPickerDoc } from "./tag-picker";
import { inviteFieldDoc } from "./invite-field";
import { morphGalleryDoc } from "./morph-gallery";
import { revealCopyDoc } from "./reveal-copy";
import { phoneInputDoc } from "./phone-input";
import { morphingChartDoc } from "./morphing-chart";
import { timerDoc } from "./timer";
import { toastDoc } from "./toast";
import { githubActivityDoc } from "./github-activity";
import { signaturePadDoc } from "./signature-pad";
import { getFallbackDoc } from "./fallback";

export * from "./types";
export * from "./accordion";
export * from "./button";
export * from "./switch";
export * from "./slider";
export * from "./tooltip";
export * from "./separator";
export * from "./breadcrumb";
export * from "./skeleton";
export * from "./color-grid";
export * from "./emoji-reaction";
export * from "./nav-bar";
export * from "./step-carousel";
export * from "./barcode";
export * from "./progress";
export * from "./recorder";
export * from "./scratch-card";
export * from "./tag-picker";
export * from "./invite-field";
export * from "./morph-gallery";
export * from "./reveal-copy";
export * from "./phone-input";
export * from "./morphing-chart";
export * from "./timer";
export * from "./toast";
export * from "./github-activity";
export * from "./signature-pad";

const DOCS_MAP: Record<string, ComponentDocData> = {
  "accordion": accordionDoc,
  "nav-bar": navBarDoc,
  "navbar": navBarDoc,
  "button": buttonDoc,
  "switch": switchDoc,
  "slider": sliderDoc,
  "progress": progressDoc,
  "recorder": recorderDoc,
  "scratch-card": scratchCardDoc,
  "tag-picker": tagPickerDoc,
  "invite-field": inviteFieldDoc,
  "morph-gallery": morphGalleryDoc,
  "reveal-copy": revealCopyDoc,
  "phone-input": phoneInputDoc,
  "morphing-chart": morphingChartDoc,
  "tooltip": tooltipDoc,
  "toast": toastDoc,
  "separator": separatorDoc,
  "breadcrumb": breadcrumbDoc,
  "skeleton": skeletonDoc,
  "color-grid": colorGridDoc,
  "color-palette": colorGridDoc,
  "emoji-reaction": emojiReactionDoc,
  "step-carousel": stepCarouselDoc,
  "step-player": stepCarouselDoc,
  "barcode": barcodeDoc,
  "timer": timerDoc,
  "stopwatch": timerDoc,
  "github-activity": githubActivityDoc,
  "signature-pad": signaturePadDoc,
};

export function getComponentDocData(slug: string): ComponentDocData {
  if (DOCS_MAP[slug]) {
    return DOCS_MAP[slug];
  }
  return getFallbackDoc(slug);
}
