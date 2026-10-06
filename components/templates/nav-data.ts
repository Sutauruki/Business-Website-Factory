/** Resolves navigation config into plain, serialisable link data. */
import { ctaHref, navHref, visibleNavItems } from "@/lib/links";
import type { ResolvedSite } from "@/lib/resolve-site";

export interface NavData {
  items: { label: string; href: string }[];
  cta?: { label: string; href: string; external: boolean };
}

export function getNavData(site: ResolvedSite): NavData {
  const items = visibleNavItems(site).map((item) => ({ label: item.label, href: navHref(site, item) }));
  const cta = site.navigation.cta ? { label: site.navigation.cta.label, ...ctaHref(site, site.navigation.cta) } : undefined;
  return { items, cta };
}

/** Current year for copyright lines. */
export const currentYear = new Date().getFullYear();
