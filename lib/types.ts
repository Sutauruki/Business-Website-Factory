/**
 * Business Website Factory — configuration types.
 *
 * Every piece of content on a website comes from an object that matches
 * these types. Your editor will autocomplete fields and show these comments
 * as you type in the files inside `/config`.
 */

/* -------------------------------------------------------------------------- */
/*  Primitive building blocks                                                 */
/* -------------------------------------------------------------------------- */

/** The business categories that ship with demo content. Any template works with any category. */
export type BusinessCategory =
  | "restaurant"
  | "fashion"
  | "salon"
  | "shortlet"
  | "school"
  | "realEstate"
  | "logistics"
  | "cleaning"
  | "events"
  | "church"
  | "carDetailing"
  | "hotel"
  | "boutique";

/** The six visual templates. See `config/templates.ts` for descriptions. */
export type TemplateId = "modern" | "editorial" | "minimal" | "bold" | "luxury" | "worship";

/** An image stored in `/public`. Always describe the image in `alt` for screen readers and SEO. */
export interface ImageAsset {
  /** Path relative to `/public`, e.g. `/images/hero.jpg`. */
  src: string;
  /** Short description of what is in the image. Use "" only for purely decorative images. */
  alt: string;
  /**
   * Optional focal point used when the image is cropped, as a CSS
   * `object-position` value, e.g. `"center top"` or `"30% 50%"`.
   */
  position?: string;
}

/** Names of the built-in icons (see `components/ui/icon.tsx`). */
export type IconName =
  | "arrow-right"
  | "arrow-up-right"
  | "check"
  | "clock"
  | "phone"
  | "mail"
  | "map-pin"
  | "whatsapp"
  | "star"
  | "sparkle"
  | "shield"
  | "truck"
  | "calendar"
  | "users"
  | "home"
  | "key"
  | "utensils"
  | "scissors"
  | "shirt"
  | "book"
  | "heart"
  | "leaf"
  | "droplet"
  | "music"
  | "gift"
  | "building"
  | "package"
  | "wifi"
  | "car"
  | "award"
  | "chat"
  | "tag"
  | "globe"
  | "camera"
  | "coffee"
  | "zap"
  | "play"
  | "cross";

/**
 * A call-to-action button.
 *
 * - `{ label, href: "#contact" }` — a normal link (internal path, anchor or external URL)
 * - `{ label, action: "whatsapp", message: "Hello…" }` — opens WhatsApp with a pre-filled message
 * - `{ label, action: "call" }` — dials the business phone number
 * - `{ label, action: "email", subject: "…" }` — opens the email app
 */
export type Cta =
  | { label: string; action?: "link"; href: string }
  | { label: string; action: "whatsapp"; message?: string }
  | { label: string; action: "call" }
  | { label: string; action: "email"; subject?: string };

/** A heading block reused by most sections. */
export interface SectionHeading {
  /** Small label shown above the title, e.g. "Our services". */
  eyebrow?: string;
  /** The main heading of the section. */
  title: string;
  /** One or two sentences introducing the section. */
  intro?: string;
}

/* -------------------------------------------------------------------------- */
/*  Business identity & contact                                               */
/* -------------------------------------------------------------------------- */

export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  x?: string;
  tiktok?: string;
  linkedin?: string;
  youtube?: string;
}

export interface OpeningHours {
  /** e.g. "Monday – Friday" */
  days: string;
  /** e.g. "8:00am – 9:00pm" or "Closed" */
  hours: string;
}

export interface WhatsAppConfig {
  /**
   * The WhatsApp number in any common format:
   * "08031234567", "+234 803 123 4567" or "2348031234567".
   * Leave empty ("") to hide every WhatsApp button.
   */
  number: string;
  /** Message pre-filled when a visitor taps a generic WhatsApp button. */
  defaultMessage: string;
  /** Show the floating WhatsApp button in the corner of every page. */
  floatingButton: boolean;
  /**
   * Country code used when a local number such as "0803…" is entered.
   * Defaults to "234" (Nigeria).
   */
  defaultCountryCode?: string;
}

export interface ContactInfo {
  /** Phone number as it should be displayed, e.g. "+234 803 123 4567". */
  phone?: string;
  email?: string;
  /** Full street address. Line breaks are allowed with "\n". */
  address?: string;
  /**
   * What to search for on Google Maps, e.g. "Mama's Kitchen, Lekki Phase 1, Lagos".
   * Defaults to the address. Leave both empty to hide the map.
   */
  mapQuery?: string;
  /**
   * Optional URL that receives contact-form submissions (POST). Works with
   * any form backend you control, e.g. Formspree or a serverless function.
   * When empty, the contact form sends the message through WhatsApp
   * (or email when no WhatsApp number is set).
   */
  formEndpoint?: string;
}

