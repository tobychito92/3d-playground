const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const gl = !!process.env.RB_WEBGL;
(async () => {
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
    p.on("pageerror", (e) => errors.push(String(e)));
    p.on("console", (msg) => {
      if (msg.type() === "error" && /WebGL|shader|THREE/.test(msg.text()))
        errors.push(msg.text());
    });
    await p.addInitScript((gl) => {
      let time = 0;
      window.requestAnimationFrame = (f) => (window.next = f);
      window.tick = (dt = 35) => next((time += dt));
      window.q = (s) => document.querySelector(s);
      window.c = (s) => {
        q(s).click();
        tick();
      };
      window.dress = (key) => c('[data-dress="' + key + '"]');
      window.inventory = () => JSON.parse(localStorage["rallybay.v3"]);
      window.fast = true;
      window.gpu = { Texture: 0, Buffer: 0, uploads: 0 };
      if (gl) {
        const proto = WebGL2RenderingContext.prototype;
        for (const kind of ["Buffer", "Texture"])
          for (const action of ["create", "delete"]) {
            const key = action + kind,
              original = proto[key];
            proto[key] = function (...args) {
              gpu[kind] += action === "create" ? 1 : -1;
              return original.apply(this, args);
            };
          }
        const original = proto.bufferData;
        proto.bufferData = function (...args) {
          gpu.uploads++;
          return original.apply(this, args);
        };
        for (const key of [
          "drawArrays",
          "drawElements",
          "drawArraysInstanced",
          "drawElementsInstanced",
        ]) {
          const f = proto[key];
          proto[key] = function (...args) {
            if (!fast) return f.apply(this, args);
          };
        }
      }
    }, gl);
    await p.goto(process.env.RB_URL || "http://localhost:8349/");
    const snap = async (label) => {
      await p.evaluate(() => {
        window.dispatchEvent(new Event("resize"));
        fast = false;
        tick();
        fast = true;
      });
      if (process.env.RB_SNAP)
        await p.screenshot({
          path: process.env.RB_SNAP + label + ".jpg",
          quality: 93,
        });
    };
    await p.evaluate(() => {
      tick();
      c("[data-open=kit]");
    });
    for (const [width, height] of [
      [320, 568],
      [390, 844],
      [428, 926],
      [568, 320],
      [844, 390],
      [1024, 768],
      [1366, 768],
    ]) {
      await p.setViewportSize({ width, height });
      const layout = await p.evaluate(() => {
        window.dispatchEvent(new Event("resize"));
        tick();
        const d = q("#modal"),
          r = d.getBoundingClientRect(),
          s = q("#lockerStage").getBoundingClientRect();
        const overlaps =
          r.x + 0.6 < s.right &&
          s.x + 0.6 < r.right &&
          r.y + 0.6 < s.bottom &&
          s.y + 0.6 < r.bottom;
        const problems = Array.from(d.querySelectorAll("button"))
          .filter((b) => b.scrollWidth > b.clientWidth + 1)
          .map((b) => b.outerHTML);
        for (const b of d.querySelectorAll("#lockerTurn button")) {
          const k = b.getBoundingClientRect();
          if (
            document.elementFromPoint(k.x + k.width / 2, k.y + k.height / 2) !==
            b
          )
            problems.push("blocked " + b.outerHTML);
        }
        return {
          covered: overlaps,
          wide: d.scrollWidth > d.clientWidth + 1,
          scroll: d.scrollHeight - d.clientHeight,
          problems,
        };
      });
      assert.equal(layout.wide, false);
      assert.equal(layout.covered, false);
      assert.deepEqual(layout.problems, [], width + " " + layout.problems);
      assert.ok(
        layout.scroll <= 2,
        width + " at " + height + " scroll " + layout.scroll,
      );
      if (process.env.RB_SNAP) await snap("v" + width);
    }
    const before = await p.evaluate(() => inventory());
    assert.equal(before.players[0].number, 7);
    await p.evaluate(() => c('[data-kit="4"]'));
    assert.match(await p.textContent("#shirtName"), /解鎖/);
    assert.equal(await p.evaluate(() => inventory().kit), 0);
    const metrics = await p.evaluate(() => {
      for (let j = 0; j < 5; j++) dress("cut+");
      const start = { ...gpu };
      for (let j = 0; j < 15; j++) dress("cut+");
      const end = { ...gpu };
      for (let j = 0; j < 6; j++) dress("number-");
      return { start, end, afterNumber: { ...gpu } };
    });
    assert.equal(metrics.start.Buffer, metrics.end.Buffer);
    assert.equal(metrics.start.Texture, metrics.end.Texture);
    assert.equal(metrics.afterNumber.uploads, metrics.end.uploads);
    assert.equal(await p.inputValue("#jerseyNumber"), "01");
    await p.locator("#jerseyNumber").fill("86");
    await p.locator("#jerseyNumber").press("Enter");
    await p.evaluate(() => {
      c('[data-kit="2"]');
      c('[data-look=hair][data-swatch="4"]');
      dress("cut-");
      c('[data-look=skin][data-swatch="3"]');
    });
    await snap("p1back");
    const turn = await p.locator("#lockerDrag").boundingBox();
    if (gl) {
      await p.mouse.move(
        turn.x + turn.width * 0.41,
        turn.y + turn.height * 0.4,
      );
      await p.mouse.down();
      await p.mouse.move(
        turn.x + turn.width * 0.59,
        turn.y + turn.height * 0.4,
        { steps: 4 },
      );
      await p.mouse.up();
      assert.equal(
        await p.locator("[data-facing][aria-pressed=true]").count(),
        0,
      );
      await snap("side");
    }
    await p.evaluate(() => {
      c('[data-facing="-1"]');
      dress("zoom");
    });
    await snap("close");
    await p.evaluate(() => {
      c("#close");
      c("#localLink");
      c("[data-cmd=localLooks]");
      dress("cut+");
      dress("number-");
      c('[data-look=skin][data-swatch="2"]');
      c("#close");
    });
    assert.equal(await p.getAttribute("#modal", "data-view"), "localSetup");
    await p.evaluate(() => c("[data-cmd=localStart]"));
    await snap("pair");
    const two = await p.evaluate(() => inventory());
    assert.deepEqual(two.players, [
      { cut: 4, hair: 4, skin: 3, number: 86 },
      { cut: 2, hair: 1, skin: 2, number: 0 },
    ]);
    assert.equal(two.kit, 2);
    assert.equal(two.kit2, 1);
    await p.reload();
    await p.evaluate(() => {
      tick();
      c("[data-open=kit]");
    });
    assert.equal(await p.inputValue("#jerseyNumber"), "86");
    assert.deepEqual(await p.evaluate(() => inventory().players), two.players);
    const afterReset = await p.evaluate(() => {
      dress("original");
      return inventory();
    });
    assert.deepEqual(afterReset.players[0], before.players[0]);
    assert.deepEqual(afterReset.players[1], two.players[1]);
    assert.deepEqual(afterReset.career, before.career);
    assert.deepEqual(errors, []);
    console.log(
      "PASS",
      gl ? "WebGL" : "Canvas",
      "seven layouts, locked kits, 20 restyles, two saved players, independent reset, GPU allocation balance",
      metrics,
    );
  } finally {
    await browser.close();
  }
})();
