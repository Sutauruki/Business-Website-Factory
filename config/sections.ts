/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  HOME PAGE SECTIONS — order and visibility
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Option A — keep the order designed for your template:
 *      order: "template"
 *
 *  Option B — choose your own order (sections not listed are hidden):
 *      order: ["services", "about", "gallery", "testimonials", "faq", "contact"]
 *
 *  To quickly hide a section, add it to `hidden`, e.g. `hidden: { blog: true }`.
 *
 *  A section also hides itself automatically when it has no content in
 *  `config/content.ts`, so you never get an empty section.
 *
 *  Available sections:
 *  about · services · features · products · pricing · gallery · testimonials ·
 *  stats · team · faq · blog · videos · quote · location · contact ·
 *  newsletter · cta
 */
import type { SectionsConfig } from "@/lib/types";

export const sections: SectionsConfig = {
  order: "template",
  hidden: {
    // blog: true,
    // newsletter: true,
  },
};
