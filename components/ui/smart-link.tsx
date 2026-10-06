import Link from "next/link";
import type { ComponentProps } from "react";

type SmartLinkProps = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  /** Open in a new tab (used for WhatsApp, social and other external links). */
  external?: boolean;
};

/**
 * Uses Next.js `<Link>` for internal pages and a plain `<a>` for external
 * links, `tel:` and `mailto:`. External links open in a new tab safely.
 */
export function SmartLink({ href, external, children, ...rest }: SmartLinkProps) {
  const isSpecial = /^(tel:|mailto:|https?:|\/\/)/.test(href);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  if (isSpecial) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}
