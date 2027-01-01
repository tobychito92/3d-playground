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
    page.on("console", (m) => {
      if (m.type() === "error" && /WebGL|THREE|shader/i.test(m.text()))
        errors.push(m.text());
    });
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
      gl.drawArraysInstanced = (m, f, c, i) => draw(m, c * i);
      gl.drawElementsInstanced = (m, c, t, d, i) => draw(m, c * i);
      // Observe only the arena scoreboard's canvas, without adding a debug
      // API or a second, mock scoring implementation to the deployed game.
      const fill = CanvasRenderingContext2D.prototype.fillText;
      window.display = [];
      CanvasRenderingContext2D.prototype.fillText = function (text, ...args) {
        if (this.canvas.width === 1024 && this.canvas.height === 238)
          display.push(text);
        return fill.call(this, text, ...args);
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
      c("#pause");
      c("[data-cmd=lobby]");
      const venues = (out.venues = []);
      for (let lap = 0; lap < 2; lap++) {
        for (let i = 0; i < 5; i++) {
          c("#ground");
          c("[data-cmd=venue" + i + "]");
          tick(40);
          c("[data-mode=quick]");
          tick();
          venues.push(tick());
          if (i === 3 && lap === 0) {
            out.initialDisplay = display.slice(-4);
            display.length = 0;
            c("[data-shot=drive]");
            for (
              let f = 0;
              f < 180 && document.querySelector("#again").hidden;
              f++
            )
              tick(70);
            out.score = document.querySelector("#cpu").textContent;
            out.afterPoint = display.slice();
            c("#again");
            tick();
            out.replay = display.slice(-2);
            c("[data-cmd=leave]");
            tick();
          }
          c("#pause");
          c("[data-cmd=lobby]");
        }
      }
      return out;
    });
    console.log(JSON.stringify(vals, null, 2));
    assert.deepEqual(errors, []);
    assert.equal(vals.menuIdle.calls, 0);
    assert.deepEqual(vals.initialDisplay, ["0", "0", "RALLY", "BAY"]);
    assert.equal(vals.score, "1");
    assert.deepEqual(vals.afterPoint, ["0", "1", "RALLY", "BAY"]);
    assert.deepEqual(vals.replay, [
      "RALLY BAY",
      "P I C K L E B A L L    O P E N",
    ]);
    for (const frame of vals.venues) {
      assert.ok(frame.triangles > 0 && frame.triangles < 305000);
      assert.ok(frame.calls > 0 && frame.calls < 180);
    }
    assert.ok(vals.venues[9].MiB <= vals.venues[4].MiB + 0.2);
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
