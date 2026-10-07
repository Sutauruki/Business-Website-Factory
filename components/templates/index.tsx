/**
 * Template components registry. Each template provides its own header,
 * hero and footer; sections adapt automatically (see components/sections).
 *
 * To create a new template: copy one of these files, give it a new id in
 * `config/templates.ts` and `lib/types.ts` (TemplateId), then register it here.
 */
import type { ResolvedSite } from "@/lib/resolve-site";
import type { TemplateId } from "@/lib/types";
import { BoldFooter, BoldHeader, BoldHero } from "./bold";
import { EditorialFooter, EditorialHeader, EditorialHero } from "./editorial";
import { LuxuryFooter, LuxuryHeader, LuxuryHero } from "./luxury";
import { MinimalFooter, MinimalHeader, MinimalHero } from "./minimal";
import { ModernFooter, ModernHeader, ModernHero } from "./modern";
import { WorshipFooter, WorshipHeader, WorshipHero } from "./worship";

type SiteComponent = (props: { site: ResolvedSite }) => React.ReactNode;

export const templateComponents: Record<TemplateId, { Header: SiteComponent; Hero: SiteComponent; Footer: SiteComponent }> = {
  modern: { Header: ModernHeader, Hero: ModernHero, Footer: ModernFooter },
  editorial: { Header: EditorialHeader, Hero: EditorialHero, Footer: EditorialFooter },
  minimal: { Header: MinimalHeader, Hero: MinimalHero, Footer: MinimalFooter },
  bold: { Header: BoldHeader, Hero: BoldHero, Footer: BoldFooter },
  luxury: { Header: LuxuryHeader, Hero: LuxuryHero, Footer: LuxuryFooter },
  worship: { Header: WorshipHeader, Hero: WorshipHero, Footer: WorshipFooter },
};
