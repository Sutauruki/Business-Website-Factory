import type { Metadata, Viewport } from "next";
import { siteConfig, siteSettings } from "@/config";
import { fontVariables } from "@/lib/fonts";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteSettings.url),
  icons: { icon: siteConfig.seo.favicon || "/favicon.svg", apple: "/apple-icon" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: siteConfig.theme.colors.background,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={siteConfig.seo.locale || "en"} className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
