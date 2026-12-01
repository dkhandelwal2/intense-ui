export type SidebarBadgeColor = "rose" | "emerald" | "blue" | "zinc";

export interface SidebarBadgeConfig {
  badge: string;
  color?: SidebarBadgeColor;
}

export const SIDEBAR_CONFIG = {
  enableManualToggle: false,
  collapseOnScroll: false,
  collapseOnlyOnComponentPages: true,
  scrollDistance: 250,
  expandOnHover: true,
  showBadges: false,
  componentBadges: {
    accordion: { badge: "Hot", color: "rose" },
    button: { badge: "New", color: "emerald" },
  } as Record<string, SidebarBadgeConfig>,
} as const;

export type SidebarConfig = typeof SIDEBAR_CONFIG;
