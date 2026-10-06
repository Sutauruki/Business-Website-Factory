/** DEMO — Real estate agency. All content is placeholder. */
import type { DemoPreset } from "@/lib/types";
import { whatsappMessages } from "@/lib/whatsapp";
import { DEMO_PHONE, demoNavigation, demoPages, demoSections, demoSeo, img } from "./_helpers";

const c = "realEstate";

export const realEstateDemo: DemoPreset = {
  slug: "real-estate",
  label: "Real Estate",
  recommendedTemplate: "minimal",
  business: {
    name: "Northgate Realty",
    category: "realEstate",
    tagline: "Homes and land in Lagos and Abuja — verified and documented",
    description:
      "A real estate agency helping families and investors buy, sell and rent property with verified titles and transparent fees.",
    contact: {
      phone: DEMO_PHONE,
      email: "homes@northgaterealty.example",
      address: "3rd Floor, 40 Adeola Odeku Street\nVictoria Island, Lagos",
      mapQuery: "Adeola Odeku Street, Victoria Island, Lagos",
    },
    whatsapp: { number: DEMO_PHONE, defaultMessage: whatsappMessages.visit, floatingButton: true },
    socialLinks: { instagram: "https://instagram.com", linkedin: "https://linkedin.com", youtube: "https://youtube.com" },
    openingHours: [
      { days: "Monday – Friday", hours: "8:30am – 6:00pm" },
      { days: "Saturday", hours: "10:00am – 3:00pm (viewings)" },
      { days: "Sunday", hours: "Closed" },
    ],
    legalLine: "Demo agency — registration details go here",
  },
  theme: {
    colors: {
      primary: "#2f4a3e",
      accent: "#b49a6a",
      background: "#f9f9f7",
      surface: "#efefeb",
      foreground: "#181b1a",
      muted: "#5f6562",
      border: "#e1e2dd",
      ink: "#141716",
    },
    fonts: "template",
    radius: "template",
  },
  sections: demoSections,
  pages: demoPages,
  navigation: demoNavigation("Listings", "Schedule a viewing", whatsappMessages.visit),
  seo: demoSeo(
    "Northgate Realty",
    "Buy, sell or rent verified homes and land in Lagos and Abuja. Transparent fees, documented titles and fast viewings.",
    ["houses for sale Lagos", "real estate agent Abuja", "land for sale Lekki"],
  ),
  content: {
    hero: {
      eyebrow: "Lagos · Abuja",
      title: "Find a home you can *trust the paperwork on*",
      subtitle: "Every listing is inspected and every title checked before it reaches you. Viewings within 48 hours.",
      image: img(c, "hero", "Architectural model of residential buildings"),
      secondaryImage: img(c, "hero-2", "Detail of a residential building model"),
      primaryCta: { label: "Schedule a viewing", action: "whatsapp", message: whatsappMessages.visit },
      secondaryCta: { label: "Browse listings", href: "#products" },
      highlights: ["Verified titles", "Transparent fees", "Viewings in 48h"],
    },
    about: {
      eyebrow: "About",
      title: "Property, without the guesswork",
      body: [
        "Buying property in Nigeria shouldn't feel risky. We inspect every property, verify documents with the relevant registries and explain every fee up front.",
        "Whether you're buying your first home, letting an apartment or building a portfolio, we stay with you from first viewing to handover.",
      ],
      image: img(c, "about", "Model of modern residential buildings"),
      secondaryImage: img(c, "02", "Building model detail"),
      highlights: ["Documents verified", "Agents on salary, not pressure", "After-sale support"],
    },
    services: {
      eyebrow: "Services",
      title: "How we can help",
      items: [
        { title: "Buying", description: "Shortlists that match your budget, with document checks and negotiation support.", icon: "key" },
        { title: "Selling", description: "Valuation, photography, listing and qualified buyers — no time-wasters.", icon: "tag" },
        { title: "Renting & letting", description: "Tenant screening, agreements and rent collection for landlords.", icon: "home" },
        { title: "Property management", description: "Maintenance, inspections and reporting for investors living abroad.", icon: "building" },
      ],
    },
    products: {
      eyebrow: "Featured listings",
      title: "Available now",
      intro: "A selection of current listings. Ask for the full list on WhatsApp.",
      orderLabel: "Request details",
      items: [
        { name: "4-bed terrace, Lekki", price: "₦185m", image: img(c, "01", "Terrace house model"), tag: "For sale", whatsappMessage: "Hello, I'd like details on the 4-bed terrace in Lekki." },
        { name: "3-bed apartment, Ikoyi", price: "₦12m / yr", image: img(c, "03", "Apartment block model"), tag: "To let", whatsappMessage: "Hello, I'd like details on the 3-bed apartment in Ikoyi." },
        { name: "600sqm plot, Ibeju-Lekki", price: "₦28m", image: img(c, "05", "Land plot model"), tag: "Land", whatsappMessage: "Hello, I'd like details on the 600sqm plot." },
        { name: "5-bed detached, Maitama", price: "₦450m", image: img(c, "06", "Detached house model"), tag: "For sale", whatsappMessage: "Hello, I'd like details on the 5-bed in Maitama." },
      ],
    },
    stats: {
      eyebrow: "Track record",
      title: "A record built on trust",
      items: [
        { value: "300+", label: "Properties sold and let" },
        { value: "100%", label: "Listings document-checked" },
        { value: "48h", label: "Typical time to viewing" },
        { value: "2", label: "Offices: Lagos & Abuja" },
      ],
    },
    gallery: {
      eyebrow: "Portfolio",
      title: "Recent projects",
      images: [img(c, "hero", "Project one"), img(c, "01", "Project two"), img(c, "02", "Project three"), img(c, "03", "Project four"), img(c, "04", "Project five"), img(c, "05", "Project six")],
    },
    testimonials: {
      eyebrow: "Clients",
      title: "Clients on working with us",
      items: [
        { quote: "As a buyer living in the UK, I needed people I could trust. They verified everything and sent video viewings.", name: "Olumide F.", role: "Diaspora buyer" },
        { quote: "Our apartment was let within three weeks to a properly screened tenant.", name: "Mrs. Adeyemi", role: "Landlord" },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Buying and renting, explained",
      items: [
        { question: "What are your fees?", answer: "Agency and legal fees are stated in writing before you commit. There are no hidden charges." },
        { question: "How do you verify titles?", answer: "We search the relevant land registry and work with independent lawyers to confirm documents before listing." },
        { question: "Can I view a property remotely?", answer: "Yes — we offer live video viewings for buyers outside the city or abroad." },
      ],
    },
    location: { eyebrow: "Office", title: "Visit our Lagos office" },
    contact: { eyebrow: "Contact", title: "Tell us what you're looking for", topics: ["Buying", "Selling", "Renting", "Property management"] },
    newsletter: { eyebrow: "New listings", title: "Get new listings first", intro: "A short weekly list of new properties that match common budgets." },
    cta: {
      title: "Ready to see it *in person*?",
      intro: "Book a viewing for any listing — weekdays or Saturday mornings.",
      primaryCta: { label: "Schedule a viewing", action: "whatsapp", message: whatsappMessages.visit },
      secondaryCta: { label: "Call an agent", action: "call" },
      image: img(c, "04", "Residential model"),
    },
  },
};
