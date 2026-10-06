/** DEMO — Logistics / delivery. All content is placeholder. */
import type { DemoPreset } from "@/lib/types";
import { DEMO_PHONE, demoNavigation, demoPages, demoSections, demoSeo, img } from "./_helpers";

const c = "logistics";

export const logisticsDemo: DemoPreset = {
  slug: "logistics",
  label: "Logistics & Delivery",
  recommendedTemplate: "bold",
  business: {
    name: "SwiftLane Logistics",
    category: "logistics",
    tagline: "Same-day dispatch and interstate delivery",
    description:
      "Same-day dispatch riders in Lagos, interstate waybill to 30+ cities, and delivery support for online vendors.",
    contact: {
      phone: DEMO_PHONE,
      email: "dispatch@swiftlane.example",
      address: "Unit 7, Ikeja Industrial Estate\nIkeja, Lagos",
      mapQuery: "Ikeja Industrial Estate, Lagos",
    },
    whatsapp: { number: DEMO_PHONE, defaultMessage: "Hello, I'd like to book a pickup.", floatingButton: true },
    socialLinks: { instagram: "https://instagram.com", x: "https://x.com", linkedin: "https://linkedin.com" },
    openingHours: [
      { days: "Monday – Saturday", hours: "7:00am – 9:00pm" },
      { days: "Sunday", hours: "10:00am – 6:00pm" },
    ],
  },
  theme: {
    colors: {
      primary: "#1f3a5f",
      accent: "#f28c28",
      background: "#f8f9fb",
      surface: "#eaeef3",
      foreground: "#101826",
      muted: "#566174",
      border: "#d9dfe7",
      ink: "#0f1a2b",
    },
    fonts: "template",
    radius: "template",
  },
  sections: demoSections,
  pages: demoPages,
  navigation: demoNavigation("Services", "Book a pickup", "Hello, I'd like to book a pickup."),
  seo: demoSeo(
    "SwiftLane Logistics",
    "Same-day dispatch in Lagos and interstate delivery to 30+ Nigerian cities. Book a pickup on WhatsApp and track every package.",
    ["dispatch rider Lagos", "same day delivery Lagos", "interstate delivery Nigeria"],
  ),
  content: {
    announcement: { text: "Same-day delivery across Lagos — book before 2pm." },
    hero: {
      eyebrow: "Lagos & nationwide",
      title: "Delivered *today.* Not someday.",
      subtitle: "Same-day dispatch across Lagos and interstate delivery to 30+ cities, with live updates on WhatsApp.",
      image: img(c, "hero", "Stacked parcels and shipping boxes"),
      primaryCta: { label: "Book a pickup", action: "whatsapp", message: "Hello, I'd like to book a pickup." },
      secondaryCta: { label: "See prices", href: "#pricing" },
      highlights: ["Same-day in Lagos", "Pickup in 60 minutes", "Live tracking", "Vendor discounts"],
    },
    stats: {
      eyebrow: "Performance",
      title: "Our numbers",
      items: [
        { value: "60 min", label: "Average pickup time" },
        { value: "30+", label: "Cities covered" },
        { value: "7 days", label: "A week" },
        { value: "₦2,500", label: "Lagos deliveries from" },
      ],
    },
    services: {
      eyebrow: "Services",
      title: "Pick a *delivery option*",
      intro: "Simple options for individuals, vendors and businesses.",
      items: [
        { title: "Same-day dispatch", description: "A rider picks up within the hour and delivers anywhere in Lagos today.", price: "From ₦2,500", icon: "zap" },
        { title: "Interstate waybill", description: "Door-to-door delivery to 30+ cities in 1–3 working days.", price: "From ₦6,000", icon: "truck" },
        { title: "Vendor fulfilment", description: "We store, pack and deliver for online shops — with cash collection.", price: "Custom", icon: "package" },
      ],
    },
    features: {
      eyebrow: "Why SwiftLane",
      title: "Built for speed and peace of mind",
      items: [
        { title: "Live updates", description: "Get pickup and delivery photos on WhatsApp.", icon: "chat" },
        { title: "Insured parcels", description: "Optional insurance for high-value items.", icon: "shield" },
        { title: "Cash on delivery", description: "We collect payment and remit within 24 hours.", icon: "tag" },
        { title: "Trained riders", description: "Uniformed, verified riders with tracked bikes.", icon: "users" },
      ],
    },
    pricing: {
      eyebrow: "Pricing",
      title: "Straightforward pricing",
      plans: [
        { name: "Mainland ↔ Mainland", price: "₦2,500", description: "Within Lagos mainland.", features: ["Same-day delivery", "Pickup in 60 min", "WhatsApp updates"] },
        { name: "Mainland ↔ Island", price: "₦4,000", description: "Across the bridges.", features: ["Same-day delivery", "Pickup in 60 min", "Photo proof of delivery"], highlighted: true },
        { name: "Interstate", price: "₦6,000", description: "Starting price to major cities.", features: ["1–3 working days", "Door-to-door", "Tracking number"] },
      ],
      note: "Prices are for parcels up to 5kg. Larger items are quoted on request.",
    },
    testimonials: {
      eyebrow: "Reviews",
      title: "Vendors trust us daily",
      items: [
        { quote: "I run an online store and they handle 40+ deliveries a week for me. Cash is always remitted on time.", name: "Blessing E.", role: "Online vendor", rating: 5 },
        { quote: "Booked at 10am, delivered to Ajah by 1pm, with a photo. Brilliant.", name: "Femi T.", role: "Customer", rating: 5 },
        { quote: "Our office documents go out with them every day. Very reliable.", name: "Grace I.", role: "Office manager", rating: 5 },
      ],
    },
    cta: {
      eyebrow: "Ready?",
      title: "Need it delivered *today*?",
      intro: "Send pickup and drop-off addresses — we'll confirm a price in minutes.",
      primaryCta: { label: "Book on WhatsApp", action: "whatsapp", message: "Hello, I'd like to book a pickup." },
      secondaryCta: { label: "Call dispatch", action: "call" },
    },
    gallery: {
      eyebrow: "On the road",
      title: "Our operation",
      images: [img(c, "hero", "Parcels ready for dispatch"), img(c, "01", "Packed boxes"), img(c, "02", "Sorting area"), img(c, "03", "Warehouse shelves"), img(c, "04", "Outgoing parcels"), img(c, "05", "Packaging station")],
    },
    about: {
      eyebrow: "About",
      title: "Started with *two bikes* and a promise",
      body: [
        "SwiftLane began delivering for local vendors in Ikeja. Today we move thousands of parcels a month across Lagos and beyond.",
        "We keep it simple: clear prices, fast pickups and constant communication until your package is delivered.",
      ],
      image: img(c, "about", "Stacked parcels"),
      highlights: ["Verified riders", "Insured options", "Vendor dashboard"],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Delivery questions",
      items: [
        { question: "What can't you deliver?", answer: "Illegal items, cash, animals and hazardous materials. Ask us if you're unsure." },
        { question: "How do I pay?", answer: "Transfer before pickup, or the receiver can pay on delivery for an extra ₦500." },
        { question: "What if a package is damaged?", answer: "Insured parcels are refunded at declared value. Uninsured claims are reviewed case by case." },
      ],
    },
    location: { eyebrow: "Hub", title: "Our Ikeja hub", directions: "Drop-offs accepted 7:00am – 7:00pm." },
    contact: { eyebrow: "Contact", title: "Book or ask anything", topics: ["Book a pickup", "Interstate delivery", "Vendor account", "Complaint"] },
  },
};
