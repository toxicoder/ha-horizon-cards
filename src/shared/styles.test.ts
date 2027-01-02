import { describe, expect, it } from "vitest";
import { CSSResult, LitElement } from "lit";

import { renderFixture } from "../testing/hass";
import { horizonBaseStyles, horizonTheme } from "./styles";

/**
 * Token names from docs/DESIGN_SYSTEM.md. Checked by name so a dropped token fails here instead of
 * surfacing later as an unstyled card. Each assertion carries the trailing `:` because
 * `--horizon-accent` is a prefix of `--horizon-accent-soft` and would otherwise pass on either.
 */
const TOKENS = [
  "--horizon-bg",
  "--horizon-card-bg",
  "--horizon-card-border",
  "--horizon-text-primary",
  "--horizon-text-secondary",
  "--horizon-accent",
  "--horizon-accent-soft",
  "--horizon-success",
  "--horizon-danger",
  "--horizon-radius",
  "--horizon-orb-size",
  "--horizon-chip-radius",
  "--horizon-shadow",
  "--horizon-card-padding",
  "--horizon-gap",
  "--horizon-title-size",
  "--horizon-subtitle-size",
  "--horizon-status-size",
];

describe("horizonTheme", () => {
  it("is a defined lit css result", () => {
    expect(horizonTheme).toBeInstanceOf(CSSResult);
    expect(horizonTheme.cssText).toContain(":host");
  });

  it("defines every design-system token on :host", () => {
    for (const token of TOKENS) {
      expect(horizonTheme.cssText).toContain(`${token}:`);
    }
  });

  it("keeps the documented values", () => {
    expect(horizonTheme.cssText).toContain("--horizon-bg: linear-gradient(180deg, #2a1a3a 0%, #c47a4a 100%)");
    expect(horizonTheme.cssText).toContain("--horizon-card-border: rgba(255, 220, 180, 0.12)");
    expect(horizonTheme.cssText).toContain("--horizon-text-primary: var(--primary-text-color, #ffffff)");
    expect(horizonTheme.cssText).toContain(
      "--horizon-text-secondary: var(--secondary-text-color, rgba(255, 255, 255, 0.72))"
    );
    expect(horizonTheme.cssText).toContain("--horizon-accent: #f5a623");
    expect(horizonTheme.cssText).toContain("--horizon-accent-soft: rgba(245, 166, 35, 0.2)");
    expect(horizonTheme.cssText).toContain("--horizon-success: #4caf50");
    expect(horizonTheme.cssText).toContain("--horizon-danger: #e57373");
    expect(horizonTheme.cssText).toContain("--horizon-radius: 28px");
    expect(horizonTheme.cssText).toContain("--horizon-orb-size: 40px");
    expect(horizonTheme.cssText).toContain("--horizon-chip-radius: 999px");
    expect(horizonTheme.cssText).toContain("--horizon-shadow: 0 8px 24px rgba(0,0,0,0.25)");
    expect(horizonTheme.cssText).toContain("--horizon-card-padding: 16px");
    expect(horizonTheme.cssText).toContain("--horizon-gap: 12px");
    expect(horizonTheme.cssText).toContain("--horizon-title-size: 1.25rem");
    expect(horizonTheme.cssText).toContain("--horizon-subtitle-size: 0.875rem");
    expect(horizonTheme.cssText).toContain("--horizon-status-size: 0.75rem");
  });

  it("falls back to a Home Assistant theme variable where one exists", () => {
    expect(horizonTheme.cssText).toContain("--horizon-card-bg: var(--card-background-color,");
    expect(horizonTheme.cssText).toContain("--horizon-text-primary: var(--primary-text-color,");
    expect(horizonTheme.cssText).toContain("--horizon-text-secondary: var(--secondary-text-color,");
  });
});

describe("horizonBaseStyles", () => {
  it("styles the ha-card surface from the tokens", () => {
    const text = horizonBaseStyles.cssText;
    expect(text).toContain("ha-card {");
    expect(text).toContain("border-radius: var(--horizon-radius,");
    expect(text).toContain("border: 1px solid var(--horizon-card-border,");
    expect(text).toContain("box-shadow: var(--horizon-shadow,");
    expect(text).toContain("padding: var(--horizon-card-padding,");
    expect(text).toContain("color: var(--horizon-text-primary,");
  });
});

describe("composition", () => {
  /**
   * Both templates have to work as `static styles` on a card, which is the only way a consumer
   * reaches them. jsdom has no `adoptedStyleSheets`, so Lit commits them as `<style>` elements in
   * the shadow root and the text is readable back.
   */
  it("applies to a card that composes both templates", async () => {
    class StylesFixture extends LitElement {
      static override styles = [horizonTheme, horizonBaseStyles];
    }
    customElements.define("horizon-styles-fixture", StylesFixture);

    const fixture = document.createElement("horizon-styles-fixture") as StylesFixture;
    await renderFixture(fixture);

    const text = Array.from(fixture.shadowRoot?.querySelectorAll("style") ?? [])
      .map((style) => style.textContent ?? "")
      .join("\n");
    expect(text).toContain("--horizon-accent:");
    expect(text).toContain("ha-card {");
  });
});