/**
 * Single source of truth: packages/registry/registry-config.json
 * This file imports from the shared config so web app and registry stay in sync.
 */
import registryConfig from "@registry-config";
import { APP_ROUTES } from "./routes";

export type ComponentConfig = {
  name: string;
  slug: string;
  href: string;
  enabled: boolean;
  description: string;
};

function toSlug(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "-");
}

export const componentsConfig: ComponentConfig[] = registryConfig.map((c) => {
  const slug = toSlug(c.name);
  return {
    name: c.title,
    slug,
    href: `${APP_ROUTES.COMPONENTS}/${slug}`,
    enabled: c.enabled,
    description: c.description,
  };
});

export const ENABLED_COMPONENTS_COUNT = componentsConfig.filter(
  (c) => c.enabled
).length;
