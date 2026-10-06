/** Join class names, skipping falsy values. A tiny replacement for `clsx`. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Initials for monogram tiles, e.g. "Adaeze Okafor" → "AO". */
export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/** Zero-padded index used by numbered layouts, e.g. 0 → "01". */
export function pad(index: number): string {
  return String(index + 1).padStart(2, "0");
}

/** Turn a phone number into a `tel:` link. */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/** True for absolute URLs and special protocols that should open outside the site. */
export function isExternalHref(href: string): boolean {
  return /^(https?:)?\/\//.test(href);
}
