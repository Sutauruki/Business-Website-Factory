/**
 * Section wrapper and heading. Spacing and heading style follow the
 * template, so every section feels consistent within a template while the
 * templates feel distinct from each other.
 */
import type { ResolvedSite } from "@/lib/resolve-site";
import type { SectionHeading, TemplateId } from "@/lib/types";
import { cn, pad } from "@/lib/utils";
import { Ornament } from "./ornament";
import { RichTitle } from "./rich-title";

export type SectionTone = "default" | "surface" | "dark" | "primary";

const spacing: Record<TemplateId, string> = {
  modern: "py-20 sm:py-24 lg:py-28",
  editorial: "py-20 sm:py-24 lg:py-32",
  minimal: "py-20 sm:py-28 lg:py-36",
  bold: "py-16 sm:py-20 lg:py-24",
  luxury: "py-24 sm:py-28 lg:py-36",
  worship: "py-20 sm:py-24 lg:py-32",
};

const tones: Record<SectionTone, string> = {
  default: "bg-bg text-fg",
  surface: "bg-surface text-fg",
  dark: "bg-ink text-ink-fg",
  primary: "bg-primary text-primary-fg",
};

/** Worship swaps flat fills for its paper and grunge textures. */
const worshipTones: Partial<Record<SectionTone, string>> = {
  default: "tex-paper text-fg",
  dark: "tex-grunge text-ink-fg",
};

interface SectionProps {
  site: ResolvedSite;
  id?: string;
  tone?: SectionTone;
  className?: string;
  /** Remove vertical padding (for full-bleed layouts). */
  flush?: boolean;
  children: React.ReactNode;
  labelledBy?: string;
}

export function Section({ site, id, tone = "default", className, flush, children, labelledBy }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy ?? (id ? `${id}-title` : undefined)}
      data-tone={tone === "dark" || tone === "primary" ? tone : undefined}
      data-reveal
      className={cn(
        (site.template.id === "worship" && worshipTones[tone]) || tones[tone],
        !flush && spacing[site.template.id],
        className,
      )}
    >
      {children}
    </section>
  );
}

interface SectionHeaderProps {
  site: ResolvedSite;
  id: string;
  heading: SectionHeading;
  /** Position in the page, used by numbered templates (Editorial). */
  index?: number;
  align?: "left" | "center";
  tone?: SectionTone;
  className?: string;
  /** Extra content placed opposite the heading (e.g. a "View all" link). */
  aside?: React.ReactNode;
  /** Heading level — h2 on the home page, h2/h3 elsewhere. */
  as?: "h2" | "h3";
  /** Keep the intro under the title (for narrow columns). */
  stacked?: boolean;
}

/** Handwritten, slightly tilted eyebrow used by the Worship template. */
export function ScriptEyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("script-accent inline-block -rotate-3 font-script text-[1.65rem] leading-tight sm:text-[1.9rem]", className)}>
      {children}
    </p>
  );
}

