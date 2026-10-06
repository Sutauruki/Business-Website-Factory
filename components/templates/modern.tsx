/**
 * Template 1 — Modern Business.
 * Sticky translucent header, split hero with a floating info card, dark footer.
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

export function ModernHeader({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  return (
    <>
      <AnnouncementBar site={site} />
      <header data-scroll-header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur-md">
        <div className="container-site flex h-16 items-center justify-between gap-6 lg:h-[4.5rem]">
          <Wordmark site={site} />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8 text-[0.95rem] font-medium text-muted">
              {nav.items.map((item) => (
                <li key={item.label}>
                  <NavLink href={item.href} className="transition-colors hover:text-fg aria-[current=page]:text-fg aria-[current=page]:underline aria-[current=page]:decoration-primary aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-[10px]">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            {site.navigation.cta ? (
              <span className="hidden sm:block">
                <CtaButton site={site} cta={site.navigation.cta} className="h-10 px-5 text-sm" />
              </span>
            ) : null}
            <MobileNav
              title={site.business.name}
              items={nav.items}
              cta={nav.cta}
              template="modern"
              triggerClassName="lg:hidden -mr-2"
              footer={site.business.contact.phone}
            />
          </div>
        </div>
      </header>
    </>
  );
}

export function ModernHero({ site }: { site: ResolvedSite }) {
  const hero = site.content.hero;
  const today = site.business.openingHours[0];
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden border-b border-line bg-surface">
      <div className="container-site grid items-center gap-10 pt-10 pb-16 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pt-16 lg:pb-24">
        <div className="hero-enter">
          {hero.eyebrow ? (
            <p className="mb-6 inline-flex items-center gap-2 rounded-btn bg-primary/10 px-3.5 py-1.5 text-sm font-semibold text-fg">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
              {hero.eyebrow}
            </p>
          ) : null}
          <h1 id="hero-title" className="text-[2.55rem] leading-[1.03] font-extrabold tracking-[-0.035em] sm:text-6xl lg:text-[4.1rem]">
            <RichTitle text={hero.title} template="modern" />
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{hero.subtitle}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <CtaButton site={site} cta={hero.primaryCta} />
            {hero.secondaryCta ? <CtaButton site={site} cta={hero.secondaryCta} variant="secondary" /> : null}
          </div>
          {hero.highlights?.length ? (
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-muted">
              {hero.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Icon name="check" className="size-4 text-primary" strokeWidth={2.2} />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="hero-media relative">
          <Media
            image={hero.image}
            aspect="aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/6]"
            sizes="(min-width: 1024px) 48vw, 100vw"
            priority
            className="rounded-media"
          />
          {today ? (
            <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-card bg-bg/95 py-3 pr-5 pl-3 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:bottom-6 sm:left-6">
              <span className="inline-flex size-10 items-center justify-center rounded-card bg-primary text-primary-fg">
                <Icon name="clock" />
              </span>
              <span className="text-sm leading-tight">
                <span className="block font-semibold">{today.days}</span>
                <span className="text-muted">{today.hours}</span>
              </span>
            </div>
          ) : null}
          {hero.secondaryImage ? (
            <Media
              image={hero.secondaryImage}
              aspect="aspect-square"
              sizes="12rem"
              className="absolute -top-6 -right-6 hidden w-40 rounded-media border-[6px] border-bg xl:block"
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function ModernFooter({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  const { business } = site;
  return (
    <footer data-tone="dark" className="bg-ink text-ink-fg">
      <div className="container-site grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="sm:col-span-2 lg:col-span-4">
          <Wordmark site={site} onDark />
          <p className="mt-5 max-w-sm leading-relaxed text-ink-fg/70">{business.description}</p>
          <SocialLinks site={site} className="mt-6 -ml-2.5" />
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
        {business.openingHours.length ? (
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold">Opening hours</h2>
            <OpeningHoursList hours={business.openingHours} className="mt-4 text-ink-fg/70" />
          </div>
        ) : null}
      </div>
      <div className="border-t border-ink-fg/10">
        <div className="container-site flex flex-col gap-2 py-6 text-sm text-ink-fg/70 sm:flex-row sm:justify-between">
          <p>
            © {currentYear} {business.name}. All rights reserved.
          </p>
          {business.legalLine ? <p>{business.legalLine}</p> : null}
        </div>
      </div>
    </footer>
  );
}
