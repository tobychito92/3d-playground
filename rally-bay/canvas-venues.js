// Distant scenery for devices without WebGL 2. Cache a single painted backdrop
// for the selected venue and keep its waterline anchored to the court camera.
const ivory = "#fff4d5",
  ink = "#172440",
  aqua = "#82f8ff",
  red = "#cb3823";
function rect(c, color, x, y, w, h) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
function ellipse(c, color, x, y, w, h) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
  c.fill();
}
function stroke(c, color, width, ...p) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.beginPath();
  for (const [x, y] of p) c.lineTo(x, y);
  c.stroke();
}
function harbour(c) {
  for (let row = 0; row < 2; row++) {
    for (let i = -21; i <= 21; i++) {
      const x = i * 1.27 + 0.36 * row;
      const h =
        1.74 + 0.65 * row + (3.74 * ((i * 27 + row * 17 + 703) % 33)) / 33;
      rect(c, row ? "#142740" : "#325278", x - 0.6, -h, 1.22, h);
      const tint = [aqua, "#ffa4da", "#ffe570", "#a2b2ff"][(i + 23) % 4];
      rect(c, tint, x - 0.53, -h, 1.1, 0.042);
      for (let j = 1; j * 0.29 < h; j++)
        for (let k = 0; k < 5; k++) {
          const lit = (j * 47 + k * 7 + i * 11 + 453) % 15;
          if (lit < 6)
            rect(
              c,
              lit % 2 ? ivory : tint,
              x - 0.49 + k * 0.21,
              -h + j * 0.29,
              0.105,
              0.08,
            );
        }
    }
  }
  for (const side of [-1, 1]) {
    const x = side * 7.35,
      h = side < 0 ? 7.31 : 8.28;
    rect(c, "#1f365d", x - 0.92, -h, 1.84, h);
    for (const a of [-1, 1])
      rect(c, aqua, x + a * 0.81, -h - 0.52, 0.061, h + 0.52);
    for (let i = 0; i < 4; i++) {
      const y = (i * h) / 4;
      if (side < 0) {
        stroke(c, ivory, 0.052, [x - 0.81, -y], [x + 0.81, -y - h / 4]);
        stroke(c, aqua, 0.041, [x + 0.81, -y], [x - 0.81, -y - h / 4]);
      } else rect(c, aqua, x - 0.5 + i * 0.32, -h + 0.28, 0.053, h - 0.28);
    }
  }
  rect(c, ink, -26, -0.37, 52, 0.37);
  rect(c, "#ffd082", -26, -0.415, 52, 0.043);
}
function garden(c) {
  for (let s of [-1, 1]) {
    for (let i = 0; i < 11; i++) {
      const x = s * (6.2 + i * 2.2),
        h = 3.16 + ((i * 17) % 8) * 0.42;
      stroke(c, "#683a3f", 0.28, [x, 0], [x + s * 0.69, -h]);
      for (let j = 0; j < 36; j++) {
        const a = j * 2.38;
        ellipse(
          c,
          ["#c95d90", "#ff9abe", "#fcc6d9", "#fff1ee"][Math.floor(j / 9)],
          x + Math.cos(a) * 1.69,
          -h + Math.sin(a) * 0.65 - j * 0.043,
          0.97 - 0.015 * j,
          0.66 - 0.012 * j,
        );
      }
    }
    stroke(c, red, 0.47, [s * 2.92, 0], [s * 2.67, -5.64]);
    rect(c, ink, s * 2.92 - 0.28, -1, 0.56, 1);
    for (let i of [1.61, 3.5]) {
      rect(c, ink, s * i, -4.14, 0.034, 1.03);
      ellipse(c, "#ff832f", s * i, -3.28, 0.22, 0.36);
    }
  }
  rect(c, red, -4.06, -4.36, 8.12, 0.32);
  rect(c, red, -0.21, -5.43, 0.42, 1.31);
  for (let i = 0; i < 3; i++) {
    c.beginPath();
    c.moveTo(-4.86, -6.07 - i * 0.22);
    c.quadraticCurveTo(0, -4.61 - i * 0.22, 4.86, -6.07 - i * 0.22);
    c.lineWidth = 0.284;
    c.strokeStyle = [red, "#ffa743", ink][i];
    c.stroke();
  }
}
function arena(c) {
  rect(c, ink, -26, -5.8, 52, 6.12);
  for (let j = 0; j < 7; j++) {
    const y = -j * 0.67 - 0.88;
    for (let i = -48; i <= 48; i++) {
      if (i % 11 === 0) continue;
      const x = 0.55 * i + (j % 2) * 0.22;
      rect(
        c,
        ["#365c8e", "#c45373", "#338e97", "#9a7ff1"][(i * 7 + j * 3 + 400) % 4],
        x - 0.19,
        y - 0.3,
        0.38,
        0.385,
      );
      ellipse(c, i % 2 ? "#e9a575" : "#ad6345", x, y - 0.36, 0.14, 0.139);
    }
    rect(c, j % 2 ? "#935dff" : "#67ccf3", -26, y + 0.07, 52, 0.039);
  }
  for (let s of [-1, 1]) {
    rect(c, ink, s * 9 - 0.11, -7.95, 0.22, 2.2);
    rect(c, ink, s * 9 - 2, -8.04, 4, 1.24);
    for (let i = -4; i <= 4; i++)
      for (let j = 0; j < 3; j++)
        rect(c, ivory, s * 9 + 0.42 * i - 0.17, -7.95 + j * 0.38, 0.326, 0.284);
  }
  rect(c, aqua, -4.7, -5.66, 9.4, 2.63);
  rect(c, "#101032", -4.61, -5.57, 9.22, 2.45);
}
function resort(c) {
  for (let j = 0; j < 3; j++)
    for (let i = -15; i <= 15; i++) {
      const x = i * 1.73,
        y = -(
          4 -
          j * 1.14 +
          2.14 * Math.cos(i * 0.59 + 1.7) +
          0.45 * Math.sin(i * 3.61)
        );
      ellipse(c, ["#265a62", "#37725d", "#479742"][j], x, y, 1.62, 1.89);
      rect(c, ["#265a62", "#37725d", "#479742"][j], x - 1.5, y, 3, -y);
    }
  for (let i = 0; i < 72; i++) {
    const h = 4.85 - 0.42 * Math.sin(i * 0.068);
    rect(
      c,
      ["#bcfdff", "#53bdce", "#72deda", "#78c3dc"][i % 4],
      -6.38 + i * 0.072,
      -h,
      0.092,
      h,
    );
    if (i % 4 === 0)
      ellipse(
        c,
        ivory,
        -6.38 + i * 0.072,
        -0.16,
        0.45,
        0.25 + 0.093 * Math.cos(i),
      );
  }
  for (let i = 0; i < 4; i++) {
    const x = 4.21 + i * 3.39;
    rect(c, "#a2613a", x - 1.39, -1.79, 2.78, 1.79);
    for (let j = -2; j <= 2; j++)
      rect(c, "#ffd477", x - 0.15 + j * 0.41, -1.45, 0.31, 1);
    stroke(
      c,
      "#733d32",
      0.32,
      [x - 1.68, -1.49],
      [x, -2.71],
      [x + 1.68, -1.49],
    );
  }
}
const scenes = [null, harbour, garden, arena, resort];
function backdrop(venue) {
  const canvas = document.createElement("canvas");
  canvas.width = 1664;
  canvas.height = 304;
  const c = canvas.getContext("2d");
  c.translate(832, 280);
  c.scale(32, 32);
  scenes[venue](c);
  return { venue, canvas };
}

