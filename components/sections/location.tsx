import { DirectionsLink, MapEmbed, mapQueryFor } from "@/components/shared/map-embed";
import { OpeningHoursList } from "@/components/shared/opening-hours";
import { buttonClass } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/ui/section";
import { cn } from "@/lib/utils";
import type { SectionProps } from "./shared";

export function LocationSection({ site, index }: SectionProps) {
  const location = site.content.location;
  const { contact, openingHours, name } = site.business;
  const query = mapQueryFor(contact.mapQuery, contact.address);
  if (!location || !query) return null;
  const t = site.template.id;
  const heading = { eyebrow: location.eyebrow, title: location.title, intro: location.intro };
  const mapTitle = `Map showing the location of ${name}`;

  const details = (labelClass: string, valueClass = "") => (
    <>
      {contact.address ? (
        <div>
          <h3 className={labelClass}>Address</h3>
          <address className={cn("mt-3 not-italic whitespace-pre-line", valueClass)}>{contact.address}</address>
          {location.directions ? <p className="mt-2 text-sm opacity-75">{location.directions}</p> : null}
        </div>
      ) : null}
      {openingHours.length ? (
        <div>
          <h3 className={labelClass}>Opening hours</h3>
          <OpeningHoursList hours={openingHours} className={cn("mt-3", valueClass)} />
        </div>
      ) : null}
    </>
  );

  if (t === "editorial") {
    return (
      <Section site={site} id="location">
        <div className="container-site">
          <SectionHeader site={site} id="location" heading={heading} index={index} />
          <MapEmbed query={query} title={mapTitle} className="aspect-[4/3] sm:aspect-[21/9]" muted />
          <div className="mt-10 grid gap-10 sm:grid-cols-3">
            {details("text-[0.72rem] font-semibold tracking-[0.16em] uppercase")}
            <div>
              <h3 className="text-[0.72rem] font-semibold tracking-[0.16em] uppercase">Directions</h3>
              <DirectionsLink query={query} className="mt-3 font-display text-xl underline-offset-4 hover:underline" />
            </div>
          </div>
        </div>
      </Section>
    );
  }

  if (t === "minimal") {
    return (
      <Section site={site} id="location">
        <div className="container-site">
          <SectionHeader site={site} id="location" heading={heading} />
          <div className="grid gap-10 lg:ml-[25%] lg:grid-cols-[1fr_1.6fr]">
            <div className="space-y-8 text-sm">
              {details("text-muted")}
              <DirectionsLink query={query} className="underline-offset-4 hover:underline" />
            </div>
            <MapEmbed query={query} title={mapTitle} className="aspect-[4/3] rounded-media" muted />
          </div>
        </div>
      </Section>
    );
  }

  if (t === "bold") {
    return (
      <Section site={site} id="location" tone="surface">
        <div className="container-site">
          <SectionHeader site={site} id="location" heading={heading} />
          <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
            <MapEmbed query={query} title={mapTitle} className="aspect-[4/3] rounded-card border-2 border-ink lg:aspect-auto lg:min-h-[26rem]" />
            <div className="flex flex-col gap-8 rounded-card border-2 border-ink bg-bg p-7">
              {details("text-sm font-extrabold uppercase tracking-wide", "text-lg font-medium")}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonClass("bold", "primary"), "mt-auto w-full")}
              >
                Get directions<span className="sr-only"> (opens Google Maps)</span>
              </a>
            </div>
          </div>
        </div>
      </Section>
    );
  }

  if (t === "luxury") {
    return (
      <Section site={site} id="location" tone="dark">
        <div className="container-site">
          <SectionHeader site={site} id="location" heading={heading} tone="dark" align="center" />
          <MapEmbed query={query} title={mapTitle} className="aspect-[4/3] opacity-90 sm:aspect-[21/8]" muted />
          <div className="mx-auto mt-14 grid max-w-3xl gap-12 text-center sm:grid-cols-2 [&_dl>div]:justify-center [&_dl>div]:gap-3">
            {details("text-[0.68rem] tracking-[0.3em] text-accent uppercase", "font-light text-ink-fg/85")}
          </div>
          <div className="mt-12 text-center">
            <DirectionsLink query={query} className="text-[0.7rem] tracking-[0.28em] uppercase underline-offset-8 hover:underline" />
          </div>
        </div>
      </Section>
    );
  }

  return (
    <Section site={site} id="location">
      <div className="container-site">
        <SectionHeader site={site} id="location" heading={heading} />
        <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <MapEmbed query={query} title={mapTitle} className="aspect-[4/3] rounded-media lg:aspect-auto lg:min-h-[24rem]" />
          <div className="flex flex-col gap-8 rounded-media bg-surface p-7">
            {details("text-sm font-semibold text-primary")}
            <DirectionsLink query={query} className="mt-auto font-semibold text-primary hover:underline hover:underline-offset-4" />
          </div>
        </div>
      </div>
    </Section>
  );
}
