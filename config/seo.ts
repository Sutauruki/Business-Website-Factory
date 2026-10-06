/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SEO — how the site appears in Google and when shared on social media
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Good SEO for a small business is mostly: an accurate title, a clear
 *  description, correct contact details and a fast site. This file covers
 *  the first two; the rest is handled for you (canonical URLs, sitemap,
 *  robots.txt, Open Graph and structured business data).
 */
import type { SeoConfig } from "@/lib/types";

export const seo: SeoConfig = {
  // Defaults to "Business Name — Tagline" when left out.
  // title: "Your Business Name — Best X in Y",
  titleTemplate: "%s · Your Business Name",
  description:
    "Describe the business in 150–160 characters: what you offer, where you are and why customers choose you.",
  keywords: ["your service", "your city", "your business type"],

  // Image used when the link is shared on WhatsApp, Facebook, X, LinkedIn.
  // 1200 × 630 pixels works best. Defaults to the hero image.
  // ogImage: { src: "/images/og-image.jpg", alt: "Your Business Name" },

  // twitterHandle: "yourhandle",
  favicon: "/favicon.svg",

  // Set to false while the site is still a draft on a temporary domain.
  allowIndexing: true,
  locale: "en",
};
