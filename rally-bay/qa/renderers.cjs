// Boot without WebGL, then deliberately lose a functioning context mid-match.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const url = process.env.RB_URL || "http://localhost:8349/";
async function verify(lost) {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: [
      "--no-sandbox",
      lost ? "--enable-unsafe-swiftshader" : "--disable-webgl",
    ],
  });
  try {
    const page = await browser.newPage({
      ignoreHTTPSErrors: !!process.env.RB_TEST_PROXY,
      viewport: { width: 568, height: 320 },
      isMobile: true,
      hasTouch: true,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.addInitScript(() => {
      let t = 0;
      window.requestAnimationFrame = (fn) => (window.next = fn);
      window.frame = (dt = 70) => next((t += dt));
      window.q = (s) => document.querySelector(s);
      window.c = (s) => {
        q(s).click();
        frame();
      };
    });
    await page.goto(url);
    await page.evaluate(() => {
      frame();
      c("[data-mode=quick]");
      c("[data-shot=drive]");
    });
    if (lost) {
      await page.evaluate(() =>
        q("body>canvas")
          .getContext("webgl2")
          .getExtension("WEBGL_lose_context")
          .loseContext(),
      );
      await page.waitForFunction(
        () => q("dialog").open && q("body>canvas").getContext("2d"),
        null,
        { polling: 80 },
      );
      await page.evaluate(() => {
        frame();
        c("#close");
      });
    }
    await page.evaluate(() => {
      let count = 0;
      const check = () => {
        const cv = q("body>canvas");
        if (document.querySelectorAll("body>canvas").length !== 1)
          throw Error("Duplicate render surface");
        const ctx = cv.getContext("2d");
        if (!ctx) throw Error("Expected 2D fallback");
        const pixels = new Uint32Array(
          ctx.getImageData(0, 0, cv.width, cv.height).data.buffer,
        );
        if (new Set(pixels).size < 100) throw Error("Empty scene " + count);
        count++;
      };
      let i = 0;
      check();
      if (q("#action").textContent !== "平擊") throw Error("Interrupted serve");
      while (i++ < 220 && q("#again").hidden) frame();
      if (q("#again").hidden || q("#cpu").textContent !== "1")
        throw Error("Lost point");
      c("#again");
      for (let angle = 0; angle < 3; angle++) {
        const seek = q("#seek");
        seek.value = 350 + angle * 115;
        seek.dispatchEvent(new Event("input"));
        frame();
        check();
        c("[data-cmd=angle]");
      }
      c("[data-cmd=leave]");
      if (q("#cpu").textContent !== "1") throw Error("Replay changed score");
      c("#pause");
      c("[data-cmd=lobby]");
      for (let i = 0; i < 5; i++) {
        c("#ground");
        c("[data-cmd=venue" + i + "]");
        c(i % 2 ? "[data-mode=target]" : "[data-mode=doubles]");
        c("[data-shot=drive]");
        frame();
        check();
        c("#pause");
        c("[data-cmd=lobby]");
      }
    });
    assert.deepEqual(errors, []);
    console.log(
      lost
        ? "PASS live GPU loss preserves point, replay and all courts"
        : "PASS no WebGL, all courts, scoring, doubles, target and 3 replay angles",
    );
  } finally {
    await browser.close();
  }
}
(async () => {
  await verify(false);
  await verify(true);
})();