export function landmarks(view, venue, sky, m) {
  if (!scenes[venue]) return;
  const { c, clock: t } = view;
  const [x, y, scale, depth] = view.point(0, -0.58, -20);
  if (depth < 4 || y + scale < 0 || y - 9 * scale > view.h) return;
  if (view.backdrop?.venue !== venue) view.backdrop = backdrop(venue);
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  c.globalAlpha = sky === 2 && venue !== 3 ? 0.86 : 1;
  c.drawImage(view.backdrop.canvas, -26, -8.75, 52, 9.5);
  if (venue === 1) {
    const u = 11 * Math.sin(t * 0.064 + 0.76);
    rect(c, "#075c56", u - 2.19, -0.17, 4.38, 0.53);
    for (let j = 0; j < 2; j++) {
      rect(c, ivory, u - 2.13, -0.61 - 0.45 * j, 4.26, 0.44);
      for (let k = -5; k <= 5; k++)
        rect(
          c,
          j ? ink : "#167464",
          u + k * 0.361 - 0.13,
          -0.54 - 0.45 * j,
          0.28,
          0.26,
        );
    }
    rect(c, "#087b64", u - 2.19, -1.21, 4.38, 0.21);
  } else if (venue === 3) {
    const label = !m
      ? "RALLY BAY"
      : m.drill
        ? "TRAINING   " + m.points
        : (m.world ?? m).score.join("      ·      ");
    c.fillStyle = "#e8ff5a";
    c.font = "italic 900 1.45px Arial";
    c.textAlign = "center";
    c.fillText(label, 0, -3.84, 8.3);
  } else if (venue === 4) {
    for (let i = 0; i < 23; i++) {
      rect(
        c,
        "#ffffffa9",
        -6.3 + i * 0.219,
        -4.13 + ((i * 2.11 + t * 4.62) % 3.63),
        0.053,
        0.39,
      );
    }
  }
  c.restore();
}
