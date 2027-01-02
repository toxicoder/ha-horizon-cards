import { html, css } from "lit";
import type { CSSResultGroup } from "lit";
import { customElement } from "lit/decorators.js";
import { HorizonBaseCard } from "../../base/base-card";
import { horizonBaseStyles, horizonTheme } from "../../shared/styles";
import { registerHorizonCard } from "../../utils/register";
import type { HorizonBaseConfig } from "../../types";

registerHorizonCard({
  type: "horizon-light-card",
  name: "Horizon Light",
  description: "Light control card with dusk styling",
});

@customElement("horizon-light-card")
export class HorizonLightCard extends HorizonBaseCard<HorizonBaseConfig> {
  // Lit resolves `static styles` off the concrete constructor, so a card that declares its own
  // rules must compose the design system itself (issue #9 contract, see base-element.ts).
  static override styles: CSSResultGroup = [
    horizonTheme,
    horizonBaseStyles,
    css`
      .content {
        padding: 16px;
      }
    `,
  ];

  protected renderContent() {
    const name = this._config?.name || this._stateObj?.attributes?.friendly_name || "Light";
    const state = this._stateObj?.state || "unknown";
    return html`
      <div class="content">
        <strong>${name}</strong>
        <div>${state}</div>
        <horizon-action-orb
          icon="mdi:lightbulb"
          ?active=${state === "on"}
        ></horizon-action-orb>
      </div>
    `;
  }
}
