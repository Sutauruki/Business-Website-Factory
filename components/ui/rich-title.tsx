/**
 * Renders titles with optional emphasis. Wrap words in *asterisks* in your
 * config to emphasise them, e.g. "Fresh food, *made with love*".
 *
 * Each template styles emphasis differently: italic serif (Editorial,
 * Luxury), brand colour (Modern, Minimal) or a highlighter block (Bold).
 */
import type { TemplateId } from "@/lib/types";
import { cn } from "@/lib/utils";

const emphasis: Record<TemplateId, string> = {
  modern: "text-primary",
  editorial: "italic font-normal text-primary",
  minimal: "text-muted",
  bold: "relative inline-block bg-accent px-[0.12em] text-accent-fg [box-decoration-break:clone]",
  luxury: "italic text-accent",
};

export function RichTitle({ text, template, className }: { text: string; template: TemplateId; className?: string }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <em key={index} className={cn("not-italic", emphasis[template], className)}>
            {part.slice(1, -1)}
          </em>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

/** Strip emphasis markers for plain-text contexts (alt text, meta tags). */
export function plainTitle(text: string): string {
  return text.replace(/\*/g, "");
}
