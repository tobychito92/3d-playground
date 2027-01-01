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
    this.fill = new T.DirectionalLight(0xfff2ea, 0);
    this.fill.position.set(1.3, 1.82, 6);
    this.fill.visible = false;
    scene.add(this.fill);
    this.playerCache = [new Map(), new Map()];
    this.action = new T.Group();
    scene.add(this.action);
    this.effectsLayer = new T.Group();
    this.action.add(this.effectsLayer);
    this.fx = effects(this.effectsLayer);
    this.staticTheme = -1;
    r.domElement.addEventListener("webglcontextrestored", () => {
      this.staticTheme = -1;
      this.resize();
    });
    this.resize();
  }
  render(theme, cam = this.cam, staticOnly = this.lite) {
    // Directional light and the deck never move during a game. A single
    // clean shadow map survives camera moves, a kit change and replay.
    const shadows = this.r.shadowMap;
    shadows.autoUpdate = !staticOnly;
    if (shadows.autoUpdate) this.staticTheme = -1;
    if (shadows.autoUpdate || this.staticTheme === theme) {
      this.r.render(this.scene, cam);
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
      this.r.render(this.scene, cam);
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
  // Each kit and bat combination holds one current look. Replacement
  // releases its GPU resources, while number changes repaint in place.
  outfit(id, cpu) {
    const { prefs, game } = this,
      cache = this.playerCache[+cpu];
    const custom = cpu
      ? game.local || this.editor?.index === 1
        ? prefs.players[1]
        : null
      : prefs.players[0];
    const look = cpu && custom ? prefs.kit2 : id;
    const bat =
      cpu || game.online || game.daily || game.local ? 0 : prefs.career.bat;
    const index = look + bat * 5 + (custom && cpu ? 50 : 0);
    const cut = custom ? custom.cut * 100 + custom.skin * 10 + custom.hair : -1;
    let rig = cache.get(index);
    if (rig?.cut !== cut) {
      rig?.dispose();
      rig = athlete(this.action, cpu, look, gear[bat][3], false, custom);
      rig.cut = cut;
      cache.set(index, rig);
    }
    if (custom) rig.setNumber(custom.number);
    for (const [k, fn] of cache) fn.root.visible = k === index;
    rig.root.rotation.y = cpu ? Math.PI : 0;
    return rig;
  }
  team(m, dt) {
    if (m.doubles) {
      this.teamCache ??= new Map();
      const id = this.prefs.kit === 2 ? 0 : 2,
        look = m.level === 0 ? 2 : 0;
      for (const [k, f] of this.teamCache) f.root.visible = false;
      if (!this.teamCache.has(id))
        this.teamCache.set(id, athlete(this.action, false, id, 0, true));
      if (!this.teamCache.has(look + 5))
        this.teamCache.set(look + 5, athlete(this.action, true, look, 0, true));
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
    this.fill.visible = false;
    this.effectsLayer.visible = true;
    const { cam, prefs } = this;
    this.replayCamera(m);
    this.fx.replay(m, this.clock + dt);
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
  drawLocal(dt, inputs) {
    this.fill.visible = false;
    this.effectsLayer.visible = true;
    const { game: m, r, prefs, action } = this;
    const theme = prefs.sky,
      venue = prefs.venue;
    this.clock += dt;
    const panes = this.halves(dt, inputs);
    const lite = prefs.quality !== 2;
    this.env.spectators(this.clock, m);
    this.team(m, dt);
    for (let i = 0; i < 2; i++) {
      const state = panes[i].rig.game;
      this.outfit(i ? m.level : prefs.kit, !!i)(
        i ? m.cpu : m.you,
        this.clock,
        dt,
        m.ball,
        inputs[i].charge,
        state.phase === "ready" && !state.server,
        state.live && state.receiving,
        inputs[i].held,
      );
    }
    // Only the play layer changes orientation for the opposite end. Share
    // the venue, player meshes, shadow atlas, ball and all transient effects.
    r.setScissorTest(true);
    try {
      for (let i = 0; i < 2; i++) {
        const { x, y, w, h, rig, guide } = panes[i];
        const bottom = innerHeight - y - h;
        r.setViewport(x, bottom, w, h);
        r.setScissor(x, bottom, w, h);
        action.rotation.y = i * Math.PI;
        this.env.update(this.clock, theme, rig.cam, venue, lite, m);
        const charge = inputs[m.server].charge;
        this.fx.update(m, this.clock, i ? 0 : dt, rig.cam, charge, guide, !!i);
        this.render(theme + 3 * venue, rig.cam, lite);
      }
    } finally {
      action.rotation.y = 0;
      r.setScissorTest(false);
      r.setViewport(0, 0, innerWidth, innerHeight);
    }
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
    this.effectsLayer.visible = !kit;
    this.fill.visible = !!kit;
    this.fill.intensity = kit ? (theme === 2 ? 1.25 : 0.78) : 0;
    if (kit && this.editor) {
      const { index, yaw } = this.editor;
      for (const rig of this.playerCache[1 - index].values())
        rig.root.visible = false;
      const rig = this.outfit(index ? prefs.kit2 : prefs.kit, !!index);
      rig(m.you, t, dt, m.ball, 0, false, false);
      rig.root.rotation.y = yaw;
      this.team(m, dt);
      this.render(theme + 3 * (m.venue ?? prefs.venue));
      return;
    }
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
