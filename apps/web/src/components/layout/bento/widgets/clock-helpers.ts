export type TimeFormat = "12h" | "24h";

export const TIME_FORMAT_STORAGE_KEY = "intense-ui:widget-capsule-time-format";
export const TIME_FORMAT_CHANGE_EVENT = "intense-ui:time-format-change";

export interface FormattedClockTime {
  hoursStr: string;
  minutesStr: string;
  secondsStr: string;
  periodLabel: string | null;
}

/**
 * Formats a Date into padded hour, minute, second strings and an optional period label
 * ("AM" | "PM" in 12h mode, null in 24h mode).
 */
export function formatClockTime(
  date: Date,
  timeFormat: TimeFormat
): FormattedClockTime {
  const hours = date.getHours();
  const displayHours = timeFormat === "24h" ? hours : hours % 12 || 12;

  return {
    hoursStr: String(displayHours).padStart(2, "0"),
    minutesStr: String(date.getMinutes()).padStart(2, "0"),
    secondsStr: String(date.getSeconds()).padStart(2, "0"),
    periodLabel: timeFormat === "24h" ? null : hours >= 12 ? "PM" : "AM",
  };
}

export function getStoredTimeFormat(): TimeFormat {
  if (typeof window === "undefined") return "12h";
  try {
    const saved = window.localStorage.getItem(TIME_FORMAT_STORAGE_KEY);
    return saved === "24h" ? "24h" : "12h";
  } catch {
    return "12h";
  }
}

export function saveTimeFormat(timeFormat: TimeFormat): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(TIME_FORMAT_STORAGE_KEY, timeFormat);
  } catch {
    // Ignore storage errors in restricted environments
  }
  window.dispatchEvent(
    new CustomEvent<TimeFormat>(TIME_FORMAT_CHANGE_EVENT, { detail: timeFormat })
  );
}
