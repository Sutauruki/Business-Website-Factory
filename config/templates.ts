/**
 * Template registry.
 *
 * You normally don't need to edit this file — choose a template in
 * `config/site.ts`. This file documents what each template looks like and
 * the section order it was designed with.
 */
import type { FontKey, SectionId, TemplateId } from "@/lib/types";

/**
 * A version is an alternative look for a template: its own header, hero,
 * footer, palette and fonts, while every section keeps working. Pick one with
 * `templateVersion` in `config/site.ts`.
 */
export interface TemplateVersion {
  /** URL-safe id, e.g. "noir". The first version of a template is its default. */
  id: string;
  name: string;
  description: string;
  bestFor: string[];
  /** Overrides the template's font pairing. */
  fonts?: { display: FontKey; body: FontKey };
  /** Overrides the template's corner rounding. */
  radius?: TemplateDefinition["radius"];
}

export interface TemplateDefinition {
  id: TemplateId;
  name: string;
  description: string;
  /** Business types this template suits particularly well. */
  bestFor: string[];
  /** Default font pairing (can be overridden in `config/theme.ts`). */
  fonts: { display: FontKey; body: FontKey };
  /** Default corner rounding (can be overridden in `config/theme.ts`). */
  radius: "none" | "small" | "medium" | "large";
  /** Home page section order used when `sections.order` is "template". */
  defaultOrder: SectionId[];
  /** Alternative looks. The first entry is the default ("classic"). */
  versions?: TemplateVersion[];
}

