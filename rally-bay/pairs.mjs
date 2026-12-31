import { contact, move, permitted } from "./opponent.mjs";
function position(p, x, z, dt, speed) {
  const dx = x - p.pos.x,
    dz = z - p.pos.z,
    d = Math.max(0.01, Math.hypot(dx, dz));
  move(p, dx / d, dz / d, Math.min(speed, d * 9), 31, dt);
}
// Keep each partner on their half until the forecast calls for a crossing.
export function assign(m) {
  const near = m.receiving,
    helper = near ? m.mate : m.wing;
  m.helping = !m.serve && m.target.x * helper.lane > 0.38;
  const x = m.target.x,
    z = m.target.z;
  m.cover.set(x, 0, z + helper.side * 0.83);
  if (near && m.helping) m.runTo.set(-helper.lane * 1.44, 0, 3.1);
  if (!near) m.runTo.x = -m.mate.lane * 1.35;
}
export function pairs(m, dt) {
  const near = m.receiving,
    active = near ? m.mate : m.wing,
    other = near ? m.wing : m.mate;
  if (
    !m.bounced &&
    (Math.abs(m.target.x) > 3.13 || Math.abs(m.target.z) > 6.78)
  ) {
    recoverOut();
    return;
  }
  function recoverOut() {
    for (const p of [m.mate, m.wing, m.cpu]) move(p, 0, 0, 0, 30, dt);
  }
  const recover = (p) =>
    position(p, p.lane * 1.53, p.side * (m.shots < 2 ? 5.6 : 2.9), dt, 3.7);
  recover(other);
  if (!m.helping) {
    recover(active);
    m.bot.update(dt);
    return;
  }
  if (near) m.bot.update(dt);
  else position(m.cpu, -active.lane * 1.5, -3.5, dt, 3.6);
  if (m.clock - m.hitTime < 0.13) return;
  position(active, m.cover.x, m.cover.z, dt, 5.35);
  const q = contact(active.pos, m.ball, active.side);
  if (
    !q ||
    !permitted(m, active.pos) ||
    (m.ball.z - active.pos.z) * active.side < -0.75
  )
    return;
  if (near && m.pending && m.close) return;
  const high = m.ball.y > 1.4,
    roll = m.random();
  const kind = high
    ? "smash"
    : roll < 0.25
      ? "lob"
      : roll < 0.5
        ? "spin"
        : "drive";
  const fatigue =
    Math.min(1.85, m.shots * 0.105) + (1 - q) + (1 - active.energy);
  const x =
    (m.random() < 0.5 ? -1 : 1) * (0.7 + 2.15 * m.random()) +
    (m.random() - 0.5) *
      (2.1 * fatigue + (near ? 0.46 : 0.84 - 0.22 * m.level));
  m.launch(
    active,
    kind,
    x,
    -active.side *
      (4.85 + 1.63 * m.random() + (m.random() - 0.5) * 2 * fatigue),
    0.62,
    q,
  );
}
