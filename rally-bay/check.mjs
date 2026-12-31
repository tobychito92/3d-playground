import { test } from "node:test";
import assert from "node:assert/strict";
import { Vector3 } from "three";
import { Replay } from "./replay.mjs";
import { Match } from "./match.mjs";
import { seed, trial } from "./benchmark.mjs";
import {
  advance,
  court,
  fly,
  forecast,
  impact,
  names,
  netHeight,
  projectedLanding,
  solve,
  validLanding,
} from "./physics.mjs";
import { contact, levels, permitted } from "./opponent.mjs";
const step = 1 / 160;
function until(m, fn, seconds = 6) {
  for (let i = 0; i < seconds / step; i++) {
    if (fn()) return;
    m.step(step);
  }
  assert.fail(
    "Timer expired at " +
      [m.mode, m.phase, m.round, m.shots, m.score, m.ball.toArray()].join("/"),
  );
}
function near(a, b, tolerance = 0.0001) {
  assert.ok(Math.abs(a - b) < tolerance, a + " ≉ " + b);
}
function setup(mode = "quick", level = 1) {
  const m = new Match(seed(174));
  m.start(mode, level);
  m.auto = true;
  return m;
}
test("Analytic trajectories land on target under drag at different frame rates", () => {
  const random = seed(8555);
  for (let shot of Object.keys(names))
    for (let i = 0; i < 60; i++) {
      const b = new Vector3(
        random() * 4 - 2,
        0.25 + random() * 1.7,
        1.5 + random() * 5,
      );
      const v = new Vector3(),
        a = v.clone(),
        goal = new Vector3(random() * 5 - 2.5, court.radius, -1 - random() * 5);
      const t = solve(b, goal, v, a, shot, random(), 1);
      const hit = new Vector3();
      near(projectedLanding(b, v, a, hit), t);
      near(goal.distanceTo(hit), 0);
      const v0 = v.clone(),
        b0 = b.clone();
      advance(b, v, a, t);
      near(goal.distanceTo(b), 0);
      for (let j = 0; j < 13; j++) advance(b0, v0, a, t / 13);
      near(v0.distanceTo(v), 0);
      near(b.distanceTo(b0), 0);
    }
});
test("Boundary lines, diagonal service, net faults, tape and fast bounces", () => {
  assert(validLanding(new Vector3(-3.05, 0, -6.7), -1, true, 1));
  assert(!validLanding(new Vector3(1, 0, -6.7), -1, true, 1));
  assert(!validLanding(new Vector3(-1, 0, -2.13), -1, true, 1));
  assert(!validLanding(new Vector3(3.06, 0, 3), 1, false, 1));
  assert(!validLanding(new Vector3(1, 0, 6.71), 1, false, 1));
  const m = setup();
  m.input();
  m.ball.set(0, 0.73, 0.056);
  m.v.set(0, 0, -27);
  assert.equal(fly(m, 0.006), "net");
  m.ball.set(0, netHeight(0) + 0.03, 0.05);
  m.crossed = false;
  fly(m, 0.006);
  assert(m.cord && m.v.z < 0 && m.v.z > -26);
  assert(m.target.z < 0);
  const a = forecast(m),
    b = forecast(m);
  for (let j = 0; j < 7; j++) fly(a, 0.01);
  for (let j = 0; j < 10; j++) fly(b, 0.007);
  near(a.ball.distanceTo(b.ball), 0);
  const g = setup();
  g.input();
  g.ball.set(1, 0.12, -2.4);
  g.v.set(2, -8, -20);
  g.serve = false;
  const copy = forecast(g);
  assert.equal(fly(g, 0.018), "bounce");
  for (let i = 0; i < 18; i++) fly(copy, 0.001);
  near(g.ball.distanceTo(copy.ball), 0);
  near(g.v.distanceTo(copy.v), 0);
});
test("Spin bends and kicks, a drop checks up, a smash is quicker, a lob clears a reach", () => {
  const goal = new Vector3(2, court.radius, -5);
  function strike(type, power) {
    const b = new Vector3(0, 1.9, 4),
      a = new Vector3(),
      v = new Vector3();
    const t = solve(b, goal, v, a, type, power, 1);
    const launch = v.length();
    advance(b, v, a, t * 0.5);
    const mid = b.clone();
    advance(b, v, a, t * 0.5);
    const land = v.clone();
    impact(b, v, a, type);
    return { mid, launch, land, v };
  }
  const fast = strike("drive", 1);
  assert(strike("drive", 0).launch < fast.launch);
  assert(strike("smash", 1).launch > fast.launch);
  assert(strike("lob", 0.7).mid.y > 3);
  assert(strike("spin", 1).mid.x < fast.mid.x - 0.38);
  assert(strike("spin", 1).v.x > fast.v.x + 2);
  const d = strike("drop", 0);
  assert(d.v.z / d.land.z < 0.6);
});
test("Double bounce rule, non-volley zone, reach, backhand and low smash fallback", () => {
  const m = setup();
  m.input();
  until(m, () => m.receiving);
  assert.equal(m.stats.cpuVolleys, 0);
  assert.equal(m.shots, 2);
  assert(!m.legal);
  until(m, () => m.bounced);
  assert(m.legal);
  const p = m.you.pos;
  p.set(0, 0, 2.12);
  m.bounced = false;
  m.shots = 4;
  assert(!permitted(m, p));
  p.z = 2.5;
  assert(m.legal);
  m.ball.set(-0.51, 0.44, 2.08);
  m.v.set(0, -1, 5);
  assert(m.close && !m.canSmash);
  assert.equal(contact(p, new Vector3(-2, 0.6, 2), 1), 0);
  m.input("smash", 1, 0);
  m.step(step);
  assert.equal(m.type, "drive");
  assert(m.you.reach.x < 0);
  assert.equal(m.stats.volleys, 1);
});
test("A low volley is not required for the CPU to block a smash; the far sideline is still beatable", () => {
  let last = 0;
  for (let level = 0; level <= 2; level++) {
    const rows = [0, 0.55, 1].map((aim) => trial("smash", 1, aim, level));
    const total = rows.reduce((s, r) => s + r.inBounds, 0);
    assert(rows[0].inBounds >= 50);
    assert(rows[0].volley > 45);
    assert(rows[2].inBounds < rows[0].inBounds);
    assert(total > last);
    last = total;
    if (level === 1) assert(rows[2].inBounds > 0);
  }
});
test("CPU movement remains bounded, all shots follow the two-bounce rule and court limits", () => {
  const random = seed(918);
  const played = new Set();
  let blocks = 0;
  for (let n = 0; n < 180; n++) {
    let m = new Match(random);
    m.start("quick", n % 3);
    m.auto = true;
    m.input(n % 2 ? "spin" : "drive", random(), random() * 2 - 1);
    const maxStep = levels[m.level].speed * step + 0.00001;
    const last = m.cpu.pos.clone();
    for (let i = 0; i < 3200 && m.live; i++) {
      const shots = m.shots,
        legal = permitted(m, m.cpu.pos),
        volley = m.stats.cpuVolleys;
      if (m.legal && m.quality > 0.65 && !m.pending)
        m.input(
          m.canSmash ? "smash" : n % 5 === 0 ? "lob" : n % 3 ? "drive" : "spin",
          0.92,
          -Math.sign(m.cpu.pos.x),
        );
      m.step(step);
      if (m.shots !== shots && m.receiving) {
        played.add(m.type);
        if (m.stats.cpuVolleys > volley) {
          assert(legal);
          assert(shots > 2);
          assert(m.cpu.pos.z < -court.kitchen);
        }
      }
      assert(last.distanceTo(m.cpu.pos) < maxStep);
      last.copy(m.cpu.pos);
      assert(Number.isFinite(m.ball.y) && m.ball.y >= court.radius - 0.0001);
      assert(m.ball.y < 8);
      assert(m.cpu.pos.z < 0);
    }
    blocks += m.stats.blocks;
  }
  assert(blocks > 0);
  assert.deepEqual(played, new Set(Object.keys(names)));
});
test("Quick game with real rallies, loss, restart and a fresh win", () => {
  const m = setup("quick", 0);
  for (let i = 1; i <= 5; i++) {
    m.input("drive", 0.1, 0);
    until(m, () => m.phase === "done" || m.phase === "ready");
    assert.deepEqual(m.score, [0, i]);
  }
  assert(m.over && !m.won);
  m.start("quick", 0);
  assert.deepEqual(m.score, [0, 0]);
  for (let i = 0; i < 16000 && m.phase !== "done"; i++) {
    if (m.phase === "ready") m.input();
    if (m.legal && m.quality > 0.64 && !m.pending)
      m.input(m.canSmash ? "smash" : "drive", 1, -Math.sign(m.cpu.pos.x));
    m.step(step);
  }
  assert(m.won && m.score[0] === 5);
});
test("Side out exchanges service and a two-point lead is required at 11", () => {
  const m = setup("singles");
  function award(win) {
    m.finish(win, "test");
    until(m, () => m.phase !== "break");
  }
  award(false);
  assert.deepEqual(m.score, [0, 0]);
  assert.equal(m.server, 1);
  assert(m.cpu.pos.x < 0 && m.you.pos.x > 0);
  m.input();
  assert(m.receiving && m.serve && m.target.x > 0);
  award(false);
  assert(m.cpu.pos.x > 0 && m.you.pos.x < 0);
  award(true);
  assert.deepEqual(m.score, [0, 1]);
  m.score = [10, 10];
  award(true);
  assert(!m.over);
  award(false);
  assert(!m.over && m.server === 1);
  award(false);
  award(false);
  assert(!m.over);
  award(false);
  assert(m.over && !m.won);
  assert.deepEqual(m.score, [11, 13]);
});
test("All cup stages select the expected rival and use rally scoring", () => {
  for (let stage = 0; stage < 3; stage++) {
    const m = setup();
    m.start("cup", 2, stage);
    assert.equal(m.level, stage);
    for (let i = 0; i < 5; i++) {
      m.finish(i > 0, "test");
      until(m, () => m.phase === "ready");
      assert.equal(m.server, +!i);
    }
    m.finish(true, "test");
    until(m, () => m.phase === "done");
    assert(m.won);
    assert.deepEqual(m.score, [5, 1]);
  }
});
test("Ten targets can all be hit, combo is capped and results are final", () => {
  const m = setup("target");
  m.input();
  const types = [
    "drive",
    "drive",
    "spin",
    "drop",
    "drop",
    "smash",
    "lob",
    "drop",
    "lob",
    "smash",
  ];
  for (let i = 0; i < 10; i++) {
    until(m, () => m.canSmash && m.quality > 0.72);
    m.input(types[i], 0.15, Math.sign(m.goal[0]));
    until(m, () => m.phase === "break");
    assert.equal(m.stats.hits, i + 1);
    assert.equal(m.type, types[i]);
    until(m, () => m.phase !== "break");
  }
  assert.equal(m.points, 1350);
  assert.equal(m.phase, "done");
  m.input();
  assert.equal(m.points, 1350);
});
test("Rush increases pace, scores legal returns, and ends after three misses", () => {
  const m = setup("rush");
  m.input();
  const speed = m.tempo;
  until(m, () => m.legal && m.close);
  m.input();
  until(m, () => m.points > 0);
  assert(m.tempo > speed);
  until(m, () => m.phase === "done", 20);
  assert.equal(m.lives, 0);
  assert.equal(m.round, 4);
});
test("Replay seeks both players and the ball independently of the live match", () => {
  const replay = new Replay(),
    m = setup();
  m.input();
  for (let i = 0; i < 130; i++) {
    m.step(step);
    replay.add(m);
  }
  const at = m.ball.clone(),
    p = m.you.pos.clone(),
    cpu = m.cpu.pos.clone();
  assert(replay.start());
  const first = replay.read(0);
  assert(first.ball.distanceTo(at) > 2);
  assert(first.you.pos.distanceTo(p) > 0.1);
  assert(first.cpu.pos.distanceTo(cpu) > 0.1);
  replay.tick(0.23);
  near(replay.elapsed, 0.115);
  replay.read(0);
  assert(m.ball.equals(at));
  assert(m.you.pos.equals(p));
  assert(m.cpu.pos.equals(cpu));
});
test("11-point rally scoring awards receivers a point and keeps win by two on restart", () => {
  const m = setup();
  m.start("singles", 1, 0, true);
  function award(win) {
    m.input();
    m.finish(win, "未接到");
    until(m, () => m.phase !== "break");
  }
  for (let i = 1; i <= 10; i++) {
    award(false);
    assert.equal(m.server, 1);
    assert.equal(m.serviceOnly, false);
    award(true);
    assert.equal(m.server, 0);
    assert.deepEqual(m.score, [i, i]);
  }
  award(true);
  assert(!m.over);
  award(true);
  assert(m.won);
  assert.deepEqual(m.score, [12, 10]);
  m.start("singles");
  m.input();
  m.finish(false, "落網");
  assert(m.serviceOnly);
  assert.deepEqual(m.score, [0, 0]);
});
test("Perfect contact, forehand, momentum fault and deuce", () => {
  const m = setup("singles");
  m.input();
  m.shots = 4;
  m.receiving = true;
  m.you.pos.set(0, 0, 2.21);
  m.you.velocity.z = -4;
  m.ball.set(0.28, 1.4, 1.8);
  m.input("drive", 1, 0);
  m.returnShot();
  assert(m.perfect);
  assert(m.power > 1);
  assert.equal(m.lastHand, "正手");
  m.step(step);
  assert.equal(m.label, "截擊後踩入禁區");
  assert.equal(m.server, 1);
  m.score = [10, 10];
  assert.equal(m.pressure, "刁時");
  m.score[1]++;
  assert.equal(m.pressure, "決勝分");
});
test("Top spin kicks forward and slice checks up", () => {
  const kick = (type) => {
    const v = new Vector3(0, -6, 10);
    impact(new Vector3(), v, new Vector3(), type);
    return v.z;
  };
  assert(kick("top") > kick("drive"));
  assert(kick("slice") < kick("drive"));
  assert(kick("dink") < kick("slice"));
});
import { award, train, equip, restore, tour } from "./career.mjs";
test("Career saves promotions, ownership and training, caps upgrades and wraps after a title", () => {
  let c = restore();
  assert(!equip(c, 1));
  award(c, false);
  assert.equal(c.rank, 0);
  for (const stage of tour) award(c, true);
  c = restore(JSON.parse(JSON.stringify(c)));
  assert.equal(c.rank, 0);
  assert.equal(c.titles, 1);
  assert(equip(c, 1));
  const balance = c.coins;
  equip(c, 0);
  equip(c, 1);
  assert.equal(c.coins, balance);
  for (let i = 0; i < 5; i++) assert(train(c));
  assert(!train(c));
  assert.equal(restore(c).bat, 1);
});
test("All four players return in doubles, recorded correctly and matches finish", () => {
  const hits = new Set(),
    r = new Replay();
  for (let j = 0; j < 6; j++) {
    const m = new Match(seed(j * 1723 + 1), (event, m) => {
      if (event === "hit") {
        hits.add(+m.receiving + 2 * +m.partnerHit);
        r.add(m, true);
      }
    });
    r.clear();
    m.auto = true;
    m.start("doubles", j % 3);
    for (let i = 0; i < 46000 && m.phase !== "done"; i++) {
      if (m.phase === "ready") m.input();
      if (m.legal && m.close && !m.pending && !m.helping)
        m.input(m.canSmash ? "smash" : "drive", 0.78, j % 2 ? 1 : -1);
      m.step(step);
    }
    assert(m.over);
    assert.equal(Math.max(...m.score), 5);
    assert(r.start());
    assert(r.read(0).mate.pos.z > 0 && r.read(0).wing.pos.z < 0);
  }
  assert.equal(hits.size, 4);
});
