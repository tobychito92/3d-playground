import { test } from "node:test";
import assert from "node:assert/strict";
import { CourtCamera } from "./court-camera.js";
import { Match } from "./match.mjs";
import { seed } from "./benchmark.mjs";
import { Vector3 } from "three";

test("Small landscape screens keep live lobs below the scoreboard", () => {
  const point = new Vector3();
  for (const [width, height] of [
    [568, 320],
    [844, 390],
  ]) {
    globalThis.innerWidth = width;
    globalThis.innerHeight = height;
    for (const mode of ["quick", "doubles"]) {
      const m = new Match(seed(56));
      m.start(mode, 2);
      m.auto = true;
      const camera = new CourtCamera(m, { motion: true, quality: 1 });
      camera.cam.aspect = width / height;
      let lobs = 0;
      for (let i = 0; i < 3200 && m.phase !== "done"; i++) {
        if (m.phase === "ready") m.input("drive", 0.41);
        if (m.live && m.receiving && m.legal && m.close && !m.pending)
          m.input("lob", 0.83);
        for (let j = 0; j < 4; j++) m.step(1 / 160);
        camera.camera(0.025, false, false);
        camera.cam.updateMatrixWorld();
        if (!m.live || m.type !== "lob" || m.ball.y < 2) continue;
        const a = point.copy(m.ball).project(camera.cam);
        if (Math.abs(a.x) * width < 264) {
          lobs++;
          assert.ok(
            (1 - a.y) * height * 0.5 > 58,
            `${mode} ${width} ${i} ball passed behind HUD`,
          );
        }
      }
      assert.ok(lobs > 15);
    }
  }
});
test("Adaptive camera recovers resolution and retains user quality", () => {
  const prefs = { motion: false, quality: 1 },
    view = new CourtCamera({}, prefs);
  view.resize = (force) => assert.equal(force, false);
  for (let i = 0; i < 45; i++) view.adjust(0.063);
  assert.equal(view.lite, true);
  for (let i = 0; i < 1200; i++) view.adjust(0.016);
  assert.equal(view.scale, 1);
  assert.equal(view.lite, false);
  prefs.quality = 2;
  for (let i = 0; i < 45; i++) view.adjust(0.063);
  assert.equal(view.scale, 1);
  prefs.quality = 0;
  assert.equal(view.lite, true);
});
