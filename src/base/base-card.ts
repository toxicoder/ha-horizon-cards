import { html, nothing } from "lit";
import { HorizonBaseElement } from "./base-element";
import type { HorizonBaseConfig, LovelaceCard } from "../types";

export abstract class HorizonBaseCard<T extends HorizonBaseConfig = HorizonBaseConfig>
  extends HorizonBaseElement
  implements LovelaceCard
{
  protected _config?: T;
  protected _stateObj?: any;

  setConfig(config: T): void {
    if (!config) {
      throw new Error("Invalid configuration");
    }
    this._config = {
      tap_action: { action: "more-info" },
      ...config,
    };
  }

  override set hass(hass: any) {
    super.hass = hass;
    if (this._config?.entity) {
      this._stateObj = hass.states[this._config.entity];
    }
  }

  getCardSize(): number {
    return 2;
  }

  getGridOptions() {
    return { columns: 6, rows: 2 };
  }

  protected renderNotFound() {
    return html`<ha-card><div class="content">Entity not found</div></ha-card>`;
  }

  protected abstract renderContent(): unknown;

  override render() {
    if (!this._config) return nothing;
    if (this._config.entity && !this._stateObj) {
      return this.renderNotFound();
    }
    return html`<ha-card>${this.renderContent()}</ha-card>`;
  }
}
