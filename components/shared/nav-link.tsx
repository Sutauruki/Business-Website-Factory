"use client";

/**
 * Navigation link that marks the current page with `aria-current="page"`,
 * so templates can style the active menu item (and screen readers announce it).
 */
import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const isAnchor = href.includes("#");
  const active = !isAnchor && pathname === href;
  return (
    <Link href={href} className={className} aria-current={active ? "page" : undefined}>
      {children}
    </Link>
  );
}
