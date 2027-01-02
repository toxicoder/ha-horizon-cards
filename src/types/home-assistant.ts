/**
 * Minimal Home Assistant frontend types.
 *
 * These cover the slice of the `hass` object and state objects the Horizon cards consume. They
 * are deliberately a subset of the full Home Assistant types: enough for strong typing without
 * pulling in the heavy `home-assistant-js-websocket` dependency. Domain-specific state attributes
 * are reached through the `HassAttributes` index signature and narrowed at the call site, so a
 * card that reads `brightness` gets a type check instead of an `any`.
 */

export interface HassContext {
  id: string;
  parent_id?: string;
  user_id?: string;
}

/** State attributes. Common keys are typed; domain keys fall through to `unknown`. */
export interface HassAttributes {
  friendly_name?: string;
  unit_of_measurement?: string;
  device_class?: string;
  icon?: string;
  entity_picture?: string;
  supported_features?: number;
  [key: string]: unknown;
}

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: HassAttributes;
  last_changed: string;
  last_updated: string;
  context: HassContext;
  last_reported?: string;
}

export interface HassServiceTarget {
  entity_id?: string | string[];
  device_id?: string | string[];
  area_id?: string | string[];
  label_id?: string | string[];
}

export interface HassUnitSystem {
  length: string;
  mass: string;
  temperature: string;
  volume?: string;
  [key: string]: string | undefined;
}

export interface HassConfig {
  version: string;
  location_name?: string;
  time_zone?: string;
  unit_system: HassUnitSystem;
  currency?: string;
  country?: string;
  language?: string;
  latitude?: number;
  longitude?: number;
  elevation?: number;
}

export interface HassUser {
  id: string;
  name: string;
  is_admin: boolean;
  is_owner: boolean;
  is_co_owner?: boolean;
}

export type HassDateFormat = "date" | "time" | "date_time" | number;

/** The `hass` object handed to every Lovelace card. */
export interface HomeAssistant {
  states: Record<string, HassEntity>;
  config: HassConfig;
  user?: HassUser;
  locale?: {
    language: string;
    number_format: string;
    time_format: string;
    date_format: string;
    week_start?: "monday" | "sunday";
    first_weekday?: number;
  };
  themes?: {
    dark_mode?: boolean;
    [key: string]: unknown;
  };
  selectedTheme?: unknown;
  panels?: Record<string, { component_name?: string; url_path?: string; icon?: string }>;

  /** Call a home assistant service. Used by `toggle` and `perform-action` actions. */
  callService(
    domain: string,
    service: string,
    serviceData?: Record<string, unknown>,
    target?: HassServiceTarget
  ): Promise<void>;

  formatDate(date: Date, withTime?: boolean, format?: HassDateFormat): string;
  formatDateTime(date: Date | string, withTime?: boolean, format?: HassDateFormat): string;

  /** User-facing state text, e.g. "on", "71 °C", "unknown". */
  formatEntityState(stateObj: HassEntity | string): string;
  /** User-facing entity name, falling back to the entity id. */
  formatEntityName(stateObj: HassEntity | string): string;
  /** Formatted attribute value, e.g. a brightness percentage. */
  formatEntityAttributeValue(stateObj: HassEntity | string, attribute: string): string | undefined;

  localize(key: string, searchParams?: Record<string, unknown> | string[]): string;
}
