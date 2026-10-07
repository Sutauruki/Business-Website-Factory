/**
 * FAQ built on native <details>/<summary>: keyboard accessible and works
 * without any JavaScript.
 */
import { Section, SectionHeader } from "@/components/ui/section";
import { jsonLdScript } from "@/lib/jsonld";
import type { FaqItem, TemplateId } from "@/lib/types";
import { cn } from "@/lib/utils";
import type { SectionProps } from "./shared";

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5 shrink-0 transition-transform duration-200 group-open:rotate-45", className)} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
    </svg>
  );
}

const itemStyles: Record<TemplateId, { item: string; summary: string; answer: string; icon?: string }> = {
  modern: {
    item: "rounded-card bg-surface px-5 sm:px-6",
    summary: "py-5 text-[1.05rem] font-semibold",
    answer: "pb-6 leading-relaxed text-muted",
    icon: "text-primary",
  },
  editorial: {
    item: "border-t border-line last:border-b",
    summary: "py-6 font-display text-xl font-light sm:text-2xl",
    answer: "pb-8 max-w-2xl leading-relaxed text-muted",
  },
  minimal: {
    item: "border-t border-line",
    summary: "py-5 font-medium",
    answer: "pb-6 max-w-2xl text-muted",
  },
  bold: {
    item: "rounded-card border-2 border-ink bg-bg px-5",
    summary: "py-5 text-lg font-extrabold",
    answer: "pb-6 leading-relaxed text-muted font-medium",
    icon: "rounded-chip bg-accent text-accent-fg size-7 p-1",
  },
  worship: {
    item: "rounded-card bg-surface px-5 shadow-[0_14px_36px_-30px_rgb(0_0_0/0.5)] sm:px-7",
    summary: "py-6 text-lg font-extrabold tracking-[-0.01em]",
    answer: "pb-7 leading-relaxed text-muted",
    icon: "size-8 rounded-full bg-accent p-1.5 text-accent-fg",
  },
  luxury: {
    item: "border-b border-line",
    summary: "py-7 font-display text-2xl font-light",
    answer: "pb-8 leading-[1.9] font-light text-muted",
    icon: "text-accent",
  },
};

function FaqList({ items, template }: { items: FaqItem[]; template: TemplateId }) {
  const s = itemStyles[template];
  return (
    <div className={cn(template === "modern" || template === "bold" || template === "worship" ? "space-y-3" : "")}>
      {items.map((item) => (
        <details key={item.question} className={cn("group", s.item)} data-faq>
          <summary className={cn("flex cursor-pointer items-center justify-between gap-6 text-left", s.summary)}>
            <span>{item.question}</span>
            <PlusIcon className={s.icon} />
          </summary>
          <p className={s.answer}>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function FaqSection({ site, index }: SectionProps) {
  const faq = site.content.faq;
  if (!faq) return null;
  const t = site.template.id;
  const heading = { eyebrow: faq.eyebrow, title: faq.title, intro: faq.intro };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  // Only the real client site gets FAQ structured data, never demo pages.
  const schema = site.isDemo ? null : <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />;

  if (t === "modern" || t === "bold" || t === "worship") {
    return (
      <Section site={site} id="faq" tone={t === "bold" ? "surface" : "default"}>
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeader site={site} id="faq" heading={heading} stacked className="mb-0 sm:mb-0" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <FaqList items={faq.items} template={t} />
          </div>
        </div>
        {schema}
      </Section>
    );
  }

  if (t === "minimal") {
    return (
      <Section site={site} id="faq">
        <div className="container-site">
          <SectionHeader site={site} id="faq" heading={heading} />
          <div className="lg:ml-[25%]">
            <FaqList items={faq.items} template={t} />
          </div>
        </div>
        {schema}
      </Section>
    );
  }

  return (
    <Section site={site} id="faq" tone={t === "luxury" ? "surface" : "default"}>
      <div className={t === "luxury" ? "container-narrow" : "container-site"}>
        <SectionHeader site={site} id="faq" heading={heading} index={index} align={t === "luxury" ? "center" : "left"} />
        <FaqList items={faq.items} template={t} />
      </div>
      {schema}
    </Section>
  );
}
