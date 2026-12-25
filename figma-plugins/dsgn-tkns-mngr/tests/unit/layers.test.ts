import { describe, expect, it } from "vitest";
import { inferLayerTag, validateAliasLayers } from "../../src/core/layers";

describe("inferLayerTag", () => {
  it("reads primitive prefix", () => {
    expect(inferLayerTag(["primitive", "blue", "500"])).toBe("primitive");
  });

  it("reads semantic prefix", () => {
    expect(inferLayerTag(["semantic", "bg", "primary"])).toBe("semantic");
  });

  it("honors explicit tag", () => {
    expect(inferLayerTag(["color", "x"], "component")).toBe("component");
  });

  it("returns untagged by default", () => {
    expect(inferLayerTag(["color", "primary"])).toBe("untagged");
  });
});

describe("validateAliasLayers", () => {
  it("warns when primitive aliases semantic", () => {
    expect(validateAliasLayers("primitive", "semantic")).toMatch(/Primitive/);
  });

  it("allows semantic → primitive", () => {
    expect(validateAliasLayers("semantic", "primitive")).toBeNull();
  });

  it("soft-warns component → primitive", () => {
    expect(validateAliasLayers("component", "primitive")).toMatch(/Prefer/);
  });

  it("skips untagged", () => {
    expect(validateAliasLayers("untagged", "semantic")).toBeNull();
  });
});
