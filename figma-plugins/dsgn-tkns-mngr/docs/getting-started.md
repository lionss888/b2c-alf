# Getting started

## Build

```bash
cd ux/ui/figma-design-tokens
npm install
npm run build
```

## Register & run

1. Figma Desktop → **Plugins → Development → Import plugin from manifest…**
2. Choose this project’s `manifest.json`
3. **Plugins → Development → Design Tokens Manager**

## First five minutes

1. Open a file that has Variables (or create an empty one)
2. Confirm preflight: either a summary status or a clear empty-state message
3. Create a collection and a color token (`primitive/color/brand`)
4. Export **DTCG** + **CSS Variables**
5. Re-import the DTCG JSON with dry-run to see an “unchanged” report

## Quality commands

```bash
npm run typecheck && npm test && npm run build
```

Continue with [token-model.md](token-model.md) and [qa-checklist.md](qa-checklist.md).
