import type {
  CollectionSummary,
  DiffReport,
  NavTab,
  PluginToUi,
  ScanSummary,
  SelectionSummary,
  TokenDetail,
  TokenListItem,
  UiToPlugin,
  ViewMode,
} from "../types/messages";
import type {
  DescriptionFormatId,
  FormatId,
  FigmaResolvedType,
  LayerTag,
  PackingMode,
  PluginSettings,
} from "../types/domain";
import { DEFAULT_SETTINGS } from "../types/domain";
import {
  cancelLink,
  createLinkState,
  filterAliasTargets,
  linkStatusMessage,
  pickLinkToken,
  startLink,
  type LinkState,
} from "../core/linkAlias";
import {
  filterAndSortTokens,
  type TokenSortKey,
} from "../core/tokenQuery";

const FORMAT_LABELS: Record<FormatId, string> = {
  dtcg: "DTCG JSON",
  "tokens-studio": "Tokens Studio",
  "style-dictionary": "Style Dictionary",
  "css-vars": "CSS Variables",
  "tailwind-v3": "Tailwind v3",
  "tailwind-v4": "Tailwind v4",
  "scss-map": "SCSS Map",
};

function post(msg: UiToPlugin) {
  parent.postMessage({ pluginMessage: msg }, "*");
}

function $(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`#${id} missing`);
  return el;
}

