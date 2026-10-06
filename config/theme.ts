/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  THEME — colours, fonts and corner rounding
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Use hex colours (e.g. "#1f6f5c"). Text on top of `primary`, `accent` and
 *  `ink` is coloured automatically for readability.
 *
 *  Tip: keep `background` and `surface` close to each other, and make
 *  `foreground` dark enough to read comfortably on both.
 */
import type { ThemeConfig } from "@/lib/types";

export const theme: ThemeConfig = {
  colors: {
    primary: "#1f5f4a", // buttons, links, highlights
    accent: "#d9a441", // small accents (badges, rules, stars)
    background: "#fbfaf7", // page background
    surface: "#f2efe8", // alternate section / card background
    foreground: "#1a1a17", // main text
    muted: "#5f5d55", // secondary text
    border: "#e2ddd2", // lines and dividers
    ink: "#141813", // dark sections and footer
  },

  // "template" keeps the template's designed font pairing.
  // Or choose: { display: "fraunces", body: "inter" } — see lib/fonts.ts for the list.
  fonts: "template",

  // "template" | "none" | "small" | "medium" | "large"
  radius: "template",
};
