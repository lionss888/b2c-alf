# Token model

## Free view

Mirrors Figma Variable names as a path tree (`a/b/c`). No layer enforcement. Ideal for exploratory or inherited files.

## Structured view

Groups tokens by **layer tag**:

| Layer | Intent | Typical aliases |
|-------|--------|-----------------|
| Primitive | Raw values | None / other primitives |
| Semantic | Meaning in context | → Primitive |
| Component | Component-specific | → Semantic (preferred) |
| Untagged | Not classified | Soft rules skipped |

### How tags are assigned

1. Explicit tag from Inspector (stored as `[layer:…]` in the variable description)
2. Else path prefix: `primitive/`, `semantic/`, `component/` (and common aliases)
3. Else `untagged`

### Soft validation

Alias edits may show a warning (e.g. Primitive → Semantic). Warnings never block Free mode and do not prevent saving in Structured mode.

## Modes / themes

Modes are first-class Figma modes on a collection. Export can pack **single** combined output or **per-mode** files with a manifest.
