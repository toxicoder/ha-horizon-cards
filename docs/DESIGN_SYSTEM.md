# Horizon Design System

## Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--horizon-bg` | `linear-gradient(180deg, #2a1a3a 0%, #c47a4a 100%)` | Page / dashboard background |
| `--horizon-card-bg` | `rgba(40, 25, 50, 0.75)` | Card surface |
| `--horizon-card-border` | `rgba(255, 220, 180, 0.12)` | Subtle border |
| `--horizon-text-primary` | `#ffffff` | Titles |
| `--horizon-text-secondary` | `rgba(255,255,255,0.72)` | Subtitles, status |
| `--horizon-accent` | `#f5a623` | Active orbs, highlights |
| `--horizon-accent-soft` | `rgba(245, 166, 35, 0.2)` | Orb backgrounds |
| `--horizon-success` | `#4caf50` | Positive states |
| `--horizon-danger` | `#e57373` | Alerts |

Cards must fall back to HA theme variables (`--card-background-color`, `--primary-text-color`, etc.) when Horizon tokens are not defined.

## Radius & Elevation

- Card radius: `28px`
- Orb radius: `50%`
- Chip radius: `999px`
- Soft shadow: `0 8px 24px rgba(0,0,0,0.25)`

## Typography

- Title: `font-size: 1.25rem; font-weight: 700;`
- Subtitle: `font-size: 0.875rem; font-weight: 500; opacity: 0.8;`
- Status: `font-size: 0.75rem;`

## Spacing

- Card padding: `16px`
- Gap between scene and text: `12px`
- Orb size default: `40px`

## Illustration Style

Room and scene illustrations should be:

- Soft, slightly isometric or flat-illustrated
- Warm lighting
- Minimal detail, recognizable silhouettes
- Consistent color temperature with the dusk palette

Built-in scene keys: `sofa`, `bed`, `kitchen`, `gym`, `theater`, `bathroom`, `office`, `dining`.

## Component Anatomy

```
┌────────────────────────────────┐
│  [Scene / Illustration]    [Orb]│
│                                 │
│  Title                          │
│  Subtitle · Status              │
└────────────────────────────────┘
```
