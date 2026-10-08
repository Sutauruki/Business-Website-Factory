/**
 * Loads websites: your client's site (from /config) or a demo example
 * (from /data/demos) combined with a template.
 */
import { siteConfig, siteSettings } from "@/config";
import { parseTemplateSlug } from "@/config/templates";
import { demos } from "@/data/demos";
import { resolveSite, type ResolvedSite } from "./resolve-site";
import type { PageKey } from "./types";

export const pageKeys: PageKey[] = ["about", "services", "gallery", "contact"];

export function isPageKey(value: string): value is PageKey {
  return (pageKeys as string[]).includes(value);
}

/** Your client's website, built from the files in /config. */
export function getClientSite(): ResolvedSite {
  return resolveSite(siteConfig, { templateId: siteSettings.template, version: siteSettings.templateVersion });
}

/**
 * A demo website, or `null` if the business/template combination doesn't
 * exist. `templateSlug` is a template id, optionally with a version: "luxury-noir".
 */
export function getDemoSite(slug: string, templateSlug: string): ResolvedSite | null {
  const demo = demos[slug];
  const parsed = parseTemplateSlug(templateSlug);
  if (!demo || !parsed) return null;
  return resolveSite(demo, {
    templateId: parsed.templateId,
    version: parsed.version,
    basePath: `/demo/${slug}/${templateSlug}`,
    demo: { slug: demo.slug, label: demo.label, recommended: { template: demo.recommendedTemplate, version: demo.recommendedVersion } },
  });
}
