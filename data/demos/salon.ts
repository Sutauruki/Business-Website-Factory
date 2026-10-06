/** DEMO — Salon / barbershop. All content is placeholder. */
import type { DemoPreset } from "@/lib/types";
import { whatsappMessages } from "@/lib/whatsapp";
import { DEMO_PHONE, demoNavigation, demoPages, demoSections, demoSeo, demoSocial, img } from "./_helpers";

const c = "salon";

export const salonDemo: DemoPreset = {
  slug: "salon",
  label: "Salon & Barbershop",
  recommendedTemplate: "luxury",
  business: {
    name: "Crown & Comb",
    category: "salon",
    tagline: "Hair, grooming and nail studio in Wuse II",
    description:
      "A calm, appointment-first studio for natural hair care, braids, barbering and nails — with on-time appointments and spotless tools.",
    contact: {
      phone: DEMO_PHONE,
      email: "book@crownandcomb.example",
      address: "Plot 9, Aminu Kano Crescent\nWuse II, Abuja",
      mapQuery: "Aminu Kano Crescent, Wuse II, Abuja",
    },
    whatsapp: { number: DEMO_PHONE, defaultMessage: whatsappMessages.appointment, floatingButton: true },
    socialLinks: demoSocial,
    openingHours: [
      { days: "Monday – Friday", hours: "9:00am – 8:00pm" },
      { days: "Saturday", hours: "8:00am – 9:00pm" },
      { days: "Sunday", hours: "12:00pm – 6:00pm" },
    ],
    foundedYear: 2018,
  },
  theme: {
    colors: {
      primary: "#4f6148",
      accent: "#c9a96a",
      background: "#f7f5ef",
      surface: "#ecebe1",
      foreground: "#1b1f19",
      muted: "#61665c",
      border: "#dcdccf",
      ink: "#171b16",
    },
    fonts: "template",
    radius: "template",
  },
  sections: demoSections,
  pages: demoPages,
  navigation: demoNavigation("Services", "Book appointment", whatsappMessages.appointment),
  seo: demoSeo(
    "Crown & Comb",
    "Natural hair care, braids, barbering and nails in Wuse II, Abuja. Book your appointment on WhatsApp in under a minute.",
    ["hair salon Abuja", "barbershop Wuse", "braids Abuja"],
  ),
  content: {
    hero: {
      eyebrow: "Wuse II · Abuja",
      title: "Unhurried care for *hair you love*",
      subtitle: "Natural hair, protective styles, sharp cuts and nails — by appointment, on time, in a calm space.",
      image: img(c, "hero", "Salon still life with an arched mirror and product bottles"),
      secondaryImage: img(c, "hero-2", "Product bottles on a shelf"),
      primaryCta: { label: "Book an appointment", action: "whatsapp", message: whatsappMessages.appointment },
      secondaryCta: { label: "See prices", href: "#pricing" },
      highlights: ["On-time appointments", "Sterilised tools", "Free consultation"],
    },
    about: {
      eyebrow: "About the studio",
      title: "A salon that *respects your time*",
      body: [
        "Crown & Comb was built around one idea: you should leave feeling better than you arrived — and on schedule.",
        "Our stylists specialise in natural hair and protective styles, our barbers in clean fades and beard care, and our nail techs in long-lasting gel work.",
      ],
      image: img(c, "about", "Arched mirror and styling tools"),
      secondaryImage: img(c, "02", "Salon products"),
      highlights: ["Natural hair specialists", "Walk-ins welcome for barbering", "Products for sale", "Kids' styling"],
    },
    services: {
      eyebrow: "Services",
      title: "What we do best",
      intro: "Every service starts with a short consultation so we get it right.",
      items: [
        { title: "Natural hair care", description: "Wash, deep condition, treatment and styling for healthy natural hair.", price: "From ₦15,000", icon: "droplet", image: img(c, "01", "Hair care products") },
        { title: "Braids & protective styles", description: "Knotless braids, twists, locs and cornrows — neat partings, no tension.", price: "From ₦25,000", icon: "sparkle", image: img(c, "03", "Braiding station") },
        { title: "Barbering", description: "Fades, line-ups, beard sculpting and hot towel shaves.", price: "From ₦6,000", icon: "scissors", image: img(c, "05", "Barber tools") },
        { title: "Nails", description: "Gel manicures, pedicures and nail art that lasts.", price: "From ₦10,000", icon: "heart", image: img(c, "06", "Nail station") },
      ],
    },
    pricing: {
      eyebrow: "Packages",
      title: "Popular packages",
      intro: "Prices are a guide — final prices depend on hair length and density.",
      plans: [
        { name: "Refresh", price: "₦15,000", description: "Wash, condition and blow-dry.", features: ["Consultation", "Wash & deep condition", "Blow-dry & style"] },
        { name: "Protect", price: "₦35,000", description: "Our most-booked protective style package.", features: ["Pre-braid treatment", "Knotless braids (mid-back)", "Scalp oil & edge care", "Free touch-up in 2 weeks"], highlighted: true },
        { name: "Gentleman", price: "₦12,000", description: "Cut, beard and hot towel.", features: ["Haircut & line-up", "Beard sculpt", "Hot towel finish"] },
      ],
      note: "Please arrive with clean, detangled hair for braiding appointments.",
    },
    gallery: {
      eyebrow: "Gallery",
      title: "Inside the studio",
      images: [img(c, "hero", "Studio interior"), img(c, "01", "Styling station"), img(c, "02", "Products"), img(c, "03", "Braiding chair"), img(c, "04", "Mirror detail"), img(c, "05", "Barber station"), img(c, "06", "Nail bar")],
    },
    testimonials: {
      eyebrow: "Reviews",
      title: "Clients who keep coming back",
      items: [
        { quote: "First salon in Abuja where my appointment started exactly on time. My braids lasted eight weeks.", name: "Zainab M.", role: "Braids client", rating: 5 },
        { quote: "Clean shop, sharp fade, no long wait. That's all I need.", name: "Emeka U.", role: "Barbering client", rating: 5 },
        { quote: "They really understand natural hair. My curls have never been healthier.", name: "Ronke A.", role: "Natural hair client", rating: 5 },
      ],
    },
    team: {
      eyebrow: "The team",
      title: "Meet your stylists",
      members: [
        { name: "Amaka Eze", role: "Founder & natural hair lead" },
        { name: "Bisi Adeyemi", role: "Braids specialist" },
        { name: "Musa Bello", role: "Senior barber" },
        { name: "Joy Okon", role: "Nail technician" },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Before your visit",
      items: [
        { question: "Do I need an appointment?", answer: "Appointments are recommended for hair and nails. Barbering accepts walk-ins when chairs are free." },
        { question: "Is there a deposit?", answer: "Braiding appointments need a ₦5,000 deposit, deducted from your final bill." },
        { question: "Do you provide hair extensions?", answer: "Yes — we can supply quality braiding hair, or you can bring your own." },
      ],
    },
    location: { eyebrow: "Find us", title: "Visit the studio", directions: "Ground floor, next to the pharmacy. Free parking." },
    contact: { eyebrow: "Book", title: "Book your appointment", topics: ["Hair appointment", "Barbering", "Nails", "Bridal styling"] },
    cta: {
      eyebrow: "Your chair is ready",
      title: "Treat yourself *this week*",
      primaryCta: { label: "Book on WhatsApp", action: "whatsapp", message: whatsappMessages.appointment },
      secondaryCta: { label: "Call us", action: "call" },
      image: img(c, "04", "Calm salon interior"),
    },
  },
};
