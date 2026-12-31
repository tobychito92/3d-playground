import * as T from "three";
import {
  group,
  shape,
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
} from "./art.js";
export function athlete(scene, data, cpu) {
  const root = group(scene),
    body = group(root, 0, 0.84, 0),
    torso = group(body),
    head = group(body, 0, 0.756, -0.04),
    skin = cpu ? 0xaf593b : 0xf09a69,
    hair = cpu ? 0x231627 : 0x442338,
    shirt = cpu ? 0xfb4528 : 0x5926dc,
    highlight = cpu ? 0xffae39 : 0xa480ff;
  root.rotation.y = cpu ? pi : 0;
  rod(torso, skin, [0, 0.415, 0], [0, 0.67, 0], 0.095);
  rod(torso, shirt, [0, -0.018, 0], [0, 0.424, 0], 0.19, 0.261, 24).scale.z =
    0.68;
  orb(torso, shirt, 0, 0.404, 0, 0.278, 0.096, 0.167);
  rod(torso, cream, [0, 0.478, 0], [0, 0.5, 0], 0.118, 0.11);
  rod(torso, ink, [0, 0.008, 0], [0, 0.051, 0], 0.202, 0.201).scale.z = 0.71;
  orb(torso, ink, 0, -0.048, 0, 0.239, 0.139, 0.15);
  for (let s of [-1, 1]) {
    rod(
      torso,
      highlight,
      [s * 0.173, 0.052, 0],
      [s * 0.234, 0.423, 0],
      0.033,
      0.047,
    ).scale.z = 1.7;
    rod(
      torso,
      lime,
      [s * 0.108, 0.47, 0.071],
      [s * 0.26, 0.433, 0.061],
      0.012,
      0.012,
      0.012,
      6,
    );
  }
  batch(torso);
  let badge = texture(256, 310, (c) => {
    c.textAlign = "center";
    c.fillStyle = "white";
    c.font = "900 47px Arial";
    c.fillText("BAY", 128, 62);
    c.font = "italic 1000 212px Arial";
    c.fillText("07", 126, 255);
    c.fillStyle = "#e1ff42";
    c.fillRect(77, 281, 102, 10);
  });
  label(body, badge, 0, 0.266, 0.166, 0.248, 0.306).rotation.x = 0.15;
  orb(head, skin, 0, 0, -0.023, 0.219, 0.24, 0.216, 24);
  orb(head, hair, 0, 0.052, 0.036, 0.238, 0.238, 0.224, 24);
  for (let s of [-1, 1]) {
    orb(head, skin, s * 0.216, -0.02, -0.008, 0.042, 0.057, 0.038);
    orb(head, hair, s * 0.197, 0.032, -0.082, 0.033, 0.104, 0.045);
    orb(head, ink, s * 0.089, -0.02, -0.218, 0.021, 0.034, 0.018);
    orb(head, cream, s * 0.093, -0.012, -0.232, 0.008);
    orb(head, cream, s * 0.221, -0.066, -0.022, 0.017);
  }
  orb(head, skin, 0, -0.066, -0.237, 0.024, 0.024, 0.023);
  orb(head, 0x7d3333, 0, -0.119, -0.207, 0.045, 0.01, 0.011);
  if (!cpu) {
    orb(head, hair, 0, 0.068, 0.194, 0.142, 0.114, 0.125);
    orb(head, lime, 0, 0.088, 0.266, 0.093, 0.078, 0.072);
    for (let j = -2; j <= 2; j++)
      orb(
        head,
        j % 2 ? 0x592838 : hair,
        j * 0.038,
        0.003,
        0.342,
        0.06,
        0.151,
        0.077,
      ).rotation.x = -0.4;
  }
  orb(head, cream, 0, 0.157, 0.004, 0.259, 0.169, 0.253, 24);
  rod(head, cream, [0, 0.08, 0], [0, 0.129, 0], 0.258, 0.258, 32);
  orb(head, shirt, 0, 0.326, 0, 0.029, 0.016, 0.029);
  orb(head, cream, 0, 0.091, -0.227, 0.238, 0.026, 0.185, 24).rotation.x =
    -0.095;
  orb(head, shirt, 0, 0.079, -0.229, 0.237, 0.022, 0.19, 24).rotation.x =
    -0.095;
  for (let j = 0; j < 6; j++) {
    let a = (j * pi) / 3;
    orb(
      head,
      0xb8b8cf,
      Math.sin(a) * 0.213,
      0.25,
      Math.cos(a) * 0.205,
      0.012,
      0.012,
      0.012,
      6,
    );
  }
  box(head, shirt, 0, 0.137, 0.255, 0.118, 0.04, 0.013, 0.005);
  batch(head);
  let legs = [],
    arms = [];
  for (let s of [-1, 1]) {
    let leg = group(root, s * 0.134, 0.786, 0),
      thigh = group(leg),
      knee = group(leg, 0, -0.337, 0),
      calf = group(knee);
    rod(thigh, skin, [0, -0.16, 0], [0, -0.34, 0], 0.098, 0.076);
    rod(thigh, ink, [0, 0, 0], [0, -0.205, 0], 0.117, 0.127);
    rod(thigh, highlight, [0, -0.185, 0], [0, -0.198, 0], 0.129);
    orb(thigh, skin, 0, -0.33, 0, 0.077, 0.077, 0.077);
    batch(thigh);
    rod(calf, skin, [0, 0, 0], [0, -0.339, 0], 0.077, 0.046);
    rod(calf, cream, [0, -0.161, 0], [0, -0.34, 0], 0.072, 0.061);
    for (let i = 0; i < 2; i++)
      rod(
        calf,
        shirt,
        [0, -0.179 - i * 0.026, 0],
        [0, -0.193 - i * 0.026, 0],
        0.073,
      );
    box(calf, cream, 0, -0.34, -0.057, 0.173, 0.135, 0.296, 0.056);
    box(calf, ink, 0, -0.401, -0.057, 0.179, 0.047, 0.318, 0.021);
    box(calf, lime, 0, -0.381, -0.057, 0.181, 0.028, 0.318, 0.014);
    box(calf, shirt, 0, -0.329, 0.075, 0.152, 0.066, 0.05, 0.017);
    batch(calf);
    legs.push({ leg, knee, s });
    let shoulder = group(body, s * 0.239, 0.408, 0),
      upper = group(shoulder),
      elbow = group(shoulder, 0, -0.265, 0),
      lower = group(elbow);
    rod(upper, skin, [0, 0, 0], [0, -0.27, 0], 0.086, 0.063);
    orb(upper, skin, 0, -0.264, 0, 0.064);
    orb(upper, shirt, 0, 0, 0, 0.101, 0.087, 0.111);
    rod(upper, shirt, [0, 0, 0], [0, -0.145, 0], 0.103, 0.095);
    rod(upper, highlight, [0, -0.125, 0], [0, -0.15, 0], 0.098);
    batch(upper);
    rod(lower, skin, [0, 0, 0], [0, -0.255, 0], 0.066, 0.044);
    rod(lower, cream, [0, -0.16, 0], [0, -0.226, 0], 0.063);
    rod(lower, shirt, [0, -0.193, 0], [0, -0.21, 0], 0.064);
    orb(lower, skin, 0, -0.272, 0, 0.063, 0.079, 0.062);
    batch(lower);
    arms.push({ shoulder, elbow, s });
  }
  let paddle = group(arms[1].elbow, 0, -0.276, 0);
  rod(paddle, ink, [-0.085, 0, 0], [0.265, 0, 0], 0.031);
  for (let i = 0; i < 5; i++)
    rod(
      paddle,
      cream,
      [0.048 + i * 0.019, 0, 0],
      [0.054 + i * 0.019, 0, 0],
      0.032,
    );
  box(paddle, lime, 0.341, 0, 0, 0.39, 0.304, 0.049, 0.024);
  box(paddle, ink, 0.341, 0, 0, 0.366, 0.28, 0.056, 0.027);
  for (let s of [-1, 1])
    for (let i = -1; i <= 1; i++)
      box(
        paddle,
        i ? highlight : lime,
        0.341 + i * 0.055,
        0,
        0.03 * s,
        0.03,
        0.136,
        0.002,
      ).rotation.z = -0.41;
  batch(paddle);
  const prev = data.pos.clone();
  let phase = 0,
    run = 0;
  return (t, dt, b, charge) => {
    let speed = prev.distanceTo(data.pos) / Math.max(dt, 0.001);
    run = T.MathUtils.damp(run, Math.min(1, speed / 4), 16, dt);
    prev.copy(data.pos);
    phase += dt * (11 + run * 6);
    data.swing = Math.max(0, data.swing - dt);
    let f = data.swing / 0.4,
      w = Math.sin(f * pi),
      slam = data.type === "smash" ? f : 0,
      spin = data.type === "spin" ? w : 0,
      drop = data.type === "drop" ? w : 0;
    let side = data.reach.x * (cpu ? -1 : 1) < -0.14 ? -1 : 1;
    let lift =
      0.018 * Math.sin(3 * t) +
      run * 0.044 * Math.abs(Math.sin(phase)) +
      0.19 * slam * w;
    root.position.copy(data.pos);
    root.position.y += lift;
    body.rotation.x = -0.12 - 0.15 * charge - 0.11 * run - 0.25 * slam;
    body.rotation.y = -0.4 * charge + side * (w * 0.85 + 0.33 * spin);
    head.rotation.y =
      T.MathUtils.clamp((cpu ? -1 : 1) * (data.pos.x - b.x) * 0.19, -0.6, 0.6) -
      body.rotation.y * 0.48;
    for (let { leg, knee, s } of legs) {
      leg.rotation.z = s * (0.16 + 0.12 * charge);
      leg.rotation.x = 0.25 + run * s * Math.sin(phase) * 0.64 + 0.14 * charge;
      knee.rotation.x =
        -0.5 - run * Math.max(0, -s * Math.sin(phase)) * 0.56 - 0.23 * charge;
    }
    let left = arms[0],
      right = arms[1];
    left.shoulder.rotation.z = -0.48 - 0.28 * charge - 0.59 * slam;
    left.shoulder.rotation.x =
      0.22 + 0.33 * run * Math.sin(phase) + 0.5 * charge;
    left.elbow.rotation.x = 0.84;
    right.shoulder.rotation.order = "YXZ";
    right.shoulder.rotation.y = w * side * 1.08 - charge * 0.75;
    right.shoulder.rotation.z =
      0.54 + charge * 0.53 + 0.48 * spin + 0.68 * slam;
    right.shoulder.rotation.x =
      0.05 - 0.54 * charge + 0.99 * w + 1.79 * slam - 0.45 * drop;
    right.elbow.rotation.x = 0.51 + 0.48 * w + 0.31 * charge;
    paddle.rotation.order = "YXZ";
    paddle.rotation.y = 0.35 + 0.43 * w;
    paddle.rotation.z = -0.11 + 0.5 * charge + 0.72 * slam - 0.52 * spin;
    paddle.rotation.x = -right.elbow.rotation.x - 0.12 + 0.49 * drop;
  };
}
