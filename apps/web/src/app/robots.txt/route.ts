import { APP_ROUTES } from "@/config/routes";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";
export const revalidate = 86400; // 24 hours

const AI_BOTS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "MistralAI-User",
  "Applebot",
  "Applebot-Extended",
  "DuckAssistBot",
  "meta-externalagent",
  "Amazonbot",
  "CCBot",
  "Google-Extended",
  "Bytespider",
] as const;

export async function GET() {
  const baseUrl = siteConfig.url;

  const aiBlocks = AI_BOTS.map(
    (bot) => `User-agent: ${bot}
Content-Signal: ai-train=yes, search=yes, ai-input=yes
Allow: ${APP_ROUTES.HOME}
Disallow: /api/
Allow: /registry.json
Allow: /registry/*
Allow: ${APP_ROUTES.LLMS}
Allow: ${APP_ROUTES.RSS}`
  ).join("\n\n");

  const robotsTxt = `# Intense UI Robots & AI Ingestion Policy
# Generated dynamically from site configuration

${aiBlocks}

User-agent: *
Content-Signal: ai-train=yes, search=yes, ai-input=yes
Allow: ${APP_ROUTES.HOME}
Disallow: /api/
Allow: /registry.json
Allow: /registry/*
Allow: ${APP_ROUTES.LLMS}
Allow: ${APP_ROUTES.RSS}
Allow: ${APP_ROUTES.SITEMAP}

Sitemap: ${baseUrl}${APP_ROUTES.SITEMAP}
Host: ${baseUrl}
`;

  return new Response(robotsTxt, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=18000, stale-while-revalidate=86400",
    },
  });
}
