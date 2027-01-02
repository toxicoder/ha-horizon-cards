import { css, html, nothing } from "lit";
import type { CSSResultGroup, TemplateResult } from "lit";
import {
  boolean,
  literal,
  object,
  optional,
  record,
  string,
  union,
  unknown as ssUnknown,
  validate,
} from "superstruct";
import { HorizonBaseElement } from "./base-element";
import { handleAction } from "../utils/actions";
import { horizonBaseStyles, horizonTheme } from "../shared/styles";
import type { HorizonActionConfig, HorizonBaseConfig, LovelaceCard } from "../types";
import type { HassEntity, HomeAssistant } from "../types/home-assistant";
// Side-effect imports register the shared elements the helpers below render. Lit's bundler elides
// unused imports, so the registration must be a bare side-effect import.
import "../shared/action-orb";
import "../shared/scene";
import "../shared/status-chip";

const actionStruct = object({
  action: union([
    literal("more-info"),
    literal("toggle"),
    literal("navigate"),
    literal("url"),
    literal("perform-action"),
    literal("none"),
  ]),
  navigation_path: optional(string()),
  url_path: optional(string()),
  perform_action: optional(string()),
  target: optional(record(string(), ssUnknown())),
  data: optional(record(string(), ssUnknown())),
  // `confirmation` is the Home Assistant frontend's own confirm-dialog field. Its inner shape is
  // not Horizon's to pin, so any object passes through; the dialog itself is not implemented yet.
  confirmation: optional(record(string(), ssUnknown())),
});

const appearanceStruct = object({
  layout: optional(union([literal("horizontal"), literal("vertical")])),
  fill_container: optional(boolean()),
  primary_info: optional(
    union([literal("name"), literal("state"), literal("last-changed"), literal("none")])
  ),
  secondary_info: optional(
    union([literal("name"), literal("state"), literal("last-changed"), literal("none")])
  ),
});

/** The documented base schema every card accepts (docs/CARDS.md, common options). */
const baseConfigStruct = object({
  entity: optional(string()),
  name: optional(string()),
  icon: optional(string()),
  area: optional(string()),
  tap_action: optional(actionStruct),
  hold_action: optional(actionStruct),
  double_tap_action: optional(actionStruct),
  appearance: optional(appearanceStruct),
});

const BASE_KEYS: readonly (keyof HorizonBaseConfig)[] = [
  "entity",
  "name",
  "icon",
  "area",
  "tap_action",
  "hold_action",
  "double_tap_action",
  "appearance",
];

/**
 * Project a config onto the eight base keys.
 *
 * superstruct's `object()` rejects keys it does not know, and domain configs add their own keys
 * (the Room card adds `illustration`, for example), so the base validation runs on this projection
 * and each domain struct keeps its own pass over the full config. Keys present with an `undefined`
 * value pass `optional()` fields, so they may be copied through as-is.
 */
function pickBaseKeys<T extends HorizonBaseConfig>(config: T): Record<string, unknown> {
  const picked: Record<string, unknown> = {};
  for (const key of BASE_KEYS) {
    picked[key] = config[key];
  }
  return picked;
}

/**
 * Base class for every Horizon card (issue #6, docs/TECHNICAL_DESIGN.md section 5).
 *
 * Owns config validation and defaulting, entity-state tracking with gated re-renders, the
 * Lovelace grid defaults, action execution, and the three render helpers (`renderScene`,
 * `renderActionOrb`, `renderStatus`) that every domain card composes.
 */
