import { LitElement, html, css } from "lit";
import type { TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";

/** The eight built-in illustration keys from docs/DESIGN_SYSTEM.md. */
type SceneKey = "sofa" | "bed" | "kitchen" | "gym" | "theater" | "bathroom" | "office" | "dining";

/**
 * Inline SVG silhouettes, one per built-in key: warm, minimal, dusk-palette fills driven by the
 * `soft` / `sil` / `dim` style classes below. Unknown keys simply have no entry and fall through
 * to the icon / empty-container branches.
 */
const SCENES: Record<SceneKey, TemplateResult> = {
  sofa: html`
    <svg viewBox="0 0 120 80" aria-hidden="true">
      <circle class="soft" cx="60" cy="42" r="34" />
      <rect class="sil" x="25" y="26" width="70" height="24" rx="8" />
      <rect class="sil" x="20" y="44" width="80" height="16" rx="6" />
      <rect class="sil" x="14" y="36" width="12" height="24" rx="6" />
      <rect class="sil" x="94" y="36" width="12" height="24" rx="6" />
      <rect class="dim" x="26" y="62" width="6" height="6" rx="2" />
      <rect class="dim" x="88" y="62" width="6" height="6" rx="2" />
    </svg>
  `,
  bed: html`
    <svg viewBox="0 0 120 80" aria-hidden="true">
      <circle class="soft" cx="60" cy="42" r="34" />
      <rect class="sil" x="16" y="20" width="10" height="44" rx="3" />
      <rect class="sil" x="26" y="40" width="78" height="18" rx="6" />
      <rect class="dim" x="32" y="33" width="20" height="10" rx="5" />
      <rect class="dim" x="24" y="60" width="6" height="6" rx="2" />
      <rect class="dim" x="94" y="60" width="6" height="6" rx="2" />
    </svg>
  `,
  kitchen: html`
    <svg viewBox="0 0 120 80" aria-hidden="true">
      <circle class="soft" cx="60" cy="42" r="34" />
      <path class="sil" d="M60 14 L76 32 H44 Z" />
      <rect class="dim" x="54" y="38" width="12" height="8" rx="2" />
      <rect class="sil" x="20" y="46" width="80" height="7" rx="2" />
      <rect class="sil" x="24" y="55" width="30" height="14" rx="2" />
      <rect class="sil" x="66" y="55" width="30" height="14" rx="2" />
    </svg>
  `,
  gym: html`
    <svg viewBox="0 0 120 80" aria-hidden="true">
      <circle class="soft" cx="60" cy="42" r="34" />
      <rect class="sil" x="34" y="38" width="52" height="6" rx="3" />
      <rect class="sil" x="24" y="30" width="10" height="22" rx="3" />
      <rect class="sil" x="86" y="30" width="10" height="22" rx="3" />
      <rect class="dim" x="14" y="34" width="8" height="14" rx="3" />
      <rect class="dim" x="98" y="34" width="8" height="14" rx="3" />
    </svg>
  `,
  theater: html`
    <svg viewBox="0 0 120 80" aria-hidden="true">
      <circle class="soft" cx="60" cy="42" r="34" />
      <rect class="sil" x="26" y="16" width="68" height="42" rx="5" />
      <path class="soft" d="M54 28 L72 37 L54 46 Z" />
      <rect class="dim" x="57" y="58" width="6" height="8" />
      <rect class="dim" x="46" y="66" width="28" height="4" rx="2" />
    </svg>
  `,
  bathroom: html`
    <svg viewBox="0 0 120 80" aria-hidden="true">
      <circle class="soft" cx="60" cy="42" r="34" />
      <rect class="sil" x="86" y="22" width="4" height="22" rx="2" />
      <rect class="sil" x="66" y="22" width="24" height="4" rx="2" />
      <rect class="sil" x="20" y="42" width="80" height="7" rx="3" />
      <path class="sil" d="M24 49 H96 L90 62 Q88 66 84 66 H36 Q32 66 30 62 Z" />
      <rect class="dim" x="32" y="66" width="6" height="6" rx="2" />
      <rect class="dim" x="82" y="66" width="6" height="6" rx="2" />
    </svg>
  `,
  office: html`
    <svg viewBox="0 0 120 80" aria-hidden="true">
      <circle class="soft" cx="60" cy="42" r="34" />
      <rect class="sil" x="46" y="18" width="32" height="22" rx="3" />
      <rect class="dim" x="60" y="40" width="4" height="9" />
      <rect class="dim" x="52" y="49" width="20" height="3" rx="1.5" />
      <rect class="dim" x="86" y="44" width="7" height="8" rx="1.5" />
      <rect class="sil" x="18" y="52" width="84" height="5" rx="2" />
      <rect class="sil" x="22" y="57" width="5" height="13" rx="2" />
      <rect class="sil" x="93" y="57" width="5" height="13" rx="2" />
    </svg>
  `,
  dining: html`
    <svg viewBox="0 0 120 80" aria-hidden="true">
      <circle class="soft" cx="60" cy="42" r="34" />
      <rect class="dim" x="59" y="12" width="2" height="10" />
      <path class="sil" d="M50 32 L60 20 L70 32 Z" />
      <rect class="sil" x="30" y="44" width="60" height="5" rx="2" />
      <rect class="sil" x="34" y="49" width="5" height="15" rx="2" />
      <rect class="sil" x="81" y="49" width="5" height="15" rx="2" />
      <rect class="dim" x="16" y="34" width="5" height="22" rx="2" />
      <rect class="dim" x="16" y="52" width="12" height="4" rx="2" />
      <rect class="dim" x="99" y="34" width="5" height="22" rx="2" />
      <rect class="dim" x="92" y="52" width="12" height="4" rx="2" />
    </svg>
  `,
};

@customElement("horizon-scene")
export class HorizonScene extends LitElement {
  /** Built-in illustration key; ignored when `image` is set or the key is not built in. */
  @property() scene?: string;
  /** Image URL; takes precedence over `scene`. */
  @property() image?: string;
  /** MDI icon rendered in a shaped container when neither `image` nor a known `scene` resolves. */
  @property() icon?: string;

  static override styles = css`
    :host {
      display: block;
      width: 100%;
    }
    .frame {
      display: block;
      width: 100%;
      border-radius: var(--horizon-radius, 28px);
      overflow: hidden;
    }
    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    svg {
      display: block;
      width: 100%;
      height: auto;
    }
    /* Silhouette fills: warm accent body, soft dusk glow behind it, dimmer secondary parts. */
    .soft {
      fill: var(--horizon-accent-soft, rgba(245, 166, 35, 0.2));
    }
    .sil {
      fill: var(--horizon-accent, #f5a623);
    }
    .dim {
      fill: var(--horizon-text-secondary, rgba(255, 255, 255, 0.72));
      opacity: 0.35;
    }
    .frame.fallback {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 80px;
      background: var(--horizon-accent-soft, rgba(245, 166, 35, 0.2));
    }
    ha-icon {
      --mdc-icon-size: 32px;
      color: var(--horizon-text-secondary, rgba(255, 255, 255, 0.72));
    }
    .frame.empty {
      min-height: 80px;
      background: var(--horizon-card-bg, rgba(40, 25, 50, 0.75));
    }
  `;

  override render() {
    if (this.image) {
      return html`<div class="frame"><img alt="" src=${this.image} /></div>`;
    }
    // An unknown scene key casts cleanly but indexes to undefined at runtime; fall through below.
    const svg: TemplateResult | undefined = this.scene
      ? SCENES[this.scene as SceneKey]
      : undefined;
    if (svg) {
      return html`<div class="frame">${svg}</div>`;
    }
    if (this.icon) {
      return html`<div class="frame fallback"><ha-icon .icon=${this.icon}></ha-icon></div>`;
    }
    return html`<div class="frame empty"></div>`;
  }
}