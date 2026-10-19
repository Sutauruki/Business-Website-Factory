/**
 * Template 1 · Modern — Studio version.
 * Dark and glowing: a blurred top bar with the menu in a pill, a centred
 * launch-style hero with a brand-colour glow and gradient emphasis, the photo
 * in a glowing frame, and a footer under a gradient hairline.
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

export function StudioHeader({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  return (
    <>
      <AnnouncementBar site={site} />
      <header data-tone="dark" className="sticky top-0 z-30 border-b border-line bg-bg/70 backdrop-blur-xl">
        <div className="container-site flex h-16 items-center justify-between gap-6 lg:grid lg:h-[4.5rem] lg:grid-cols-[1fr_auto_1fr]">
          <Wordmark site={site} onDark />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1 rounded-full border border-line bg-surface/60 p-1 text-sm font-medium">
              {nav.items.map((item) => (
                <li key={item.label}>
                  <NavLink href={item.href} className="block rounded-full px-4 py-1.5 text-muted transition-colors hover:text-fg aria-[current=page]:bg-fg/10 aria-[current=page]:text-fg">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center justify-end gap-2">
            {site.navigation.cta ? <CtaButton site={site} cta={site.navigation.cta} className="h-10 px-5 text-sm max-sm:hidden" /> : null}
            <MobileNav title={site.business.name} items={nav.items} cta={nav.cta} template="modern" triggerClassName="lg:hidden -mr-2" footer={site.business.contact.phone} />
          </div>
        </div>
      </header>
    </>
  );
}

export function StudioHero({ site }: { site: ResolvedSite }) {
  const hero = site.content.hero;
  return (
    <section aria-labelledby="hero-title" data-tone="dark" className="relative isolate overflow-hidden bg-bg text-fg">
      {/* Brand-colour glow and a faint grid behind the headline. */}
      <div aria-hidden="true" className="absolute top-[-12rem] left-1/2 -z-10 h-[34rem] w-[60rem] max-w-[160vw] -translate-x-1/2 rounded-full bg-primary/30 blur-[120px]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(color-mix(in_srgb,var(--brand-fg)_6%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_srgb,var(--brand-fg)_6%,transparent)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]"
      />
      <div className="hero-enter container-site pt-16 text-center sm:pt-24">
        {hero.eyebrow ? (
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-fg/15 bg-fg/5 px-3.5 py-1 text-sm text-muted">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-primary shadow-[0_0_10px_2px_var(--brand-primary)]" />
            {hero.eyebrow}
          </p>
        ) : null}
        <h1 id="hero-title" className="mx-auto mt-7 max-w-5xl font-display text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.045em] sm:text-6xl lg:text-[5.2rem]">
          <RichTitle text={hero.title} template="modern" tone="dark" />
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{hero.subtitle}</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <CtaButton site={site} cta={hero.primaryCta} />
          {hero.secondaryCta ? <CtaButton site={site} cta={hero.secondaryCta} variant="secondary" /> : null}
        </div>
        {hero.highlights?.length ? (
          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted">
            {hero.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <div className="hero-media container-site relative mt-14 pb-16 sm:mt-16 lg:pb-24">
        <div aria-hidden="true" className="absolute inset-x-[10%] top-[20%] bottom-[10%] -z-10 rounded-full bg-primary/25 blur-[90px]" />
        <div className="rounded-[2rem] bg-gradient-to-b from-fg/20 to-fg/0 p-1.5 sm:p-2">
          <Media image={hero.image} aspect="aspect-[4/3] sm:aspect-[16/8]" sizes="100vw" priority className="rounded-[1.6rem]" />
        </div>
      </div>
    </section>
  );
}

export function StudioFooter({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  const { business } = site;
  return (
    <footer data-tone="dark" className="relative bg-ink text-ink-fg">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="container-site grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="sm:col-span-2 lg:col-span-4">
          <Wordmark site={site} onDark />
          <p className="mt-5 max-w-sm leading-relaxed text-ink-fg/65">{business.description}</p>
          <SocialLinks site={site} className="mt-6 -ml-2.5" />
        </div>
        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="text-sm font-semibold">Explore</h2>
          <ul className="mt-4 space-y-3 text-ink-fg/65">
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
          <ContactList site={site} className="mt-4 text-ink-fg/65" />
        </div>
        <div className="lg:col-span-3">
          <h2 className="text-sm font-semibold">Opening hours</h2>
          <OpeningHoursList hours={business.openingHours} className="mt-4 text-ink-fg/65" />
        </div>
      </div>
      <div className="border-t border-ink-fg/10">
        <div className="container-site flex flex-col gap-2 py-6 text-sm text-ink-fg/55 sm:flex-row sm:justify-between">
          <p>
            © {currentYear} {business.name}. All rights reserved.
          </p>
          {business.legalLine ? <p>{business.legalLine}</p> : null}
        </div>
      </div>
    </footer>
  );
}
