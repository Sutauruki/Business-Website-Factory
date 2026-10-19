/**
 * Template 2 · Editorial — Gazette version.
 * A broadsheet front page on newsprint: a masthead between double rules,
 * a front-page hero with a drop-cap lead and an "in this issue" column, and
 * a column-ruled footer.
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

const kicker = "text-[0.7rem] font-semibold tracking-[0.18em] uppercase";

export function GazetteHeader({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  const { business } = site;
  const hours = business.openingHours[0];
  return (
    <>
      <AnnouncementBar site={site} />
      <header className="bg-bg">
        <div className="container-site">
          <div className="hidden items-center justify-between gap-6 border-b border-line py-2 text-[0.75rem] text-muted lg:flex">
            <p>{business.foundedYear ? `Established ${business.foundedYear}` : business.tagline}</p>
            {hours ? (
              <p>
                {hours.days} · {hours.hours}
              </p>
            ) : null}
            {business.contact.phone ? (
              <a href={telHref(business.contact.phone)} className="hover:text-fg">
                {business.contact.phone}
              </a>
            ) : (
              <span />
            )}
          </div>
          <div className="flex items-center justify-between py-5 lg:flex-col lg:py-7">
            <Wordmark site={site} className="lg:[&_span]:text-center lg:[&_span]:text-[3.6rem] lg:[&_span]:leading-none" />
            <p className="mt-2 hidden font-display text-[0.95rem] text-muted italic lg:block">{business.tagline}</p>
            <MobileNav title={business.name} items={nav.items} cta={nav.cta} template="editorial" triggerClassName="lg:hidden -mr-2" />
          </div>
          <nav aria-label="Main" className="hidden border-y-[3px] border-double border-fg lg:block">
            <ul className={`flex items-center justify-center gap-10 py-2.5 ${kicker} text-[0.74rem]`}>
              {nav.items.map((item) => (
                <li key={item.label}>
                  <NavLink href={item.href} className="underline-offset-[5px] hover:underline aria-[current=page]:underline">
                    {item.label}
                  </NavLink>
                </li>
              ))}
              {nav.cta ? (
                <li>
                  <SmartLink href={nav.cta.href} external={nav.cta.external} className="text-primary underline-offset-[5px] hover:underline">
                    {nav.cta.label} →
                  </SmartLink>
                </li>
              ) : null}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}

export function GazetteHero({ site }: { site: ResolvedSite }) {
  const hero = site.content.hero;
  return (
    <section aria-labelledby="hero-title" className="container-site pt-8 pb-16 sm:pt-10 lg:pb-24">
      <h1
        id="hero-title"
        className="hero-enter mx-auto max-w-6xl text-center font-display text-[2.5rem] leading-[1] font-bold tracking-[-0.025em] sm:text-6xl lg:text-[5rem]"
      >
        <RichTitle text={hero.title} template="editorial" />
      </h1>
      <p className={`mt-6 border-y border-fg py-2 text-center ${kicker}`}>{hero.eyebrow ?? site.business.tagline}</p>
      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-0">
        <figure className="hero-media lg:col-span-8 lg:pr-8">
          <Media image={hero.image} aspect="aspect-[4/3] sm:aspect-[3/2]" sizes="(min-width: 1024px) 62vw, 100vw" priority />
          <figcaption className="mt-3 border-b border-line pb-3 text-sm text-muted italic">{hero.image.alt}</figcaption>
        </figure>
        <div className="flex flex-col lg:col-span-4 lg:border-l lg:border-line lg:pl-8">
          <p className="text-[1.05rem] leading-[1.7] first-letter:float-left first-letter:mt-1 first-letter:mr-2.5 first-letter:font-display first-letter:text-[4.4rem] first-letter:leading-[0.78] first-letter:font-bold">
            {hero.subtitle}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <CtaButton site={site} cta={hero.primaryCta} />
            {hero.secondaryCta ? <CtaButton site={site} cta={hero.secondaryCta} variant="secondary" /> : null}
          </div>
          {hero.highlights?.length ? (
            <div className="mt-10 border-t-[3px] border-double border-fg pt-3">
              <p className={`${kicker} text-primary`}>In this issue</p>
              <ol className="mt-3">
                {hero.highlights.map((item, i) => (
                  <li key={item} className="flex gap-4 border-b border-dotted border-line py-3 font-display text-lg leading-snug">
                    <span className="font-sans text-sm text-muted tabular-nums">{i + 1}</span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
          {hero.secondaryImage ? (
            <Media image={hero.secondaryImage} aspect="aspect-[4/3]" sizes="(min-width: 1024px) 28vw, 100vw" className="mt-8 hidden lg:block" />
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function GazetteFooter({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  const { business } = site;
  return (
    <footer className="bg-bg">
      <div className="container-site pb-10">
        <div className="border-t-[3px] border-double border-fg pt-10 text-center">
          <p className="font-display text-[2.6rem] leading-none font-black tracking-[-0.02em] sm:text-7xl">{business.name}</p>
          <p className="mx-auto mt-3 max-w-xl font-display text-muted italic">{business.description}</p>
        </div>
        <div className="mt-12 grid gap-10 border-y border-fg py-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line [&>*]:lg:px-8 [&>*:first-child]:lg:pl-0">
          <div>
            <h2 className={kicker}>Visit</h2>
            {business.contact.address ? <address className="mt-4 text-muted not-italic whitespace-pre-line">{business.contact.address}</address> : null}
          </div>
          <div>
            <h2 className={kicker}>Contact</h2>
            <ContactList site={site} icons={false} showAddress={false} className="mt-4 space-y-2 text-muted" />
          </div>
          <div>
            <h2 className={kicker}>Hours</h2>
            <OpeningHoursList hours={business.openingHours} className="mt-4 text-muted" />
          </div>
          <nav aria-label="Footer">
            <h2 className={kicker}>Sections</h2>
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
        <div className="mt-6 flex flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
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
