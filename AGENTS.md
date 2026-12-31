# AGENTS.md

Instructions for AI coding agents working on Horizon Cards.

## Project Goal

Build a production-quality Lovelace custom card pack that matches the Horizon design language defined in the technical design doc. Every popular Home Assistant entity domain should have a dedicated card. The pack must feel cohesive, room-first, and atmospheric.

## Source of Truth

1. **`docs/TECHNICAL_DESIGN.md`** — primary specification. Implement exactly what is described there.
2. **`docs/DESIGN_SYSTEM.md`** — colors, spacing, typography, component anatomy.
3. **`docs/CARDS.md`** — per-card config schema, behavior, and editor requirements.
4. **`docs/images/`** — visual reference mockups.

If the design doc and code disagree, update the code to match the design doc unless the design doc is clearly incomplete.

## Architecture Rules

- All cards extend `HorizonBaseCard` from `src/base/base-card.ts`.
- Use Lit 3 + TypeScript.
- Prefer composition of shared components (`horizon-action-orb`, `horizon-status-chip`, `horizon-scene`) over one-off rendering.
- Every card must implement:
  - `setConfig`
  - `getGridOptions()` (Sections view)
  - `static getConfigElement()`
  - `static getStubConfig()`
- Register every card in `src/index.ts` via the `registerHorizonCard` helper.
- Use `ha-card` as the outer container.
- Support standard Lovelace actions (`tap_action`, `hold_action`, `double_tap_action`).
- Use `hass.formatEntityState` / `hass.formatEntityName` for all user-facing state text.
- Clean up all subscriptions in `disconnectedCallback`.

## Coding Conventions

- TypeScript strict mode.
- No `any` unless unavoidable; prefer typed config interfaces.
- Config validation with `superstruct` (already a dependency in the skeleton).
- CSS via Lit `static styles` and CSS custom properties defined in the design system.
- File naming: `src/cards/<domain>/<domain>-card.ts` and matching editor.
- Prefer small, focused PRs that complete one card or shared component at a time.

## Implementation Order (recommended)

1. Finish shared components (`horizon-action-orb`, `horizon-scene`, `horizon-status-chip`, layout containers).
2. Complete `HorizonBaseCard` action handling and appearance options.
3. Implement Room Card (highest priority — primary UX).
4. Implement Light Card + Climate Card.
5. Remaining domain cards in the order listed in `docs/CARDS.md`.
6. Visual editors for each card.
7. Localization scaffolding.
8. Bundle and HACS metadata.

## Testing & Verification

- Manual: load `dist/horizon-cards.js` as a Lovelace resource and verify in both Sections and masonry views.
- Confirm every card appears in the card picker.
- Verify `getGridOptions` produces sensible layouts.
- Check light/dark theme compatibility via CSS variables.

## What Not To Do

- Do not invent new visual styles that diverge from the dusk gradient + illustration language.
- Do not hard-code entity IDs or assume specific area names.
- Do not skip the visual editor for a card.
- Do not break the public config schemas once documented.

## Useful Commands

```bash
npm run build          # production bundle
npm run dev            # watch
npm run typecheck
```

When in doubt, re-read `docs/TECHNICAL_DESIGN.md` before writing new code.
