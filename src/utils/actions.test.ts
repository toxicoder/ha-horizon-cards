import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { handleAction } from "./actions";
import { makeHass } from "../testing/hass";

type HassMock = ReturnType<typeof makeHass>;

/** Every `callService` invocation that went to a given domain. */
function callsFor(hass: HassMock, domain: string): unknown[][] {
  return hass.callService.mock.calls.filter((call: unknown[]) => call[0] === domain);
}

/**
 * Every Horizon card routes its tap, hold, and double-tap zones through `handleAction`, so a
 * malformed action or a missing host element must degrade instead of throwing into the UI.
 */
describe("handleAction", () => {
  let hass: HassMock;

  beforeEach(() => {
    hass = makeHass();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("is a safe no-op for an undefined action", () => {
    expect(() => handleAction(undefined, hass)).not.toThrow();
    expect(hass.callService).not.toHaveBeenCalledWith(
      "homeassistant",
      "toggle",
      expect.anything()
    );
  });

  it("is a safe no-op for a `none` action", () => {
    expect(() => handleAction({ action: "none" }, hass, { entityId: "light.kitchen" })).not.toThrow();
    expect(callsFor(hass, "homeassistant")).toHaveLength(0);
  });

  it("toggles the context entity", () => {
    handleAction({ action: "toggle" }, hass, { entityId: "light.kitchen" });

    expect(hass.callService).toHaveBeenCalledWith("homeassistant", "toggle", {
      entity_id: "light.kitchen",
    });
  });

  it("dispatches a bubbling, composed hass-more-info event carrying the entity id", () => {
    const element = document.createElement("div");
    const listener = vi.fn((event: Event) => event);
    element.addEventListener("hass-more-info", listener);

    handleAction({ action: "more-info" }, hass, { element, entityId: "light.kitchen" });

    expect(listener).toHaveBeenCalledTimes(1);
    const event = listener.mock.calls[0]?.[0] as CustomEvent | undefined;
    expect(event?.detail).toEqual({ entityId: "light.kitchen" });
    expect(event?.bubbles).toBe(true);
    expect(event?.composed).toBe(true);
  });

  it("does not throw for more-info when no element is given", () => {
    expect(() =>
      handleAction({ action: "more-info" }, hass, { entityId: "light.kitchen" })
    ).not.toThrow();
  });

  it("pushes the navigation path and fires location-changed", () => {
    const pushState = vi.spyOn(window.history, "pushState").mockImplementation(() => undefined);
    const listener = vi.fn((event: Event) => event);
    window.addEventListener("location-changed", listener);

    handleAction({ action: "navigate", navigation_path: "/lovelace/kitchen" }, hass);

    expect(pushState).toHaveBeenCalledWith(null, "", "/lovelace/kitchen");
    expect(listener).toHaveBeenCalledTimes(1);
    expect((listener.mock.calls[0]?.[0] as CustomEvent | undefined)?.detail).toEqual({
      replace: false,
    });
  });

  it("defaults a navigate action without a path to an empty path", () => {
    const pushState = vi.spyOn(window.history, "pushState").mockImplementation(() => undefined);

    expect(() => handleAction({ action: "navigate" }, hass)).not.toThrow();
    expect(pushState).toHaveBeenCalledWith(null, "", "");
  });

  it("opens a url in a new tab", () => {
    const open = vi.spyOn(window, "open").mockImplementation(() => null);

    handleAction({ action: "url", url_path: "https://example.com" }, hass);

    expect(open).toHaveBeenCalledWith("https://example.com", "_blank");
  });

  it("defaults a url action without a path to an empty path", () => {
    const open = vi.spyOn(window, "open").mockImplementation(() => null);

    expect(() => handleAction({ action: "url" }, hass)).not.toThrow();
    expect(open).toHaveBeenCalledWith("", "_blank");
  });

  it("splits perform_action on the first dot and forwards data and target", () => {
    handleAction(
      {
        action: "perform-action",
        perform_action: "light.turn_on",
        data: { brightness_pct: 40 },
        target: { entity_id: "light.kitchen" },
      },
      hass
    );

    expect(hass.callService).toHaveBeenCalledWith("light", "turn_on", { brightness_pct: 40 }, {
      entity_id: "light.kitchen",
    });
  });

  it("keeps a second dot inside the service name", () => {
    // `splitServiceCall` splits on the first dot only, so everything after it is the service.
    handleAction({ action: "perform-action", perform_action: "homematic.set_value.2" }, hass);

    expect(hass.callService).toHaveBeenCalledWith("homematic", "set_value.2", undefined, undefined);
  });

  it("ignores a malformed perform_action", () => {
    handleAction({ action: "perform-action", perform_action: "turn_on" }, hass);
    handleAction({ action: "perform-action", perform_action: ".turn_on" }, hass);
    handleAction({ action: "perform-action", perform_action: "light." }, hass);

    expect(callsFor(hass, "light")).toHaveLength(0);
    expect(callsFor(hass, "homematic")).toHaveLength(0);
  });

  it("asks for haptic feedback after a handled tap", () => {
    handleAction({ action: "toggle" }, hass, { entityId: "light.kitchen" });

    expect(callsFor(hass, "mobile_app")).toEqual([
      ["mobile_app", "haptic_feedback", { duration: "success" }],
    ]);
  });

  it("swallows a rejecting haptic call so the tap still completes", () => {
    hass.callService.mockImplementation(async (domain: string) => {
      if (domain === "mobile_app") throw new Error("mobile_app is not installed");
    });

    expect(() =>
      handleAction({ action: "toggle" }, hass, { entityId: "light.kitchen" })
    ).not.toThrow();
    expect(hass.callService).toHaveBeenCalledWith("homeassistant", "toggle", {
      entity_id: "light.kitchen",
    });
  });

  it("swallows a synchronously throwing haptic call so the tap still completes", () => {
    hass.callService.mockImplementation(((domain: string) => {
      if (domain === "mobile_app") {
        throw new Error("mobile_app is not installed");
      }
      return Promise.resolve();
    }) as () => Promise<void>);

    expect(() =>
      handleAction({ action: "toggle" }, hass, { entityId: "light.kitchen" })
    ).not.toThrow();
    expect(hass.callService).toHaveBeenCalledWith("homeassistant", "toggle", {
      entity_id: "light.kitchen",
    });
  });
});