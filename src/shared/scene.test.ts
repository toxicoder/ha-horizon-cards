import { describe, expect, it } from "vitest";

import { renderFixture } from "../testing/hass";
// Side-effect import: the bare module import runs the @customElement decorator and registers
// <horizon-scene>. A value import used only in `as` casts would be elided by the compiler,
// leaving the element undefined. The type import below is erased and only names the cast target.
import "./scene";
import type { HorizonScene } from "./scene";

/** The eight built-in illustration keys from docs/DESIGN_SYSTEM.md. */
const SCENE_KEYS = [
  "sofa",
  "bed",
  "kitchen",
  "gym",
  "theater",
  "bathroom",
  "office",
  "dining",
] as const;

function makeScene(): HorizonScene {
  return document.createElement("horizon-scene") as HorizonScene;
}

describe("horizon-scene", () => {
  it("renders an img bound to the configured image URL", async () => {
    const scene = makeScene();
    scene.image = "/local/horizon-scene.jpg";

    await renderFixture(scene);

    const img = scene.shadowRoot?.querySelector("img");
    expect(img).not.toBeNull();
    expect(img?.getAttribute("src")).toBe("/local/horizon-scene.jpg");
  });

  it("prefers image over scene and icon", async () => {
    const scene = makeScene();
    scene.image = "/local/first.jpg";
    scene.scene = "sofa";
    scene.icon = "mdi:sofa";

    await renderFixture(scene);

    expect(scene.shadowRoot?.querySelector("img")).not.toBeNull();
    expect(scene.shadowRoot?.querySelector("svg")).toBeNull();
    expect(scene.shadowRoot?.querySelector("ha-icon")).toBeNull();
  });

  it("renders an inline svg for every built-in scene key", async () => {
    for (const key of SCENE_KEYS) {
      const scene = makeScene();
      scene.scene = key;

      await renderFixture(scene);

      const svg = scene.shadowRoot?.querySelector("svg");
      expect(svg, `scene key "${key}"`).not.toBeNull();
      expect(svg?.getAttribute("viewBox")).toBe("0 0 120 80");
    }
  });

  it("renders an ha-icon bound to the configured icon", async () => {
    const scene = makeScene();
    scene.icon = "mdi:lamp";

    await renderFixture(scene);

    const icon = scene.shadowRoot?.querySelector("ha-icon");
    expect(icon).not.toBeNull();
    expect((icon as HTMLElement & { icon?: string }).icon).toBe("mdi:lamp");
  });

  it("falls back to the icon when the scene key is not built in", async () => {
    const scene = makeScene();
    scene.scene = "greenhouse";
    scene.icon = "mdi:flower";

    await renderFixture(scene);

    expect(scene.shadowRoot?.querySelector("svg")).toBeNull();
    const icon = scene.shadowRoot?.querySelector("ha-icon");
    expect(icon).not.toBeNull();
    expect((icon as HTMLElement & { icon?: string }).icon).toBe("mdi:flower");
  });

  it("renders an empty shaped container without error when nothing is set", async () => {
    const scene = makeScene();

    await renderFixture(scene);

    expect(scene.shadowRoot).not.toBeNull();
    expect(scene.shadowRoot?.querySelector("img")).toBeNull();
    expect(scene.shadowRoot?.querySelector("svg")).toBeNull();
    expect(scene.shadowRoot?.querySelector("ha-icon")).toBeNull();
    expect(scene.shadowRoot?.querySelector(".frame")).not.toBeNull();
  });
});