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
      i % 2 ? 0x925339 : 0xa06742,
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
    let l = 2.15 + rng() * 0.95,
      up = 0.19 + j * 0.118;
    const y = (t) => l * (up * t - 1.02 * t * t);
    let green = [0x04664c, 0x169451, 0x57b441, 0x118149][j % 4];
    let verts = [];
    for (let k = 0; k < 21; k++) {
      let t = k / 21,
        u = (k + 1) / 21,
        w = Math.sin(pi * t) ** 0.6 * 0.49;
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
          t * l,
          y(t) - 0.055,
          s * w * 0.5,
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
  orb(g, c, x, 2.41, z, 0.07);
  for (let s of [-1, 1]) {
    box(g, cream, x + s * 0.69, 0.32, z + 0.48, 0.67, 0.12, 1.42, 0.04);
    box(g, c, x + s * 0.69, 0.55, z - 0.22, 0.61, 0.08, 0.8).rotation.x = 0.68;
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
function islands(g) {
  for (let side of [-1, 1]) {
    for (let j = 0; j < 17; j++) {
      const x = side * (8 + j * 2.6),
        h = 2 + Math.sin(j * 0.74) * 1.8 + j * 0.58 + rng() * 3;
      orb(g, 0x4291a5, x, -1, -54 - rng() * 9, 5, h, 6, 10);
    }
    for (let i = 0; i < 13; i++) {
      let x = side * (12 + i * 1.75),
        h = 1 + i * 0.51 + Math.sin(i * 0.74) * 1.5;
      orb(g, 0x347969, x, -1.6, -32, 4, h + 1, 4, 10);
      for (let j = 0; j < 4; j++) {
        let a = x + rng() * 2,
          z = -28 - j * 0.78,
          y = -0.48 + h * j * 0.16 + rng() * 0.53;
        box(
          g,
          [cream, 0xffbc70, 0xff9074, 0xffdb9e][Math.floor(rng() * 4)],
          a,
          y,
          z,
          1.15,
          1.6,
          1,
        );
        box(g, 0xc45538, a, y + 0.85, z, 1.26, 0.19, 1.1);
        for (let k of [-0.29, 0.29])
          box(g, ink, a + k, y + 0.39, z + 0.51, 0.18, 0.29, 0.03);
      }
    }
  }
  for (let [x, z, scale] of [
    [-7, -22, 1],
    [5.9, -26, 0.75],
    [10, -19, 0.54],
    [-2.6, -36, 0.5],
  ]) {
    let boat = group(g, x, -0.57, z);
    boat.scale.setScalar(scale);
    orb(boat, cream, 0, 0, 0, 1.18, 0.26, 0.46);
    rod(boat, ink, [0, 0, 0], [0, 2.9, 0], 0.022);
    for (let s of [-1, 1]) {
      let geo = new T.BufferGeometry();
      geo.setAttribute(
        "position",
        new T.Float32BufferAttribute(
          [
            s * 0.06,
            0.4,
            0,
            s * 0.06,
            s < 0 ? 2.85 : 2.36,
            0,
            s * 1.04,
            0.4,
            0.16,
          ],
          3,
        ),
      );
      geo.computeVertexNormals();
      shape(boat, s < 0 ? cream : 0xff7544, geo, 0, 0, 0);
    }
  }
}
export function bay(scene) {
  scene.fog = new T.FogExp2(0xd7f2ff, 0.016);
  scene.add(new T.HemisphereLight(0xfffbff, 0xb7dafa, 1.91));
  let sun = new T.DirectionalLight(0xffedd3, 2.18);
  sun.position.set(-8, 10, 4);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -12,
    right: 12,
    top: 12,
    bottom: -12,
    near: 0.1,
    far: 35,
  });
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.017;
  sun.shadow.bias = -0.00028;
  scene.add(sun);
  let sky = texture(2048, 512, (c, w, h) => {
    const grad = c.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#0782dc");
    grad.addColorStop(0.57, "#5ed2fb");
    grad.addColorStop(1, "#ffefc7");
    c.fillStyle = grad;
    c.fillRect(0, 0, w, h);
    for (let j = 0; j < 29; j++) {
      const x = rng() * w,
        y = 205 + rng() * 240;
      c.fillStyle = "rgba(255,255,247,.77)";
      c.beginPath();
      for (let i = -4; i <= 4; i++) {
        let u = x + i * 23;
        c.moveTo(u, y);
        c.ellipse(
          u,
          y - 8,
          26 + rng() * 16,
          5 + (5 - Math.abs(i)) * rng() * 9,
          0,
          0,
          pi * 2,
        );
      }
      c.fill();
    }
  });
  let backdrop = label(scene, sky, 0, 19, -72, 184, 46);
  backdrop.material.fog = false;
  backdrop.material.transparent = false;
  let sea = box(scene, 0x00b9d3, 0, -0.77, -25, 160, 0.2, 75);
  let far = group(scene);
  islands(far);
  for (let j = 0; j < 700; j++)
    box(
      far,
      [0x93f8ee, 0x1ea4ca, cream, 0x17d7ce][j % 4],
      rng() * 58 - 29,
      -0.66,
      -10 - rng() * 31,
      0.22 + rng() * 1.7,
      0.01,
      0.024 + rng() * 0.088,
    );
  batch(far, false);
  const props = group(scene);
  box(props, 0xe9ac73, 0, -0.125, 0, 19, 0.2, 20.8);
  for (let i = -34; i <= 34; i++)
    box(props, 0xbf8759, 0, -0.023, i * 0.3, 18.99, 0.004, 0.016);
  for (let s of [-1, 1]) {
    for (let [z, h, lean, x] of [
      [-9.35, 4.55, -0.77, 6.45],
      [-7.8, 5.96, -1.15, 8.9],
      [-2.5, 5.5, -0.54, 8.6],
      [3.4, 5.72, -0.85, 8],
    ])
      palm(props, s * x, z, h, s * lean);
    for (let z of [-5.5, 0.1, 6.2])
      umbrella(props, s * 7.47, z, s < 0 ? 0xff6141 : 0x09b0be);
    for (let j = 0; j < 4; j++) {
      let x = s * 5.93,
        z = -7.75 + j * 4.62;
      box(props, 0xffefd4, x, 0.205, z, 0.67, 0.41, 2.95, 0.06);
      for (let i = 0; i < 17; i++) {
        let u = x + rng() * 0.5 - 0.25,
          v = z + rng() * 2.68 - 1.34;
        orb(
          props,
          [0x167148, 0x469b39, 0x008759][i % 3],
          u,
          0.47,
          v,
          0.26,
          0.17 + rng() * 0.24,
          0.29,
          7,
        );
        orb(
          props,
          i % 2 ? 0xff4378 : 0xff9b18,
          u,
          0.76,
          v,
          0.094,
          0.091,
          0.09,
          6,
        );
      }
    }
    for (let z = -9; z <= 9; z += 2)
      box(props, ink, s * 5.45, 0.5, z, 0.067, 1, 0.067);
    for (let y of [0.33, 0.59, 0.92])
      box(props, y > 0.9 ? cream : ink, s * 5.45, y, 0, 0.055, 0.046, 18);
    for (let z of [-7.35, -1.5, 4.9])
      box(props, ink, s * 5.38, 0.48, z, 0.075, 0.86, 2.96, 0.03);
    box(props, ink, 3.34 * s, 0.51, 0, 0.117, 1.02, 0.117, 0.016);
    box(props, lime, 3.34 * s, 0.933, 0, 0.122, 0.064, 0.123);
    box(props, ink, 3.34 * s, 0.063, 0, 0.22, 0.09, 0.54, 0.035);
  }
  for (let j = -6; j <= 6; j++)
    box(props, 0x21506a, j * 1.48, 0.32, -9.99, 0.053, 0.69, 0.053);
  for (let y of [0.28, 0.64]) box(props, cream, 0, y, -9.99, 18, 0.036, 0.045);
  batch(props);
  let brand = texture(768, 160, (c, w, h) => {
    c.fillStyle = "#dfff39";
    c.font = "italic 1000 104px Arial";
    c.textAlign = "center";
    c.fillText("RALLY BAY", w / 2, 118);
  });
  for (let s of [-1, 1])
    for (let z of [-7.35, -1.5, 4.9])
      label(scene, brand, s * 5.33, 0.5, z, 2.5, 0.55).rotation.y =
        (-s * pi) / 2;
  let court = texture(1536, 2880, (c, w, h) => {
    c.fillStyle = "#088b82";
    c.fillRect(0, 0, w, h);
    c.translate(w / 2, h / 2);
    c.scale(144, 144);
    c.fillStyle = "#235db2";
    c.fillRect(-3.05, -6.7, 6.1, 13.4);
    c.fillStyle = "#009bc0";
    c.fillRect(-3.05, -2.13, 6.1, 4.26);
    c.strokeStyle = "#fffef3";
    c.lineWidth = 0.052;
    c.strokeRect(-3.05, -6.7, 6.1, 13.4);
    for (let s of [-1, 1]) {
      c.beginPath();
      c.moveTo(-3.05, s * 2.13);
      c.lineTo(3.05, s * 2.13);
      c.moveTo(0, s * 2.13);
      c.lineTo(0, s * 6.7);
      c.stroke();
      c.save();
      c.translate(s * 4.17, 0);
      c.rotate((s * pi) / 2);
      c.font = "italic 1000 .59px Arial";
      c.textAlign = "center";
      c.fillStyle = "#ffffff4a";
      c.fillText("RALLY BAY", 0, 0.21);
      c.restore();
    }
    const img = c.getImageData(0, 0, w, h);
    for (let i = 0; i < img.data.length; i += 4) {
      let d = (rng() - 0.5) * 17;
      for (let j = 0; j < 3; j++) img.data[i + j] += d;
    }
    c.putImageData(img, 0, 0);
  });
  let ground = new T.Mesh(
    new T.PlaneGeometry(1536 / 144, 20),
    new T.MeshLambertMaterial({ map: court }),
  );
  scene.add(ground);
  ground.rotation.x = -pi / 2;
  ground.receiveShadow = true;
  const net = texture(2048, 256, (c, w, h) => {
    c.fillStyle = "#061d39";
    for (let x = 0; x < w; x += 18) c.fillRect(x, 0, 2.8, h);
    for (let y = 0; y < h; y += 18) c.fillRect(0, y, w, 2.8);
    c.fillRect(0, h - 8, w, 8);
  });
  let web = label(scene, net, 0, 0.48, 0, 6.68, 0.845);
  web.material.side = T.DoubleSide;
  box(scene, cream, 0, 0.913, 0, 6.68, 0.054, 0.038).castShadow = true;
}
