/**
 * Design-system CSS tokens (docs/DESIGN_SYSTEM.md, issue #9).
 *
 * `horizonTheme` declares every `--horizon-*` custom property on `:host`, falling back to a Home
 * Assistant theme variable where one exists so a card keeps its HA theme colors. `horizonBaseStyles`
 * is the shared card surface those tokens drive. Both are plain `css` templates: this module renders
 * nothing and registers nothing, so cards compose them with
 * `static override styles = [horizonTheme, horizonBaseStyles]`.
 *
 * Card-specific rules stay in the card: only tokens and the common surface live here.
 */
import { css } from "lit";

/** Every design-system token, defined on the host of whatever composes it. */
export const horizonTheme = css`
  :host {
    --horizon-bg: linear-gradient(180deg, #2a1a3a 0%, #c47a4a 100%);
    --horizon-card-bg: var(--card-background-color, rgba(40, 25, 50, 0.75));
    --horizon-card-border: rgba(255, 220, 180, 0.12);
    --horizon-text-primary: var(--primary-text-color, #ffffff);
    --horizon-text-secondary: var(--secondary-text-color, rgba(255, 255, 255, 0.72));
    --horizon-accent: #f5a623;
    --horizon-accent-soft: rgba(245, 166, 35, 0.2);
    --horizon-success: #4caf50;
    --horizon-danger: #e57373;
    --horizon-radius: 28px;
    --horizon-orb-size: 40px;
    --horizon-chip-radius: 999px;
    --horizon-shadow: 0 8px 24px rgba(0,0,0,0.25);
    --horizon-card-padding: 16px;
    --horizon-gap: 12px;
    --horizon-title-size: 1.25rem;
    --horizon-subtitle-size: 0.875rem;
    --horizon-status-size: 0.75rem;
  }
`;

/** The `ha-card` shell every card renders inside, styled from the tokens above. */
export const horizonBaseStyles = css`
  ha-card {
    border-radius: var(--horizon-radius, 28px);
    background: var(--horizon-card-bg, rgba(40, 25, 50, 0.75));
    border: 1px solid var(--horizon-card-border, rgba(255, 220, 180, 0.12));
    box-shadow: var(--horizon-shadow, 0 8px 24px rgba(0,0,0,0.25));
    padding: var(--horizon-card-padding, 16px);
    color: var(--horizon-text-primary, #ffffff);
  }
`;