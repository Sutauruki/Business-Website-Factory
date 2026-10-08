/**
 * ORDERING & PAYMENTS — how visitors order from your client.
 *
 * "whatsapp" (default): every order button opens WhatsApp with a pre-filled
 *   message. Nothing else to set up.
 *
 * "checkout": products and pricing plans get an "Add to bag" button, the
 *   visitor pays online with Paystack (card, transfer, USSD) and the paid
 *   order is emailed to the business and to the customer. Bookings and
 *   enquiries still go to WhatsApp. Needs these in `.env.local` and on your
 *   host (see DEPLOYMENT.md → "Online payments"):
 *     NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY, PAYSTACK_SECRET_KEY,
 *     RESEND_API_KEY, ORDER_EMAIL_FROM
 *
 * Prices come from the price labels in `config/content.ts` ("₦8,500"), so
 * there is only one place to change a price. Items priced "Ask us" stay on
 * WhatsApp.
 */
import type { CommerceConfig } from "@/lib/types";

export const commerce: CommerceConfig = {
  flow: "whatsapp",
  currency: "NGN",
  // Inbox for new-order emails. Defaults to the email in config/business.ts.
  // orderEmail: "orders@yourclient.com",
  collectAddress: true,
};
