import { html, css } from "lit";
import { customElement } from "lit/decorators.js";
import { HorizonBaseCard } from "../../base/base-card";
import { registerHorizonCard } from "../../utils/register";
import type { HorizonBaseConfig } from "../../types";

registerHorizonCard({
  type: "horizon-light-card",
  name: "Horizon Light",
  description: "Light control card with dusk styling",
});

@customElement("horizon-light-card")
export class HorizonLightCard extends HorizonBaseCard<HorizonBaseConfig> {
  static override styles = css`
    .content { padding: 16px; }
  `;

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
