import { describe, expect, it } from "vitest";

import { renderFixture } from "../testing/hass";
// Side-effect import: the bare module import runs the @customElement decorator and registers
// <horizon-action-orb>. A value import used only in `as` casts would be elided by the compiler,
// leaving the element undefined. The type import below is erased and only names the cast target.
import "./action-orb";
import type { HorizonActionOrb } from "./action-orb";

/**
 * Smoke test for the Lit + jsdom rendering path. If this passes, every card's shadow-DOM render
 * can be unit tested the same way: create the element, set reactive properties, await the fixture,
 * then assert on the shadow root.
 */
describe("horizon-action-orb", () => {
  it("renders an ha-icon bound to the configured icon", async () => {
    const orb = document.createElement("horizon-action-orb") as HorizonActionOrb;
    orb.icon = "mdi:lightbulb";
    orb.active = true;

    await renderFixture(orb);

    const icon = orb.shadowRoot?.querySelector("ha-icon");
    expect(icon).not.toBeNull();
    expect((icon as HTMLElement & { icon?: string }).icon).toBe("mdi:lightbulb");
  });

  it("reflects the active state on the host", async () => {
    const orb = document.createElement("horizon-action-orb") as HorizonActionOrb;
    orb.active = true;

    await renderFixture(orb);

    expect(orb.hasAttribute("active")).toBe(true);
  });
});
