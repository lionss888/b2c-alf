import type {
  DescriptionFormatId,
  ExportFile,
  FormatId,
  IrToken,
  TokenGraph,
  TokenTree,
} from "../types/domain";
import { sanitizeKey, slug } from "../core/path";
import { flattenLeaves } from "../core/tree";
import {
  buildCollectionModeTrees,
  buildCombinedTree,
  irValueToDisplay,
  toTokenLeaf,
  type LeafOptions,
} from "./irToLeaf";

export interface ExportOptions extends LeafOptions {
  packing: "single" | "per-mode";
  descriptionFormat: DescriptionFormatId;
  cssPrefix?: string;
  formats: FormatId[];
}

function tokensForCollection(graph: TokenGraph, collectionId: string): IrToken[] {
  return graph.tokens.filter((t) => t.collectionId === collectionId);
}

function primaryModeTrees(graph: TokenGraph, opts: LeafOptions): TokenTree {
  // Flat merge of first mode of each collection for CSS/TW single-file exports
  const tree: TokenTree = {};
  for (const c of graph.collections) {
    const mode = c.modes[0];
    if (!mode) continue;
    const tokens = tokensForCollection(graph, c.id);
    const byMode = buildCollectionModeTrees(tokens, [mode], opts);
    Object.assign(tree, byMode[mode.name] || {});
  }
  return tree;
}

function cssVarName(path: string[], prefix: string): string {
  const base = path.map(sanitizeKey).join("-").toLowerCase();
  return `--${prefix}${base}`;
}

function exportDtcg(graph: TokenGraph, opts: ExportOptions): ExportFile[] {
  const files: ExportFile[] = [];
  const leafOpts: LeafOptions = opts;

  if (opts.packing === "single") {
    const collections = graph.collections.map((c) => ({
      name: c.name,
      modes: c.modes,
      tokens: tokensForCollection(graph, c.id),
    }));
    const combined = buildCombinedTree(collections, leafOpts);
    files.push({
      name: `${slug(graph.fileName)}.tokens.json`,
      content: JSON.stringify(combined, null, 2),
      mime: "application/json",
    });
  } else {
    for (const c of graph.collections) {
      const tokens = tokensForCollection(graph, c.id);
      const byMode = buildCollectionModeTrees(tokens, c.modes, leafOpts);
      for (const [modeName, tree] of Object.entries(byMode)) {
        files.push({
          name: `${sanitizeKey(c.name)}.${sanitizeKey(modeName)}.tokens.json`,
          content: JSON.stringify(tree, null, 2),
          mime: "application/json",
        });
      }
    }
    const collections = graph.collections.map((c) => ({
      name: c.name,
      modes: c.modes,
      tokens: tokensForCollection(graph, c.id),
    }));
    files.push({
      name: "all.tokens.json",
      content: JSON.stringify(buildCombinedTree(collections, leafOpts), null, 2),
      mime: "application/json",
    });
    files.push({
      name: "manifest.json",
      content: JSON.stringify(
        {
          fileName: graph.fileName,
          fileKey: graph.fileKey,
          exportedAt: graph.exportedAt,
          collections: graph.collections.map((c) => ({
            id: c.id,
            name: c.name,
            modes: c.modes,
            variableCount: tokensForCollection(graph, c.id).length,
          })),
        },
        null,
        2
      ),
      mime: "application/json",
    });
  }
  return files;
}

function exportTokensStudio(graph: TokenGraph, opts: ExportOptions): ExportFile[] {
  // Tokens Studio–style: $themes + token sets per mode
  const sets: Record<string, TokenTree> = {};
  for (const c of graph.collections) {
    const tokens = tokensForCollection(graph, c.id);
    const byMode = buildCollectionModeTrees(tokens, c.modes, opts);
    for (const [modeName, tree] of Object.entries(byMode)) {
      sets[`${c.name}/${modeName}`] = tree;
    }
  }
  const payload = {
    $themes: graph.collections.flatMap((c) =>
      c.modes.map((m) => ({
        id: `${c.id}:${m.modeId}`,
        name: `${c.name} / ${m.name}`,
        selectedTokenSets: {
          [`${c.name}/${m.name}`]: "enabled",
        },
      }))
    ),
    ...sets,
  };
  return [
    {
      name: `${slug(graph.fileName)}.tokens-studio.json`,
      content: JSON.stringify(payload, null, 2),
      mime: "application/json",
    },
  ];
}

