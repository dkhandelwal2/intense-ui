import type { MetadataRoute } from "next";
import { APP_ROUTES } from "@/config/routes";
import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: APP_ROUTES.HOME,
    display: "standalone",
    background_color: "#0c0c0e",
    theme_color: "#ff0084",
    icons: [
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
  };
}
