/**
 * Turns the theme config into CSS custom properties.
 *
 * Colours become `--brand-*` variables, which `styles/globals.css` maps to
 * Tailwind colour utilities such as `bg-primary` and `text-muted`. Text
 * colours that sit on top of brand colours are calculated automatically so
 * buttons stay readable whichever colour you choose.
 */
import { fonts } from "./fonts";
import type { FontKey, ThemeColors, ThemeConfig } from "./types";
import type { TemplateDefinition } from "@/config/templates";

const radiusScale = {
  none: { sm: "0px", md: "0px", lg: "0px", pill: "0px" },
  small: { sm: "2px", md: "4px", lg: "6px", pill: "4px" },
  medium: { sm: "6px", md: "12px", lg: "20px", pill: "999px" },
  large: { sm: "10px", md: "20px", lg: "32px", pill: "999px" },
} as const;

function parseHex(color: string): [number, number, number] | null {
  const hex = color.trim().replace("#", "");
  const full =
    hex.length === 3
      ? hex
          .split("")
          .map((c) => c + c)
          .join("")
      : hex;
  if (!/^[0-9a-f]{6}$/i.test(full)) return null;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)) as [number, number, number];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const channel = (value: number) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrastRatio(a: number, b: number): number {
  const [light, dark] = a > b ? [a, b] : [b, a];
  return (light + 0.05) / (dark + 0.05);
}

/**
 * Pick the most readable text colour (light or dark) for a background.
 * Non-hex colours fall back to the light colour.
 */
export function readableOn(background: string, light = "#ffffff", dark = "#111111"): string {
  const rgb = parseHex(background);
  const lightRgb = parseHex(light);
  const darkRgb = parseHex(dark);
  if (!rgb || !lightRgb || !darkRgb) return light;
  const bg = relativeLuminance(rgb);
  return contrastRatio(bg, relativeLuminance(lightRgb)) >= contrastRatio(bg, relativeLuminance(darkRgb))
    ? light
    : dark;
}

