/** DEMO — Luxury watch & fragrance boutique. All content is placeholder. */
import type { DemoPreset } from "@/lib/types";
import { whatsappMessages } from "@/lib/whatsapp";
import { DEMO_PHONE, demoNavigation, demoPages, demoSections, demoSeo, img } from "./_helpers";

const c = "boutique";

export const boutiqueDemo: DemoPreset = {
  slug: "boutique",
  label: "Watches & Fragrance",
  recommendedTemplate: "luxury",
  recommendedVersion: "atelier",
  business: {
    name: "Maison Aurum",
    category: "boutique",
    tagline: "Fine watches and fragrance, Victoria Island",
    description:
      "An authorised boutique for Swiss and independent watches and niche fragrances, with in-house servicing, engraving and gift wrapping.",
    contact: {
      phone: DEMO_PHONE,
      email: "concierge@maisonaurum.example",
      address: "3 Adeola Odeku Street\nVictoria Island, Lagos",
      mapQuery: "Adeola Odeku Street, Victoria Island, Lagos",
    },
    whatsapp: { number: DEMO_PHONE, defaultMessage: whatsappMessages.order, floatingButton: true },
    socialLinks: { instagram: "https://instagram.com", tiktok: "https://tiktok.com", facebook: "https://facebook.com" },
    openingHours: [
      { days: "Monday – Saturday", hours: "10:00am – 8:00pm" },
      { days: "Sunday", hours: "1:00pm – 6:00pm" },
    ],
  },
  theme: {
    colors: {
      primary: "#d9a35e",
      accent: "#d9a35e",
      background: "#1d1d1d",
      surface: "#262626",
      foreground: "#f6f6f6",
      muted: "#a8a8a8",
      border: "#363636",
      ink: "#151515",
    },
    fonts: "template",
    radius: "template",
  },
  sections: demoSections,
  pages: demoPages,
  navigation: demoNavigation("Collection", "Visit the boutique", "Hello, I'd like to book a private viewing."),
  commerce: { flow: "checkout", currency: "NGN" },
  seo: demoSeo(
    "Maison Aurum",
    "Luxury watches and niche fragrances in Victoria Island, Lagos. Authorised boutique with servicing, engraving and gift wrapping.",
    ["luxury watches Lagos", "perfume shop Victoria Island", "watch servicing Lagos"],
  ),
  content: {
    hero: {
      eyebrow: "Aurum Classic",
      title: "Aurum Noir *Edition*",
      subtitle:
        "Indulge in timeless elegance. Every timepiece in our collection tells a story of craftsmanship, assembled by skilled watchmakers who marry tradition with precision.",
      image: img(c, "hero", "Black-dial wristwatch with gold hands on dark stone"),
      secondaryImage: img(c, "01", "Skeleton automatic watch on black velvet"),
      primaryCta: { label: "Shop now · ₦1,250,000", href: "#products" },
      secondaryCta: { label: "Discover more", href: "#about" },
      highlights: ["Sapphire crystal", "Calfskin strap"],
    },
    about: {
      eyebrow: "The maison",
      title: "Made to be *handed down*",
      body: [
        "Maison Aurum began as a small watch repair counter on Victoria Island. Today it is an authorised boutique for a carefully chosen group of watchmakers and perfumers.",
        "Every piece is inspected by our in-house watchmaker before it leaves the boutique, and every fragrance can be tried in store before you buy.",
      ],
      image: img(c, "about", "Boutique interior with lit display cases"),
      secondaryImage: img(c, "05", "Watchmaker adjusting a movement"),
      highlights: ["Authorised dealer", "In-house watchmaker", "Free engraving", "Gift wrapping"],
    },
    products: {
      eyebrow: "The collection",
      title: "Signature *pieces*",
      intro: "Pay online and collect in store, or have it delivered anywhere in Lagos.",
      orderLabel: "Order",
      items: [
        { name: "Aurum Noir Automatic", description: "42mm steel case, black dial, calfskin strap.", price: "₦1,250,000", image: img(c, "hero", "Black-dial automatic watch"), tag: "New" },
        { name: "Skeleton Heritage", description: "Open-worked movement, 80-hour reserve.", price: "₦2,400,000", image: img(c, "01", "Skeleton watch") },
        { name: "Rosé Pearl 32", description: "Rose gold tone, mother-of-pearl dial.", price: "₦890,000", image: img(c, "02", "Rose gold ladies watch") },
        { name: "Ambre Royal 100ml", description: "Amber, oud and vanilla. Extrait de parfum.", price: "₦185,000", image: img(c, "03", "Amber perfume bottle"), tag: "Best seller" },
        { name: "Noir Absolu 50ml", description: "Black pepper, leather and vetiver.", price: "₦145,000", image: img(c, "hero-2", "Black perfume bottle") },
        { name: "The Gift Set", description: "A watch of your choice with a 30ml fragrance, boxed.", price: "From ₦980,000", image: img(c, "04", "Gift box with a watch and perfume") },
      ],
    },
    services: {
      eyebrow: "Services",
      title: "Care for a *lifetime*",
      items: [
        { title: "Watch servicing", description: "Full movement service with a two-year warranty.", price: "From ₦120,000", image: img(c, "05", "Watchmaker at work"), icon: "award", whatsappMessage: "Hello, I'd like to book a watch service." },
        { title: "Private viewing", description: "An hour with our specialist, after hours if you prefer.", price: "Complimentary", image: img(c, "about", "Boutique display cases"), icon: "key", whatsappMessage: "Hello, I'd like to book a private viewing." },
        { title: "Fragrance consultation", description: "Find your signature scent from our niche houses.", price: "Complimentary", image: img(c, "06", "Fragrance bottles on a lit shelf"), icon: "sparkle", whatsappMessage: "Hello, I'd like a fragrance consultation." },
      ],
    },
    features: {
      eyebrow: "Why Aurum",
      title: "Bought with *confidence*",
      items: [
        { title: "Authenticity guaranteed", description: "Every piece comes with its manufacturer's papers.", icon: "shield" },
        { title: "Secure payment", description: "Pay online with card or bank transfer through Paystack.", icon: "check" },
        { title: "Insured delivery", description: "Same-day delivery in Lagos by our own courier.", icon: "truck" },
        { title: "Free engraving", description: "A personal message on any watch caseback.", icon: "gift" },
      ],
    },
    gallery: {
      eyebrow: "Lookbook",
      title: "In the *light*",
      images: [img(c, "01", "Skeleton watch"), img(c, "03", "Amber perfume"), img(c, "about", "Boutique"), img(c, "02", "Rose gold watch"), img(c, "06", "Perfume shelf"), img(c, "04", "Gift set")],
    },
    testimonials: {
      eyebrow: "Clients",
      title: "Worn and *loved*",
      items: [
        { quote: "They sized the bracelet while I waited and engraved it for my husband's birthday. Perfect.", name: "Adaeze N.", role: "Aurum Noir", rating: 5 },
        { quote: "I paid online at midnight and the watch was at my office by noon.", name: "Seyi O.", role: "Online order", rating: 5 },
        { quote: "Their fragrance consultation found me a scent I get stopped for.", name: "Kunle B.", role: "Ambre Royal", rating: 5 },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Questions, *answered*",
      items: [
        { question: "Can I pay online?", answer: "Yes. Pay by card, bank transfer or USSD through Paystack. You'll receive an email receipt straight away." },
        { question: "Do you deliver?", answer: "Free insured delivery within Lagos the same day for orders before 2pm. Nationwide delivery in 2–3 days." },
        { question: "Are the watches authentic?", answer: "Yes. We are an authorised dealer and every watch comes with its original box and papers." },
      ],
    },
    location: { eyebrow: "Visit", title: "The *boutique*", directions: "Ground floor, opposite the Eko Hotel roundabout. Parking on site." },
    contact: { eyebrow: "Concierge", title: "Speak to a *specialist*", topics: ["Product enquiry", "Watch servicing", "Private viewing", "Order question"] },
    cta: {
      eyebrow: "Private viewing",
      title: "See it on your *wrist*",
      intro: "Book an hour with our specialist, in the boutique or at your office.",
      primaryCta: { label: "Book a viewing", action: "whatsapp", message: "Hello, I'd like to book a private viewing." },
      secondaryCta: { label: "Call the boutique", action: "call" },
      image: img(c, "06", "Fragrance bottles on a backlit shelf"),
    },
  },
};
