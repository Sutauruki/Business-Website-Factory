/**
 * Template 2 — Editorial.
 * Magazine masthead, oversized serif headline, captioned full-width image.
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
import { telHref } from "@/lib/utils";
import { currentYear, getNavData } from "./nav-data";

export function EditorialHeader({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  const { business } = site;
  return (
    <>
      <AnnouncementBar site={site} />
      <header className="border-b border-fg bg-bg">
        <div className="container-site hidden items-center justify-between border-b border-line py-2.5 text-[0.75rem] text-muted lg:flex">
          <p>{business.tagline}</p>
          <div className="flex items-center gap-6">
            {business.contact.phone ? (
              <a href={telHref(business.contact.phone)} className="hover:text-fg">
                {business.contact.phone}
              </a>
            ) : null}
            {business.contact.email ? (
              <a href={`mailto:${business.contact.email}`} className="hover:text-fg">
                {business.contact.email}
              </a>
            ) : null}
          </div>
        </div>
        <div className="container-site flex items-center justify-between py-5 lg:justify-center lg:py-8">
          <Wordmark site={site} className="lg:[&_span]:text-[2.6rem]" />
          <MobileNav title={business.name} items={nav.items} cta={nav.cta} template="editorial" triggerClassName="lg:hidden -mr-2" />
        </div>
        <nav aria-label="Main" className="hidden border-t border-line lg:block">
          <div className="container-site flex items-center justify-between py-3.5">
            <ul className="flex items-center gap-9 text-[0.75rem] font-semibold tracking-[0.16em] uppercase">
              {nav.items.map((item) => (
                <li key={item.label}>
                  <NavLink href={item.href} className="underline-offset-[6px] hover:underline aria-[current=page]:text-primary aria-[current=page]:underline">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            {nav.cta ? (
              <SmartLink
                href={nav.cta.href}
                external={nav.cta.external}
                className="text-[0.75rem] font-semibold tracking-[0.16em] text-primary uppercase underline-offset-[6px] hover:underline"
              >
                {nav.cta.label} →
              </SmartLink>
            ) : null}
          </div>
        </nav>
      </header>
    </>
  );
}

export function EditorialHero({ site }: { site: ResolvedSite }) {
  const hero = site.content.hero;
  return (
    <section aria-labelledby="hero-title" className="container-site pt-10 pb-16 sm:pt-14 lg:pb-24">
      <div className="flex items-center justify-between gap-6 border-b border-line pb-4 text-[0.72rem] font-semibold tracking-[0.16em] uppercase">
        <span>{hero.eyebrow ?? site.business.tagline}</span>
        {site.business.foundedYear ? <span className="text-muted">Est. {site.business.foundedYear}</span> : null}
      </div>
      <div className="hero-enter mt-10 grid gap-10 xl:grid-cols-12 xl:gap-8">
        <h1
          id="hero-title"
          className="font-display text-[3rem] leading-[0.95] font-light tracking-[-0.04em] sm:text-7xl lg:text-[6rem] xl:col-span-9 xl:text-[6.6rem]"
        >
          <RichTitle text={hero.title} template="editorial" />
        </h1>
        <div className="flex flex-col justify-end gap-8 lg:max-w-2xl lg:flex-row lg:items-end lg:justify-between xl:col-span-3 xl:flex-col xl:items-start">
          <p className="text-lg leading-relaxed text-muted">{hero.subtitle}</p>
          <div className="flex flex-wrap items-center gap-6">
            <CtaButton site={site} cta={hero.primaryCta} />
            {hero.secondaryCta ? <CtaButton site={site} cta={hero.secondaryCta} variant="secondary" /> : null}
          </div>
        </div>
      </div>
      <figure className="hero-media mt-12 lg:mt-16">
        <Media image={hero.image} aspect="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]" sizes="100vw" priority decorative />
        <figcaption className="mt-4 flex flex-col gap-3 text-sm text-muted sm:flex-row sm:items-baseline sm:justify-between">
          <span className="italic">{hero.image.alt}</span>
          {hero.highlights?.length ? (
            <span className="flex flex-wrap gap-x-5 gap-y-1 text-fg">
              {hero.highlights.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </span>
          ) : null}
        </figcaption>
      </figure>
    </section>
  );
}

export function EditorialFooter({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  const { business } = site;
  return (
    <footer className="border-t border-fg bg-bg">
      <div className="container-site py-14 sm:py-20">
        <p className="font-display text-[3.2rem] leading-none font-light tracking-[-0.04em] sm:text-8xl">{business.name}</p>
        <p className="mt-4 max-w-xl text-muted">{business.description}</p>
        <div className="mt-14 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="text-[0.72rem] font-semibold tracking-[0.16em] uppercase">Visit</h2>
            {business.contact.address ? <address className="mt-4 text-muted not-italic whitespace-pre-line">{business.contact.address}</address> : null}
          </div>
          <div>
            <h2 className="text-[0.72rem] font-semibold tracking-[0.16em] uppercase">Contact</h2>
            <ContactList site={site} icons={false} showAddress={false} className="mt-4 space-y-2 text-muted" />
          </div>
          <div>
            <h2 className="text-[0.72rem] font-semibold tracking-[0.16em] uppercase">Hours</h2>
            <OpeningHoursList hours={business.openingHours} className="mt-4 text-muted" />
          </div>
          <nav aria-label="Footer">
            <h2 className="text-[0.72rem] font-semibold tracking-[0.16em] uppercase">Index</h2>
            <ul className="mt-4 space-y-2 text-muted">
              {nav.items.map((item) => (
                <li key={item.label}>
                  <SmartLink href={item.href} className="hover:text-fg">
                    {item.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {business.name}
            {business.legalLine ? ` · ${business.legalLine}` : ""}
          </p>
          <SocialLinks site={site} className="-mr-2.5" />
        </div>
      </div>
    </footer>
  );
}
