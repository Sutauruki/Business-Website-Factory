/**
 * Template 5 — Luxury.
 * Transparent header over a full-screen image, refined serif typography,
 * centred dark footer.
 */
import { AnnouncementBar } from "@/components/shared/announcement-bar";
import { ContactList } from "@/components/shared/contact-list";
import { MobileNav } from "@/components/shared/mobile-nav";
import { NavLink } from "@/components/shared/nav-link";
import { OpeningHoursList } from "@/components/shared/opening-hours";
import { SocialLinks } from "@/components/shared/social-links";
import { Wordmark } from "@/components/shared/wordmark";
import { CtaButton } from "@/components/ui/button";
import { Media } from "@/components/ui/media";
import { RichTitle } from "@/components/ui/rich-title";
import { SmartLink } from "@/components/ui/smart-link";
import type { ResolvedSite } from "@/lib/resolve-site";
import { currentYear, getNavData } from "./nav-data";

const navLink = "text-[0.7rem] tracking-[0.28em] uppercase text-ink-fg/85 transition-colors hover:text-ink-fg";

export function LuxuryHeader({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  const half = Math.ceil(nav.items.length / 2);
  const left = nav.items.slice(0, half);
  const right = nav.items.slice(half);
  return (
    <div className="absolute inset-x-0 top-0 z-30" data-tone="dark">
      <AnnouncementBar site={site} />
      <header className="border-b border-ink-fg/15 text-ink-fg">
        <div className="container-site flex h-20 items-center justify-between lg:grid lg:h-24 lg:grid-cols-[1fr_auto_1fr]">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {left.map((item) => (
                <li key={item.label}>
                  <NavLink href={item.href} className={`${navLink} aria-[current=page]:text-accent`}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <Wordmark site={site} onDark />
          <div className="flex items-center justify-end gap-8">
            <ul className="hidden items-center gap-8 lg:flex">
              {right.map((item) => (
                <li key={item.label}>
                  <NavLink href={item.href} className={`${navLink} aria-[current=page]:text-accent`}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <MobileNav title={site.business.name} items={nav.items} cta={nav.cta} template="luxury" triggerClassName="lg:hidden -mr-2" />
          </div>
        </div>
      </header>
    </div>
  );
}

export function LuxuryHero({ site }: { site: ResolvedSite }) {
  const hero = site.content.hero;
  return (
    <section aria-labelledby="hero-title" data-tone="dark" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-ink-fg">
      <Media image={hero.image} sizes="100vw" priority className="hero-media absolute inset-0 -z-20" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-black/45 to-black/80" />
      <div className="hero-enter container-site pt-40 pb-14 text-center sm:pb-20">
        {hero.eyebrow ? (
          <p className="flex items-center justify-center gap-4 text-[0.7rem] tracking-[0.34em] text-white/85 uppercase">
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
            {hero.eyebrow}
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
          </p>
        ) : null}
        <h1 id="hero-title" className="mx-auto mt-8 max-w-5xl font-display text-[3.1rem] leading-[0.98] font-light text-white sm:text-7xl lg:text-[6.6rem]">
          <RichTitle text={hero.title} template="luxury" tone="dark" />
        </h1>
        <p className="mx-auto mt-7 max-w-xl text-base leading-[1.9] font-light text-white/85 sm:text-lg">{hero.subtitle}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <CtaButton site={site} cta={hero.primaryCta} tone="dark" />
          {hero.secondaryCta ? <CtaButton site={site} cta={hero.secondaryCta} variant="secondary" tone="dark" /> : null}
        </div>
        {hero.highlights?.length ? (
          <ul className="mt-16 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[0.68rem] tracking-[0.28em] text-white/75 uppercase">
            {hero.highlights.map((item, i) => (
              <li key={item} className="flex items-center gap-6">
                {i > 0 ? <span aria-hidden="true" className="size-1 rounded-full bg-accent" /> : null}
                {item}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

export function LuxuryFooter({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  const { business } = site;
  return (
    <footer data-tone="dark" className="border-t border-ink-fg/10 bg-ink text-ink-fg">
      <div className="container-site py-20 text-center">
        <Wordmark site={site} onDark />
        <p className="mx-auto mt-5 max-w-md font-display text-xl font-light text-ink-fg/75 italic">{business.tagline}</p>
        <nav aria-label="Footer" className="mt-12">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {nav.items.map((item) => (
              <li key={item.label}>
                <SmartLink href={item.href} className={navLink}>
                  {item.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mx-auto mt-14 grid max-w-3xl gap-10 border-t border-ink-fg/10 pt-12 text-sm font-light text-ink-fg/75 sm:grid-cols-2">
          <ContactList site={site} icons={false} className="space-y-2 [&_li]:justify-center" />
          <OpeningHoursList hours={business.openingHours} className="mx-auto w-full max-w-xs" />
        </div>
        <SocialLinks site={site} className="mt-12 justify-center" />
        <p className="mt-10 text-[0.68rem] tracking-[0.24em] text-ink-fg/70 uppercase">
          © {currentYear} {business.name}
          {business.legalLine ? ` · ${business.legalLine}` : ""}
        </p>
      </div>
    </footer>
  );
}
