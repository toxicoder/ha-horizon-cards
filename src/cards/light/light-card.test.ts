import { describe, expect, it } from "vitest";

// The side-effect import registers the custom element; a value import used only as a cast target
// would be elided and the element would never be defined.
import "./light-card";
import type { HorizonLightCard } from "./light-card";
import { makeEntity, makeHass, renderFixture } from "../../testing/hass";

describe("HorizonLightCard", () => {
  /**
   * Lit resolves `static styles` off the concrete constructor with no chain walk, so a card that
   * declares its own rules shadows the base group entirely. These assertions are the regression
   * guard for that shadowing (adversary review finding F1 on PR #30).
   */
  it("composes the design system onto the host", async () => {
    const card = document.createElement("horizon-light-card") as HorizonLightCard;
    card.setConfig({ entity: "light.kitchen" });
    card.hass = makeHass({ "light.kitchen": makeEntity("light.kitchen", "on") });
    await renderFixture(card);

    const styleText = Array.from(card.shadowRoot?.querySelectorAll("style") ?? [])
      .map((style) => style.textContent ?? "")
      .join("\n");
    expect(styleText).toContain("--horizon-accent:");
    expect(styleText).toContain("ha-card {");
  });
});