export interface Business {
  /** Full business name, e.g. "Mama's Kitchen". */
  name: string;
  /** Category controls structured data for search engines and default copy. */
  category: BusinessCategory;
  /** A short positioning line, e.g. "Home-style Nigerian cooking in Lekki". */
  tagline: string;
  /** One or two sentences describing the business (used in the footer and SEO). */
  description: string;
  /**
   * Logo image. Leave undefined to use a clean text wordmark built from the
   * business name — this often looks better than a low-quality logo file.
   */
  logo?: ImageAsset & { width: number; height: number };
  /** Optional light/white version of the logo for dark backgrounds. */
  logoOnDark?: ImageAsset & { width: number; height: number };
  contact: ContactInfo;
  whatsapp: WhatsAppConfig;
  socialLinks: SocialLinks;
  openingHours: OpeningHours[];
  /** Optional year the business started — shown in the footer only if set. */
  foundedYear?: number;
  /** Optional registration / legal line shown in the footer, e.g. "RC 1234567". */
  legalLine?: string;
}

/* -------------------------------------------------------------------------- */
/*  Section content                                                           */
/* -------------------------------------------------------------------------- */

export interface HeroContent {
  eyebrow?: string;
  title: string;
  subtitle: string;
  image: ImageAsset;
  /** A second image used by templates with layered or split heroes. */
  secondaryImage?: ImageAsset;
  primaryCta: Cta;
  secondaryCta?: Cta;
  /** Up to three short trust points shown under the buttons, e.g. "Open daily". */
  highlights?: string[];
}

export interface AnnouncementContent {
  text: string;
  link?: { label: string; href: string };
}

export interface AboutContent extends SectionHeading {
  /** Paragraphs of text. */
  body: string[];
  image: ImageAsset;
  secondaryImage?: ImageAsset;
  /** Short bullet points, e.g. "Family-owned since 2015". */
  highlights?: string[];
}

export interface ServiceItem {
  title: string;
  description: string;
  /** Optional price label, e.g. "From ₦15,000". */
  price?: string;
  image?: ImageAsset;
  icon?: IconName;
  /** WhatsApp message used by this service's enquiry button. */
  whatsappMessage?: string;
  /**
   * Optional schedule for recurring activities (ministries, classes, events),
   * e.g. `day: "Sundays"`, `time: "4:00pm"`. Shown by the Worship template.
   */
  day?: string;
  time?: string;
}

export interface ServicesContent extends SectionHeading {
  items: ServiceItem[];
}

export interface FeatureItem {
  title: string;
  description: string;
  icon?: IconName;
}

export interface FeaturesContent extends SectionHeading {
  items: FeatureItem[];
}

export interface ProductItem {
  name: string;
  description?: string;
  /** Price label exactly as it should appear, e.g. "₦8,500". */
  price?: string;
  image: ImageAsset;
  /** Small label such as "New" or "Best seller". */
  tag?: string;
  /** WhatsApp message for the order button. Defaults to "Hello, I'd like to order {name}." */
  whatsappMessage?: string;
}

export interface ProductsContent extends SectionHeading {
  items: ProductItem[];
  /** Label for each product's order button, e.g. "Order" or "Enquire". */
  orderLabel?: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  /** e.g. "per night", "per term", "/month". */
  period?: string;
  description?: string;
  features: string[];
  /** Visually emphasise this plan. */
  highlighted?: boolean;
  cta?: Cta;
}

export interface PricingContent extends SectionHeading {
  plans: PricingPlan[];
  /** Small print under the plans, e.g. "Prices include VAT." */
  note?: string;
}

export interface GalleryContent extends SectionHeading {
  images: ImageAsset[];
}

export interface TestimonialItem {
  quote: string;
  name: string;
  /** e.g. "Wedding client, 2024" or "Parent". */
  role?: string;
  /** Optional rating out of 5. */
  rating?: number;
  /** Optional photo of the person or family. Shown by the Worship template. */
  image?: ImageAsset;
}

export interface TestimonialsContent extends SectionHeading {
  items: TestimonialItem[];
}

export interface StatItem {
  /** e.g. "12+" */
  value: string;
  /** e.g. "Years in business" */
  label: string;
}

export interface StatsContent extends SectionHeading {
  items: StatItem[];
}

export interface TeamMember {
  name: string;
  role: string;
  /** Optional portrait. Without one, an elegant monogram tile is shown. */
  image?: ImageAsset;
  bio?: string;
}

