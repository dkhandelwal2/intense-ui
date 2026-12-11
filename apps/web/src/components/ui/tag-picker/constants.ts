export const DEFAULT_TAG_PICKER_TAGS: readonly string[] = [
  "Node",
  "JavaScript",
  "Express",
  "React",
  "Vue",
  "Next",
  "TypeScript",
  "Svelte",
  "Gatsby",
  "Knockout",
  "Backbone",
  "Ember",
  "Chai",
  "Mocha",
  "Jest",
] as const;

export const DEFAULT_SELECTED_TAGS: readonly string[] = ["Node"] as const;

export const TAG_FLIGHT_SPRING = {
  type: "spring",
  stiffness: 360,
  damping: 28,
  mass: 0.9,
} as const;

export const TAG_TRAY_ROW_TRANSITION = {
  duration: 0.24,
  ease: [0.22, 1, 0.36, 1],
} as const;

export const TAG_SIZE_CLASSES = {
  sm: {
    label: "text-[10px]",
    input: "min-h-[42px] px-2 py-1.5 gap-1.5 rounded-[8px]",
    tray: "p-2.5 gap-1.5 rounded-[10px]",
    selectedPill: "px-2 py-0.5 text-[12px] gap-1 rounded-[5px]",
    trayChip: "px-2.5 py-1 text-[12px] rounded-[5px]",
    icon: "w-3 h-3",
  },
  md: {
    label: "text-[11px]",
    input: "min-h-[50px] px-2.5 py-2 gap-2 rounded-[10px]",
    tray: "p-3.5 sm:p-4 gap-2 rounded-[12px]",
    selectedPill: "px-2.5 py-1 text-[13px] gap-1.5 rounded-[6px]",
    trayChip: "px-3 py-1.5 text-[13px] rounded-[6px]",
    icon: "w-3.5 h-3.5",
  },
  lg: {
    label: "text-[12px]",
    input: "min-h-[56px] px-3 py-2.5 gap-2.5 rounded-[12px]",
    tray: "p-4 sm:p-5 gap-2.5 rounded-[14px]",
    selectedPill: "px-3 py-1.5 text-[14px] gap-2 rounded-[7px]",
    trayChip: "px-3.5 py-2 text-[14px] rounded-[7px]",
    icon: "w-4 h-4",
  },
} as const;
