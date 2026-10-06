/**
 * Home page.
 * - Demo mode (config/site.ts → demoMode: true): the product showcase.
 * - Client mode (demoMode: false): your client's home page.
 */
import type { Metadata } from "next";
import { Showcase, showcaseMetadata } from "@/components/demo/showcase";
import { HomePage } from "@/components/site/home-page";
import { siteSettings } from "@/config";
import { buildMetadata } from "@/lib/seo";
import { getClientSite } from "@/lib/sites";

export function generateMetadata(): Metadata {
  return siteSettings.demoMode ? showcaseMetadata : buildMetadata(getClientSite());
}

export default function Page() {
  if (siteSettings.demoMode) return <Showcase />;
  return <HomePage site={getClientSite()} />;
}