function escapeHtml(s: string): string {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const state = {
  tab: "browse" as NavTab,
  view: "free" as ViewMode,
  summary: null as ScanSummary | null,
  collections: [] as CollectionSummary[],
  tokens: [] as TokenListItem[],
  selectedId: null as string | null,
  detail: null as TokenDetail | null,
  settings: { ...DEFAULT_SETTINGS } as PluginSettings,
  query: "",
  collectionFilter: "" as string,
  typeFilter: "" as FigmaResolvedType | "",
  layerFilter: "" as LayerTag | "",
  sortKey: "name-asc" as TokenSortKey,
  exportFormats: ["dtcg", "css-vars"] as FormatId[],
  packing: "single" as PackingMode,
  descriptionFormat: "dtcg" as DescriptionFormatId,
  importJson: "",
  diff: null as DiffReport | null,
  status: "",
  selection: null as SelectionSummary | null,
  link: createLinkState() as LinkState,
  bindVariableId: null as string | null,
};

function setStatus(text: string, kind: "" | "ok" | "err" | "warn" = "") {
  state.status = text;
  const el = $("status");
  el.textContent = text;
  el.className = "status-bar" + (kind ? ` ${kind}` : "");
}

function setTab(tab: NavTab) {
  state.tab = tab;
  document.querySelectorAll(".nav button[data-tab]").forEach((btn) => {
    btn.classList.toggle("active", (btn as HTMLElement).dataset.tab === tab);
  });
  document.querySelectorAll(".screen").forEach((s) => {
    s.classList.toggle("active", s.id === `screen-${tab}`);
  });
  if (tab === "browse") {
    const search = document.getElementById("search") as HTMLInputElement | null;
    search?.focus();
  }
}

function updateResultCount(visible: number, total: number) {
  const el = document.getElementById("result-count");
  if (el) el.textContent = `${visible} of ${total}`;
}

function swatchColor(token: TokenListItem): string {
  const first = Object.values(token.valuesPreview)[0] || "";
  if (first.startsWith("#") || first.startsWith("rgb")) return first;
  return "transparent";
}

function renderPreflight() {
  const box = $("preflight");
  const s = state.summary;
  if (!s || s.preflight === "ok") {
    box.className = "preflight hidden";
    box.textContent = "";
    return;
  }
  box.className =
    "preflight " + (s.preflight === "error" ? "error" : "warn");
  box.textContent =
    s.preflightMessage ||
    (s.preflight === "empty"
      ? "No local Variable Collections yet."
      : "Something went wrong.");
}

function visibleTokens(): TokenListItem[] {
  return filterAndSortTokens(state.tokens, {
    query: state.query,
    collectionId: state.collectionFilter,
    resolvedType: state.typeFilter,
    layer: state.layerFilter,
    sort: state.sortKey,
  }) as TokenListItem[];
}

function groupTokens(): Array<{ title: string; items: TokenListItem[] }> {
  const tokens = visibleTokens();
  updateResultCount(tokens.length, state.tokens.length);
  if (state.view === "structured") {
    const order: LayerTag[] = ["primitive", "semantic", "component", "untagged"];
    return order.map((layer) => ({
      title: layer,
      items: tokens.filter((t) => t.layer === layer),
    }));
  }
  const byColl = new Map<string, TokenListItem[]>();
  for (const t of tokens) {
    const list = byColl.get(t.collectionName) || [];
    list.push(t);
    byColl.set(t.collectionName, list);
  }
  return [...byColl.entries()].map(([title, items]) => ({ title, items }));
}

function renderTree() {
  const root = $("token-tree");
  const groups = groupTokens();
  if (state.tokens.length === 0) {
    updateResultCount(0, 0);
    root.innerHTML =
      '<div class="empty">No tokens yet. Create a collection and variable, or import JSON.</div>';
    return;
  }
  const visibleCount = groups.reduce((n, g) => n + g.items.length, 0);
  if (visibleCount === 0) {
    root.innerHTML =
      '<div class="empty">No matches. Clear search or filters.</div>';
    return;
  }
  const linkFrom = state.link.fromId;
  const candidateIds =
    state.link.phase === "picking-to" && linkFrom
      ? new Set(
          filterAliasTargets(
            {
              id: linkFrom,
              name: state.tokens.find((t) => t.id === linkFrom)?.name || "",
              resolvedType:
                state.tokens.find((t) => t.id === linkFrom)?.resolvedType ||
                "COLOR",
              layer:
                state.tokens.find((t) => t.id === linkFrom)?.layer || "untagged",
            },
            state.tokens
          ).map((t) => t.id)
        )
      : null;

  root.innerHTML = groups
    .filter((g) => g.items.length)
    .map((g) => {
      const rows = g.items
        .map((t) => {
          const selected = t.id === state.selectedId ? " selected" : "";
          const linkFromCls = t.id === linkFrom ? " link-from" : "";
          const candidateCls =
            candidateIds && candidateIds.has(t.id) ? " link-candidate" : "";
          return `<button class="token-row${selected}${linkFromCls}${candidateCls}" data-id="${escapeHtml(t.id)}" type="button">
            <span class="swatch" style="background:${escapeHtml(swatchColor(t))}"></span>
            <span>
              <div class="token-name">${escapeHtml(t.name)}</div>
              <div class="token-meta">${escapeHtml(t.resolvedType)} · ${escapeHtml(Object.values(t.valuesPreview)[0] || "—")}</div>
            </span>
            <span class="chip">${escapeHtml(t.layer)}</span>
          </button>`;
        })
        .join("");
      return `<div class="tree-section"><h3>${escapeHtml(g.title)}</h3>${rows}</div>`;
    })
    .join("");

  root.querySelectorAll(".token-row").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = (btn as HTMLElement).dataset.id!;
      if (state.link.phase !== "idle") {
        handleLinkPick(id);
        return;
      }
      state.selectedId = id;
      state.bindVariableId = id;
      updateBindButton();
      post({ type: "get-token", variableId: id });
      renderTree();
    });
  });
  renderLinkBanner();
}

function renderLinkBanner() {
  const banner = $("link-banner");
  const msg = linkStatusMessage(state.link);
  if (!msg) {
    banner.className = "link-banner hidden";
    banner.innerHTML = "";
    return;
  }
  banner.className = "link-banner";
  banner.innerHTML = `<span>${escapeHtml(msg)}</span><button type="button" class="ghost" id="btn-link-cancel">Cancel</button>`;
  const cancel = document.getElementById("btn-link-cancel");
  if (cancel) {
    cancel.onclick = () => {
      state.link = cancelLink(state.link);
      renderLinkBanner();
      renderTree();
      setStatus("Link cancelled");
    };
  }
}

function handleLinkPick(tokenId: string) {
  const result = pickLinkToken(state.link, tokenId);
  state.link = result.state;
  if (result.completed) {
    post({
      type: "link-alias",
      fromId: result.completed.fromId,
      toId: result.completed.toId,
    });
    setStatus("Linking alias…");
  } else {
    setStatus(linkStatusMessage(state.link) || "");
  }
  renderLinkBanner();
  renderTree();
}

function updateBindButton() {
  const btn = document.getElementById("btn-bind") as HTMLButtonElement | null;
  if (!btn) return;
  btn.disabled = !state.bindVariableId && !state.selectedId;
}

