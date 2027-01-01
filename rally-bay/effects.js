import * as T from "three";
import {
  orb,
  group,
  rod,
  batch,
  softShadow,
  texture,
  label,
  pi,
  lime,
} from "./art.js";
import { colors, court } from "./physics.mjs";
function disc(scene, inner, outer, color, opacity) {
  const o = new T.Mesh(
    new T.RingGeometry(inner, outer, 72),
    new T.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      depthWrite: false,
    }),
  );
  scene.add(o);
  o.rotation.x = -pi / 2;
  o.position.y = 0.017;
  return o;
}
function pickle(scene) {
  const ball = group(scene);
  orb(ball, 0xebff16, 0, 0, 0, 0.084, 0.084, 0.084, 24);
  for (let j = 0; j < 32; j++) {
    const y = 1 - (2 * (j + 0.5)) / 32,
      a = j * 2.4,
      r = Math.sqrt(1 - y * y);
    const v = [r * Math.cos(a), y, r * Math.sin(a)];
    rod(
      ball,
      0x627605,
      v.map((c) => c * 0.08),
      v.map((c) => c * 0.085),
      0.012,
      0.011,
      8,
    );
  }
  const mesh = batch(ball, false);
  mesh.material.emissive.setHex(0x393c02);
  const edge = orb(ball, 0xdfff32, 0, 0, 0, 0.094);
  edge.material = new T.MeshBasicMaterial({
    color: 0xf6ff65,
    side: T.BackSide,
  });
  // The greater-depth shell lets the player track a ball behind their own body.
  const marker = orb(ball, lime, 0, 0, 0, 0.101);
  marker.material = new T.MeshBasicMaterial({
    color: lime,
    depthFunc: T.GreaterDepth,
    depthWrite: false,
    transparent: true,
    opacity: 0.7,
  });
  marker.renderOrder = 5;
  const shadow = softShadow(scene, 0.36, 0.36, 0.79);
  return (game, t, dt, charge, far) => {
    const p = ball.position,
      b = game.ball;
    p.copy(b);
    if (game.phase === "ready")
      p.y +=
        0.012 * Math.sin(t * 2.7) +
        (game.server && !game.local ? 0 : 0.125 * charge);
    if (game.strike) {
      const elapsed = game.clock - game.strike.clock;
      ball.rotation.x = elapsed * (game.receiving ? 1 : -1) * 13;
      ball.rotation.y = elapsed * (game.type === "spin" ? 34 : 6);
    } else if (game.live) {
      ball.rotation.x += dt * (game.receiving ? 1 : -1) * 13;
      ball.rotation.y += dt * (game.type === "spin" ? 34 : 6);
    }
    edge.visible = marker.visible = game.live;
    const scale = game.live ? 1 + Math.max(0, far ? p.z : -p.z) * 0.057 : 1;
    ball.scale.setScalar(scale);
    shadow.position.set(p.x, 0.011, p.z);
    shadow.scale.setScalar(0.76 + p.y * 0.18);
    shadow.material.opacity = 0.83 - p.y * 0.11;
  };
}
// Screen-facing tapered strip using time-stamped flight samples.
function ribbon(scene) {
  const count = 28;
  const geo = new T.BufferGeometry(),
    arr = new Float32Array(count * 6),
    c = new Float32Array(count * 8);
  const ind = [];
  for (let i = 0; i < count - 1; i++) {
    const j = i * 2;
    ind.push(j, j + 1, j + 2, j + 1, j + 3, j + 2);
  }
  geo.setIndex(ind);
  geo.setAttribute("position", new T.BufferAttribute(arr, 3));
  geo.setAttribute("color", new T.BufferAttribute(c, 4));
  const mat = new T.MeshBasicMaterial({
    transparent: true,
    depthWrite: false,
    vertexColors: true,
    side: T.DoubleSide,
  });
  const o = new T.Mesh(geo, mat);
  o.frustumCulled = false;
  scene.add(o);
  const samples = Array.from({ length: count }, () => new T.Vector3());
  const times = new Float64Array(count),
    tangent = new T.Vector3(),
    view = new T.Vector3();
  let n = 0;
  return {
    reset(type) {
      n = 0;
      mat.color.set(colors[type]);
    },
    sample(m) {
      if (n && m.clock - times[0] < 0.005) return;
      n = Math.min(count, n + 1);
      for (let i = n - 1; i > 0; i--) {
        samples[i].copy(samples[i - 1]);
        times[i] = times[i - 1];
      }
      samples[0].copy(m.ball);
      times[0] = m.clock;
    },
    draw(m, cam, far) {
      o.visible = m.live && n >= 2;
      if (!o.visible) return;
      const eye = cam.position.clone();
      if (far) {
        eye.x *= -1;
        eye.z *= -1;
      }
      const len = m.type === "smash" ? 0.157 : 0.122;
      for (let i = 0; i < n; i++) {
        const fade = Math.max(0, 1 - (m.clock - times[i]) / len);
        const p = samples[i],
          white = 1;
        tangent.subVectors(
          samples[Math.max(0, i - 1)],
          samples[Math.min(n - 1, i + 1)],
        );
        view
          .subVectors(eye, p)
          .cross(tangent)
          .normalize()
          .multiplyScalar(fade * (m.type === "smash" ? 0.085 : 0.053));
        geo.attributes.position.setXYZ(
          2 * i,
          p.x - view.x,
          p.y - view.y,
          p.z - view.z,
        );
        geo.attributes.position.setXYZ(
          2 * i + 1,
          p.x + view.x,
          p.y + view.y,
          p.z + view.z,
        );
        for (let j = 0; j < 2; j++)
          geo.attributes.color.setXYZW(
            i * 2 + j,
            white,
            white,
            white,
            fade ** 1.2 * 0.82,
          );
      }
      geo.setDrawRange(0, (n - 1) * 6);
      geo.attributes.position.needsUpdate =
        geo.attributes.color.needsUpdate = true;
    },
  };
}
function target(scene) {
  const mat = texture(512, 512, (c, w, h) => {
    c.translate(w * 0.5, h * 0.5);
    for (let [r, col] of [
      [253, "#ffffff"],
      [243, "#ff5336"],
      [193, "#fff7e2"],
      [163, "#ff5336"],
      [115, "#fff7e2"],
      [102, "#ffab20"],
      [48, "#fff7e2"],
    ]) {
      c.fillStyle = col;
      c.beginPath();
      c.arc(0, 0, r, 0, pi * 2);
      c.fill();
    }
  });
  const aim = label(scene, mat, 0, 0.017, 0, 2, 2);
  aim.rotation.x = -pi / 2;
  aim.material.opacity = 0.87;
  const pulse = disc(scene, 0.98, 1.02, 0xffd44e, 0.67);
  return (m, t) => {
    aim.visible = pulse.visible = !!m.goal;
    if (!aim.visible) return;
    aim.scale.setScalar(m.goalSize);
    pulse.scale.setScalar(m.goalSize * (1.08 + 0.05 * Math.sin(t * 6)));
    aim.position.set(m.goal[0], 0.015, -m.goal[1]);
    pulse.position.copy(aim.position);
  };
}
function sparkles(scene) {
  const num = 18;
  const g = new T.BufferGeometry(),
    pos = new Float32Array(num * 3),
    vec = new Float32Array(num * 3);
  g.setAttribute("position", new T.BufferAttribute(pos, 3));
  const points = new T.Points(
    g,
    new T.PointsMaterial({
      transparent: true,
      opacity: 1,
      size: 0.066,
      depthWrite: false,
    }),
  );
  points.frustumCulled = false;
  scene.add(points);
  let since = -1,
    center = new T.Vector3(),
    strength;
  return {
    burst(now, p, type) {
      center.copy(p);
      since = now;
      strength = type === "smash" ? 1.6 : 1;
      points.material.color.set(colors[type]);
      for (let i = 0; i < num; i++) {
        const a = (i * pi * 2) / num,
          s = 1.45 + (i % 4) * 0.68;
        vec[i * 3] = Math.cos(a) * s;
        vec[i * 3 + 1] = Math.sin(a) * s;
        vec[i * 3 + 2] = Math.sin(a * 3) * 1.96;
      }
    },
    clear() {
      since = -1;
    },
    draw(t) {
      const d = t - since;
      points.visible = d < 0.235 && d >= 0;
      if (!points.visible) return;
      const step = d * strength * (1 - d * 1.6);
      for (let i = 0; i < num; i++)
        g.attributes.position.setXYZ(
          i,
          center.x + vec[i * 3] * step,
          center.y + vec[i * 3 + 1] * step - d * d * 3,
          center.z + vec[i * 3 + 2] * step,
        );
      g.attributes.position.needsUpdate = true;
      points.material.opacity = 1 - d / 0.235;
    },
  };
}
export function effects(scene) {
  const ball = pickle(scene),
    path = ribbon(scene),
    bullseye = target(scene),
    sparks = sparkles(scene);
  const land = disc(scene, 0.326, 0.386, lime, 1),
    inside = disc(scene, 0, 0.33, lime, 0.17);
  const aim = disc(scene, 0.212, 0.271, 0xffffff, 0.95),
    dot = disc(scene, 0, 0.069, 0xffffff, 0.95);
  const splash = disc(scene, 0.86, 1, 0xffffff, 0.76);
  let bounce = -1;
  return {
    sample: path.sample,
    endReplay() {
      bounce = -1;
      path.reset("drive");
      sparks.clear();
    },
    replay(m, t) {
      path.reset(m.type);
      for (const sample of m.trail) path.sample(sample);
      path.sample(m);
      sparks.burst(t - (m.clock - m.strike.clock), m.strike.ball, m.type);
      bounce = m.impact ? t - m.bounceAge : -1;
      if (m.impact)
        splash.position.set(m.impact.point.x, 0.013, m.impact.point.z);
    },
    hit(m, t) {
      path.reset(m.type);
      path.sample(m);
      sparks.burst(t, m.ball, m.type);
    },
    bounce(m, t) {
      bounce = t;
      splash.position.set(m.landing.x, 0.013, m.landing.z);
    },
    update(m, t, dt, cam, charge, guide, far = false) {
      ball(m, t, dt, charge, far);
      path.draw(m, cam, far);
      bullseye(m, t);
      sparks.draw(t);
      land.visible = inside.visible =
        m.live && m.receiving !== far && !m.bounced;
      if (land.visible) {
        land.position.set(m.target.x, 0.014, m.target.z);
        inside.position.copy(land.position);
        land.scale.setScalar(1 + 0.09 * Math.sin(t * 9));
      }
      aim.visible = dot.visible = !!guide;
      if (guide) {
        const side = far ? -1 : 1;
        aim.position.set(side * guide.x, 0.029, side * guide.z);
        dot.position.copy(aim.position);
        aim.material.color.set(guide.color);
        dot.material.color.set(guide.color);
      }
      const age = t - bounce;
      splash.visible = age < 0.35;
      splash.scale.setScalar(0.084 + age * 0.93);
      splash.material.opacity = Math.max(0, 0.93 - age * 2.75);
    },
  };
}
