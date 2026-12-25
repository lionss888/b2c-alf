import { describe, expect, it } from "vitest";
import { findNodesUsingVariable } from "../../src/core/findUsages";

describe("findNodesUsingVariable", () => {
  it("finds nested matches within depth", () => {
    const result = findNodesUsingVariable(
      [
        {
          id: "root",
          name: "Root",
          children: [
            {
              id: "child",
              name: "Child",
              fills: [{ boundVariables: { color: { id: "v-x" } } }],
            },
          ],
        },
      ],
      "v-x",
      { maxDepth: 8, maxNodes: 100 }
    );
    expect(result.nodeIds).toEqual(["child"]);
    expect(result.truncated).toBe(false);
  });

  it("respects maxDepth", () => {
    const result = findNodesUsingVariable(
      [
        {
          id: "root",
          name: "Root",
          children: [
            {
              id: "mid",
              name: "Mid",
              children: [
                {
                  id: "deep",
                  name: "Deep",
                  fills: [{ boundVariables: { color: { id: "v-x" } } }],
                },
              ],
            },
          ],
        },
      ],
      "v-x",
      { maxDepth: 1, maxNodes: 100 }
    );
    expect(result.nodeIds).toEqual([]);
  });

  it("sets truncated when maxNodes exceeded", () => {
    const many = Array.from({ length: 5 }, (_, i) => ({
      id: `n${i}`,
      name: `N${i}`,
    }));
    const result = findNodesUsingVariable(many, "v-none", {
      maxDepth: 2,
      maxNodes: 2,
    });
    expect(result.truncated).toBe(true);
    expect(result.scanned).toBeGreaterThan(2);
  });
});