/** Template-styled section heading. */
export function SectionHeader({
  site,
  id,
  heading,
  index,
  align = "left",
  tone = "default",
  className,
  aside,
  as: Tag = "h2",
  stacked,
}: SectionHeaderProps) {
  const t = site.template.id;
  const onDark = tone === "dark" || tone === "primary";
  const mutedText = onDark ? "opacity-75" : "text-muted";
  const centered = align === "center";

  if (t === "editorial" && site.version.id === "gazette") {
    // A kicker between double rules, a bold headline and an italic standfirst.
    return (
      <div className={cn("mb-12 border-t-[3px] border-double pt-4 sm:mb-14", onDark ? "border-ink-fg" : "border-fg", centered && "text-center", className)}>
        <div className={cn("flex items-baseline gap-6 text-[0.7rem] font-semibold tracking-[0.18em] uppercase", centered ? "justify-center" : "justify-between")}>
          <span className={onDark ? "text-accent" : "text-primary"}>{heading.eyebrow}</span>
          {index !== undefined && !centered ? <span className={mutedText}>Section {String.fromCharCode(65 + (index % 26))}</span> : null}
        </div>
        <Tag id={`${id}-title`} className={cn("mt-4 max-w-4xl text-[2.1rem] leading-[1.04] font-bold tracking-[-0.02em] sm:text-[3.2rem]", centered && "mx-auto")}>
          <RichTitle text={heading.title} template={t} tone={onDark ? "dark" : "light"} />
        </Tag>
        {heading.intro ? (
          <p className={cn("mt-4 max-w-2xl font-display text-lg leading-snug italic sm:text-xl", centered && "mx-auto", mutedText)}>{heading.intro}</p>
        ) : null}
        {aside ? <div className="mt-6">{aside}</div> : null}
      </div>
    );
  }

  if (t === "editorial" && site.version.id === "folio") {
    // Feature number, a very large Didone title and the intro set to one side.
    return (
      <div className={cn("mb-12 sm:mb-16", centered ? "mx-auto max-w-3xl text-center" : "grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10", className)}>
        <p className={cn("text-[0.7rem] font-medium tracking-[0.3em] uppercase lg:col-span-2 lg:self-start lg:pt-4", mutedText)}>
          {index !== undefined ? `No. ${pad(index)}` : null}
          {index !== undefined && heading.eyebrow ? <br /> : null}
          {heading.eyebrow}
        </p>
        <Tag id={`${id}-title`} className={cn("text-[2.6rem] leading-[0.98] font-normal tracking-[-0.03em] sm:text-6xl lg:text-[4.6rem]", centered ? "mt-4" : "lg:col-span-7")}>
          <RichTitle text={heading.title} template={t} tone={onDark ? "dark" : "light"} />
        </Tag>
        {heading.intro ? <p className={cn("max-w-sm leading-relaxed", centered ? "mx-auto mt-5" : "lg:col-span-3", mutedText)}>{heading.intro}</p> : null}
        {aside ? <div className={centered ? "mt-6" : "lg:col-span-12"}>{aside}</div> : null}
      </div>
    );
  }

  if (t === "modern" && site.version.id === "bento") {
    // A pill label and a tight semibold title, intro opposite.
    return (
      <div className={cn("mb-10 flex flex-col gap-5 sm:mb-12 md:flex-row md:items-end md:justify-between", centered && "items-center text-center md:flex-col md:items-center", className)}>
        <div className={cn("max-w-2xl", centered && "mx-auto")}>
          {heading.eyebrow ? (
            <p className={cn("mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ring-1", onDark ? "ring-ink-fg/20" : "bg-surface ring-line")}>
              <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
              {heading.eyebrow}
            </p>
          ) : null}
          <Tag id={`${id}-title`} className="text-[2rem] leading-[1.08] font-semibold tracking-[-0.035em] sm:text-[2.75rem]">
            <RichTitle text={heading.title} template={t} tone={onDark ? "dark" : "light"} />
          </Tag>
        </div>
        {heading.intro ? <p className={cn("max-w-md leading-relaxed", centered && "mx-auto", mutedText)}>{heading.intro}</p> : null}
        {aside}
      </div>
    );
  }

  if (t === "modern" && site.version.id === "studio") {
    // A glowing pill label over a large, tight title.
    return (
      <div className={cn("mb-12 sm:mb-16", centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl", className)}>
        {heading.eyebrow ? (
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-current/15 bg-current/5 px-3.5 py-1 text-sm">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-primary shadow-[0_0_10px_2px_var(--brand-primary)]" />
            <span className={mutedText}>{heading.eyebrow}</span>
          </p>
        ) : null}
        <Tag id={`${id}-title`} className="text-[2.2rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[3.2rem]">
          <RichTitle text={heading.title} template={t} tone={onDark ? "dark" : "light"} />
        </Tag>
        {heading.intro ? <p className={cn("mt-5 text-lg leading-relaxed", centered && "mx-auto max-w-xl", mutedText)}>{heading.intro}</p> : null}
        {aside ? <div className="mt-8">{aside}</div> : null}
      </div>
    );
  }

  if (t === "editorial") {
    return (
      <div className={cn("mb-12 border-t pt-6 sm:mb-16", onDark ? "border-ink-fg/25" : "border-fg", className)}>
        <div className="flex items-baseline justify-between gap-6 text-[0.75rem] font-semibold tracking-[0.16em] uppercase">
          <span>
            {index !== undefined ? <span className="mr-3 tabular-nums">{pad(index)}</span> : null}
            {heading.eyebrow}
          </span>
          {aside}
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-10">
          <Tag
            id={`${id}-title`}
            className="text-[2.1rem] leading-[1.05] font-light tracking-[-0.02em] sm:text-5xl lg:col-span-7 lg:text-[3.6rem]"
          >
            <RichTitle text={heading.title} template={t} tone={onDark ? "dark" : "light"} />
          </Tag>
          {heading.intro ? (
            <p className={cn("max-w-md self-end text-base leading-relaxed lg:col-span-4 lg:col-start-9", mutedText)}>
              {heading.intro}
            </p>
          ) : null}
        </div>
      </div>
    );
  }

  if (t === "minimal") {
    return (
      <div className={cn("mb-12 grid gap-4 sm:mb-16 lg:grid-cols-12 lg:gap-10", className)}>
        <p className={cn("text-sm lg:col-span-3", mutedText)}>{heading.eyebrow ?? ""}</p>
        <div className="lg:col-span-9">
          <Tag id={`${id}-title`} className="max-w-3xl text-3xl leading-[1.1] font-medium tracking-[-0.03em] sm:text-4xl">
            <RichTitle text={heading.title} template={t} tone={onDark ? "dark" : "light"} />
          </Tag>
          {heading.intro ? <p className={cn("mt-5 max-w-2xl text-base leading-relaxed", mutedText)}>{heading.intro}</p> : null}
          {aside ? <div className="mt-6">{aside}</div> : null}
        </div>
      </div>
    );
  }

  if (t === "bold") {
    return (
      <div
        className={cn(
          "mb-10 flex flex-col gap-6 sm:mb-14 lg:flex-row lg:items-end lg:justify-between",
          centered && "items-center text-center lg:flex-col lg:items-center",
          className,
        )}
      >
        <div className={cn("max-w-3xl", centered && "mx-auto")}>
          {heading.eyebrow ? (
            <p
              className={cn(
                "mb-4 inline-flex rounded-chip px-3 py-1 text-xs font-bold tracking-wide uppercase",
                onDark ? "bg-accent text-accent-fg" : "bg-ink text-ink-fg",
              )}
            >
              {heading.eyebrow}
            </p>
          ) : null}
          <Tag
            id={`${id}-title`}
            className="text-[2.25rem] leading-[0.98] font-extrabold tracking-[-0.035em] sm:text-5xl lg:text-6xl"
          >
            <RichTitle text={heading.title} template={t} tone={onDark ? "dark" : "light"} />
          </Tag>
          {heading.intro ? <p className={cn("mt-5 max-w-2xl text-lg leading-relaxed", mutedText)}>{heading.intro}</p> : null}
        </div>
        {aside}
      </div>
    );
  }

  if (t === "worship") {
    // Intro sits opposite a left-aligned title when there's no other aside.
    const split = !centered && !stacked && heading.intro && !aside;
    return (
      <div
        className={cn(
          "mb-12 flex flex-col gap-6 sm:mb-14",
          centered ? "items-center text-center" : !stacked && "lg:flex-row lg:items-end lg:justify-between lg:gap-12",
          className,
        )}
      >
        <div className={cn(centered ? "mx-auto max-w-3xl" : "max-w-2xl")}>
          {heading.eyebrow ? <ScriptEyebrow className="mb-1">{heading.eyebrow}</ScriptEyebrow> : null}
          <Tag
            id={`${id}-title`}
            className="text-[2.3rem] leading-[1.06] font-extrabold tracking-[-0.03em] sm:text-5xl lg:text-[3.35rem]"
          >
            <RichTitle text={heading.title} template={t} tone={onDark ? "dark" : "light"} />
          </Tag>
          {heading.intro && !split ? (
            <p className={cn("mt-5 leading-relaxed", centered && "mx-auto max-w-xl", mutedText)}>{heading.intro}</p>
          ) : null}
        </div>
        {split ? <p className={cn("max-w-md leading-relaxed lg:pb-2", mutedText)}>{heading.intro}</p> : null}
        {aside ? <div className="shrink-0">{aside}</div> : null}
      </div>
    );
  }

  if (t === "luxury" && site.version.id === "noir") {
    // A label over a full-width hairline, then the title and intro side by side.
    return (
      <div className={cn("mb-12 sm:mb-16", centered && "text-center", className)}>
        {heading.eyebrow ? (
          <p className={cn("border-b pb-5 text-sm", onDark ? "border-ink-fg/15 text-ink-fg/70" : "border-line text-muted")}>{heading.eyebrow}</p>
        ) : null}
        <div className={cn("mt-8 grid gap-5", centered ? "justify-items-center" : heading.intro && !stacked && "lg:grid-cols-2 lg:items-start lg:gap-16")}>
          <Tag id={`${id}-title`} className="text-[1.75rem] leading-[1.2] font-normal tracking-[-0.03em] sm:text-[2.4rem]">
            <RichTitle text={heading.title} template={t} tone={onDark ? "dark" : "light"} />
          </Tag>
          {heading.intro ? <p className={cn("max-w-md text-[0.95rem] leading-relaxed", !centered && "lg:justify-self-end", mutedText)}>{heading.intro}</p> : null}
        </div>
        {aside ? <div className="mt-8">{aside}</div> : null}
      </div>
    );
  }

  if (t === "luxury" && site.version.id === "heritage") {
    // Centred capitals with a scrolled ornament underneath.
    return (
      <div className={cn("mx-auto mb-12 max-w-3xl text-center sm:mb-16", className)}>
        {heading.eyebrow ? <p className={cn("text-[0.72rem] tracking-[0.26em] uppercase", mutedText)}>{heading.eyebrow}</p> : null}
        <Tag id={`${id}-title`} className="mt-3 text-[1.8rem] leading-[1.15] tracking-[0.03em] uppercase sm:text-[2.4rem]">
          <RichTitle text={heading.title} template={t} tone={onDark ? "dark" : "light"} />
        </Tag>
        <Ornament className="mx-auto mt-4 text-accent" />
        {heading.intro ? <p className={cn("mx-auto mt-5 max-w-xl leading-relaxed", mutedText)}>{heading.intro}</p> : null}
        {aside ? <div className="mt-6">{aside}</div> : null}
      </div>
    );
  }

  if (t === "luxury" && site.version.id === "atelier") {
    // Gold bar label, a bold title whose *emphasis* turns light.
    return (
      <div className={cn("mb-12 max-w-3xl sm:mb-16", centered && "mx-auto text-center", className)}>
        {heading.eyebrow ? (
          <p className={cn("flex items-center gap-3 text-[0.72rem] font-medium tracking-[0.3em] text-accent uppercase", centered && "justify-center")}>
            <span aria-hidden="true" className="h-5 w-[3px] bg-accent" />
            {heading.eyebrow}
          </p>
        ) : null}
        <Tag id={`${id}-title`} className="mt-5 text-[2.3rem] leading-[1.04] font-semibold tracking-[-0.025em] sm:text-[3.4rem]">
          <RichTitle text={heading.title} template={t} tone={onDark ? "dark" : "light"} />
        </Tag>
        {heading.intro ? <p className={cn("mt-5 max-w-xl leading-relaxed", centered && "mx-auto", mutedText)}>{heading.intro}</p> : null}
        {aside ? <div className="mt-8">{aside}</div> : null}
      </div>
    );
  }

  if (t === "luxury") {
    return (
      <div className={cn("mb-14 sm:mb-20", centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl", className)}>
        {heading.eyebrow ? (
          <p className={cn("mb-6 flex items-center gap-4 text-[0.7rem] tracking-[0.32em] uppercase", centered && "justify-center")}>
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
            <span className={onDark ? "text-ink-fg/80" : "text-muted"}>{heading.eyebrow}</span>
            {centered ? <span aria-hidden="true" className="h-px w-10 bg-accent" /> : null}
          </p>
        ) : null}
        <Tag id={`${id}-title`} className="text-[2.5rem] leading-[1.02] font-light tracking-[-0.01em] sm:text-6xl lg:text-[4.25rem]">
          <RichTitle text={heading.title} template={t} tone={onDark ? "dark" : "light"} />
        </Tag>
        {heading.intro ? (
          <p className={cn("mt-6 text-base leading-[1.8] font-light", centered && "mx-auto max-w-xl", mutedText)}>{heading.intro}</p>
        ) : null}
        {aside ? <div className="mt-8">{aside}</div> : null}
      </div>
    );
  }

  // modern
  return (
    <div
      className={cn(
        "mb-12 flex flex-col gap-6 sm:mb-14 md:flex-row md:items-end md:justify-between",
        centered && "items-center text-center md:flex-col md:items-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", centered && "mx-auto")}>
        {heading.eyebrow ? (
          <p className={cn("mb-4 text-sm font-semibold", onDark ? "text-accent" : "text-primary")}>{heading.eyebrow}</p>
        ) : null}
        <Tag id={`${id}-title`} className="text-[2rem] leading-[1.1] font-bold tracking-[-0.025em] sm:text-[2.6rem]">
          <RichTitle text={heading.title} template={t} tone={onDark ? "dark" : "light"} />
        </Tag>
        {heading.intro ? <p className={cn("mt-4 text-lg leading-relaxed", mutedText)}>{heading.intro}</p> : null}
      </div>
      {aside}
    </div>
  );
}
