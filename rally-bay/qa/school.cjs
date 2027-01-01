const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const url = process.env.RB_URL || "http://localhost:8349/";
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--disable-webgl", "--no-sandbox"],
  });
  try {
    const p = await browser.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
      ignoreHTTPSErrors: !!process.env.RB_TEST_PROXY,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() => {
      let t = 0;
      Object.defineProperty(performance, "now", { value: () => t });
      window.requestAnimationFrame = (f) => (window.next = f);
      window.tick = (dt = 66) => next((t += dt));
      window.q = (s) => document.querySelector(s);
      window.c = (s) => {
        q(s).click();
        tick();
      };
      window.text = (s) => q(s).textContent;
      window.waitState = (check) => {
        for (let i = 0; i < 190; i++) {
          tick();
          if (check()) return;
        }
        throw Error(
          "missing state " +
            text("#title") +
            " " +
            text("#tip") +
            " " +
            text("#flash"),
        );
      };
    });
    await p.goto(url);
    await p.evaluate(() => {
      tick();
      c("#academy");
      c("[data-cmd=learn-0]");
    });
    const keys = [
      "Space",
      "Space",
      "Space",
      "k",
      "Space",
      "j",
      "l",
      "i",
      "Space",
    ];
    for (let lesson = 0; lesson < keys.length; lesson++) {
      await p.evaluate(() => c("[data-cmd=takeLesson]"));
      for (let attempt = 0; attempt < 5; attempt++) {
        if (lesson === 6) {
          for (let j = 0; j < 3; j++) {
            if (
              !(await p.evaluate(() =>
                q("#spinMode").classList.contains("suggest"),
              ))
            )
              break;
            await p.keyboard.press("v");
            await p.evaluate(() => tick());
          }
        }
        if (lesson === 0) {
          await p.keyboard.down("Space");
          await p.evaluate(() => {
            for (let i = 0; i < 5; i++) tick(100);
          });
          assert.match(await p.textContent("#tip"), /放手/);
          await p.keyboard.up("Space");
        } else {
          await p.keyboard.press("Space");
          await p.evaluate(() => {
            waitState(() => ["go", "smash"].includes(q("#tip").dataset.state));
            tick(90);
          });
          const direction = attempt % 2 ? "e" : "q";
          if (lesson === 2) await p.keyboard.down(direction);
          await p.keyboard.press(keys[lesson]);
          if (lesson === 2) await p.keyboard.up(direction);
        }
        const result = await p.evaluate(() => {
          waitState(() => !q("#flash").hidden);
          const ok = text("#you"),
            why = text("#flash");
          waitState(() => !q("#again").hidden || q("dialog").open);
          return { ok, why };
        });
        assert.equal(
          +result.ok,
          attempt + 1,
          JSON.stringify({ lesson, attempt, result }),
        );
        if (attempt === 2) {
          await p.evaluate(() => {
            c("#again");
            c("[data-cmd=angle]");
            tick();
            c("[data-cmd=leave]");
          });
          assert.equal(await p.textContent("#you"), "3");
        }
      }
      assert.equal(await p.textContent("#title"), "過關！");
      if (lesson < keys.length - 1)
        await p.evaluate((i) => c("[data-cmd=learn-" + i + "]"), lesson + 1);
    }
    await p.evaluate(() => {
      c("[data-cmd=academy]");
    });
    assert.match(await p.textContent(".lesson-summary"), /27 \/ 27/);
    await p.reload();
    const state = await p.evaluate(() => {
      tick();
      c("#academy");
      return JSON.parse(localStorage.getItem("rallybay.v3"));
    });
    assert.deepEqual(state.school, Array(9).fill(5));
    assert.equal(state.history.length, 0);
    assert.equal(state.career.coins, 0);
    assert.equal(await p.locator(".courses button").count(), 9);
    assert.deepEqual(errors, []);
    console.log(
      "PASS 45 coaching points through keyboard, 9 replays, 27 stars, no league or career credit",
    );
  } finally {
    await browser.close();
  }
})();
