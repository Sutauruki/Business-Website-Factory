/**
 * Template-aware buttons. Each template has its own button personality, so
 * the same config renders as a rounded pill (Modern), a tracked capital
 * label (Editorial), a quiet arrow link (Minimal), a chunky offset block
 * (Bold) or a fine outline (Luxury).
 */
import { orderAttr, type OrderData } from "@/lib/commerce";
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

/** Template versions with their own button personality, keyed "<template>:<version>". */
const versionStyles: Record<string, Record<ButtonVariant, Record<ButtonTone, string>>> = {
  "editorial:gazette": {
    primary: {
      light: "h-11 border-2 border-fg bg-fg px-6 text-[0.78rem] font-semibold tracking-[0.12em] text-bg uppercase hover:border-primary hover:bg-primary hover:text-primary-fg",
      dark: "h-11 border-2 border-ink-fg bg-ink-fg px-6 text-[0.78rem] font-semibold tracking-[0.12em] text-ink uppercase hover:opacity-90",
    },
    secondary: {
      light: "h-11 border-2 border-fg px-6 text-[0.78rem] font-semibold tracking-[0.12em] text-fg uppercase hover:bg-fg hover:text-bg",
      dark: "h-11 border-2 border-ink-fg px-6 text-[0.78rem] font-semibold tracking-[0.12em] text-ink-fg uppercase hover:bg-ink-fg hover:text-ink",
    },
  },
  "editorial:folio": {
    primary: {
      light: "h-12 bg-fg px-8 text-[0.72rem] font-medium tracking-[0.3em] text-bg uppercase hover:bg-primary hover:text-primary-fg",
      dark: "h-12 bg-ink-fg px-8 text-[0.72rem] font-medium tracking-[0.3em] text-ink uppercase hover:bg-primary hover:text-primary-fg",
    },
    secondary: {
      light: "h-12 px-0 text-[0.72rem] font-medium tracking-[0.3em] text-fg uppercase underline decoration-1 underline-offset-8 hover:text-primary",
      dark: "h-12 px-0 text-[0.72rem] font-medium tracking-[0.3em] text-ink-fg uppercase underline decoration-1 underline-offset-8 hover:opacity-80",
    },
  },
  "modern:bento": {
    primary: {
      light: "h-12 rounded-full bg-fg px-6 text-[0.95rem] font-medium text-bg hover:bg-primary hover:text-primary-fg",
      dark: "h-12 rounded-full bg-ink-fg px-6 text-[0.95rem] font-medium text-ink hover:opacity-90",
    },
    secondary: {
      light: "h-12 rounded-full bg-surface px-6 text-[0.95rem] font-medium text-fg ring-1 ring-line hover:ring-fg/30",
      dark: "h-12 rounded-full px-6 text-[0.95rem] font-medium text-ink-fg ring-1 ring-ink-fg/25 hover:ring-ink-fg/60",
    },
  },
  "modern:studio": {
    primary: {
      light: "h-12 rounded-full bg-primary px-7 text-[0.95rem] font-semibold text-primary-fg shadow-[0_0_36px_-8px_var(--brand-primary)] hover:brightness-110",
      dark: "h-12 rounded-full bg-primary px-7 text-[0.95rem] font-semibold text-primary-fg shadow-[0_0_36px_-8px_var(--brand-primary)] hover:brightness-110",
    },
    secondary: {
      light: "h-12 rounded-full border border-fg/15 bg-fg/5 px-7 text-[0.95rem] font-medium text-fg hover:bg-fg/10",
      dark: "h-12 rounded-full border border-ink-fg/15 bg-ink-fg/5 px-7 text-[0.95rem] font-medium text-ink-fg hover:bg-ink-fg/10",
    },
  },
  "luxury:noir": {
    primary: {
      light: "h-11 rounded-btn border border-fg px-5 text-sm font-medium text-fg hover:bg-fg hover:text-bg",
      dark: "h-11 rounded-btn border border-ink-fg px-5 text-sm font-medium text-ink-fg hover:bg-ink-fg hover:text-ink",
    },
    secondary: {
      light: "h-11 px-1 text-sm font-medium text-fg hover:opacity-70",
      dark: "h-11 px-1 text-sm font-medium text-ink-fg hover:opacity-70",
    },
  },
  "luxury:heritage": {
    primary: {
      light:
        "h-11 rounded-btn bg-[linear-gradient(180deg,color-mix(in_srgb,var(--brand-accent)_70%,white),var(--brand-accent))] px-7 text-[0.9rem] text-accent-fg shadow-[0_6px_16px_-8px_var(--brand-accent)] hover:brightness-105",
      dark: "h-11 rounded-btn bg-[linear-gradient(180deg,color-mix(in_srgb,var(--brand-accent)_70%,white),var(--brand-accent))] px-7 text-[0.9rem] text-accent-fg hover:brightness-105",
    },
    secondary: {
      light: "h-11 rounded-btn border border-accent/60 px-7 text-[0.9rem] text-fg hover:bg-accent/10",
      dark: "h-11 rounded-btn border border-accent/60 px-7 text-[0.9rem] text-ink-fg hover:bg-accent/10",
    },
  },
  "luxury:atelier": {
    primary: {
      light: "h-14 bg-fg px-9 text-base font-medium text-bg shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)] hover:bg-accent hover:text-accent-fg",
      dark: "h-14 bg-ink-fg px-9 text-base font-medium text-ink hover:bg-accent hover:text-accent-fg",
    },
    secondary: {
      light: "h-14 border border-fg/45 px-8 text-base text-fg hover:border-fg",
      dark: "h-14 border border-ink-fg/45 px-8 text-base text-ink-fg hover:border-ink-fg",
    },
  },
};

