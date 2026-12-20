import { describe, expect, it } from "vitest";
import { renderSymbol, SYMBOLS, symbolForName } from "../src/symbols";

const sym = (...t: string[]) => symbolForName(...t)?.replace("nachschub:", "") ?? null;

describe("symbol by name / brand", () => {
  it.each([
    ["Nutella", "nussnougat"],
    ["Ferrero Nutella 450 g", "nussnougat"],
    ["Heinz Tomato Ketchup", "ketchup"],
    ["Coca-Cola Zero", "cola"],
    ["Fanta Orange", "limodose"],
    ["Löwensenf mittelscharf", "senf"],
    ["Thomy Delikatess Mayonnaise", "mayo"],
    ["Kellogg's Cornflakes", "muesli"],
    ["Golden Toast Buttertoast", "toast"],
    ["Haribo Goldbären", "gummibaer"],
    ["Pringles Original", "chipsrolle"],
    ["funny-frisch Chipsfrisch", "chips"],
    ["Leibniz Butterkeks", "kekse"],
    ["Teekanne Pfefferminze", "tee"],
    ["Nespresso Kapseln", "kapsel"],
    ["Jacobs Krönung", "kaffee"],
    ["Ristorante Pizza Salame", "pizza"],
    ["Iglo Fischstäbchen", "fischstaebchen"],
    ["Knorr Gemüsebrühe", "bruehe"],
    ["Langnese Magnum", "eis"],
    ["Philadelphia Original", "frischkaese"],
    ["Finish Quantum Spülmaschinentabs", "tabs"],
    ["Tempo Taschentücher", "taschentuecher"],
    ["Nivea Deo", "deo"],
    ["Whiskas Katzenfutter", "tierfutter"],
    ["Augustiner Helles", "bier"],
    ["Riesling trocken", "wein"],
    ["Milka Alpenmilch", "schokolade"],
    ["elmex Zahnpasta", "zahnpasta"],
  ])("%s -> %s", (name, want) => expect(sym(name)).toBe(want));

  it.each(["Rosenkohl", "Weizenmehl", "Kinderzahnpasta Erdbeer", "Wattepads", "Eistee Pfirsich", "Milch", "Rumpsteak", ""])(
    "no false hit: %s",
    (name) => {
      const got = sym(name);
      const wrong: Record<string, string | null> = { Rosenkohl: "wein", Weizenmehl: "bier", "Kinderzahnpasta Erdbeer": "schokolade", Wattepads: "kapsel", "Eistee Pfirsich": "tee" };
      if (name in wrong) expect(got).not.toBe(wrong[name]);
      else expect(got).toBeNull();
    },
  );

  it("the category helps too", () => {
    expect(sym("Ja! Feine Würze", "Ketchup")).toBe("ketchup");
  });

  it("every mapped symbol exists and renders as SVG", () => {
    for (const n of ["nussnougat", "cola", "limodose", "bier", "wein", "senf", "mayo", "muesli", "toast", "gummibaer", "chips", "chipsrolle", "kekse", "tee", "kapsel", "pizza", "fischstaebchen", "bruehe", "eis", "frischkaese", "tabs", "taschentuecher", "deo", "tierfutter"]) {
      expect(SYMBOLS[n], n).toBeTruthy();
      expect(typeof renderSymbol("nachschub:" + n)).not.toBe("string");
    }
  });
});
