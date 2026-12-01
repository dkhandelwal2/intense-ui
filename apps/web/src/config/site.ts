import { EXTERNAL_LINKS, GITHUB_REPO } from "./links";

export const SITE_URL = "https://intense-ui.vercel.app";
export const PACKAGE_NAME = "intense-ui";

export const siteConfig = {
  name: PACKAGE_NAME,
  url: SITE_URL,
  githubRepo: GITHUB_REPO,
  description:
    "Beautifully designed animated components that you can copy and paste into your apps. Accessible. Customizable. Open Source.",
  author: {
    name: "dkhandelwal",
    twitter: EXTERNAL_LINKS.TWITTER,
    email: EXTERNAL_LINKS.EMAIL,
  },
  links: {
    twitter: EXTERNAL_LINKS.TWITTER,
    x: EXTERNAL_LINKS.X,
    linkedin: EXTERNAL_LINKS.LINKEDIN,
    instagram: EXTERNAL_LINKS.INSTAGRAM,
    github: EXTERNAL_LINKS.GITHUB,
    githubApi: EXTERNAL_LINKS.GITHUB_API,
    issues: EXTERNAL_LINKS.GITHUB_ISSUES,
    discussions: EXTERNAL_LINKS.GITHUB_DISCUSSIONS,
    discord: EXTERNAL_LINKS.DISCORD,
    email: EXTERNAL_LINKS.MAILTO,
    googleMaps: EXTERNAL_LINKS.GOOGLE_MAPS,
  },
};

export type SiteConfig = typeof siteConfig;
