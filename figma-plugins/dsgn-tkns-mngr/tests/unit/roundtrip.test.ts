import { describe, expect, it } from "vitest";
import { exportFormats } from "../../src/export/adapters";
import { diffTokenTrees, normalizeIncomingTree } from "../../src/import/diff";
import { sampleGraph } from "../fixtures/sample-graph";
import { graphToCurrentTree } from "../../src/core/graph";

describe("export → import dry-run round-trip", () => {
  it("reports mostly unchanged when re-diffing exported DTCG against itself", () => {
    const [file] = exportFormats(sampleGraph, {
      formats: ["dtcg"],
      packing: "single",
      descriptionFormat: "dtcg",
    });
    const incoming = normalizeIncomingTree(JSON.parse(file.content));
    const current = graphToCurrentTree(sampleGraph);
    const report = diffTokenTrees(current, incoming);
    expect(report.counts.conflict).toBe(0);
    expect(report.counts["broken-alias"]).toBe(0);
    expect(report.counts.create + report.counts.update).toBe(0);
    expect(report.counts.unchanged).toBeGreaterThan(0);
  });
});
