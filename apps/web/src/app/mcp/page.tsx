import type { Metadata } from "next";
import { McpView } from "@/components/layout/mcp-view";

export const metadata: Metadata = {
  title: "MCP Server - Intense UI",
  description:
    "Model Context Protocol (MCP) server for Intense UI. Connect Cursor, Claude, Antigravity, and AI coding agents directly to our component registry.",
  alternates: {
    canonical: "/mcp",
  },
};

export default function McpPage() {
  return <McpView />;
}
