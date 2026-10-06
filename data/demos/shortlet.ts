/** DEMO — Shortlet / serviced apartment. All content is placeholder. */
import type { DemoPreset } from "@/lib/types";
import { whatsappMessages } from "@/lib/whatsapp";
import { DEMO_PHONE, demoNavigation, demoPages, demoSections, demoSeo, img } from "./_helpers";

const c = "shortlet";

export const shortletDemo: DemoPreset = {
  slug: "shortlet",
  label: "Shortlet Apartment",
  recommendedTemplate: "luxury",
  business: {
    name: "Stillwater Suites",
    category: "shortlet",
    tagline: "Serviced apartments in Ikoyi for short and long stays",
    description:
      "Quiet, fully serviced one- to three-bedroom apartments in Ikoyi with 24/7 power, fast Wi-Fi, security and housekeeping.",
    contact: {
      phone: DEMO_PHONE,
      email: "stay@stillwatersuites.example",
      address: "5 Glover Road\nIkoyi, Lagos",
      mapQuery: "Glover Road, Ikoyi, Lagos",
    },
    whatsapp: { number: DEMO_PHONE, defaultMessage: whatsappMessages.apartment, floatingButton: true },
    socialLinks: { instagram: "https://instagram.com", facebook: "https://facebook.com" },
    openingHours: [
      { days: "Check-in", hours: "From 2:00pm" },
      { days: "Check-out", hours: "By 12:00pm" },
      { days: "Guest support", hours: "24 hours" },
    ],
  },
  theme: {
    colors: {
      primary: "#2f6b6a",
      accent: "#c9a36b",
      background: "#f8f5ef",
      surface: "#eee8de",
      foreground: "#1c1d1b",
      muted: "#65645d",
      border: "#e0d8ca",
      ink: "#161817",
    },
    fonts: "template",
    radius: "template",
  },
  sections: demoSections,
  pages: demoPages,
  navigation: demoNavigation("Apartments", "Check availability", whatsappMessages.apartment),
  seo: demoSeo(
    "Stillwater Suites",
    "Serviced shortlet apartments in Ikoyi, Lagos with 24/7 power, Wi-Fi, security and housekeeping. Book directly on WhatsApp.",
    ["shortlet Ikoyi", "serviced apartment Lagos", "shortlet Lagos"],
  ),
  content: {
    hero: {
      eyebrow: "Ikoyi · Lagos",
      title: "Your *quiet place* in the city",
      subtitle: "Light-filled serviced apartments with everything you need for a weekend, a business trip or a month-long stay.",
      image: img(c, "hero", "Bright apartment bedroom with an arched window and soft daylight"),
      secondaryImage: img(c, "hero-2", "Apartment interior detail"),
      primaryCta: { label: "Book an apartment", action: "whatsapp", message: whatsappMessages.apartment },
      secondaryCta: { label: "View apartments", href: "#services" },
      highlights: ["24/7 power", "Fast Wi-Fi", "Daily housekeeping"],
    },
    about: {
      eyebrow: "The residence",
      title: "Designed for *rest*, run like a hotel",
      body: [
        "Stillwater Suites is a small residence of twelve apartments on a quiet Ikoyi street, minutes from the business districts.",
        "Each apartment is furnished with care — blackout curtains, proper mattresses, a full kitchen and a workspace — and serviced by an on-site team.",
      ],
      image: img(c, "about", "Living space with warm wood floors"),
      secondaryImage: img(c, "03", "Bedroom detail"),
      highlights: ["12 apartments", "On-site team", "Secure parking", "Airport pickup"],
    },
    services: {
      eyebrow: "Apartments",
      title: "Choose your stay",
      intro: "All apartments include power, Wi-Fi, DStv, housekeeping and security.",
      items: [
        { title: "Studio", description: "Queen bed, kitchenette and workspace. Ideal for solo business trips.", price: "₦75,000 / night", image: img(c, "01", "Studio apartment"), icon: "key", whatsappMessage: "Hello, I'd like to book the Studio." },
        { title: "One-bedroom", description: "Separate living room, full kitchen and balcony.", price: "₦110,000 / night", image: img(c, "02", "One-bedroom apartment"), icon: "home", whatsappMessage: "Hello, I'd like to book the One-bedroom." },
        { title: "Three-bedroom", description: "Space for families and teams, with a dining area and two bathrooms.", price: "₦220,000 / night", image: img(c, "04", "Three-bedroom apartment"), icon: "users", whatsappMessage: "Hello, I'd like to book the Three-bedroom." },
      ],
    },
    features: {
      eyebrow: "Amenities",
      title: "Everything is taken care of",
      items: [
        { title: "Uninterrupted power", description: "Grid, inverter and generator backup.", icon: "zap" },
        { title: "Fast Wi-Fi", description: "Fibre internet suitable for video calls.", icon: "wifi" },
        { title: "Security", description: "Gated, with 24/7 guards and CCTV.", icon: "shield" },
        { title: "Airport pickup", description: "Arranged on request from both terminals.", icon: "car" },
      ],
    },
    pricing: {
      eyebrow: "Rates",
      title: "Simple, honest rates",
      intro: "No hidden fees. A refundable caution deposit applies to all stays.",
      plans: [
        { name: "Nightly", price: "₦75,000", period: "per night", description: "Studio rate for 1–6 nights.", features: ["All amenities included", "Daily housekeeping", "Free cancellation up to 48h"] },
        { name: "Weekly", price: "₦450,000", period: "per week", description: "Studio rate for 7+ nights.", features: ["Everything in Nightly", "Laundry service", "Airport pickup included"], highlighted: true },
        { name: "Monthly", price: "Ask us", description: "Corporate and long stays.", features: ["Best long-stay rates", "Invoice billing", "Dedicated host"] },
      ],
    },
    gallery: {
      eyebrow: "Gallery",
      title: "A look inside",
      images: [img(c, "hero", "Bedroom"), img(c, "01", "Studio"), img(c, "02", "Living room"), img(c, "03", "Bedroom detail"), img(c, "04", "Lounge"), img(c, "05", "Window light"), img(c, "06", "Reading corner")],
    },
    testimonials: {
      eyebrow: "Guest reviews",
      title: "Guests who stayed",
      items: [
        { quote: "Spotless apartment, the power never went off once, and check-in took two minutes.", name: "Kemi S.", role: "Business stay", rating: 5 },
        { quote: "We stayed three weeks with the kids. The team felt like family by the end.", name: "The Okafor family", role: "Long stay", rating: 5 },
        { quote: "Exactly like the pictures. Quiet street, fast Wi-Fi, great bed.", name: "David L.", role: "Weekend stay", rating: 5 },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Booking questions",
      items: [
        { question: "How do I book?", answer: "Send your dates and number of guests on WhatsApp. We'll confirm availability and send payment details." },
        { question: "Is there a caution deposit?", answer: "Yes, a refundable deposit is collected before check-in and returned within 24 hours of check-out." },
        { question: "Are parties allowed?", answer: "No. To keep the residence quiet for all guests, parties and events are not permitted." },
        { question: "Can I get an invoice for my company?", answer: "Yes, we issue invoices and receipts for corporate bookings." },
      ],
    },
    location: { eyebrow: "Location", title: "Central, but quiet", directions: "5 minutes to Falomo Bridge, 20 minutes to Victoria Island." },
    contact: { eyebrow: "Reservations", title: "Check availability", topics: ["Booking request", "Corporate stay", "Airport pickup", "Other question"] },
    cta: {
      eyebrow: "Plan your stay",
      title: "Your apartment is *waiting*",
      intro: "Send your dates and we'll confirm availability in minutes.",
      primaryCta: { label: "Book on WhatsApp", action: "whatsapp", message: whatsappMessages.apartment },
      secondaryCta: { label: "Call reservations", action: "call" },
      image: img(c, "05", "Apartment bathed in window light"),
    },
  },
};

