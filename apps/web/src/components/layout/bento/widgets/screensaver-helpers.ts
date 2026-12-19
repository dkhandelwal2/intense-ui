export type ScreensaverThemeId = "aurora" | "cyber" | "sunset" | "minimal";

export interface ScreensaverThemeConfig {
  id: ScreensaverThemeId;
  label: string;
  orbPrimary: string;
  orbSecondary: string;
  orbTertiary: string;
  spotlightColor: string;
  accentGradient: string;
  swatchGradient: string;
  dotColor: string;
}

export const SCREENSAVER_THEMES: Record<ScreensaverThemeId, ScreensaverThemeConfig> = {
  aurora: {
    id: "aurora",
    label: "Aurora",
    orbPrimary: "bg-[var(--theme-primary)]/20 dark:bg-[var(--theme-primary)]/25",
    orbSecondary: "bg-indigo-500/15 dark:bg-indigo-500/20",
    orbTertiary: "bg-cyan-500/15 dark:bg-cyan-500/15",
    spotlightColor: "rgba(56, 189, 248, 0.16)",
    accentGradient: "from-[var(--theme-primary)] via-cyan-400 to-indigo-500",
    swatchGradient: "from-cyan-400 via-sky-500 to-indigo-500",
    dotColor: "rgba(56, 189, 248, 0.28)",
  },
  cyber: {
    id: "cyber",
    label: "Cyber",
    orbPrimary: "bg-fuchsia-500/20 dark:bg-fuchsia-500/25",
    orbSecondary: "bg-cyan-400/15 dark:bg-cyan-400/20",
    orbTertiary: "bg-violet-600/15 dark:bg-violet-500/20",
    spotlightColor: "rgba(217, 70, 239, 0.18)",
    accentGradient: "from-fuchsia-500 via-violet-500 to-cyan-400",
    swatchGradient: "from-fuchsia-500 via-violet-500 to-cyan-400",
    dotColor: "rgba(217, 70, 239, 0.3)",
  },
  sunset: {
    id: "sunset",
    label: "Sunset",
    orbPrimary: "bg-amber-500/20 dark:bg-amber-500/25",
    orbSecondary: "bg-rose-500/15 dark:bg-rose-500/20",
    orbTertiary: "bg-orange-400/15 dark:bg-orange-400/15",
    spotlightColor: "rgba(251, 146, 60, 0.18)",
    accentGradient: "from-amber-400 via-orange-500 to-rose-500",
    swatchGradient: "from-amber-400 via-orange-500 to-rose-500",
    dotColor: "rgba(251, 146, 60, 0.3)",
  },
  minimal: {
    id: "minimal",
    label: "Minimal",
    orbPrimary: "bg-zinc-400/10 dark:bg-white/10",
    orbSecondary: "bg-zinc-500/10 dark:bg-zinc-400/10",
    orbTertiary: "bg-zinc-300/10 dark:bg-zinc-600/10",
    spotlightColor: "rgba(161, 161, 170, 0.14)",
    accentGradient: "from-zinc-500 via-zinc-400 to-zinc-600 dark:from-zinc-200 dark:via-zinc-400 dark:to-zinc-500",
    swatchGradient: "from-zinc-300 via-zinc-400 to-zinc-600",
    dotColor: "rgba(161, 161, 170, 0.22)",
  },
};

