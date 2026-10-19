/**
 * Template 2 · Editorial — Folio version.
 * A fashion-magazine cover: a quiet top bar, a full-bleed cover photo with
 * the business name as a giant Didone masthead, cover lines down the side,
 * and a black footer that repeats the masthead.
 */
import { AnnouncementBar } from "@/components/shared/announcement-bar";
import { ContactList } from "@/components/shared/contact-list";
import { MobileNav } from "@/components/shared/mobile-nav";
import { NavLink } from "@/components/shared/nav-link";
import { OpeningHoursList } from "@/components/shared/opening-hours";
import { SocialLinks } from "@/components/shared/social-links";
import { Wordmark } from "@/components/shared/wordmark";
import { buttonClass } from "@/components/ui/button";
import { Media } from "@/components/ui/media";
import { RichTitle } from "@/components/ui/rich-title";
import { SmartLink } from "@/components/ui/smart-link";
import { ctaHref } from "@/lib/links";
import type { ResolvedSite } from "@/lib/resolve-site";
import { pad } from "@/lib/utils";
import { currentYear, getNavData } from "./nav-data";

const label = "text-[0.7rem] font-medium tracking-[0.3em] uppercase";

export function FolioHeader({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  const half = Math.ceil(nav.items.length / 2);
  const link = `${label} transition-colors hover:text-primary aria-[current=page]:text-primary`;
  return (
    <>
      <AnnouncementBar site={site} />
      <header className="border-b border-fg bg-bg">
        <div className="container-site flex h-16 items-center justify-between gap-6 lg:grid lg:h-20 lg:grid-cols-[1fr_auto_1fr]">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {nav.items.slice(0, half).map((item) => (
                <li key={item.label}>
                  <NavLink href={item.href} className={link}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <Wordmark site={site} />
          <div className="flex items-center justify-end gap-8">
            <ul className="hidden items-center gap-8 lg:flex">
              {nav.items.slice(half).map((item) => (
                <li key={item.label}>
                  <NavLink href={item.href} className={link}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <MobileNav title={site.business.name} items={nav.items} cta={nav.cta} template="editorial" triggerClassName="lg:hidden -mr-2" />
          </div>
        </div>
      </header>
    </>
  );
}

export function FolioHero({ site }: { site: ResolvedSite }) {
  const hero = site.content.hero;
  const primary = ctaHref(site, hero.primaryCta);
  const secondary = hero.secondaryCta ? ctaHref(site, hero.secondaryCta) : null;
  return (
    <section aria-labelledby="hero-title" className="pb-16 sm:pb-24">
      <div data-tone="dark" className="relative isolate flex min-h-[38rem] flex-col justify-between overflow-hidden bg-ink text-white sm:min-h-[44rem] lg:min-h-[52rem]">
        <Media image={hero.image} sizes="100vw" priority className="hero-media absolute inset-0 -z-20" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/45 via-black/5 to-black/70" />

        {/* The masthead: the business name set across the cover. */}
        <div className="container-site pt-6 sm:pt-8">
          <div className={`flex justify-between border-b border-white/50 pb-3 ${label} text-white/85`}>
            <span>{hero.eyebrow ?? site.business.tagline}</span>
            <span className="hidden sm:inline">{site.business.foundedYear ? `Since ${site.business.foundedYear}` : "No. 01"}</span>
          </div>
          <p aria-hidden="true" className="mt-3 font-display text-[clamp(3.2rem,13vw,12rem)] leading-[0.86] font-medium tracking-[-0.04em] uppercase">
            {site.business.name}
          </p>
        </div>

        <div className="container-site grid gap-10 pt-16 pb-10 sm:pb-14 lg:grid-cols-12 lg:items-end">
          <div className="hero-enter lg:col-span-7">
            <h1 id="hero-title" className="max-w-2xl font-display text-[2.5rem] leading-[1] font-normal tracking-[-0.02em] sm:text-6xl [&_em]:!text-white">
              <RichTitle text={hero.title} template="editorial" tone="dark" />
            </h1>
            <p className="mt-5 max-w-lg leading-relaxed text-white/85">{hero.subtitle}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <SmartLink href={primary.href} external={primary.external} className={buttonClass("editorial", "primary", "light", "bg-white text-black hover:bg-white/85 hover:text-black", "folio")}>
                {hero.primaryCta.label}
              </SmartLink>
              {hero.secondaryCta && secondary ? (
                <SmartLink href={secondary.href} external={secondary.external} className={buttonClass("editorial", "secondary", "light", "text-white hover:text-white/80", "folio")}>
                  {hero.secondaryCta.label}
                </SmartLink>
              ) : null}
            </div>
          </div>
          {hero.highlights?.length ? (
            <ul className="space-y-4 lg:col-span-4 lg:col-start-9">
              {hero.highlights.map((item, i) => (
                <li key={item} className="border-t border-white/40 pt-3">
                  <span className={`${label} text-white/70`}>{pad(i)}</span>
                  <span className="mt-1 block font-display text-2xl leading-tight italic">{item}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function FolioFooter({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  const { business } = site;
  return (
    <footer data-tone="dark" className="overflow-hidden bg-ink text-ink-fg">
      <div className="container-site grid gap-10 pt-16 sm:grid-cols-2 lg:grid-cols-4">
        <nav aria-label="Footer">
          <h2 className={`${label} text-ink-fg/60`}>Contents</h2>
          <ul className="mt-5 space-y-2 font-display text-xl">
            {nav.items.map((item) => (
              <li key={item.label}>
                <SmartLink href={item.href} className="hover:italic">
                  {item.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className={`${label} text-ink-fg/60`}>Contact</h2>
          <ContactList site={site} icons={false} className="mt-5 space-y-2 text-ink-fg/80" />
        </div>
        <div>
          <h2 className={`${label} text-ink-fg/60`}>Hours</h2>
          <OpeningHoursList hours={business.openingHours} className="mt-5 text-ink-fg/80" />
        </div>
        <div>
          <h2 className={`${label} text-ink-fg/60`}>Follow</h2>
          <SocialLinks site={site} className="mt-3 -ml-2.5" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-fg/60">{business.description}</p>
        </div>
      </div>
      <p aria-hidden="true" className="container-site mt-16 font-display text-[clamp(3rem,12vw,11rem)] leading-[0.85] font-medium tracking-[-0.04em] uppercase">
        {business.name}
      </p>
      <div className="container-site flex flex-col gap-2 border-t border-ink-fg/20 py-6 text-xs text-ink-fg/60 sm:flex-row sm:justify-between">
        <p>
          © {currentYear} {business.name}
          {business.legalLine ? ` · ${business.legalLine}` : ""}
        </p>
        <p>{business.tagline}</p>
      </div>
    </footer>
  );
}