export abstract class HorizonBaseCard<T extends HorizonBaseConfig = HorizonBaseConfig>
  extends HorizonBaseElement
  implements LovelaceCard
{
  // Typed as `CSSResultGroup` so subclasses may replace the group with a single `css` result.
  static override styles: CSSResultGroup = [
    horizonTheme,
    horizonBaseStyles,
    css`
      :host {
        display: block;
      }
      .not-found {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: var(--horizon-card-padding, 16px);
        color: var(--horizon-text-secondary, rgba(255, 255, 255, 0.72));
        font-size: var(--horizon-status-size, 0.75rem);
      }
      .not-found ha-icon {
        --mdc-icon-size: 20px;
      }
    `,
  ];

  protected _config?: T;
  protected _stateObj?: HassEntity;
  /** Signature of the tracked entity; an unchanged signature skips the re-render. */
  private _stateKey = "";

  setConfig(config: T): void {
    if (!config || typeof config !== "object" || Array.isArray(config)) {
      throw new Error("Invalid configuration: expected a configuration object");
    }
    const [error] = validate(pickBaseKeys(config), baseConfigStruct);
    if (error) {
      throw new Error(`Invalid card configuration: ${error.message}`);
    }
    // `??` keeps an explicitly-undefined tap_action from clobbering the default.
    this._config = { ...config, tap_action: config.tap_action ?? { action: "more-info" } };
    const hass = this.hass;
    if (hass) {
      this._stateObj = this.resolveStateObject(hass);
      this._stateKey = this.stateKey(this._stateObj);
    }
    this.requestUpdate();
  }

  override set hass(hass: HomeAssistant) {
    this.setHass(hass);
    this._stateObj = this.resolveStateObject(hass);
    const key = this.stateKey(this._stateObj);
    // Re-render only when the tracked entity actually changed; unrelated hass churn stays free.
    if (key !== this._stateKey) {
      this._stateKey = key;
      this.requestUpdate();
    }
  }

  override get hass(): HomeAssistant | undefined {
    return this._hass;
  }

  getCardSize(): number {
    return 2;
  }

  getGridOptions(): { columns: number; rows: number } {
    return { columns: 6, rows: 2 };
  }

  static getStubConfig(): Record<string, unknown> {
    return { entity: "" };
  }

  /** Visual editors ship with their own epic; until then the picker offers the stub card. */
  static getConfigElement(): undefined {
    return undefined;
  }

  /** Run a configured action against the live `hass`; a no-op without either. */
  protected runAction(action: HorizonActionConfig | undefined): void {
    const hass = this.hass;
    if (!action || !hass) return;
    handleAction(action, hass, { element: this, entityId: this._config?.entity });
  }

  /** The illustrated backdrop shared by the room and domain cards. */
  protected renderScene(options: { scene?: string; image?: string; icon?: string } = {}): TemplateResult {
    return html`
      <horizon-scene
        .scene=${options.scene}
        .image=${options.image}
        .icon=${options.icon}
      ></horizon-scene>
    `;
  }

  /**
   * The round action control. `size` binds as an attribute because the orb's CSS keys off the
   * reflected `size` attribute; `color` is a plain property.
   */
  protected renderActionOrb(options: {
    icon?: string;
    active?: boolean;
    size?: "s" | "m" | "l";
    color?: string;
    onAction?: (event: Event) => void;
  } = {}): TemplateResult {
    return html`
      <horizon-action-orb
        .icon=${options.icon ?? "mdi:circle"}
        ?active=${options.active ?? false}
        size=${options.size}
        .color=${options.color}
        @action=${options.onAction}
      ></horizon-action-orb>
    `;
  }

  /** The compact state chip; `tone` reflects to an attribute the chip's CSS keys off. */
  protected renderStatus(options: {
    text?: string;
    icon?: string;
    tone?: "default" | "success" | "danger";
  } = {}): TemplateResult {
    return html`
      <horizon-status-chip
        .text=${options.text}
        .icon=${options.icon}
        tone=${options.tone}
      ></horizon-status-chip>
    `;
  }

  protected renderNotFound(): TemplateResult {
    return html`
      <ha-card>
        <div class="not-found">
          <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
          <span>Entity not found</span>
        </div>
      </ha-card>
    `;
  }

  protected abstract renderContent(): unknown;

  override render() {
    if (!this._config) return nothing;
    // Before hass arrives an unseen entity is not a missing one: hold the card back rather than
    // flash the not-found state.
    if (this._config.entity && !this.hass) return nothing;
    if (this._config.entity && !this._stateObj) {
      return this.renderNotFound();
    }
    return html`<ha-card>${this.renderContent()}</ha-card>`;
  }

  private resolveStateObject(hass: HomeAssistant): HassEntity | undefined {
    const entityId = this._config?.entity;
    return entityId ? hass.states[entityId] : undefined;
  }

  /**
   * Signature of everything that can affect rendering. `last_updated` covers attribute edits the
   * frontend pushes through the same entity object; the hass marker and the dark-mode flag keep a
   * first hass arrival and a theme flip from being skipped as "unchanged".
   */
  private stateKey(stateObj: HassEntity | undefined): string {
    const entity = stateObj
      ? `${stateObj.entity_id}|${stateObj.state}|${stateObj.last_updated}`
      : "none";
    return `${entity}|${this._hass ? "hass" : "no-hass"}|${this._darkMode}`;
  }
}
