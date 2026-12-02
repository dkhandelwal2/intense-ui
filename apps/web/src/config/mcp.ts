export const MCP_PACKAGE_NAME = "@intense-ui/mcp";
export const MCP_QUICK_COMMAND = `npx -y ${MCP_PACKAGE_NAME}`;

export type McpClientId =
  | "cursor"
  | "claude"
  | "antigravity"
  | "windsurf"
  | "vscode"
  | "gpt";

export interface McpClientConfig {
  readonly id: McpClientId;
  readonly name: string;
  readonly badge: string;
  readonly configPath: string;
  readonly snippet: string;
  readonly steps: readonly string[];
}

const STANDARD_MCP_SNIPPET = `{
  "mcpServers": {
    "intense-ui": {
      "command": "npx",
      "args": ["-y", "@intense-ui/mcp@latest"]
    }
  }
}`;

const VSCODE_MCP_SNIPPET = `{
  "servers": {
    "intense-ui": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@intense-ui/mcp@latest"]
    }
  }
}`;

const CODEX_MCP_SNIPPET = `[mcp_servers.intense-ui]
command = "npx"
args = ["-y", "@intense-ui/mcp@latest"]`;

export const MCP_CLIENTS: readonly McpClientConfig[] = [
  {
    id: "cursor",
    name: "Cursor",
    badge: "IDE",
    configPath: ".cursor/mcp.json",
    snippet: STANDARD_MCP_SNIPPET,
    steps: [
      "Create or open .cursor/mcp.json in your project root (or ~/.cursor/mcp.json globally).",
      "Paste the intense-ui server definition and save the file.",
      "Open Cursor Settings → MCP and confirm the green active indicator.",
    ],
  },
  {
    id: "claude",
    name: "Claude Desktop",
    badge: "Desktop",
    configPath: "~/Library/Application Support/Claude/claude_desktop_config.json",
    snippet: STANDARD_MCP_SNIPPET,
    steps: [
      "Open Claude Desktop → Settings → Developer → Edit Config.",
      "Merge the intense-ui entry inside mcpServers and save.",
      "Restart Claude Desktop to expose all Intense UI tools in chat.",
    ],
  },
  {
    id: "antigravity",
    name: "Antigravity",
    badge: "Agent",
    configPath: "~/.gemini/antigravity/mcp_config.json",
    snippet: STANDARD_MCP_SNIPPET,
    steps: [
      "Open Antigravity MCP Manager or edit ~/.gemini/antigravity/mcp_config.json.",
      "Add intense-ui under mcpServers and save the configuration.",
      "Reload tools — the agent can now query props and scaffold components directly.",
    ],
  },
  {
    id: "windsurf",
    name: "Windsurf",
    badge: "IDE",
    configPath: "~/.codeium/windsurf/mcp_config.json",
    snippet: STANDARD_MCP_SNIPPET,
    steps: [
      "Open Windsurf Cascade → Configure MCP Servers.",
      "Add the intense-ui block inside mcpServers and save.",
      "Click Refresh in the MCP panel to activate registry tools.",
    ],
  },
  {
    id: "vscode",
    name: "VS Code",
    badge: "Copilot",
    configPath: ".vscode/mcp.json",
    snippet: VSCODE_MCP_SNIPPET,
    steps: [
      "Create .vscode/mcp.json in your workspace root.",
      "Paste the stdio server block under servers and save.",
      "Start the server from the inline CodeLens action in .vscode/mcp.json.",
    ],
  },
  {
    id: "gpt",
    name: "OpenAI Codex",
    badge: "GPT",
    configPath: "~/.codex/config.toml",
    snippet: CODEX_MCP_SNIPPET,
    steps: [
      "Run codex mcp add intense-ui -- npx -y @intense-ui/mcp@latest or open ~/.codex/config.toml.",
      "Add the [mcp_servers.intense-ui] TOML block and save the file.",
      "Start a new Codex session to use Intense UI tools with GPT models.",
    ],
  },
] as const;

export interface McpToolDefinition {
  readonly name: string;
  readonly summary: string;
  readonly samplePrompt: string;
  readonly requestPayload: string;
  readonly responsePayload: string;
}

export const MCP_TOOLS: readonly McpToolDefinition[] = [
  {
    name: "search_components",
    summary: "Query components by interaction model, motion physics, or UI category.",
    samplePrompt: "Find a tactile spring-animated toggle switch for settings.",
    requestPayload: `{
  "jsonrpc": "2.0",
  "method": "tools/call",
  "params": {
    "name": "search_components",
    "arguments": {
      "query": "tactile spring toggle switch"
    }
  }
}`,
    responsePayload: `{
  "matches": [
    {
      "slug": "switch",
      "title": "Switch",
      "category": "Input",
      "dependencies": ["framer-motion", "lucide-react"],
      "description": "Tactile 3D rocker switch with spring detent physics."
    }
  ]
}`,
  },
  {
    name: "get_component_source",
    summary: "Retrieve compiler-verified TypeScript TSX source and registry dependencies.",
    samplePrompt: "Fetch the full Barcode component source and SVG encoder helpers.",
    requestPayload: `{
  "jsonrpc": "2.0",
  "method": "tools/call",
  "params": {
    "name": "get_component_source",
    "arguments": {
      "slug": "barcode"
    }
  }
}`,
    responsePayload: `{
  "name": "barcode",
  "type": "registry:ui",
  "files": [
    "components/ui/barcode/index.tsx",
    "components/ui/barcode/variants/qr-card.tsx",
    "components/ui/barcode/variants/location-card.tsx"
  ],
  "dependencies": ["framer-motion", "lucide-react", "sonner"]
}`,
  },
  {
    name: "get_component_props",
    summary: "Inspect strict TypeScript prop contracts, defaults, and accessibility attributes.",
    samplePrompt: "What props and variants does GitHub Activity support?",
    requestPayload: `{
  "jsonrpc": "2.0",
  "method": "tools/call",
  "params": {
    "name": "get_component_props",
    "arguments": {
      "slug": "github-activity"
    }
  }
}`,
    responsePayload: `{
  "component": "GithubActivity",
  "variants": ["heatmap", "timeline", "stats", "3d"],
  "props": {
    "username": "string (required)",
    "theme": "\\"github\\" | \\"emerald\\" | \\"amber\\" | \\"rose\\"",
    "weeksCount": "number (default: 52)"
  }
}`,
  },
  {
    name: "get_install_command",
    summary: "Generate exact shadcn CLI commands tailored to npm, pnpm, yarn, or bun.",
    samplePrompt: "Give me the pnpm command to install Signature Pad.",
    requestPayload: `{
  "jsonrpc": "2.0",
  "method": "tools/call",
  "params": {
    "name": "get_install_command",
    "arguments": {
      "slug": "signature-pad",
      "packageManager": "pnpm"
    }
  }
}`,
    responsePayload: `{
  "command": "pnpm dlx shadcn@latest add dkhandelwal2/intense-ui/signature-pad",
  "registryUrl": "https://intense-ui.vercel.app/registry/signature-pad.json",
  "peerDependencies": ["framer-motion", "lucide-react"]
}`,
  },
] as const;

export const MCP_TOOLS_AUTO_PLAY_INTERVAL_MS = 8000;