function exportStyleDictionary(
  graph: TokenGraph,
  opts: ExportOptions
): ExportFile[] {
  const tree = primaryModeTrees(graph, opts);
  const config = {
    source: [`${slug(graph.fileName)}.sd.tokens.json`],
    platforms: {
      css: {
        transformGroup: "css",
        buildPath: "build/css/",
        files: [{ destination: "variables.css", format: "css/variables" }],
      },
    },
  };
  return [
    {
      name: `${slug(graph.fileName)}.sd.tokens.json`,
      content: JSON.stringify(tree, null, 2),
      mime: "application/json",
    },
    {
      name: "config.json",
      content: JSON.stringify(config, null, 2),
      mime: "application/json",
    },
  ];
}

function walkCssLines(
  tree: TokenTree,
  prefix: string,
  path: string[] = []
): string[] {
  const lines: string[] = [];
  for (const { path: p, leaf } of flattenLeaves(tree, path)) {
    const name = cssVarName(p, prefix);
    const val =
      typeof leaf.$value === "string" || typeof leaf.$value === "number"
        ? leaf.$value
        : String(leaf.$value);
    lines.push(`  ${name}: ${val};`);
  }
  return lines;
}

function exportCssVars(graph: TokenGraph, opts: ExportOptions): ExportFile[] {
  const prefix = opts.cssPrefix ?? "";
  const files: ExportFile[] = [];

  // Per collection with multiple modes → data-theme blocks
  for (const c of graph.collections) {
    const tokens = tokensForCollection(graph, c.id);
    if (c.modes.length <= 1) {
      const mode = c.modes[0];
      const tree = mode
        ? buildCollectionModeTrees(tokens, [mode], opts)[mode.name]
        : {};
      const body = walkCssLines(tree || {}, prefix).join("\n");
      files.push({
        name: `${sanitizeKey(c.name)}.css`,
        content: `:root {\n${body}\n}\n`,
        mime: "text/css",
      });
    } else {
      const chunks: string[] = [];
      c.modes.forEach((mode, i) => {
        const tree = buildCollectionModeTrees(tokens, [mode], opts)[mode.name];
        const body = walkCssLines(tree || {}, prefix).join("\n");
        if (i === 0) {
          chunks.push(`:root {\n${body}\n}`);
        }
        chunks.push(
          `[data-theme="${sanitizeKey(mode.name)}"] {\n${body}\n}`
        );
      });
      files.push({
        name: `${sanitizeKey(c.name)}.css`,
        content: chunks.join("\n\n") + "\n",
        mime: "text/css",
      });
    }
  }

  if (files.length === 0) {
    files.push({ name: "tokens.css", content: ":root {\n}\n", mime: "text/css" });
  }
  return files;
}

function flattenForTailwind(graph: TokenGraph, opts: LeafOptions): Record<string, unknown> {
  const colors: Record<string, string> = {};
  const spacing: Record<string, string> = {};
  const other: Record<string, string> = {};

  for (const token of graph.tokens) {
    const modeId =
      Object.keys(token.valuesByMode)[0] ||
      graph.collections.find((c) => c.id === token.collectionId)?.modes[0]
        ?.modeId;
    if (!modeId) continue;
    const value = token.valuesByMode[modeId];
    if (!value) continue;
    const display = irValueToDisplay(value, token, opts);
    const key = token.path.map(sanitizeKey).join("-").toLowerCase();
    if (token.resolvedType === "COLOR" || token.name.toLowerCase().includes("color")) {
      colors[key] = display;
    } else if (
      /spacing|gap|size|padding|margin|radius/.test(token.name.toLowerCase())
    ) {
      spacing[key] = display;
    } else {
      other[key] = display;
    }
  }
  return { colors, spacing, ...other };
}

