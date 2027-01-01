import * as T from "three";
import { colors } from "./physics.mjs";
const { clamp, damp } = T.MathUtils;

// Both renderers use this camera and the same world-space aim point.
export class CourtCamera {
  constructor(game, prefs) {
    this.game = game;
    this.prefs = prefs;
    this.cam = new T.PerspectiveCamera(48, 1, 0.05, 140);
    this.clock = 0;
    this.scale = 1;
    this.slow = 0;
    this.fast = 0;
    this.shake = 0;
    this.focus = new T.Vector3();
    this.pos = new T.Vector3();
  }
  get motion() {
    return this.prefs.motion;
  }
  get lite() {
    return (
      this.prefs.quality === 0 ||
      (this.prefs.quality === 1 && this.scale < 0.77)
    );
  }
  adjust(dt) {
    if (this.prefs.quality !== 1) return;
    if (dt > 0.046) {
      this.slow++;
      this.fast = 0;
    } else if (dt < 0.021) {
      this.fast++;
      this.slow = Math.max(0, this.slow - 1);
    } else {
      this.fast = 0;
      this.slow = 0;
    }
    if (this.slow >= 15 && this.scale > 0.61) {
      this.scale = Math.max(0.6, this.scale * 0.84);
      this.slow = 0;
      this.resize(false);
    } else if (this.fast > 210 && this.scale < 1) {
      this.scale = Math.min(1, this.scale + 0.1);
      this.fast = 0;
      this.resize(false);
    }
  }
  resetReplay() {
    this.layout = "";
    this.lastAngle = -1;
  }
  replayCamera(m) {
    const cam = this.cam,
      w = innerWidth,
      h = innerHeight;
    const portrait = w / h < 0.92;
    const angle = this.angle || 0;
    if (this.layout === "replay" && this.lastAngle === angle && angle !== 2)
      return;
    this.lastAngle = angle;
    this.layout = "replay";
    cam.zoom = 1;
    cam.clearViewOffset();
    cam.aspect = w / h;
    cam.fov = portrait ? 71 : 54;
    cam.updateProjectionMatrix();
    if (angle === 2) {
      cam.position.set(m.ball.x + 3, 3.6, m.ball.z + 4.6);
      cam.lookAt(m.ball.x, 0.6, m.ball.z);
      return;
    }
    if (angle === 1) {
      cam.position.set(0, portrait ? 17 : 15, 0.01);
      cam.lookAt(0, 0, 0);
    } else {
      cam.position.set(
        portrait ? 1.05 : 5.1,
        portrait ? 9.75 : 6.9,
        portrait ? 12.9 : 11.92,
      );
      cam.lookAt(0, 0.48, 2.5);
    }
    // Fit both baselines to the space between the title and transport,
    // including room for heads on the far side and shoes behind the line.
    cam.updateMatrixWorld();
    const bounds = new T.Box3(),
      point = new T.Vector3();
    for (const x of [-3.36, 3.36])
      for (const z of [-7.5, 7.5])
        for (const y of [0, 2.14])
          bounds.expandByPoint(point.set(x, y, z).project(cam));
    const top =
      1 -
      2 * Math.min(0.21, Math.max(0.077, (h <= 510 && w > h ? 51 : 70) / h));
    const bottom =
      -1 +
      2 * Math.min(0.35, Math.max(0.13, (h <= 510 && w > h ? 90 : 122) / h));
    const { min, max } = bounds;
    cam.zoom = Math.min(
      1.92 / (max.x - min.x),
      (top - bottom) / (max.y - min.y),
    );
    const dx = (-cam.zoom * (min.x + max.x)) / 2;
    const dy = (top + bottom - cam.zoom * (min.y + max.y)) / 2;
    cam.setViewOffset(w, h, (-dx * w) / 2, (dy * h) / 2, w, h);
  }
  halves(dt, inputs) {
    const w = innerWidth,
      h = innerHeight,
      wide = w > h;
    const a = wide ? Math.floor(w / 2) : w,
      b = wide ? h : Math.floor(h / 2);
    if (
      this.panes?.[1].rig.game !== this.game.other ||
      this.panes[0].w !== a ||
      this.panes[0].h !== b ||
      this.panes[1].w !== (wide ? w - a : w) ||
      this.panes[1].h !== (wide ? h : h - b)
    ) {
      this.panes = [
        { x: 0, y: 0, w: a, h: b, rig: new CourtCamera(this.game, this.prefs) },
        {
          x: wide ? a : 0,
          y: wide ? 0 : b,
          w: wide ? w - a : w,
          h: wide ? h : h - b,
          rig: new CourtCamera(this.game.other, this.prefs),
        },
      ];
    }
    this.layout = "split";
    for (let i = 0; i < 2; i++) {
      const pane = this.panes[i],
        rig = pane.rig;
      rig.clock = this.clock;
      rig.shake = this.shake;
      rig.camera(dt, false, false, pane);
      const { held, charge, aim } = inputs[i];
      pane.guide = rig.guide(held, charge, aim);
    }
    this.shake = damp(this.shake, 0, 19, dt);
    return this.panes;
  }
  camera(dt, home, kit, pane) {
    const { cam, pos, focus, game: m } = this;
    const w = pane?.w ?? innerWidth,
      h = pane?.h ?? innerHeight,
      portrait = w <= h;
    if (kit && this.editor?.bounds) {
      // Place the athlete in the free rectangle beside or above the
      // controls. Keep the same physical framing as the screen rotates.
      const { zoom, bounds } = this.editor;
      const p = m.you.pos,
        y = zoom ? 1.445 : 0.95,
        d = 3.36;
      const coverage = Math.max(
        ((zoom ? 1.21 : 2.24) * h) / bounds.h,
        ((zoom ? 1.36 : 1.91) * h) / bounds.w,
      );
      cam.zoom = 1;
      cam.fov = (2 * Math.atan(coverage / (2 * d)) * 180) / Math.PI;
      cam.setViewOffset(w, h, w / 2 - bounds.x, h / 2 - bounds.y, w, h);
      cam.position.set(p.x, y + 0.09, p.z + d);
      cam.lookAt(p.x, y, p.z);
      this.layout = "kit";
      return;
    }
    const layout = kit ? "kit" : home ? "home" : "play";
    const change = layout !== this.layout;
    if (change) {
      this.layout = layout;
      cam.zoom = 1;
      cam.clearViewOffset();
      cam.aspect = w / h;
      if (home) {
        cam.fov = kit
          ? portrait
            ? 69
            : 48
          : portrait
            ? 66
            : clamp(62 / cam.aspect, 45, 56);
        cam.setViewOffset(
          w,
          h,
          portrait ? 0 : -w * (kit ? 0.16 : 0.087),
          portrait ? 0.21 * h : 0,
          w,
          h,
        );
      } else {
        // Keep high lobs below the score strip on short landscape screens.
        const safeFov = 48 + clamp((532 - h) * 0.072, 0, 14);
        cam.fov = pane
          ? clamp(49 / cam.aspect, Math.max(55, safeFov), 78)
          : clamp(53 / cam.aspect, safeFov, 78);
        cam.updateProjectionMatrix();
      }
    }
    const p = m.you.pos;
    if (home) {
      const drift =
        this.motion && !kit ? 0.205 * Math.sin(this.clock * 0.22) : 0;
      if (kit) {
        pos.set(0.6 + drift, 1.53, portrait ? 10.43 : 9.79);
        focus.set(1.15, 0.97, 7.05);
      } else if (portrait) {
        pos.set(0.94 + drift * 0.44, 2.48, 11.89);
        focus.set(0.74, 1.01, 3.54);
      } else {
        pos.set(-0.34 + drift, 2.24, 11.55);
        focus.set(-0.18, 1, 3.12);
      }
    } else {
      const narrow = cam.aspect < 0.92,
        wide = cam.aspect > 1.95;
      const ballX = m.live ? m.ball.x : 0;
      pos.set(
        p.x * (narrow ? 0.66 : 0.56),
        narrow ? 5.76 : wide ? 3.06 : 3.42,
        p.z + (narrow ? 6.72 : wide ? 5.57 : 5.92),
      );
      focus.set(
        p.x * (narrow ? 0.19 : 0.17) + ballX * (narrow ? 0.21 : 0.053),
        narrow ? 0.25 : 0.47 + clamp(m.ball.y - 1.95, 0, 2.7) * 0.34,
        p.z - 4.04,
      );
    }
    if (pane) {
      const narrow = cam.aspect < 0.88;
      pos.set(p.x * 0.51, narrow ? 5.55 : 4.21, p.z + (narrow ? 7.36 : 6.68));
      focus.set(
        p.x * 0.2 + (m.live ? m.ball.x * 0.106 : 0),
        0.47 + clamp(m.ball.y - 2.25, 0, 3) * 0.32,
        p.z - 4.52,
      );
    }
    if (m.doubles && !home) {
      pos.set(p.x * 0.25, portrait ? 6.45 : 5.1, portrait ? 14.9 : 14.2);
      focus.set(0, 0.45, 2.8);
    }
    const follow = change || !this.motion ? 1 : 1 - Math.exp(-dt * 10.5);
    cam.position.lerp(pos, follow);
    this.shake = damp(this.shake, 0, 19, dt);
    if (!this.sight) this.sight = focus.clone();
    this.sight.lerp(focus, follow);
    cam.lookAt(
      this.sight.x + Math.cos(this.clock * 137) * this.shake,
      this.sight.y + Math.sin(this.clock * 117) * this.shake,
      this.sight.z,
    );
  }
  guide(held, charge, aim) {
    const m = this.game;
    let guide = null;
    if (held && m.live && m.receiving) {
      guide = m.aim(held, charge, aim);
      guide.color = colors[held];
    }
    if (held && m.phase === "ready" && !m.server) {
      const side = -Math.sign(m.you.pos.x);
      guide = {
        x: side * (1.65 + side * aim * 0.94),
        z: -4.56 - charge * 1.34,
        color: colors[held],
      };
    }
    return guide;
  }
}
