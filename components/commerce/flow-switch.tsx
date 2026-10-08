"use client";

/** "Order flow" dropdown in the demo bar: WhatsApp first or Paystack checkout. */
import type { OrderFlow } from "@/lib/types";
import { setDemoFlow, useOrderFlow } from "./flow";

const options: { id: OrderFlow; label: string; hint: string }[] = [
  { id: "whatsapp", label: "WhatsApp first", hint: "Order buttons open a pre-filled WhatsApp chat" },
  { id: "checkout", label: "Paystack checkout", hint: "Bag, online payment, emailed order & receipt" },
];

export function FlowSwitch({ configured, triggerClassName, panelClassName, itemClassName }: {
  configured: OrderFlow;
  triggerClassName: string;
  panelClassName: string;
  itemClassName: string;
}) {
  const flow = useOrderFlow(configured);
  const current = options.find((option) => option.id === flow) ?? options[0];

  return (
    <details className="group relative">
      <summary className={triggerClassName}>
        <span className="text-white/60">Order flow:</span> {current.label}
        <svg viewBox="0 0 20 20" className="size-3.5 opacity-70 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="m5 8 5 5 5-5" />
        </svg>
      </summary>
      <ul className={`${panelClassName} right-0 w-72`}>
        {options.map((option) => (
          <li key={option.id}>
            <button
              type="button"
              aria-pressed={option.id === flow}
              onClick={(event) => {
                setDemoFlow(option.id);
                event.currentTarget.closest("details")?.removeAttribute("open");
              }}
              className={`${itemClassName} w-full cursor-pointer text-left`}
            >
              <span>
                <span className="block">{option.label}</span>
                <span className="block text-[0.72rem] text-white/50">{option.hint}</span>
              </span>
              {option.id === flow ? <span aria-hidden="true">✓</span> : null}
            </button>
          </li>
        ))}
      </ul>
    </details>
  );
}
