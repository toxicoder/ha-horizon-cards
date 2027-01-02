import { describe, expect, it } from "vitest";

import { renderFixture } from "../testing/hass";
// Side-effect import: the bare module import runs the @customElement decorator and registers
// <horizon-layout>. A value import used only in `as` casts would be elided by the compiler,
// leaving the element undefined. The type import below is erased and only names the cast target.
import "./layout";
import type { HorizonLayout } from "./layout";

/** The shadow-DOM container that carries the arrangement the element renders. */
function containerOf(element: HorizonLayout): HTMLElement {
  const container = element.shadowRoot?.querySelector<HTMLElement>(".regions");
  expect(container).not.toBeNull();
  return container as HTMLElement;
}

describe("horizon-layout", () => {
  it("projects scene, info, and controls into named slots", async () => {
    const layout = document.createElement("horizon-layout") as HorizonLayout;

    await renderFixture(layout);

    const slotNames = Array.from(containerOf(layout).querySelectorAll("slot")).map((slot) =>
      slot.getAttribute("name")
    );
    expect(slotNames).toEqual(["scene", "info", "controls"]);
  });

  it("defaults to the vertical arrangement", async () => {
    const layout = document.createElement("horizon-layout") as HorizonLayout;

    await renderFixture(layout);

    expect(layout.layout).toBeUndefined();
    expect(containerOf(layout).getAttribute("data-layout")).toBe("vertical");
  });

  it("switches the container to the horizontal arrangement", async () => {
    const layout = document.createElement("horizon-layout") as HorizonLayout;
    layout.layout = "horizontal";

    await renderFixture(layout);

    expect(containerOf(layout).getAttribute("data-layout")).toBe("horizontal");
  });

  it("re-arranges when layout changes after the first render", async () => {
    const layout = document.createElement("horizon-layout") as HorizonLayout;
    await renderFixture(layout);
    expect(containerOf(layout).getAttribute("data-layout")).toBe("vertical");

    layout.layout = "horizontal";
    await layout.updateComplete;

    expect(containerOf(layout).getAttribute("data-layout")).toBe("horizontal");
  });
});
