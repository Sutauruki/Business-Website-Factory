/**
 * Renders titles with optional emphasis. Wrap words in *asterisks* in your
 * config to emphasise them, e.g. "Fresh food, *made with love*".
 *
 * Each template styles emphasis differently: italic serif (Editorial,
 * Luxury), brand colour (Modern, Minimal) or a highlighter block (Bold).
 */
import type { TemplateId } from "@/lib/types";
import { cn } from "@/lib/utils";

// Emphasis styles per template, for light and dark backgrounds.
const emphasis: Record<TemplateId, { light: string; dark: string }> = {
  modern: { light: "text-primary", dark: "text-accent" },
  editorial: { light: "italic font-normal text-primary", dark: "italic font-normal text-accent" },
  minimal: { light: "text-muted", dark: "opacity-75" },
  bold: {
    light: "relative inline-block bg-accent px-[0.12em] text-accent-fg [box-decoration-break:clone]",
    dark: "relative inline-block bg-accent px-[0.12em] text-accent-fg [box-decoration-break:clone]",
  },
  luxury: { light: "italic text-accent", dark: "italic text-accent" },
  worship: { light: "text-primary", dark: "text-accent" },
};

export function RichTitle({
  text,
  template,
  tone = "light",
}: {
  text: string;
  template: TemplateId;
  /** Background the title sits on — emphasis colours adapt for contrast. */
  tone?: "light" | "dark";
}) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <em key={index} className={cn(!emphasis[template][tone].includes("italic") && "not-italic", emphasis[template][tone])}>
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
