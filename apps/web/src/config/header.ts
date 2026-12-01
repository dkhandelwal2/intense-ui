import { APP_ROUTES } from "./routes";

export interface HeaderNavItem {
  label: string;
  href: string;
  matchExact?: boolean;
  isFeatured?: boolean;
}

export const HEADER_NAV_ITEMS: readonly HeaderNavItem[] = [
  { label: "Home", href: APP_ROUTES.HOME, matchExact: true },
  { label: "Components", href: APP_ROUTES.COMPONENTS },
  { label: "Sponsor", href: APP_ROUTES.SPONSOR },
] as const;

export const HEADER_CONFIG = {
  navItems: HEADER_NAV_ITEMS,
  scrollDistance: 80,
} as const;

export type HeaderConfig = typeof HEADER_CONFIG;
