/**
 * Web app manifest: lets visitors "Add to Home Screen" with the right name,
 * icon and colours. Built from the config files — nothing to edit here.
 */
import type { MetadataRoute } from "next";
import { siteConfig, siteSettings } from "@/config";

export default function manifest(): MetadataRoute.Manifest {
  const { business, theme, seo } = siteConfig;
  const name = siteSettings.demoMode ? "Business Website Factory" : business.name;

  return {
    name,
    short_name: siteSettings.demoMode ? "BW Factory" : name.length > 12 ? name.split(/\s+/)[0] : name,
    description: siteSettings.demoMode ? "Small-business websites, shipped in hours." : seo.description,
    start_url: "/",
    display: "browser",
    background_color: theme.colors.background,
    theme_color: theme.colors.background,
    icons: [
      { src: seo.favicon || "/favicon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
