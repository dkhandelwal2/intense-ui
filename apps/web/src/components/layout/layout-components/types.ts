import React from "react";

export interface TocItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

export type ComponentActiveTab = "install" | "playground" | "code" | "info";
export type ComponentCodeLang = "tsx" | "js";

export interface ComponentPageLayoutProps {
  title: string;
  description?: React.ReactNode;
  dependencies?: { name: string; command: string }[];
  propsTable?: React.ReactNode;
  tocItems?: TocItem[];
  codeContent?: string;
  codeContentJs?: string;
  codes?: Record<string, string>;
  codesJs?: Record<string, string>;
  installContent?: React.ReactNode;
  slug?: string;
  usageCode?: string;
  playgroundContent?: React.ReactNode;
  isMobileDevice?: boolean;
  children: React.ReactNode;
}


export interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  ariaLabel: string;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  contentRef?: React.RefObject<HTMLDivElement | null>;
  backdropClassName?: string;
  panelClassName?: string;
  headerClassName?: string;
  contentClassName?: string;
  dragDismissOffset?: number;
  dragDismissVelocity?: number;
  lockBodyScroll?: boolean;
}

export interface ComponentSidebarHeaderProps {
  title: string;
  slug?: string;
  icon?: React.ComponentType<{ className?: string }>;
  activeTab: ComponentActiveTab;
  onTabChange: (tab: ComponentActiveTab) => void;
  className?: string;
  isBottomBar?: boolean;
  isOpen?: boolean;
  hasPlayground?: boolean;
}