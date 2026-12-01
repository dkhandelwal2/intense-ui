import { APP_ROUTES } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { componentsConfig } from "@/config/components";

export const dynamic = "force-static";

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const baseUrl = siteConfig.url;
  const pubDate = new Date().toUTCString();

  const enabledComponents = componentsConfig.filter((c) => c.enabled);

  const componentItems = enabledComponents
    .map(
      (c) => `    <item>
      <title>${escapeXml(c.name)} — Intense UI</title>
      <link>${baseUrl}${c.href}</link>
      <guid isPermaLink="true">${baseUrl}${c.href}</guid>
      <description>${escapeXml(c.description)}</description>
      <pubDate>${pubDate}</pubDate>
      <category>Components</category>
    </item>`
    )
    .join("\n");

  const rssFeed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteConfig.name)} — Animated React &amp; Tailwind UI Components</title>
    <link>${baseUrl}</link>
    <description>${escapeXml(siteConfig.description)}</description>
    <language>en-US</language>
    <lastBuildDate>${pubDate}</lastBuildDate>
    <atom:link href="${baseUrl}${APP_ROUTES.RSS}" rel="self" type="application/rss+xml"/>
    <item>
      <title>Intense UI MCP Server — AI Coding Agent Integration</title>
      <link>${baseUrl}${APP_ROUTES.MCP}</link>
      <guid isPermaLink="true">${baseUrl}${APP_ROUTES.MCP}</guid>
      <description>Direct Model Context Protocol (MCP) server for Claude, Cursor, and Windsurf. Inspect, search, and install animated components instantly via AI agents.</description>
      <pubDate>${pubDate}</pubDate>
      <category>AI &amp; MCP</category>
    </item>
    <item>
      <title>Installation &amp; Setup Guide</title>
      <link>${baseUrl}${APP_ROUTES.INSTALLATION}</link>
      <guid isPermaLink="true">${baseUrl}${APP_ROUTES.INSTALLATION}</guid>
      <description>Get started with Intense UI. Configure Tailwind CSS, Framer Motion, and shadcn CLI registry support.</description>
      <pubDate>${pubDate}</pubDate>
      <category>Documentation</category>
    </item>
${componentItems}
  </channel>
</rss>`;

  return new Response(rssFeed, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=18000, stale-while-revalidate=86400",
    },
  });
}
