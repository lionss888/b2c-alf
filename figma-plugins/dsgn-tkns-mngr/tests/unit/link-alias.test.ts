import { describe, expect, it } from "vitest";
import {
  cancelLink,
  createLinkState,
  filterAliasTargets,
  linkStatusMessage,
  pickLinkToken,
  startLink,
} from "../../src/core/linkAlias";

const source = {
  id: "a",
  name: "semantic/bg",
  resolvedType: "COLOR" as const,
  layer: "semantic" as const,
};

const tokens = [
  source,
  {
    id: "b",
    name: "primitive/blue",
    resolvedType: "COLOR" as const,
    layer: "primitive" as const,
  },
  {
    id: "c",
    name: "space",
    resolvedType: "FLOAT" as const,
    layer: "untagged" as const,
  },
];

describe("link FSM", () => {
  it("completes two-click flow", () => {
    let state = startLink(createLinkState());
    expect(state.phase).toBe("picking-from");
    let result = pickLinkToken(state, "a");
    state = result.state;
    expect(state.phase).toBe("picking-to");
    result = pickLinkToken(state, "b");
    expect(result.completed).toEqual({ fromId: "a", toId: "b" });
    expect(result.state.phase).toBe("idle");
  });

  it("ignores picking same token as target", () => {
    let state = startLink(createLinkState());
    state = pickLinkToken(state, "a").state;
    const result = pickLinkToken(state, "a");
    expect(result.completed).toBeUndefined();
    expect(result.state.phase).toBe("picking-to");
  });

  it("cancel resets", () => {
    const state = startLink(createLinkState());
    expect(cancelLink(state).phase).toBe("idle");
  });

  it("status messages", () => {
    expect(linkStatusMessage({ phase: "picking-from", fromId: null })).toMatch(
      /source/
    );
    expect(
      linkStatusMessage({ phase: "picking-to", fromId: "a" })
    ).toMatch(/target/);
  });
});

describe("filterAliasTargets", () => {
  it("keeps same type and attaches soft warning", () => {
    const targets = filterAliasTargets(source, tokens);
    expect(targets.map((t) => t.id)).toEqual(["b"]);
    expect(targets[0].warning).toBeNull();
  });

  it("warns component → primitive soft rule when applicable", () => {
    const comp = {
      id: "comp",
      name: "component/btn",
      resolvedType: "COLOR" as const,
      layer: "component" as const,
    };
    const targets = filterAliasTargets(comp, [
      comp,
      {
        id: "prim",
        name: "primitive/x",
        resolvedType: "COLOR" as const,
        layer: "primitive" as const,
      },
    ]);
    expect(targets[0].warning).toMatch(/Prefer/);
  });
});
