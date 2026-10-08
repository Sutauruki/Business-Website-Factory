import { CtaButton } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Section, SectionHeader } from "@/components/ui/section";
import type { Cta, PricingPlan } from "@/lib/types";
import { planOrder } from "@/lib/commerce";
import { cn } from "@/lib/utils";
import type { SectionProps } from "./shared";

function planCta(plan: PricingPlan): Cta {
  return plan.cta ?? { label: "Get started", action: "whatsapp", message: `Hello, I'm interested in the ${plan.name} option.` };
}

export function PricingSection({ site, index }: SectionProps) {
  const pricing = site.content.pricing;
  if (!pricing) return null;
  const t = site.template.id;
  const heading = { eyebrow: pricing.eyebrow, title: pricing.title, intro: pricing.intro };
  const cols = pricing.plans.length >= 3 ? "lg:grid-cols-3" : "lg:grid-cols-2 lg:max-w-4xl lg:mx-auto";
  const note = pricing.note ? <p className="mt-10 text-center text-sm opacity-80">{pricing.note}</p> : null;

  if (t === "editorial") {
    return (
      <Section site={site} id="pricing">
        <div className="container-site">
          <SectionHeader site={site} id="pricing" heading={heading} index={index} />
          <div className={cn("grid gap-10 md:grid-cols-2", cols)}>
            {pricing.plans.map((plan) => (
              <article key={plan.name} className={cn("flex flex-col border-t pt-6", plan.highlighted ? "border-primary border-t-[3px]" : "border-fg")}>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[0.78rem] font-semibold tracking-[0.16em] uppercase">{plan.name}</h3>
                  {plan.highlighted ? <span className="text-xs text-primary italic">Recommended</span> : null}
                </div>
                <p className="mt-6 font-display text-5xl font-light tracking-[-0.02em]">
                  {plan.price}
                  {plan.period ? <span className="ml-2 align-middle text-base text-muted">{plan.period}</span> : null}
                </p>
                {plan.description ? <p className="mt-4 text-muted">{plan.description}</p> : null}
                <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6 text-[0.95rem]">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <CtaButton site={site} cta={planCta(plan)} order={planOrder(plan)} payLabel="Pay now" variant={plan.highlighted ? "primary" : "secondary"} className="mt-8 self-start" />
              </article>
            ))}
          </div>
          {note}
        </div>
      </Section>
    );
  }

  if (t === "minimal") {
    return (
      <Section site={site} id="pricing">
        <div className="container-site">
          <SectionHeader site={site} id="pricing" heading={heading} />
          <div className={cn("grid border-line md:grid-cols-2 lg:ml-[25%]", pricing.plans.length >= 3 && "lg:grid-cols-3")}>
            {pricing.plans.map((plan) => (
              <article key={plan.name} className="flex flex-col border-t border-line py-8 md:border-t-0 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0">
                <h3 className="text-sm text-muted">
                  {plan.name}
                  {plan.highlighted ? <span className="ml-2 text-fg">· Popular</span> : null}
                </h3>
                <p className="mt-3 text-3xl font-medium tracking-[-0.03em]">
                  {plan.price}
                  {plan.period ? <span className="ml-1.5 text-sm font-normal text-muted">{plan.period}</span> : null}
                </p>
                {plan.description ? <p className="mt-3 text-sm text-muted">{plan.description}</p> : null}
                <ul className="mt-6 flex-1 space-y-2 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <Icon name="check" className="mt-0.5 size-4 shrink-0 text-muted" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <CtaButton site={site} cta={planCta(plan)} order={planOrder(plan)} payLabel="Pay now" variant={plan.highlighted ? "primary" : "secondary"} className="mt-8 self-start" />
              </article>
            ))}
          </div>
          {note}
        </div>
      </Section>
    );
  }

  if (t === "bold") {
    return (
      <Section site={site} id="pricing" tone="surface">
        <div className="container-site">
          <SectionHeader site={site} id="pricing" heading={heading} align="center" />
          <div className={cn("grid items-start gap-6 md:grid-cols-2", cols)}>
            {pricing.plans.map((plan) => (
              <article
                key={plan.name}
                className={cn(
                  "relative flex flex-col rounded-card border-2 border-ink p-7",
                  plan.highlighted ? "bg-primary text-primary-fg shadow-[8px_8px_0_0_var(--brand-ink)] md:-mt-4" : "bg-bg",
                )}
                data-tone={plan.highlighted ? "primary" : undefined}
              >
                {plan.highlighted ? (
                  <span className="absolute -top-4 left-6 rounded-chip border-2 border-ink bg-accent px-3 py-1 text-xs font-extrabold text-accent-fg uppercase">
                    Best value
                  </span>
                ) : null}
                <h3 className="text-xl font-extrabold">{plan.name}</h3>
                {plan.description ? <p className="mt-2 text-sm opacity-80">{plan.description}</p> : null}
                <p className="mt-6 font-display text-5xl font-extrabold tracking-[-0.04em]">
                  {plan.price}
                  {plan.period ? <span className="ml-1 text-base font-semibold">{plan.period}</span> : null}
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3 font-medium">
                      <Icon name="check" className="mt-0.5 size-5 shrink-0" strokeWidth={2.4} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <CtaButton
                  site={site}
                  cta={planCta(plan)} order={planOrder(plan)} payLabel="Pay now"
                  variant={plan.highlighted ? "primary" : "secondary"}
                  tone={plan.highlighted ? "dark" : "light"}
                  className="mt-8 w-full"
                />
              </article>
            ))}
          </div>
          {note}
        </div>
      </Section>
    );
  }

  if (t === "worship") {
    return (
      <section id="pricing" aria-labelledby="pricing-title" className="tex-paper pb-20 sm:pb-24 lg:pb-28">
        <div data-tone="dark" className="tex-grunge pt-20 pb-36 text-ink-fg sm:pt-24 sm:pb-40 lg:pt-28">
          <div className="container-site">
            <SectionHeader site={site} id="pricing" heading={heading} tone="dark" align="center" className="mb-0 sm:mb-0" />
          </div>
        </div>
        <div className="container-site -mt-24 sm:-mt-28">
          <div
            className={cn(
              "mx-auto grid gap-5 sm:grid-cols-2",
              pricing.plans.length === 3 ? "max-w-6xl lg:grid-cols-3" : "max-w-4xl",
            )}
          >
            {pricing.plans.map((plan) => (
              <article
                key={plan.name}
                className={cn(
                  "flex flex-col items-center rounded-media bg-surface p-8 text-center shadow-[0_24px_60px_-34px_rgb(0_0_0/0.5)] sm:p-10",
                  plan.highlighted && "ring-2 ring-accent",
                )}
              >
                <h3 className="text-[0.75rem] font-bold tracking-[0.16em] text-muted uppercase">{plan.name}</h3>
                <p className="mt-3 font-display text-[2.6rem] leading-none font-extrabold tracking-[-0.035em] sm:text-5xl">
                  {plan.price}
                  {plan.period ? <span className="ml-1.5 text-base font-semibold tracking-normal text-muted">{plan.period}</span> : null}
                </p>
                {plan.description ? <p className="mt-4 max-w-xs leading-relaxed text-muted">{plan.description}</p> : null}
                {plan.features.length ? (
                  <ul className="mt-5 space-y-2 text-sm">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex justify-center gap-2">
                        <Icon name="check" className="mt-0.5 size-4 shrink-0" strokeWidth={2.2} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <div className="mt-auto w-full pt-7">
                  <CtaButton site={site} cta={planCta(plan)} order={planOrder(plan)} payLabel="Pay now" className="w-full" />
                </div>
              </article>
            ))}
          </div>
          {pricing.note ? <p className="mx-auto mt-12 max-w-xl text-center leading-relaxed text-muted">{pricing.note}</p> : null}
        </div>
      </section>
    );
  }

  if (t === "luxury") {
    return (
      <Section site={site} id="pricing" tone="dark">
        <div className="container-site">
          <SectionHeader site={site} id="pricing" heading={heading} tone="dark" align="center" />
          <div className={cn("grid gap-px bg-ink-fg/10 md:grid-cols-2", cols)}>
            {pricing.plans.map((plan) => (
              <article key={plan.name} className="flex flex-col bg-ink p-8 text-center sm:p-10">
                <h3 className="text-[0.7rem] tracking-[0.32em] text-accent uppercase">{plan.name}</h3>
                <p className="mt-6 font-display text-5xl font-light">{plan.price}</p>
                {plan.period ? <p className="mt-2 text-[0.7rem] tracking-[0.24em] text-ink-fg/75 uppercase">{plan.period}</p> : null}
                {plan.description ? <p className="mx-auto mt-6 max-w-xs text-sm leading-[1.8] font-light text-ink-fg/70">{plan.description}</p> : null}
                <ul className="mt-8 flex-1 space-y-3 text-sm font-light text-ink-fg/85">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <CtaButton site={site} cta={planCta(plan)} order={planOrder(plan)} payLabel="Pay now" tone="dark" variant={plan.highlighted ? "primary" : "secondary"} className="mx-auto mt-10" />
              </article>
            ))}
          </div>
          {note}
        </div>
      </Section>
    );
  }

  return (
    <Section site={site} id="pricing" tone="surface">
      <div className="container-site">
        <SectionHeader site={site} id="pricing" heading={heading} align="center" />
        <div className={cn("grid items-stretch gap-5 md:grid-cols-2", cols)}>
          {pricing.plans.map((plan) => (
            <article
              key={plan.name}
              data-tone={plan.highlighted ? "dark" : undefined}
              className={cn(
                "flex flex-col rounded-media border p-7 sm:p-8",
                plan.highlighted ? "border-ink bg-ink text-ink-fg" : "border-line bg-bg",
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-bold">{plan.name}</h3>
                {plan.highlighted ? <span className="rounded-btn bg-accent px-3 py-1 text-xs font-semibold text-accent-fg">Most popular</span> : null}
              </div>
              {plan.description ? <p className="mt-2 text-sm opacity-75">{plan.description}</p> : null}
              <p className="mt-6 font-display text-4xl font-extrabold tracking-[-0.03em]">
                {plan.price}
                {plan.period ? <span className="ml-1.5 text-base font-medium opacity-80">{plan.period}</span> : null}
              </p>
              <ul className="mt-6 flex-1 space-y-3 text-[0.95rem]">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <Icon name="check" className={cn("mt-0.5 size-5 shrink-0", plan.highlighted ? "text-accent" : "text-primary")} strokeWidth={2} />
                    {feature}
                  </li>
                ))}
              </ul>
              <CtaButton
                site={site}
                cta={planCta(plan)} order={planOrder(plan)} payLabel="Pay now"
                variant={plan.highlighted ? "primary" : "secondary"}
                tone={plan.highlighted ? "dark" : "light"}
                className="mt-8 w-full"
              />
            </article>
          ))}
        </div>
        {note}
      </div>
    </Section>
  );
}
