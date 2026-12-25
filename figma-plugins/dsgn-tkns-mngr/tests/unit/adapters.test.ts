import { describe, expect, it } from "vitest";
import { exportFormats } from "../../src/export/adapters";
import { sampleGraph } from "../fixtures/sample-graph";
import type { FormatId } from "../../src/types/domain";

const ALL: FormatId[] = [
  "dtcg",
  "tokens-studio",
  "style-dictionary",
  "css-vars",
  "tailwind-v3",
  "tailwind-v4",
  "scss-map",
];

describe("exportFormats golden", () => {
  it("emits at least one file per format", () => {
    for (const format of ALL) {
      const files = exportFormats(sampleGraph, {
        formats: [format],
        packing: "single",
        descriptionFormat: "dtcg",
      });
      expect(files.length).toBeGreaterThan(0);
      expect(files[0].content.length).toBeGreaterThan(0);
    }
  });

  it("dtcg contains nested token paths", () => {
    const [file] = exportFormats(sampleGraph, {
      formats: ["dtcg"],
      packing: "single",
      descriptionFormat: "dtcg",
    });
    const json = JSON.parse(file.content);
    expect(json.Tokens.Default.primitive.color["blue-500"].$type).toBe("color");
    expect(json.Tokens.Default.primitive.space.md.$value).toBe("16px");
  });

  it("css-vars emits custom properties", () => {
    const [file] = exportFormats(sampleGraph, {
      formats: ["css-vars"],
      packing: "single",
      descriptionFormat: "dtcg",
    });
    expect(file.content).toContain(":root");
    expect(file.content).toContain("--primitive-color-blue-500");
  });

  it("tailwind-v4 emits @theme block", () => {
    const [file] = exportFormats(sampleGraph, {
      formats: ["tailwind-v4"],
      packing: "single",
      descriptionFormat: "dtcg",
    });
    expect(file.content).toContain("@theme");
  });

  it("tailwind-v3 emits theme.extend", () => {
    const [file] = exportFormats(sampleGraph, {
      formats: ["tailwind-v3"],
      packing: "single",
      descriptionFormat: "dtcg",
    });
    expect(file.content).toContain("theme");
    expect(file.content).toContain("extend");
  });

  it("scss-map emits $tokens map", () => {
    const [file] = exportFormats(sampleGraph, {
      formats: ["scss-map"],
      packing: "single",
      descriptionFormat: "dtcg",
    });
    expect(file.content).toContain("$tokens:");
  });

  it("style-dictionary emits tokens + config", () => {
    const files = exportFormats(sampleGraph, {
      formats: ["style-dictionary"],
      packing: "single",
      descriptionFormat: "dtcg",
    });
    expect(files.map((f) => f.name)).toEqual(
      expect.arrayContaining([
        expect.stringMatching(/\.sd\.tokens\.json$/),
        "config.json",
      ])
    );
  });
});
