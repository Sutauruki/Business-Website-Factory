/**
 * Home-screen icon for iPhone/iPad (and a PNG fallback for crawlers that
 * ignore SVG favicons). Generated at build time from the business name and
 * theme colours, so every client site gets an on-brand icon automatically.
 * To use a designed icon instead, delete this file and add
 * `app/apple-icon.png` (180×180).
 */
import { ImageResponse } from "next/og";
import { siteConfig, siteSettings } from "@/config";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

function initials(name: string): string {
  const words = name.replace(/&/g, " ").split(/\s+/).filter(Boolean);
  return (words.length > 1 ? words[0][0] + words[1][0] : (words[0] ?? "B").slice(0, 2)).toUpperCase();
}

export default function AppleIcon() {
  const { colors } = siteConfig.theme;
  const label = siteSettings.demoMode ? "BW" : initials(siteConfig.business.name);
  const background = siteSettings.demoMode ? "#1a1a17" : colors.primary;
  const foreground = siteSettings.demoMode ? "#fbfaf7" : colors.background;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background,
          color: foreground,
          fontSize: 78,
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        {label}
      </div>
    ),
    size,
  );
}