function renderCanvasPanel() {
  const panel = $("canvas-panel");
  const sel = state.selection;
  if (!sel || sel.nodeCount === 0) {
    panel.innerHTML = `<p class="muted">${escapeHtml(
      sel?.message || "Select a layer on the canvas to inspect bound tokens."
    )}</p>`;
    return;
  }
  const names = sel.nodeNames.map(escapeHtml).join(", ");
  const rows =
    sel.bindings.length === 0
      ? `<p class="muted">No variable bindings on selection.</p>`
      : sel.bindings
          .map((b) => {
            const label = escapeHtml(b.variableName || b.variableId);
            return `<div class="binding-row">
              <div><strong>${escapeHtml(b.nodeName)}</strong> · ${escapeHtml(b.field)}</div>
              <div class="muted">${label}</div>
              <div class="binding-actions">
                <button type="button" class="ghost btn-reveal" data-var="${escapeHtml(b.variableId)}">Reveal token</button>
                <button type="button" class="ghost btn-unbind" data-node="${escapeHtml(b.nodeId)}" data-field="${escapeHtml(b.field)}">Unbind</button>
              </div>
            </div>`;
          })
          .join("");

  panel.innerHTML = `
    <p class="muted" style="margin-top:0">${sel.nodeCount} selected: ${names}</p>
    ${rows}
  `;

  panel.querySelectorAll(".btn-reveal").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = (btn as HTMLElement).dataset.var!;
      state.selectedId = id;
      state.bindVariableId = id;
      setTab("browse");
      post({ type: "get-token", variableId: id });
      updateBindButton();
    });
  });
  panel.querySelectorAll(".btn-unbind").forEach((btn) => {
    btn.addEventListener("click", () => {
      post({
        type: "unbind-variable",
        nodeId: (btn as HTMLElement).dataset.node!,
        field: (btn as HTMLElement).dataset.field!,
      });
    });
  });
}

