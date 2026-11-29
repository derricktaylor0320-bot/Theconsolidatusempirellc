/** Logo picker / Canvas section for founders crests and number-three emblems. */
export const FOUNDERS_THREE_SECTION = "Founders Three Collection";

export type FoundersThreeLogoId =
  | "600"
  | "601"
  | "602"
  | "603"
  | "604"
  | "605"
  | "606"
  | "607"
  | "608"
  | "609"
  | "610";

export interface FoundersThreeDesign {
  id: FoundersThreeLogoId;
  name: string;
  assetFile: string;
  alt: string;
}

/**
 * New TCE founders / number-three emblems (IDs 600–610).
 * Existing founders crests (#142–#145, #216, #222) keep their IDs and now
 * live in the same section via logoCatalog section assignment.
 */
export const FOUNDERS_THREE_DESIGNS: FoundersThreeDesign[] = [
  {
    id: "600",
    name: "Triple Eagle Silver & Red",
    assetFile: "logo_tce_triple_eagle_silver_red.png",
    alt: "The Consolidatus Empire LLC Triple Eagle Crest - Silver & Red",
  },
  {
    id: "601",
    name: "Triple Eagle Gold & Red",
    assetFile: "logo_tce_triple_eagle_gold_red.png",
    alt: "The Consolidatus Empire LLC Triple Eagle Crest - Gold & Red",
  },
  {
    id: "602",
    name: "Triple Eagle Silver & Orange",
    assetFile: "logo_tce_triple_eagle_silver_orange.jpg",
    alt: "The Consolidatus Empire LLC Triple Eagle Crest - Silver & Orange",
  },
  {
    id: "603",
    name: "Triple Eagle Natural Gold",
    assetFile: "logo_tce_triple_eagle_natural_gold.png",
    alt: "The Consolidatus Empire LLC Triple Eagle Crest - Natural Gold",
  },
  {
    id: "604",
    name: "Triple Eagle Gold & Blue",
    assetFile: "logo_tce_triple_eagle_gold_blue.png",
    alt: "The Consolidatus Empire LLC Triple Eagle Crest - Gold & Blue",
  },
  {
    id: "605",
    name: "Triple Eagle Chrome",
    assetFile: "logo_tce_triple_eagle_chrome.png",
    alt: "The Consolidatus Empire LLC Triple Eagle Crest - Chrome",
  },
  {
    id: "606",
    name: "Triple Eagle Purple & Silver",
    assetFile: "logo_tce_triple_eagle_purple_silver.jpg",
    alt: "The Consolidatus Empire LLC Triple Eagle Crest - Purple & Silver",
  },
  {
    id: "607",
    name: "Diamond Monogram Gold",
    assetFile: "logo_tce_diamond_monogram_gold.jpg",
    alt: "The Consolidatus Empire LLC Diamond Monogram Crest - Gold",
  },
  {
    id: "608",
    name: "TCE Cube Eagle Chrome",
    assetFile: "logo_tce_cube_eagle_chrome.jpg",
    alt: "The Consolidatus Empire LLC Cube Eagle Emblem - Chrome TCE",
  },
  {
    id: "609",
    name: "Founders Three Cube Chrome",
    assetFile: "logo_founders_three_cube_chrome.jpg",
    alt: "The Consolidatus Empire LLC Founders Three Cube Emblem - Chrome 3CE",
  },
  {
    id: "610",
    name: "TCE Cube Eagle Gold",
    assetFile: "logo_tce_cube_eagle_gold.jpg",
    alt: "The Consolidatus Empire LLC Cube Eagle Emblem - Gold TCE",
  },
];

/** Prior founders / trident-three logos that now belong in this section. */
export const FOUNDERS_THREE_LEGACY_IDS = [
  "142",
  "143",
  "144",
  "145",
  "216",
  "222",
] as const;
