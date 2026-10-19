import { buttonClass, CtaButton } from "@/components/ui/button";
import { Icon, WhatsAppMark } from "@/components/ui/icon";
import { Media } from "@/components/ui/media";
import { Section, SectionHeader } from "@/components/ui/section";
import { SmartLink } from "@/components/ui/smart-link";
import { pageHref, sitePath, whatsappHref } from "@/lib/links";
import type { ResolvedSite } from "@/lib/resolve-site";
import type { ServiceItem } from "@/lib/types";
import { cn, pad } from "@/lib/utils";
import { ArrowLink, type SectionProps } from "./shared";

function enquiryLink(site: ResolvedSite, item: ServiceItem) {
  const wa = whatsappHref(site, item.whatsappMessage ?? `Hello, I'd like to ask about ${item.title}.`);
  return wa ? { href: wa, external: true } : { href: sitePath(site, "/#contact"), external: false };
}

export function ServicesSection({ site, index, context = "home" }: SectionProps) {
  const services = site.content.services;
  if (!services) return null;
  const t = site.template.id;
  const viewAll = context === "home" ? pageHref(site, "services") : null;
  const heading = { eyebrow: services.eyebrow, title: services.title, intro: services.intro };

  if (t === "editorial" && site.version.id === "gazette") {
    // Newspaper columns with rules between them; each service is a short article.
    return (
      <Section site={site} id="services">
        <div className="container-site">
          <SectionHeader site={site} id="services" heading={heading} index={index} aside={viewAll ? <ArrowLink href={viewAll}>All services</ArrowLink> : null} />
          <div className="gap-10 [column-rule:1px_solid_var(--brand-border)] sm:columns-2 lg:columns-3">
            {services.items.map((item) => {
              const link = enquiryLink(site, item);
              return (
                <article key={item.title} className="mb-10 break-inside-avoid">
                  {item.image ? <Media image={item.image} aspect="aspect-[3/2]" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" /> : null}
                  <h3 className="mt-4 font-display text-2xl leading-tight font-bold">{item.title}</h3>
                  {item.price ? <p className="mt-1 text-[0.72rem] font-semibold tracking-[0.14em] text-primary uppercase">{item.price}</p> : null}
                  <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
                  <SmartLink href={link.href} external={link.external} className="mt-3 inline-block text-sm font-semibold underline underline-offset-4 hover:text-primary">
                    Enquire<span className="sr-only"> about {item.title}</span> →
                  </SmartLink>
                </article>
              );
            })}
          </div>
        </div>
      </Section>
    );
  }

  if (t === "editorial") {
    return (
      <Section site={site} id="services">
        <div className="container-site">
          <SectionHeader
            site={site}
            id="services"
            heading={heading}
            index={index}
            aside={viewAll ? <ArrowLink href={viewAll}>All services</ArrowLink> : null}
          />
          <ol>
            {services.items.map((item, i) => {
              const link = enquiryLink(site, item);
              return (
                <li key={item.title} className="grid gap-3 border-t border-line py-8 sm:grid-cols-12 sm:gap-6 last:border-b">
                  <span className="text-sm text-muted tabular-nums sm:col-span-1">{pad(i)}</span>
                  <h3 className="font-display text-2xl leading-tight font-light sm:col-span-4 sm:text-[1.75rem]">{item.title}</h3>
                  <p className="leading-relaxed text-muted sm:col-span-5">{item.description}</p>
                  <div className="flex items-start justify-between gap-4 sm:col-span-2 sm:flex-col sm:items-end">
                    {item.price ? <span className="font-display text-lg">{item.price}</span> : <span />}
                    <SmartLink
                      href={link.href}
                      external={link.external}
                      className="text-[0.72rem] font-semibold tracking-[0.16em] uppercase underline-offset-4 hover:underline"
                    >
                      Enquire<span className="sr-only"> about {item.title}</span>
                    </SmartLink>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Section>
    );
  }

  if (t === "minimal") {
    return (
      <Section site={site} id="services">
        <div className="container-site">
          <SectionHeader site={site} id="services" heading={heading} aside={viewAll ? <ArrowLink href={viewAll}>All services</ArrowLink> : null} />
          <ul className="lg:ml-[25%]">
            {services.items.map((item) => {
              const link = enquiryLink(site, item);
              return (
                <li key={item.title} className="grid gap-2 border-t border-line py-7 sm:grid-cols-[1fr_1.4fr_auto] sm:gap-8">
                  <h3 className="text-lg font-medium tracking-[-0.01em]">{item.title}</h3>
                  <p className="text-muted">{item.description}</p>
                  <div className="flex items-baseline gap-5 text-sm sm:flex-col sm:items-end sm:gap-1">
                    {item.price ? <span className="font-medium">{item.price}</span> : null}
                    <SmartLink href={link.href} external={link.external} className="text-muted underline-offset-4 hover:text-fg hover:underline">
                      Enquire<span className="sr-only"> about {item.title}</span>
                    </SmartLink>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>
    );
  }

  if (t === "bold") {
    return (
      <Section site={site} id="services">
        <div className="container-site">
          <SectionHeader site={site} id="services" heading={heading} aside={viewAll ? <ArrowLink href={viewAll} className="text-lg font-bold">See all services</ArrowLink> : null} />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.items.map((item) => {
              const link = enquiryLink(site, item);
              return (
                <li key={item.title} className="flex flex-col rounded-card border-2 border-ink bg-bg p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex size-12 items-center justify-center rounded-chip bg-accent text-accent-fg">
                      <Icon name={item.icon ?? "sparkle"} className="size-6" strokeWidth={2} />
                    </span>
                    {item.price ? (
                      <span className="rounded-chip bg-primary px-3 py-1.5 text-sm font-bold text-primary-fg">{item.price}</span>
                    ) : null}
                  </div>
                  <h3 className="mt-6 text-2xl font-extrabold tracking-[-0.02em]">{item.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted">{item.description}</p>
                  <SmartLink
                    href={link.href}
                    external={link.external}
                    className={cn(buttonClass("bold", "secondary", "light"), "mt-6 h-12 w-full text-[0.95rem]")}
                  >
                    {link.external ? <WhatsAppMark className="size-5" /> : null}
                    Book now<span className="sr-only"> — {item.title}</span>
                  </SmartLink>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>
    );
  }

  if (t === "worship") {
    return (
      <Section site={site} id="services">
        <div className="container-site">
          <SectionHeader site={site} id="services" heading={heading} align="center" />
          <ul className="grid gap-5 sm:grid-cols-2">
            {services.items.map((item) => {
              const link = enquiryLink(site, item);
              const meta = [
                item.day ? { icon: "calendar" as const, text: item.day } : null,
                item.time ? { icon: "clock" as const, text: item.time } : null,
                item.price ? { icon: "tag" as const, text: item.price } : null,
              ].filter((entry) => entry !== null);
              return (
                <li
                  key={item.title}
                  className="group relative isolate flex min-h-[21rem] flex-col justify-end overflow-hidden rounded-media bg-ink p-6 text-white sm:min-h-[25rem] sm:p-8"
                >
                  {item.image ? (
                    <Media
                      image={item.image}
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="absolute inset-0 -z-10"
                      imageClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <span className="mb-auto inline-flex size-12 items-center justify-center rounded-full bg-accent text-accent-fg">
                      <Icon name={item.icon ?? "heart"} />
                    </span>
                  )}
                  <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/30 to-black/0" />
                  <h3 className="max-w-xs text-2xl leading-[1.12] font-extrabold tracking-[-0.02em] sm:text-[1.75rem]">
                    <SmartLink href={link.href} external={link.external} className="after:absolute after:inset-0">
                      {item.title}
                    </SmartLink>
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/80">{item.description}</p>
                  {meta.length ? (
                    <ul className="mt-4 flex flex-wrap items-center gap-3 text-[0.72rem] font-bold tracking-[0.12em] uppercase">
                      {meta.map((entry, i) => (
                        <li key={entry.text} className="flex items-center gap-3">
                          {i > 0 ? <span aria-hidden="true" className="h-px w-5 bg-white/60" /> : null}
                          <span className="flex items-center gap-1.5">
                            <Icon name={entry.icon} className="size-4" />
                            {entry.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>
          {site.navigation.cta || viewAll ? (
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              {site.navigation.cta ? <CtaButton site={site} cta={site.navigation.cta} /> : null}
              {viewAll ? (
                <SmartLink href={viewAll} className={buttonClass(t, "secondary", "light")}>
                  View all {services.eyebrow?.toLowerCase() ?? "services"}
                </SmartLink>
              ) : null}
            </div>
          ) : null}
        </div>
      </Section>
    );
  }

  if (t === "luxury" && site.version.id === "noir") {
    // Three tall photo cards with a quiet "Learn more" arrow underneath.
    return (
      <Section site={site} id="services">
        <div className="container-site">
          <SectionHeader site={site} id="services" heading={heading} />
          <ul className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {services.items.map((item) => {
              const link = enquiryLink(site, item);
              return (
                <li key={item.title} className="group relative">
                  {item.image ? (
                    <Media
                      image={item.image}
                      aspect="aspect-square"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="rounded-media"
                      imageClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  ) : null}
                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-lg font-normal tracking-[-0.02em]">{item.title}</h3>
                    {item.price ? <span className="shrink-0 text-xs text-muted">{item.price}</span> : null}
                  </div>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{item.description}</p>
                  <SmartLink href={link.href} external={link.external} className="mt-5 inline-flex items-center gap-2 text-[0.8rem] after:absolute after:inset-0 hover:opacity-70">
                    Learn more<span className="sr-only"> about {item.title}</span>
                    <Icon name="arrow-right" className="size-3.5" />
                  </SmartLink>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>
    );
  }

  if (t === "luxury" && site.version.id === "heritage") {
    // Alternating photo and text rows with an occupancy-style price table.
    return (
      <Section site={site} id="services">
        <div className="container-site">
          <SectionHeader site={site} id="services" heading={heading} />
          <ul className="space-y-16 sm:space-y-24">
            {services.items.map((item, i) => {
              const link = enquiryLink(site, item);
              const [amount, period] = (item.price ?? "").split(" / ");
              return (
                <li key={item.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                  {item.image ? (
                    <Media
                      image={item.image}
                      aspect="aspect-[4/3]"
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className={cn("rounded-[1.5rem] shadow-[0_24px_50px_-28px_rgba(59,42,29,0.6)]", i % 2 === 1 && "lg:order-2")}
                    />
                  ) : null}
                  <div className={cn(i % 2 === 1 && "lg:text-right")}>
                    <h3 className="font-display text-3xl sm:text-[2.2rem]">{item.title}</h3>
                    <p className={cn("mt-4 max-w-md leading-relaxed text-muted", i % 2 === 1 && "lg:ml-auto")}>{item.description}</p>
                    {item.price ? (
                      <table className={cn("mt-6 border-collapse text-sm", i % 2 === 1 && "lg:ml-auto")}>
                        <tbody>
                          <tr>
                            <th scope="row" className="border border-line bg-surface px-4 py-2 text-left font-medium">
                              Rate
                            </th>
                            <td className="border border-line px-4 py-2">{amount}</td>
                            {period ? <td className="border border-line px-4 py-2 text-muted">per {period}</td> : null}
                          </tr>
                        </tbody>
                      </table>
                    ) : null}
                    <SmartLink href={link.href} external={link.external} className={buttonClass("luxury", "primary", "light", "mt-7 h-10 px-6 text-sm", "heritage")}>
                      {link.external ? <WhatsAppMark className="size-4" /> : null}
                      Book now<span className="sr-only"> — {item.title}</span>
                    </SmartLink>
                  </div>
                </li>
              );
            })}
          </ul>
          {viewAll ? (
            <div className="mt-16 text-center">
              <ArrowLink href={viewAll}>All rooms & services</ArrowLink>
            </div>
          ) : null}
        </div>
      </Section>
    );
  }

  if (t === "luxury") {
    return (
      <Section site={site} id="services">
        <div className="container-site">
          <SectionHeader site={site} id="services" heading={heading} align="center" />
          <ul className="grid gap-px sm:grid-cols-2 lg:grid-cols-3">
            {services.items.map((item) => {
              const link = enquiryLink(site, item);
              return (
                <li key={item.title} className="group relative">
                  {item.image ? (
                    <Media
                      image={item.image}
                      aspect="aspect-[3/4]"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      imageClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="aspect-[3/4] bg-surface" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                    {item.price ? <p className="text-[0.68rem] tracking-[0.28em] text-white/75 uppercase">{item.price}</p> : null}
                    <h3 className="mt-2 font-display text-3xl font-light">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed font-light text-white/80">{item.description}</p>
                    <SmartLink
                      href={link.href}
                      external={link.external}
                      className="mt-5 inline-block text-[0.68rem] tracking-[0.28em] uppercase underline decoration-white/40 underline-offset-8 after:absolute after:inset-0 hover:decoration-white"
                    >
                      Enquire<span className="sr-only"> about {item.title}</span>
                    </SmartLink>
                  </div>
                </li>
              );
            })}
          </ul>
          {viewAll ? (
            <div className="mt-14 text-center">
              <ArrowLink href={viewAll} className="text-[0.72rem] tracking-[0.28em] uppercase">
                All services
              </ArrowLink>
            </div>
          ) : null}
        </div>
      </Section>
    );
  }

  // modern
  return (
    <Section site={site} id="services" tone="surface">
      <div className="container-site">
        <SectionHeader site={site} id="services" heading={heading} aside={viewAll ? <ArrowLink href={viewAll} className="text-primary">View all services</ArrowLink> : null} />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((item) => {
            const link = enquiryLink(site, item);
            return (
              <li key={item.title} className="group flex flex-col overflow-hidden rounded-card border border-line bg-bg">
                {item.image ? (
                  <Media
                    image={item.image}
                    aspect="aspect-[16/10]"
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                    imageClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : null}
                <div className="flex flex-1 flex-col p-6">
                  {!item.image ? (
                    <span className="mb-5 inline-flex size-11 items-center justify-center rounded-card bg-primary/10 text-primary">
                      <Icon name={item.icon ?? "sparkle"} />
                    </span>
                  ) : null}
                  <h3 className="text-xl font-bold tracking-[-0.015em]">{item.title}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-muted">{item.description}</p>
                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5">
                    <span className="font-semibold">{item.price ?? ""}</span>
                    <SmartLink
                      href={link.href}
                      external={link.external}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline hover:underline-offset-4"
                    >
                      Enquire<span className="sr-only"> about {item.title}</span>
                      <Icon name="arrow-right" className="size-4" />
                    </SmartLink>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