function renderInspector() {
  const el = $("inspector");
  const d = state.detail;
  if (!d) {
    el.innerHTML =
      '<p class="muted">Select a token to inspect and edit values, aliases, and layer.</p>';
    return;
  }

  const modes = state.collections.find((c) => c.id === d.collectionId)?.modes || [];
  const modeFields = modes
    .map((m) => {
      const v = d.valuesByMode[m.modeId];
      const display =
        v?.kind === "alias"
          ? `${v.aliasName} → ${v.resolvedDisplay}`
          : v?.display || "";
      return `<label class="field">${escapeHtml(m.name)}
        <input type="text" data-mode="${escapeHtml(m.modeId)}" class="mode-value" value="${escapeHtml(display)}" />
      </label>`;
    })
    .join("");

  const aliasOptions = state.tokens
    .filter((t) => t.id !== d.id && t.resolvedType === d.resolvedType)
    .map(
      (t) =>
        `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name)}</option>`
    )
    .join("");

  el.innerHTML = `
    <h2>${escapeHtml(d.name)}</h2>
    <div class="row" style="margin-bottom:8px">
      <span class="chip">${escapeHtml(d.resolvedType)}</span>
      <span class="chip">${escapeHtml(d.layer)}</span>
    </div>
    <label class="field">Name
      <input type="text" id="insp-name" value="${escapeHtml(d.name)}" />
    </label>
    <label class="field">Description
      <textarea id="insp-desc">${escapeHtml(d.description.replace(/\s*\[layer:(primitive|semantic|component)\]\s*/gi, "").trim())}</textarea>
    </label>
    <label class="field">Layer
      <select id="insp-layer">
        ${(["untagged", "primitive", "semantic", "component"] as LayerTag[])
          .map(
            (l) =>
              `<option value="${l}" ${d.layer === l ? "selected" : ""}>${l}</option>`
          )
          .join("")}
      </select>
    </label>
    <div class="muted" style="margin:8px 0 4px">Values by mode</div>
    ${modeFields || '<p class="muted">No modes</p>'}
    <label class="field">Set alias (optional)
      <select id="insp-alias">
        <option value="">— raw value —</option>
        ${aliasOptions}
      </select>
    </label>
    ${
      d.resolvedType === "COLOR"
        ? `<div class="muted" style="margin:8px 0 4px">Color targets (click to alias)</div>
           <div class="swatch-grid" id="insp-swatches"></div>`
        : ""
    }
    ${
      d.aliasChain.length
        ? `<p class="muted">Alias chain: ${escapeHtml(d.aliasChain.map((x) => x.name).join(" → "))}</p>`
        : ""
    }
    <div class="stack" style="margin-top:10px">
      <button class="ghost" id="insp-find" type="button">Find on canvas</button>
      <button class="primary" id="insp-save" type="button">Save</button>
      <button class="danger" id="insp-delete" type="button">Delete token</button>
    </div>
  `;

  if (d.resolvedType === "COLOR") {
    const grid = document.getElementById("insp-swatches");
    if (grid) {
      const targets = filterAliasTargets(d, state.tokens);
      grid.innerHTML = targets
        .map((t) => {
          const color = swatchColor(
            state.tokens.find((x) => x.id === t.id) || (t as TokenListItem)
          );
          return `<button type="button" class="swatch-btn" title="${escapeHtml(t.name)}${t.warning ? " — " + escapeHtml(t.warning) : ""}" data-id="${escapeHtml(t.id)}" style="background:${escapeHtml(color)}"></button>`;
        })
        .join("");
      grid.querySelectorAll(".swatch-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const toId = (btn as HTMLElement).dataset.id!;
          const modeId =
            Object.keys(d.valuesByMode)[0] ||
            state.collections.find((c) => c.id === d.collectionId)?.modes[0]
              ?.modeId;
          post({
            type: "link-alias",
            fromId: d.id,
            toId,
            modeId,
          });
        });
      });
    }
  }

  $("insp-find").onclick = () => {
    post({ type: "find-usages", variableId: d.id });
    setStatus("Scanning canvas…");
  };

  $("insp-save").onclick = () => {
    const name = (document.getElementById("insp-name") as HTMLInputElement).value.trim();
    const description = (document.getElementById("insp-desc") as HTMLTextAreaElement).value;
    const layer = (document.getElementById("insp-layer") as HTMLSelectElement)
      .value as LayerTag;
    post({
      type: "crud-update-variable",
      variableId: d.id,
      name,
      description,
      layer,
    });

    const aliasId = (document.getElementById("insp-alias") as HTMLSelectElement)
      .value;
    const modeInputs = el.querySelectorAll(".mode-value");
    modeInputs.forEach((input) => {
      const modeId = (input as HTMLInputElement).dataset.mode!;
      if (aliasId) {
        post({
          type: "crud-set-value",
          variableId: d.id,
          modeId,
          value: { kind: "alias", variableId: aliasId },
        });
      } else {
        const text = (input as HTMLInputElement).value.trim();
        // Skip alias display strings
        if (text.includes("→")) return;
        try {
          const value = textToValue(d.resolvedType, text);
          post({
            type: "crud-set-value",
            variableId: d.id,
            modeId,
            value,
          });
        } catch {
          /* ignore per-mode parse until save raw */
        }
      }
    });
  };

  $("insp-delete").onclick = () => {
    if (!confirm(`Delete “${d.name}”?`)) return;
    post({ type: "crud-delete-variable", variableId: d.id });
    state.detail = null;
    state.selectedId = null;
    renderInspector();
  };
}

