import { describe, expect, it } from "vitest";
import { diffTokenTrees, normalizeIncomingTree } from "../../src/import/diff";
import type { TokenTree } from "../../src/types/domain";

const current: TokenTree = {
  color: {
    primary: {
      $type: "color",
      $value: "#0000ff",
    },
  },
};

describe("diffTokenTrees", () => {
  it("detects create", () => {
    const incoming: TokenTree = {
      color: {
        primary: { $type: "color", $value: "#0000ff" },
        secondary: { $type: "color", $value: "#00ff00" },
      },
    };
    const report = diffTokenTrees(current, incoming);
    expect(report.counts.create).toBe(1);
    expect(report.items.find((i) => i.path === "color/secondary")?.status).toBe(
      "create"
    );
  });

  it("detects update", () => {
    const incoming: TokenTree = {
      color: {
        primary: { $type: "color", $value: "#ff0000" },
      },
    };
    const report = diffTokenTrees(current, incoming);
    expect(report.counts.update).toBe(1);
  });

  it("detects unchanged", () => {
    const report = diffTokenTrees(current, current);
    expect(report.counts.unchanged).toBe(1);
  });

  it("detects type conflict", () => {
    const incoming: TokenTree = {
      color: {
        primary: { $type: "string", $value: "blue" },
      },
    };
    const report = diffTokenTrees(current, incoming);
    expect(report.counts.conflict).toBe(1);
  });

  it("detects broken alias", () => {
    const incoming: TokenTree = {
      color: {
        link: {
          $type: "string",
          $value: "{alias:VariableID:missing}",
        },
      },
    };
    const report = diffTokenTrees({}, incoming);
    expect(report.counts["broken-alias"]).toBe(1);
  });
});

describe("normalizeIncomingTree", () => {
  it("merges Tokens Studio sets", () => {
    const raw = {
      $themes: [],
      "Core/Light": {
        color: { primary: { $type: "color", $value: "#fff" } },
      },
    };
    const tree = normalizeIncomingTree(raw);
    expect((tree as TokenTree).color).toBeTruthy();
  });
});
