/** The home page: the template's hero followed by sections in configured order. */
import { sectionComponents } from "@/components/sections";
import { getTemplateComponents } from "@/components/templates";
import type { ResolvedSite } from "@/lib/resolve-site";
import { SiteShell } from "./site-shell";

export function HomePage({ site }: { site: ResolvedSite }) {
  const { Hero } = getTemplateComponents(site);
  return (
    <SiteShell site={site}>
      <Hero site={site} />
      {site.homeSections.map((id, index) => {
        const Section = sectionComponents[id];
        return <Section key={id} site={site} index={index} context="home" />;
      })}
    </SiteShell>
  );
}
