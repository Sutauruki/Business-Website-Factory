/**
 * Product showcase — the home page while `demoMode` is true.
 *
 * This is the sales/demo page for Business Website Factory itself. It has its
 * own fixed brand and never appears on a client website. Delete this file and
 * /components/demo when you no longer need the demo.
 *
 * Sellers: add your store links to PURCHASE_LINKS to show "Buy" buttons.
 */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { templateList, templateSlug, templateVariants } from "@/config/templates";
import { demoList } from "@/data/demos";
import { fonts } from "@/lib/fonts";
import { BrowserFrame, PhoneFrame } from "./device-frames";
import { TemplateExplorer, type ExplorerTemplate } from "./template-explorer";

/** Optional store links. Leave empty to hide the buy buttons. */
const PURCHASE_LINKS: { label: string; href: string }[] = [
  // { label: "Buy on Selar", href: "https://selar.com/your-product" },
  // { label: "Buy on Lemon Squeezy", href: "https://yourstore.lemonsqueezy.com/checkout/…" },
];

export const showcaseMetadata: Metadata = {
  title: "Business Website Factory — Small-business websites, shipped in hours",
  description:
    `A configuration-driven Next.js system with 6 premium templates, extra template versions and ${demoList.length} business examples. WhatsApp or Paystack checkout, SEO and mobile-first design built in.`,
  openGraph: {
    title: "Business Website Factory by Sutauruki",
    description: `6 templates × ${demoList.length} business types. Change the config, ship the site.`,
    images: [{ url: "/showcase/luxury.jpg", width: 1280, height: 800 }],
  },
};

// The showcase's own brand, independent of the client theme.
const showcaseTheme = `:root{--brand-primary:#141416;--brand-primary-fg:#ffffff;--brand-accent:#e2b04a;--brand-accent-fg:#141416;--brand-bg:#f5f3ee;--brand-surface:#ebe8e1;--brand-fg:#141416;--brand-muted:#57564f;--brand-border:#dcd8ce;--brand-ink:#0c0d0f;--brand-ink-fg:#f5f3ee;--site-font-display:var(--font-geist);--site-font-body:var(--font-inter);--site-radius-sm:6px;--site-radius-md:14px;--site-radius-lg:22px;--site-radius-pill:999px;}`;

/** Business used for each template's preview images in /public/showcase. */
const previewBusiness: Record<string, string> = {
  modern: "restaurant",
  editorial: "fashion",
  minimal: "realEstate",
  bold: "logistics",
  luxury: "salon",
  worship: "church",
};

/** Home page plus enabled inner pages, for every business × template version. */
const demoPageCount = demoList.reduce((sum, demo) => sum + 1 + Object.values(demo.pages).filter(Boolean).length, 0) * templateVariants.length;

const stats = [
  { value: String(templateVariants.length), label: "Templates & versions" },
  { value: String(demoList.length), label: "Business examples" },
  { value: "17", label: "Configurable sections" },
  { value: String(demoPageCount), label: "Pre-rendered demo pages" },
  { value: "0", label: "Paid services required" },
];

const steps = [
  { title: "Pick a template", text: `Browse the ${demoList.length * templateVariants.length} demos with your client and choose the look.`, code: 'templateVersion: "noir"' },
  { title: "Fill in the config", text: "Name, contacts, services, FAQs — typed files with autocomplete.", code: "config/business.ts" },
  { title: "Add photos & colours", text: "Drop images into /public/images and set two brand colours.", code: 'primary: "#2f4a3e"' },
  { title: "Deploy", text: "Push to GitHub and deploy on Vercel or Netlify in minutes.", code: "pnpm check && git push" },
];

const included = [
  "6 complete templates with unique headers, heroes and footers",
  "17 sections that adapt to every template",
  "Optional About, Services, Gallery and Contact pages",
  "WhatsApp buttons with pre-filled messages",
  "Contact form that works without a backend",
  "SEO metadata, sitemap, robots.txt and structured data",
  "Accessible mobile menu, FAQ and forms",
  `${demoList.length} complete business examples to start from`,
  "Template versions: Modern Bento & Studio, Editorial Gazette & Folio, Luxury Noir, Heritage & Atelier",
  "WhatsApp-first ordering, or a Paystack checkout with emailed orders",
  "Detailed docs and a client content checklist",
  "Commercial licence for unlimited client projects",
];

