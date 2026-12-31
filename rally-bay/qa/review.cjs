// Go through real menus, verify the serve decision, rewind, return and finish.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--no-sandbox", "--disable-webgl"],
  });
  try {
    const p = await b.newPage({
      viewport: { width: 390, height: 844 },
      ignoreHTTPSErrors: !!process.env.RB_TEST_PROXY,
      isMobile: true,
      hasTouch: true,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() => {
      let now = 0;
      window.requestAnimationFrame = (f) => (window.next = f);
      window.tick = () => next((now += 110));
      window.q = (s) => document.querySelector(s);
      window.c = (s) => {
        q(s).click();
        tick();
      };
      window.waitState = (fn) => {
        for (let i = 0; i < 140; i++) {
          tick();
          if (fn()) return;
        }
        throw Error("stalled " + q("#tip").textContent);
      };
      window.lose = () => {
        c("[data-shot=drive]");
        waitState(() => !q("#flash").hidden);
        waitState(() => !q("#again").hidden || q("dialog").open);
      };
    });
    await p.goto(process.env.RB_URL || "http://localhost:8349/");
    await p.evaluate(() => {
      tick();
      c("[data-mode=singles]");
      c("[data-cmd=side11]");
      lose();
      lose();
      c("#pause");
      c("[data-cmd=review]");
    });
    const summary = await p.innerText("#panel");
    assert.match(summary, /換發球\s*0 – 0/);
    assert.match(summary, /對方 \+1\s*0 – 1/);
    if (process.env.RB_SNAP)
      await p.screenshot({ path: "/tmp/side54.jpg", quality: 94 });
    await p.evaluate(() => {
      c("[data-cmd=clip-0]");
      c("[data-cmd=angle]");
      q("#seek").value = 554;
      q("#seek").dispatchEvent(new Event("input"));
      tick();
      c("[data-cmd=leave]");
      c("#close");
      if (q("dialog").dataset.view !== "pause") throw Error("Expected pause");
      c("#close");
      c("#again");
      c("[data-cmd=leave]");
      lose();
    });
    assert.equal(await p.textContent("#cpu"), "2");
    await p.evaluate(() => {
      c("#pause");
      c("[data-cmd=lobby]");
      c("[data-mode=quick]");
      for (let i = 0; i < 5; i++) lose();
      c("[data-cmd=review]");
    });
    assert.equal(await p.locator("button.decision").count(), 5);
    if (process.env.RB_SNAP)
      await p.screenshot({ path: "/tmp/lost54.jpg", quality: 94 });
    await p.evaluate(() => {
      c("[data-cmd=clip-1]");
      tick();
      c("[data-cmd=leave]");
      c("[data-cmd=backReport]");
    });
    assert.equal(await p.textContent(".result"), "0 – 5");
    await p.evaluate(() => {
      c("[data-cmd=retry]");
      c("#pause");
    });
    assert.equal(await p.locator("[data-cmd=review]").count(), 0);
    assert.deepEqual(errors, []);
    console.log(
      "PASS side-outs, pause + resume, replay previous point, replay final score, reset",
    );
  } finally {
    await b.close();
  }
})();
