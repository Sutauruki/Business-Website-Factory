/**
 * Optional inner pages. Each page is a page header plus a set of sections.
 * Edit `innerPages` below to change which sections appear on which page.
 */
import { sectionComponents } from "@/components/sections";
import { PageHeader } from "@/components/sections/page-header";
import { isSectionEnabled, type ResolvedSite } from "@/lib/resolve-site";
import type { ImageAsset, PageKey, SectionId } from "@/lib/types";
import { SiteShell } from "./site-shell";

interface InnerPageDefinition {
  name: string;
  title: (site: ResolvedSite) => string;
  intro: (site: ResolvedSite) => string | undefined;
  image: (site: ResolvedSite) => ImageAsset | undefined;
  sections: SectionId[];
}

export const innerPages: Record<PageKey, InnerPageDefinition> = {
  about: {
    name: "About",
    title: () => "About us",
    intro: (site) => site.business.description,
    image: (site) => site.content.about?.image ?? site.content.hero.image,
    sections: ["about", "stats", "team", "quote", "testimonials", "cta"],
  },
  services: {
    name: "Services",
    title: (site) => site.content.services?.eyebrow ?? "Our services",
    intro: (site) => site.content.services?.intro ?? site.business.description,
    image: (site) => site.content.services?.items.find((item) => item.image)?.image ?? site.content.hero.image,
    sections: ["services", "products", "pricing", "features", "faq", "cta"],
  },
  gallery: {
    name: "Gallery",
    title: () => "Gallery",
    intro: (site) => site.content.gallery?.intro ?? site.business.tagline,
    image: (site) => site.content.gallery?.images[0] ?? site.content.hero.image,
    sections: ["gallery", "videos", "testimonials", "cta"],
  },
  contact: {
    name: "Contact",
    title: () => "Get in touch",
    intro: (site) => site.content.contact?.intro ?? site.business.tagline,
    image: (site) => site.content.hero.secondaryImage ?? site.content.hero.image,
    sections: ["contact", "location", "faq"],
  },
};

/** Display name of an inner page, using the business's menu label when set. */
export function innerPageName(site: ResolvedSite, page: PageKey): string {
  return site.navigation.items.find((item) => item.page === page)?.label ?? innerPages[page].name;
}

export function InnerPage({ site, page }: { site: ResolvedSite; page: PageKey }) {
  const definition = innerPages[page];
  // Use the business's own menu wording (e.g. "Menu" or "Listings") when set.
  const navLabel = site.navigation.items.find((item) => item.page === page)?.label;
  const name = innerPageName(site, page);
  const sections = definition.sections.filter((id) => isSectionEnabled(site, id));
  return (
    <SiteShell site={site}>
      <PageHeader
        site={site}
        name={name}
        path={`/${page}`}
        title={navLabel && page !== "contact" && page !== "about" ? navLabel : definition.title(site)}
        intro={definition.intro(site)}
        image={definition.image(site)}
      />
      {sections.map((id, index) => {
        const Section = sectionComponents[id];
        return <Section key={id} site={site} index={index} context="page" />;
      })}
    </SiteShell>
  );
}
