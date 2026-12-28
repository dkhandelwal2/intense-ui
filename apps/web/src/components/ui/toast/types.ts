import type { ReactNode } from "react";

export type ToastVariant =
  | "default"
  | "success"
  | "error"
  | "warning"
  | "info"
  | "loading";

export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastOptions {
  id?: string;
  description?: string;
  duration?: number;
  variant?: ToastVariant;
  showTimer?: boolean;
  action?: ToastAction;
  /** Custom icon node override; pass `null` to hide the icon. */
  icon?: ReactNode;
  showIcon?: boolean;
  showCloseButton?: boolean;
  rounded?: boolean;
  colored?: boolean;
}

export interface ToastItem {
  id: string;
  message: string;
  description?: string;
  variant: ToastVariant;
  duration: number;
  showTimer: boolean;
  action?: ToastAction;
  icon?: ReactNode;
  showIcon?: boolean;
  showCloseButton?: boolean;
  rounded?: boolean;
  colored?: boolean;
  createdAt: number;
}

export interface ToastConfig {
  position?: ToastPosition;
  stacked?: boolean;
  showTimer?: boolean;
  showIcon?: boolean;
  showCloseButton?: boolean;
  rounded?: boolean;
  colored?: boolean;
}

export interface ToasterProps {
  position?: ToastPosition;
  maxVisible?: number;
  stacked?: boolean;
  showTimer?: boolean;
  showIcon?: boolean;
  showCloseButton?: boolean;
  rounded?: boolean;
  colored?: boolean;
  backdropBlurOnHover?: boolean;
  /** Custom default icon nodes per variant. */
  icons?: Partial<Record<ToastVariant, ReactNode>>;
  className?: string;
}

export interface ToastPromiseMessages<T = unknown> {
  loading: string;
  success: string | ((data: T) => string);
  error: string | ((error: unknown) => string);
  description?: string;
}

export interface ToastFn {
  (message: string, options?: ToastOptions): string;
  success: (message: string, options?: Omit<ToastOptions, "variant">) => string;
  error: (message: string, options?: Omit<ToastOptions, "variant">) => string;
  warning: (message: string, options?: Omit<ToastOptions, "variant">) => string;
  info: (message: string, options?: Omit<ToastOptions, "variant">) => string;
  promise: <T>(
    promise: Promise<T> | (() => Promise<T>),
    messages: ToastPromiseMessages<T>,
    options?: Omit<ToastOptions, "variant">
  ) => Promise<T>;
  dismiss: (id?: string) => void;
  configure: (config: ToastConfig) => void;
}
