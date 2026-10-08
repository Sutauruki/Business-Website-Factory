/** DEMO — Boutique hotel. All content is placeholder. */
import type { DemoPreset } from "@/lib/types";
import { DEMO_PHONE, demoPages, demoSections, demoSeo, img } from "./_helpers";

const c = "hotel";
const stay = "Hello, I'd like to book a room.";

export const hotelDemo: DemoPreset = {
  slug: "hotel",
  label: "Hotel",
  recommendedTemplate: "luxury",
  recommendedVersion: "heritage",
  business: {
    name: "The Golden Palm",
    category: "hotel",
    tagline: "A boutique hotel in the heart of Abuja",
    description:
      "Forty rooms and suites, an all-day restaurant, a banquet hall and a pool, minutes from the Central Business District. Warm hospitality since 2012.",
    contact: {
      phone: DEMO_PHONE,
      email: "stay@goldenpalm.example",
      address: "21 Aguiyi Ironsi Street\nMaitama, Abuja",
      mapQuery: "Aguiyi Ironsi Street, Maitama, Abuja",
    },
    whatsapp: { number: DEMO_PHONE, defaultMessage: stay, floatingButton: true },
    socialLinks: { instagram: "https://instagram.com", facebook: "https://facebook.com", linkedin: "https://linkedin.com" },
    openingHours: [
      { days: "Check-in", hours: "From 2:00pm" },
      { days: "Check-out", hours: "By 12:00pm" },
      { days: "Front desk", hours: "24 hours" },
    ],
    foundedYear: 2012,
  },
  theme: {
    colors: {
      primary: "#7a5634",
      accent: "#b08a5a",
      background: "#fbf7f0",
      surface: "#f3eadb",
      foreground: "#3b2a1d",
      muted: "#6f5a47",
      border: "#e4d5bf",
      ink: "#2a1d14",
    },
    fonts: "template",
    radius: "template",
  },
  sections: demoSections,
  pages: demoPages,
  navigation: {
    items: [
      { label: "Rooms", page: "services", section: "services" },
      { label: "Dining", section: "products" },
      { label: "Facilities", section: "features" },
      { label: "Gallery", page: "gallery", section: "gallery" },
      { label: "About", page: "about", section: "about" },
    ],
    cta: { label: "Book a stay", action: "whatsapp", message: stay },
  },
  seo: demoSeo(
    "The Golden Palm",
    "Boutique hotel in Maitama, Abuja with suites, an all-day restaurant, banquet hall and pool. Book your stay directly on WhatsApp.",
    ["hotel Abuja", "boutique hotel Maitama", "banquet hall Abuja"],
  ),
  content: {
    hero: {
      eyebrow: "Maitama · Abuja",
      title: "Welcome to *The Golden Palm*",
      subtitle: "The ultimate experience of comfort and calm. Whether you're here for business or a family getaway, every detail is taken care of.",
      image: img(c, "hero", "Hotel suite with a tall tufted headboard in warm bronze tones"),
      secondaryImage: img(c, "hero-2", "Hotel lobby with a crystal chandelier"),
      primaryCta: { label: "Book a stay", action: "whatsapp", message: stay },
      secondaryCta: { label: "View rooms", href: "#services" },
      highlights: ["Free Wi-Fi", "Airport shuttle", "24-hour room service"],
    },
    about: {
      eyebrow: "Your luxury, our responsibility",
      title: "A warm welcome, *every time*",
      body: [
        "The Golden Palm is a family-run hotel where every detail has been carefully crafted for your comfort, from plush bedding to the quiet hum of the garden.",
        "Our team has looked after diplomats, families and wedding parties for more than a decade. Many guests now simply call us home in Abuja.",
      ],
      image: img(c, "hero-2", "Grand hotel lobby with marble floors and a chandelier"),
      secondaryImage: img(c, "about", "Warmly lit hotel corridor"),
      highlights: ["40 rooms & suites", "Banquet hall for 300", "Pool & gardens", "Secure parking"],
    },
    services: {
      eyebrow: "Accommodation",
      title: "Exquisite *rooms*",
      intro: "Every room has air-conditioning, a smart TV, fast Wi-Fi and a rain shower.",
      items: [
        { title: "Royal Suite", description: "Separate lounge, king bed and a private balcony over the gardens. Breakfast for two included.", price: "₦185,000 / night", image: img(c, "01", "Royal suite with warm wood panelling"), icon: "key", whatsappMessage: "Hello, I'd like to book the Royal Suite." },
        { title: "Executive Room", description: "King bed, writing desk and armchair. Ideal for business stays.", price: "₦120,000 / night", image: img(c, "02", "Executive room with a desk and armchair"), icon: "home", whatsappMessage: "Hello, I'd like to book an Executive Room." },
        { title: "Deluxe Room", description: "Queen bed, garden view and everything you need for a restful night.", price: "₦85,000 / night", image: img(c, "hero", "Deluxe room with a tufted headboard"), icon: "heart", whatsappMessage: "Hello, I'd like to book a Deluxe Room." },
      ],
    },
    features: {
      eyebrow: "Our facilities",
      title: "Everything under *one roof*",
      items: [
        { title: "Flavour Restaurant", description: "All-day dining with Nigerian and continental menus.", icon: "utensils" },
        { title: "Banquet Hall", description: "Weddings, launches and family celebrations for up to 300 guests.", icon: "gift" },
        { title: "Conference Room", description: "Projector, sound and catering for meetings of 80.", icon: "users" },
        { title: "Pool & Gardens", description: "A heated pool, loungers and a poolside bar.", icon: "droplet" },
      ],
    },
    products: {
      eyebrow: "Restaurant & café",
      title: "Find our best *menu*",
      intro: "Order to your room or reserve a table in the restaurant.",
      orderLabel: "Order",
      items: [
        { name: "Asun & yam chips", description: "Spicy grilled goat with peppers, onions and crispy yam.", price: "₦9,500", image: img("restaurant", "04", "Asun with yam chips"), tag: "Chef's selection" },
        { name: "Efo riro & pounded yam", description: "Vegetable soup with assorted meat.", price: "₦8,000", image: img("restaurant", "06", "Efo riro with pounded yam") },
        { name: "Jollof & peppered chicken", description: "Smoky party jollof, plantain and coleslaw.", price: "₦8,500", image: img("restaurant", "02", "Jollof rice with peppered chicken") },
        { name: "Small chops platter", description: "Puff-puff, samosas, spring rolls and gizzard. For two.", price: "₦12,000", image: img("restaurant", "01", "Small chops platter"), tag: "To share" },
      ],
    },
    gallery: {
      eyebrow: "Our gallery",
      title: "A look *around*",
      images: [img(c, "05", "Pool at golden hour"), img(c, "hero-2", "Lobby"), img(c, "01", "Royal suite"), img(c, "04", "Banquet hall"), img(c, "03", "Restaurant"), img(c, "06", "Conference room"), img(c, "about", "Corridor")],
    },
    stats: {
      eyebrow: "At a glance",
      title: "The Golden Palm in *numbers*",
      items: [
        { value: "40", label: "Rooms & suites" },
        { value: "300", label: "Banquet guests" },
        { value: "12", label: "Years of hospitality" },
        { value: "4.8", label: "Average guest rating" },
      ],
    },
    testimonials: {
      eyebrow: "Guest reviews",
      title: "Guests who *stayed*",
      items: [
        { quote: "The staff remembered our names from the first evening. We will be back for our anniversary.", name: "Mr & Mrs Bello", role: "Royal Suite", rating: 5 },
        { quote: "Our wedding reception in the banquet hall was flawless, from the décor to the food.", name: "Chiamaka O.", role: "Wedding, 2025", rating: 5 },
        { quote: "Quiet, spotless and minutes from my meetings. My first choice in Abuja.", name: "James T.", role: "Business stay", rating: 5 },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Before you *arrive*",
      items: [
        { question: "Is breakfast included?", answer: "Breakfast is included with suites and available for other rooms at ₦9,500 per person." },
        { question: "Do you offer airport pickup?", answer: "Yes, our shuttle meets every guest who books it at Nnamdi Azikiwe Airport." },
        { question: "Can I book the banquet hall?", answer: "Yes. Send your date and guest count on WhatsApp and our events team will call you." },
      ],
    },
    location: { eyebrow: "Nearby attractions", title: "Close to *everything*", directions: "10 minutes to the Central Business District and Millennium Park, 35 minutes to the airport." },
    contact: { eyebrow: "Reservations", title: "Plan your *stay*", topics: ["Room booking", "Banquet hall", "Conference", "Restaurant reservation"] },
    cta: {
      eyebrow: "Reservations",
      title: "Your room is *ready*",
      intro: "Send your dates and number of guests. We confirm within minutes.",
      primaryCta: { label: "Book a stay", action: "whatsapp", message: stay },
      secondaryCta: { label: "Call the front desk", action: "call" },
      image: img(c, "05", "Hotel pool with loungers at golden hour"),
    },
  },
};