export function getWeatherCardSurface(
  code: number | null,
  isDay: boolean
): { shell: string; inner: string; glow: string } {
  if (code !== null && code >= 95) {
    return {
      shell:
        "bg-gradient-to-br from-violet-400/60 via-indigo-500/40 to-purple-600/60 shadow-[0_20px_48px_-14px_rgba(109,40,217,0.45)]",
      inner: "bg-gradient-to-br from-[#131126] via-[#0d0d1a] to-[#080912]",
      glow: "bg-violet-500/30",
    };
  }
  if (code !== null && code >= 71 && code <= 77) {
    return {
      shell: isDay
        ? "bg-gradient-to-br from-sky-300/70 via-blue-400/45 to-indigo-400/60 shadow-[0_18px_40px_-14px_rgba(96,165,250,0.35)]"
        : "bg-gradient-to-br from-sky-400/45 via-slate-500/35 to-indigo-500/50 shadow-[0_20px_48px_-14px_rgba(15,23,42,0.75)]",
      inner: isDay
        ? "bg-gradient-to-br from-[#102038] via-[#0c1628] to-[#09101d]"
        : "bg-gradient-to-br from-[#0e1726] via-[#0a101c] to-[#070b14]",
      glow: "bg-sky-300/25",
    };
  }
  if (code !== null && code >= 51 && code <= 65) {
    return {
      shell: isDay
        ? "bg-gradient-to-br from-cyan-400/60 via-sky-500/40 to-blue-600/55 shadow-[0_18px_40px_-14px_rgba(14,165,233,0.35)]"
        : "bg-gradient-to-br from-cyan-500/40 via-slate-600/35 to-sky-700/45 shadow-[0_20px_48px_-14px_rgba(0,0,0,0.75)]",
      inner: "bg-gradient-to-br from-[#0b1b2b] via-[#091320] to-[#070d17]",
      glow: "bg-cyan-400/25",
    };
  }
  if (code === 45 || code === 48) {
    return {
      shell:
        "bg-gradient-to-br from-zinc-400/50 via-slate-500/35 to-zinc-600/50 shadow-[0_18px_40px_-14px_rgba(71,85,105,0.35)]",
      inner: "bg-gradient-to-br from-[#161920] via-[#101218] to-[#090b10]",
      glow: "bg-zinc-300/20",
    };
  }
  if (code !== null && code >= 1 && code <= 3) {
    return {
      shell: isDay
        ? "bg-gradient-to-br from-amber-300/55 via-sky-400/45 to-blue-500/55 shadow-[0_18px_40px_-14px_rgba(56,189,248,0.35)]"
        : "bg-gradient-to-br from-sky-400/40 via-slate-500/35 to-indigo-500/45 shadow-[0_20px_48px_-14px_rgba(0,0,0,0.75)]",
      inner: isDay
        ? "bg-gradient-to-br from-[#101c30] via-[#0b1424] to-[#080d18]"
        : "bg-gradient-to-br from-[#0d1424] via-[#090e1a] to-[#070a13]",
      glow: isDay ? "bg-sky-300/25" : "bg-indigo-400/20",
    };
  }

  return {
    shell: isDay
      ? "bg-gradient-to-br from-amber-400/70 via-sky-400/50 to-blue-500/65 shadow-[0_18px_40px_-14px_rgba(56,189,248,0.38)]"
      : "bg-gradient-to-br from-indigo-400/55 via-blue-500/35 to-violet-500/50 shadow-[0_20px_48px_-14px_rgba(30,41,59,0.75)]",
    inner: isDay
      ? "bg-gradient-to-br from-[#0f1f38] via-[#0b1528] to-[#080e1c]"
      : "bg-gradient-to-br from-[#0c1224] via-[#080d1b] to-[#060913]",
    glow: isDay ? "bg-amber-300/30" : "bg-indigo-400/25",
  };
}

export function getDayProgressPercent(date: Date): number {
  const secondsToday =
    date.getHours() * 3600 + date.getMinutes() * 60 + date.getSeconds();
  return Math.min(100, Math.max(0, Math.round((secondsToday / 86400) * 100)));
}

export function getTimeLeftToday(date: Date): string {
  const secondsToday =
    date.getHours() * 3600 + date.getMinutes() * 60 + date.getSeconds();
  const remainingMinutes = Math.max(0, Math.floor((86400 - secondsToday) / 60));
  const hrs = Math.floor(remainingMinutes / 60);
  const mins = remainingMinutes % 60;
  return hrs > 0 ? `${hrs}h ${mins}m left` : `${mins}m left`;
}

export function getYearProgress(date: Date): {
  percent: number;
  daysLeft: number;
  totalDays: number;
} {
  const year = date.getFullYear();
  const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const totalDays = isLeap ? 366 : 365;
  const day = getDayOfYear(date);
  return {
    percent: Math.min(100, Math.max(0, Math.round((day / totalDays) * 100))),
    daysLeft: Math.max(0, totalDays - day),
    totalDays,
  };
}

export function getWeekProgress(date: Date): number {
  const dayOfWeek = date.getDay() || 7; // Mon = 1 .. Sun = 7
  return Math.round((dayOfWeek / 7) * 100);
}

export function getMonthProgress(date: Date): {
  percent: number;
  daysLeft: number;
  daysInMonth: number;
  dayOfMonth: number;
} {
  const daysInMonth = new Date(
    date.getFullYear(),
    date.getMonth() + 1,
    0
  ).getDate();
  const dayOfMonth = date.getDate();
  return {
    percent: Math.min(100, Math.max(0, Math.round((dayOfMonth / daysInMonth) * 100))),
    daysLeft: Math.max(0, daysInMonth - dayOfMonth),
    daysInMonth,
    dayOfMonth,
  };
}

export const WEEKDAY_FORMATTER = new Intl.DateTimeFormat("en-US", { weekday: "long" });

export const FULL_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
});

export function getDayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff =
    date.getTime() -
    start.getTime() +
    (start.getTimezoneOffset() - date.getTimezoneOffset()) * 60 * 1000;
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function getWeekNumber(date: Date): number {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}
