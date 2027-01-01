const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const url = process.env.RB_URL || "http://localhost:8349/";
const storage = "rallybay.v3";
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--no-sandbox", "--disable-webgl"],
  });
  const errors = [];
  const open = async (c, seed) => {
    const p = await c.newPage();
    p.setDefaultTimeout(6000);
    p.on("pageerror", (e) => errors.push(String(e)));
    if (seed)
      await p.addInitScript(
        ({ storage, seed }) => {
          if (seed === "denied") {
            Object.defineProperty(window, "localStorage", {
              get() {
                throw new DOMException("Blocked", "SecurityError");
              },
            });
          } else if (localStorage.getItem(storage) === null)
            localStorage.setItem(storage, seed);
        },
        {
          storage,
          seed: typeof seed === "string" ? seed : seed && JSON.stringify(seed),
        },
      );
    await p.goto(url);
    await p.waitForSelector("[data-mode=quick]");
    return p;
  };
  const make = () =>
    browser.newContext({
      acceptDownloads: true,
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
      ignoreHTTPSErrors: !!process.env.RB_TEST_PROXY,
    });
  const cmd = (p, key) => p.locator("[data-cmd=" + key + "]").click();
  const current = (p) =>
    p.evaluate((k) => JSON.parse(localStorage.getItem(k)), storage);
  const settings = async (p) => {
    await p.locator("[data-open=settings]").click();
    await cmd(p, "saveData");
  };
  async function download(p) {
    const [d] = await Promise.all([
      p.waitForEvent("download"),
      cmd(p, "exportSave"),
    ]);
    assert.match(d.suggestedFilename(), /^Rally-Bay-\d{4}-\d{2}-\d{2}.json$/);
    const chunks = [];
    for await (const chunk of await d.createReadStream()) chunks.push(chunk);
    return Buffer.concat(chunks);
  }
  async function file(p, buffer) {
    const [chooser] = await Promise.all([
      p.waitForEvent("filechooser"),
      cmd(p, "pickSave"),
    ]);
    await chooser.setFiles({
      name: "Rally-Bay.json",
      mimeType: "application/json",
      buffer,
    });
  }
  const capture = async (p, name) => {
    if (process.env.RB_SNAP)
      await p.screenshot({
        path: process.env.RB_SNAP + name + ".jpg",
        quality: 96,
      });
  };
  try {
    const a = await make(),
      p = await open(a, {
        career: {
          xp: 1560,
          coins: 425,
          training: 2,
          titles: 1,
          rank: 3,
          owned: [true, false, true, true],
          bat: 3,
        },
        friends: [["Pear", "Moon", 7, 4]],
        alias: "Pear",
        players: [{ number: 88 }, { number: 10 }],
        daily: [[20599, 510, 1]],
        kit: 4,
        kit2: 3,
        champion: true,
        level: 2,
        auto: false,
        history: [[5, 0, 2, 8]],
        school: [1, 3, 4, 3, 2, 5, 5, 5],
        bests: { cups: 3 },
      });
    const source = await current(p);
    await settings(p);
    await capture(p, "from");
    const clean = await download(p);
    assert.equal(/Pear|Moon|alias|friends/.test(clean.toString()), false);
    await cmd(p, "shareFriends");
    const full = await download(p);
    assert.equal(JSON.parse(full).data.alias, "Pear");
    await a.close();
    const b = await make(),
      q = await open(b, { alias: "Wave" });
    const old = await current(q);
    await settings(q);
    await file(q, Buffer.from("bad file"));
    await q.getByText(/格式或內容/).waitFor();
    assert.deepEqual(await current(q), old);
    await file(q, Buffer.alloc(128 * 1024 + 1));
    await q.getByText(/太大/).waitFor();
    assert.deepEqual(await current(q), old);
    await file(q, clean);
    await q.waitForSelector(".save-compare");
    await capture(q, "compare");
    assert.deepEqual(await current(q), old);
    await cmd(q, "cancelSave");
    assert.deepEqual(await current(q), old);
    await file(q, full);
    await q.waitForSelector(".save-compare");
    assert.equal(
      await q.getAttribute("[data-cmd=takeFriends]", "aria-pressed"),
      "false",
    );
    await cmd(q, "applySave");
    await q.getByText(/進度已更新/).waitFor();
    const expected = { ...source, alias: old.alias, friends: old.friends };
    assert.deepEqual(await current(q), expected);
    await q.reload();
    await q.waitForSelector("[data-mode=quick]");
    assert.equal(await q.getAttribute("#assist", "aria-pressed"), "false");
    assert.equal(
      await q.getAttribute('[data-level="2"]', "aria-pressed"),
      "true",
    );
    await settings(q);
    await cmd(q, "undoSave");
    await cmd(q, "applySave");
    assert.deepEqual(await current(q), old);
    await file(q, full);
    await cmd(q, "takeFriends");
    await cmd(q, "applySave");
    assert.deepEqual(await current(q), source);
    await q.locator("#close").click();
    console.log(
      "PASS downloads, privacy, malformed file, cancel, restore, reload, rollback and full import",
    );
    const second = await open(b);
    await q.locator("#assist").click();
    await second.waitForFunction(
      () =>
        document.querySelector("#assist").getAttribute("aria-pressed") ===
        "true",
    );
    await second.locator("[data-mode=quick]").click();
    await second.locator("#pause").click();
    await q.locator("[data-level='1']").click();
    await second.waitForFunction(
      () => !document.querySelector("#saveAlert").hidden,
    );
    await cmd(second, "lobby");
    await second.locator("#saveAlert").click();
    await capture(second, "conflict");
    await cmd(second, "keepMine");
    await q.locator("[data-level='0']").click();
    await cmd(second, "applySave");
    await second.getByText(/重新比較/).waitFor();
    assert.equal((await current(q)).level, 0);
    await cmd(second, "loadOther");
    await cmd(second, "applySave");
    assert.equal((await current(q)).level, 0);
    assert.equal(
      await second.getAttribute('[data-level="0"]', "aria-pressed"),
      "true",
    );
    await b.close();
    console.log(
      "PASS idle and busy tabs, stale confirmation rejected, newer data selected",
    );
    const blocked = await make(),
      denied = await open(blocked, "denied");
    await denied.locator("#saveAlert").click();
    const data = await download(denied);
    assert.equal(JSON.parse(data).format, "Rally Bay");
    await blocked.close();
    const corrupt = await make(),
      damaged = await open(corrupt, "{");
    await damaged.locator("#saveAlert").click();
    assert.equal(
      await damaged.evaluate((k) => localStorage.getItem(k), storage),
      "{",
    );
    await file(damaged, clean);
    await cmd(damaged, "applySave");
    assert.equal((await current(damaged)).career.xp, 1560);
    assert.equal(
      await damaged.evaluate(
        (k) => localStorage.getItem(k + ".damaged"),
        storage,
      ),
      "{",
    );
    await corrupt.close();
    assert.deepEqual(errors, []);
    console.log("PASS browser storage denied and damaged save recovery");
  } finally {
    await browser.close();
  }
})();