function exportTailwindV3(graph: TokenGraph, opts: ExportOptions): ExportFile[] {
  const theme = flattenForTailwind(graph, opts);
  const content = `/** Generated by Design Tokens Manager — Tailwind v3 */\nmodule.exports = {\n  theme: {\n    extend: ${JSON.stringify(theme, null, 6).replace(/\n/g, "\n    ")}\n  }\n};\n`;
  return [
    {
      name: `${slug(graph.fileName)}.tailwind.theme.js`,
      content,
      mime: "application/javascript",
    },
  ];
}

function exportTailwindV4(graph: TokenGraph, opts: ExportOptions): ExportFile[] {
  const prefix = opts.cssPrefix ?? "";
  const lines: string[] = ["@theme {"];
  for (const token of graph.tokens) {
    const modeId = Object.keys(token.valuesByMode)[0];
    if (!modeId) continue;
    const value = token.valuesByMode[modeId];
    if (!value) continue;
    const display = irValueToDisplay(value, token, opts);
    const name = cssVarName(token.path, prefix);
    lines.push(`  ${name}: ${display};`);
  }
  lines.push("}");
  lines.push("");
  return [
    {
      name: `${slug(graph.fileName)}.tailwind.theme.css`,
      content: lines.join("\n"),
      mime: "text/css",
    },
  ];
}

function exportScssMap(graph: TokenGraph, opts: ExportOptions): ExportFile[] {
  const entries: string[] = [];
  for (const token of graph.tokens) {
    const modeId = Object.keys(token.valuesByMode)[0];
    if (!modeId) continue;
    const value = token.valuesByMode[modeId];
    if (!value) continue;
    const display = irValueToDisplay(value, token, opts);
    const key = token.path.map(sanitizeKey).join("-");
    const scssVal =
      typeof display === "string" && !display.startsWith("#") && /[^\d.]/.test(display)
        ? `"${display.replace(/"/g, '\\"')}"`
        : display;
    entries.push(`  "${key}": ${scssVal}`);
  }
  const content = `$tokens: (\n${entries.join(",\n")}\n);\n`;
  return [
    {
      name: `${slug(graph.fileName)}.tokens.scss`,
      content,
      mime: "text/x-scss",
    },
  ];
}

const ADAPTERS: Record<
  FormatId,
  (graph: TokenGraph, opts: ExportOptions) => ExportFile[]
> = {
  dtcg: exportDtcg,
  "tokens-studio": exportTokensStudio,
  "style-dictionary": exportStyleDictionary,
  "css-vars": exportCssVars,
  "tailwind-v3": exportTailwindV3,
  "tailwind-v4": exportTailwindV4,
  "scss-map": exportScssMap,
};

export function exportFormats(
  graph: TokenGraph,
  opts: ExportOptions
): ExportFile[] {
  const out: ExportFile[] = [];
  for (const format of opts.formats) {
    const adapter = ADAPTERS[format];
    if (adapter) out.push(...adapter(graph, opts));
  }
  return out;
}

/** Description-format tree (for import/export of token description) */
export function exportDescriptionTree(
  graph: TokenGraph,
  format: DescriptionFormatId,
  opts: LeafOptions = {}
): TokenTree | Record<string, unknown> {
  if (format === "tokens-studio") {
    return JSON.parse(exportTokensStudio(graph, {
      ...opts,
      packing: "single",
      descriptionFormat: format,
      formats: ["tokens-studio"],
    })[0].content);
  }
  const collections = graph.collections.map((c) => ({
    name: c.name,
    modes: c.modes,
    tokens: tokensForCollection(graph, c.id),
  }));
  return buildCombinedTree(collections, opts);
}

export { toTokenLeaf, buildCollectionModeTrees };
