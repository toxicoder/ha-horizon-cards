# Horizon Cards

A room-first, atmospheric custom card collection for Home Assistant Lovelace.

Horizon treats areas and scenes as the primary interface. Entities live one layer below rooms. The visual language is warm dusk gradients, soft illustrated scenes, and generous radius.

## Mockups

### Home Dashboard
![Home Dashboard](docs/images/dashboard-home.jpg)

### Room Card
![Room Card](docs/images/room-card.jpg)

### Entity Cards
![Entity Cards](docs/images/entity-cards.jpg)

## Features

- Room-centric organization with illustrated scene cards
- Full set of entity cards for every common domain
- Shared design system (colors, radius, action orbs, chips)
- Sections-view and masonry support
- Visual editors for every card
- Built with Lit + TypeScript

## Installation

### HACS (recommended once published)

1. Add this repository as a custom HACS frontend repository.
2. Install **Horizon Cards**.
3. Reload the frontend.

### Manual

1. Copy `dist/horizon-cards.js` to `config/www/`.
2. Add as a Lovelace resource:

```yaml
resources:
  - url: /local/horizon-cards.js
    type: module
```

## Quick Start

```yaml
type: custom:horizon-room-card
name: Living Room
area: living_room
illustration: sofa
status: "{{ states('sensor.living_room_lights_on') }} of 4 on"
tap_action:
  action: navigate
  navigation_path: /lovelace/living-room
```

## Documentation

- [Technical Design](docs/TECHNICAL_DESIGN.md) — full specification for implementers
- [Design System](docs/DESIGN_SYSTEM.md)
- [Cards Reference](docs/CARDS.md)
- [Dashboard Templates](docs/DASHBOARD_TEMPLATES.md)
- [AGENTS.md](AGENTS.md) — guidance for AI coding agents

## Development

```bash
npm install
npm run build
npm run dev   # watch mode
```

## License

MIT
