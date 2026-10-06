import { SocialIcon, socialLabels, type SocialNetwork } from "@/components/ui/icon";
import type { ResolvedSite } from "@/lib/resolve-site";
import { cn } from "@/lib/utils";

const order: SocialNetwork[] = ["instagram", "facebook", "tiktok", "x", "linkedin", "youtube"];

interface SocialLinksProps {
  site: ResolvedSite;
  className?: string;
  linkClassName?: string;
  iconClassName?: string;
}

/** Icon links to every social profile set in `business.socialLinks`. */
export function SocialLinks({ site, className, linkClassName, iconClassName = "size-[1.15rem]" }: SocialLinksProps) {
  const links = order
    .map((network) => ({ network, url: site.business.socialLinks[network] }))
    .filter((item): item is { network: SocialNetwork; url: string } => Boolean(item.url));

  if (!links.length) return null;

  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {links.map(({ network, url }) => (
        <li key={network}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("inline-flex size-10 items-center justify-center transition-opacity hover:opacity-70", linkClassName)}
          >
            <SocialIcon network={network} className={iconClassName} />
            <span className="sr-only">
              {socialLabels[network]} (opens in a new tab)
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
