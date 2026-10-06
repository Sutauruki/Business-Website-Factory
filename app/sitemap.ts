/**
 * sitemap.xml — lists the pages search engines should crawl.
 * Demo pages are excluded (they contain placeholder content).
 */
import type { MetadataRoute } from "next";
import { siteSettings } from "@/config";
import { getClientSite, pageKeys } from "@/lib/sites";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteSettings.url;
  const lastModified = new Date();

  if (siteSettings.demoMode) {
    return [{ url: `${base}/`, lastModified, changeFrequency: "monthly", priority: 1 }];
  }

  const site = getClientSite();
  if (!site.seo.allowIndexing) return [];

  return [
    { url: `${base}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    ...pageKeys
      .filter((page) => site.pages[page])
      .map((page) => ({ url: `${base}/${page}`, lastModified, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
