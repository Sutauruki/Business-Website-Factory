import { CtaButton } from "@/components/ui/button";
import { Media } from "@/components/ui/media";
import { RichTitle } from "@/components/ui/rich-title";
import { ScriptEyebrow, Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";
import type { SectionProps } from "./shared";

export function CtaSection({ site }: SectionProps) {
  const cta = site.content.cta;
  if (!cta) return null;
  const t = site.template.id;

  const buttons = (tone: "light" | "dark", className = "") => (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      <CtaButton site={site} cta={cta.primaryCta} tone={tone} />
      {cta.secondaryCta ? <CtaButton site={site} cta={cta.secondaryCta} variant="secondary" tone={tone} /> : null}
    </div>
  );

  if (t === "editorial") {
    return (
      <Section site={site} id="cta" tone="dark">
        <div className="container-site text-center">
          {cta.eyebrow ? <p className="text-[0.75rem] font-semibold tracking-[0.16em] uppercase opacity-70">{cta.eyebrow}</p> : null}
          <h2 id="cta-title" className="mx-auto mt-6 max-w-4xl font-display text-[2.4rem] leading-[1.05] font-light tracking-[-0.02em] sm:text-6xl lg:text-7xl">
            <RichTitle text={cta.title} template={t} tone="dark" />
          </h2>
          {cta.intro ? <p className="mx-auto mt-6 max-w-xl text-lg opacity-75">{cta.intro}</p> : null}
          {buttons("dark", "mt-10 items-center justify-center")}
        </div>
      </Section>
    );
  }

  if (t === "minimal") {
    return (
      <Section site={site} id="cta">
        <div className="container-site">
          <div className="border-t border-line pt-12 lg:ml-[25%]">
            <h2 id="cta-title" className="max-w-3xl text-3xl leading-[1.1] font-medium tracking-[-0.03em] sm:text-5xl">
              <RichTitle text={cta.title} template={t} />
            </h2>
            {cta.intro ? <p className="mt-5 max-w-xl text-lg text-muted">{cta.intro}</p> : null}
            {buttons("light", "mt-8 sm:items-center")}
          </div>
        </div>
      </Section>
    );
  }

  if (t === "bold") {
    return (
      <Section site={site} id="cta" tone="primary">
        <div className="container-site grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 id="cta-title" className="text-[2.6rem] leading-[0.95] font-extrabold tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              <RichTitle text={cta.title} template={t} />
            </h2>
            {cta.intro ? <p className="mt-5 max-w-xl text-lg font-medium opacity-90">{cta.intro}</p> : null}
          </div>
          {buttons("dark", "lg:flex-col lg:items-stretch")}
        </div>
      </Section>
    );
  }

  if (t === "worship") {
    const text = (
      <>
        {cta.eyebrow ? <ScriptEyebrow>{cta.eyebrow}</ScriptEyebrow> : null}
        <h2 id="cta-title" className="text-[2.4rem] leading-[1.05] font-extrabold tracking-[-0.035em] sm:text-5xl lg:text-[3.6rem]">
          <RichTitle text={cta.title} template={t} tone="dark" />
        </h2>
        {cta.intro ? <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-fg/75">{cta.intro}</p> : null}
      </>
    );
    if (cta.image) {
      return (
        <section id="cta" aria-labelledby="cta-title" data-tone="dark" className="tex-grunge grid text-ink-fg lg:grid-cols-2">
          <Media image={cta.image} sizes="(min-width: 1024px) 50vw, 100vw" className="min-h-72 sm:min-h-96 lg:min-h-[34rem]" />
          <div data-reveal className="flex flex-col justify-center px-5 py-20 sm:px-8 lg:py-28 lg:pr-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:pl-16">
            <div className="max-w-xl">
              {text}
              {buttons("dark", "mt-9")}
            </div>
          </div>
        </section>
      );
    }
    return (
      <Section site={site} id="cta" tone="dark">
        <div className="container-site flex flex-col items-center text-center [&_p]:mx-auto">
          {text}
          {buttons("dark", "mt-9 justify-center")}
        </div>
      </Section>
    );
  }

  if (t === "luxury" && (site.version.id === "noir" || site.version.id === "heritage")) {
    // A rounded card: text on the left, the photo bleeding off the right.
    const noir = site.version.id === "noir";
    return (
      <Section site={site} id="cta">
        <div className="container-site">
          <div
            data-tone="dark"
            className={cn(
              "relative isolate grid overflow-hidden lg:min-h-[26rem] lg:grid-cols-2",
              noir ? "rounded-media bg-gradient-to-br from-surface to-ink text-ink-fg" : "rounded-[1.75rem] bg-ink text-ink-fg",
            )}
          >
            <div className="relative z-10 p-8 sm:p-12 lg:p-16">
              {cta.eyebrow && !noir ? <p className="text-xs tracking-[0.26em] uppercase opacity-75">{cta.eyebrow}</p> : null}
              <h2 id="cta-title" className={cn("mt-3 max-w-md font-display leading-[1.12]", noir ? "text-3xl font-normal tracking-[-0.03em] sm:text-[2.4rem]" : "text-3xl sm:text-[2.6rem]")}>
                <RichTitle text={cta.title} template={t} tone="dark" />
              </h2>
              {cta.intro ? <p className="mt-5 max-w-sm text-sm leading-relaxed opacity-80">{cta.intro}</p> : null}
              {buttons("dark", "mt-8")}
            </div>
            {cta.image ? (
              <div className="relative min-h-64">
                <Media image={cta.image} sizes="(min-width: 1024px) 50vw, 100vw" decorative className="absolute inset-0" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent lg:bg-gradient-to-r" />
              </div>
            ) : null}
          </div>
        </div>
      </Section>
    );
  }

  if (t === "luxury") {
    return (
      <section id="cta" aria-labelledby="cta-title" data-tone="dark" className="relative isolate overflow-hidden bg-ink text-ink-fg">
        {cta.image ? (
          <Media image={cta.image} sizes="100vw" decorative className="absolute inset-0 -z-10" imageClassName="opacity-45" />
        ) : null}
        <div className="container-narrow py-28 text-center sm:py-40">
          {cta.eyebrow ? <p className="text-[0.7rem] tracking-[0.32em] text-ink-fg/80 uppercase">{cta.eyebrow}</p> : null}
          <h2 id="cta-title" className="mt-6 font-display text-[2.6rem] leading-[1.02] font-light sm:text-7xl">
            <RichTitle text={cta.title} template={t} tone="dark" />
          </h2>
          {cta.intro ? <p className="mx-auto mt-6 max-w-lg leading-[1.9] font-light text-ink-fg/80">{cta.intro}</p> : null}
          {buttons("dark", "mt-12 items-center justify-center")}
        </div>
      </section>
    );
  }

  return (
    <Section site={site} id="cta">
      <div className="container-site">
        <div data-tone="dark" className="grid overflow-hidden rounded-media bg-ink text-ink-fg lg:grid-cols-2">
          <div className="p-8 sm:p-12 lg:p-16">
            {cta.eyebrow ? <p className="mb-4 text-sm font-semibold text-accent">{cta.eyebrow}</p> : null}
            <h2 id="cta-title" className="text-3xl leading-[1.1] font-bold tracking-[-0.025em] sm:text-[2.6rem]">
              <RichTitle text={cta.title} template={t} tone="dark" />
            </h2>
            {cta.intro ? <p className="mt-4 text-lg text-ink-fg/75">{cta.intro}</p> : null}
            {buttons("dark", "mt-8")}
          </div>
          {cta.image ? <Media image={cta.image} sizes="(min-width: 1024px) 50vw, 100vw" className="min-h-64 lg:min-h-full" /> : null}
        </div>
      </div>
    </Section>
  );
}
