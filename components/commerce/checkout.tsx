"use client";

/**
 * The checkout flow: a bag, a details form, Paystack payment and an order
 * confirmation. It wakes up only when the order flow is "checkout"; then any
 * button carrying `data-order` (products, pricing plans) adds to the bag
 * instead of opening WhatsApp. Without JavaScript those buttons still work
 * as WhatsApp links.
 *
 * Real payments need NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY in the browser and the
 * /api/orders route (PAYSTACK_SECRET_KEY, RESEND_API_KEY) to verify the
 * payment and email the order. Demo pages simulate the payment and show the
 * emails that would be sent.
 */
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { formatMoney, type Currency, type OrderData } from "@/lib/commerce";
import type { OrderFlow } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { persistFlowFromUrl, useOrderFlow } from "./flow";

export interface CheckoutProps {
  businessName: string;
  configuredFlow: OrderFlow;
  isDemo: boolean;
  currency: Currency;
  collectAddress: boolean;
  whatsappNumber: string | null;
  /** Inbox shown as the recipient of new-order emails. */
  orderEmail?: string;
  paystackKey?: string;
}

interface BagItem extends OrderData {
  qty: number;
}

interface Customer {
  name: string;
  email: string;
  phone: string;
  address: string;
  note: string;
}

type Step = "bag" | "details" | "pay" | "processing" | "done" | "error";

declare global {
  interface Window {
    PaystackPop?: new () => {
      newTransaction(options: {
        key: string;
        email: string;
        amount: number;
        currency: string;
        reference: string;
        metadata?: Record<string, unknown>;
        onSuccess: (transaction: { reference: string }) => void;
        onCancel: () => void;
      }): void;
    };
  }
}

const field =
  "mt-1.5 h-11 w-full rounded-[min(var(--site-radius-md),10px)] border border-line bg-bg px-3 text-[0.95rem] text-fg placeholder:text-muted/70";
const primaryBtn =
  "inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[min(var(--site-radius-pill),12px)] bg-fg px-6 font-semibold text-bg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50";

/*
 * The bag lives in sessionStorage so it survives moving between pages, with
 * an in-memory fallback when storage is blocked. Snapshots are cached so
 * React sees a stable value until the bag changes.
 */
const bagListeners = new Set<() => void>();
const memory = new Map<string, string>();
const bagCache = { key: "", raw: null as string | null, items: [] as BagItem[] };
const EMPTY_BAG: BagItem[] = [];

function readBag(key: string): BagItem[] {
  let raw: string | null = memory.get(key) ?? null;
  try {
    raw = sessionStorage.getItem(key) ?? raw;
  } catch {
    // Blocked storage: use memory.
  }
  if (key !== bagCache.key || raw !== bagCache.raw) {
    let items: BagItem[] = [];
    try {
      const parsed = JSON.parse(raw ?? "[]");
      if (Array.isArray(parsed)) items = parsed;
    } catch {
      // Unreadable: start empty.
    }
    Object.assign(bagCache, { key, raw, items });
  }
  return bagCache.items;
}

function writeBag(key: string, items: BagItem[]) {
  const raw = JSON.stringify(items);
  memory.set(key, raw);
  try {
    sessionStorage.setItem(key, raw);
  } catch {
    // Memory copy is enough for this page.
  }
  bagListeners.forEach((listener) => listener());
}

function subscribeBag(listener: () => void) {
  bagListeners.add(listener);
  return () => bagListeners.delete(listener);
}

function newReference() {
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `ORD-${Date.now().toString(36).toUpperCase()}-${random}`;
}

function loadPaystack(): Promise<void> {
  if (window.PaystackPop) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://js.paystack.co/v2/inline.js";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Could not load Paystack"));
    document.head.appendChild(script);
  });
}

function BagIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

