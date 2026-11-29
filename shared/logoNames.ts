// Canonical list of selectable brand-logo names ("alt" text) offered across the
// store's customizers (phone case model + logo, apparel color + logo, etc.).
//
// This is the SERVER-side allowlist used to validate a customer's logo choice at
// checkout. It must stay in sync with the logo `alt` strings in
// client/src/lib/logoCatalog.ts (the client source of truth that also pairs each
// logo with its image). When you add or rename a logo there, update this list
// too — otherwise checkout will reject the new logo on customized products.
import { FOUNDERS_THREE_DESIGNS } from "./foundersThree";

export const LOGO_ALTS: string[] = [
  // Canvas Collection
  "Gold 3D Emblem",
  "Gold & White Emblem",
  "Classic Black & White",
  "Inverted Black & White",
  "Red & Black Strike",
  "Royal Blue Emblem",
  "Sky Blue Emblem",
  "Neon Pink Emblem",
  "Slate Grey Emblem",
  "Forest Green Emblem",
  "Deep Purple Emblem",
  "Black & Gold Emblem",
  "Orange Emblem",
  "Brown & Gold Emblem",
  "Teal Emblem",
  "Lime Green Emblem",
  "10 Core Principles Medallion",
  "Khomplete Khemistri Apparel & Accessories Eagle",
  "Golden Eagle Circular Emblem",
  "Khomplete Khemistri Elements Golden Shield",
  "Khomplete Khemistri Apparel Silver & Pink Feminine Medallion",
  // Badge of Honor
  "Blue & Gold Values Crest - Friendship, Trust, Harmony",
  "Khomplete Khemistri Apparel Leather Swords Crest",
  "Royal Blue & Gold Crest",
  "Khomplete Khemistri Apparel Crest - Unity, Strength, Brotherhood, Entrepreneurship, Harmony",
  "Classic Gold Crest",
  "Silver Elite Crest",
  "Cyan & Gold Crest",
  "Monochrome Crest",
  "Brown & Gold Ornate Crest",
  "Purple Ornate Crest",
  "Navy & Silver Crest",
  "Navy & Gold Crest",
  "Purple with Swords",
  "Green with Swords",
  "Red & Gold with Swords",
  "Crossed Swords with Khomplete Khemistri",
  "KKA Crossed Swords Logo",
  "Khomplete Khemistri Apparel Gold Crest",
  "KKMG LLC Eagle Shield of Honor",
  "Khomplete Khemistri Apparel Silver & Blue Values Eagle Shield",
  "Apparel Eagle Crest - Maroon & Gold",
  "Khomplete Khemistri Apparel & Accessories Eagle Crest - Black & White Est. 2020",
  "Khomplete Khemistri Apparel & Accessories Eagle Crest - Navy & Gold Est. 2020",
  "Khomplete Khemistri Apparel & Accessories Eagle Crest - Purple & Gold",
  "Khomplete Khemistri Apparel & Accessories Eagle Crest - Brown & Gold",
  "Khomplete Khemistri Apparel & Accessories Eagle Crest - Red & Gold",
  "Khomplete Khemistri Apparel & Accessories Eagle Crest - Burgundy & Gold",
  "Khomplete Khemistri Apparel & Accessories Eagle Crest - Silver & Gold",
  "Khomplete Khemistri Apparel & Accessories Eagle Crest - All Gold",
  "The Consolidatus Empire LLC Standalone Crest - Est. 2020",
  "Khomplete Khemistri Elements Shield - Royal Blue & Silver",
  "Khomplete Khemistri Elements Shield - Black & Silver",
  // Badge of Honor — Female Logos (pearl-crown griffin crests)
  "Khomplete Khemistri Apparel Feminine Eagle Crest - Electric Blue & Silver Est. 2020",
  "Khomplete Khemistri Apparel & Accessories Pearl Griffin Crest - Blue Denim",
  "Khomplete Khemistri Apparel & Accessories Pearl Griffin Crest - Grey",
  "Khomplete Khemistri Apparel & Accessories Pearl Griffin Crest - Tie-Dye",
  "Khomplete Khemistri Apparel & Accessories Pearl Griffin Crest - Cotton Candy",
  "Khomplete Khemistri Apparel & Accessories Pearl Griffin Crest - Purple",
  "Khomplete Khemistri Apparel & Accessories Pearl Griffin Crest - Navy",
  "Khomplete Khemistri Apparel & Accessories Pearl Griffin Crest - Red & Gold",
  "Khomplete Khemistri Apparel Feminine Ornate Eagle Crest - Ed Hardy Style Est. 2020",
  "Khomplete Khemistri Apparel Feminine Crowned Eagle Crest - Hot Pink Est. 2020",
  "Khomplete Khemistri Apparel Feminine Crowned Eagle Crest - Purple Est. 2020",
  // Founders Three Collection (legacy founders / trident + new TCE emblems)
  "The Founders Crest I - Navy & Silver Est. 2020",
  "The Founders Crest I - Charcoal & Purple Est. 2020",
  "The Founders Crest I - Gold & Brown Est. 2020",
  "The Founders Crest II - Royal Blue & Gold Est. 2020",
  "Masterpiece Trident Three Crest - D. Taylor, C. Oliver, J. Young Jr.",
  "Founders' Trident Three Crest - D. Taylor, C. Oliver, J. Young Jr.",
  ...FOUNDERS_THREE_DESIGNS.map((design) => design.alt),
  // Shield of Honor
  "The Golden Eagle Shield",
  "Navy & Gold Eagle Shield",
  "Silver & Gold Eagle Shield",
  "Black & Gold Eagle Shield",
  "Maroon & Gold Eagle Shield",
  "Navy & Silver Eagle Shield",
  "Brown & Gold Eagle Shield",
  "Purple & Gold Eagle Shield",
  "White & Gold Eagle Shield",
  "KK Shield with Swords",
  "KKA Shield with Eagle - Khomplete Khemistri Apparel Royal Blue & Silver",
  // Compass Collection
  "Khomplete Khemistri Apparel Compass",
  "KKMG LLC Compass",
  "KKMG LLC Compass II",
  "Khomplete Khemistri Apparel Sunburst Emblem",
  // Canvas Collection (Pride)
  "Khomplete Khemistri Apparel Pride Rainbow Crest",
];

export const LOGO_ALT_SET: Set<string> = new Set(LOGO_ALTS);
