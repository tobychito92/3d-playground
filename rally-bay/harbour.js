import * as T from "three";
import { box, orb, rod, batch, group, texture, cream, ink, pi } from "./art.js";
import { lit, ridge, halos } from "./venue-art.js";

function offices(rand, accent) {
  return texture(192, 768, (c, w, h) => {
    const sky = c.createLinearGradient(0, 0, w, 0);
    sky.addColorStop(0, "#243860");
    sky.addColorStop(0.3, "#1b3964");
    sky.addColorStop(1, "#101835");
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);
    for (let row = 0; row < 48; row++) {
      const chance = 0.18 + rand() * 0.49;
      const col = rand() < 0.6 ? accent : "#ffe5b4";
      for (let x = 4; x < w - 4; x += 12) {
        c.fillStyle = rand() < chance ? col : "#385783";
        c.globalAlpha = 0.18 + rand() * 0.57;
        c.fillRect(x, row * 16 + 5, 8, 8);
      }
      c.fillStyle = "#11203a";
      c.fillRect(0, row * 16, w, 2);
    }
    c.globalAlpha = 1;
    c.fillStyle = accent;
    c.fillRect(0, 0, w, 6);
  });
}
function ferry(root) {
  const hull = group(root);
  const green = 0x077864;
  box(hull, green, 0, 0, 0, 5, 0.6, 1.25, 0.14);
  box(hull, ink, 0, -0.22, 0, 4.7, 0.25, 1.27);
  for (let j = 0; j < 2; j++) {
    box(hull, cream, 0, 0.33 + j * 0.52, 0, 4.94, 0.1, 1.38);
    box(hull, 0xffe396, 0, 0.58 + j * 0.52, 0, 4.5, 0.3, 0.81);
    for (let i = -6; i <= 6; i++)
      box(
        hull,
        j ? cream : green,
        i * 0.37,
        0.55 + j * 0.52,
        0,
        0.069,
        0.47,
        1.16,
      );
  }
  box(hull, green, 0, 1.39, 0, 4.88, 0.115, 1.33);
  box(hull, cream, 0, 1.57, 0, 1.55, 0.3, 0.92);
  for (const s of [-1, 1]) {
    box(hull, ink, s * 0.43, 1.57, 0.48, 0.65, 0.19, 0.04);
    orb(hull, 0xf09744, s * 1.4, 0.31, 0.72, 0.094, 0.094, 0.05, 8);
    rod(hull, ink, [s * 0.51, 1.73, 0], [s * 0.51, 2.21, 0], 0.017);
  }
  batch(hull, false);
  return hull;
}
function junk(root) {
  const boat = group(root);
  box(boat, 0x4c2339, 0, 0, 0, 3.1, 0.48, 0.96, 0.095);
  box(boat, 0xffb240, 0, 0.13, 0, 3.14, 0.08, 0.98);
  for (let i = 0; i < 3; i++) {
    const x = -1.06 + i * 1.04,
      h = [2.25, 3.5, 2.67][i];
    rod(boat, 0x321929, [x, 0, 0], [x, h + 0.14, 0], 0.034, 0.018);
    for (let j = 0; j < 7; j++) {
      const f = (j + 0.5) / 7,
        w = (0.76 + 0.32 * Math.sin(f * pi)) * (1 - 0.33 * f * f);
      box(
        boat,
        j % 2 ? 0xe22e25 : 0xff4430,
        x - 0.08 + f * 0.22,
        0.43 + f * (h - 0.43),
        0.05,
        w,
        (h - 0.44) / 7 - 0.035,
        0.04,
      ).rotation.z = 0.08;
    }
  }
  batch(boat, false);
  return boat;
}

