/**
 * Demo registry — the example businesses shown on the showcase.
 *
 * Want to start a client site from one of these? Copy the blocks from the
 * demo file into the matching files in /config (business → config/business.ts,
 * content → config/content.ts, theme → config/theme.ts, etc.).
 */
import type { DemoPreset } from "@/lib/types";
import { boutiqueDemo } from "./boutique";
import { carDetailingDemo } from "./carDetailing";
import { churchDemo } from "./church";
import { cleaningDemo } from "./cleaning";
import { eventsDemo } from "./events";
import { fashionDemo } from "./fashion";
import { hotelDemo } from "./hotel";
import { logisticsDemo } from "./logistics";
import { realEstateDemo } from "./realEstate";
import { restaurantDemo } from "./restaurant";
import { salonDemo } from "./salon";
import { schoolDemo } from "./school";
import { shortletDemo } from "./shortlet";

export const demoList: DemoPreset[] = [
  restaurantDemo,
  fashionDemo,
  salonDemo,
  shortletDemo,
  schoolDemo,
  realEstateDemo,
  logisticsDemo,
  cleaningDemo,
  eventsDemo,
  churchDemo,
  carDetailingDemo,
  hotelDemo,
  boutiqueDemo,
];

export const demos: Record<string, DemoPreset> = Object.fromEntries(demoList.map((demo) => [demo.slug, demo]));
