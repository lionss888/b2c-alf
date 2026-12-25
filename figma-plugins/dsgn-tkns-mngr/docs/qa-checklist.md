# QA checklist (Desktop smoke)

Use a dedicated Figma file. Reproduce scenarios below; do not require a binary `.fig` in git.

## Demo setups to recreate

1. **Empty** — no Variable collections
2. **Light/Dark** — one collection, two modes, shared token names
3. **Aliases** — primitive color + semantic alias
4. **Dirty free-tree** — mixed names without layer prefixes

## Phase smoke

### Launch / preflight

- [ ] Empty file shows clear preflight (not a blank UI)
- [ ] File with Variables shows token count in status bar
- [ ] Plugin opens Browse with Free/Structured toggle

### Browse / Inspector

- [ ] Tokens list after Refresh
- [ ] Search panel is the first block; focus lands in the search field when Browse opens
- [ ] Typing part of a name/path/description narrows the list instantly (client-side)
- [ ] Type / Layer / Collection filters combine with the query; Sort changes list order
- [ ] Result count shows `N of M`; empty query+filters with tokens → «No matches»
- [ ] Selecting a token fills Inspector
- [ ] Structured groups by layer; Free by collection

### CRUD

- [ ] Create collection
- [ ] Create mode
- [ ] Create token (COLOR / FLOAT)
- [ ] Edit value per mode
- [ ] Create alias + see chain / warning if cross-layer
- [ ] Rename + delete token

### Export

- [ ] Multi-select formats download multiple files
- [ ] Preview pane updates
- [ ] Per-mode packing produces manifest when selected

### Import

- [ ] Dry-run shows create/update/unchanged/conflict
- [ ] Apply with skip conflicts does not wipe conflicts
- [ ] Broken alias rows are skipped safely

### Canvas bridge (Phase 6)

- [ ] Select layer with variable fill → Canvas tab lists binding
- [ ] Reveal token opens Browse/Inspector for that variable
- [ ] Bind COLOR token to selection fill or stroke
- [ ] Unbind removes fill/stroke color binding (or clear error)
- [ ] Link alias: two clicks From → To creates alias; Esc cancels
- [ ] COLOR swatch grid in Inspector sets alias
- [ ] Find on canvas selects matching nodes or reports empty honestly

## Ship gate

- [ ] `npm run typecheck`
- [ ] `npm test`
- [ ] `npm run build`
- [ ] Full path: create → alias → multi-export → import dry-run → apply
- [ ] Canvas path: select → reveal → bind → link → find on canvas
- [ ] README troubleshooting matches observed failures
