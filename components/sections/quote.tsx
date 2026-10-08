/**
 * A single large quote: a scripture verse, a founder's motto or a standout
 * review. Templates with an image-led style place it over a photo.
 */
import { Media } from "@/components/ui/media";
import { Section } from "@/components/ui/section";
import type { TemplateId } from "@/lib/types";
import { cn } from "@/lib/utils";
import type { SectionProps } from "./shared";

const styles: Record<Exclude<TemplateId, "worship" | "luxury">, { tone: "default" | "surface" | "primary"; quote: string; cite: string }> = {
  modern: {
    tone: "surface",
    quote: "font-display text-3xl leading-[1.15] font-bold tracking-[-0.025em] sm:text-5xl",
    cite: "text-sm font-semibold text-primary",
  },
  editorial: {
    tone: "default",
    quote: "font-display text-4xl leading-[1.15] font-light italic sm:text-6xl",
    cite: "text-[0.75rem] font-semibold tracking-[0.16em] uppercase",
  },
  minimal: {
    tone: "default",
    quote: "text-3xl leading-[1.2] font-medium tracking-[-0.03em] sm:text-4xl",
    cite: "text-sm text-muted",
  },
  bold: {
    tone: "primary",
    quote: "font-display text-4xl leading-[1] font-extrabold tracking-[-0.04em] sm:text-6xl lg:text-7xl",
    cite: "text-sm font-extrabold uppercase",
  },
};

export function QuoteSection({ site }: SectionProps) {
  const quote = site.content.quote;
  if (!quote) return null;
  const t = site.template.id;
  const label = quote.cite ? `Quote — ${quote.cite}` : "Quote";

  if (t === "worship" || t === "luxury") {
    const worship = t === "worship";
    return (
      <section id="quote" aria-label={label} data-tone="dark" data-reveal className="relative isolate overflow-hidden bg-ink text-ink-fg">
        {quote.image ? (
          <div data-color className="absolute inset-0 -z-10">
            <Media image={quote.image} sizes="100vw" decorative className="absolute inset-0" />
            <div aria-hidden="true" className={cn("absolute inset-0", worship ? "bg-black/55" : "bg-black/60")} />
          </div>
        ) : null}
        <figure className={cn("container-narrow flex flex-col items-center text-center", worship ? "py-28 sm:py-40" : "py-28 sm:py-44")}>
          {quote.cite ? (
            <figcaption
              className={cn(
                "order-first",
                worship
                  ? "script-accent -rotate-3 font-script text-[1.65rem] sm:text-[2rem]"
                  : "mb-8 text-[0.7rem] tracking-[0.32em] text-accent uppercase",
              )}
            >
              {quote.cite}
            </figcaption>
          ) : null}
          <blockquote
            className={cn(
              "font-display",
              worship
                ? "text-[2.4rem] leading-[1.05] font-extrabold tracking-[-0.035em] sm:text-6xl lg:text-7xl"
                : "text-[2.3rem] leading-[1.15] font-light italic sm:text-6xl",
            )}
          >
            “{quote.text}”
          </blockquote>
        </figure>
      </section>
    );
  }

  const s = styles[t];
  const centred = t !== "minimal";
  return (
    <Section site={site} id="quote" tone={s.tone} labelledBy="quote-text">
      <div className="container-site">
        <figure className={cn(centred ? "mx-auto max-w-4xl text-center" : "lg:ml-[25%] lg:max-w-3xl")}>
          <blockquote id="quote-text" className={s.quote}>
            “{quote.text}”
          </blockquote>
          {quote.cite ? <figcaption className={cn("mt-8", s.cite)}>— {quote.cite}</figcaption> : null}
        </figure>
      </div>
    </Section>
  );
}
