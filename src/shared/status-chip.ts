import { LitElement, html, css, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("horizon-status-chip")
export class HorizonStatusChip extends LitElement {
  @property() text?: string;
  @property() icon?: string;
  // `tone` rides on the host attribute so cards can target it from their own styles.
  @property({ reflect: true }) tone?: "default" | "success" | "danger";

  static override styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 10px;
      border-radius: var(--horizon-chip-radius, 999px);
      background: var(--horizon-accent-soft, rgba(245, 166, 35, 0.2));
      color: var(--horizon-text-secondary, rgba(255, 255, 255, 0.72));
      font-size: var(--horizon-status-size, 0.75rem);
      line-height: 1.4;
      white-space: nowrap;
    }
    :host([tone="success"]) {
      background: rgba(76, 175, 80, 0.2);
      color: var(--horizon-success, #4caf50);
    }
    :host([tone="danger"]) {
      background: rgba(229, 115, 115, 0.2);
      color: var(--horizon-danger, #e57373);
    }
    ha-icon {
      --mdc-icon-size: 14px;
    }
  `;

  override render() {
    return html`
      ${this.icon ? html`<ha-icon .icon=${this.icon}></ha-icon>` : nothing}
      <span class="label">${this.text ?? ""}</span>
    `;
  }
}
