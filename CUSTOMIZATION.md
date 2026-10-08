# Customization guide

Everything a buyer typically changes is in `/config`. This guide explains each option in detail and how to go further when a project needs it.

- [How the system works](#how-the-system-works)
- [Site settings](#site-settings)
- [Business details](#business-details)
- [Content blocks](#content-blocks)
- [Calls to action (buttons)](#calls-to-action-buttons)
- [Theme: colours, fonts, rounding](#theme-colours-fonts-rounding)
- [Sections and order](#sections-and-order)
- [Navigation and inner pages](#navigation-and-inner-pages)
- [WhatsApp](#whatsapp)
- [Contact form](#contact-form)
- [Newsletter](#newsletter)
- [Map and location](#map-and-location)
- [Images](#images)
- [SEO](#seo)
- [Removing the demo](#removing-the-demo)
- [Advanced: editing templates and sections](#advanced-editing-templates-and-sections)
- [Advanced: adding a new section](#advanced-adding-a-new-section)
- [Generating replacement demo images](#generating-replacement-demo-images)

---

## How the system works

```
config/*.ts  ──►  lib/resolve-site.ts  ──►  template (header, hero, footer)  ──►  page
(your data)       (validates, orders        + sections (each adapts to the
                   sections, builds          active template)
                   WhatsApp links)
```

- **Content** (text, images, contacts) comes from `config/business.ts` and `config/content.ts`.
- **Look** comes from the selected template plus `config/theme.ts`.
- **Structure** (which sections, in what order, which pages) comes from `config/sections.ts` and `config/navigation.ts`.

All config files are typed: VS Code autocompletes fields and underlines mistakes. Run `pnpm typecheck` to check everything at once.

## Site settings

`config/site.ts`

| Setting    | Values                                                       | Effect                                                     |
| ---------- | ------------------------------------------------------------ | ---------------------------------------------------------- |
| `demoMode` | `true` / `false`                                             | `true` shows the showcase and demos; `false` shows your site |
| `template` | `"modern"`, `"editorial"`, `"minimal"`, `"bold"`, `"luxury"`, `"worship"` | Visual template                                            |
| `url`      | from `NEXT_PUBLIC_SITE_URL`                                  | Used for canonical URLs, sitemap and social previews       |

## Business details

`config/business.ts` — see the comments on each field. Notes:

- **`category`** sets the schema.org type used in search results (e.g. `Restaurant`, `BeautySalon`, `School`, `Church`). It does not change the design.
- **`address`** supports line breaks with `\n`.
- **`openingHours`** is free text, so you can write `"By appointment"` or `"Closed"`.
- **`foundedYear`** shows "Since 2016"/"Est. 2016" in some templates. Only set it if it is true.
- **`legalLine`** appears in the footer, e.g. a company registration number.

## Content blocks

`config/content.ts` contains one block per section. Every block is optional except `hero`. All blocks share a heading shape:

```ts
{ eyebrow: "Small label", title: "Main heading", intro: "Optional sentence under the heading" }
```

| Block          | Key fields                                                                          |
| -------------- | ----------------------------------------------------------------------------------- |
| `announcement` | `text`, optional `link: { label, href }`                                            |
| `hero`         | `title`, `subtitle`, `image`, `secondaryImage?`, `primaryCta`, `secondaryCta?`, `highlights?` |
| `about`        | `body: string[]` (paragraphs), `image`, `secondaryImage?`, `highlights?`            |
| `services`     | `items: { title, description, price?, icon?, image?, day?, time?, whatsappMessage? }[]` |
| `features`     | `items: { title, description, icon? }[]`                                            |
| `products`     | `items: { name, price?, description?, image, tag?, whatsappMessage? }[]`, `orderLabel?` |
| `pricing`      | `plans: { name, price, period?, description?, features[], highlighted?, cta? }[]`, `note?` |
| `gallery`      | `images: ImageAsset[]` (home page shows the first 6; the gallery page shows all)    |
| `testimonials` | `items: { quote, name, role?, rating?, image? }[]`                                  |
| `stats`        | `items: { value, label }[]`                                                         |
| `team`         | `members: { name, role, image?, bio? }[]` (no image → monogram tile)                |
| `faq`          | `items: { question, answer }[]` (also generates FAQ structured data)                |
| `blog`         | `posts: { title, excerpt, date, image, href?, category? }[]` (shows the latest 3)   |
| `videos`       | `items: { title, image, href, date? }[]`, `channel?` (e.g. a YouTube subscribe button) |
| `quote`        | `text`, `cite?`, `image?` — a scripture verse, motto or standout quote (no heading) |
| `location`     | `directions?` — address and hours come from `business.ts`                          |
| `contact`      | `note?`, `topics?` (dropdown options in the form)                                   |
| `newsletter`   | `formAction?`, `emailFieldName?`                                                    |
| `cta`          | `primaryCta`, `secondaryCta?`, `image?`                                             |

**Emphasis in titles:** wrap words in asterisks — `"Your *quiet place* in the city"`. Each template styles emphasis in its own way (brand colour, italic serif, highlighter block).

**Icons:** available icon names are listed in `lib/types.ts` (`IconName`), for example `utensils`, `scissors`, `truck`, `home`, `key`, `book`, `shield`, `sparkle`, `wifi`, `calendar`.

**Honest content:** only publish real testimonials, figures and credentials. Demo content is clearly fictional and is labelled as such only on demo pages.

## Calls to action (buttons)

Buttons appear in the hero, CTA banner, navigation and pricing plans. Four kinds:

```ts
{ label: "View menu", href: "#products" }                      // link: anchor, page or URL
{ label: "Order now", action: "whatsapp", message: "Hello…" }  // opens WhatsApp
{ label: "Call us", action: "call" }                           // dials business.contact.phone
{ label: "Email us", action: "email", subject: "Enquiry" }     // opens the email app
```

Anchors such as `#contact` always point to the home page section, so they work from inner pages too. Internal paths such as `/gallery` work with or without demo mode.

## Theme: colours, fonts, rounding

`config/theme.ts`

### Colours

| Token        | Used for                                      |
| ------------ | --------------------------------------------- |
| `primary`    | Buttons, links, highlights                    |
| `accent`     | Badges, stars, rules, emphasis on dark backgrounds |
| `background` | Page background                               |
| `surface`    | Alternate sections, cards, image placeholders |
| `foreground` | Main text                                     |
| `muted`      | Secondary text (aim for 4.5:1 contrast on `background`) |
| `border`     | Hairlines and card borders                    |
| `ink`        | Dark sections and footers                     |

Text on `primary`, `accent` and `ink` is picked automatically (light or dark) for readability. Very light primary colours (yellow, pastel) work best with templates that use them sparingly (Minimal, Editorial); for Bold, pick a strong primary.

Tip: check contrast with a free tool such as the WebAIM contrast checker.

### Fonts

```ts
fonts: "template",                                // the template's designed pairing
fonts: { display: "playfair", body: "inter" },    // your own choice
```

Available fonts: `manrope`, `inter`, `fraunces`, `instrumentSans`, `geist`, `bricolage`, `dmSans`, `cormorant`, `jost`, `playfair`, `outfit`. To add another Google Font, follow the instructions at the top of `lib/fonts.ts`.

Fonts are downloaded once at build time and self-hosted, so visitors' browsers never contact Google.

### Template surfaces

By default each template builds its own surface palette around your brand colours, so the templates feel genuinely different: Modern uses crisp white with brand-tinted panels and deep brand-coloured dark sections, Editorial a warm paper tone, Minimal pure white and greys, Bold accent-tinted panels, Luxury is dark throughout, and Worship pairs a textured paper tone with near-black chalkboard sections. Your `primary` and `accent` are always used.

```ts
surfaces: "template", // or "brand" to use exactly your background/text colours everywhere
imageStyle: "template", // or "natural" to turn off per-template photo styling
```

With `imageStyle: "template"`, photos get a subtle signature treatment: monochrome (colour on hover) in Minimal, warm-toned in Editorial, moody in Luxury, punchy in Bold, and monochrome on the dark sections of Worship.

### Corner rounding

```ts
radius: "template" | "none" | "small" | "medium" | "large"
```

## Sections and order

`config/sections.ts`

```ts
order: "template",                                         // template's designed order
order: ["services", "about", "gallery", "faq", "contact"], // your order — others hidden
hidden: { blog: true },                                    // quick toggle
```

Template default orders are listed in `config/templates.ts`. The hero is always first.

## Navigation and inner pages

`config/navigation.ts`

```ts
export const pages = { about: true, services: true, gallery: true, contact: true };

export const navigation = {
  items: [
    { label: "About", page: "about", section: "about" },
    { label: "Menu", page: "services", section: "services" },
    { label: "FAQ", section: "faq" },
    { label: "Blog", href: "https://medium.com/@yourclient" },
  ],
  cta: { label: "Order on WhatsApp", action: "whatsapp" },
};
```

- `page` links to the inner page when it is enabled.
- `section` is the fallback anchor on the home page when the page is disabled.
- Menu items pointing at sections that don't exist are hidden automatically.

**One-page website:** set all four `pages` to `false`.

Which sections appear on each inner page is defined in `components/site/inner-page.tsx` (`innerPages`) — edit the `sections` arrays there if needed.

## WhatsApp

- Number formats accepted: `0803 123 4567`, `+234 803 123 4567`, `2348031234567`, `00 234…`.
- `defaultCountryCode` (default `"234"`) is used when the number starts with `0`.
- Each service and product gets an enquiry/order button with its own message (`whatsappMessage`), defaulting to "Hello, I'd like to order {name}."
- Set `floatingButton: false` to remove the floating button. The Bold template shows a sticky Call/WhatsApp bar on mobile instead.

The helper `buildWhatsAppUrl(number, message)` in `lib/whatsapp.ts` can be used anywhere in your own code.

## Contact form

The form works without a backend:

| Configuration                          | What happens on submit                                   |
| -------------------------------------- | -------------------------------------------------------- |
| WhatsApp number set (default)          | Opens WhatsApp with the visitor's message pre-filled     |
| No WhatsApp, email set                 | Opens the visitor's email app with the message           |
| `contact.formEndpoint` set             | POSTs the form to that URL (Formspree, Getform, your own serverless function) |

Form field names are `name`, `phone`, `topic` and `message`.

## Newsletter

Paste your email provider's form action URL (Mailchimp, Brevo, ConvertKit, Buttondown…):

```ts
newsletter: {
  title: "Get updates",
  formAction: "https://xyz.us21.list-manage.com/subscribe/post?u=…&id=…",
  emailFieldName: "EMAIL", // Mailchimp uses EMAIL; most providers use "email"
},
```

Without `formAction`, the section shows a "Get updates on WhatsApp" button instead.

## Map and location

The map uses a Google Maps embed that needs no API key. It searches for `contact.mapQuery` (or the address). For an exact pin, use the business name plus area, e.g. `"Mama's Kitchen, Admiralty Way, Lekki"`, or coordinates, e.g. `"6.4471,3.4735"`. The map loads only when scrolled into view.

## Images

- Location: `public/images/`. Reference as `/images/file.jpg`.
- Recommended sizes: hero 2000–2400px wide; others 1200–1600px; portraits 1000×1250.
- Formats: JPG or WebP. Next.js converts and resizes automatically.
- `position` controls cropping: `{ src, alt, position: "center top" }`.
- Write `alt` text that describes the photo. For purely decorative images, use `alt: ""`.
- Social sharing image: `seo.ogImage` (1200×630), otherwise the hero image is used.

## SEO

- `NEXT_PUBLIC_SITE_URL` must be set on the host for correct canonical URLs and sitemap links.
- `seo.title` overrides the home page title (default: "Name — Tagline").
- `seo.titleTemplate` formats inner page titles (`"%s · Name"`).
- `seo.allowIndexing: false` adds `noindex` and disallows crawling — use on staging domains.
- Demo pages are always `noindex`, and only the showcase is listed in the sitemap in demo mode.
- After launch, submit `https://yourdomain.com/sitemap.xml` in Google Search Console and create a Google Business Profile.

## Motion

Templates use subtle CSS-only motion: the hero fades in, sections rise into view as you scroll, and sticky headers gain a soft shadow. It needs no JavaScript and is switched off automatically for visitors who enable "reduce motion" on their device. To remove it, delete the "Motion" block at the end of `styles/globals.css`.

## Selling with the showcase

If you resell websites built from your copy, or you are the product seller, add store links at the top of `components/demo/showcase.tsx`:

```ts
const PURCHASE_LINKS = [{ label: "Buy on Selar", href: "https://selar.com/your-product" }];
```

The header and final call-to-action then show "Get the template" buttons. With no links set, they point to the demos instead.

## Removing the demo

For a lean client project:

1. Set `demoMode: false` (demo routes then return 404 and are not built).
2. Optionally delete `app/demo/`, `public/demo/`, `public/showcase/` and `components/demo/`.
3. If you delete `components/demo/`, update `app/page.tsx` to render only `<HomePage site={getClientSite()} />` and remove the `DemoBar` import from `components/site/site-shell.tsx`.
4. Keep `data/demos/` if you want the examples as references — or delete it and remove the demo imports from `lib/sites.ts` and the demo route files.

## Advanced: editing templates and sections

- **Header, hero and footer** for each template: `components/templates/<template>.tsx`.
- **Sections**: `components/sections/<section>.tsx`. Each file contains one layout per template (`if (t === "editorial") { … }`), so you can change one template without affecting others.
- **Buttons**: `components/ui/button.tsx` defines the button style of each template.
- **Section spacing and headings**: `components/ui/section.tsx`.
- **Design tokens**: `styles/globals.css` maps theme colours to Tailwind classes (`bg-primary`, `text-muted`, `border-line`, `rounded-card`…).

## Advanced: adding a template version

A version re-skins an existing template without touching its sections:

1. Add an entry to the template's `versions` list in `config/templates.ts` (id, name, description, optional `fonts` and `radius`).
2. Create `components/templates/<template>-<version>.tsx` exporting a Header, Hero and Footer, and register them in `versionComponents` in `components/templates/index.tsx`.
3. Optional: give it a palette in `lib/theme.ts` (see `luxuryVersionColors`), its own buttons in `components/ui/button.tsx` (`versionStyles`), a wordmark in `components/shared/wordmark.tsx`, and section layouts by checking `site.version.id` (e.g. the Noir and Heritage branches in `components/sections/services.tsx`). Anything you don't customise falls back to the template.

The demo pages, demo bar and `templateVersion` setting pick the new version up automatically.

## Ordering: WhatsApp or Paystack checkout

`config/commerce.ts` chooses how visitors order:

- `flow: "whatsapp"` (default) — every order button opens WhatsApp with the item and price pre-filled.
- `flow: "checkout"` — product and pricing-plan buttons become **Add to bag** / **Pay now**. Visitors pay with Paystack and the order is emailed to the business (`orderEmail`) and the customer. Service bookings and enquiries still go to WhatsApp, and the bag offers "send this order on WhatsApp" as a fallback.

Prices are read from your price labels (`"₦8,500"`, `"From ₦45,000"` → 45,000). Labels without a number (`"Ask us"`) and plans with their own `cta` stay on WhatsApp. Set-up steps are in [DEPLOYMENT.md](./DEPLOYMENT.md#online-payments-optional). In demo mode, the **Order flow** menu previews either flow on any demo with a simulated payment.

## Advanced: adding a new section

1. Add the id to `SectionId` in `lib/types.ts` and its content type to `SiteContent`.
2. Add a `case` in `sectionHasContent` (`lib/resolve-site.ts`).
3. Create `components/sections/<name>.tsx` (copy a simple one like `features.tsx`).
4. Register it in `components/sections/index.tsx`.
5. Add it to `config/sections.ts` `order` (or the template default orders in `config/templates.ts`).

## Generating replacement demo images

The demo artwork in `public/demo/` was generated by `scripts/generate-demo-images.py` (Python 3 with numpy and Pillow). It is original artwork with no third-party licence restrictions. To regenerate:

```bash
pip install numpy pillow
python3 scripts/generate-demo-images.py            # all categories
python3 scripts/generate-demo-images.py salon      # one category
```

### Photographic demo images (free, pollinations.ai)

`scripts/generate-demo-photos.py` generates a realistic photo for every demo image slot with [pollinations.ai](https://pollinations.ai) and saves it at the exact size the templates expect. A free pollinations.ai account is enough: create a key at [enter.pollinations.ai/keys](https://enter.pollinations.ai/keys). The prompts live in `scripts/demo-photo-prompts.json`, one per slot, each matching what that image illustrates in `data/demos/<category>.ts` (a dish, a garment, a listing…).

```bash
pip install pillow
echo "POLLINATIONS_KEY=your-key" >> .env.local   # never commit this file
pnpm demo:photos --dry-run                  # see what would be generated
pnpm demo:photos                            # every slot not generated yet
pnpm demo:photos restaurant                 # one category
pnpm demo:photos salon/hero --force         # redo one image
```

Finished images are recorded with their provider, model, seed and prompt in `scripts/demo-photos.lock.json`, so re-running only fills the gaps. The default model is Z-Image Turbo (Apache-2.0, safe to ship commercially); `--model flux` uses FLUX.1 [schnell], also Apache-2.0. To use paid fal.ai instead, set `FAL_KEY` and pass `--provider fal` (default model FLUX1.1 [pro] ultra). Check that any other model's licence allows commercial use before shipping its images.

After regenerating images, refresh the template previews on the showcase page:

```bash
pnpm build && pnpm start                    # in one terminal
node scripts/capture-showcase.mjs           # in another (needs Playwright)
```

To use another AI image tool instead, save its images with the same file names (`hero.jpg`, `hero-2.jpg`, `about.jpg`, `01.jpg`–`06.jpg`) in `public/demo/<category>/`. Example prompts:

| Category    | Prompt idea                                                                                              |
| ----------- | -------------------------------------------------------------------------------------------------------- |
| Restaurant  | "Editorial food photography of Nigerian jollof rice with grilled chicken and plantain, warm natural light, no text" |
| Fashion     | "Studio fashion photograph of a woman in a hand-dyed indigo adire dress, neutral backdrop, soft light"   |
| Salon       | "Calm modern hair salon interior with arched mirror and plants, morning light"                           |
| Shortlet    | "Bright serviced apartment bedroom in Lagos, linen bedding, large window, architectural photography"     |
| School      | "Bright primary school classroom with books and colourful learning materials, no children's faces"      |
| Real estate | "Modern terrace houses in a gated estate at golden hour, architectural photography"                     |
| Logistics   | "Neatly stacked delivery parcels in a clean warehouse, dispatch motorbike, daylight"                     |
| Cleaning    | "Spotless modern kitchen with cleaning supplies on the counter, bright clean light"                      |
| Events      | "Elegant wedding reception table setting with gold accents and flowers, warm evening light"              |
| Church      | "Peaceful church sanctuary with tall windows and warm light across wooden pews"                          |

For client websites, always use the client's own photos or images they have rights to.
