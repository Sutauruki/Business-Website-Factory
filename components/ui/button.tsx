/**
 * Template-aware buttons. Each template has its own button personality, so
 * the same config renders as a rounded pill (Modern), a tracked capital
 * label (Editorial), a quiet arrow link (Minimal), a chunky offset block
 * (Bold) or a fine outline (Luxury).
 */
import { ctaHref } from "@/lib/links";
import type { ResolvedSite } from "@/lib/resolve-site";
import type { Cta, TemplateId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Icon, WhatsAppMark } from "./icon";
import { SmartLink } from "./smart-link";

export type ButtonVariant = "primary" | "secondary";
/** The background the button sits on. */
export type ButtonTone = "light" | "dark";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-center transition-[background-color,color,border-color,box-shadow,transform,opacity] duration-200 select-none";

const styles: Record<TemplateId, Record<ButtonVariant, Record<ButtonTone, string>>> = {
  modern: {
    primary: {
      light: "h-12 rounded-btn bg-primary px-6 text-[0.95rem] font-semibold text-primary-fg hover:opacity-90",
      dark: "h-12 rounded-btn bg-bg px-6 text-[0.95rem] font-semibold text-fg hover:bg-surface",
    },
    secondary: {
      light: "h-12 rounded-btn border border-line bg-bg px-6 text-[0.95rem] font-semibold text-fg hover:border-fg/40",
      dark: "h-12 rounded-btn border border-ink-fg/25 px-6 text-[0.95rem] font-semibold text-ink-fg hover:border-ink-fg/60",
    },
  },
  editorial: {
    primary: {
      light: "h-12 bg-ink px-7 text-[0.78rem] font-semibold tracking-[0.16em] text-ink-fg uppercase hover:bg-primary hover:text-primary-fg",
      dark: "h-12 bg-bg px-7 text-[0.78rem] font-semibold tracking-[0.16em] text-fg uppercase hover:bg-accent hover:text-accent-fg",
    },
    secondary: {
      light: "h-12 border-b border-fg px-0 text-[0.78rem] font-semibold tracking-[0.16em] text-fg uppercase hover:border-primary hover:text-primary",
      dark: "h-12 border-b border-ink-fg px-0 text-[0.78rem] font-semibold tracking-[0.16em] text-ink-fg uppercase hover:opacity-80",
    },
  },
  minimal: {
    primary: {
      light: "h-11 rounded-btn bg-fg px-5 text-sm font-medium text-bg hover:bg-primary hover:text-primary-fg",
      dark: "h-11 rounded-btn bg-bg px-5 text-sm font-medium text-fg hover:opacity-90",
    },
    secondary: {
      light: "h-11 px-1 text-sm font-medium text-fg underline decoration-line underline-offset-[6px] hover:decoration-fg",
      dark: "h-11 px-1 text-sm font-medium text-ink-fg underline decoration-ink-fg/30 underline-offset-[6px] hover:decoration-ink-fg",
    },
  },
  bold: {
    primary: {
      light:
        "h-14 rounded-btn border-2 border-ink bg-primary px-7 text-base font-bold text-primary-fg shadow-[4px_4px_0_0_var(--brand-ink)] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--brand-ink)] active:translate-y-0 active:shadow-[2px_2px_0_0_var(--brand-ink)]",
      dark: "h-14 rounded-btn border-2 border-ink-fg bg-accent px-7 text-base font-bold text-accent-fg shadow-[4px_4px_0_0_var(--brand-ink-fg)] hover:-translate-y-0.5",
    },
    secondary: {
      light: "h-14 rounded-btn border-2 border-ink bg-bg px-7 text-base font-bold text-fg hover:bg-surface",
      dark: "h-14 rounded-btn border-2 border-ink-fg/70 px-7 text-base font-bold text-ink-fg hover:border-ink-fg",
    },
  },
  worship: {
    primary: {
      light: "h-12 rounded-chip bg-ink px-7 text-[0.9rem] font-bold text-ink-fg hover:-translate-y-0.5 hover:bg-primary hover:text-primary-fg",
      dark: "h-12 rounded-chip bg-bg px-7 text-[0.9rem] font-bold text-fg hover:-translate-y-0.5 hover:bg-accent hover:text-accent-fg",
    },
    secondary: {
      light: "h-12 rounded-chip border-[1.5px] border-fg px-7 text-[0.9rem] font-bold text-fg hover:bg-fg hover:text-bg",
      dark: "h-12 rounded-chip border-[1.5px] border-ink-fg px-7 text-[0.9rem] font-bold text-ink-fg hover:bg-ink-fg hover:text-ink",
    },
  },
  luxury: {
    primary: {
      light: "h-12 border border-fg px-8 text-[0.72rem] font-medium tracking-[0.28em] text-fg uppercase hover:bg-fg hover:text-bg",
      dark: "h-12 border border-accent px-8 text-[0.72rem] font-medium tracking-[0.28em] text-ink-fg uppercase hover:bg-accent hover:text-accent-fg",
    },
    secondary: {
      light: "h-12 px-1 text-[0.72rem] font-medium tracking-[0.28em] text-fg uppercase underline decoration-line underline-offset-8 hover:decoration-fg",
      dark: "h-12 px-1 text-[0.72rem] font-medium tracking-[0.28em] text-ink-fg uppercase underline decoration-ink-fg/30 underline-offset-8 hover:decoration-ink-fg",
    },
  },
};

export function buttonClass(
  template: TemplateId,
  variant: ButtonVariant = "primary",
  tone: ButtonTone = "light",
  className?: string,
): string {
  return cn(base, styles[template][variant][tone], className);
}

interface CtaButtonProps {
  site: ResolvedSite;
  cta: Cta;
  variant?: ButtonVariant;
  tone?: ButtonTone;
  className?: string;
  /** Show a leading WhatsApp icon on WhatsApp buttons (default true). */
  showIcon?: boolean;
}

/** Renders a CTA from the config as a styled button link. */
export function CtaButton({ site, cta, variant = "primary", tone = "light", className, showIcon = true }: CtaButtonProps) {
  const link = ctaHref(site, cta);
  const template = site.template.id;
  const isWhatsApp = cta.action === "whatsapp" && link.href.startsWith("https://wa.me");
  const trailingArrow = !isWhatsApp && (template === "minimal" || (template === "editorial" && variant === "secondary"));

  return (
    <SmartLink href={link.href} external={link.external} className={buttonClass(template, variant, tone, className)}>
      {isWhatsApp && showIcon ? <WhatsAppMark className={template === "luxury" ? "size-4" : "size-[1.15em]"} /> : null}
      {cta.action === "call" && showIcon ? <Icon name="phone" className="size-[1.1em]" /> : null}
      <span>{cta.label}</span>
      {trailingArrow ? <Icon name="arrow-right" className="size-4" /> : null}
      {isWhatsApp ? <span className="sr-only"> (opens WhatsApp)</span> : null}
    </SmartLink>
  );
}
