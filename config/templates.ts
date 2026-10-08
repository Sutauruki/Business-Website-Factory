/**
 * Template registry.
 *
 * You normally don't need to edit this file — choose a template in
 * `config/site.ts`. This file documents what each template looks like and
 * the section order it was designed with.
 */
import type { FontKey, SectionId, TemplateId } from "@/lib/types";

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
