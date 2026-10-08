/** DEMO — Luxury car detailing studio. All content is placeholder. */
import type { DemoPreset } from "@/lib/types";
import { whatsappMessages } from "@/lib/whatsapp";
import { DEMO_PHONE, demoNavigation, demoPages, demoSections, demoSeo, img } from "./_helpers";

const c = "carDetailing";

export const carDetailingDemo: DemoPreset = {
  slug: "carDetailing",
  label: "Car Detailing",
  recommendedTemplate: "luxury",
  recommendedVersion: "noir",
  business: {
    name: "Obsidian Detail",
    category: "carDetailing",
    tagline: "Luxury car detailing and ceramic coating in Lekki",
    description:
      "A private detailing studio for luxury and performance cars: hand washes, paint correction, ceramic coating and interior care, by appointment only.",
    contact: {
      phone: DEMO_PHONE,
      email: "studio@obsidiandetail.example",
      address: "14 Admiralty Road\nLekki Phase 1, Lagos",
      mapQuery: "Admiralty Road, Lekki Phase 1, Lagos",
    },
    whatsapp: { number: DEMO_PHONE, defaultMessage: whatsappMessages.quote, floatingButton: true },
    socialLinks: { instagram: "https://instagram.com", tiktok: "https://tiktok.com", youtube: "https://youtube.com" },
    openingHours: [
      { days: "Monday – Saturday", hours: "8:00am – 7:00pm" },
      { days: "Sunday", hours: "By appointment" },
    ],
  },
  theme: {
    colors: {
      primary: "#e5e5e5",
      accent: "#c9c9c9",
      background: "#050505",
      surface: "#101010",
      foreground: "#f4f4f4",
      muted: "#a3a3a3",
      border: "#262626",
      ink: "#000000",
    },
    fonts: "template",
    radius: "template",
  },
  sections: demoSections,
  pages: demoPages,
  navigation: demoNavigation("Services", "Get a quote", whatsappMessages.quote),
  seo: demoSeo(
    "Obsidian Detail",
    "Luxury car detailing, paint correction and ceramic coating in Lekki, Lagos. Private studio, by appointment. Get a quote on WhatsApp.",
    ["car detailing Lagos", "ceramic coating Lekki", "paint correction Lagos"],
  ),
  content: {
    hero: {
      eyebrow: "Private detailing studio · Lekki",
      title: "Luxury car *detailing*",
      subtitle: "Experience the prestige of a professionally detailed car, radiating elegance and refinement at every turn.",
      image: img(c, "hero", "Glossy black sports coupe reflected on a wet studio floor"),
      secondaryImage: img(c, "hero-2", "Gloved hand polishing a black bonnet"),
      primaryCta: { label: "Get a quote", action: "whatsapp", message: whatsappMessages.quote },
      secondaryCta: { label: "Let's connect", href: "#contact" },
      highlights: ["Ceramic coating specialists", "Collection & delivery", "Insured studio"],
    },
    about: {
      eyebrow: "The studio",
      title: "We will take good care of *your car*",
      body: [
        "Obsidian Detail is a closed, climate-controlled studio with room for four cars. Every vehicle gets one detailer from start to finish.",
        "We use pH-neutral shampoos, filtered water and professional-grade coatings, and we photograph every car before and after.",
      ],
      image: img(c, "about", "Dark detailing studio with LED ceiling panels"),
      secondaryImage: img(c, "04", "Detailer polishing a door panel"),
      highlights: ["4-car private studio", "One detailer per car", "Before & after photos", "Pickup in Lekki, VI & Ikoyi"],
    },
    services: {
      eyebrow: "Luxury car detailing",
      title: "Love in every *detail*",
      intro: "Immerse yourself in luxury with bespoke detailing packages tailored to your car's unique needs.",
      items: [
        { title: "Entry level detail", description: "A thorough hand wash, decontamination and wax for a deep, clean shine.", price: "From ₦45,000", image: img(c, "01", "Black convertible under a studio spotlight"), icon: "droplet", whatsappMessage: "Hello, I'd like to book an Entry level detail." },
        { title: "Maintenance detail", description: "A periodic exterior and interior refresh that keeps protection working.", price: "From ₦70,000", image: img(c, "02", "Front grille of a black saloon after ceramic coating"), icon: "shield", whatsappMessage: "Hello, I'd like to book a Maintenance detail." },
        { title: "Full detail", description: "Paint correction, ceramic coating and full interior care. Nothing overlooked.", price: "From ₦350,000", image: img(c, "03", "Alloy wheel of a black sports car"), icon: "sparkle", whatsappMessage: "Hello, I'd like a quote for a Full detail." },
      ],
    },
    features: {
      eyebrow: "Why Obsidian",
      title: "We will take good care of *your car*",
      items: [
        { title: "Precise work", description: "We uphold the highest standards of professionalism on every vehicle.", icon: "award" },
        { title: "Premium products", description: "Professional-grade coatings and pH-neutral chemicals only.", icon: "sparkle" },
        { title: "Security & privacy", description: "A closed, insured studio with CCTV. Your car never leaves our sight.", icon: "shield" },
      ],
    },
    products: {
      eyebrow: "Aftercare",
      title: "Keep the *shine* at home",
      intro: "The same products we use in the studio, in take-home sizes.",
      orderLabel: "Order",
      items: [
        { name: "Ceramic detail spray", description: "Top-up protection after every wash.", price: "₦28,000", image: img(c, "02", "Coated car grille with water beads"), tag: "Best seller" },
        { name: "Leather care kit", description: "Cleaner and conditioner for luxury interiors.", price: "₦35,000", image: img(c, "05", "Cream leather car interior") },
        { name: "Wheel & tyre kit", description: "Iron remover, brush and tyre dressing.", price: "₦32,000", image: img(c, "03", "Alloy wheel") },
        { name: "Microfibre set", description: "Six plush towels for drying and buffing.", price: "₦18,000", image: img(c, "hero-2", "Microfibre cloth on a black bonnet") },
      ],
    },
    pricing: {
      eyebrow: "Protection plans",
      title: "Ceramic *coating*",
      intro: "Every package includes a decontamination wash and a one-step polish.",
      plans: [
        { name: "Essential", price: "₦350,000", period: "2-year coating", features: ["Single-layer ceramic", "Wheels faces coated", "Glass treatment"] },
        { name: "Signature", price: "₦650,000", period: "5-year coating", features: ["Two-stage paint correction", "Multi-layer ceramic", "Wheels off & calipers", "Interior protection"], highlighted: true },
        { name: "Collector", price: "Ask us", features: ["Full paint correction", "Paint protection film", "Annual inspection"] },
      ],
      note: "Prices are for saloons. SUVs and supercars are quoted on inspection.",
    },
    gallery: {
      eyebrow: "Showreel",
      title: "From the studio",
      images: [img(c, "hero", "Black coupe"), img(c, "01", "Convertible"), img(c, "06", "Silver coupe"), img(c, "02", "Coated grille"), img(c, "04", "Polishing"), img(c, "05", "Leather interior")],
    },
    testimonials: {
      eyebrow: "Clients",
      title: "Cars we've cared for",
      items: [
        { quote: "My G-Wagon looked better than the day I collected it. The coating still beads water a year on.", name: "Tunde A.", role: "Signature coating", rating: 5 },
        { quote: "They picked the car up from Ikoyi and sent photos at every stage. Faultless.", name: "Ngozi E.", role: "Full detail", rating: 5 },
        { quote: "Quiet, professional and properly obsessive about detail.", name: "Femi K.", role: "Maintenance plan", rating: 5 },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Good to know",
      items: [
        { question: "How long does a full detail take?", answer: "Usually two days, including curing time for the coating." },
        { question: "Do you collect the car?", answer: "Yes, within Lekki, Victoria Island and Ikoyi, with an insured driver." },
        { question: "How do I pay?", answer: "A 30% deposit secures your slot; the balance is paid on collection." },
      ],
    },
    location: { eyebrow: "Visit", title: "Find the studio", directions: "Behind the Admiralty Road filling station. Ring the gate bell." },
    contact: { eyebrow: "Bookings", title: "Book your detail", topics: ["Detailing quote", "Ceramic coating", "Pickup & delivery", "Other"] },
    cta: {
      eyebrow: "Book now",
      title: "Book your luxury car detailing *today*",
      intro: "Send us the make and model. We'll get back to you in less than 24 hours.",
      primaryCta: { label: "Get a quote", action: "whatsapp", message: whatsappMessages.quote },
      secondaryCta: { label: "Call the studio", action: "call" },
      image: img(c, "06", "Silver coupe on a reflective black floor"),
    },
  },
};
