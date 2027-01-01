import * as T from "three";
import { group, box, rod, texture, label, pi, cream, ink } from "./art.js";
import { lit, halos } from "./venue-art.js";

const violet = 0x9964ff,
  ice = 0x63faff,
  steel = 0x2c4262;
// Each row has its own depth. Reuse a pool of seated spectators in the
// distance, reserving the fully articulated courtside seats for close views.
function spectators(random, cheer) {
  return texture(1536, 144, (c, w, h) => {
    const disc = (x, y, r, color) => {
      c.fillStyle = color;
      c.beginPath();
      c.arc(x, y, r, 0, pi * 2);
      c.fill();
    };
    const choice = (colors) => colors[Math.floor(random() * colors.length)];
    for (let i = 0; i < 24; i++) {
      if (random() < 0.055) continue;
      const x = 32 + i * 64 + random() * 6 - 3,
        y = 50 + random() * 17;
      const skin = choice([
        "#f4ae80",
        "#ffe2c2",
        "#b36141",
        "#9f4f36",
        "#ed9b69",
      ]);
      const shirt = choice([
        "#e64176",
        "#5761d2",
        "#1baba5",
        "#cddef8",
        "#62349f",
        "#f66944",
        "#3994cc",
      ]);
      for (let s of [-1, 1]) {
        c.lineCap = "round";
        c.lineWidth = 9;
        c.strokeStyle = skin;
        const a = random() > 0.29 && cheer;
        c.beginPath();
        c.moveTo(x + 18 * s, y + 39);
        c.lineTo(x + 26 * s, y + (a ? -22 : 60));
        c.stroke();
        if (a) disc(x + 26 * s, y - 24, 6, skin);
      }
      c.fillStyle = shirt;
      c.beginPath();
      c.roundRect(x - 23, y + 16, 46, 61, 15);
      c.fill();
      c.fillStyle = "rgba(9,12,38,.27)";
      c.fillRect(x - 18, y + 47, 36, 26);
      disc(x, y + 4, 17, skin);
      const hair = choice([
        "#231737",
        "#180e25",
        "#82493a",
        "#0d122a",
        "#543752",
      ]);
      c.fillStyle = hair;
      c.beginPath();
      c.arc(x, y + 1, 17, pi, 2 * pi);
      c.fill();
      if (random() < 0.34) {
        c.fillStyle = choice([shirt, "#fff5d5", "#2d2145"]);
        c.fillRect(x - 18, y - 11, 36, 11);
        c.fillRect(x - 18, y - 3, 44, 4);
      }
      for (let s of [-1, 1]) disc(x + s * 6, y + 6, 1.9, "#171c32");
      if (random() < 0.38) {
        c.fillStyle = "#fffceb";
        c.fillRect(x - 11, y + 28, 22, 6);
      }
      c.fillStyle = "#131539";
      c.fillRect(x - 17, y + 66, 34, 9);
    }
  });
}
function stands(root, g, led, random, animated) {
  const faces = Array.from({ length: 900 }, () => random());
  let index = 0;
  const calm = spectators(() => faces[index++], false);
  index = 0;
  const excited = spectators(() => faces[index++], true);
  for (const map of [calm, excited]) map.wrapS = T.RepeatWrapping;
  const cloth = new T.MeshBasicMaterial({
    map: calm,
    color: 0xb0badf,
    side: T.DoubleSide,
    alphaTest: 0.41,
  });
  const stripes = [];
  // Stagger the rows without duplicating any character textures.
  cloth.onBeforeCompile = (shader) => {
    shader.vertexShader =
      "attribute vec2 row;\n" +
      shader.vertexShader.replace(
        "#include <uv_vertex>",
        `
     #include <uv_vertex>
     vMapUv.x=vMapUv.x*row.x+row.y;
   `,
      );
  };
  for (let i = 0; i < 9; i++) {
    const y = 0.4 + i * 0.568,
      z = -12.55 - i * 0.85;
    box(g, ink, 0, y - 0.65, z, 42, 1.22, 0.89);
    box(
      led,
      i % 3 === 2 ? violet : ice,
      0,
      y - 0.09,
      z + 0.45,
      41,
      0.038,
      0.038,
    );
    for (const s of [-1, 1]) {
      for (let k = 0; k < 2; k++) {
        const x = s * (5.25 + 10.24 * k);
        if (i > 2 && k === 0)
          stripes.push([s * 7.24, y + 0.45, z, 5.09, i % 2 ? 0.95 : 1.1]);
        else stripes.push([x, y + 0.45, z, 9.43, 1]);
      }
      box(g, steel, s * 10.3, y + 0.034, z, 0.64, 0.15, 0.88);
    }
  }
  const block = new T.InstancedMesh(
      new T.PlaneGeometry(1, 1),
      cloth,
      stripes.length,
    ),
    obj = new T.Object3D();
  const rows = new Float32Array(stripes.length * 2);
  block.geometry.setAttribute("row", new T.InstancedBufferAttribute(rows, 2));
  stripes.forEach(([x, y, z, w, h], i) => {
    rows[i * 2] = w / 10.2;
    rows[i * 2 + 1] = random();
    obj.position.set(x, y, z);
    obj.rotation.y = i % 3 ? 0 : pi;
    obj.scale.set(w, h, 1);
    obj.updateMatrix();
    block.setMatrixAt(i, obj.matrix);
  });
  root.add(block);
  animated.push((t, theme, m) => {
    const jump = m?.phase === "break";
    cloth.map = jump ? excited : calm;
    block.position.y = jump ? 0.04 + 0.04 * Math.sin(t * 19) : 0;
  });
}
function ribbon(root, g, led) {
  const tex = texture(1536, 96, (c, w, h) => {
    const fade = c.createLinearGradient(0, 0, w, 0);
    fade.addColorStop(0, "#3046bb");
    fade.addColorStop(0.5, "#49239d");
    fade.addColorStop(1, "#3046bb");
    c.fillStyle = fade;
    c.fillRect(0, 0, w, h);
    c.textAlign = "center";
    c.font = "italic 900 57px Arial";
    for (let i = 0; i < 3; i++) {
      c.fillStyle = i === 1 ? "#7dfaff" : "#fff";
      c.fillText(i === 1 ? "PICKLEBALL" : "RALLY BAY", 258 + 512 * i, 69);
      c.fillStyle = "#ddff4c";
      for (let k = 0; k < 3; k++) c.fillRect(484 + 512 * i + k * 10, 23, 6, 52);
    }
  });
  for (const s of [-1, 1]) {
    for (const x of [7, 21]) label(root, tex, x * s, 0.47, -11.64, 14, 0.875);
    box(g, ink, s * 14, 0.27, -11.8, 28, 1.4, 0.28);
    box(led, ice, s * 14, 0.933, -11.64, 28, 0.041, 0.04);
  }
}
function jumbotron(root, g, led, animated) {
  const z = -15.12,
    y = 3.45;
  box(g, ink, 0, 3.2, z, 9.53, 6.74, 1.08);
  box(g, steel, 0, y, z + 0.63, 9.12, 2.28, 0.25);
  for (const s of [-1, 1]) {
    box(
      led,
      s > 0 ? ice : violet,
      0,
      y + 1.1 * s,
      z + 0.791,
      9.16,
      0.056,
      0.057,
    );
    box(led, s > 0 ? ice : violet, s * 4.55, y, z + 0.79, 0.056, 2.26, 0.07);
    for (let i = 0; i < 4; i++)
      box(
        led,
        s > 0 ? ice : violet,
        s * (3.94 - 0.41 * i),
        5.34,
        z + 0.57,
        0.16,
        0.79,
        0.054,
      ).rotation.z = -0.4;
  }
  const brand = texture(1088, 128, (c, w, h) => {
    c.fillStyle = "#efeefc";
    c.textAlign = "center";
    c.font = "italic 900 102px Arial";
    c.fillText("CENTRE COURT", w / 2, 103);
  });
  label(root, brand, 0, 5.35, z + 0.576, 4.93, 0.58);
  const map = texture(1024, 238, () => {}),
    cv = map.image,
    c = cv.getContext("2d");
  label(root, map, 0, y, z + 0.796, 9, 2.1);
  let last = null;
  animated.push((t, theme, m) => {
    const key = !m
      ? "intro"
      : m.drill
        ? "drill/" + m.points
        : m.score.join("/");
    if (key === last) return;
    last = key;
    c.fillStyle = "#100f37";
    c.fillRect(0, 0, 1024, 238);
    const print = (text, x, y, color, size, width) => {
      c.fillStyle = color;
      c.font = "italic 900 " + size + "px Arial";
      c.textAlign = "center";
      c.fillText(text, x, y, width);
    };
    if (!m) {
      print("RALLY BAY", 512, 132, "#deff40", 134, 922);
      print("P I C K L E B A L L    O P E N", 512, 206, "#b2dfff", 42, 815);
    } else if (m.drill) {
      print("TRAINING", 314, 146, "#b5fff8", 94, 484);
      print(String(m.points), 802, 176, "#edff55", 162, 340);
    } else {
      for (let i = 0; i < 2; i++) {
        c.fillStyle = i === 0 ? "#813dcd" : "#de4e2b";
        c.fillRect(24 + 662 * i, 19, 314, 200);
        print(String(m.score[i]), 182 + 662 * i, 178, "#fff", 162, 259);
      }
      print("RALLY", 512, 102, "#f9ffff", 78, 278);
      print("BAY", 512, 182, "#deff44", 81, 253);
    }
    map.needsUpdate = true;
  });
}
export function arena({ root, g, random, animated }) {
  const beams = [],
    led = group(root);
  stands(root, g, led, random, animated);
  ribbon(root, g, led);
  jumbotron(root, g, led, animated);
  for (const s of [-1, 1]) {
    const x = s * 8.22,
      z = -16.68;
    for (const v of [-1, 1]) box(g, steel, x + v * 0.38, 4, z, 0.099, 9, 0.095);
    for (let i = 0; i < 9; i++)
      rod(g, steel, [x - 0.38, i, z], [x + 0.38, i + 0.82, z], 0.046, 0.046, 6);
    box(g, ink, x, 7.38, z, 3.98, 1.5, 0.48);
    for (let i = -4; i <= 4; i++)
      for (let j = -1; j <= 1; j++) {
        const a = x + i * 0.427,
          b = 7.36 + j * 0.433;
        box(
          led,
          j === 0 ? cream : 0xc8efff,
          a,
          b,
          z + 0.26,
          0.355,
          0.332,
          0.062,
        );
        if (i % 3 === 0 && !j) beams.push([a, b, z + 0.45]);
      }
    for (let i = 0; i < 8; i++) {
      const z = -10.68 + i * 2.98,
        x = s * 9.49;
      box(g, ink, x, 0.12, z, 0.81, 2.28, 3);
      box(led, i % 2 ? ice : violet, x - s * 0.421, 1.08, z, 0.04, 0.085, 2.89);
      if (i % 2 === 0) {
        box(g, steel, x, 2.26, z, 0.117, 3.82, 0.12);
        box(
          led,
          s < 0 ? ice : violet,
          x - s * 0.071,
          2.73,
          z,
          0.054,
          2.72,
          0.081,
        );
      }
    }
  }
  lit(led);
  const lights = halos(root, beams, 0xc2e9ff, 5.72);
  lights.material.opacity = 0.74;
}
