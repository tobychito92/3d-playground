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
    this.lastReplayShot = -1;
  }
  replayCamera(m) {
    const cam = this.cam;
    const portrait = cam.aspect < 0.92;
    if (this.layout !== "replay") {
      cam.clearViewOffset();
      cam.aspect = innerWidth / innerHeight;
      cam.fov = portrait ? 71 : 54;
      cam.updateProjectionMatrix();
      this.layout = "replay";
    }
    cam.position.set(
      portrait ? 1.05 : 5.1,
      portrait ? 9.75 : 6.9,
      portrait ? 12.9 : 11.92,
    );
    cam.lookAt(m.ball.x * 0.15, 0.48, 2.5);
    if (this.angle === 1) {
      cam.position.set(0, portrait ? 17 : 15, 0.01);
      cam.lookAt(0, 0, 0);
    }
    if (this.angle === 2) {
      cam.position.set(m.ball.x + 3, 3.6, m.ball.z + 4.6);
      cam.lookAt(m.ball.x, 0.6, m.ball.z);
    }
  }
  camera(dt, home, kit) {
    const { cam, pos, focus, game: m } = this;
    const w = innerWidth,
      h = innerHeight,
      portrait = w <= h;
    const layout = kit ? "kit" : home ? "home" : "play";
    const change = layout !== this.layout;
    if (change) {
      this.layout = layout;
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
        cam.fov = clamp(53 / cam.aspect, safeFov, 78);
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
