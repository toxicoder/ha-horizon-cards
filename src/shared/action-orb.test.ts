import { describe, expect, it, vi } from "vitest";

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

  it("dispatches a bubbling action event on click", async () => {
    const orb = document.createElement("horizon-action-orb") as HorizonActionOrb;

    await renderFixture(orb);

    let action: Event | undefined;
    const onAction = (event: Event): void => {
      action = event;
    };
    document.body.addEventListener("action", onAction);
    try {
      orb.click();
    } finally {
      document.body.removeEventListener("action", onAction);
    }

    expect(action?.type).toBe("action");
    expect(action?.bubbles).toBe(true);
  });

  it("stops the click from reaching the card above it", async () => {
    const orb = document.createElement("horizon-action-orb") as HorizonActionOrb;

    await renderFixture(orb);

    const onClick = vi.fn();
    document.body.addEventListener("click", onClick);
    try {
      orb.click();
    } finally {
      document.body.removeEventListener("click", onClick);
    }

    expect(onClick).not.toHaveBeenCalled();
  });

  it("reflects the size on the host so the orb size CSS can key off it", async () => {
    const orb = document.createElement("horizon-action-orb") as HorizonActionOrb;
    orb.size = "l";

    await renderFixture(orb);

    expect(orb.getAttribute("size")).toBe("l");
  });

  it("leaves the size attribute off when no size is configured", async () => {
    const orb = document.createElement("horizon-action-orb") as HorizonActionOrb;

    await renderFixture(orb);

    expect(orb.hasAttribute("size")).toBe(false);
  });

  it("applies a color override as a custom property the orb styles read", async () => {
    const orb = document.createElement("horizon-action-orb") as HorizonActionOrb;
    orb.color = "#4caf50";

    await renderFixture(orb);

    expect(orb.style.getPropertyValue("--horizon-orb-color")).toBe("#4caf50");
  });

  it("clears the color override once the property is unset", async () => {
    const orb = document.createElement("horizon-action-orb") as HorizonActionOrb;
    orb.color = "#4caf50";

    await renderFixture(orb);
    orb.color = undefined;
    await orb.updateComplete;

    expect(orb.style.getPropertyValue("--horizon-orb-color")).toBe("");
  });
});
