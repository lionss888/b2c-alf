import { describe, expect, it } from "vitest";
import { parseCssColor, rgbaToCss } from "../../src/converter/color";

describe("rgbaToCss", () => {
  it("converts opaque color to hex", () => {
    expect(rgbaToCss({ r: 1, g: 0, b: 0, a: 1 })).toBe("#ff0000");
  });

  it("uses rgba when alpha < 1", () => {
    expect(rgbaToCss({ r: 0, g: 0, b: 0, a: 0.5 })).toBe("rgba(0, 0, 0, 0.5)");
  });

  it("respects rgba preference", () => {
    expect(rgbaToCss({ r: 1, g: 1, b: 1, a: 1 }, "rgba")).toBe(
      "rgba(255, 255, 255, 1)"
    );
  });
});

describe("parseCssColor", () => {
  it("parses hex", () => {
    expect(parseCssColor("#00ff00")).toEqual({
      r: 0,
      g: 1,
      b: 0,
      a: 1,
    });
  });

  it("parses rgba", () => {
    expect(parseCssColor("rgba(255, 0, 0, 0.25)")).toEqual({
      r: 1,
      g: 0,
      b: 0,
      a: 0.25,
    });
  });
});
