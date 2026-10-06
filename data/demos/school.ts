/** DEMO — Private school. All content is placeholder. */
import type { DemoPreset } from "@/lib/types";
import { DEMO_PHONE, demoNavigation, demoPages, demoSections, demoSeo, img } from "./_helpers";

const c = "school";

export const schoolDemo: DemoPreset = {
  slug: "school",
  label: "Private School",
  recommendedTemplate: "modern",
  business: {
    name: "Brightfield Academy",
    category: "school",
    tagline: "Nursery & primary school in Port Harcourt",
    description:
      "A nursery and primary school combining the Nigerian and British curricula, with small classes, caring teachers and a safe, modern campus.",
    contact: {
      phone: DEMO_PHONE,
      email: "admissions@brightfield.example",
      address: "21 Woji Road\nGRA Phase 2, Port Harcourt",
      mapQuery: "Woji Road, Port Harcourt",
    },
    whatsapp: { number: DEMO_PHONE, defaultMessage: "Hello, I'd like to ask about admissions.", floatingButton: true },
    socialLinks: { facebook: "https://facebook.com", instagram: "https://instagram.com", youtube: "https://youtube.com" },
    openingHours: [
      { days: "School day", hours: "7:30am – 2:30pm" },
      { days: "After-school club", hours: "2:30pm – 5:00pm" },
      { days: "Admissions office", hours: "Mon – Fri, 8:00am – 4:00pm" },
    ],
    foundedYear: 2012,
  },
  theme: {
    colors: {
      primary: "#2f4f8f",
      accent: "#e2b93b",
      background: "#fbfaf6",
      surface: "#f1eee3",
      foreground: "#16192a",
      muted: "#5c6070",
      border: "#e3dfd2",
      ink: "#151a2e",
    },
    fonts: "template",
    radius: "template",
  },
  sections: demoSections,
  pages: demoPages,
  navigation: demoNavigation("Programmes", "Book a school tour", "Hello, I'd like to book a school tour."),
  seo: demoSeo(
    "Brightfield Academy",
    "Nursery and primary school in Port Harcourt with small classes, a blended curriculum and a safe campus. Admissions open — book a tour.",
    ["private school Port Harcourt", "nursery school", "primary school admissions"],
  ),
  content: {
    announcement: { text: "Admissions are open for the next academic session.", link: { label: "Book a tour", href: "#contact" } },
    hero: {
      eyebrow: "Admissions open",
      title: "Where curious children *grow confident*",
      subtitle: "Small classes, caring teachers and a curriculum that builds strong foundations in reading, maths, science and character.",
      image: img(c, "hero", "Stacked books, a globe and pencils on a desk"),
      secondaryImage: img(c, "hero-2", "Classroom materials"),
      primaryCta: { label: "Book a school tour", action: "whatsapp", message: "Hello, I'd like to book a school tour." },
      secondaryCta: { label: "Our programmes", href: "#services" },
      highlights: ["Max. 20 pupils per class", "Secure campus", "School bus service"],
    },
    about: {
      eyebrow: "About us",
      title: "A school that knows *every child by name*",
      body: [
        "Brightfield Academy was founded by educators who believed children learn best when they feel safe, seen and challenged.",
        "We blend the Nigerian and British curricula with plenty of reading, hands-on science, music, sport and clubs — and we keep parents closely involved.",
      ],
      image: img(c, "about", "Books and learning materials"),
      highlights: ["Qualified, experienced teachers", "Weekly parent updates", "Clubs & sports", "Healthy school meals"],
    },
    services: {
      eyebrow: "Programmes",
      title: "From first steps to secondary school",
      items: [
        { title: "Crèche & playgroup", description: "Ages 1–3. Play-based learning, routines and early language.", icon: "heart", image: img(c, "01", "Playgroup materials") },
        { title: "Nursery", description: "Ages 3–5. Phonics, numbers, creativity and social skills.", icon: "sparkle", image: img(c, "02", "Nursery materials") },
        { title: "Primary", description: "Years 1–6. Strong foundations and preparation for common entrance.", icon: "book", image: img(c, "03", "Primary school books") },
      ],
    },
    stats: {
      eyebrow: "At a glance",
      title: "Brightfield in numbers",
      items: [
        { value: "20", label: "Maximum class size" },
        { value: "13 yrs", label: "Teaching in Port Harcourt" },
        { value: "12", label: "Clubs and activities" },
        { value: "1:10", label: "Teacher-to-pupil ratio in nursery" },
      ],
    },
    pricing: {
      eyebrow: "Fees",
      title: "School fees per term",
      intro: "Fees include books, uniforms for the first term and lunch.",
      plans: [
        { name: "Crèche & playgroup", price: "₦350,000", period: "per term", features: ["Meals & snacks", "Learning materials", "Daily reports"] },
        { name: "Nursery", price: "₦420,000", period: "per term", features: ["Books & materials", "Lunch", "Clubs"], highlighted: true },
        { name: "Primary", price: "₦480,000", period: "per term", features: ["Books & materials", "Lunch", "Clubs & sports", "Exam preparation"] },
      ],
      note: "Sibling discounts available. School bus is billed separately.",
    },
    team: {
      eyebrow: "Our people",
      title: "Leadership team",
      members: [
        { name: "Mrs. Ifeoma Nwachukwu", role: "Head of School" },
        { name: "Mr. Tunde Bakare", role: "Head of Primary" },
        { name: "Ms. Grace Ekpo", role: "Head of Early Years" },
        { name: "Mr. Samuel Ade", role: "Admissions & Parent Relations" },
      ],
    },
    gallery: {
      eyebrow: "School life",
      title: "A day at Brightfield",
      images: [img(c, "hero", "Classroom desk"), img(c, "01", "Learning corner"), img(c, "02", "Art materials"), img(c, "03", "Library"), img(c, "04", "Science corner"), img(c, "05", "Reading time"), img(c, "06", "Craft table")],
    },
    testimonials: {
      eyebrow: "Parents",
      title: "What parents tell us",
      items: [
        { quote: "My son was shy when he started. Two terms later he's reading aloud at assembly.", name: "Mrs. Uche", role: "Parent, Year 2" },
        { quote: "The weekly updates mean I always know what my daughter is learning.", name: "Mr. Danjuma", role: "Parent, Nursery 2" },
        { quote: "Teachers genuinely care, and the campus is clean and secure.", name: "Mrs. Bassey", role: "Parent of two" },
      ],
    },
    faq: {
      eyebrow: "Admissions FAQ",
      title: "Questions parents ask",
      items: [
        { question: "When can my child start?", answer: "We admit at the start of each term, and mid-term when space allows. Book a tour to discuss." },
        { question: "Is there an entrance assessment?", answer: "For primary, a short, friendly assessment helps us place your child in the right class." },
        { question: "Do you offer a school bus?", answer: "Yes, on routes across GRA, Woji, Trans-Amadi and Rumuola." },
      ],
    },
    blog: {
      eyebrow: "News",
      title: "From the school",
      posts: [
        { title: "Inter-house sports day: a celebration of teamwork", excerpt: "Highlights from a day of races, relays and cheering.", date: "14 March 2025", image: img(c, "04", "Sports day"), category: "Events" },
        { title: "How we teach reading in the early years", excerpt: "Our phonics approach, and how you can help at home.", date: "2 February 2025", image: img(c, "02", "Reading materials"), category: "Learning" },
        { title: "Science week: volcanoes, plants and paper planes", excerpt: "Pupils turned the hall into a laboratory.", date: "20 January 2025", image: img(c, "06", "Science materials"), category: "Events" },
      ],
    },
    location: { eyebrow: "Campus", title: "Visit our campus", directions: "Off Woji Road, opposite the filling station." },
    contact: { eyebrow: "Admissions", title: "Talk to our admissions team", topics: ["Book a school tour", "Admissions enquiry", "School fees", "School bus"] },
    cta: {
      eyebrow: "Admissions open",
      title: "See Brightfield *for yourself*",
      intro: "Book a 30-minute tour, meet the teachers and see our classrooms.",
      primaryCta: { label: "Book a tour", action: "whatsapp", message: "Hello, I'd like to book a school tour." },
      secondaryCta: { label: "Call admissions", action: "call" },
      image: img(c, "05", "Learning materials"),
    },
  },
};

