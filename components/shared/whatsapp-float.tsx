import { WhatsAppMark } from "@/components/ui/icon";
import { whatsappHref } from "@/lib/links";
import type { ResolvedSite } from "@/lib/resolve-site";
import { cn } from "@/lib/utils";

/**
 * Floating WhatsApp button (bottom-right). Enabled with
 * `business.whatsapp.floatingButton`. The Bold template replaces it on
 * mobile with a sticky action bar.
 */
export function WhatsAppFloat({ site }: { site: ResolvedSite }) {
  if (!site.business.whatsapp.floatingButton) return null;
  const href = whatsappHref(site);
  if (!href) return null;

  return (
    <aside aria-label="Quick contact">
      <a
        href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "fixed right-4 bottom-4 z-40 size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_-6px_rgba(0,0,0,0.35)] transition-transform duration-200 hover:scale-105 focus-visible:outline-offset-4 sm:right-6 sm:bottom-6",
        site.template.id === "bold" ? "hidden md:inline-flex" : "inline-flex",
      )}
    >
      <WhatsAppMark className="size-7" />
      <span className="sr-only">Chat with {site.business.name} on WhatsApp (opens WhatsApp)</span>
      </a>
    </aside>
  );
}
