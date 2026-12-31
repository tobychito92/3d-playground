import assert from "node:assert/strict";
import { Match } from "./match.mjs";
function until(m, fn) {
  for (let i = 0; i < 1200; i++) {
    if (fn()) return;
    m.step(0.006, 0, 0);
  }
  throw Error("Timeout: " + JSON.stringify(m));
}
const m = new Match(() => 0.5);
for (let i = 1; i <= 5; i++) {
  m.input("drive", 0, 0);
  until(m, () => !m.live);
  assert.deepEqual(m.score, [0, i]);
}
assert(m.over);
m.input("drive", 0, 0);
assert.deepEqual(m.score, [0, 0]);
for (let i = 1; i <= 5; i++) {
  m.input("drive", 0, 0);
  until(m, () => m.receiving);
  m.you.pos.set(0, 0, 5.97);
  until(m, () => m.close);
  assert(!m.legal);
  until(m, () => m.canSmash);
  m.input("smash", 1, 1);
  m.step(0.006, 0, 0);
  assert.equal(m.type, "smash");
  until(m, () => !m.live);
  assert.deepEqual(m.score, [i, 0]);
}
assert(m.over);
function stroke(type, power, aim = 1) {
  const g = new Match(() => 0.5);
  g.input("drive", 0, 0);
  until(g, () => g.receiving);
  g.you.pos.set(0, 0, 5.97);
  until(g, () => g.canSmash);
  g.input(type, power, aim);
  g.step(0.006, 0, 0);
  assert.equal(g.type, type);
  assert.equal(g.shots, 3);
  return g;
}
const drop = stroke("drop", 0);
until(drop, () => drop.bounced);
assert(drop.live && drop.ball.z < 0 && drop.ball.z > -2.13);
assert(
  Math.abs(stroke("drive", 1).v.z) > Math.abs(stroke("drive", 0).v.z) * 1.25,
);
assert(Math.abs(stroke("smash", 1).v.z) > Math.abs(stroke("drive", 1).v.z));
for (let s of [-1, 1]) {
  const spin = stroke("spin", 0.6, s);
  let start = spin.v.x;
  until(spin, () => spin.ball.z < 0);
  assert((spin.v.x - start) * s > 1);
  until(spin, () => spin.bounced);
  assert(Math.abs(spin.ball.x - spin.target.x) < 0.065);
  assert(spin.v.x * s > 4);
}
const soft = stroke("drop", 0, 0);
until(soft, () => soft.receiving || !soft.live);
assert(soft.live && soft.receiving);
const low = new Match(() => 0.5);
low.input("drive", 0, 0);
until(low, () => low.receiving);
low.you.pos.set(0, 0, 5.97);
until(low, () => low.bounced);
low.pending = { type: "smash", power: 0, aim: 0, left: 0.02 };
low.step(0.006, 0, 0);
assert.equal(low.type, "drive");
assert(low.notice);
console.log(
  "Match, restart, legal shots, power, smash, drop, AI recovery, spin and fallback passed",
);
