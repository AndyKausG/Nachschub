import { describe, expect, it } from "vitest";
import { findByLabel, labelCode, labelDocument, labelHtml, parseLabel } from "../src/label";
import { item } from "./helpers";

describe("own labels", () => {
  it("code round trip; EANs and junk are no labels", () => {
    expect(parseLabel(labelCode("abc123"))).toBe("abc123");
    expect(parseLabel(" NSB:abc ")).toBe("abc");
    expect(parseLabel("4012345678901")).toBeNull();
    expect(parseLabel("NSB:")).toBeNull();
    expect(parseLabel("NSB:a b")).toBeNull();
    expect(parseLabel(undefined)).toBeNull();
  });

  it("a label of a merged item leads to the target", () => {
    const items = [
      item({ id: "old", status: "archiviert" }),
      item({ id: "new", alte_ids: ["old"] }),
    ];
    expect(findByLabel(items, "old")!.id).toBe("new");
    expect(findByLabel(items, "new")!.id).toBe("new");
    expect(findByLabel(items, "x")).toBeUndefined();
  });

  it("label shows name, group, unit, date and a QR; names are escaped", () => {
    const h = labelHtml(item({ name: "Gulasch <scharf>", gruppe: "Tiefkühl", einheit: "Portion" }), { datum: "2026-12-20", lang: "de" });
    expect(h).toContain("Gulasch &lt;scharf&gt;");
    expect(h).toContain("Tiefkühl · Portion");
    expect(h).toContain("abgefüllt: 20.12.2026");
    expect(h).toContain("<svg");
  });

  it("print document: A4 holds at most 12 labels; small labels one per page", () => {
    const i = item();
    const a4 = labelDocument(i, { format: "a4", count: 99, lang: "de" });
    expect(a4.match(/class="lbl"/g)).toHaveLength(12);
    expect(a4).toContain("size:A4");
    const small = labelDocument(i, { format: "small", count: 3, lang: "de" });
    expect(small.match(/class="lbl"/g)).toHaveLength(3);
    expect(small).toContain("size:50mm 25mm");
  });
});
