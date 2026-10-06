import Link from "next/link";
import { jsonLdScript } from "@/lib/jsonld";
import { sitePath } from "@/lib/links";
import type { ResolvedSite } from "@/lib/resolve-site";
import { cn } from "@/lib/utils";

/** "Home / Page" breadcrumb trail with matching structured data. */
export function Breadcrumbs({ site, current, path, className }: { site: ResolvedSite; current: string; path: string; className?: string }) {
  const homeHref = sitePath(site, "/");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.siteUrl}${homeHref}` },
      { "@type": "ListItem", position: 2, name: current, item: `${site.siteUrl}${sitePath(site, path)}` },
    ],
  };

  return (
    <nav aria-label="Breadcrumb" className={cn("text-sm", className)}>
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href={homeHref} className="underline decoration-current/30 underline-offset-4 hover:decoration-current">
            Home
          </Link>
        </li>
        <li aria-hidden="true" className="opacity-60">
          /
        </li>
        <li>
          <span aria-current="page">{current}</span>
        </li>
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
    </nav>
  );
}