/** Mix two hex colours. `amount` = how much of `b` (0–1). */
export function mix(a: string, b: string, amount: number): string {
  const ca = parseHex(a);
  const cb = parseHex(b);
  if (!ca || !cb) return a;
  const out = ca.map((v, i) => Math.round(v + (cb[i] - v) * amount));
  return `#${out.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

/**
 * Each template's own surface palette, built around the brand colours.
 * Primary and accent always stay the brand's; backgrounds, text, borders and
 * dark sections change so the templates feel genuinely different.
 */
export function templateColors(colors: ThemeColors, template: TemplateDefinition["id"], version = "classic"): ThemeColors {
  if (version !== "classic") {
    const palette = versionPalettes[`${template}:${version}`];
    if (palette) return palette(colors);
  }
  switch (template) {
    case "modern":
      return {
        ...colors,
        background: "#ffffff",
        surface: mix(colors.primary, "#ffffff", 0.94),
        border: mix(colors.foreground, "#ffffff", 0.88),
        // Dark sections take on a deep version of the brand colour.
        ink: mix(colors.primary, "#05070a", 0.72),
      };
    case "editorial":
      return {
        ...colors,
        background: "#f3eee4",
        surface: "#e9e1d2",
        foreground: "#17140f",
        muted: "#5b544a",
        border: "#d5cab7",
        ink: "#17140f",
      };
    case "minimal":
      return {
        ...colors,
        background: "#ffffff",
        surface: "#f4f4f3",
        foreground: "#111111",
        muted: "#666664",
        border: "#e6e6e4",
        ink: "#141414",
      };
    case "bold":
      return {
        ...colors,
        surface: mix(colors.accent, "#ffffff", 0.84),
      };
    case "worship":
      return {
        ...colors,
        background: "#f5f4f1",
        surface: "#ffffff",
        foreground: "#0d0d0d",
        muted: "#55534f",
        border: "#dad8d2",
        ink: "#0d0d0d",
      };
    case "luxury": {
      const base = mix(colors.ink, "#000000", 0.25);
      const text = "#eee8dd";
      return {
        ...colors,
        background: base,
        surface: mix(base, "#ffffff", 0.045),
        foreground: text,
        muted: mix(text, base, 0.32),
        border: mix(text, base, 0.84),
        ink: mix(base, "#000000", 0.4),
      };
    }
  }
}

/**
 * Surface palettes of template versions (see config/templates.ts), keyed
 * "<template>:<version>". Versions without an entry use the template's palette.
 */
const versionPalettes: Record<string, (colors: ThemeColors) => ThemeColors> = {
  "luxury:noir": (colors) => luxuryVersionColors(colors, "noir"),
  "luxury:heritage": (colors) => luxuryVersionColors(colors, "heritage"),
  "luxury:atelier": (colors) => luxuryVersionColors(colors, "atelier"),
  // Newsprint: warm paper, true-black ink and printed rules.
  "editorial:gazette": (colors) => ({
    ...colors,
    background: "#f4f0e6",
    surface: "#ebe5d6",
    foreground: "#121110",
    muted: "#4f4b43",
    border: "#cec6b2",
    ink: "#121110",
  }),
  // Gallery white and black; the brand colour is used as a spot colour.
  "editorial:folio": (colors) => ({
    ...colors,
    background: "#ffffff",
    surface: "#f3f1ed",
    foreground: "#0a0a0a",
    muted: "#5e5e5c",
    border: "#e4e2dd",
    ink: "#0a0a0a",
  }),
  // A grey canvas so white tiles ("surface") stand out.
  "modern:bento": (colors) => ({
    ...colors,
    background: "#efefec",
    surface: "#ffffff",
    foreground: "#141414",
    muted: "#5c5c58",
    border: "#e0e0db",
    ink: mix(colors.primary, "#05070a", 0.82),
  }),
  // Near-black tinted with the brand colour.
  "modern:studio": (colors) => {
    const base = mix(colors.primary, "#05060a", 0.9);
    const text = "#f3f4f6";
    return {
      ...colors,
      background: base,
      surface: mix(base, "#ffffff", 0.05),
      foreground: text,
      muted: "#a3a6ae",
      border: mix(text, base, 0.86),
      ink: mix(base, "#000000", 0.45),
    };
  },
};

/** Surface palettes of the Luxury versions. */
function luxuryVersionColors(colors: ThemeColors, version: string): ThemeColors {
  switch (version) {
    // Pure black and monochrome: the accent becomes a soft silver.
    case "noir":
      return {
        ...colors,
        accent: "#d6d6d6",
        background: "#050505",
        surface: "#101010",
        foreground: "#f4f4f4",
        muted: "#a3a3a3",
        border: "#262626",
        ink: "#000000",
      };
    // Ivory and bronze. "Dark" sections become a warm sand band with brown text.
    case "heritage":
      return {
        ...colors,
        accent: mix(colors.accent, "#3b2a1d", 0.28),
        background: "#fbf7f0",
        surface: "#f3eadb",
        foreground: "#3b2a1d",
        muted: "#6f5a47",
        border: "#e4d5bf",
        ink: "#efe3cf",
      };
    // Charcoal spotlight with the brand accent (best with a gold accent).
    case "atelier":
      return {
        ...colors,
        background: "#1d1d1d",
        surface: "#262626",
        foreground: "#f6f6f6",
        muted: "#a8a8a8",
        border: "#363636",
        ink: "#151515",
      };
    default:
      return colors;
  }
}

export function resolveFonts(theme: ThemeConfig, template: TemplateDefinition): { display: FontKey; body: FontKey } {
  return theme.fonts === "template" ? template.fonts : theme.fonts;
}

/** Build the `:root { … }` CSS block for a site. */
export function themeToCss(theme: ThemeConfig, template: TemplateDefinition, version?: string): string {
  const colors = theme.surfaces === "brand" ? theme.colors : templateColors(theme.colors, template.id, version);
  const chosenFonts = resolveFonts(theme, template);
  const radius = radiusScale[theme.radius === "template" ? template.radius : theme.radius];

  const vars: Record<string, string> = {
    "--brand-primary": colors.primary,
    "--brand-primary-fg": readableOn(colors.primary, "#ffffff", colors.ink),
    "--brand-accent": colors.accent,
    "--brand-accent-fg": readableOn(colors.accent, "#ffffff", colors.ink),
    "--brand-bg": colors.background,
    "--brand-surface": colors.surface,
    "--brand-fg": colors.foreground,
    "--brand-muted": colors.muted,
    "--brand-border": colors.border,
    "--brand-ink": colors.ink,
    "--brand-ink-fg": readableOn(colors.ink, colors.background, colors.foreground),
    "--site-font-display": `var(${fonts[chosenFonts.display].cssVar})`,
    "--site-font-body": `var(${fonts[chosenFonts.body].cssVar})`,
    "--site-radius-sm": radius.sm,
    "--site-radius-md": radius.md,
    "--site-radius-lg": radius.lg,
    "--site-radius-pill": radius.pill,
  };

  const body = Object.entries(vars)
    // Strip characters that could break out of the CSS block.
    .map(([key, value]) => `${key}:${String(value).replace(/[;{}<>]/g, "")};`)
    .join("");
  return `:root{${body}}`;
}
