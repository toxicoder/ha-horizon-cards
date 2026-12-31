# Dashboard Templates

## Home View (Sections)

```yaml
type: sections
sections:
  - type: grid
    cards:
      - type: custom:horizon-house-header
        name: Main House
        weather: weather.home
      - type: custom:horizon-climate-summary
        entities:
          - entity: climate.main
            name: Main
          - entity: climate.upstairs
            name: Upstairs
  - type: grid
    cards:
      - type: custom:horizon-room-card
        name: Living Room
        area: living_room
        illustration: sofa
      - type: custom:horizon-room-card
        name: Master Bedroom
        area: master_bedroom
        illustration: bed
      # ... more rooms
```

## Category Views

Bottom navigation destinations map to dedicated views:

- **Rooms** → Home view above
- **Lights** → grid of `horizon-light-card`
- **Climate** → grid of `horizon-climate-card` + summary
- **Media** → active media players
- **Access** → locks, alarm, persons
- **Care** → vacuum, updates, buttons/scripts

## Room Detail View

Header scene + aggregated controls + entity cards for the room’s devices.

These templates are reference layouts. Users can compose any combination of Horizon cards inside native Lovelace sections or stacks.
