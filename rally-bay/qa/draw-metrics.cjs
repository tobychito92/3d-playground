// Count submitted work without rasterizing it. This is not an FPS benchmark.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.RB_CHROME || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader", "--no-sandbox"],
  });
  try {
    const page = await b.newPage({
      viewport: { width: 844, height: 390 },
      deviceScaleFactor: 2,
      isMobile: true,
      ignoreHTTPSErrors: !!process.env.RB_TEST_PROXY,
      hasTouch: true,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.addInitScript(() => {
      let now = 0;
      const gl = WebGL2RenderingContext.prototype;
      const binds = gl.bindFramebuffer;
      let count = 0;
      gl.bindFramebuffer = function (t, obj) {
        window.fb = !!obj;
        return binds.call(this, t, obj);
      };
      window.clearStats = () => {
        window.stat = {
          calls: 0,
          triangles: 0,
          shadow: 0,
          shadows: 0,
          peak: 0,
        };
      };
      clearStats();
      const draw = (mode, n) => {
        stat.calls++;
        if (fb) stat.shadows++;
        if (mode === 4) {
          stat.triangles += n / 3;
          if (fb) stat.shadow += n / 3;
          stat.peak = Math.max(stat.peak, n / 3);
        }
      };
      gl.drawArrays = (m, f, c) => draw(m, c);
      gl.drawElements = (m, c) => draw(m, c);
      const fn = gl.bufferData;
      gl.bufferData = function (t, d, u) {
        count += d?.byteLength || 0;
        return fn.apply(this, arguments);
      };
      window.requestAnimationFrame = (f) => {
        window.next = f;
        return 1;
      };
      window.tick = (dt = 16) => {
        clearStats();
        next((now += dt));
        stat.MiB = Math.round(count / 104857.6) / 10;
        stat.res = [
          document.querySelector("canvas").width,
          document.querySelector("canvas").height,
        ];
        return stat;
      };
      window.c = (s) => document.querySelector(s).click();
    });
    await page.goto(process.env.RB_URL || "http://localhost:8349/");
    const vals = await page.evaluate(() => {
      const out = {};
      out.menu = tick();
      out.menuIdle = tick();
      c("[data-mode=doubles]");
      out.doubles = tick();
      c("[data-shot=drive]");
      out.play = tick();
      for (let i = 0; i < 40; i++) tick(56);
      out.slow = tick();
      c("#pause");
      c("[data-cmd=settings]");
      c('[data-quality="0"]');
      c("#close");
      c("#close");
      tick();
      out.eco = tick();
      c("#pause");
      c("[data-cmd=lobby]");
      c("[data-mode=quick]");
      out.singles = tick();
      c("#pause");
      c("[data-cmd=settings]");
      c('[data-sky="2"]');
      c("#close");
      c("#close");
      out.relight = tick();
      out.night = tick();
      c("#pause");
      c("[data-cmd=settings]");
      c('[data-quality="2"]');
      c("#close");
      c("#close");
      tick();
      out.high = tick();
      return out;
    });
    console.log(JSON.stringify(vals, null, 2));
    assert.deepEqual(errors, []);
    assert.equal(vals.menuIdle.calls, 0);
    assert.ok(vals.play.shadow > 0);
    assert.ok(vals.eco.triangles < vals.play.triangles * 0.58);
    for (const frame of [vals.slow, vals.eco, vals.singles, vals.night]) {
      assert.ok(frame.triangles > 0);
      assert.equal(frame.shadow, 0);
    }
    assert.ok(
      vals.relight.shadow > 0 && vals.high.shadow > vals.relight.shadow,
    );
  } finally {
    await b.close();
  }
})();
