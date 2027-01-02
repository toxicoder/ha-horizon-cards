import { LitElement, css } from "lit";

export class HorizonBaseElement extends LitElement {
  static override styles = css`
    :host {
      --horizon-radius: 28px;
      --horizon-orb-size: 40px;
      display: block;
    }
  `;

  protected _hass?: any;

  set hass(hass: any) {
    this._hass = hass;
    this.requestUpdate();
  }

  get hass() {
    return this._hass;
  }
}
