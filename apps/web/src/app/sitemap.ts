import type { MetadataRoute } from "next";
import { APP_ROUTES } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { componentsConfig } from "@/config/components";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}${APP_ROUTES.DOCS}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}${APP_ROUTES.INSTALLATION}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}${APP_ROUTES.COMPONENTS}`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}${APP_ROUTES.MCP}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}${APP_ROUTES.SPONSOR}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}${APP_ROUTES.PRIVACY}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}${APP_ROUTES.TERMS}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.5,
    },
  ];

  const componentRoutes: MetadataRoute.Sitemap = componentsConfig
    .filter((c) => c.enabled)
    .map((c) => ({
      url: `${baseUrl}${c.href}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    }));

  return [...staticRoutes, ...componentRoutes];
}
