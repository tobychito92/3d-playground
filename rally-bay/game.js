import * as T from "three";
import { bay } from "./bay.js";
import { athlete } from "./athlete.js";
import { orb, group, ink, lime, pi, rod, batch } from "./art.js";
import { Match, colors, names } from "./match.mjs";
const $ = (s) => document.querySelector(s);
const game = new Match(),
  scene = new T.Scene(),
  cam = new T.PerspectiveCamera(50, 1, 0.04, 140);
const r = new T.WebGLRenderer({ antialias: true });
document.body.append(r.domElement);
r.shadowMap.enabled = true;
r.shadowMap.type = T.PCFSoftShadowMap;
let quality = 1,
  slowFrames = 0;
function resize() {
  cam.aspect = innerWidth / innerHeight;
  cam.fov = Math.max(48, Math.min(78, 49 / cam.aspect));
  cam.updateProjectionMatrix();
  r.setPixelRatio(
    Math.min(devicePixelRatio, 1.6, 1800 / innerWidth, 1550 / innerHeight) *
      quality,
  );
  r.setSize(innerWidth, innerHeight);
}
resize();
window.addEventListener("resize", resize);
bay(scene);
const me = athlete(scene, game.you, false),
  bot = athlete(scene, game.cpu, true);
let ball = group(scene);
orb(ball, 0xeaef00, 0, 0, 0, 0.103, 0.103, 0.103, 24);
for (let j = 0; j < 30; j++) {
  const y = 1 - (2 * (j + 0.5)) / 30,
    a = j * 2.4,
    r = Math.sqrt(1 - y * y);
  let v = [r * Math.cos(a), y, r * Math.sin(a)];
  rod(
    ball,
    0x707100,
    v.map((c) => c * 0.094),
    v.map((c) => c * 0.104),
    0.013,
    0.014,
    8,
  );
}
batch(ball, false).material.emissive.setHex(0x464500);
// Draw a faint marker only where a player or the net obscures the ball.
const marker = orb(scene, lime, 0, 0, 0, 0.115);
marker.material = new T.MeshBasicMaterial({
  color: lime,
  depthFunc: T.GreaterDepth,
  depthWrite: false,
  transparent: true,
  opacity: 0.65,
});
marker.renderOrder = 3;
let shadow = orb(scene, ink, 0, 0.013, 0, 0.102, 0.005, 0.065);
shadow.material = new T.MeshBasicMaterial({
  color: ink,
  transparent: true,
  opacity: 0.54,
});
let ring = new T.Mesh(
  new T.RingGeometry(0.32, 0.38, 48),
  new T.MeshBasicMaterial({ color: lime, side: T.DoubleSide }),
);
scene.add(ring);
ring.rotation.x = -pi / 2;
const trail = Array.from({ length: 12 }, (_, i) => {
  let m = orb(scene, lime, 0, 0, 0, 0.067 * (1 - i / 13));
  m.material = new T.MeshBasicMaterial({
    transparent: true,
    opacity: 0.68 * (1 - i / 12),
    depthWrite: false,
  });
  return m;
});
const buttons = [...document.querySelectorAll("[data-shot]")],
  keys = new Set(),
  bindings = { Space: "drive", KeyJ: "smash", KeyK: "drop", KeyL: "spin" };
let paused = false,
  held = null,
  joy = [0, 0],
  time = 0,
  prev = performance.now(),
  lastShots = 0,
  trailAge = 0;
const dialog = $("dialog"),
  axis = (a, b) => +(keys.has(a) || keys.has(b)),
  aim = () =>
    T.MathUtils.clamp(
      joy[0] + axis("KeyD", "ArrowRight") - axis("KeyA", "ArrowLeft"),
      -1,
      1,
    );
function reset() {
  keys.clear();
  held = null;
  joy = [0, 0];
  $("#stick").style.transform = "";
}
function pause() {
  paused = !paused;
  reset();
  $("#pause").innerHTML = paused
    ? "▶"
    : '<svg viewBox="0 0 20 20"><path d="M3 2h5v16H3zm9 0h5v16h-5z"/></svg>';
  $("#pause").ariaLabel = paused ? "繼續" : "暫停";
}
function press(type, id) {
  if (held || dialog.open) return;
  if (paused) {
    pause();
    return;
  }
  if (game.over) {
    game.input(type, 0, 0);
    return;
  }
  if (!game.live && ["drop", "smash"].includes(type)) {
    game.label = "請用平擊或旋轉球發球";
    return;
  }
  held = { type, id, start: performance.now() };
}
const power = () =>
  held ? Math.min(1, (performance.now() - held.start) / 800) : 0;
