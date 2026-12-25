import type { FigmaResolvedType, LayerTag } from "../types/domain";

/** Minimal token shape for query — matches TokenListItem fields we need */
export interface QueryToken {
  id: string;
  name: string;
  path: string[];
  description: string;
  resolvedType: FigmaResolvedType;
  layer: LayerTag;
  collectionId: string;
  collectionName: string;
}

export type TokenSortKey =
  | "name-asc"
  | "name-desc"
  | "path"
  | "type"
  | "layer";

export interface TokenQueryOptions {
  query?: string;
  collectionId?: string;
  resolvedType?: FigmaResolvedType | "";
  layer?: LayerTag | "";
  sort?: TokenSortKey;
}

const LAYER_ORDER: Record<LayerTag, number> = {
  primitive: 0,
  semantic: 1,
  component: 2,
  untagged: 3,
};

export function matchToken(token: QueryToken, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (token.name.toLowerCase().includes(q)) return true;
  if (token.description.toLowerCase().includes(q)) return true;
  if (token.path.some((p) => p.toLowerCase().includes(q))) return true;
  const pathJoined = token.path.join("/").toLowerCase();
  if (pathJoined.includes(q)) return true;
  return false;
}

export function filterTokens(
  tokens: QueryToken[],
  options: TokenQueryOptions
): QueryToken[] {
  const {
    query = "",
    collectionId = "",
    resolvedType = "",
    layer = "",
  } = options;
  return tokens.filter((t) => {
    if (collectionId && t.collectionId !== collectionId) return false;
    if (resolvedType && t.resolvedType !== resolvedType) return false;
    if (layer && t.layer !== layer) return false;
    return matchToken(t, query);
  });
}

export function sortTokens(
  tokens: QueryToken[],
  sort: TokenSortKey = "name-asc"
): QueryToken[] {
  const copy = [...tokens];
  copy.sort((a, b) => {
    switch (sort) {
      case "name-desc":
        return b.name.localeCompare(a.name);
      case "path": {
        const ap = a.path.join("/") || a.name;
        const bp = b.path.join("/") || b.name;
        return ap.localeCompare(bp);
      }
      case "type": {
        const byType = a.resolvedType.localeCompare(b.resolvedType);
        return byType !== 0 ? byType : a.name.localeCompare(b.name);
      }
      case "layer": {
        const byLayer = LAYER_ORDER[a.layer] - LAYER_ORDER[b.layer];
        return byLayer !== 0 ? byLayer : a.name.localeCompare(b.name);
      }
      case "name-asc":
      default:
        return a.name.localeCompare(b.name);
    }
  });
  return copy;
}

export function filterAndSortTokens(
  tokens: QueryToken[],
  options: TokenQueryOptions
): QueryToken[] {
  return sortTokens(filterTokens(tokens, options), options.sort ?? "name-asc");
}
