import { test } from "node:test";
import assert from "node:assert/strict";
import { Match } from "./match.mjs";
import { seed } from "./benchmark.mjs";
import { court } from "./physics.mjs";

function local(first = 0, limit = 5, event = () => {}) {
  const m = new Match(seed(172), event);
  m.start("local", 1, 0, true, { first, limit });
  m.auto = true;
  m.other.sync();
  return m;
}
function until(m, test, max = 4000) {
  for (let i = 0; i < max && !test(); i++) m.step(1 / 160);
  assert.ok(test(), "No transition from " + m.phase);
}
function sameView(m) {
  const p = m.other;
  assert.deepEqual(p.score, [m.score[1], m.score[0]]);
  assert.equal(p.server, 1 - m.server);
  for (const [a, b] of [
    [p.ball, m.ball],
    [p.v, m.v],
    [p.you.pos, m.cpu.pos],
    [p.cpu.pos, m.you.pos],
  ]) {
    assert.ok(
      Math.abs(a.x + b.x) + Math.abs(a.z + b.z) + Math.abs(a.y - b.y) < 1e-7,
    );
  }
}
test("Only the designated player can serve, with the same power and aim on both ends", () => {
  const a = local(),
    b = local(1);
  a.other.input();
  b.input();
  assert.equal(a.live, false);
  assert.equal(b.live, false);
  a.input("spin", 0.82, -0.34);
  b.other.input("spin", 0.82, -0.34);
  sameView(a);
  sameView(b);
  assert.ok(a.target.distanceTo(b.other.target) < 1e-6);
  assert.ok(a.ball.distanceTo(b.other.ball) < 1e-6);
  assert.ok(a.v.distanceTo(b.other.v) < 1e-6);
  assert.equal(a.speed, b.speed);
  for (let t = 0; t < 400; t++) {
    a.step(1 / 160);
    b.step(1 / 160);
    assert.ok(a.ball.distanceTo(b.other.ball) < 1e-7);
    assert.ok(a.you.pos.distanceTo(b.other.you.pos) < 1e-7);
    if (!a.live) break;
  }
  assert.deepEqual(a.score, [1, 0]);
  assert.deepEqual(b.score, [0, 1]);
});
test("Single-authority scoring includes receiver wins, a serve transfer, and both 5, 7 and 11 point limits", () => {
  for (const limit of [5, 7, 11])
    for (const first of [0, 1]) {
      let points = 0,
        hits = 0;
      const m = local(first, limit, (what) => {
        if (what === "point") points++;
        if (what === "hit") hits++;
      });
      const sides = [m, m.other];
      m.bot.see =
        m.bot.recoverTo =
        m.bot.update =
          () => {
            throw Error("Local play must not call the opponent AI");
          };
      const winner = 1 - first;
      for (let i = 0; i < limit; i++) {
        sameView(m);
        sides[m.server].input("drive", 0.5);
        if (!i) {
          const receiver = sides[winner];
          until(m, () => receiver.legal && receiver.close);
          assert.ok(m.bounced);
          receiver.input("spin", 0.71, 0.37);
        }
        until(m, () => !m.live);
        sameView(m);
        assert.equal(m.score[winner], i + 1);
        assert.equal(m.server, winner);
        until(m, () => m.phase === "ready" || m.phase === "done");
      }
      assert.equal(points, limit);
      assert.equal(hits, limit + 1);
      assert.equal(m.won, winner === 0);
      assert.equal(m.phase, "done");
      m.start("quick");
      assert.equal(m.other, null);
    }
});
test("Independent movement, mirrored aiming, and both human response windows permit extended rallies", () => {
  const m = local();
  m.auto = false;
  m.other.sync();
  m.input("drive", 0.48);
  m.step(0.04, 1, 0, -1, 0);
  assert.ok(m.you.velocity.x > 0 && m.other.you.velocity.x < 0);
  assert.ok(m.other.aim("drive", 0.9, 1).x > 2);
  m.auto = true;
  let longest = 0;
  for (let i = 0; i < 55000 && !m.over; i++) {
    if (m.phase === "ready") (m.server ? m.other : m).input();
    if (m.live) {
      const receiver = m.receiving ? m : m.other;
      if (!m.bounced && m.shots < 3) assert.ok(!receiver.legal);
      if (receiver.legal && receiver.close && !receiver.pending)
        receiver.input(
          m.shots % 3 ? "drive" : "lob",
          0.54,
          m.shots % 2 ? 0.45 : -0.45,
        );
    }
    m.step(1 / 160);
    longest = Math.max(longest, m.shots);
    if (i % 49 === 0) sameView(m);
  }
  assert.ok(longest >= 5);
  assert.ok(m.stats.returns > 0 && m.other.stats.returns > 0);
});
test("A non-volley zone momentum fault loses the point for either player", () => {
  for (const who of [0, 1]) {
    const m = local(who),
      side = who ? m.other : m;
    side.input("drive", 0.68, 0);
    m.shots = 3;
    const hitter = who ? m.cpu : m.you;
    hitter.pos.set(0.12, 0, (court.kitchen + 0.08) * hitter.side);
    hitter.velocity.z = -hitter.side * 4;
    m.ball.set(0.39, 1.32, 1.66 * hitter.side);
    m.launch(hitter, "drive", 1, -5 * hitter.side, 0.56, 0.91);
    assert.ok(m.guard);
    m.step(0.01);
    assert.equal(m.label, "截擊後踩入禁區");
    assert.equal(m.score[1 - who], 1);
    sameView(m);
  }
});
