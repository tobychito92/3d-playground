import { test } from "node:test";
import assert from "node:assert/strict";
import { Match } from "./match.mjs";
import { Replay } from "./replay.mjs";
import { strokePose, swingTime } from "./stroke.mjs";
import { move } from "./opponent.mjs";

test("Near and far players mirror the same local forehand, overhead and low backhand", () => {
  const m = new Match();
  for (const kind of [
    "smash",
    "drive",
    "dink",
    "slice",
    "top",
    "lob",
    "spin",
  ]) {
    for (const x of [-0.94, 0.61]) {
      for (const player of [m.you, m.cpu]) {
        player.swing = swingTime;
        player.type = kind;
        player.pace = 0.78;
        player.reach.set(
          x * player.side,
          kind === "smash" ? 2.1 : 0.23,
          -0.83 * player.side,
        );
      }
      const hit = strokePose(m.you);
      assert.equal(hit.tx, x);
      assert.equal(hit.ty, m.you.reach.y);
      assert.equal(hit.tz, -0.83);
      for (let i = 0; i <= 64; i++) {
        m.you.swing = m.cpu.swing = (swingTime * i) / 64;
        assert.deepEqual(strokePose(m.you), strokePose(m.cpu));
        assert.ok(strokePose(m.you).ty >= 0.23);
      }
    }
  }
});
test("Volley blocks have a shorter follow-through and a grounded step has no stride drift", () => {
  const m = new Match(),
    p = m.you;
  p.type = "drive";
  p.swing = swingTime * 0.5;
  p.pace = 1;
  const drive = strokePose(p);
  p.volley = true;
  assert.ok(strokePose(p).follow < drive.follow);
  p.pos.set(4.26, 0, 5);
  p.velocity.set(0, 0, 0);
  for (let i = 0; i < 60; i++) move(p, 1, 0, 5, 20, 0.01);
  assert.equal(p.stride, 0);
  p.velocity.set(0, 0, 0);
  const z = p.pos.z;
  for (let i = 0; i < 60; i++) move(p, 0, -1, 5, 20, 0.01);
  assert.ok(p.stride > 1);
  assert.ok(Math.abs(p.stride - (z - p.pos.z)) < 1e-7);
});
test("Replaying the same instant reproduces the stroke, face and footwork after a seek", () => {
  const replay = new Replay(),
    m = new Match(
      () => 0.5,
      (event, m) => {
        if (event === "hit") replay.add(m, true);
      },
    );
  m.auto = true;
  m.input("spin", 0.73);
  for (let j = 0; j < 320 && m.live; j++) {
    m.step(1 / 160);
    replay.add(m);
  }
  assert.ok(replay.start());
  const shot = JSON.stringify(replay.read(0.11).you);
  replay.read(0.7);
  replay.read(0.019);
  assert.equal(JSON.stringify(replay.read(0.11).you), shot);
  assert.equal(replay.read(0.11).you.faceX, m.you.faceX);
});
