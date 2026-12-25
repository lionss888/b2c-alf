import { describe, expect, it } from "vitest";
import {
  extractBindingsFromNode,
  extractBindingsFromNodes,
  uniqueVariableIds,
} from "../../src/core/selection";

describe("extractBindingsFromNode", () => {
  it("reads node-level boundVariables", () => {
    const bindings = extractBindingsFromNode({
      id: "n1",
      name: "Frame",
      boundVariables: {
        opacity: { type: "VARIABLE_ALIAS", id: "v-opacity" },
      },
    });
    expect(bindings).toEqual([
      {
        nodeId: "n1",
        nodeName: "Frame",
        field: "opacity",
        variableId: "v-opacity",
      },
    ]);
  });

  it("reads fill paint color bindings", () => {
    const bindings = extractBindingsFromNode({
      id: "n2",
      name: "Rect",
      fills: [
        {
          type: "SOLID",
          boundVariables: { color: { id: "v-blue" } },
        },
      ],
    });
    expect(bindings[0].field).toBe("fills[0].color");
    expect(bindings[0].variableId).toBe("v-blue");
  });

  it("dedupes identical bindings", () => {
    const bindings = extractBindingsFromNode({
      id: "n3",
      name: "X",
      boundVariables: {
        fills: [{ id: "v1" }, { id: "v1" }],
      },
    });
    expect(bindings).toHaveLength(1);
  });
});

describe("extractBindingsFromNodes / uniqueVariableIds", () => {
  it("flattens and uniques", () => {
    const all = extractBindingsFromNodes([
      {
        id: "a",
        name: "A",
        fills: [{ boundVariables: { color: { id: "v1" } } }],
      },
      {
        id: "b",
        name: "B",
        fills: [{ boundVariables: { color: { id: "v1" } } }],
      },
    ]);
    expect(all).toHaveLength(2);
    expect(uniqueVariableIds(all)).toEqual(["v1"]);
  });
});
