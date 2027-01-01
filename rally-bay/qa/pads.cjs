const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--no-sandbox", "--disable-webgl"],
  });
  try {
    const p = await browser.newPage({
      viewport: { width: 1280, height: 720 },
      ignoreHTTPSErrors: !!process.env.RB_TEST_PROXY,
    });
    const errors = [];
    p.on("pageerror", (err) => errors.push(err.message));
    await p.addInitScript(() => {
      let now = 0;
      window.requestAnimationFrame = (fn) => (window.next = fn);
      window.tick = (ms = 50) => next((now += ms));
      window.q = (s) => document.querySelector(s);
      window.clickUI = (s) => {
        q(s).click();
        tick();
      };
      window.pulses = [];
      window.pad1 = {
        mapping: "standard",
        connected: true,
        index: 0,
        axes: [0, 0, 0, 0],
        buttons: Array.from({ length: 17 }, () => ({
          pressed: false,
          value: 0,
        })),
        vibrationActuator: {
          playEffect(name, v) {
            pulses.push([name, v.duration]);
            return Promise.resolve();
          },
        },
      };
      Object.defineProperty(navigator, "getGamepads", {
        value: () => {
          if (window.deny) throw Error("Not permitted in this frame");
          return [pad1, null, null, null];
        },
      });
      window.holdKey = (i, down) => {
        pad1.buttons[i].pressed = down;
        tick();
      };
      window.tapKey = (i) => {
        holdKey(i, true);
        holdKey(i, false);
      };
      window.waitForUI = (fn) => {
        for (let i = 0; i < 250; i++) {
          tick(75);
          if (fn()) return;
        }
        throw Error("Controller test stalled at " + q("#tip").textContent);
      };
    });
    const snap = async (label) => {
      if (process.env.RB_SNAP)
        await p.screenshot({
          path: process.env.RB_SNAP + label + ".jpg",
          quality: 96,
        });
    };
    await p.goto(process.env.RB_URL || "http://localhost:8349/");
    await p.evaluate(() => {
      tick();
      tapKey(0);
    });
    assert.equal(
      await p.evaluate(() => document.activeElement.dataset.mode),
      "quick",
    );
    await snap("home");
    await p.evaluate(() => tapKey(15));
    assert.equal(
      await p.evaluate(() => document.activeElement.dataset.mode),
      "friends",
    );
    await p.evaluate(() => {
      tapKey(14);
      tapKey(0);
      tick();
    });
    assert.ok(await p.isVisible("#play"));
    assert.equal(await p.textContent("[data-shot=smash] kbd"), "Y");
    await p.evaluate(() => {
      tapKey(4);
      holdKey(0, true);
    });
    assert.match(await p.textContent("#spinMode"), /上旋/);
    assert.ok(await p.isVisible("#meter"));
    await snap("serve");
    await p.evaluate(() => {
      pad1.connected = false;
      tick();
    });
    assert.equal(await p.innerText("#title"), "手掣斷線 · 已暫停");
    await p.evaluate(() => {
      pad1.connected = true;
      tick();
      tick();
      holdKey(0, false);
    });
    assert.ok(await p.isVisible("dialog"));
    await p.evaluate(() => tapKey(9));
    assert.ok(await p.isHidden("dialog"));
    assert.equal(await p.textContent("#action"), "發球");
    await p.evaluate(() => {
      holdKey(0, true);
      pad1.axes[2] = 0.93;
      tick();
      holdKey(0, false);
      pad1.axes[2] = 0;
    });
    assert.equal(await p.textContent("#action"), "平擊");
    assert.equal(await p.evaluate(() => pulses.length), 0);
    await p.evaluate(() => {
      waitForUI(() => !q("#again").hidden);
      tapKey(8);
      tapKey(3);
      tapKey(15);
    });
    assert.ok(await p.isVisible("#flight-map"));
    assert.match(await p.innerText("#hitCount"), /^2 \/ /);
    await p.evaluate(() => {
      tapKey(1);
      tapKey(9);
    });
    assert.equal(await p.getAttribute("dialog", "data-view"), "pause");
    await p.evaluate(() => {
      clickUI("[data-cmd=settings]");
      clickUI("[data-cmd=controller]");
    });
    assert.match(await p.textContent("#padState"), /已連接 1/);
    await snap("layout");
    await p.evaluate(() => {
      clickUI("[data-cmd=rumble]");
      clickUI("[data-cmd=bind-0]");
      clickUI("[data-cmd=bind-2]");
    });
    assert.equal(await p.textContent("[data-cmd=bind-0] span"), "旋轉");
    assert.equal(await p.evaluate(() => pulses.length), 1);
    await p.reload();
    await p.evaluate(() => {
      tick();
      tapKey(0);
      tapKey(0);
      tapKey(2);
    });
    assert.equal(await p.textContent("[data-shot=drive] kbd"), "X");
    assert.equal(await p.textContent("#action"), "平擊");
    assert.equal(await p.evaluate(() => pulses.length), 1);
    await p.evaluate(() => {
      window.deny = true;
      tick();
    });
    assert.ok(await p.isVisible("dialog"));
    await p.evaluate(() => {
      clickUI("#close");
      tick();
    });
    assert.ok(await p.isHidden("dialog"));
    assert.equal(await p.textContent("[data-shot=drive] kbd"), "Space");
    assert.deepEqual(errors, []);
    console.log(
      "PASS standard gamepad UI, input edges, reconnect, replay, remap, rumble and unavailable API",
    );
  } finally {
    await browser.close();
  }
})();
