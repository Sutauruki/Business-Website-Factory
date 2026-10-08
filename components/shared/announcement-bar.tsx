import { SmartLink } from "@/components/ui/smart-link";
import { resolveHref } from "@/lib/links";
import type { ResolvedSite } from "@/lib/resolve-site";
import type { TemplateId } from "@/lib/types";
import { cn } from "@/lib/utils";

const styles: Record<TemplateId, string> = {
  modern: "bg-ink text-ink-fg text-[0.82rem]",
  editorial: "border-b border-line bg-bg text-fg text-[0.72rem] tracking-[0.14em] uppercase",
  minimal: "bg-surface text-muted text-xs",
  bold: "bg-accent text-accent-fg text-sm font-bold",
  luxury: "bg-ink text-ink-fg/85 text-[0.68rem] tracking-[0.3em] uppercase",
  worship: "bg-ink text-ink-fg text-[0.8rem] font-semibold",
};

/** Thin strip at the very top of the page for news or offers. */
export function AnnouncementBar({ site }: { site: ResolvedSite }) {
  const announcement = site.content.announcement;
  if (!announcement) return null;
  const link = announcement.link ? resolveHref(site, announcement.link.href) : null;

  return (
    <aside aria-label="Announcement" className={cn("relative z-30", styles[site.template.id])}>
      <p className="container-site flex min-h-10 flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2 text-center">
        <span>{announcement.text}</span>
        {announcement.link && link ? (
          <SmartLink href={link.href} external={link.external} className="font-semibold underline underline-offset-4">
            {announcement.link.label}
          </SmartLink>
        ) : null}
      </p>
    </aside>
  );
}