const faqs = [
  {
    q: "Do I need to be a Next.js expert?",
    a: "No. Everyday changes happen in typed config files that read like a form. If you can edit a JavaScript object, you can build a client site.",
  },
  {
    q: "Can I use it for many clients?",
    a: "Yes. The licence covers unlimited websites for yourself and your clients. You just can't resell the template itself.",
  },
  {
    q: "Is there a monthly fee or a database?",
    a: "No. There's no CMS, database or paid API. Sites are static, fast and can be hosted for free on Vercel or Netlify.",
  },
  {
    q: "Does it work for businesses not in the examples?",
    a: "Yes. The ten examples are starting points. Any template works for any business — clinics, gyms, consultancies, photographers.",
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="m4.5 10.5 3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Eyebrow({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`flex items-center gap-2 text-sm font-medium ${dark ? "text-ink-fg/75" : "text-muted"}`}>
      <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
      {children}
    </p>
  );
}

/** A few lines of config, syntax-highlighted by hand (no library needed). */
function ConfigSnippet() {
  const k = "text-[#9cdcfe]";
  const s = "text-[#e6c07b]";
  const c = "text-white/60";
  const p = "text-white/70";
  return (
    <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-5 font-mono text-[0.78rem] leading-[1.75] sm:text-[0.82rem]">
      <code>
        <span className={c}>{"// config/business.ts"}</span>
        {"\n"}
        <span className="text-[#c586c0]">export const</span> <span className={k}>business</span> <span className={p}>= {"{"}</span>
        {"\n  "}
        <span className={k}>name</span>
        <span className={p}>: </span>
        <span className={s}>&quot;Ember &amp; Yam&quot;</span>
        <span className={p}>,</span>
        {"\n  "}
        <span className={k}>category</span>
        <span className={p}>: </span>
        <span className={s}>&quot;restaurant&quot;</span>
        <span className={p}>,</span>
        {"\n  "}
        <span className={k}>whatsapp</span>
        <span className={p}>: {"{"}</span>
        {"\n    "}
        <span className={k}>number</span>
        <span className={p}>: </span>
        <span className={s}>&quot;0803 123 4567&quot;</span>
        <span className={p}>,</span>
        {"\n    "}
        <span className={k}>defaultMessage</span>
        <span className={p}>: </span>
        <span className={s}>&quot;Hello, I&apos;d like to order.&quot;</span>
        <span className={p}>,</span>
        {"\n  "}
        <span className={p}>{"},"}</span>
        {"\n"}
        <span className={p}>{"};"}</span>
      </code>
    </pre>
  );
}

