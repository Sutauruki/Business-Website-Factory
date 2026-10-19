/**
 * The business logo. Uses the image logo from `config/business.ts` when set,
 * otherwise a typographic wordmark styled to match the template.
 */
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { sitePath } from "@/lib/links";
import type { ResolvedSite } from "@/lib/resolve-site";
import type { TemplateId } from "@/lib/types";
import { cn } from "@/lib/utils";

const wordmarkStyles: Record<TemplateId, string> = {
  modern: "font-display text-[1.2rem] font-extrabold tracking-[-0.03em]",
  editorial: "font-display text-[1.6rem] font-normal tracking-[-0.02em] sm:text-[1.9rem]",
  minimal: "font-display text-[1.05rem] font-semibold tracking-[-0.02em]",
  bold: "font-display text-[1.3rem] font-extrabold uppercase tracking-[-0.02em]",
  luxury: "font-display text-[1.1rem] font-normal uppercase tracking-[0.14em] sm:text-[1.45rem] sm:tracking-[0.22em]",
  worship: "font-display text-[1.2rem] font-extrabold tracking-[-0.025em] sm:text-[1.4rem]",
};

/** Wordmarks of template versions, keyed "<template>:<version>". */
const versionWordmarks: Record<string, string> = {
  "editorial:gazette": "font-display text-[1.55rem] font-black tracking-[-0.015em] sm:text-[1.9rem]",
  "editorial:folio": "font-display text-[1.05rem] font-medium uppercase tracking-[0.22em] sm:text-[1.2rem]",
  "modern:bento": "font-display text-[1.1rem] font-semibold tracking-[-0.03em]",
  "modern:studio": "font-display text-[1.15rem] font-bold tracking-[-0.03em]",
  "luxury:noir": "font-display text-[0.95rem] font-medium tracking-[-0.02em] sm:text-[1.05rem]",
  "luxury:heritage": "font-display text-[1.15rem] tracking-[0.04em] sm:text-[1.35rem]",
  "luxury:atelier": "font-display text-[1.1rem] font-semibold uppercase tracking-[0.06em] sm:text-[1.3rem]",
};

interface WordmarkProps {
  site: ResolvedSite;
  /** Use the light logo variant (for dark backgrounds). */
  onDark?: boolean;
  className?: string;
  /** Render as plain text (no link), e.g. inside the footer heading. */
  asText?: boolean;
}

export function Wordmark({ site, onDark, className, asText }: WordmarkProps) {
  const { business } = site;
  const logo = onDark && business.logoOnDark ? business.logoOnDark : business.logo;
  // The Worship template adds a simple cross to church wordmarks.
  const cross = site.template.id === "worship" && business.category === "church";

  const content = logo ? (
    <Image
      src={logo.src}
      alt={logo.alt || business.name}
      width={logo.width}
      height={logo.height}
      className="h-9 w-auto sm:h-10"
      preload
    />
  ) : (
    <span className={cn(cross ? "flex items-center gap-1.5" : "block", "leading-[1.05] text-balance", versionWordmarks[`${site.template.id}:${site.version.id}`] ?? wordmarkStyles[site.template.id])}>
      {cross ? <Icon name="cross" className="size-[1.4em] shrink-0" strokeWidth={2.2} /> : null}
      {business.name}
    </span>
  );

  if (asText) return <span className={className}>{content}</span>;

  return (
    <Link href={sitePath(site, "/")} className={cn("inline-flex min-w-0 items-center", className)} aria-label={`${business.name} — home`}>
      {content}
    </Link>
  );
}
