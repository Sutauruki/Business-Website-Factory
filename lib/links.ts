/**
 * Link helpers. Every internal link goes through `sitePath` so the same
 * components work both for the client website ("/about") and for demo pages
 * ("/demo/restaurant/modern/about").
 */
import type { ResolvedSite } from "./resolve-site";
import type { Cta, NavItem, PageKey } from "./types";
import { buildWhatsAppUrl } from "./whatsapp";
import { isExternalHref, telHref } from "./utils";

export interface ResolvedLink {
  href: string;
  /** Opens outside the website (new tab). */
  external: boolean;
}

/** Prefix an internal path with the site's base path. */
export function sitePath(site: ResolvedSite, path = "/"): string {
  if (!site.basePath) return path;
  if (path === "/") return site.basePath;
  if (path.startsWith("/#")) return `${site.basePath}${path.slice(1)}`;
  return `${site.basePath}${path}`;
}

/** Resolve an href from config: anchors, internal paths and external URLs. */
export function resolveHref(site: ResolvedSite, href: string): ResolvedLink {
  if (href.startsWith("#")) return { href: sitePath(site, `/${href}`), external: false };
  if (href.startsWith("/") && !href.startsWith("//")) return { href: sitePath(site, href), external: false };
  if (href.startsWith("tel:") || href.startsWith("mailto:")) return { href, external: false };
  return { href, external: isExternalHref(href) };
}

/** URL of an inner page, or `null` when the page is disabled. */
export function pageHref(site: ResolvedSite, page: PageKey): string | null {
  return site.pages[page] ? sitePath(site, `/${page}`) : null;
}

/** Resolve a navigation item to a URL. */
export function navHref(site: ResolvedSite, item: NavItem): string {
  if (item.href) return resolveHref(site, item.href).href;
  if (item.page && site.pages[item.page]) return sitePath(site, `/${item.page}`);
  if (item.section) return sitePath(site, `/#${item.section}`);
  return sitePath(site, "/");
}

/** Visible navigation items (drops anchors to sections that aren't on the page). */
export function visibleNavItems(site: ResolvedSite): NavItem[] {
  return site.navigation.items.filter((item) => {
    if (item.href) return true;
    if (item.page && site.pages[item.page]) return true;
    return item.section ? site.homeSections.includes(item.section) : false;
  });
}

/** A WhatsApp link with the given (or default) message, or `null` if WhatsApp isn't set up. */
export function whatsappHref(site: ResolvedSite, message?: string): string | null {
  return buildWhatsAppUrl(site.whatsappNumber, message || site.business.whatsapp.defaultMessage);
}

/**
 * Resolve a CTA to a link. WhatsApp CTAs fall back to a phone call, then to
 * the contact section, when WhatsApp is not configured.
 */
export function ctaHref(site: ResolvedSite, cta: Cta): ResolvedLink {
  const { phone, email } = site.business.contact;
  switch (cta.action) {
    case "whatsapp": {
      const url = whatsappHref(site, cta.message);
      if (url) return { href: url, external: true };
      if (phone) return { href: telHref(phone), external: false };
      return { href: sitePath(site, "/#contact"), external: false };
    }
    case "call":
      return phone ? { href: telHref(phone), external: false } : { href: sitePath(site, "/#contact"), external: false };
    case "email":
      return email
        ? {
            href: `mailto:${email}${cta.subject ? `?subject=${encodeURIComponent(cta.subject)}` : ""}`,
            external: false,
          }
        : { href: sitePath(site, "/#contact"), external: false };
    default:
      return resolveHref(site, cta.href);
  }
}
