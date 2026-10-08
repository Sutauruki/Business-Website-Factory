/**
 * Template 5 · Luxury — Noir version.
 * Pure black and monochrome: a quiet top bar with an outlined button, a
 * centred headline above a full-width photo that fades into the page, and a
 * four-column footer with hairline rules.
 */
import { AnnouncementBar } from "@/components/shared/announcement-bar";
import { ContactList } from "@/components/shared/contact-list";
import { MobileNav } from "@/components/shared/mobile-nav";
import { NavLink } from "@/components/shared/nav-link";
import { SocialLinks } from "@/components/shared/social-links";
import { Wordmark } from "@/components/shared/wordmark";
import { buttonClass, CtaButton } from "@/components/ui/button";
import { Media } from "@/components/ui/media";
import { RichTitle } from "@/components/ui/rich-title";
import { SmartLink } from "@/components/ui/smart-link";
import type { ResolvedSite } from "@/lib/resolve-site";
import { currentYear, getNavData } from "./nav-data";

export function NoirHeader({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  return (
    <div data-tone="dark" className="relative z-30">
      <AnnouncementBar site={site} />
      <header className="bg-bg text-fg">
        <div className="container-site flex h-20 items-center justify-between gap-6">
          <Wordmark site={site} onDark />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {nav.items.map((item) => (
                <li key={item.label}>
                  <NavLink href={item.href} className="text-[0.82rem] text-fg/70 transition-colors hover:text-fg aria-[current=page]:text-fg">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-3">
            {nav.cta ? (
              <SmartLink href={nav.cta.href} external={nav.cta.external} className={buttonClass("luxury", "primary", "light", "h-10 max-sm:hidden", "noir")}>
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

export function NoirHero({ site }: { site: ResolvedSite }) {
  const hero = site.content.hero;
  return (
    <section aria-labelledby="hero-title" data-tone="dark" className="relative isolate overflow-hidden bg-bg text-fg">
      <div className="hero-enter relative z-10 container-site pt-12 text-center sm:pt-16">
        {hero.eyebrow ? <p className="text-sm text-muted">{hero.eyebrow}</p> : null}
        <h1 id="hero-title" className="mx-auto mt-5 max-w-5xl font-display text-[2.3rem] leading-[1.06] font-normal tracking-[-0.045em] sm:text-6xl lg:text-[5rem]">
          <RichTitle text={hero.title} template="luxury" tone="dark" />
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-[0.95rem] leading-relaxed text-muted">{hero.subtitle}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          <CtaButton site={site} cta={hero.primaryCta} />
          {hero.secondaryCta ? <CtaButton site={site} cta={hero.secondaryCta} variant="secondary" /> : null}
        </div>
      </div>
      {/* The photo fades into black at the top, bottom and sides. */}
      <div className="relative mx-auto mt-4 max-w-[96rem]">
        <Media image={hero.image} sizes="100vw" priority aspect="aspect-[4/3] sm:aspect-[21/10]" className="hero-media" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-bg via-transparent via-40% to-bg" />
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,var(--brand-bg)_100%)]" />
      </div>
      {hero.highlights?.length ? (
        <div className="container-site">
          <ul className="grid gap-px border-t border-line text-sm text-muted sm:grid-cols-3">
            {hero.highlights.map((item) => (
              <li key={item} className="py-5 text-center">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}

export function NoirFooter({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  const { business } = site;
  const heading = "mb-5 text-[0.8rem] text-muted";
  return (
    <footer data-tone="dark" className="border-t border-line bg-bg text-fg">
      <div className="container-site py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-5">
            <Wordmark site={site} onDark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{business.description}</p>
          </div>
          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className={heading}>Website</h2>
            <ul className="space-y-3 text-sm">
              {nav.items.map((item) => (
                <li key={item.label}>
                  <SmartLink href={item.href} className="hover:opacity-70">
                    {item.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-3">
            <h2 className={heading}>Contact</h2>
            <ContactList site={site} icons={false} className="space-y-3 text-sm" />
          </div>
          <div className="lg:col-span-2">
            <h2 className={heading}>Social media</h2>
            <SocialLinks site={site} className="-ml-2.5" />
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:justify-between">
          <p>
            {business.name} © {currentYear}
            {business.legalLine ? ` · ${business.legalLine}` : ""}
          </p>
          <p>{business.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
