"use client";

/**
 * Interactive template switcher on the showcase: an accessible tab list
 * (arrow keys, Home/End) with desktop and mobile previews for each template.
 */
import Link from "next/link";
import { useRef, useState } from "react";
import { BrowserFrame, PhoneFrame } from "./device-frames";

export interface ExplorerTemplate {
  id: string;
  name: string;
  description: string;
  bestFor: string[];
  fonts: string;
  demoHref: string;
  demoLabel: string;
  alsoTry: { label: string; href: string }[];
}

export function TemplateExplorer({ templates }: { templates: ExplorerTemplate[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = templates[active];

  function onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = templates.length - 1;
    const next =
      event.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : event.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Templates"
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {templates.map((template, index) => {
          const selected = index === active;
          return (
            <button
              key={template.id}
              ref={(el) => {
                tabs.current[index] = el;
              }}
              id={`tab-${template.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`panel-${template.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={`flex h-11 shrink-0 cursor-pointer items-center gap-2.5 rounded-full border px-5 text-sm font-medium transition-colors ${
                selected ? "border-fg bg-fg text-bg" : "border-line bg-bg text-fg hover:border-fg/40"
              }`}
            >
              <span className="tabular-nums opacity-60">{String(index + 1).padStart(2, "0")}</span>
              {template.name}
            </button>
          );
        })}
      </div>

      <div
        key={current.id}
        id={`panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${current.id}`}
        tabIndex={0}
        className="mt-10 grid items-center gap-12 rounded-[1.75rem] border border-line bg-surface p-4 sm:p-8 lg:grid-cols-12 lg:gap-14 lg:p-10"
      >
        <div className="relative pr-[16%] pb-[10%] lg:col-span-8">
          <BrowserFrame src={`/showcase/${current.id}.jpg`} alt={`${current.name} template, desktop view`} url={`yourclient.com · ${current.name}`} />
          <PhoneFrame
            src={`/showcase/${current.id}-mobile.jpg`}
            alt={`${current.name} template, mobile view`}
            className="absolute right-0 bottom-0 w-[27%]"
          />
        </div>
        <div className="lg:col-span-4">
          <h3 className="text-3xl font-semibold tracking-[-0.03em]">{current.name}</h3>
          <p className="mt-4 leading-relaxed text-muted">{current.description}</p>
          <dl className="mt-8 space-y-4 border-t border-line pt-6 text-sm">
            <div className="flex justify-between gap-6">
              <dt className="text-muted">Typography</dt>
              <dd className="text-right font-medium">{current.fonts}</dd>
            </div>
            <div className="flex justify-between gap-6">
              <dt className="text-muted">Great for</dt>
              <dd className="text-right font-medium">{current.bestFor.slice(0, 3).join(", ")}</dd>
            </div>
          </dl>
          <Link
            href={current.demoHref}
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-fg px-6 font-semibold text-bg transition-opacity hover:opacity-90"
          >
            Open the {current.demoLabel} demo
            <span aria-hidden="true">→</span>
          </Link>
          <p className="mt-6 text-sm text-muted">Also try it with:</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {current.alsoTry.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex h-8 items-center rounded-full border border-line bg-bg px-3 text-[0.8rem] hover:border-fg/40">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
