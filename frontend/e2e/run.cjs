// Browser acceptance run against the built cards and a fake backend.
// Usage: (repo root) python3 -I -m http.server 8765 &  node frontend/e2e/run.cjs
const { chromium } = require("playwright");
const BASE = process.env.BASE || "http://localhost:8765/frontend/demo/index.html";
const results = [];
const check = (name, ok, extra = "") => { results.push([ok, name, extra]); console.log(`${ok ? "PASS" : "FAIL"} ${name} ${extra}`); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1, hasTouch: false });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => console.log("PAGEERROR", e.message));
  await page.goto(BASE + "?card=vorrat&n=12");
  await page.waitForSelector("nachschub-tile");
  const tile = (id) => page.locator(`nachschub-vorrat-card >> css=nachschub-tile[data-id="${id}"]`);
  const text = async (id) => (await tile(id).innerText()).replace(/\s+/g, " ");

  // layout: 12 items, 6 columns, no scrolling
  const grid = await page.evaluate(() => { const g = document.querySelector("nachschub-vorrat-card").shadowRoot.querySelector(".grid"); const cols = getComputedStyle(g).gridTemplateColumns.split(" ").length; return { cols, sh: g.scrollHeight, ch: g.clientHeight }; });
  check("Layout: 6 Spalten, 12 Artikel ohne Scrollen", grid.cols === 6 && grid.sh <= grid.ch + 1, JSON.stringify(grid));
  const svgOk = await page.evaluate(() => { const s = document.querySelector("nachschub-vorrat-card").shadowRoot.querySelector("nachschub-tile[data-id=i3] svg"); if (!s) return null; const r = s.getBoundingClientRect(); return { kids: s.children.length, w: Math.round(r.width) }; });
  check("Symbol: nachschub:dose wird als SVG gerendert", !!svgOk && svgOk.kids > 2 && svgOk.w > 16, JSON.stringify(svgOk));
  await page.screenshot({ path: "/tmp/nachschub-vorrat-tablet.png" });

  // 1: tap = -1, second tap within 1.5 s does not count
  const before = await text("i0");
  await page.mouse.move(0, 0);
  const box = await tile("i0").boundingBox();
  const click = () => page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await click(); await sleep(150); await click();
  await sleep(100);
  const after = await text("i0");
  check("1: Tipp = -1, Doppeltipp zählt einmal", before.includes("3 / 3") && after.includes("2 / 3") && after.includes("gezählt"), `${before} -> ${after}`);

  // 2: undo bar restores
  await page.locator("nachschub-vorrat-card >> css=.undo-bar button").click();
  await sleep(150);
  check("2: Rückgängig (Leiste) stellt Wert wieder her", (await text("i0")).includes("3 / 3"));
  await sleep(1600); await click(); await sleep(150);
  await page.locator("nachschub-vorrat-card >> css=[data-history]").click();
  await sleep(100);
  await page.locator("nachschub-vorrat-card >> css=.history li button").first().click();
  await sleep(150);
  check("2: Rückgängig (Verlauf) stellt Wert wieder her", (await text("i0")).includes("3 / 3"));
  await page.mouse.click(3, 3); await sleep(150);

  // 4: long press -> set stock 0 and pause; in no list
  const b2 = await tile("i2").boundingBox();
  await page.mouse.move(b2.x + b2.width / 2, b2.y + b2.height / 2);
  await page.mouse.down(); await sleep(700); await page.mouse.up();
  const minus = page.locator("nachschub-vorrat-card >> css=nachschub-item-menu >> css=nachschub-stepper >> nth=0 >> css=[data-minus]");
  for (let k = 0; k < 3; k++) { await minus.click(); await sleep(60); }
  await sleep(900);
  check("4: Bestand setzen wirkt ohne Knopf", (await text("i2")).includes("0 / 3"));
  await page.locator("nachschub-vorrat-card >> css=nachschub-item-menu >> css=[data-cancel]").click();
  await sleep(150);
  check("4: Lang-Tipp ändert Bestand", (await text("i2")).includes("0 / 3"));
  await page.mouse.move(b2.x + b2.width / 2, b2.y + b2.height / 2);
  await page.mouse.down(); await sleep(700); await page.mouse.up();
  await page.locator("nachschub-vorrat-card >> css=nachschub-item-menu >> css=.link[data-action=pause]").click();
  await sleep(200);
  const both = await ctx.newPage();
  await both.goto(BASE + "?card=both&n=12");
  await both.evaluate(() => window.fake.hass.callService("nachschub", "set_stock", { item_id: "i3", menge: 0 }));
  await both.evaluate(() => window.fake.hass.callWS({ type: "call_service", service: "update_item", service_data: { item_id: "i3", status: "pausiert" } }));
  await sleep(200);
  const lists = await both.evaluate(() => {
    const root = (id) => document.querySelector(id).shadowRoot;
    return {
      vorrat: [...root("nachschub-vorrat-card").querySelectorAll("nachschub-tile")].map((t) => t.getAttribute("data-id")),
      missing: [...root("nachschub-einkaufen-card").querySelectorAll(".missing-list [data-row]")].map((r) => r.dataset.row),
      basket: [...root("nachschub-einkaufen-card").querySelectorAll(".basket-list [data-row]")].map((r) => r.dataset.row),
    };
  });
  check("4: pausiert erscheint in keiner Liste", !lists.vorrat.includes("i3") && !lists.missing.includes("i3") && !lists.basket.includes("i3"), JSON.stringify(lists));
  const menuGone = await page.locator("nachschub-vorrat-card >> css=nachschub-tile[data-id=i2]").count();
  check("4: Lang-Tipp pausiert den Artikel", menuGone === 0);

  // Suche: Tap fokussiert das Feld, echte Tastatureingaben landen darin
  await page.locator("nachschub-vorrat-card >> css=[data-search]").click();
  const focused = await page.evaluate(() => document.querySelector("nachschub-vorrat-card").shadowRoot.activeElement?.hasAttribute("data-search-input"));
  await page.keyboard.type("kä");
  await sleep(150);
  const hits = await page.locator("nachschub-vorrat-card >> css=nachschub-tile").count();
  check("Suche: Feld fokussiert, Tastatur tippt hinein, filtert", focused === true && hits === 1, JSON.stringify({ focused, hits }));
  await page.locator("nachschub-vorrat-card >> css=[data-search-close]").click();
  await sleep(100);

  // 3: Einkaufen: check = restock to Soll, moves to Im Korb
  await both.locator("nachschub-einkaufen-card >> css=.missing-list [data-row=i1] nachschub-press button").click();
  await sleep(150);
  const moved = await both.evaluate(() => [...document.querySelector("nachschub-einkaufen-card").shadowRoot.querySelectorAll(".basket-list [data-row]")].map((r) => r.dataset.row));
  const stockAt = () => both.evaluate(() => document.querySelector("nachschub-vorrat-card").shadowRoot.querySelector("nachschub-tile[data-id=i1]")?.textContent.replace(/\s+/g, " "));
  check("3: Haken verschiebt nach Im Korb, Bestand zuhause bleibt", moved.includes("i1") && (await stockAt()).includes("0 / 3") && (await stockAt()).includes("im Korb"), await stockAt());
  await both.locator("nachschub-einkaufen-card >> css=[data-finish]").click();
  await sleep(200);
  check("3: Einkauf beenden bucht den Bestand", (await stockAt()).includes("3 / 3"), await stockAt());
  await both.screenshot({ path: "/tmp/nachschub-both.png", fullPage: true });

  // more items than fit: tiles shrink to the minimum, then scroll
  const many = await ctx.newPage();
  await many.goto(BASE + "?card=vorrat&n=12");
  await many.evaluate(async () => { for (let k = 0; k < 48; k++) await window.fake.hass.callWS({ type: "call_service", service: "add_item", service_data: { name: "Extra " + k, soll: 2 } }); });
  await sleep(200);
  const big = await many.evaluate(() => { const g = document.querySelector("nachschub-vorrat-card").shadowRoot.querySelector(".grid"); const t = g.querySelector("nachschub-tile"); return { sh: g.scrollHeight, ch: g.clientHeight, th: t.getBoundingClientRect().height }; });
  check("Layout: >12 Artikel -> Kacheln mind. 132px, dann Scrollen", big.th >= 131 && big.sh > big.ch, JSON.stringify(big));

  // Handy: konfigurierte 6 Spalten werden auf 3 begrenzt
  const ph = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await ph.goto(BASE + "?card=vorrat&n=12");
  await sleep(500);
  await ph.evaluate(() => document.querySelector("nachschub-vorrat-card").setConfig({ sperre: false, spalten: 6 }));
  await sleep(400);
  const phoneCols = await ph.evaluate(() => getComputedStyle(document.querySelector("nachschub-vorrat-card").shadowRoot.querySelector(".grid")).gridTemplateColumns.split(" ").length);
  check("Handy: spalten: 6 wird auf 3 Spalten begrenzt", phoneCols === 3, String(phoneCols));
  await ph.screenshot({ path: "/tmp/phone6.png" });
  await ph.close();

  // Sperre: startet gesperrt, Schloss entsperrt, sperrt nach Ruhezeit wieder (8 s im Demo)
  const lockp = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await lockp.goto(BASE + "?card=vorrat&n=12&sperre=1");
  await sleep(600);
  const cnt = () => lockp.evaluate(() => document.querySelector("nachschub-vorrat-card").shadowRoot.querySelector("nachschub-tile[data-id=i0]").textContent.replace(/\s+/g, " "));
  const lockedBefore = await cnt();
  await lockp.locator("nachschub-vorrat-card >> css=nachschub-tile[data-id=i0]").click();
  await sleep(200);
  check("Sperre: gesperrt beim Start, Tipp zählt nicht", (await cnt()) === lockedBefore, lockedBefore);
  await lockp.locator("nachschub-vorrat-card >> css=[data-lock]").click();
  await sleep(100);
  await lockp.locator("nachschub-vorrat-card >> css=nachschub-tile[data-id=i0]").click();
  await sleep(200);
  check("Sperre: nach Entsperren zählt der Tipp", (await cnt()) !== lockedBefore, await cnt());
  // Bearbeiten: Schloss lange halten, Tipp öffnet das Menü ohne abzuziehen
  const lb = await lockp.locator("nachschub-vorrat-card >> css=[data-lock]").boundingBox();
  await lockp.mouse.move(lb.x + lb.width / 2, lb.y + lb.height / 2);
  await lockp.mouse.down(); await sleep(1700); await lockp.mouse.up();
  await sleep(150);
  const afterCapture = await cnt();
  await lockp.locator("nachschub-vorrat-card >> css=nachschub-tile[data-id=i0]").click();
  await sleep(200);
  const menuOpen = await lockp.locator("nachschub-vorrat-card >> css=nachschub-item-menu").count();
  check("Sperre: Schloss halten = Bearbeiten, Tipp öffnet Menü ohne Abzug", menuOpen === 1 && (await cnt()) === afterCapture, await cnt());
  await sleep(500);
  await lockp.locator("nachschub-vorrat-card >> css=nachschub-item-menu >> css=[data-cancel]").click();
  await sleep(9000);
  const lockedAgain = await lockp.evaluate(() => !!document.querySelector("nachschub-vorrat-card").shadowRoot.querySelector(".banner.locked"));
  check("Sperre: sperrt sich nach der Ruhezeit selbst", lockedAgain === true);

  await browser.close();
  const failed = results.filter((r) => !r[0]);
  console.log(`\n${results.length - failed.length}/${results.length} bestanden`);
  process.exit(failed.length ? 1 : 0);
})();
