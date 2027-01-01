import { test } from "node:test";
import assert from "node:assert/strict";
import { Vector3 } from "three";
import {
  fly,
  forecast,
  court,
  netHeight,
  solve,
  clearsOutside,
} from "./physics.mjs";
import { Match } from "./match.mjs";
import { Replay } from "./replay.mjs";
import { seed } from "./benchmark.mjs";
import { grade, exercise } from "./training.mjs";

function nearPost(x, y, z = 0.08, vx = 0) {
  const f = {
    ball: new Vector3(x - vx * 0.004, y, z),
    v: new Vector3(vx, 0, -z / 0.004),
    a: new Vector3(0, -9.81, 0),
    target: new Vector3(),
    landing: new Vector3(),
    receiving: false,
    type: "drive",
    serve: false,
  };
  return f;
}
test("The net, post, foot and clear outside path are distinct on both sides", () => {
  for (const s of [-1, 1]) {
    for (const [x, y, vx] of [
      [court.post, 0.7, 0],
      [3.44, 0.9, 0],
      [3.22, 0.87, 0],
      [3.514, 0.14, 0],
      [3.49, 0.59, 11],
    ]) {
      const f = nearPost(x * s, y, 0.08, vx * s);
      assert.equal(fly(f, 0.008), "net");
      assert.equal(f.postHit, true);
      assert.ok(!f.around);
    }
    const net = nearPost(s * 2.8, 0.65);
    assert.equal(fly(net, 0.008), "net");
    assert.ok(!net.postHit);
    const tall = nearPost(s * 3.32, 1.2);
    assert.equal(fly(tall, 0.008), null);
    assert.ok(!tall.postHit);
    const outside = nearPost(s * 3.72, 0.58);
    assert.equal(fly(outside, 0.008), null);
    assert.ok(outside.around && !outside.cord);
    const wrong = nearPost(s * 3.72, 0.58);
    wrong.serve = true;
    assert.equal(fly(wrong, 0.008), "net");
    assert.ok(!wrong.around);
  }
});
function passing(x, side, aim, pace) {
  const ball = new Vector3(x, 0.52, 2.12 * side),
    target = new Vector3(aim, court.radius, -6.05 * side);
  const v = new Vector3(),
    a = new Vector3();
  solve(ball, target, v, a, "drive", pace);
  return {
    ball,
    target,
    v,
    a,
    landing: new Vector3(),
    receiving: side < 0,
    serve: false,
    type: "drive",
  };
}
test("Around-the-post drives stay below the tape and land inside at different frame rates", () => {
  for (const x of [-4.02, 4.02])
    for (const side of [-1, 1])
      for (const pace of [0, 0.66, 1])
        for (const dt of [0.004, 0.017, 0.071, 0.12]) {
          const f = passing(x, side, Math.sign(x) * 2.75, pace);
          assert.ok(clearsOutside(f.ball, f.target));
          const future = forecast(f);
          let result = null;
          for (let j = 0; j < 300 && !result; j++) {
            result = fly(f, dt);
            const prediction = fly(future, dt);
            assert.equal(result, prediction);
            assert.ok(future.ball.distanceTo(f.ball) < 1e-6);
            if (f.around && Math.abs(f.ball.z) < 0.3)
              assert.ok(f.ball.y < netHeight(0));
          }
          assert.ok(f.around && !f.cord);
          assert.equal(result, "bounce");
          assert.ok(f.landing.distanceTo(f.target) < 1e-6);
          assert.equal(f.lineCall.valid, true);
          const bad = passing(x, side, Math.sign(x) * 3.13, pace);
          for (let i = 0; i < 300; i++) {
            const event = fly(bad, dt);
            if (event) {
              assert.equal(event, "out");
              break;
            }
          }
          assert.equal(bad.lineCall.valid, false);
        }
});
test("Either local player can score around the post. Their opponent still has time to play the ball", () => {
  for (const first of [0, 1]) {
    const m = new Match(seed(13));
    m.start("local", 1, 0, true, { first });
    const hitter = first ? m.cpu : m.you;
    m.phase = "playing";
    m.shots = 4;
    m.bounced = true;
    m.receiving = !first;
    m.auto = false;
    hitter.pos.set(3.77 * hitter.side, 0, 2.62 * hitter.side);
    m.ball.set(4.05 * hitter.side, 0.55, 2.1 * hitter.side);
    m.other.sync();
    const p = first ? m.other : m;
    assert.equal(p.aroundReady, true);
    assert.ok(p.aim("drive", 0.5, -1).x < 0);
    p.input("drive", 0.45, 0);
    m.step(1 / 160);
    let crossed = 0;
    for (let i = 0; i < 800 && m.live; i++) {
      m.step(1 / 160);
      if (m.around) crossed++;
    }
    assert.ok(crossed >= 40);
    assert.equal(m.score[first], 1);
    assert.equal(m.score[1 - first], 0);
    assert.ok(m.lineCall.valid);
    while (m.phase !== "ready") m.step(0.05);
    assert.equal(m.around, false);
  }
});
test("The ninth course and replay recognise actual net crossings, never early volleys or mere wide shots", () => {
  const r = new Replay(),
    m = new Match(seed(16), (e, f) => {
      if (e === "hit" && f.shots === 1) r.clear();
      if (["hit", "bounce", "point"].includes(e)) r.add(f, true);
    });
  m.start("academy", 0, 8);
  m.auto = true;
  while (!m.over) {
    m.input();
    let j = 0;
    for (; j < 500 && m.receiving; j++) {
      if (m.aroundReady) {
        m.input("drive");
        break;
      }
      m.step(1 / 160);
      r.add(m);
    }
    assert.ok(j < 500);
    for (; j < 850 && m.live; j++) {
      m.step(1 / 160);
      r.add(m);
    }
    assert.ok(!m.live && m.around && m.lastWon);
    assert.ok(r.start());
    assert.equal(r.marks[1].around, true);
    assert.ok(r.marks[1].call.valid);
    m.step(1.6);
  }
  assert.equal(m.points, 5);
  assert.match(
    grade(
      exercise("atp", 0),
      { type: "drive", power: 0.4, volley: false },
      { x: 2, z: -5 },
    ),
    /邊線/,
  );
});
