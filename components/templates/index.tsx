/**
 * Template components registry. Each template provides its own header,
 * hero and footer; sections adapt automatically (see components/sections).
 *
 * To create a new template: copy one of these files, give it a new id in
 * `config/templates.ts` and `lib/types.ts` (TemplateId), then register it here.
 * A new version of an existing template only needs an entry in that
 * template's `versions` list and in `versionComponents` below.
 */
import type { ResolvedSite } from "@/lib/resolve-site";
import type { TemplateId } from "@/lib/types";
import { BoldFooter, BoldHeader, BoldHero } from "./bold";
import { EditorialFooter, EditorialHeader, EditorialHero } from "./editorial";
import { LuxuryFooter, LuxuryHeader, LuxuryHero } from "./luxury";
import { AtelierFooter, AtelierHeader, AtelierHero } from "./luxury-atelier";
import { HeritageFooter, HeritageHeader, HeritageHero } from "./luxury-heritage";
import { NoirFooter, NoirHeader, NoirHero } from "./luxury-noir";
import { MinimalFooter, MinimalHeader, MinimalHero } from "./minimal";
import { ModernFooter, ModernHeader, ModernHero } from "./modern";
import { WorshipFooter, WorshipHeader, WorshipHero } from "./worship";

type SiteComponent = (props: { site: ResolvedSite }) => React.ReactNode;
type TemplateParts = { Header: SiteComponent; Hero: SiteComponent; Footer: SiteComponent };

export const templateComponents: Record<TemplateId, TemplateParts> = {
  modern: { Header: ModernHeader, Hero: ModernHero, Footer: ModernFooter },
  editorial: { Header: EditorialHeader, Hero: EditorialHero, Footer: EditorialFooter },
  minimal: { Header: MinimalHeader, Hero: MinimalHero, Footer: MinimalFooter },
  bold: { Header: BoldHeader, Hero: BoldHero, Footer: BoldFooter },
  luxury: { Header: LuxuryHeader, Hero: LuxuryHero, Footer: LuxuryFooter },
  worship: { Header: WorshipHeader, Hero: WorshipHero, Footer: WorshipFooter },
};

/** Header, hero and footer of template versions, keyed "<template>:<version>". */
const versionComponents: Record<string, TemplateParts> = {
  "luxury:noir": { Header: NoirHeader, Hero: NoirHero, Footer: NoirFooter },
  "luxury:heritage": { Header: HeritageHeader, Hero: HeritageHero, Footer: HeritageFooter },
  "luxury:atelier": { Header: AtelierHeader, Hero: AtelierHero, Footer: AtelierFooter },
};

/** The header, hero and footer for a site's template and version. */
export function getTemplateComponents(site: ResolvedSite): TemplateParts {
  return versionComponents[`${site.template.id}:${site.version.id}`] ?? templateComponents[site.template.id];
}
