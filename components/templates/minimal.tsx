/**
 * Template 3 — Minimal.
 * Quiet header, Swiss-grid hero with a label column, restrained footer.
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

export function MinimalHeader({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  return (
    <>
      <AnnouncementBar site={site} />
      <header data-scroll-header className="sticky top-0 z-30 bg-bg/85 backdrop-blur-md">
        <div className="container-site flex h-16 items-center justify-between gap-6">
          <Wordmark site={site} />
          <div className="flex items-center gap-8">
            <nav aria-label="Main" className="hidden md:block">
              <ul className="flex items-center gap-7 text-sm text-muted">
                {nav.items.map((item) => (
                  <li key={item.label}>
                    <NavLink href={item.href} className="transition-colors hover:text-fg aria-[current=page]:text-fg">
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            {nav.cta ? (
              <SmartLink href={nav.cta.href} external={nav.cta.external} className="hidden items-center gap-1.5 text-sm font-medium md:inline-flex">
                {nav.cta.label}
                <Icon name="arrow-up-right" className="size-4" />
              </SmartLink>
            ) : null}
            <MobileNav title={site.business.name} items={nav.items} cta={nav.cta} template="minimal" triggerClassName="md:hidden -mr-2" />
          </div>
        </div>
      </header>
    </>
  );
}

export function MinimalHero({ site }: { site: ResolvedSite }) {
  const hero = site.content.hero;
  return (
    <section aria-labelledby="hero-title" className="container-site pt-14 pb-16 sm:pt-24 sm:pb-24">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
        <p className="text-sm text-muted lg:col-span-3 lg:pt-4">{hero.eyebrow ?? site.business.tagline}</p>
        <div className="hero-enter lg:col-span-9">
          <h1 id="hero-title" className="max-w-4xl text-[2.5rem] leading-[1.02] font-medium tracking-[-0.045em] sm:text-6xl lg:text-[4.6rem]">
            <RichTitle text={hero.title} template="minimal" />
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">{hero.subtitle}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <CtaButton site={site} cta={hero.primaryCta} />
            {hero.secondaryCta ? <CtaButton site={site} cta={hero.secondaryCta} variant="secondary" /> : null}
          </div>
        </div>
      </div>
      <div className="hero-media mt-14 grid gap-3 sm:mt-20 sm:grid-cols-[1.7fr_1fr] sm:gap-4">
        <Media image={hero.image} aspect="aspect-[4/3] sm:aspect-auto sm:h-full" sizes="(min-width: 640px) 62vw, 100vw" priority className="rounded-media sm:min-h-[26rem]" />
        {hero.secondaryImage ? (
          <Media image={hero.secondaryImage} aspect="aspect-[4/5]" sizes="(min-width: 640px) 36vw, 100vw" className="hidden rounded-media sm:block" />
        ) : null}
      </div>
      {hero.highlights?.length ? (
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted lg:ml-[25%]">
          {hero.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

export function MinimalFooter({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  const { business } = site;
  return (
    <footer className="border-t border-line">
      <div className="container-site grid gap-10 py-14 text-sm sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Wordmark site={site} />
          <p className="mt-4 max-w-xs text-muted">{business.tagline}</p>
        </div>
        <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-5">
          <ul className="space-y-2.5 text-muted">
            {nav.items.map((item) => (
              <li key={item.label}>
                <SmartLink href={item.href} className="hover:text-fg">
                  {item.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </nav>
        <ContactList site={site} icons={false} className="space-y-2.5 text-muted lg:col-span-3" />
        <OpeningHoursList hours={business.openingHours} className="text-muted lg:col-span-3" />
      </div>
      <div className="container-site flex flex-col gap-3 border-t border-line py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {currentYear} {business.name}
          {business.legalLine ? ` — ${business.legalLine}` : ""}
        </p>
        <SocialLinks site={site} className="-mr-2.5" iconClassName="size-4" />
      </div>
    </footer>
  );
}
