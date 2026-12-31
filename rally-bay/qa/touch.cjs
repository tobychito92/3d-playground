// Run with Playwright against a local build. All input goes through browser pointer events.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.RB_CHROME || "/usr/bin/chromium",
    args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
  });
  try {
    const page = await b.newPage({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      ignoreHTTPSErrors: !!process.env.RB_TEST_PROXY,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.addInitScript(() => {
      window.requestAnimationFrame = (f) => (window.next = f);
      let t = 0;
      window.frame = () => next((t += 33));
      if (window.WebGL2RenderingContext) {
        for (const k of ["drawArrays", "drawElements"])
          WebGL2RenderingContext.prototype[k] = () => {};
      }
    });
    const session = await page.context().newCDPSession(page);
    const fire = (type, ...touchPoints) =>
      session.send("Input.dispatchTouchEvent", { type, touchPoints });
    const tick = () => page.evaluate(() => frame());
    const click = async (s) => {
      await page.evaluate((s) => document.querySelector(s).click(), s);
      await tick();
    };
    const button = async (s, id, x = 0.5, y = 0.5) => {
      const rect = await page.locator(s).boundingBox();
      return {
        id,
        x: Math.round(rect.x + rect.width * x),
        y: Math.round(rect.y + rect.height * y),
      };
    };
    await page.goto(process.env.RB_URL || "http://localhost:8349/");
    await tick();
    await click("[data-mode=quick]");
    for (const left of [false, true]) {
      if (left) {
        for (const s of [
          "#pause",
          "[data-cmd=settings]",
          "[data-cmd=leftHand]",
          "#close",
          "#close",
        ])
          await click(s);
      }
      for (const [width, height] of [
        [320, 568],
        [375, 667],
        [390, 844],
        [568, 320],
        [844, 390],
        [1280, 720],
      ]) {
        await page.setViewportSize({ width, height });
        await tick();
        const report = await page.evaluate(() => {
          const boxes = [
            "#pad",
            "#spinMode",
            "#pause",
            "#score",
            "#tip",
            ...Array.from(
              document.querySelectorAll("[data-shot]"),
              (el) => "[data-shot=" + el.dataset.shot + "]",
            ),
          ];
          const rect = (s) => document.querySelector(s).getBoundingClientRect();
          const problems = [];
          for (let a = 0; a < boxes.length; a++) {
            let x = rect(boxes[a]);
            if (
              x.left < 0 ||
              x.top < 0 ||
              x.right > innerWidth ||
              x.bottom > innerHeight ||
              !x.width
            )
              problems.push([boxes[a], "bounds"]);
            if (
              !["#score", "#tip"].includes(boxes[a]) &&
              Math.min(x.width, x.height) < 44
            )
              problems.push([boxes[a], "size"]);
            for (let b = a + 1; b < boxes.length; b++) {
              const y = rect(boxes[b]);
              if (
                x.left < y.right &&
                x.right > y.left &&
                x.top < y.bottom &&
                x.bottom > y.top
              )
                problems.push([boxes[a], boxes[b]]);
            }
          }
          return { left: rect("footer").x < rect("#pad").x, problems };
        });
        assert.deepEqual(
          report,
          { left, problems: [] },
          JSON.stringify({ width, height, report }),
        );
      }
      const pad = await button("#pad", 1, 0.83),
        drive = await button("[data-shot=drive]", 2);
      await fire("touchStart", pad);
      await fire("touchStart", pad, drive);
      await tick();
      const status = () =>
        page.evaluate(() => [
          !!document.querySelector("#stick").style.transform,
          !document.querySelector("#meter").hidden,
          document.querySelector("#action").textContent,
        ]);
      assert.deepEqual(await status(), [true, true, "發球"]);
      if (!left) {
        await fire("touchCancel");
        await tick();
        assert.deepEqual(await status(), [false, false, "發球"]);
      } else {
        await fire("touchEnd", drive);
        await tick();
        assert.deepEqual(await status(), [true, false, "平擊"]);
        await fire("touchEnd");
        await tick();
        assert.deepEqual(await status(), [false, false, "平擊"]);
      }
    }
    await page.reload();
    await tick();
    assert.ok(
      await page.evaluate(() => document.body.classList.contains("lefty")),
    );
    assert.deepEqual(errors, []);
    console.log(
      "12 layouts, pointer capture, cancelled swing, moving serve and persisted preference passed",
    );
  } finally {
    await b.close();
  }
})();
