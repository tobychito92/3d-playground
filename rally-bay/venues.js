import * as T from "three";
import {
  box,
  orb,
  rod,
  batch,
  group,
  ink,
  cream,
  lime,
  texture,
  label,
} from "./art.js";
function build(scene, id) {
  const root = group(scene),
    g = group(root),
    lights = group(root);
  const animated = [];
  let seed = 32;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const tower = (x, z, w, h, c) => box(g, c, x, h / 2 - 1, z, w, h, w * 0.77);
  if (id === 1) {
    // Victoria Harbour, waterfront towers and a green double-deck ferry.
    for (let i = -25; i <= 25; i++) {
      const x = i * 1.86,
        h = 2 + random() * 6 + ([5, -7].includes(i) ? 6 : 0),
        z = -39 - random() * 6;
      tower(x, z, 1.85, h, 0x17234a);
      const col = [0x4cd4ff, 0xffbe53, 0xff64a9, 0xb89cff][Math.abs(i) % 4];
      for (let k = 0; k < h - 0.7; k += 0.58)
        if (random() > 0.29)
          box(lights, col, x, k - 0.6, z + 0.73, 1.38, 0.102, 0.04);
      box(lights, col, x, h - 1, z, 1.86, 0.14, 1.44);
      if (i % 5 === 0)
        rod(
          lights,
          col,
          [x - 0.8, 0, z + 0.77],
          [x + 0.8, h - 1, z + 0.77],
          0.065,
        );

      if (i === -7 || i === 5)
        rod(g, cream, [x, h - 1, z], [x, h + 1.5, z], 0.08);
    }
    const led = batch(lights, false);
    led.material = new T.MeshBasicMaterial({ vertexColors: true, fog: false });
    const ferry = group(root);
    box(ferry, 0x167458, 0, 0, 0, 5, 0.66, 1.2, 0.18);
    for (let i = 0; i < 2; i++) {
      box(ferry, cream, 0, 0.36 + i * 0.55, 0, 4.9, 0.12, 1.28);
      for (let j = -6; j <= 6; j++)
        box(ferry, cream, j * 0.36, 0.6 + i * 0.55, 0, 0.07, 0.53, 1);
    }
    box(ferry, 0x217b68, 0, 1.46, 0, 4.67, 0.11, 1.28);
    batch(ferry, false);
    animated.push((t) =>
      ferry.position.set(
        14 * Math.sin(t * 0.096),
        -0.46 + 0.08 * Math.sin(t * 2),
        -23,
      ),
    );
  }
  if (id === 2) {
    for (let s of [-1, 1]) {
      for (let i = 0; i < 6; i++) {
        const x = s * (5.2 + i * 2.9),
          z = -13 - random() * 6;
        rod(g, 0x5d302a, [x, -2, z], [x + s, 4, z], 0.48, 0.21);
        for (let j = 0; j < 11; j++)
          orb(
            g,
            [0xffaacc, 0xf988ae, 0xffdfdf][j % 3],
            x + s + random() * 4 - 2,
            3.6 + random() * 2,
            z + random() * 3 - 1.5,
            1.4,
            1,
            1.48,
            8,
          );
      }
      box(g, 0xd33a12, s * 2.7, 1.45, -17, 0.48, 7, 0.54);
    }
    for (let i = 0; i < 3; i++)
      box(
        g,
        i === 2 ? ink : 0xc72f17,
        0,
        [3.68, 4.86, 5.23][i],
        -17,
        [7.44, 8.9, 9.55][i],
        [0.26, 0.45, 0.29][i],
        0.72,
      );
  }
  if (id === 3) {
    for (let row = 0; row < 7; row++) {
      const y = 0.5 + row * 0.62,
        z = -12 - row * 0.76;
      box(g, ink, 0, y - 0.64, z, 37, 1, 0.8);
      box(
        g,
        row % 2 ? 0x14deee : 0x8b65fe,
        0,
        y - 0.12,
        z + 0.42,
        37,
        0.11,
        0.08,
      );
      for (let k = -29; k < 30; k++) {
        const x = k * 0.62;
        box(
          g,
          [0xe44756, 0x4c71ab, cream, 0x159975][Math.floor(random() * 4)],
          x,
          y + 0.18,
          z,
          0.38,
          0.4,
          0.34,
        );
        orb(g, 0xe69a61, x, y + 0.5, z, 0.15, 0.16, 0.15, 6);
      }
    }
    for (const s of [-1, 1]) {
      tower(s * 8, -16, 0.19, 9, ink);
      box(g, cream, s * 8, 7.54, -16, 3.8, 0.85, 0.46);
    }
    const sign = label(
      root,
      texture(768, 132, (c) => {
        c.fillStyle = "#101932";
        c.fillRect(0, 0, 768, 132);
        c.fillStyle = "#dbff39";
        c.font = "italic 900 74px Arial";
        c.textAlign = "center";
        c.fillText("RALLY BAY  OPEN", 384, 92);
      }),
      0,
      5.85,
      -16,
      10,
      1.72,
    );
  }
  if (id === 4) {
    for (let i = 0; i < 48; i++) {
      const x = random() * 37 - 18,
        z = -19 - random() * 6,
        y = random() * 3 + 2;
      orb(g, 0x416660, x, 0.3, z, 2.45, y, 2.72, 7);
      orb(g, 0x268342, x, y, z, 2.32, 1.2, 2.52, 7);
    }
    for (let i = 0; i < 27; i++) {
      const x = -6 + i * 0.17;
      rod(
        g,
        i % 2 ? 0x78eef2 : 0xbaeeff,
        [x, -1, -14.9 + random() * 0.42],
        [x, 3.9 + random() * 0.56, -15.6],
        0.22,
        0.12,
        6,
      );
      orb(g, 0x116236, x, 4.8 + random() * 0.22, -15.95, 0.54, 0.41, 0.52, 7);
      orb(g, cream, x, 0.06 + random() * 0.14, -14.6, 0.45, 0.33, 0.44, 7);
    }
    for (let j = 0; j < 28; j++) {
      const s = j % 2 ? 1 : -1;
      orb(
        g,
        j % 3 ? 0x155748 : 0x398646,
        -3.8 + s * (2.54 + random() * 0.5),
        random() * 4.3,
        -14.55,
        0.78,
        0.6,
        0.6,
        7,
      );
    }
  }
  if (id === 2 || id === 4) {
    const count = 140,
      geo = new T.BufferGeometry(),
      pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = id === 2 ? random() * 25 - 12 : -6 + random() * 4.5;
      pos[i * 3 + 2] = id === 2 ? -10 + random() * 12 : -15 + random() * 0.65;
    }
    geo.setAttribute("position", new T.BufferAttribute(pos, 3));
    const flakes = new T.Points(
      geo,
      new T.PointsMaterial({ color: id === 2 ? 0xffc7db : cream, size: 0.105 }),
    );
    flakes.frustumCulled = false;
    root.add(flakes);
    animated.push((t) => {
      for (let i = 0; i < count; i++)
        pos[i * 3 + 1] = 5 - ((t * (id === 2 ? 0.75 : 5) + i * 2.342) % 6);
      geo.attributes.position.needsUpdate = true;
      flakes.position.x = id === 2 ? Math.sin(t * 0.6) : 0;
    });
  }
  batch(g, false);
  return { root, animated };
}
export function scenery(scene) {
  const cache = new Map();
  return (t, id) => {
    if (id && !cache.has(id)) cache.set(id, build(scene, id));
    for (const [key, v] of cache) {
      v.root.visible = key === id;
      if (v.root.visible) v.animated.forEach((fn) => fn(t));
    }
  };
}
