// Exercise actual UI controls. With RB_WEBGL the match fast-forward skips
// rasterization, then every sampled replay frame renders through WebGL.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const gl = !!process.env.RB_WEBGL;
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: [
      "--no-sandbox",
      gl ? "--enable-unsafe-swiftshader" : "--disable-webgl",
    ],
  });
  try {
    const p = await b.newPage({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      ignoreHTTPSErrors: !!process.env.RB_TEST_PROXY,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(String(e)));
    p.on("console", (m) => {
      if (m.type() === "error" && /WebGL|THREE|shader/i.test(m.text()))
        errors.push(m.text());
    });
    await p.addInitScript((gl) => {
      let now = 0;
      window.requestAnimationFrame = (f) => (window.next = f);
      window.tick = (dt = 80) => next((now += dt));
      window.q = (s) => document.querySelector(s);
      window.c = (s) => {
        q(s).click();
        tick();
      };
      window.fast = true;
      if (gl)
        for (let key of [
          "drawArrays",
          "drawElements",
          "drawArraysInstanced",
          "drawElementsInstanced",
        ]) {
          const proto = WebGL2RenderingContext.prototype,
            f = proto[key];
          proto[key] = function (...args) {
            if (!fast) return f.apply(this, args);
          };
        }
    }, gl);
    await p.goto(process.env.RB_URL || "http://localhost:8349/");
    const score = await p.evaluate(() => {
      tick();
      c("#ground");
      c("[data-cmd=venue3]");
      c("[data-mode=doubles]");
      c("[data-shot=drive]");
      for (let i = 0; i < 600 && q("#again").hidden; i++) tick();
      if (q("#again").hidden) throw Error("No playable point");
      c("#again");
      c("#flightToggle");
      c("#nextStroke");
      fast = false;
      tick();
      return q("#you").textContent + "-" + q("#cpu").textContent;
    });
    assert.match(await p.innerText("#hitCount"), /^2 \/ /);
    assert.equal(await p.innerText("#run"), "播放");
    assert.ok(await p.isVisible("#flight-map"));
    assert.ok(
      (await p.getAttribute("#flight-line", "points")).split(" ").length > 5,
    );
    assert.ok(await p.isVisible("#flight-mate"));
    assert.ok(await p.isVisible("#flight-wing"));
    let i = 0;
    for (const [width, height] of [
      [390, 844],
      [320, 568],
      [568, 320],
      [844, 390],
      [1366, 768],
    ]) {
      await p.setViewportSize({ width, height });
      const metrics = await p.evaluate(() => {
        dispatchEvent(new Event("resize"));
        tick();
        const all = [
          ...document.querySelectorAll(
            ".replay-track button,.replay-title,#seek,#flight-map,.replay-track",
          ),
        ];
        const inBounds = all.every((el) => {
          const r = el.getBoundingClientRect();
          return (
            r.left >= -0.5 &&
            r.right <= innerWidth + 0.5 &&
            r.top >= 0 &&
            r.bottom <= innerHeight + 0.5 &&
            r.width > 20
          );
        });
        const map = q("#flight-map").getBoundingClientRect(),
          bar = q(".replay-track").getBoundingClientRect();
        return {
          inBounds,
          clear: map.bottom < bar.top || map.right < bar.left,
          noScroll:
            q(".replay-track").scrollWidth <=
            q(".replay-track").clientWidth + 1,
        };
      });
      assert.deepEqual(
        metrics,
        { inBounds: true, clear: true, noScroll: true },
        JSON.stringify({ width, height, metrics }),
      );
      if (process.env.RB_SNAP)
        await p.screenshot({
          path: process.env.RB_SNAP + i + ".jpg",
          quality: 94,
        });
      i++;
    }
    await p.evaluate(() => {
      fast = true;
      c("#prevStroke");
    });
    assert.match(await p.innerText("#hitCount"), /^1 \/ /);
    assert.ok(await p.isDisabled("#prevStroke"));
    assert.match(await p.innerText("#shotType"), /發球/);
    assert.ok(await p.isVisible("#flight-bounce"));
    await p.keyboard.press("ArrowRight");
    await p.evaluate(() => tick());
    assert.match(await p.innerText("#hitCount"), /^2 \/ /);
    await p.keyboard.press("End");
    await p.evaluate(() => tick());
    assert.ok(await p.isDisabled("#nextStroke"));
    assert.equal(await p.innerText("#run"), "再睇");
    await p.evaluate(() => {
      c("#rate");
      c("#rate");
      c("#run");
    });
    assert.equal(await p.innerText("#rate"), "0.25×");
    assert.equal(await p.innerText("#run"), "暫停");
    await p.evaluate(() => {
      c("#run");
      c("[data-cmd=angle]");
      c("#flightToggle");
      c("[data-cmd=leave]");
    });
    assert.ok(await p.isHidden("#replay"));
    assert.equal(
      (await p.innerText("#you")) + "-" + (await p.innerText("#cpu")),
      score,
    );
    assert.deepEqual(errors, []);
    console.log(
      "PASS " +
        (gl ? "WebGL" : "Canvas") +
        " replay timeline, four players, bounce, 5 layouts, keyboard, 0.25x and score isolation",
    );
  } finally {
    await b.close();
  }
})();
