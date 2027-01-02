import { LitElement, css } from "lit";
import type { CSSResultGroup } from "lit";
import type { HomeAssistant } from "../types/home-assistant";
import { horizonTheme } from "../shared/styles";

/**
 * Shared base for every Horizon element.
 *
 * Composes the design-system tokens (issue #9) onto the host so the custom properties are defined
 * for whatever renders, and tracks the Home Assistant `hass` object plus dark-mode state. Lit does
 * not inherit `static styles` across the class hierarchy, so a subclass that declares its own styles
 * must compose `horizonTheme` itself; the base provides it for elements that do not.
 */
export class HorizonBaseElement extends LitElement {
  // Typed as `CSSResultGroup` so subclasses may replace the group with a single `css` result.
  static override styles: CSSResultGroup = [
    horizonTheme,
    css`
      :host {
        display: block;
      }
    `,
  ];

  protected _hass?: HomeAssistant;
  protected _darkMode = false;

  set hass(hass: HomeAssistant) {
    this.setHass(hass);
    this.requestUpdate();
  }

  get hass(): HomeAssistant | undefined {
    return this._hass;
  }

  /**
   * Store the `hass` object and refresh the derived dark-mode flag without scheduling an update.
   * Subclasses that gate re-renders (HorizonBaseCard) call this from their own `hass` setter and
   * decide when `requestUpdate` is due.
   */
  protected setHass(hass: HomeAssistant): void {
    this._hass = hass;
    this._darkMode = hass.themes?.dark_mode === true;
  }
}
