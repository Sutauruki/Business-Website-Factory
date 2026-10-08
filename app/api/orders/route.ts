/**
 * POST /api/orders — confirms a Paystack payment and emails the order.
 *
 * Called by the checkout after Paystack reports success. It never trusts the
 * browser's prices: it rebuilds the total from the prices in your config,
 * asks Paystack whether that exact amount was paid for this reference, then
 * emails the business and the customer through Resend.
 *
 * Needs PAYSTACK_SECRET_KEY, RESEND_API_KEY and ORDER_EMAIL_FROM (see
 * .env.example). Only active on a client website with `flow: "checkout"`.
 */
import { siteConfig, siteSettings } from "@/config";
import { catalog, currencyOf, formatMoney, orderFlow } from "@/lib/commerce";

interface OrderLine {
  name: string;
  qty: number;
}

interface Customer {
  name: string;
  email: string;
  phone: string;
  address?: string;
  note?: string;
}

const text = (value: unknown, max = 300) => (typeof value === "string" ? value.trim().slice(0, max) : "");

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);

function error(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

function parseBody(body: unknown): { reference: string; lines: OrderLine[]; customer: Customer } | null {
  if (!body || typeof body !== "object") return null;
  const data = body as Record<string, unknown>;
  const reference = text(data.reference, 100);
  const raw = data.customer as Record<string, unknown> | undefined;
  const customer: Customer = {
    name: text(raw?.name, 120),
    email: text(raw?.email, 200),
    phone: text(raw?.phone, 40),
    address: text(raw?.address, 400),
    note: text(raw?.note, 400),
  };
  const lines = Array.isArray(data.items)
    ? data.items.slice(0, 50).map((item) => ({ name: text(item?.name, 200), qty: Math.floor(Number(item?.qty)) }))
    : [];
  const valid =
    /^[\w-]{6,100}$/.test(reference) &&
    customer.name &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email) &&
    lines.length > 0 &&
    lines.every((line) => line.name && line.qty > 0 && line.qty <= 99);
  return valid ? { reference, lines, customer } : null;
}

async function sendEmail(to: string, subject: string, html: string, idempotencyKey: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
      // Resend ignores repeats with the same key, so a retried request can't email twice.
      "Idempotency-Key": idempotencyKey,
    },
    body: JSON.stringify({ from: process.env.ORDER_EMAIL_FROM, to: [to], subject, html }),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
}

export async function POST(request: Request) {
  if (siteSettings.demoMode || orderFlow(siteConfig) !== "checkout") return error("Online checkout is not enabled.", 404);
  if (!process.env.PAYSTACK_SECRET_KEY) return error("Payments are not configured.", 503);

  const order = parseBody(await request.json().catch(() => null));
  if (!order) return error("Some order details are missing or invalid.", 400);

  // Rebuild the total from the config — the browser's prices are never used.
  const prices = catalog(siteConfig);
  const currency = currencyOf(siteConfig);
  const rows = [];
  for (const line of order.lines) {
    const item = prices.get(line.name);
    if (!item) return error(`"${line.name}" is not available to buy online.`, 400);
    rows.push({ ...line, amount: item.price * line.qty });
  }
  const total = rows.reduce((sum, row) => sum + row.amount, 0);

  const verify = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(order.reference)}`, {
    headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` },
    cache: "no-store",
  });
  const payment = (await verify.json().catch(() => null))?.data;
  if (!verify.ok || payment?.status !== "success") return error("We couldn't find a successful payment for this order.", 402);
  if (payment.amount !== Math.round(total * 100) || payment.currency !== currency) {
    console.error(`[orders] Amount mismatch for ${order.reference}: paid ${payment.amount} ${payment.currency}, expected ${Math.round(total * 100)} ${currency}`);
    return error("The amount paid doesn't match the order. Please contact us with your reference.", 409);
  }

  const { business } = siteConfig;
  const inbox = siteConfig.commerce?.orderEmail || business.contact.email;
  const c = order.customer;
  const table = `<table cellpadding="6" style="border-collapse:collapse;width:100%;max-width:520px">${rows
    .map((row) => `<tr><td>${row.qty} × ${escapeHtml(row.name)}</td><td align="right">${formatMoney(row.amount, currency)}</td></tr>`)
    .join("")}<tr><td><strong>Total paid</strong></td><td align="right"><strong>${formatMoney(total, currency)}</strong></td></tr></table>`;
  const details = `<p>${escapeHtml(c.name)}<br>${escapeHtml(c.email)}<br>${escapeHtml(c.phone)}${c.address ? `<br>${escapeHtml(c.address).replace(/\n/g, "<br>")}` : ""}</p>${c.note ? `<p><em>Note:</em> ${escapeHtml(c.note)}</p>` : ""}`;

  if (process.env.RESEND_API_KEY && process.env.ORDER_EMAIL_FROM) {
    try {
      const jobs = [
        sendEmail(c.email, `Your ${business.name} receipt — ${order.reference}`, `<p>Hi ${escapeHtml(c.name)},</p><p>Thank you for your order. Your payment has been received.</p>${table}<p>Reference: ${order.reference}</p><p>${escapeHtml(business.name)}${business.contact.phone ? ` · ${escapeHtml(business.contact.phone)}` : ""}</p>`, `${order.reference}-customer`),
      ];
      if (inbox) {
        jobs.push(sendEmail(inbox, `New paid order ${order.reference} — ${formatMoney(total, currency)}`, `<p>A new order has been paid with Paystack.</p>${table}<h3>Customer</h3>${details}<p>Reference: ${order.reference}</p>`, `${order.reference}-business`));
      }
      await Promise.all(jobs);
    } catch (e) {
      // The payment is real even if an email fails: confirm the order and log it.
      console.error(`[orders] Email failed for ${order.reference}:`, e);
    }
  } else {
    console.warn(`[orders] Paid order ${order.reference} confirmed, but RESEND_API_KEY / ORDER_EMAIL_FROM are not set, so no emails were sent.`);
  }

  return Response.json({ ok: true, reference: order.reference, total });
}
