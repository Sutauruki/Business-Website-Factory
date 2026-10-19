<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Business Website Factory — guide for coding agents

A configuration-driven Next.js 16 / React 19 / Tailwind 4 system that turns one typed config into a small-business website. One codebase ships 6 templates (Modern and Editorial in 3 versions each, Luxury in 4), 13 demo businesses and 17 sections. Buyers customise sites by editing config, so **every change you make should keep the site configurable rather than hard-coding one client's look or content.**

Human docs: `README.md` (overview), `CUSTOMIZATION.md` (every option), `DEPLOYMENT.md` (hosting, payments). Read the relevant section before changing behaviour they describe, and update them when you change it.

## How a page is built

```
config/*.ts  or  data/demos/<slug>.ts      SiteConfig (lib/types.ts) — content, theme, sections, nav, seo, commerce
        │
lib/resolve-site.ts  resolveSite()          → ResolvedSite: + template (with version fonts/radius), version,
        │                                     basePath, homeSections (ordered, empty ones dropped), whatsappNumber
components/site/site-shell.tsx              theme CSS vars, demo bar, <div data-site-root data-flow data-template
        │                                     data-version data-images>, header/footer, WhatsApp float, checkout
components/templates/index.tsx              getTemplateComponents(site) → Header / Hero / Footer for template + version
components/sections/*.tsx                   one component per SectionId; branches on site.template.id and site.version.id
```

- Routes: `/` (showcase in demo mode, else the client site), `/[page]` inner pages, `/demo/<business>/<templateSlug>[/<page>]` where `templateSlug` is `luxury` or `luxury-noir` (`modern-bento`, `editorial-folio`…) (`templateSlug` / `parseTemplateSlug` in `config/templates.ts`). All demo pages are statically generated from `templateVariants × demoList` — keep them static (no `searchParams` or cookies in server components; per-visitor demo state lives in client components, see the order flow).
- `config/site.ts` → `demoMode`, `template`, `templateVersion`. `config/index.ts` assembles `siteConfig`.

## Where to make a change (least invasive first)

1. **Content** — `config/content.ts` (client) or `data/demos/<slug>.ts` (demo). Titles support `*emphasis*`, rendered by `RichTitle`.
2. **Theme** — `config/theme.ts`: brand colours, `fonts`, `radius`, `surfaces: "template" | "brand"`, `imageStyle`. Templates and versions derive their surface palettes from the brand colours in `lib/theme.ts` (`templateColors`, `versionPalettes`).
3. **Sections** — order and visibility in `config/sections.ts`; inner pages in `config/navigation.ts`; which sections each inner page shows in `components/site/inner-page.tsx`.
4. **Template version** — a new look for an existing template (recipe below). Prefer this over a new template when the sections can stay the same.
5. **Section layout** — a branch inside a section component for a template or version.
6. **New template** — only when a whole new set of section layouts is needed (`TemplateId` in `lib/types.ts`, `config/templates.ts`, `components/templates/index.tsx`, and a branch or fallback in every section, `button.tsx`, `wordmark.tsx`, `mobile-nav.tsx`, `announcement-bar.tsx`, `rich-title.tsx`, `section.tsx`).

If a buyer would plausibly want to change something per client, expose it as a typed, documented, optional config field with a sensible default (add the JSDoc in `lib/types.ts` — editors show it as autocomplete help) instead of a constant in a component.

## Styling rules

