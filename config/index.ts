/**
 * Assembles your client's website from the files in this folder.
 * You don't need to edit this file.
 */
import type { SiteConfig } from "@/lib/types";
import { business } from "./business";
import { commerce } from "./commerce";
import { content } from "./content";
import { navigation, pages } from "./navigation";
import { sections } from "./sections";
import { seo } from "./seo";
import { theme } from "./theme";

export { siteSettings } from "./site";

export const siteConfig: SiteConfig = {
  business,
  content,
  theme,
  sections,
  pages,
  navigation,
  seo,
  commerce,
};
