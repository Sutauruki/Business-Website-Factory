/** DEMO — Fashion brand / boutique. All content is placeholder. */
import type { DemoPreset } from "@/lib/types";
import { DEMO_PHONE, demoNavigation, demoPages, demoSections, demoSeo, img } from "./_helpers";

const c = "fashion";

export const fashionDemo: DemoPreset = {
  slug: "fashion",
  label: "Fashion Brand",
  recommendedTemplate: "editorial",
  business: {
    name: "Indigo & Thread",
    category: "fashion",
    tagline: "Contemporary African womenswear, made in Lagos",
    description:
      "A womenswear label making considered ready-to-wear and made-to-measure pieces from adire, aso-oke and fine cottons.",
    contact: {
      phone: DEMO_PHONE,
      email: "studio@indigoandthread.example",
      address: "Studio 4, 22 Bourdillon Road\nIkoyi, Lagos",
      mapQuery: "Bourdillon Road, Ikoyi, Lagos",
    },
    whatsapp: { number: DEMO_PHONE, defaultMessage: "Hello, I'd like to ask about a piece from your collection.", floatingButton: true },
    socialLinks: { instagram: "https://instagram.com", tiktok: "https://tiktok.com", x: "https://x.com" },
    openingHours: [
      { days: "Tuesday – Saturday", hours: "10:00am – 7:00pm" },
      { days: "Sunday & Monday", hours: "By appointment" },
    ],
    foundedYear: 2019,
  },
  theme: {
    colors: {
      primary: "#8c4a3c",
      accent: "#c99a7a",
      background: "#faf6f2",
      surface: "#f1e8e1",
      foreground: "#1d1816",
      muted: "#6e625c",
      border: "#e5d9d0",
      ink: "#1d1816",
    },
    fonts: "template",
    radius: "template",
  },
  sections: demoSections,
  pages: demoPages,
  navigation: demoNavigation("Collection", "Shop on WhatsApp"),
  seo: demoSeo(
    "Indigo & Thread",
    "Contemporary African womenswear made in Lagos. Shop ready-to-wear pieces or book a made-to-measure fitting at our Ikoyi studio.",
    ["African fashion Lagos", "adire dresses", "made to measure Lagos"],
  ),
  content: {
    announcement: { text: "The Harmattan collection is now available — limited pieces per size." },
    hero: {
      eyebrow: "Collection 07 — Harmattan",
      title: "Clothes made *slowly*, to be worn for years",
      subtitle: "Hand-dyed adire, structured tailoring and easy silhouettes — designed and finished in our Lagos studio.",
      image: img(c, "hero", "Studio set with arches and pedestals in warm neutral tones"),
      secondaryImage: img(c, "hero-2", "Detail of a styled studio set"),
      primaryCta: { label: "Shop the collection", href: "#products" },
      secondaryCta: { label: "Book a fitting", action: "whatsapp", message: "Hello, I'd like to book a fitting." },
      highlights: ["Made in Lagos", "Small batches", "Nationwide delivery"],
    },
    about: {
      eyebrow: "The studio",
      title: "Craft first, *trends second*",
      body: [
        "Indigo & Thread began as a two-person studio making pieces for friends. We still work the same way: small batches, careful cutting and finishing by hand.",
        "Our adire is dyed by artisans in Abeokuta, and every garment is made by our in-house team in Ikoyi.",
        "We design for real bodies and real lives — workdays, weddings and everything in between.",
      ],
      image: img(c, "about", "Pedestal and arch forms in a soft-lit studio"),
      secondaryImage: img(c, "03", "Studio still life"),
      highlights: ["Hand-dyed textiles", "Made-to-measure available", "Alterations included", "Ethically paid makers"],
    },
    services: {
      eyebrow: "Services",
      title: "Ready-to-wear and made-to-measure",
      intro: "Shop the collection online, or visit the studio for a fitting.",
      items: [
        { title: "Ready-to-wear", description: "Seasonal collections in sizes 6–22, delivered nationwide.", icon: "shirt", image: img(c, "01", "Collection detail") },
        { title: "Made-to-measure", description: "Choose a style and fabric; we cut to your measurements in 2–3 weeks.", price: "From ₦120,000", icon: "scissors", image: img(c, "02", "Fitting studio detail") },
        { title: "Bridal & occasion", description: "Bespoke pieces for traditional weddings, receptions and special days.", price: "By consultation", icon: "sparkle", image: img(c, "04", "Occasion wear detail") },
      ],
    },
    products: {
      eyebrow: "Shop",
      title: "New in",
      intro: "Message us on WhatsApp to order — we'll confirm your size and delivery.",
      orderLabel: "Order",
      items: [
        { name: "Adire wrap dress", price: "₦85,000", image: img(c, "02", "Wrap dress product image"), tag: "New" },
        { name: "Aso-oke tailored blazer", price: "₦110,000", image: img(c, "04", "Tailored blazer product image") },
        { name: "Linen wide-leg trousers", price: "₦48,000", image: img(c, "06", "Wide-leg trousers product image") },
        { name: "Indigo shirt dress", price: "₦72,000", image: img(c, "05", "Shirt dress product image"), tag: "Restocked" },
      ],
    },
    gallery: {
      eyebrow: "Lookbook",
      title: "Harmattan, in pictures",
      images: [
        img(c, "hero", "Lookbook image one"),
        img(c, "about", "Lookbook image two"),
        img(c, "01", "Lookbook image three"),
        img(c, "03", "Lookbook image four"),
        img(c, "05", "Lookbook image five"),
        img(c, "06", "Lookbook image six"),
      ],
    },
    testimonials: {
      eyebrow: "Clients",
      title: "Worn and loved",
      items: [
        { quote: "My made-to-measure dress fit perfectly on the first try. I've worn it to three weddings already.", name: "Adaeze N.", role: "Made-to-measure client" },
        { quote: "The quality is obvious the moment you touch the fabric. Delivery to Abuja took two days.", name: "Halima B.", role: "Online customer" },
        { quote: "They made my traditional wedding outfit and it was everything I imagined.", name: "Funmi O.", role: "Bridal client" },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Sizing, delivery and returns",
      items: [
        { question: "How do I find my size?", answer: "Each product has a size guide. If you're between sizes, send us your measurements on WhatsApp and we'll advise." },
        { question: "Do you deliver outside Lagos?", answer: "Yes, nationwide in 2–5 working days, and internationally on request." },
        { question: "Can I return an item?", answer: "Unworn ready-to-wear items can be exchanged within 7 days. Made-to-measure pieces are final sale but include one free alteration." },
      ],
    },
    location: { eyebrow: "Studio", title: "Visit the studio", directions: "Second floor — ring the bell marked Studio 4." },
    contact: {
      eyebrow: "Contact",
      title: "Questions, orders and fittings",
      topics: ["Order enquiry", "Book a fitting", "Bridal consultation", "Wholesale"],
    },
    newsletter: {
      eyebrow: "Stay in touch",
      title: "First access to new collections",
      intro: "We send a short note when new pieces drop. Nothing more.",
    },
    cta: {
      title: "Book a *private fitting*",
      intro: "Visit the studio, try on the collection and get measured for made-to-measure.",
      primaryCta: { label: "Book on WhatsApp", action: "whatsapp", message: "Hello, I'd like to book a private fitting." },
      secondaryCta: { label: "Shop online", href: "#products" },
      image: img(c, "03", "Studio still life"),
    },
  },
};
