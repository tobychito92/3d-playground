import { appearanceFor, shirtNumber } from "./player-style.mjs";
import { strokePose } from "./stroke.mjs";
import { landmarks } from "./canvas-venues.js";
import { Matrix4, MathUtils } from "three";
import { CourtCamera } from "./court-camera.js";
import { panoramas } from "./coast.js";
import { court, colors, netHeight } from "./physics.mjs";
import { kits } from "./athlete.js";
import { rivals } from "./opponent.mjs";
import { gear } from "./career.mjs";

const ink = "#101c3c",
  cream = "#fffcf3",
  acid = "#deff3c";
const { clamp } = MathUtils;
const tau = Math.PI * 2;
const hex = (c) => "#" + c.toString(16).padStart(6, "0");
function fill(c, col, pts) {
  c.beginPath();
  for (const [x, y] of pts) c.lineTo(x, y);
  c.closePath();
  c.fillStyle = col;
  c.fill();
}
function line(c, col, w, a, b) {
  c.strokeStyle = col;
  c.lineWidth = w;
  c.beginPath();
  c.moveTo(...a);
  c.lineTo(...b);
  c.stroke();
}
function oval(c, col, x, y, w, h = w, angle = 0) {
  c.fillStyle = col;
  c.beginPath();
  c.ellipse(x, y, w, h, angle, 0, tau);
  c.fill();
}
function shade(c, y, h, top, base) {
  const g = c.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, top);
  g.addColorStop(1, base);
  return g;
}
function rectPost(c, side) {
  c.fillStyle = ink;
  c.fillRect(-0.08, -3.35, 0.16, 3.4);
  c.fillStyle = side === 1 ? "#48f3ff" : "#974bff";
  c.fillRect(-0.05, -3.24, 0.1, 3.1);
}
const water = [
  ["#4ba8cc", "#24e4d0"],
  ["#ff996c", "#324990"],
  ["#243c89", "#091736"],
];
const floor = [
  ["#057d72", "#274d88", "#127790"],
  ["#16627e", "#35388d", "#158abe"],
  ["#9f557e", "#643879", "#d16d99"],
  ["#22204a", "#363097", "#644abe"],
  ["#167d56", "#126b7c", "#41afa2"],
];
const far = [
  ["#6ac4ff", "#ebf9ff"],
  ["#6645b1", "#ffe078"],
  ["#090932", "#353b88"],
];

