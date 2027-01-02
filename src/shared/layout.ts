import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";

/**
 * Flex container that arranges a card's scene, info, and controls regions.
 *
 * Cards project content into the three named slots; this element owns the arrangement. The
 * resolved arrangement is mirrored onto the container as `data-layout` so card CSS and tests can
 * key off it.
 */
@customElement("horizon-layout")
export class HorizonLayout extends LitElement {
  /** Region arrangement. Unset means `vertical`. */
  @property() layout?: "horizontal" | "vertical";

  static override styles = css`
    :host {
      display: block;
    }
    .regions {
      display: flex;
      flex-direction: column;
      gap: var(--horizon-gap, 12px);
    }
    .regions[data-layout="horizontal"] {
      flex-direction: row;
      align-items: center;
    }
    .regions[data-layout="horizontal"] > slot[name="info"] {
      flex: 1 1 auto;
      min-width: 0;
    }
  `;

  override render() {
    const arrangement = this.layout ?? "vertical";
    return html`
      <div class="regions" data-layout=${arrangement}>
        <slot name="scene"></slot>
        <slot name="info"></slot>
        <slot name="controls"></slot>
      </div>
    `;
  }
}
