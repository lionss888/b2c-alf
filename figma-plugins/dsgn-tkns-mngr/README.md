# Design Tokens Manager

**Figma plugin for the full design-token lifecycle** — browse, structure, edit, import, and export Variables with studio-grade control and developer-ready handoff formats.

Built for design operators who need to own tokens in Figma without a backend, and for engineering teams who consume DTCG, CSS, Tailwind, and Style Dictionary artifacts.

---

## Overview

Design Tokens Manager turns local **Figma Variables** into a manageable token system:

| Capability | What you get |
|------------|----------------|
| **Browse** | Free tree (as authored) or Structured layers (Primitive → Semantic → Component) |
| **Inspect & edit** | Values per mode, aliases, descriptions, scopes, layer tags |
| **CRUD** | Collections, modes, and variables without leaving the plugin |
| **Import** | Dry-run diff before apply — no silent overwrites |
| **Export** | Multi-format download in one action |
| **Offline** | No network, no companion service |

---

## Features

- Dual layer views: **Free** and **Structured**
- Soft layer validation on aliases (warnings, never hard locks in Free mode)
- Description formats: **DTCG**, **Tokens Studio**, **Style Dictionary**
- Export formats: DTCG JSON, Tokens Studio, Style Dictionary pack, CSS variables, Tailwind v3 & v4, SCSS map
- Launch **preflight** for empty files and API errors
- Settings for color output, dimension units, CSS prefix, defaults
- Quality Gate: Vitest unit + golden fixtures + Desktop smoke checklist

---

## Requirements

- [Figma Desktop](https://www.figma.com/downloads/) (development plugins)
- Node.js 18+
- A Figma file with permission to edit local Variables

---

## Install & build

```bash
cd ux/ui/figma-design-tokens
npm install
npm run build
```

| Script | Purpose |
|--------|---------|
| `npm run build` | Bundle plugin (`dist/code.js`) + UI (`dist/ui.html`) |
| `npm run watch` | Rebuild on change |
| `npm run typecheck` | TypeScript contract check |
| `npm test` | Vitest unit + golden tests |

---

## Load in Figma

1. Open your file in **Figma Desktop**
2. **Plugins → Development → Import plugin from manifest…**
3. Select [`manifest.json`](manifest.json) in this folder
4. Run **Plugins → Development → Design Tokens Manager**

> **Import ≠ Run.** Importing the manifest only registers the plugin. You must launch it to open the UI.

---

## Usage

### Browse

- Toggle **Free** / **Structured**
- Search and filter by collection
- Select a token to open the Inspector (values, alias, layer)

### Create

- **+ Collection** / **+ Mode** / **+ Token** in the toolbar
- Prefer path names like `primitive/color/blue-500` for Structured grouping

### Export

1. Open **Export**
2. Choose packing and description format
3. Check one or more output formats
4. **Download selected** — preview shows the first artifact

### Import

1. Drop or paste JSON
2. **Dry-run diff** — review create / update / conflict / broken-alias
3. **Apply** with “Skip conflicts” as needed

---

## Formats matrix

| ID | Role | Typical consumer |
|----|------|------------------|
| `dtcg` | Canonical `$type` / `$value` JSON | Token pipelines, SD |
| `tokens-studio` | Sets + `$themes` | Tokens Studio workflows |
| `style-dictionary` | Nested tokens + `config.json` stub | Style Dictionary CLI |
| `css-vars` | `:root` / `[data-theme]` | Any web app |
| `tailwind-v3` | `theme.extend` JS module | Tailwind 3 |
| `tailwind-v4` | `@theme` CSS | Tailwind 4 |
| `scss-map` | `$tokens: (…)`) | Sass codebases |

Details: [docs/formats.md](docs/formats.md)

---

## Architecture

```
src/
  code.ts           # Plugin sandbox + message router
  types/            # Domain + UI↔plugin protocol
  core/             # Graph, layers, paths, trees
  crud/             # Variables / collections / modes
  export/           # IR → format adapters
  import/           # Parse, diff, apply
  converter/        # Color + type inference
  ui/               # Plugin UI (bundled to dist/ui.html)
tests/
  unit/             # Vitest
  fixtures/         # Sample IR for golden exports
docs/               # Product documentation
```

Communication is strictly `postMessage` between the UI iframe and the sandbox. `networkAccess.allowedDomains` is `none`.

---

## Testing

```bash
npm run typecheck
npm test
npm run build
```

| Layer | Coverage |
|-------|----------|
| Unit | color, infer, layers, import diff |
| Golden | every export `FormatId` against sample IR |
| Desktop | [docs/qa-checklist.md](docs/qa-checklist.md) |

Ship gate: green `typecheck` + `test` + full Desktop smoke on a demo Variables file (create → alias → multi-export → import dry-run → apply).

---

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| Plugin listed but no UI | Run it from **Plugins → Development → Design Tokens Manager** |
| “No local Variable Collections” | Create Variables in Figma or use **+ Collection** |
| Stale UI after code change | `npm run build`, then re-run the plugin (re-import only if manifest path changed) |
| Alias warning in Structured | Soft guidance only — Free mode stays unrestricted |

---

## Documentation

- [Getting started](docs/getting-started.md)
- [Token model (Free & Structured)](docs/token-model.md)
- [Formats](docs/formats.md)
- [Workflows](docs/workflows.md)
- [QA checklist](docs/qa-checklist.md)
- [Changelog](docs/changelog.md)

---

## Contributing

1. Keep pure logic in `core/`, `export/`, `import/`, `converter/` — testable without Figma
2. Extend formats via adapters in `src/export/adapters.ts` + a golden test
3. Do not expand `networkAccess` without a product decision
4. Update `docs/qa-checklist.md` when user-facing flows change

---

## License

Proprietary — internal design systems tooling. Contact the owning studio before redistribution.
