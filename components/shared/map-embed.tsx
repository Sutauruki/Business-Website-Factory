/**
 * Google Maps embed (no API key required) plus a "Get directions" link.
 * The map only loads when it scrolls into view (`loading="lazy"`).
 */
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export function mapQueryFor(query: string | undefined, address: string | undefined): string | null {
  const value = (query || address || "").replace(/\n/g, ", ").trim();
  return value || null;
}

export function directionsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

interface MapEmbedProps {
  query: string;
  title: string;
  className?: string;
  /** Apply a subtle greyscale filter to blend with minimal/luxury designs. */
  muted?: boolean;
}

export function MapEmbed({ query, title, className, muted }: MapEmbedProps) {
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`;
  return (
    <div className={cn("relative overflow-hidden bg-surface", className)}>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className={cn("absolute inset-0 size-full border-0", muted && "grayscale-[0.85] contrast-[1.05]")}
        allowFullScreen
      />
    </div>
  );
}

export function DirectionsLink({ query, className, label = "Get directions" }: { query: string; className?: string; label?: string }) {
  return (
    <a href={directionsUrl(query)} target="_blank" rel="noopener noreferrer" className={cn("inline-flex items-center gap-2", className)}>
      <span>{label}</span>
      <Icon name="arrow-up-right" className="size-4" />
      <span className="sr-only">(opens Google Maps)</span>
    </a>
  );
}
