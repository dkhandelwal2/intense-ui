import { APP_ROUTES } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { componentsConfig } from "@/config/components";

export const dynamic = "force-static";
export const revalidate = 86400; // 24 hours

export async function GET() {
  const baseUrl = siteConfig.url;

  const enabledComponents = componentsConfig.filter((c) => c.enabled);

  const componentLines = enabledComponents
    .map((c) => `- [${c.name}](${baseUrl}${c.href}): ${c.description}`)
    .join("\n");

  const content = `# Intense UI

> Fluid spring physics, zero bloat, and enterprise-grade craftsmanship. Accessible, animated, copy-and-paste React & Tailwind components engineered to feel alive.

Intense UI provides open-source, accessible, production-ready React and Tailwind CSS components engineered with natural spring physics (Framer Motion). Zero external runtime bloat, 100% strict TypeScript, and full shadcn/ui CLI compatibility.

## Core Documentation
- [Introduction](${baseUrl}${APP_ROUTES.DOCS}): Overview of Intense UI philosophy, spring physics, and architecture.
- [Installation Guide](${baseUrl}${APP_ROUTES.INSTALLATION}): Setting up Tailwind CSS, Framer Motion, and shadcn CLI in Next.js, Vite, or Remix.
- [Components Gallery](${baseUrl}${APP_ROUTES.COMPONENTS}): Complete visual catalog of interactive components with live interactive props and code generators.
- [MCP Server](${baseUrl}${APP_ROUTES.MCP}): Model Context Protocol server (\`npx -y @intense-ui/mcp\`) for AI coding agents (Cursor, Windsurf, Claude) to search, inspect, and install components directly.

## Components Catalog
${componentLines}

## AI & Developer Integration

### CLI Installation
Components can be installed directly into your project via the standard shadcn CLI:
\`\`\`bash
npx shadcn@latest add dkhandelwal2/intense-ui/<component-name>
\`\`\`

### Model Context Protocol (MCP) Server
For AI agents (Cursor, Windsurf, Claude Code, Gemini CLI, Claude Desktop):
\`\`\`bash
npx -y @intense-ui/mcp
\`\`\`

### Configuration Snippet (claude_desktop_config.json / cursor.json)
\`\`\`json
{
  "mcpServers": {
    "intense-ui": {
      "command": "npx",
      "args": ["-y", "@intense-ui/mcp"]
    }
  }
}
\`\`\`

### Registry API
- Registry Index: \`${baseUrl}/registry.json\`
- Component Registry Item: \`${baseUrl}/registry/<component-name>.json\`

## Ecosystem & Legal
- [Sponsor Intense UI](${baseUrl}${APP_ROUTES.SPONSOR}): Back the open-source engineering of fluid spring physics on GitHub Sponsors.
- [GitHub Repository](${siteConfig.links.github}): Open source repository under the permissive MIT License.
- [Privacy Policy](${baseUrl}${APP_ROUTES.PRIVACY}): Zero telemetry, zero tracking, and zero data collection commitments.
- [Terms of Service](${baseUrl}${APP_ROUTES.TERMS}): Permissive MIT terms of service.
`;

  return new Response(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=18000, stale-while-revalidate=86400",
    },
  });
}
