export interface HorizonActionConfig {
  action: "more-info" | "toggle" | "navigate" | "url" | "perform-action" | "none";
  navigation_path?: string;
  url_path?: string;
  perform_action?: string;
  target?: Record<string, unknown>;
  data?: Record<string, unknown>;
  /**
   * The Home Assistant frontend's confirm-dialog field, accepted for Lovelace compatibility.
   * Horizon executes the action directly; the confirmation dialog is future work.
   */
  confirmation?: Record<string, unknown>;
}

export interface HorizonAppearanceConfig {
  layout?: "horizontal" | "vertical";
  fill_container?: boolean;
  primary_info?: "name" | "state" | "last-changed" | "none";
  secondary_info?: "name" | "state" | "last-changed" | "none";
}

export interface HorizonBaseConfig {
  entity?: string;
  name?: string;
  icon?: string;
  area?: string;
  tap_action?: HorizonActionConfig;
  hold_action?: HorizonActionConfig;
  double_tap_action?: HorizonActionConfig;
  appearance?: HorizonAppearanceConfig;
}

export interface LovelaceCard extends HTMLElement {
  hass?: any;
  setConfig(config: any): void;
  getCardSize?(): number | Promise<number>;
  getGridOptions?(): any;
}
