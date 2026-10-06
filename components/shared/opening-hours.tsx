import type { OpeningHours } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Opening hours as an accessible definition list. */
export function OpeningHoursList({
  hours,
  className,
  rowClassName,
}: {
  hours: OpeningHours[];
  className?: string;
  rowClassName?: string;
}) {
  if (!hours.length) return null;
  return (
    <dl className={cn("space-y-2 text-sm", className)}>
      {hours.map((entry) => (
        <div key={entry.days} className={cn("flex items-baseline justify-between gap-6", rowClassName)}>
          <dt className="opacity-80">{entry.days}</dt>
          <dd className="text-right font-medium tabular-nums">{entry.hours}</dd>
        </div>
      ))}
    </dl>
  );
}
