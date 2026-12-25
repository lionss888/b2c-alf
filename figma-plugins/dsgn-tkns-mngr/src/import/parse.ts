import type { DescriptionFormatId, TokenTree } from "../types/domain";
import { normalizeIncomingTree } from "./diff";

export function parseDescriptionJson(
  json: string,
  _format: DescriptionFormatId
): TokenTree {
  let raw: unknown;
  try {
    raw = JSON.parse(json);
  } catch {
    throw new Error("Invalid JSON — could not parse token description file.");
  }
  return normalizeIncomingTree(raw);
}
