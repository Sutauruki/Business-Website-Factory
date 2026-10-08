/**
 * Template 5 · Luxury — Atelier version.
 * A charcoal spotlight for one hero product: thumbnails beside a large
 * product shot with callout lines, a vertical label with a gold bar, a bold
 * headline with a light second line and a solid buy button. The footer ends
 * with the brand name set huge.
 */
import { AnnouncementBar } from "@/components/shared/announcement-bar";
import { ContactList } from "@/components/shared/contact-list";
import { MobileNav } from "@/components/shared/mobile-nav";
import { NavLink } from "@/components/shared/nav-link";
import { OpeningHoursList } from "@/components/shared/opening-hours";
import { SocialLinks } from "@/components/shared/social-links";
import { Wordmark } from "@/components/shared/wordmark";
import { buttonClass, CtaButton } from "@/components/ui/button";
import { Media } from "@/components/ui/media";
import { RichTitle } from "@/components/ui/rich-title";
import { SmartLink } from "@/components/ui/smart-link";
import type { ResolvedSite } from "@/lib/resolve-site";
import { currentYear, getNavData } from "./nav-data";

export function AtelierHeader({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  return (
    <div data-tone="dark" className="relative z-30">
      <AnnouncementBar site={site} />
      <header className="bg-bg text-fg">
        <div className="container-site flex h-20 items-center justify-between gap-8 lg:h-24">
          <Wordmark site={site} onDark />
          <div className="flex items-center gap-8">
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-8">
                {nav.items.map((item) => (
                  <li key={item.label}>
                    <NavLink
                      href={item.href}
                      className="text-[0.8rem] font-medium tracking-[0.12em] text-fg/80 uppercase transition-colors hover:text-fg aria-[current=page]:text-accent"
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            {nav.cta ? (
              <SmartLink
                href={nav.cta.href}
                external={nav.cta.external}
                className={buttonClass("luxury", "secondary", "light", "h-10 px-5 text-[0.8rem] max-sm:hidden", "atelier")}
              >
                {nav.cta.label}
              </SmartLink>
            ) : null}
            <MobileNav title={site.business.name} items={nav.items} cta={nav.cta} template="luxury" triggerClassName="lg:hidden -mr-2" />
          </div>
        </div>
      </header>
    </div>
  );
}

export function AtelierHero({ site }: { site: ResolvedSite }) {
  const hero = site.content.hero;
  const candidates = [hero.image, hero.secondaryImage, ...(site.content.gallery?.images ?? [])];
  const thumbs = candidates.filter((image, i) => image && candidates.findIndex((other) => other?.src === image.src) === i).slice(0, 3) as (typeof hero.image)[];
  const [calloutA, calloutB] = hero.highlights ?? [];
  return (
    <section aria-labelledby="hero-title" data-tone="dark" className="relative isolate overflow-hidden bg-bg text-fg">
      {/* Soft overlapping circles in the corner, as in a product launch page. */}
      <div aria-hidden="true" className="absolute -right-24 -bottom-24 -z-10 size-80 rounded-full bg-fg/[0.04]" />
      <div aria-hidden="true" className="absolute -right-4 -bottom-40 -z-10 size-96 rounded-full bg-accent/[0.06]" />

      <div className="container-site grid items-center gap-10 pt-6 pb-16 lg:grid-cols-12 lg:gap-8 lg:pt-10 lg:pb-24">
        <div className="relative lg:col-span-6">
          <ul aria-hidden="true" className="absolute top-1/2 left-0 z-10 hidden -translate-y-1/2 flex-col gap-3 sm:flex">
            {thumbs.map((image, i) => (
              <li key={image.src} className={i === 0 ? "ring-1 ring-accent" : "opacity-60"}>
                <Media image={image} aspect="aspect-square" sizes="56px" decorative className="w-12 sm:w-14" />
              </li>
            ))}
          </ul>
          <div className="relative mx-auto max-w-xl sm:ml-20">
            <div aria-hidden="true" className="absolute inset-[8%] -z-10 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--brand-fg)_16%,transparent),transparent_70%)]" />
            <Media image={hero.image} aspect="aspect-[4/5]" sizes="(min-width: 1024px) 40vw, 100vw" priority className="hero-media" />
            {calloutA ? (
              <p aria-hidden="true" className="absolute right-0 bottom-[22%] hidden translate-x-[60%] items-center gap-3 text-sm font-medium tracking-[0.12em] uppercase lg:flex">
                <span className="h-px w-24 bg-accent" />
                {calloutA}
              </p>
            ) : null}
            {calloutB ? (
              <p aria-hidden="true" className="absolute bottom-0 left-1/3 hidden translate-y-full flex-col items-start gap-2 pt-1 text-sm font-medium tracking-[0.12em] uppercase lg:flex">
                <span className="h-10 w-px bg-accent" />
                {calloutB}
              </p>
            ) : null}
          </div>
        </div>

        {hero.eyebrow ? (
          <p className="flex items-center gap-4 text-sm font-semibold tracking-[0.2em] uppercase lg:col-span-1 lg:flex-col lg:gap-5 lg:justify-self-center">
            <span className="lg:[writing-mode:vertical-rl] lg:rotate-180">{hero.eyebrow}</span>
            <span aria-hidden="true" className="h-[3px] w-12 bg-accent lg:h-36 lg:w-[3px]" />
          </p>
        ) : null}

        <div className={hero.eyebrow ? "hero-enter lg:col-span-5" : "hero-enter lg:col-span-6"}>
          <h1 id="hero-title" className="font-display text-[2.8rem] leading-[1.02] font-semibold tracking-[-0.03em] sm:text-6xl lg:text-[4.6rem]">
            <RichTitle text={hero.title} template="luxury" tone="dark" />
          </h1>
          <p className="mt-8 max-w-lg text-[0.95rem] leading-[1.8] text-fg/80 lg:text-justify">{hero.subtitle}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <CtaButton site={site} cta={hero.primaryCta} />
            {hero.secondaryCta ? <CtaButton site={site} cta={hero.secondaryCta} variant="secondary" /> : null}
          </div>
          <div className="mt-14 flex items-center gap-4">
            <p className="text-xs font-medium tracking-[0.16em] text-muted uppercase">Follow us on</p>
            <SocialLinks site={site} className="gap-0" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function AtelierFooter({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  const { business } = site;
  const heading = "mb-5 flex items-center gap-3 text-[0.72rem] font-medium tracking-[0.24em] text-accent uppercase";
  return (
    <footer data-tone="dark" className="overflow-hidden bg-ink text-ink-fg">
      <div className="container-site grid gap-12 pt-20 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Wordmark site={site} onDark />
          <p className="mt-5 max-w-sm leading-relaxed text-ink-fg/70">{business.tagline}</p>
          <SocialLinks site={site} className="mt-6 -ml-2.5" />
        </div>
        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className={heading}>Explore</h2>
          <ul className="space-y-3 text-sm">
            {nav.items.map((item) => (
              <li key={item.label}>
                <SmartLink href={item.href} className="hover:text-accent">
                  {item.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lg:col-span-3">
          <h2 className={heading}>Visit</h2>
          <ContactList site={site} icons={false} className="space-y-3 text-sm text-ink-fg/80" />
        </div>
        <div className="lg:col-span-3">
          <h2 className={heading}>Hours</h2>
          <OpeningHoursList hours={business.openingHours} className="text-ink-fg/80" />
        </div>
      </div>
      <p aria-hidden="true" className="mt-16 text-center font-display text-[18vw] leading-[0.8] font-bold tracking-[-0.05em] whitespace-nowrap text-ink-fg/[0.06] uppercase lg:text-[13vw]">
        {business.name.split(" ")[0]}
      </p>
      <div className="border-t border-ink-fg/10">
        <p className="container-site py-6 text-xs text-ink-fg/60">
          © {currentYear} {business.name}
          {business.legalLine ? ` · ${business.legalLine}` : ""}
        </p>
      </div>
    </footer>
  );
}
