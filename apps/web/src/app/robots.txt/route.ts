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
  const baseUrl = siteConfig.url || "https://intense-ui.vercel.app";

  const aiBlocks = AI_BOTS.map(
    (bot) => `User-agent: ${bot}
Content-Signal: ai-train=yes, search=yes, ai-input=yes
Allow: /
Disallow: /api/
Allow: /registry.json
Allow: /registry/*
Allow: /llms.txt
Allow: /rss.xml`
  ).join("\n\n");

  const robotsTxt = `# Intense UI Robots & AI Ingestion Policy
# Generated dynamically from site configuration

${aiBlocks}

User-agent: *
Content-Signal: ai-train=yes, search=yes, ai-input=yes
Allow: /
Disallow: /api/
Allow: /registry.json
Allow: /registry/*
Allow: /llms.txt
Allow: /rss.xml
Allow: /sitemap.xml

Sitemap: ${baseUrl}/sitemap.xml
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
