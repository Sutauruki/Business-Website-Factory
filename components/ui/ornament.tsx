/**
 * Decorative flourishes for the Luxury · Heritage version: a scrolled
 * divider under headings and a repeating floral band under the hero.
 * Both use `currentColor`, so they follow the text colour they sit in.
 */
import { cn } from "@/lib/utils";

/** A symmetrical scroll-and-diamond divider, about 14rem wide. */
export function Ornament({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 24" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" className={cn("h-6 w-60", className)}>
      <path d="M8 12h78M154 12h78" />
      <path d="M86 12c6-8 14-8 16-2s-6 8-9 3M154 12c-6-8-14-8-16-2s6 8 9 3" />
      <path d="M86 12c6 8 14 8 16 2M154 12c-6 8-14 8-16 2" />
      <path d="M120 4l8 8-8 8-8-8z" fill="currentColor" fillOpacity="0.15" />
      <circle cx="104" cy="12" r="1.6" fill="currentColor" />
      <circle cx="136" cy="12" r="1.6" fill="currentColor" />
      <circle cx="4" cy="12" r="2" />
      <circle cx="236" cy="12" r="2" />
    </svg>
  );
}

/** A full-width band of soft floral motifs, used under the Heritage hero. */
export function OrnamentBand({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("h-24 w-full text-accent opacity-[0.22] sm:h-28", className)}>
      <svg className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="heritage-band" width="168" height="112" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M84 20c-10 10-10 26 0 36 10-10 10-26 0-36z" fill="currentColor" fillOpacity="0.25" />
              <path d="M84 56c-14-4-28 2-34 14 14 4 28-2 34-14zM84 56c14-4 28 2 34 14-14 4-28-2-34-14z" />
              <path d="M84 56v40M66 92c6-8 12-10 18-4 6-6 12-4 18 4" />
              <circle cx="84" cy="56" r="4" fill="currentColor" />
              <path d="M0 64c14-10 28-10 40 0s26 10 40 0M88 64c14-10 28-10 40 0s26 10 40 0" opacity="0.6" />
              <path d="M10 28c6 0 10 4 10 10-6 0-10-4-10-10zM158 28c-6 0-10 4-10 10 6 0 10-4 10-10z" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#heritage-band)" />
      </svg>
    </div>
  );
}
