/**
 * Demo home pages: /demo/<business>/<template> — 10 businesses × 5 templates.
 * Only generated when demo mode is on (config/site.ts).
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePage } from "@/components/site/home-page";
import { siteSettings } from "@/config";
import { templateList } from "@/config/templates";
import { demoList } from "@/data/demos";
import { buildMetadata } from "@/lib/seo";
import { getDemoSite } from "@/lib/sites";

export const dynamicParams = false;

export function generateStaticParams() {
  if (!siteSettings.demoMode) return [];
  return demoList.flatMap((demo) => templateList.map((template) => ({ business: demo.slug, template: template.id })));
}

export async function generateMetadata({ params }: PageProps<"/demo/[business]/[template]">): Promise<Metadata> {
  const { business, template } = await params;
  const site = getDemoSite(business, template);
  return site ? buildMetadata(site) : {};
}

export default async function Page({ params }: PageProps<"/demo/[business]/[template]">) {
  const { business, template } = await params;
  const site = siteSettings.demoMode ? getDemoSite(business, template) : null;
  if (!site) notFound();
  return <HomePage site={site} />;
}
