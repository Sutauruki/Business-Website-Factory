import { Icon } from "@/components/ui/icon";
import { Media } from "@/components/ui/media";
import { Section, SectionHeader } from "@/components/ui/section";
import { cn, pad } from "@/lib/utils";
import type { SectionProps } from "./shared";

export function FeaturesSection({ site, index }: SectionProps) {
  const features = site.content.features;
  if (!features) return null;
  const t = site.template.id;
  const heading = { eyebrow: features.eyebrow, title: features.title, intro: features.intro };

  if (t === "modern" && site.version.id === "bento") {
    // Bento tiles: the first feature spans two columns and gets the brand colour.
    return (
      <Section site={site} id="features">
        <div className="container-site">
          <SectionHeader site={site} id="features" heading={heading} />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {features.items.map((item, i) => (
              <li
                key={item.title}
                data-tone={i === 0 ? "primary" : undefined}
                className={cn(
                  "flex flex-col justify-between gap-10 rounded-[1.75rem] p-7",
                  i === 0 ? "bg-primary text-primary-fg sm:col-span-2 lg:row-span-2" : "bg-surface ring-1 ring-line",
                )}
              >
                <span className={cn("inline-flex size-12 items-center justify-center rounded-2xl", i === 0 ? "bg-primary-fg/15" : "bg-bg text-primary")}>
                  <Icon name={item.icon ?? "sparkle"} />
                </span>
                <div>
                  <h3 className={cn("font-semibold tracking-[-0.02em]", i === 0 ? "text-3xl sm:text-4xl" : "text-lg")}>{item.title}</h3>
                  <p className={cn("mt-2 leading-relaxed", i === 0 ? "max-w-md text-lg opacity-85" : "text-muted")}>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    );
  }

  if (t === "editorial") {
    return (
      <Section site={site} id="features">
        <div className="container-site">
          <SectionHeader site={site} id="features" heading={heading} index={index} />
          <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
            {features.items.map((item, i) => (
              <li key={item.title} className="lg:px-8 lg:first:pl-0 lg:last:pr-0">
                <p className="text-sm text-muted tabular-nums">{pad(i)}</p>
                <h3 className="mt-4 font-display text-[1.45rem] leading-snug font-light">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    );
  }

  if (t === "minimal") {
    return (
      <Section site={site} id="features" tone="surface">
        <div className="container-site">
          <SectionHeader site={site} id="features" heading={heading} />
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:ml-[25%]">
            {features.items.map((item) => (
              <li key={item.title} className="flex gap-4">
                <Icon name={item.icon ?? "check"} className="mt-0.5 size-5 shrink-0 text-muted" />
                <div>
                  <h3 className="font-medium">{item.title}</h3>
                  <p className="mt-1.5 text-muted">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    );
  }

  if (t === "bold") {
    return (
      <Section site={site} id="features" tone="dark">
        <div className="container-site">
          <SectionHeader site={site} id="features" heading={heading} tone="dark" />
          <ul className="grid gap-px overflow-hidden rounded-card border-2 border-ink-fg/15 bg-ink-fg/15 sm:grid-cols-2 lg:grid-cols-4">
            {features.items.map((item) => (
              <li key={item.title} className="bg-ink p-7">
                <Icon name={item.icon ?? "zap"} className="size-9 text-accent" strokeWidth={1.8} />
                <h3 className="mt-6 text-xl font-extrabold tracking-[-0.02em]">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-fg/70">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    );
  }

  if (t === "luxury" && site.version.id === "noir") {
    // Title and a photo on the left, a ruled list on the right.
    const image = site.content.about?.secondaryImage ?? site.content.hero.secondaryImage;
    return (
      <Section site={site} id="features">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-0">
          <div className="lg:border-r lg:border-line lg:pr-16">
            <SectionHeader site={site} id="features" heading={{ title: heading.title, intro: heading.intro }} className="mb-10 [&>div]:mt-0 [&>div]:block" />
            {image ? <Media image={image} aspect="aspect-[16/10]" sizes="(min-width: 1024px) 40vw, 100vw" className="rounded-media" /> : null}
          </div>
          <ul className="lg:pl-16">
            {features.items.map((item) => (
              <li key={item.title} className="border-b border-line py-7 first:pt-0">
                <h3 className="flex items-center gap-3 font-display text-base font-normal tracking-[-0.01em]">
                  <Icon name={item.icon ?? "sparkle"} className="size-4 shrink-0" strokeWidth={1.5} />
                  {item.title}
                </h3>
                <p className="mt-3 max-w-md pl-7 text-sm leading-relaxed text-muted">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    );
  }

  if (t === "luxury") {
    return (
      <Section site={site} id="features" tone="surface">
        <div className="container-site">
          <SectionHeader site={site} id="features" heading={heading} align="center" />
          <ul className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {features.items.map((item) => (
              <li key={item.title} className="text-center">
                <Icon name={item.icon ?? "sparkle"} className="mx-auto size-8 text-accent" strokeWidth={1} />
                <h3 className="mt-6 font-display text-2xl font-light">{item.title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-[1.8] font-light text-muted">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    );
  }

  return (
    <Section site={site} id="features">
      <div className="container-site">
        <SectionHeader site={site} id="features" heading={heading} align="center" />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.items.map((item) => (
            <li key={item.title} className="rounded-card border border-line p-6">
              <span className="inline-flex size-11 items-center justify-center rounded-card bg-primary/10 text-primary">
                <Icon name={item.icon ?? "sparkle"} />
              </span>
              <h3 className="mt-5 text-lg font-bold tracking-[-0.01em]">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
