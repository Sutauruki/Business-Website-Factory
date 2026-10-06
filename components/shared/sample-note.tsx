import type { ResolvedSite } from "@/lib/resolve-site";
import { cn } from "@/lib/utils";

/**
 * Small label shown ONLY on demo pages next to testimonials, figures and
 * team members, making it clear that the content is placeholder text.
 * It never appears on your client's website.
 */
export function SampleNote({ site, className, children }: { site: ResolvedSite; className?: string; children?: React.ReactNode }) {
  if (!site.isDemo) return null;
  return (
    <p className={cn("mt-8 text-xs opacity-60", className)}>
      {children ?? "Sample content for demonstration — replace with your client's real information."}
    </p>
  );
}
