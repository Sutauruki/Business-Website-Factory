/**
 * Endlessly scrolling strip of short phrases (CSS-only animation).
 * Pauses on hover and stays still for visitors who prefer reduced motion.
 */
import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  className?: string;
  itemClassName?: string;
  /** Character placed between items. */
  separator?: string;
}

export function Marquee({ items, className, itemClassName, separator = "✦" }: MarqueeProps) {
  if (!items.length) return null;
  // Repeat the list so a single row is always wider than the screen.
  const repeated = Array.from({ length: Math.max(2, Math.ceil(8 / items.length)) }, () => items).flat();

  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {repeated.map((item, i) => (
        <li key={`${item}-${i}`} className={cn("flex items-center whitespace-nowrap", itemClassName)}>
          <span>{item}</span>
          <span aria-hidden="true" className="px-6 opacity-70 sm:px-8">
            {separator}
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={cn("marquee overflow-hidden", className)}>
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
