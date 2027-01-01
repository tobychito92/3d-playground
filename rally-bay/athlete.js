import * as T from "three";
import { appearanceFor, shirtNumber } from "./player-style.mjs";
import { strokePose } from "./stroke.mjs";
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
const { clamp, smoothstep } = T.MathUtils;
const vec = (...v) => new T.Vector3(...v);
function makeHead(body, skin, hair, shirt, accent, cpu, cut) {
  const shine = new T.Color(hair).lerp(new T.Color(0xffb779), 0.055).getHex();
  const dark = new T.Color(hair).multiplyScalar(0.64).getHex();
  const head = group(body, 0, 0.752, -0.043);
  const eyes = new T.Group();
  eyes.position.y = -0.017;
  const facialSurface = (x, y) =>
    -0.021 -
    0.216 *
      Math.sqrt(Math.max(0, 1 - (x / 0.218) ** 2 - ((y + 0.009) / 0.237) ** 2));
  const cheek = new T.Color(skin).lerp(new T.Color(0xbf4957), 0.16).getHex();
  orb(head, skin, 0, -0.009, -0.021, 0.218, 0.237, 0.216, 24);
  orb(head, hair, 0, 0.051, 0.04, 0.239, 0.234, 0.224, 24);
  for (let s of [-1, 1]) {
    orb(head, skin, s * 0.213, -0.018, -0.002, 0.044, 0.059, 0.041);
    orb(head, hair, s * 0.199, 0.024, -0.088, 0.032, 0.1, 0.047);
    const ex = s * 0.086;
    const placeEye = (color, dx, dy, dz, a, b, c) => {
      const o = orb(
        eyes,
        color,
        ex + s * dx,
        dy,
        facialSurface(ex, -0.017) + dz,
        a,
        b,
        c,
        14,
      );
      o.rotation.y = -0.39 * s;
    };
    placeEye(0x351925, 0.001, 0.003, -0.0004, 0.035, 0.043, 0.015);
    placeEye(0xffe9d6, 0.001, -0.001, -0.003, 0.033, 0.038, 0.015);
    placeEye(0x452334, -0.001, 0.001, -0.01, 0.028, 0.037, 0.014);
    placeEye(0x180e28, -0.002, 0.003, -0.014, 0.023, 0.032, 0.012);
    placeEye(cream, 0.009, 0.014, -0.026, 0.0085, 0.009, 0.006);
    placeEye(0xe99569, 0.002, -0.022, -0.023, 0.009, 0.004, 0.003);
    orb(
      head,
      cheek,
      s * 0.134,
      -0.075,
      facialSurface(0.134, -0.075),
      0.031,
      0.016,
      0.006,
      14,
    ).rotation.y = -0.71 * s;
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
  let previous;
  for (let j = -4; j <= 4; j++) {
    const x = 0.014 * j,
      y = -0.123 + 0.0011 * j * j;
    const next = [x, y, facialSurface(x, y) - 0.002];
    if (previous) rod(head, 0x612036, previous, next, 0.0055, 0.0055, 8);
    previous = next;
  }
  const cap = cpu ? shirt : cream;
  if (cut <= 1) {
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
    rod(
      head,
      cpu ? cream : shirt,
      [0, 0.076, 0],
      [0, 0.093, 0],
      0.256,
      0.26,
      32,
    );
    orb(head, accent, 0, 0.325, 0, 0.027, 0.015, 0.028);
    orb(head, cap, 0, 0.095, -0.23, 0.243, 0.026, 0.181, 24).rotation.x = -0.14;
    orb(head, ink, 0, 0.083, -0.235, 0.238, 0.022, 0.187, 24).rotation.x =
      -0.14;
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
  } else {
    // Wide knitted sweatband and narrow piping. The visor has an
    // open crown and a double layer along its curved bill.
    const visor = cut === 2,
      base = visor ? cream : shirt;
    loft(
      head,
      base,
      [
        [0.07, 0.245, 0.248, 0.007],
        [0.082, 0.259, 0.262, 0.007],
        [0.142, 0.258, 0.256, 0.007],
        [0.168, 0.239, 0.237, 0.007],
      ],
      30,
    );
    // Follow the band's elliptical edge; circular caps would intersect
    // the ribbon and make the piping flicker in the close-up view.
    for (const y of [0.082, 0.137]) {
      loft(
        head,
        visor ? shirt : cream,
        [
          [y, 0.263, 0.266, 0.007],
          [y + 0.011, 0.263, 0.266, 0.007],
        ],
        30,
      );
    }
    orb(head, hair, 0, 0.171, -0.043, 0.186, 0.106, 0.164, 18);
    for (let j = -1; j <= 1; j++)
      box(
        head,
        visor ? shirt : accent,
        0.029 * j,
        0.113,
        -0.256,
        0.012,
        0.032 + 0.006 * j,
        0.008,
      ).rotation.z = 0.4;
    if (visor) {
      orb(head, shirt, 0, 0.088, -0.24, 0.241, 0.023, 0.182, 24).rotation.x =
        -0.13;
      orb(head, cream, 0, 0.097, -0.24, 0.239, 0.021, 0.18, 24).rotation.x =
        -0.13;
      for (let j = -3; j <= 3; j++) {
        orb(
          head,
          j % 2 === 0 ? hair : shine,
          j * 0.045,
          0.205,
          0.017,
          0.072,
          0.101 - j * j * 0.004,
          0.159,
          12,
        ).rotation.x = -0.42;
      }
      orb(head, accent, 0, 0.253, 0.163, 0.103, 0.09, 0.079, 18);
      for (let ring = 0; ring < 2; ring++)
        for (let j = 0; j < 8; j++) {
          const a = (j * pi) / 4 + ring * 0.27;
          const w = ring ? 0.052 : 0.076;
          orb(
            head,
            j % 3 ? hair : shine,
            w * Math.cos(a),
            0.293 + ring * 0.062,
            0.19 + w * Math.sin(a),
            0.067,
            0.07,
            0.074,
            10,
          );
        }
      orb(head, hair, 0, 0.362, 0.194, 0.075, 0.068, 0.068, 12);
    } else if (cut === 3) {
      // Ringlets arranged in four staggered, tapering rings.
      for (const [j, n] of [15, 12, 9, 5].entries()) {
        const y = 0.176 + j * 0.058,
          r = [0.199, 0.17, 0.12, 0.059][j];
        for (let i = 0; i < n; i++) {
          const a = (i * pi * 2) / n + j * 0.25,
            sz = 0.06 + 0.011 * Math.cos(i * 7.1 + j * 3);
          orb(
            head,
            i % 4 === 1 ? shine : i % 5 === 0 ? dark : hair,
            r * Math.cos(a),
            y + 0.011 * Math.sin(3 * a),
            r * Math.sin(a) + 0.014,
            sz * 1.13,
            sz,
            sz * 1.07,
            9,
          );
        }
      }
    } else {
      for (let j = -4; j <= 4; j++) {
        const y = 0.222 - j * j * 0.003;
        orb(
          head,
          j % 3 ? hair : shine,
          j * 0.041,
          y,
          0.005,
          0.061,
          0.1 - j * j * 0.002,
          0.179 - j * j * 0.004,
          11,
        );
      }
      for (const dir of [-1, 1])
        orb(head, accent, 0.153 * dir, 0.003, 0.201, 0.054, 0.062, 0.055);
    }
  }
  if (cut === 0) {
    orb(head, hair, 0, 0.044, 0.239, 0.093, 0.074, 0.082);
    rod(head, accent, [0, 0.053, 0.265], [0, 0.077, 0.343], 0.088, 0.087);
  }
  batch(head);
  batch(eyes, false);
  head.add(eyes);
  const hairTail = group(head, 0, 0.077, 0.33);
  if (cut === 0) {
    for (let k = -2; k <= 2; k++) {
      const x = 0.032 * k;
      loft(
        hairTail,
        k % 2 === 0 ? hair : shine,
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
  } else if (cut === 4) {
    hairTail.position.set(0, -0.01, 0.222);
    for (const d of [-1, 1]) {
      for (let k = 0; k < 8; k++) {
        const x = d * (0.162 + 0.009 * k),
          y = -0.034 * k,
          z = 0.015 + 0.012 * k;
        const w = 0.043 - k * 0.0026;
        for (const strand of [-1, 1]) {
          const twist = strand * (k % 2 ? 1 : -1);
          orb(
            hairTail,
            twist === 1 ? hair : shine,
            x + 0.017 * strand,
            y,
            z + 0.018 * twist,
            w,
            0.05,
            w,
            9,
          ).rotation.z = 0.5 * twist;
        }
      }
      orb(hairTail, accent, d * 0.23, -0.275, 0.107, 0.05, 0.022, 0.05, 10);
      orb(hairTail, hair, d * 0.231, -0.319, 0.118, 0.043, 0.046, 0.04, 10);
    }
    batch(hairTail);
  }
  return { head, hairTail, eyes };
}
function uniform(body, skin, shirt, trim, accent, cpu, number) {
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
  // Shoulder chevrons and a small three-bar club badge on the chest.
  for (const d of [-1, 1]) {
    rod(
      torso,
      trim,
      [d * 0.115, 0.476, -0.087],
      [d * 0.237, 0.432, -0.066],
      0.012,
      0.013,
      8,
    );
    rod(
      torso,
      accent,
      [d * 0.127, 0.46, -0.099],
      [d * 0.236, 0.414, -0.081],
      0.005,
      0.006,
      8,
    );
  }
  if (!cpu)
    for (let j = -1; j <= 1; j++) {
      box(
        torso,
        j === -1 ? accent : cream,
        0.094 + j * 0.02,
        0.342,
        -0.163 + j * 0.006,
        0.012,
        0.053 - 0.008 * j,
        0.008,
      ).rotation.z = -0.42;
    }
  batch(torso);
  // A curved, printed jersey follows the surface instead of hovering over it.
  const paint = (c) => {
    c.textAlign = "center";
    c.fillStyle = "#fff";
    c.font = "italic 900 59px Arial";
    c.fillText(cpu ? "BAY" : "RALLY", 192, 72);
    c.font = "italic 1000 296px Arial";
    c.fillText(shirtNumber(number), 184, 349);
    c.fillStyle = "#" + accent.toString(16).padStart(6, "0");
    c.fillRect(122, 387, 140, 11);
  };
  const print = texture(384, 448, paint);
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
  // Updating a shirt number never allocates another model or texture.
  return (value) => {
    if (value === number) return;
    number = value;
    const c = print.image.getContext("2d");
    c.clearRect(0, 0, 384, 448);
    paint(c);
    print.needsUpdate = true;
  };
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
  if (axis.lengthSq() < 1e-10) axis.copy(down);
  axis.normalize();
  if (pole.clone().cross(axis).lengthSq() < 1e-8)
    pole.set(
      Math.abs(axis.x) < 0.96 ? 1 : 0,
      Math.abs(axis.x) < 0.96 ? 0 : 1,
      0,
    );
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
// Choose a wrist on the paddle plane, then constrain it to the two-link
// arm's reach. On a stretch the upper part of the blade can take the ball.
function setGrip(
  arms,
  paddle,
  ball,
  normal,
  preferred,
  bendSide,
  amount,
  up,
  height,
) {
  const { shoulder, elbow } = arms[1];
  const faceNormal = normal.clone().normalize(),
    target = ball.clone(),
    axis = vec();
  const reach = vec(),
    across = vec();
  let lever = 0.341;
  for (let pass = 0; pass < 3; pass++) {
    // The ball has a visible radius of 84 mm and the bat is 46 mm thick.
    target.copy(ball).addScaledVector(faceNormal, 0.106);
    reach.subVectors(target, shoulder.position);
    const d = reach.length();
    reach.divideScalar(Math.max(0.0001, d));
    axis.copy(preferred).addScaledVector(reach, 1.12);
    axis.addScaledVector(faceNormal, -axis.dot(faceNormal));
    if (axis.lengthSq() < 1e-6) axis.set(bendSide, 0, 0);
    axis.normalize();
    // Law of cosines around the shoulder. Clamp the handle direction rather
    // than stretching the forearm or detaching the paddle from the hand.
    const along = axis.dot(reach);
    const clearance = height + faceNormal.dot(up) * 0.106;
    const scoop = clamp(
      (0.217 - clearance) / Math.max(0.34, -axis.dot(up)),
      0,
      0.137,
    );
    lever = 0.341 + clamp(Math.max(scoop, 0.64 * (d - 0.795)), 0, 0.137);
    const minDot = clamp(
      (d * d + lever * lever - 0.569 ** 2) / Math.max(0.001, 2 * d * lever),
      -1,
      1,
    );
    if (along < minDot) {
      across.copy(axis).addScaledVector(reach, -along);
      if (across.lengthSq() < 1e-6) across.crossVectors(reach, vec(0, 1, 0));
      axis
        .copy(reach)
        .multiplyScalar(minDot)
        .addScaledVector(across.normalize(), Math.sqrt(1 - minDot * minDot));
      faceNormal.copy(normal).addScaledVector(axis, -normal.dot(axis));
      if (faceNormal.lengthSq() < 1e-6)
        faceNormal.crossVectors(axis, vec(1, 0, 0));
      faceNormal.normalize();
    } else break;
  }
  const grip = target.clone().addScaledVector(axis, -lever);
  const wrist = bend(
    shoulder,
    elbow,
    grip,
    vec(0.67, -1, 0.42),
    0.284,
    0.292,
    amount,
  );
  const x = target.clone().sub(wrist).normalize();
  if (x.lengthSq() < 0.01) x.set(bendSide, 0, 0);
  const y = vec().crossVectors(normal, x);
  if (y.lengthSq() < 1e-6)
    y.crossVectors(Math.abs(x.y) < 0.96 ? vec(0, 1, 0) : vec(1, 0, 0), x);
  y.normalize();
  const z = vec().crossVectors(x, y).normalize();
  const face = new T.Quaternion().setFromRotationMatrix(
    new T.Matrix4().makeBasis(x, y, z),
  );
  face.premultiply(
    shoulder.quaternion.clone().multiply(elbow.quaternion).invert(),
  );
  paddle.quaternion.slerp(face, amount);
}
// Give a jammed ball space in front of the chest. Move the hips under
// the turning torso, leaving the simulated player's court position untouched.
function clearBlade(body, x, y, z, side, weight) {
  const center = vec(x, y, z + 0.092);
  const p = vec(),
    away = vec();
  for (const [height, back, radius] of [
    [0.118, 0, 0.429],
    [0.39, 0, 0.456],
    [0.752, -0.043, 0.481],
  ]) {
    p.set(0, height, back)
      .applyQuaternion(body.quaternion)
      .add(body.position)
      .sub(center);
    const need = radius * radius - p.lengthSq();
    if (need <= 0) continue;
    away.set(p.x - 0.084 * side, 0, p.z + 0.076);
    if (away.lengthSq() < 1e-6) away.set(-side, 0, 1);
    away.normalize();
    const dot = p.dot(away);
    body.position.addScaledVector(
      away,
      weight * (Math.sqrt(dot * dot + need) - dot),
    );
  }
}
export function athlete(
  scene,
  cpu,
  look = cpu ? 1 : 0,
  tint = 0,
  partner = false,
  custom = null,
) {
  const root = group(scene),
    body = group(root, 0, 0.824, 0);
  const { skin, hair, cut, number } = appearanceFor(cpu, look, partner, custom);
  const rival = cpu && !custom;
  const {
    color: shirt,
    trim,
    accent,
  } = rival
    ? {
        color: rivals[look].color,
        trim: [0x90ffe1, 0xffae39, 0xffb0cf][look],
        accent: cream,
      }
    : kits[look];
  root.rotation.y = cpu ? pi : 0;
  const setNumber = uniform(body, skin, shirt, trim, accent, rival, number);
  const { head, hairTail, eyes } = makeHead(
    body,
    skin,
    hair,
    shirt,
    accent,
    rival,
    cut,
  );
  const legs = [-1, 1].map((s) => makeLeg(root, s, skin, shirt, trim, accent));
  const arms = [-1, 1].map((s) => makeArm(body, s, skin, shirt, trim));
  const paddle = bat(arms[1].elbow, tint || accent, tint || trim);
  const shadow = softShadow(root, 1.09, 0.62, 0.45);
  paddle.name = "paddle";
  body.name = "torso";
  for (const { s, shoe } of legs)
    shoe.name = s < 0 ? "left shoe" : "right shoe";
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
    // Tie the stride to travelled distance. Pausing a replay or skipping
    // backwards cannot leave the feet on a later frame of the run cycle.
    const run = smoothstep(speed, 0, 4.25);
    const phase = data.stride * 3.73;
    const {
      f,
      follow,
      strike,
      bx,
      bz,
      y,
      side,
      slam,
      low,
      lunge,
      takeoff,
      tx,
      ty,
      tz,
    } = strokePose(data);
    const spin = ["spin", "slice", "top"].includes(data.type) ? follow : 0,
      drop = data.type === "drop" || data.type === "dink" ? follow : 0;
    const toX = (ball.x - data.pos.x) * data.side,
      toZ = (ball.z - data.pos.z) * data.side;
    const near = incoming
      ? (1 - smoothstep(Math.abs(toZ + 0.44), 0.48, 2.34)) *
        (1 - smoothstep(Math.abs(toX), 1.12, 2.1))
      : 0;
    const back = toX < -0.07 && incoming;
    const split = near * (1 - f) * smoothstep(-toZ, 0.12, 0.62);
    const scoopReady = split * (1 - smoothstep(ball.y, 0.47, 1.16));
    const prep = (1 - f) * Math.max(near * 0.84, charge);
    const high =
      prep * (stroke === "smash" || (near > 0.24 && ball.y > 1.54) ? 1 : 0);
    const cheer = Math.sin(Math.PI * (data.celebrate || 0));
    const jump = cheer * 0.12 + 0.235 * takeoff;
    const squat =
      0.047 * charge +
      0.04 * run +
      0.213 * low +
      (0.159 * lunge + 0.025 * near) * (1 - takeoff) +
      0.121 * scoopReady;
    const bob =
      0.012 * Math.sin(t * 2.7) + run * 0.036 * Math.abs(Math.sin(phase));
    root.position.copy(data.pos);
    shadow.material.opacity = 0.45 - jump * 0.9;
    body.position.set(
      bx * (0.226 * strike + 0.205 * lunge) + clamp(toX, -1, 1) * near * 0.135,
      0.793 + bob + jump - squat,
      bz * (0.22 * strike + 0.159 * lunge) - 0.077 * near - 0.082 * scoopReady,
    );
    body.rotation.order = "YXZ";
    body.rotation.x =
      -0.103 -
      0.16 * prep -
      0.087 * run -
      0.61 * low -
      0.19 * scoopReady -
      0.18 * slam * follow +
      clamp(bz * 0.23, -0.22, 0.127) * strike +
      0.119 * takeoff;
    body.rotation.z =
      -clamp(bx * 0.41, -0.5, 0.5) * strike -
      clamp(vel.x * 0.03, -0.14, 0.14) * data.side;
    body.rotation.y =
      (back ? 0.81 : -0.41) * prep +
      follow * (0.59 + 0.31 * spin) * side +
      (side < 0 ? 1.1 : 0.14) * strike -
      0.28 * clamp(bz, -1, 1) * strike;
    if (strike) clearBlade(body, tx, ty, tz, side, strike);
    // A brief blink between exchanges, with distinct timing per athlete.
    const blink = (t + (cpu ? 1.58 : 0) + (partner ? 0.77 : 0)) % 4.47;
    eyes.scale.y =
      1 -
      (incoming || strike > 0
        ? 0
        : 0.96 * Math.max(0, 1 - Math.abs(blink - 3.22) / 0.074));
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
      const stride = s * Math.sin(phase) * run * (1 - 0.68 * lunge),
        up = Math.max(0, s * Math.cos(phase)) * run * (1 - 0.73 * lunge);
      const vx = (vel.x * data.side) / Math.max(speed, 0.1),
        vz = (vel.z * data.side) / Math.max(speed, 0.1);
      const widen = 0.073 + 0.047 * charge + 0.044 * low + 0.058 * near;
      const plant = vec(
        s * (0.137 + widen) +
          vx * stride * 0.142 +
          strike * bx * (side === s ? 0.44 : 0.113),
        0.088 + up * 0.175 + jump,
        stride * vz * 0.273 +
          0.046 * s +
          strike * bz * (side === s ? 0.51 : 0.135),
      );
      leg.position.copy(body.position).add(vec(s * 0.123, -0.061, 0));
      // Constrain the trailing foot in the ground plane. A saturated
      // leg joint otherwise lifts the whole shoe above the court.
      const d = plant.clone().sub(leg.position);
      const horizontal = Math.hypot(d.x, d.z);
      const span = Math.sqrt(Math.max(0, 0.684 ** 2 - d.y ** 2));
      if (horizontal > span) {
        plant.x = leg.position.x + (d.x * span) / horizontal;
        plant.z = leg.position.z + (d.z * span) / horizontal;
      }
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
      const local = vec(tx, ty, tz).sub(body.position).applyQuaternion(inv);
      const scoop = 1 - smoothstep(ty, 0.2, 0.39);
      const preferred = vec(
        side * (1 - 0.67 * slam - 0.95 * scoop),
        clamp((y - 1.07) * 0.89, -0.81, 1.24) - 1.57 * scoop,
        0,
      ).applyQuaternion(inv);
      const normal = vec(
        data.faceX,
        Math.max(data.faceY, -0.69 + 0.35 * scoop),
        1,
      )
        .normalize()
        .applyQuaternion(inv);
      setGrip(
        arms,
        paddle,
        local,
        normal,
        preferred,
        side,
        strike,
        vec(0, 1, 0).applyQuaternion(inv),
        ty,
      );
    } else if (split > 0.02) {
      // Load for the incoming shot before the physics step that returns it.
      // The racket comes across early on the backhand and stays above the
      // floor when waiting for a low bounce.
      const inv = body.quaternion.clone().invert(),
        s = back ? -1 : 1;
      const targetY = clamp(ball.y + 0.11, 0.37, 1.92);
      const target = vec(
        clamp(toX + s * 0.14, -1.05, 1.05),
        targetY,
        -0.43 - 0.14 * high,
      )
        .sub(body.position)
        .applyQuaternion(inv);
      const preferred = vec(s * 0.87, targetY - 1.15, 0).applyQuaternion(inv);
      const normal = vec(0.13 * s, -0.23, 1)
        .normalize()
        .applyQuaternion(inv);
      setGrip(
        arms,
        paddle,
        target,
        normal,
        preferred,
        s,
        split * 0.76,
        vec(0, 1, 0).applyQuaternion(inv),
        targetY,
      );
    }
  };
  animate.root = root;
  animate.setNumber = setNumber;
  animate.dispose = () => {
    root.removeFromParent();
    root.traverse((o) => {
      if (!o.isMesh) return;
      // Athlete geometries are private. Only batched and textured
      // materials are owned by this rig; shape() colours are shared.
      o.geometry.dispose();
      if (o.material.map || o.material.vertexColors) {
        o.material.map?.dispose();
        o.material.dispose();
      }
    });
  };
  return animate;
}
