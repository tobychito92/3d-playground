import { test } from "node:test";
import assert from "node:assert/strict";
import { Vector3 } from "three";
import { landingCall, lineWords, court } from "./boundaries.mjs";
import { fly, solve, validLanding } from "./physics.mjs";
import { Replay } from "./replay.mjs";
import { Match } from "./match.mjs";
import { seed } from "./benchmark.mjs";

test("Service lines belong to the correct court on both ends within 1 mm", () => {
  for (const sx of [-1.35, 1.35])
    for (const side of [-1, 1]) {
      const sign = Math.sign(sx);
      const judge = (x, z) =>
        landingCall({ x: x * sign, z: z * side }, side, true, sx);
      for (const d of [-0.051, -0.05, -0.001, 0, 0.001, 0.05, 0.051]) {
        const q = judge(-court.half + d, 4.5);
        const b = judge(-2, court.line - d);
        const c = judge(court.stripe / 2 - d, 4.2);
        const k = judge(-1.6, court.kitchen + d);
        assert.deepEqual(
          [q.edge, b.edge, c.edge, k.edge],
          ["side", "end", "centre", "kitchen"],
        );
        for (const decision of [q, b, c]) {
          assert.equal(decision.valid, d >= 0);
          assert.equal(decision.painted, d >= 0 && d <= 0.05);
          assert.ok(Math.abs(decision.margin - d) < 1e-7);
        }
        assert.equal(k.valid, d > 0);
        assert.equal(k.painted, d <= 0 && d >= -0.05);
      }
      assert.equal(lineWords(judge(-0.8, 2.13)).verdict, "發球入禁區");
      assert.equal(lineWords(judge(0.026, 4.25)).verdict, "發球唔對角");
      assert.equal(lineWords(judge(0, 4.25)).verdict, "壓線 · 界內");
      const corner = judge(-court.half - 0.003, court.line + 0.002);
      assert.equal(corner.edge, "side");
      assert.equal(corner.valid, false);
    }
});
test("Rally landings on kitchen and centre lines remain legal. The point of contact decides", () => {
  for (const side of [-1, 1]) {
    assert.ok(validLanding({ x: 0, z: 2.13 * side }, side, false, -1));
    assert.ok(validLanding({ x: 2.2, z: 0.08 * side }, side, false, 1));
    assert.ok(!validLanding({ x: 0.4, z: 0 }, side, false, 1));
    for (const dir of [-1, 1]) {
      assert.ok(
        validLanding({ x: 3.05 * dir, z: 6.7 * side }, side, false, -1),
      );
      assert.ok(
        !validLanding({ x: 3.051 * dir, z: 6.7 * side }, side, false, -1),
      );
    }
  }
});
test("First contact measurements are frame independent even for side spin", () => {
  for (const side of [-1, 1])
    for (const x of [-3.051, -3.05, 3.049, 3.05, 3.051])
      for (const dt of [1 / 240, 1 / 30, 0.103]) {
        const state = {
          ball: new Vector3(-1.3, 1.4, -6.5 * side),
          v: new Vector3(),
          a: new Vector3(),
          landing: new Vector3(),
          target: new Vector3(x, court.radius, 5.96 * side),
          receiving: side === 1,
          type: "spin",
        };
        const t = solve(
          state.ball,
          state.target,
          state.v,
          state.a,
          "spin",
          0.7,
          0.95,
          false,
          1,
        );
        let event = null,
          n = 0;
        while (!event && n++ < 600) event = fly(state, dt);
        assert.equal(event, Math.abs(x) > 3.05 ? "out" : "bounce");
        assert.ok(Math.abs(state.lineCall.x - x) < 1e-7);
        assert.ok(Math.abs(state.lineCall.z - state.target.z) < 1e-7);
        assert.ok(Math.abs(n * dt - state.lineCall.delay - t) < 1e-7);
      }
});
test("Replays retain out landings and same-tick strikes after compaction without mutating the score", () => {
  const r = new Replay(24);
  const m = new Match(seed(982));
  m.start("local", 1);
  m.input();
  r.add(m, true);
  const add = (n) => {
    for (let i = 0; i < n; i++) {
      m.clock += 0.024;
      r.add(m, true);
    }
  };
  add(69);
  m.clock += 0.04;
  m.landing.set(-2.999, court.radius, -5.87);
  m.bounced = true;
  m.lineCall = landingCall(m.landing, -1, true, 1.3, 0.004);
  r.add(m, true);
  m.shots++;
  m.receiving = true;
  m.bounced = false;
  m.serve = false;
  m.lineCall = null;
  r.add(m, true);
  add(71);
  m.clock += 0.07;
  m.landing.set(0.94, court.radius, 6.701);
  m.lineCall = landingCall(m.landing, 1, false, -1, 0.003);
  m.finish(true, "出界");
  r.add(m, true);
  const copy = r.snapshot();
  r.clear();
  assert.ok(copy.start());
  assert.equal(copy.marks.length, 2);
  assert.deepEqual(
    copy.marks.map((q) => q.call.valid),
    [true, false],
  );
  for (const [i, mark] of copy.marks.entries()) {
    copy.seek(mark.bounce.time);
    const frame = copy.tick(0);
    assert.equal(copy.markIndex, i);
    assert.equal(frame.ball.x, mark.call.x);
    assert.equal(frame.ball.z, mark.call.z);
    assert.deepEqual(m.score, [1, 0]);
  }
});
test("A new hit, restart and following net fault do not reuse the old landing", () => {
  const m = new Match(seed(9));
  m.start("local", 1);
  m.input();
  for (let i = 0; i < 450 && m.live && !m.bounced; i++) m.step(1 / 160);
  assert.ok(m.lineCall?.valid);
  m.launch(m.cpu, "drive", 0.5, 4.4, 0.3, 0.9);
  assert.equal(m.lineCall, null);
  m.finish(true, "落網");
  assert.equal(m.lineCall, null);
  m.start("quick");
  assert.equal(m.lineCall, null);
});
test("Margin text distinguishes an exact line from 1 mm on either side", () => {
  const k = (z) =>
    lineWords(landingCall({ x: -1.3, z }, 1, true, 1.34)).distance;
  assert.equal(k(2.131), "界內 1.0 mm");
  assert.equal(k(2.129), "越界 1.0 mm");
  assert.equal(k(2.13), "正在線邊");
  assert.equal(k(2.14), "界內 1.0 cm");
});
