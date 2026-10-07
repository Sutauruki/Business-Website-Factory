# Quickstart — a client website in about 15 minutes

This guide takes you from download to a deployed client website. It assumes Node.js 20.9+ and pnpm are installed (see [README → Requirements](./README.md#1-requirements)).

Before you start, collect your client's content with **[CLIENT-CONTENT-CHECKLIST.md](./CLIENT-CONTENT-CHECKLIST.md)**.

---

### Step 1 — Install (2 minutes)

```bash
cd business-website-factory
pnpm install
cp .env.example .env.local
pnpm dev
```

Open http://localhost:3000 and click through the demos. Note which **business example** is closest to your client and which **template** they like.

### Step 2 — Switch to client mode (30 seconds)

Open `config/site.ts`:

```ts
demoMode: false,
template: "modern", // or "editorial", "minimal", "bold", "luxury", "worship"
```

Refresh the browser — you now see the starter client website.

### Step 3 — Enter the business details (5 minutes)

Open `config/business.ts` and fill in the name, category, tagline, description, phone, WhatsApp number, email, address, social links and opening hours.

> **Shortcut:** the closest demo in `data/demos/` (e.g. `data/demos/salon.ts`) already contains realistic content for that type of business. Copy its `business` block into `config/business.ts` and its `content` block into `config/content.ts`, then edit the details. Demo files use two small helpers — replace `DEMO_PHONE` with the real number, and `img("salon", "hero", "Alt text")` with `{ src: "/images/hero.jpg", alt: "Alt text" }` as you add your client's photos.

### Step 4 — Write the page content (5 minutes)

Open `config/content.ts`. Replace the placeholder text in each block — hero, about, services, testimonials, FAQ, contact. Delete any block your client doesn't need; that section disappears.

Tip: wrap a word in `*asterisks*` in a title to emphasise it, e.g. `"Fresh food, *made with love*"`.

### Step 5 — Add images (2 minutes)

Copy your client's photos into `public/images/` and update the `src` paths in `config/content.ts`. Name files simply: `hero.jpg`, `about.jpg`, `service-1.jpg`…

### Step 6 — Brand colours (1 minute)

Open `config/theme.ts` and set `primary` (main brand colour) and `accent`. Keep the other colours unless the brand needs a dark or unusual background.

### Step 7 — SEO (1 minute)

Open `config/seo.ts` and write the `titleTemplate`, `description` and `keywords`. Replace `public/favicon.svg`.

### Step 8 — Check and deploy

```bash
pnpm check
```

If it passes, deploy — the fastest route is Vercel:

1. Push the project to a GitHub repository.
2. On vercel.com → **Add New Project** → import the repository.
3. Add the environment variable `NEXT_PUBLIC_SITE_URL` = the client's domain.
4. Click **Deploy**, then connect the client's domain.

Full instructions for Vercel, Netlify and other hosts: [DEPLOYMENT.md](./DEPLOYMENT.md).

---

**Next:** [CUSTOMIZATION.md](./CUSTOMIZATION.md) covers fonts, custom section order, inner pages, contact forms, newsletters, maps and adding your own sections.
