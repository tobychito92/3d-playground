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
test("Replay fits both baselines above the transport, then restores the playing camera", () => {
  for (const [w, h] of [
    [320, 568],
    [390, 844],
    [568, 320],
    [844, 390],
    [1024, 768],
    [1366, 768],
    [1920, 1080],
  ]) {
    globalThis.innerWidth = w;
    globalThis.innerHeight = h;
    const m = new Match(seed(11));
    m.input();
    const camera = new CourtCamera(m, { motion: false, quality: 1 });
    camera.camera(0.016, false, false);
    const playing = camera.cam.projectionMatrix.clone();
    for (const angle of [0, 1, 2, 0]) {
      camera.angle = angle;
      camera.replayCamera(m);
      camera.cam.updateMatrixWorld();
      if (angle === 2) continue;
      for (const x of [-3.28, 3.28])
        for (const z of [-7.29, 7.29])
          for (const y of [0, 2.04]) {
            const projected = new Vector3(x, y, z).project(camera.cam);
            const top = (1 - projected.y) * h * 0.5;
            assert.ok(Math.abs(projected.x) < 0.99);
            assert.ok(
              top >= (h < 511 ? 47 : 58) && top <= h - (h < 511 ? 83 : 104),
              [w, h, angle, x, y, z, top].join(","),
            );
          }
    }
    camera.camera(0.016, false, false);
    assert.ok(camera.cam.projectionMatrix.equals(playing));
  }
});
test("Both split views track high lobs clear of the score and shot buttons", () => {
  const controls = [{}, {}];
  for (const [w, h] of [
    [320, 568],
    [390, 844],
    [568, 320],
    [844, 390],
    [900, 875],
    [1366, 768],
    [1024, 1366],
  ]) {
    globalThis.innerWidth = w;
    globalThis.innerHeight = h;
    const random = seed(417);
    const m = new Match(seed(412));
    m.start("local", 1, 0, true, { limit: 11 });
    m.auto = true;
    const view = new CourtCamera(m, { motion: true, quality: 1 });
    let lobs = 0;
    for (let i = 0; i < 1900 && !m.over; i++) {
      if (m.phase === "ready")
        (m.server ? m.other : m).input("drive", random(), random() * 2 - 1);
      const receiver = m.receiving ? m : m.other;
      if (m.live && receiver.legal && receiver.close && !receiver.pending) {
        const r = random();
        receiver.input(
          r < 0.35 ? "lob" : r < 0.56 ? "spin" : r < 0.83 ? "drive" : "smash",
          random(),
          (random() < 0.5 ? -1 : 1) * random(),
        );
      }
      for (let j = 0; j < 4; j++) m.step(1 / 160);
      const panes = view.halves(0.025, controls);
      if (!m.live) continue;
      if (m.type === "lob") lobs++;
      for (const pane of panes) {
        const { rig } = pane;
        rig.cam.updateMatrixWorld();
        const b = rig.game.ball.clone().project(rig.cam);
        const y = ((1 - b.y) * pane.h) / 2;
        assert.ok(
          Math.abs(b.x) < 0.99 &&
            y > 57 &&
            pane.h - y > (pane.h < 510 ? 63 : 85),
          [w, h, i, b.x, y].join(","),
        );
      }
    }
    assert.ok(lobs > 90);
  }
});
