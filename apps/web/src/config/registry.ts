import { GITHUB_REPO } from "./links";
import { SITE_URL, PACKAGE_NAME } from "./site";

export const SHADCN_SCHEMAS = {
  REGISTRY_INDEX: "https://ui.shadcn.com/schema/registry.json",
  REGISTRY_ITEM: "https://ui.shadcn.com/schema/registry-item.json",
} as const;

export const REGISTRY_CONFIG = {
  NAME: GITHUB_REPO,
  PACKAGE_NAME,
  HOMEPAGE: SITE_URL,
  BASE_URL: `${SITE_URL}/registry`,
  DEFAULT_DEPENDENCIES_INSTALL: "npm install framer-motion lucide-react clsx tailwind-merge",
  SCHEMA: SHADCN_SCHEMAS,
} as const;

export type SupportedPackageManager = "npm" | "pnpm" | "yarn" | "bun";

function getShadcnCommandPrefix(pm: SupportedPackageManager | string): string {
  switch (pm) {
    case "pnpm":
      return "pnpm dlx";
    case "bun":
      return "bunx --bun";
    case "yarn":
      return "yarn dlx";
    default:
      return "npx";
  }
}

export function getComponentAddCommand(
  pm: SupportedPackageManager | string,
  componentSlug: string
): string {
  return `${getShadcnCommandPrefix(pm)} shadcn@latest add ${REGISTRY_CONFIG.NAME}/${componentSlug}`;
}

export function getShadcnInitCommand(pm: SupportedPackageManager | string): string {
  return `${getShadcnCommandPrefix(pm)} shadcn@latest init`;
}
