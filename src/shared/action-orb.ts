import { LitElement, html, css } from "lit";
import type { PropertyValues } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("horizon-action-orb")
export class HorizonActionOrb extends LitElement {
  @property() icon = "mdi:circle";
  @property({ type: Boolean, reflect: true }) active = false;
  // `size` rides on the host attribute so the `:host([size=...])` rules below can key off it.
  // Unset means the design system's default `--horizon-orb-size`.
  @property({ reflect: true }) size?: "s" | "m" | "l";
  @property() color?: string;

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
      background: var(--horizon-orb-color, var(--horizon-accent, #f5a623));
    }
    :host([size="s"]) {
      width: var(--horizon-orb-size-s, 28px);
      height: var(--horizon-orb-size-s, 28px);
    }
    :host([size="l"]) {
      width: var(--horizon-orb-size-l, 56px);
      height: var(--horizon-orb-size-l, 56px);
    }
    ha-icon {
      --mdc-icon-size: 22px;
      color: var(--horizon-orb-color, currentColor);
    }
    :host([size="s"]) ha-icon {
      --mdc-icon-size: 16px;
    }
    :host([size="l"]) ha-icon {
      --mdc-icon-size: 28px;
    }
  `;

  override willUpdate(changed: PropertyValues): void {
    // `color` is applied as an inherited custom property on the host: a reflected attribute would
    // hand CSS the raw string, which it cannot read back as a color.
    if (changed.has("color")) {
      if (this.color) {
        this.style.setProperty("--horizon-orb-color", this.color);
      } else {
        this.style.removeProperty("--horizon-orb-color");
      }
    }
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener("click", this.handleClick);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener("click", this.handleClick);
  }

  // The orb owns its click: propagation stops here so the parent card's tap_action stays quiet,
  // while the "action" event still bubbles for listeners above the orb.
  private readonly handleClick = (event: MouseEvent): void => {
    event.stopPropagation();
    this.dispatchEvent(new CustomEvent("action", { bubbles: true, composed: true }));
  };

  override render() {
    return html`<ha-icon .icon=${this.icon}></ha-icon>`;
  }
}
