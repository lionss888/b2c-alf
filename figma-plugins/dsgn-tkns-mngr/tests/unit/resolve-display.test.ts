import { describe, expect, it } from "vitest";
import { displayIrValue } from "../../src/core/graph";
import type { IrValue } from "../../src/types/domain";

describe("displayIrValue", () => {
  it("formats color", () => {
    const v: IrValue = { kind: "color", r: 1, g: 0, b: 0, a: 1 };
    expect(displayIrValue(v)).toBe("#ff0000");
  });

  it("formats alias with name", () => {
    const v: IrValue = {
      kind: "alias",
      variableId: "x",
      variableName: "primitive/blue",
    };
    expect(displayIrValue(v)).toBe("→ primitive/blue");
  });
});