function release(id) {
  if (held?.id !== id) return;
  game.input(held.type, power(), aim());
  held = null;
}
$("#pause").onclick = pause;
let resume = false;
$("#help").onclick = () => {
  resume = !paused;
  if (resume) pause();
  dialog.showModal();
};
$("#close").onclick = () => dialog.close();
dialog.onclose = () => {
  if (resume) pause();
};
for (const btn of buttons) {
  btn.onclick = (e) => {
    if (e.detail === 0) {
      press(btn.dataset.shot, "click");
      release("click");
    }
  };
  btn.onpointerdown = (e) => {
    btn.setPointerCapture(e.pointerId);
    press(btn.dataset.shot, e.pointerId);
  };
  btn.onpointerup = (e) => release(e.pointerId);
  btn.onpointercancel = (e) => {
    if (held?.id === e.pointerId) held = null;
  };
  btn.oncontextmenu = (e) => e.preventDefault();
}
window.onkeydown = (e) => {
  if (dialog.open) return;
  keys.add(e.code);
  if (bindings[e.code]) {
    e.preventDefault();
    if (!e.repeat) press(bindings[e.code], e.code);
  }
  if (e.code === "Escape" && !e.repeat) pause();
};
window.onkeyup = (e) => {
  keys.delete(e.code);
  release(e.code);
};
window.onblur = () => {
  reset();
  if (game.live && !paused) pause();
};
const pad = $("#pad");
pad.onpointerdown = (e) => {
  pad.setPointerCapture(e.pointerId);
  pad.onpointermove(e);
};
pad.onpointermove = (e) => {
  if (!pad.hasPointerCapture(e.pointerId)) return;
  const a = pad.getBoundingClientRect(),
    d = a.width * 0.32;
  let x = (e.clientX - a.left - a.width / 2) / d,
    y = (e.clientY - a.top - a.height / 2) / d,
    n = Math.max(1, Math.hypot(x, y));
  joy = [x / n, y / n];
  $("#stick").style.transform =
    "translate(" + joy[0] * d + "px," + joy[1] * d + "px)";
};
pad.onlostpointercapture = () => {
  joy = [0, 0];
  $("#stick").style.transform = "";
};
function write(q, text) {
  if ($(q).textContent !== text) $(q).textContent = text;
}
function hud() {
  write("#you", game.score[0]);
  write("#cpu", game.score[1]);
  write(
    "#action",
    paused ? "繼續" : game.over ? "再玩" : game.live ? "平擊" : "發球",
  );
  let msg = game.label || "按住蓄力 · 放手發球";
  if (game.live) {
    msg =
      game.notice ||
      names[game.type] +
        (game.power > 0.8 ? "  MAX" : "") +
        "  ·  回合 " +
        game.shots;
    if (game.receiving)
      msg = game.canSmash
        ? "高波！ 可以扣殺"
        : game.legal && game.close
          ? "擊球！"
          : !game.bounced && game.shots === 2
            ? "等球彈一次"
            : !game.bounced && game.you.pos.z <= 2.13
              ? "禁區 · 等球彈地"
              : "追住黃圈";
  }
  if (held)
    msg =
      (game.receiving ? msg + " · " : "") +
      names[held.type] +
      "  " +
      Math.round(power() * 100) +
      "%";
  write("#tip", paused ? "暫停中" : msg);
  $("#meter").hidden = !held;
  if (held) $("#fill").style.width = power() * 100 + "%";
  for (let btn of buttons)
    btn.classList.toggle("active", btn.dataset.shot === held?.type);
}
function draw(now) {
  let dt = T.MathUtils.clamp((now - prev) / 1000, 0, 0.1);
  prev = now;
  if (game.live && !paused && dt > 0.05) {
    if (++slowFrames >= 12 && quality > 0.66) {
      quality *= 0.8;
      slowFrames = 0;
      resize();
    }
  } else slowFrames = 0;
  if (!paused || !lastShots) {
    if (paused) dt = 0;
    time += dt;
    const dx = aim(),
      dz = joy[1] + axis("KeyS", "ArrowDown") - axis("KeyW", "ArrowUp");
    for (let t = dt; t > 0; t -= 0.006) game.step(Math.min(t, 0.006), dx, dz);
    if (game.shots !== lastShots) {
      if (!game.live) held = null;
      trailAge = 0;
      lastShots = game.shots;
      for (let m of trail) {
        m.position.copy(game.ball);
        m.material.color.setHex(colors[game.type]);
      }
    }
    trailAge += dt;
    for (let i = trail.length - 1; i >= 0; i--) {
      let m = trail[i];
      m.visible = game.live && trailAge > 0.01;
      m.position.lerp(
        i ? trail[i - 1].position : game.ball,
        Math.min(1, dt * 76),
      );
    }
    me(time, dt, game.ball, power());
    bot(time, dt, game.ball, 0);
    ball.position.copy(game.ball);
    if (!game.live)
      ball.position.y += 0.018 * Math.sin(time * 3) + 0.12 * power();
    if (game.live) {
      ball.rotation.x += dt * 9;
      ball.rotation.y += dt * (game.type === "spin" ? 24 : 4);
    }
    marker.position.copy(game.ball);
    marker.visible = game.live;
    shadow.position.set(game.ball.x, 0.01, game.ball.z);
    ring.visible = game.live && game.receiving && !game.bounced;
    ring.position.set(game.target.x, 0.012, game.target.z);
    ring.scale.setScalar(1 + 0.1 * Math.sin(time * 10));
    const p = game.you.pos,
      portrait = cam.aspect < 0.85;
    cam.position.set(
      p.x * (portrait ? 0.74 : 0.52),
      portrait ? 4.25 : 3.28,
      p.z + (portrait ? 6.45 : 5.48),
    );
    cam.lookAt(
      p.x * (portrait ? 0.43 : 0.18),
      portrait ? 0.53 : 0.67,
      p.z - 4.1,
    );
  }
  hud();
  r.render(scene, cam);
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
