export type ComponentCategoryId =
  | "all"
  | "inputs"
  | "navigation"
  | "data"
  | "feedback";

export interface ComponentCategoryTab {
  readonly id: ComponentCategoryId;
  readonly label: string;
}

export const COMPONENT_CATEGORIES: readonly ComponentCategoryTab[] = [
  { id: "all", label: "All" },
  { id: "inputs", label: "Inputs & Controls" },
  { id: "navigation", label: "Navigation & Layout" },
  { id: "data", label: "Data & Media" },
  { id: "feedback", label: "Feedback" },
] as const;

const SLUG_CATEGORY_MAP: Record<string, Exclude<ComponentCategoryId, "all">> = {
  button: "inputs",
  switch: "inputs",
  slider: "inputs",
  "signature-pad": "inputs",
  "scratch-card": "inputs",
  "emoji-reaction": "inputs",
  "tag-picker": "inputs",
  "invite-field": "inputs",
  "reveal-copy": "inputs",
  "phone-input": "inputs",
  accordion: "navigation",
  breadcrumb: "navigation",
  "nav-bar": "navigation",
  "morph-gallery": "navigation",
  "step-carousel": "navigation",
  separator: "navigation",
  barcode: "data",
  "color-grid": "data",
  "github-activity": "data",
  "morphing-chart": "data",
  recorder: "data",
  timer: "data",
  progress: "feedback",
  skeleton: "feedback",
  toast: "feedback",
  tooltip: "feedback",
};

export function getComponentCategory(
  slug: string
): Exclude<ComponentCategoryId, "all"> {
  return SLUG_CATEGORY_MAP[slug] ?? "data";
}

export function getCategoryLabel(slug: string): string {
  const id = getComponentCategory(slug);
  return COMPONENT_CATEGORIES.find((c) => c.id === id)?.label ?? "Component";
}

/**
 * Curated asymmetric 12-column Bento order (rows sum to 12: 7+5, 4+4+4, 6+6, 4+4+4, 6+6, 6+6).
 */
export const BENTO_ORDER: readonly string[] = [
  "github-activity",
  "morphing-chart",
  "morph-gallery",
  "signature-pad",
  "scratch-card",
  "emoji-reaction",
  "tag-picker",
  "invite-field",
  "reveal-copy",
  "phone-input",
  "button",
  "switch",
  "slider",
  "nav-bar",
  "recorder",
  "timer",
  "accordion",
  "progress",
  "barcode",
  "breadcrumb",
  "step-carousel",
  "color-grid",
  "tooltip",
] as const;

const MD_SPAN_CLASS: Record<3 | 6, string> = {
  3: "md:col-span-3",
  6: "md:col-span-6",
};

const LG_SPAN_CLASS: Record<4 | 5 | 6 | 7 | 12, string> = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  6: "lg:col-span-6",
  7: "lg:col-span-7",
  12: "lg:col-span-12",
};

/**
 * Computes self-balancing responsive grid span classes (`md` 6-col, `lg` 12-col)
 * for any number of components so rows always sum to 6 (`md`) and 12 (`lg`)
 * without gaps or broken rows when new components are added or filtered.
 */
export function computeBentoSpanClasses(
  slugs: readonly string[],
  isDefaultBento: boolean
): string[] {
  const n = slugs.length;
  if (n === 0) return [];

  // 1. Compute lg (12-column) spans
  const lgSpans: Array<4 | 5 | 6 | 7 | 12> = [];
  let i = 0;
  let rowIdx = 0;

  while (i < n) {
    const remaining = n - i;

    if (remaining === 1) {
      lgSpans.push(12);
      i += 1;
    } else if (remaining === 2) {
      if (isDefaultBento && rowIdx === 0 && slugs[i] === "github-activity") {
        lgSpans.push(7, 5);
      } else {
        lgSpans.push(6, 6);
      }
      i += 2;
    } else if (remaining === 3) {
      lgSpans.push(4, 4, 4);
      i += 3;
    } else if (remaining === 4) {
      lgSpans.push(6, 6);
      i += 2;
    } else {
      // remaining >= 5: alternate 2-card (12 = 7+5 or 6+6) and 3-card (12 = 4+4+4) rows
      if (rowIdx === 0 && isDefaultBento && slugs[i] === "github-activity") {
        lgSpans.push(7, 5);
        i += 2;
      } else if (rowIdx % 2 === 0) {
        lgSpans.push(6, 6);
        i += 2;
      } else {
        lgSpans.push(4, 4, 4);
        i += 3;
      }
    }
    rowIdx += 1;
  }

  // 2. Compute md (6-column) spans
  const mdSpans: Array<3 | 6> = [];
  let j = 0;
  while (j < n) {
    const remaining = n - j;
    if (remaining === 1) {
      mdSpans.push(6);
      j += 1;
    } else if (j === 0 && slugs[j] === "github-activity") {
      mdSpans.push(6);
      j += 1;
    } else {
      mdSpans.push(3, 3);
      j += 2;
    }
  }

  return slugs.map((_, idx) => `${MD_SPAN_CLASS[mdSpans[idx]]} ${LG_SPAN_CLASS[lgSpans[idx]]}`);
}
