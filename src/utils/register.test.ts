import { beforeEach, describe, expect, it } from "vitest";

import { registerHorizonCard } from "./register";

interface CustomCardWindow extends Window {
  customCards?: Array<{ type: string; name: string; description: string }>;
}

/**
 * The card picker reads `window.customCards`; a card that fails to register is invisible in the
 * Lovelace UI even though its module loaded. These guards keep the registration contract honest.
 */
describe("registerHorizonCard", () => {
  beforeEach(() => {
    (window as CustomCardWindow).customCards = [];
  });

  it("registers a card into window.customCards", () => {
    registerHorizonCard({
      type: "horizon-demo-card",
      name: "Horizon Demo",
      description: "A demo card",
    });

    expect((window as CustomCardWindow).customCards).toEqual([
      { type: "horizon-demo-card", name: "Horizon Demo", description: "A demo card" },
    ]);
  });

  it("defaults the description to an empty string", () => {
    registerHorizonCard({ type: "horizon-min-card", name: "Min" });

    expect((window as CustomCardWindow).customCards?.[0]?.description).toBe("");
  });
});
