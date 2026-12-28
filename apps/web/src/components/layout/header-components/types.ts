import type { MotionValue } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { TransitionVariant } from "@/lib/animated-theme-toggler-utils";

export type SearchCategory = "Guide" | "Component" | "Page" | "Link" | "Action";

export type SearchFilter = "All" | "Component" | "Guide" | "Page" | "Action";

export interface SearchFilterOption {
  value: SearchFilter;
  label: string;
}

export interface SearchTokens {
  title: string;
  slug: string;
  category: string;
  description: string;
}

export interface HeaderSearchItem {
  id: string;
  title: string;
  href: string;
  category: SearchCategory;
  group: "Guides" | "Components" | "Pages" | "Elsewhere";
  icon: LucideIcon | React.ComponentType<{ className?: string; strokeWidth?: number }>;
  iconBg: string;
  description: string;
  slug?: string;
  external?: boolean;
  copyText?: string;
  ctaLabel: string;
}

export interface SearchGroup {
  label: string;
  items: Array<{
    item: HeaderSearchItem;
    flatIndex: number;
    isRecent?: boolean;
  }>;
}

export interface UseHeaderSearchOptions {
  isOpen: boolean;
  onOpen?: () => void;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

export interface HeaderNavProps {
  isMenuOpen: boolean;
  navOpacity: MotionValue<number>;
  navScale: MotionValue<number>;
  navX: MotionValue<number>;
  navPointerEvents: MotionValue<"none" | "auto">;
}

export interface HeaderSearchDialogProps {
  isOpen: boolean;
  onOpen?: () => void;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

export interface HeaderSettingsDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface HeaderSearchResultsProps {
  groups: SearchGroup[];
  query: string;
  selectedIndex: number;
  currentPath: string;
  listboxId: string;
  optionIdPrefix: string;
  isFallback: boolean;
  onSelectIndex: (index: number) => void;
  onSelectItem: (item: HeaderSearchItem) => void;
  onClearRecent: () => void;
  itemRefs: React.MutableRefObject<Array<HTMLButtonElement | null>>;
}

export interface HeaderSearchPreviewProps {
  item: HeaderSearchItem | null;
  currentPath: string;
  copiedId: string | null;
  onCopy: (text: string, id: string) => void;
}

export interface HeaderMobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface HeaderActionsProps {
  isMenuOpen: boolean;
  onOpenSearch: () => void;
  onOpenSettings: () => void;
  showSettings?: boolean;
  onToggleMenu: () => void;
  desktopHamburgerWidth: MotionValue<number>;
  desktopHamburgerOpacity: MotionValue<number>;
  desktopHamburgerScale: MotionValue<number>;
  desktopHamburgerMarginLeft: MotionValue<number>;
  desktopHamburgerPointerEvents: MotionValue<"none" | "auto">;
}

export interface AnimatedThemeTogglerProps
  extends React.ComponentPropsWithoutRef<"button"> {
  duration?: number;
  variant?: TransitionVariant;
  /** When true, the transition expands from the viewport center instead of the button center */
  fromCenter?: boolean;
  theme?: "light" | "dark";
  onThemeChange?: (theme: "light" | "dark") => void;
}

export interface LogoProps {
  className?: string;
  imageClassName?: string;
  onClick?: () => void;
}