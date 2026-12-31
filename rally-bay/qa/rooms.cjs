// Run against the real invite relay with RB_URL; supply Playwright in NODE_PATH.
// The browser clock stays live. Software-only CI can skip WebGL draw calls with
// RB_FAST=1. Rendering is exercised separately in the visual smoke tests.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const url = process.env.RB_URL || "http://localhost:8349/";
const check = async (p, fn, timeout = 20000) =>
  p.waitForFunction(fn, null, { timeout, polling: 40 });
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: [
      "--no-sandbox",
      process.env.RB_NO_GL ? "--disable-webgl" : "--enable-unsafe-swiftshader",
      "--disable-backgrounding-occluded-windows",
      "--disable-background-timer-throttling",
      "--disable-renderer-backgrounding",
    ],
  });
  const contexts = [],
    pages = [],
    errors = [];
  async function create(phone = false) {
    const ctx = await browser.newContext({
      viewport: phone
        ? { width: 390, height: 844 }
        : { width: 1100, height: 650 },
      isMobile: phone,
      hasTouch: phone,
      permissions: ["clipboard-read", "clipboard-write"],
      ignoreHTTPSErrors: !!process.env.RB_TEST_PROXY,
    });
    contexts.push(ctx);
    await ctx.addInitScript((fast) => {
      window.clients = [];
      window.WebSocket = class extends WebSocket {
        constructor(...args) {
          super(...args);
          clients.push(this);
        }
      };
      if (fast)
        for (const fn of ["drawArrays", "drawElements"])
          WebGL2RenderingContext.prototype[fn] = () => {};
      window.getText = (s) => document.querySelector(s)?.textContent;
      window.clickGame = (s) => document.querySelector(s).click();
      document.addEventListener("click", () => {}, true);
    }, !!process.env.RB_FAST);
    const p = await ctx.newPage();
    pages.push(p);
    p.on("pageerror", (e) => errors.push(e.message));
    return p;
  }
  try {
    const h = await create(),
      g = await create(true);
    await h.goto(url);
    await check(h, () => !!document.querySelector("[data-mode=friends]"));
    assert.equal(await h.evaluate(() => clients.length), 0);
    await h.locator("[data-mode=friends]").click();
    await h.fill("#playerAlias", "松鼠");
    await h.locator("[data-cmd=netCreate]").click();
    await check(h, () => getText(".wire")?.includes("等緊"));
    await h.locator("[data-cmd=netCopy]").click();
    await check(h, () => getText("#inviteStatus")?.includes("已複製"));
    const link = await h.evaluate(() => navigator.clipboard.readText());
    assert(link.includes("#rally="));
    await g.goto(link);
    await g.waitForSelector("#inviteInput");
    assert.equal(await g.evaluate(() => clients.length), 0);
    await g.fill("#playerAlias", "小浪");
    await g.locator("[data-cmd=netJoin]").tap();
    await h.waitForSelector("[data-cmd=netStart]");
    await check(g, () => getText(".wire")?.includes("等房主"));
    console.log("PASS invite and explicit join");
    await h.locator("[data-cmd=netStart]").click();
    await check(g, () => getText("#action") === "等候");
    await check(h, () => getText("#action") === "發球");
    await g.locator("#pause").tap();
    await h.waitForSelector("#linkState");
    await g.locator("[data-cmd=close]").tap();
    await h.waitForSelector("#linkState", { state: "hidden" });
    console.log("PASS pause and resume");
    if (process.env.RB_OUTAGE) {
      await g.context().setOffline(true);
      await g.evaluate(() => clients.at(-1).close());
      await h.waitForSelector("#linkState", { timeout: 9000 });
      await g.context().setOffline(false);
      await h.waitForSelector("#linkState", {
        state: "hidden",
        timeout: 15000,
      });
      console.log("PASS outage recovery");
    }
    await g.evaluate(() => {
      let hit = false;
      const poll = () => {
        if (document.querySelector("dialog").open) return;
        const tip = getText("#tip");
        if (!hit && /出拍|可以扣殺/.test(tip)) {
          clickGame("[data-shot=drive]");
          hit = true;
        }
        if (getText("#action") === "發球") clickGame("[data-shot=drive]");
        requestAnimationFrame(poll);
      };
      requestAnimationFrame(poll);
    });
    await h.keyboard.press("Space");
    await check(
      g,
      () => getText("#count") === "2 拍" || getText("#you") === "1",
      22000,
    );
    await check(
      h,
      () => getText("#count") === "2 拍" || getText("#cpu") === "1",
      22000,
    );
    console.log("PASS a real cross-browser return");
    await check(
      h,
      () => document.querySelector("dialog").dataset.view === "result",
      70000,
    );
    await check(
      g,
      () => document.querySelector("dialog").dataset.view === "result",
      12000,
    );
    assert.equal(await h.innerText(".result"), "0 – 5");
    assert.equal(await g.innerText(".result"), "5 – 0");
    console.log("PASS mirrored final score and result");
    await h.evaluate(() => clickGame("[data-cmd=netAgain]"));
    await g.evaluate(() => clickGame("[data-cmd=netAgain]"));
    await check(
      g,
      () =>
        getText("#action") === "發球" && !document.querySelector("dialog").open,
    );
    await check(
      h,
      () =>
        getText("#action") === "等候" && !document.querySelector("dialog").open,
    );
    console.log("PASS rematch switches server");
    await g.evaluate(() => {
      clickGame("#pause");
      clickGame("[data-cmd=lobby]");
    });
    await check(h, () => getText("#panel").includes("好友已離開"));
    await g.evaluate(() => {
      clickGame("[data-mode=friends]");
      clickGame("[data-cmd=netBoard]");
    });
    assert.match(await g.innerText("#panel"), /小浪/);
    assert.match(await g.innerText("#panel"), /松鼠/);
    assert.deepEqual(errors, []);
    console.log("PASS leave, leaderboard, no browser errors");
  } catch (e) {
    for (const p of pages)
      console.log(
        await p
          .evaluate(() => [
            document.visibilityState,
            getText("#title"),
            getText(".wire"),
            getText("#tip"),
            getText("#matchName"),
            getText("#count"),
            getText("#you"),
            getText("#cpu"),
            getText("#linkState"),
            document.querySelector("dialog")?.open,
            clients.map((x) => x.readyState),
          ])
          .catch(() => []),
      );
    console.log(errors);
    throw e;
  } finally {
    await browser.close();
  }
})();
