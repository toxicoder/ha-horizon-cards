import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("horizon-action-orb")
export class HorizonActionOrb extends LitElement {
  @property() icon = "mdi:circle";
  @property({ type: Boolean, reflect: true }) active = false;

  static override styles = css`
    :host {
      display: inline-flex;
      width: var(--horizon-orb-size, 40px);
      height: var(--horizon-orb-size, 40px);
      border-radius: 50%;
      background: var(--horizon-accent-soft, rgba(245, 166, 35, 0.2));
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    :host([active]) {
      background: var(--horizon-accent, #f5a623);
    }
    ha-icon {
      --mdc-icon-size: 22px;
    }
  `;

  override render() {
    return html`<ha-icon .icon=${this.icon}></ha-icon>`;
  }
}
