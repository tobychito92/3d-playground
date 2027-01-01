import { gear } from "./career.mjs";
import * as T from "three";
import { bay } from "./bay.js";
import { athlete } from "./athlete.js";
import { effects } from "./effects.js";
import { CourtCamera } from "./court-camera.js";
export class View extends CourtCamera {
  constructor(game, prefs, canvas, context) {
    super(game, prefs);
    const scene = (this.scene = new T.Scene());
    const r = (this.r = new T.WebGLRenderer({
      canvas,
      context,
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
    this.staticTheme = -1;
    r.domElement.addEventListener("webglcontextrestored", () => {
      this.staticTheme = -1;
      this.resize();
    });
    this.resize();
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
      bat =
        cpu || this.game.online || this.game.daily ? 0 : this.prefs.career.bat;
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
  drawReplay(m, dt) {
    const { cam, prefs } = this;
    this.replayCamera(m);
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
    this.render(theme + 3 * (this.game.venue ?? prefs.venue));
  }
  draw(dt, home, kit, held, charge, aim) {
    const { game: m, prefs, cam } = this;
    this.clock += dt;
    const t = this.clock;
    this.camera(dt, home, kit);
    this.env.spectators(t, m);
    const theme =
      !home && m.mode === "cup" ? m.stage : (m.roomSky ?? prefs.sky);
    this.env.update(
      t,
      theme,
      cam,
      m.venue ?? prefs.venue,
      this.lite,
      home ? null : m,
    );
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
    this.fx.update(m, t, dt, cam, charge, this.guide(held, charge, aim));
    this.render(theme + 3 * (m.venue ?? prefs.venue));
  }
}
