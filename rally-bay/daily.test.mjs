import { test } from "node:test";
import assert from "node:assert/strict";
import {
  challenge,
  hkDay,
  dayLabel,
  restoreDaily,
  recordDaily,
  streak,
  shareScore,
} from "./daily.mjs";
import { Match } from "./match.mjs";

const midnight = Date.parse("2026-12-31T16:00:00.000Z");
const today = hkDay(midnight);
test("Hong Kong midnight switches course without changing an existing attempt", () => {
  assert.equal(dayLabel(hkDay(midnight - 1)), "2026-12-31");
  assert.equal(dayLabel(today), "2027-01-01");
  assert.equal(hkDay(midnight + 86399999), today);
  assert.equal(hkDay(midnight + 86400000), today + 1);
  const m = new Match();
  m.start("daily", 2, today - 1);
  assert.deepEqual(m.session, challenge(today - 1));
  assert.notDeepEqual(m.session.rounds, challenge(today).rounds);
  assert.equal(m.level, 1);
  assert.equal(m.gear, 0);
  assert.equal(m.roomSky, m.session.sky);
  assert.equal(m.venue, m.session.venue);
  assert.equal(new Set(m.session.rounds.map((t) => t.id)).size, 8);
});

function finishDay(day, play = true) {
  const m = new Match(() => {
    throw Error("Unexpected global random request");
  });
  m.start("daily", 1, day);
  m.auto = true;
  const step = 1 / 160;
  let due = null;
  for (let i = 0; i < 17000 && m.phase !== "done"; i++) {
    if (m.phase === "ready") {
      due = null;
      m.input("drive", play ? 0.72 : 0);
    }
    if (play && m.live && m.receiving) {
      const t = m.task;
      if (
        due === null &&
        m.legal &&
        m.close &&
        (t.shot !== "smash" || m.canSmash)
      )
        due = m.clock + 0.111;
      if (m.clock >= due && due !== null) {
        m.input(t.shot, 0.12, t.id === "direct" ? Math.sign(t.goal[0]) : 0);
        due = Infinity;
      }
    }
    m.step(step);
  }
  assert.equal(m.phase, "done");
  return m;
}
test("Each day can be played from first feed to score without random differences", () => {
  for (let d = 0; d < Number(process.env.RB_TEST_DAYS || 18); d++) {
    const m = finishDay(today + d);
    assert.equal(m.points, 8, JSON.stringify([d, m.outcomes]));
    assert.equal(m.outcomes.length, 8);
    assert.equal(
      m.session.score,
      m.outcomes.reduce((s, o) => s + o.gain, 0),
    );
    assert.ok(m.session.score >= 835 && m.session.score <= 875);
    assert.ok(m.won);
    assert.match(shareScore(m.session, m.outcomes), /8\/8/);
  }
  const blank = finishDay(today, false);
  assert.deepEqual(
    [blank.points, blank.session.score, blank.won],
    [0, 0, false],
  );
});
test("Daily best, attempt count, consecutive days and malformed local data", () => {
  const list = restoreDaily([
    null,
    [1, 78, 1],
    [2, 0, 0],
    ["day", 515, 3],
    [today - 1, 530, 1],
    [today - 1, 400, 3],
    [today - 2, 875, 1],
    [today - 3, 305, 1],
    [today, 901, 1],
    [today, 195, 1],
  ]);
  assert.equal(list.length, 3);
  assert.equal(streak(list, today), 2);
  const s = challenge(today);
  s.score = 300;
  assert.ok(recordDaily(list, s));
  assert.equal(streak(list, today), 2);
  s.score = 420;
  assert.ok(recordDaily(list, s));
  assert.equal(streak(list, today), 3);
  s.score = 100;
  assert.equal(recordDaily(list, s), false);
  assert.deepEqual(list[0], [today, 420, 3]);
  assert.equal(streak(list, today + 2), 0);
  assert.equal(streak(list, today + 1), 3);
  assert.deepEqual(restoreDaily(list), list);
});
