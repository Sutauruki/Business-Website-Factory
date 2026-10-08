/**
 * Template 6 — Worship.
 * Warm and community-first: split navigation around a centred wordmark, a
 * centred hero with a handwritten eyebrow and a spinning badge, paper and
 * chalk textures, and a dark footer led by a contact strip.
 */
import { useId } from "react";
import { AnnouncementBar } from "@/components/shared/announcement-bar";
import { MobileNav } from "@/components/shared/mobile-nav";
import { NavLink } from "@/components/shared/nav-link";
import { SocialLinks } from "@/components/shared/social-links";
import { Wordmark } from "@/components/shared/wordmark";
import { CtaButton } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Media } from "@/components/ui/media";
import { RichTitle } from "@/components/ui/rich-title";
import { ScriptEyebrow } from "@/components/ui/section";
import { SmartLink } from "@/components/ui/smart-link";
import { ctaHref } from "@/lib/links";
import type { ResolvedSite } from "@/lib/resolve-site";
import type { IconName, SectionId } from "@/lib/types";
import { cn, telHref } from "@/lib/utils";
import { currentYear, getNavData } from "./nav-data";

/** Sections the Worship template renders on a dark background. */
const darkSections: SectionId[] = ["about", "cta", "videos", "newsletter", "pricing"];

const navLinkClass =
  "text-[0.9rem] font-bold transition-colors hover:text-primary aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8";

