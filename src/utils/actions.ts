/**
 * Lovelace action handling shared by every Horizon card.
 *
 * Cards wire their tap, hold, and double-tap zones through `handleAction` so all three zones behave
 * identically across the pack, and so the events the Home Assistant frontend itself listens for -
 * `hass-more-info` for the more-info dialog, `location-changed` after a navigation - are fired with
 * exactly the shape those listeners expect.
 */
import type { HassServiceTarget, HomeAssistant } from "../types/home-assistant";
import type { HorizonActionConfig } from "../types";

export interface HorizonActionContext {
  /** The host element that owns the action (used to fire more-info / haptic events). */
  element?: HTMLElement;
  /** The entity the action applies to, e.g. "light.kitchen". */
  entityId?: string;
}

/** Haptic pulse requested from the `mobile_app` integration after a successful tap. */
const HAPTIC_DURATION = "success";

/**
 * Best-effort haptic feedback. The `mobile_app` integration is absent on most installs and answers
 * with a rejected promise, so a failure - synchronous throw included - is swallowed here and never
 * reaches the caller's action.
 */
function fireHapticFeedback(hass: HomeAssistant): void {
  try {
    if (typeof hass?.callService !== "function") return;
    const result = hass.callService("mobile_app", "haptic_feedback", {
      duration: HAPTIC_DURATION,
    });
    // `callService` is async, so the rejection has to be swallowed on the promise too.
    void Promise.resolve(result).catch(() => undefined);
  } catch {
    // Haptics are cosmetic; failing here must not break the action that already ran.
  }
}

/** Split `"domain.service"` on the first dot; a malformed value yields `null`. */
function splitServiceCall(performAction: string): { domain: string; service: string } | null {
  const separator = performAction.indexOf(".");
  if (separator <= 0 || separator === performAction.length - 1) return null;
  return {
    domain: performAction.slice(0, separator),
    service: performAction.slice(separator + 1),
  };
}

/** Open the more-info dialog by dispatching the event the HA frontend renders it from. */
function showMoreInfo(context: HorizonActionContext): void {
  const { element, entityId } = context;
  if (!element) return;
  element.dispatchEvent(
    new CustomEvent("hass-more-info", {
      bubbles: true,
      composed: true,
      detail: { entityId },
    })
  );
}

/** Push the route into the history stack and tell the HA router its location changed. */
function navigate(action: HorizonActionConfig): void {
  window.history.pushState(null, "", action.navigation_path ?? "");
  window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
}

/** Open an external URL in a new tab. */
function openUrl(action: HorizonActionConfig): void {
  window.open(action.url_path ?? "", "_blank");
}

/** Call the service named by `perform_action` ("domain.service"), carrying data and target. */
function performAction(action: HorizonActionConfig, hass: HomeAssistant): void {
  const service = action.perform_action ? splitServiceCall(action.perform_action) : null;
  if (!service) return;
  // The documented target shape is open-ended in the config, so it is narrowed here only.
  const target = action.target as HassServiceTarget | undefined;
  hass.callService(service.domain, service.service, action.data, target);
}

/**
 * Run a single Horizon action. An undefined or `"none"` action is a no-op, so a card can hand over
 * `config.tap_action` unconditionally.
 */
export function handleAction(
  action: HorizonActionConfig | undefined,
  hass: HomeAssistant,
  context: HorizonActionContext = {}
): void {
  if (!action || action.action === "none") return;

  switch (action.action) {
    case "toggle":
      hass.callService("homeassistant", "toggle", { entity_id: context.entityId });
      break;
    case "more-info":
      showMoreInfo(context);
      break;
    case "navigate":
      navigate(action);
      break;
    case "url":
      openUrl(action);
      break;
    case "perform-action":
      performAction(action, hass);
      break;
  }

  fireHapticFeedback(hass);
}