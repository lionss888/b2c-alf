import { validateAliasLayers } from "./layers";
import type { FigmaResolvedType, LayerTag } from "../types/domain";

export type LinkPhase = "idle" | "picking-from" | "picking-to";

export interface LinkTokenRef {
  id: string;
  name: string;
  resolvedType: FigmaResolvedType;
  layer: LayerTag;
}

export interface LinkState {
  phase: LinkPhase;
  fromId: string | null;
}

export function createLinkState(): LinkState {
  return { phase: "idle", fromId: null };
}

export function startLink(state: LinkState): LinkState {
  return { phase: "picking-from", fromId: null };
}

export function cancelLink(_state: LinkState): LinkState {
  return createLinkState();
}

export function pickLinkToken(
  state: LinkState,
  tokenId: string
): { state: LinkState; completed?: { fromId: string; toId: string } } {
  if (state.phase === "idle") {
    return { state };
  }
  if (state.phase === "picking-from") {
    return {
      state: { phase: "picking-to", fromId: tokenId },
    };
  }
  if (state.phase === "picking-to" && state.fromId) {
    if (tokenId === state.fromId) {
      return { state };
    }
    return {
      state: createLinkState(),
      completed: { fromId: state.fromId, toId: tokenId },
    };
  }
  return { state };
}

export interface AliasTargetCandidate extends LinkTokenRef {
  warning: string | null;
}

/** Filter tokens that can be alias targets for source (same type, not self). */
export function filterAliasTargets(
  source: LinkTokenRef,
  tokens: LinkTokenRef[]
): AliasTargetCandidate[] {
  return tokens
    .filter(
      (t) => t.id !== source.id && t.resolvedType === source.resolvedType
    )
    .map((t) => ({
      ...t,
      warning: validateAliasLayers(source.layer, t.layer),
    }));
}

export function linkStatusMessage(state: LinkState): string {
  if (state.phase === "picking-from") return "Link: select source token…";
  if (state.phase === "picking-to") return "Link: select target token…";
  return "";
}
