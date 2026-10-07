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
export function templateColors(colors: ThemeColors, template: TemplateDefinition["id"]): ThemeColors {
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

export function resolveFonts(theme: ThemeConfig, template: TemplateDefinition): { display: FontKey; body: FontKey } {
  return theme.fonts === "template" ? template.fonts : theme.fonts;
}

/** Build the `:root { … }` CSS block for a site. */
export function themeToCss(theme: ThemeConfig, template: TemplateDefinition): string {
  const colors = theme.surfaces === "brand" ? theme.colors : templateColors(theme.colors, template.id);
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
