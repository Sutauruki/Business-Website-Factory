/**
 * Template 4 — Bold.
 * Conversion-focused: phone + WhatsApp always visible, colour-block hero with
 * a sticker badge, and a sticky action bar on mobile.
 */
import { AnnouncementBar } from "@/components/shared/announcement-bar";
import { ContactList } from "@/components/shared/contact-list";
import { Marquee } from "@/components/shared/marquee";
import { MobileNav } from "@/components/shared/mobile-nav";
import { NavLink } from "@/components/shared/nav-link";
import { OpeningHoursList } from "@/components/shared/opening-hours";
import { SocialLinks } from "@/components/shared/social-links";
import { Wordmark } from "@/components/shared/wordmark";
import { CtaButton } from "@/components/ui/button";
import { Icon, WhatsAppMark } from "@/components/ui/icon";
import { Media } from "@/components/ui/media";
import { RichTitle } from "@/components/ui/rich-title";
import { SmartLink } from "@/components/ui/smart-link";
import { whatsappHref } from "@/lib/links";
import type { ResolvedSite } from "@/lib/resolve-site";
import { telHref } from "@/lib/utils";
import { currentYear, getNavData } from "./nav-data";

export function BoldHeader({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  const phone = site.business.contact.phone;
  return (
    <>
      <AnnouncementBar site={site} />
      <header data-scroll-header className="sticky top-0 z-30 border-b-2 border-ink bg-bg">
        <div className="container-site flex h-16 items-center justify-between gap-4 lg:h-20">
          <Wordmark site={site} />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7 font-bold">
              {nav.items.map((item) => (
                <li key={item.label}>
                  <NavLink href={item.href} className="decoration-accent decoration-4 underline-offset-[6px] hover:underline aria-[current=page]:underline">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-3">
            {phone ? (
              <a href={telHref(phone)} className="hidden items-center gap-2 font-bold xl:inline-flex">
                <Icon name="phone" className="size-5" />
                {phone}
              </a>
            ) : null}
            {site.navigation.cta ? (
              <span className="hidden sm:block">
                <CtaButton site={site} cta={site.navigation.cta} className="h-11 px-5 text-sm shadow-[3px_3px_0_0_var(--brand-ink)]" />
              </span>
            ) : null}
            <MobileNav
              title={site.business.name}
              items={nav.items}
              cta={nav.cta}
              template="bold"
              triggerClassName="lg:hidden rounded-chip border-2 border-ink"
              footer={phone}
            />
          </div>
        </div>
      </header>
    </>
  );
}

export function BoldHero({ site }: { site: ResolvedSite }) {
  const hero = site.content.hero;
  const [badge, ...chips] = hero.highlights ?? [];
  return (
    <section aria-labelledby="hero-title" data-tone="primary" className="overflow-hidden border-b-2 border-ink bg-primary text-primary-fg">
      <div className="container-site grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.15fr_1fr] lg:py-20">
        <div className="hero-enter">
          {hero.eyebrow ? (
            <p className="mb-6 inline-flex rounded-chip border-2 border-ink bg-bg px-3 py-1 text-sm font-extrabold text-fg uppercase">{hero.eyebrow}</p>
          ) : null}
          <h1 id="hero-title" className="text-[2.9rem] leading-[0.95] font-extrabold tracking-[-0.045em] sm:text-7xl lg:text-[5.6rem]">
            <RichTitle text={hero.title} template="bold" />
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed font-medium sm:text-xl">{hero.subtitle}</p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <CtaButton site={site} cta={hero.primaryCta} tone="dark" />
            {hero.secondaryCta ? <CtaButton site={site} cta={hero.secondaryCta} variant="secondary" tone="dark" /> : null}
          </div>
          {chips.length ? (
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {chips.map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5 rounded-chip bg-ink/25 px-3 py-1.5 text-sm font-bold">
                  <Icon name="check" className="size-4" strokeWidth={2.6} />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="hero-media relative mt-4 mr-3 mb-3 lg:mt-0">
          <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-media bg-ink" />
          <Media
            image={hero.image}
            aspect="aspect-[4/3] lg:aspect-[4/5]"
            sizes="(min-width: 1024px) 45vw, 100vw"
            priority
            className="relative rounded-media border-2 border-ink"
          />
          {badge ? (
            <p className="absolute -top-5 -left-3 flex size-28 rotate-[-8deg] items-center justify-center rounded-full border-2 border-ink bg-accent p-3 text-center text-[0.8rem] leading-tight font-extrabold text-accent-fg uppercase sm:size-32 sm:text-sm">
              {badge}
            </p>
          ) : null}
        </div>
      </div>
      <Marquee
        items={[site.business.tagline, ...(hero.highlights ?? [])]}
        className="border-t-2 border-ink bg-ink py-3.5 text-ink-fg"
        itemClassName="font-display text-sm font-extrabold tracking-wide uppercase sm:text-base"
        separator="✱"
      />
    </section>
  );
}

/** Sticky Call / WhatsApp bar shown at the bottom of small screens. */
function MobileActionBar({ site }: { site: ResolvedSite }) {
  const phone = site.business.contact.phone;
  const wa = whatsappHref(site);
  if (!phone && !wa) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid border-t-2 border-ink bg-bg pb-[env(safe-area-inset-bottom)] text-fg md:hidden" style={{ gridTemplateColumns: phone && wa ? "1fr 1fr" : "1fr" }}>
      {phone ? (
        <a href={telHref(phone)} className="flex h-14 items-center justify-center gap-2 font-extrabold">
          <Icon name="phone" className="size-5" />
          Call now
        </a>
      ) : null}
      {wa ? (
        <a href={wa} target="_blank" rel="noopener noreferrer" className="flex h-14 items-center justify-center gap-2 bg-[#25D366] font-extrabold text-[#0b2e17]">
          <WhatsAppMark className="size-5" />
          WhatsApp
          <span className="sr-only">(opens WhatsApp)</span>
        </a>
      ) : null}
    </div>
  );
}

export function BoldFooter({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  const { business } = site;
  return (
    <footer data-tone="dark" className="bg-ink pb-16 text-ink-fg md:pb-0">
      <div className="container-site border-b-2 border-ink-fg/15 py-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-2xl font-display text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] sm:text-6xl">
            Ready when you are. <span className="text-accent">Let&apos;s talk.</span>
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <CtaButton site={site} cta={{ label: "WhatsApp us", action: "whatsapp" }} tone="dark" />
            {business.contact.phone ? <CtaButton site={site} cta={{ label: "Call now", action: "call" }} variant="secondary" tone="dark" /> : null}
          </div>
        </div>
      </div>
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Wordmark site={site} onDark />
          <p className="mt-4 text-ink-fg/70">{business.description}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="font-extrabold">Menu</h2>
          <ul className="mt-4 space-y-2.5 font-medium text-ink-fg/75">
            {nav.items.map((item) => (
              <li key={item.label}>
                <SmartLink href={item.href} className="hover:text-accent">
                  {item.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-extrabold">Contact</h2>
          <ContactList site={site} className="mt-4 font-medium text-ink-fg/75" />
        </div>
        <div>
          <h2 className="font-extrabold">Hours</h2>
          <OpeningHoursList hours={business.openingHours} className="mt-4 text-ink-fg/75" />
          <SocialLinks site={site} className="mt-6 -ml-2.5" />
        </div>
      </div>
      <div className="container-site flex flex-col gap-2 border-t-2 border-ink-fg/15 py-6 text-sm text-ink-fg/70 sm:flex-row sm:justify-between">
        <p>
          © {currentYear} {business.name}
        </p>
        {business.legalLine ? <p>{business.legalLine}</p> : null}
      </div>
      <MobileActionBar site={site} />
    </footer>
  );
}