export function WorshipHeader({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  const half = Math.ceil(nav.items.length / 2);
  const [left, right] = [nav.items.slice(0, half), nav.items.slice(half)];
  return (
    <>
      <AnnouncementBar site={site} />
      <header data-scroll-header className="sticky top-0 z-30 border-b border-fg/10 bg-bg/90 backdrop-blur-md">
        <div className="container-site grid h-16 grid-cols-[1fr_auto] items-center gap-6 lg:h-[4.75rem] lg:grid-cols-[1fr_auto_1fr]">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {left.map((item) => (
                <li key={item.label}>
                  <NavLink href={item.href} className={navLinkClass}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <Wordmark site={site} className="lg:justify-self-center" />
          <div className="flex items-center justify-end gap-7">
            {right.length ? (
              <nav aria-label="More" className="hidden lg:block">
                <ul className="flex items-center gap-7">
                  {right.map((item) => (
                    <li key={item.label}>
                      <NavLink href={item.href} className={navLinkClass}>
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
            {site.navigation.cta ? (
              <span className="hidden sm:block">
                <CtaButton site={site} cta={site.navigation.cta} className="h-10 px-5 text-sm" />
              </span>
            ) : null}
            <MobileNav
              title={site.business.name}
              items={nav.items}
              cta={nav.cta}
              template="worship"
              triggerClassName="lg:hidden -mr-2"
              footer={site.business.contact.phone}
            />
          </div>
        </div>
      </header>
    </>
  );
}

/** Round, slowly spinning text badge linking to the main call to action. */
function SpinBadge({ site, className }: { site: ResolvedSite; className?: string }) {
  const id = useId();
  const cta = site.navigation.cta ?? site.content.hero.primaryCta;
  const link = ctaHref(site, cta);
  const label = cta.label.toUpperCase();
  return (
    <SmartLink
      href={link.href}
      external={link.external}
      className={cn(
        "group flex aspect-square items-center justify-center rounded-full bg-bg text-fg shadow-[0_18px_40px_-20px_rgb(0_0_0/0.5)] ring-1 ring-fg",
        className,
      )}
    >
      <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <path id={id} d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0" />
        </defs>
        <text className="fill-current text-[10px] font-semibold">
          <textPath href={`#${id}`} textLength="279" lengthAdjust="spacing">
            {`${label} • ${label} • `}
          </textPath>
        </text>
      </svg>
      <span
        aria-hidden="true"
        className="flex size-[44%] items-center justify-center rounded-full border border-current transition-colors group-hover:bg-fg group-hover:text-bg"
      >
        <Icon name="arrow-up-right" className="size-5" />
      </span>
      <span className="sr-only">{cta.label}</span>
    </SmartLink>
  );
}

export function WorshipHero({ site }: { site: ResolvedSite }) {
  const hero = site.content.hero;
  // Let the image sit half over the next section when that section is dark.
  const darkNext = darkSections.includes(site.homeSections[0]);
  return (
    <section aria-labelledby="hero-title" className="tex-paper relative overflow-hidden">
      <div className="hero-enter container-site pt-14 pb-14 text-center sm:pt-20 lg:pt-24 lg:pb-20">
        {hero.eyebrow ? <ScriptEyebrow className="text-[1.9rem] sm:text-[2.4rem]">{hero.eyebrow}</ScriptEyebrow> : null}
        <h1
          id="hero-title"
          className="mx-auto max-w-4xl text-[2.6rem] leading-[1.03] font-extrabold tracking-[-0.04em] sm:text-7xl lg:text-[5.4rem]"
        >
          <RichTitle text={hero.title} template="worship" />
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">{hero.subtitle}</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <CtaButton site={site} cta={hero.primaryCta} />
          {hero.secondaryCta ? <CtaButton site={site} cta={hero.secondaryCta} variant="secondary" /> : null}
        </div>
        {hero.highlights?.length ? (
          <ul className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[0.72rem] font-bold tracking-[0.14em] text-muted uppercase">
            {hero.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <div className="relative">
        {darkNext ? <div aria-hidden="true" className="tex-grunge absolute inset-x-0 bottom-0 h-1/2" /> : null}
        <div className="container-site relative">
          <div className="hero-media" data-mono>
            <Media
              image={hero.image}
              aspect="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[16/8]"
              sizes="(min-width: 1280px) 75rem, 100vw"
              priority
              className="rounded-media"
            />
          </div>
          <SpinBadge site={site} className="absolute -top-12 right-3 w-24 sm:-top-16 sm:right-8 sm:w-32 lg:-right-2 lg:w-36" />
        </div>
        {darkNext ? null : <div className="h-16 sm:h-20" />}
      </div>
    </section>
  );
}

export function WorshipFooter({ site }: { site: ResolvedSite }) {
  const nav = getNavData(site);
  const { business } = site;
  const { phone, email, address } = business.contact;
  const isChurch = business.category === "church";

  const strip: { icon: IconName; title: string; body: React.ReactNode }[] = [];
  if (address) {
    strip.push({
      icon: "map-pin",
      title: isChurch ? "Worship with us" : "Visit us",
      body: <address className="not-italic whitespace-pre-line">{address}</address>,
    });
  }
  if (phone) {
    strip.push({
      icon: "phone",
      title: "Give us a call",
      body: (
        <a href={telHref(phone)} className="font-bold text-ink-fg hover:underline hover:underline-offset-4">
          {phone}
        </a>
      ),
    });
  }
  if (email) {
    strip.push({
      icon: "mail",
      title: "Send us an email",
      body: (
        <a href={`mailto:${email}`} className="font-bold break-all text-ink-fg hover:underline hover:underline-offset-4">
          {email}
        </a>
      ),
    });
  }

  return (
    <footer data-tone="dark" className="tex-grunge border-t border-ink-fg/10 text-ink-fg">
      {strip.length ? (
        <div className="border-b border-ink-fg/15">
          <ul
            className={cn(
              "container-site grid divide-y divide-ink-fg/15 md:divide-x md:divide-y-0",
              strip.length === 3 ? "md:grid-cols-3" : strip.length === 2 ? "md:grid-cols-2" : "",
            )}
          >
            {strip.map((item) => (
              <li key={item.title} className="flex gap-4 py-8 md:px-8 md:first:pl-0 md:last:pr-0">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-fg">
                  <Icon name={item.icon} className="size-5" strokeWidth={1.9} />
                </span>
                <div className="min-w-0 text-ink-fg/75">
                  <h2 className="mb-1 text-lg font-extrabold text-ink-fg">{item.title}</h2>
                  {item.body}
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <div className="container-site grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="sm:col-span-2 lg:col-span-4">
          <Wordmark site={site} onDark />
          <p className="mt-5 max-w-sm leading-relaxed text-ink-fg/70">{business.description}</p>
          <SocialLinks
            site={site}
            className="mt-6"
            linkClassName="size-9 rounded-chip bg-ink-fg text-ink hover:bg-accent hover:text-accent-fg hover:opacity-100"
            iconClassName="size-[1.05rem]"
          />
        </div>
        <nav aria-label="Footer" className="lg:col-span-4 lg:col-start-6">
          <h2 className="text-[0.72rem] font-semibold tracking-[0.18em] text-ink-fg/75 uppercase">Pages</h2>
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3">
            {nav.items.map((item) => (
              <li key={item.label}>
                <SmartLink href={item.href} className="font-display text-xl font-extrabold tracking-[-0.01em] hover:text-accent">
                  {item.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </nav>
        {business.openingHours.length ? (
          <div className="lg:col-span-3 lg:col-start-10">
            <h2 className="text-[0.72rem] font-semibold tracking-[0.18em] text-ink-fg/75 uppercase">
              {isChurch ? "Gathering times" : "Opening hours"}
            </h2>
            <dl className="mt-6 space-y-4">
              {business.openingHours.map((row) => (
                <div key={row.days}>
                  <dt className="font-display font-extrabold">{row.days}</dt>
                  <dd className="text-ink-fg/70">{row.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </div>
      <div className="container-site">
        <div className="flex flex-col items-center gap-1 border-t border-ink-fg/15 py-7 text-center text-sm text-ink-fg/70 sm:flex-row sm:justify-center sm:gap-3">
          <p>
            © {currentYear} {business.name}
          </p>
          {business.legalLine ? (
            <p>
              <span aria-hidden="true" className="mr-3 hidden sm:inline">
                ·
              </span>
              {business.legalLine}
            </p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
