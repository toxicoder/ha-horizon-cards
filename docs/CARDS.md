# Horizon Cards Reference

## Room Card (`horizon-room-card`)

```yaml
type: custom:horizon-room-card
name: Living Room
area: living_room
illustration: sofa          # or image: /local/living-room.jpg
lights:                     # optional entity list for aggregation
  - light.living_room
  - light.living_room_lamp
status: "Main · Lights off" # or template
tap_action:
  action: navigate
  navigation_path: /lovelace/living-room
```

- Aggregates light on/off count when `lights` is provided
- Primary visual is the scene
- Action orb toggles all lights in the room (or a configured group)

## Light Card (`horizon-light-card`)

Supports brightness, color, color_temp, and effects.  
Primary orb toggles. Hold opens more-info or brightness slider.

## Climate Card (`horizon-climate-card`)

Large current temperature, target setpoint, HVAC mode icons.  
Supports fan modes and swing when available.

## Media Player Card (`horizon-media-player-card`)

Artwork or fallback scene, title/artist, transport controls, volume slider.

## Lock Card (`horizon-lock-card`)

Status illustration + lock/unlock orb. Supports code when required.

## Alarm Control Panel Card

Arm home/away/night modes as secondary actions. Large status.

## Person Card

Presence state, optional picture, location secondary info.

## Cover Card

Position slider, open/close/stop, tilt support.

## Fan Card

Percentage control, oscillating, direction.

## Vacuum Card

Status text, start / pause / return orbs.

## Sensor Card

Value + unit, optional icon, last-changed secondary.

## Weather Card

Current condition illustration, temperature, forecast chips.

## Update Card

Installed vs latest version, install action.

## Template Card

Full support for primary, secondary, icon, and color templates using HA's render template API.  
Used for any entity or custom status that does not have a dedicated card.

All cards accept the common `appearance`, `tap_action`, `hold_action`, and `double_tap_action` options.
