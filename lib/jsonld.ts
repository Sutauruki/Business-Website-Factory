/**
 * Structured data (JSON-LD) that helps search engines understand the business:
 * name, type, address, phone, opening hours and social profiles.
 * See https://schema.org/LocalBusiness
 */
import type { ResolvedSite } from "./resolve-site";
import type { BusinessCategory } from "./types";

const schemaTypes: Record<BusinessCategory, string> = {
  restaurant: "Restaurant",
  fashion: "ClothingStore",
  salon: "BeautySalon",
  shortlet: "LodgingBusiness",
  school: "School",
  realEstate: "RealEstateAgent",
  logistics: "LocalBusiness",
  cleaning: "HomeAndConstructionBusiness",
  events: "LocalBusiness",
  church: "Church",
  carDetailing: "AutoWash",
  hotel: "Hotel",
  boutique: "JewelryStore",
};

export function buildLocalBusinessJsonLd(site: ResolvedSite): Record<string, unknown> {
  const { business, content } = site;
  const url = `${site.siteUrl}${site.basePath || "/"}`;
  const sameAs = Object.values(business.socialLinks).filter(
    (link): link is string => typeof link === "string" && /^https?:\/\/[^/]+\/.+/.test(link),
  );

  return {
    "@context": "https://schema.org",
    "@type": schemaTypes[business.category],
    name: business.name,
    description: business.description,
    url,
    image: `${site.siteUrl}${content.hero.image.src}`,
    ...(business.logo ? { logo: `${site.siteUrl}${business.logo.src}` } : {}),
    ...(business.contact.phone ? { telephone: business.contact.phone } : {}),
    ...(business.contact.email ? { email: business.contact.email } : {}),
    ...(business.contact.address
      ? { address: { "@type": "PostalAddress", streetAddress: business.contact.address.replace(/\n/g, ", ") } }
      : {}),
    ...(business.openingHours.length
      ? {
          openingHours: business.openingHours
            .filter((entry) => !/closed/i.test(entry.hours))
            .map((entry) => `${entry.days} ${entry.hours}`),
        }
      : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/** Serialise JSON-LD safely for a <script> tag. */
export function jsonLdScript(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
