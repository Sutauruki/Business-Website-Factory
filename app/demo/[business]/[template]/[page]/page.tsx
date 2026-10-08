/** Demo inner pages: /demo/<business>/<template>/<about|services|gallery|contact>. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { innerPageName, innerPages, InnerPage } from "@/components/site/inner-page";
import { siteSettings } from "@/config";
import { templateVariants } from "@/config/templates";
import { demoList } from "@/data/demos";
import { buildMetadata } from "@/lib/seo";
import { getDemoSite, isPageKey, pageKeys } from "@/lib/sites";

export const dynamicParams = false;

export function generateStaticParams() {
  if (!siteSettings.demoMode) return [];
  return demoList.flatMap((demo) =>
    templateVariants.flatMap((variant) =>
      pageKeys.filter((page) => demo.pages[page]).map((page) => ({ business: demo.slug, template: variant.slug, page })),
    ),
  );
}

export async function generateMetadata({ params }: PageProps<"/demo/[business]/[template]/[page]">): Promise<Metadata> {
  const { business, template, page } = await params;
  const site = getDemoSite(business, template);
  if (!site || !isPageKey(page)) return {};
  return buildMetadata(site, { title: innerPageName(site, page), description: innerPages[page].intro(site), path: `/${page}` });
}

export default async function Page({ params }: PageProps<"/demo/[business]/[template]/[page]">) {
  const { business, template, page } = await params;
  const site = siteSettings.demoMode ? getDemoSite(business, template) : null;
  if (!site || !isPageKey(page) || !site.pages[page]) notFound();
  return <InnerPage site={site} page={page} />;
}
