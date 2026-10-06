/**
 * Builds Next.js `Metadata` (title, description, canonical URL, Open Graph,
 * X/Twitter cards, robots and favicon) from the site config.
 */
import type { Metadata } from "next";
import type { ResolvedSite } from "./resolve-site";

interface PageMeta {
  /** Page name for inner pages, e.g. "About". Omit for the home page. */
  title?: string;
  description?: string;
  /** Path of the page relative to the site, e.g. "/about". */
  path?: string;
}

export function buildMetadata(site: ResolvedSite, page: PageMeta = {}): Metadata {
  const { business, seo, content } = site;
  const homeTitle = seo.title || `${business.name} — ${business.tagline}`;
  const titleTemplate = seo.titleTemplate || `%s · ${business.name}`;
  const title = page.title ? titleTemplate.replace("%s", page.title) : homeTitle;
  const description = page.description || seo.description;
  const path = `${site.basePath}${page.path && page.path !== "/" ? page.path : ""}` || "/";
  const ogImage = seo.ogImage ?? content.hero.image;
  // Demo pages are examples with placeholder content — keep them out of search results.
  const index = seo.allowIndexing && !site.isDemo;

  return {
    metadataBase: new URL(site.siteUrl),
    title: { absolute: title },
    description,
    keywords: seo.keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      title,
      description,
      url: path,
      siteName: business.name,
      locale: seo.locale === "en" ? "en_NG" : seo.locale,
      images: [{ url: ogImage.src, alt: ogImage.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.src],
      ...(seo.twitterHandle ? { site: `@${seo.twitterHandle}`, creator: `@${seo.twitterHandle}` } : {}),
    },
    robots: index ? { index: true, follow: true } : { index: false, follow: true },
    icons: { icon: seo.favicon || "/favicon.svg", apple: "/apple-icon" },
  };
}
