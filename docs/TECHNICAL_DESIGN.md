# Horizon Cards — Technical Design

This document is the complete specification for building the Horizon card collection. An implementer (human or AI agent) should be able to produce a fully working, production-quality pack by following this document together with the design system and card reference.

## 1. Goals

- Room-first UX: areas and scenes are the primary interaction surface.
- Atmospheric visual language: dusk gradients, soft illustrations, generous radius.
- Complete coverage of popular Home Assistant entity domains.
- Excellent Sections-view support and visual editors.
- Cohesive shared component library so every card feels like part of the same family.

## 2. Technology Stack

- TypeScript 5 (strict)
- Lit 3 (`LitElement`, `html`, `css`)
- superstruct for config validation
- Rollup for bundling into a single ES module
- Home Assistant Lovelace custom card API

## 3. Repository Structure

```
src/
├── index.ts                 # registers all cards
├── base/
│   ├── base-element.ts
│   └── base-card.ts
├── shared/
│   ├── action-orb.ts
│   ├── scene.ts
│   ├── status-chip.ts
│   ├── layout.ts
│   └── styles.ts
├── cards/
│   ├── room/
│   ├── light/
│   ├── climate/
│   ├── media-player/
│   ├── lock/
│   ├── alarm/
│   ├── person/
│   ├── cover/
│   ├── fan/
│   ├── vacuum/
│   ├── sensor/
│   ├── weather/
│   ├── update/
│   └── template/
├── utils/
│   ├── actions.ts
│   ├── appearance.ts
│   ├── colors.ts
│   └── register.ts
└── types/
    └── index.ts
```

## 4. Core Interfaces

```ts
export interface HorizonActionConfig {
  action: "more-info" | "toggle" | "navigate" | "url" | "perform-action" | "none";
  navigation_path?: string;
  url_path?: string;
  perform_action?: string;
  data?: Record<string, unknown>;
}

export interface HorizonAppearanceConfig {
  layout?: "horizontal" | "vertical";
  fill_container?: boolean;
  primary_info?: "name" | "state" | "last-changed" | "none";
  secondary_info?: "name" | "state" | "last-changed" | "none";
}

export interface HorizonBaseConfig {
  entity?: string;
  name?: string;
  icon?: string;
  area?: string;
  tap_action?: HorizonActionConfig;
  hold_action?: HorizonActionConfig;
  double_tap_action?: HorizonActionConfig;
  appearance?: HorizonAppearanceConfig;
}
```

All domain-specific configs extend `HorizonBaseConfig`.

## 5. Base Classes

### HorizonBaseElement

Extends `LitElement`. Provides:

- `hass` property
- Shared CSS custom properties consumption
- Dark-mode awareness via `hass.themes`

### HorizonBaseCard<T extends HorizonBaseConfig>

Extends `HorizonBaseElement` and implements `LovelaceCard`.

Responsibilities:

- Store `_config` and `_stateObj`
- `setConfig(config)`: validate with superstruct, merge defaults (tap_action defaults to more-info)
- `hass` setter: resolve entity, trigger update only when relevant state changes
- `getCardSize()` and `getGridOptions()` defaults
- Action handling via `handleAction` utility
- Common render helpers: `renderScene()`, `renderActionOrb()`, `renderStatus()`
- Error / not-found rendering

## 6. Shared Components

### horizon-action-orb

Circular button used for primary quick actions (light toggle, lock, play, etc.).

Props: `icon`, `active`, `color`, `size` ("s" | "m" | "l")

Emits `action` event on click. Stops propagation so parent card actions are not triggered.

### horizon-scene

Renders either:

- A configured illustration key (maps to built-in SVG scenes: sofa, bed, kitchen, gym, theater, etc.)
- A user-supplied image URL
- Fallback MDI icon in a shaped container

### horizon-status-chip

Small pill showing secondary status (e.g. "2 of 4 on", "71°").

### horizon-layout

Handles horizontal vs vertical arrangement of scene + info + controls.

## 7. Card Specifications

See `docs/CARDS.md` for full config schemas. High-level summary:

| Card | Tag | Primary Use | Key Features |
|------|-----|-------------|--------------|
| Room | `horizon-room-card` | Area overview | Illustration, aggregated light status, navigate action |
| Light | `horizon-light-card` | light.* | Brightness, color, color_temp, effect |
| Climate | `horizon-climate-card` | climate.* | Temp, modes, fan, swing |
| Media Player | `horizon-media-player-card` | media_player.* | Art, transport, volume |
| Lock | `horizon-lock-card` | lock.* | Lock/unlock orb |
| Alarm | `horizon-alarm-control-panel-card` | alarm_control_panel.* | Arm modes |
| Person | `horizon-person-card` | person.* | Presence, picture |
| Cover | `horizon-cover-card` | cover.* | Position, tilt |
| Fan | `horizon-fan-card` | fan.* | Percentage, direction |
| Vacuum | `horizon-vacuum-card` | vacuum.* | Status, start/return |
| Sensor | `horizon-sensor-card` | sensor.* / binary_sensor.* | Value + unit, optional graph |
| Weather | `horizon-weather-card` | weather.* | Current + forecast chips |
| Update | `horizon-update-card` | update.* | Version, install |
| Template | `horizon-template-card` | Any | Full templating |

## 8. Registration

Every card must call:

```ts
registerHorizonCard({
  type: "horizon-room-card",
  name: "Horizon Room",
  description: "Illustrated room overview card",
});
```

This pushes to `window.customCards` and optionally supplies `getEntitySuggestion`.

## 9. Visual Editors

Each card has a matching editor element (`horizon-room-card-editor`, etc.) that:

- Implements `LovelaceCardEditor`
- Uses `ha-form` or custom fields
- Dispatches `config-changed` on updates
- Is loaded lazily via dynamic `import()` inside `getConfigElement()`

## 10. Theming & CSS

All visual properties must use CSS custom properties defined in `docs/DESIGN_SYSTEM.md`. Cards must look correct in both light and dark themes by relying on HA theme variables where possible and Horizon-specific variables with sensible fallbacks.

## 11. Actions

Use the standard Lovelace action handler pattern. Support:

- more-info
- toggle
- navigate
- url
- perform-action
- none

Haptic feedback on mobile when available.

## 12. Layout & Sizing

- Default `getGridOptions()` returns `{ columns: 6, rows: 2 }` for most entity cards.
- Room cards default to `{ columns: 6, rows: 3 }`.
- Summary strips can be full-width.
- Respect `appearance.fill_container`.

## 13. Localization

Scaffold `src/localize/` with English strings. Editors and cards should use a `localize` helper so translations can be added later.

## 14. Build & Distribution

- `npm run build` produces `dist/horizon-cards.js`
- Include a `hacs.json` for HACS/Marketplace
- Version is injected at build time

## 15. Completeness Checklist

An implementation is complete when:

- [ ] All cards listed in section 7 exist and are registered
- [ ] Every card has a working visual editor
- [ ] Shared components are used consistently
- [ ] Room card supports the illustrated scenes shown in the mockups
- [ ] Cards work in both Sections and masonry views
- [ ] Actions, state formatting, and not-found states are handled
- [ ] The pack can be loaded as a single module resource
- [ ] README and this design doc stay in sync with the code

This document, together with the design system and per-card reference, is sufficient to implement the entire collection.
