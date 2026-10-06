/** DEMO — Event planner. All content is placeholder. */
import type { DemoPreset } from "@/lib/types";
import { DEMO_PHONE, demoNavigation, demoPages, demoSections, demoSeo, img } from "./_helpers";

const c = "events";
const enquiry = "Hello, I'd like to plan an event. Here are the details:";

export const eventsDemo: DemoPreset = {
  slug: "events",
  label: "Event Planner",
  recommendedTemplate: "luxury",
  business: {
    name: "Velvet & Gold Events",
    category: "events",
    tagline: "Weddings, celebrations and corporate events",
    description:
      "A full-service event planning and decor studio creating weddings, milestone celebrations and corporate events across Nigeria.",
    contact: {
      phone: DEMO_PHONE,
      email: "hello@velvetandgold.example",
      address: "12 Isaac John Street\nGRA Ikeja, Lagos",
      mapQuery: "Isaac John Street, Ikeja GRA, Lagos",
    },
    whatsapp: { number: DEMO_PHONE, defaultMessage: enquiry, floatingButton: true },
    socialLinks: { instagram: "https://instagram.com", tiktok: "https://tiktok.com", youtube: "https://youtube.com" },
    openingHours: [
      { days: "Monday – Friday", hours: "9:00am – 6:00pm" },
      { days: "Saturday", hours: "Consultations by appointment" },
    ],
    foundedYear: 2015,
  },
  theme: {
    colors: {
      primary: "#6b3a64",
      accent: "#d4ad5b",
      background: "#fbf7f4",
      surface: "#f2e9e6",
      foreground: "#1e141d",
      muted: "#6d5e69",
      border: "#e7dad7",
      ink: "#1c1220",
    },
    fonts: "template",
    radius: "template",
  },
  sections: demoSections,
  pages: demoPages,
  navigation: demoNavigation("Services", "Plan my event", enquiry),
  seo: demoSeo(
    "Velvet & Gold Events",
    "Wedding planning, decor and event management in Lagos. From intimate celebrations to 1,000-guest weddings — book a consultation.",
    ["event planner Lagos", "wedding planner Nigeria", "event decor"],
  ),
  content: {
    hero: {
      eyebrow: "Event planning & decor",
      title: "Celebrations people *talk about for years*",
      subtitle: "Weddings, milestone birthdays and corporate events — planned with calm precision and styled to feel unmistakably yours.",
      image: img(c, "hero", "Tiered celebration cake with gold and blush balloons"),
      secondaryImage: img(c, "hero-2", "Event decor detail"),
      primaryCta: { label: "Plan my event", action: "whatsapp", message: enquiry },
      secondaryCta: { label: "View our work", href: "#gallery" },
      highlights: ["Weddings", "Celebrations", "Corporate"],
    },
    about: {
      eyebrow: "Our approach",
      title: "You enjoy the day. *We handle everything else.*",
      body: [
        "Velvet & Gold is a team of planners, designers and coordinators who love the details guests notice and the logistics they never see.",
        "We start every event with a conversation about you — then build the plan, the look and the team around it.",
      ],
      image: img(c, "about", "Celebration setup with balloons"),
      secondaryImage: img(c, "02", "Decor detail"),
      highlights: ["Full planning", "Decor & styling", "Vendor management", "Day-of coordination"],
    },
    services: {
      eyebrow: "Services",
      title: "How we work with you",
      items: [
        { title: "Full planning", description: "From budget and venue to the last dance — we manage everything.", image: img(c, "01", "Planned event"), icon: "calendar" },
        { title: "Decor & styling", description: "Concept, florals, lighting and tablescapes that bring the vision to life.", image: img(c, "03", "Event styling"), icon: "sparkle" },
        { title: "Day-of coordination", description: "We run the day so you can be present for it.", image: img(c, "05", "Event coordination"), icon: "users" },
      ],
    },
    pricing: {
      eyebrow: "Packages",
      title: "Planning packages",
      intro: "Every event is quoted individually. These starting prices help with early budgeting.",
      plans: [
        { name: "Coordination", price: "From ₦750k", description: "For couples who've planned but need a team on the day.", features: ["Planning handover meeting", "Vendor confirmation", "Day-of team of 4"] },
        { name: "Signature", price: "From ₦3.5m", description: "Our most popular wedding package.", features: ["Full planning", "Decor & styling", "Vendor sourcing", "Rehearsal & day-of team"], highlighted: true },
        { name: "Corporate", price: "Custom", description: "Launches, dinners and conferences.", features: ["Event strategy", "Production & AV", "Guest management"] },
      ],
    },
    gallery: {
      eyebrow: "Portfolio",
      title: "Moments we've made",
      intro: "A selection of recent celebrations.",
      images: [img(c, "hero", "Celebration"), img(c, "01", "Wedding detail"), img(c, "02", "Decor"), img(c, "03", "Reception"), img(c, "04", "Table styling"), img(c, "05", "Balloon installation"), img(c, "06", "Cake table"), img(c, "about", "Celebration setup")],
    },
    testimonials: {
      eyebrow: "Kind words",
      title: "From our couples and clients",
      items: [
        { quote: "We didn't make a single phone call on our wedding day. Every detail was exactly as we imagined.", name: "Tobi & Ada", role: "Wedding" },
        { quote: "Our product launch looked world-class, and the team was calm under pressure.", name: "Marketing lead", role: "Corporate client" },
        { quote: "My mother's 70th was beautiful. Guests are still sending pictures.", name: "Yemi O.", role: "Birthday celebration" },
      ],
    },
    stats: {
      eyebrow: "Since 2015",
      title: "Our story so far",
      items: [
        { value: "400+", label: "Events delivered" },
        { value: "1,200", label: "Largest guest list" },
        { value: "12", label: "Cities worked in" },
        { value: "10 yrs", label: "Planning experience" },
      ],
    },
    team: {
      eyebrow: "The team",
      title: "The people behind the plans",
      members: [
        { name: "Folake Adebayo", role: "Founder & lead planner" },
        { name: "Chuka Obi", role: "Creative director" },
        { name: "Hauwa Sani", role: "Head of coordination" },
        { name: "Dayo Martins", role: "Production manager" },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Planning questions",
      items: [
        { question: "How early should we book?", answer: "6–12 months for weddings, 2–3 months for most other events. Ask about shorter timelines." },
        { question: "Do you work outside Lagos?", answer: "Yes — we plan events across Nigeria and destination weddings abroad." },
        { question: "How do payments work?", answer: "A deposit secures your date, with the balance spread across agreed milestones." },
      ],
    },
    location: { eyebrow: "Studio", title: "Visit our design studio", directions: "Consultations by appointment only." },
    contact: { eyebrow: "Enquire", title: "Tell us about your event", topics: ["Wedding", "Birthday / celebration", "Corporate event", "Decor only"] },
    newsletter: { eyebrow: "Inspiration", title: "Event ideas, once a month", intro: "Real events, decor trends and planning tips." },
    cta: {
      eyebrow: "Let's begin",
      title: "Your celebration *starts with hello*",
      intro: "Share your date, guest count and vision — we'll reply within a day.",
      primaryCta: { label: "Plan my event", action: "whatsapp", message: enquiry },
      secondaryCta: { label: "View portfolio", href: "/gallery" },
      image: img(c, "04", "Elegant event table"),
    },
  },
};
