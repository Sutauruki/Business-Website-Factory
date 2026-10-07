"use client";

/**
 * Accessible mobile menu built on the native <dialog> element:
 * focus is trapped inside while open, Escape closes it, and focus returns
 * to the menu button afterwards — with very little JavaScript.
 */
import Link from "next/link";
import { useId, useRef, useState } from "react";
import type { TemplateId } from "@/lib/types";
import { cn } from "@/lib/utils";

export interface MobileNavLink {
  label: string;
  href: string;
}

interface MobileNavProps {
  title: string;
  items: MobileNavLink[];
  cta?: { label: string; href: string; external: boolean };
  template: TemplateId;
  /** Extra lines shown at the bottom of the menu (phone, hours…). */
  footer?: React.ReactNode;
  triggerClassName?: string;
}

const panel: Record<TemplateId, string> = {
  modern: "bg-bg text-fg",
  editorial: "bg-bg text-fg",
  minimal: "bg-bg text-fg",
  bold: "bg-ink text-ink-fg",
  luxury: "bg-ink text-ink-fg",
  worship: "tex-grunge text-ink-fg",
};

const linkStyle: Record<TemplateId, string> = {
  modern: "font-display text-[1.75rem] font-bold tracking-[-0.02em]",
  editorial: "font-display text-[2.1rem] font-light tracking-[-0.02em]",
  minimal: "font-display text-2xl font-medium tracking-[-0.02em]",
  bold: "font-display text-[2.2rem] font-extrabold tracking-[-0.03em] uppercase",
  luxury: "font-display text-[2.3rem] font-light",
  worship: "font-display text-[2rem] font-extrabold tracking-[-0.03em]",
};

const ctaStyle: Record<TemplateId, string> = {
  modern: "rounded-btn bg-primary text-primary-fg font-semibold",
  editorial: "bg-ink text-ink-fg uppercase tracking-[0.16em] text-sm font-semibold",
  minimal: "rounded-btn bg-fg text-bg font-medium",
  bold: "rounded-btn bg-accent text-accent-fg font-bold border-2 border-ink-fg",
  luxury: "border border-accent text-ink-fg uppercase tracking-[0.28em] text-xs",
  worship: "rounded-chip bg-bg text-fg font-bold",
};

export function MobileNav({ title, items, cta, template, footer, triggerClassName }: MobileNavProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const id = useId();

  const show = () => {
    dialogRef.current?.showModal();
    setOpen(true);
  };
  const hide = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={id}
        className={cn("inline-flex size-11 items-center justify-center", triggerClassName)}
      >
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M4 8h16M4 16h16" strokeLinecap="round" />
        </svg>
        <span className="sr-only">Open menu</span>
      </button>

      <dialog
        id={id}
        ref={dialogRef}
        onClose={() => setOpen(false)}
        aria-label={`${title} menu`}
        className={cn(
          "fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto p-0 open:flex open:flex-col",
          panel[template],
        )}
      >
        <div className="flex items-center justify-between px-5 py-4 sm:px-8">
          <span className="font-display text-lg font-semibold">{title}</span>
          <button
            type="button"
            onClick={hide}
            className="inline-flex size-11 items-center justify-center"
            autoFocus
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
            <span className="sr-only">Close menu</span>
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 px-5 pt-6 sm:px-8">
          <ul className="space-y-1">
            {items.map((item) => (
              <li key={item.href + item.label} className={cn(template === "editorial" && "border-b border-line")}>
                <Link href={item.href} onClick={hide} className={cn("block py-3", linkStyle[template])}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-6 px-5 pt-8 pb-10 sm:px-8">
          {cta ? (
            <a
              href={cta.href}
              target={cta.external ? "_blank" : undefined}
              rel={cta.external ? "noopener noreferrer" : undefined}
              onClick={hide}
              className={cn("flex h-14 w-full items-center justify-center px-6", ctaStyle[template])}
            >
              {cta.label}
            </a>
          ) : null}
          {footer ? <div className="text-sm opacity-80">{footer}</div> : null}
        </div>
      </dialog>
    </>
  );
}
