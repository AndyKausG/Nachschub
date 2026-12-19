import { describe, expect, it } from "vitest";
import { t } from "../src/i18n";

describe("i18n", () => {
  it("returns German and English, falls back to English", () => {
    expect(t("undo", "de")).toBe("Rückgängig");
    expect(t("undo", "en")).toBe("Undo");
    expect(t("undo", "fr")).toBe("Undo");
  });
});
