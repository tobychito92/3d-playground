import * as T from "three";
import { box, orb, rod, group, texture, pi, ink } from "./art.js";
import { lit, halos, ridge } from "./venue-art.js";

// Generate vertical broken threads that wrap across the top and bottom of
// the texture. The mesh bends out at the lip and widens as the water falls.
function cascade(root, animated, random, x, z, width, height, speed) {
  const tex = texture(384, 512, (c, w, h) => {
    c.fillStyle = "#48b4c2";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 430; i++) {
      const u = random() * w,
        v = random() * h,
        len = 18 + random() * 245,
        d = 1 + random() * 9;
      const color = i % 3 ? "#dcffff" : "#0e90c4";
      for (const y of [v, v - h]) {
        const fade = c.createLinearGradient(u, y, u, y + len);
        fade.addColorStop(0, color + "00");
        fade.addColorStop(0.6, color + "95");
        fade.addColorStop(1, color + "00");
        c.fillStyle = fade;
        c.fillRect(u, y, d, len);
      }
    }
  });
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  const geo = new T.PlaneGeometry(width, height, 38, 25),
    p = geo.attributes.position,
    uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const v = 1 - uv.getY(i),
      u = uv.getX(i);
    const noise = 0.056 * Math.sin(u * 39) + 0.067 * Math.sin(u * 21);
    p.setXYZ(
      i,
      (u - 0.5) * width * (0.94 + 0.2 * v * v) + noise * v,
      height * (1 - v * v) + noise - 0.62,
      1.51 * v + noise * (0.52 + v),
    );
    uv.setY(i, 1 - v * 1.16 + Math.sin(u * 22) * 0.039);
  }
  geo.computeVertexNormals();
  const water = new T.Mesh(
    geo,
    new T.MeshBasicMaterial({ map: tex, side: T.DoubleSide }),
  );
  root.add(water);
  water.position.set(x, 0, z);
  animated.push((t, theme) => {
    tex.offset.y = (t * speed) % 1;
    water.material.color.setHex([0xf6ffff, 0xffebdf, 0x708ecc][theme]);
  });
  const n = 119,
    foam = new T.BufferGeometry(),
    pos = new Float32Array(n * 3);
  const mist = texture(52, 52, (c) => {
    const g = c.createRadialGradient(26, 26, 0.6, 26, 26, 26);
    g.addColorStop(0, "#fafffffa");
    g.addColorStop(0.41, "#edffff97");
    g.addColorStop(1, "#edffff00");
    c.fillStyle = g;
    c.fillRect(0, 0, 52, 52);
  });
  foam.setAttribute("position", new T.BufferAttribute(pos, 3));
  const spray = new T.Points(
    foam,
    new T.PointsMaterial({
      color: 0xb8e9ff,
      map: mist,
      transparent: true,
      size: 1.09,
      depthWrite: false,
      opacity: 0.68,
    }),
  );
  spray.frustumCulled = false;
  spray.position.set(x, -0.68, z + 1.63);
  root.add(spray);
  const seeds = Array.from({ length: n }, () => [
    (random() - 0.5) * width * 1.16,
    random() * 0.82,
    random() * 0.83,
    random(),
  ]);
  animated.push((t, theme, m, lite) => {
    const end = lite ? 34 : n;
    foam.setDrawRange(0, end);
    for (let i = 0; i < end; i++) {
      const [u, y, b, a] = seeds[i];
      const v = (a + t * (0.59 + y)) % 1;
      pos[3 * i] = u + (b - 0.45) * v;
      pos[3 * i + 1] = v * (1 - v) * y * 4.7;
      pos[3 * i + 2] = v * (0.32 + b);
    }
    foam.attributes.position.needsUpdate = true;
    spray.material.opacity = theme === 2 ? 0.3 : 0.61;
  });
}
function lodge(g, lit, points, x, z) {
  const eaves = 0x5c3a32;
  box(g, 0x804329, x, 0.24, z, 3.14, 0.33, 2.1);
  for (const s of [-1, 1])
    for (const d of [-1, 1]) {
      rod(
        g,
        eaves,
        [x + s * 1.35, -1, z + d * 0.89],
        [x + s * 1.35, 2.19, z + d * 0.89],
        0.083,
        0.086,
        7,
      );
    }
  box(g, 0xce8843, x, 1.04, z, 2.49, 1.68, 1.58);
  box(lit, 0xffdd87, x, 1.25, z + 0.8, 2.13, 1.01, 0.034);
  for (let j = -3; j <= 3; j++)
    box(g, eaves, x + j * 0.33, 1.25, z + 0.85, 0.043, 1.12, 0.033);
  for (const s of [-1, 1]) {
    box(g, eaves, x + s * 0.98, 2.39, z, 2.53, 0.19, 2.76).rotation.z =
      -s * 0.605;
    for (let i = 0; i < 7; i++)
      box(
        g,
        i % 2 ? 0xc5823a : 0xb56832,
        x + s * (0.112 + 0.305 * i),
        3.12 - 0.207 * i,
        z,
        0.432,
        0.123,
        2.88,
      ).rotation.z = -s * 0.53;
    orb(lit, 0xffac47, x + s * 1.61, 1.47, z + 1.25, 0.11, 0.18, 0.11, 8);
    rod(
      g,
      ink,
      [x + s * 1.61, 1.52, z + 1.25],
      [x + s * 1.61, 2.1, z + 1.25],
      0.015,
      0.015,
      5,
    );
    points.push([x + s * 1.61, 1.49, z + 1.41]);
  }
}
export function resort({ root, g, random, animated }) {
  const lamps = group(root),
    points = [];
  ridge(g, random, -54, 2.7, 8.2, 0x446973);
  ridge(g, random, -45, 1.1, 7, 0x26665e);
  for (let j = 0; j < 2; j++)
    for (let i = -17; i <= 17; i++) {
      const x = i * 1.39 + random() * 0.36,
        z = -24 + j * 3.65 + random() * 0.82;
      const height = j
        ? 2.81 + 1.02 * random() + 2.4 * Math.cos(x * 0.43 + 1.7)
        : 3.2 + random() * 2 + 2.7 * Math.cos(x * 0.39 + 1.7);
      const h = j && x > -7.5 && x < -1.08 ? 4.37 : Math.max(height, 0.49);
      const sides = j ? 7 : 6;
      const top = [x, h, z],
        base = [x - 0.52, -1, z + 0.36];
      rod(
        g,
        [0x465652, 0x42716b, 0x50686b, 0x57816d][Math.floor(random() * 4)],
        base,
        top,
        2.52,
        1.91,
        sides,
      );
      rod(g, 0x21674c, [x, h - 0.57, z], [x, h + 0.12, z], 1.93, 2.02, sides);
      for (let k = 0; k < 4; k++) {
        const a = (pi / 2) * k + 0.22;
        orb(
          g,
          [0x1a6346, 0x48864a, 0x247844, 0x689a36][k],
          x + Math.sin(a) * 1.29,
          h + 0.18 + random() * 0.41,
          z + 1.46 * Math.cos(a),
          1.14,
          0.56 + random() * 0.39,
          1.39,
          7,
        );
      }
    }
  cascade(root, animated, random, -4.52, -16.28, 4.12, 5.42, 0.78);
  cascade(root, animated, random, -1.63, -15.91, 1.14, 4.82, 0.9);
  for (let j = 0; j < 81; j++) {
    const x = j % 2 === 0 ? -6.53 - random() * 4.3 : -0.92 + random() * 1.95;
    const y = random() * (x < -4 ? 5.12 : 3.88),
      z = -15.77 + random() * 0.79;
    orb(g, j % 4 ? 0x356e49 : 0x194741, x, y, z, 0.68, 0.42, 0.7, 7);
    if (j % 3 === 0)
      for (let k = 0; k < 4; k++)
        orb(
          g,
          k % 2 ? 0x5faf39 : 0x439038,
          x + 0.13 * Math.sin(k),
          y + 0.31,
          z + 0.45,
          0.114,
          0.49,
          0.084,
          6,
        ).rotation.z = (k - 1.5) * 0.67;
  }
  for (let i = 0; i < 4; i++)
    lodge(g, lamps, points, 4.42 + i * 4.18, -14.57 - i * 0.41);
  for (let i = 0; i < 14; i++) {
    const x = 2.2 + i * 1.31;
    box(g, 0xab773c, x, 0.33, -13.08, 1.319, 0.208, 1.34);
    rod(g, 0x724738, [x, -0.78, -12.48], [x, 1.22, -12.48], 0.058, 0.06, 6);
    box(g, 0xb45d31, x + 0.65, 1.1, -12.48, 1.32, 0.075, 0.057);
  }
  lit(lamps);
  const glow = halos(root, points, 0xffb15c, 2.02);
  animated.push((t, theme) => {
    glow.visible = theme !== 0;
  });
}