function textToValue(
  resolvedType: FigmaResolvedType,
  text: string
):
  | { kind: "color"; r: number; g: number; b: number; a: number }
  | { kind: "float"; value: number }
  | { kind: "string"; value: string }
  | { kind: "boolean"; value: boolean } {
  if (resolvedType === "COLOR") {
    const hex = text.match(/^#([0-9a-f]{6})$/i);
    if (hex) {
      const n = parseInt(hex[1], 16);
      return {
        kind: "color",
        r: ((n >> 16) & 255) / 255,
        g: ((n >> 8) & 255) / 255,
        b: (n & 255) / 255,
        a: 1,
      };
    }
    const rgba = text.match(
      /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i
    );
    if (rgba) {
      return {
        kind: "color",
        r: Number(rgba[1]) / 255,
        g: Number(rgba[2]) / 255,
        b: Number(rgba[3]) / 255,
        a: rgba[4] !== undefined ? Number(rgba[4]) : 1,
      };
    }
    throw new Error("bad color");
  }
  if (resolvedType === "BOOLEAN") {
    return { kind: "boolean", value: text.toLowerCase() === "true" };
  }
  if (resolvedType === "FLOAT") {
    return { kind: "float", value: Number(text.replace(/px$/i, "")) };
  }
  return { kind: "string", value: text };
}

function renderCollectionSelect() {
  const sel = $("collection-filter") as HTMLSelectElement;
  const current = state.collectionFilter;
  sel.innerHTML =
    `<option value="">All collections</option>` +
    state.collections
      .map(
        (c) =>
          `<option value="${escapeHtml(c.id)}" ${c.id === current ? "selected" : ""}>${escapeHtml(c.name)} (${c.variableCount})</option>`
      )
      .join("");
}

function renderExportChecks() {
  const root = $("export-formats");
  root.innerHTML = (Object.keys(FORMAT_LABELS) as FormatId[])
    .map((id) => {
      const checked = state.exportFormats.includes(id) ? "checked" : "";
      return `<label><input type="checkbox" data-format="${id}" ${checked}/> ${FORMAT_LABELS[id]}</label>`;
    })
    .join("");
  root.querySelectorAll("input").forEach((input) => {
    input.addEventListener("change", () => {
      const id = (input as HTMLInputElement).dataset.format as FormatId;
      if ((input as HTMLInputElement).checked) {
        if (!state.exportFormats.includes(id)) state.exportFormats.push(id);
      } else {
        state.exportFormats = state.exportFormats.filter((f) => f !== id);
      }
    });
  });
}

function renderDiff() {
  const root = $("diff-list");
  const report = state.diff;
  if (!report) {
    root.innerHTML = '<p class="muted">Run Dry-run to preview changes.</p>';
    return;
  }
  const counts = Object.entries(report.counts)
    .map(([k, v]) => `${k}: ${v}`)
    .join(" · ");
  root.innerHTML =
    `<p class="muted" style="margin-bottom:8px">${escapeHtml(counts)}</p>` +
    report.items
      .filter((i) => i.status !== "unchanged")
      .slice(0, 200)
      .map(
        (i) => `<div class="diff-item">
          <div class="row"><strong>${escapeHtml(i.path)}</strong><span class="chip">${escapeHtml(i.status)}</span></div>
          ${i.message ? `<div class="muted">${escapeHtml(i.message)}</div>` : ""}
          ${i.current ? `<div class="muted">current: ${escapeHtml(i.current)}</div>` : ""}
          ${i.incoming ? `<div class="muted">incoming: ${escapeHtml(i.incoming)}</div>` : ""}
        </div>`
      )
      .join("");
}

function renderSettings() {
  const s = state.settings;
  (document.getElementById("set-desc") as HTMLSelectElement).value =
    s.defaultDescriptionFormat;
  (document.getElementById("set-packing") as HTMLSelectElement).value =
    s.packing;
  (document.getElementById("set-color") as HTMLSelectElement).value =
    s.colorOutput;
  (document.getElementById("set-dim") as HTMLSelectElement).value =
    s.dimensionUnit;
  (document.getElementById("set-prefix") as HTMLInputElement).value =
    s.cssPrefix;
  (document.getElementById("set-layer") as HTMLSelectElement).value =
    s.layerConvention;
}

function downloadText(name: string, content: string) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

function wire() {
  document.querySelectorAll(".nav button[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setTab((btn as HTMLElement).dataset.tab as NavTab);
      if ((btn as HTMLElement).dataset.tab === "settings") {
        post({ type: "get-settings" });
      }
    });
  });

  document.querySelectorAll(".seg[data-view] button").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.view = (btn as HTMLElement).dataset.view as ViewMode;
      document
        .querySelectorAll(".seg[data-view] button")
        .forEach((b) =>
          b.classList.toggle(
            "active",
            (b as HTMLElement).dataset.view === state.view
          )
        );
      renderTree();
    });
  });

  $("search").addEventListener("input", (e) => {
    state.query = (e.target as HTMLInputElement).value;
    renderTree();
  });

  $("collection-filter").addEventListener("change", (e) => {
    state.collectionFilter = (e.target as HTMLSelectElement).value;
    renderTree();
  });

  $("type-filter").addEventListener("change", (e) => {
    state.typeFilter = (e.target as HTMLSelectElement).value as
      | FigmaResolvedType
      | "";
    renderTree();
  });

  $("layer-filter").addEventListener("change", (e) => {
    state.layerFilter = (e.target as HTMLSelectElement).value as LayerTag | "";
    renderTree();
  });

  $("sort-key").addEventListener("change", (e) => {
    state.sortKey = (e.target as HTMLSelectElement).value as TokenSortKey;
    renderTree();
  });

  $("btn-refresh").onclick = () => post({ type: "scan" });

  $("btn-link-alias").onclick = () => {
    state.link = startLink(state.link);
    setTab("browse");
    renderLinkBanner();
    renderTree();
    setStatus(linkStatusMessage(state.link));
  };

  $("btn-sel-refresh").onclick = () => post({ type: "get-selection" });

  $("btn-bind").onclick = () => {
    const variableId = state.bindVariableId || state.selectedId;
    if (!variableId) {
      setStatus("Select a COLOR token first (Browse)", "err");
      return;
    }
    const target = (document.getElementById("bind-target") as HTMLSelectElement)
      .value as "fill" | "stroke";
    post({ type: "bind-variable", variableId, target });
  };

  $("btn-create-collection").onclick = () => {
    const name = prompt("Collection name", "Tokens");
    if (!name) return;
    post({ type: "crud-create-collection", name, initialModeName: "Default" });
  };

  $("btn-create-token").onclick = () => {
    const collectionId =
      state.collectionFilter || state.collections[0]?.id;
    if (!collectionId) {
      setStatus("Create a collection first", "err");
      return;
    }
    const name = prompt("Token name (use / for path)", "color/primary");
    if (!name) return;
    const type = (prompt(
      "Type: COLOR | FLOAT | STRING | BOOLEAN",
      "COLOR"
    ) || "COLOR") as FigmaResolvedType;
    post({
      type: "crud-create-variable",
      collectionId,
      name,
      resolvedType: type,
      layer: "untagged",
    });
  };

  $("btn-create-mode").onclick = () => {
    const collectionId =
      state.collectionFilter || state.collections[0]?.id;
    if (!collectionId) {
      setStatus("Select a collection", "err");
      return;
    }
    const name = prompt("Mode name", "Dark");
    if (!name) return;
    post({ type: "crud-create-mode", collectionId, name });
  };

  renderExportChecks();

  $("export-packing").addEventListener("change", (e) => {
    state.packing = (e.target as HTMLSelectElement).value as PackingMode;
  });

  $("export-desc-format").addEventListener("change", (e) => {
    state.descriptionFormat = (e.target as HTMLSelectElement)
      .value as DescriptionFormatId;
  });

  $("btn-export").onclick = () => {
    if (!state.exportFormats.length) {
      setStatus("Select at least one format", "err");
      return;
    }
    setStatus("Exporting…");
    post({
      type: "export",
      formats: state.exportFormats,
      packing: state.packing,
      descriptionFormat: state.descriptionFormat,
      cssPrefix: state.settings.cssPrefix,
      colorOutput: state.settings.colorOutput,
      dimensionUnit: state.settings.dimensionUnit,
    });
  };

  const drop = $("import-drop");
  const fileInput = document.getElementById("import-file") as HTMLInputElement;
  drop.addEventListener("click", () => fileInput.click());
  drop.addEventListener("dragover", (e) => {
    e.preventDefault();
    drop.classList.add("drag");
  });
  drop.addEventListener("dragleave", () => drop.classList.remove("drag"));
  drop.addEventListener("drop", async (e) => {
    e.preventDefault();
    drop.classList.remove("drag");
    const file = e.dataTransfer?.files?.[0];
    if (!file) return;
    state.importJson = await file.text();
    (document.getElementById("import-text") as HTMLTextAreaElement).value =
      state.importJson;
    setStatus(`Loaded ${file.name}`);
  });
  fileInput.addEventListener("change", async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    state.importJson = await file.text();
    (document.getElementById("import-text") as HTMLTextAreaElement).value =
      state.importJson;
  });

  $("btn-diff").onclick = () => {
    state.importJson = (
      document.getElementById("import-text") as HTMLTextAreaElement
    ).value;
    const format = (
      document.getElementById("import-format") as HTMLSelectElement
    ).value as DescriptionFormatId;
    if (!state.importJson.trim()) {
      setStatus("Paste or drop JSON first", "err");
      return;
    }
    post({
      type: "import-diff",
      json: state.importJson,
      descriptionFormat: format,
    });
  };

  $("btn-apply").onclick = () => {
    state.importJson = (
      document.getElementById("import-text") as HTMLTextAreaElement
    ).value;
    const format = (
      document.getElementById("import-format") as HTMLSelectElement
    ).value as DescriptionFormatId;
    const skip = (document.getElementById("skip-conflicts") as HTMLInputElement)
      .checked;
    post({
      type: "import-apply",
      json: state.importJson,
      descriptionFormat: format,
      skipConflicts: skip,
    });
  };

  $("btn-save-settings").onclick = () => {
    const next: PluginSettings = {
      ...state.settings,
      defaultDescriptionFormat: (
        document.getElementById("set-desc") as HTMLSelectElement
      ).value as DescriptionFormatId,
      packing: (document.getElementById("set-packing") as HTMLSelectElement)
        .value as PackingMode,
      colorOutput: (document.getElementById("set-color") as HTMLSelectElement)
        .value as "hex" | "rgba",
      dimensionUnit: (document.getElementById("set-dim") as HTMLSelectElement)
        .value as "px" | "raw",
      cssPrefix: (document.getElementById("set-prefix") as HTMLInputElement)
        .value,
      layerConvention: (
        document.getElementById("set-layer") as HTMLSelectElement
      ).value as "prefix" | "manual",
    };
    state.settings = next;
    state.descriptionFormat = next.defaultDescriptionFormat;
    state.packing = next.packing;
    post({ type: "set-settings", settings: next });
  };

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (state.link.phase !== "idle") {
        state.link = cancelLink(state.link);
        renderLinkBanner();
        renderTree();
        setStatus("Link cancelled");
        e.preventDefault();
        return;
      }
      post({ type: "close" });
    }
  });
}

