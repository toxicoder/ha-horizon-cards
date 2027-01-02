import { describe, expect, it } from "vitest";

import { renderFixture } from "../testing/hass";
// Side-effect import: the bare module import runs the @customElement decorator and registers
// <horizon-status-chip>. A value import used only in `as` casts would be elided by the compiler,
// leaving the element undefined. The type import below is erased and only names the cast target.
import "./status-chip";
import type { HorizonStatusChip } from "./status-chip";

describe("horizon-status-chip", () => {
  it("renders the configured text in the pill", async () => {
    const chip = document.createElement("horizon-status-chip") as HorizonStatusChip;
    chip.text = "2 of 4 on";

    await renderFixture(chip);

    const label = chip.shadowRoot?.querySelector(".label");
    expect(label?.textContent).toBe("2 of 4 on");
  });

  it("renders the icon before the text when an icon is set", async () => {
    const chip = document.createElement("horizon-status-chip") as HorizonStatusChip;
    chip.icon = "mdi:lightbulb-group";
    chip.text = "71%";

    await renderFixture(chip);

    const icon = chip.shadowRoot?.querySelector("ha-icon");
    expect(icon).not.toBeNull();
    expect((icon as HTMLElement & { icon?: string }).icon).toBe("mdi:lightbulb-group");
    expect(icon?.previousElementSibling).toBeNull();
    expect(icon?.compareDocumentPosition(chip.shadowRoot?.querySelector(".label") as Node)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING
    );
  });

  it("renders no icon when none is configured", async () => {
    const chip = document.createElement("horizon-status-chip") as HorizonStatusChip;
    chip.text = "off";

    await renderFixture(chip);

    expect(chip.shadowRoot?.querySelector("ha-icon")).toBeNull();
  });

  it("reflects the tone property on the host", async () => {
    const chip = document.createElement("horizon-status-chip") as HorizonStatusChip;

    await renderFixture(chip);
    expect(chip.hasAttribute("tone")).toBe(false);

    chip.tone = "success";
    await chip.updateComplete;
    expect(chip.getAttribute("tone")).toBe("success");

    chip.tone = "danger";
    await chip.updateComplete;
    expect(chip.getAttribute("tone")).toBe("danger");
  });
});
