/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PAGE CONTENT — every section of the website
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  • Remove a block (or comment it out) to hide that section.
 *  • Wrap words in *asterisks* in any title to emphasise them.
 *  • Images live in /public/images — replace the files or change the paths.
 *  • `alt` text describes each image for screen readers and Google.
 *
 *  This starter content explains what to write in each place. Replace it
 *  with your client's real information. For complete real-world examples,
 *  see the demo files in /data/demos.
 */
import type { SiteContent } from "@/lib/types";
import { whatsappMessages } from "@/lib/whatsapp";

export const content: SiteContent = {
  // Optional thin bar at the very top of every page. Remove to hide.
  announcement: {
    text: "Use this bar for an offer, new opening hours or important news.",
    link: { label: "Learn more", href: "#contact" },
  },

  hero: {
    eyebrow: "Short label, e.g. your location",
    title: "Your main promise in *a few words*",
    subtitle:
      "One or two sentences that explain what you offer, who it's for and why it's better. Keep it clear and specific.",
    image: { src: "/images/hero.jpg", alt: "Describe the main photo" },
    primaryCta: { label: "Chat on WhatsApp", action: "whatsapp", message: whatsappMessages.enquiry },
    secondaryCta: { label: "See our services", href: "#services" },
    highlights: ["Key benefit one", "Key benefit two", "Key benefit three"],
  },

  about: {
    eyebrow: "About us",
    title: "Tell your story in *one line*",
    body: [
      "Who you are and how the business started. Real details build trust — the founder's name, the year you opened, the neighbourhood.",
      "What makes you different, and what customers can expect when they work with you.",
    ],
    image: { src: "/images/about.jpg", alt: "Describe the photo, e.g. the team at work" },
    highlights: ["A fact about quality", "A fact about service", "A fact about experience", "A fact about location"],
  },

  services: {
    eyebrow: "Our services",
    title: "What we offer",
    intro: "A short introduction to your services.",
    items: [
      {
        title: "First service",
        description: "One or two sentences describing the service and its benefit.",
        price: "From ₦00,000",
        icon: "sparkle",
        image: { src: "/images/image-1.jpg", alt: "Describe the photo" },
      },
      {
        title: "Second service",
        description: "One or two sentences describing the service and its benefit.",
        price: "From ₦00,000",
        icon: "star",
        image: { src: "/images/image-2.jpg", alt: "Describe the photo" },
      },
      {
        title: "Third service",
        description: "One or two sentences describing the service and its benefit.",
        icon: "heart",
        image: { src: "/images/image-3.jpg", alt: "Describe the photo" },
      },
    ],
  },

  features: {
    eyebrow: "Why choose us",
    title: "Reasons customers pick you",
    items: [
      { title: "Reason one", description: "Explain the benefit in one sentence.", icon: "check" },
      { title: "Reason two", description: "Explain the benefit in one sentence.", icon: "clock" },
      { title: "Reason three", description: "Explain the benefit in one sentence.", icon: "shield" },
      { title: "Reason four", description: "Explain the benefit in one sentence.", icon: "chat" },
    ],
  },

  // Products — remove this block if the business doesn't sell products.
  // products: {
  //   eyebrow: "Shop",
  //   title: "Popular products",
  //   orderLabel: "Order",
  //   items: [
  //     { name: "Product name", price: "₦0,000", image: { src: "/images/image-1.jpg", alt: "Product photo" } },
  //   ],
  // },

  // Pricing — remove this block if you don't publish prices.
  // pricing: {
  //   eyebrow: "Pricing",
  //   title: "Simple pricing",
  //   plans: [
  //     { name: "Basic", price: "₦00,000", features: ["Feature", "Feature"] },
  //     { name: "Standard", price: "₦00,000", features: ["Feature", "Feature"], highlighted: true },
  //   ],
  // },

  gallery: {
    eyebrow: "Gallery",
    title: "See our work",
    images: [
      { src: "/images/image-1.jpg", alt: "Describe the photo" },
      { src: "/images/image-2.jpg", alt: "Describe the photo" },
      { src: "/images/image-3.jpg", alt: "Describe the photo" },
      { src: "/images/image-4.jpg", alt: "Describe the photo" },
      { src: "/images/hero.jpg", alt: "Describe the photo" },
      { src: "/images/about.jpg", alt: "Describe the photo" },
    ],
  },

  // Only use REAL reviews from real customers, with their permission.
  testimonials: {
    eyebrow: "Reviews",
    title: "What customers say",
    items: [
      { quote: "Paste a real customer review here.", name: "Customer name", role: "e.g. Customer since 2023", rating: 5 },
      { quote: "Paste a real customer review here.", name: "Customer name", role: "e.g. Regular client", rating: 5 },
      { quote: "Paste a real customer review here.", name: "Customer name", role: "e.g. Business client", rating: 5 },
    ],
  },

  // Only use figures that are true and that the client is happy to publish.
  // stats: {
  //   title: "In numbers",
  //   items: [
  //     { value: "10+", label: "Years in business" },
  //     { value: "500+", label: "Happy customers" },
  //   ],
  // },

  // team: {
  //   eyebrow: "Our team",
  //   title: "Meet the team",
  //   members: [{ name: "Full name", role: "Role", image: { src: "/images/team-1.jpg", alt: "Full name" } }],
  // },

  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    items: [
      { question: "A question customers often ask?", answer: "A short, clear answer." },
      { question: "How do I book or order?", answer: "Explain the steps — for example, send a WhatsApp message with your details." },
      { question: "Where are you located?", answer: "Your address and any landmarks that help people find you." },
    ],
  },

  // blog: {
  //   eyebrow: "News",
  //   title: "Latest updates",
  //   posts: [{ title: "Post title", excerpt: "Short summary", date: "1 January 2025", image: { src: "/images/image-1.jpg", alt: "" }, href: "https://…" }],
  // },

  location: {
    eyebrow: "Visit us",
    title: "Find us",
    directions: "Optional landmark directions, e.g. Opposite the bank on Main Street.",
  },

  contact: {
    eyebrow: "Contact",
    title: "Get in touch",
    intro: "We usually reply within a few hours.",
    topics: ["General enquiry", "Booking", "Pricing", "Something else"],
  },

  // newsletter: {
  //   title: "Get updates",
  //   intro: "News and offers, once a month.",
  //   formAction: "https://your-email-provider.com/subscribe",
  // },

  cta: {
    eyebrow: "Ready?",
    title: "A closing line that *invites action*",
    intro: "Remind visitors how easy it is to get started.",
    primaryCta: { label: "Chat on WhatsApp", action: "whatsapp" },
    secondaryCta: { label: "Call us", action: "call" },
    image: { src: "/images/image-4.jpg", alt: "Describe the photo" },
  },
};