export function harbour({ root, g, random, animated }) {
  const led = group(root),
    beams = [];
  const amber = 0xffd875,
    ice = 0x68f5ff;
  ridge(g, random, -60, 3.2, 8.9, 0x181b42);
  ridge(g, random, -51, 2.5, 5.3, 0x19335a);
  // Instanced waterfront offices, with stepped roofs instead of one flat wall.
  const blocks = [[], [], [], []],
    colors = ["#85efff", "#ffd692", "#f3a1ee", "#b2bfff"];
  for (let j = 0; j < 3; j++) {
    for (let i = -23; i <= 23; i++) {
      const x = i * (j === 0 ? 1.98 : 1.69) + random() - 0.5;
      const z = -44 + j * 5 + random() * 2;
      let h = 1.25 + (2 - j) * 2.1 + random() * (2.8 - 0.4 * j);
      if (Math.abs(x) < 18 && Math.abs(x) > 4 && random() < 0.29)
        h += random() * 4.5;
      const w = 1.16 + random() * 0.73,
        k = Math.floor(random() * 4);
      if (z > -38 && (Math.abs(x + 8.46) < 2 || Math.abs(x - 10.33) < 2))
        continue;
      blocks[k].push([x, z, w, h]);
      if (random() < 0.32) {
        const color = [ice, amber, 0xf888cc, 0xc298ff][k];
        box(
          led,
          color,
          x - w * 0.45,
          h * 0.5 - 0.69,
          z + w * 0.39,
          0.032,
          h,
          0.028,
        );
        box(led, color, x, h - 0.66, z + w * 0.39, w, 0.045, 0.03);
      }
    }
  }
  const metal = 0x314466;
  // Two stepped waterfront landmarks with exposed structural lighting.
  for (const [x, z, h, w] of [
    [-8.46, -33, 10.8, 2.17],
    [10.33, -36, 12.51, 2.13],
  ]) {
    for (let j = 0; j < 4; j++) {
      const a = w - 0.12 * (3 - j);
      blocks[x < 0 ? 2 : 0].push([x, z, a, h - j * 1.1]);
      if (x < 0) {
        const y = 0.1 + j * 2.42,
          s = j % 2 ? -1 : 1;
        rod(
          led,
          0xcfedff,
          [x - s * 0.95, y, z + 0.91],
          [x + s * 0.95, y + 2.42, z + 0.91],
          0.045,
          0.044,
          6,
        );
        rod(
          led,
          ice,
          [x + s * 0.95, y, z + 0.91],
          [x - s * 0.95, y + 2.42, z + 0.91],
          0.018,
          0.018,
          6,
        );
      } else {
        for (const s of [-1, 1])
          box(
            led,
            ice,
            x + s * (0.83 - j * 0.22),
            h / 2 - 0.45,
            z + 0.9,
            0.042,
            h + 0.36 - 0.19 * j,
            0.04,
          );
      }
    }
    for (const s of [-1, 1]) {
      box(g, metal, x + s * 1.04, h * 0.5 - 0.5, z + 0.81, 0.09, h, 0.09);
      rod(
        g,
        cream,
        [x + s * 0.81, h - 0.73, z],
        [x + s * 0.81, h + 0.83, z],
        0.032,
        0.026,
        6,
      );
      orb(led, 0xff6544, x + s * 0.81, h + 0.84, z, 0.068, 0.07, 0.068, 6);
      beams.push([x + s * 0.81, h + 0.85, z + 0.02]);
    }
  }
  const unit = new T.BoxGeometry(1, 1, 1);
  blocks.forEach((items, k) => {
    const mesh = new T.InstancedMesh(
      unit,
      new T.MeshBasicMaterial({ map: offices(random, colors[k]), fog: false }),
      items.length,
    );
    const t = new T.Object3D();
    items.forEach(([x, z, w, h], i) => {
      t.position.set(x, h * 0.5 - 0.69, z);
      t.scale.set(w, h, 0.77 * w);
      t.updateMatrix();
      mesh.setMatrixAt(i, t.matrix);
    });
    root.add(mesh);
    animated.push((t, theme) => {
      mesh.material.color.setScalar(theme === 2 ? 0.66 : 1);
    });
  });
  // Low quayside pavilion with a sweeping roof and luminous promenade.
  box(g, 0x203959, 0, 0.04, -30, 67, 1.2, 1.8);
  box(led, amber, 0, 0.62, -29.08, 67, 0.046, 0.09);
  for (let i = -33; i <= 33; i++) {
    box(led, i % 4 ? amber : ice, i, 0.255, -29.08, 0.65, 0.112, 0.06);
  }
  for (let i = 0; i < 32; i++) {
    const x = -3.65 + i * 0.24,
      y = 1.1 + Math.sin((i / 31) * pi) * 0.95 + 0.45 * Math.cos((i * pi) / 31);
    box(g, 0x345575, x, 0.6 + y / 2, -28, 0.246, y, 1.5);
    box(g, 0xb6d3e6, x, 0.66 + y, -28, 0.251, 0.079, 1.96);
    box(led, i % 6 ? 0x8edffc : amber, x, 0.63 + y, -27, 0.245, 0.045, 0.06);
    if (i % 2) box(led, amber, x, 1, -27.21, 0.093, 0.51, 0.052);
  }
  lit(led);
  const beacon = halos(root, beams, 0xff7664, 2.16),
    ship = ferry(root),
    sails = junk(root);
  animated.push((t, theme) => {
    beacon.visible = theme !== 0;
    ship.position.set(
      13.5 * Math.sin(t * 0.081 + 0.9),
      -0.51 + 0.072 * Math.sin(2 * t),
      -21,
    );
    ship.rotation.z = 0.014 * Math.cos(t * 1.65);
    sails.position.set(
      11 * Math.sin(0.054 * t - 0.78),
      -0.63 + 0.054 * Math.cos(t * 1.3),
      -24,
    );
    sails.rotation.z = 0.057 * Math.sin(1.6 * t);
  });
}
