import { describe, expect, it } from "vitest";
import { listItems, matchCandidates, norm, words } from "../src/match";
import { item } from "./helpers";

const onList = (o: any) => item({ bestand: 0, schwelle: 0, ...o });

describe("matching an unknown barcode to an existing item", () => {
  it("normalises umlauts and drops filler words, units and the brand", () => {
    expect(norm("Würstchen Größe")).toBe("wuerstchen groesse");
    expect(words("Gut&Günstig Nürnberger Rostbratwürstchen nach Art 150 g", new Set(["gut", "guenstig"]))).toEqual([
      "nuernberger",
      "rostbratwuerstchen",
    ]);
  });

  it("other shop, other Nürnberger: the item on the list comes first", () => {
    const items = [
      onList({ id: "n", name: "Nürnberger", gruppe: "Fleisch & Wurst" }),
      item({ id: "w", name: "Wiener Würstchen", gruppe: "Fleisch & Wurst" }),
      onList({ id: "m", name: "Milch", gruppe: "Milchprodukte" }),
    ];
    const hits = matchCandidates(
      { name: "Original Nürnberger Rostbratwürstchen", marke: "Schlütter", kategorie: "Bratwürste", gruppe: "Fleisch & Wurst" },
      items,
    );
    // Wiener Würstchen may show up below it: the user picks, nothing is assigned alone
    expect(hits[0].item.id).toBe("n");
    expect(hits[0].onList).toBe(true);
    expect(hits.map((h) => h.item.id)).not.toContain("m");
  });

  it("compound words match (Würstchen ~ Rostbratwürstchen), group alone does not", () => {
    const items = [onList({ id: "w", name: "Würstchen", gruppe: "Fleisch & Wurst" }), onList({ id: "s", name: "Salami", gruppe: "Fleisch & Wurst" })];
    const hits = matchCandidates({ name: "Rostbratwürstchen", gruppe: "Fleisch & Wurst" }, items);
    expect(hits.map((h) => h.item.id)).toEqual(["w"]);
  });

  it("the category helps when the name is a brand name", () => {
    const items = [onList({ id: "k", name: "Ketchup" })];
    expect(matchCandidates({ name: "Curry Gewürz", kategorie: "Ketchup", marke: "Hela" }, items).map((h) => h.item.id)).toEqual(["k"]);
  });

  it("off the list only a good name match counts; inactive items never", () => {
    const items = [
      item({ id: "a", name: "Hafermilch Barista" }), // off the list, 1 of 2 words: enough (0.5)
      item({ id: "b", name: "Milch Kakao Pulver" }), // off the list, 1 of 3: too weak
      onList({ id: "c", name: "Hafermilch", status: "pausiert" }),
    ];
    expect(matchCandidates({ name: "Hafermilch ungesüßt" }, items).map((h) => h.item.id)).toEqual(["a"]);
  });

  it("no product data: no name hits; the shopping list is the fallback", () => {
    expect(matchCandidates(null, [onList({ id: "n", name: "Nürnberger" })])).toEqual([]);
    expect(listItems([onList({ id: "z", name: "Zucker" }), item({ id: "x", name: "Voll" }), onList({ id: "a", name: "Äpfel" })]).map((i) => i.id)).toEqual(["a", "z"]);
  });

  it("at most three hits, best first", () => {
    const items = ["Tomaten", "Tomaten passiert", "Tomaten stückig", "Tomaten getrocknet"].map((n, k) => onList({ id: `t${k}`, name: n }));
    const hits = matchCandidates({ name: "Tomaten passiert" }, items);
    expect(hits).toHaveLength(3);
    expect(hits[0].item.id).toBe("t1");
  });
});
