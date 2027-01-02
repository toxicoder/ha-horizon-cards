# Implementation Status

This file tracks what is implemented vs. what still needs work. Update it as phases complete.

## Done — Foundation (issue #1, PR #30)

- Build, test, and CI tooling: Rollup bundle, vitest + jsdom suite, strict TypeScript
  (including `noUncheckedIndexedAccess`), GitHub Actions CI (#28)
- Design system tokens in `src/shared/styles.ts` with Home Assistant-native fallbacks
  for colors, spacing, radii, and type sizes (#9)
- Action handling utility in `src/utils/actions.ts`: tap/hold/double-tap, url,
  more-info, toggle, call-service, fire-dom, and guarded haptic feedback (#7)
- Shared components: `horizon-scene`, `horizon-status-chip`, `horizon-action-orb`,
  and `horizon-layout`, all registered in the bundle (#8)
- `HorizonBaseCard` in `src/base/base-card.ts`: superstruct config validation,
  `getGridOptions`, visual editor element and stub config, `hass`/state-object
  tracking with re-render gating, dark-mode flag, render helpers for scene/orb/chip,
  and an entity-not-found state (#6)
- Room and light cards render with the composed design system
- Registration helper and `src/index.ts` bundle entry
- Test suite: 10 files, 64 tests covering tokens, actions, components, base card,
  and card style composition

## Remaining

### Phase 2 — Core cards (epic #2)
- Full Room Card: light aggregation, status chips, illustration (#10)
- Full Light Card: brightness, color, color temperature, effects (#11)
- Climate Card: setpoint, current temperature, HVAC mode, fan/swing when available (#12)

### Phase 3 — Remaining entity cards (epic #3)
- Media Player (#13), Lock (#14), Alarm Control Panel (#15), Person (#16),
  Cover (#17), Fan (#18), Vacuum (#19), Sensor (#20), Weather (#21),
  Update (#22), Template (#23)

### Phase 4 — Visual editors (epic #4)
- Visual editors for all cards (#24)

### Phase 5 — Polish, localization, distribution (epic #5)
- Localization scaffolding (#25)
- Example dashboard templates (#26)
- HACS / Marketplace readiness (#27)

### Known gaps
- Lovelace `confirmation` actions are accepted for compatibility but the confirm
  dialog itself is not rendered yet

Follow `docs/TECHNICAL_DESIGN.md`, `docs/DESIGN_SYSTEM.md`, `docs/CARDS.md`, and
`AGENTS.md` when completing the remaining work.