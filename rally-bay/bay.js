import { court as measurements } from "./boundaries.mjs";
import { scenery } from "./venues.js";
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
import { seascape } from "./coast.js";
import { netHeight } from "./physics.mjs";
let seed = 713;
function rng() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
function palm(g, x, z, h, lean) {
  const trunk = group(g, x, 0, z);
  for (let i = 0; i < 10; i++) {
    let a = i / 10,
      b = (i + 1) / 10;
    rod(
      trunk,
      i % 2 ? 0x874738 : 0x9b5842,
      [lean * a * a, h * a, 0],
      [lean * b * b, h * b, 0],
      0.17 - a * 0.078,
      0.15 - a * 0.08,
      8,
    );
  }
  let crown = group(trunk, lean, h, 0);
  for (let j = 0; j < 13; j++) {
    let branch = group(crown);
    branch.rotation.y = j * 2.4;
    let l = 1.94 + rng() * 0.87,
      up = 0.19 + j * 0.118;
    const y = (t) => l * (up * t - 1.02 * t * t);
    let green = [0x006254, 0x108d54, 0x64b83d, 0x078463][j % 4];
    let verts = [];
    for (let k = 0; k < 21; k++) {
      let t = k / 21,
        u = (k + 1) / 21,
        w = Math.sin(pi * t) ** 0.64 * 0.46;
      for (let s of [-1, 1]) {
        let tip = Math.min(1.03, t + (w * 0.54) / l);
        verts.push(
          t * l,
          y(t),
          0,
          u * l,
          y(u),
          0,
          tip * l,
          y(tip) - w * 0.52,
          s * w,
        );
        verts.push(
          t * l,
          y(t),
          0,
          u * l,
          y(u),
          0,
          (t + 0.032) * l,
          y(t + 0.032) - 0.055,
          s * w * 0.82,
        );
      }
    }
    let geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
    geo.computeVertexNormals();
    shape(branch, green, geo, 0, 0, 0);
  }
  for (let i = -1; i <= 1; i++)
    orb(crown, 0x965325, i * 0.14, -0.22, 0.12, 0.13, 0.19, 0.13, 8);
}
function umbrella(g, x, z, c) {
  rod(g, cream, [x, 0, z], [x, 2.45, z], 0.035);
  for (let i = 0; i < 12; i++)
    shape(
      g,
      i % 2 ? cream : c,
      new T.ConeGeometry(1.32, 0.54, 1, 1, true, (i * pi) / 6, pi / 6),
      x,
      2.12,
      z,
    );
  for (let i = 0; i < 12; i++) {
    let a = (i * pi) / 6,
      b = ((i + 1) * pi) / 6;
    const ax = x + 1.32 * Math.sin(a),
      az = z + 1.32 * Math.cos(a);
    rod(g, cream, [x, 2.38, z], [ax, 1.85, az], 0.013, 0.013, 5);
    const fringe = box(
      g,
      i % 2 ? cream : c,
      (ax + x + 1.32 * Math.sin(b)) / 2,
      1.785,
      (az + z + 1.32 * Math.cos(b)) / 2,
      0.687,
      0.138,
      0.032,
    );
    fringe.rotation.y = (a + b) * 0.5;
  }
  orb(g, c, x, 2.41, z, 0.07);
  for (let s of [-1, 1]) {
    box(g, cream, x + s * 0.69, 0.32, z + 0.48, 0.67, 0.12, 1.42, 0.04);
    box(g, c, x + s * 0.69, 0.55, z - 0.22, 0.61, 0.08, 0.8).rotation.x = 0.68;
    for (let j = -2; j <= 2; j++)
      box(
        g,
        cream,
        x + s * 0.69 + j * 0.124,
        0.587,
        z - 0.202,
        0.056,
        0.06,
        0.8,
      ).rotation.x = 0.68;
    box(
      g,
      cream,
      x + s * 0.69,
      0.775,
      z - 0.377,
      0.52,
      0.106,
      0.19,
      0.037,
    ).rotation.x = 0.68;
    for (let d of [-1, 1])
      box(
        g,
        0x935533,
        x + s * 0.69,
        0.13,
        z + 0.49 + d * 0.5,
        0.59,
        0.26,
        0.08,
      );
  }
}
function planters(props, s) {
  for (let i = 0; i < 4; i++) {
    const x = s * 5.99,
      z = -7.6 + i * 4.6;
    box(props, 0xffe3b6, x, 0.25, z, 0.73, 0.5, 2.84, 0.04);
    box(props, 0xc27340, x, 0.423, z, 0.76, 0.055, 2.87);
    for (let j = 0; j < 14; j++) {
      let a = x + rng() * 0.49 - 0.245,
        b = z + rng() * 2.52 - 1.26;
      const h = 0.18 + rng() * 0.24;
      orb(
        props,
        [0x026857, 0x399746, 0x116d40][j % 3],
        a,
        0.53,
        b,
        0.268,
        h,
        0.238,
        6,
      );
      for (let k = 0; k < 3; k++) {
        const leaf = orb(
          props,
          k % 2 ? 0x51a842 : 0x157440,
          a + rng() * 0.25 - 0.12,
          0.56 + h * 0.5,
          b + rng() * 0.24,
          0.063,
          0.18,
          0.062,
          5,
        );
        leaf.rotation.z = rng() * 2 - 1;
        leaf.rotation.x = rng() * 2 - 1;
      }
      const c = [0xff2459, 0xff6f9a, 0xff6015, 0xff8b1f][i];
      for (let k = 0; k < 3; k++)
        orb(
          props,
          c,
          a + 0.093 * Math.sin(k * 2.1),
          0.47 + h + rng() * 0.099,
          b + 0.082 * Math.cos(k * 2.1),
          0.069,
          0.056,
          0.071,
          5,
        );
    }
  }
}
function bench(g, s, z) {
  const x = s * 4.93;
  for (let j = -2; j <= 2; j++)
    box(g, 0xbd6835, x + j * 0.103, 0.45, z, 0.093, 0.06, 2.05, 0.008);
  for (let j = 0; j < 3; j++)
    box(g, 0xd78b45, x + 0.23 * s, 0.608 + j * 0.107, z, 0.057, 0.09, 2.05);
  for (let k of [-1, 1]) {
    box(g, ink, x, 0.24, z + k * 0.81, 0.46, 0.48, 0.062);
    box(g, ink, x + s * 0.24, 0.63, z + k * 0.81, 0.05, 0.44, 0.062);
  }
  box(g, cream, x, 0.52, z - 0.51, 0.39, 0.09, 0.48, 0.035);
  for (let k of [-1, 1]) {
    const a = x - 0.04,
      b = z + 0.57 + k * 0.107;
    rod(g, k === 1 ? 0xff7822 : 0x04bfd6, [a, 0.48, b], [a, 0.744, b], 0.059);
    rod(g, cream, [a, 0.736, b], [a, 0.798, b], 0.06, 0.027);
  }
  const rack = group(g, x, 0.014, z - 1.42);
  box(rack, ink, 0, 0.22, 0, 0.45, 0.44, 0.41, 0.042);
  box(rack, cream, 0, 0.39, 0, 0.46, 0.056, 0.429, 0.02);
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++)
      orb(
        rack,
        lime,
        (i - 1) * 0.132,
        0.44 + rng() * 0.054,
        (j - 1) * 0.123,
        0.066,
        0.066,
        0.066,
        8,
      );
}
function lights(scene, props) {
  const bulbs = group(scene);
  for (let s of [-1, 1]) {
    for (let z = -9; z <= 9; z += 6) {
      rod(props, ink, [s * 5.46, 0, z], [s * 5.46, 3.27, z], 0.035, 0.029);
      rod(props, 0xf5c471, [s * 5.46, 3.05, z], [s * 5.46, 3.26, z], 0.033);
      if (z === 9) break;
      const pt = (i) => [
        s * 5.46,
        3.21 - 0.4 * Math.sin((i * pi) / 12),
        z + i * 0.5,
      ];
      for (let j = 0; j < 12; j++) {
        const [x, y, a] = pt(j);
        rod(props, ink, pt(j), pt(j + 1), 0.011, 0.011, 5);
        rod(props, ink, [x, y, a], [x, y - 0.077, a], 0.027, 0.027, 6);
        orb(bulbs, cream, x, y - 0.136, a, 0.064, 0.078, 0.064, 8);
      }
    }
  }
  const lamp = batch(bulbs, false);
  lamp.material = new T.MeshBasicMaterial();
  const glow = texture(64, 64, (c) => {
    let grad = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    for (let [t, v] of [
      [0, 1],
      [0.14, 0.66],
      [0.33, 0.25],
      [0.65, 0.067],
      [1, 0],
    ])
      grad.addColorStop(t, "rgba(255,176,73," + v + ")");
    c.fillStyle = grad;
    c.fillRect(0, 0, 64, 64);
  });
  const pts = [];
  for (let s of [-1, 1])
    for (let j = 0; j < 36; j++)
      pts.push(
        s * 5.46,
        3.074 - 0.4 * Math.sin(((j % 12) * pi) / 12),
        -9 + j * 0.5,
      );
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
  const halos = new T.Points(
    geo,
    new T.PointsMaterial({
      map: glow,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      size: 1.33,
    }),
  );
  scene.add(halos);
  return (theme) => {
    lamp.material.color.setHex([0xfffbda, 0xffe699, 0xfff0ab][theme]);
    halos.visible = theme !== 0;
  };
}
function deck(scene) {
  const props = group(scene),
    beach = group(scene),
    strand = group(scene),
    flowers = group(scene),
    bushes = group(scene);
  box(props, 0xe8a05f, 0, -0.153, 0, 19.9, 0.246, 22);
  for (let i = -36; i <= 36; i++)
    box(props, 0xb87347, 0, -0.028, i * 0.3, 19.91, 0.005, 0.014);
  for (let s of [-1, 1]) {
    for (let [z, h, lean, x] of [
      [-10.26, 5.23, -0.41, 6.49],
      [-8.74, 6.31, -0.87, 9.21],
      [-2.11, 5.92, -0.77, 8.53],
      [4.25, 5.68, -0.85, 8.69],
    ])
      palm(beach, s * x, z, h, s * lean);
    for (let z of [-6, 0.5, 7.36])
      umbrella(beach, s * 7.77, z, s === 1 ? 0xff5e24 : 0x00b8c3);
    planters(flowers, s);
    for (let j = 0; j < 4; j++) {
      const z = -7.6 + j * 4.6,
        x = s * 5.99;
      box(bushes, 0xffe3b6, x, 0.25, z, 0.73, 0.5, 2.84);
      for (let n = -2; n <= 2; n++) {
        orb(bushes, 0x158058, x, 0.56, z + n * 0.52, 0.36, 0.31, 0.42, 6);
        orb(
          bushes,
          [0xff2459, 0xff6f9a, 0xff6015, 0xff8b1f][j],
          x - s * 0.14,
          0.8,
          z + n * 0.52,
          0.1,
          0.088,
          0.1,
          5,
        );
      }
    }
    for (let z = -9; z <= 9; z += 2)
      box(props, ink, s * 5.46, 0.49, z, 0.065, 0.98, 0.065);
    for (let y of [0.21, 0.58, 0.94])
      box(props, y > 0.9 ? 0xffc881 : ink, s * 5.46, y, 0, 0.06, 0.048, 18);
    for (let z of [-7, -1.35, 5.02]) {
      box(props, ink, s * 5.38, 0.49, z, 0.07, 0.85, 2.97, 0.02);
      for (let k of [-1, 1])
        box(
          props,
          0xc8ec4c,
          s * 5.338,
          0.49,
          z + k * 1.38,
          0.009,
          0.815,
          0.033,
        );
    }
    bench(props, s, 1.56);
    box(
      props,
      ink,
      measurements.post * s,
      measurements.postHeight / 2,
      0,
      measurements.postHalf * 2,
      measurements.postHeight,
      measurements.postHalf * 2,
      0.022,
    );
    box(props, lime, measurements.post * s, 0.943, 0, 0.127, 0.07, 0.127);
    box(
      props,
      ink,
      measurements.post * s,
      0.067,
      0,
      measurements.baseHalf * 2,
      0.11,
      measurements.baseDepth * 2,
      0.039,
    );
    for (const z of [-0.18, 0.18])
      orb(
        props,
        0x3b5367,
        measurements.post * s,
        0.071,
        z,
        0.074,
        0.071,
        0.071,
        8,
      );
  }
  for (let j = -6; j <= 6; j++)
    box(props, 0x194659, j * 1.62, 0.303, -10.66, 0.052, 0.65, 0.053);
  for (let y of [0.29, 0.62])
    box(props, y < 0.4 ? ink : 0xffc484, 0, y, -10.66, 19.5, 0.035, 0.045);
  const wires = group(strand),
    lighting = lights(strand, wires);
  const cable = batch(wires);
  cable.userData.environmentShadow = true;
  const set = batch(props),
    sand = batch(beach),
    petals = batch(flowers, false),
    leaves = batch(bushes, false);
  set.userData.environmentShadow = sand.userData.environmentShadow = true;
  const brand = texture(768, 168, (c, w, h) => {
    c.fillStyle = "#edff61";
    c.font = "italic 1000 104px Arial";
    c.textAlign = "center";
    c.fillText("RALLY BAY", w / 2, 118);
  });
  const ball = texture(768, 168, (c, w, h) => {
    c.fillStyle = "#edff61";
    for (let j = -1; j <= 1; j++) {
      const u = 384 + j * 181;
      c.beginPath();
      c.arc(u, 84, 58, 0, pi * 2);
      c.fill();
      c.globalCompositeOperation = "destination-out";
      for (let i = -1; i < 6; i++) {
        const a = (i * pi) / 3 + 0.35;
        c.beginPath();
        c.arc(
          u + (i < 0 ? 0 : Math.cos(a) * 35),
          84 + (i < 0 ? 0 : Math.sin(a) * 35),
          10,
          0,
          pi * 2,
        );
        c.fill();
      }
      c.globalCompositeOperation = "source-over";
    }
  });
  for (let s of [-1, 1])
    for (let z of [-7, -1.35, 5.02])
      label(
        scene,
        z < 0 && z > -5 ? ball : brand,
        s * 5.33,
        0.49,
        z,
        2.55,
        0.574,
      ).rotation.y = (-s * pi) / 2;
  return (theme, lightweight, venue) => {
    sand.visible = venue === 0 || venue === 4;
    strand.visible = venue === 0 || venue === 4;
    petals.visible = !lightweight;
    leaves.visible = lightweight;
    lighting(theme);
    set.material.color.setHex([0xffffff, 0xffd2c8, 0x91a9d8][theme]);
    sand.material.color.copy(set.material.color);
    petals.material.color.copy(set.material.color);
    leaves.material.color.copy(set.material.color);
  };
}
// One mask for all venues. The channels store the apron, service boxes
// and non-volley zone. Their shared part is the untinted line paint.
const surfaces = [
  [0x098a86, 0x21549e, 0x148fba],
  [0x12688c, 0x244c9b, 0x0983ad],
  [0x984869, 0x493779, 0x9c567c],
  [0x2e245d, 0x383297, 0x6551be],
  [0x078560, 0x196381, 0x169f94],
];
function court(scene) {
  const surface = texture(1536, 2880, (c, w, h) => {
    const gradient = c.createLinearGradient(0, 0, w, h);
    gradient.addColorStop(0, "#ee0000");
    gradient.addColorStop(1, "#bc0000");
    c.fillStyle = gradient;
    c.fillRect(0, 0, w, h);
    c.save();
    c.translate(w / 2, h / 2);
    c.scale(144, 144);
    for (let s of [-1, 1]) {
      c.save();
      c.translate(s * 4.15, 0);
      c.rotate((s * pi) / 2);
      c.font = "italic 1000 .52px Arial";
      c.textAlign = "center";
      c.fillStyle = "#ffffff4a";
      c.fillText("RALLY BAY", 0, 0.18);
      for (let i = -10; i < 10; i++) {
        c.beginPath();
        c.moveTo(i, 0.8);
        c.lineTo(i + 0.42, 0.8);
        c.lineTo(i + 1.95, 1.21);
        c.lineTo(i + 1.5, 1.21);
        c.fillStyle = "#ffffff22";
        c.fill();
      }
      c.restore();
    }
    c.fillStyle = "#00d900";
    const { half: a, line: b, kitchen: k, stripe: wLine } = measurements;
    c.fillRect(-a, -b, 2 * a, 2 * b);
    c.fillStyle = "#0000d9";
    c.fillRect(-a, -k, 2 * a, 2 * k);
    c.fillStyle = "#ffffff";
    for (const sign of [-1, 1]) {
      c.fillRect(sign * a, -b, -sign * wLine, 2 * b);
      c.fillRect(-a, sign * b, 2 * a, -sign * wLine);
      c.fillRect(-a, sign * k, 2 * a, -sign * wLine);
      c.fillRect(-wLine / 2, sign * k, wLine, sign * (b - k));
    }
    c.restore();
    // Fully repeatable court grit, kept subtle enough to read the ball shadow.
    const img = c.getImageData(0, 0, w, h);
    for (let i = 0; i < img.data.length; i += 4) {
      const d = (rng() - 0.5) * 21;
      for (let j = 0; j < 3; j++) if (img.data[i + j]) img.data[i + j] += d;
    }
    c.putImageData(img, 0, 0);
  });
  surface.colorSpace = T.NoColorSpace;
  const floor = new T.Mesh(
    new T.PlaneGeometry(1536 / 144, 20),
    new T.MeshLambertMaterial({ map: surface }),
  );
  floor.rotation.x = -pi / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  const paint = { value: new T.Matrix3() };
  floor.material.onBeforeCompile = (shader) => {
    shader.uniforms.paint = paint;
    shader.fragmentShader =
      "uniform mat3 paint;\n" +
      shader.fragmentShader.replace(
        "#include <map_fragment>",
        `
      vec3 zones=texture2D(map,vMapUv).rgb;
      float line=min(zones.r,min(zones.g,zones.b));
      diffuseColor.rgb*=paint*(zones-line)/0.85+vec3(line);
    `,
      );
  };
  return (venue, theme) => {
    surfaces[venue].forEach((v, i) =>
      new T.Color(v).toArray(paint.value.elements, i * 3),
    );
    // Only the physical light sources tint court lines, never the venue palette.
    floor.material.color.setScalar(theme === 2 ? 0.89 : 1);
  };
}
function net(scene) {
  const webbing = texture(2048, 256, (c, w, h) => {
    c.fillStyle = "#001330";
    for (let x = 0; x < w; x += 17) c.fillRect(x, 0, 3.1, h);
    for (let y = 0; y < h; y += 17) c.fillRect(0, y, w, 3.1);
    c.fillRect(0, h - 7, w, 7);
  });
  const fabric = new T.PlaneGeometry(6.68, 1, 48, 6);
  const tape = new T.PlaneGeometry(6.68, 1, 48, 1);
  const web = new T.Mesh(
    fabric,
    new T.MeshBasicMaterial({
      map: webbing,
      transparent: true,
      side: T.DoubleSide,
      depthWrite: false,
      opacity: 0.94,
    }),
  );
  const top = new T.Mesh(
    tape,
    new T.MeshLambertMaterial({ color: cream, side: T.DoubleSide }),
  );
  web.renderOrder = 1;
  top.castShadow = true;
  scene.add(web, top);
  let start = -10,
    offset = 0,
    sign = 1,
    moving = true;
  function update(t) {
    if (!moving) return;
    let u = t - start;
    for (let g of [fabric, tape]) {
      const p = g.attributes.position,
        uv = g.attributes.uv;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i),
          v = uv.getY(i);
        const ripple =
          sign *
          Math.exp(-u * 5 - Math.abs(x - offset) * 1.2) *
          Math.sin(u * 27 - Math.abs(x - offset) * 2) *
          0.17 *
          Math.cos((x * pi) / 6.68);
        p.setY(
          i,
          netHeight(x) -
            (g === tape ? 0.052 : netHeight(x) - 0.039) * (1 - v) -
            (g === tape ? 0 : 0.05),
        );
        p.setZ(
          i,
          ripple * (g === tape ? 0.32 : 0.32 + 0.65 * Math.sin(v * pi)),
        );
      }
      p.needsUpdate = true;
    }
    if (u > 1.15) moving = false;
  }
  update(0);
  return {
    update,
    bump(t, x, d) {
      start = t;
      offset = x;
      sign = d;
      moving = true;
    },
  };
}
export function bay(scene) {
  seed = 713;
  const sea = seascape(scene, rng);
  const floor = court(scene),
    web = net(scene),
    props = deck(scene);
  const sky = new T.HemisphereLight(),
    sun = new T.DirectionalLight(),
    edge = new T.DirectionalLight();
  edge.position.set(1, 3, -6);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -11.5,
    right: 11.5,
    top: 11.5,
    bottom: -11.5,
    near: 0.2,
    far: 44,
  });
  sun.shadow.mapSize.set(1536, 1536);
  sun.shadow.normalBias = 0.018;
  sun.shadow.bias = -0.0002;
  scene.add(sky, sun, edge);
  const setups = [
    [
      0xfffbf4,
      0xb3cbea,
      1.72,
      0xffe2bd,
      2.54,
      [-9, 13, 5],
      0xfffed7,
      0.59,
      0xdef9ff,
    ],
    [
      0xffbdc1,
      0x93a2ed,
      1.88,
      0xffc37d,
      2.82,
      [8, 6, -10],
      0xff9958,
      1.45,
      0xffceb2,
    ],
    [
      0x94b5ff,
      0x698ad6,
      1.53,
      0xe3f5ff,
      2.64,
      [-5, 14, 4],
      0x5efcff,
      1.58,
      0x243f78,
    ],
  ];
  const show = scenery(scene);
  let theme = -1,
    place = -1,
    lite = false;
  return {
    bump: web.bump,
    spectators: gallery(scene),
    update(t, id, cam, venue = 0, lightweight = false, match = null) {
      show(t, venue, id, match, lightweight);
      if (theme !== id || place !== venue || lite !== lightweight) {
        lite = lightweight;
        place = venue;
        theme = id;
        props(id, lightweight, venue);
        const [a, b, c, d, e, pos, f, h, air] = setups[id];
        sky.color.setHex(a);
        sky.groundColor.setHex(b);
        sky.intensity = c;
        sun.color.setHex(d);
        sun.intensity = e;
        sun.position.set(...pos);
        edge.color.setHex(f);
        edge.intensity = h;
        scene.fog = new T.FogExp2(air, id === 2 ? 0.016 : 0.011);
        floor(venue, id);
      }
      sea(t, id, cam, venue);
      web.update(t);
    },
  };
}
function gallery(scene) {
  const fans = [group(scene), group(scene)],
    base = group(scene);
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const x = sign * 5.03,
        z = -6.6 + i * 0.74,
        g = fans[i % 2],
        skin = [0xa95436, 0xffc189, 0xd98259][i % 3];
      box(base, ink, x, 0.34, z, 0.58, 0.66, 0.73);
      box(
        g,
        [0xff6339, 0x24d3b1, cream, 0x634dff][i % 4],
        x,
        1,
        z,
        0.36,
        0.58,
        0.42,
        0.08,
      );
      orb(g, skin, x, 1.46, z, 0.18, 0.22, 0.18);
      orb(g, ink, x + 0.04 * sign, 1.57, z, 0.19, 0.15, 0.19);
      for (const s of [-1, 1]) {
        rod(
          g,
          skin,
          [x, 1.16, z + s * 0.21],
          [x - sign * 0.26, 1.29 + 0.22 * (i % 2), z + s * 0.28],
          0.054,
        );
        rod(
          g,
          ink,
          [x, 0.76, z + s * 0.12],
          [x - sign * 0.37, 0.51, z + s * 0.12],
          0.088,
        );
      }
    }
  }
  // Officials at the ends of the net, outside the doubles sidelines.
  for (const s of [-1, 1]) {
    const x = 4.62 * s,
      z = 0.28,
      skin = s === 1 ? 0xcc8259 : 0xf2a677;
    for (const d of [-1, 1]) {
      rod(
        base,
        ink,
        [x, 0.9, z + d * 0.11],
        [x + 0.04 * s, 0.13, z + d * 0.16],
        0.087,
      );
      box(
        base,
        cream,
        x - s * 0.035,
        0.084,
        z + d * 0.16,
        0.32,
        0.13,
        0.15,
        0.04,
      );
      rod(
        base,
        skin,
        [x, 1.31, z + d * 0.218],
        [x - s * 0.32, s === 1 ? 1.48 : 1.08, z + d * 0.105],
        0.062,
      );
    }
    box(base, s === 1 ? ink : cream, x, 1.105, z, 0.31, 0.58, 0.43, 0.077);
    orb(base, skin, x, 1.57, z, 0.165, 0.211, 0.179);
    orb(base, ink, x, 1.695, z, 0.182, 0.122, 0.19);
    box(base, ink, x - s * 0.14, 1.68, z, 0.27, 0.04, 0.31);
    if (s === 1) {
      box(base, 0x162333, x - 0.267, 1.52, z, 0.24, 0.245, 0.33, 0.04);
      rod(base, ink, [x - 0.31, 1.52, z], [x - 0.64, 1.52, z], 0.118);
      rod(base, 0x3975bc, [x - 0.64, 1.52, z], [x - 0.65, 1.52, z], 0.09);
    } else {
      for (let j = -2; j <= 2; j++)
        box(base, ink, x + 0.158, 1.12, z + j * 0.073, 0.015, 0.45, 0.035);
      box(base, ink, x + 0.32, 1.09, z, 0.055, 0.25, 0.35);
    }
  }
  batch(base);
  fans.forEach((g) => batch(g));
  return (t, m) =>
    fans.forEach(
      (g, i) =>
        (g.position.y =
          (m.phase === "break" ? 0.13 : 0.018) *
          Math.sin(t * (m.phase === "break" ? 17 : 4) + i * 3)),
    );
}
