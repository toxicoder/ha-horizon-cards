import { describe, expect, it } from "vitest";
import { html } from "lit";
import { customElement } from "lit/decorators.js";
import { HorizonBaseCard } from "./base-card";
import type { HorizonBaseConfig } from "../types";
import { makeEntity, makeHass, renderFixture } from "../testing/hass";

@customElement("horizon-test-card")
class TestCard extends HorizonBaseCard<HorizonBaseConfig> {
  renderCount = 0;

  protected renderContent(): unknown {
    this.renderCount += 1;
    return html`
      <div class="content">
        ${this.renderScene({ scene: "sofa" })}
        ${this.renderActionOrb({ icon: "mdi:power", active: true })}
        ${this.renderStatus({ text: "2 of 4 on", tone: "success" })}
      </div>
    `;
  }

  /** Test hook: fire the configured tap action the way a user tap would. */
  triggerTap(): void {
    this.runAction(this._config?.tap_action);
  }
}

function createCard(): TestCard {
  return document.createElement("horizon-test-card") as TestCard;
}

function getConfig(card: TestCard): HorizonBaseConfig | undefined {
  return (card as unknown as { _config?: HorizonBaseConfig })._config;
}

describe("HorizonBaseCard", () => {
  it("exposes the default Lovelace grid metrics", () => {
    const card = createCard();
    expect(card.getCardSize()).toBe(2);
    expect(card.getGridOptions()).toEqual({ columns: 6, rows: 2 });
  });

  it("offers a stub config and defers the visual editor", () => {
    expect(TestCard.getStubConfig()).toEqual({ entity: "" });
    expect(TestCard.getConfigElement()).toBeUndefined();
  });

  it("rejects a missing config object", () => {
    const card = createCard();
    expect(() => card.setConfig(null as unknown as HorizonBaseConfig)).toThrow(
      /Invalid configuration/
    );
    expect(() => card.setConfig(undefined as unknown as HorizonBaseConfig)).toThrow(
      /Invalid configuration/
    );
    expect(() => card.setConfig([] as unknown as HorizonBaseConfig)).toThrow(
      /Invalid configuration/
    );
  });

  it("rejects an action object without an action key", () => {
    const card = createCard();
    expect(() => card.setConfig({ tap_action: {} } as unknown as HorizonBaseConfig)).toThrow(
      /Invalid card configuration/
    );
  });

  it("accepts the Home Assistant confirmation field on an action", () => {
    const card = createCard();
    expect(() =>
      card.setConfig({
        entity: "light.kitchen",
        tap_action: { action: "toggle", confirmation: { text: "Turn it off?" } },
      })
    ).not.toThrow();
    expect(getConfig(card)?.tap_action?.confirmation).toEqual({ text: "Turn it off?" });
  });

  it("rejects invalid values with a message that names the path", () => {
    const card = createCard();
    expect(() =>
      card.setConfig({ tap_action: { action: "bogus" } } as unknown as HorizonBaseConfig)
    ).toThrow(/Invalid card configuration: At path: tap_action\.action/);
    expect(() => card.setConfig({ entity: 123 } as unknown as HorizonBaseConfig)).toThrow(
      /Invalid card configuration/
    );
    expect(() =>
      card.setConfig({ appearance: { layout: "diagonal" } } as unknown as HorizonBaseConfig)
    ).toThrow(/Invalid card configuration/);
  });

  it("accepts domain-specific keys the base schema does not know", () => {
    const card = createCard();
    expect(() =>
      card.setConfig({
        illustration: "sofa",
        image: "https://example.invalid/room.png",
      } as unknown as HorizonBaseConfig)
    ).not.toThrow();
  });

  it("defaults the tap action to more-info and keeps a provided one", () => {
    const card = createCard();
    card.setConfig({ entity: "light.kitchen" });
    expect(getConfig(card)?.tap_action).toEqual({ action: "more-info" });

    // An explicitly-undefined action is absent, not a clobbered default.
    const explicit = createCard();
    explicit.setConfig({ entity: "light.kitchen", tap_action: undefined });
    expect(getConfig(explicit)?.tap_action).toEqual({ action: "more-info" });

    const other = createCard();
    other.setConfig({ entity: "light.kitchen", tap_action: { action: "toggle" } });
    expect(getConfig(other)?.tap_action).toEqual({ action: "toggle" });
  });

  it("holds the card back until hass arrives instead of flashing not-found", async () => {
    const card = createCard();
    card.setConfig({ entity: "light.kitchen" });
    await renderFixture(card);
    expect(card.shadowRoot?.textContent).not.toContain("Entity not found");

    // hass arrives but the entity is still missing: now the not-found state is correct.
    card.hass = makeHass();
    await card.updateComplete;
    expect(card.shadowRoot?.textContent).toContain("Entity not found");
  });

  it("renders the not-found state when the entity is missing", async () => {
    const card = createCard();
    card.setConfig({ entity: "light.kitchen" });
    card.hass = makeHass();
    await renderFixture(card);
    expect(card.shadowRoot?.querySelector("ha-card")).toBeTruthy();
    expect(card.shadowRoot?.textContent).toContain("Entity not found");
    expect(card.renderCount).toBe(0);
  });

  it("renders the content once the entity resolves", async () => {
    const card = createCard();
    card.setConfig({ entity: "light.kitchen" });
    await renderFixture(card);
    card.hass = makeHass({ "light.kitchen": makeEntity("light.kitchen", "on") });
    await card.updateComplete;
    expect(card.shadowRoot?.querySelector("ha-card .content")).toBeTruthy();
    expect(card.renderCount).toBe(1);
  });

  it("renders the shared helper elements", async () => {
    const card = createCard();
    card.setConfig({ entity: "light.kitchen", name: "Kitchen" });
    card.hass = makeHass({ "light.kitchen": makeEntity("light.kitchen", "on") });
    await renderFixture(card);
    const root = card.shadowRoot;
    expect(root?.querySelector("horizon-scene")).toBeTruthy();
    expect(root?.querySelector("horizon-action-orb")).toBeTruthy();
    expect(root?.querySelector("horizon-status-chip")).toBeTruthy();
  });

  it("re-renders only when the tracked entity changes", async () => {
    const card = createCard();
    card.setConfig({ entity: "light.kitchen" });
    const entity = makeEntity("light.kitchen", "on");
    card.hass = makeHass({ "light.kitchen": entity });
    await renderFixture(card);
    const afterFirst = card.renderCount;
    expect(afterFirst).toBe(1);

    // Same entity object in a fresh hass: nothing about the tracked state changed.
    card.hass = makeHass({ "light.kitchen": entity });
    await card.updateComplete;
    expect(card.renderCount).toBe(afterFirst);

    // A new state must re-render exactly once.
    card.hass = makeHass({ "light.kitchen": makeEntity("light.kitchen", "off") });
    await card.updateComplete;
    expect(card.renderCount).toBe(afterFirst + 1);
  });

  it("re-renders when the dark-mode flag flips", async () => {
    const card = createCard();
    card.setConfig({ entity: "light.kitchen" });
    const entity = makeEntity("light.kitchen", "on");
    card.hass = makeHass({ "light.kitchen": entity });
    await renderFixture(card);
    const afterFirst = card.renderCount;

    // Same entity, theme-only change: the flag rides the state key, so this re-renders.
    card.hass = { ...makeHass({ "light.kitchen": entity }), themes: { dark_mode: true } };
    await card.updateComplete;
    expect(card.renderCount).toBe(afterFirst + 1);
  });

  it("runs the configured tap action through the shared handler", async () => {
    const card = createCard();
    card.setConfig({ entity: "light.kitchen", tap_action: { action: "toggle" } });
    const hass = makeHass({ "light.kitchen": makeEntity("light.kitchen", "on") });
    card.hass = hass;
    await renderFixture(card);
    card.triggerTap();
    // The handler also fires haptic feedback, so assert the call, never the call count.
    expect(hass.callService).toHaveBeenCalledWith("homeassistant", "toggle", {
      entity_id: "light.kitchen",
    });
  });

  it("opens the more-info dialog for the default tap action", async () => {
    const card = createCard();
    card.setConfig({ entity: "light.kitchen" });
    const events: CustomEvent[] = [];
    card.addEventListener("hass-more-info", (event) => events.push(event as CustomEvent));
    card.hass = makeHass({ "light.kitchen": makeEntity("light.kitchen", "on") });
    await renderFixture(card);
    card.triggerTap();
    expect(events).toHaveLength(1);
    expect(events[0]?.detail.entityId).toBe("light.kitchen");
  });

  it("no-ops an action when hass has not arrived", () => {
    const card = createCard();
    card.setConfig({ entity: "light.kitchen", tap_action: { action: "toggle" } });
    expect(() => card.triggerTap()).not.toThrow();
  });
});