import { describe, expect, it } from "vitest";
import { formatFloatValue, inferTokenType } from "../../src/converter/infer";

describe("inferTokenType", () => {
  it("maps COLOR to color", () => {
    expect(inferTokenType("bg", "COLOR", [])).toBe("color");
  });

  it("detects dimension from scopes", () => {
    expect(inferTokenType("space", "FLOAT", ["GAP"])).toBe("dimension");
  });

  it("detects opacity from name", () => {
    expect(inferTokenType("overlay/opacity", "FLOAT", [])).toBe("opacity");
  });

  it("detects fontFamily from scope", () => {
    expect(inferTokenType("body", "STRING", ["FONT_FAMILY"])).toBe(
      "fontFamily"
    );
  });
});

describe("formatFloatValue", () => {
  it("appends px for dimension", () => {
    expect(formatFloatValue(8, "dimension", "px")).toBe("8px");
  });

  it("keeps raw for dimension when requested", () => {
    expect(formatFloatValue(8, "dimension", "raw")).toBe(8);
  });
});
