import * as T from "three";
import {
  group,
  box,
  orb,
  rod,
  batch,
  label,
  texture,
  pi,
  cream,
  ink,
  lime,
  shape,
  loft,
  softShadow,
} from "./art.js";
import { rivals } from "./opponent.mjs";
export const kits = [
  { name: "葡萄紫", color: 0x5f2bea, trim: 0xbb93ff, accent: lime },
  { name: "珊瑚紅", color: 0xe21c50, trim: 0xff825b, accent: 0xffe569 },
  { name: "冰川藍", color: 0x0765c7, trim: 0x33e0fb, accent: 0xa5fff4 },
  { name: "冠軍金", color: 0x152143, trim: 0xffb231, accent: 0xffec86 },
  { name: "翡翠之星", color: 0x007c67, trim: 0x45ffe3, accent: 0xffca45 },
];
const { clamp, lerp, damp } = T.MathUtils;
const vec = (...v) => new T.Vector3(...v);
function makeHead(body, skin, hair, shirt, accent, cpu) {
  const head = group(body, 0, 0.752, -0.043);
  orb(head, skin, 0, -0.009, -0.021, 0.218, 0.237, 0.216, 24);
  orb(head, hair, 0, 0.051, 0.04, 0.239, 0.234, 0.224, 24);
  for (let s of [-1, 1]) {
    orb(head, skin, s * 0.213, -0.018, -0.002, 0.044, 0.059, 0.041);
    orb(head, hair, s * 0.199, 0.024, -0.088, 0.032, 0.1, 0.047);
    orb(head, 0x271831, s * 0.088, -0.018, -0.219, 0.025, 0.038, 0.017);
    orb(head, cream, s * 0.096, -0.007, -0.233, 0.009);
    orb(
      head,
      0x301d2c,
      s * 0.087,
      0.045,
      -0.22,
      0.047,
      0.011,
      0.011,
    ).rotation.z = 0.1 * s;
    orb(head, accent, s * 0.22, -0.058, -0.027, 0.016);
    for (let j = 0; j < 4; j++) {
      const a = 0.32 + j * 0.24;
      orb(
        head,
        hair,
        s * 0.171 * Math.sin(a),
        -0.042,
        0.157 * Math.cos(a) + 0.039,
        0.066,
        0.12,
        0.067,
        10,
      ).rotation.x = -0.16;
    }
  }
  orb(head, skin, 0, -0.065, -0.237, 0.024, 0.025, 0.022);
  for (let s of [-1, 1])
    rod(
      head,
      0x812940,
      [0, -0.126, -0.203],
      [0.046 * s, -0.116, -0.199],
      0.0065,
      0.005,
      8,
    );
  const cap = cpu ? shirt : cream;
  loft(
    head,
    cap,
    [
      [0.078, 0.255, 0.253],
      [0.112, 0.26, 0.257],
      [0.18, 0.249, 0.241],
      [0.241, 0.212, 0.214],
      [0.296, 0.132, 0.135],
      [0.322, 0.032, 0.033],
      [0.323, 0, 0],
    ],
    32,
  );
  rod(head, cpu ? cream : shirt, [0, 0.076, 0], [0, 0.093, 0], 0.256, 0.26, 32);
  orb(head, accent, 0, 0.325, 0, 0.027, 0.015, 0.028);
  orb(head, cap, 0, 0.095, -0.23, 0.243, 0.026, 0.181, 24).rotation.x = -0.14;
  orb(head, ink, 0, 0.083, -0.235, 0.238, 0.022, 0.187, 24).rotation.x = -0.14;
  for (let j = 0; j < 6; j++) {
    let a = (j * pi) / 3;
    orb(
      head,
      cpu ? ink : 0xbab8ca,
      Math.sin(a) * 0.208,
      0.247,
      Math.cos(a) * 0.206,
      0.011,
      0.011,
      0.011,
      7,
    );
    for (let i = 0; i < 4; i++) {
      const h = [0.113, 0.178, 0.245, 0.293, 0.321],
        r = [0.26, 0.251, 0.213, 0.136, 0.031];
      rod(
        head,
        cpu ? 0xffdcbe : 0xe2dfdc,
        [r[i] * Math.sin(a), h[i], r[i] * Math.cos(a)],
        [r[i + 1] * Math.sin(a), h[i + 1], r[i + 1] * Math.cos(a)],
        0.0035,
        0.0035,
        5,
      );
    }
  }
  for (let j = -1; j < 2; j++)
    box(
      head,
      cpu ? cream : shirt,
      j * 0.03,
      0.182,
      -0.243,
      0.017,
      0.065 - 0.008 * j,
      0.012,
    ).rotation.z = 0.44;
  box(head, shirt, 0, 0.125, 0.256, 0.14, 0.035, 0.012, 0.005);
  orb(head, ink, 0, 0.13, 0.246, 0.081, 0.048, 0.014);
  if (!cpu) {
    orb(head, hair, 0, 0.044, 0.239, 0.093, 0.074, 0.082);
    rod(head, accent, [0, 0.053, 0.265], [0, 0.077, 0.343], 0.088, 0.087);
  }
  batch(head);
  const hairTail = group(head, 0, 0.077, 0.33);
  if (!cpu) {
    for (let k = -2; k <= 2; k++) {
      const x = 0.032 * k;
      loft(
        hairTail,
        k % 2 === 0 ? hair : 0x542338,
        [
          [-0.302, 0.007, 0.009, 0.135, x * 1.29],
          [-0.258, 0.027, 0.043, 0.102, x * 1.18],
          [-0.13, 0.043, 0.057, 0.093, x * 1.16],
          [-0.035, 0.05, 0.079, 0.06, x],
          [0.031, 0.04, 0.057, 0.041, x * 0.8],
          [0.056, 0.02, 0.031, 0.037, x * 0.65],
          [0.06, 0, 0, 0.03, x * 0.6],
        ],
        10,
      );
    }
    batch(hairTail);
  }
  return { head, hairTail };
}
function uniform(body, skin, shirt, trim, accent, cpu, partner) {
  const torso = group(body);
  rod(torso, skin, [0, 0.426, 0], [0, 0.64, 0], 0.088, 0.093);
  loft(torso, shirt, [
    [0, 0.213, 0.146],
    [0.075, 0.206, 0.141],
    [0.138, 0.193, 0.129],
    [0.273, 0.223, 0.153],
    [0.367, 0.264, 0.169, -0.009],
    [0.434, 0.259, 0.148],
    [0.477, 0.19, 0.117],
    [0.503, 0.105, 0.095],
    [0.5, 0, 0],
  ]);
  rod(torso, cream, [0, 0.484, 0], [0, 0.505, 0], 0.116, 0.109);
  loft(torso, ink, [
    [0, 0.219, 0.151],
    [0.045, 0.217, 0.15],
  ]);
  orb(torso, ink, 0, -0.05, 0, 0.236, 0.14, 0.153);
  for (let s of [-1, 1]) {
    for (let j = 0; j < 2; j++) {
      const off = j * 0.025;
      rod(
        torso,
        j ? trim : cream,
        [s * (0.113 + off), 0.485, 0.072],
        [s * 0.247, 0.443, 0.071 - off],
        0.009,
      );
    }
    for (let j = 0; j < 3; j++) {
      const dy = 0.046 * j;
      rod(
        torso,
        j === 0 ? accent : trim,
        [s * (0.161 + j * 0.006), 0.082 + dy, 0.086],
        [s * (0.202 + j * 0.008), 0.173 + dy, 0.025],
        0.013,
      );
    }
  }
  batch(torso);
  // A curved, printed jersey follows the surface instead of hovering over it.
  const print = texture(384, 448, (c) => {
    c.textAlign = "center";
    c.fillStyle = "#fff";
    c.font = "italic 900 59px Arial";
    c.fillText(cpu ? "BAY" : "RALLY", 192, 72);
    c.font = "italic 1000 296px Arial";
    c.fillText(partner ? (cpu ? "02" : "12") : cpu ? "01" : "07", 184, 349);
    c.fillStyle = "#" + accent.toString(16).padStart(6, "0");
    c.fillRect(122, 387, 140, 11);
  });
  const jersey = label(body, print, 0, 0, 0, 0.295, 0.333);
  jersey.geometry = new T.PlaneGeometry(0.295, 0.333, 16, 18);
  const pos = jersey.geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i) + 0.27;
    pos.setXYZ(
      i,
      x,
      y,
      (0.142 + 0.072 * y) * Math.sqrt(1 - (x / (0.182 + 0.18 * y)) ** 2) +
        0.007,
    );
  }
  if (cpu) {
    const bands = group(body);
    for (let i = 0; i < 3; i++)
      box(
        bands,
        cream,
        -0.103 + i * 0.022,
        0.361,
        -0.163,
        0.011,
        0.058,
        0.017,
      ).rotation.z = -0.4;
    batch(bands);
  }
}
function makeLeg(root, s, skin, shirt, trim, accent) {
  const leg = group(root, s * 0.124, 0.77, 0),
    thigh = group(leg),
    knee = group(leg, 0, -0.343, 0),
    calf = group(knee);
  loft(
    thigh,
    skin,
    [
      [-0.35, 0.071, 0.073],
      [-0.305, 0.084, 0.082],
      [-0.18, 0.103, 0.108],
      [-0.126, 0.106, 0.11],
    ],
    16,
  );
  loft(
    thigh,
    ink,
    [
      [-0.199, 0.121, 0.135],
      [-0.104, 0.127, 0.14],
      [0, 0.121, 0.137],
      [0.046, 0.096, 0.092],
    ],
    18,
  );
  loft(
    thigh,
    trim,
    [
      [-0.201, 0.125, 0.14],
      [-0.18, 0.126, 0.14],
    ],
    18,
  );
  rod(
    thigh,
    shirt,
    [s * 0.121, -0.186, 0],
    [s * 0.119, -0.021, 0],
    0.016,
    0.017,
    8,
  ).scale.z = 1.68;
  orb(thigh, skin, 0, -0.337, 0, 0.078, 0.083, 0.076);
  batch(thigh);
  loft(
    calf,
    skin,
    [
      [-0.34, 0.045, 0.047],
      [-0.19, 0.059, 0.064, 0.011],
      [-0.108, 0.077, 0.081, 0.013],
      [0, 0.071, 0.075],
    ],
    16,
  );
  rod(calf, cream, [0, -0.175, 0.006], [0, -0.346, 0], 0.072, 0.055);
  for (let i = 0; i < 2; i++)
    rod(
      calf,
      i ? trim : shirt,
      [0, -0.18 - i * 0.026, 0.006],
      [0, -0.197 - i * 0.026, 0.006],
      0.073 - i * 0.003,
      0.073 - i * 0.003,
    );
  batch(calf);
  const shoe = group(knee, 0, -0.344, 0);
  box(shoe, cream, 0, 0.005, -0.048, 0.178, 0.143, 0.302, 0.055);
  box(shoe, ink, 0, -0.063, -0.052, 0.185, 0.045, 0.319, 0.021);
  box(shoe, accent, 0, -0.044, -0.052, 0.186, 0.029, 0.322, 0.014);
  box(shoe, shirt, 0, 0.004, 0.087, 0.162, 0.075, 0.047, 0.017);
  box(shoe, accent, 0, 0.048, 0.104, 0.045, 0.061, 0.013, 0.006);
  for (let i = -1; i <= 1; i++)
    box(
      shoe,
      trim,
      s * 0.087,
      0.002,
      i * 0.032 - 0.041,
      0.009,
      0.057,
      0.017,
    ).rotation.x = 0.5;
  batch(shoe);
  return { leg, knee, shoe, s };
}
function makeArm(body, s, skin, shirt, trim) {
  const shoulder = group(body, s * 0.242, 0.406, 0),
    upper = group(shoulder),
    elbow = group(shoulder, 0, -0.284, 0),
    lower = group(elbow);
  rod(upper, skin, [0, 0, 0], [0, -0.288, 0], 0.085, 0.062);
  orb(upper, skin, 0, -0.284, 0, 0.064);
  orb(upper, shirt, 0, 0, 0, 0.107, 0.086, 0.113);
  rod(upper, shirt, [0, 0, 0], [0, -0.148, 0], 0.107, 0.099);
  rod(upper, trim, [0, -0.126, 0], [0, -0.151, 0], 0.102);
  batch(upper);
  rod(lower, skin, [0, 0, 0], [0, -0.264, 0], 0.066, 0.044);
  rod(lower, cream, [0, -0.173, 0], [0, -0.245, 0], 0.065, 0.059);
  rod(lower, shirt, [0, -0.206, 0], [0, -0.223, 0], 0.064);
  orb(lower, skin, 0, -0.292, 0, 0.062, 0.073, 0.059);
  orb(lower, skin, -s * 0.038, -0.26, -0.04, 0.033, 0.046, 0.027);
  batch(lower);
  return { shoulder, elbow, s };
}
function bat(parent, accent, trim) {
  const paddle = group(parent, 0, -0.292, 0);
  rod(paddle, ink, [-0.098, 0, 0], [0.227, 0, 0], 0.032);
  for (let i = 0; i < 5; i++)
    rod(
      paddle,
      cream,
      [0.048 + i * 0.019, 0, 0],
      [0.054 + i * 0.019, 0, 0],
      0.033,
    );
  const face = new T.Shape();
  face.moveTo(-0.206, -0.031);
  face.bezierCurveTo(-0.134, -0.05, -0.142, -0.155, -0.052, -0.155);
  face.lineTo(0.116, -0.152);
  face.quadraticCurveTo(0.181, -0.148, 0.184, -0.093);
  face.lineTo(0.184, 0.093);
  face.quadraticCurveTo(0.181, 0.148, 0.116, 0.152);
  face.lineTo(-0.052, 0.155);
  face.bezierCurveTo(-0.142, 0.155, -0.134, 0.05, -0.206, 0.031);
  face.closePath();
  shape(
    paddle,
    accent,
    new T.ExtrudeGeometry(face, {
      depth: 0.032,
      bevelThickness: 0.006,
      bevelSize: 0.007,
      bevelSegments: 2,
      curveSegments: 6,
    }),
    0.341,
    0,
    -0.016,
  );
  for (let s of [-1, 1]) {
    const m = shape(
      paddle,
      ink,
      new T.ShapeGeometry(face, 8),
      0.341,
      0,
      s * 0.023,
    );
    m.scale.set(0.96, 0.94, 1);
    for (let i = -1; i <= 1; i++)
      box(
        paddle,
        i ? trim : accent,
        0.359 + i * 0.055,
        0,
        0.025 * s,
        0.03,
        0.147,
        0.002,
      ).rotation.z = -0.41;
  }
  batch(paddle);
  return paddle;
}
const down = vec(0, -1, 0);
// Analytic two-link IK in the joint parent's local space. The pole fixes
// the side on which the knee or elbow folds. Return the true wrist/ankle.
function bend(base, mid, target, pole, l1, l2, weight = 1) {
  const axis = target.clone().sub(base.position);
  const dist = clamp(axis.length(), 0.065, l1 + l2 - 0.001);
  axis.normalize();
  const proj = (dist * dist + l1 * l1 - l2 * l2) / (2 * dist);
  const corner = pole
    .addScaledVector(axis, -pole.dot(axis))
    .normalize()
    .multiplyScalar(Math.sqrt(Math.max(0, l1 * l1 - proj * proj)))
    .addScaledVector(axis, proj);
  const tip = axis.multiplyScalar(dist);
  const a = new T.Quaternion().setFromUnitVectors(
    down,
    corner.clone().normalize(),
  );
  const b = new T.Quaternion().setFromUnitVectors(
    down,
    tip.clone().sub(corner).normalize(),
  );
  b.premultiply(a.clone().invert());
  base.quaternion.slerp(a, weight);
  mid.quaternion.slerp(b, weight);
  return tip.add(base.position);
}
function setGrip(arms, paddle, local, normal, bendSide, amount) {
  const { shoulder, elbow } = arms[1];
  // The paddle face should meet the ball instead of swinging on a fixed arc.
  const axis = local.clone().sub(shoulder.position).normalize();
  const grip = local.clone().addScaledVector(axis, -0.34);
  const wrist = bend(
    shoulder,
    elbow,
    grip,
    vec(0.62, -1, 0.24),
    0.284,
    0.292,
    amount,
  );
  const x = local.clone().sub(wrist).normalize();
  if (x.lengthSq() < 0.01) x.set(bendSide, 0, 0);
  const y = vec().crossVectors(normal, x).normalize();
  const z = vec().crossVectors(x, y).normalize();
  const face = new T.Quaternion().setFromRotationMatrix(
    new T.Matrix4().makeBasis(x, y, z),
  );
  face.premultiply(
    shoulder.quaternion.clone().multiply(elbow.quaternion).invert(),
  );
  paddle.quaternion.slerp(face, amount);
}
export function athlete(
  scene,
  cpu,
  look = cpu ? 1 : 0,
  tint = 0,
  partner = false,
) {
  const root = group(scene),
    body = group(root, 0, 0.824, 0);
  const skin = cpu ? [0xe3975e, 0xaf593b, 0xb96d44][look] : 0xf69d6b,
    hair = cpu ? 0x28162a : 0x421b32;
  const {
    color: shirt,
    trim,
    accent,
  } = cpu
    ? {
        color: rivals[look].color,
        trim: [0x90ffe1, 0xffae39, 0xffb0cf][look],
        accent: cream,
      }
    : kits[look];
  root.rotation.y = cpu ? pi : 0;
  uniform(body, skin, shirt, trim, accent, cpu, partner);
  const { head, hairTail } = makeHead(body, skin, hair, shirt, accent, cpu);
  const legs = [-1, 1].map((s) => makeLeg(root, s, skin, shirt, trim, accent));
  const arms = [-1, 1].map((s) => makeArm(body, s, skin, shirt, trim));
  const paddle = bat(arms[1].elbow, tint || accent, tint || trim);
  const shadow = softShadow(root, 1.09, 0.62, 0.45);
  let phase = 0,
    run = 0;
  const animate = (
    data,
    t,
    dt,
    ball,
    charge,
    ready = false,
    incoming = false,
    stroke = "drive",
  ) => {
    const vel = data.velocity,
      speed = vel.length();
    run = damp(run, Math.min(1, speed / 4.3), 17, dt);
    phase += dt * (8 + run * 8);
    const f = clamp(data.swing / 0.38, 0, 1);
    const follow = Math.sin((1 - f) * pi);
    const strike = T.MathUtils.smoothstep(f, 0.36, 0.91);
    const { x, y, z } = data.reach;
    const bx = data.side * x,
      bz = data.side * z;
    const side = bx < -0.07 ? -1 : 1;
    const slam = data.type === "smash" ? f : 0;
    const spin = data.type === "spin" ? follow : 0,
      drop = data.type === "drop" || data.type === "dink" ? follow : 0;
    const near = incoming
      ? 1 -
        T.MathUtils.smoothstep((data.pos.z - ball.z) * data.side, 0.75, 2.65)
      : 0;
    const prep = (1 - f) * Math.max(near * 0.67, charge);
    const high =
      prep * (stroke === "smash" || (near > 0.24 && ball.y > 1.54) ? 1 : 0);
    const low = Math.max(0, 0.85 - y) * strike;
    const cheer = Math.sin(Math.PI * (data.celebrate || 0));
    const lunge = clamp((Math.abs(bx) - 0.84) * 1.55, 0, 1) * strike;
    const jump = cheer * 0.12 + slam * clamp((y - 1.79) * 0.61, 0, 0.236);
    const squat = 0.04 * charge + 0.02 * run + 0.17 * low + 0.17 * lunge;
    const bob =
      0.012 * Math.sin(t * 2.7) + run * 0.036 * Math.abs(Math.sin(phase));
    root.position.copy(data.pos);
    shadow.material.opacity = 0.45 - jump * 0.9;
    body.position.set(
      clamp(bx * 0.22, -0.24, 0.24) * strike + side * lunge * 0.25,
      0.798 + bob + jump - squat,
      Math.min(0, bz * 0.18) * strike,
    );
    body.rotation.order = "YXZ";
    body.rotation.x =
      -0.103 - 0.16 * prep - 0.12 * run - 0.42 * low - 0.21 * slam * follow;
    body.rotation.z =
      -clamp(bx * 0.41, -0.5, 0.5) * strike -
      clamp(vel.x * 0.03, -0.14, 0.14) * data.side;
    body.rotation.y =
      -0.41 * prep +
      follow * (0.72 + 0.32 * spin) * side +
      (side < 0 ? 1.05 : 0.1) * strike;
    head.rotation.y = clamp(
      (data.pos.x - ball.x) * data.side * 0.2 - body.rotation.y * 0.65,
      -0.81,
      0.81,
    );
    head.rotation.x = clamp(
      (ball.y - 1.2) * 0.18 - body.rotation.x * 0.48,
      -0.35,
      0.58,
    );
    hairTail.rotation.x =
      -0.15 + Math.sin(t * 6.8) * 0.12 + run * 0.37 + slam * 0.42;
    hairTail.rotation.z = -vel.x * 0.058 * data.side + follow * 0.36;
    // Foot plants and lateral shuffle. Both soles stay flat when grounded.
    for (const { leg, knee, shoe, s } of legs) {
      const stride = s * Math.sin(phase) * run,
        up = Math.max(0, s * Math.cos(phase)) * run;
      const vx = (vel.x * data.side) / Math.max(speed, 0.1),
        vz = (vel.z * data.side) / Math.max(speed, 0.1);
      const widen = 0.066 + 0.057 * charge + 0.062 * low;
      const plant = vec(
        s * (0.137 + widen) +
          vx * stride * 0.224 +
          strike * bx * (Math.sign(bx) === s ? 0.28 : 0.09),
        0.088 + up * 0.183 + jump,
        stride * vz * 0.28 +
          0.045 * s +
          strike * bz * (side === s ? 0.23 : 0.05),
      );
      leg.position.copy(body.position).add(vec(s * 0.123, -0.061, 0));
      bend(leg, knee, plant, vec(s * 0.39, 0, -1), 0.343, 0.344);
      // Ease the heel up for the rear foot on a long stride.
      shoe.quaternion
        .copy(leg.quaternion)
        .multiply(knee.quaternion)
        .invert()
        .multiply(
          new T.Quaternion().setFromEuler(new T.Euler(0.31 * up, -s * 0.18, 0)),
        );
    }
    const [left, right] = arms;
    left.shoulder.rotation.set(
      0.22 + 0.35 * run * Math.sin(phase) + 0.39 * prep,
      0,
      -0.46 - 0.34 * prep - 0.51 * slam,
    );
    left.elbow.rotation.set(0.84, 0, 0);
    if (ready)
      bend(
        left.shoulder,
        left.elbow,
        vec(-0.495, 0.086 + charge * 0.126, -0.26).applyQuaternion(
          body.quaternion.clone().invert(),
        ),
        vec(-1, -1, 1),
        0.284,
        0.292,
      );
    right.shoulder.rotation.set(
      (data.type === "top" ? 0.52 : data.type === "slice" ? -0.5 : 0) * follow +
        0.045 -
        0.55 * prep +
        1.16 * follow -
        0.42 * drop +
        0.91 * high,
      side * follow * 0.89 - 0.5 * prep,
      0.53 + cheer * 2.15 + 0.61 * prep + 0.32 * spin + 0.71 * high,
      "YXZ",
    );
    right.elbow.rotation.set(0.49 + 0.52 * follow + 0.24 * prep, 0, 0);
    paddle.rotation.set(
      -right.elbow.rotation.x - 0.153 + 0.49 * drop,
      0.25 + 0.45 * follow,
      -0.06 + 0.55 * prep - 0.51 * spin + 0.65 * high,
      "YXZ",
    );
    if (strike > 0) {
      const inv = body.quaternion.clone().invert();
      const local = vec(bx, y, bz + 0.065)
        .sub(body.position)
        .applyQuaternion(inv);
      setGrip(
        arms,
        paddle,
        local,
        vec(0, slam * 0.52 - 0.17, 1).applyQuaternion(inv),
        side,
        strike,
      );
    }
  };
  animate.root = root;
  return animate;
}
