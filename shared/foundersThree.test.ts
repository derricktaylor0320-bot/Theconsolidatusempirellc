import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  FOUNDERS_THREE_DESIGNS,
  FOUNDERS_THREE_LEGACY_IDS,
  FOUNDERS_THREE_SECTION,
} from "./foundersThree";

describe("foundersThree", () => {
  it("uses a dedicated section name", () => {
    assert.equal(FOUNDERS_THREE_SECTION, "Founders Three Collection");
  });

  it("registers eleven new designs as IDs 600–610", () => {
    assert.equal(FOUNDERS_THREE_DESIGNS.length, 11);
    const ids = FOUNDERS_THREE_DESIGNS.map((d) => d.id);
    assert.deepEqual(ids, [
      "600",
      "601",
      "602",
      "603",
      "604",
      "605",
      "606",
      "607",
      "608",
      "609",
      "610",
    ]);
  });

  it("keeps unique alts and asset files", () => {
    const alts = FOUNDERS_THREE_DESIGNS.map((d) => d.alt);
    const files = FOUNDERS_THREE_DESIGNS.map((d) => d.assetFile);
    assert.equal(new Set(alts).size, alts.length);
    assert.equal(new Set(files).size, files.length);
  });

  it("lists legacy founders / trident IDs that move into the section", () => {
    assert.deepEqual([...FOUNDERS_THREE_LEGACY_IDS], [
      "142",
      "143",
      "144",
      "145",
      "216",
      "222",
    ]);
  });
});
