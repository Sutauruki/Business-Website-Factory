/**
 * WhatsApp helpers.
 *
 * WhatsApp "click to chat" links have the form
 *   https://wa.me/<international number without + or spaces>?text=<message>
 *
 * These helpers accept the number in whatever format your client gives you
 * ("0803 123 4567", "+234 803 123 4567", "2348031234567") and produce a
 * correct link.
 */

/** Ready-made messages you can reuse in your config. */
export const whatsappMessages = {
  enquiry: "Hello, I'd like to make an enquiry.",
  order: "Hello, I'd like to place an order.",
  booking: "Hello, I'd like to make a booking.",
  apartment: "Hello, I'd like to book an apartment.",
  quote: "Hello, I'd like to request a quote.",
  appointment: "Hello, I'd like to book an appointment.",
  visit: "Hello, I'd like to schedule a visit.",
} as const;

/**
 * Convert a phone number into the digits-only international format WhatsApp
 * expects. Returns `null` when the number is empty or clearly invalid.
 *
 * @example normalizeWhatsAppNumber("0803 123 4567") // "2348031234567"
 * @example normalizeWhatsAppNumber("+44 7700 900123") // "447700900123"
 */
export function normalizeWhatsAppNumber(
  input: string | undefined | null,
  defaultCountryCode = "234",
): string | null {
  if (!input) return null;
  let value = input.trim().replace(/[\s().-]/g, "");
  if (!value) return null;

  if (value.startsWith("+")) {
    value = value.slice(1);
  } else if (value.startsWith("00")) {
    value = value.slice(2);
  } else if (value.startsWith("0")) {
    // Local format, e.g. 0803… → 234803…
    value = defaultCountryCode.replace(/\D/g, "") + value.slice(1);
  }

  const digits = value.replace(/\D/g, "");
  // E.164 numbers are at most 15 digits; anything shorter than 8 is not a real number.
  if (digits.length < 8 || digits.length > 15) return null;
  return digits;
}

/** Build a `wa.me` link. Returns `null` if the number is missing or invalid. */
export function buildWhatsAppUrl(
  number: string | undefined | null,
  message?: string,
  defaultCountryCode?: string,
): string | null {
  const normalized = normalizeWhatsAppNumber(number, defaultCountryCode);
  if (!normalized) return null;
  const text = message?.trim();
  return text
    ? `https://wa.me/${normalized}?text=${encodeURIComponent(text)}`
    : `https://wa.me/${normalized}`;
}
