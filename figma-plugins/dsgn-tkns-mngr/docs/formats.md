# Formats

## Description formats (import / canonical JSON)

| Format | Notes |
|--------|-------|
| DTCG | W3C Design Tokens Community Group style: `$type`, `$value`, optional `$description`, `$extensions` |
| Tokens Studio | Token sets plus `$themes` metadata |
| Style Dictionary | Nested token objects consumable as SD source |

## Export artifacts

| Format | Output |
|--------|--------|
| DTCG | `.tokens.json` (combined or per-mode + `manifest.json`) |
| Tokens Studio | `.tokens-studio.json` |
| Style Dictionary | `.sd.tokens.json` + `config.json` stub |
| CSS Variables | `.css` with `:root` and optional `[data-theme]` |
| Tailwind v3 | `.tailwind.theme.js` with `theme.extend` |
| Tailwind v4 | `.tailwind.theme.css` with `@theme` |
| SCSS Map | `.tokens.scss` with `$tokens: (…)` |

## Settings that affect output

- Color output: `hex` | `rgba`
- Dimension unit: `px` | `raw`
- CSS prefix (prepended to custom property names)

Golden coverage lives in `tests/unit/adapters.test.ts` using `tests/fixtures/sample-graph.ts`.
