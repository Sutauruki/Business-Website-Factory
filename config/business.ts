/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  BUSINESS INFORMATION
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Your client's name, contact details, WhatsApp, social links and opening
 *  hours. Everything here is used across the whole site (navbar, footer,
 *  contact section, map, WhatsApp buttons and search-engine data).
 *
 *  Tip: a field left empty ("") or removed simply disappears from the site.
 */
import type { Business } from "@/lib/types";
import { whatsappMessages } from "@/lib/whatsapp";

export const business: Business = {
  name: "Your Business Name",
  category: "restaurant", // restaurant | fashion | salon | shortlet | school | realEstate | logistics | cleaning | events | church | carDetailing | hotel | boutique
  tagline: "A short line that says what you do and for whom",
  description:
    "One or two sentences describing the business. This appears in the footer and in Google search results, so make it clear and specific.",

  // Leave `logo` out to use a clean text wordmark. To use an image logo:
  // logo: { src: "/images/logo.svg", alt: "Your Business Name", width: 140, height: 40 },

  contact: {
    phone: "+234 800 000 0000",
    email: "hello@example.com",
    address: "12 Example Street\nLekki Phase 1, Lagos",
    mapQuery: "Lekki Phase 1, Lagos",
    // formEndpoint: "https://formspree.io/f/your-id",
  },

  whatsapp: {
    number: "+234 800 000 0000",
    defaultMessage: whatsappMessages.enquiry,
    floatingButton: true,
  },

  socialLinks: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    // x: "https://x.com/",
    // tiktok: "https://tiktok.com/@",
    // linkedin: "https://linkedin.com/company/",
    // youtube: "https://youtube.com/@",
  },

  openingHours: [
    { days: "Monday – Friday", hours: "8:00am – 6:00pm" },
    { days: "Saturday", hours: "10:00am – 4:00pm" },
    { days: "Sunday", hours: "Closed" },
  ],

  // foundedYear: 2018,
  // legalLine: "RC 0000000",
};
