/** DEMO — Cleaning service. All content is placeholder. */
import type { DemoPreset } from "@/lib/types";
import { whatsappMessages } from "@/lib/whatsapp";
import { DEMO_PHONE, demoNavigation, demoPages, demoSections, demoSeo, demoSocial, img } from "./_helpers";

const c = "cleaning";

export const cleaningDemo: DemoPreset = {
  slug: "cleaning",
  label: "Cleaning Service",
  recommendedTemplate: "modern",
  business: {
    name: "Spotless Nest",
    category: "cleaning",
    tagline: "Home, office and post-construction cleaning",
    description:
      "Trained, vetted cleaners for homes, offices and post-construction jobs — with eco-friendly products and a satisfaction guarantee.",
    contact: {
      phone: DEMO_PHONE,
      email: "book@spotlessnest.example",
      address: "18 Ajose Adeogun Street\nVictoria Island, Lagos",
      mapQuery: "Ajose Adeogun Street, Victoria Island, Lagos",
    },
    whatsapp: { number: DEMO_PHONE, defaultMessage: whatsappMessages.quote, floatingButton: true },
    socialLinks: demoSocial,
    openingHours: [
      { days: "Monday – Saturday", hours: "7:00am – 7:00pm" },
      { days: "Sunday", hours: "Emergency jobs only" },
    ],
  },
  theme: {
    colors: {
      primary: "#16695f",
      accent: "#f4c94e",
      background: "#f8fcfc",
      surface: "#e8f4f4",
      foreground: "#102624",
      muted: "#56706d",
      border: "#d3e6e4",
      ink: "#0e2422",
    },
    fonts: "template",
    radius: "template",
  },
  sections: demoSections,
  pages: demoPages,
  navigation: demoNavigation("Services", "Get a free quote", whatsappMessages.quote),
  seo: demoSeo(
    "Spotless Nest",
    "Professional home, office and post-construction cleaning in Lagos. Vetted cleaners, eco-friendly products and a free quote on WhatsApp.",
    ["cleaning service Lagos", "office cleaning", "post construction cleaning"],
  ),
  content: {
    hero: {
      eyebrow: "Professional cleaning in Lagos",
      title: "A *spotless space*, without lifting a finger",
      subtitle: "Book trained, vetted cleaners for your home or office. Free quotes in minutes on WhatsApp.",
      image: img(c, "hero", "Cleaning bottle and soap bubbles on a fresh aqua background"),
      secondaryImage: img(c, "hero-2", "Cleaning supplies"),
      primaryCta: { label: "Get a free quote", action: "whatsapp", message: whatsappMessages.quote },
      secondaryCta: { label: "Our services", href: "#services" },
      highlights: ["Vetted cleaners", "Eco-friendly products", "Satisfaction guarantee"],
    },
    services: {
      eyebrow: "Services",
      title: "Cleaning for every space",
      intro: "One-off deep cleans or regular visits — we bring all equipment and supplies.",
      items: [
        { title: "Home cleaning", description: "Regular or one-off cleaning for apartments and houses.", price: "From ₦25,000", icon: "home", image: img(c, "01", "Home cleaning supplies") },
        { title: "Office cleaning", description: "Daily or weekly cleaning before or after working hours.", price: "Custom quote", icon: "building", image: img(c, "02", "Office cleaning") },
        { title: "Post-construction", description: "Dust, paint and debris removal so your new space is move-in ready.", price: "From ₦120,000", icon: "sparkle", image: img(c, "03", "Deep cleaning") },
        { title: "Fumigation", description: "Safe pest control for homes, offices and warehouses.", price: "From ₦35,000", icon: "shield", image: img(c, "04", "Fumigation equipment") },
        { title: "Upholstery & rugs", description: "Deep cleaning for sofas, mattresses, rugs and curtains.", price: "From ₦15,000", icon: "droplet", image: img(c, "05", "Upholstery cleaning") },
        { title: "Move-in / move-out", description: "Full top-to-bottom clean for tenants and landlords.", price: "From ₦60,000", icon: "key", image: img(c, "06", "Move-in cleaning") },
      ],
    },
    features: {
      eyebrow: "Why Spotless Nest",
      title: "Cleaning you don't have to supervise",
      items: [
        { title: "Vetted & trained", description: "Background-checked cleaners, trained in-house.", icon: "shield" },
        { title: "All supplies included", description: "We bring equipment and eco-friendly products.", icon: "package" },
        { title: "On-time arrival", description: "We confirm the day before and arrive on time.", icon: "clock" },
        { title: "Satisfaction guarantee", description: "Not happy? We come back and fix it for free.", icon: "check" },
      ],
    },
    pricing: {
      eyebrow: "Plans",
      title: "Regular cleaning plans",
      intro: "For apartments up to 3 bedrooms. Larger homes are quoted on request.",
      plans: [
        { name: "Monthly", price: "₦25,000", period: "per visit", features: ["1 visit a month", "Kitchen & bathrooms", "Dusting & floors"] },
        { name: "Weekly", price: "₦85,000", period: "per month", features: ["4 visits a month", "Kitchen & bathrooms", "Laundry folding", "Same cleaner every week"], highlighted: true },
        { name: "Deep clean", price: "₦65,000", period: "one-off", features: ["Inside cabinets & appliances", "Windows & fittings", "Upholstery vacuum"] },
      ],
    },
    stats: {
      eyebrow: "Our work",
      title: "Clean results, every week",
      items: [
        { value: "2,000+", label: "Cleans completed" },
        { value: "35", label: "Trained cleaners" },
        { value: "24h", label: "Booking lead time" },
        { value: "100%", label: "Re-clean guarantee" },
      ],
    },
    about: {
      eyebrow: "About us",
      title: "We treat every space *like our own*",
      body: [
        "Spotless Nest was started to make reliable cleaning easy to book in Lagos — no chasing, no surprises.",
        "Our cleaners are employed, trained and insured, and every job is checked against a written checklist.",
      ],
      image: img(c, "about", "Cleaning supplies arranged neatly"),
      highlights: ["Employed, not casual staff", "Checklist on every job", "Insured work"],
    },
    gallery: {
      eyebrow: "Our work",
      title: "Before you know it, it's done",
      images: [img(c, "hero", "Cleaning supplies"), img(c, "01", "Sparkling surfaces"), img(c, "02", "Office clean"), img(c, "03", "Deep clean"), img(c, "04", "Equipment"), img(c, "05", "Fresh space")],
    },
    testimonials: {
      eyebrow: "Reviews",
      title: "Homes and offices we look after",
      items: [
        { quote: "Our office has never looked this good. They clean before we arrive and we never have to follow up.", name: "Nkechi A.", role: "Office manager", rating: 5 },
        { quote: "The post-construction clean was incredible — we moved in the same evening.", name: "Mr. Salami", role: "Homeowner", rating: 5 },
        { quote: "Same cleaner every week, always on time, always thorough.", name: "Aisha D.", role: "Weekly plan", rating: 5 },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Questions about booking",
      items: [
        { question: "Do I need to provide supplies?", answer: "No — we bring all equipment and eco-friendly products." },
        { question: "How do you price jobs?", answer: "Regular cleans use our plans. Larger or special jobs get a free quote after a quick video call or visit." },
        { question: "Do I need to be home?", answer: "No. Many clients leave keys with security. Every cleaner is vetted and supervised." },
      ],
    },
    location: { eyebrow: "Office", title: "Where to find us", directions: "We serve Lagos Island, Lekki and the mainland." },
    contact: { eyebrow: "Book", title: "Request a free quote", topics: ["Home cleaning", "Office cleaning", "Post-construction", "Fumigation"] },
    cta: {
      title: "Come home to a *clean house*",
      intro: "Tell us about your space and get a quote in minutes.",
      primaryCta: { label: "Get a free quote", action: "whatsapp", message: whatsappMessages.quote },
      secondaryCta: { label: "Call us", action: "call" },
      image: img(c, "06", "Fresh, clean space"),
    },
  },
};
