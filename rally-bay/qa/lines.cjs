const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const gl = !!process.env.RB_WEBGL;
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: [
      "--no-sandbox",
      gl ? "--enable-unsafe-swiftshader" : "--disable-webgl",
    ],
  });
  try {
    const p = await browser.newPage({
      viewport: { width: 1366, height: 768 },
      isMobile: true,
      hasTouch: true,
      ignoreHTTPSErrors: !!process.env.RB_TEST_PROXY,
    });
    const errors = [];
    p.on("pageerror", (err) => errors.push(err.message));
    p.on("console", (msg) => {
      if (msg.type() === "error" && /THREE|WebGL|shader/.test(msg.text()))
        errors.push(msg.text());
    });
    await p.addInitScript((gl) => {
      let now = 0;
      window.requestAnimationFrame = (f) => (window.next = f);
      window.tick = (dt = 0) => next((now += dt));
      window.q = (s) => document.querySelector(s);
      window.c = (s) => {
        q(s).click();
        tick();
      };
      window.until = (f) => {
        for (let i = 0; i < 300; i++) {
          if (f()) return;
          tick(26);
        }
        throw Error("Game did not reach replay");
      };
      window.fast = true;
      if (gl)
        for (const method of [
          "drawArrays",
          "drawElements",
          "drawArraysInstanced",
          "drawElementsInstanced",
        ]) {
          const proto = WebGL2RenderingContext.prototype,
            orig = proto[method];
          proto[method] = function (...args) {
            if (!fast) return orig.apply(this, args);
          };
        }
    }, gl);
    await p.goto(process.env.RB_URL || "http://localhost:8349/");
    const score = await p.evaluate(() => {
      tick();
      c("#localLink");
      c("[data-cmd=localStart]");
      c("#seat0 [data-localshot=drive]");
      until(() => q("#seat1").classList.contains("on-ball"));
      c("#seat1 [data-localshot=drive]");
      until(() => !q("#pairAgain").hidden);
      c("#pairAgain");
      c("#flightToggle");
      c("#lineToggle");
      return q("#pairScore").textContent;
    });
    const text = (s) => p.locator(s).textContent({ timeout: 2000 });
    assert.ok(await p.isVisible("#lineCard"));
    assert.equal(await p.isVisible("#flight-map"), false);
    assert.equal(await text("#callNo"), "落點 1 / 2");
    assert.equal(await text("#callResult"), "界內");
    assert.match(await text("#callEdge"), /右邊線|左邊線|中線/);
    assert.equal(await text("#run"), "播放");
    const keys = async (code) => {
      await p.keyboard.press(code);
      await p.evaluate(() => tick());
    };
    await keys("ArrowRight");
    assert.equal(await text("#callNo"), "落點 2 / 2");
    assert.match(await text("#shotType"), /P2/);
    assert.equal(await p.isDisabled("#nextStroke"), true);
    for (const [width, height] of [
      [320, 568],
      [390, 844],
      [568, 320],
      [844, 390],
      [812, 556],
      [1366, 768],
    ]) {
      await p.setViewportSize({ width, height });
      const bad = await p.evaluate(() => {
        fast = false;
        window.dispatchEvent(new Event("resize"));
        tick();
        fast = true;
        const errors = [];
        const r = q("#lineCard").getBoundingClientRect();
        const top = q(".replay-title").getBoundingClientRect(),
          bottom = q(".replay-track").getBoundingClientRect();
        if (
          r.y < top.bottom ||
          r.bottom > bottom.y ||
          r.left < 0 ||
          r.right > innerWidth
        )
          errors.push([top.bottom, r.y, r.bottom, bottom.y]);
        for (const s of [
          "#lineCard",
          "#zoomCourt",
          "#smallCourt",
          ".call-title",
          ".call-meta",
          ".replay-title",
        ]) {
          const a = q(s);
          if (a.scrollWidth > a.clientWidth + 2)
            errors.push([s, a.scrollWidth, a.clientWidth]);
        }
        return errors;
      });
      if (process.env.RB_SNAP)
        await p.screenshot({
          path: process.env.RB_SNAP + width + ".jpg",
          quality: 96,
        });
      assert.deepEqual(
        bad,
        [],
        width + "x" + height + " " + JSON.stringify(bad),
      );
    }
    await keys("ArrowLeft");
    assert.equal(await text("#callNo"), "落點 1 / 2");
    await keys("Escape");
    assert.equal(await p.isVisible("#lineCard"), false);
    assert.ok(await p.isVisible("#flight-map"));
    await keys("c");
    assert.ok(await p.isVisible("#lineCard"));
    await p.evaluate(() => {
      c("#run");
      tick(90);
    });
    assert.equal(await p.isVisible("#lineCard"), false);
    assert.equal(await text("#run"), "暫停");
    await p.evaluate(() => c("[data-cmd=leave]"));
    assert.equal(await text("#pairScore"), score);
    assert.deepEqual(errors, []);
    console.log(
      "PASS",
      gl ? "WebGL" : "Canvas",
      "first and second shot, six line layouts, key jumps, replay controls, score",
    );
  } finally {
    await browser.close();
  }
})();
