import { themeToCss } from "@/lib/theme";
import type { ResolvedSite } from "@/lib/resolve-site";

/** Injects the site's colours, fonts and radii as CSS variables. */
export function ThemeStyle({ site }: { site: ResolvedSite }) {
  return <style dangerouslySetInnerHTML={{ __html: themeToCss(site.theme, site.template, site.version.id) }} />;
}
