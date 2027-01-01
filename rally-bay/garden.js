import * as T from "three";
import { box, rod, orb, group, shape, texture, pi, cream } from "./art.js";
import { lit, halos, ridge } from "./venue-art.js";

const vermilion = 0xd54524,
  tile = 0x253648,
  brass = 0xffba49,
  bark = 0x653b40;

// A sweeping crossbeam with continuous edges, even on the outside of the bow.
function beam(g, x, y, z, w, h, d, color, bow) {
  const n = 24,
    pos = [],
    idx = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n - 0.5;
    for (const [dy, dz] of [
      [0, 1],
      [1, 1],
      [1, -1],
      [0, -1],
    ])
      pos.push(u * w, h * dy + bow * (u * 2) ** 4, dz * d * 0.5);
    const a = 4 * i;
    if (i)
      for (let j = 0; j < 4; j++) {
        const b = a + ((j + 1) % 4);
        idx.push(a + j - 4, a + j, b - 4, b - 4, a + j, b);
      }
  }
  idx.push(
    0,
    1,
    2,
    0,
    2,
    3,
    n * 4,
    n * 4 + 2,
    n * 4 + 1,
    n * 4,
    n * 4 + 3,
    n * 4 + 2,
  );
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  shape(g, color, geo, x, y, z);
}
function gate(g, lamps, light) {
  const z = -18.2;
  for (const sign of [-1, 1]) {
    const x = sign * 2.7;
    rod(g, vermilion, [x, -1, z], [x * 0.91, 4.7, z], 0.28, 0.21, 12);
    rod(g, tile, [x, -1, z], [x * 0.97, 0.76, z], 0.306, 0.319, 10);
    for (const v of [0.72, 3.15, 4.19])
      rod(
        g,
        brass,
        [x - sign * (v + 1) * 0.042, v, z],
        [x - sign * (v + 1) * 0.042, v + 0.085, z],
        0.288,
        0.288,
        10,
      );
    box(g, tile, x * 0.915, 4.39, z, 0.67, 0.19, 0.86);
    for (const off of [-0.83, 0.86]) {
      const a = x * 0.92 + off;
      rod(g, tile, [a, 3.4, z], [a, 2.74, z], 0.018);
      orb(lamps, 0xff7434, a, 2.62, z, 0.212, 0.307, 0.212, 12);
      light.push([a, 2.62, z + 0.18]);
      for (let j = -2; j <= 2; j++)
        rod(
          g,
          j % 2 ? vermilion : brass,
          [a, 2.62 + j * 0.13, z],
          [a, 2.64 + j * 0.13, z],
          Math.abs(j) === 2 ? 0.15 : 0.218,
        );
    }
  }
  box(g, vermilion, 0, 3.43, z, 7.55, 0.3, 0.44);
  box(g, vermilion, 0, 4.01, z, 0.48, 0.94, 0.34);
  box(g, brass, 0, 3.95, z + 0.21, 0.6, 0.84, 0.078);
  box(g, tile, 0, 3.95, z + 0.26, 0.51, 0.76, 0.052);
  for (let j = -1; j <= 1; j++)
    box(g, brass, 0, 3.95 + j * 0.19, z + 0.29, 0.103, 0.103, 0.02).rotation.z =
      pi / 4;
  beam(g, 0, 4.46, z, 8.26, 0.27, 0.74, vermilion, 0.44);
  beam(g, 0, 4.72, z, 8.47, 0.09, 0.82, brass, 0.47);
  beam(g, 0, 4.79, z, 8.9, 0.216, 0.91, tile, 0.57);
  const loop = (i) => [(i - 10) * 0.234, 2.59 + (i - 10) ** 2 * 0.005, z + 0.3];
  for (let i = 0; i < 20; i++) {
    rod(g, brass, loop(i), loop(i + 1), 0.033, 0.033, 6);
    if (i % 3 === 1) {
      const [x, y] = loop(i);
      for (let k = 0; k < 3; k++)
        box(
          g,
          cream,
          x + k * 0.037,
          y - 0.09 - 0.11 * k,
          z + 0.31,
          0.108,
          0.173,
          0.02,
        ).rotation.z = k % 2 ? -0.38 : 0.7;
    }
  }
}
function bridge(g) {
  for (let i = -15; i <= 15; i++) {
    const x = i * 0.7,
      y = 1 - (i / 15) ** 2 * 1.72,
      z = -24.4;
    const angle = -0.032 * i;
    box(g, vermillionDark, x, y - 0.35, z, 0.735, 0.5, 1.74).rotation.z = angle;
    box(g, bark, x, y - 0.096, z, 0.718, 0.084, 1.91).rotation.z = angle;
    for (const s of [-1, 1]) {
      box(g, vermilion, x, y + 0.23, z + s * 0.85, 0.084, 0.7, 0.072);
      for (const h of [0.1, 0.55])
        box(
          g,
          vermilion,
          x,
          y + h,
          z + s * 0.85,
          0.741,
          0.09,
          0.09,
        ).rotation.z = angle;
      if (i % 3 === 0)
        orb(g, brass, x, y + 0.66, z + s * 0.85, 0.08, 0.114, 0.08, 6);
    }
  }
}
const vermillionDark = 0x9c2427;
function shrine(g, lamps) {
  const x = 8.12,
    z = -33;
  for (let i = 0; i < 4; i++) {
    const y = 0.22 + i * 1.61,
      w = 6.2 - 0.7 * i;
    box(g, vermillionDark, x, y, z, w * 0.64, 2.6, 2.2);
    for (let k = -3; k <= 3; k++)
      box(
        lamps,
        0xffbc74,
        x + k * w * 0.08,
        y + 0.41,
        z + 1.121,
        w * 0.049,
        0.64,
        0.05,
      );
    beam(g, x, y + 0.93, z, w, 0.29, 2.95, tile, 0.68);
    beam(g, x, y + 1.24, z, w * 0.78, 0.32, 2.45, tile, 0.27);
    beam(g, x, y + 0.82, z, w, 0.12, 2.98, vermilion, 0.68);
  }
  rod(g, tile, [x, 6.51, z], [x, 7.77, z], 1.74, 0.23, 4);
  rod(g, brass, [x, 7.4, z], [x, 9, z], 0.067, 0.018);
  for (let i = 0; i < 6; i++)
    orb(
      g,
      brass,
      x,
      7.76 + i * 0.14,
      z,
      0.153 - i * 0.013,
      0.058,
      0.153 - i * 0.013,
      8,
    );
}
function sakura(g, root, random) {
  const sprays = [];
  for (const s of [-1, 1]) {
    for (let i = 0; i < 11; i++) {
      const x = s * (i < 8 ? 6.92 + i * 2.74 : 8.35 + random() * 0.5);
      const z = i < 8 ? -16 - random() * 6.4 : -9 + (i - 8) * 6;
      const h = i === 0 ? 3.9 : 3.75 + random() * 2.5;
      const base = i < 8 ? -1 : 0;
      const fork = [x + s * 0.38, base + h * 0.61, z];
      rod(g, bark, [x, base, z], fork, 0.285, 0.16, 8);
      if (i < 8) orb(g, 0x32586b, x, -0.53, z, 2.89, 0.82, 2.27, 8);
      for (let j = 0; j < 7; j++) {
        const a = j * 2.399,
          r = j === 0 ? 0.19 : 1.36 + random() * 0.66;
        const b = [
          x + s * 0.68 + r * Math.cos(a),
          h + base - (j > 0 ? random() * 1.46 : 0),
          z + r * Math.sin(a),
        ];
        rod(g, bark, fork, b, 0.104, 0.041, 6);
        orb(
          g,
          [0xfe98b2, 0xffbfd3, 0xec799b][j % 3],
          ...b,
          1.51,
          0.74,
          1.29,
          7,
        );
        for (let k = 0; k < 3; k++) {
          const m = a + k * 2.09;
          sprays.push([
            b[0] + 0.83 * Math.cos(m),
            b[1] + 0.26 + random() * 0.51,
            b[2] + 0.87 * Math.sin(m),
            random(),
          ]);
        }
      }
    }
  }
  // Cut out a cluster of individual petals once, then instance it across the crowns.
  const tex = texture(256, 192, (c, w, h) => {
    for (let j = 0; j < 680; j++) {
      const a = 2 * pi * random(),
        r = Math.sqrt(random());
      c.fillStyle = ["#ffccdc", "#fff1ec", "#ffafc5", "#ffdae4", "#ff9cb4"][
        Math.floor(random() * 5)
      ];
      c.beginPath();
      c.arc(
        0.5 * w + 0.446 * w * Math.cos(a) * r,
        0.5 * h + 0.432 * h * Math.sin(a) * r,
        2.4 + random() * 9,
        0,
        pi * 2,
      );
      c.fill();
    }
  });
  const crown = new T.InstancedMesh(
    new T.PlaneGeometry(2.23, 1.45),
    new T.MeshLambertMaterial({
      map: tex,
      alphaTest: 0.43,
      side: T.DoubleSide,
    }),
    sprays.length,
  );
  const temp = new T.Object3D();
  sprays.forEach(([x, y, z, f], i) => {
    temp.position.set(x, y, z);
    temp.rotation.set(-0.3, -0.63 + 1.26 * f, 0.64 * f - 0.32);
    temp.scale.setScalar(0.79 + 0.29 * f);
    temp.updateMatrix();
    crown.setMatrixAt(i, temp.matrix);
  });
  root.add(crown);
}
function petals(root, random, animated) {
  const map = texture(48, 48, (c) => {
    c.fillStyle = "#fff";
    c.beginPath();
    c.moveTo(9, 4);
    c.bezierCurveTo(26, 4, 47, 18, 36, 37);
    c.lineTo(30, 34);
    c.lineTo(30, 43);
    c.bezierCurveTo(14, 39, 8, 18, 9, 4);
    c.fill();
  });
  const n = 208,
    geo = new T.BufferGeometry(),
    pos = new Float32Array(n * 3);
  const seeds = Array.from({ length: n }, () => [
    random() * 25 - 12.5,
    random() * 6,
    -18 + random() * 18,
    0.45 + 0.37 * random(),
  ]);
  geo.setAttribute("position", new T.BufferAttribute(pos, 3));
  const mesh = new T.Points(
    geo,
    new T.PointsMaterial({
      map,
      color: 0xffc2db,
      alphaTest: 0.28,
      size: 0.125,
    }),
  );
  mesh.frustumCulled = false;
  root.add(mesh);
  animated.push((t, theme, m, lite) => {
    const end = lite ? 62 : n;
    geo.setDrawRange(0, end);
    for (let i = 0; i < end; i++) {
      const [x, y, z, k] = seeds[i],
        height = 5.7 - ((t * k + y) % 6);
      pos[3 * i] = x + Math.cos(t * 1.02 + i) * 0.37 - height * 0.26;
      pos[3 * i + 1] = height;
      pos[3 * i + 2] = z + 0.54 * Math.sin(t * 1.39 + i);
    }
    geo.attributes.position.needsUpdate = true;
  });
}
export function garden({ root, g, random, animated }) {
  const lamps = group(root),
    light = [];
  ridge(g, random, -59, 3, 9, 0x7286a6);
  ridge(g, random, -47, 2.4, 4.7, 0x436c76);
  ridge(g, random, -37, 1.9, 1.4, 0x23645e);
  bridge(g);
  shrine(g, lamps);
  gate(g, lamps, light);
  sakura(g, root, random);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const x = s * 6.73,
        z = -9.2 + i * 3.52;
      box(g, tile, x, 0.14, z, 0.69, 0.28, 0.69);
      rod(g, 0x64757e, [x, 0.27, z], [x, 1.09, z], 0.23, 0.146, 7);
      box(g, tile, x, 1.1, z, 0.61, 0.15, 0.61);
      box(lamps, 0xffd999, x, 1.41, z, 0.416, 0.5, 0.416);
      light.push([x, 1.4, z + 0.25]);
      for (let dx of [-1, 1])
        for (let dz of [-1, 1])
          box(
            g,
            tile,
            x + 0.218 * dx,
            1.41,
            z + 0.218 * dz,
            0.044,
            0.55,
            0.044,
          );
      rod(g, tile, [x, 1.66, z], [x, 1.95, z], 0.602, 0.14, 4).rotation.y =
        pi / 4;
      orb(g, tile, x, 2.0, z, 0.112, 0.172, 0.112, 8);
    }
  }
  lit(lamps);
  const glow = halos(root, light, 0xffad54, 2.95);
  animated.push((t, theme) => {
    glow.visible = theme !== 0;
  });
  petals(root, random, animated);
}
