import { describe, expect, it } from "vitest";
import {
  filterAndSortTokens,
  filterTokens,
  matchToken,
  sortTokens,
  type QueryToken,
} from "../../src/core/tokenQuery";

const tokens: QueryToken[] = [
  {
    id: "1",
    name: "primitive/color/blue-500",
    path: ["primitive", "color", "blue-500"],
    description: "Brand blue",
    resolvedType: "COLOR",
    layer: "primitive",
    collectionId: "c1",
    collectionName: "Core",
  },
  {
    id: "2",
    name: "semantic/bg/primary",
    path: ["semantic", "bg", "primary"],
    description: "",
    resolvedType: "COLOR",
    layer: "semantic",
    collectionId: "c1",
    collectionName: "Core",
  },
  {
    id: "3",
    name: "space/md",
    path: ["space", "md"],
    description: "Medium gap",
    resolvedType: "FLOAT",
    layer: "untagged",
    collectionId: "c2",
    collectionName: "Layout",
  },
];

describe("matchToken", () => {
  it("matches name", () => {
    expect(matchToken(tokens[0], "blue")).toBe(true);
  });

  it("matches path segment", () => {
    expect(matchToken(tokens[1], "bg")).toBe(true);
  });

  it("matches description", () => {
    expect(matchToken(tokens[0], "brand")).toBe(true);
  });

  it("empty query matches all", () => {
    expect(matchToken(tokens[2], "  ")).toBe(true);
  });
});

describe("filterTokens", () => {
  it("combines query and type", () => {
    const out = filterTokens(tokens, { query: "primary", resolvedType: "COLOR" });
    expect(out.map((t) => t.id)).toEqual(["2"]);
  });

  it("filters by layer and collection", () => {
    const out = filterTokens(tokens, {
      layer: "untagged",
      collectionId: "c2",
    });
    expect(out).toHaveLength(1);
    expect(out[0].id).toBe("3");
  });
});

describe("sortTokens", () => {
  it("sorts name asc/desc", () => {
    const asc = sortTokens(tokens, "name-asc");
    expect(asc[0].name < asc[1].name).toBe(true);
    const desc = sortTokens(tokens, "name-desc");
    expect(desc[0].name > desc[1].name).toBe(true);
  });

  it("sorts by layer order", () => {
    const out = sortTokens(tokens, "layer");
    expect(out.map((t) => t.layer)).toEqual([
      "primitive",
      "semantic",
      "untagged",
    ]);
  });
});

describe("filterAndSortTokens", () => {
  it("filters then sorts", () => {
    const out = filterAndSortTokens(tokens, {
      resolvedType: "COLOR",
      sort: "name-desc",
    });
    expect(out).toHaveLength(2);
    expect(out[0].id).toBe("2");
  });
});