window.onmessage = (event: MessageEvent) => {
  const msg = event.data?.pluginMessage as PluginToUi | undefined;
  if (!msg) return;

  switch (msg.type) {
    case "scan-result":
      state.summary = msg.summary;
      state.collections = msg.summary.collections;
      renderPreflight();
      renderCollectionSelect();
      setStatus(
        msg.summary.preflight === "ok"
          ? `${msg.summary.variableCount} tokens · ${msg.summary.collectionCount} collections`
          : msg.summary.preflightMessage || ""
      );
      break;
    case "tokens-result":
      state.tokens = msg.tokens;
      state.collections = msg.collections;
      renderCollectionSelect();
      renderTree();
      break;
    case "token-detail":
      state.detail = msg.token;
      state.selectedId = msg.token.id;
      state.bindVariableId = msg.token.id;
      updateBindButton();
      renderInspector();
      renderTree();
      break;
    case "selection-changed":
      state.selection = msg.selection;
      renderCanvasPanel();
      break;
    case "find-usages-result": {
      const n = msg.payload.nodeIds.length;
      const trunc = msg.payload.truncated ? " (truncated)" : "";
      setStatus(
        n > 0
          ? `Found ${n} usage(s) · scanned ${msg.payload.scanned}${trunc}`
          : `No usages on this page · scanned ${msg.payload.scanned}${trunc}`,
        n > 0 ? "ok" : ""
      );
      setTab("canvas");
      break;
    }
    case "link-alias-ok":
      state.link = createLinkState();
      renderLinkBanner();
      setStatus(
        msg.warning ? msg.warning : "Alias linked",
        msg.warning ? "warn" : "ok"
      );
      break;
    case "export-result":
      msg.payload.files.forEach((f) => downloadText(f.name, f.content));
      $("export-preview").textContent = msg.payload.preview;
      setStatus(
        `Downloaded ${msg.payload.files.length} file(s) · ${msg.payload.meta.tokenCount} tokens`,
        "ok"
      );
      break;
    case "import-diff-result":
      state.diff = msg.report;
      renderDiff();
      setStatus("Dry-run ready", "ok");
      break;
    case "import-apply-result":
      setStatus(msg.message, "ok");
      break;
    case "settings":
      state.settings = msg.settings;
      state.exportFormats = [...msg.settings.defaultExportFormats];
      state.packing = msg.settings.packing;
      state.descriptionFormat = msg.settings.defaultDescriptionFormat;
      renderSettings();
      renderExportChecks();
      break;
    case "layer-warning":
      setStatus(msg.message, "warn");
      break;
    case "crud-ok":
      setStatus(msg.message || "Done", "ok");
      break;
    case "progress":
      setStatus(msg.phase + "…");
      break;
    case "error":
      setStatus(msg.message, "err");
      break;
  }
};

wire();
setTab("browse");
post({ type: "ready" });
