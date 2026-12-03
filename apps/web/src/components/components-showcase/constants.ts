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
  accordion: "navigation",
  breadcrumb: "navigation",
  "nav-bar": "navigation",
  "step-carousel": "navigation",
  separator: "navigation",
  barcode: "data",
  "color-grid": "data",
  "github-activity": "data",
  recorder: "data",
  timer: "data",
  progress: "feedback",
  skeleton: "feedback",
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
  "signature-pad",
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

const BENTO_SPAN_MAP: Record<string, string> = {
  "github-activity": "md:col-span-6 lg:col-span-7",
  "signature-pad": "md:col-span-6 lg:col-span-5",
  "nav-bar": "md:col-span-3 lg:col-span-6",
  timer: "md:col-span-3 lg:col-span-6",
  breadcrumb: "md:col-span-3 lg:col-span-6",
  "step-carousel": "md:col-span-3 lg:col-span-6",
  "color-grid": "md:col-span-3 lg:col-span-6",
  tooltip: "md:col-span-3 lg:col-span-6",
};

export function getBentoSpanClass(slug: string, isDefaultBento: boolean): string {
  if (isDefaultBento) {
    return BENTO_SPAN_MAP[slug] ?? "md:col-span-3 lg:col-span-4";
  }
  if (slug === "github-activity") {
    return "md:col-span-6 lg:col-span-8";
  }
  if (slug === "signature-pad" || slug === "nav-bar" || slug === "timer") {
    return "md:col-span-3 lg:col-span-6";
  }
  return "md:col-span-3 lg:col-span-4";
}
