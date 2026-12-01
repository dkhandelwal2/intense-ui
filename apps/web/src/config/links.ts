export const GITHUB_REPO = "dkhandelwal2/intense-ui";
export const GITHUB_URL = `https://github.com/${GITHUB_REPO}`;

export const NPM_LINKS = {
  BASE_URL: "https://www.npmjs.com/package",
  FRAMER_MOTION: "https://www.npmjs.com/package/framer-motion",
  TAILWIND_MERGE: "https://www.npmjs.com/package/tailwind-merge",
  CLSX: "https://www.npmjs.com/package/clsx",
  LUCIDE_REACT: "https://www.npmjs.com/package/lucide-react",
} as const;

export const GITHUB_ENDPOINTS = {
  AVATARS_API: "https://avatars.githubusercontent.com",
  USERS_API: "https://api.github.com/users",
  CONTRIBUTIONS_API: "https://github-contributions-api.jogruber.de/v4",
  getUserAvatarUrl: (username: string) =>
    `https://avatars.githubusercontent.com/${encodeURIComponent(username)}`,
  getUserProfileUrl: (username: string) =>
    `https://github.com/${encodeURIComponent(username)}`,
  getUserApiUrl: (username: string) =>
    `https://api.github.com/users/${encodeURIComponent(username)}`,
  getUserEventsUrl: (username: string, perPage = 30) =>
    `https://api.github.com/users/${encodeURIComponent(username)}/events?per_page=${perPage}`,
  getUserContributionsUrl: (username: string, year?: number) =>
    `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}${year ? `?y=${year}` : "?y=last"}`,
  getRepoCommitsUrl: (repo: string, author?: string, perPage = 15) =>
    `https://api.github.com/repos/${repo}/commits?${author ? `author=${encodeURIComponent(author)}&` : ""}per_page=${perPage}`,
} as const;

export const EXTERNAL_LINKS = {
  GITHUB: GITHUB_URL,
  GITHUB_API: `https://api.github.com/repos/${GITHUB_REPO}`,
  GITHUB_ISSUES: `${GITHUB_URL}/issues`,
  GITHUB_DISCUSSIONS: `${GITHUB_URL}/discussions`,
  DISCORD: "https://discord.gg/intense-ui",
  TWITTER: "https://twitter.com/",
  X: "https://x.com/",
  LINKEDIN: "https://linkedin.com",
  INSTAGRAM: "https://instagram.com",
  EMAIL: "intenseui.official@gmail.com",
  MAILTO: "mailto:intenseui.official@gmail.com",
  NPM: NPM_LINKS,
  WEATHER: {
    FORECAST_API: "https://api.open-meteo.com/v1/forecast",
    REVERSE_GEOCODE_API: "https://api.bigdatacloud.net/data/reverse-geocode-client",
  },
  GITHUB_ACTIVITY: GITHUB_ENDPOINTS,
  GOOGLE_MAPS: "https://maps.google.com/?q=",
  getGoogleMapsUrl: (query: string) =>
    `https://maps.google.com/?q=${encodeURIComponent(query)}`,
  getGitHubApiUrl: (repo: string = GITHUB_REPO) =>
    `https://api.github.com/repos/${repo}`,
} as const;
