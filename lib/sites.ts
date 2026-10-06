/**
 * Loads websites: your client's site (from /config) or a demo example
 * (from /data/demos) combined with a template.
 */
import { siteConfig, siteSettings } from "@/config";
import { isTemplateId } from "@/config/templates";
import { demos } from "@/data/demos";
import { resolveSite, type ResolvedSite } from "./resolve-site";
import type { PageKey } from "./types";

export const pageKeys: PageKey[] = ["about", "services", "gallery", "contact"];

export function isPageKey(value: string): value is PageKey {
  return (pageKeys as string[]).includes(value);
}

/** Your client's website, built from the files in /config. */
export function getClientSite(): ResolvedSite {
  return resolveSite(siteConfig, { templateId: siteSettings.template });
}

/** A demo website, or `null` if the business/template combination doesn't exist. */
export function getDemoSite(slug: string, templateId: string): ResolvedSite | null {
  const demo = demos[slug];
  if (!demo || !isTemplateId(templateId)) return null;
  return resolveSite(demo, {
    templateId,
    basePath: `/demo/${slug}/${templateId}`,
    demo: { slug: demo.slug, label: demo.label },
  });
}
