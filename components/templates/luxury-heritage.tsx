/**
 * Template 5 · Luxury — Heritage version.
 * Ivory and bronze: the menu hangs from the top edge in a bronze tab, the
 * hero is a framed photo card, a floral band runs under it, and the footer
 * closes with a bronze bar.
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
import { OrnamentBand } from "@/components/ui/ornament";
import { RichTitle } from "@/components/ui/rich-title";
import { SmartLink } from "@/components/ui/smart-link";
import { ctaHref } from "@/lib/links";
import type { ResolvedSite } from "@/lib/resolve-site";
import { currentYear, getNavData } from "./nav-data";

const bronze = "bg-[linear-gradient(180deg,color-mix(in_srgb,var(--brand-accent)_70%,white),var(--brand-accent))] text-accent-fg";

export function HeritageHeader({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  return (
    <div className="relative z-30">
      <AnnouncementBar site={site} />
      <header className="bg-bg text-fg">
        <div className="container-site flex h-16 items-center justify-between gap-6 lg:grid lg:h-[4.5rem] lg:grid-cols-[1fr_auto_1fr]">
          <Wordmark site={site} />
          <nav aria-label="Main" className="hidden self-start lg:block">
            <ul className={`flex items-center gap-8 rounded-b-[2rem] px-12 pt-3 pb-3.5 text-[0.85rem] shadow-[0_10px_24px_-14px_var(--brand-accent)] ${bronze}`}>
              {nav.items.map((item) => (
                <li key={item.label}>
                  <NavLink href={item.href} className="opacity-90 transition-opacity hover:opacity-100 aria-[current=page]:underline aria-[current=page]:underline-offset-4">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center justify-end gap-3">
            {nav.cta ? (
              <SmartLink href={nav.cta.href} external={nav.cta.external} className={buttonClass("luxury", "primary", "light", "h-9 px-5 text-[0.8rem] max-sm:hidden", "heritage")}>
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

export function HeritageHero({ site }: { site: ResolvedSite }) {
  const hero = site.content.hero;
  const secondary = hero.secondaryCta ? ctaHref(site, hero.secondaryCta) : null;
  return (
    <>
      <section aria-labelledby="hero-title" className="px-3 pt-2 sm:px-6">
        <div
          data-tone="dark"
          className="relative isolate mx-auto flex min-h-[34rem] max-w-[96rem] items-end overflow-hidden rounded-[1.75rem] text-white ring-1 ring-black/10 sm:min-h-[40rem] lg:min-h-[44rem] lg:items-center"
        >
          <Media image={hero.image} sizes="100vw" priority className="hero-media absolute inset-0 -z-20" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#24180f]/85 via-[#24180f]/45 to-[#24180f]/25 lg:bg-gradient-to-r lg:from-[#24180f]/80 lg:via-[#24180f]/40 lg:to-transparent" />
          <div className="hero-enter w-full px-6 pt-24 pb-10 sm:px-12 lg:px-20 lg:py-24">
            {hero.eyebrow ? <p className="text-xs tracking-[0.26em] text-white/80 uppercase">{hero.eyebrow}</p> : null}
            <h1 id="hero-title" className="mt-4 max-w-2xl font-display text-[2.6rem] leading-[1.08] sm:text-6xl lg:text-[4.4rem] [&_em]:!text-[#f1d9b5]">
              <RichTitle text={hero.title} template="luxury" tone="dark" />
            </h1>
            <p className="mt-5 max-w-lg leading-relaxed text-white/85 sm:text-lg">{hero.subtitle}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaButton site={site} cta={hero.primaryCta} />
              {hero.secondaryCta && secondary ? (
                <SmartLink
                  href={secondary.href}
                  external={secondary.external}
                  className="inline-flex h-11 items-center justify-center rounded-btn border border-white/50 px-7 text-[0.9rem] text-white transition-colors hover:bg-white/10"
                >
                  {hero.secondaryCta.label}
                </SmartLink>
              ) : null}
            </div>
            {hero.highlights?.length ? (
              <ul className="mt-10 flex flex-wrap gap-2 lg:absolute lg:right-8 lg:bottom-8 lg:mt-0 lg:justify-end">
                {hero.highlights.map((item) => (
                  <li key={item} className="rounded-btn bg-white/90 px-4 py-2 text-[0.8rem] text-[#3b2a1d] shadow-sm">
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </section>
      <OrnamentBand className="mt-2" />
    </>
  );
}

export function HeritageFooter({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  const { business } = site;
  const heading = "mb-5 font-display text-lg";
  return (
    <footer className="bg-bg text-fg">
      <div className="container-site grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Wordmark site={site} />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{business.description}</p>
          <SocialLinks site={site} className="mt-5 -ml-2.5 text-accent" />
        </div>
        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className={heading}>Explore</h2>
          <ul className="space-y-3 text-sm text-muted">
            {nav.items.map((item) => (
              <li key={item.label}>
                <SmartLink href={item.href} className="hover:text-fg">
                  {item.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lg:col-span-3">
          <h2 className={heading}>Get in touch</h2>
          <ContactList site={site} icons={false} className="space-y-3 text-sm text-muted" />
        </div>
        <div className="lg:col-span-3">
          <h2 className={heading}>Hours</h2>
          <OpeningHoursList hours={business.openingHours} className="text-muted" />
        </div>
      </div>
      <div className={bronze}>
        <p className="container-site py-5 text-center text-[0.8rem]">
          © {currentYear} {business.name}. All rights reserved.
          {business.legalLine ? ` · ${business.legalLine}` : ""}
        </p>
      </div>
    </footer>
  );
}
