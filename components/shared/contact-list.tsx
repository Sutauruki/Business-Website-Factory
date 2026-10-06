import { Icon, WhatsAppMark } from "@/components/ui/icon";
import { whatsappHref } from "@/lib/links";
import type { ResolvedSite } from "@/lib/resolve-site";
import { cn, telHref } from "@/lib/utils";

interface ContactListProps {
  site: ResolvedSite;
  className?: string;
  itemClassName?: string;
  /** Show small icons before each line. */
  icons?: boolean;
  /** Include the address line. */
  showAddress?: boolean;
}

/** Phone, WhatsApp, email and address as a list of links. */
export function ContactList({ site, className, itemClassName, icons = true, showAddress = true }: ContactListProps) {
  const { phone, email, address } = site.business.contact;
  const wa = whatsappHref(site);

  return (
    <ul className={cn("space-y-3", className)}>
      {phone ? (
        <li className={itemClassName}>
          <a href={telHref(phone)} className="inline-flex items-center gap-3 hover:underline hover:underline-offset-4">
            {icons ? <Icon name="phone" className="size-[1.1rem] shrink-0 opacity-70" /> : null}
            <span>{phone}</span>
          </a>
        </li>
      ) : null}
      {wa ? (
        <li className={itemClassName}>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:underline hover:underline-offset-4">
            {icons ? <WhatsAppMark className="size-[1.1rem] shrink-0 opacity-70" /> : null}
            <span>Chat on WhatsApp</span>
            <span className="sr-only">(opens WhatsApp)</span>
          </a>
        </li>
      ) : null}
      {email ? (
        <li className={itemClassName}>
          <a href={`mailto:${email}`} className="inline-flex items-center gap-3 break-all hover:underline hover:underline-offset-4">
            {icons ? <Icon name="mail" className="size-[1.1rem] shrink-0 opacity-70" /> : null}
            <span>{email}</span>
          </a>
        </li>
      ) : null}
      {showAddress && address ? (
        <li className={cn("flex gap-3", itemClassName)}>
          {icons ? <Icon name="map-pin" className="mt-0.5 size-[1.1rem] shrink-0 opacity-70" /> : null}
          <address className="not-italic whitespace-pre-line">{address}</address>
        </li>
      ) : null}
    </ul>
  );
}
