import { html, css } from "lit";
import type { CSSResultGroup } from "lit";
import { customElement } from "lit/decorators.js";
import { HorizonBaseCard } from "../../base/base-card";
import { horizonBaseStyles, horizonTheme } from "../../shared/styles";
import { registerHorizonCard } from "../../utils/register";
import type { HorizonBaseConfig } from "../../types";

interface RoomCardConfig extends HorizonBaseConfig {
  illustration?: string;
  image?: string;
  lights?: string[];
  status?: string;
}

registerHorizonCard({
  type: "horizon-room-card",
  name: "Horizon Room",
  description: "Illustrated room overview card",
});

@customElement("horizon-room-card")
export class HorizonRoomCard extends HorizonBaseCard<RoomCardConfig> {
  // Lit resolves `static styles` off the concrete constructor, so a card that declares its own
  // rules must compose the design system itself (issue #9 contract, see base-element.ts).
  static override styles: CSSResultGroup = [
    horizonTheme,
    horizonBaseStyles,
    css`
      .content {
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .scene {
        height: 120px;
        border-radius: 16px;
        background: rgba(255,255,255,0.08);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .title {
        font-size: 1.25rem;
        font-weight: 700;
      }
      .subtitle {
        opacity: 0.8;
        font-size: 0.875rem;
      }
    `,
  ];

  override getGridOptions() {
    return { columns: 6, rows: 3 };
  }

  protected renderContent() {
    const name = this._config?.name || "Room";
    const status = this._config?.status || "Status";
    return html`
      <div class="content">
        <div class="scene">
          ${this._config?.illustration || "Illustration"}
        </div>
        <div>
          <div class="title">${name}</div>
          <div class="subtitle">${status}</div>
        </div>
      </div>
    `;
  }
}
