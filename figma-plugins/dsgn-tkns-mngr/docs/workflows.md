# Workflows

## Designer operator

1. Author primitives in Figma or via **+ Token**
2. Build semantic aliases in Inspector
3. Switch to Structured to audit layer health
4. Export CSS / Tailwind for engineering preview

## Design → engineering handoff

1. Export DTCG (source of truth) + Style Dictionary pack
2. Optionally export Tailwind v3 or v4 matching the codebase
3. Commit artifacts in the product repo or token pipeline

## Round-trip edit

1. Export DTCG
2. External edit (or regenerate)
3. Import → dry-run → apply with skip conflicts

## Empty file onboarding

1. Preflight explains there are no collections
2. **+ Collection** → **+ Token**
3. Continue in Free view; adopt Structured prefixes when ready

## Canvas ↔ tokens

1. Select a layer on the Figma canvas; open the **Canvas** tab to see bound variables.
2. **Reveal token** jumps to Browse/Inspector; **Bind** applies the selected COLOR token to fill or stroke.
3. **Find on canvas** (Inspector) highlights layers that use the current token on the page.

## Visual alias linking

1. Click **Link alias** in Browse, then pick source token, then target (same type). Esc cancels.
2. For COLOR tokens, click a swatch in the Inspector grid to alias without using the dropdown.
3. Soft layer warnings may appear; Free mode is never hard-locked.