export const templates: Record<TemplateId, TemplateDefinition> = {
  modern: {
    id: "modern",
    name: "Modern Business",
    description:
      "Friendly and confident. Split hero with a floating info card, soft rounded cards and a dark footer. A safe, polished choice for almost any business.",
    bestFor: ["Restaurants", "Salons", "Cleaning services", "Logistics", "Schools"],
    fonts: { display: "manrope", body: "inter" },
    radius: "medium",
    defaultOrder: [
      "services",
      "about",
      "stats",
      "products",
      "features",
      "gallery",
      "pricing",
      "testimonials",
      "quote",
      "team",
      "faq",
      "blog",
      "videos",
      "cta",
      "contact",
      "location",
      "newsletter",
    ],
    versions: [
      {
        id: "classic",
        name: "Classic",
        description: "The original Modern look: split hero with a floating info card, soft rounded cards and a dark footer.",
        bestFor: ["Restaurants", "Salons", "Cleaning services"],
      },
      {
        id: "bento",
        name: "Bento",
        description:
          "A soft grey canvas with white rounded tiles. A floating pill menu, a bento-grid hero that packs the headline, photo, hours and highlights into one view, and bento-style feature tiles. Feels like a polished app.",
        bestFor: ["Schools", "Clinics", "Logistics", "Consultancies", "Tech services"],
        fonts: { display: "geist", body: "geist" },
        radius: "large",
      },
      {
        id: "studio",
        name: "Studio",
        description:
          "Dark and glowing. A deep background tinted by the brand colour, a centred launch-style hero with gradient emphasis, a glowing photo frame and pill buttons. Feels like a product launch.",
        bestFor: ["Event planners", "Gadgets & tech", "Gyms", "Creative studios", "Nightlife"],
        fonts: { display: "spaceGrotesk", body: "inter" },
        radius: "large",
      },
    ],
  },
  editorial: {
    id: "editorial",
    name: "Editorial",
    description:
      "Magazine-inspired. A masthead header, serif headlines, numbered sections, hairline rules and pull quotes. Feels established and premium.",
    bestFor: ["Fashion brands", "Restaurants", "Event planners", "Schools", "Churches"],
    fonts: { display: "fraunces", body: "instrumentSans" },
    radius: "none",
    defaultOrder: [
      "about",
      "services",
      "products",
      "gallery",
      "testimonials",
      "quote",
      "stats",
      "pricing",
      "team",
      "blog",
      "videos",
      "faq",
      "location",
      "contact",
      "newsletter",
      "cta",
    ],
    versions: [
      {
        id: "classic",
        name: "Classic",
        description: "The original Editorial look: a masthead, serif headlines, numbered sections, hairline rules and pull quotes.",
        bestFor: ["Fashion brands", "Restaurants", "Schools"],
      },
      {
        id: "gazette",
        name: "Gazette",
        description:
          "A broadsheet front page on newsprint. A dated masthead with double rules, a front-page hero with a drop-cap lead and an 'in this issue' column, column-ruled services and kicker headings.",
        bestFor: ["Schools", "Churches", "Restaurants", "Community groups", "Law & consulting"],
        fonts: { display: "playfair", body: "instrumentSans" },
        radius: "none",
      },
      {
        id: "folio",
        name: "Folio",
        description:
          "A fashion-magazine cover. A giant Bodoni masthead over a full-bleed photo with cover lines, numbered features and a lookbook product grid. Pure black and white with the brand colour as a spot colour.",
        bestFor: ["Fashion", "Beauty & salons", "Photographers", "Events", "Boutiques"],
        fonts: { display: "bodoni", body: "instrumentSans" },
        radius: "none",
      },
    ],
  },
  minimal: {
    id: "minimal",
    name: "Minimal",
    description:
      "Quiet and precise. Generous whitespace, a Swiss-style label column, hairline lists and restrained colour. Lets the work speak.",
    bestFor: ["Real estate", "Shortlets", "Cleaning services", "Consultancies"],
    fonts: { display: "geist", body: "geist" },
    radius: "small",
    defaultOrder: [
      "about",
      "services",
      "products",
      "gallery",
      "features",
      "pricing",
      "stats",
      "testimonials",
      "quote",
      "team",
      "faq",
      "blog",
      "videos",
      "contact",
      "location",
      "newsletter",
      "cta",
    ],
  },
  bold: {
    id: "bold",
    name: "Bold",
    description:
      "Built to convert. Big type, strong colour blocks, prices up front, WhatsApp and call buttons everywhere, plus a sticky mobile action bar.",
    bestFor: ["Logistics", "Food vendors", "Cleaning services", "Promotions", "Salons"],
    fonts: { display: "bricolage", body: "dmSans" },
    radius: "medium",
    defaultOrder: [
      "stats",
      "services",
      "products",
      "features",
      "pricing",
      "testimonials",
      "quote",
      "cta",
      "gallery",
      "about",
      "team",
      "faq",
      "blog",
      "videos",
      "contact",
      "location",
      "newsletter",
    ],
  },
  luxury: {
    id: "luxury",
    name: "Luxury",
    description:
      "Image-led and atmospheric. Full-bleed photography, a refined serif, dark tones and fine gold-style details. Made for premium experiences.",
    bestFor: ["Shortlets", "Fashion", "Salons & spas", "Event planners", "Real estate"],
    fonts: { display: "cormorant", body: "jost" },
    radius: "none",
    defaultOrder: [
      "about",
      "gallery",
      "services",
      "products",
      "features",
      "pricing",
      "testimonials",
      "quote",
      "team",
      "stats",
      "blog",
      "videos",
      "faq",
      "cta",
      "location",
      "contact",
      "newsletter",
    ],
    versions: [
      {
        id: "classic",
        name: "Classic",
        description: "The original Luxury look: full-screen photography, a refined serif and fine gold-style details on deep tones.",
        bestFor: ["Shortlets", "Fashion", "Salons & spas"],
      },
      {
        id: "noir",
        name: "Noir",
        description:
          "Pure black and monochrome. A wide modern sans, a centred hero with the product floating on a reflection, hairline rules and quiet arrow links. Feels like a supercar launch.",
        bestFor: ["Car detailing", "Auto dealers", "Barbers", "Tech & gadgets", "Photographers"],
        fonts: { display: "unbounded", body: "manrope" },
        radius: "small",
      },
      {
        id: "heritage",
        name: "Heritage",
        description:
          "Warm ivory and bronze with ornamental dividers, a framed hero, a hanging tab menu and rooms laid out with price tables. Feels like a grand hotel.",
        bestFor: ["Hotels", "Shortlets", "Restaurants", "Event halls", "Weddings"],
        fonts: { display: "marcellus", body: "jost" },
        radius: "large",
      },
      {
        id: "atelier",
        name: "Atelier",
        description:
          "Charcoal spotlight for a hero product: a big bold headline with a light second line, a vertical label, callout lines and a solid buy button with the price on it.",
        bestFor: ["Watches & jewellery", "Fragrance", "Fashion", "Premium products", "Gadgets"],
        fonts: { display: "outfit", body: "outfit" },
        radius: "none",
      },
    ],
  },
  worship: {
    id: "worship",
    name: "Worship",
    description:
      "Warm, textured and community-first. A centred hero with a spinning give badge, handwritten accents, paper and chalk textures, ministry cards with meeting times, a sermon video wall and a scripture banner.",
    bestFor: ["Churches", "Ministries", "Charities & NGOs", "Community groups", "Schools"],
    fonts: { display: "montserrat", body: "dmSans" },
    radius: "medium",
    defaultOrder: [
      "about",
      "team",
      "cta",
      "services",
      "stats",
      "videos",
      "testimonials",
      "products",
      "features",
      "gallery",
      "blog",
      "quote",
      "pricing",
      "faq",
      "contact",
      "location",
      "newsletter",
    ],
  },
};

export const templateList: TemplateDefinition[] = Object.values(templates);

export function isTemplateId(value: string): value is TemplateId {
  return value in templates;
}

/** Id of the default version of every template. */
export const DEFAULT_VERSION = "classic";

/** The versions of a template (a single "classic" entry when it has none). */
export function templateVersions(id: TemplateId): TemplateVersion[] {
  const template = templates[id];
  return (
    template.versions ?? [{ id: DEFAULT_VERSION, name: "Classic", description: template.description, bestFor: template.bestFor }]
  );
}

/** URL segment for a template version: "luxury" for the default, "luxury-noir" otherwise. */
export function templateSlug(id: TemplateId, version?: string): string {
  return version && version !== DEFAULT_VERSION ? `${id}-${version}` : id;
}

/** Reverse of `templateSlug`, or `null` for an unknown template or version. */
export function parseTemplateSlug(slug: string): { templateId: TemplateId; version: string } | null {
  const [id, version = DEFAULT_VERSION] = slug.split(/-(.*)/s);
  if (!isTemplateId(id)) return null;
  return templateVersions(id).some((v) => v.id === version) ? { templateId: id, version } : null;
}

/** Every template × version combination, e.g. for static demo pages. */
export const templateVariants = templateList.flatMap((template) =>
  templateVersions(template.id).map((version) => ({ template, version, slug: templateSlug(template.id, version.id) })),
);
