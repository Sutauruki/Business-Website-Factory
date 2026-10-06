/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  NAVIGATION & PAGES
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  `pages` turns the optional inner pages on or off. When a page is off, its
 *  menu link scrolls to the matching section on the home page instead — so
 *  a one-page website is just all four set to `false`.
 */
import type { NavigationConfig, PagesConfig } from "@/lib/types";

export const pages: PagesConfig = {
  about: true, //    /about
  services: true, // /services
  gallery: true, //  /gallery
  contact: true, //  /contact
};

export const navigation: NavigationConfig = {
  items: [
    { label: "About", page: "about", section: "about" },
    { label: "Services", page: "services", section: "services" },
    { label: "Gallery", page: "gallery", section: "gallery" },
    { label: "FAQ", section: "faq" },
    { label: "Contact", page: "contact", section: "contact" },
  ],
  cta: { label: "Chat on WhatsApp", action: "whatsapp" },
};
