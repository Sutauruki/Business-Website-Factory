/**
 * Demo switcher shown at the top of every demo page: business → template →
 * version (when the template has several) → order flow. Uses <details>
 * dropdowns with plain links; only the order flow needs JavaScript.
 * Not rendered on your client's website.
 */
import Link from "next/link";
import { FlowSwitch } from "@/components/commerce/flow-switch";
import { templateList, templateSlug, templateVersions } from "@/config/templates";
import { demoList } from "@/data/demos";
import { orderFlow } from "@/lib/commerce";
import type { ResolvedSite } from "@/lib/resolve-site";

const panel =
  "absolute top-full z-50 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-lg border border-white/10 bg-[#16171a] p-1.5 shadow-2xl";
const itemBase = "flex items-center justify-between rounded-md px-3 py-2 text-[0.82rem] hover:bg-white/10";
const trigger =
  "flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-white/15 px-2.5 text-[0.8rem] font-medium hover:border-white/40";

function Chevron() {
  return (
    <svg viewBox="0 0 20 20" className="size-3.5 opacity-70 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="m5 8 5 5 5-5" />
    </svg>
  );
}

export function DemoBar({ site }: { site: ResolvedSite }) {
  if (!site.demo) return null;
  const current = site.template.id;
  const slug = site.demo.slug;
  const versions = templateVersions(current);
  const currentSlug = templateSlug(current, site.version.id);

  return (
    <aside aria-label="Demo controls" className="relative z-50 bg-[#0d0e10] font-sans text-white" style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
      <div className="mx-auto flex max-w-[90rem] flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2 sm:px-6">
        <Link href="/" className="mr-auto flex items-center gap-2 text-[0.8rem] font-semibold">
          <span aria-hidden="true" className="inline-flex size-5 items-center justify-center rounded bg-white text-[0.6rem] font-black text-black">
            BW
          </span>
          <span className="hidden sm:inline">Business Website Factory</span>
          <span className="rounded bg-amber-300/15 px-1.5 py-0.5 text-[0.65rem] font-semibold tracking-wide text-amber-200 uppercase">Demo</span>
        </Link>

        <details className="group relative">
          <summary className={trigger}>
            <span className="text-white/60">Business:</span> {site.demo.label}
            <Chevron />
          </summary>
          <ul className={`${panel} left-0`}>
            {demoList.map((demo) => (
              <li key={demo.slug}>
                <Link
                  href={`/demo/${demo.slug}/${currentSlug}`}
                  className={itemBase}
                  aria-current={demo.slug === slug ? "page" : undefined}
                >
                  {demo.label}
                  {demo.slug === slug ? <span aria-hidden="true">✓</span> : null}
                </Link>
              </li>
            ))}
          </ul>
        </details>

        <details className="group relative">
          <summary className={trigger}>
            <span className="text-white/60">Template:</span> {site.template.name}
            <Chevron />
          </summary>
          <ul className={`${panel} right-0`}>
            {templateList.map((template) => (
              <li key={template.id}>
                <Link
                  href={`/demo/${slug}/${template.id === site.demo?.recommended.template ? templateSlug(template.id, site.demo.recommended.version) : template.id}`}
                  className={itemBase}
                  aria-current={template.id === current ? "page" : undefined}
                >
                  {template.name}
                  {template.id === current ? <span aria-hidden="true">✓</span> : null}
                </Link>
              </li>
            ))}
          </ul>
        </details>

        {versions.length > 1 ? (
          <details className="group relative">
            <summary className={trigger}>
              <span className="text-white/60">Version:</span> {site.version.name}
              <Chevron />
            </summary>
            <ul className={`${panel} right-0 w-80`}>
              {versions.map((version) => (
                <li key={version.id}>
                  <Link
                    href={`/demo/${slug}/${templateSlug(current, version.id)}`}
                    className={itemBase}
                    aria-current={version.id === site.version.id ? "page" : undefined}
                  >
                    <span>
                      <span className="block">{version.name}</span>
                      <span className="block text-[0.72rem] text-white/50">For {version.bestFor.slice(0, 3).join(", ").toLowerCase()}</span>
                    </span>
                    {version.id === site.version.id ? <span aria-hidden="true">✓</span> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ) : null}

        <FlowSwitch configured={orderFlow(site)} triggerClassName={trigger} panelClassName={panel} itemClassName={itemBase} />
      </div>
      <p className="border-t border-white/10 px-4 py-1.5 text-center text-[0.7rem] text-white/55">
        All names, reviews, prices and figures on this page are placeholder demo content.
      </p>
    </aside>
  );
}