export function Checkout(props: CheckoutProps) {
  const { businessName, configuredFlow, isDemo, currency, collectAddress, whatsappNumber, orderEmail, paystackKey } = props;
  const flow = useOrderFlow(configuredFlow, isDemo);
  const storageKey = `bwf-bag:${businessName}`;
  const bag = useSyncExternalStore(subscribeBag, () => readBag(storageKey), () => EMPTY_BAG);
  const setBag = useCallback(
    (next: BagItem[] | ((items: BagItem[]) => BagItem[])) => writeBag(storageKey, typeof next === "function" ? next(readBag(storageKey)) : next),
    [storageKey],
  );
  // What was just paid for, kept for the confirmation after the bag empties.
  const [paid, setPaid] = useState<BagItem[]>([]);
  const [step, setStep] = useState<Step>("bag");
  const [customer, setCustomer] = useState<Customer>({ name: "", email: "", phone: "", address: "", note: "" });
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);

  const sumOf = (items: BagItem[]) => items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const total = useMemo(() => sumOf(bag), [bag]);
  const count = bag.reduce((sum, item) => sum + item.qty, 0);
  const money = (amount: number) => formatMoney(amount, currency);

  const open = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  const close = () => dialogRef.current?.close();

  // Swap the order button labels (styles/globals.css) to match the active flow.
  useEffect(() => {
    document.querySelector("[data-site-root]")?.setAttribute("data-flow", flow);
  }, [flow]);
  useEffect(() => {
    if (isDemo) persistFlowFromUrl();
  }, [isDemo]);

  // In the checkout flow, order buttons add to the bag instead of opening WhatsApp.
  useEffect(() => {
    if (flow !== "checkout") return;
    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest<HTMLElement>("[data-order]");
      if (!target || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
      let order: OrderData;
      try {
        order = JSON.parse(target.dataset.order ?? "");
      } catch {
        return;
      }
      event.preventDefault();
      setBag((items) => {
        const existing = items.find((item) => item.name === order.name);
        return existing
          ? items.map((item) => (item === existing ? { ...item, qty: item.qty + 1 } : item))
          : [...items, { ...order, qty: 1 }];
      });
      setStep("bag");
      open();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [flow, open, setBag]);

  const setQty = (name: string, qty: number) =>
    setBag((items) => (qty <= 0 ? items.filter((item) => item.name !== name) : items.map((item) => (item.name === name ? { ...item, qty } : item))));

  const whatsappOrder = buildWhatsAppUrl(
    whatsappNumber,
    `Hello, I'd like to order:\n${bag.map((item) => `• ${item.qty} × ${item.name} (${money(item.price * item.qty)})`).join("\n")}\nTotal: ${money(total)}`,
  );

  async function confirm(ref: string) {
    setStep("processing");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reference: ref, items: bag.map(({ name, qty }) => ({ name, qty })), customer }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "We couldn't confirm your payment.");
      setPaid(bag);
      setBag([]);
      setStep("done");
    } catch (e) {
      setError(e instanceof Error ? e.message : "We couldn't confirm your payment.");
      setStep("error");
    }
    open();
  }

  async function pay() {
    const ref = newReference();
    setReference(ref);
    setError("");
    if (isDemo) {
      // Demo pages show a stand-in for the Paystack window.
      setStep("pay");
      return;
    }
    if (!paystackKey) {
      setError("Online payment isn't set up yet. Please send your order on WhatsApp.");
      setStep("error");
      return;
    }
    try {
      await loadPaystack();
      // Paystack opens its own window; close ours so it isn't covered.
      close();
      new window.PaystackPop!().newTransaction({
        key: paystackKey!,
        email: customer.email,
        amount: Math.round(total * 100),
        currency,
        reference: ref,
        metadata: { customer_name: customer.name, phone: customer.phone },
        onSuccess: (transaction) => void confirm(transaction.reference),
        onCancel: () => {
          setStep("details");
          open();
        },
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Payment could not start.");
      setStep("error");
      open();
    }
  }

  function simulatePayment() {
    setStep("processing");
    window.setTimeout(() => {
      setPaid(bag);
      setBag([]);
      setStep("done");
    }, 1400);
  }

  const summary = (items: BagItem[]) => (
    <ul className="divide-y divide-line text-sm">
      {items.map((item) => (
        <li key={item.name} className="flex justify-between gap-4 py-2">
          <span>
            {item.qty} × {item.name}
          </span>
          <span className="tabular-nums">{money(item.price * item.qty)}</span>
        </li>
      ))}
      <li className="flex justify-between gap-4 py-2 font-semibold">
        <span>Total</span>
        <span className="tabular-nums">{money(sumOf(items))}</span>
      </li>
    </ul>
  );

  if (flow !== "checkout") return null;

  return (
    <>
      {count > 0 ? (
        <button
          type="button"
          onClick={() => {
            setStep("bag");
            open();
          }}
          className="fixed right-4 bottom-[5.5rem] z-40 inline-flex h-14 cursor-pointer items-center gap-2 rounded-full bg-fg px-5 font-semibold text-bg shadow-[0_8px_24px_-6px_rgba(0,0,0,0.45)] transition-transform hover:scale-105 sm:right-6 sm:bottom-24"
        >
          <BagIcon className="size-5" />
          <span className="tabular-nums">{count}</span>
          <span className="sr-only">items in your bag — view bag</span>
        </button>
      ) : null}

      <dialog
        ref={dialogRef}
        aria-labelledby="checkout-title"
        onClose={() => {
          if (step === "done") setStep("bag");
        }}
        className="fixed inset-y-0 right-0 left-auto m-0 h-full max-h-none w-full max-w-md overflow-y-auto bg-bg p-0 text-fg shadow-2xl backdrop:bg-black/50 sm:border-l sm:border-line"
        style={{ fontFamily: "var(--site-font-body)" }}
      >
        <div className="flex min-h-full flex-col">
          <header className="flex items-center justify-between border-b border-line px-6 py-4">
            <h2 id="checkout-title" className="text-lg font-semibold">
              {step === "bag" ? "Your bag" : step === "details" ? "Your details" : step === "done" ? "Order confirmed" : "Payment"}
            </h2>
            <button type="button" onClick={close} className="-mr-2 inline-flex size-10 cursor-pointer items-center justify-center rounded-full hover:bg-surface" aria-label="Close">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </header>

          {isDemo ? (
            <p className="bg-amber-100 px-6 py-2 text-xs text-amber-900">Demo checkout — no real payment is taken and no emails are sent.</p>
          ) : null}

          <div className="flex-1 px-6 py-6">
            {step === "bag" ? (
              bag.length ? (
                <>
                  <ul className="space-y-5">
                    {bag.map((item) => (
                      <li key={item.name} className="flex gap-4">
                        {item.image ? (
                          <Image src={item.image} alt="" width={72} height={72} className="size-[4.5rem] shrink-0 rounded-md object-cover" />
                        ) : (
                          <span className="flex size-[4.5rem] shrink-0 items-center justify-center rounded-md bg-surface">
                            <BagIcon className="size-6 opacity-60" />
                          </span>
                        )}
                        <div className="flex-1">
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-muted tabular-nums">{money(item.price)}</p>
                          <div className="mt-2 flex items-center gap-3">
                            <div className="inline-flex items-center rounded-md border border-line">
                              <button type="button" onClick={() => setQty(item.name, item.qty - 1)} className="size-8 cursor-pointer" aria-label={`One less ${item.name}`}>
                                −
                              </button>
                              <span className="w-6 text-center text-sm tabular-nums" aria-label="Quantity">
                                {item.qty}
                              </span>
                              <button type="button" onClick={() => setQty(item.name, item.qty + 1)} className="size-8 cursor-pointer" aria-label={`One more ${item.name}`}>
                                +
                              </button>
                            </div>
                            <button type="button" onClick={() => setQty(item.name, 0)} className="cursor-pointer text-xs text-muted underline underline-offset-4">
                              Remove
                            </button>
                          </div>
                        </div>
                        <p className="text-sm font-medium tabular-nums">{money(item.price * item.qty)}</p>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex justify-between border-t border-line pt-4 text-lg font-semibold">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{money(total)}</span>
                  </div>
                  <button type="button" className={`${primaryBtn} mt-6`} onClick={() => setStep("details")}>
                    Checkout
                  </button>
                  {whatsappOrder ? (
                    <a href={whatsappOrder} target="_blank" rel="noopener noreferrer" className="mt-4 block text-center text-sm text-muted underline underline-offset-4 hover:text-fg">
                      Prefer WhatsApp? Send this order in a chat
                    </a>
                  ) : null}
                </>
              ) : (
                <p className="py-10 text-center text-muted">Your bag is empty.</p>
              )
            ) : null}

            {step === "details" ? (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  void pay();
                }}
                className="space-y-4"
              >
                {(
                  [
                    ["name", "Full name", "text", "name"],
                    ["email", "Email (for your receipt)", "email", "email"],
                    ["phone", "Phone", "tel", "tel"],
                  ] as const
                ).map(([key, label, type, autoComplete]) => (
                  <label key={key} className="block text-sm font-medium">
                    {label}
                    <input
                      required
                      type={type}
                      autoComplete={autoComplete}
                      value={customer[key]}
                      onChange={(event) => setCustomer({ ...customer, [key]: event.target.value })}
                      className={field}
                    />
                  </label>
                ))}
                {collectAddress ? (
                  <label className="block text-sm font-medium">
                    Delivery address
                    <textarea
                      required
                      rows={2}
                      autoComplete="street-address"
                      value={customer.address}
                      onChange={(event) => setCustomer({ ...customer, address: event.target.value })}
                      className={`${field} h-auto py-2`}
                    />
                  </label>
                ) : null}
                <label className="block text-sm font-medium">
                  Note <span className="font-normal text-muted">(optional)</span>
                  <input value={customer.note} onChange={(event) => setCustomer({ ...customer, note: event.target.value })} className={field} />
                </label>
                <div className="rounded-lg bg-surface p-4">{summary(bag)}</div>
                <button type="submit" className={primaryBtn}>
                  Pay {money(total)}
                </button>
                <p className="text-center text-xs text-muted">Secure payment by Paystack · card, transfer or USSD</p>
                <button type="button" onClick={() => setStep("bag")} className="mx-auto block cursor-pointer text-sm text-muted underline underline-offset-4">
                  Back to bag
                </button>
              </form>
            ) : null}

            {step === "pay" ? (
              // Stand-in for the Paystack window on demo pages.
              <div className="overflow-hidden rounded-xl border border-line bg-white text-[#011b33] shadow-lg">
                <div className="flex items-center justify-between border-b border-black/10 px-5 py-4 text-sm">
                  <span className="font-semibold">{customer.email}</span>
                  <span>
                    Pay <strong className="text-[#09a5db]">{money(total)}</strong>
                  </span>
                </div>
                <div className="space-y-3 p-5 text-sm">
                  <p className="text-xs tracking-wide text-black/50 uppercase">Test card</p>
                  <p className="rounded-md border border-black/15 px-3 py-2.5 font-mono tracking-wider">4084 0840 8408 4081</p>
                  <div className="grid grid-cols-2 gap-3">
                    <p className="rounded-md border border-black/15 px-3 py-2.5 font-mono">12 / 30</p>
                    <p className="rounded-md border border-black/15 px-3 py-2.5 font-mono">408</p>
                  </div>
                  <button type="button" onClick={simulatePayment} className="mt-2 h-12 w-full cursor-pointer rounded-md bg-[#3bb75e] font-semibold text-white hover:brightness-105">
                    Pay {money(total)}
                  </button>
                  <p className="text-center text-xs text-black/50">Secured by paystack</p>
                </div>
              </div>
            ) : null}

            {step === "processing" ? (
              <div className="flex flex-col items-center gap-4 py-16 text-center" role="status">
                <span className="size-10 animate-spin rounded-full border-2 border-line border-t-fg" aria-hidden="true" />
                <p>Confirming your payment…</p>
              </div>
            ) : null}

            {step === "error" ? (
              <div className="py-10 text-center" role="alert">
                <p className="font-semibold">Something went wrong</p>
                <p className="mt-2 text-sm text-muted">{error}</p>
                {paystackKey ? <p className="mt-2 text-sm text-muted">If you were charged, keep this reference: {reference}</p> : null}
                {whatsappOrder ? (
                  <a href={whatsappOrder} target="_blank" rel="noopener noreferrer" className={`${primaryBtn} mt-6`}>
                    Message us on WhatsApp
                  </a>
                ) : null}
              </div>
            ) : null}

            {step === "done" ? (
              <div>
                <div className="text-center">
                  <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#3bb75e] text-white">
                    <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  <p className="mt-5 text-xl font-semibold">Thank you, {customer.name.split(" ")[0] || "friend"}!</p>
                  <p className="mt-2 text-sm text-muted">
                    Payment received. Order <strong className="text-fg">{reference}</strong>. A receipt is on its way to {customer.email}.
                  </p>
                </div>
                {isDemo ? (
                  <div className="mt-8">
                    <p className="text-xs font-semibold tracking-wide text-muted uppercase">Behind the scenes — emails sent automatically</p>
                    {[
                      { to: orderEmail ?? `orders@${businessName.toLowerCase().replace(/[^a-z]+/g, "")}.example`, subject: `New paid order ${reference}`, lead: `${customer.name || "A customer"} paid ${money(sumOf(paid))} with Paystack.` },
                      { to: customer.email, subject: `Your ${businessName} receipt`, lead: `Thanks for your order. We'll be in touch on ${customer.phone || "your phone"} about delivery.` },
                    ].map((mail) => (
                      <article key={mail.subject} className="mt-3 rounded-lg border border-line bg-surface p-4 text-sm">
                        <p className="text-xs text-muted">To: {mail.to}</p>
                        <p className="mt-1 font-semibold">{mail.subject}</p>
                        <p className="mt-2 text-muted">{mail.lead}</p>
                        <div className="mt-3 rounded-md bg-bg px-3">{summary(paid)}</div>
                      </article>
                    ))}
                    <p className="mt-4 text-xs text-muted">The order is also saved in Paystack&apos;s dashboard, where the business can see every payment.</p>
                  </div>
                ) : null}
                <button type="button" className={`${primaryBtn} mt-8`} onClick={close}>
                  Continue browsing
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </dialog>
    </>
  );
}
