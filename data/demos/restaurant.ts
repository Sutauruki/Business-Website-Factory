/** DEMO — Restaurant / food business. All content is placeholder. */
import type { DemoPreset } from "@/lib/types";
import { whatsappMessages } from "@/lib/whatsapp";
import { DEMO_PHONE, demoNavigation, demoPages, demoSections, demoSeo, demoSocial, img } from "./_helpers";

const c = "restaurant";

export const restaurantDemo: DemoPreset = {
  slug: "restaurant",
  label: "Restaurant",
  recommendedTemplate: "modern",
  business: {
    name: "Ember & Yam",
    category: "restaurant",
    tagline: "Home-style Nigerian kitchen in Lekki",
    description:
      "A neighbourhood restaurant serving slow-cooked Nigerian classics, grills and small chops for dine-in, pickup and delivery.",
    contact: {
      phone: DEMO_PHONE,
      email: "hello@emberandyam.example",
      address: "14 Admiralty Way\nLekki Phase 1, Lagos",
      mapQuery: "Admiralty Way, Lekki Phase 1, Lagos",
    },
    whatsapp: { number: DEMO_PHONE, defaultMessage: whatsappMessages.order, floatingButton: true },
    socialLinks: demoSocial,
    openingHours: [
      { days: "Monday – Thursday", hours: "11:00am – 10:00pm" },
      { days: "Friday – Saturday", hours: "11:00am – 11:30pm" },
      { days: "Sunday", hours: "1:00pm – 9:00pm" },
    ],
    foundedYear: 2016,
  },
  theme: {
    colors: {
      primary: "#b4462b",
      accent: "#e3a33c",
      background: "#fbf7f1",
      surface: "#f3eadf",
      foreground: "#21170f",
      muted: "#6b5b4e",
      border: "#e6d9c8",
      ink: "#1f1610",
    },
    fonts: "template",
    radius: "template",
  },
  sections: demoSections,
  pages: demoPages,
  navigation: demoNavigation("Menu", "Order on WhatsApp", whatsappMessages.order),
  seo: demoSeo(
    "Ember & Yam",
    "Home-style Nigerian food in Lekki — jollof, grills, soups and small chops. Dine in, pick up or order on WhatsApp for delivery.",
    ["restaurant Lekki", "Nigerian food Lagos", "jollof rice delivery"],
  ),
  content: {
    announcement: { text: "Now delivering across Lekki and Victoria Island.", link: { label: "Order now", href: "#products" } },
    hero: {
      eyebrow: "Open today in Lekki Phase 1",
      title: "Slow-cooked Nigerian food, *made like home*",
      subtitle:
        "Smoky party jollof, peppered grills and rich soups cooked fresh every day. Eat with us, pick up on your way, or order on WhatsApp.",
      image: img(c, "hero", "Plated jollof-style dishes, a soup bowl and drinks on a terracotta table"),
      secondaryImage: img(c, "hero-2", "Close-up of a plated dish"),
      primaryCta: { label: "Order on WhatsApp", action: "whatsapp", message: whatsappMessages.order },
      secondaryCta: { label: "View the menu", href: "#products" },
      highlights: ["Delivery in 45 minutes", "Cooked fresh daily", "Event catering"],
    },
    about: {
      eyebrow: "Our story",
      title: "A small kitchen with a *big pot* mentality",
      body: [
        "Ember & Yam started with weekend orders from a family kitchen and a simple promise: food that tastes the way it does at home.",
        "Today our team cooks everything from scratch each morning — stews on the fire before 7am, grills marinated overnight and swallow made to order.",
        "We keep the menu short so every plate is right, and we change specials with the seasons.",
      ],
      image: img(c, "about", "A plated dish on a ceramic plate beside a bowl"),
      secondaryImage: img(c, "02", "A spread of small dishes"),
      highlights: ["Family recipes", "Fresh market produce", "Halal-friendly options", "Office & party orders"],
    },
    services: {
      eyebrow: "What we offer",
      title: "Eat in, take away or let us *cater your event*",
      intro: "However you want to enjoy our food, we have made it easy.",
      items: [
        {
          title: "Dine-in",
          description: "A relaxed 40-seat dining room with air conditioning, Wi-Fi and family-sized portions.",
          icon: "utensils",
          image: img(c, "01", "Dining table set with dishes"),
          whatsappMessage: "Hello, I'd like to reserve a table.",
        },
        {
          title: "Delivery & pickup",
          description: "Order on WhatsApp and we'll confirm your total and delivery time within minutes.",
          icon: "truck",
          image: img(c, "03", "Takeaway bowls ready for delivery"),
          whatsappMessage: whatsappMessages.order,
        },
        {
          title: "Event catering",
          description: "Trays of jollof, fried rice, small chops and grills for birthdays, offices and owambe.",
          price: "From ₦150,000",
          icon: "gift",
          image: img(c, "05", "Catering trays arranged on a table"),
          whatsappMessage: "Hello, I'd like a catering quote for an event.",
        },
      ],
    },
    products: {
      eyebrow: "The menu",
      title: "Customer favourites",
      intro: "A few of the dishes people order again and again. Ask us for today's specials.",
      orderLabel: "Order",
      items: [
        { name: "Smoky party jollof", description: "With peppered chicken and plantain.", price: "₦6,500", image: img(c, "02", "Jollof-style rice dish"), tag: "Best seller" },
        { name: "Asun & yam chips", description: "Spicy grilled goat with crispy yam.", price: "₦7,800", image: img(c, "04", "Grilled dish with sides") },
        { name: "Efo riro & pounded yam", description: "Rich vegetable soup with assorted meat.", price: "₦8,200", image: img(c, "06", "Soup bowl with a side") },
        { name: "Small chops platter", description: "Puff-puff, samosa, spring rolls, gizzard.", price: "₦9,000", image: img(c, "01", "Small chops platter"), tag: "Sharing" },
      ],
    },
    features: {
      eyebrow: "Why people come back",
      title: "Good food, done properly",
      items: [
        { title: "Cooked fresh daily", description: "No reheated stews. Everything is prepared the same morning.", icon: "leaf" },
        { title: "Fast WhatsApp ordering", description: "Send your order, get a confirmed total and delivery time.", icon: "chat" },
        { title: "Generous portions", description: "Plates designed to actually fill you up.", icon: "heart" },
        { title: "Clean kitchen", description: "A tidy, organised kitchen you're welcome to see.", icon: "shield" },
      ],
    },
    stats: {
      eyebrow: "In numbers",
      title: "A kitchen that keeps busy",
      items: [
        { value: "9 yrs", label: "Cooking in Lekki" },
        { value: "40", label: "Seats in our dining room" },
        { value: "45 min", label: "Typical delivery time" },
        { value: "7 days", label: "Open every week" },
      ],
    },
    gallery: {
      eyebrow: "Gallery",
      title: "From our kitchen",
      intro: "A look at the dishes and the room.",
      images: [
        img(c, "hero", "Table spread with several dishes"),
        img(c, "01", "Plated dish on a table"),
        img(c, "02", "Rice dish with sides"),
        img(c, "03", "Bowls ready for delivery"),
        img(c, "04", "Grilled dish"),
        img(c, "05", "Catering spread"),
        img(c, "06", "Soup and swallow"),
        img(c, "about", "A single plated dish"),
      ],
    },
    testimonials: {
      eyebrow: "Kind words",
      title: "What our guests say",
      items: [
        { quote: "The jollof actually tastes smoky, like a proper party. Delivery came hot and on time.", name: "Tolu A.", role: "Regular customer", rating: 5 },
        { quote: "They catered my mum's 60th for 120 guests. Everything arrived early and nothing ran out.", name: "Chidinma O.", role: "Catering client", rating: 5 },
        { quote: "Our team orders lunch here every Friday. Ordering on WhatsApp is so easy.", name: "Ibrahim K.", role: "Office orders", rating: 5 },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Good to know",
      items: [
        { question: "Where do you deliver?", answer: "We deliver across Lekki, Ajah, Ikoyi and Victoria Island. Delivery fees depend on distance and are confirmed when you order." },
        { question: "How do I order?", answer: "Tap any WhatsApp button, send your order, and we'll reply with your total, payment details and delivery time." },
        { question: "Do you take reservations?", answer: "Yes — message us on WhatsApp with the date, time and number of guests." },
        { question: "Can you cater large events?", answer: "Yes. We cater events from 20 to 300 guests. Send the date, location and headcount for a quote." },
      ],
    },
    location: { eyebrow: "Visit us", title: "Find the restaurant", directions: "Look for the terracotta sign — parking is available in front." },
    contact: {
      eyebrow: "Contact",
      title: "Order, book or ask a question",
      intro: "We usually reply on WhatsApp within a few minutes during opening hours.",
      topics: ["Food order", "Table reservation", "Catering quote", "Something else"],
    },
    cta: {
      eyebrow: "Hungry?",
      title: "Your next meal is *one message away*",
      intro: "Send your order on WhatsApp and we'll handle the rest.",
      primaryCta: { label: "Order on WhatsApp", action: "whatsapp", message: whatsappMessages.order },
      secondaryCta: { label: "Call the kitchen", action: "call" },
      image: img(c, "05", "Spread of dishes on a table"),
    },
  },
};