export interface TeamContent extends SectionHeading {
  members: TeamMember[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqContent extends SectionHeading {
  items: FaqItem[];
}

export interface BlogPost {
  title: string;
  excerpt: string;
  /** Display date, e.g. "12 March 2025". */
  date: string;
  image: ImageAsset;
  /** Link to the full article (internal or external). Omit to show without a link. */
  href?: string;
  category?: string;
}

export interface BlogContent extends SectionHeading {
  posts: BlogPost[];
}

export interface VideoItem {
  title: string;
  /** Thumbnail image. */
  image: ImageAsset;
  /** Link to the video, e.g. a YouTube URL. */
  href: string;
  /** Display date, e.g. "6 April 2025". */
  date?: string;
}

/** Videos, sermons, livestreams or tutorials linking to YouTube (or anywhere else). */
export interface VideosContent extends SectionHeading {
  items: VideoItem[];
  /** Button to the full channel, e.g. `{ label: "Subscribe on YouTube", href: "https://youtube.com/@…" }`. */
  channel?: Cta;
}

/** A large quote or scripture banner. */
export interface QuoteContent {
  /** The quote itself, without quotation marks. */
  text: string;
  /** Who said it, or the reference, e.g. "Matthew 19:26". */
  cite?: string;
  /** Optional background image. */
  image?: ImageAsset;
}

export interface LocationContent extends SectionHeading {
  /** Extra directions or landmark notes, e.g. "Opposite Shoprite, Admiralty Way". */
  directions?: string;
}

export interface ContactContent extends SectionHeading {
  /** Shown next to the form. */
  note?: string;
  /** Subjects visitors can pick from, e.g. ["Table booking", "Catering"]. */
  topics?: string[];
}

export interface NewsletterContent extends SectionHeading {
  /**
   * The form `action` URL from your email provider (Mailchimp, Brevo,
   * ConvertKit, Buttondown…). When empty, a "Join our WhatsApp updates"
   * button is shown instead of the email form.
   */
  formAction?: string;
  /** Name of the email input expected by your provider. Defaults to "email". */
  emailFieldName?: string;
}

export interface CtaContent extends SectionHeading {
  primaryCta: Cta;
  secondaryCta?: Cta;
  image?: ImageAsset;
}

/** All content blocks for one website. Leave a block out to hide its section. */
export interface SiteContent {
  announcement?: AnnouncementContent;
  hero: HeroContent;
  about?: AboutContent;
  services?: ServicesContent;
  features?: FeaturesContent;
  products?: ProductsContent;
  pricing?: PricingContent;
  gallery?: GalleryContent;
  testimonials?: TestimonialsContent;
  stats?: StatsContent;
  team?: TeamContent;
  faq?: FaqContent;
  blog?: BlogContent;
  videos?: VideosContent;
  quote?: QuoteContent;
  location?: LocationContent;
  contact?: ContactContent;
  newsletter?: NewsletterContent;
  cta?: CtaContent;
}

/* -------------------------------------------------------------------------- */
/*  Sections, navigation, theme, SEO                                          */
/* -------------------------------------------------------------------------- */

/** Every section that can appear on the home page. */
export type SectionId =
  | "about"
  | "services"
  | "features"
  | "products"
  | "pricing"
  | "gallery"
  | "testimonials"
  | "stats"
  | "team"
  | "faq"
  | "blog"
  | "videos"
  | "quote"
  | "location"
  | "contact"
  | "newsletter"
  | "cta";

/**
 * Home page section order.
 * - `"template"` uses the order designed for the selected template.
 * - An array lets you choose the exact order. Sections not listed are hidden.
 */
export type SectionOrder = "template" | SectionId[];

export interface SectionsConfig {
  order: SectionOrder;
  /** Quickly hide sections without editing the order, e.g. `{ blog: true }`. */
  hidden?: Partial<Record<SectionId, boolean>>;
}

/** Optional inner pages. Set any to `false` to disable that page. */
export interface PagesConfig {
  about: boolean;
  services: boolean;
  gallery: boolean;
  contact: boolean;
}

export type PageKey = keyof PagesConfig;

export interface NavItem {
  label: string;
  /**
   * Which inner page this item opens. When that page is disabled, the link
   * scrolls to `section` on the home page instead.
   */
  page?: PageKey;
  /** Section anchor on the home page, e.g. "services". */
  section?: SectionId;
  /** Use a custom URL instead of `page`/`section`. */
  href?: string;
}

export interface NavigationConfig {
  items: NavItem[];
  /** The highlighted button in the navigation bar. */
  cta?: Cta;
}

/** Fonts available to every template. Add more in `lib/fonts.ts`. */
export type FontKey =
  | "manrope"
  | "inter"
  | "fraunces"
  | "instrumentSans"
  | "geist"
  | "bricolage"
  | "dmSans"
  | "cormorant"
  | "jost"
  | "playfair"
  | "outfit"
  | "montserrat"
  | "unbounded"
  | "marcellus"
  | "bodoni"
  | "spaceGrotesk";

export interface ThemeColors {
  /** Main brand colour — buttons, links, highlights. */
  primary: string;
  /** Second brand colour used sparingly for accents. */
  accent: string;
  /** Page background. */
  background: string;
  /** Slightly different background for alternating sections and cards. */
  surface: string;
  /** Main text colour. */
  foreground: string;
  /** Secondary text colour (captions, descriptions). */
  muted: string;
  /** Hairline borders and dividers. */
  border: string;
  /** Dark colour used for dark sections and footers. */
  ink: string;
}

export interface ThemeConfig {
  colors: ThemeColors;
  /**
   * Fonts. Use `"template"` to keep the pairing designed for the selected
   * template, or choose your own from the list in `lib/fonts.ts`.
   */
  fonts: "template" | { display: FontKey; body: FontKey };
  /**
   * Corner rounding. `"template"` keeps the template's design,
   * otherwise "none" | "small" | "medium" | "large".
   */
  radius: "template" | "none" | "small" | "medium" | "large";
  /**
   * Background, text and border colours.
   * - `"template"` (default): each template builds its own surface palette
   *   around your brand colours — e.g. Luxury is dark, Minimal is pure white,
   *   Editorial uses a warm paper tone. Your `primary` and `accent` are kept.
   * - `"brand"`: use exactly the colours set above, in every template.
   */
  surfaces?: "template" | "brand";
  /**
   * Photo styling. `"template"` (default) applies the template's subtle image
   * treatment (e.g. monochrome for Minimal, moody for Luxury). `"natural"`
   * shows photos exactly as supplied.
   */
  imageStyle?: "template" | "natural";
}

export interface SeoConfig {
  /** Title of the home page. Defaults to "{name} — {tagline}". */
  title?: string;
  /** Pattern for inner page titles. `%s` is replaced with the page name. */
  titleTemplate?: string;
  /** 150–160 characters describing the business. */
  description: string;
  keywords?: string[];
  /** Image shown when the site is shared on WhatsApp/Facebook/X. 1200×630 recommended. */
  ogImage?: ImageAsset;
  /** X/Twitter handle without the @, e.g. "mamaskitchen". */
  twitterHandle?: string;
  /** Path to the favicon in `/public`. */
  favicon?: string;
  /** Set to false to ask search engines not to index the site (e.g. while in development). */
  allowIndexing: boolean;
  /** Language code for the `<html lang>` attribute. */
  locale?: string;
}

/* -------------------------------------------------------------------------- */
/*  Ordering & payments                                                       */
/* -------------------------------------------------------------------------- */

/**
 * How visitors order.
 * - `"whatsapp"` (default): every order button opens WhatsApp with a pre-filled message.
 * - `"checkout"`: products and pricing plans get a bag and pay online with
 *   Paystack. The paid order is emailed to the business and the customer.
 *   Bookings and enquiries still go to WhatsApp.
 */
export type OrderFlow = "whatsapp" | "checkout";

export interface CommerceConfig {
  flow: OrderFlow;
  /** Currency charged by Paystack. Prices in your content must be in this currency. Defaults to "NGN". */
  currency?: "NGN" | "GHS" | "ZAR" | "KES" | "USD";
  /** Inbox that receives new-order emails. Defaults to `business.contact.email`. */
  orderEmail?: string;
  /** Ask for a delivery address at checkout (default true). Turn off for bookings and digital items. */
  collectAddress?: boolean;
  /** Label of the add-to-bag buttons (default "Add to bag"). */
  addLabel?: string;
}

/** A complete website: everything the renderer needs. */
export interface SiteConfig {
  business: Business;
  content: SiteContent;
  theme: ThemeConfig;
  sections: SectionsConfig;
  pages: PagesConfig;
  navigation: NavigationConfig;
  seo: SeoConfig;
  /** Ordering and online payments. Leave out for WhatsApp-only ordering. */
  commerce?: CommerceConfig;
}

/** A ready-made demo example for one business category. */
export interface DemoPreset extends SiteConfig {
  /** URL slug used by the demo routes, e.g. "restaurant". */
  slug: string;
  /** Label shown in the demo switcher, e.g. "Restaurant". */
  label: string;
  /** Template that best suits this demo — shown first on the showcase. */
  recommendedTemplate: TemplateId;
  /** Version of the recommended template, when it has several (e.g. "noir"). */
  recommendedVersion?: string;
}