export function Showcase() {
  const explorerTemplates: ExplorerTemplate[] = templateList.map((template) => {
    const slug = previewBusiness[template.id] ?? "restaurant";
    const demo = demoList.find((d) => d.slug === slug);
    return {
      id: template.id,
      name: template.name,
      description: template.description,
      bestFor: template.bestFor,
      fonts: `${fonts[template.fonts.display].label} + ${fonts[template.fonts.body].label}`,
      demoHref: `/demo/${slug}/${template.id}`,
      demoLabel: demo?.label.toLowerCase() ?? "live",
      alsoTry: demoList
        .filter((d) => d.slug !== slug)
        .slice(0, 4)
        .map((d) => ({ label: d.label, href: `/demo/${d.slug}/${template.id}` })),
    };
  });

  return (
    <div className="min-h-screen bg-bg text-fg">
      <style dangerouslySetInnerHTML={{ __html: showcaseTheme }} />
      <a href="#main" className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-md bg-fg px-4 py-2.5 text-sm font-semibold text-bg focus:translate-y-0">
        Skip to content
      </a>

      {/* ───────────── Hero (dark) ───────────── */}
      <div data-tone="dark" className="relative isolate overflow-hidden bg-ink text-ink-fg">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-[0.35] [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
        />
        <div aria-hidden="true" className="absolute top-[-20%] left-1/2 -z-10 h-[38rem] w-[60rem] -translate-x-1/2 rounded-full bg-[#e2b04a]/[0.07] blur-3xl" />

        <header className="relative z-20">
          <div className="container-site flex h-[4.5rem] items-center justify-between gap-6">
            <Link href="/" className="flex items-center gap-2.5 font-display text-[1.02rem] font-semibold tracking-[-0.02em]">
              <span aria-hidden="true" className="inline-flex size-8 items-center justify-center rounded-lg bg-ink-fg text-[0.72rem] font-black text-ink">
                BW
              </span>
              <span className="whitespace-nowrap">
                <span className="sm:hidden">Website Factory</span>
                <span className="hidden sm:inline">Business Website Factory</span>
                <span className="ml-2 hidden font-normal text-ink-fg/50 md:inline">by Sutauruki</span>
              </span>
            </Link>
            <nav aria-label="Main">
              <ul className="flex items-center gap-7 text-sm text-ink-fg/70">
                <li className="hidden md:block">
                  <a href="#templates" className="hover:text-ink-fg">Templates</a>
                </li>
                <li className="hidden md:block">
                  <a href="#demos" className="hover:text-ink-fg">Demos</a>
                </li>
                <li className="hidden md:block">
                  <a href="#features" className="hover:text-ink-fg">Features</a>
                </li>
                <li className="hidden lg:block">
                  <a href="#faq" className="hover:text-ink-fg">FAQ</a>
                </li>
                <li>
                  <a
                    href={PURCHASE_LINKS[0]?.href ?? "#demos"}
                    className="inline-flex h-9 items-center rounded-full bg-ink-fg px-4 font-medium whitespace-nowrap text-ink transition-opacity hover:opacity-90"
                  >
                    {PURCHASE_LINKS.length ? "Get the template" : "View demos"}
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </header>

        <main id="main">
          <section aria-labelledby="hero-title" className="container-site pt-14 text-center sm:pt-20">
            <div className="hero-enter">
              <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[0.8rem] text-ink-fg/80">
                <span className="rounded-full bg-accent px-2 py-0.5 text-[0.68rem] font-semibold text-accent-fg">v1.0</span>
                6 templates · {demoList.length} industries · WhatsApp or Paystack
              </p>
              <h1
                id="hero-title"
                className="mx-auto mt-8 max-w-5xl text-[2.7rem] leading-[1] font-semibold tracking-[-0.05em] sm:text-7xl lg:text-[5.6rem]"
              >
                Small-business websites,{" "}
                <span className="bg-gradient-to-b from-[#f5e2b4] to-[#d9a441] bg-clip-text text-transparent">shipped in hours.</span>
              </h1>
              <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-ink-fg/70 sm:text-xl">
                A premium Next.js website system for freelancers and agencies. Pick a template, fill in one config file, add
                your client&apos;s photos and deploy — restaurants, salons, schools, shortlets and more.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a href="#templates" className="inline-flex h-12 items-center gap-2 rounded-full bg-ink-fg px-7 font-semibold text-ink transition-opacity hover:opacity-90">
                  Explore the templates <ArrowIcon />
                </a>
                <Link
                  href="/demo/restaurant/modern"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-7 font-semibold text-ink-fg transition-colors hover:border-white/40"
                >
                  Open a live demo
                </Link>
              </div>
              <p className="mt-6 text-[0.8rem] text-ink-fg/55">Next.js 16 · React 19 · TypeScript · Tailwind CSS 4</p>
            </div>

            {/* Device composition */}
            <div className="hero-media relative mx-auto mt-16 max-w-6xl pb-6 sm:mt-20">
              <BrowserFrame
                src="/showcase/editorial.jpg"
                alt=""
                className="absolute top-[9%] left-0 hidden w-[44%] -rotate-3 opacity-60 md:block"
                sizes="30vw"
              />
              <BrowserFrame
                src="/showcase/bold.jpg"
                alt=""
                className="absolute top-[9%] right-0 hidden w-[44%] rotate-3 opacity-60 md:block"
                sizes="30vw"
              />
              <div className="relative z-10 mx-auto md:w-[74%]">
                <BrowserFrame src="/showcase/luxury.jpg" alt="Luxury template shown for a salon" url="crownandcomb.ng" priority sizes="(min-width: 768px) 70vw, 100vw" />
                <PhoneFrame
                  src="/showcase/modern-mobile.jpg"
                  alt="Modern template on a phone"
                  className="absolute -right-2 -bottom-6 w-[24%] sm:-right-10 md:-right-16 md:w-[22%]"
                  priority
                />
                <PhoneFrame
                  src="/showcase/minimal-mobile.jpg"
                  alt="Minimal template on a phone"
                  className="absolute -bottom-10 -left-16 hidden w-[19%] md:block"
                />
              </div>
            </div>
          </section>

          {/* Stats */}
          <section aria-label="At a glance" className="relative z-10 border-t border-white/10">
            <dl className="container-site grid grid-cols-2 gap-y-8 py-12 sm:grid-cols-3 lg:grid-cols-5 lg:py-14 [&>div:last-child]:col-span-2 sm:[&>div:last-child]:col-span-1">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse gap-1.5 text-center">
                  <dt className="text-sm text-ink-fg/60">{stat.label}</dt>
                  <dd className="font-display text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </main>
      </div>

      {/* ───────────── Template explorer ───────────── */}
      <section id="templates" aria-labelledby="templates-title" className="py-24 sm:py-32" data-reveal>
        <div className="container-site">
          <div className="max-w-3xl">
            <Eyebrow>Six templates</Eyebrow>
            <h2 id="templates-title" className="mt-5 text-[2.3rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-6xl">
              Same content. Six genuinely different personalities.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              Each template has its own navigation, hero, typography, rhythm and section layouts — not the same page in new colours.
              Switch with one line in <code className="rounded-md bg-surface px-1.5 py-0.5 text-[0.9em]">config/site.ts</code>.
            </p>
          </div>
          <div className="mt-12">
            <TemplateExplorer templates={explorerTemplates} />
          </div>
        </div>
      </section>

      {/* ───────────── Demos ───────────── */}
      <section id="demos" aria-labelledby="demos-title" className="border-t border-line bg-surface py-24 sm:py-32" data-reveal>
        <div className="container-site">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <Eyebrow>
                {demoList.length} industries · {demoList.length * templateVariants.length} live demos
              </Eyebrow>
              <h2 id="demos-title" className="mt-5 text-[2.3rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-6xl">
                Start from a business that already looks finished.
              </h2>
            </div>
            <p className="max-w-sm text-muted">
              Every example is a complete website with inner pages. Names, reviews, prices and figures are fictional placeholders.
            </p>
          </div>

          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-flow-dense lg:grid-cols-3 lg:[&>li:nth-child(1)]:col-span-2 lg:[&>li:nth-child(7)]:col-span-2">
            {demoList.map((demo) => (
              <li key={demo.slug} className="group flex flex-col overflow-hidden rounded-[1.4rem] border border-line bg-bg transition-shadow hover:shadow-[0_24px_50px_-30px_rgba(0,0,0,0.35)]">
                <Link href={`/demo/${demo.slug}/${templateSlug(demo.recommendedTemplate, demo.recommendedVersion)}`} className="flex flex-1 flex-col">
                  {/* Grows to fill rows stretched by the wide cards instead of leaving a gap. */}
                  <div className="relative aspect-[16/10] flex-1 overflow-hidden bg-surface">
                    <Image
                      src={demo.content.hero.image.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-bg/90 px-3 py-1 text-xs font-medium backdrop-blur">{demo.label}</span>
                  </div>
                  <div className="px-6 pt-5">
                    <h3 className="text-xl font-semibold tracking-[-0.02em]">{demo.business.name}</h3>
                    <p className="mt-1 text-sm text-muted">{demo.business.tagline}</p>
                  </div>
                </Link>
                <div className="px-6 pt-5 pb-6">
                  <ul className="flex flex-wrap gap-1.5" aria-label={`${demo.business.name} in each template`}>
                    {templateList.map((template) => (
                      <li key={template.id}>
                        <Link
                          href={`/demo/${demo.slug}/${template.id === demo.recommendedTemplate ? templateSlug(template.id, demo.recommendedVersion) : template.id}`}
                          className={`inline-flex h-8 items-center rounded-full border px-3 text-[0.78rem] font-medium transition-colors ${
                            template.id === demo.recommendedTemplate ? "border-fg bg-fg text-bg" : "border-line hover:border-fg/50"
                          }`}
                        >
                          {template.name.replace(" Business", "")}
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

      {/* ───────────── Features (bento, dark) ───────────── */}
      <section id="features" aria-labelledby="features-title" data-tone="dark" className="bg-ink py-24 text-ink-fg sm:py-32" data-reveal>
        <div className="container-site">
          <div className="max-w-3xl">
            <Eyebrow dark>Built for real client work</Eyebrow>
            <h2 id="features-title" className="mt-5 text-[2.3rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-6xl">
              Everything a small-business site needs. Nothing it doesn&apos;t.
            </h2>
          </div>

          <div className="mt-14 grid gap-4 lg:grid-cols-6 [&>*]:min-w-0">
            <article className="flex flex-col justify-between gap-8 rounded-[1.4rem] border border-white/10 bg-white/[0.03] p-7 lg:col-span-4 lg:row-span-2">
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.02em]">Edit one file. Ship a website.</h3>
                <p className="mt-3 max-w-lg text-ink-fg/65">
                  Business details, content, colours, fonts, sections and SEO live in typed config files with autocomplete and inline
                  docs. Mistakes are caught before you deploy.
                </p>
              </div>
              <ConfigSnippet />
            </article>

            <article className="rounded-[1.4rem] border border-white/10 bg-white/[0.03] p-7 lg:col-span-2">
              <h3 className="text-xl font-semibold">WhatsApp-first</h3>
              <p className="mt-2 text-sm text-ink-fg/65">Any number format becomes a correct link, with a pre-filled message per button.</p>
              <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#0b141a]">
                <div className="flex items-center gap-2 bg-[#202c33] px-3 py-2 text-[0.75rem]">
                  <span aria-hidden="true" className="size-6 rounded-full bg-[#25D366]/80" />
                  <span className="font-medium">Ember &amp; Yam</span>
                </div>
                <div className="px-3 py-4">
                  <p className="ml-auto w-fit max-w-[85%] rounded-lg rounded-tr-none bg-[#005c4b] px-3 py-2 text-[0.8rem]">
                    Hello, I&apos;d like to order the Smoky party jollof (₦6,500).
                    <span className="mt-1 block text-right text-[0.68rem] text-white/85">12:04 ✓✓</span>
                  </p>
                </div>
              </div>
            </article>

            <article className="rounded-[1.4rem] border border-white/10 bg-white/[0.03] p-7 lg:col-span-2">
              <h3 className="text-xl font-semibold">SEO handled</h3>
              <p className="mt-2 text-sm text-ink-fg/65">Metadata, Open Graph, sitemap, robots.txt and LocalBusiness structured data.</p>
              <div className="mt-6 rounded-xl bg-white p-4 text-left text-[#202124]">
                <p className="text-[0.72rem] text-[#4d5156]">emberandyam.ng › menu</p>
                <p className="mt-1 text-[0.95rem] leading-snug text-[#1a0dab]">Ember &amp; Yam — Home-style Nigerian kitchen in Lekki</p>
                <p className="mt-1 text-[0.75rem] leading-snug text-[#4d5156]">Smoky jollof, grills and soups. Dine in, pick up or order on WhatsApp…</p>
              </div>
            </article>

            {[
              { t: "Mobile-first", d: "Designed from 360px phones up — not a shrunk desktop. Sticky call bar on the Bold template." },
              { t: "Accessible", d: "Semantic HTML, keyboard menus, visible focus, labelled forms. Demos checked with axe-core (WCAG 2 AA)." },
              { t: "Fast & free to host", d: "Static pages, AVIF/WebP images, self-hosted fonts and almost no JavaScript. Deploy free on Vercel." },
            ].map((item) => (
              <article key={item.t} className="rounded-[1.4rem] border border-white/10 bg-white/[0.03] p-7 lg:col-span-2">
                <span aria-hidden="true" className="inline-flex size-9 items-center justify-center rounded-full bg-accent text-accent-fg">
                  <CheckIcon />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{item.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-fg/65">{item.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── How it works ───────────── */}
      <section aria-labelledby="steps-title" className="py-24 sm:py-32" data-reveal>
        <div className="container-site">
          <div className="max-w-3xl">
            <Eyebrow>How it works</Eyebrow>
            <h2 id="steps-title" className="mt-5 text-[2.3rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-6xl">
              From brief to live site in an afternoon.
            </h2>
          </div>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[1.4rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="flex flex-col bg-bg p-7">
                <span className="font-display text-5xl font-semibold tracking-[-0.04em] text-[#9a6c0f] tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 flex-1 text-muted">{step.text}</p>
                <code className="mt-6 block overflow-x-auto rounded-lg bg-surface px-3 py-2 text-[0.8rem] whitespace-nowrap">{step.code}</code>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── What's included ───────────── */}
      <section aria-labelledby="included-title" className="border-t border-line bg-surface py-24 sm:py-32" data-reveal>
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>What&apos;s included</Eyebrow>
            <h2 id="included-title" className="mt-5 text-[2.3rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-5xl">
              A complete toolkit, not just a theme.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Clear documentation written for junior-to-intermediate developers, plus a checklist you can send to clients before you
              start, so content arrives on time.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2 text-sm">
              {["README", "QUICKSTART", "CUSTOMIZATION", "DEPLOYMENT", "FAQ", "CLIENT CHECKLIST", "LICENSE"].map((doc) => (
                <li key={doc} className="rounded-full border border-line bg-bg px-3 py-1.5 font-mono text-[0.75rem]">
                  {doc}.md
                </li>
              ))}
            </ul>
          </div>
          <ul className="grid gap-x-8 gap-y-4 self-center sm:grid-cols-2 lg:col-span-7">
            {included.map((item) => (
              <li key={item} className="flex gap-3 border-t border-line pt-4">
                <CheckIcon className="mt-0.5 size-5 shrink-0 text-fg" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section id="faq" aria-labelledby="faq-title" className="py-24 sm:py-32" data-reveal>
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>FAQ</Eyebrow>
            <h2 id="faq-title" className="mt-5 text-[2.3rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-5xl">
              Questions, answered.
            </h2>
          </div>
          <div className="lg:col-span-8">
            {faqs.map((item) => (
              <details key={item.q} data-faq className="group border-t border-line last:border-b">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-lg font-medium">
                  {item.q}
                  <span aria-hidden="true" className="text-2xl leading-none font-light transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Final CTA ───────────── */}
      <section aria-labelledby="cta-title" data-tone="dark" className="relative isolate overflow-hidden bg-ink text-ink-fg">
        <div aria-hidden="true" className="absolute bottom-[-30%] left-1/2 -z-10 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-[#e2b04a]/[0.08] blur-3xl" />
        <div className="container-site py-24 text-center sm:py-32" data-reveal>
          <div>
            <h2 id="cta-title" className="mx-auto max-w-4xl text-[2.4rem] leading-[1.02] font-semibold tracking-[-0.045em] sm:text-7xl">
              Your next client website starts here.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-ink-fg/70">
              Choose a template, fill in the config and deploy. Spend your time on the client, not the boilerplate.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {PURCHASE_LINKS.length ? (
                PURCHASE_LINKS.map((link) => (
                  <a key={link.href} href={link.href} className="inline-flex h-12 items-center gap-2 rounded-full bg-ink-fg px-7 font-semibold text-ink hover:opacity-90">
                    {link.label}
                  </a>
                ))
              ) : (
                <a href="#demos" className="inline-flex h-12 items-center gap-2 rounded-full bg-ink-fg px-7 font-semibold text-ink hover:opacity-90">
                  Browse all 60 demos <ArrowIcon />
                </a>
              )}
              <Link href="/demo/salon/luxury" className="inline-flex h-12 items-center rounded-full border border-white/15 px-7 font-semibold hover:border-white/40">
                See the Luxury template
              </Link>
            </div>
          </div>
        </div>
        <footer className="border-t border-white/10">
          <div className="container-site flex flex-col gap-3 py-8 text-sm text-ink-fg/60 sm:flex-row sm:items-center sm:justify-between">
            <p>© Business Website Factory by Sutauruki</p>
            <p>Demo businesses and content are fictional and for illustration only.</p>
          </div>
        </footer>
      </section>
    </div>
  );
}
