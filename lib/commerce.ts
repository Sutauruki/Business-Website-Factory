/**
 * Ordering helpers shared by the website (server), the checkout (browser)
 * and the order API route.
 *
 * In the "checkout" flow, every product and pricing plan with a numeric
 * price becomes purchasable. Prices are read from the same labels you write
 * in `config/content.ts` ("₦8,500", "From ₦45,000"), so there is only one
 * place to change a price. Labels without a number ("Ask us") stay on
 * WhatsApp.
 */
import type { CommerceConfig, OrderFlow, PricingPlan, ProductItem, SiteConfig } from "./types";

export type Currency = NonNullable<CommerceConfig["currency"]>;

/** What an order button carries to the checkout. */
export interface OrderData {
  name: string;
  /** Price in major units, e.g. 8500 for ₦8,500. */
  price: number;
  image?: string;
}

/** The configured order flow ("whatsapp" unless set). */
export function orderFlow(config: SiteConfig): OrderFlow {
  return config.commerce?.flow ?? "whatsapp";
}

export function currencyOf(config: SiteConfig): Currency {
  return config.commerce?.currency ?? "NGN";
}

/**
 * The first number in a price label, in major units.
 * "₦1,250,000" → 1250000 · "From ₦45,000" → 45000 · "Ask us" → null.
 */
export function parsePrice(label: string | undefined): number | null {
  const match = label?.replace(/,/g, "").match(/\d+(?:\.\d{1,2})?/);
  if (!match) return null;
  const value = Number(match[0]);
  return Number.isFinite(value) && value > 0 ? value : null;
}

/** Format an amount for display, e.g. 8500 → "₦8,500". */
export function formatMoney(amount: number, currency: Currency = "NGN"): string {
  return new Intl.NumberFormat("en-NG", { style: "currency", currency, maximumFractionDigits: 2, minimumFractionDigits: 0 }).format(amount);
}

/** Order data for a product, or `null` when it has no usable price. */
export function productOrder(item: ProductItem): OrderData | null {
  const price = parsePrice(item.price);
  return price ? { name: item.name, price, image: item.image.src } : null;
}

/** Order data for a pricing plan without its own button, or `null`. */
export function planOrder(plan: PricingPlan): OrderData | null {
  if (plan.cta) return null;
  const price = parsePrice(plan.price);
  return price ? { name: plan.name, price } : null;
}

/** Everything that can be bought on a site, by name. The server's source of truth for prices. */
export function catalog(config: SiteConfig): Map<string, OrderData> {
  const items = new Map<string, OrderData>();
  for (const product of config.content.products?.items ?? []) {
    const order = productOrder(product);
    if (order) items.set(order.name, order);
  }
  for (const plan of config.content.pricing?.plans ?? []) {
    const order = planOrder(plan);
    if (order && !items.has(order.name)) items.set(order.name, order);
  }
  return items;
}

/** `data-order` attribute for an order button, so the checkout can pick it up. */
export function orderAttr(order: OrderData | null): { "data-order"?: string } {
  return order ? { "data-order": JSON.stringify(order) } : {};
}
