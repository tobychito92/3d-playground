import { test } from "node:test";
import assert from "node:assert/strict";
import { Match } from "./match.mjs";
import {
  grade,
  exercise,
  progress,
  lessonStars,
  lessons,
} from "./training.mjs";
import { seed } from "./benchmark.mjs";
import { Vector3 } from "three";
import { fly, solve, court } from "./physics.mjs";

for (let index = 0; index < lessons.length; index++)
  test("Coaching from serve to report — " + lessons[index].id, () => {
    const m = new Match(seed(28));
    m.start("academy", 0, index);
    m.auto = true;
    const dt = 1 / 160;
    let time = 0,
      cue = null,
      serves = 0;
    for (let i = 0; i < 10000 && m.phase !== "done"; i++) {
      const task = m.task;
      if (m.phase === "ready") {
        cue = null;
        serves++;
        m.input("drive", 0.57);
      }
      if (m.live && m.receiving) {
        if (task.receive && !m.bounced) assert.equal(m.legal, false);
        if (
          cue === null &&
          m.legal &&
          m.close &&
          (!task.atp || m.aroundReady) &&
          (task.shot !== "smash" || m.canSmash)
        )
          cue = time + 0.25;
        if (cue !== null && time >= cue) {
          m.input(
            task.shot,
            0,
            task.id === "direct" ? Math.sign(task.goal[0]) : 0,
          );
          cue = Infinity;
        }
      }
      time += dt / m.tempo;
      m.step(dt);
    }
    assert.equal(m.phase, "done");
    assert.equal(serves, 5);
    assert.equal(m.points, 5, JSON.stringify(m.outcomes));
    assert.equal(m.won, true);
    assert.equal(m.stats.hits, 5);
    assert.deepEqual(m.score, [0, 0]);
    m.start("quick");
    assert.equal(m.session, null);
    assert.equal(m.drill, false);
    assert.equal(m.task, undefined);
  });

test("A no-input class ends without false credit and waits between exercises", () => {
  const m = new Match(seed(27));
  m.start("academy", 0, 5);
  m.auto = true;
  for (let i = 0; i < 5; i++) {
    for (let k = 0; k < 50; k++) m.step(0.01);
    assert.equal(m.phase, "ready");
    m.input();
    for (let k = 0; k < 700 && m.phase !== "ready" && m.phase !== "done"; k++)
      m.step(0.01);
  }
  assert.equal(m.phase, "done");
  assert.equal(m.points, 0);
  assert.equal(m.won, false);
  assert.ok(m.outcomes.every((o) => o.feedback));
});
test("Feedback identifies power, direction, volley timing, spin and depth", () => {
  const hit = { type: "drive", power: 0.4, volley: false };
  assert.match(grade(exercise("serve", 0), hit, { x: -1.65, z: -5.2 }), /45%/);
  assert.match(grade(exercise("direct", 0), hit, { x: 2, z: -4.7 }), /左/);
  assert.match(grade(exercise("volley", 0), hit, {}), /落地/);
  assert.match(grade(exercise("spin", 1), hit, {}), /上旋/);
  assert.match(
    grade(exercise("drop", 0), { ...hit, type: "drop" }, { z: -2.3 }),
    /太深/,
  );
  assert.match(
    grade(exercise("lob", 0), { ...hit, type: "lob" }, { z: -5.19 }),
    /深/,
  );
  assert.deepEqual(
    progress([5, 0, 2.5, 400, {}, null, 3, 4, 5]),
    [5, 0, 0, 0, 0, 0, 3, 4, 5],
  );
  assert.deepEqual([0, 1, 2, 3, 4, 5].map(lessonStars), [0, 0, 0, 1, 2, 3]);
});
test("Impact location stays at first contact even after a large frame remainder", () => {
  for (const dt of [1 / 160, 1 / 60, 1 / 24, 1 / 10]) {
    const ball = new Vector3(0.87, 1.36, 6),
      v = new Vector3(),
      a = new Vector3(),
      goal = new Vector3(-2.46, court.radius, -5.27),
      landing = new Vector3();
    solve(ball, goal, v, a, "top", 0.78);
    const f = {
      ball,
      v,
      a,
      type: "top",
      landing,
      target: goal.clone(),
      receiving: false,
    };
    let event;
    for (let i = 0; i < 450 && !event; i++) event = fly(f, dt);
    assert.equal(event, "bounce");
    assert.ok(landing.distanceTo(goal) < 0.00001);
    assert.ok(ball.distanceTo(landing) > 0.0001);
  }
});
