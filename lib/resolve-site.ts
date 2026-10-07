/**
 * Turns a `SiteConfig` into a `ResolvedSite`: the template is attached, the
 * WhatsApp number is normalised, and the list of home page sections is
 * computed (respecting order, hidden sections and missing content).
 */
import { templates, type TemplateDefinition } from "@/config/templates";
import { siteSettings } from "@/config/site";
import type { SectionId, SiteConfig, TemplateId } from "./types";
import { normalizeWhatsAppNumber } from "./whatsapp";

export interface ResolvedSite extends SiteConfig {
  template: TemplateDefinition;
  /** "" for the client website, "/demo/<slug>/<template>" for demo pages. */
  basePath: string;
  isDemo: boolean;
  demo?: { slug: string; label: string };
  /** Home page sections in render order. */
  homeSections: SectionId[];
  /** Digits-only WhatsApp number, or null when WhatsApp is not configured. */
  whatsappNumber: string | null;
  /** Absolute site URL without trailing slash. */
  siteUrl: string;
}

/** True when a section has enough content to render. */
export function sectionHasContent(config: SiteConfig, id: SectionId): boolean {
  const { content, business } = config;
  switch (id) {
    case "about":
      return Boolean(content.about?.body.length);
    case "services":
      return Boolean(content.services?.items.length);
    case "features":
      return Boolean(content.features?.items.length);
    case "products":
      return Boolean(content.products?.items.length);
    case "pricing":
      return Boolean(content.pricing?.plans.length);
    case "gallery":
      return Boolean(content.gallery?.images.length);
    case "testimonials":
      return Boolean(content.testimonials?.items.length);
    case "stats":
      return Boolean(content.stats?.items.length);
    case "team":
      return Boolean(content.team?.members.length);
    case "faq":
      return Boolean(content.faq?.items.length);
    case "blog":
      return Boolean(content.blog?.posts.length);
    case "videos":
      return Boolean(content.videos?.items.length);
    case "quote":
      return Boolean(content.quote?.text);
    case "location":
      return Boolean(content.location && (business.contact.mapQuery || business.contact.address));
    case "contact":
      return Boolean(
        content.contact &&
          (business.contact.phone || business.contact.email || business.whatsapp.number || business.contact.formEndpoint),
      );
    case "newsletter":
      return Boolean(content.newsletter);
    case "cta":
      return Boolean(content.cta);
  }
}

/** Is this section switched on (not hidden and has content)? Used by inner pages. */
export function isSectionEnabled(site: ResolvedSite, id: SectionId): boolean {
  return !site.sections.hidden?.[id] && sectionHasContent(site, id);
}

interface ResolveOptions {
  templateId?: TemplateId;
  basePath?: string;
  demo?: { slug: string; label: string };
}

export function resolveSite(config: SiteConfig, options: ResolveOptions = {}): ResolvedSite {
  const template = templates[options.templateId ?? siteSettings.template] ?? templates.modern;
  const order = config.sections.order === "template" ? template.defaultOrder : config.sections.order;
  const seen = new Set<SectionId>();

  const homeSections = order.filter((id) => {
    if (seen.has(id)) return false;
    seen.add(id);
    return !config.sections.hidden?.[id] && sectionHasContent(config, id);
  });

  const whatsappNumber = normalizeWhatsAppNumber(
    config.business.whatsapp.number,
    config.business.whatsapp.defaultCountryCode,
  );

  if (process.env.NODE_ENV !== "production" && config.business.whatsapp.number && !whatsappNumber) {
    console.warn(
      `[Business Website Factory] The WhatsApp number "${config.business.whatsapp.number}" doesn't look valid — WhatsApp buttons are hidden.`,
    );
  }

  return {
    ...config,
    template,
    basePath: options.basePath ?? "",
    isDemo: Boolean(options.demo),
    demo: options.demo,
    homeSections,
    whatsappNumber,
    siteUrl: siteSettings.url,
  };
}
