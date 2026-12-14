export const APP_ROUTES = {
  HOME: "/",
  DOCS: "/docs",
  INSTALLATION: "/docs/installation",
  COMPONENTS: "/docs/components",
  PRIVACY: "/privacy",
  TERMS: "/terms",
  MCP: "/mcp",
  SPONSOR: "/sponsor",
  LLMS: "/llms.txt",
  RSS: "/rss.xml",
  SITEMAP: "/sitemap.xml",
  ROBOTS: "/robots.txt",
} as const;

export type AppRoute = (typeof APP_ROUTES)[keyof typeof APP_ROUTES];

export const API_ROUTES = {
  NEWSLETTER: "/api/newsletter",
  GITHUB_STARS: "/api/github-stars",
} as const;

export type ApiRoute = (typeof API_ROUTES)[keyof typeof API_ROUTES];
