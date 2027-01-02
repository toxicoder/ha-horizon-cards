/**
 * Shared test helpers.
 *
 * `makeHass` builds a typed `HomeAssistant` mock whose `callService` is a vitest spy so tests can
 * assert the service calls a card fires. `makeEntity` builds a state object with a friendly name
 * and timestamped context. `renderFixture` attaches a Lit element and awaits its first update so
 * tests can inspect the rendered shadow root.
 *
 * This module is test-only: it is never imported by `src/index.ts`, so it is excluded from the
 * shipped bundle and from the coverage gate.
 */
import { vi } from "vitest";
import type { LitElement } from "lit";
import type { HassEntity, HomeAssistant } from "../types/home-assistant";

/** Build a state object. Attributes default to a friendly name derived from the entity id. */
export function makeEntity(
  entityId: string,
  state: string,
  attributes: Record<string, unknown> = {}
): HassEntity {
  const now = new Date().toISOString();
  return {
    entity_id: entityId,
    state,
    attributes: { friendly_name: entityId.split(".")[1] ?? entityId, ...attributes },
    last_changed: now,
    last_updated: now,
    context: { id: Math.random().toString(36).slice(2, 10) },
  };
}

export interface HassMock extends HomeAssistant {
  /** Spy over `callService`; assert with `expect(hass.callService).toHaveBeenCalledWith(...)`. */
  callService: ReturnType<typeof vi.fn>;
}

/** Build a `HomeAssistant` mock from a map of entity id to state. */
export function makeHass(entities: Record<string, HassEntity> = {}): HassMock {
  const formatName = (stateObj: HassEntity | string): string =>
    typeof stateObj === "string"
      ? (entities[stateObj]?.attributes.friendly_name as string) ?? stateObj
      : (stateObj.attributes.friendly_name as string) ?? stateObj.entity_id;

  const formatState = (stateObj: HassEntity | string): string => {
    const entity = typeof stateObj === "string" ? entities[stateObj] : stateObj;
    if (!entity) return "unknown";
    if (entity.state === "unavailable" || entity.state === "unknown") return entity.state;
    return entity.state;
  };

  return {
    states: { ...entities },
    config: {
      version: "2025.1.0",
      unit_system: { length: "km", mass: "g", temperature: "°C" },
    },
    locale: {
      language: "en",
      number_format: "decimal",
      time_format: "24hour",
      date_format: "MDY",
    },
    callService: vi.fn(async () => undefined),
    formatDate: (date: Date) => date.toISOString().slice(0, 10),
    formatDateTime: (date: Date | string) =>
      (typeof date === "string" ? new Date(date) : date).toISOString(),
    formatEntityState: formatState,
    formatEntityName: formatName,
    formatEntityAttributeValue: (stateObj: HassEntity | string, attribute: string) => {
      const entity = typeof stateObj === "string" ? entities[stateObj] : stateObj;
      const value = entity?.attributes[attribute];
      return value === undefined ? undefined : String(value);
    },
    localize: (key: string) => key,
  };
}

/** Attach a Lit element to the document and resolve once it has rendered. */
export async function renderFixture<T extends LitElement>(element: T): Promise<T> {
  document.body.appendChild(element);
  await element.updateComplete;
  return element;
}
