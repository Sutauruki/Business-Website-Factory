/** robots.txt — follows `seo.allowIndexing` in config/seo.ts. */
import type { MetadataRoute } from "next";
import { siteConfig, siteSettings } from "@/config";

export default function robots(): MetadataRoute.Robots {
  const allow = siteSettings.demoMode || siteConfig.seo.allowIndexing;
  return {
    rules: allow ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" },
    sitemap: `${siteSettings.url}/sitemap.xml`,
  };
}
