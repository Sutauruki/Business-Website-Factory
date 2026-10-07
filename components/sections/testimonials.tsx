import { SampleNote } from "@/components/shared/sample-note";
import { Media } from "@/components/ui/media";
import { Section, SectionHeader } from "@/components/ui/section";
import { cn } from "@/lib/utils";
import { Stars, type SectionProps } from "./shared";

export function TestimonialsSection({ site, index }: SectionProps) {
  const testimonials = site.content.testimonials;
  if (!testimonials) return null;
  const t = site.template.id;
  const heading = { eyebrow: testimonials.eyebrow, title: testimonials.title, intro: testimonials.intro };
  const [first, ...rest] = testimonials.items;

  if (t === "editorial") {
    return (
      <Section site={site} id="testimonials" tone="surface">
        <div className="container-site">
          <SectionHeader site={site} id="testimonials" heading={heading} index={index} />
          {first ? (
            <figure className="mx-auto max-w-4xl text-center">
              <span aria-hidden="true" className="block font-display text-7xl leading-none text-primary">
                “
              </span>
              <blockquote className="font-display text-[1.7rem] leading-[1.35] font-light italic sm:text-4xl">{first.quote}</blockquote>
              <figcaption className="mt-8 text-[0.78rem] font-semibold tracking-[0.16em] uppercase">
                {first.name}
                {first.role ? <span className="font-normal text-muted"> — {first.role}</span> : null}
              </figcaption>
            </figure>
          ) : null}
          {rest.length ? (
            <div className="mt-16 grid gap-10 border-t border-line pt-10 md:grid-cols-2">
              {rest.map((item) => (
                <figure key={item.name + item.quote}>
                  <blockquote className="font-display text-xl leading-relaxed font-light">“{item.quote}”</blockquote>
                  <figcaption className="mt-4 text-sm">
                    <span className="font-semibold">{item.name}</span>
                    {item.role ? <span className="text-muted"> · {item.role}</span> : null}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : null}
          <SampleNote site={site} className="text-center" />
        </div>
      </Section>
    );
  }

  if (t === "minimal") {
    return (
      <Section site={site} id="testimonials">
        <div className="container-site">
          <SectionHeader site={site} id="testimonials" heading={heading} />
          <div className="grid gap-x-10 lg:ml-[25%] lg:grid-cols-2">
            {testimonials.items.map((item) => (
              <figure key={item.name + item.quote} className="border-t border-line py-8">
                <blockquote className="text-lg leading-relaxed tracking-[-0.01em]">“{item.quote}”</blockquote>
                <figcaption className="mt-5 text-sm text-muted">
                  {item.name}
                  {item.role ? `, ${item.role}` : ""}
                </figcaption>
              </figure>
            ))}
          </div>
          <SampleNote site={site} className="lg:ml-[25%]" />
        </div>
      </Section>
    );
  }

  if (t === "bold") {
    return (
      <Section site={site} id="testimonials" tone="primary">
        <div className="container-site">
          <SectionHeader site={site} id="testimonials" heading={heading} tone="primary" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.items.map((item) => (
              <figure key={item.name + item.quote} className="flex flex-col rounded-card border-2 border-ink bg-bg p-6 text-fg shadow-[6px_6px_0_0_var(--brand-ink)]">
                <Stars rating={item.rating ?? 5} className="text-accent [&_svg]:size-5" />
                <blockquote className="mt-4 flex-1 text-lg leading-relaxed font-medium">“{item.quote}”</blockquote>
                <figcaption className="mt-6 border-t-2 border-ink pt-4">
                  <span className="block font-extrabold">{item.name}</span>
                  {item.role ? <span className="text-sm text-muted">{item.role}</span> : null}
                </figcaption>
              </figure>
            ))}
          </div>
          <SampleNote site={site} />
        </div>
      </Section>
    );
  }

  if (t === "worship") {
    return (
      <Section site={site} id="testimonials">
        <div className="container-site">
          <SectionHeader site={site} id="testimonials" heading={heading} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.items.map((item) => (
              <figure
                key={item.name + item.quote}
                className="flex flex-col overflow-hidden rounded-media bg-surface shadow-[0_24px_50px_-34px_rgb(0_0_0/0.45)]"
              >
                {item.image ? <Media image={item.image} aspect="aspect-[4/3]" sizes="(min-width: 1024px) 26rem, (min-width: 768px) 50vw, 100vw" /> : null}
                <div className={cn("relative flex flex-1 flex-col p-6 sm:p-7", item.image && "pt-9")}>
                  <svg
                    viewBox="0 0 50 36"
                    aria-hidden="true"
                    className={cn("h-9 w-12 fill-current", item.image ? "absolute -top-5 left-6 sm:left-7" : "mb-5")}
                  >
                    <path d="M0 36V22.5C0 9.6 6.4 2.1 19.2 0l2.1 5.4C14.6 7.3 11.3 11 11.3 16.5H20V36H0Zm28 0V22.5C28 9.6 34.4 2.1 47.2 0l2.1 5.4c-6.7 1.9-10 5.6-10 11.1H48V36H28Z" />
                  </svg>
                  {item.rating ? <Stars rating={item.rating} className="mb-3 text-accent" /> : null}
                  <blockquote className="flex-1 leading-relaxed text-fg/80">{item.quote}</blockquote>
                  <figcaption className="mt-6">
                    <span className="block font-extrabold">{item.name}</span>
                    {item.role ? <span className="text-sm text-muted">{item.role}</span> : null}
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
          <SampleNote site={site} />
        </div>
      </Section>
    );
  }

  if (t === "luxury") {
    return (
      <Section site={site} id="testimonials">
        <div className="container-narrow text-center">
          <SectionHeader site={site} id="testimonials" heading={heading} align="center" />
          <div className="space-y-16">
            {testimonials.items.slice(0, 3).map((item, i) => (
              <figure key={item.name + item.quote}>
                <blockquote
                  className={cn(
                    "font-display leading-[1.35] font-light italic",
                    i === 0 ? "text-[1.85rem] sm:text-[2.6rem]" : "text-2xl text-fg/85 sm:text-[1.7rem]",
                  )}
                >
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 text-[0.68rem] tracking-[0.3em] uppercase">
                  <span aria-hidden="true" className="mx-auto mb-5 block h-px w-10 bg-accent" />
                  {item.name}
                  {item.role ? <span className="text-muted"> · {item.role}</span> : null}
                </figcaption>
              </figure>
            ))}
          </div>
          <SampleNote site={site} />
        </div>
      </Section>
    );
  }

  return (
    <Section site={site} id="testimonials" tone="surface">
      <div className="container-site">
        <SectionHeader site={site} id="testimonials" heading={heading} align="center" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.items.map((item) => (
            <figure key={item.name + item.quote} className="flex flex-col rounded-card bg-bg p-7">
              <Stars rating={item.rating ?? 5} className="text-accent" />
              <blockquote className="mt-5 flex-1 leading-relaxed">“{item.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span aria-hidden="true" className="inline-flex size-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {item.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-semibold">{item.name}</span>
                  {item.role ? <span className="text-sm text-muted">{item.role}</span> : null}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <SampleNote site={site} className="text-center" />
      </div>
    </Section>
  );
}
