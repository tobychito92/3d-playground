// Numerical test of the articulated player model and bat geometry. Canvas drawing is
// replaced by a minimal texture sink, only world-space vertices are measured.
import assert from "node:assert/strict";
import { Group, Matrix4, Vector3 } from "three";
import { athlete } from "../athlete.js";
import { Match } from "../match.mjs";
import { contact } from "../opponent.mjs";
import { seed } from "../benchmark.mjs";
import { swingTime } from "../stroke.mjs";
globalThis.document = {
  createElement() {
    return {
      getContext() {
        return {
          fillText() {},
          fillRect() {},
          createRadialGradient() {
            return { addColorStop() {} };
          },
        };
      },
    };
  },
};
const root = new Group();
const rigs = [false, true].map((opponent) => {
  const animate = athlete(root, opponent, opponent ? 2 : 0);
  const named = (name) => animate.root.getObjectByName(name);
  return {
    animate,
    paddle: named("paddle"),
    body: named("torso"),
    feet: [named("left shoe"), named("right shoe")],
  };
});
const p = new Vector3(),
  inverse = new Matrix4();
function lowest(part) {
  const positions = part.children[0].geometry.attributes.position.array,
    m = part.matrixWorld.elements;
  let y = Infinity;
  for (let i = 0; i < positions.length; i += 3)
    y = Math.min(
      y,
      positions[i] * m[1] +
        positions[i + 1] * m[5] +
        positions[i + 2] * m[9] +
        m[13],
    );
  return y;
}
function stats() {
  return {
    samples: 0,
    hits: 0,
    worstGap: 0,
    low: 0,
    stretches: 0,
    intersections: 0,
    belowFloor: 0,
  };
}
function measure(actor, ball, t, out) {
  const { animate, paddle, body, feet } = rigs[+(actor.side < 0)];
  animate(actor, t, 1 / 160, ball, 0, false, false);
  animate.root.updateMatrixWorld(true);
  for (const foot of feet)
    assert.ok(foot.matrixWorld.elements[13] >= 0.085, "Foot below the deck");
  for (const value of paddle.matrixWorld.elements)
    assert.ok(Number.isFinite(value));
  out.samples++;
  if (lowest(paddle) < -0.002) out.belowFloor++;
  // Torso and skull proxies reject deep intersections while allowing hair
  // and clothing to brush the rim. Sample the circumference in body space.
  inverse.copy(body.matrixWorld).invert().multiply(paddle.matrixWorld);
  for (let i = 0; i < 16; i++) {
    const angle = (i * Math.PI) / 8;
    p.set(
      0.363 + 0.169 * Math.sin(angle),
      0.155 * Math.cos(angle),
      0,
    ).applyMatrix4(inverse);
    const torso = Math.hypot(
      p.x / 0.22,
      Math.max(0, Math.abs(p.y - 0.208) - 0.204) / 0.176,
      p.z / 0.152,
    );
    const head = Math.hypot(p.x, p.y - 0.75, p.z + 0.043);
    if (torso < 0.95 || head < 0.231) {
      out.intersections++;
      break;
    }
  }
  if (t !== 0) return;
  out.hits++;
  if (actor.reach.y < 0.56) out.low++;
  if (Math.abs(actor.reach.x) > 1 || actor.reach.z * actor.side < -1)
    out.stretches++;
  p.copy(ball).applyMatrix4(inverse.copy(paddle.matrixWorld).invert());
  const gap =
    Math.hypot(
      Math.max(0, Math.abs(p.x - 0.341) - 0.152),
      Math.max(0, Math.abs(p.y) - 0.139),
      Math.max(0, Math.abs(p.z) - 0.022),
    ) - 0.084;
  out.worstGap = Math.max(gap, out.worstGap);
}
const games = stats(),
  positions = stats();
for (let j = 0; j < 45; j++) {
  const m = new Match(seed(425 + j * 127), (what, m) => {
    if (what !== "hit") return;
    const actor = m.receiving
      ? m.partnerHit
        ? m.wing
        : m.cpu
      : m.partnerHit
        ? m.mate
        : m.you;
    for (let k = 0; k < 16; k++) {
      const t = (swingTime * k) / 16;
      const state = {
        ...actor,
        swing: swingTime - t,
        pos: actor.pos.clone().addScaledVector(actor.velocity, t),
      };
      measure(state, m.ball.clone().addScaledVector(m.v, t), t, games);
    }
  });
  m.auto = true;
  m.start(j % 3 === 1 ? "doubles" : "quick", j % 3);
  for (let n = 0; n < 54000 && !m.over; n++) {
    if (m.phase === "ready") m.input("drive", 0.55);
    if (m.legal && m.close && !m.pending && !m.helping)
      m.input(
        m.canSmash
          ? "smash"
          : ["drive", "spin", "lob", "drop", "top", "slice"][j % 6],
        0.83,
        n % 2 ? 1 : -1,
      );
    m.step(1 / 160);
  }
  assert.ok(m.over);
}
const m = new Match(),
  actor = m.you;
for (let u = -13; u <= 13; u++)
  for (let v = -14; v <= 5; v++)
    for (let j = 0; j < 23; j++) {
      const y = 0.15 + j * 0.1;
      actor.pos.set(0, 0, 4);
      actor.reach.set(u * 0.1, y, v * 0.1);
      m.ball.copy(actor.reach).add(actor.pos);
      if (!contact(actor.pos, m.ball, 1, 0.1)) continue;
      actor.type = y > 1.64 ? "smash" : "drive";
      actor.swing = swingTime;
      actor.faceX = 0.16;
      actor.faceY = y > 1.64 ? 0.24 : y < 0.69 ? -0.49 : -0.18;
      measure(actor, m.ball, 0, positions);
    }
console.table({ games, positions });
assert.ok(games.hits > 1000 && games.low > 250 && games.stretches > 100);
for (const row of [games, positions]) {
  assert.ok(row.worstGap <= 0.02);
  assert.equal(row.belowFloor, 0);
  assert.equal(row.intersections, 0);
}
