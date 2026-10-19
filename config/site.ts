/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE SETTINGS — start here.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  1. Set `demoMode` to `false` to show your client's website (built from the
 *     other files in this folder) instead of the product showcase.
 *  2. Pick a `template`: "modern" | "editorial" | "minimal" | "bold" | "luxury" | "worship",
 *     and optionally a `templateVersion` (see config/templates.ts for each template's versions).
 *  3. Set NEXT_PUBLIC_SITE_URL in `.env.local` (and on your host) to the live
 *     domain so SEO tags, the sitemap and social previews use the right URL.
 */
import type { TemplateId } from "@/lib/types";

export const siteSettings: { demoMode: boolean; template: TemplateId; templateVersion?: string; url: string } = {
  /**
   * `true`  → the home page is the Business Website Factory showcase and all
   *           60 demo websites are available under /demo/….
   * `false` → the home page is YOUR client's website. Demo pages are removed.
   */
  demoMode: true,

  /** The template used for your client's website. */
  template: "modern",

  /**
   * Optional version of the template, when it has several ("classic" is the
   * default). Modern: "bento" | "studio". Editorial: "gazette" | "folio".
   * Luxury: "noir" | "heritage" | "atelier". See config/templates.ts.
   */
  templateVersion: "classic",

  /** The live website address, without a trailing slash. Set it in `.env.local`. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
};
