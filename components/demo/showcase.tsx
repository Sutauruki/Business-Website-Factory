/**
 * Product showcase — the home page while `demoMode` is true.
 * Presents the 10 demo businesses and 5 templates (50 combinations).
 * Delete this file and /components/demo once you no longer need the demo.
 */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { templateList } from "@/config/templates";
import { demoList } from "@/data/demos";

export const showcaseMetadata: Metadata = {
  title: "Business Website Factory — Small-business websites in hours, not weeks",
  description:
    "A configuration-driven Next.js system with 5 premium templates and 10 business examples. Build professional websites for restaurants, salons, schools, shortlets and more.",
  openGraph: {
    title: "Business Website Factory by Sutauruki",
    description: "5 templates × 10 business types. Change the config, ship the site.",
    images: [{ url: "/demo/restaurant/hero.jpg" }],
  },
};

// The showcase has its own fixed brand, independent of the client theme.
const showcaseTheme = `:root{--brand-primary:#1b1b1f;--brand-primary-fg:#ffffff;--brand-accent:#e8c26a;--brand-accent-fg:#1b1b1f;--brand-bg:#f6f4ef;--brand-surface:#ecE9e1;--brand-fg:#16161a;--brand-muted:#5d5c57;--brand-border:#dedad0;--brand-ink:#121215;--brand-ink-fg:#f6f4ef;--site-font-display:var(--font-geist);--site-font-body:var(--font-inter);--site-radius-sm:6px;--site-radius-md:12px;--site-radius-lg:18px;--site-radius-pill:999px;}`;

const features = [
  { title: "One config, many websites", text: "Business details, content, colours, fonts, sections and SEO all live in typed files in /config. No digging through components." },
  { title: "Five genuinely different templates", text: "Different heroes, navigation, typography, rhythm and card treatments — not the same layout in new colours." },
  { title: "WhatsApp built in", text: "Enter a number in any format. Order, booking and enquiry buttons generate correct wa.me links with pre-filled messages." },
  { title: "SEO handled", text: "Titles, descriptions, canonical URLs, Open Graph, X cards, sitemap, robots.txt and LocalBusiness structured data." },
  { title: "Mobile first, accessible", text: "Designed for small phones up. Semantic HTML, keyboard navigation, visible focus, labelled forms and alt text." },
  { title: "Fast by default", text: "Server components, optimised images and self-hosted fonts. Almost no client-side JavaScript." },
];

/** Business shown in each template preview (matches /public/showcase/<template>.jpg). */
const previewBusiness: Record<string, string> = {
  modern: "restaurant",
  editorial: "fashion",
  minimal: "real-estate",
  bold: "logistics",
  luxury: "salon",
};

const steps = [
  ["Install", "pnpm install"],
  ["Choose a template", 'template: "editorial"'],
  ["Add the business", 'name: "Your Client Ltd"'],
  ["Set brand colours", 'primary: "#1f5f4a"'],
  ["Drop in photos", "/public/images/hero.jpg"],
  ["Deploy", "Vercel · Netlify · any Node host"],
];

