/**
 * Newsletter sign-up. Posts to your email provider's form URL when
 * `newsletter.formAction` is set; otherwise offers WhatsApp updates instead.
 */
import { CtaButton, buttonClass } from "@/components/ui/button";
import { RichTitle } from "@/components/ui/rich-title";
import { ScriptEyebrow } from "@/components/ui/section";
import type { ResolvedSite } from "@/lib/resolve-site";
import type { TemplateId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { formClasses } from "./contact";
import type { SectionProps } from "./shared";

function SignUp({ site, tone }: { site: ResolvedSite; tone: "light" | "dark" }) {
  const newsletter = site.content.newsletter!;
  const t = site.template.id;
  if (!newsletter.formAction) {
    return (
      <CtaButton
        site={site}
        cta={{ label: "Get updates on WhatsApp", action: "whatsapp", message: "Hello, please add me to your updates list." }}
        tone={tone}
      />
    );
  }
  const classes = formClasses(t);
  return (
    <form action={newsletter.formAction} method="POST" target="_blank" className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        name={newsletter.emailFieldName || "email"}
        required
        autoComplete="email"
        placeholder="Your email address"
        className={cn(classes.field, "flex-1", tone === "dark" && t !== "luxury" && "border-ink-fg/30 bg-transparent text-ink-fg placeholder:text-ink-fg/75")}
      />
      <button type="submit" className={cn(buttonClass(t, "primary", tone), "cursor-pointer")}>
        Subscribe
      </button>
    </form>
  );
}

const layout: Record<TemplateId, { wrap: string; box: string; tone: "light" | "dark"; title: string }> = {
  modern: {
    wrap: "py-16 sm:py-20",
    box: "rounded-media bg-primary text-primary-fg p-8 sm:p-12",
    tone: "dark",
    title: "text-3xl font-bold tracking-[-0.02em]",
  },
  editorial: {
    wrap: "py-16 sm:py-20",
    box: "border-y border-fg py-10",
    tone: "light",
    title: "font-display text-3xl font-light sm:text-4xl",
  },
  minimal: {
    wrap: "py-16 sm:py-20",
    box: "border-t border-line pt-10 lg:ml-[25%]",
    tone: "light",
    title: "text-2xl font-medium tracking-[-0.02em]",
  },
  bold: {
    wrap: "py-14 sm:py-16",
    box: "rounded-card border-2 border-ink bg-accent text-accent-fg p-8 sm:p-10",
    tone: "light",
    title: "text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl",
  },
  luxury: {
    wrap: "bg-ink text-ink-fg py-20 sm:py-24",
    box: "text-center flex flex-col items-center",
    tone: "dark",
    title: "font-display text-4xl font-light",
  },
  worship: {
    wrap: "tex-grunge text-ink-fg py-20 sm:py-28",
    box: "text-center flex flex-col items-center",
    tone: "dark",
    title: "text-[2.3rem] leading-[1.06] font-extrabold tracking-[-0.03em] sm:text-5xl",
  },
};

/** Templates that centre the newsletter block instead of a side-by-side row. */
const centred = new Set<TemplateId>(["luxury", "worship"]);

export function NewsletterSection({ site }: SectionProps) {
  const newsletter = site.content.newsletter;
  if (!newsletter) return null;
  const t = site.template.id;
  const l = layout[t];

  return (
    <section id="newsletter" aria-labelledby="newsletter-title" className={l.wrap} data-tone={l.tone === "dark" ? "dark" : undefined}>
      <div className="container-site">
        <div className={cn("flex flex-col gap-8", !centred.has(t) && "lg:flex-row lg:items-center lg:justify-between", l.box)}>
          <div className={cn("max-w-xl", centred.has(t) && "mx-auto")}>
            {newsletter.eyebrow ? (
              t === "worship" ? (
                <ScriptEyebrow>{newsletter.eyebrow}</ScriptEyebrow>
              ) : (
                <p className="mb-3 text-sm font-semibold opacity-80">{newsletter.eyebrow}</p>
              )
            ) : null}
            <h2 id="newsletter-title" className={l.title}>
              <RichTitle text={newsletter.title} template={t} tone={l.tone} />
            </h2>
            {newsletter.intro ? <p className="mt-3 opacity-80">{newsletter.intro}</p> : null}
          </div>
          <SignUp site={site} tone={t === "bold" ? "light" : l.tone} />
        </div>
      </div>
    </section>
  );
}
