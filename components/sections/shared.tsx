/** Small building blocks shared by the section components. */
import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import type { ResolvedSite } from "@/lib/resolve-site";
import type { TemplateId } from "@/lib/types";
import { cn, initials } from "@/lib/utils";

export interface SectionProps {
  site: ResolvedSite;
  /** Position on the page (used by numbered templates). */
  index?: number;
  /** "home" shows a preview; "page" shows everything (inner pages). */
  context?: "home" | "page";
}

/** Star rating with an accessible label. */
export function Stars({ rating = 5, className }: { rating?: number; className?: string }) {
  const value = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <div className={cn("flex items-center gap-0.5", className)} role="img" aria-label={`Rated ${value} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" className={cn("size-4", i < value ? "fill-current" : "fill-current opacity-20")} aria-hidden="true">
          <path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8L12 3.6Z" />
        </svg>
      ))}
    </div>
  );
}

/** Elegant initials tile used when a team member has no photo. */
export function Monogram({ name, template, className }: { name: string; template: TemplateId; className?: string }) {
  const style: Record<TemplateId, string> = {
    modern: "bg-surface text-primary font-bold",
    editorial: "bg-surface text-fg font-light italic",
    minimal: "bg-surface text-muted font-medium",
    bold: "bg-accent text-accent-fg font-extrabold",
    luxury: "bg-ink-fg/5 text-accent font-light italic border border-ink-fg/10",
    worship: "bg-ink text-accent font-extrabold",
  };
  return (
    <div className={cn("flex items-center justify-center font-display", style[template], className)} aria-hidden="true">
      <span className="text-[clamp(2.5rem,6vw,4rem)] leading-none tracking-tight">{initials(name)}</span>
    </div>
  );
}

/** Text link with a trailing arrow, used for "View all" style links. */
export function ArrowLink({
  href,
  children,
  className,
  external,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}) {
  return (
    <SmartLink
      href={href}
      external={external}
      className={cn("group inline-flex items-center gap-2 font-medium underline-offset-4 hover:underline", className)}
    >
      <span>{children}</span>
      <Icon name="arrow-right" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </SmartLink>
  );
}

/** Bulleted list with check marks. */
export function CheckList({ items, className, iconClassName }: { items: string[]; className?: string; iconClassName?: string }) {
  if (!items.length) return null;
  return (
    <ul className={cn("grid gap-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Icon name="check" className={cn("mt-0.5 size-5 shrink-0", iconClassName)} strokeWidth={2} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
