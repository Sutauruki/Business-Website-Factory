/**
 * Template 1 · Modern — Bento version.
 * White rounded tiles on a grey canvas: a floating pill menu, a bento-grid
 * hero (headline, photo, hours, highlights) and a footer set in a tile.
 */
import { AnnouncementBar } from "@/components/shared/announcement-bar";
import { ContactList } from "@/components/shared/contact-list";
import { MobileNav } from "@/components/shared/mobile-nav";
import { NavLink } from "@/components/shared/nav-link";
import { OpeningHoursList } from "@/components/shared/opening-hours";
import { SocialLinks } from "@/components/shared/social-links";
import { Wordmark } from "@/components/shared/wordmark";
import { CtaButton } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Media } from "@/components/ui/media";
import { RichTitle } from "@/components/ui/rich-title";
import { SmartLink } from "@/components/ui/smart-link";
import type { ResolvedSite } from "@/lib/resolve-site";
import { currentYear, getNavData } from "./nav-data";

const tile = "rounded-[1.75rem] bg-surface ring-1 ring-line";

export function BentoHeader({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  return (
    <>
      <AnnouncementBar site={site} />
      <header className="sticky top-0 z-30 pt-3">
        <div className="container-site">
          <div className="flex h-14 items-center justify-between gap-4 rounded-full bg-surface/85 pr-2 pl-5 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.35)] ring-1 ring-line backdrop-blur-md sm:pl-6">
            <Wordmark site={site} />
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-1 text-[0.92rem] font-medium">
                {nav.items.map((item) => (
                  <li key={item.label}>
                    <NavLink href={item.href} className="rounded-full px-4 py-2 text-muted transition-colors hover:bg-bg hover:text-fg aria-[current=page]:bg-bg aria-[current=page]:text-fg">
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center gap-1">
              {site.navigation.cta ? <CtaButton site={site} cta={site.navigation.cta} className="h-10 px-5 text-sm max-sm:hidden" /> : null}
              <MobileNav title={site.business.name} items={nav.items} cta={nav.cta} template="modern" triggerClassName="lg:hidden" footer={site.business.contact.phone} />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export function BentoHero({ site }: { site: ResolvedSite }) {
  const hero = site.content.hero;
  const hours = site.business.openingHours.slice(0, 2);
  return (
    <section aria-labelledby="hero-title" className="container-site pt-6 pb-16 sm:pt-8 lg:pb-24">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[1fr_auto]">
        <div className={`hero-enter flex flex-col justify-between p-7 sm:col-span-2 sm:p-10 lg:col-span-7 lg:row-span-2 lg:p-12 ${tile}`}>
          <div>
            {hero.eyebrow ? (
              <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-bg px-3 py-1 text-sm font-medium">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                {hero.eyebrow}
              </p>
            ) : null}
            <h1 id="hero-title" className="text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.045em] sm:text-6xl lg:text-[4.3rem]">
              <RichTitle text={hero.title} template="modern" />
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">{hero.subtitle}</p>
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <CtaButton site={site} cta={hero.primaryCta} />
            {hero.secondaryCta ? <CtaButton site={site} cta={hero.secondaryCta} variant="secondary" className="bg-bg" /> : null}
          </div>
        </div>

        <div className="hero-media relative min-h-72 overflow-hidden rounded-[1.75rem] sm:col-span-2 lg:col-span-5 lg:min-h-[26rem]">
          <Media image={hero.image} sizes="(min-width: 1024px) 40vw, 100vw" priority className="absolute inset-0" />
        </div>

        {hours.length ? (
          <div data-tone="dark" className="flex flex-col justify-between gap-6 rounded-[1.75rem] bg-ink p-6 text-ink-fg lg:col-span-2">
            <Icon name="clock" className="size-6 text-accent" />
            <dl className="space-y-3 text-sm">
              {hours.map((entry) => (
                <div key={entry.days}>
                  <dt className="text-ink-fg/70">{entry.days}</dt>
                  <dd className="font-semibold">{entry.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}

        {hero.highlights?.length ? (
          <ul className={`flex flex-col justify-center gap-3 p-6 text-sm font-medium ${tile} ${hours.length ? "lg:col-span-3" : "sm:col-span-2 lg:col-span-5"}`}>
            {hero.highlights.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-fg">
                  <Icon name="check" className="size-3.5" strokeWidth={2.6} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

export function BentoFooter({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  const { business } = site;
  return (
    <footer className="container-site pb-4 sm:pb-6">
      <div data-tone="dark" className="rounded-[2rem] bg-ink text-ink-fg">
        <div className="grid gap-10 p-8 sm:grid-cols-2 sm:p-12 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <Wordmark site={site} onDark />
            <p className="mt-4 max-w-sm leading-relaxed text-ink-fg/70">{business.description}</p>
            <SocialLinks site={site} className="mt-5 -ml-2.5" />
          </div>
          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="text-sm font-semibold">Explore</h2>
            <ul className="mt-4 space-y-3 text-ink-fg/70">
              {nav.items.map((item) => (
                <li key={item.label}>
                  <SmartLink href={item.href} className="hover:text-ink-fg">
                    {item.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold">Contact</h2>
            <ContactList site={site} className="mt-4 text-ink-fg/70" />
          </div>
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold">Opening hours</h2>
            <OpeningHoursList hours={business.openingHours} className="mt-4 text-ink-fg/70" />
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-ink-fg/10 px-8 py-5 text-sm text-ink-fg/60 sm:flex-row sm:justify-between sm:px-12">
          <p>
            © {currentYear} {business.name}. All rights reserved.
          </p>
          {business.legalLine ? <p>{business.legalLine}</p> : null}
        </div>
      </div>
    </footer>
  );
}
