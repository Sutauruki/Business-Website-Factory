/**
 * Section registry: maps each section id from `config/sections.ts` to the
 * component that renders it. Every component adapts its layout to the
 * active template.
 */
import type { SectionId } from "@/lib/types";
import { AboutSection } from "./about";
import { BlogSection } from "./blog";
import { ContactSection } from "./contact";
import { CtaSection } from "./cta";
import { FaqSection } from "./faq";
import { FeaturesSection } from "./features";
import { GallerySection } from "./gallery";
import { LocationSection } from "./location";
import { NewsletterSection } from "./newsletter";
import { PricingSection } from "./pricing";
import { ProductsSection } from "./products";
import { ServicesSection } from "./services";
import type { SectionProps } from "./shared";
import { StatsSection } from "./stats";
import { TeamSection } from "./team";
import { TestimonialsSection } from "./testimonials";

export const sectionComponents: Record<SectionId, (props: SectionProps) => React.ReactNode> = {
  about: AboutSection,
  services: ServicesSection,
  features: FeaturesSection,
  products: ProductsSection,
  pricing: PricingSection,
  gallery: GallerySection,
  testimonials: TestimonialsSection,
  stats: StatsSection,
  team: TeamSection,
  faq: FaqSection,
  blog: BlogSection,
  location: LocationSection,
  contact: ContactSection,
  newsletter: NewsletterSection,
  cta: CtaSection,
};

export type { SectionProps };
