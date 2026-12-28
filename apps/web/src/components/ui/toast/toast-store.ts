import type {
  ToastConfig,
  ToastFn,
  ToastItem,
  ToastOptions,
  ToastPromiseMessages,
  ToastVariant,
} from "./types";

const DEFAULT_DURATION = 3200;
const MAX_STORED_TOASTS = 6;

type ToastListener = (
  items: ReadonlyArray<ToastItem>,
  config: ToastConfig
) => void;

interface TimerEntry {
  timerId: ReturnType<typeof setTimeout>;
  startedAt: number;
  remaining: number;
}

let toasts: ToastItem[] = [];
let config: ToastConfig = {};
let isPaused = false;
let nextId = 1;
const listeners = new Set<ToastListener>();
const timers = new Map<string, TimerEntry>();

function emit(): void {
  const snapshot = toasts.slice();
  const cfgSnapshot = { ...config };
  listeners.forEach((listener) => listener(snapshot, cfgSnapshot));
}

function clearTimerEntry(id: string): TimerEntry | undefined {
  const entry = timers.get(id);
  if (entry) {
    clearTimeout(entry.timerId);
    timers.delete(id);
  }
  return entry;
}

export function dismissToast(id?: string): void {
  if (!id) {
    timers.forEach((entry) => clearTimeout(entry.timerId));
    timers.clear();
    if (toasts.length === 0) return;
    toasts = [];
    emit();
    return;
  }

  clearTimerEntry(id);
  const next = toasts.filter((item) => item.id !== id);
  if (next.length === toasts.length) return;
  toasts = next;
  emit();
}

export function scheduleToastDismiss(id: string, duration: number): void {
  clearTimerEntry(id);
  if (duration <= 0) return;
  if (isPaused) {
    timers.set(id, {
      timerId: undefined as unknown as ReturnType<typeof setTimeout>,
      startedAt: 0,
      remaining: duration,
    });
    return;
  }
  const startedAt = Date.now();
  const timerId = setTimeout(() => {
    dismissToast(id);
  }, duration);
  timers.set(id, { timerId, startedAt, remaining: duration });
}

export function pauseAllToastTimers(): void {
  if (isPaused) return;
  isPaused = true;
  const now = Date.now();
  timers.forEach((entry, id) => {
    clearTimeout(entry.timerId);
    const elapsed = entry.startedAt > 0 ? now - entry.startedAt : 0;
    const remaining = Math.max(0, entry.remaining - elapsed);
    timers.set(id, {
      timerId: undefined as unknown as ReturnType<typeof setTimeout>,
      startedAt: 0,
      remaining,
    });
  });
}

export function resumeAllToastTimers(): void {
  if (!isPaused) return;
  isPaused = false;
  const now = Date.now();
  const entries = Array.from(timers.entries());
  for (const [id, entry] of entries) {
    if (entry.remaining <= 0) {
      dismissToast(id);
      continue;
    }
    const timerId = setTimeout(() => {
      dismissToast(id);
    }, entry.remaining);
    timers.set(id, { timerId, startedAt: now, remaining: entry.remaining });
  }
}

export function configureToaster(nextConfig: ToastConfig): void {
  config = { ...config, ...nextConfig };
  emit();
}

function pushToast(
  message: string,
  variant: ToastVariant,
  options?: Omit<ToastOptions, "variant">
): string {
  const id = options?.id ?? `toast-${nextId++}`;
  const duration = options?.duration ?? DEFAULT_DURATION;
  const item: ToastItem = {
    id,
    message,
    description: options?.description,
    variant,
    duration,
    showTimer: options?.showTimer ?? true,
    action: options?.action,
    icon: options?.icon,
    showIcon: options?.showIcon,
    showCloseButton: options?.showCloseButton,
    rounded: options?.rounded,
    colored: options?.colored,
    createdAt: Date.now(),
  };

  const withoutExisting = toasts.filter((existing) => existing.id !== id);
  toasts = [...withoutExisting, item].slice(-MAX_STORED_TOASTS);
  emit();
  scheduleToastDismiss(id, duration);
  return id;
}

export function subscribeToasts(listener: ToastListener): () => void {
  listeners.add(listener);
  listener(toasts.slice(), { ...config });
  return () => {
    listeners.delete(listener);
  };
}

function promiseToast<T>(
  input: Promise<T> | (() => Promise<T>),
  messages: ToastPromiseMessages<T>,
  options?: Omit<ToastOptions, "variant">
): Promise<T> {
  const id = pushToast(messages.loading, "loading", {
    ...options,
    duration: 0,
    showTimer: false,
  });

  const task = typeof input === "function" ? input() : input;
  return task.then(
    (data) => {
      const message =
        typeof messages.success === "function"
          ? messages.success(data)
          : messages.success;
      pushToast(message, "success", {
        ...options,
        id,
        description: options?.description ?? messages.description,
      });
      return data;
    },
    (error: unknown) => {
      const message =
        typeof messages.error === "function"
          ? messages.error(error)
          : messages.error;
      pushToast(message, "error", {
        ...options,
        id,
        description: options?.description ?? messages.description,
      });
      throw error;
    }
  );
}

const baseToast = (message: string, options?: ToastOptions): string =>
  pushToast(message, options?.variant ?? "default", options);

export const toast: ToastFn = Object.assign(baseToast, {
  success: (message: string, options?: Omit<ToastOptions, "variant">) =>
    pushToast(message, "success", options),
  error: (message: string, options?: Omit<ToastOptions, "variant">) =>
    pushToast(message, "error", options),
  warning: (message: string, options?: Omit<ToastOptions, "variant">) =>
    pushToast(message, "warning", options),
  info: (message: string, options?: Omit<ToastOptions, "variant">) =>
    pushToast(message, "info", options),
  promise: promiseToast,
  dismiss: dismissToast,
  configure: configureToaster,
});
