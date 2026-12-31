import { MathUtils, Vector3 } from "three";
import { court, fly, forecast } from "./physics.mjs";
const { clamp } = MathUtils;
export const levels = [
  {
    name: "新手",
    speed: 3.23,
    accel: 15,
    reaction: 0.304,
    error: 0.33,
    pace: 0.28,
    wide: 1.7,
  },
  {
    name: "進階",
    speed: 4.07,
    accel: 20,
    reaction: 0.218,
    error: 0.19,
    pace: 0.54,
    wide: 2.34,
  },
  {
    name: "高手",
    speed: 4.94,
    accel: 26,
    reaction: 0.139,
    error: 0.092,
    pace: 0.78,
    wide: 2.66,
  },
];
export const rivals = [
  { name: "Mika", style: "穩守底線", color: 0x06abb7 },
  { name: "Sol", style: "側旋拉扯", color: 0xf65036 },
  { name: "Kai", style: "上網搶攻", color: 0xff3370 },
];
// Both participants need the ball to be on their side and within reach.
// A low scoop, a ball behind the shoulder or a stretched overhead have
// smaller lateral reach than a waist-high ball.
export function contact(p, b, side, assist = 0) {
  const y = b.y,
    front = (p.z - b.z) * side;
  if (b.z * side < 0.055 || y < 0.14 || y > 2.39 || front < -0.52 - assist)
    return 0;
  const lateral = (b.x - p.x) / (1.16 + assist);
  const depth = (front - 0.39) / (0.97 + assist);
  const height = y < 0.6 ? (0.6 - y) * 1.17 : Math.max(0, (y - 1.54) * 0.92);
  const d = lateral * lateral + depth * depth + height * height;
  if (d > 1) return 0;
  return clamp(1.16 - 0.69 * d - 0.15 * Math.max(0, -front), 0.33, 1);
}
export function permitted(f, pos) {
  return f.bounced || (f.shots > 2 && Math.abs(pos.z) > court.kitchen + 0.06);
}
export function move(actor, dx, dz, speed, accel, dt) {
  const { pos, velocity, side } = actor;
  speed *= 0.76 + 0.24 * (actor.energy ?? 1);
  const mag = Math.max(1, Math.hypot(dx, dz));
  const ax = (dx * speed) / mag - velocity.x,
    az = (dz * speed) / mag - velocity.z;
  const u = Math.min(1, (dt * accel) / Math.max(0.001, Math.hypot(ax, az)));
  velocity.x += ax * u;
  velocity.z += az * u;
  pos.addScaledVector(velocity, dt);
  pos.x = clamp(pos.x, -4.26, 4.26);
  pos.z = side * clamp(side * pos.z, 0.48, 8.72);
}
function approach(cpu, goal, level, dt, pace = 1) {
  const { pos: p } = cpu;
  let x = goal.x - p.x,
    z = goal.z - p.z;
  const dist = Math.hypot(x, z),
    speed = Math.min(
      level.speed * pace,
      Math.sqrt(2 * level.accel * dist),
      dist * 17,
    );
  move(
    cpu,
    x / Math.max(0.001, dist),
    z / Math.max(0.001, dist),
    speed,
    level.accel,
    dt,
  );
}
// Search reachable intercepts on a copy of the actual trajectory, through
// the first bounce. A sprint has a finite acceleration and braking distance.
export function intercept(game, level, bias) {
  const f = forecast(game),
    cpu = game.cpu;
  const p = cpu.pos,
    velocity = cpu.velocity;
  const result = { goal: new Vector3(), cost: Infinity, wait: 0 };
  for (let i = 1; i <= 145; i++) {
    const dt = 0.02,
      t = i * dt,
      event = fly(f, dt);
    if (event && event !== "bounce") break;
    const b = f.ball;
    if (
      b.z >= -0.05 ||
      b.y > 2.24 ||
      b.y < 0.16 ||
      (!f.bounced && game.shots <= 2)
    )
      continue;
    const x = clamp(b.x + bias * (f.bounced ? 0.4 : 1) + 0.13, -4.15, 4.15);
    const z = clamp(b.z - 0.41, -8.5, f.bounced ? -0.57 : -2.34);
    if (Math.abs(b.z - z) > 1.2) continue;
    const dx = x - p.x,
      dz = z - p.z,
      d = Math.hypot(dx, dz);
    const towards = (dx * velocity.x + dz * velocity.z) / Math.max(0.01, d);
    const runUp = Math.min(t, (level.speed - towards) / level.accel);
    const reach =
      towards * runUp +
      level.accel * 0.5 * runUp * runUp +
      level.speed * (t - runUp);
    const gap = Math.max(0, d - reach);
    const cost =
      gap * 1.35 +
      Math.abs(b.y - 1.09) * 0.22 +
      t * 0.42 +
      Math.max(0, Math.abs(z - b.z) - 0.5) +
      0.05 * d;
    if (cost < result.cost) {
      result.goal.set(x, 0, z);
      result.cost = cost;
      result.wait = t;
    }
  }
  return result;
}
export class Opponent {
  constructor(m) {
    this.m = m;
    this.recover = new Vector3();
  }
  see() {
    const m = this.m,
      d = levels[m.level];
    this.delay =
      (1 - m.cpu.energy) * 0.12 +
      d.reaction *
        (0.8 + 0.38 * m.random()) *
        (m.type === "smash" && m.cpu.velocity.length() < 1.8 ? 0.68 : 1);
    this.bias = (m.random() * 2 - 1) * d.error * (m.type === "spin" ? 1.75 : 1);
    this.next = 0;
    this.plan = null;
  }
  recoverTo() {
    const m = this.m,
      p = m.cpu.pos;
    let z = m.serve
      ? -6.18
      : m.level === 0
        ? -4.98
        : m.level === 2
          ? -2.68
          : -3.95;
    if (!m.serve && (m.type === "drop" || p.z > -3.13)) z = -2.63;
    // Cover the probable return angle, retaining a little of the current side.
    this.recover.set(
      m.target.x * 0.16 + p.x * 0.21 + (m.profile === 4 ? m.trend * 0.95 : 0),
      0,
      m.serve ? z : m.profile === 0 ? -5 : m.profile === 2 ? -2.76 : z,
    );
  }
  update(dt) {
    const m = this.m,
      level = levels[m.level],
      cpu = m.cpu;
    if (m.receiving) {
      approach(cpu, this.recover, level, dt, 0.67);
      return;
    }
    this.delay -= dt;
    if (this.delay > 0) {
      approach(cpu, this.recover, level, dt, 0.38);
      return;
    }
    this.next -= dt;
    if (this.next <= 0) {
      this.plan = intercept(m, level, this.bias);
      this.next = 0.072;
    }
    const plan = this.plan;
    if (plan.cost !== Infinity) approach(cpu, plan.goal, level, dt);
    else move(cpu, 0, 0, 0, level.accel, dt);
    plan.wait -= dt;
    const q = contact(cpu.pos, m.ball, -1);
    if (!q || !permitted(m, cpu.pos)) return;
    const imminent =
      m.ball.z < cpu.pos.z + 0.32 ||
      plan.wait < 0.028 ||
      plan.cost === Infinity;
    if (
      (imminent &&
        (m.ball.y > 0.38 ||
          m.v.y <= 0 ||
          m.ball.z < cpu.pos.z + 0.09 ||
          plan.cost === Infinity)) ||
      (q > 0.94 && m.ball.y > 0.81 && m.ball.y < 1.88)
    )
      this.reply(q);
  }
  reply(q) {
    const m = this.m,
      l = levels[m.level],
      p = m.cpu.pos,
      b = m.ball;
    const fast = m.v.length() > 12 || m.type === "smash";
    const saving =
      q < 0.66 || b.y < 0.36 || (fast && m.random() > m.level * 0.16);
    const short = m.you.pos.z < 3.53;
    let type = "drive";
    const roll = m.random();
    if (saving) type = roll < 0.55 ? "lob" : "drive";
    else if (b.y >= 1.39 && p.z > -6.38 && roll < 0.48 + 0.19 * m.level)
      type = "smash";
    else if ((short && roll < 0.58) || roll > 0.86) type = "lob";
    else if (m.you.pos.z > 4.41 && roll < 0.09 + 0.045 * m.level && m.shots > 1)
      type = "drop";
    else if (
      roll < (m.mode === "cup" && m.level === 1 ? 0.72 : 0.21 + 0.08 * m.level)
    )
      type = "spin";
    if (!saving && m.shots > 1) {
      if (short && p.z > -3.9 && roll < 0.35) type = "dink";
      else if (m.profile === 1 && type === "drive")
        type = roll < 0.58 ? "top" : "slice";
      else if (m.profile === 3 && m.you.pos.z > 4.6 && roll < 0.55)
        type = "drop";
      else if (m.profile === 4 && m.trend > 0.4 && roll < 0.6) type = "top";
    }
    const side =
      m.profile === 3 && Math.abs(m.you.pos.x) < 1
        ? -1
        : m.random() < 0.52 + 0.16 * m.level
          ? -Math.sign(m.you.pos.x || 1)
          : m.random() < 0.5
            ? -1
            : 1;
    // Step into a soft mid-court reply. Going for the line also leaves
    // less margin for aim error than a defensive block down the middle.
    const attack =
      !saving &&
      m.shots > 2 &&
      type !== "drop" &&
      type !== "lob" &&
      (m.power < 0.6 || b.y > 1.3) &&
      m.random() < 0.24 + m.level * 0.09;
    const width = l.wide * (saving ? 0.68 : 1);
    const x =
      side *
        (attack
          ? 2.67 + m.random() * 0.25
          : width * (0.23 + 0.84 * m.random())) +
      (m.random() - 0.5) * l.error;
    const power = clamp(
      l.pace +
        (attack ? 0.26 : 0) +
        (m.random() - 0.5) * 0.32 -
        (saving ? 0.26 : 0),
      0,
      1,
    );
    const z =
      type === "dink"
        ? 1.25
        : type === "drop"
          ? 1.59 + 0.55 * m.random()
          : type === "lob"
            ? 5.38 + 0.78 * m.random()
            : type === "smash"
              ? 3.8 + 1.12 * m.random()
              : attack
                ? 6.06 + 0.46 * m.random()
                : 4.05 + 1.41 * m.random();
    if (!m.bounced) m.stats.cpuVolleys++;
    if (m.type === "smash") m.stats.blocks++;
    // Lateral momentum and a ball arriving at the hip make a precise block
    // harder. An off-centre fast save can sail wide or catch the tape.
    const strain = Math.max(0, m.cpu.velocity.length() / l.speed - 0.36);
    const stress = clamp(
      (1 - q) * 1.4 + strain * 0.92 + (fast ? 0.25 : 0),
      0,
      1.6,
    );
    const deviation =
      (0.15 + (attack ? l.error * 1.6 : 0) + stress * stress) *
      (1.18 - m.level * 0.24);
    const ex = deviation * (m.random() * 2 - 1);
    const ez = deviation * (m.random() * 2 - 1);
    const grade = clamp(q - 0.27 * deviation * m.random(), 0.16, 1);
    m.launch(
      m.cpu,
      type,
      clamp(x + ex, -3.64, 3.64),
      clamp(z + ez, 0.85, 7.65),
      power * (0.8 + 0.2 * m.cpu.energy),
      grade,
    );
  }
}
