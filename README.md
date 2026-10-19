# Business Website Factory

**Business Website Factory by Sutauruki** is a configuration-driven Next.js system for building professional small-business websites in hours instead of starting from scratch.

One codebase. Six genuinely different templates. Ten ready-made business examples. You change the config files, add your client's photos, choose a template and deploy.

> New here? Read **[QUICKSTART.md](./QUICKSTART.md)** — it gets a client website running in about 15 minutes.

---

## Contents

1. [Requirements](#1-requirements)
2. [Installation](#2-installation)
3. [Running locally](#3-running-locally)
4. [Project structure](#4-project-structure)
5. [Changing business information](#5-changing-business-information)
6. [Changing colours](#6-changing-colours)
7. [Changing images](#7-changing-images)
8. [Adding services](#8-adding-services)
9. [Adding testimonials](#9-adding-testimonials)
10. [Configuring WhatsApp](#10-configuring-whatsapp)
11. [Configuring social links](#11-configuring-social-links)
12. [Selecting templates](#12-selecting-templates)
13. [Adding and removing sections](#13-adding-and-removing-sections)
14. [SEO configuration](#14-seo-configuration)
15. [Deployment](#15-deployment)
16. [Troubleshooting](#16-troubleshooting)

Other guides: [CUSTOMIZATION.md](./CUSTOMIZATION.md) (deep dive) · [DEPLOYMENT.md](./DEPLOYMENT.md) · [FAQ.md](./FAQ.md) · [CLIENT-CONTENT-CHECKLIST.md](./CLIENT-CONTENT-CHECKLIST.md) · [CHANGELOG.md](./CHANGELOG.md) · [LICENSE.md](./LICENSE.md)

---

## What's included

- **6 templates** — Modern Business, Editorial, Minimal, Bold, Luxury and Worship. Each has its own header, hero, footer, typography, spacing and a distinct layout for every section.
- **10 business examples** — Restaurant, Fashion brand, Salon & barbershop, Shortlet apartment, Private school, Real estate, Logistics, Cleaning service, Event planner, Church/organisation.
- **17 reusable sections** — About, Services, Features, Products, Pricing, Gallery, Testimonials, Statistics, Team, FAQ, Blog/news, Videos/sermons, Quote/scripture banner, Location/map, Contact, Newsletter and CTA banner — plus Announcement bar, Navbar, Mobile menu, Footer, Breadcrumbs, Social links and a floating WhatsApp button.
- **Optional inner pages** — `/about`, `/services`, `/gallery` and `/contact`, each switchable on or off.
- **WhatsApp built in** — enter a number in any format; every button generates a correct `wa.me` link with a pre-filled message.
- **Optional Paystack checkout** — switch `config/commerce.ts` to `flow: "checkout"` and products and price plans get a bag, online payment and emailed orders and receipts. Preview either flow on any demo with the **Order flow** menu.
- **SEO** — titles, descriptions, keywords, canonical URLs, Open Graph, X/Twitter cards, favicon, `robots.txt`, `sitemap.xml` and LocalBusiness structured data.
- **Accessible and fast** — semantic HTML, keyboard-friendly menu, visible focus states, labelled forms, optimised images and almost no client-side JavaScript.
- **No backend required** — no database, CMS, login or paid services. Host it anywhere that runs Next.js. (The optional checkout uses one small API route plus your Paystack and Resend accounts.)

---

## 1. Requirements

- **Node.js 20.9 or newer** (Node 22 LTS recommended) — check with `node -v`
- **pnpm 9 or newer** — install with `npm install -g pnpm` (npm and yarn also work)
- A code editor — VS Code is recommended because it shows the config hints as you type
- Basic familiarity with editing TypeScript/JavaScript objects

## 2. Installation

```bash
# 1. Unzip the download (or clone your copy) and open the folder
cd business-website-factory

# 2. Install dependencies
pnpm install

# 3. Create your environment file
cp .env.example .env.local
```

## 3. Running locally

```bash
pnpm dev
```

Open http://localhost:3000.

Out of the box the site is in **demo mode**: the home page is the product showcase and all 60 demo websites are available under `/demo/<business>/<template>`. To see your client's site instead, set `demoMode: false` in `config/site.ts`.

Other commands:

| Command          | What it does                                    |
| ---------------- | ----------------------------------------------- |
| `pnpm dev`       | Development server with hot reload              |
| `pnpm build`     | Production build                                |
| `pnpm start`     | Runs the production build                       |
| `pnpm lint`      | Lints the code (ESLint)                         |
| `pnpm typecheck` | Checks the configuration and code for mistakes  |
| `pnpm check`     | Typecheck + lint + build — run before deploying |

## 4. Project structure

```
app/                     Pages and routes (you rarely need to touch these)
  page.tsx               Home page (showcase in demo mode, client site otherwise)
  [page]/page.tsx        Inner pages: /about /services /gallery /contact
  demo/…                 The 60 demo websites (only in demo mode)
  sitemap.ts, robots.ts  SEO files, generated from your config
components/
  templates/             Header, hero and footer for each of the 6 templates
  sections/              The 17 sections — each adapts to the active template
  shared/                Navbar pieces, mobile menu, WhatsApp button, map, forms…
  ui/                    Buttons, icons, images, section wrappers
  site/                  Puts a full page together (home page, inner pages)
  demo/                  Showcase page and demo switcher (removable)
config/                  ★ EVERYTHING YOU CUSTOMISE LIVES HERE ★
  site.ts                Demo mode on/off, template choice, site URL
  business.ts            Name, contact details, WhatsApp, socials, opening hours
  content.ts             Text and images for every section
  theme.ts               Colours, fonts, corner rounding
  navigation.ts          Menu links, menu button, which inner pages exist
  sections.ts            Home page section order and visibility
  seo.ts                 Search engine and social sharing settings
  commerce.ts            Order flow: WhatsApp (default) or Paystack checkout
  templates.ts           Template descriptions (rarely edited)
data/demos/              The 10 demo businesses — great starting points
lib/                     Helpers: types, WhatsApp links, SEO, theme, routing
public/                  Images and favicon
  images/                Put your client's images here
  demo/                  Demo artwork (safe to delete for client projects)
styles/globals.css       Design tokens and base styles
scripts/                 Demo image generator (optional)
```

## 5. Changing business information

Open **`config/business.ts`**. Every field has a comment explaining it.

```ts
export const business: Business = {
  name: "Mama's Kitchen",
  category: "restaurant",
  tagline: "Home-style Nigerian cooking in Lekki",
  description: "One or two sentences used in the footer and in Google results.",
  contact: {
    phone: "+234 803 123 4567",
    email: "hello@mamaskitchen.ng",
    address: "14 Admiralty Way\nLekki Phase 1, Lagos",
    mapQuery: "Mama's Kitchen, Admiralty Way, Lekki",
  },
  whatsapp: { number: "0803 123 4567", defaultMessage: "Hello, I'd like to place an order.", floatingButton: true },
  socialLinks: { instagram: "https://instagram.com/mamaskitchen" },
  openingHours: [{ days: "Monday – Saturday", hours: "10:00am – 10:00pm" }],
};
```

**Logo:** by default the business name is shown as a clean wordmark styled by the template. To use an image logo, add it to `public/images/` and set `logo: { src: "/images/logo.svg", alt: "Mama's Kitchen", width: 160, height: 40 }`. Add `logoOnDark` for a white version used on dark headers and footers.

Page text (hero, about, services, FAQs…) lives in **`config/content.ts`**.

## 6. Changing colours

Open **`config/theme.ts`** and edit the hex values:

```ts
colors: {
  primary: "#1f5f4a",     // buttons, links, highlights
  accent: "#d9a441",      // badges, stars, small details
  background: "#fbfaf7",  // page background
  surface: "#f2efe8",     // alternate sections and cards
  foreground: "#1a1a17",  // main text
  muted: "#5f5d55",       // secondary text
  border: "#e2ddd2",      // lines
  ink: "#141813",         // dark sections and footer
},
```

Text on buttons and dark sections is chosen automatically for readability. Fonts and corner rounding are in the same file — see [CUSTOMIZATION.md](./CUSTOMIZATION.md#fonts).

## 7. Changing images

1. Put your client's photos in **`public/images/`** (JPG or WebP, 1600–2400px wide for heroes, ~1200px for others).
2. Reference them in `config/content.ts` with a path starting at `/images/…`:

```ts
image: { src: "/images/hero.jpg", alt: "Our dining room on a busy Friday night" },
```

Next.js automatically resizes, compresses and serves modern formats. Always write a meaningful `alt` description. Use `position: "center top"` to control cropping for portraits.

The demo artwork in `public/demo/` is only used by the demo examples — you can delete that folder for client projects.

## 8. Adding services

In `config/content.ts`, add an item to `services.items`:

```ts
{
  title: "Event catering",
  description: "Jollof, small chops and grills for 20–300 guests.",
  price: "From ₦150,000",          // optional
  icon: "gift",                    // optional — see the IconName list in lib/types.ts
  image: { src: "/images/catering.jpg", alt: "Catering trays" }, // optional
  whatsappMessage: "Hello, I'd like a catering quote.",          // optional
},
```

Products (with order buttons) and pricing plans work the same way — see `products` and `pricing`.

## 9. Adding testimonials

```ts
testimonials: {
  eyebrow: "Reviews",
  title: "What customers say",
  items: [
    { quote: "Best jollof in Lekki.", name: "Tolu A.", role: "Regular customer", rating: 5 },
  ],
},
```

Only publish **real** reviews from real customers, with their permission.

## 10. Configuring WhatsApp

In `config/business.ts`:

```ts
whatsapp: {
  number: "0803 123 4567",         // any format: 0803…, +234 803…, 234803…
  defaultMessage: "Hello, I'd like to make an enquiry.",
  floatingButton: true,            // floating button on every page
  // defaultCountryCode: "44",     // only if local numbers are not Nigerian
},
```

Any button can open WhatsApp with its own message:

```ts
primaryCta: { label: "Book an apartment", action: "whatsapp", message: "Hello, I'd like to book an apartment." },
```

Ready-made messages are available in `lib/whatsapp.ts` (`whatsappMessages.order`, `.booking`, `.apartment`, `.enquiry`, …). Leave `number` empty to hide all WhatsApp buttons — they automatically fall back to calling the phone number.

## 11. Configuring social links

```ts
socialLinks: {
  instagram: "https://instagram.com/yourclient",
  facebook: "https://facebook.com/yourclient",
  tiktok: "https://tiktok.com/@yourclient",
  // x, linkedin, youtube are also supported
},
```

Only the networks you fill in are shown.

## 12. Selecting templates

In `config/site.ts`:

```ts
template: "editorial", // "modern" | "editorial" | "minimal" | "bold" | "luxury" | "worship"
```

| Template      | Personality                                                                  | Great for                                  |
| ------------- | ---------------------------------------------------------------------------- | ------------------------------------------ |
| **Modern**    | Friendly split hero, rounded cards, dark footer                              | Almost anything                            |
| **Editorial** | Magazine masthead, serif headlines, numbered sections, pull quotes           | Fashion, restaurants, events, churches     |
| **Minimal**   | Quiet Swiss grid, hairline lists, restrained colour                          | Real estate, shortlets, professional firms |
| **Bold**      | Big type, colour blocks, prices up front, sticky Call/WhatsApp bar on mobile | Logistics, food vendors, promotions        |
| **Luxury**    | Full-screen imagery, refined serif, dark tones                               | Shortlets, salons & spas, events, fashion  |
| **Worship**   | Paper & chalk textures, handwritten accents, ministry cards, sermon wall     | Churches, ministries, charities, NGOs      |

### Template versions

Some templates come in several **versions** — the same sections with a different header, hero, footer, palette and fonts. Modern and Editorial have three each and Luxury has four:

```ts
template: "luxury",
templateVersion: "noir", // Luxury: "classic" | "noir" | "heritage" | "atelier"
                         // Modern: "classic" | "bento" | "studio"
                         // Editorial: "classic" | "gazette" | "folio"
```

| Luxury version | Look                                                                                   | Great for                                 |
| -------------- | -------------------------------------------------------------------------------------- | ----------------------------------------- |
| **Classic**    | Full-screen photography, refined serif, gold details on deep tones                      | Shortlets, salons & spas, fashion         |
| **Noir**       | Pure black monochrome, wide modern sans, centred hero with the product on a reflection  | Car detailing, auto, barbers, gadgets     |
| **Heritage**   | Ivory and bronze, hanging tab menu, framed hero, ornaments, rooms with rate tables      | Hotels, shortlets, restaurants, weddings  |
| **Atelier**    | Charcoal spotlight on one product, bold/light headline, callout lines, price on button  | Watches, jewellery, fragrance, premium retail |

| Modern version | Look                                                                                 | Great for                                  |
| -------------- | ------------------------------------------------------------------------------------ | ------------------------------------------ |
| **Classic**    | Split hero with a floating info card, soft rounded cards, dark footer                | Restaurants, salons, cleaning              |
| **Bento**      | Grey canvas, white rounded tiles, floating pill menu, bento-grid hero and features   | Schools, clinics, logistics, tech services |
| **Studio**     | Dark, brand-colour glow, centred launch hero, gradient emphasis, glowing photo frame | Events, gyms, gadgets, creative studios    |

| Editorial version | Look                                                                                     | Great for                                  |
| ----------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------ |
| **Classic**       | Masthead, serif headlines, numbered sections, hairline rules, pull quotes                | Fashion, restaurants, schools              |
| **Gazette**       | Broadsheet front page: double rules, drop-cap lead, "in this issue", newspaper columns | Schools, churches, community groups, firms |
| **Folio**         | Fashion-magazine cover: giant Bodoni masthead over the photo, cover lines, lookbook     | Fashion, beauty, photographers, boutiques  |

Try any combination in demo mode at `/demo/<business>/<template>` — versions use `/demo/<business>/luxury-noir`, `/demo/<business>/modern-bento`, `/demo/<business>/editorial-folio`… The demo bar's **Version** menu appears once a template with versions is selected.

## 13. Adding and removing sections

**Hide a section:** delete (or comment out) its block in `config/content.ts`, or add it to `hidden` in `config/sections.ts`:

```ts
export const sections: SectionsConfig = {
  order: "template",
  hidden: { blog: true, newsletter: true },
};
```

**Choose your own order:**

```ts
order: ["services", "about", "gallery", "testimonials", "faq", "contact"],
```

**Inner pages:** turn them on or off in `config/navigation.ts`. A disabled page's menu link scrolls to the matching home page section instead.

```ts
export const pages = { about: true, services: true, gallery: false, contact: true };
```

Sections with no content hide themselves automatically, so you never get an empty block.

## 14. SEO configuration

1. Set your live domain in `.env.local` **and** on your hosting provider:
   ```
   NEXT_PUBLIC_SITE_URL=https://www.yourclient.com
   ```
2. Edit `config/seo.ts`: title, description (150–160 characters), keywords, social sharing image and favicon.
3. Replace `public/favicon.svg` with your client's icon.

Generated automatically: canonical URLs, Open Graph and X/Twitter tags, `sitemap.xml`, `robots.txt` and LocalBusiness structured data (business type, address, phone, opening hours, social profiles). Set `allowIndexing: false` while the site is on a staging domain.

> Good SEO tools help Google understand the site; they do not guarantee rankings. Real reviews, accurate contact details, a Google Business Profile and useful content matter most.

## 15. Deployment

The quickest route is **Vercel** (free tier available): push to GitHub, import the repository, add `NEXT_PUBLIC_SITE_URL`, deploy. Netlify and any Node.js host also work. Step-by-step guides are in **[DEPLOYMENT.md](./DEPLOYMENT.md)**.

Before deploying a client site:

- [ ] `demoMode: false` in `config/site.ts`
- [ ] `NEXT_PUBLIC_SITE_URL` set to the real domain
- [ ] All placeholder text in `config/` replaced
- [ ] Client images in `public/images/`, demo folders deleted if not needed
- [ ] `pnpm check` passes

## 16. Troubleshooting

| Problem                                              | Fix                                                                                                                                                       |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm: command not found`                            | Run `npm install -g pnpm`, or use `npm install` / `npm run dev`.                                                                                          |
| Red squiggles or `pnpm typecheck` errors in `config` | A field is misspelt or has the wrong type. Hover the error in VS Code — the message names the field.                                                      |
| Fonts fail to download during `pnpm build`           | The build fetches Google Fonts once and self-hosts them. Check your internet connection, or see [FAQ.md](./FAQ.md#can-i-build-without-internet-access). |
| An image doesn't show                                | Paths are case-sensitive and must start with `/` (e.g. `/images/Hero.jpg` ≠ `/images/hero.jpg`).                                                          |
| WhatsApp buttons are missing                         | The number is empty or invalid. Check the warning in the terminal during `pnpm dev`.                                                                      |
| A section doesn't appear                             | It has no content in `config/content.ts`, is listed in `hidden`, or is missing from a custom `order`.                                                     |
| I still see the showcase                             | Set `demoMode: false` in `config/site.ts` and restart `pnpm dev`.                                                                                         |
| The map is blank                                     | Set `contact.mapQuery` (or `address`). Some ad blockers block Google Maps embeds.                                                                         |
| Port 3000 is in use                                  | Run `pnpm dev -p 3001`.                                                                                                                                   |

More answers in **[FAQ.md](./FAQ.md)**.

---

© Sutauruki (Ezekiel Odejayi). Business Website Factory is commercial software — see [LICENSE.md](./LICENSE.md).