export function buttonClass(
  template: TemplateId,
  variant: ButtonVariant = "primary",
  tone: ButtonTone = "light",
  className?: string,
  /** Template version, e.g. "noir" — uses that version's buttons when it has its own. */
  version?: string,
): string {
  const style = (version && versionStyles[`${template}:${version}`]) || styles[template];
  return cn(base, style[variant][tone], className);
}

interface CtaButtonProps {
  site: ResolvedSite;
  cta: Cta;
  variant?: ButtonVariant;
  tone?: ButtonTone;
  className?: string;
  /** Show a leading WhatsApp icon on WhatsApp buttons (default true). */
  showIcon?: boolean;
  /** Makes this a purchasable item in the checkout flow (see lib/commerce.ts). */
  order?: OrderData | null;
  /** Button label in the checkout flow (default "Add to bag"). */
  payLabel?: string;
}

/**
 * A label that follows the order flow: the WhatsApp wording normally, the
 * checkout wording when the page's `data-flow` is "checkout" (styles/globals.css).
 */
export function FlowLabel({ whatsapp, pay }: { whatsapp: React.ReactNode; pay: React.ReactNode }) {
  return (
    <>
      <span className="flow-wa">{whatsapp}</span>
      <span className="flow-pay">{pay}</span>
    </>
  );
}

/** Renders a CTA from the config as a styled button link. */
export function CtaButton({ site, cta, variant = "primary", tone = "light", className, showIcon = true, order, payLabel }: CtaButtonProps) {
  const link = ctaHref(site, cta);
  const template = site.template.id;
  const isWhatsApp = cta.action === "whatsapp" && link.href.startsWith("https://wa.me");
  const noir = template === "luxury" && site.version.id === "noir";
  const trailingArrow = !isWhatsApp && (template === "minimal" || (template === "editorial" && variant === "secondary"));

  return (
    <SmartLink href={link.href} external={link.external} className={buttonClass(template, variant, tone, className, site.version.id)} {...orderAttr(order ?? null)}>
      {order ? (
        <FlowLabel
          whatsapp={
            <>
              {isWhatsApp && showIcon ? <WhatsAppMark className={template === "luxury" ? "size-4" : "size-[1.15em]"} /> : null}
              <span>{cta.label}</span>
            </>
          }
          pay={<span>{payLabel ?? site.commerce?.addLabel ?? "Add to bag"}</span>}
        />
      ) : (
        <>
          {isWhatsApp && showIcon ? <WhatsAppMark className={template === "luxury" ? "size-4" : "size-[1.15em]"} /> : null}
          {cta.action === "call" && showIcon ? <Icon name="phone" className="size-[1.1em]" /> : null}
          <span>{cta.label}</span>
        </>
      )}
      {trailingArrow ? <Icon name="arrow-right" className="size-4" /> : null}
      {noir && variant === "secondary" ? <Icon name="arrow-up-right" className="size-4" /> : null}
      {isWhatsApp ? <span className="sr-only"> (opens WhatsApp)</span> : null}
    </SmartLink>
  );
}
