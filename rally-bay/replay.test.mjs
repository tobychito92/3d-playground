import { test } from "node:test";
import assert from "node:assert/strict";
import { Match } from "./match.mjs";
import { Replay } from "./replay.mjs";
import { seed } from "./benchmark.mjs";

test("A three-minute clip keeps the serve, every hit, bounce and decision in a bounded recording", () => {
  const m = new Match(seed(32)),
    clip = new Replay();
  m.start("doubles", 2);
  m.input();
  m.clock = 164.9;
  const base = m.clock;
  for (let i = 0; i < 180 * 160; i++) {
    const tick = i % 160;
    m.clock = base + i / 160;
    m.shots = Math.floor(i / 160) + 1;
    m.receiving = !(m.shots % 2);
    m.partnerHit = m.shots % 4 < 2;
    m.bounced = tick >= 111;
    m.ball.set(
      tick * 0.01,
      Math.abs(111 - tick) * 0.02,
      Math.cos(i * 0.002) * 6.1,
    );
    if (tick === 111) m.landing.copy(m.ball);
    m.wing.velocity.z = tick;
    clip.add(m, tick === 0 || tick === 111);
    assert.ok(clip.n <= 2048);
  }
  m.clock = base + 180;
  m.finish(true, "對手未接到");
  clip.add(m, true);
  const r = clip.snapshot();
  assert.ok(r.start());
  assert.ok(Math.abs(r.duration - 180) < 1e-8);
  assert.equal(r.marks.length, 180);
  assert.equal(r.read(0).shots, 1);
  assert.equal(r.read(180).phase, "break");
  assert.equal(r.read(180).lastWon, true);
  for (let i = 0; i < 180; i++) {
    const h = r.marks[i];
    assert.ok(Math.abs(h.time - i) < 1e-8);
    r.seek(h.time);
    assert.equal(r.markIndex, i);
    const frame = r.tick(0);
    assert.equal(frame.shots, i + 1);
    assert.equal(frame.ball.x, 0);
    assert.equal(frame.wing.velocity.z, 0);
    assert.ok(h.bounce);
    assert.ok(Math.abs(h.bounce.time - i - 111 / 160) < 1e-8);
    assert.equal(h.bounce.point.x, 1.11);
    assert.equal(r.read(h.bounce.time).bounced, true);
  }
  clip.clear();
  m.ball.set(33, 0, 0);
  assert.equal(r.read(0).ball.x, 0);
  assert.ok(r.n <= 2048);
});
test("Previous and next stop at exact contacts, then at the final decision", () => {
  const m = new Match(seed(23)),
    clip = new Replay();
  m.input();
  const times = [0, 0.683, 2.254, 3.742, 5.249, 7.319];
  for (let i = 0; i < times.length; i++) {
    m.clock = 19 + times[i];
    m.shots = i + 1;
    clip.add(m, true);
  }
  m.clock = 27.5;
  m.finish(false, "未接到");
  clip.add(m, true);
  assert.ok(clip.start());
  for (let i = 1; i < times.length; i++) {
    clip.jump(1);
    assert.equal(clip.playing, false);
    assert.equal(clip.tick(1).shots, i + 1);
    assert.ok(Math.abs(clip.elapsed - times[i]) < 1e-8);
  }
  clip.jump(1);
  assert.equal(clip.elapsed, 8.5);
  clip.jump(-1);
  assert.equal(clip.markIndex, 5);
  clip.jump(-1);
  assert.equal(clip.markIndex, 4);
  clip.seek(-42);
  clip.jump(-1);
  assert.equal(clip.elapsed, 0);
  clip.seek(200);
  assert.equal(clip.elapsed, 8.5);
});
test("A bounce and decision at the same instant have one authoritative frame", () => {
  const m = new Match(seed(532)),
    clip = new Replay();
  m.start("target");
  m.input();
  clip.add(m, true);
  m.clock = 0.714;
  m.bounced = true;
  m.landing.set(1, 0.072, -2.1);
  clip.add(m, true);
  m.finish(false, "出界");
  clip.add(m, true);
  assert.equal(clip.n, 2);
  const r = clip.snapshot();
  assert.ok(r.start());
  assert.equal(r.read(0.714).phase, "break");
  assert.equal(r.marks[0].bounce.time, 0.714);
  const x = r.read(0).goal[0];
  m.goal = [99, 1];
  assert.equal(r.read(0).goal[0], x);
  assert.equal(r.read(0.715).label, "出界");
});
test("Seeking restores the trail of just one shot and the correct bounce age", () => {
  const m = new Match(seed(94)),
    clip = new Replay();
  m.input();
  for (let i = 0; i < 81; i++) {
    m.clock = i * 0.025;
    m.shots = i < 40 ? 1 : 2;
    m.bounced = i % 40 >= 24;
    if (m.bounced) m.landing.x = m.shots;
    clip.add(m, true);
  }
  clip.start();
  const v = clip.read(1.72);
  assert.equal(v.strike.clock, 1);
  assert.equal(v.impact.point.x, 2);
  assert.ok(Math.abs(v.bounceAge - 0.12) < 1e-7);
  assert.ok(v.trail.every((f) => f.clock >= 1.56 && f.shots === 2));
  clip.read(0.38);
  assert.equal(v.impact, null);
  clip.read(1.01);
  assert.equal(v.trail.length, 1);
  assert.equal(v.impact, null);
  assert.equal(v.trail[0].shots, 2);
});
