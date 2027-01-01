import { Vector3, MathUtils } from "three";
const { clamp } = MathUtils;
import { court, landingCall } from "./boundaries.mjs";
export { court };
export const netHeight = (x) => 0.864 + 0.05 * (x / court.post) ** 2;
export const names = {
  drive: "平擊",
  smash: "扣殺",
  drop: "吊球",
  spin: "旋轉",
  lob: "高吊",
  top: "上旋",
  slice: "下旋",
  dink: "小球",
};
export const colors = {
  drive: 0xeaff47,
  smash: 0xff7649,
  drop: 0x60efff,
  spin: 0xd5a0ff,
  lob: 0xffcd57,
  top: 0x88edff,
  slice: 0xf4a2ee,
  dink: 0x58ffbf,
};
// SI units. A short flight with linear drag and an effective spin force has
// a closed form, so prediction, aiming and live motion can use the same curve.
const k = 0.34;
const travel = (t) => -Math.expm1(-k * t) / k;
const moment = (t, l) => (t - l) / k;
export function advance(b, v, a, t) {
  const l = travel(t),
    q = moment(t, l);
  b.addScaledVector(v, l).addScaledVector(a, q);
  v.multiplyScalar(1 - k * l).addScaledVector(a, l);
}
function yAt(b, v, a, t) {
  const l = travel(t);
  return b.y + v.y * l + a.y * moment(t, l);
}
function netTime(b, v) {
  const l = -b.z / v.z;
  return l > 0 && k * l < 1 ? -Math.log1p(-k * l) / k : Infinity;
}
function contactTime(b, v, a, hi) {
  let lo = 0;
  for (let i = 0; i < 29; i++) {
    const t = (lo + hi) / 2;
    if (yAt(b, v, a, t) > court.radius) lo = t;
    else hi = t;
  }
  return hi;
}
export function projectedLanding(b, v, a, target) {
  const t = contactTime(b, v, a, 4);
  const l = travel(t);
  target.copy(b).addScaledVector(v, l).addScaledVector(a, moment(t, l));
  target.y = court.radius;
  return t;
}
export function impact(b, v, a, type) {
  b.y = court.radius;
  // Restitution is primarily a property of the surface. Spin changes
  // horizontal transfer and fast impacts lose a little more energy.
  const normal = Math.max(0, -v.y);
  const skid = clamp(0.78 - 0.019 * normal, 0.57, 0.75);
  const friction =
    type === "top"
      ? 0.84
      : type === "slice"
        ? 0.44
        : type === "dink"
          ? 0.39
          : type === "drop"
            ? 0.54
            : type === "smash"
              ? 0.82
              : 0.71;
  v.y = normal * skid * (type === "slice" ? 0.76 : type === "top" ? 1.09 : 1);
  v.z *= friction;
  v.x = v.x * friction + a.x * 0.22;
  a.set(a.x * 0.16, -9.81, 0);
}
export function validLanding(b, side, serve, serverX) {
  return landingCall(b, side, serve, serverX).valid;
}
// The rectangular post has depth. At a diagonal the ball can miss the
// centre plane and still brush a corner. Measure the approach along the
// trajectory, including the ball radius and the low support foot.
function postGap(x, dx, dz, foot = false) {
  const slope = Math.abs(dx) / Math.max(0.00001, Math.abs(dz));
  const across = foot ? court.baseHalf : court.postHalf;
  const depth = foot ? court.baseDepth : court.postHalf;
  return (
    Math.abs(Math.abs(x) - court.post) -
    across -
    slope * depth -
    court.radius * Math.hypot(1, slope)
  );
}
export function clearsOutside(b, target) {
  if (b.z * target.z >= 0 || Math.abs(b.x) <= court.post) return false;
  const dx = target.x - b.x,
    dz = target.z - b.z;
  const x = b.x - (b.z * dx) / dz;
  return Math.abs(x) > court.post && postGap(x, dx, dz) > 0.029;
}
// Step to the event itself, using the remainder of the step after a bounce.
// Crossings through the net cord can tip over with reduced pace.
export function fly(f, dt) {
  const { ball: b, v, a } = f;
  if (!f.crossed && v.z * b.z < 0) {
    const t = netTime(b, v);
    if (t <= dt && yAt(b, v, a, t) > court.radius) {
      advance(b, v, a, t);
      dt -= t;
      f.crossed = true;
      b.z = 0;
      const gap = b.y - netHeight(b.x);
      if (
        (b.y <= court.postHeight + court.radius &&
          postGap(b.x, v.x, v.z) <= 0) ||
        (b.y <= court.baseHeight + court.radius &&
          postGap(b.x, v.x, v.z, true) <= 0)
      ) {
        f.postHit = true;
        return "net";
      }
      if (Math.abs(b.x) > court.post) {
        if (f.serve) return "net";
        f.around = true;
      } else if (gap < -0.012) return "net";
      else if (gap < court.radius) {
        v.multiplyScalar(0.48 + (0.41 * gap) / court.radius);
        v.y = Math.max(0.68, Math.abs(v.y) * 0.38);
        a.x *= 0.37;
        b.y = netHeight(b.x) + court.radius;
        projectedLanding(b, v, a, f.target);
        f.cord = true;
      }
    }
  }
  if (yAt(b, v, a, dt) > court.radius) {
    advance(b, v, a, dt);
    return null;
  }
  const t = contactTime(b, v, a, dt);
  advance(b, v, a, t);
  b.y = court.radius;
  if (f.bounced) return "second";
  // Score with the first contact, before the remainder of dt moves the ball.
  f.landing?.copy(b);
  const decision = landingCall(
    b,
    f.receiving ? 1 : -1,
    f.serve,
    f.serverX,
    dt - t,
  );
  if (f.landing) f.lineCall = decision;
  if (!decision.valid) return "out";
  f.bounced = true;
  impact(b, v, a, f.type);
  advance(b, v, a, dt - t);
  return "bounce";
}
function clearance(b, target, a, t) {
  const l = travel(t),
    fraction = b.z / (b.z - target.z);
  const u = -Math.log1p(-k * l * fraction) / k;
  return (
    b.y +
    (court.radius - b.y - a.y * moment(t, l)) * fraction +
    a.y * moment(u, l * fraction)
  );
}
// A smash from far behind the baseline needs a shallower angle than one
// struck at the net. Only add enough lift to clear the tape. A very late,
// stretched shot may clip it or sail long.
export function solve(
  b,
  target,
  v,
  a,
  type,
  power,
  quality = 1,
  serve = false,
  side = 1,
) {
  const dz = Math.abs(target.z - b.z),
    dist = b.distanceTo(target);
  a.set(
    type === "spin" ? side * (4.5 + 3.25 * power) : 0,
    -9.81 +
      (type === "top" ? -3.2 : type === "slice" ? 2 : 0) -
      (type === "smash"
        ? 1.25
        : type === "drive"
          ? 0.65 * power
          : type === "spin"
            ? 0.45
            : 0),
    0,
  );
  let t = serve
    ? 1.26 - 0.28 * power
    : {
        top: 0.27 + dist / (15 + power * 6),
        slice: 0.46 + dist / (13 + power * 5),
        dink: 0.54 + dz * 0.061,
        drive: 0.34 + dist / (13.8 + power * 6.7),
        smash: 0.17 + dist / (19 + power * 8),
        spin: 0.42 + dist / (15 + power * 6),
        drop: 0.51 + dz * 0.073 - 0.06 * power,
        lob: 1.47 + 0.19 * power + 0.011 * dz,
      }[type];
  const h =
    (type === "smash" ? 1.05 : type === "drop" ? 1.14 : 1.18) -
    0.38 * (1 - quality);
  // A flat drive can go outside the post and below the tape. Only
  // remove the lift when the actual start and finish clear the post.
  if (!serve && type === "drive" && clearsOutside(b, target)) {
    t = 0.12 + dist / (20 + power * 6);
  } else if (clearance(b, target, a, t) < h) {
    let hi = Math.max(t, 1.53);
    for (let i = 0; i < 10; i++) {
      const mid = (t + hi) / 2;
      if (clearance(b, target, a, mid) < h) t = mid;
      else hi = mid;
    }
    t = hi;
  }
  const l = travel(t);
  v.subVectors(target, b).addScaledVector(a, -moment(t, l)).divideScalar(l);
  return t;
}
export function forecast(f) {
  return {
    ball: f.ball.clone(),
    target: f.target.clone(),
    v: f.v.clone(),
    a: f.a.clone(),
    bounced: f.bounced,
    serve: f.serve,
    serverX: f.serverX,
    receiving: f.receiving,
    type: f.type,
    crossed: f.crossed,
    around: f.around,
    postHit: f.postHit,
    cord: f.cord,
  };
}
