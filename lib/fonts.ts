/**
 * Font registry.
 *
 * Fonts are self-hosted by Next.js at build time (no requests to Google from
 * your visitors' browsers). Each font is exposed as a CSS variable; the theme
 * picks which variables become the display (headings) and body fonts.
 *
 * Browsers only download a font file when text actually uses it, so having
 * several fonts registered here does not slow pages down.
 *
 * To add a font: import it from "next/font/google", register it below with a
 * unique `variable`, then add its key to the `FontKey` type in `lib/types.ts`.
 * Tip: once you have chosen your client's fonts, set `preload: true` on those
 * two fonts for a slightly faster first paint.
 */
import {
  Bodoni_Moda,
  Bricolage_Grotesque,
  Caveat_Brush,
  Cormorant_Garamond,
  DM_Sans,
  Fraunces,
  Geist,
  Inter,
  Instrument_Sans,
  Jost,
  Manrope,
  Marcellus,
  Montserrat,
  Outfit,
  Playfair_Display,
  Space_Grotesk,
  Unbounded,
} from "next/font/google";
import type { FontKey } from "./types";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap", preload: false });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap", preload: false });
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
  preload: false,
});
const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
  preload: false,
});
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap", preload: false });
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  axes: ["opsz"],
  preload: false,
});
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap", preload: false });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  style: ["normal", "italic"],
  preload: false,
});
const jost = Jost({ subsets: ["latin"], variable: "--font-jost", display: "swap", preload: false });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  style: ["normal", "italic"],
  preload: false,
});
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap", preload: false });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap", preload: false });
const unbounded = Unbounded({ subsets: ["latin"], variable: "--font-unbounded", display: "swap", preload: false });
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
  preload: false,
});
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap", preload: false });
const marcellus = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-marcellus", display: "swap", preload: false });

/**
 * Handwritten accent font used for the Worship template's eyebrows (exposed
 * as the `font-script` utility). Not selectable as a display/body font.
 */
const caveatBrush = Caveat_Brush({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-caveat-brush",
  display: "swap",
  preload: false,
});

export const fonts: Record<FontKey, { variable: string; cssVar: string; label: string }> = {
  manrope: { variable: manrope.variable, cssVar: "--font-manrope", label: "Manrope" },
  inter: { variable: inter.variable, cssVar: "--font-inter", label: "Inter" },
  fraunces: { variable: fraunces.variable, cssVar: "--font-fraunces", label: "Fraunces" },
  instrumentSans: { variable: instrumentSans.variable, cssVar: "--font-instrument-sans", label: "Instrument Sans" },
  geist: { variable: geist.variable, cssVar: "--font-geist", label: "Geist" },
  bricolage: { variable: bricolage.variable, cssVar: "--font-bricolage", label: "Bricolage Grotesque" },
  dmSans: { variable: dmSans.variable, cssVar: "--font-dm-sans", label: "DM Sans" },
  cormorant: { variable: cormorant.variable, cssVar: "--font-cormorant", label: "Cormorant Garamond" },
  jost: { variable: jost.variable, cssVar: "--font-jost", label: "Jost" },
  playfair: { variable: playfair.variable, cssVar: "--font-playfair", label: "Playfair Display" },
  outfit: { variable: outfit.variable, cssVar: "--font-outfit", label: "Outfit" },
  montserrat: { variable: montserrat.variable, cssVar: "--font-montserrat", label: "Montserrat" },
  unbounded: { variable: unbounded.variable, cssVar: "--font-unbounded", label: "Unbounded" },
  marcellus: { variable: marcellus.variable, cssVar: "--font-marcellus", label: "Marcellus" },
  bodoni: { variable: bodoni.variable, cssVar: "--font-bodoni", label: "Bodoni Moda" },
  spaceGrotesk: { variable: spaceGrotesk.variable, cssVar: "--font-space-grotesk", label: "Space Grotesk" },
};

/** All font variable class names — applied once on `<html>`. */
export const fontVariables = [...Object.values(fonts).map((font) => font.variable), caveatBrush.variable].join(" ");
