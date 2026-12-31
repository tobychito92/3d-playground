import { gear } from "./career.mjs";
import * as T from "three";
import { bay } from "./bay.js";
import { athlete } from "./athlete.js";
import { effects } from "./effects.js";
import { colors } from "./physics.mjs";
const { clamp, damp } = T.MathUtils;
export class View {
  constructor(game, prefs) {
    this.game = game;
    this.prefs = prefs;
    const scene = (this.scene = new T.Scene());
    this.cam = new T.PerspectiveCamera(48, 1, 0.05, 140);
    const r = (this.r = new T.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    }));
    r.domElement.ariaLabel = "Rally Bay 3D 匹克球場";
    r.shadowMap.enabled = true;
    r.shadowMap.type = T.PCFSoftShadowMap;
    document.body.append(r.domElement);
    this.env = bay(scene);
    this.playerCache = [new Map(), new Map()];
    this.fx = effects(scene);
    this.clock = 0;
    this.scale = 1;
    this.slow = 0;
    this.fast = 0;
    this.shake = 0;
    this.focus = new T.Vector3();
    this.pos = new T.Vector3();
    this.staticTheme = -1;
    r.domElement.addEventListener("webglcontextrestored", () => {
      this.staticTheme = -1;
      this.resize();
    });
    this.resize();
    window.addEventListener("resize", () => this.resize());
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
  render(theme) {
    // Directional light and the deck never move during a game. A single
    // clean shadow map survives camera moves, a kit change and replay.
    const shadows = this.r.shadowMap;
    shadows.autoUpdate = !this.lite;
    if (shadows.autoUpdate) this.staticTheme = -1;
    if (shadows.autoUpdate || this.staticTheme === theme) {
      this.r.render(this.scene, this.cam);
      return;
    }
    const dynamic = [];
    this.scene.traverseVisible((o) => {
      if (o.isMesh && o.castShadow && !o.userData.environmentShadow) {
        o.castShadow = false;
        dynamic.push(o);
      }
    });
    shadows.needsUpdate = true;
    try {
      this.r.render(this.scene, this.cam);
      this.staticTheme = theme;
    } finally {
      for (const o of dynamic) o.castShadow = true;
    }
  }
  resize(forceLayout = true) {
    const { r, prefs, cam } = this,
      w = innerWidth,
      h = innerHeight;
    const max = prefs.quality === 0 ? 1100 : prefs.quality === 2 ? 2736 : 2100;
    const pixel = Math.min(
      devicePixelRatio,
      prefs.quality === 0 ? 1 : prefs.quality === 2 ? 2.3 : 1.8,
      max / w,
      max / h,
    );
    r.setPixelRatio(pixel * (prefs.quality === 1 ? this.scale : 1));
    r.setSize(w, h);
    cam.aspect = w / h;
    if (forceLayout) this.layout = "";
  }
  // Small fixed set of kits. Keep the geometry for each once it is used.
  outfit(id, cpu) {
    const cache = this.playerCache[+cpu];
    const look = id,
      bat = cpu || this.game.online ? 0 : this.prefs.career.bat;
    id += bat * 5;
    if (!cache.has(id))
      cache.set(id, athlete(this.scene, cpu, look, gear[bat][3]));
    for (const [i, fn] of cache) fn.root.visible = i === id;
    return cache.get(id);
  }
  team(m, dt) {
    if (m.doubles) {
      this.teamCache ??= new Map();
      const id = this.prefs.kit === 2 ? 0 : 2,
        look = m.level === 0 ? 2 : 0;
      for (const [k, f] of this.teamCache) f.root.visible = false;
      if (!this.teamCache.has(id))
        this.teamCache.set(id, athlete(this.scene, false, id, 0, true));
      if (!this.teamCache.has(look + 5))
        this.teamCache.set(look + 5, athlete(this.scene, true, look, 0, true));
      this.extras = [this.teamCache.get(id), this.teamCache.get(look + 5)];
    }
    this.extras?.forEach((fn, i) => {
      fn.root.visible = m.doubles;
      if (m.doubles)
        fn(
          i ? m.wing : m.mate,
          m.clock,
          dt,
          m.ball,
          0,
          false,
          m.receiving !== !!i,
        );
    });
  }
  event(what, m) {
    if (what === "hit") {
      this.fx.hit(m, this.clock);
      if (m.type === "smash" && this.motion)
        this.shake = m.receiving ? 0.026 : 0.047;
    }
    if (what === "bounce") this.fx.bounce(m, this.clock);
    if (what === "cord" || (what === "point" && m.label.startsWith("落網")))
      this.env.bump(this.clock, m.ball.x, m.receiving ? 1 : -1);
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
  drawReplay(m, dt) {
    const { cam, prefs } = this;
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
    if (this.lastReplayShot !== m.shots) {
      this.lastReplayShot = m.shots;
      this.fx.reset(m.type);
    }
    this.fx.sample(m);
    this.clock += dt;
    const theme = m.mode === "cup" ? m.stage : (this.game.roomSky ?? prefs.sky);
    this.env.update(
      this.clock,
      theme,
      cam,
      this.game.venue ?? prefs.venue,
      this.lite,
    );
    this.outfit(prefs.kit, false)(
      m.you,
      m.clock,
      dt,
      m.ball,
      0,
      false,
      m.receiving,
    );
    this.outfit(m.level, true)(
      m.cpu,
      m.clock,
      dt,
      m.ball,
      0,
      false,
      !m.receiving && !m.drill,
    );
    this.team(m, dt);
    this.fx.update(m, this.clock, dt, cam, 0, null);
    this.render(theme);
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
        cam.fov = clamp(53 / cam.aspect, 48, 78);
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
        narrow ? 4.49 : wide ? 3.06 : 3.42,
        p.z + (narrow ? 7.6 : wide ? 5.57 : 5.92),
      );
      focus.set(
        p.x * (narrow ? 0.19 : 0.17) + ballX * (narrow ? 0.115 : 0.053),
        narrow ? 0.68 : 0.47 + clamp(m.ball.y - 1.95, 0, 2.7) * 0.34,
        p.z - 4.04,
      );
    }
    if (m.doubles && !home) {
      pos.set(p.x * 0.25, 5.1, portrait ? 15.8 : 14.2);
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
  draw(dt, home, kit, held, charge, aim) {
    const { game: m, prefs, cam } = this;
    this.clock += dt;
    const t = this.clock;
    this.camera(dt, home, kit);
    this.env.spectators(t, m);
    const theme =
      !home && m.mode === "cup" ? m.stage : (m.roomSky ?? prefs.sky);
    this.env.update(t, theme, cam, m.venue ?? prefs.venue, this.lite);
    const me = this.outfit(prefs.kit, false),
      cpu = this.outfit(m.level, true);
    me(
      m.you,
      t,
      dt,
      m.ball,
      m.server && !m.live ? 0 : charge,
      m.phase === "ready" && !m.server,
      m.live && m.receiving,
      held,
    );
    cpu(
      m.cpu,
      t,
      dt,
      m.ball,
      0,
      m.phase === "ready" && !!m.server,
      m.live && !m.receiving && !m.drill,
    );
    this.team(m, dt);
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
    this.fx.update(m, t, dt, cam, charge, guide);
    this.render(theme);
  }
}
