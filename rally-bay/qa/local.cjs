// Browser integration for two simultaneous human inputs and one match.
// Fast-forwarded WebGL frames skip rasterization, sampled frames render normally.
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
    p.on("console", (m) => {
      if (m.type() === "error" && /THREE|WebGL|shader/.test(m.text()))
        errors.push(m.text());
    });
    await p.addInitScript((gl) => {
      let now = 0;
      window.requestAnimationFrame = (f) => (window.next = f);
      window.tick = (dt = 60) => next((now += dt));
      window.q = (s) => document.querySelector(s);
      window.c = (s) => {
        q(s).click();
        tick();
      };
      window.cmd = (s) => c("[data-cmd=" + s + "]");
      window.tag = (i) => q("#seat" + i + " .seat-tag span").textContent;
      window.score = () =>
        Array.from(document.querySelectorAll("#pairScore strong"), (s) =>
          Number(s.textContent),
        );
      window.until = (check, dt = 60) => {
        for (let i = 0; i < 120; i++) {
          if (check()) return;
          tick(dt);
        }
        throw Error(
          "Timeout " +
            tag(0) +
            " / " +
            tag(1) +
            " " +
            score() +
            " " +
            q("#modal").dataset.view,
        );
      };
      window.pad = (index) => ({
        index,
        mapping: "standard",
        connected: true,
        buttons: Array.from({ length: 17 }, () => ({ pressed: false })),
        axes: [0, 0, 0, 0],
      });
      window.pads = [];
      window.hold = (n, b, v) => {
        pads[n].buttons[b].pressed = v;
        tick();
      };
      Object.defineProperty(navigator, "getGamepads", { value: () => pads });
      window.fast = true;
      if (gl)
        for (const method of [
          "drawArrays",
          "drawElements",
          "drawArraysInstanced",
          "drawElementsInstanced",
        ]) {
          const proto = WebGL2RenderingContext.prototype,
            original = proto[method];
          proto[method] = function (...args) {
            if (!fast) return original.apply(this, args);
          };
        }
    }, gl);
    await p.goto(process.env.RB_URL || "http://localhost:8349/");
    const snap = async (label) => {
      await p.evaluate(() => {
        fast = false;
        tick(0);
        fast = true;
      });
      if (process.env.RB_SNAP)
        await p.screenshot({
          path: process.env.RB_SNAP + label + ".jpg",
          quality: 95,
        });
    };
    const text = (sel) => p.locator(sel).textContent();
    const point = () =>
      p.evaluate(() =>
        until(() => !q("#pairAgain").hidden || q("#modal").open),
      );
    const key = async (name) => {
      await p.keyboard.press(name);
      await p.evaluate(() => tick(25));
    };
    const score = () => p.evaluate(() => score());
    const command = (cmd) => p.evaluate((a) => cmd(a), cmd);
    const home = await p.evaluate(() => {
      tick();
      c("#ground");
      cmd("venue3");
      c("#localLink");
      cmd("localLimit7");
      cmd("localFirst1");
      cmd("localRun0");
      cmd("localStart");
      return [tag(0), tag(1), JSON.parse(localStorage["rallybay.v3"]).career];
    });
    assert.deepEqual(home.slice(0, 2), ["等對方發球", "你發球"]);
    assert.match(await text("#pairScore"), /搶 7 分/);
    await key("Space");
    assert.equal(await p.evaluate(() => tag(1)), "你發球");
    await key("v");
    await key("o");
    await key("o");
    assert.equal(await text("#seat0 .turnSpin span"), "上旋 ↻");
    assert.equal(await text("#seat1 .turnSpin span"), "下旋 ↻");
    await key("Enter");
    await point();
    assert.deepEqual(await score(), [0, 1]);
    await key("r");
    assert.match(await text("#shotType"), /P2 · 發球/);
    await key("Escape");
    assert.deepEqual(await score(), [0, 1]);
    await key("Escape");
    await command("lobby");
    await p.evaluate(() => {
      c("#localLink");
      cmd("localRun1");
      cmd("localLimit5");
      cmd("localFirst0");
      cmd("localStart");
    });
    for (const [width, height] of [
      [320, 568],
      [390, 844],
      [568, 320],
      [844, 390],
      [900, 900],
      [1024, 768],
      [1366, 768],
    ]) {
      await p.setViewportSize({ width, height });
      const problems = await p.evaluate(() => {
        window.dispatchEvent(new Event("resize"));
        tick();
        const selectors = [
          "#pairScore",
          "#pause",
          "#seat0 .seat-tag",
          "#seat1 .seat-tag",
          "#seat0 .seat-shots",
          "#seat1 .seat-shots",
        ];
        const boxes = selectors.map((s) => q(s).getBoundingClientRect());
        const errors = [];
        for (const [i, r] of boxes.entries()) {
          if (
            r.x < 0 ||
            r.y < 0 ||
            r.right > innerWidth + 1 ||
            r.bottom > innerHeight + 1
          )
            errors.push(selectors[i] + " clipped");
          for (let j = 0; j < i; j++) {
            const b = boxes[j];
            if (
              b.x < r.right &&
              b.right > r.x &&
              b.y < r.bottom &&
              b.bottom > r.y
            )
              errors.push([selectors[i], selectors[j]]);
          }
        }
        for (const b of document.querySelectorAll(".seat-shots button")) {
          const r = b.getBoundingClientRect();
          if (
            r.width < 37 ||
            r.height < 37 ||
            b.scrollWidth > b.clientWidth + 1
          )
            errors.push(b.outerHTML);
        }
        return errors;
      });
      assert.deepEqual(
        problems,
        [],
        "layout " + width + "x" + height + " " + JSON.stringify(problems),
      );
      if (process.env.RB_SNAP || width === 568 || width === 1366)
        await snap("layout" + width);
    }
    // Hold one shot while the other player moves using a different contact.
    const session = await p.context().newCDPSession(p);
    const touch = (type, touchPoints) =>
      session.send("Input.dispatchTouchEvent", { type, touchPoints });
    async function center(selector, id) {
      const r = await p.locator(selector).boundingBox();
      return { x: r.x + r.width / 2, y: r.y + r.height / 2, id };
    }
    const a = await center("#seat0 [data-localshot=drive]", 1);
    const b = await center("#seat1 .courtMove", 2);
    await touch("touchStart", [a, b]);
    await touch("touchMove", [
      { ...a, x: a.x + 50 },
      { ...b, x: b.x - 40 },
    ]);
    await p.evaluate(() => tick());
    assert.ok(await p.isVisible("#seat1 .courtMove i"));
    assert.ok(await p.isVisible("#seat0 .charging"));
    await touch("touchCancel", []);
    await p.evaluate(() => tick());
    assert.equal(await p.evaluate(() => tag(0)), "你發球");
    assert.equal(await p.isVisible("#seat1 .courtMove i"), false);
    assert.equal(await p.isVisible("#seat0 .charging"), false);
    // P1 serves, P2 returns and wins when P1 lets it go. Replay must retain the score.
    await key("Space");
    await p.evaluate(() =>
      until(() => tag(1) === "出拍！" || tag(1) === "扣殺！", 15),
    );
    await key("Enter");
    await p.evaluate(() => until(() => tag(1).includes("km/h"), 15));
    await snap("return");
    await point();
    assert.deepEqual(await score(), [0, 1]);
    await key("r");
    assert.match(await text("#shotType"), /P1 · 發球/);
    await command("nextStroke");
    assert.match(await text("#shotType"), /P2 · 平擊/);
    await key("Escape");
    assert.deepEqual(await score(), [0, 1]);
    // The one connected pad always maps to P2. Add a second, then check hotplug safety.
    await p.evaluate(() => {
      pads.push(pad(0));
      tick();
      hold(0, 0, true);
    });
    assert.ok(await p.isVisible("#seat1 .charging"));
    await p.evaluate(() => {
      pads.push(pad(1));
      tick();
    });
    assert.equal(await p.getAttribute("#modal", "data-view"), "pause");
    await p.evaluate(() => {
      hold(0, 0, false);
      cmd("close");
      hold(0, 0, true);
      hold(0, 0, false);
    });
    assert.equal(await p.evaluate(() => tag(1)), "你發球");
    await p.evaluate(() => {
      hold(1, 0, true);
      pads[1].connected = false;
      tick();
    });
    assert.ok(await p.isVisible("#modal"));
    await p.evaluate(() => {
      cmd("close");
      tick();
      hold(0, 0, true);
      hold(0, 0, false);
    });
    await point();
    assert.deepEqual(await score(), [0, 2]);
    for (let n = 3; n <= 5; n++) {
      await key("Enter");
      await point();
      assert.deepEqual(await score(), [0, n]);
    }
    assert.equal(await text("#title"), "P2 贏咗！");
    assert.equal(
      await p.evaluate(
        () => JSON.parse(localStorage["rallybay.v3"]).history.length,
      ),
      0,
    );
    assert.deepEqual(
      await p.evaluate(() => JSON.parse(localStorage["rallybay.v3"]).career),
      home[2],
    );
    await snap("result");
    await command("review");
    assert.equal(await p.locator(".decision").count(), 5);
    assert.match(await text(".decision:last-child"), /P2 \+1/);
    await command("clip-0");
    await command("leave");
    await command("backReport");
    await command("localRematch");
    assert.equal(await p.evaluate(() => tag(1)), "你發球");
    assert.deepEqual(await score(), [0, 0]);
    await key("Escape");
    await command("lobby");
    await p.evaluate(() => {
      c("[data-mode=quick]");
      c("[data-shot=drive]");
      tick();
    });
    assert.ok(await p.isVisible("#score"));
    assert.ok(!(await p.isVisible("#localHud")));
    await snap("solo");
    assert.deepEqual(errors, []);
    console.log(
      "PASS",
      gl ? "WebGL" : "Canvas",
      "7 layouts, simultaneous touch, mirrored return, review, keyboard, two pads, hotplug, rematch and solo history",
    );
  } finally {
    await browser.close();
  }
})();
