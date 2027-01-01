const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const url = process.env.RB_URL || "http://localhost:8349/";
(async () => {
  const { challenge, hkDay } = await import("../daily.mjs");
  const now = Date.parse("2027-01-01T15:58:00Z");
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--disable-webgl", "--no-sandbox"],
  });
  try {
    const p = await b.newPage({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      permissions: ["clipboard-read", "clipboard-write"],
      ignoreHTTPSErrors: !!process.env.RB_TEST_PROXY,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript((now) => {
      let t = 0;
      window.time = now;
      Date.now = () => window.time;
      Object.defineProperty(performance, "now", { value: () => t });
      window.requestAnimationFrame = (fn) => (window.next = fn);
      window.tick = (dt = 61) => next((t += dt));
      window.q = (s) => document.querySelector(s);
      window.c = (s) => {
        q(s).click();
        tick();
      };
      window.waitState = (check) => {
        for (let i = 0; i < 180; i++) {
          tick();
          if (check()) return;
        }
        throw Error(q("#tip").innerText + q("#title").textContent);
      };
    }, now);
    await p.goto(url);
    await p.evaluate(() => {
      tick();
      c("#daily");
      c("[data-cmd=startDaily]");
      c("#pause");
      c("#close");
    });
    const play = async (t, i) => {
      if (t.serve) {
        await p.keyboard.down("Space");
        await p.evaluate(() => {
          for (let n = 0; n < 6; n++) tick(96);
        });
        await p.keyboard.up("Space");
      } else {
        await p.evaluate(() => {
          for (
            let j = 0;
            j < 3 && q("#spinMode").classList.contains("suggest");
            j++
          )
            c("#spinMode");
          c("[data-shot=drive]");
          waitState(() => ["go", "smash"].includes(q("#tip").dataset.state));
          tick(57);
        });
        const key = {
          drive: "Space",
          smash: "j",
          drop: "k",
          lob: "i",
          spin: "l",
          top: "l",
          slice: "l",
        }[t.shot];
        const dir = t.id === "direct" && (t.goal[0] < 0 ? "q" : "e");
        if (dir) await p.keyboard.down(dir);
        await p.keyboard.press(key);
        if (dir) await p.keyboard.up(dir);
      }
      const result = await p.evaluate(() => {
        waitState(() => !q("#flash").hidden);
        const score = q("#you").textContent,
          reason = q("#flash").textContent;
        waitState(() => !q("#again").hidden || q("dialog").open);
        return { score, reason };
      });
      assert.equal(+result.score, i + 1, t.id + " " + result.reason);
    };
    const tasks = challenge(hkDay(now)).rounds;
    for (let i = 0; i < tasks.length; i++) {
      if (i === 3)
        await p.evaluate(() => {
          window.time += 180000;
          tick();
        });
      await play(tasks[i], i);
    }
    assert.match(await p.textContent("#title"), /過關/);
    await p.evaluate(() => c("[data-cmd=copyDaily]"));
    await p.waitForFunction(
      () => q("#shareStatus").textContent.includes("已複製"),
      null,
      { polling: 50 },
    );
    const share = await p.evaluate(() => navigator.clipboard.readText());
    assert.match(share, /8\/8/);
    assert.match(share, /\?daily=2027-01-01/);
    assert.ok(!share.includes("rally="));
    const result = await p.evaluate(() => {
      c("[data-cmd=replay]");
      c("[data-cmd=leave]");
      c("[data-cmd=lobby]");
      c("#daily");
      return [
        q(".today").textContent,
        JSON.parse(localStorage.getItem("rallybay.v3")),
      ];
    });
    assert.match(result[0], /2027-01-02/);
    assert.equal(result[1].daily[0][0], hkDay(now));
    assert.equal(
      result[1].school.reduce((a, b) => a + b),
      0,
    );
    assert.equal(result[1].history.length, 0);
    const route = new URL(url);
    route.searchParams.set("daily", "2027-01-01");
    await p.goto(route.href);
    await p.evaluate(() => {
      tick();
      c("[data-cmd=startDaily]");
      for (let i = 0; i < 8; i++) {
        c("[data-shot=drive]");
        waitState(() => !q("#flash").hidden);
        waitState(() => !q("#again").hidden || q("dialog").open);
      }
    });
    const list = await p.evaluate(
      () => JSON.parse(localStorage.getItem("rallybay.v3")).daily,
    );
    assert.equal(list[0][1], result[1].daily[0][1]);
    assert.equal(list[0][2], 2);
    assert.deepEqual(errors, []);
    console.log(
      "PASS Hong Kong rollover, full challenge, share link, replay, score persistence and failed retry",
    );
  } finally {
    await b.close();
  }
})();
