import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";
import { HorizonBaseCard } from "../../base/base-card";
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
  static styles = css`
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
  `;

  getGridOptions() {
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
