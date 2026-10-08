#!/usr/bin/env node
/**
 * Business Website Factory — showcase screenshot capture.
 *
 * Re-creates the desktop and phone previews in public/showcase/ from the live
 * demo sites, so the product showcase always matches the current templates
 * and demo photos. Run it after changing a template or regenerating images.
 *
 * Usage:
 *   pnpm build && pnpm start          # in one terminal
 *   node scripts/capture-showcase.mjs # in another
 *
 * Options (environment variables):
 *   BASE_URL=http://localhost:3000    site to capture
 *   OUT_DIR=public/showcase           where to write the JPEGs
 *
 * Requires Playwright with Chromium: `pnpm dlx playwright install chromium`
 * once, then `pnpm add -D playwright` (or set PLAYWRIGHT_PATH to an existing
 * install). Not needed to build or deploy the website.
 */
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BASE_URL = (process.env.BASE_URL || "http://localhost:3000").replace(/\/$/, "");
const OUT_DIR = path.resolve(root, process.env.OUT_DIR || "public/showcase");

/** Which demo business each template preview shows. */
const SHOTS = {
  modern: "restaurant",
  editorial: "fashion",
  minimal: "real-estate",
  bold: "logistics",
  luxury: "salon",
  worship: "church",
};

let chromium;
try {
  ({ chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright"));
} catch {
  console.error("Playwright is not installed. Run `pnpm add -D playwright` (or set PLAYWRIGHT_PATH).");
  process.exit(1);
}

const browser = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
);

/**
 * Renders the page at a real device width (1440px desktop, 390px phone) and
 * scales the screenshot to the preview's pixel size.
 */
async function capture(url, file, cssWidth, size) {
  const scale = size.width / cssWidth;
  const viewport = { width: cssWidth, height: Math.round(size.height / scale) };
  // Reduced motion renders the hero in its final state instead of mid-animation.
  const page = await browser.newPage({ viewport, deviceScaleFactor: scale, reducedMotion: "reduce" });
  const res = await page.goto(url, { waitUntil: "networkidle" });
  if (!res || !res.ok()) throw new Error(`${url} returned ${res ? res.status() : "no response"}`);
  // Hide the demo switcher and floating button so the preview looks like a client site.
  await page.addStyleTag({ content: "body > aside, a[aria-label*='WhatsApp'][class*='fixed'] { display: none !important; }" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT_DIR, file), type: "jpeg", quality: 82 });
  await page.close();
  console.log("✓", file);
}

try {
  for (const [template, business] of Object.entries(SHOTS)) {
    const url = `${BASE_URL}/demo/${business}/${template}`;
    await capture(url, `${template}.jpg`, 1440, { width: 1280, height: 800 });
    await capture(url, `${template}-mobile.jpg`, 390, { width: 420, height: 910 });
  }
} finally {
  await browser.close();
}
