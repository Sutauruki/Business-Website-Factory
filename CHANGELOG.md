# Changelog

All notable changes to Business Website Factory are documented here. This project uses [semantic versioning](https://semver.org/).

## [Unreleased]

### Added

- **Modern versions**: **Bento** (white rounded tiles on a grey canvas, floating pill menu, bento-grid hero and feature tiles; Geist) and **Studio** (dark with a brand-colour glow, centred launch hero, gradient emphasis, glowing photo frame; Space Grotesk). `/demo/<business>/modern-bento`, `/demo/<business>/modern-studio`.
- **Editorial versions**: **Gazette** (broadsheet front page with double rules, drop-cap lead, "in this issue" column and newspaper-column services; Playfair Display) and **Folio** (fashion-magazine cover with a giant Bodoni masthead, cover lines, numbered features and a lookbook product grid; Bodoni Moda). `/demo/<business>/editorial-gazette`, `/demo/<business>/editorial-folio`.
- Bodoni Moda and Space Grotesk fonts.

- **Template versions** (`templateVersion` in `config/site.ts`): alternative looks for a template with their own header, hero, footer, palette, fonts and buttons. Luxury now has **Classic**, **Noir** (black monochrome, Unbounded), **Heritage** (ivory and bronze with ornaments, Marcellus) and **Atelier** (charcoal product spotlight, Outfit). Demo URLs: `/demo/<business>/luxury-noir`; the demo bar has a **Version** menu.
- **Order flow** (`config/commerce.ts`): keep WhatsApp-first ordering or switch to a **Paystack checkout** — bag, details form, Paystack payment, `/api/orders` server verification against config prices and order emails to the business and customer via Resend. The demo bar's **Order flow** menu previews either flow on any demo with a simulated payment and the emails that would be sent.
- Three new business examples with photographic images: **Car Detailing** (Luxury · Noir), **Hotel** (Luxury · Heritage) and **Watches & Fragrance** (Luxury · Atelier, checkout flow).
- Unbounded and Marcellus fonts.

- **Worship template** (`template: "worship"`): split navigation around a centred wordmark (with a cross for churches), a centred hero with a handwritten eyebrow and a spinning call-to-action badge, paper-grain and chalkboard textures, ministry cards with meeting day and time, a pastors spotlight, donation cards, contact cards with icon circles and a footer led by a contact strip. Now the recommended template for the Church demo.
- **Videos section** (`content.videos`): sermons, livestreams or tutorials linking to YouTube, with an optional channel button. Works in every template.
- **Quote section** (`content.quote`): a large scripture verse, motto or standout quote, optionally over a photo. Works in every template.
- Optional `day` and `time` on services (shown as a schedule by Worship) and an optional `image` on testimonials.
- Montserrat font and the `play` and `cross` icons.
- `pnpm demo:photos`: generates photographic demo images for free with pollinations.ai (Z-Image Turbo, Apache-2.0; fal.ai optional via `--provider fal`) from per-slot prompts (`scripts/demo-photo-prompts.json`), cropped to each template's exact sizes and recorded in a lock file so re-runs only fill gaps.
- `scripts/capture-showcase.mjs`: regenerates the showcase's desktop and phone previews from the live demos.
- Home-screen icon (`/apple-icon`), generated from the business name and brand colour, and a web app manifest.

### Changed

- The Church demo has new content built around the Worship template (ministries with schedules, sermons, scripture banner, giving tiers) and photo prompts to match; run `pnpm demo:photos church` to generate its photos.
- Hero images use Next.js 16's `preload` with high fetch priority (replacing the deprecated `priority` prop).

### Fixed

- The showcase's Minimal preview linked to a missing demo (`real-estate` instead of `realEstate`).
- Cleaning, Events and Church now have photographic demo images (the earlier run stopped at the pollinations.ai limit).

- Emphasised words in the Modern newsletter title were invisible (brand colour on a brand-colour box).
- `pnpm typecheck` (and `pnpm check`) failed on a fresh checkout because Next's route types had not been generated yet.
- Showcase demo cards next to a wide card no longer show an empty gap above their template links.

## [1.2.0] — 2026-10-06

### Added

- Per-template surface palettes (`theme.surfaces`): Modern white with brand-tinted panels, Editorial warm paper, Minimal pure white, Bold accent-tinted, Luxury dark — built around the brand colours so every template feels distinct.
- Per-template photo treatments (`theme.imageStyle`): monochrome Minimal, warm Editorial, moody Luxury, punchy Bold.
- Active page highlighting in every template's navigation (`aria-current`).
- Brand-tinted hero backdrop for the Modern template.

## [1.1.0] — 2026-10-06

### Added

- Redesigned product showcase: dark hero with device mockups, interactive template explorer (keyboard accessible), bento feature grid, step-by-step guide, FAQ and optional store buttons (`PURCHASE_LINKS` in `components/demo/showcase.tsx`).
- Desktop and mobile preview images for every template in `public/showcase/`.
- CSS-only motion system: hero entrance, scroll-revealed sections and a header that gains a shadow on scroll. No JavaScript, and fully disabled for visitors who prefer reduced motion.
- Scrolling highlights ticker under the Bold template hero.

### Fixed

- Emphasised words in the Modern newsletter title were invisible (brand colour on a brand-colour box).
- Mobile menu now locks page scrolling while open.

## [1.0.0] — 2026-10-06

First public release.

### Added

- Configuration system in `/config`: site settings, business details, content, theme, navigation and pages, sections and SEO — fully typed with inline documentation.
- Five templates: **Modern Business**, **Editorial**, **Minimal**, **Bold** and **Luxury**, each with its own header, hero, footer, buttons, typography and section layouts.
- Fifteen configurable sections: About, Services, Features, Products, Pricing, Gallery, Testimonials, Statistics, Team, FAQ, Blog/news, Location/map, Contact, Newsletter and CTA banner.
- Announcement bar, accessible mobile menu, breadcrumbs, social links, opening hours and floating WhatsApp button.
- Optional inner pages (`/about`, `/services`, `/gallery`, `/contact`) that can be switched off for one-page sites.
- WhatsApp link builder that accepts local and international number formats, with per-button messages.
- Contact form that works without a backend (WhatsApp or email), or posts to any form endpoint.
- SEO: metadata, canonical URLs, Open Graph, X/Twitter cards, favicon, `robots.txt`, `sitemap.xml`, LocalBusiness, FAQ and breadcrumb structured data.
- Ten demo business examples × five templates (50 demo websites, 250 pages) with a demo switcher and product showcase.
- Original demo artwork and the script that generates it.
- Documentation: README, QUICKSTART, CUSTOMIZATION, DEPLOYMENT, FAQ, CLIENT-CONTENT-CHECKLIST and LICENSE.

### Built with

Next.js 16, React 19, TypeScript 5.9 and Tailwind CSS 4.