export function Showcase() {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <style dangerouslySetInnerHTML={{ __html: showcaseTheme }} />
      <a href="#main" className="fixed top-3 left-3 z-50 -translate-y-20 rounded-md bg-fg px-4 py-2.5 text-sm font-semibold text-bg focus:translate-y-0">
        Skip to content
      </a>

      <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur-md">
        <div className="container-site flex h-16 items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-2.5 font-display text-[1.05rem] font-semibold tracking-[-0.02em]">
            <span aria-hidden="true" className="inline-flex size-7 items-center justify-center rounded-md bg-fg text-[0.7rem] font-black text-bg">
              BW
            </span>
            Business Website Factory
          </Link>
          <nav aria-label="Main">
            <ul className="flex items-center gap-6 text-sm text-muted">
              <li className="hidden sm:block">
                <a href="#demos" className="hover:text-fg">Demos</a>
              </li>
              <li className="hidden sm:block">
                <a href="#templates" className="hover:text-fg">Templates</a>
              </li>
              <li className="hidden md:block">
                <a href="#features" className="hover:text-fg">Features</a>
              </li>
              <li>
                <a href="#demos" className="inline-flex h-9 items-center rounded-btn bg-fg px-4 font-medium text-bg hover:opacity-90">
                  View demos
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section aria-labelledby="hero-title" className="container-site pt-16 pb-20 sm:pt-24">
          <p className="inline-flex items-center gap-2 rounded-btn border border-line px-3 py-1 text-sm text-muted">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            Next.js · TypeScript · Tailwind CSS
          </p>
          <h1 id="hero-title" className="mt-7 max-w-4xl text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.045em] sm:text-6xl lg:text-[4.6rem]">
            Build your next small-business website in <span className="text-muted">hours, not weeks.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            A configuration-driven website system for freelancers and agencies. Five premium templates, ten business types,
            WhatsApp and SEO built in — change the config, add your client&apos;s photos, deploy.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#demos" className="inline-flex h-12 items-center justify-center rounded-btn bg-fg px-6 font-semibold text-bg hover:opacity-90">
              Explore 50 live demos
            </a>
            <a href="#templates" className="inline-flex h-12 items-center justify-center rounded-btn border border-line px-6 font-semibold hover:border-fg/40">
              Compare templates
            </a>
          </div>

          <div className="mt-16 grid grid-cols-6 gap-3 sm:gap-4">
            {["salon", "restaurant", "shortlet"].map((slug, i) => (
              <Link
                key={slug}
                aria-label={`View the ${slug} demo website`}
                href={`/demo/${slug === "restaurant" ? "restaurant/modern" : slug === "salon" ? "salon/luxury" : "shortlet/minimal"}`}
                className={
                  i === 1
                    ? "col-span-6 sm:col-span-3 sm:row-span-2"
                    : "col-span-3 sm:col-span-3"
                }
              >
                <div className={`relative overflow-hidden rounded-media bg-surface ${i === 1 ? "aspect-[4/3] sm:aspect-auto sm:h-full" : "aspect-[4/3] sm:aspect-[16/8]"}`}>
                  <Image src={`/demo/${slug}/hero.jpg`} alt="" fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" priority={i === 1} />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Demos */}
        <section id="demos" aria-labelledby="demos-title" className="border-t border-line bg-surface py-20 sm:py-28">
          <div className="container-site">
            <div className="grid gap-6 lg:grid-cols-12">
              <p className="text-sm text-muted lg:col-span-3">10 business examples</p>
              <div className="lg:col-span-9">
                <h2 id="demos-title" className="max-w-3xl text-3xl leading-[1.1] font-semibold tracking-[-0.035em] sm:text-5xl">
                  Pick a business, then try it in every template.
                </h2>
                <p className="mt-5 max-w-2xl text-muted">
                  Each example is a complete website with inner pages. All names, reviews, prices and figures are placeholder content
                  for demonstration only.
                </p>
              </div>
            </div>

            <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {demoList.map((demo) => (
                <li key={demo.slug} className="flex flex-col overflow-hidden rounded-media border border-line bg-bg">
                  <Link href={`/demo/${demo.slug}/${demo.recommendedTemplate}`} className="group block">
                    <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                      <Image
                        src={demo.content.hero.image.src}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="px-5 pt-5">
                      <p className="text-xs font-medium tracking-wide text-muted uppercase">{demo.label}</p>
                      <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em] group-hover:underline group-hover:underline-offset-4">
                        {demo.business.name}
                      </h3>
                      <p className="mt-1 text-sm text-muted">{demo.business.tagline}</p>
                    </div>
                  </Link>
                  <div className="mt-auto px-5 pt-4 pb-5">
                    <p className="mb-2 text-xs text-muted">View in template:</p>
                    <ul className="flex flex-wrap gap-1.5">
                      {templateList.map((template) => (
                        <li key={template.id}>
                          <Link
                            href={`/demo/${demo.slug}/${template.id}`}
                            className={`inline-flex h-8 items-center rounded-btn border px-3 text-[0.8rem] font-medium transition-colors ${
                              template.id === demo.recommendedTemplate ? "border-fg bg-fg text-bg" : "border-line hover:border-fg/50"
                            }`}
                          >
                            {template.name.replace(" Business", "")}
                            <span className="sr-only"> — {demo.business.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Templates */}
        <section id="templates" aria-labelledby="templates-title" className="py-20 sm:py-28">
          <div className="container-site">
            <div className="grid gap-6 lg:grid-cols-12">
              <p className="text-sm text-muted lg:col-span-3">5 templates</p>
              <div className="lg:col-span-9">
                <h2 id="templates-title" className="max-w-3xl text-3xl leading-[1.1] font-semibold tracking-[-0.035em] sm:text-5xl">
                  Five distinct personalities. Same content.
                </h2>
                <p className="mt-5 max-w-2xl text-muted">
                  Switch templates with one line in <code className="rounded bg-surface px-1.5 py-0.5 text-[0.9em]">config/site.ts</code>. Every
                  section adapts its layout, typography and rhythm.
                </p>
              </div>
            </div>
            <ol className="mt-14 space-y-5">
              {templateList.map((template, index) => (
                <li key={template.id} className="grid gap-6 rounded-media border border-line p-4 sm:p-5 lg:grid-cols-12 lg:items-center lg:gap-10">
                  <Link href={`/demo/${previewBusiness[template.id]}/${template.id}`} className="group block lg:col-span-7" tabIndex={-1} aria-hidden="true">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-card border border-line bg-surface">
                      <Image
                        src={`/showcase/${template.id}.jpg`}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 55vw, 100vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  </Link>
                  <div className="lg:col-span-5">
                    <p className="text-sm text-muted tabular-nums">Template {String(index + 1).padStart(2, "0")}</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-[-0.025em]">{template.name}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{template.description}</p>
                    <p className="mt-4 text-sm">
                      <span className="text-muted">Great for: </span>
                      {template.bestFor.join(", ")}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {demoList.slice(0, 4).map((demo) => (
                        <Link
                          key={demo.slug}
                          href={`/demo/${demo.slug}/${template.id}`}
                          className="inline-flex h-9 items-center rounded-btn border border-line px-3.5 text-sm hover:border-fg/50"
                        >
                          {demo.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Features */}
        <section id="features" aria-labelledby="features-title" data-tone="dark" className="bg-ink py-20 text-ink-fg sm:py-28">
          <div className="container-site">
            <h2 id="features-title" className="max-w-3xl text-3xl leading-[1.1] font-semibold tracking-[-0.035em] sm:text-5xl">
              Everything a real client project needs. Nothing it doesn&apos;t.
            </h2>
            <ul className="mt-14 grid gap-px overflow-hidden rounded-media border border-ink-fg/10 bg-ink-fg/10 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <li key={feature.title} className="bg-ink p-7">
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-fg/65">{feature.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How it works */}
        <section aria-labelledby="steps-title" className="py-20 sm:py-28">
          <div className="container-site">
            <h2 id="steps-title" className="max-w-3xl text-3xl leading-[1.1] font-semibold tracking-[-0.035em] sm:text-5xl">
              From download to deployed, in six steps.
            </h2>
            <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {steps.map(([title, code], index) => (
                <li key={title} className="rounded-media border border-line p-6">
                  <p className="text-sm text-muted tabular-nums">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                  <code className="mt-4 block overflow-x-auto rounded-card bg-surface px-3 py-2.5 text-[0.85rem] whitespace-nowrap">{code}</code>
                </li>
              ))}
            </ol>
            <p className="mt-10 max-w-2xl text-muted">
              Full guides are included: README, QUICKSTART, CUSTOMIZATION, DEPLOYMENT, FAQ and a client content checklist you can send
              to your clients.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="container-site flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Business Website Factory by Sutauruki</p>
          <p>Demo content is fictional and for illustration only.</p>
        </div>
      </footer>
    </div>
  );
}