- Use the theme tokens, never raw hex, in sections and templates: `bg-bg text-fg`, `bg-surface`, `text-muted`, `border-line`, `bg-ink text-ink-fg` (the template's "dark" band), `bg-primary text-primary-fg`, `bg-accent text-accent-fg`, radii `rounded-btn / rounded-card / rounded-media / rounded-chip`, fonts `font-display` / body. Raw colours are acceptable only for overlays on photos and third-party marks (WhatsApp green, Paystack).
- **Never assume `ink` is dark, or that `bg` is light.** In Luxury · Heritage `ink` is a light sand band with brown `ink-fg`; Modern · Studio and the dark Luxury versions have a dark `bg`, so brand-coloured text may need a lift (see the Studio `.text-primary` rule in `globals.css`). Text on a dark *section* uses `text-ink-fg`; text on a *photo* uses explicit white with a gradient overlay.
- `Section` (`components/ui/section.tsx`) gives template spacing, tone (`default | surface | dark | primary`) and `data-reveal`; `SectionHeader` gives the template's heading style. Use them so new sections inherit every template and version automatically.
- Buttons: `CtaButton` for config CTAs, `buttonClass(template, variant, tone, className, version)` for custom links. Per-version button styles live in `versionStyles` in `components/ui/button.tsx`.
- Tailwind conflict trap: `buttonClass` includes `inline-flex`, so `hidden sm:inline-flex` does not hide it — use `max-sm:hidden`.
- Current versions: `modern:bento|studio`, `editorial:gazette|folio`, `luxury:noir|heritage|atelier`. Their files are `components/templates/<template>-<version>.tsx`.
- Version fonts without true italics (Unbounded, Outfit, Marcellus): `styles/globals.css` turns `*emphasis*` and `.italic` upright per `data-version`. Add a rule there when a new version's font lacks italics.
- Image treatments per template/version are CSS filters keyed on `data-template` / `data-version` / `data-images` in `globals.css`.

## Links, WhatsApp and ordering

- Internal links: `sitePath`, `navHref`, `ctaHref`, `resolveHref` (`lib/links.ts`) so the same component works at `/about` and `/demo/x/y/about`. Render with `SmartLink`.
- WhatsApp: `whatsappHref(site, message)`; returns `null` when no number is configured — always provide a fallback (call, then `#contact`).
- Order flow (`config/commerce.ts`, `lib/commerce.ts`): `flow: "whatsapp" | "checkout"`. Any purchasable button must carry `orderAttr(productOrder(item))` or `orderAttr(planOrder(plan))` and render its text through `FlowLabel` (or pass `order` / `payLabel` to `CtaButton`). It stays a working WhatsApp link without JavaScript; `components/commerce/checkout.tsx` intercepts `[data-order]` clicks in the checkout flow, and CSS swaps the labels via `data-flow`.
- Prices are display strings (`"₦8,500"`, `"From ₦45,000"`) parsed by `parsePrice`; no number means WhatsApp only. `app/api/orders/route.ts` recomputes totals from config with `catalog()` and verifies with Paystack — never trust prices sent by the browser, and keep that route disabled in demo mode.

## Recipes

**Add a template version** (e.g. `luxury:aurora`)
1. Add `{ id, name, description, bestFor, fonts?, radius? }` to the template's `versions` in `config/templates.ts`. The first entry is the default.
2. Create `components/templates/<template>-<version>.tsx` exporting Header, Hero and Footer (copy `luxury-noir.tsx`); register them in `versionComponents` in `components/templates/index.tsx`.
3. Optional, each falls back to the template when omitted: palette (`versionPalettes` in `lib/theme.ts`), buttons (`versionStyles`), wordmark (`versionWordmarks` in `components/shared/wordmark.tsx`), heading style (`SectionHeader`), page header (`components/sections/page-header.tsx`), section layouts (`if (t === "luxury" && site.version.id === "…")` placed **before** the template's generic branch — TypeScript narrows `t` after an early `if (t === "editorial") return`, so a version check placed after it won't compile), CSS in `globals.css`.
4. Demo routes, the demo bar's Version menu and `templateVersion` pick it up automatically. Check it with at least two businesses, desktop and mobile.

**Add a business type (demo)**
1. Add the category to `BusinessCategory` (`lib/types.ts`) and a schema.org type in `lib/jsonld.ts`.
2. Create `data/demos/<slug>.ts` (copy a similar one), register it in `data/demos/index.ts`. Set `recommendedTemplate` and optionally `recommendedVersion`.
3. Placeholder content only: fictional names, `DEMO_PHONE`, `.example` emails, prices that read as realistic.
4. Photos: add one prompt per slot (`hero`, `hero-2`, `about`, `01`–`06`) to `scripts/demo-photo-prompts.json` describing what that slot shows in the demo, then `pnpm demo:photos <slug>` (needs `POLLINATIONS_KEY`; writes `public/demo/<slug>/` and the lock file). Review a contact sheet before committing. Reuse another category's photos only when the subject truly matches.

**Add a section field or a new section** — type in `lib/types.ts`, content check in `sectionHasContent` (`lib/resolve-site.ts`), component in `components/sections/`, registry in `components/sections/index.tsx`, a position in every template's `defaultOrder`, and docs in `CUSTOMIZATION.md`.

**Add a font** — register it in `lib/fonts.ts` (`preload: false`) and add its key to `FontKey`.

**Add an icon** — add the name to `IconName` and its path to `components/ui/icon.tsx`.

## Client components and state

- Server components by default; `"use client"` only for leaves that need the browser (mobile nav, template explorer, checkout, flow switch).
- The lint config enforces `react-hooks/set-state-in-effect`: read browser state (storage, URL, window events) with `useSyncExternalStore` and cached snapshots, as in `components/commerce/flow.ts` and the bag store in `checkout.tsx`. Effects may only sync outward (e.g. set `data-flow` on the DOM).
- Wrap every `sessionStorage` / `localStorage` access in try/catch; it can throw in private mode.

## Accessibility and SEO

Semantic landmarks, one `h1` per page, section headings with `id="<section>-title"` (used by `aria-labelledby`), descriptive `alt` text (or `decorative` on `Media`), `sr-only` context on repeated links ("Order <span class="sr-only">Item</span>"), visible focus, native `<dialog>` for overlays. Demo pages are `noindex`; JSON-LD is only emitted for client sites.

## Verify before you finish

```bash
pnpm typecheck && pnpm lint && pnpm build     # or: pnpm check
```

Then look at the result, not just the types:

- `pnpm dev -p 3100` (or `pnpm build && pnpm start`) and screenshot with Playwright using Chromium at `/opt/pw-browsers/chromium` (if available) — desktop 1440px and mobile 390px, every template/version you touched, at least one inner page.
- Pass `reducedMotion: "reduce"` to the browser context: sections use scroll-driven reveal animations and are invisible in full-page screenshots otherwise.
- Watch the browser console for duplicate React keys and hydration errors.
- Make sure the port is free first — an old `next start` can keep serving a stale build. Don't use `pkill -f "next dev"` from a shell whose own command line contains that text; it kills the shell.

## Repository conventions

- Match the surrounding code: short JSDoc headers on files and exported components, comments that explain *why*, `cn()` for class lists, no new dependencies without a strong reason (the project ships with only next/react/react-dom).
- The codebase is not Prettier-formatted; don't reformat whole files.
- Never commit `.env.local` or API keys. Document new environment variables in `.env.example` and `DEPLOYMENT.md`.
- Record user-facing changes in `CHANGELOG.md` under `[Unreleased]`.
