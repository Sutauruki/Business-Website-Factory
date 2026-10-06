/**
 * Your client's inner pages: /about, /services, /gallery and /contact.
 * Turn pages on or off in `config/navigation.ts` → `pages`.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { innerPageName, innerPages, InnerPage } from "@/components/site/inner-page";
import { siteSettings } from "@/config";
import { buildMetadata } from "@/lib/seo";
import { getClientSite, isPageKey, pageKeys } from "@/lib/sites";

export const dynamicParams = false;

export function generateStaticParams() {
  if (siteSettings.demoMode) return [];
  const site = getClientSite();
  return pageKeys.filter((page) => site.pages[page]).map((page) => ({ page }));
}

export async function generateMetadata({ params }: PageProps<"/[page]">): Promise<Metadata> {
  const { page } = await params;
  if (!isPageKey(page)) return {};
  const site = getClientSite();
  return buildMetadata(site, {
    title: innerPageName(site, page),
    description: innerPages[page].intro(site),
    path: `/${page}`,
  });
}

export default async function Page({ params }: PageProps<"/[page]">) {
  const { page } = await params;
  const site = getClientSite();
  if (siteSettings.demoMode || !isPageKey(page) || !site.pages[page]) notFound();
  return <InnerPage site={site} page={page} />;
}
