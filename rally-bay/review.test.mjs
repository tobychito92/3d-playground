import assert from "node:assert/strict";
import { test } from "node:test";
import { Replay } from "./replay.mjs";
import { Review } from "./review.mjs";
import { Match } from "./match.mjs";
import { seed, trial } from "./benchmark.mjs";

test("Snapshots remain independent and bounded, including replacing a long rally", () => {
  const game = new Match(seed(567));
  const review = new Review(),
    replay = new Replay(5);
  game.start("singles", 2);
  for (let i = 0; i < 40; i++) {
    game.ready();
    replay.clear();
    game.input();
    game.shots = i === 0 ? 12 : i === 19 ? 21 : 3;
    for (let n = 0; n < 12; n++) {
      game.clock += 0.1;
      game.you.pos.x = i;
      replay.add(game, true);
    }
    game.finish(i % 2 === 1, "未接到");
    review.point(game, replay);
    assert.ok(review.log.filter((p) => p.clip).length <= 7);
  }
  assert.equal(review.log.length, 40);
  assert.equal(review.log[0].clip, null);
  assert.equal(review.log[0].server, 0);
  assert.equal(review.log[0].sideout, true);
  assert.equal(review.log[1].server, 1);
  assert.equal(review.log[1].sideout, true);
  assert.equal(review.longest, review.log[19]);
  const clip = review.longest.clip;
  assert.equal(clip.n, 5);
  assert.ok(clip.start());
  assert.equal(clip.read(0.15).you.pos.x, 19);
  replay.clear();
  assert.equal(clip.read(0.29).you.pos.x, 19);
  assert.deepEqual(review.serves, [20, 20]);
  assert.deepEqual(review.wins, [0, 20]);
  assert.deepEqual(game.score, [0, 0]);
  assert.ok(review.log.slice(-6).every((p) => p.clip));
  review.clear();
  assert.equal(review.log.length, 0);
  assert.equal(review.longest, null);
});

test("A same-instant snapshot is not a playable clip", () => {
  const m = new Match(seed(2)),
    record = new Replay();
  record.add(m, true);
  record.add(m, true);
  assert.equal(record.snapshot(), null);
  assert.equal(record.start(), false);
});
test("Dink substitutions are counted in the drop benchmark", () => {
  const s = trial("drop", 1, 0.55, 1);
  assert.equal(s.dinks, 15);
  assert.equal(s.total, 60);
});
test("Defenders can block an angled overhead while a hard pass can still get through", () => {
  const middle = trial("smash", 1, 1, 1),
    expert = trial("smash", 1, 1, 2);
  assert.ok(middle.inBounds >= 10);
  assert.ok(expert.inBounds >= middle.inBounds + 8);
  assert.ok(expert.got < expert.total);
});
test("CPU lets a clearly out shot go and resets its recovery position", () => {
  const m = new Match(seed(18));
  m.start("quick", 2);
  m.input();
  m.shots = 2;
  m.ball.set(0.1, 1.84, 4.6);
  m.launch(m.you, "drive", 0, -7.54, 1, 1);
  assert.ok(m.bot.leave);
  for (let i = 0; i < 500 && m.live; i++) m.step(1 / 160);
  assert.equal(m.label, "出界");
  assert.deepEqual(m.score, [0, 1]);
  m.bot.recover.set(2, 0, -2);
  m.ready();
  assert.deepEqual(m.bot.recover.toArray(), m.cpu.pos.toArray());
});