// Canvas 2D renders the same three-dimensional match and camera on devices
// without WebGL 2. The painter orders the net, ball and players by depth.
export class CanvasCourt extends CourtCamera {
  constructor(game, prefs) {
    super(game, prefs);
    this.canvas = document.createElement("canvas");
    this.canvas.ariaLabel = "Rally Bay 匹克球場 · 輕量版";
    document.body.append(this.canvas);
    this.c = this.canvas.getContext("2d", { alpha: false });
    this.images = panoramas.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });
    this.vp = new Matrix4();
    this.trail = [];
    this.fx = {
      sample: (m) => this.sample(m),
      endReplay: () => {
        this.impact = null;
        this.trail.length = 0;
      },
    };
    this.resize();
  }
  resize(reset = true) {
    const { canvas, cam, prefs } = this,
      w = (this.w = innerWidth),
      h = (this.h = innerHeight);
    const ratio = Math.min(
      devicePixelRatio,
      prefs.quality === 2 ? 2 : prefs.quality === 0 ? 1 : 1.5 * this.scale,
      (prefs.quality === 2 ? 2300 : 1650) / Math.max(w, h),
    );
    if (canvas.width !== Math.round(w * ratio))
      canvas.width = Math.round(w * ratio);
    if (canvas.height !== Math.round(h * ratio))
      canvas.height = Math.round(h * ratio);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    this.c.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
    this.c.lineCap = "round";
    this.c.lineJoin = "round";
    cam.aspect = w / h;
    if (reset) this.layout = "";
  }
  sample(m) {
    const queue = this.trail,
      last = queue.at(-1);
    if (last && (last.id !== m.shots || last.t > m.clock)) queue.length = 0;
    else if (last && m.clock - last.t < 0.011) return;
    queue.push({ id: m.shots, t: m.clock, p: m.ball.clone() });
    while (queue.length > 13 || m.clock - queue[0].t > 0.14) queue.shift();
  }
  event(what, m) {
    if (what === "hit") {
      this.trail.length = 0;
      if (m.type === "smash" && this.motion) this.shake = 0.031;
    }
    if (what === "bounce")
      this.impact = { x: m.landing.x, z: m.landing.z, t: this.clock };
  }
  resetReplay() {
    super.resetReplay();
    this.trail.length = 0;
    this.impact = null;
  }
  draw(dt, home, kit, held, charge, aim) {
    this.clock += dt;
    this.camera(dt, home, kit);
    this.paint(this.game, this.guide(held, charge, aim), charge);
  }
  drawLocal(dt, inputs) {
    this.clock += dt;
    const { cam, w, h, c } = this;
    const panes = this.halves(dt, inputs);
    for (let i = 0; i < 2; i++) {
      const pane = panes[i];
      c.save();
      try {
        this.w = pane.w;
        this.h = pane.h;
        this.cam = pane.rig.cam;
        c.translate(pane.x, pane.y);
        c.beginPath();
        c.rect(0, 0, pane.w, pane.h);
        c.clip();
        this.paint(
          pane.rig.game,
          pane.guide,
          inputs[i].charge,
          inputs[1 - i].charge,
        );
      } finally {
        c.restore();
        this.w = w;
        this.h = h;
        this.cam = cam;
      }
    }
  }
  drawReplay(m, dt) {
    this.clock += dt;
    this.replayCamera(m);
    this.trail.length = 0;
    for (const sample of m.trail) this.sample(sample);
    this.sample(m);
    this.impact = m.impact
      ? {
          x: m.impact.point.x,
          z: m.impact.point.z,
          t: this.clock - m.bounceAge,
        }
      : null;
    this.paint(m, null, 0);
  }
  // The fourth coordinate carries the camera depth. Clip the ground before
  // division so the follow camera can safely cross the baseline.
  point(x, y, z) {
    const e = this.vp.elements;
    const d = e[3] * x + e[7] * y + e[11] * z + e[15];
    const inv = 0.5 / Math.max(0.1, d);
    return [
      this.w * (0.5 + inv * (e[0] * x + e[4] * y + e[8] * z + e[12])),
      this.h * (0.5 - inv * (e[1] * x + e[5] * y + e[9] * z + e[13])),
      this.focal * inv * 2,
      d,
    ];
  }
  face(color, points) {
    const projected = points.map((p) => this.point(...p)),
      clipped = [];
    for (let i = 0; i < points.length; i++) {
      const j = (i + 1) % points.length;
      const a = projected[i],
        b = projected[j];
      if (a[3] >= 0.1) clipped.push(a);
      if (a[3] < 0.1 !== b[3] < 0.1) {
        const u = (0.1 - a[3]) / (b[3] - a[3]);
        clipped.push(
          this.point(...points[i].map((v, k) => v + (points[j][k] - v) * u)),
        );
      }
    }
    if (clipped.length >= 3) fill(this.c, color, clipped);
  }
  ground(color, x, z, x1, z1) {
    this.face(color, [
      [x, 0, z],
      [x1, 0, z],
      [x1, 0, z1],
      [x, 0, z1],
    ]);
  }
  ring(x, z, r, color, inner = 0) {
    const points = [];
    for (const radius of [r, inner]) {
      if (!radius) break;
      for (let i = 0; i <= 32; i++) {
        const a = ((i * tau) / 32) * (radius === r ? 1 : -1);
        points.push([
          x + radius * Math.cos(a),
          0.012,
          z + radius * Math.sin(a),
        ]);
      }
    }
    this.face(color, points);
  }
  background(id) {
    const { w, h, c, clock: t } = this;
    const [cx, cy] = this.point(0, 0, -10000);
    const horizon = clamp(cy, -10000, h);
    const img = this.images[id];
    c.fillStyle = shade(c, 0, h, ...far[id]);
    c.fillRect(0, 0, w, h);
    if (horizon > 0 && img.naturalWidth) {
      const a = Math.max(w * 1.13, this.focal * 1.72, horizon * 3.76);
      c.drawImage(
        img,
        clamp(cx - a / 2, w - a, 0),
        horizon - a * 0.265,
        a,
        a / 3,
      );
    }
    const top = Math.max(-h, horizon);
    c.fillStyle = shade(c, top, h - top + 1, ...water[id]);
    c.fillRect(0, top, w, h - top + 1);
    for (let j = 1; j <= 108; j++) {
      const y = j / 109;
      c.fillStyle = j % 4 ? "#fffc" : "#a5ffff66";
      c.globalAlpha = 0.15 + 0.12 * Math.sin(t * 2.2 + j * 97);
      c.fillRect(
        (j * 131.2 + t * 7) % w,
        top + (h - top) * y * y,
        w * (0.004 + 0.02 * y),
        0.7 + 2 * y,
      );
    }
    c.globalAlpha = 1;
  }
  scenery(venue, id) {
    const { c, w, h } = this;
    for (const side of [-1, 1]) {
      for (let n = 0; n < 4; n++) {
        const x = side * (6.8 + ((0.55 * n) % 1)),
          z = -9 + n * 4.8;
        const [u, v, s, d] = this.point(x, 0, z);
        if (d < 0.1 || u < -3 * s || u > w + 3 * s || v - 5 * s > h) continue;
        c.save();
        c.translate(u, v);
        c.scale(s, s);
        if (venue === 3) {
          rectPost(c, side);
        } else if (venue === 1) {
          line(c, ink, 0.085, [0, 0], [0, -2.54]);
          line(c, ink, 0.079, [0, -2.54], [-side * 0.41, -2.76]);
          oval(c, "#ffdc9f44", -side * 0.41, -2.64, 0.43);
          oval(c, cream, -side * 0.41, -2.64, 0.148);
          oval(c, "#1e8458", 0, -0.34, 0.5, 0.42);
          for (let i = -2; i < 3; i++)
            oval(
              c,
              i % 2 ? "#ef7941" : "#ffcc8c",
              i * 0.182,
              -0.55 - Math.cos(i) * 0.122,
              0.075,
            );
          c.fillStyle = "#bd7752";
          c.fillRect(-0.51, -0.324, 1.02, 0.326);
        } else if (venue === 2) {
          line(c, "#613849", 0.18, [0, 0], [0, -2.7]);
          for (let i = 0; i < 9; i++)
            oval(
              c,
              ["#ef80a8", "#fca6be", "#ffe4e5"][i % 3],
              Math.cos(i * 2) * 0.78,
              -2.76 + Math.sin(i * 2) * 0.47,
              0.77,
              0.68,
            );
        } else {
          c.rotate(side * 0.11);
          line(c, "#805348", 0.16, [0, 0], [0, -3.65]);
          line(c, "#da9c64", 0.05, [-0.045, 0], [-0.045, -3.65]);
          c.translate(0, -3.6);
          for (let j = 0; j < 8; j++) {
            c.save();
            c.scale(j % 2 ? -1 : 1, 1);
            c.rotate((j - 3) * 0.23 + Math.sin(this.clock * 0.85) * 0.035);
            c.beginPath();
            c.moveTo(0, 0);
            c.quadraticCurveTo(1.25, -0.73, 2.04, 0.75);
            c.quadraticCurveTo(1.36, 0.1, 0, 0);
            c.fillStyle = ["#076751", "#078363", "#29ae61", "#49bf60"][j % 4];
            c.fill();
            c.restore();
          }
        }
        c.restore();
      }
      this.face("#0a2247", [
        [side * 5.4, 0, -9],
        [side * 5.4, 0.85, -9],
        [side * 5.4, 0.85, 9],
        [side * 5.4, 0, 9],
      ]);
      this.face("#ffc472", [
        [side * 5.4, 0.85, -9],
        [side * 5.4, 0.93, -9],
        [side * 5.4, 0.93, 9],
        [side * 5.4, 0.85, 9],
      ]);
      if (venue !== 0 && venue !== 4) continue;
      for (let i = -9; i <= 9; i += 0.8) {
        const [u, v, s, d] = this.point(
          side * 5.4,
          2.63 + 0.26 * Math.cos(i * 1.14),
          i,
        );
        if (d < 1) continue;
        oval(c, "#fff39b44", u, v, s * 0.114);
        oval(c, cream, u, v, s * 0.053);
      }
    }
  }
  floor(venue, id) {
    const { half: a, line: b, kitchen: k } = court;
    const [green, blue, zone] = floor[venue];
    this.ground("#ab653e", -9.9, -10.8, 9.9, 10.8);
    for (let i = -35; i <= 35; i++)
      this.ground("#eaa366", -9.85, 0.3 * i, 9.85, 0.3 * i + 0.28);
    this.ground(green, -5.3, -9.45, 5.3, 9.45);
    this.ground(blue, -a, -b, a, b);
    this.ground(zone, -a, -k, a, k);
    if (id)
      this.ground(id === 1 ? "#ff656822" : "#101e765c", -9.9, -10.8, 9.9, 10.8);
    const stripe = court.stripe;
    for (const s of [-1, 1]) {
      this.ground(cream, s * a, -b, s * (a - stripe), b);
      this.ground(cream, -stripe / 2, s * b, stripe / 2, s * k);
      for (const d of [k, b])
        this.ground(cream, -a, s * d, a, s * (d - stripe));
    }
    this.scenery(venue, id);
  }
  net() {
    const { post: p } = court;
    this.face("#0717345c", [
      [-p, 0, 0],
      [p, 0, 0],
      [p, 0.9, 0],
      [-p, 0.9, 0],
    ]);
    for (let i = -23; i <= 23; i++) {
      const x = (i * p) / 23;
      this.face("#0b203978", [
        [x, 0, 0],
        [x + 0.014, 0, 0],
        [x + 0.014, netHeight(x), 0],
        [x, netHeight(x), 0],
      ]);
    }
    for (let i = 0; i < 7; i++) {
      const h = 0.124 * i;
      this.face("#12284788", [
        [-p, h, 0],
        [p, h, 0],
        [p, h + 0.015, 0],
        [-p, h + 0.015, 0],
      ]);
    }
    for (const sign of [-1, 1]) {
      const x = p * sign;
      this.face(cream, [
        [0, netHeight(0), 0],
        [x, netHeight(p), 0],
        [x, netHeight(p) - 0.051, 0],
        [0, netHeight(0) - 0.051, 0],
      ]);
      this.face(ink, [
        [x - 0.065, 0, 0],
        [x + 0.065, 0, 0],
        [x + 0.065, 1.06, 0],
        [x - 0.065, 1.06, 0],
      ]);
      this.face(acid, [
        [x - 0.065, 0.91, 0],
        [x + 0.065, 0.91, 0],
        [x + 0.065, 0.99, 0],
        [x - 0.065, 0.99, 0],
      ]);
    }
  }
  markings(m, guide) {
    if (m.goal) {
      const [x, z] = m.goal,
        g = m.goalSize;
      this.ring(x, -z, g, "#ff6c52b5");
      this.ring(x, -z, g * 0.92, cream, g * 0.84);
      this.ring(x, -z, g * 0.42, acid);
      this.ring(x, -z, g * 0.17, ink);
    }
    if (m.live && m.receiving && !m.bounced) {
      this.ring(
        m.target.x,
        m.target.z,
        0.34 + 0.055 * Math.sin(this.clock * 12),
        acid,
        0.25,
      );
      this.ring(m.target.x, m.target.z, 0.12, "#f4ff86aa");
    }
    if (guide) {
      this.ring(guide.x, guide.z, 0.46, hex(guide.color), 0.39);
      this.ring(guide.x, guide.z, 0.11, cream);
    }
    if (this.impact && m.live) {
      let { x, z, t } = this.impact;
      if (m.world) {
        x *= -1;
        z *= -1;
      }
      let u = (this.clock - t) * 3.8;
      if (u >= 0 && u < 1) {
        this.c.globalAlpha = 1 - u;
        this.ring(x, z, 0.09 + 0.59 * u, cream, 0.01 + 0.59 * u);
        this.c.globalAlpha = 1;
      }
    }
  }
  athlete(m, p, charge) {
    const { c, prefs } = this;
    const back = this.editor ? Math.cos(this.editor.yaw) > 0 : p.side > 0;
    const mate = p === m.mate || p === m.wing;
    const homeKit = this.editor
      ? this.editor.index === 0
      : m.world
        ? !back
        : back;
    const custom = mate
      ? null
      : homeKit
        ? prefs.players[0]
        : this.game.local || this.editor
          ? prefs.players[1]
          : null;
    const look = homeKit
      ? mate
        ? prefs.kit === 2
          ? 0
          : 2
        : prefs.kit
      : custom
        ? prefs.kit2
        : mate
          ? m.level === 0
            ? 2
            : 0
          : m.level;
    const kit = homeKit || custom ? kits[look] : rivals[look];
    const shirt = hex(kit.color),
      trim = hex(kit.trim || 0xffe1a5),
      accent = hex(kit.accent || 0xafffff);
    const player = appearanceFor(!homeKit, look, mate, custom);
    const skin = hex(player.skin),
      hair = hex(player.hair),
      cut = player.cut;
    const rim =
      homeKit &&
      !mate &&
      !this.game.online &&
      !this.game.daily &&
      !this.game.local &&
      prefs.career.bat
        ? hex(gear[prefs.career.bat][3])
        : accent;
    const [x, y, s, d] = this.point(p.pos.x, 0, p.pos.z);
    if (d <= 0.4) return;
    const pace = MathUtils.smoothstep(p.velocity.length(), 0, 4.25);
    const run = Math.sin(p.stride * 3.73) * pace;
    const {
      strike,
      follow,
      low,
      lunge,
      takeoff,
      tx,
      ty,
      tz,
      side: handSide,
    } = strokePose(p);
    const leap = 0.235 * takeoff;
    const bob = leap + 0.024 * Math.abs(run) + 0.009 * Math.sin(m.clock * 3.8);
    const lean =
      clamp(0.026 * p.velocity.x, -0.13, 0.13) +
      p.reach.x * (0.22 * strike + 0.18 * lunge);
    const squat = 0.165 * low + 0.112 * lunge;
    // Project the actual shot into the player's local drawing coordinates,
    // including perspective on front and backhand contacts.
    const [hitX, hitY] = this.point(
      p.pos.x + p.side * tx,
      ty,
      p.pos.z + p.side * tz,
    );
    const handle = handSide * p.side;
    const angle = Math.atan2(
      handle * Math.max(0.06, 0.68 - takeoff * 0.6),
      ty - 1.01,
    );
    const wristX = (hitX - x) / s - 0.31 * Math.sin(angle);
    const wristY = (hitY - y) / s + bob + 0.31 * Math.cos(angle);
    const overhead = this.layout === "replay" && this.angle === 1;
    c.save();
    c.translate(x, y - bob * s);
    c.scale(s, s);
    const batting = back ? 1 : -1;
    const paddle = (px, py, r) => {
      c.save();
      c.translate(px, py);
      c.rotate(r);
      line(c, ink, 0.06, [0, 0.12], [0, -0.18]);
      c.fillStyle = rim;
      c.beginPath();
      if (c.roundRect) c.roundRect(-0.157, -0.492, 0.314, 0.36, 0.086);
      else c.rect(-0.157, -0.492, 0.314, 0.36);
      c.fill();
      c.fillStyle = ink;
      c.beginPath();
      if (c.roundRect) c.roundRect(-0.141, -0.476, 0.282, 0.328, 0.075);
      else c.rect(-0.141, -0.476, 0.282, 0.328);
      c.fill();
      for (let j = -1; j <= 1; j++)
        line(
          c,
          rim,
          0.014,
          [j * 0.061 - 0.023, -0.25],
          [j * 0.061 + 0.023, -0.38],
        );
      c.restore();
    };
    if (overhead) {
      oval(c, shirt, 0, 0, 0.37, 0.21);
      oval(c, hair, 0, 0, 0.26);
      oval(c, homeKit ? cream : shirt, 0, -0.05 * batting, 0.254);
      oval(c, trim, 0, -0.26 * batting, 0.22, 0.076);
      const hx = MathUtils.lerp(0.41 * batting, wristX, strike),
        hy = MathUtils.lerp(-0.24 * batting, wristY, strike);
      line(c, skin, 0.119, [0.216 * batting, 0], [hx, hy]);
      paddle(hx, hy, MathUtils.lerp(batting * 0.8, angle, strike));
      c.restore();
      return;
    }
    for (const side of [-1, 1]) {
      const foot =
        side * (0.228 + 0.11 * run + 0.04 * low) +
        p.reach.x * strike * (side === handle ? 0.45 : 0.11);
      const lifted = 0.145 * Math.max(0, -side * run);
      const ankle = [foot, -0.115 - lifted],
        knee = [
          foot + side * 0.026 + lean * 0.24,
          -0.442 - lifted * 0.62 + squat * 0.58,
        ];
      line(c, skin, 0.154, [side * 0.126 + lean, -0.79 + squat], knee);
      line(c, skin, 0.136, knee, ankle);
      line(c, cream, 0.15, [foot, -0.25 - lifted], ankle);
      line(
        c,
        shirt,
        0.027,
        [foot - 0.069, -0.22 - lifted],
        [foot + 0.069, -0.22 - lifted],
      );
      oval(c, ink, foot + side * 0.025, -0.035 - lifted, 0.153, 0.055);
      oval(c, cream, foot + side * 0.025, -0.075 - lifted, 0.151, 0.078);
      oval(c, accent, foot, -0.064 - lifted, 0.117, 0.03);
      line(
        c,
        ink,
        0.236,
        [side * 0.113 + lean, -0.753 + squat],
        [side * 0.18 + lean * 0.6, -0.589 + squat * 0.69],
      );
      line(
        c,
        trim,
        0.024,
        [side * 0.215 + lean, -0.793 + squat],
        [side * 0.27 + lean * 0.6, -0.575 + squat * 0.69],
      );
    }
    c.translate(lean, squat);
    const ready =
      !this.editor &&
      m.phase === "ready" &&
      (p === m.you || p === m.cpu) &&
      back !== !!m.server;
    const serve = [-0.486 * batting, -0.986];
    const free = ready
      ? serve
      : [-0.486 * batting, -0.87 + 0.12 * run - 0.14 * charge];
    const hand = [
      MathUtils.lerp((0.573 + 0.07 * charge) * batting, wristX - lean, strike),
      MathUtils.lerp(
        -1 + 0.12 * run + 0.12 * charge - 0.235 * follow,
        wristY - squat,
        strike,
      ),
    ];
    for (const sign of [-1, 1]) {
      const handPos = sign === batting ? hand : free;
      const shoulder = [0.215 * sign, -1.22];
      const elbow = [
        0.35 * sign + 0.12 * handPos[0],
        -0.47 + handPos[1] * 0.47,
      ];
      line(c, skin, 0.14, shoulder, elbow);
      line(c, skin, 0.121, elbow, handPos);
      line(c, shirt, 0.18, shoulder, [
        (shoulder[0] + elbow[0]) * 0.5,
        (shoulder[1] + elbow[1]) * 0.5,
      ]);
    }
    oval(c, ink, 0, -0.748, 0.257, 0.102);
    fill(c, shade(c, -1.3, 0.61, shirt, ink), [
      [-0.286, -1.24],
      [-0.15, -1.32],
      [0.15, -1.32],
      [0.286, -1.24],
      [0.22, -0.76],
      [0.026, -0.714],
      [-0.227, -0.76],
    ]);
    fill(c, shirt, [
      [-0.195, -1.31],
      [0.084, -1.31],
      [0.238, -0.86],
      [0.167, -0.75],
      [-0.217, -0.783],
      [-0.24, -1.13],
    ]);
    for (const sign of [-1, 1])
      line(c, trim, 0.03, [0.194 * sign, -1.28], [0.294 * sign, -1.18]);
    c.textAlign = "center";
    c.fillStyle = cream;
    if (back) {
      c.save();
      c.scale(0.01, 0.01);
      c.font = "italic 900 21px Arial";
      c.fillText(shirtNumber(player.number), 0, -90);
      c.restore();
    } else line(c, accent, 0.036, [-0.19, -1.17], [0.19, -1.03]);
    oval(c, hair, 0, -1.505, 0.242, 0.246);
    for (const side of [-1, 1])
      oval(c, skin, side * 0.221, -1.466, 0.042, 0.057);
    if (back) {
      for (let i = -2; i <= 2; i++)
        oval(c, hair, i * 0.082, -1.402, 0.076, 0.087 - i * i * 0.008);
    } else {
      oval(c, skin, 0, -1.48, 0.203, 0.207);
      for (const sign of [-1, 1]) {
        oval(c, ink, 0.087 * sign, -1.485, 0.024, 0.036);
        oval(c, cream, 0.087 * sign, -1.5, 0.009);
      }
      line(c, hair, 0.012, [-0.049, -1.392], [0.049, -1.392]);
    }
    const light = !!custom || homeKit;
    if (cut <= 1) {
      oval(c, light ? cream : shirt, 0, -1.641, 0.264, 0.18);
      oval(c, light ? shirt : cream, 0, -1.566, 0.274, 0.048);
      oval(c, light ? cream : shirt, 0, -1.593, 0.262, 0.037);
      oval(c, accent, 0, -1.816, 0.03, 0.018);
      if (back && cut === 0) {
        oval(c, accent, 0, -1.518, 0.089, 0.052);
        for (let i = -2; i <= 2; i++)
          oval(
            c,
            hair,
            i * 0.029 + run * 0.044,
            -1.367,
            0.053,
            0.168 - i * i * 0.016,
          );
      } else if (back) oval(c, hair, 0, -1.572, 0.087, 0.045);
    } else {
      if (cut === 2) {
        oval(c, accent, 0, -1.767, 0.079, 0.047);
        oval(c, hair, 0, -1.839, 0.137, 0.093);
      }
      if (cut === 3)
        for (let j = 0; j < 11; j++) {
          const a = j * 0.3;
          oval(
            c,
            hair,
            0.203 * Math.cos(a),
            -1.654 - 0.143 * Math.sin(a),
            0.067,
            0.068,
          );
        }
      if (cut === 4)
        for (const d of [-1, 1]) {
          for (let j = 0; j < 8; j++)
            oval(
              c,
              hair,
              (0.205 + j * 0.006) * d,
              -1.438 + 0.035 * j,
              0.042 - j * 0.001,
              0.039,
            );
          oval(c, accent, 0.252 * d, -1.176, 0.034, 0.019);
          oval(c, hair, 0.255 * d, -1.132, 0.028, 0.04);
        }
      line(
        c,
        cut === 2 ? cream : shirt,
        0.093,
        [-0.214, -1.592],
        [0.214, -1.592],
      );
      line(
        c,
        cut === 2 ? shirt : cream,
        0.013,
        [-0.235, -1.571],
        [0.235, -1.571],
      );
      if (cut === 2 && !back) oval(c, cream, 0, -1.54, 0.263, 0.034);
    }
    const resting = batting * (1.03 - 0.55 * charge - 0.37 * follow);
    paddle(...hand, MathUtils.lerp(resting, angle, strike));
    for (const pt of [free, hand]) oval(c, skin, ...pt, 0.084);
    c.restore();
  }
  ball(m) {
    const { c } = this;
    const [x, y, s, d] = this.point(m.ball.x, m.ball.y, m.ball.z),
      r = Math.max(4, s * court.radius * 1.14);
    if (d < 0.1) return;
    if (m.live) {
      let last = [x, y];
      for (let j = this.trail.length - 1; j >= 0; j--) {
        const a = this.trail[j],
          age = m.clock - a.t;
        if (age < 0 || age > 0.14) continue;
        const side = m.world ? -1 : 1;
        const next = this.point(a.p.x * side, a.p.y, a.p.z * side);
        c.globalAlpha = 0.76 * (1 - age / 0.14);
        line(c, hex(colors[m.type]), r * (1 - age / 0.14), last, next);
        last = next;
      }
      c.globalAlpha = 1;
    }
    oval(c, "#0a214dcc", x, y, r + 1.2);
    oval(c, shade(c, y - r, r * 2, "#ffffab", "#b2e600"), x, y, r);
    if (r > 4.15) {
      for (let i = 0; i < 6; i++) {
        const a = (i * tau) / 6 + this.clock * 3;
        oval(
          c,
          "#606e13",
          x + Math.cos(a) * r * 0.66,
          y + Math.sin(a) * r * 0.66,
          r * 0.114,
        );
      }
      oval(c, "#728a09", x, y, r * 0.148);
    }
  }
  paint(m, guide, charge, otherCharge = 0) {
    const { cam, prefs } = this;
    const sky = m.mode === "cup" ? m.stage : (this.game.roomSky ?? prefs.sky);
    const venue = this.game.venue ?? prefs.venue;
    cam.updateMatrixWorld();
    this.vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    this.focal = (this.h * cam.projectionMatrix.elements[5]) / 2;
    this.background(sky);
    landmarks(this, venue, sky, this.layout === "play" || m.local ? m : null);
    this.floor(venue, sky);
    this.markings(m, guide);
    if (this.editor) {
      this.ring(m.you.pos.x, m.you.pos.z, 0.435, "#05173965");
      this.athlete(m, m.you, 0);
      return;
    }
    const actors = m.doubles ? [m.cpu, m.you, m.wing, m.mate] : [m.cpu, m.you];
    const objects = [{ z: 0, draw: () => this.net() }];
    for (const p of actors) {
      this.ring(p.pos.x, p.pos.z, 0.435, "#05173965");
      objects.push({
        z: p.pos.z,
        draw: () => this.athlete(m, p, p === m.you ? charge : otherCharge),
      });
    }
    this.ring(m.ball.x, m.ball.z, 0.123, "#0817348a");
    objects.sort((a, b) => a.z - b.z);
    for (const o of objects) o.draw();
    this.ball(m);
  }
}
