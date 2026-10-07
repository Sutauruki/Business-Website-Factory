import { SampleNote } from "@/components/shared/sample-note";
import { Section, SectionHeader } from "@/components/ui/section";
import type { SectionProps } from "./shared";

export function StatsSection({ site, index }: SectionProps) {
  const stats = site.content.stats;
  if (!stats) return null;
  const t = site.template.id;
  const heading = { eyebrow: stats.eyebrow, title: stats.title, intro: stats.intro };
  const note = <SampleNote site={site}>Placeholder figures — use your client&apos;s real numbers.</SampleNote>;

  if (t === "editorial") {
    return (
      <Section site={site} id="stats">
        <div className="container-site">
          <SectionHeader site={site} id="stats" heading={heading} index={index} />
          <dl className="grid grid-cols-2 border-t border-line lg:grid-cols-4">
            {stats.items.map((item) => (
              <div key={item.label} className="border-b border-line py-8 pr-4 odd:border-r odd:pl-0 even:pl-6 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0">
                <dt className="order-2 mt-3 text-sm text-muted">{item.label}</dt>
                <dd className="font-display text-5xl font-light tracking-[-0.03em] sm:text-6xl">{item.value}</dd>
              </div>
            ))}
          </dl>
          {note}
        </div>
      </Section>
    );
  }

  if (t === "minimal") {
    return (
      <Section site={site} id="stats" className="!py-16 sm:!py-20">
        <div className="container-site">
          <dl className="grid grid-cols-2 gap-y-10 lg:ml-[25%] lg:grid-cols-4">
            {stats.items.map((item) => (
              <div key={item.label} className="flex flex-col-reverse gap-2">
                <dt className="text-sm text-muted">{item.label}</dt>
                <dd className="text-4xl font-medium tracking-[-0.04em]">{item.value}</dd>
              </div>
            ))}
          </dl>
          <div className="lg:ml-[25%]">{note}</div>
        </div>
      </Section>
    );
  }

  if (t === "bold") {
    return (
      <Section site={site} id="stats" tone="dark" className="!py-12 sm:!py-14" labelledBy="stats-label">
        <div className="container-site">
          <h2 id="stats-label" className="sr-only">
            {stats.title}
          </h2>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {stats.items.map((item) => (
              <div key={item.label} className="flex flex-col-reverse gap-1 border-l-4 border-accent pl-4">
                <dt className="text-sm font-medium text-ink-fg/75">{item.label}</dt>
                <dd className="font-display text-4xl font-extrabold tracking-[-0.04em] text-accent sm:text-5xl">{item.value}</dd>
              </div>
            ))}
          </dl>
          {note}
        </div>
      </Section>
    );
  }

  if (t === "worship") {
    return (
      <Section site={site} id="stats">
        <div className="container-site">
          <SectionHeader site={site} id="stats" heading={heading} align="center" />
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-media bg-line lg:grid-cols-4">
            {stats.items.map((item) => (
              <div key={item.label} className="flex flex-col-reverse gap-2 bg-surface px-5 py-9 text-center sm:py-11">
                <dt className="text-[0.72rem] font-bold tracking-[0.14em] text-muted uppercase">{item.label}</dt>
                <dd className="font-display text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">{item.value}</dd>
              </div>
            ))}
          </dl>
          <div className="text-center">{note}</div>
        </div>
      </Section>
    );
  }

  if (t === "luxury") {
    return (
      <Section site={site} id="stats" tone="dark">
        <div className="container-site">
          <SectionHeader site={site} id="stats" heading={heading} tone="dark" align="center" />
          <dl className="grid grid-cols-2 gap-y-12 lg:grid-cols-4 lg:divide-x lg:divide-ink-fg/15">
            {stats.items.map((item) => (
              <div key={item.label} className="flex flex-col-reverse gap-3 text-center">
                <dt className="text-[0.68rem] tracking-[0.3em] text-ink-fg/65 uppercase">{item.label}</dt>
                <dd className="font-display text-5xl font-light text-accent italic sm:text-6xl">{item.value}</dd>
              </div>
            ))}
          </dl>
          <div className="text-center">{note}</div>
        </div>
      </Section>
    );
  }

  return (
    <Section site={site} id="stats" tone="dark">
      <div className="container-site">
        <SectionHeader site={site} id="stats" heading={heading} tone="dark" />
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {stats.items.map((item) => (
            <div key={item.label} className="flex flex-col-reverse gap-2 border-t border-ink-fg/15 pt-6">
              <dt className="text-ink-fg/70">{item.label}</dt>
              <dd className="font-display text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">{item.value}</dd>
            </div>
          ))}
        </dl>
        {note}
      </div>
    </Section>
  );
}
