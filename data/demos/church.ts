/** DEMO — Church / organisation. All content is placeholder. */
import type { DemoPreset } from "@/lib/types";
import { DEMO_PHONE, demoNavigation, demoPages, demoSections, demoSeo, img } from "./_helpers";

const c = "church";

export const churchDemo: DemoPreset = {
  slug: "church",
  label: "Church / Organisation",
  recommendedTemplate: "editorial",
  business: {
    name: "Grace Harbour Chapel",
    category: "church",
    tagline: "A community of faith, hope and service in Enugu",
    description:
      "A welcoming church family in Independence Layout, gathering for worship, Bible study and service to our city.",
    contact: {
      phone: DEMO_PHONE,
      email: "office@graceharbour.example",
      address: "7 Chime Avenue\nIndependence Layout, Enugu",
      mapQuery: "Chime Avenue, Independence Layout, Enugu",
    },
    whatsapp: { number: DEMO_PHONE, defaultMessage: "Hello, I'd like to know more about the church.", floatingButton: false },
    socialLinks: { youtube: "https://youtube.com", facebook: "https://facebook.com", instagram: "https://instagram.com" },
    openingHours: [
      { days: "Sunday worship", hours: "8:00am & 10:30am" },
      { days: "Wednesday Bible study", hours: "6:00pm" },
      { days: "Church office", hours: "Tue – Fri, 9:00am – 4:00pm" },
    ],
    foundedYear: 1998,
  },
  theme: {
    colors: {
      primary: "#2f4a3e",
      accent: "#c9a45a",
      background: "#faf8f3",
      surface: "#f0ece2",
      foreground: "#1a1d1a",
      muted: "#5f625b",
      border: "#e2ddd0",
      ink: "#18231e",
    },
    fonts: "template",
    radius: "template",
  },
  sections: demoSections,
  pages: demoPages,
  navigation: demoNavigation("Ministries", "Plan a visit", "Hello, I'd like to plan a visit this Sunday."),
  seo: demoSeo(
    "Grace Harbour Chapel",
    "A welcoming church in Independence Layout, Enugu. Sunday worship at 8:00am and 10:30am, Bible study and ministries for all ages.",
    ["church in Enugu", "Sunday service Enugu", "Bible study"],
  ),
  content: {
    announcement: { text: "Join us this Sunday at 8:00am or 10:30am — everyone is welcome." },
    hero: {
      eyebrow: "Sundays · 8:00am & 10:30am",
      title: "There is a *place for you* here",
      subtitle: "Whether you've been in church all your life or you're just curious, you are welcome at Grace Harbour.",
      image: img(c, "hero", "Warm light through tall arched windows in a quiet sanctuary"),
      secondaryImage: img(c, "hero-2", "Sanctuary window light"),
      primaryCta: { label: "Plan your visit", action: "whatsapp", message: "Hello, I'd like to plan a visit this Sunday." },
      secondaryCta: { label: "Service times", href: "#location" },
      highlights: ["Children's church", "Live-streamed services", "Free parking"],
    },
    about: {
      eyebrow: "Who we are",
      title: "A church for the *whole city*",
      body: [
        "Grace Harbour Chapel began as a small house fellowship and has grown into a church family of all ages and backgrounds.",
        "We gather to worship, study Scripture together and serve our neighbours through food drives, mentoring and community care.",
        "Come as you are. There's a seat saved for you.",
      ],
      image: img(c, "about", "Sanctuary interior with soft window light"),
      highlights: ["Bible-centred teaching", "Small groups across Enugu", "Community outreach", "Youth & children's ministry"],
    },
    services: {
      eyebrow: "Ministries",
      title: "Find your place",
      intro: "There's a ministry for every age and season of life.",
      items: [
        { title: "Children's church", description: "Safe, fun Bible teaching for ages 3–11 during every service.", icon: "heart" },
        { title: "Youth fellowship", description: "Friday evening gatherings for teenagers and young adults.", icon: "users" },
        { title: "Small groups", description: "Weekly home groups for prayer, study and friendship.", icon: "home" },
        { title: "Outreach", description: "Monthly food drives, hospital visits and school mentoring.", icon: "gift" },
      ],
    },
    stats: {
      eyebrow: "Our community",
      title: "Growing together",
      items: [
        { value: "1998", label: "Year founded" },
        { value: "24", label: "Small groups" },
        { value: "2", label: "Sunday services" },
        { value: "12", label: "Ministries" },
      ],
    },
    gallery: {
      eyebrow: "Church life",
      title: "Moments from our community",
      images: [img(c, "hero", "Sanctuary"), img(c, "01", "Worship service"), img(c, "02", "Evening service"), img(c, "03", "Choir"), img(c, "04", "Fellowship"), img(c, "05", "Outreach"), img(c, "06", "Candlelight")],
    },
    team: {
      eyebrow: "Leadership",
      title: "Our pastors",
      members: [
        { name: "Pastor Emmanuel Okeke", role: "Lead Pastor", bio: "Leading Grace Harbour since 2006." },
        { name: "Pastor Ngozi Okeke", role: "Women & Families" },
        { name: "Pastor David Chukwu", role: "Youth Pastor" },
      ],
    },
    testimonials: {
      eyebrow: "Stories",
      title: "Why people call it home",
      items: [
        { quote: "We visited one Sunday after moving to Enugu and never left. Our kids love children's church.", name: "The Eze family" },
        { quote: "My small group has carried me through the hardest year of my life.", name: "Chiamaka" },
      ],
    },
    blog: {
      eyebrow: "Sermons",
      title: "Recent messages",
      posts: [
        { title: "Anchored: hope when the waters rise", excerpt: "Part one of our series in Hebrews 6.", date: "6 April 2025", image: img(c, "02", "Sermon series artwork"), category: "Sermon" },
        { title: "The practice of gratitude", excerpt: "Learning contentment in every season.", date: "30 March 2025", image: img(c, "04", "Sermon artwork"), category: "Sermon" },
        { title: "Love your neighbour, literally", excerpt: "Stories from this month's outreach.", date: "23 March 2025", image: img(c, "05", "Outreach"), category: "Community" },
      ],
    },
    faq: {
      eyebrow: "First visit",
      title: "What to expect",
      items: [
        { question: "What should I wear?", answer: "Come as you are — you'll see everything from suits to jeans." },
        { question: "What about my children?", answer: "Children's church runs during both services, with checked-in, trained volunteers." },
        { question: "How long is the service?", answer: "About 90 minutes, including worship, prayer and a message from the Bible." },
      ],
    },
    location: { eyebrow: "Visit", title: "Service times & location", directions: "Parking is available inside the church compound." },
    contact: { eyebrow: "Contact", title: "We'd love to hear from you", topics: ["Plan a visit", "Prayer request", "Join a small group", "Volunteer"] },
    newsletter: { eyebrow: "Weekly update", title: "Stay connected", intro: "Service times, events and the latest sermon, every Friday." },
    cta: {
      title: "We saved you *a seat*",
      intro: "Join us this Sunday at 8:00am or 10:30am.",
      primaryCta: { label: "Plan your visit", action: "whatsapp", message: "Hello, I'd like to plan a visit this Sunday." },
      secondaryCta: { label: "Get directions", href: "#location" },
      image: img(c, "06", "Sanctuary in warm light"),
    },
  },
};
