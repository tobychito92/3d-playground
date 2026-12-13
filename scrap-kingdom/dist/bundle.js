// src/game.ts
import * as THREE6 from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

// src/assets.ts
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
var MODEL_PATHS = {
  player: "assets/models/player_bot.glb",
  scrap_can: "assets/models/scrap_can.glb",
  scrap_pan: "assets/models/scrap_pan.glb",
  scrap_door: "assets/models/scrap_door.glb",
  scrap_cog: "assets/models/scrap_cog.glb",
  enemy_rusher: "assets/models/enemy_rusher.glb",
  enemy_lunger: "assets/models/enemy_lunger.glb",
  boss_crusher: "assets/models/boss_crusher.glb",
  prop_stack: "assets/models/prop_scrap_stack.glb",
  prop_crusher: "assets/models/prop_crusher_machine.glb",
  pickup_battery: "assets/models/pickup_battery.glb"
};
var AssetBank = class {
  templates = /* @__PURE__ */ new Map();
  textures;
  async loadAll() {
    const texLoader = new THREE.TextureLoader();
    const loadTex = (url, srgb, repeat = 1) => new Promise((resolve, reject) => {
      texLoader.load(
        url,
        (tex) => {
          tex.wrapS = THREE.RepeatWrapping;
          tex.wrapT = THREE.RepeatWrapping;
          tex.repeat.set(repeat, repeat);
          tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
          tex.anisotropy = 4;
          resolve(tex);
        },
        void 0,
        reject
      );
    });
    const [floorColor, floorNormal, floorRoughness, metalNormal, metalRoughness] = await Promise.all([
      loadTex("assets/textures/scrapyard_floor.png", true, 7),
      loadTex("assets/textures/scrapyard_floor_normal.png", false, 7),
      loadTex("assets/textures/scrapyard_floor_roughness.png", false, 7),
      loadTex("assets/textures/toy_metal_normal.png", false, 1),
      loadTex("assets/textures/toy_metal_roughness.png", false, 1)
    ]);
    this.textures = {
      floorColor,
      floorNormal,
      floorRoughness,
      metalNormal,
      metalRoughness
    };
    const gltfLoader = new GLTFLoader();
    await Promise.all(
      Object.keys(MODEL_PATHS).map(async (key) => {
        const gltf = await gltfLoader.loadAsync(MODEL_PATHS[key]);
        const scene = gltf.scene;
        const box = new THREE.Box3().setFromObject(scene);
        const center = box.getCenter(new THREE.Vector3());
        scene.position.x -= center.x;
        scene.position.z -= center.z;
        scene.position.y -= box.min.y;
        scene.traverse((obj) => {
          if (obj.isMesh) {
            const mesh = obj;
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            const mat = mesh.material;
            if (mat && mat.isMeshStandardMaterial) {
              const isGlow = mat.name.startsWith("Glow") || mat.emissiveIntensity > 0.2;
              const isGlass = mat.name === "Windshield";
              if (!isGlow && !isGlass) {
                mat.normalMap = metalNormal;
                mat.normalScale = new THREE.Vector2(0.32, 0.32);
                mat.roughnessMap = metalRoughness;
              }
              mat.needsUpdate = true;
            }
          }
        });
        const wrapper = new THREE.Group();
        scene.rotation.y = Math.PI;
        wrapper.add(scene);
        this.templates.set(key, wrapper);
      })
    );
  }
  instantiate(key, scale = 1, cloneMaterials = false) {
    const tpl = this.templates.get(key);
    if (!tpl) {
      return new THREE.Group();
    }
    const inst = tpl.clone(true);
    inst.scale.setScalar(scale);
    if (cloneMaterials) {
      inst.traverse((obj) => {
        if (obj.isMesh) {
          const mesh = obj;
          if (Array.isArray(mesh.material)) {
            mesh.material = mesh.material.map((m) => m.clone());
          } else if (mesh.material) {
            mesh.material = mesh.material.clone();
          }
        }
      });
    }
    return inst;
  }
};

// src/audio.ts
var SFX_FILES = {
  snap: "assets/audio/sfx_snap.wav",
  throw: "assets/audio/sfx_throw.wav",
  hit: "assets/audio/sfx_hit.wav",
  destroy: "assets/audio/sfx_destroy.wav",
  armor_break: "assets/audio/sfx_armor_break.wav",
  boss_warn: "assets/audio/sfx_boss_warn.wav",
  boss_slam: "assets/audio/sfx_boss_slam.wav",
  pickup: "assets/audio/sfx_pickup.wav",
  ui_click: "assets/audio/sfx_ui_click.wav",
  wave_clear: "assets/audio/sfx_wave_clear.wav",
  empty: "assets/audio/sfx_empty.wav"
};
var SoundManager = class {
  ctx = null;
  masterGain = null;
  sfxBuffers = /* @__PURE__ */ new Map();
  magnetSource = null;
  magnetGain = null;
  bgmAudio = null;
  unlocked = false;
  muted = false;
  loadingStarted = false;
  isMuted() {
    return this.muted;
  }
  unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : 0.72;
        this.masterGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => {
      });
    }
    if (!this.loadingStarted) {
      this.loadingStarted = true;
      void this.preloadAll();
    }
    if (!this.bgmAudio) {
      this.bgmAudio = new Audio("assets/audio/bgm_scrapyard.mp3");
      this.bgmAudio.loop = true;
      this.bgmAudio.volume = this.muted ? 0 : 0.28;
    }
    if (!this.unlocked) {
      this.unlocked = true;
      void this.bgmAudio.play().catch(() => {
      });
    }
  }
  async preloadAll() {
    if (!this.ctx) return;
    const entries = [
      ...Object.entries(SFX_FILES),
      ["magnet_loop", "assets/audio/sfx_magnet_loop.wav"]
    ];
    await Promise.all(
      entries.map(async ([key, url]) => {
        try {
          const resp = await fetch(url);
          if (!resp.ok) return;
          const arr = await resp.arrayBuffer();
          if (this.ctx) {
            const buf = await this.ctx.decodeAudioData(arr);
            this.sfxBuffers.set(key, buf);
          }
        } catch {
        }
      })
    );
  }
  toggleMute() {
    this.muted = !this.muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.72, this.ctx.currentTime, 0.02);
    }
    if (this.bgmAudio) {
      this.bgmAudio.volume = this.muted ? 0 : 0.28;
    }
    return this.muted;
  }
  play(name, volume = 0.75, pitchJitter = 0.08) {
    if (!this.unlocked || this.muted || !this.ctx || !this.masterGain) return;
    const buf = this.sfxBuffers.get(name);
    if (!buf) return;
    try {
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = 1 + (Math.random() * 2 - 1) * pitchJitter;
      const g = this.ctx.createGain();
      g.gain.value = volume;
      src.connect(g);
      g.connect(this.masterGain);
      src.start();
    } catch {
    }
  }
  setMagnetHum(active) {
    if (!this.unlocked || !this.ctx || !this.masterGain) return;
    if (active) {
      if (this.magnetSource) {
        if (this.magnetGain) {
          this.magnetGain.gain.setTargetAtTime(this.muted ? 0 : 0.22, this.ctx.currentTime, 0.05);
        }
        return;
      }
      const buf = this.sfxBuffers.get("magnet_loop");
      if (!buf) return;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const g = this.ctx.createGain();
      g.gain.value = 0.01;
      g.gain.setTargetAtTime(this.muted ? 0 : 0.22, this.ctx.currentTime, 0.06);
      src.connect(g);
      g.connect(this.masterGain);
      src.start();
      this.magnetSource = src;
      this.magnetGain = g;
    } else if (this.magnetSource && this.magnetGain) {
      const src = this.magnetSource;
      const g = this.magnetGain;
      this.magnetSource = null;
      this.magnetGain = null;
      g.gain.setTargetAtTime(1e-4, this.ctx.currentTime, 0.05);
      setTimeout(() => {
        try {
          src.stop();
        } catch {
        }
      }, 120);
    }
  }
};

// src/enemies.ts
import * as THREE2 from "three";
var ENEMY_DEFS = {
  // === 3 LEGACY ARCHETYPES ===
  scavenger: {
    id: "scavenger",
    name: "\u62FE\u8352\u6A5F",
    maxHp: 38,
    radius: 0.62,
    speed: 4.85,
    scoreBonus: 95,
    primaryHex: 1624501,
    accentHex: 409660,
    glowHex: 6488040,
    telegraphColor: 2159320,
    homeDistricts: ["canyon", "conveyor", "frontier"]
  },
  charger: {
    id: "charger",
    name: "\u885D\u92D2\u6A5F",
    maxHp: 72,
    radius: 0.84,
    speed: 3.8,
    scoreBonus: 140,
    primaryHex: 16743194,
    accentHex: 7022592,
    glowHex: 16769095,
    telegraphColor: 16738842,
    homeDistricts: ["canyon", "fortress", "frontier"]
  },
  boss: {
    id: "boss",
    name: "\u88DD\u7532\u58D3\u788E\u6A5F\u9738\u738B",
    maxHp: 420,
    radius: 1.85,
    speed: 3.5,
    scoreBonus: 500,
    primaryHex: 14235704,
    accentHex: 4854290,
    glowHex: 16769095,
    telegraphColor: 16723515,
    homeDistricts: ["fortress"]
  },
  // === 12 NEW V4 ENEMY ARCHETYPES ===
  scuttler: {
    id: "scuttler",
    name: "\u5074\u8972\u722C\u884C\u6A5F",
    maxHp: 34,
    radius: 0.58,
    speed: 5.7,
    scoreBonus: 105,
    primaryHex: 15906565,
    accentHex: 4859205,
    glowHex: 16773258,
    telegraphColor: 15906565,
    homeDistricts: ["canyon", "conveyor", "frontier"]
  },
  can_thief: {
    id: "can_thief",
    name: "\u5077\u7F50\u8CCA",
    maxHp: 32,
    radius: 0.56,
    speed: 5.5,
    scoreBonus: 110,
    primaryHex: 2275496,
    accentHex: 15906565,
    glowHex: 8454122,
    telegraphColor: 3727288,
    homeDistricts: ["canyon", "pier", "frontier"]
  },
  tunneler: {
    id: "tunneler",
    name: "\u947D\u5730\u6A5F",
    maxHp: 56,
    radius: 0.72,
    speed: 3.9,
    scoreBonus: 135,
    primaryHex: 12872507,
    accentHex: 4859205,
    glowHex: 16758886,
    telegraphColor: 16747576,
    homeDistricts: ["canyon", "basin", "frontier"]
  },
  orbit_shield: {
    id: "orbit_shield",
    name: "\u74B0\u7E5E\u8B77\u76FE\u6A5F",
    maxHp: 68,
    radius: 0.78,
    speed: 3.3,
    scoreBonus: 155,
    primaryHex: 3897528,
    accentHex: 2067084,
    glowHex: 8055039,
    telegraphColor: 4577535,
    homeDistricts: ["conveyor", "basin", "fortress"]
  },
  rammer: {
    id: "rammer",
    name: "\u6EFE\u52D5\u885D\u649E\u6A5F",
    maxHp: 78,
    radius: 0.82,
    speed: 4.1,
    scoreBonus: 150,
    primaryHex: 14241370,
    accentHex: 15906565,
    glowHex: 16749725,
    telegraphColor: 16729943,
    homeDistricts: ["canyon", "conveyor", "fortress"]
  },
  repair_drone: {
    id: "repair_drone",
    name: "\u7DAD\u4FEE\u7121\u4EBA\u6A5F",
    maxHp: 42,
    radius: 0.6,
    speed: 4.4,
    scoreBonus: 130,
    primaryHex: 3324026,
    accentHex: 16775399,
    glowHex: 8060862,
    telegraphColor: 5173406,
    homeDistricts: ["conveyor", "pier", "fortress"]
  },
  coil_bot: {
    id: "coil_bot",
    name: "\u9577\u7A0B\u7DDA\u5708\u6A5F",
    maxHp: 54,
    radius: 0.72,
    speed: 3.2,
    scoreBonus: 145,
    primaryHex: 8146905,
    accentHex: 15906565,
    glowHex: 12097279,
    telegraphColor: 10647039,
    homeDistricts: ["basin", "fortress", "frontier"]
  },
  jammer: {
    id: "jammer",
    name: "\u78C1\u529B\u5E72\u64FE\u6A5F",
    maxHp: 62,
    radius: 0.76,
    speed: 3.1,
    scoreBonus: 150,
    primaryHex: 7023979,
    accentHex: 16739211,
    glowHex: 16741832,
    telegraphColor: 14239471,
    homeDistricts: ["basin", "fortress"]
  },
  hook_dragger: {
    id: "hook_dragger",
    name: "\u9264\u722A\u62D6\u66F3\u6A5F",
    maxHp: 64,
    radius: 0.78,
    speed: 3.4,
    scoreBonus: 145,
    primaryHex: 2911882,
    accentHex: 15906565,
    glowHex: 7922431,
    telegraphColor: 16762941,
    homeDistricts: ["pier", "conveyor"]
  },
  mine_seeder: {
    id: "mine_seeder",
    name: "\u4F48\u96F7\u6A5F",
    maxHp: 52,
    radius: 0.72,
    speed: 3.6,
    scoreBonus: 140,
    primaryHex: 13193774,
    accentHex: 4859205,
    glowHex: 16762951,
    telegraphColor: 16735030,
    homeDistricts: ["conveyor", "fortress", "frontier"]
  },
  splitter: {
    id: "splitter",
    name: "\u5206\u88C2\u56DE\u6536\u6A5F",
    maxHp: 66,
    radius: 0.8,
    speed: 3.7,
    scoreBonus: 150,
    primaryHex: 5023339,
    accentHex: 15906565,
    glowHex: 10092472,
    telegraphColor: 5431420,
    homeDistricts: ["canyon", "pier", "basin"]
  },
  crane_guard: {
    id: "crane_guard",
    name: "\u540A\u8ECA\u5B88\u885B",
    maxHp: 112,
    radius: 0.98,
    speed: 2.7,
    scoreBonus: 195,
    primaryHex: 14256666,
    accentHex: 4859205,
    glowHex: 16770155,
    telegraphColor: 16747546,
    homeDistricts: ["pier", "fortress"]
  }
};
var DISTRICT_ENEMY_MIXES = {
  workshop: [],
  // Safe camp! No unavoidable starter attacks.
  canyon: ["scuttler", "can_thief", "rammer", "tunneler", "splitter", "charger"],
  conveyor: ["scuttler", "orbit_shield", "repair_drone", "mine_seeder", "hook_dragger", "rammer"],
  basin: ["coil_bot", "jammer", "orbit_shield", "tunneler", "splitter"],
  pier: ["crane_guard", "hook_dragger", "can_thief", "repair_drone", "splitter"],
  fortress: ["crane_guard", "coil_bot", "jammer", "mine_seeder", "rammer", "orbit_shield"],
  frontier: ["scuttler", "can_thief", "tunneler", "coil_bot", "mine_seeder", "rammer", "splitter", "repair_drone"]
};
function pickRegionalEnemyKind(districtId, rng) {
  const pool = DISTRICT_ENEMY_MIXES[districtId];
  if (!pool || pool.length === 0) return "scuttler";
  return pool[Math.floor(rng() * pool.length) % pool.length];
}
var sharedEnemyGeos = null;
function getEnemyGeos() {
  if (sharedEnemyGeos) return sharedEnemyGeos;
  sharedEnemyGeos = {
    box: new THREE2.BoxGeometry(1, 1, 1),
    cyl: new THREE2.CylinderGeometry(0.5, 0.5, 1, 14),
    cone: new THREE2.ConeGeometry(0.5, 1, 12),
    sphere: new THREE2.SphereGeometry(0.5, 14, 12),
    torus: new THREE2.TorusGeometry(0.5, 0.14, 10, 20),
    octa: new THREE2.OctahedronGeometry(0.5, 0)
  };
  return sharedEnemyGeos;
}
function makeMat(hex, assets, emissive = 0, emissiveIntensity = 0.15) {
  const tex = assets.textures;
  return new THREE2.MeshStandardMaterial({
    color: hex,
    roughness: 0.44,
    metalness: 0.28,
    emissive,
    emissiveIntensity,
    normalMap: tex?.metalNormal,
    normalScale: new THREE2.Vector2(0.28, 0.28),
    roughnessMap: tex?.metalRoughness
  });
}
function makeGlow(hex) {
  const m = new THREE2.MeshStandardMaterial({
    color: hex,
    emissive: hex,
    emissiveIntensity: 0.9,
    roughness: 0.2
  });
  m.name = "GlowMat";
  return m;
}
function buildCustomEnemyMesh(kind, scale, assets) {
  const def = ENEMY_DEFS[kind];
  const g = getEnemyGeos();
  const root = new THREE2.Group();
  const body = new THREE2.Group();
  body.name = "BodyPivot";
  body.position.y = 0.5;
  root.add(body);
  const mainMat = makeMat(def.primaryHex, assets, def.accentHex, 0.16);
  const accMat = makeMat(def.accentHex, assets, 1182228, 0.08);
  const creamMat = makeMat(16774622, assets, 2498581, 0.06);
  const glowMat = makeGlow(def.glowHex);
  const add = (parent, geo, mat, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE2.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  switch (kind) {
    case "scuttler": {
      add(body, g.sphere, mainMat, 0, 0.05, 0, 1.05, 0.52, 1.15);
      add(body, g.box, glowMat, 0, 0.15, 0.48, 0.55, 0.18, 0.16);
      for (const side of [-1, 1]) {
        for (const zOff of [-0.32, 0, 0.32]) {
          add(body, g.box, accMat, side * 0.62, -0.18, zOff, 0.38, 0.12, 0.12, 0, 0, side * -0.55);
        }
      }
      break;
    }
    case "can_thief": {
      add(body, g.cyl, mainMat, 0, 0.15, 0, 0.78, 0.75, 0.78);
      add(body, g.sphere, creamMat, 0, 0.62, 0, 0.62, 0.45, 0.62);
      add(body, g.box, glowMat, 0, 0.62, 0.28, 0.45, 0.16, 0.12);
      add(body, g.box, accMat, -0.45, 0.18, 0.45, 0.18, 0.18, 0.75, 0, 0.25, 0);
      add(body, g.box, accMat, 0.45, 0.18, 0.45, 0.18, 0.18, 0.75, 0, -0.25, 0);
      break;
    }
    case "tunneler": {
      add(body, g.cyl, mainMat, 0, 0.12, -0.12, 1, 0.82, 1, Math.PI / 2, 0, 0);
      const spinner = new THREE2.Group();
      spinner.name = "SpinnerPivot";
      spinner.position.set(0, 0.12, 0.52);
      add(spinner, g.cone, creamMat, 0, 0, 0.3, 0.85, 0.95, 0.85, Math.PI / 2, 0, 0);
      add(spinner, g.torus, glowMat, 0, 0, 0.05, 0.72, 0.72, 0.72);
      body.add(spinner);
      add(body, g.box, accMat, -0.56, -0.18, -0.1, 0.22, 0.32, 0.9);
      add(body, g.box, accMat, 0.56, -0.18, -0.1, 0.22, 0.32, 0.9);
      break;
    }
    case "orbit_shield": {
      add(body, g.octa, mainMat, 0, 0.35, 0, 0.95, 1.15, 0.95);
      add(body, g.sphere, glowMat, 0, 0.42, 0.35, 0.36, 0.36, 0.24);
      const spinner = new THREE2.Group();
      spinner.name = "SpinnerPivot";
      spinner.position.set(0, 0.35, 0);
      add(spinner, g.box, glowMat, 0, 0, 0.95, 0.95, 0.72, 0.12);
      add(spinner, g.box, glowMat, 0, 0, -0.95, 0.95, 0.72, 0.12);
      body.add(spinner);
      break;
    }
    case "rammer": {
      const spinner = new THREE2.Group();
      spinner.name = "SpinnerPivot";
      spinner.position.set(0, 0.22, 0);
      add(spinner, g.torus, mainMat, 0, 0, 0, 1.25, 1.25, 2.3, 0, Math.PI / 2, 0);
      add(spinner, g.cyl, accMat, 0, 0, 0, 1, 0.78, 1, 0, 0, Math.PI / 2);
      for (let i = 0; i < 6; i++) {
        const a = i / 6 * Math.PI * 2;
        add(spinner, g.cone, glowMat, 0, Math.cos(a) * 0.72, Math.sin(a) * 0.72, 0.26, 0.42, 0.26, a, 0, 0);
      }
      body.add(spinner);
      break;
    }
    case "repair_drone": {
      body.position.y = 1.15;
      add(body, g.sphere, mainMat, 0, 0, 0, 0.85, 0.65, 0.85);
      add(body, g.box, creamMat, 0, 0.04, 0.38, 0.42, 0.12, 0.1);
      add(body, g.box, creamMat, 0, 0.04, 0.38, 0.12, 0.42, 0.1);
      const spinner = new THREE2.Group();
      spinner.name = "SpinnerPivot";
      spinner.position.set(0, 0.45, 0);
      add(spinner, g.box, glowMat, 0, 0, 0, 1.45, 0.06, 0.16);
      add(spinner, g.box, glowMat, 0, 0, 0, 0.16, 0.06, 1.45);
      body.add(spinner);
      break;
    }
    case "coil_bot": {
      add(body, g.cyl, accMat, 0, 0.05, 0, 0.95, 0.55, 0.95);
      add(body, g.cyl, mainMat, 0, 0.58, 0, 0.52, 0.85, 0.52);
      add(body, g.torus, accMat, 0, 0.55, 0, 0.9, 0.9, 0.9, Math.PI / 2, 0, 0);
      add(body, g.torus, accMat, 0, 0.82, 0, 0.78, 0.78, 0.78, Math.PI / 2, 0, 0);
      const beacon = add(body, g.sphere, glowMat, 0, 1.22, 0, 0.62, 0.62, 0.62);
      beacon.name = "BeaconBulb";
      break;
    }
    case "jammer": {
      add(body, g.box, mainMat, 0, 0.2, 0, 0.95, 0.75, 0.95);
      add(body, g.cone, creamMat, 0, 0.86, 0, 1.2, 0.55, 1.2, Math.PI, 0, 0);
      const spinner = new THREE2.Group();
      spinner.name = "SpinnerPivot";
      spinner.position.set(0, 1.05, 0);
      add(spinner, g.torus, glowMat, 0, 0, 0, 1.05, 1.05, 0.6, Math.PI / 2, 0, 0);
      body.add(spinner);
      break;
    }
    case "hook_dragger": {
      add(body, g.box, mainMat, 0, 0.25, 0, 1.05, 0.78, 0.95);
      add(body, g.box, glowMat, 0, 0.35, 0.48, 0.58, 0.22, 0.12);
      add(body, g.cyl, accMat, 0.58, 0.28, 0.42, 0.24, 0.85, 0.24, Math.PI / 2, 0, 0);
      add(body, g.torus, accMat, 0.58, 0.28, 0.92, 0.45, 0.45, 0.7);
      break;
    }
    case "mine_seeder": {
      add(body, g.sphere, mainMat, 0, 0.25, 0, 1.15, 0.85, 1.15);
      add(body, g.cyl, accMat, 0, 0.68, 0, 0.65, 0.32, 0.65);
      add(body, g.sphere, glowMat, 0, 0.88, 0, 0.38, 0.38, 0.38);
      for (let i = 0; i < 4; i++) {
        const a = i / 4 * Math.PI * 2 + 0.4;
        add(body, g.cyl, accMat, Math.cos(a) * 0.55, -0.22, Math.sin(a) * 0.55, 0.28, 0.38, 0.28);
      }
      break;
    }
    case "splitter": {
      add(body, g.box, mainMat, -0.28, 0.24, 0, 0.52, 0.72, 0.88);
      add(body, g.box, mainMat, 0.28, 0.24, 0, 0.52, 0.72, 0.88);
      add(body, g.box, glowMat, 0, 0.24, 0, 0.14, 0.76, 0.92);
      add(body, g.sphere, accMat, -0.28, 0.66, 0.22, 0.22, 0.22, 0.22);
      add(body, g.sphere, accMat, 0.28, 0.66, 0.22, 0.22, 0.22, 0.22);
      break;
    }
    case "crane_guard": {
      add(body, g.box, accMat, 0, 0.06, 0, 1.45, 0.55, 1.35);
      add(body, g.box, mainMat, 0, 0.72, 0, 1.18, 0.95, 1.08);
      add(body, g.box, glowMat, 0, 0.82, 0.54, 0.72, 0.26, 0.12);
      const rightClaw = new THREE2.Group();
      rightClaw.name = "RightClawPivot";
      rightClaw.position.set(0.75, 0.88, 0.1);
      add(rightClaw, g.box, mainMat, 0, 0, 0.72, 0.32, 0.32, 1.65);
      add(rightClaw, g.torus, accMat, 0, -0.22, 1.45, 0.45, 0.45, 0.9);
      body.add(rightClaw);
      break;
    }
    default: {
      add(body, g.box, mainMat, 0, 0.2, 0, 0.9, 0.9, 0.9);
      break;
    }
  }
  root.scale.setScalar(scale);
  return root;
}

// src/salvage.ts
import * as THREE3 from "three";
var SALVAGE_FAMILIES = [
  { id: "all", label: "\u5168\u90E8" },
  { id: "throw", label: "\u6295\u64F2" },
  { id: "electric", label: "\u96FB\u78C1" },
  { id: "heavy", label: "\u91CD\u5DE5" },
  { id: "utility", label: "\u6A5F\u5DE7" }
];
var SALVAGE_DEFS = {
  // === 3 LEGACY ARCHETYPES ===
  can: {
    id: "can",
    name: "\u8F15\u578B\u9435\u7F50",
    shortName: "\u7F50",
    family: "throw",
    role: "rapid",
    roleLabel: "\u5FEB\u5C04",
    weight: 1,
    model: "scrap_can",
    damage: 18,
    speedPenalty: 0.02,
    projSpeed: 28,
    hitRadius: 0.65,
    knockback: 4,
    fireCooldown: 0.14,
    orbitScale: 0.64,
    looseScale: 0.8,
    projScale: 0.82,
    tintHex: 4115176,
    emissiveHex: 935006,
    sparkHex: 6090495,
    colorCss: "#1F8A8C",
    homeDistricts: ["workshop", "canyon", "frontier"],
    codexDesc: "\u6975\u8F15\u91CF\u7684\u7A7A\u5FC3\u98F2\u6599\u9435\u7F50\uFF0C\u5E7E\u4E4E\u4E0D\u5F71\u97FF\u79FB\u52D5\u901F\u5EA6\uFF0C\u53EF\u9AD8\u901F\u9023\u5C04\u3002",
    useTip: "\u5FEB\u5C04\u30FB\u96F6\u8CA0\u64D4",
    svgPath: '<rect x="9" y="6" width="14" height="20" rx="4" fill="#1F8A8C" stroke="#4A2545" stroke-width="2.4"/><ellipse cx="16" cy="8" rx="6" ry="2.2" fill="#FFF8E7" stroke="#4A2545" stroke-width="1.8"/><path d="M9 15h14" stroke="#F2B705" stroke-width="3"/>'
  },
  cog: {
    id: "cog",
    name: "\u9F52\u8F2A",
    shortName: "\u9F52",
    family: "throw",
    role: "ricochet",
    roleLabel: "\u5F48\u5C04\u7A7F\u900F",
    weight: 2,
    model: "scrap_cog",
    damage: 30,
    speedPenalty: 0.065,
    projSpeed: 24,
    hitRadius: 0.82,
    knockback: 5.5,
    fireCooldown: 0.24,
    orbitScale: 0.88,
    looseScale: 0.96,
    projScale: 1.04,
    tintHex: 15906565,
    emissiveHex: 6043904,
    sparkHex: 16769098,
    colorCss: "#F2B705",
    homeDistricts: ["workshop", "conveyor", "frontier"],
    codexDesc: "\u5DE5\u696D\u50B3\u52D5\u92FC\u9F52\u8F2A\uFF0C\u6295\u64F2\u5F8C\u6703\u9AD8\u901F\u65CB\u8F49\u4E26\u5728\u6575\u6A5F\u8207\u969C\u7919\u9593\u5F48\u5C04\u3002",
    useTip: "\u7A7F\u900F\u30FB\u5F48\u5C04",
    svgPath: '<circle cx="16" cy="16" r="8" fill="#F2B705" stroke="#4A2545" stroke-width="2.4"/><circle cx="16" cy="16" r="3" fill="#FFF8E7" stroke="#4A2545" stroke-width="2"/><path d="M16 4v4M16 24v4M4 16h4M24 16h4M7.5 7.5l2.8 2.8M21.7 21.7l2.8 2.8M24.5 7.5l-2.8 2.8M10.3 21.7l-2.8 2.8" stroke="#4A2545" stroke-width="2.6" stroke-linecap="round"/>'
  },
  door: {
    id: "door",
    name: "\u8ECA\u9580",
    shortName: "\u9580",
    family: "heavy",
    role: "shield",
    roleLabel: "\u8B77\u76FE\u64CA\u6688",
    weight: 4,
    model: "scrap_door",
    damage: 42,
    speedPenalty: 0.14,
    projSpeed: 16.5,
    hitRadius: 1.85,
    knockback: 11,
    fireCooldown: 0.34,
    orbitScale: 1.15,
    looseScale: 1.16,
    projScale: 1.32,
    tintHex: 15094620,
    emissiveHex: 6033432,
    sparkHex: 16739192,
    colorCss: "#D94E5A",
    homeDistricts: ["canyon", "pier", "fortress"],
    codexDesc: "\u539A\u91CD\u73A9\u5177\u8ECA\u9580\uFF0C\u74B0\u7E5E\u6642\u53EF\u7121\u50B7\u683C\u64CB\u91CD\u64CA\uFF0C\u6295\u64F2\u53EF\u5BEC\u9053\u64CA\u6688\u885D\u92D2\u6A5F\u3002",
    useTip: "\u683C\u64CB\u91CD\u64CA\u30FB\u5BEC\u9053\u64CA\u6688",
    svgPath: '<path d="M6 12l5-6h14v20H6V12z" fill="#D94E5A" stroke="#4A2545" stroke-width="2.4" stroke-linejoin="round"/><rect x="11" y="9" width="10" height="7" rx="1.5" fill="#FFF8E7" stroke="#4A2545" stroke-width="1.8"/><rect x="18" y="19" width="4" height="2.2" rx="1" fill="#F2B705"/>'
  },
  // === 16 NEW V4 PHYSICAL 3D SALVAGE ARCHETYPES ===
  spring: {
    id: "spring",
    name: "\u5F48\u7C27",
    shortName: "\u7C27",
    family: "utility",
    role: "spring_jump",
    roleLabel: "\u5F48\u8DF3\u8E8D\u885D",
    weight: 1,
    damage: 20,
    speedPenalty: 0.01,
    projSpeed: 22,
    hitRadius: 0.85,
    knockback: 8.5,
    fireCooldown: 0.25,
    orbitScale: 0.72,
    looseScale: 0.9,
    projScale: 0.92,
    tintHex: 16742479,
    emissiveHex: 5053709,
    sparkHex: 16751206,
    colorCss: "#E86A33",
    homeDistricts: ["workshop", "conveyor", "canyon"],
    codexDesc: "\u9AD8\u5F48\u6027\u87BA\u65CB\u6E1B\u9707\u5F48\u7C27\uFF0C\u4F7F\u7528\u6642\u767C\u52D5\u5F48\u7C27\u8E8D\u885D\uFF0C\u98DB\u8D8A\u4F4E\u77EE\u969C\u7919\u4E26\u9707\u9000\u6575\u6A5F\uFF01",
    useTip: "\u5F48\u7C27\u8DF3\u8E8D\u30FB\u885D\u64CA\u6CE2",
    svgPath: '<path d="M8 7h16M8 25h16" stroke="#4A2545" stroke-width="3" stroke-linecap="round"/><path d="M10 10l12 3-12 3 12 3-12 3" fill="none" stroke="#E86A33" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  bearing: {
    id: "bearing",
    name: "\u78C1\u529B\u8EF8\u627F",
    shortName: "\u8EF8",
    family: "electric",
    role: "ricochet",
    roleLabel: "\u78C1\u8ECC\u52A0\u901F",
    weight: 2,
    damage: 26,
    speedPenalty: 0.02,
    projSpeed: 27,
    hitRadius: 0.78,
    knockback: 5,
    fireCooldown: 0.18,
    orbitScale: 0.76,
    looseScale: 0.92,
    projScale: 0.95,
    tintHex: 3856080,
    emissiveHex: 737861,
    sparkHex: 6488053,
    colorCss: "#1F8A8C",
    homeDistricts: ["workshop", "conveyor", "basin"],
    codexDesc: "\u7CBE\u5BC6\u78C1\u6D6E\u92FC\u73E0\u8EF8\u627F\uFF0C\u88DD\u5099\u6642\u64F4\u5927\u78C1\u5708\u4E26\u52A0\u901F\u5438\u9435\uFF0C\u6295\u64F2\u6703\u9AD8\u901F\u9396\u6575\u5F48\u5C04\u3002",
    useTip: "\u78C1\u5708\u52A0\u6210\u30FB\u5C0E\u5F15\u5F48\u5C04",
    svgPath: '<circle cx="16" cy="16" r="10.5" fill="none" stroke="#4A2545" stroke-width="3.2"/><circle cx="16" cy="16" r="5" fill="#FFF8E7" stroke="#4A2545" stroke-width="2.2"/><circle cx="16" cy="8.2" r="2" fill="#1F8A8C"/><circle cx="22.8" cy="12.2" r="2" fill="#1F8A8C"/><circle cx="22.8" cy="19.8" r="2" fill="#1F8A8C"/><circle cx="16" cy="23.8" r="2" fill="#1F8A8C"/><circle cx="9.2" cy="19.8" r="2" fill="#1F8A8C"/><circle cx="9.2" cy="12.2" r="2" fill="#1F8A8C"/>'
  },
  battery_cell: {
    id: "battery_cell",
    name: "\u5145\u96FB\u96FB\u6C60",
    shortName: "\u96FB",
    family: "electric",
    role: "overload",
    roleLabel: "\u904E\u8F09\u64CA\u6688",
    weight: 2,
    damage: 32,
    speedPenalty: 0.04,
    projSpeed: 23,
    hitRadius: 0.95,
    knockback: 4.5,
    fireCooldown: 0.28,
    orbitScale: 0.75,
    looseScale: 0.9,
    projScale: 0.96,
    tintHex: 5431420,
    emissiveHex: 1068325,
    sparkHex: 8454047,
    colorCss: "#2FA36B",
    homeDistricts: ["workshop", "basin", "conveyor"],
    codexDesc: "\u9AD8\u5BB9\u91CF\u5DE5\u696D\u84C4\u96FB\u6C60\uFF0C\u6295\u64F2\u5F15\u7206\u96FB\u78C1\u904E\u8F09\u6CE2\uFF0C\u9EBB\u75FA\u6575\u6A5F\u4E26\u7834\u9664\u8B77\u76FE\u3002",
    useTip: "\u96FB\u78C1\u9EBB\u75FA\u30FB\u7834\u76FE",
    svgPath: '<rect x="12" y="4" width="8" height="3.5" rx="1" fill="#F2B705" stroke="#4A2545" stroke-width="2"/><rect x="8" y="7.5" width="16" height="19.5" rx="3.5" fill="#2FA36B" stroke="#4A2545" stroke-width="2.4"/><path d="M17 11l-4 6h3.5l-1.5 5 4.5-6.5H16L17 11z" fill="#FFF8E7"/>'
  },
  copper_spool: {
    id: "copper_spool",
    name: "\u9285\u7DDA\u6372",
    shortName: "\u9285",
    family: "electric",
    role: "conduction",
    roleLabel: "\u5C0E\u96FB\u63A5\u8DEF",
    weight: 2,
    damage: 24,
    speedPenalty: 0.04,
    projSpeed: 22,
    hitRadius: 0.9,
    knockback: 4,
    fireCooldown: 0.24,
    orbitScale: 0.78,
    looseScale: 0.94,
    projScale: 0.96,
    tintHex: 15107139,
    emissiveHex: 5514761,
    sparkHex: 16757611,
    colorCss: "#D4733B",
    homeDistricts: ["workshop", "basin", "fortress"],
    codexDesc: "\u6F06\u5305\u9285\u7DDA\u6372\u8EF8\uFF0C\u53EF\u7528\u65BC\u4FEE\u5FA9\u4E2D\u7E7C\u7AD9\u8207\u63A5\u901A\u8981\u585E\u5927\u6A4B\u96FB\u8DEF\uFF0C\u6295\u64F2\u53EF\u5F15\u767C\u9023\u9396\u96FB\u5F27\u3002",
    useTip: "\u96FB\u8DEF\u5C0E\u96FB\u30FB\u9023\u9396\u96FB\u5F27",
    svgPath: '<rect x="6" y="7" width="20" height="4" rx="2" fill="#4A2545"/><rect x="6" y="21" width="20" height="4" rx="2" fill="#4A2545"/><rect x="9" y="11" width="14" height="10" fill="#D4733B" stroke="#4A2545" stroke-width="2"/><path d="M9 14h14M9 18h14" stroke="#F2B705" stroke-width="1.8"/>'
  },
  tractor_hub: {
    id: "tractor_hub",
    name: "\u727D\u5F15\u8F2A\u8F42",
    shortName: "\u8F2A",
    family: "heavy",
    role: "tug",
    roleLabel: "\u5F37\u529B\u62D6\u66F3",
    weight: 4,
    damage: 36,
    speedPenalty: 0.08,
    projSpeed: 19,
    hitRadius: 1.15,
    knockback: 10,
    fireCooldown: 0.3,
    orbitScale: 0.9,
    looseScale: 1,
    projScale: 1.1,
    tintHex: 14261030,
    emissiveHex: 5058565,
    sparkHex: 16765542,
    colorCss: "#C98A1A",
    homeDistricts: ["canyon", "pier", "frontier"],
    codexDesc: "\u9AD8\u626D\u529B\u8FB2\u6A5F\u8F2A\u8F42\uFF0C\u5927\u5E45\u63D0\u5347\u62D6\u66F3\u8CA8\u8ECA\u8207\u62C9\u52D5\u91CD\u9580\u7684\u78C1\u529B\u727D\u5F15\u500D\u7387\u3002",
    useTip: "\u62D6\u66F3\u52A0\u500D\u30FB\u91CD\u64CA\u64CA\u9000",
    svgPath: '<circle cx="16" cy="16" r="10.5" fill="#4A2545"/><circle cx="16" cy="16" r="7" fill="#F2B705" stroke="#FFF8E7" stroke-width="1.6"/><circle cx="16" cy="16" r="2.6" fill="#4A2545"/><circle cx="16" cy="11.2" r="1.2" fill="#4A2545"/><circle cx="20.2" cy="18.2" r="1.2" fill="#4A2545"/><circle cx="11.8" cy="18.2" r="1.2" fill="#4A2545"/>'
  },
  rail_segment: {
    id: "rail_segment",
    name: "\u9435\u8ECC\u6BB5",
    shortName: "\u8ECC",
    family: "heavy",
    role: "blast",
    roleLabel: "\u76F4\u7DDA\u91CD\u7838",
    weight: 5,
    damage: 52,
    speedPenalty: 0.14,
    projSpeed: 21,
    hitRadius: 1.35,
    knockback: 12.5,
    fireCooldown: 0.38,
    orbitScale: 0.96,
    looseScale: 1.06,
    projScale: 1.18,
    tintHex: 8163238,
    emissiveHex: 2371645,
    sparkHex: 12113141,
    colorCss: "#5D6E82",
    homeDistricts: ["canyon", "fortress", "pier"],
    codexDesc: "\u5DE5\u5B57\u578B\u92FC\u9435\u8ECC\u9053\u622A\u6BB5\uFF0C\u6975\u91CD\uFF0C\u76F4\u7DDA\u8CAB\u7A7F\u6240\u6709\u6575\u6A5F\u4E26\u9069\u5408\u58D3\u91CD\u6A5F\u95DC\u3002",
    useTip: "\u8CAB\u7A7F\u91CD\u7838\u30FB\u9AD8\u914D\u91CD",
    svgPath: '<path d="M7 7h18v4h-6v10h6v4H7v-4h6V11H7V7z" fill="#6E8299" stroke="#4A2545" stroke-width="2.4" stroke-linejoin="round"/>'
  },
  pulley: {
    id: "pulley",
    name: "\u6ED1\u8F2A",
    shortName: "\u6ED1",
    family: "utility",
    role: "tug",
    roleLabel: "\u5FEB\u62C9\u9264\u7D22",
    weight: 2,
    damage: 24,
    speedPenalty: 0.03,
    projSpeed: 26,
    hitRadius: 0.85,
    knockback: -7.5,
    // pulls enemy or drops closer!
    fireCooldown: 0.22,
    orbitScale: 0.78,
    looseScale: 0.92,
    projScale: 0.95,
    tintHex: 5093572,
    emissiveHex: 1064258,
    sparkHex: 8386047,
    colorCss: "#1F8A8C",
    homeDistricts: ["conveyor", "pier", "workshop"],
    codexDesc: "\u96D9\u69FD\u7701\u529B\u6ED1\u8F2A\u7D44\uFF0C\u5F37\u5316\u78C1\u529B\u727D\u5F15\u901F\u5EA6\uFF0C\u6295\u64F2\u53EF\u5C07\u9060\u8655\u6575\u6A5F\u6216\u5EE2\u9435\u62C9\u8FD1\u3002",
    useTip: "\u5FEB\u62C9\u727D\u5F15\u30FB\u56DE\u62C9\u6575\u6A5F",
    svgPath: '<path d="M16 4v5" stroke="#4A2545" stroke-width="2.6" stroke-linecap="round"/><circle cx="16" cy="17" r="8" fill="#F2B705" stroke="#4A2545" stroke-width="2.4"/><circle cx="16" cy="17" r="3" fill="#FFF8E7" stroke="#4A2545" stroke-width="2"/><path d="M10 11l6-3 6 3" fill="none" stroke="#4A2545" stroke-width="2.4"/>'
  },
  fan_blade: {
    id: "fan_blade",
    name: "\u98A8\u6247\u8449\u7247",
    shortName: "\u6247",
    family: "throw",
    role: "boomerang",
    roleLabel: "\u8FF4\u65CB\u65CB\u98A8",
    weight: 1,
    damage: 28,
    speedPenalty: 0.02,
    projSpeed: 23,
    hitRadius: 1.1,
    knockback: 6.5,
    fireCooldown: 0.24,
    orbitScale: 0.86,
    looseScale: 0.98,
    projScale: 1.08,
    tintHex: 3918258,
    emissiveHex: 935742,
    sparkHex: 8060906,
    colorCss: "#1F8A8C",
    homeDistricts: ["conveyor", "canyon", "frontier"],
    codexDesc: "\u56DB\u8449\u5DE5\u696D\u6392\u98A8\u6247\uFF0C\u64F2\u51FA\u5F8C\u6703\u6CBF\u5F27\u7DDA\u8FF4\u65CB\u98DB\u56DE\u4F60\u8EAB\u908A\uFF0C\u5169\u6BB5\u5207\u50B7\u6575\u6A5F\uFF01",
    useTip: "\u8FF4\u65CB\u98DB\u56DE\u30FB\u96D9\u6BB5\u5207\u50B7",
    svgPath: '<circle cx="16" cy="16" r="3.2" fill="#4A2545"/><path d="M16 13c-1-5 2-8 5-7s2 5-3 7M19 16c5-1 8 2 7 5s-5 2-7-3M16 19c1 5-2 8-5 7s-2-5 3-7M13 16c-5 1-8-2-7-5s5-2 7 3" fill="#1F8A8C" stroke="#4A2545" stroke-width="1.8"/>'
  },
  brake_disc: {
    id: "brake_disc",
    name: "\u715E\u8ECA\u789F\u76E4",
    shortName: "\u789F",
    family: "heavy",
    role: "shield",
    roleLabel: "\u6025\u715E\u8B77\u76FE",
    weight: 3,
    damage: 34,
    speedPenalty: 0.08,
    projSpeed: 22,
    hitRadius: 1.15,
    knockback: 7.5,
    fireCooldown: 0.28,
    orbitScale: 0.88,
    looseScale: 0.98,
    projScale: 1.06,
    tintHex: 12868730,
    emissiveHex: 4527652,
    sparkHex: 16748462,
    colorCss: "#8F3959",
    homeDistricts: ["canyon", "fortress", "conveyor"],
    codexDesc: "\u901A\u98A8\u9444\u9435\u715E\u8ECA\u789F\u76E4\uFF0C\u53EF\u683C\u64CB\u4E00\u6B21\u50B7\u5BB3\uFF0C\u6295\u64F2\u547D\u4E2D\u80FD\u8B93\u9AD8\u901F\u885D\u92D2\u6575\u6A5F\u6025\u715E\u6E1B\u901F\u3002",
    useTip: "\u683C\u64CB\u8B77\u76FE\u30FB\u6575\u6A5F\u6025\u715E",
    svgPath: '<circle cx="16" cy="16" r="10.5" fill="#D4C7B4" stroke="#4A2545" stroke-width="2.4"/><circle cx="16" cy="16" r="4" fill="#FFF8E7" stroke="#4A2545" stroke-width="2"/><path d="M21 7a11 11 0 0 1 4 9h-4.5a6.5 6.5 0 0 0-2-5.5L21 7z" fill="#D94E5A" stroke="#4A2545" stroke-width="1.8"/>'
  },
  ballast_plate: {
    id: "ballast_plate",
    name: "\u58D3\u8259\u9435\u677F",
    shortName: "\u677F",
    family: "heavy",
    role: "tug",
    roleLabel: "\u8D85\u91CD\u914D\u91CD",
    weight: 5,
    damage: 46,
    speedPenalty: 0.15,
    projSpeed: 15.5,
    hitRadius: 1.45,
    knockback: 13,
    fireCooldown: 0.38,
    orbitScale: 1,
    looseScale: 1.08,
    projScale: 1.22,
    tintHex: 7035763,
    emissiveHex: 2497835,
    sparkHex: 13152982,
    colorCss: "#4A2545",
    homeDistricts: ["pier", "fortress"],
    codexDesc: "\u78BC\u982D\u8CA8\u8239\u58D3\u8259\u914D\u91CD\u677F\uFF0C\u91CD\u91CF\u6975\u9AD8\uFF0C\u53EF\u555F\u52D5\u91CD\u578B\u79E4\u53F0\u8207\u589E\u5F37\u78C1\u529B\u62D6\u66F3\u7A69\u5B9A\u5EA6\u3002",
    useTip: "\u79E4\u53F0\u914D\u91CD\u30FB\u9707\u5730\u91CD\u64CA",
    svgPath: '<path d="M7 11h18l2 13H5l2-13z" fill="#4A2545" stroke="#2B192E" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 11V8h8v3" fill="none" stroke="#4A2545" stroke-width="2.6"/><path d="M9 17h14M11 20h10" stroke="#F2B705" stroke-width="2.2" stroke-linecap="round"/>'
  },
  anchor: {
    id: "anchor",
    name: "\u8239\u9328",
    shortName: "\u9328",
    family: "heavy",
    role: "tug",
    roleLabel: "\u91CD\u9328\u5B9A\u8EAB",
    weight: 5,
    damage: 48,
    speedPenalty: 0.13,
    projSpeed: 17.5,
    hitRadius: 1.35,
    knockback: 9.5,
    fireCooldown: 0.36,
    orbitScale: 0.96,
    looseScale: 1.06,
    projScale: 1.18,
    tintHex: 3894924,
    emissiveHex: 1058872,
    sparkHex: 7915509,
    colorCss: "#2C5E7A",
    homeDistricts: ["pier", "frontier"],
    codexDesc: "\u751F\u93FD\u73A9\u5177\u9435\u8239\u9328\uFF0C\u7838\u4E2D\u5730\u9762\u5F62\u6210\u5B9A\u8EAB\u9707\u6CE2\uFF0C\u8B93\u7BC4\u570D\u5167\u6575\u6A5F\u77ED\u66AB\u7121\u6CD5\u79FB\u52D5\uFF01",
    useTip: "\u5B9A\u8EAB\u9707\u6CE2\u30FB\u9AD8\u914D\u91CD",
    svgPath: '<circle cx="16" cy="7.5" r="2.5" fill="none" stroke="#4A2545" stroke-width="2.2"/><path d="M16 10v15M11 13h10M8 19c0 4.5 3.5 7 8 7s8-2.5 8-7" fill="none" stroke="#2C5E7A" stroke-width="3" stroke-linecap="round"/>'
  },
  pressure_can: {
    id: "pressure_can",
    name: "\u58D3\u529B\u7F50",
    shortName: "\u58D3",
    family: "throw",
    role: "blast",
    roleLabel: "\u6C23\u7206\u9707\u9000",
    weight: 3,
    damage: 44,
    speedPenalty: 0.06,
    projSpeed: 21,
    hitRadius: 1.05,
    knockback: 14,
    fireCooldown: 0.32,
    orbitScale: 0.84,
    looseScale: 0.95,
    projScale: 1.05,
    tintHex: 15751223,
    emissiveHex: 6035466,
    sparkHex: 16747100,
    colorCss: "#D94929",
    homeDistricts: ["canyon", "fortress", "frontier"],
    codexDesc: "\u9AD8\u58D3\u6C23\u9AD4\u92FC\u74F6\uFF0C\u649E\u64CA\u5F8C\u7522\u751F\u5927\u7BC4\u570D\u6C23\u7206\u885D\u64CA\u6CE2\uFF0C\u70B8\u98DB\u6210\u7FA4\u6575\u6A5F\u8207\u5730\u96F7\u3002",
    useTip: "\u7BC4\u570D\u6C23\u7206\u30FB\u5927\u64CA\u9000",
    svgPath: '<rect x="10" y="9" width="12" height="17" rx="5" fill="#D94929" stroke="#4A2545" stroke-width="2.4"/><path d="M16 9V5m-3 1h6" stroke="#4A2545" stroke-width="2.4" stroke-linecap="round"/><circle cx="16" cy="17" r="3" fill="#FFF8E7" stroke="#4A2545" stroke-width="1.6"/>'
  },
  conveyor_motor: {
    id: "conveyor_motor",
    name: "\u8F38\u9001\u5E36\u99AC\u9054",
    shortName: "\u99AC",
    family: "utility",
    role: "spring_jump",
    roleLabel: "\u6E26\u8F2A\u52A0\u901F",
    weight: 3,
    damage: 28,
    speedPenalty: -0.08,
    // actually BOOSTS movement speed when carried!
    projSpeed: 25,
    hitRadius: 0.95,
    knockback: 6.5,
    fireCooldown: 0.24,
    orbitScale: 0.82,
    looseScale: 0.95,
    projScale: 1,
    tintHex: 16098851,
    emissiveHex: 5715718,
    sparkHex: 16766310,
    colorCss: "#E09214",
    homeDistricts: ["conveyor", "workshop"],
    codexDesc: "\u9AD8\u901F\u76F4\u6D41\u8F38\u9001\u5E36\u99AC\u9054\uFF0C\u651C\u5E36\u6642\u53CD\u800C\u63D0\u5347\u79FB\u52D5\u901F\u5EA6\uFF0C\u4F7F\u7528\u53EF\u89F8\u767C\u885D\u523A\u52A0\u901F\uFF01",
    useTip: "\u88AB\u52D5\u52A0\u901F\u30FB\u6E26\u8F2A\u885D\u523A",
    svgPath: '<rect x="6" y="10" width="16" height="12" rx="3" fill="#F2B705" stroke="#4A2545" stroke-width="2.4"/><path d="M10 10v12M14 10v12M18 10v12" stroke="#4A2545" stroke-width="1.6"/><rect x="22" y="13" width="5" height="6" rx="1.5" fill="#1F8A8C" stroke="#4A2545" stroke-width="2"/>'
  },
  storm_coil: {
    id: "storm_coil",
    name: "\u98A8\u66B4\u7DDA\u5708",
    shortName: "\u66B4",
    family: "electric",
    role: "overload",
    roleLabel: "\u9023\u9396\u9583\u96FB",
    weight: 3,
    damage: 38,
    speedPenalty: 0.06,
    projSpeed: 24,
    hitRadius: 1.05,
    knockback: 5.5,
    fireCooldown: 0.32,
    orbitScale: 0.86,
    looseScale: 0.98,
    projScale: 1.06,
    tintHex: 9398015,
    emissiveHex: 2955366,
    sparkHex: 12755967,
    colorCss: "#6E45B8",
    homeDistricts: ["basin", "fortress"],
    codexDesc: "\u78C1\u66B4\u76C6\u5730\u7279\u7522\u7279\u65AF\u62C9\u7DDA\u5708\uFF0C\u547D\u4E2D\u76EE\u6A19\u5F8C\u91CB\u653E 3 \u6BB5\u9023\u9396\u9583\u96FB\u4E26\u9EBB\u75FA\u6575\u7FA4\u3002",
    useTip: "3\u6BB5\u9023\u9396\u9583\u96FB\u30FB\u9EBB\u75FA",
    svgPath: '<rect x="10" y="22" width="12" height="5" rx="1.5" fill="#4A2545"/><path d="M13 22V12h6v10" fill="#1F8A8C" stroke="#4A2545" stroke-width="2"/><circle cx="16" cy="9" r="4.5" fill="#F2B705" stroke="#4A2545" stroke-width="2.2"/><path d="M7 8l3 2M25 8l-3 2" stroke="#F2B705" stroke-width="2" stroke-linecap="round"/>'
  },
  crane_hook: {
    id: "crane_hook",
    name: "\u540A\u8ECA\u9264",
    shortName: "\u9264",
    family: "utility",
    role: "tug",
    roleLabel: "\u9577\u8DDD\u6293\u53D6",
    weight: 3,
    damage: 34,
    speedPenalty: 0.07,
    projSpeed: 25,
    hitRadius: 1.05,
    knockback: -9.5,
    fireCooldown: 0.28,
    orbitScale: 0.86,
    looseScale: 0.98,
    projScale: 1.08,
    tintHex: 15911244,
    emissiveHex: 5193229,
    sparkHex: 16770181,
    colorCss: "#D9A726",
    homeDistricts: ["pier", "conveyor", "fortress"],
    codexDesc: "\u91CD\u578B\u8D77\u91CD\u6A5F\u639B\u9264\uFF0C\u6295\u64F2\u8DDD\u96E2\u6975\u9577\uFF0C\u547D\u4E2D\u80FD\u628A\u9060\u65B9\u6575\u6A5F\u62C9\u56DE\u4E26\u9020\u6210\u91CD\u64CA\u3002",
    useTip: "\u9577\u8DDD\u9264\u6293\u30FB\u7834\u7532\u62C9\u56DE",
    svgPath: '<rect x="10" y="5" width="12" height="8" rx="2" fill="#F2B705" stroke="#4A2545" stroke-width="2.2"/><path d="M16 13v5a4.5 4.5 0 1 1-4.5 4.5" fill="none" stroke="#4A2545" stroke-width="3.2" stroke-linecap="round"/>'
  },
  antenna_mast: {
    id: "antenna_mast",
    name: "\u5929\u7DDA\u6845\u6746",
    shortName: "\u7DDA",
    family: "utility",
    role: "scan_repair",
    roleLabel: "\u6383\u63CF\u4FEE\u5FA9",
    weight: 1,
    damage: 22,
    speedPenalty: 0.02,
    projSpeed: 27,
    hitRadius: 0.85,
    knockback: 4,
    fireCooldown: 0.22,
    orbitScale: 0.8,
    looseScale: 0.95,
    projScale: 0.96,
    tintHex: 5688562,
    emissiveHex: 1131868,
    sparkHex: 10086655,
    colorCss: "#2D9CDB",
    homeDistricts: ["workshop", "basin", "pier"],
    codexDesc: "\u9AD8\u9748\u654F\u63A2\u6E2C\u5929\u7DDA\uFF0C\u7528\u65BC\u5730\u6A19\u6383\u63CF\u8207\u7121\u7DDA\u96FB\u7D44\u88DD\uFF0C\u767C\u5C04\u6642\u767C\u9001\u6383\u63CF\u8108\u885D\u4E26\u5FAE\u5E45\u4FEE\u5FA9\u3002",
    useTip: "\u8108\u885D\u6383\u63CF\u30FB\u4E2D\u7E7C\u52A0\u901F",
    svgPath: '<path d="M16 27V11M11 27h10" stroke="#4A2545" stroke-width="2.6" stroke-linecap="round"/><circle cx="16" cy="9" r="3" fill="#F2B705" stroke="#4A2545" stroke-width="2"/><path d="M10 6a8 8 0 0 0 0 6M22 6a8 8 0 0 1 0 6" fill="none" stroke="#1F8A8C" stroke-width="2.2" stroke-linecap="round"/>'
  },
  steel_plate: {
    id: "steel_plate",
    name: "\u92FC\u677F",
    shortName: "\u92FC",
    family: "heavy",
    role: "plate_bridge",
    roleLabel: "\u683C\u64CB\u67B6\u6A4B",
    weight: 4,
    damage: 44,
    speedPenalty: 0.1,
    projSpeed: 19,
    hitRadius: 1.45,
    knockback: 12,
    fireCooldown: 0.34,
    orbitScale: 0.94,
    looseScale: 1.05,
    projScale: 1.2,
    tintHex: 6257558,
    emissiveHex: 1911610,
    sparkHex: 11195647,
    colorCss: "#4B6985",
    homeDistricts: ["workshop", "canyon", "conveyor", "pier"],
    codexDesc: "\u539A\u5BE6\u925A\u91D8\u92FC\u677F\uFF0C\u651C\u5E36\u53EF\u683C\u64CB\u4E00\u6B21\u91CD\u64CA\uFF0C\u64F2\u51FA\u5F8C\u91CD\u649E\u6575\u6A5F\u4E26\u5728\u5730\u9762\u5F62\u6210\u53EF\u7AD9\u7ACB\u7684\u81E8\u6642\u92FC\u677F\u6A4B\uFF0F\u63A9\u9AD4\uFF01",
    useTip: "\u67B6\u6A4B\u63A9\u9AD4\u30FB\u91CD\u64CA\u683C\u64CB",
    svgPath: '<rect x="5" y="7" width="22" height="18" rx="3" fill="#5F7B96" stroke="#4A2545" stroke-width="2.4"/><circle cx="9" cy="11" r="1.5" fill="#F2B705"/><circle cx="23" cy="11" r="1.5" fill="#F2B705"/><circle cx="9" cy="21" r="1.5" fill="#F2B705"/><circle cx="23" cy="21" r="1.5" fill="#F2B705"/><path d="M9 16h14" stroke="#FFF8E7" stroke-width="2.2" stroke-linecap="round"/>'
  },
  rubber_insulator: {
    id: "rubber_insulator",
    name: "\u6A61\u81A0\u7D55\u7DE3\u9AD4",
    shortName: "\u81A0",
    family: "utility",
    role: "insulate",
    roleLabel: "\u7D55\u7DE3\u6297\u96FB",
    weight: 1,
    damage: 26,
    speedPenalty: 0.01,
    projSpeed: 24,
    hitRadius: 0.95,
    knockback: 5.5,
    fireCooldown: 0.24,
    orbitScale: 0.82,
    looseScale: 0.96,
    projScale: 1,
    tintHex: 16032310,
    emissiveHex: 5058054,
    sparkHex: 16769177,
    colorCss: "#E68A1E",
    homeDistricts: ["workshop", "pier", "basin", "conveyor"],
    codexDesc: "\u7D55\u7DE3\u6A61\u81A0\u9632\u8B77\u588A\uFF0C\u651C\u5E36\u5373\u53EF\u5B89\u5168\u8D70\u904E\u5E36\u96FB\u5730\u677F\u8207\u98A8\u66B4\u96FB\u7DB2\uFF1B\u64F2\u51FA\u80FD\u7671\u7613\u96FB\u7CFB\u6575\u6A5F\u4E26\u6E05\u9664\u96FB\u5834\uFF01",
    useTip: "\u5B89\u5168\u904E\u96FB\u7DB2\u30FB\u9EBB\u75FA\u96FB\u6575",
    svgPath: '<rect x="6" y="8" width="20" height="16" rx="5" fill="#E68A1E" stroke="#4A2545" stroke-width="2.4"/><path d="M10 12h12M10 16h12M10 20h12" stroke="#FFF8E7" stroke-width="2" stroke-linecap="round"/>'
  }
};
var ALL_SCRAP_KINDS = Object.keys(SALVAGE_DEFS);
var LEGACY_SCRAP_KINDS = ["can", "cog", "door"];
var DISTRICT_SALVAGE_POOLS = {
  workshop: ["can", "cog", "spring", "battery_cell", "steel_plate", "rubber_insulator", "copper_spool", "antenna_mast"],
  canyon: ["can", "door", "steel_plate", "spring", "battery_cell", "tractor_hub", "brake_disc", "pressure_can"],
  conveyor: ["cog", "spring", "rubber_insulator", "steel_plate", "battery_cell", "pulley", "fan_blade", "conveyor_motor"],
  basin: ["cog", "battery_cell", "rubber_insulator", "copper_spool", "storm_coil", "bearing", "antenna_mast"],
  pier: ["door", "rubber_insulator", "steel_plate", "battery_cell", "ballast_plate", "anchor", "crane_hook"],
  fortress: ["door", "steel_plate", "rail_segment", "storm_coil", "pressure_can", "brake_disc", "rubber_insulator"],
  frontier: [
    "can",
    "cog",
    "door",
    "spring",
    "battery_cell",
    "steel_plate",
    "rubber_insulator",
    "fan_blade",
    "pressure_can",
    "anchor"
  ]
};
function pickRegionalScrapKind(districtId, rng) {
  const pool = DISTRICT_SALVAGE_POOLS[districtId] || DISTRICT_SALVAGE_POOLS.frontier;
  const idx = Math.floor(rng() * pool.length) % pool.length;
  return pool[idx];
}
var sharedGeos = null;
function getSharedSalvageGeos() {
  if (sharedGeos) return sharedGeos;
  sharedGeos = {
    torus: new THREE3.TorusGeometry(0.42, 0.11, 10, 20),
    torusThin: new THREE3.TorusGeometry(0.36, 0.06, 8, 16),
    cyl: new THREE3.CylinderGeometry(0.34, 0.34, 0.72, 14),
    cylFlat: new THREE3.CylinderGeometry(0.48, 0.48, 0.16, 18),
    cylThin: new THREE3.CylinderGeometry(0.08, 0.08, 0.9, 8),
    box: new THREE3.BoxGeometry(0.7, 0.28, 0.7),
    sphere: new THREE3.SphereGeometry(0.18, 12, 10),
    cone: new THREE3.ConeGeometry(0.36, 0.42, 12),
    octa: new THREE3.OctahedronGeometry(0.24, 0)
  };
  return sharedGeos;
}
function makeToyMat(hex, assets, emissiveHex = 0, emissiveIntensity = 0.2, metalness = 0.28) {
  const tex = assets.textures;
  return new THREE3.MeshStandardMaterial({
    color: hex,
    roughness: 0.42,
    metalness,
    emissive: emissiveHex,
    emissiveIntensity,
    normalMap: tex?.metalNormal,
    normalScale: new THREE3.Vector2(0.28, 0.28),
    roughnessMap: tex?.metalRoughness
  });
}
function makeGlowMat(hex) {
  return new THREE3.MeshStandardMaterial({
    color: hex,
    emissive: hex,
    emissiveIntensity: 0.85,
    roughness: 0.2,
    metalness: 0.1
  });
}
function buildSalvageMesh(kind, scale, assets) {
  const def = SALVAGE_DEFS[kind];
  if (def.model) {
    const mesh = assets.instantiate(def.model, scale, true);
    const tintColor = new THREE3.Color(def.tintHex);
    const emissiveColor = new THREE3.Color(def.emissiveHex);
    const tintStrength = kind === "door" ? 0.82 : 0.72;
    mesh.traverse((obj) => {
      if (obj.isMesh) {
        const mat = obj.material;
        if (mat && mat.isMeshStandardMaterial && !mat.name.startsWith("Glow")) {
          mat.color.lerp(tintColor, tintStrength);
          mat.emissive.copy(emissiveColor);
          mat.emissiveIntensity = kind === "door" ? 0.34 : 0.24;
          mat.needsUpdate = true;
        }
      }
    });
    return mesh;
  }
  const g = getSharedSalvageGeos();
  const root = new THREE3.Group();
  const mainMat = makeToyMat(def.tintHex, assets, def.emissiveHex, 0.22);
  const darkMat = makeToyMat(4859205, assets, 1444373, 0.1, 0.35);
  const creamMat = makeToyMat(16774358, assets, 3353372, 0.08, 0.15);
  const goldMat = makeToyMat(15906565, assets, 5059584, 0.2, 0.38);
  const glowMat = makeGlowMat(def.sparkHex);
  const addM = (geo, mat, px = 0, py = 0, pz = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE3.Mesh(geo, mat);
    m.position.set(px, py, pz);
    m.scale.set(sx, sy, sz);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    m.receiveShadow = true;
    root.add(m);
    return m;
  };
  switch (kind) {
    case "spring": {
      addM(g.cylFlat, darkMat, 0, 0.1, 0, 0.9, 0.7, 0.9);
      addM(g.cylFlat, darkMat, 0, 0.88, 0, 0.9, 0.7, 0.9);
      for (let i = 0; i < 4; i++) {
        addM(g.torusThin, mainMat, 0, 0.24 + i * 0.17, 0, 0.95, 0.95, 1.1, Math.PI / 2 + 0.16, 0, 0);
      }
      addM(g.sphere, glowMat, 0, 0.5, 0, 0.8, 0.8, 0.8);
      break;
    }
    case "bearing": {
      addM(g.torus, darkMat, 0, 0.45, 0, 1.15, 1.15, 1.35, Math.PI / 2, 0, 0);
      addM(g.torusThin, creamMat, 0, 0.45, 0, 0.65, 0.65, 1.6, Math.PI / 2, 0, 0);
      for (let i = 0; i < 6; i++) {
        const a = i / 6 * Math.PI * 2;
        addM(g.sphere, glowMat, Math.cos(a) * 0.34, 0.45, Math.sin(a) * 0.34, 0.55, 0.55, 0.55);
      }
      break;
    }
    case "battery_cell": {
      addM(g.cyl, mainMat, 0, 0.44, 0, 1.05, 1.15, 1.05);
      addM(g.cylFlat, darkMat, 0, 0.08, 0, 0.82, 0.9, 0.82);
      addM(g.cylFlat, goldMat, 0, 0.84, 0, 0.82, 0.7, 0.82);
      addM(g.cyl, goldMat, 0, 0.95, 0, 0.42, 0.22, 0.42);
      addM(g.box, glowMat, 0, 0.48, 0.33, 0.24, 1.5, 0.15);
      break;
    }
    case "copper_spool": {
      addM(g.cylFlat, darkMat, 0, 0.12, 0, 1.12, 0.85, 1.12);
      addM(g.cylFlat, darkMat, 0, 0.78, 0, 1.12, 0.85, 1.12);
      addM(g.cyl, mainMat, 0, 0.45, 0, 1.12, 0.88, 1.12);
      for (let i = 0; i < 3; i++) {
        addM(g.torusThin, goldMat, 0, 0.28 + i * 0.16, 0, 1.15, 1.15, 0.8, Math.PI / 2, 0, 0);
      }
      break;
    }
    case "tractor_hub": {
      addM(g.torus, darkMat, 0, 0.48, 0, 1.18, 1.18, 2.2, 0, 0, 0);
      addM(g.cylFlat, mainMat, 0, 0.48, 0, 0.78, 2.1, 0.78, Math.PI / 2, 0, 0);
      addM(g.cyl, darkMat, 0, 0.48, 0, 0.42, 0.7, 0.42, Math.PI / 2, 0, 0);
      for (let i = 0; i < 6; i++) {
        const a = i / 6 * Math.PI * 2;
        addM(g.sphere, creamMat, Math.cos(a) * 0.24, 0.48 + Math.sin(a) * 0.24, 0.19, 0.32, 0.32, 0.32);
      }
      break;
    }
    case "rail_segment": {
      addM(g.box, mainMat, 0, 0.14, 0, 1.5, 0.55, 0.85);
      addM(g.box, darkMat, 0, 0.44, 0, 1.48, 1.65, 0.26);
      addM(g.box, mainMat, 0, 0.74, 0, 1.5, 0.65, 0.56);
      addM(g.box, goldMat, -0.45, 0.16, 0, 0.18, 0.7, 0.95);
      addM(g.box, goldMat, 0.45, 0.16, 0, 0.18, 0.7, 0.95);
      break;
    }
    case "pulley": {
      addM(g.torus, goldMat, 0, 0.42, 0, 0.92, 0.92, 1.25);
      addM(g.cylFlat, mainMat, 0, 0.42, 0, 0.68, 1.1, 0.68, Math.PI / 2, 0, 0);
      addM(g.box, darkMat, 0, 0.76, 0, 0.28, 1.35, 0.45);
      addM(g.torusThin, creamMat, 0, 0.96, 0, 0.42, 0.42, 0.65);
      break;
    }
    case "fan_blade": {
      addM(g.cyl, darkMat, 0, 0.42, 0, 0.52, 0.38, 0.52);
      addM(g.sphere, goldMat, 0, 0.58, 0, 0.75, 0.55, 0.75);
      for (let i = 0; i < 4; i++) {
        const a = i / 4 * Math.PI * 2;
        addM(
          g.box,
          i % 2 === 0 ? mainMat : creamMat,
          Math.cos(a) * 0.42,
          0.42,
          Math.sin(a) * 0.42,
          0.85,
          0.22,
          0.4,
          0.28,
          -a,
          0
        );
      }
      break;
    }
    case "brake_disc": {
      addM(g.cylFlat, creamMat, 0, 0.48, 0, 1.22, 0.8, 1.22, Math.PI / 2, 0, 0);
      addM(g.cylFlat, darkMat, 0, 0.48, 0, 0.55, 1.4, 0.55, Math.PI / 2, 0, 0);
      addM(g.box, mainMat, 0.42, 0.68, 0, 0.45, 1.3, 0.42, 0, 0, -0.45);
      break;
    }
    case "ballast_plate": {
      addM(g.box, darkMat, 0, 0.22, 0, 1.45, 1.55, 1.1);
      addM(g.box, goldMat, 0, 0.45, 0.24, 1.25, 0.22, 0.14);
      addM(g.box, goldMat, 0, 0.45, -0.24, 1.25, 0.22, 0.14);
      addM(g.torusThin, creamMat, 0, 0.52, 0, 0.58, 0.58, 0.85);
      break;
    }
    case "anchor": {
      addM(g.cylThin, mainMat, 0, 0.55, 0, 1.2, 1.05, 1.2);
      addM(g.box, darkMat, 0, 0.82, 0, 1, 0.42, 0.22);
      addM(g.torus, mainMat, 0, 0.36, 0, 1.15, 0.9, 1.15, 0, 0, Math.PI);
      addM(g.torusThin, goldMat, 0, 1.06, 0, 0.48, 0.48, 0.7);
      break;
    }
    case "pressure_can": {
      addM(g.cyl, mainMat, 0, 0.48, 0, 0.95, 1.25, 0.95);
      addM(g.sphere, mainMat, 0, 0.9, 0, 1.75, 1.1, 1.75);
      addM(g.cyl, goldMat, 0, 1.12, 0, 0.34, 0.26, 0.34);
      addM(g.box, darkMat, 0.22, 1.08, 0, 0.35, 0.35, 0.25);
      addM(g.sphere, glowMat, 0, 0.54, 0.32, 0.65, 0.65, 0.35);
      break;
    }
    case "conveyor_motor": {
      addM(g.box, mainMat, -0.08, 0.42, 0, 1.15, 1.9, 0.95);
      addM(g.cyl, darkMat, 0.44, 0.42, 0, 0.62, 0.45, 0.62, 0, 0, Math.PI / 2);
      addM(g.torusThin, creamMat, 0.58, 0.42, 0, 0.65, 0.65, 1, 0, Math.PI / 2, 0);
      addM(g.box, darkMat, -0.08, 0.1, 0, 1.3, 0.45, 1.15);
      break;
    }
    case "storm_coil": {
      addM(g.cylFlat, darkMat, 0, 0.12, 0, 1.05, 1.2, 1.05);
      addM(g.cyl, mainMat, 0, 0.52, 0, 0.55, 1.05, 0.55);
      addM(g.torusThin, goldMat, 0, 0.36, 0, 0.95, 0.95, 1, Math.PI / 2, 0, 0);
      addM(g.torusThin, goldMat, 0, 0.58, 0, 0.85, 0.85, 1, Math.PI / 2, 0, 0);
      addM(g.sphere, glowMat, 0, 0.98, 0, 1.45, 1.45, 1.45);
      break;
    }
    case "crane_hook": {
      addM(g.box, goldMat, 0, 0.82, 0, 0.72, 1.55, 0.52);
      addM(g.box, darkMat, 0, 0.82, 0, 0.76, 0.4, 0.56);
      addM(g.cylThin, darkMat, 0, 0.52, 0, 1.1, 0.42, 1.1);
      addM(g.torus, darkMat, 0.06, 0.28, 0, 0.65, 0.65, 1.1, 0, 0, Math.PI * 0.7);
      break;
    }
    case "antenna_mast": {
      addM(g.cone, darkMat, 0, 0.18, 0, 1.1, 0.85, 1.1);
      addM(g.cylThin, creamMat, 0, 0.64, 0, 0.85, 1.05, 0.85);
      addM(g.cone, mainMat, 0, 0.84, 0.12, 1.15, 0.55, 1.15, -Math.PI * 0.65, 0, 0);
      addM(g.sphere, glowMat, 0, 1.14, 0, 0.82, 0.82, 0.82);
      break;
    }
    case "steel_plate": {
      addM(g.box, mainMat, 0, 0.24, 0, 1.55, 0.52, 1.35);
      addM(g.box, creamMat, 0, 0.34, 0, 1.25, 0.25, 0.22);
      for (const rx of [-0.4, 0.4]) {
        for (const rz of [-0.34, 0.34]) {
          addM(g.cylFlat, goldMat, rx, 0.35, rz, 0.2, 0.5, 0.2);
        }
      }
      break;
    }
    case "rubber_insulator": {
      addM(g.box, darkMat, 0, 0.16, 0, 1.32, 0.72, 1.12);
      addM(g.box, mainMat, 0, 0.34, 0, 1.18, 0.62, 0.98);
      for (let i = -1; i <= 1; i++) {
        addM(g.box, creamMat, 0, 0.47, i * 0.22, 1.05, 0.22, 0.12);
      }
      addM(g.sphere, glowMat, 0, 0.54, 0, 0.62, 0.38, 0.62);
      break;
    }
  }
  root.scale.setScalar(scale);
  return root;
}

// src/vfx.ts
import * as THREE4 from "three";
var ARC_SEGMENTS = 6;
var VfxSystem = class {
  group = new THREE4.Group();
  sparks = [];
  rings = [];
  streaks = [];
  arcs = [];
  arcCount = 0;
  // Player magnet aura rings on ground
  magnetAuraGroup = new THREE4.Group();
  outerRing;
  innerWave;
  auraPulse = 0;
  sparkGeo = new THREE4.OctahedronGeometry(0.17, 0);
  ringGeo = new THREE4.RingGeometry(0.78, 1, 32);
  segGeo = new THREE4.CylinderGeometry(0.055, 0.055, 1, 5);
  streakGeo = new THREE4.PlaneGeometry(1, 1);
  tmpStart = new THREE4.Vector3();
  tmpEnd = new THREE4.Vector3();
  tmpDir = new THREE4.Vector3();
  tmpUp = new THREE4.Vector3(0, 1, 0);
  tmpQuat = new THREE4.Quaternion();
  constructor(scene) {
    scene.add(this.group);
    this.ringGeo.rotateX(-Math.PI / 2);
    this.streakGeo.rotateX(-Math.PI / 2);
    const outerGeo = new THREE4.RingGeometry(0.95, 1, 56);
    outerGeo.rotateX(-Math.PI / 2);
    const outerMat = new THREE4.MeshBasicMaterial({
      color: 5439448,
      transparent: true,
      opacity: 0.72,
      side: THREE4.DoubleSide,
      depthWrite: false
    });
    this.outerRing = new THREE4.Mesh(outerGeo, outerMat);
    this.outerRing.position.y = 0.05;
    const waveGeo = new THREE4.RingGeometry(0.76, 0.88, 56);
    waveGeo.rotateX(-Math.PI / 2);
    const waveMat = new THREE4.MeshBasicMaterial({
      color: 16765030,
      transparent: true,
      opacity: 0.48,
      side: THREE4.DoubleSide,
      depthWrite: false
    });
    this.innerWave = new THREE4.Mesh(waveGeo, waveMat);
    this.innerWave.position.y = 0.055;
    this.magnetAuraGroup.add(this.outerRing);
    this.magnetAuraGroup.add(this.innerWave);
    this.group.add(this.magnetAuraGroup);
    for (let i = 0; i < 16; i++) {
      const mat = new THREE4.MeshBasicMaterial({
        color: i % 2 === 0 ? 6225892 : 16770155,
        transparent: true,
        opacity: 0.92
      });
      const segments = [];
      for (let s = 0; s < ARC_SEGMENTS; s++) {
        const mesh = new THREE4.Mesh(this.segGeo, mat);
        mesh.visible = false;
        this.group.add(mesh);
        segments.push(mesh);
      }
      this.arcs.push({ segments, mat });
    }
  }
  beginFrame() {
    this.arcCount = 0;
    for (const a of this.arcs) {
      for (const seg of a.segments) {
        seg.visible = false;
      }
    }
  }
  updateMagnetAura(x, z, radius, active, dt) {
    this.magnetAuraGroup.position.set(x, 0, z);
    if (active) {
      this.auraPulse = (this.auraPulse + dt * 3.4) % 1;
      this.outerRing.scale.setScalar(radius);
      this.outerRing.material.opacity = 0.72;
      this.outerRing.material.color.setHex(5439448);
      const waveScale = radius * (1 - this.auraPulse * 0.72);
      this.innerWave.visible = true;
      this.innerWave.scale.setScalar(Math.max(0.4, waveScale));
      this.innerWave.material.opacity = (1 - this.auraPulse) * 0.6;
    } else {
      this.outerRing.scale.setScalar(radius);
      this.outerRing.material.opacity = 0.14;
      this.outerRing.material.color.setHex(16769416);
      this.innerWave.visible = false;
    }
  }
  drawMagnetArc(fromX, fromY, fromZ, toX, toY, toZ, time, colorHex) {
    if (this.arcCount >= this.arcs.length) return;
    const arc = this.arcs[this.arcCount++];
    if (colorHex !== void 0) {
      arc.mat.color.setHex(colorHex);
    } else {
      arc.mat.color.setHex(this.arcCount % 2 === 0 ? 6225892 : 16770155);
    }
    const dx = toX - fromX;
    const dz = toZ - fromZ;
    const len = Math.hypot(dx, dz) || 1;
    const perpX = -dz / len;
    const perpZ = dx / len;
    const jagScale = Math.min(0.24, len * 0.065);
    const liftScale = Math.min(0.42, len * 0.12);
    const getPoint = (t, out) => {
      const env = Math.sin(t * Math.PI);
      const jag = Math.sin(t * 14 + time * 34 + this.arcCount * 2.3) * jagScale * env;
      const lift = env * liftScale;
      out.set(
        fromX + dx * t + perpX * jag,
        fromY + (toY - fromY) * t + lift,
        fromZ + dz * t + perpZ * jag
      );
    };
    for (let s = 0; s < ARC_SEGMENTS; s++) {
      const t0 = s / ARC_SEGMENTS;
      const t1 = (s + 1) / ARC_SEGMENTS;
      getPoint(t0, this.tmpStart);
      getPoint(t1, this.tmpEnd);
      this.tmpDir.subVectors(this.tmpEnd, this.tmpStart);
      const segLen = this.tmpDir.length();
      const mesh = arc.segments[s];
      mesh.visible = true;
      mesh.position.copy(this.tmpStart).addScaledVector(this.tmpDir, 0.5);
      if (segLen > 1e-3) {
        this.tmpDir.divideScalar(segLen);
        this.tmpQuat.setFromUnitVectors(this.tmpUp, this.tmpDir);
        mesh.quaternion.copy(this.tmpQuat);
      }
      const thickness = 0.78 + Math.sin((t0 + t1) * 0.5 * Math.PI) * 0.45;
      mesh.scale.set(thickness, Math.max(0.04, segLen * 1.08), thickness);
    }
  }
  spawnSparks(x, y, z, colorHex, count = 8, speed = 6.5) {
    for (let i = 0; i < count; i++) {
      const mat = new THREE4.MeshBasicMaterial({ color: colorHex });
      const mesh = new THREE4.Mesh(this.sparkGeo, mat);
      mesh.position.set(x, y, z);
      const ang = Math.random() * Math.PI * 2;
      const spd = speed * (0.45 + Math.random() * 0.75);
      const vy = 2.5 + Math.random() * 5.5;
      this.group.add(mesh);
      this.sparks.push({
        mesh,
        vx: Math.cos(ang) * spd,
        vy,
        vz: Math.sin(ang) * spd,
        life: 0,
        maxLife: 0.24 + Math.random() * 0.2,
        rotSpeed: (Math.random() - 0.5) * 18
      });
    }
  }
  spawnRing(x, z, colorHex, maxScale = 2.8, duration = 0.34) {
    const mat = new THREE4.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.88,
      side: THREE4.DoubleSide,
      depthWrite: false
    });
    const mesh = new THREE4.Mesh(this.ringGeo, mat);
    mesh.position.set(x, 0.08, z);
    mesh.scale.setScalar(0.35);
    this.group.add(mesh);
    this.rings.push({
      mesh,
      life: 0,
      maxLife: duration,
      maxScale
    });
  }
  spawnSweepStreak(x, z, angleY, width, length, colorHex = 16739166, duration = 0.22) {
    const mat = new THREE4.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.52,
      side: THREE4.DoubleSide,
      depthWrite: false
    });
    const mesh = new THREE4.Mesh(this.streakGeo, mat);
    mesh.position.set(x, 0.14, z);
    mesh.rotation.y = angleY;
    mesh.scale.set(width, 1, length);
    this.group.add(mesh);
    this.streaks.push({
      mesh,
      life: 0,
      maxLife: duration
    });
  }
  update(dt) {
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.life += dt;
      if (s.life >= s.maxLife) {
        this.group.remove(s.mesh);
        s.mesh.material.dispose();
        this.sparks.splice(i, 1);
        continue;
      }
      s.vy -= 18 * dt;
      s.mesh.position.x += s.vx * dt;
      s.mesh.position.y = Math.max(0.08, s.mesh.position.y + s.vy * dt);
      s.mesh.position.z += s.vz * dt;
      s.mesh.rotation.x += s.rotSpeed * dt;
      s.mesh.rotation.y += s.rotSpeed * dt;
      const sc = 1 - s.life / s.maxLife;
      s.mesh.scale.setScalar(Math.max(0.05, sc));
    }
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.life += dt;
      if (r.life >= r.maxLife) {
        this.group.remove(r.mesh);
        r.mesh.material.dispose();
        this.rings.splice(i, 1);
        continue;
      }
      const p = r.life / r.maxLife;
      const ease = 1 - Math.pow(1 - p, 2);
      r.mesh.scale.setScalar(0.35 + (r.maxScale - 0.35) * ease);
      r.mesh.material.opacity = (1 - p) * 0.88;
    }
    for (let i = this.streaks.length - 1; i >= 0; i--) {
      const st = this.streaks[i];
      st.life += dt;
      if (st.life >= st.maxLife) {
        this.group.remove(st.mesh);
        st.mesh.material.dispose();
        this.streaks.splice(i, 1);
        continue;
      }
      const p = st.life / st.maxLife;
      st.mesh.material.opacity = (1 - p) * 0.5;
    }
  }
  clearTransient() {
    for (const s of this.sparks) {
      this.group.remove(s.mesh);
      s.mesh.material.dispose();
    }
    this.sparks = [];
    for (const r of this.rings) {
      this.group.remove(r.mesh);
      r.mesh.material.dispose();
    }
    this.rings = [];
    for (const st of this.streaks) {
      this.group.remove(st.mesh);
      st.mesh.material.dispose();
    }
    this.streaks = [];
    this.beginFrame();
  }
};

// src/platform.ts
var memStore = /* @__PURE__ */ new Map();
// Earlier releases shared this key with V6, so a legacy score has no reliable version.
var LEGACY_BEST_KEY = "scrap_kingdom_best_score_v1";
var BEST_KEY = "scrap_kingdom_v5_best_score";
var NO_SHAKE_KEY = "scrap_kingdom_no_shake_v2";
var OPEN_WORLD_SAVE_KEY = "scrap_kingdom_open_world_v3";
var SCRAP_RAIL_STATIONS = new Set(["wp_workshop","wp_canyon","wp_conveyor","wp_pier"]);
var SCRAP_STORM = {x:19,z:8,r:7.8};
var WORKSHOP_SPAWN_X = 45;
var WORKSHOP_SPAWN_Z = 75;
var VALID_SCRAP_SET = new Set(ALL_SCRAP_KINDS);
var VALID_MISSION_SET = /* @__PURE__ */ new Set(["mission_scrapyard", "mission_harbor", "mission_landfill"]);
function createDefaultOpenWorldSave() {
  return {
    schemaVersion: 5,
    noShake: false,
    muted: false,
    discoveredBeacons: ["wp_workshop"],
    completedObjectives: [],
    trackedObjectiveId: "obj_v4_relay_1",
    score: 0,
    kills: 0,
    upgrades: { radius: 0, light: 0, throw: 0 },
    safePos: { x: WORKSHOP_SPAWN_X, z: WORKSHOP_SPAWN_Z, beaconId: "wp_workshop" },
    visitedFrontierChunks: [],
    discoveredSalvage: ["can", "cog", "door"],
    favouriteSalvage: ["spring", "battery_cell", "steel_plate", "rubber_insulator"],
    unlockedRecipes: [],
    bonusLives: 0,
    bonusArmor: 0,
    repeatableCompleted: 0,
    completedMissions: [],
    missionPrizes: [],
    trackedMissionId: "mission_scrapyard"
  };
}
function sanitizeOpenWorldSave(raw) {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw;
  const def = createDefaultOpenWorldSave();
  const rawPos = obj.safePos && typeof obj.safePos === "object" ? obj.safePos : {};
  const sx = Number(rawPos.x);
  const sz = Number(rawPos.z);
  const safeX = Number.isFinite(sx) ? sx : def.safePos.x;
  const safeZ = Number.isFinite(sz) ? sz : def.safePos.z;
  const beaconId = typeof rawPos.beaconId === "string" ? rawPos.beaconId : "wp_workshop";
  const rawUp = obj.upgrades && typeof obj.upgrades === "object" ? obj.upgrades : {};
  const beacons = Array.isArray(obj.discoveredBeacons) ? Array.from(/* @__PURE__ */ new Set(["wp_workshop", ...obj.discoveredBeacons.filter((x) => typeof x === "string")])) : [...def.discoveredBeacons];
  const completed = Array.isArray(obj.completedObjectives) ? Array.from(new Set(obj.completedObjectives.filter((x) => typeof x === "string"))) : [];
  const visited = Array.isArray(obj.visitedFrontierChunks) ? Array.from(new Set(obj.visitedFrontierChunks.filter((x) => typeof x === "string"))).slice(0, 200) : [];
  const discoveredSalvage = Array.isArray(obj.discoveredSalvage) ? Array.from(
    /* @__PURE__ */ new Set([
      "can",
      "cog",
      "door",
      ...obj.discoveredSalvage.filter((x) => typeof x === "string" && VALID_SCRAP_SET.has(x))
    ])
  ) : [...def.discoveredSalvage];
  const favouriteSalvage = Array.isArray(obj.favouriteSalvage) ? Array.from(
    new Set(obj.favouriteSalvage.filter((x) => typeof x === "string" && VALID_SCRAP_SET.has(x)))
  ) : [...def.favouriteSalvage || []];
  const unlockedRecipes = Array.isArray(obj.unlockedRecipes) ? Array.from(new Set(obj.unlockedRecipes.filter((x) => typeof x === "string"))) : [];
  const completedMissions = Array.isArray(obj.completedMissions) ? Array.from(
    new Set(obj.completedMissions.filter((x) => typeof x === "string" && VALID_MISSION_SET.has(x)))
  ) : [];
  const missionPrizes = Array.isArray(obj.missionPrizes) ? Array.from(new Set(obj.missionPrizes.filter((x) => typeof x === "string"))) : [];
  const trackedMissionId = typeof obj.trackedMissionId === "string" && VALID_MISSION_SET.has(obj.trackedMissionId) ? obj.trackedMissionId : obj.trackedMissionId === null ? null : def.trackedMissionId;
  return {
    schemaVersion: 5,
    noShake: Boolean(obj.noShake),
    muted: Boolean(obj.muted),
    discoveredBeacons: beacons,
    completedObjectives: completed,
    trackedObjectiveId: typeof obj.trackedObjectiveId === "string" ? obj.trackedObjectiveId : def.trackedObjectiveId,
    score: Number.isFinite(Number(obj.score)) ? Math.max(0, Math.floor(Number(obj.score))) : 0,
    kills: Number.isFinite(Number(obj.kills)) ? Math.max(0, Math.floor(Number(obj.kills))) : 0,
    upgrades: {
      radius: Number.isFinite(Number(rawUp.radius)) ? Math.max(0, Math.min(5, Math.floor(Number(rawUp.radius)))) : 0,
      light: Number.isFinite(Number(rawUp.light)) ? Math.max(0, Math.min(5, Math.floor(Number(rawUp.light)))) : 0,
      throw: Number.isFinite(Number(rawUp.throw)) ? Math.max(0, Math.min(5, Math.floor(Number(rawUp.throw)))) : 0
    },
    safePos: { x: safeX, z: safeZ, beaconId },
    visitedFrontierChunks: visited,
    discoveredSalvage,
    favouriteSalvage,
    unlockedRecipes,
    bonusLives: Number.isFinite(Number(obj.bonusLives)) ? Math.max(0, Math.min(4, Math.floor(Number(obj.bonusLives)))) : 0,
    bonusArmor: Number.isFinite(Number(obj.bonusArmor)) ? Math.max(0, Math.min(4, Math.floor(Number(obj.bonusArmor)))) : 0,
    repeatableCompleted: Number.isFinite(Number(obj.repeatableCompleted)) ? Math.max(0, Math.floor(Number(obj.repeatableCompleted))) : 0,
    completedMissions,
    missionPrizes,
    trackedMissionId
  };
}
function hasPlatformStorage() {
  try {
    return Boolean(window.pillowfort?.storage && window.parent && window.parent !== window);
  } catch {
    return Boolean(window.pillowfort?.storage);
  }
}
async function loadBestScore(key=BEST_KEY) {
  try {
    if (hasPlatformStorage() && window.pillowfort?.storage) {
      const val = await Promise.race([
        window.pillowfort.storage.get(key, 0),
        new Promise((resolve) => setTimeout(() => resolve(0), 600))
      ]);
      return typeof val === "number" && Number.isFinite(val) ? val : 0;
    }
  } catch {
  }
  try {
    const raw = window.localStorage.getItem(key);
    if (raw) {
      const n = Number(JSON.parse(raw));
      return Number.isFinite(n) ? n : 0;
    }
  } catch {
  }
  const mem = memStore.get(key);
  return mem ? Number(mem) || 0 : 0;
}
async function saveBestScore(score) {
  const clean = Math.max(0, Math.floor(score));
  memStore.set(BEST_KEY, String(clean));
  try {
    if (hasPlatformStorage() && window.pillowfort?.storage) {
      await window.pillowfort.storage.set(BEST_KEY, clean);
      return;
    }
  } catch {
  }
  try {
    window.localStorage.setItem(BEST_KEY, JSON.stringify(clean));
  } catch {
  }
}
async function loadNoShake() {
  try {
    if (hasPlatformStorage() && window.pillowfort?.storage) {
      const val = await Promise.race([
        window.pillowfort.storage.get(NO_SHAKE_KEY, false),
        new Promise((resolve) => setTimeout(() => resolve(false), 400))
      ]);
      return Boolean(val);
    }
  } catch {
  }
  try {
    const raw = window.localStorage.getItem(NO_SHAKE_KEY);
    if (raw) return Boolean(JSON.parse(raw));
  } catch {
  }
  return memStore.get(NO_SHAKE_KEY) === "true";
}
async function saveNoShake(noShake) {
  memStore.set(NO_SHAKE_KEY, String(noShake));
  try {
    if (hasPlatformStorage() && window.pillowfort?.storage) {
      await window.pillowfort.storage.set(NO_SHAKE_KEY, noShake);
      return;
    }
  } catch {
  }
  try {
    window.localStorage.setItem(NO_SHAKE_KEY, JSON.stringify(noShake));
  } catch {
  }
}
async function loadOpenWorldSave() {
  try {
    if (hasPlatformStorage() && window.pillowfort?.storage) {
      const val = await Promise.race([
        window.pillowfort.storage.get(OPEN_WORLD_SAVE_KEY, null),
        new Promise((resolve) => setTimeout(() => resolve(null), 600))
      ]);
      const clean = sanitizeOpenWorldSave(val);
      if (clean) return clean;
    }
  } catch {
  }
  try {
    const raw = window.localStorage.getItem(OPEN_WORLD_SAVE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const clean = sanitizeOpenWorldSave(parsed);
      if (clean) return clean;
    }
  } catch {
  }
  const mem = memStore.get(OPEN_WORLD_SAVE_KEY);
  if (mem) {
    try {
      return sanitizeOpenWorldSave(JSON.parse(mem));
    } catch {
      return null;
    }
  }
  return null;
}
async function saveOpenWorldSave(data) {
  const clean = sanitizeOpenWorldSave(data) || createDefaultOpenWorldSave();
  memStore.set(OPEN_WORLD_SAVE_KEY, JSON.stringify(clean));
  try {
    if (hasPlatformStorage() && window.pillowfort?.storage) {
      await window.pillowfort.storage.set(OPEN_WORLD_SAVE_KEY, clean);
    }
  } catch {
  }
  try {
    window.localStorage.setItem(OPEN_WORLD_SAVE_KEY, JSON.stringify(clean));
  } catch {
  }
}
async function clearOpenWorldSave() {
  memStore.delete(OPEN_WORLD_SAVE_KEY);
  try {
    if (hasPlatformStorage() && window.pillowfort?.storage?.delete) {
      await window.pillowfort.storage.delete(OPEN_WORLD_SAVE_KEY);
    } else if (hasPlatformStorage() && window.pillowfort?.storage) {
      await window.pillowfort.storage.set(OPEN_WORLD_SAVE_KEY, null);
    }
  } catch {
  }
  try {
    window.localStorage.removeItem(OPEN_WORLD_SAVE_KEY);
  } catch {
  }
}
function registerPlatformAutoSave(getter) {
  try {
    if (window.pillowfort?.storage?.onAutoSave) {
      return window.pillowfort.storage.onAutoSave(getter, { intervalMs: 12e3 });
    }
  } catch {
  }
  return () => {
  };
}
function updateTouchControls(playing) {
  if (!playing) {
    window.pillowfort?.gamepad?.setControls(null);
    return;
  }
  window.pillowfort?.gamepad?.setControls({
    dpad: "wasd",
    a: { label: "\u5438\u9435", key: "Space" },
    b: { label: "\u767C\u5C04", key: "F" },
    x: { label: "\u5207\u63DBQ", key: "Q" },
    y: { label: "\u8F2A\u76E4E", key: "E" }
  });
}

// src/world.ts
import * as THREE5 from "three";
var V2_ARENA_RADIUS = 14.5;
var V2_WALKABLE_AREA_M2 = Math.PI * V2_ARENA_RADIUS * V2_ARENA_RADIUS;
var CHUNK_SIZE = 30;
var CORE_MIN = 0;
var CORE_MAX = 3;
var STREAM_RADIUS = 1;
var WORKSHOP_CX = 1;
var WORKSHOP_CZ = 2;
var WORKSHOP_CENTER_X = WORKSHOP_CX * CHUNK_SIZE + CHUNK_SIZE * 0.5;
var WORKSHOP_CENTER_Z = WORKSHOP_CZ * CHUNK_SIZE + CHUNK_SIZE * 0.5;
var MISSION_CHAIN_DEFS = [
  {
    id: "mission_scrapyard",
    shortTag: "\u5EE2\u8ECA",
    title: "\u4EFB\u52D9\u93C8 I\uFF1A\u5EE2\u8ECA\u5834\u65B7\u6A4B\u4FEE\u5FA9",
    subtitle: "\u62C6\u89E3 3 \u5EA7\u5EE2\u8ECA\u7D44\u4EF6\uFF0C\u642C\u904B\u4E26\u5B89\u88DD 3 \u584A\u6A4B\u9762\u677F\u8DE8\u8D8A\u5CFD\u8C37\u88C2\u7E2B",
    districtId: "canyon",
    startX: 75,
    startZ: 100,
    totalSteps: 3,
    rewardScore: 520,
    rewardUpgrade: "throw",
    rewardPrizeName: "\u5CFD\u8C37\u67B6\u6A4B\u5FBD\u7AE0",
    rewardLabel: "+520\u5206\u30FB\u91CD\u7832\u5F37\u5316\u30FB\u5CFD\u8C37\u67B6\u6A4B\u5FBD\u7AE0"
  },
  {
    id: "mission_harbor",
    shortTag: "\u6E2F\u7063",
    title: "\u4EFB\u52D9\u93C8 II\uFF1A\u78C1\u66B4\u6E2F\u7063\u6975\u6027\u9598\u9580",
    subtitle: "\u5207\u63DB N/S \u6975\u6027\u5F15\u5C0E\u78C1\u6027\u8CA8\u6AC3\u8207\u78C1\u6D6E\u6E21\u8F2A\uFF0C\u89E3\u9396\u98A8\u66B4\u9598\u9580\u6E21\u6D77",
    districtId: "pier",
    startX: 104,
    startZ: 41,
    totalSteps: 3,
    rewardScore: 560,
    rewardUpgrade: "radius",
    rewardPrizeName: "\u78C1\u66B4\u822A\u6D77\u5FBD\u7AE0",
    rewardLabel: "+560\u5206\u30FB\u78C1\u5708\u5F37\u5316\u30FB\u78C1\u66B4\u822A\u6D77\u5FBD\u7AE0"
  },
  {
    id: "mission_landfill",
    shortTag: "\u63A9\u57CB",
    title: "\u4EFB\u52D9\u93C8 III\uFF1A\u6A5F\u5668\u4EBA\u63A9\u57CB\u5834\u8B77\u9001",
    subtitle: "\u8B77\u9001\u56DE\u6536\u8ECA\u6CBF\u5DE5\u696D\u8DEF\u7DDA\u524D\u9032\uFF0C\u65BC 2 \u8655\u6AA2\u67E5\u7AD9\u4FEE\u5FA9\u4E26\u62B5\u9054\u56DE\u6536\u7E3D\u7AD9",
    districtId: "conveyor",
    startX: 11,
    startZ: 74,
    totalSteps: 3,
    rewardScore: 580,
    rewardUpgrade: "light",
    rewardPrizeName: "\u56DE\u6536\u7E3D\u7AD9\u5FBD\u7AE0",
    rewardLabel: "+580\u5206\u30FB\u8F15\u91CF\u5F37\u5316\u30FB\u56DE\u6536\u7E3D\u7AD9\u5FBD\u7AE0"
  }
];
var ELEVATED_LEDGES = [
  { id: "ledge_workshop", cx: 1, cz: 2, x: 38.5, z: 68.5, halfW: 2.3, halfL: 2.3, height: 1.35, lootKind: "steel_plate" },
  { id: "ledge_scrapyard", cx: 2, cz: 3, x: 64.5, z: 103.5, halfW: 2.3, halfL: 2.1, height: 1.45, lootKind: "battery_cell" },
  { id: "ledge_harbor", cx: 3, cz: 1, x: 96.5, z: 41.5, halfW: 2.3, halfL: 2.1, height: 1.45, lootKind: "rubber_insulator" }
];
var POWER_SOCKETS = [
  { id: "sock_workshop", cx: 1, cz: 2, x: 49.5, z: 79.5, label: "\u5DE5\u574A\u8D85\u5145\u63D2\u5EA7", effect: "heal_boost" },
  { id: "sock_scrapyard", cx: 2, cz: 3, x: 70.5, z: 102, label: "\u5CFD\u8C37\u540A\u81C2\u63D2\u5EA7", effect: "scrapyard_assist" },
  { id: "sock_harbor", cx: 3, cz: 1, x: 100.5, z: 41, label: "\u6E2F\u7063\u7A69\u58D3\u63D2\u5EA7", effect: "harbor_calm" },
  { id: "sock_landfill", cx: 0, cz: 2, x: 19, z: 62.5, label: "\u6AA2\u67E5\u7AD9\u4F9B\u96FB\u63D2\u5EA7", effect: "landfill_repair" }
];
var ELECTRIC_FLOORS = [
  { id: "elec_harbor", cx: 3, cz: 1, x: 104.5, z: 37.8, halfW: 2.3, halfL: 1.4 },
  { id: "elec_landfill", cx: 0, cz: 1, x: 15, z: 54.5, halfW: 2.7, halfL: 1.6 },
  { id: "elec_basin", cx: 0, cz: 0, x: 15, z: 11.5, halfW: 2.5, halfL: 1.6 }
];
var DISTRICTS = {
  workshop: {
    id: "workshop",
    name: "\u4FEE\u7406\u5DE5\u574A",
    floorHex: 14271128,
    accentHex: 2067084,
    roadHex: 6451330,
    minimapColor: "#1f8a8c"
  },
  canyon: {
    id: "canyon",
    name: "\u5EE2\u8ECA\u5CFD\u8C37",
    floorHex: 14916454,
    accentHex: 15906565,
    roadHex: 9396804,
    minimapColor: "#f2994a"
  },
  conveyor: {
    id: "conveyor",
    name: "\u8F38\u9001\u5E36\u5DE5\u696D\u5E36",
    floorHex: 10269629,
    accentHex: 15906565,
    roadHex: 4937832,
    minimapColor: "#56ccf2"
  },
  basin: {
    id: "basin",
    name: "\u78C1\u66B4\u76C6\u5730",
    floorHex: 9340600,
    accentHex: 4581631,
    roadHex: 5130867,
    minimapColor: "#bb6bd9"
  },
  pier: {
    id: "pier",
    name: "\u5EE2\u9435\u78BC\u982D",
    floorHex: 9287876,
    accentHex: 14241370,
    roadHex: 4810101,
    minimapColor: "#2d9cdb"
  },
  fortress: {
    id: "fortress",
    name: "\u58D3\u788E\u6A5F\u8981\u585E",
    floorHex: 8217960,
    accentHex: 14241370,
    roadHex: 4535352,
    minimapColor: "#eb5757"
  },
  frontier: {
    id: "frontier",
    name: "\u7A0B\u5E8F\u908A\u5883\u8352\u91CE",
    floorHex: 13609598,
    accentHex: 15906565,
    roadHex: 8022616,
    minimapColor: "#b09b7d"
  }
};
var FRONTIER_FLAVORS = [
  { name: "\u8352\u6F20\u5EE2\u9435\u539F", floorHex: 14264437, accentHex: 15906565, hasBelt: false, hasPulse: false, hasRamp: true },
  { name: "\u78C1\u5316\u9E7D\u7058", floorHex: 10065343, accentHex: 4581631, hasBelt: false, hasPulse: true, hasRamp: false },
  { name: "\u93FD\u8755\u8F38\u904B\u9053", floorHex: 9873584, accentHex: 15906565, hasBelt: true, hasPulse: false, hasRamp: false },
  { name: "\u5DE8\u68B0\u6B98\u9AB8\u5E36", floorHex: 12093042, accentHex: 14241370, hasBelt: false, hasPulse: false, hasRamp: true }
];
var WAYPOINT_DEFS = [
  { id: "wp_workshop", name: "\u4FEE\u7406\u5DE5\u574A\u71DF\u5730", districtId: "workshop", cx: 1, cz: 2, localX: 15, localZ: 15 },
  { id: "wp_canyon", name: "\u5EE2\u8ECA\u5CFD\u8C37\u54E8\u7AD9", districtId: "canyon", cx: 2, cz: 3, localX: 15, localZ: 15 },
  { id: "wp_conveyor", name: "\u8F38\u9001\u5E36\u6A1E\u7D10\u7AD9", districtId: "conveyor", cx: 0, cz: 2, localX: 15, localZ: 15 },
  { id: "wp_basin", name: "\u78C1\u66B4\u89C0\u6E2C\u7AD9", districtId: "basin", cx: 0, cz: 0, localX: 15, localZ: 15 },
  { id: "wp_pier", name: "\u5EE2\u9435\u78BC\u982D\u68E7\u6A4B", districtId: "pier", cx: 3, cz: 1, localX: 15, localZ: 15 },
  { id: "wp_fortress", name: "\u58D3\u788E\u6A5F\u8981\u585E\u524D\u54E8", districtId: "fortress", cx: 2, cz: 0, localX: 15, localZ: 15 }
];
var MAIN_RELAY_IDS = ["obj_v4_relay_1", "obj_v4_relay_2", "obj_v4_relay_3"];
var FORTRESS_BRIDGE_ID = "obj_v4_bridge_cable";
var OBJECTIVE_DEFS = [
  // === V4 MAIN STORY (3 RELAYS + BRIDGE RESTORATION) ===
  {
    id: "obj_v4_relay_1",
    title: "\u4E3B\u7DDA\uFF1A\u4FEE\u5FA9\u5CFD\u8C37\u4E2D\u7E7C\u7AD9",
    districtId: "canyon",
    type: "relay_repair",
    nonCombat: true,
    isMainStory: true,
    cx: 2,
    cz: 3,
    localX: 20.5,
    localZ: 11.5,
    target: 3,
    rewardBonusLives: 1,
    rewardScore: 260,
    rewardLabel: "\u96FB\u6C60\u5BB9\u91CF +1",
    hint: "\u9760\u8FD1\u4E2D\u7E7C\u7DDA\u5708\u6309\u4F4F\u3010\u7A7A\u767D\u9375\u3011\u6216\u6295\u64F2\u5C0E\u96FB\u5EE2\u9435\u4FEE\u5FA9 3 \u7D44\u7DDA\u5708"
  },
  {
    id: "obj_v4_relay_2",
    title: "\u4E3B\u7DDA\uFF1A\u4FEE\u5FA9\u5DE5\u696D\u4E2D\u7E7C\u7AD9",
    districtId: "conveyor",
    type: "relay_repair",
    nonCombat: true,
    isMainStory: true,
    cx: 0,
    cz: 2,
    localX: 10.5,
    localZ: 19.5,
    target: 3,
    rewardBonusArmor: 1,
    rewardScore: 280,
    rewardLabel: "\u78C1\u529B\u80CC\u5305 +1",
    hint: "\u9760\u8FD1\u5DE5\u696D\u4E2D\u7E7C\u5854\u6309\u4F4F\u3010\u7A7A\u767D\u9375\u3011\u70BA 3 \u7D44\u7DDA\u5708\u5145\u80FD\u9EDE\u4EAE\u5340\u57DF"
  },
  {
    id: "obj_v4_relay_3",
    title: "\u4E3B\u7DDA\uFF1A\u4FEE\u5FA9\u78C1\u66B4\u4E2D\u7E7C\u7AD9",
    districtId: "basin",
    type: "relay_repair",
    nonCombat: true,
    isMainStory: true,
    cx: 0,
    cz: 0,
    localX: 20.5,
    localZ: 19.5,
    target: 3,
    rewardUpgrade: "radius",
    rewardScore: 300,
    rewardLabel: "\u5F37\u529B\u78C1\u5708\u5F37\u5316",
    hint: "\u5728\u78C1\u66B4\u89C0\u6E2C\u7AD9\u65C1\u6309\u4F4F\u3010\u7A7A\u767D\u9375\u3011\u4FEE\u5FA9 3 \u5EA7\u7A69\u58D3\u7DDA\u5708"
  },
  {
    id: "obj_v4_bridge_cable",
    title: "\u4E3B\u7DDA\uFF1A\u5C0E\u96FB\u63A5\u901A\u8981\u585E\u5927\u6A4B",
    districtId: "fortress",
    type: "cable_bridge",
    nonCombat: true,
    isMainStory: true,
    cx: 2,
    cz: 0,
    localX: 15,
    localZ: 21,
    target: 3,
    rewardRecipe: "\u8981\u585E\u96FB\u7E9C\u85CD\u5716",
    rewardScore: 420,
    rewardLabel: "\u901A\u5F80\u8981\u585E\u30FB\u96FB\u7E9C\u914D\u65B9",
    hint: "\u4F9D\u5E8F\u8D70\u904E\u6216\u78C1\u529B\u555F\u52D5\u5927\u6A4B 3 \u500B\u63A5\u7DDA\u7BC0\u9EDE\uFF08\u651C\u5E36\u9285\u7DDA\u6372\u66F4\u5FEB\uFF09"
  },
  // === V4 NEW NON-COMBAT PUZZLES & EXPLORATION MISSIONS ===
  {
    id: "obj_v4_radio_blueprint",
    title: "\u7D44\u88DD\u63A2\u96AA\u968A\u7121\u7DDA\u96FB",
    districtId: "workshop",
    type: "assemble_radio",
    nonCombat: true,
    cx: 1,
    cz: 2,
    localX: 10.2,
    localZ: 19.5,
    target: 3,
    rewardRecipe: "\u63A2\u96AA\u96F7\u9054\u914D\u65B9",
    rewardScore: 240,
    rewardLabel: "\u96F7\u9054\u6383\u63CF\u914D\u65B9",
    hint: "\u5728\u5DE5\u574A\u62FE\u53D6 3 \u4EF6\u96F6\u4EF6\uFF08\u5929\u7DDA/\u9285\u7DDA/\u96FB\u6C60\u7B49\uFF09\u4E26\u9760\u8FD1\u7121\u7DDA\u96FB\u53F0\u7D44\u88DD"
  },
  {
    id: "obj_v4_battery_courier",
    title: "\u96FB\u6C60\u5FEB\u905E\u54E1",
    districtId: "workshop",
    type: "battery_courier",
    nonCombat: true,
    cx: 1,
    cz: 2,
    localX: 10,
    localZ: 11.2,
    target: 1,
    rewardUpgrade: "light",
    rewardScore: 260,
    rewardLabel: "\u79FB\u901F\u5F37\u5316",
    hint: "\u5728\u5DE5\u574A\u9818\u53D6\u5145\u96FB\u5305\u88F9\uFF0C\u6CBF\u4EFB\u610F\u8DEF\u7DDA\u5B89\u5168\u9001\u9054\u8F38\u9001\u5E36\u6A1E\u7D10\u7AD9 (0,2)"
  },
  {
    id: "obj_v4_tow_cart",
    title: "\u78C1\u529B\u62D6\u66F3\u62CB\u9328\u8CA8\u8ECA",
    districtId: "canyon",
    type: "tow_cart",
    nonCombat: true,
    cx: 0,
    cz: 3,
    localX: 11,
    localZ: 15,
    target: 10,
    rewardUpgrade: "radius",
    rewardScore: 280,
    rewardLabel: "\u727D\u5F15\u5F37\u5316\u30FB+280\u5206",
    hint: "\u9760\u8FD1\u62CB\u9328\u8CA8\u8ECA\u6309\u4F4F\u3010\u7A7A\u767D\u9375\u3011\u78C1\u529B\u62D6\u66F3\u81F3\u767C\u5149\u56DE\u6536\u683C\uFF08\u5E36\u8F2A\u8F42/\u9435\u677F\u66F4\u5FEB\uFF09"
  },
  {
    id: "obj_v4_sort_crane",
    title: "\u4F9D\u91CD\u91CF\u5206\u985E\u555F\u52D5\u540A\u8ECA",
    districtId: "pier",
    type: "weight_sort",
    nonCombat: true,
    cx: 3,
    cz: 1,
    localX: 15,
    localZ: 20.2,
    target: 2,
    rewardBonusArmor: 1,
    rewardScore: 310,
    rewardLabel: "\u78C1\u529B\u80CC\u5305 +1",
    hint: "\u651C\u5E36\u8F15\u578B\u5EE2\u9435\u7AD9\u4E0A\u9752\u8272\u79E4\u53F0\uFF0C\u518D\u651C\u5E36\u91CD\u578B\u5EE2\u9435(\u9435\u677F/\u8239\u9328/\u8ECA\u9580)\u7AD9\u4E0A\u9EC3\u8272\u79E4\u53F0"
  },
  {
    id: "obj_v4_polarity_gate",
    title: "\u78C1\u6975\u9598\u9580\u89E3\u8B0E",
    districtId: "basin",
    type: "polarity_gate",
    nonCombat: true,
    cx: 1,
    cz: 0,
    localX: 10.5,
    localZ: 20.5,
    target: 3,
    rewardBonusLives: 1,
    rewardScore: 320,
    rewardLabel: "\u96FB\u6C60\u5BB9\u91CF +1",
    hint: "\u4F9D\u5E8F\u89F8\u767C\u9598\u9580\u65C1\u7684 3 \u5EA7\u78C1\u6975\u958B\u95DC\uFF08\u9760\u8FD1\u6309\u3010\u7A7A\u767D\u9375\u3011\u6216\u767C\u5C04\u5EE2\u9435\uFF09"
  },
  {
    id: "obj_v4_scan_landmarks",
    title: "\u6383\u63CF\u4E09\u5927\u5EE2\u9435\u5730\u6A19",
    districtId: "canyon",
    type: "scan_landmarks",
    nonCombat: true,
    cx: 1,
    cz: 3,
    localX: 20.5,
    localZ: 10.5,
    target: 3,
    rewardRecipe: "\u5730\u6A19\u661F\u5716\u914D\u65B9",
    rewardScore: 300,
    rewardLabel: "\u661F\u5716\u914D\u65B9\u30FB+300\u5206",
    hint: "\u9760\u8FD1\u5DE5\u574A/\u5CFD\u8C37/\u78BC\u982D\u7684\u5730\u6A19\u5854\u4E26\u6309\u4F4F\u3010\u7A7A\u767D\u9375\u3011\u5B8C\u6210\u6383\u63CF"
  },
  {
    id: "obj_v4_free_bot",
    title: "\u89E3\u6551\u53D7\u56F0\u7DAD\u4FEE\u6A5F",
    districtId: "pier",
    type: "free_bot",
    nonCombat: true,
    cx: 3,
    cz: 2,
    localX: 10.5,
    localZ: 10.5,
    target: 3,
    rewardRecipe: "\u5FEB\u901F\u7DAD\u4FEE\u6A21\u7D44",
    rewardScore: 290,
    rewardLabel: "\u7DAD\u4FEE\u914D\u65B9\u30FB\u8010\u4E45\u5168\u6EFF",
    hint: "\u9760\u8FD1\u53D7\u56F0\u7684\u5C0F\u7DAD\u4FEE\u6A5F\uFF0C\u6309\u3010\u7A7A\u767D\u9375\u3011\u62C9\u958B\u6216\u6309\u3010F\u3011\u64CA\u788E 3 \u500B\u9435\u593E"
  },
  {
    id: "obj_v4_timed_platforms",
    title: "\u9650\u6642\u5F48\u8DF3\u5E73\u53F0\u8DEF\u7DDA",
    districtId: "conveyor",
    type: "timed_platforms",
    nonCombat: true,
    cx: 1,
    cz: 1,
    localX: 10.5,
    localZ: 20.5,
    target: 4,
    rewardUpgrade: "light",
    rewardScore: 310,
    rewardLabel: "\u5F48\u8DF3\u6A5F\u52D5\u529B\u5F37\u5316",
    hint: "\u8E0F\u4E0A\u8D77\u9EDE\u5149\u677F\u5F8C\uFF0C\u5728 25 \u79D2\u5167\u4F9D\u5E8F\u8E29\u904E 4 \u500B\u767C\u5149\u6AA2\u67E5\u9EDE\uFF01"
  },
  // === ORIGINAL 10 V3 OBJECTIVES (100% PRESERVED!) ===
  {
    id: "obj_workshop_salvage",
    title: "\u5DE5\u574A\u5EE2\u9435\u56DE\u6536",
    districtId: "workshop",
    type: "salvage_deposit",
    nonCombat: true,
    cx: 1,
    cz: 2,
    localX: 20.5,
    localZ: 11.5,
    target: 4,
    rewardUpgrade: "radius",
    rewardScore: 220,
    rewardLabel: "\u5F37\u529B\u78C1\u5708\u5347\u7D1A",
    hint: "\u5438\u6536\u4EFB\u610F\u5EE2\u9435\u5F8C\u8D70\u8FD1\u5DE5\u574A\u56DE\u6536\u69FD\u81EA\u52D5\u6295\u5165 4 \u4EF6"
  },
  {
    id: "obj_canyon_wave",
    title: "\u5CFD\u8C37\u885D\u92D2\u6E05\u6383",
    districtId: "canyon",
    type: "clear_waves",
    nonCombat: false,
    cx: 2,
    cz: 2,
    localX: 15,
    localZ: 15,
    target: 5,
    rewardUpgrade: "light",
    rewardScore: 280,
    rewardLabel: "\u8F15\u91CF\u5316\u8B77\u7532\u5347\u7D1A",
    hint: "\u9032\u5165\u5CFD\u8C37\u5EE3\u5834\u4E26\u64CA\u9000 5 \u53F0\u4F86\u8972\u6575\u6A5F"
  },
  {
    id: "obj_canyon_miniboss",
    title: "\u91CD\u88DD\u885D\u92D2\u968A\u9577",
    districtId: "canyon",
    type: "miniboss",
    nonCombat: false,
    cx: 1,
    cz: 3,
    localX: 15,
    localZ: 15,
    target: 1,
    rewardUpgrade: "throw",
    rewardScore: 380,
    rewardLabel: "\u91CD\u7832\u5F48\u5C04\u5347\u7D1A",
    hint: "\u8FCE\u6230\u5CFD\u8C37\u83C1\u82F1\u6A5F\uFF0C\u5584\u7528\u8ECA\u9580\u6216\u96FB\u6C60\u64CA\u6688"
  },
  {
    id: "obj_conveyor_wave",
    title: "\u8F38\u9001\u5E36\u6383\u8569\u6230",
    districtId: "conveyor",
    type: "clear_waves",
    nonCombat: false,
    cx: 1,
    cz: 1,
    localX: 15,
    localZ: 15,
    target: 6,
    rewardScore: 300,
    rewardLabel: "+300\u5206\u30FB\u96FB\u6C60\u88DC\u7D66",
    hint: "\u5728\u8F38\u9001\u5E36\u5DE5\u696D\u5340\u64CA\u9000 6 \u53F0\u6575\u6A5F"
  },
  {
    id: "obj_conveyor_relay",
    title: "\u5DE5\u696D\u4E2D\u7E7C\u5854\u9632\u79A6",
    districtId: "conveyor",
    type: "relay_defense",
    nonCombat: false,
    cx: 0,
    cz: 1,
    localX: 15,
    localZ: 15,
    target: 20,
    rewardUpgrade: "radius",
    rewardScore: 340,
    rewardLabel: "\u5F37\u529B\u78C1\u5708\u5347\u7D1A",
    hint: "\u5B88\u5728\u5DE5\u696D\u4E2D\u7E7C\u5854\u7BC4\u570D\u5167\u9054 20 \u79D2"
  },
  {
    id: "obj_basin_relay",
    title: "\u78C1\u66B4\u4FE1\u6A19\u7A69\u58D3",
    districtId: "basin",
    type: "relay_defense",
    nonCombat: false,
    cx: 1,
    cz: 0,
    localX: 15,
    localZ: 15,
    target: 22,
    rewardUpgrade: "light",
    rewardScore: 360,
    rewardLabel: "\u8F15\u91CF\u5316\u8B77\u7532\u5347\u7D1A",
    hint: "\u5728\u78C1\u66B4\u4FE1\u6A19\u65C1\u5805\u5B88 22 \u79D2\u5B8C\u6210\u7A69\u58D3"
  },
  {
    id: "obj_basin_salvage",
    title: "\u78C1\u6838\u5EE2\u9435\u56DE\u7E73",
    districtId: "basin",
    type: "salvage_deposit",
    nonCombat: true,
    cx: 2,
    cz: 1,
    localX: 15,
    localZ: 15,
    target: 5,
    rewardUpgrade: "throw",
    rewardScore: 320,
    rewardLabel: "\u91CD\u7832\u5F48\u5C04\u5347\u7D1A",
    hint: "\u5C07 5 \u4EF6\u5EE2\u9435\u6295\u5165\u78C1\u6838\u56DE\u6536\u69FD"
  },
  {
    id: "obj_pier_miniboss",
    title: "\u78BC\u982D\u8D77\u91CD\u5B88\u885B",
    districtId: "pier",
    type: "miniboss",
    nonCombat: false,
    cx: 3,
    cz: 2,
    localX: 15,
    localZ: 15,
    target: 1,
    rewardScore: 420,
    rewardLabel: "+420\u5206\u30FB\u91CD\u88DD\u5EE2\u9435",
    hint: "\u64CA\u6557\u99D0\u5B88\u78BC\u982D\u7684\u91CD\u578B\u540A\u8ECA\u5B88\u885B"
  },
  {
    id: "obj_pier_salvage",
    title: "\u78BC\u982D\u91CD\u578B\u7269\u8CC7\u56DE\u6536",
    districtId: "pier",
    type: "salvage_deposit",
    nonCombat: true,
    cx: 3,
    cz: 3,
    localX: 15,
    localZ: 15,
    target: 4,
    rewardScore: 300,
    rewardLabel: "+300\u5206\u30FB\u91CD\u88DD\u88DC\u7D66",
    hint: "\u5C07 4 \u4EF6\u5EE2\u9435\u6295\u5165\u78BC\u982D\u56DE\u6536\u69FD"
  },
  {
    id: "obj_fortress_boss",
    title: "\u58D3\u788E\u6A5F\u9738\u738B\u518D\u6230\uFF08\u9078\u6311\u6230\uFF09",
    districtId: "fortress",
    type: "boss",
    nonCombat: false,
    isMainStory: true,
    cx: 3,
    cz: 0,
    localX: 15,
    localZ: 15,
    target: 1,
    rewardScore: 800,
    rewardLabel: "\u8981\u585E\u7A31\u9738\u30FB+800\u5206",
    hint: "\u9032\u5165\u58D3\u788E\u6A5F\u8981\u585E\u6838\u5FC3\u5340\u8FCE\u6230\u88DD\u7532\u58D3\u788E\u6A5F\u9738\u738B"
  }
];
var CORE_DISTRICT_GRID = [
  ["basin", "basin", "fortress", "fortress"],
  // cz = 0 (North)
  ["conveyor", "conveyor", "basin", "pier"],
  // cz = 1
  ["conveyor", "workshop", "canyon", "pier"],
  // cz = 2
  ["canyon", "canyon", "canyon", "pier"]
  // cz = 3 (South)
];
function isCoreChunk(cx, cz) {
  return cx >= CORE_MIN && cx <= CORE_MAX && cz >= CORE_MIN && cz <= CORE_MAX;
}
function getDistrictAtChunk(cx, cz) {
  if (isCoreChunk(cx, cz)) {
    return CORE_DISTRICT_GRID[cz][cx];
  }
  return "frontier";
}
function chunkKey(cx, cz) {
  return `${cx},${cz}`;
}
function worldToChunk(x, z) {
  return {
    cx: Math.floor(x / CHUNK_SIZE),
    cz: Math.floor(z / CHUNK_SIZE)
  };
}
function chunkHash(cx, cz, salt = 0) {
  let h = Math.imul(cx, 374761393) + Math.imul(cz, 668265263) + Math.imul(salt, 1442695041) | 0;
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return (h ^ h >>> 16) >>> 0;
}
function makeSeededRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = s + 1831565813 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function getFrontierFlavor(cx, cz) {
  const idx = chunkHash(cx, cz, 71) % FRONTIER_FLAVORS.length;
  return FRONTIER_FLAVORS[idx];
}
function getAreaNameAtChunk(cx, cz) {
  if (isCoreChunk(cx, cz)) {
    return DISTRICTS[getDistrictAtChunk(cx, cz)].name;
  }
  return getFrontierFlavor(cx, cz).name;
}
function generateChunkSpec(cx, cz) {
  const isFront = !isCoreChunk(cx, cz);
  const districtId = getDistrictAtChunk(cx, cz);
  const distInfo = DISTRICTS[districtId];
  const flavor = isFront ? getFrontierFlavor(cx, cz) : null;
  const rng = makeSeededRng(chunkHash(cx, cz, 101));
  const baseX = cx * CHUNK_SIZE;
  const baseZ = cz * CHUNK_SIZE;
  const waypoint = WAYPOINT_DEFS.find((w) => w.cx === cx && w.cz === cz);
  const objectives = OBJECTIVE_DEFS.filter((o) => o.cx === cx && o.cz === cz);
  const primaryObjective = objectives[0];
  const obstacles = [];
  const conveyors = [];
  const pulses = [];
  const ramps = [];
  const scrapSeeds = [];
  const corners = [
    [5, 5],
    [25, 5],
    [5, 25],
    [25, 25]
  ];
  for (let i = 0; i < corners.length; i++) {
    const [lx, lz] = corners[i];
    if (cx === 2 && cz === 3 && lz > 20) continue;
    if (cx === 3 && cz === 1 && lx > 20) continue;
    const jitterX = (rng() - 0.5) * 2.2;
    const jitterZ = (rng() - 0.5) * 2.2;
    const wx = baseX + lx + jitterX;
    const wz = baseZ + lz + jitterZ;
    if (primaryObjective && Math.hypot(wx - (baseX + primaryObjective.localX), wz - (baseZ + primaryObjective.localZ)) < 5) {
      continue;
    }
    let kind = "stack";
    let radius = 1.95;
    if (districtId === "workshop") {
      kind = i === 0 ? "crane" : i === 1 ? "pillar" : "stack";
      radius = i === 0 ? 1.8 : 1.5;
    } else if (districtId === "canyon") {
      kind = i % 2 === 0 ? "wreck" : "stack";
      radius = 2.05;
    } else if (districtId === "conveyor") {
      kind = i === 0 ? "crusher" : "pillar";
      radius = i === 0 ? 2.2 : 1.6;
    } else if (districtId === "basin") {
      kind = "crystal";
      radius = 1.75;
    } else if (districtId === "pier") {
      kind = i % 2 === 0 ? "crane" : "stack";
      radius = 1.85;
    } else if (districtId === "fortress") {
      kind = i < 2 ? "crusher" : "pillar";
      radius = i < 2 ? 2.25 : 1.8;
    } else {
      const pick = rng();
      kind = pick < 0.35 ? "stack" : pick < 0.6 ? "wreck" : pick < 0.8 ? "crystal" : "crane";
      radius = 1.85 + rng() * 0.45;
    }
    obstacles.push({ x: wx, z: wz, radius, kind });
  }
  if (districtId === "conveyor" || isFront && flavor?.hasBelt) {
    const horiz = (cx + cz) % 2 === 0;
    const dir = (cx + cz) % 4 < 2 ? 1 : -1;
    if (horiz) {
      conveyors.push({
        x: baseX + 15,
        z: baseZ + 10.2,
        halfW: 7.5,
        halfL: 1.9,
        dirX: dir,
        dirZ: 0,
        speed: 4.8
      });
      conveyors.push({
        x: baseX + 15,
        z: baseZ + 19.8,
        halfW: 7.5,
        halfL: 1.9,
        dirX: -dir,
        dirZ: 0,
        speed: 4.8
      });
    } else {
      conveyors.push({
        x: baseX + 10.2,
        z: baseZ + 15,
        halfW: 1.9,
        halfL: 7.5,
        dirX: 0,
        dirZ: dir,
        speed: 4.8
      });
      conveyors.push({
        x: baseX + 19.8,
        z: baseZ + 15,
        halfW: 1.9,
        halfL: 7.5,
        dirX: 0,
        dirZ: -dir,
        speed: 4.8
      });
    }
  }
  if (districtId === "basin" || isFront && flavor?.hasPulse) {
    pulses.push({
      x: baseX + 10.5,
      z: baseZ + 10.5,
      radius: 4.8,
      period: 4.6,
      phase: rng() * 3
    });
    pulses.push({
      x: baseX + 19.5,
      z: baseZ + 19.5,
      radius: 4.8,
      period: 4.6,
      phase: (rng() * 3 + 2.3) % 4.6
    });
  }
  if (districtId === "canyon" || districtId === "pier" || isFront && flavor?.hasRamp) {
    if (!(cx === 2 && cz === 3) && !(cx === 3 && cz === 1)) {
      ramps.push({
        x: baseX + 15,
        z: baseZ + 8.5,
        halfW: 3.4,
        halfL: 2.3,
        height: districtId === "pier" ? 0.42 : 0.55
      });
      ramps.push({
        x: baseX + 15,
        z: baseZ + 21.5,
        halfW: 3.4,
        halfL: 2.3,
        height: districtId === "pier" ? 0.42 : 0.55
      });
    }
  }
  const ledges = ELEVATED_LEDGES.filter((l) => l.cx === cx && l.cz === cz);
  const sockets = POWER_SOCKETS.filter((s) => s.cx === cx && s.cz === cz);
  const electricFloors = ELECTRIC_FLOORS.filter((ef) => ef.cx === cx && ef.cz === cz);
  const scrapCount = districtId === "workshop" ? 10 : districtId === "pier" || districtId === "canyon" ? 8 : 6;
  const workshopGuaranteed = [
    "spring",
    "battery_cell",
    "steel_plate",
    "rubber_insulator",
    "copper_spool",
    "antenna_mast",
    "bearing",
    "fan_blade",
    "can",
    "cog"
  ];
  for (let s = 0; s < scrapCount; s++) {
    const ang = s / scrapCount * Math.PI * 2 + rng() * 0.4;
    const r = 4.2 + rng() * 6.5;
    const sx = baseX + 15 + Math.cos(ang) * r;
    const sz = baseZ + 15 + Math.sin(ang) * r;
    const kind = districtId === "workshop" && s < workshopGuaranteed.length ? workshopGuaranteed[s] : pickRegionalScrapKind(districtId, rng);
    scrapSeeds.push({ kind, x: sx, z: sz });
  }
  return {
    cx,
    cz,
    districtId,
    areaName: isFront && flavor ? flavor.name : distInfo.name,
    isFrontier: isFront,
    floorHex: isFront && flavor ? flavor.floorHex : distInfo.floorHex,
    accentHex: isFront && flavor ? flavor.accentHex : distInfo.accentHex,
    roadHex: distInfo.roadHex,
    obstacles,
    conveyors,
    pulses,
    ramps,
    ledges,
    sockets,
    electricFloors,
    scrapSeeds,
    waypoint,
    objectives
  };
}
function computeCoreAreaStats(activeChunkCount = 9) {
  const gross = 16 * CHUNK_SIZE * CHUNK_SIZE;
  let obstacleArea = 0;
  for (let cz = CORE_MIN; cz <= CORE_MAX; cz++) {
    for (let cx = CORE_MIN; cx <= CORE_MAX; cx++) {
      const spec = generateChunkSpec(cx, cz);
      for (const ob of spec.obstacles) {
        obstacleArea += Math.PI * ob.radius * ob.radius;
      }
    }
  }
  const walkable = Math.max(0, gross - obstacleArea);
  const ratio = walkable / V2_WALKABLE_AREA_M2;
  return {
    v2RadiusM: V2_ARENA_RADIUS,
    v2WalkableAreaM2: Math.round(V2_WALKABLE_AREA_M2),
    coreGridSize: "4\xD74 (16 \u5340\u584A)",
    chunkSizeM: CHUNK_SIZE,
    coreGrossAreaM2: gross,
    coreObstacleAreaM2: Math.round(obstacleArea),
    coreWalkableAreaM2: Math.round(walkable),
    coreAreaRatio: Number(ratio.toFixed(1)),
    frontierLabel: "\u7A0B\u5E8F\u908A\u5883\uFF1A\u5168\u65B9\u5411\u7121\u9650\u5EF6\u4F38\uFF08\u7A2E\u5B50\u5340\u584A\uFF09",
    activeChunkCount
  };
}
var STATIC_CORE_MAP_STATS = computeCoreAreaStats(9);
var SharedWorldResources = class {
  constructor(assets) {
    this.assets = assets;
    this.floorGeo.rotateX(-Math.PI / 2);
    this.roadHGeo.rotateX(-Math.PI / 2);
    this.roadVGeo.rotateX(-Math.PI / 2);
    this.plazaGeo.rotateX(-Math.PI / 2);
    this.stripeGeo.rotateX(-Math.PI / 2);
    this.beaconRingGeo.rotateX(-Math.PI / 2);
    this.objRingGeo.rotateX(-Math.PI / 2);
    this.pulseDiscGeo.rotateX(-Math.PI / 2);
    this.pulseRingGeo.rotateX(-Math.PI / 2);
    const tex = assets.textures;
    this.darkMetalMat = new THREE5.MeshStandardMaterial({
      color: 3883604,
      roughness: 0.48,
      metalness: 0.32,
      normalMap: tex.metalNormal,
      roughnessMap: tex.metalRoughness
    });
    this.stripeMat = new THREE5.MeshBasicMaterial({
      color: 16770180,
      transparent: true,
      opacity: 0.72,
      depthWrite: false
    });
    this.beaconMintMat = new THREE5.MeshBasicMaterial({
      color: 2067084,
      transparent: true,
      opacity: 0.82,
      side: THREE5.DoubleSide,
      depthWrite: false
    });
    this.beaconUndiscMat = new THREE5.MeshBasicMaterial({
      color: 15906565,
      transparent: true,
      opacity: 0.7,
      side: THREE5.DoubleSide,
      depthWrite: false
    });
    this.objGoldMat = new THREE5.MeshBasicMaterial({
      color: 15906565,
      transparent: true,
      opacity: 0.85,
      side: THREE5.DoubleSide,
      depthWrite: false
    });
    this.objTealMat = new THREE5.MeshBasicMaterial({
      color: 3727288,
      transparent: true,
      opacity: 0.85,
      side: THREE5.DoubleSide,
      depthWrite: false
    });
    this.objDoneMat = new THREE5.MeshBasicMaterial({
      color: 5173448,
      transparent: true,
      opacity: 0.32,
      side: THREE5.DoubleSide,
      depthWrite: false
    });
    this.pulseWarnMat = new THREE5.MeshBasicMaterial({
      color: 4581631,
      transparent: true,
      opacity: 0.22,
      side: THREE5.DoubleSide,
      depthWrite: false
    });
    this.pulseRingMat = new THREE5.MeshBasicMaterial({
      color: 9369599,
      transparent: true,
      opacity: 0.85,
      side: THREE5.DoubleSide,
      depthWrite: false
    });
    this.slatDarkMat = new THREE5.MeshStandardMaterial({
      color: 4739686,
      roughness: 0.55,
      metalness: 0.25
    });
    this.slatAccentMat = new THREE5.MeshStandardMaterial({
      color: 15906565,
      roughness: 0.42,
      metalness: 0.18
    });
  }
  assets;
  floorGeo = new THREE5.PlaneGeometry(CHUNK_SIZE, CHUNK_SIZE);
  roadHGeo = new THREE5.PlaneGeometry(CHUNK_SIZE, 7.6);
  roadVGeo = new THREE5.PlaneGeometry(7.6, CHUNK_SIZE);
  plazaGeo = new THREE5.CircleGeometry(5.8, 32);
  stripeGeo = new THREE5.PlaneGeometry(2, 0.35);
  rampGeo = new THREE5.BoxGeometry(1, 1, 1);
  pillarGeo = new THREE5.CylinderGeometry(1.15, 1.35, 3.6, 10);
  crystalGeo = new THREE5.OctahedronGeometry(1.5, 0);
  wreckBodyGeo = new THREE5.BoxGeometry(3.2, 1.25, 1.85);
  wreckCabGeo = new THREE5.BoxGeometry(1.8, 0.85, 1.55);
  beaconSpireGeo = new THREE5.CylinderGeometry(0.28, 0.55, 5.2, 10);
  beaconOrbGeo = new THREE5.OctahedronGeometry(0.72, 0);
  beaconRingGeo = new THREE5.RingGeometry(3.6, 4.2, 36);
  objRingGeo = new THREE5.RingGeometry(2.2, 2.75, 32);
  hopperGeo = new THREE5.CylinderGeometry(1.45, 1.15, 1.2, 8);
  consoleGeo = new THREE5.BoxGeometry(1.4, 1.15, 0.9);
  scalePadGeo = new THREE5.CylinderGeometry(1.5, 1.6, 0.25, 16);
  slatGeo = new THREE5.BoxGeometry(0.45, 0.1, 3.2);
  beltBaseGeo = new THREE5.BoxGeometry(1, 0.24, 1);
  pulseDiscGeo = new THREE5.CircleGeometry(1, 36);
  pulseRingGeo = new THREE5.RingGeometry(0.92, 1, 36);
  craneMastGeo = new THREE5.BoxGeometry(0.8, 5.4, 0.8);
  craneArmGeo = new THREE5.BoxGeometry(0.5, 0.5, 4.6);
  floorMats = /* @__PURE__ */ new Map();
  roadMats = /* @__PURE__ */ new Map();
  accentMats = /* @__PURE__ */ new Map();
  darkMetalMat;
  stripeMat;
  beaconMintMat;
  beaconUndiscMat;
  objGoldMat;
  objTealMat;
  objDoneMat;
  pulseWarnMat;
  pulseRingMat;
  slatDarkMat;
  slatAccentMat;
  getFloorMat(hex) {
    let m = this.floorMats.get(hex);
    if (!m) {
      const tex = this.assets.textures;
      m = new THREE5.MeshStandardMaterial({
        color: hex,
        map: tex.floorColor,
        normalMap: tex.floorNormal,
        normalScale: new THREE5.Vector2(0.42, 0.42),
        roughnessMap: tex.floorRoughness,
        roughness: 0.88,
        metalness: 0.04
      });
      this.floorMats.set(hex, m);
    }
    return m;
  }
  getRoadMat(hex) {
    let m = this.roadMats.get(hex);
    if (!m) {
      m = new THREE5.MeshStandardMaterial({
        color: hex,
        roughness: 0.82,
        metalness: 0.08
      });
      this.roadMats.set(hex, m);
    }
    return m;
  }
  getAccentMat(hex) {
    let m = this.accentMats.get(hex);
    if (!m) {
      const tex = this.assets.textures;
      m = new THREE5.MeshStandardMaterial({
        color: hex,
        roughness: 0.36,
        metalness: 0.18,
        normalMap: tex.metalNormal
      });
      this.accentMats.set(hex, m);
    }
    return m;
  }
};
var OpenWorldManager = class {
  constructor(scene, assets) {
    this.scene = scene;
    this.assets = assets;
    this.shared = new SharedWorldResources(assets);
    this.root.visible = false;
    this.scene.add(this.root);
  }
  scene;
  assets;
  root = new THREE5.Group();
  shared;
  activeChunks = /* @__PURE__ */ new Map();
  currentCenterCx = Number.NaN;
  currentCenterCz = Number.NaN;
  renderOriginX = 0;
  renderOriginZ = 0;
  setVisible(visible) {
    this.root.visible = visible;
  }
  getActiveChunkCount() {
    return this.activeChunks.size;
  }
  getActiveChunks() {
    return this.activeChunks.values();
  }
  getChunk(cx, cz) {
    return this.activeChunks.get(chunkKey(cx, cz));
  }
  clearAllChunks() {
    for (const chunk of this.activeChunks.values()) {
      this.root.remove(chunk.group);
    }
    this.activeChunks.clear();
    this.currentCenterCx = Number.NaN;
    this.currentCenterCz = Number.NaN;
  }
  updateStreaming(px, pz, discoveredBeacons, completedObjectives) {
    const { cx: pcx, cz: pcz } = worldToChunk(px, pz);
    const loaded = [];
    const unloadedKeys = [];
    if (Math.hypot(px - this.renderOriginX, pz - this.renderOriginZ) > 600) {
      this.renderOriginX = Math.floor(px / CHUNK_SIZE) * CHUNK_SIZE;
      this.renderOriginZ = Math.floor(pz / CHUNK_SIZE) * CHUNK_SIZE;
      this.root.position.set(-this.renderOriginX, 0, -this.renderOriginZ);
    }
    if (pcx === this.currentCenterCx && pcz === this.currentCenterCz && this.activeChunks.size > 0) {
      return { loaded, unloadedKeys };
    }
    this.currentCenterCx = pcx;
    this.currentCenterCz = pcz;
    const wanted = /* @__PURE__ */ new Set();
    for (let dz = -STREAM_RADIUS; dz <= STREAM_RADIUS; dz++) {
      for (let dx = -STREAM_RADIUS; dx <= STREAM_RADIUS; dx++) {
        const cx = pcx + dx;
        const cz = pcz + dz;
        const key = chunkKey(cx, cz);
        wanted.add(key);
        if (!this.activeChunks.has(key)) {
          const spec = generateChunkSpec(cx, cz);
          const built = this.buildChunkVisuals(spec, discoveredBeacons, completedObjectives);
          this.activeChunks.set(key, built);
          this.root.add(built.group);
          loaded.push(spec);
        }
      }
    }
    for (const [key, chunk] of this.activeChunks.entries()) {
      if (!wanted.has(key)) {
        this.root.remove(chunk.group);
        this.activeChunks.delete(key);
        unloadedKeys.push(key);
      }
    }
    return { loaded, unloadedKeys };
  }
  buildChunkVisuals(spec, discoveredBeacons, completedObjectives) {
    const sh = this.shared;
    const group = new THREE5.Group();
    const baseX = spec.cx * CHUNK_SIZE;
    const baseZ = spec.cz * CHUNK_SIZE;
    group.position.set(baseX, 0, baseZ);
    const floor = new THREE5.Mesh(sh.floorGeo, sh.getFloorMat(spec.floorHex));
    floor.position.set(CHUNK_SIZE * 0.5, 0, CHUNK_SIZE * 0.5);
    floor.receiveShadow = true;
    group.add(floor);
    const roadMat = sh.getRoadMat(spec.roadHex);
    const roadH = new THREE5.Mesh(sh.roadHGeo, roadMat);
    roadH.position.set(CHUNK_SIZE * 0.5, 0.015, CHUNK_SIZE * 0.5);
    roadH.receiveShadow = true;
    group.add(roadH);
    const roadV = new THREE5.Mesh(sh.roadVGeo, roadMat);
    roadV.position.set(CHUNK_SIZE * 0.5, 0.016, CHUNK_SIZE * 0.5);
    roadV.receiveShadow = true;
    group.add(roadV);
    const plaza = new THREE5.Mesh(sh.plazaGeo, roadMat);
    plaza.position.set(CHUNK_SIZE * 0.5, 0.018, CHUNK_SIZE * 0.5);
    plaza.receiveShadow = true;
    group.add(plaza);
    for (const offset of [3.5, 26.5]) {
      const sH = new THREE5.Mesh(sh.stripeGeo, sh.stripeMat);
      sH.position.set(offset, 0.025, CHUNK_SIZE * 0.5);
      group.add(sH);
      const sV = new THREE5.Mesh(sh.stripeGeo, sh.stripeMat);
      sV.position.set(CHUNK_SIZE * 0.5, 0.025, offset);
      sV.rotation.y = Math.PI / 2;
      group.add(sV);
    }
    const accentMat = sh.getAccentMat(spec.accentHex);
    for (const ob of spec.obstacles) {
      const lx = ob.x - baseX;
      const lz = ob.z - baseZ;
      if (ob.kind === "stack") {
        const st = this.assets.instantiate("prop_stack", 1.15);
        st.position.set(lx, 0, lz);
        st.rotation.y = (lx + lz) * 0.35;
        group.add(st);
      } else if (ob.kind === "crusher") {
        const cr = this.assets.instantiate("prop_crusher", 0.92);
        cr.position.set(lx, 0, lz);
        cr.rotation.y = lz < 15 ? 0 : Math.PI;
        group.add(cr);
      } else if (ob.kind === "crystal") {
        const cry = new THREE5.Mesh(sh.crystalGeo, accentMat);
        cry.position.set(lx, 1.55, lz);
        cry.scale.set(0.95, 1.75, 0.95);
        cry.castShadow = true;
        cry.receiveShadow = true;
        group.add(cry);
      } else if (ob.kind === "wreck") {
        const body = new THREE5.Mesh(sh.wreckBodyGeo, accentMat);
        body.position.set(lx, 0.62, lz);
        body.rotation.y = (lx * 0.2 + lz * 0.1) % Math.PI;
        body.castShadow = true;
        body.receiveShadow = true;
        group.add(body);
        const cab = new THREE5.Mesh(sh.wreckCabGeo, sh.darkMetalMat);
        cab.position.set(lx, 1.48, lz);
        cab.rotation.y = body.rotation.y;
        cab.castShadow = true;
        group.add(cab);
      } else if (ob.kind === "crane") {
        const mast = new THREE5.Mesh(sh.craneMastGeo, accentMat);
        mast.position.set(lx, 2.7, lz);
        mast.castShadow = true;
        group.add(mast);
        const arm = new THREE5.Mesh(sh.craneArmGeo, sh.darkMetalMat);
        arm.position.set(lx, 5.2, lz);
        arm.rotation.y = lx < 15 ? 0.6 : -0.6;
        arm.castShadow = true;
        group.add(arm);
      } else {
        const pil = new THREE5.Mesh(sh.pillarGeo, sh.darkMetalMat);
        pil.position.set(lx, 1.8, lz);
        pil.castShadow = true;
        pil.receiveShadow = true;
        group.add(pil);
      }
    }
    for (const r of spec.ramps) {
      const mesh = new THREE5.Mesh(sh.rampGeo, accentMat);
      mesh.scale.set(r.halfW * 2, r.height, r.halfL * 2);
      mesh.position.set(r.x - baseX, r.height * 0.5, r.z - baseZ);
      mesh.receiveShadow = true;
      mesh.castShadow = true;
      group.add(mesh);
    }
    for (const ledge of spec.ledges) {
      const lx = ledge.x - baseX;
      const lz = ledge.z - baseZ;
      const baseBlock = new THREE5.Mesh(sh.rampGeo, sh.darkMetalMat);
      baseBlock.scale.set(ledge.halfW * 2, ledge.height, ledge.halfL * 2);
      baseBlock.position.set(lx, ledge.height * 0.5, lz);
      baseBlock.castShadow = true;
      baseBlock.receiveShadow = true;
      group.add(baseBlock);
      const topTrim = new THREE5.Mesh(sh.rampGeo, sh.getAccentMat(15906565));
      topTrim.scale.set(ledge.halfW * 2 + 0.16, 0.16, ledge.halfL * 2 + 0.16);
      topTrim.position.set(lx, ledge.height + 0.04, lz);
      topTrim.receiveShadow = true;
      group.add(topTrim);
    }
    for (const ef of spec.electricFloors) {
      const lx = ef.x - baseX;
      const lz = ef.z - baseZ;
      const pad = new THREE5.Mesh(
        sh.rampGeo,
        new THREE5.MeshStandardMaterial({
          color: 2504013,
          emissive: 1485014,
          emissiveIntensity: 0.72,
          roughness: 0.35
        })
      );
      pad.scale.set(ef.halfW * 2, 0.08, ef.halfL * 2);
      pad.position.set(lx, 0.04, lz);
      group.add(pad);
      const border = new THREE5.Mesh(
        sh.rampGeo,
        new THREE5.MeshBasicMaterial({ color: 5436159, transparent: true, opacity: 0.78 })
      );
      border.scale.set(ef.halfW * 2 + 0.2, 0.04, ef.halfL * 2 + 0.2);
      border.position.set(lx, 0.025, lz);
      group.add(border);
    }
    if (spec.cx === 2 && spec.cz === 3) {
      const chasmMat = new THREE5.MeshStandardMaterial({ color: 2495778, roughness: 0.95 });
      const chasm = new THREE5.Mesh(sh.rampGeo, chasmMat);
      chasm.scale.set(25, 0.14, 5.2);
      chasm.position.set(15, 0.01, 22);
      group.add(chasm);
      const rimMat = sh.getAccentMat(15906565);
      for (const rz of [19.3, 24.7]) {
        const rim = new THREE5.Mesh(sh.rampGeo, rimMat);
        rim.scale.set(25, 0.18, 0.28);
        rim.position.set(15, 0.09, rz);
        group.add(rim);
      }
      const sockMat = new THREE5.MeshBasicMaterial({ color: 3727288, transparent: true, opacity: 0.7 });
      for (const lx of [10, 15, 20]) {
        const frame = new THREE5.Mesh(sh.rampGeo, sockMat);
        frame.scale.set(4.2, 0.08, 4.8);
        frame.position.set(lx, 0.09, 22);
        group.add(frame);
      }
      const prizeRing = new THREE5.Mesh(sh.objRingGeo, sh.objGoldMat);
      prizeRing.position.set(15, 0.07, 27.5);
      group.add(prizeRing);
    }
    if (spec.cx === 3 && spec.cz === 1) {
      const waterMat = new THREE5.MeshStandardMaterial({
        color: 1931412,
        emissive: 735565,
        emissiveIntensity: 0.45,
        roughness: 0.25,
        metalness: 0.15
      });
      const water = new THREE5.Mesh(sh.rampGeo, waterMat);
      water.scale.set(6.8, 0.08, 15.5);
      water.position.set(22.6, 0.01, 11);
      group.add(water);
      const eastPier = new THREE5.Mesh(sh.rampGeo, sh.getAccentMat(5403525));
      eastPier.scale.set(4.4, 0.28, 15.5);
      eastPier.position.set(28, 0.12, 11);
      eastPier.receiveShadow = true;
      group.add(eastPier);
      const railMat = sh.getAccentMat(15906565);
      for (const lz of [5.5, 16.5]) {
        const rail = new THREE5.Mesh(sh.rampGeo, railMat);
        rail.scale.set(9, 0.1, 0.55);
        rail.position.set(14.5, 0.05, lz);
        group.add(rail);
        const lockPad = new THREE5.Mesh(sh.scalePadGeo, sh.getAccentMat(3727288));
        lockPad.position.set(18, 0.1, lz);
        group.add(lockPad);
      }
      const harborPrize = new THREE5.Mesh(sh.objRingGeo, sh.objGoldMat);
      harborPrize.position.set(28.2, 0.28, 11);
      group.add(harborPrize);
    }
    if (spec.cx === 0 && spec.cz === 2) {
      const cp1 = new THREE5.Mesh(sh.objRingGeo, sh.objTealMat);
      cp1.position.set(15, 0.06, 2.5);
      group.add(cp1);
    }
    if (spec.cx === 0 && spec.cz === 1) {
      const cp2 = new THREE5.Mesh(sh.objRingGeo, sh.objTealMat);
      cp2.position.set(15, 0.06, 18);
      group.add(cp2);
      const depotMat = sh.getAccentMat(2067084);
      const pilL = new THREE5.Mesh(sh.pillarGeo, depotMat);
      pilL.scale.set(0.6, 0.85, 0.6);
      pilL.position.set(11.5, 1.5, 6);
      group.add(pilL);
      const pilR = new THREE5.Mesh(sh.pillarGeo, depotMat);
      pilR.scale.set(0.6, 0.85, 0.6);
      pilR.position.set(18.5, 1.5, 6);
      group.add(pilR);
      const arch = new THREE5.Mesh(sh.rampGeo, sh.getAccentMat(15906565));
      arch.scale.set(8.2, 0.85, 1.2);
      arch.position.set(15, 3.3, 6);
      arch.castShadow = true;
      group.add(arch);
      const depotRing = new THREE5.Mesh(sh.objRingGeo, sh.objGoldMat);
      depotRing.position.set(15, 0.07, 6);
      group.add(depotRing);
    }
    const conveyors = [];
    for (const c of spec.conveyors) {
      const horiz = Math.abs(c.dirX) > 0.5;
      const base = new THREE5.Mesh(sh.beltBaseGeo, sh.darkMetalMat);
      base.scale.set(c.halfW * 2, 1, c.halfL * 2);
      base.position.set(c.x - baseX, 0.04, c.z - baseZ);
      base.receiveShadow = true;
      group.add(base);
      const slats = [];
      const count = 8;
      const span = (horiz ? c.halfW : c.halfL) * 2;
      for (let i = 0; i < count; i++) {
        const slat = new THREE5.Mesh(sh.slatGeo, i % 2 === 0 ? sh.slatAccentMat : sh.slatDarkMat);
        const t = -span * 0.5 + i / count * span;
        if (horiz) {
          slat.position.set(c.x - baseX + t, 0.14, c.z - baseZ);
          slat.rotation.y = 0;
        } else {
          slat.position.set(c.x - baseX, 0.14, c.z - baseZ + t);
          slat.rotation.y = Math.PI / 2;
        }
        group.add(slat);
        slats.push(slat);
      }
      conveyors.push({ ...c, slats });
    }
    const pulses = [];
    for (const p of spec.pulses) {
      const warnMesh = new THREE5.Mesh(sh.pulseDiscGeo, sh.pulseWarnMat);
      warnMesh.position.set(p.x - baseX, 0.04, p.z - baseZ);
      warnMesh.scale.setScalar(0.5);
      group.add(warnMesh);
      const ringMesh = new THREE5.Mesh(sh.pulseRingGeo, sh.pulseRingMat);
      ringMesh.position.set(p.x - baseX, 0.055, p.z - baseZ);
      ringMesh.scale.setScalar(p.radius);
      group.add(ringMesh);
      pulses.push({
        ...p,
        firedThisCycle: false,
        warnMesh,
        ringMesh
      });
    }
    let beaconRing;
    if (spec.waypoint) {
      const disc = discoveredBeacons.has(spec.waypoint.id);
      const spire = new THREE5.Mesh(sh.beaconSpireGeo, sh.darkMetalMat);
      spire.position.set(spec.waypoint.localX - 3.6, 2.6, spec.waypoint.localZ - 3.6);
      spire.castShadow = true;
      group.add(spire);
      const orb = new THREE5.Mesh(sh.beaconOrbGeo, disc ? sh.beaconMintMat : sh.beaconUndiscMat);
      orb.position.set(spec.waypoint.localX - 3.6, 5.65, spec.waypoint.localZ - 3.6);
      group.add(orb);
      beaconRing = new THREE5.Mesh(sh.beaconRingGeo, disc ? sh.beaconMintMat : sh.beaconUndiscMat);
      beaconRing.position.set(spec.waypoint.localX, 0.05, spec.waypoint.localZ);
      group.add(beaconRing);
    }
    const objectiveRings = /* @__PURE__ */ new Map();
    const objectiveBeacons = /* @__PURE__ */ new Map();
    for (const obj of spec.objectives) {
      const done = completedObjectives.has(obj.id);
      const ox = obj.localX;
      const oz = obj.localZ;
      const ringMat = done ? sh.objDoneMat : obj.nonCombat ? sh.objTealMat : sh.objGoldMat;
      const ring = new THREE5.Mesh(sh.objRingGeo, ringMat);
      ring.position.set(ox, 0.06, oz);
      group.add(ring);
      objectiveRings.set(obj.id, ring);
      if (obj.type === "salvage_deposit") {
        const hopper = new THREE5.Mesh(sh.hopperGeo, accentMat);
        hopper.position.set(ox, 0.6, oz);
        hopper.castShadow = true;
        group.add(hopper);
      } else if (obj.type === "relay_defense" || obj.type === "relay_repair" || obj.type === "scan_landmarks") {
        const tower = new THREE5.Mesh(sh.beaconSpireGeo, accentMat);
        tower.position.set(ox, 2.4, oz);
        tower.scale.set(0.85, 0.85, 0.85);
        tower.castShadow = true;
        group.add(tower);
        const orb = new THREE5.Mesh(sh.beaconOrbGeo, done ? sh.objDoneMat : sh.objGoldMat);
        orb.position.set(ox, 4.9, oz);
        group.add(orb);
        objectiveBeacons.set(obj.id, orb);
      } else if (obj.type === "assemble_radio" || obj.type === "battery_courier" || obj.type === "polarity_gate") {
        const consoleMesh = new THREE5.Mesh(sh.consoleGeo, accentMat);
        consoleMesh.position.set(ox, 0.58, oz);
        consoleMesh.castShadow = true;
        group.add(consoleMesh);
        const orb = new THREE5.Mesh(sh.beaconOrbGeo, done ? sh.objDoneMat : sh.objTealMat);
        orb.position.set(ox, 1.85, oz);
        orb.scale.setScalar(0.62);
        group.add(orb);
        objectiveBeacons.set(obj.id, orb);
      } else if (obj.type === "weight_sort") {
        const padL = new THREE5.Mesh(sh.scalePadGeo, sh.getAccentMat(2067084));
        padL.position.set(ox - 2.1, 0.14, oz);
        group.add(padL);
        const padR = new THREE5.Mesh(sh.scalePadGeo, sh.getAccentMat(15906565));
        padR.position.set(ox + 2.1, 0.14, oz);
        group.add(padR);
      } else if (obj.type === "cable_bridge" || obj.type === "timed_platforms") {
        const pad = new THREE5.Mesh(sh.scalePadGeo, sh.getAccentMat(15906565));
        pad.position.set(ox, 0.14, oz);
        group.add(pad);
        const orb = new THREE5.Mesh(sh.beaconOrbGeo, done ? sh.objDoneMat : sh.objGoldMat);
        orb.position.set(ox, 1.65, oz);
        orb.scale.setScalar(0.55);
        group.add(orb);
        objectiveBeacons.set(obj.id, orb);
      } else if (obj.type === "tow_cart") {
        const bay = new THREE5.Mesh(sh.objRingGeo, sh.objGoldMat);
        bay.position.set(ox + 10, 0.065, oz);
        group.add(bay);
      } else if (obj.type === "free_bot") {
        const orb = new THREE5.Mesh(sh.beaconOrbGeo, done ? sh.objDoneMat : sh.objTealMat);
        orb.position.set(ox, 1.5, oz);
        orb.scale.setScalar(0.6);
        group.add(orb);
        objectiveBeacons.set(obj.id, orb);
      }
    }
    return {
      key: chunkKey(spec.cx, spec.cz),
      spec,
      group,
      conveyors,
      pulses,
      beaconRing,
      objectiveRings,
      objectiveBeacons
    };
  }
  updateEnvironment(dt, elapsed, discoveredBeacons, completedObjectives, onMagneticPulseBurst) {
    for (const chunk of this.activeChunks.values()) {
      const baseX = chunk.spec.cx * CHUNK_SIZE;
      const baseZ = chunk.spec.cz * CHUNK_SIZE;
      for (const c of chunk.conveyors) {
        const horiz = Math.abs(c.dirX) > 0.5;
        const halfSpan = horiz ? c.halfW : c.halfL;
        for (const slat of c.slats) {
          if (horiz) {
            slat.position.x += c.dirX * c.speed * dt;
            const rel = slat.position.x - (c.x - baseX);
            if (rel > halfSpan) slat.position.x -= halfSpan * 2;
            if (rel < -halfSpan) slat.position.x += halfSpan * 2;
          } else {
            slat.position.z += c.dirZ * c.speed * dt;
            const rel = slat.position.z - (c.z - baseZ);
            if (rel > halfSpan) slat.position.z -= halfSpan * 2;
            if (rel < -halfSpan) slat.position.z += halfSpan * 2;
          }
        }
      }
      for (const p of chunk.pulses) {
        const t = (elapsed + p.phase) % p.period;
        const frac = t / p.period;
        if (frac < 0.2) {
          p.firedThisCycle = false;
        }
        if (p.warnMesh) {
          const s = 0.25 + frac * p.radius * 0.96;
          p.warnMesh.scale.setScalar(s);
        }
        if (frac >= 0.92 && !p.firedThisCycle) {
          p.firedThisCycle = true;
          onMagneticPulseBurst(p.x, p.z, p.radius);
        }
      }
      if (chunk.spec.waypoint && chunk.beaconRing) {
        const disc = discoveredBeacons.has(chunk.spec.waypoint.id);
        chunk.beaconRing.material = disc ? this.shared.beaconMintMat : this.shared.beaconUndiscMat;
      }
      for (const obj of chunk.spec.objectives) {
        const done = completedObjectives.has(obj.id);
        const ring = chunk.objectiveRings.get(obj.id);
        if (ring) {
          ring.material = done ? this.shared.objDoneMat : obj.nonCombat ? this.shared.objTealMat : this.shared.objGoldMat;
        }
        const beacon = chunk.objectiveBeacons.get(obj.id);
        if (beacon) {
          beacon.material = done ? this.shared.objDoneMat : this.shared.objGoldMat;
          beacon.rotation.y += dt * 2.5;
        }
      }
    }
  }
  resolveCircleObstacles(x, z, entityRadius, jumpHeight = 0) {
    let outX = x;
    let outZ = z;
    let hit = false;
    const { cx, cz } = worldToChunk(outX, outZ);
    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        const ch = this.activeChunks.get(chunkKey(cx + dx, cz + dz));
        if (!ch) continue;
        for (const ob of ch.spec.obstacles) {
          const minD = ob.radius + entityRadius;
          const ddx = outX - ob.x;
          const ddz = outZ - ob.z;
          const dist = Math.hypot(ddx, ddz);
          if (dist < minD) {
            const nx = dist > 1e-3 ? ddx / dist : 1;
            const nz = dist > 1e-3 ? ddz / dist : 0;
            outX = ob.x + nx * minD;
            outZ = ob.z + nz * minD;
            hit = true;
          }
        }
        for (const ledge of ch.spec.ledges) {
          if (jumpHeight >= ledge.height - 0.35) continue;
          const hw = ledge.halfW + entityRadius;
          const hl = ledge.halfL + entityRadius;
          const ddx = outX - ledge.x;
          const ddz = outZ - ledge.z;
          if (Math.abs(ddx) < hw && Math.abs(ddz) < hl) {
            const penX = hw - Math.abs(ddx);
            const penZ = hl - Math.abs(ddz);
            if (penX < penZ) {
              outX = ledge.x + (ddx >= 0 ? hw : -hw);
            } else {
              outZ = ledge.z + (ddz >= 0 ? hl : -hl);
            }
            hit = true;
          }
        }
      }
    }
    return { x: outX, z: outZ, hit };
  }
  getConveyorVelocityAt(x, z) {
    const { cx, cz } = worldToChunk(x, z);
    const ch = this.activeChunks.get(chunkKey(cx, cz));
    if (!ch) return { vx: 0, vz: 0 };
    for (const c of ch.conveyors) {
      if (Math.abs(x - c.x) <= c.halfW && Math.abs(z - c.z) <= c.halfL) {
        return { vx: c.dirX * c.speed, vz: c.dirZ * c.speed };
      }
    }
    return { vx: 0, vz: 0 };
  }
  getGroundHeightAt(x, z, jumpHeight = 0) {
    const { cx, cz } = worldToChunk(x, z);
    const ch = this.activeChunks.get(chunkKey(cx, cz));
    if (!ch) return 0;
    for (const ledge of ch.spec.ledges) {
      if (Math.abs(x - ledge.x) <= ledge.halfW + 0.15 && Math.abs(z - ledge.z) <= ledge.halfL + 0.15) {
        if (jumpHeight >= ledge.height - 0.45) {
          return ledge.height;
        }
      }
    }
    for (const r of ch.spec.ramps) {
      const dx = Math.abs(x - r.x);
      const dz = Math.abs(z - r.z);
      if (dx <= r.halfW && dz <= r.halfL) {
        const edgeFade = Math.min(1, (r.halfL - dz) / 0.8, (r.halfW - dx) / 0.8);
        return r.height * Math.max(0, edgeFade);
      }
    }
    return 0;
  }
};
function renderMinimapCanvas(ctx, w, h, px, pz, pFacing, waypoints, objectives, trackedObjectiveId, missions = [], trackedMissionId = null, ferryPos, cartPos) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#331B32";
  ctx.fillRect(0, 0, w, h);
  const scale = w / (CHUNK_SIZE * 5.2);
  const cxCenter = w * 0.5;
  const czCenter = h * 0.5;
  const toScreenX = (wx) => cxCenter + (wx - px) * scale;
  const toScreenY = (wz) => czCenter + (wz - pz) * scale;
  const { cx: pcx, cz: pcz } = worldToChunk(px, pz);
  for (let dz = -3; dz <= 3; dz++) {
    for (let dx = -3; dx <= 3; dx++) {
      const cx = pcx + dx;
      const cz = pcz + dz;
      const sx = toScreenX(cx * CHUNK_SIZE);
      const sy = toScreenY(cz * CHUNK_SIZE);
      const sw = CHUNK_SIZE * scale;
      const core = isCoreChunk(cx, cz);
      if (core) {
        const dId = getDistrictAtChunk(cx, cz);
        ctx.fillStyle = DISTRICTS[dId].minimapColor;
        ctx.globalAlpha = 0.52;
        ctx.fillRect(sx + 1, sy + 1, sw - 2, sw - 2);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = "rgba(255, 248, 231, 0.4)";
        ctx.lineWidth = 1;
        ctx.strokeRect(sx + 0.5, sy + 0.5, sw - 1, sw - 1);
      } else {
        ctx.fillStyle = "#523452";
        ctx.globalAlpha = 0.55;
        ctx.fillRect(sx + 1, sy + 1, sw - 2, sw - 2);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = "rgba(242, 183, 5, 0.35)";
        ctx.setLineDash([3, 3]);
        ctx.lineWidth = 1;
        ctx.strokeRect(sx + 0.5, sy + 0.5, sw - 1, sw - 1);
        ctx.setLineDash([]);
      }
      ctx.strokeStyle = "rgba(255, 248, 231, 0.16)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(sx, sy + sw * 0.5);
      ctx.lineTo(sx + sw, sy + sw * 0.5);
      ctx.moveTo(sx + sw * 0.5, sy);
      ctx.lineTo(sx + sw * 0.5, sy + sw);
      ctx.stroke();
    }
  }
  const coreX0 = toScreenX(0);
  const coreY0 = toScreenY(0);
  const coreSpan = CHUNK_SIZE * 4 * scale;
  ctx.strokeStyle = "#FFF8E7";
  ctx.lineWidth = 2;
  ctx.strokeRect(coreX0, coreY0, coreSpan, coreSpan);
  // Visible route/zone guidance uses the same ride endpoints and risk radius as gameplay.
  ctx.save();
  const hub=waypoints.find(w=>w.id==="wp_workshop");
  if(hub){
    ctx.strokeStyle="#ffe070";ctx.lineWidth=1.2;ctx.setLineDash([3,3]);
    for(const wp of waypoints.filter(w=>w.discovered&&w.id!=="wp_workshop"&&SCRAP_RAIL_STATIONS.has(w.id))){
      ctx.beginPath();ctx.moveTo(toScreenX(hub.x),toScreenY(hub.z));ctx.lineTo(toScreenX(wp.x),toScreenY(wp.z));ctx.stroke();
    }
  }
  ctx.strokeStyle="#de86ff";ctx.lineWidth=1.8;ctx.setLineDash([2,2]);
  ctx.beginPath();ctx.arc(toScreenX(SCRAP_STORM.x),toScreenY(SCRAP_STORM.z),SCRAP_STORM.r*scale,0,Math.PI*2);ctx.stroke();
  ctx.restore();
  for (const wp of waypoints) {
    const sx = toScreenX(wp.x);
    const sy = toScreenY(wp.z);
    if (sx < -6 || sx > w + 6 || sy < -6 || sy > h + 6) continue;
    ctx.beginPath();
    ctx.arc(sx, sy, wp.id === "wp_workshop" ? 4.5 : 3.4, 0, Math.PI * 2);
    ctx.fillStyle = wp.discovered ? "#38dfb8" : "#a896aa";
    ctx.fill();
    ctx.strokeStyle = "#4A2545";
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }
  for (const ob of objectives) {
    if (ob.completed) continue;
    const sx = toScreenX(ob.x);
    const sy = toScreenY(ob.z);
    const isTracked = !trackedMissionId && ob.id === trackedObjectiveId;
    let drawX = sx;
    let drawY = sy;
    let clamped = false;
    if (isTracked && (sx < 8 || sx > w - 8 || sy < 8 || sy > h - 8)) {
      const vx = sx - cxCenter;
      const vy = sy - czCenter;
      const maxD = Math.max(Math.abs(vx), Math.abs(vy)) || 1;
      const factor = Math.min(w, h) * 0.44 / maxD;
      drawX = cxCenter + vx * factor;
      drawY = czCenter + vy * factor;
      clamped = true;
    } else if (sx < -6 || sx > w + 6 || sy < -6 || sy > h + 6) {
      continue;
    }
    ctx.beginPath();
    ctx.arc(drawX, drawY, isTracked ? 4.5 : 2.8, 0, Math.PI * 2);
    ctx.fillStyle = isTracked ? "#F2B705" : ob.nonCombat ? "#38dfb8" : "#ff7a6b";
    ctx.fill();
    ctx.strokeStyle = clamped ? "#FFF8E7" : "#4A2545";
    ctx.lineWidth = isTracked ? 1.6 : 1;
    ctx.stroke();
  }
  for (const m of missions) {
    const sx = toScreenX(m.x);
    const sy = toScreenY(m.z);
    const isTracked = m.id === trackedMissionId;
    let drawX = sx;
    let drawY = sy;
    if (sx < 10 || sx > w - 10 || sy < 10 || sy > h - 10) {
      const vx = sx - cxCenter;
      const vy = sy - czCenter;
      const maxD = Math.max(Math.abs(vx), Math.abs(vy)) || 1;
      const factor = Math.min(w, h) * 0.43 / maxD;
      drawX = cxCenter + vx * factor;
      drawY = czCenter + vy * factor;
    }
    const r = isTracked ? 6.5 : 5;
    ctx.save();
    ctx.translate(drawX, drawY);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = m.completed ? "#38dfb8" : isTracked ? "#F2B705" : "#FF8A5C";
    ctx.strokeStyle = "#FFF8E7";
    ctx.lineWidth = isTracked ? 2 : 1.2;
    ctx.fillRect(-r * 0.7, -r * 0.7, r * 1.4, r * 1.4);
    ctx.strokeRect(-r * 0.7, -r * 0.7, r * 1.4, r * 1.4);
    ctx.restore();
  }
  if (ferryPos) {
    const fx = toScreenX(ferryPos.x);
    const fy = toScreenY(ferryPos.z);
    if (fx >= 0 && fx <= w && fy >= 0 && fy <= h) {
      ctx.fillStyle = "#56ccf2";
      ctx.fillRect(fx - 3, fy - 3, 6, 6);
    }
  }
  if (cartPos) {
    const cx = toScreenX(cartPos.x);
    const cy = toScreenY(cartPos.z);
    if (cx >= 0 && cx <= w && cy >= 0 && cy <= h) {
      ctx.fillStyle = "#80ff9f";
      ctx.fillRect(cx - 3, cy - 3, 6, 6);
    }
  }
  ctx.save();
  ctx.translate(cxCenter, czCenter);
  const canvasAngle = Math.atan2(Math.cos(pFacing), Math.sin(pFacing));
  ctx.rotate(canvasAngle);
  ctx.fillStyle = "#FFF8E7";
  ctx.strokeStyle = "#4A2545";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(6.5, 0);
  ctx.lineTo(-4.5, -4.5);
  ctx.lineTo(-2.5, 0);
  ctx.lineTo(-4.5, 4.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// src/game.ts
var ARENA_RADIUS = 14.5;
var BASE_MAX_ARMOR = 6;
var BASE_MAX_LIVES = 5;
var MIN_LOOSE_SCRAP = 12;
var MAX_OPEN_WORLD_ENEMIES = 14;
var MAX_OPEN_WORLD_SCRAP = 54;
var VERSION_BADGE_V5 = "\u958B\u653E\u4E16\u754C V5 \u5DE5\u7A0B\u4EFB\u52D9\u7248";
var VERSION_BADGE_V2 = "\u7D93\u5178\u6230\u5834 V2";
var SCRAP_KINDS = LEGACY_SCRAP_KINDS;
var ScrapGame = class {
  canvas;
  renderer;
  composer;
  bloomPass;
  scene;
  camera;
  sunLight;
  assets = new AssetBank();
  sound = new SoundManager();
  vfx;
  hudCb;
  classicArenaGroup = new THREE6.Group();
  openWorld;
  compassArrow;
  unsubAutoSave = null;
  timer = new THREE6.Timer();
  rafId = 0;
  simAccum = 0;
  elapsed = 0;
  paused = false;
  ready = false;
  // Game state
  screen = "title";
  mode = "open_world";
  score = 0;
  bestScore = 0;
  lives = BASE_MAX_LIVES;
  wave = 1;
  totalWaves = 3;
  kills = 0;
  victory = false;
  tutorialStep = 1;
  tutMoveDist = 0;
  tutAbsorbed = 0;
  noShake = false;
  // V3 + V4 Open World state
  savedOpenWorld = null;
  discoveredBeacons = /* @__PURE__ */ new Set(["wp_workshop"]);
  completedObjectives = /* @__PURE__ */ new Set();
  objectiveProgress = /* @__PURE__ */ new Map();
  objectiveSpawned = /* @__PURE__ */ new Set();
  relayActiveId = null;
  relaySpawnTimer = 0;
  salvageDepositCooldown = 0;
  trackedObjectiveId = "obj_v4_relay_1";
  visitedFrontierChunks = /* @__PURE__ */ new Set();
  frontierEncounterCooldown = /* @__PURE__ */ new Map();
  safePos = { x: WORKSHOP_SPAWN_X, z: WORKSHOP_SPAWN_Z, beaconId: "wp_workshop" };
  upgradeCounts = { radius: 0, light: 0, throw: 0 };
  currentChunkX = 1;
  currentChunkZ = 2;
  lastAreaToastName = "";
  hudEmitAccum = 0;
  // V4 Expedition & Codex state
  discoveredSalvage = /* @__PURE__ */ new Set(["can", "cog", "door"]);
  favouriteSalvage = /* @__PURE__ */ new Set(["spring", "battery_cell", "steel_plate", "rubber_insulator"]);
  activeFamilyFilter = "all";
  unlockedRecipes = /* @__PURE__ */ new Set();
  bonusLives = 0;
  bonusArmor = 0;
  repeatableCompleted = 0;
  repeatableProgress = 0;
  activeEffectLabel = "";
  activeEffectTimer = 0;
  // V4 Non-Combat Puzzle runtime state
  puzzleHoldAccum = 0;
  courierActive = false;
  weightLightDone = false;
  weightHeavyDone = false;
  timedPlatformActive = false;
  timedPlatformTimer = 0;
  towCartX = 11;
  towCartZ = 3 * CHUNK_SIZE + 15;
  towCartMesh;
  trappedBotMesh;
  enemyMines = [];
  antennaHealCooldown = 0;
  // V4/V5 Player traversal & physical tool state
  playerJumpY = 0;
  playerJumpVy = 0;
  springLeaping = false;
  turboTimer = 0;
  jammedTimer = 0;
  electricHazardCooldown = 0;
  placedPlates = [];
  powerSockets = [];
  ledgeLootSpawned = /* @__PURE__ */ new Set();
  // V5 Three Complete Mission Chains state
  completedMissions = /* @__PURE__ */ new Set();
  missionPrizes = /* @__PURE__ */ new Set();
  trackedMissionId = "mission_scrapyard";
  practiceMissionId = null;
  v5MissionGroup = new THREE6.Group();
  // Mission 1: Scrapyard Dismantle & Bridge
  scrapCars = [];
  bridgePieces = [];
  bridgeSockets = [];
  carryingBridgePieces = 0;
  carriedBridgeMesh;
  // Mission 2: Magnetic Storm Harbor Polarity & Ferry/Gate
  harborPolarity = "S";
  combatPolarity = "S";
  pulseCooldown = 0;
  pulseUpgrade = 0;
  pierceUpgrade = 0;
  armorRenewal = 0;
  overloadTimer = 0;
  harvestPulseCount = 0;
  railRide = null;
  stormEncounterTimer = 0;
  stormWasInside = false;
  enemyPoleLabels = new Map();
  gamepadMagnetWasHeld = false;
  harborFerryX = 110.2;
  harborFerryZ = 41;
  harborFerryMesh;
  harborCrate1X = 101.5;
  harborCrate1Z = 35.5;
  harborCrate1Locked = false;
  harborCrate1Mesh;
  harborCrate2X = 101.5;
  harborCrate2Z = 46.5;
  harborCrate2Locked = false;
  harborCrate2Mesh;
  harborGateOpen = false;
  harborGateMesh;
  harborConsoleMesh;
  harborStormTimer = 0;
  // Mission 3: Robot Landfill Escort & Repair
  landfillCartX = 11;
  landfillCartZ = 74;
  landfillCartHp = 100;
  landfillStage = 0;
  // 0: wait start, 1: ->CP1, 2: repair CP1, 3: ->CP2, 4: repair CP2, 5: ->Depot, 6: arrived
  landfillRepairProg = 0;
  landfillAmbushCooldown = 0;
  landfillCartMesh;
  // Upgrades
  magnetRadius = 5.6;
  magnetPullSpeed = 17.5;
  basePlayerSpeed = 7.4;
  armorSpeedFactor = 1;
  throwDamageMult = 1;
  throwSpeedMult = 1;
  throwSplashRadius = 0;
  // Player
  playerMesh;
  playerParts = {};
  px = 0;
  pz = 3.2;
  py = 0;
  pvx = 0;
  pvz = 0;
  pFacing = Math.PI;
  walkCycle = 0;
  throwAnimTimer = 0;
  fireCooldownTimer = 0;
  invulnTimer = 0;
  playerFlashTimer = 0;
  shakeTimer = 0;
  shakeAmp = 0;
  noScrapTimer = 0;
  emptyCooldown = 0;
  statusToast = "";
  statusToastTimer = 0;
  // Camera damping state
  camPos = new THREE6.Vector3(0, 17.5, 18.5);
  camLook = new THREE6.Vector3(0, 0.8, 0);
  camLookAheadX = 0;
  camLookAheadZ = 0;
  bossZoomMult = 1;
  // Entities
  looseScraps = [];
  orbitalScraps = [];
  selectedIndex = 0;
  projectiles = [];
  enemies = [];
  batteries = [];
  pendingSpawns = [];
  nextEnemyId = 1;
  nextLooseId = 1;
  bossReinforceTimer = 9;
  batterySpawnTimer = 10;
  scrapMaintainTimer = 0.5;
  // Aiming & Environment animation
  aimReticle;
  selectedOrbitHalo;
  crusherPress;
  crusherGearL;
  crusherGearR;
  conveyorSlats = [];
  craneBoom;
  craneMagnet;
  bossStarsGroup = new THREE6.Group();
  bossExposedRing;
  // Input state
  keys = /* @__PURE__ */ new Set();
  throwQueued = false;
  cycleQueued = false;
  prevGamepadThrow = false;
  prevGamepadCycle = false;
  mouseGround = new THREE6.Vector3(0, 0, 0);
  mouseAimActive = false;
  raycaster = new THREE6.Raycaster();
  pointerNdc = new THREE6.Vector2();
  groundPlane = new THREE6.Plane(new THREE6.Vector3(0, 1, 0), 0);
  // Listeners for cleanup
  resizeHandler = () => this.onResize();
  keyDownHandler = (e) => this.onKeyDown(e);
  keyUpHandler = (e) => this.onKeyUp(e);
  pointerMoveHandler = (e) => this.onPointerMove(e);
  contextLostHandler = (e) => {
    e.preventDefault();
    this.paused = true;
  };
  constructor(canvas2, hudCb) {
    this.canvas = canvas2;
    this.hudCb = hudCb;
  }
  async init() {
    [this.bestScore,this.legacyBest] = await Promise.all([loadBestScore(),loadBestScore(LEGACY_BEST_KEY)]);
    this.noShake = await loadNoShake();
    this.savedOpenWorld = await loadOpenWorldSave();
    if (this.savedOpenWorld) {
      this.noShake = this.savedOpenWorld.noShake;
    }
    this.renderer = new THREE6.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: "high-performance"
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE6.SRGBColorSpace;
    this.renderer.toneMapping = THREE6.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE6.PCFShadowMap;
    this.scene = new THREE6.Scene();
    this.scene.background = new THREE6.Color(16760453);
    this.scene.fog = new THREE6.FogExp2(16760453, 0.0105);
    this.camera = new THREE6.PerspectiveCamera(42, 16 / 9, 0.5, 160);
    this.camera.position.set(0, 17.2, 18.2);
    this.camera.lookAt(0, 0.7, 0);
    const hemi = new THREE6.HemisphereLight(10483171, 14252628, 1.38);
    this.scene.add(hemi);
    this.sunLight = new THREE6.DirectionalLight(16769192, 2.55);
    this.sunLight.position.set(12, 24, 10);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 75;
    this.sunLight.shadow.camera.left = -24;
    this.sunLight.shadow.camera.right = 24;
    this.sunLight.shadow.camera.top = 24;
    this.sunLight.shadow.camera.bottom = -24;
    this.sunLight.shadow.bias = -8e-4;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);
    const rim = new THREE6.DirectionalLight(6942936, 0.78);
    rim.position.set(-14, 10, -12);
    this.scene.add(rim);
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(new THREE6.Vector2(640, 360), 0.22, 0.35, 0.86);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());
    this.vfx = new VfxSystem(this.scene);
    window.addEventListener("resize", this.resizeHandler);
    window.addEventListener("keydown", this.keyDownHandler);
    window.addEventListener("keyup", this.keyUpHandler);
    this.canvas.addEventListener("pointermove", this.pointerMoveHandler);
    this.canvas.addEventListener("webglcontextlost", this.contextLostHandler);
    this.onResize();
    this.emitHud();
    this.timer.reset();
    const tick = (now) => {
      this.rafId = requestAnimationFrame(tick);
      this.timer.update(now);
      const dt = Math.min(this.timer.getDelta(), 0.05);
      if (this.ready && !this.paused) {
        this.stepSimulation(dt);
      } else {
        this.elapsed += dt;
      }
      this.renderFrame(dt);
    };
    this.rafId = requestAnimationFrame(tick);
    await this.assets.loadAll();
    this.scene.add(this.classicArenaGroup);
    this.buildArenaDiorama();
    this.openWorld = new OpenWorldManager(this.scene, this.assets);
    this.scene.add(this.v5MissionGroup);
    this.buildPlayer();
    this.buildTargetReticle();
    this.buildBossIndicators();
    this.buildCompassArrow();
    this.unsubAutoSave = registerPlatformAutoSave(() => {
      if (this.mode === "open_world" && this.screen === "playing") {
        return { [OPEN_WORLD_SAVE_KEY]: this.buildOpenWorldSavePayload() };
      }
      return void 0;
    });
    this.resetWorldForShowcase();
    this.ready = true;
    this.emitHud();
    this.renderFrame(1 / 60);
  }
  toRenderX(wx) {
    return wx - (this.mode === "open_world" && this.openWorld ? this.openWorld.renderOriginX : 0);
  }
  toRenderZ(wz) {
    return wz - (this.mode === "open_world" && this.openWorld ? this.openWorld.renderOriginZ : 0);
  }
  buildCompassArrow() {
    const geo = new THREE6.ConeGeometry(0.36, 0.95, 4);
    geo.rotateX(Math.PI / 2);
    const mat = new THREE6.MeshBasicMaterial({
      color: 16769098,
      transparent: true,
      opacity: 0.9,
      depthWrite: false
    });
    this.compassArrow = new THREE6.Mesh(geo, mat);
    this.compassArrow.visible = false;
    this.scene.add(this.compassArrow);
  }
  buildArenaDiorama() {
    const tex = this.assets.textures;
    const skirtGeo = new THREE6.CircleGeometry(65, 48);
    skirtGeo.rotateX(-Math.PI / 2);
    const skirtMat = new THREE6.MeshStandardMaterial({
      color: 14916461,
      roughness: 0.92,
      metalness: 0.02
    });
    const skirt = new THREE6.Mesh(skirtGeo, skirtMat);
    skirt.position.y = -0.06;
    skirt.receiveShadow = true;
    this.classicArenaGroup.add(skirt);
    const floorGeo = new THREE6.CircleGeometry(ARENA_RADIUS + 1.1, 64);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE6.MeshStandardMaterial({
      map: tex.floorColor,
      normalMap: tex.floorNormal,
      normalScale: new THREE6.Vector2(0.55, 0.55),
      roughnessMap: tex.floorRoughness,
      roughness: 0.86,
      metalness: 0.05
    });
    const floor = new THREE6.Mesh(floorGeo, floorMat);
    floor.receiveShadow = true;
    this.classicArenaGroup.add(floor);
    const centerRingGeo = new THREE6.RingGeometry(3.2, 3.55, 48);
    centerRingGeo.rotateX(-Math.PI / 2);
    const centerRingMat = new THREE6.MeshBasicMaterial({
      color: 3727288,
      transparent: true,
      opacity: 0.42,
      depthWrite: false
    });
    const centerRing = new THREE6.Mesh(centerRingGeo, centerRingMat);
    centerRing.position.y = 0.02;
    this.classicArenaGroup.add(centerRing);
    const curbCount = 28;
    const curbGeo = new THREE6.BoxGeometry(2.6, 0.55, 0.95);
    const mintMat = new THREE6.MeshStandardMaterial({
      color: 3461552,
      roughness: 0.38,
      metalness: 0.15,
      normalMap: tex.metalNormal,
      roughnessMap: tex.metalRoughness
    });
    const amberMat = new THREE6.MeshStandardMaterial({
      color: 16757560,
      roughness: 0.38,
      metalness: 0.15,
      normalMap: tex.metalNormal,
      roughnessMap: tex.metalRoughness
    });
    for (let i = 0; i < curbCount; i++) {
      const ang = i / curbCount * Math.PI * 2;
      if (Math.abs(Math.sin(ang) + 1) < 0.08 && Math.abs(Math.cos(ang)) < 0.28) continue;
      const curb = new THREE6.Mesh(curbGeo, i % 2 === 0 ? mintMat : amberMat);
      curb.position.set(
        Math.cos(ang) * (ARENA_RADIUS + 0.75),
        0.26,
        Math.sin(ang) * (ARENA_RADIUS + 0.75)
      );
      curb.rotation.y = -ang + Math.PI / 2;
      curb.castShadow = true;
      curb.receiveShadow = true;
      this.classicArenaGroup.add(curb);
    }
    const crusher = this.assets.instantiate("prop_crusher", 1.38);
    crusher.position.set(0, 0, -(ARENA_RADIUS + 1.55));
    this.classicArenaGroup.add(crusher);
    this.crusherPress = crusher.getObjectByName("PressHead");
    this.crusherGearL = crusher.getObjectByName("GearL");
    this.crusherGearR = crusher.getObjectByName("GearR");
    const stackAngles = [0.35, 0.9, 1.55, 2.2, 2.8, 3.45, 4.05, 5.4, 5.95];
    for (let i = 0; i < stackAngles.length; i++) {
      const ang = stackAngles[i];
      const dist = ARENA_RADIUS + 2.4 + i % 2 * 1.1;
      const stack = this.assets.instantiate("prop_stack", 1.18 + i % 3 * 0.2);
      stack.position.set(Math.cos(ang) * dist, 0, Math.sin(ang) * dist);
      stack.rotation.y = ang * 1.7 + i;
      this.classicArenaGroup.add(stack);
    }
    const darkMetalMat = new THREE6.MeshStandardMaterial({
      color: 3883604,
      roughness: 0.48,
      metalness: 0.35,
      normalMap: tex.metalNormal,
      roughnessMap: tex.metalRoughness
    });
    const coralMat = new THREE6.MeshStandardMaterial({
      color: 16736852,
      roughness: 0.42,
      metalness: 0.18,
      normalMap: tex.metalNormal
    });
    const cyanMat = new THREE6.MeshStandardMaterial({
      color: 3328232,
      roughness: 0.42,
      metalness: 0.18,
      normalMap: tex.metalNormal
    });
    const barrelGeo = new THREE6.CylinderGeometry(0.46, 0.48, 1.05, 12);
    const tireGeo = new THREE6.TorusGeometry(0.45, 0.19, 8, 16);
    const moundAngles = [0.62, 1.25, 2.52, 3.78, 5.05, 5.68];
    for (let i = 0; i < moundAngles.length; i++) {
      const ang = moundAngles[i];
      const dist = ARENA_RADIUS + 2.15 + i % 2 * 0.65;
      const cluster = new THREE6.Group();
      cluster.position.set(Math.cos(ang) * dist, 0, Math.sin(ang) * dist);
      cluster.rotation.y = -ang;
      const b1 = new THREE6.Mesh(barrelGeo, i % 2 === 0 ? coralMat : cyanMat);
      b1.position.set(-0.4, 0.52, 0.2);
      b1.castShadow = true;
      b1.receiveShadow = true;
      cluster.add(b1);
      const b2 = new THREE6.Mesh(barrelGeo, amberMat);
      b2.position.set(0.48, 0.45, -0.15);
      b2.rotation.z = 0.22;
      b2.castShadow = true;
      b2.receiveShadow = true;
      cluster.add(b2);
      const tire = new THREE6.Mesh(tireGeo, darkMetalMat);
      tire.position.set(0.05, 0.2, 0.68);
      tire.rotation.x = Math.PI / 2;
      tire.castShadow = true;
      cluster.add(tire);
      this.classicArenaGroup.add(cluster);
    }
    const convGroup = new THREE6.Group();
    convGroup.position.set(-(ARENA_RADIUS + 3), 0, 2.8);
    convGroup.rotation.y = -0.18;
    const beltBase = new THREE6.Mesh(new THREE6.BoxGeometry(2.1, 0.65, 8.6), darkMetalMat);
    beltBase.position.y = 0.55;
    beltBase.castShadow = true;
    beltBase.receiveShadow = true;
    convGroup.add(beltBase);
    const railGeo = new THREE6.BoxGeometry(0.18, 0.34, 8.8);
    const railL = new THREE6.Mesh(railGeo, amberMat);
    railL.position.set(-1.05, 0.96, 0);
    railL.castShadow = true;
    convGroup.add(railL);
    const railR = new THREE6.Mesh(railGeo, amberMat);
    railR.position.set(1.05, 0.96, 0);
    railR.castShadow = true;
    convGroup.add(railR);
    const legGeo = new THREE6.CylinderGeometry(0.14, 0.18, 0.65, 8);
    for (const lz of [-3.6, 0, 3.6]) {
      for (const lx of [-0.85, 0.85]) {
        const leg = new THREE6.Mesh(legGeo, darkMetalMat);
        leg.position.set(lx, 0.32, lz);
        leg.castShadow = true;
        convGroup.add(leg);
      }
    }
    const slatGeo = new THREE6.BoxGeometry(1.82, 0.08, 0.36);
    const slatMat = new THREE6.MeshStandardMaterial({ color: 6055546, roughness: 0.55, metalness: 0.3 });
    this.conveyorSlats = [];
    for (let s = 0; s < 10; s++) {
      const slat = new THREE6.Mesh(slatGeo, s % 2 === 0 ? slatMat : mintMat);
      slat.position.set(0, 0.92, -3.8 + s * 0.84);
      slat.receiveShadow = true;
      convGroup.add(slat);
      this.conveyorSlats.push(slat);
    }
    this.classicArenaGroup.add(convGroup);
    const craneRoot = new THREE6.Group();
    craneRoot.position.set(ARENA_RADIUS + 2.9, 0, -5.2);
    craneRoot.rotation.y = -0.55;
    const cranePedestal = new THREE6.Mesh(new THREE6.CylinderGeometry(1.1, 1.35, 0.85, 12), darkMetalMat);
    cranePedestal.position.y = 0.42;
    cranePedestal.castShadow = true;
    cranePedestal.receiveShadow = true;
    craneRoot.add(cranePedestal);
    const craneMast = new THREE6.Mesh(new THREE6.BoxGeometry(0.85, 5.2, 0.85), amberMat);
    craneMast.position.y = 3.2;
    craneMast.castShadow = true;
    craneRoot.add(craneMast);
    const cab = new THREE6.Mesh(new THREE6.BoxGeometry(1.4, 1.25, 1.5), coralMat);
    cab.position.set(0, 4.9, 0.25);
    cab.castShadow = true;
    craneRoot.add(cab);
    this.craneBoom = new THREE6.Group();
    this.craneBoom.position.set(0, 5.65, 0);
    const boomBar = new THREE6.Mesh(new THREE6.BoxGeometry(0.55, 0.55, 5.4), amberMat);
    boomBar.position.set(0, 0.3, -1.7);
    boomBar.rotation.x = 0.14;
    boomBar.castShadow = true;
    this.craneBoom.add(boomBar);
    this.craneMagnet = new THREE6.Group();
    this.craneMagnet.position.set(0, 0.55, -4.1);
    const cable = new THREE6.Mesh(new THREE6.CylinderGeometry(0.06, 0.06, 2.2, 6), darkMetalMat);
    cable.position.y = -1.1;
    this.craneMagnet.add(cable);
    const magDisc = new THREE6.Mesh(new THREE6.CylinderGeometry(0.82, 0.92, 0.42, 16), coralMat);
    magDisc.position.y = -2.25;
    magDisc.castShadow = true;
    this.craneMagnet.add(magDisc);
    const magRim = new THREE6.Mesh(new THREE6.TorusGeometry(0.84, 0.1, 8, 18), cyanMat);
    magRim.rotation.x = Math.PI / 2;
    magRim.position.y = -2.42;
    this.craneMagnet.add(magRim);
    this.craneBoom.add(this.craneMagnet);
    craneRoot.add(this.craneBoom);
    this.classicArenaGroup.add(craneRoot);
  }
  buildPlayer() {
    this.playerMesh = this.assets.instantiate("player", 1.18, true);
    this.scene.add(this.playerMesh);
    this.playerParts = {
      torso: this.playerMesh.getObjectByName("TorsoPivot"),
      head: this.playerMesh.getObjectByName("HeadPivot"),
      leftLeg: this.playerMesh.getObjectByName("LeftLegPivot"),
      rightLeg: this.playerMesh.getObjectByName("RightLegPivot"),
      leftArm: this.playerMesh.getObjectByName("LeftArmPivot"),
      rightArm: this.playerMesh.getObjectByName("RightArmPivot"),
      magnet: this.playerMesh.getObjectByName("MagnetPivot")
    };
  }
  buildTargetReticle() {
    const geo = new THREE6.RingGeometry(0.62, 0.84, 24);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE6.MeshBasicMaterial({
      color: 16735053,
      transparent: true,
      opacity: 0.85,
      side: THREE6.DoubleSide,
      depthWrite: false
    });
    this.aimReticle = new THREE6.Mesh(geo, mat);
    this.aimReticle.visible = false;
    this.aimReticle.position.y = 0.09;
    this.scene.add(this.aimReticle);
    const haloGeo = new THREE6.RingGeometry(0.46, 0.62, 24);
    haloGeo.rotateX(-Math.PI / 2);
    const haloMat = new THREE6.MeshBasicMaterial({
      color: 16777215,
      transparent: true,
      opacity: 0.92,
      side: THREE6.DoubleSide,
      depthWrite: false
    });
    this.selectedOrbitHalo = new THREE6.Mesh(haloGeo, haloMat);
    this.selectedOrbitHalo.visible = false;
    this.scene.add(this.selectedOrbitHalo);
  }
  buildBossIndicators() {
    const starGeo = new THREE6.OctahedronGeometry(0.22, 0);
    const starMat = new THREE6.MeshBasicMaterial({ color: 16770142 });
    for (let i = 0; i < 5; i++) {
      const s = new THREE6.Mesh(starGeo, starMat);
      const ang = i / 5 * Math.PI * 2;
      s.position.set(Math.cos(ang) * 1.15, 0, Math.sin(ang) * 1.15);
      this.bossStarsGroup.add(s);
    }
    this.bossStarsGroup.visible = false;
    this.scene.add(this.bossStarsGroup);
    const expGeo = new THREE6.RingGeometry(1.9, 2.55, 40);
    expGeo.rotateX(-Math.PI / 2);
    const expMat = new THREE6.MeshBasicMaterial({
      color: 16770637,
      transparent: true,
      opacity: 0.85,
      side: THREE6.DoubleSide,
      depthWrite: false
    });
    this.bossExposedRing = new THREE6.Mesh(expGeo, expMat);
    this.bossExposedRing.visible = false;
    this.bossExposedRing.position.y = 0.085;
    this.scene.add(this.bossExposedRing);
  }
  createStyledScrapMesh(kind, scale) {
    return buildSalvageMesh(kind, scale, this.assets);
  }
  getMaxLives() {
    return this.mode === "open_world" ? BASE_MAX_LIVES + this.bonusLives : BASE_MAX_LIVES;
  }
  getMaxArmor() {
    return this.mode === "open_world" ? BASE_MAX_ARMOR + this.bonusArmor : BASE_MAX_ARMOR;
  }
  getEffectiveMagnetRadius() {
    const bearingCount = this.orbitalScraps.filter((o) => o.kind === "bearing").length;
    const boost = 1 + bearingCount * 0.15;
    const jamMult = this.jammedTimer > 0 ? 0.52 : 1;
    return this.magnetRadius * boost * jamMult;
  }
  applyEnemyTint(mesh, kind) {
    if (kind === "boss") return;
    const targetHex = kind === "charger" ? 16743194 : 1624501;
    const emissiveHex = kind === "charger" ? 7022592 : 409660;
    const tint = new THREE6.Color(targetHex);
    const em = new THREE6.Color(emissiveHex);
    mesh.traverse((obj) => {
      if (obj.isMesh) {
        const mat = obj.material;
        if (!mat || !mat.isMeshStandardMaterial) return;
        if (mat.name.startsWith("Glow")) {
          mat.color.setHex(kind === "charger" ? 16769095 : 6488040);
          mat.emissive.setHex(kind === "charger" ? 16758062 : 3732184);
          mat.emissiveIntensity = 0.9;
        } else {
          mat.color.lerp(tint, 0.68);
          mat.emissive.copy(em);
          mat.emissiveIntensity = 0.16;
        }
        mat.needsUpdate = true;
      }
    });
  }
  resetWorldForShowcase() {
    this.clearDynamicEntities();
    this.classicArenaGroup.visible = true;
    if (this.openWorld) {
      this.openWorld.setVisible(false);
      this.openWorld.clearAllChunks();
      this.openWorld.renderOriginX = 0;
      this.openWorld.renderOriginZ = 0;
      this.openWorld.root.position.set(0, 0, 0);
    }
    if (this.compassArrow) this.compassArrow.visible = false;
    this.px = -1.6;
    this.pz = -4.2;
    this.py = 0;
    this.pFacing = 0.35;
    this.playerMesh.position.set(this.px, 0, this.pz);
    this.playerMesh.rotation.y = this.pFacing;
    for (let i = 0; i < 12; i++) {
      const ang = i / 12 * Math.PI * 2;
      const r = 3.8 + i % 3 * 2.3;
      this.spawnLooseScrap(SCRAP_KINDS[i % 3], Math.cos(ang) * r, Math.sin(ang) * r);
    }
    this.addOrbitalScrap("can");
    this.addOrbitalScrap("cog");
    this.addOrbitalScrap("door");
    this.selectedIndex = 0;
  }
  jumpToWave(waveNum) {
    if (this.screen === "title" || this.mode !== "classic") {
      this.startClassicRun();
    }
    this.clearDynamicEntities();
    this.screen = "playing";
    this.tutorialStep = 4;
    this.addOrbitalScrap("can");
    this.addOrbitalScrap("cog");
    this.addOrbitalScrap("door");
    this.selectedIndex = 0;
    this.startWave(Math.max(1, Math.min(3, waveNum)));
    updateTouchControls(true);
    this.emitHud();
  }
  startNewRun() {
    if (this.mode === "classic") {
      this.startClassicRun();
    } else {
      this.startOpenWorldRun(true);
    }
  }
  returnToTitle() {
    this.sound.unlock();
    this.sound.play("ui_click", 0.7);
    if (this.mode === "open_world" && this.screen === "playing") {
      void this.saveOpenWorldNow();
    }
    this.sound.setMagnetHum(false);
    this.screen = "title";
    this.paused = false;
    updateTouchControls(false);
    this.resetWorldForShowcase();
    this.emitHud();
  }
  startClassicRun() {
    this.sound.unlock();
    this.sound.play("ui_click", 0.8);
    this.mode = "classic";
    this.combatPolarity = "S";
    this.pulseCooldown = this.pulseUpgrade = this.pierceUpgrade = this.armorRenewal = 0;
    this.overloadTimer = this.harvestPulseCount = 0;
    this.railRide = null;
    this.stormEncounterTimer = 0;
    this.stormWasInside = false;
    this.clearDynamicEntities();
    this.classicArenaGroup.visible = true;
    if (this.openWorld) {
      this.openWorld.setVisible(false);
      this.openWorld.clearAllChunks();
      this.openWorld.renderOriginX = 0;
      this.openWorld.renderOriginZ = 0;
      this.openWorld.root.position.set(0, 0, 0);
    }
    if (this.compassArrow) this.compassArrow.visible = false;
    this.screen = "playing";
    this.score = 0;
    this.lives = BASE_MAX_LIVES;
    this.wave = 1;
    this.kills = 0;
    this.victory = false;
    this.tutorialStep = 1;
    this.tutMoveDist = 0;
    this.tutAbsorbed = 0;
    this.selectedIndex = 0;
    this.magnetRadius = 5.6;
    this.magnetPullSpeed = 17.5;
    this.basePlayerSpeed = 7.4;
    this.armorSpeedFactor = 1;
    this.throwDamageMult = 1;
    this.throwSpeedMult = 1;
    this.throwSplashRadius = 0;
    this.playerJumpY = 0;
    this.playerJumpVy = 0;
    this.turboTimer = 0;
    this.jammedTimer = 0;
    this.px = 0;
    this.pz = 3.2;
    this.py = 0;
    this.pvx = 0;
    this.pvz = 0;
    this.pFacing = Math.PI;
    this.invulnTimer = 0;
    this.playerFlashTimer = 0;
    this.fireCooldownTimer = 0;
    this.noScrapTimer = 0;
    this.statusToast = "";
    this.statusToastTimer = 0;
    this.throwQueued = false;
    this.cycleQueued = false;
    this.paused = false;
    this.camPos.set(this.px * 0.72, 17.2, this.pz * 0.72 + 18.2);
    this.camLook.set(this.px * 0.68, 0.85, this.pz * 0.68 - 1.2);
    this.camLookAheadX = 0;
    this.camLookAheadZ = 0;
    this.bossZoomMult = 1;
    this.playerMesh.position.set(this.px, 0, this.pz);
    this.playerMesh.rotation.y = this.pFacing;
    const nearSeeds = [
      ["can", -1.9, 1.3],
      ["cog", 2, 1.1],
      ["door", 0.2, -1.9],
      ["can", -2.3, -1.2],
      ["cog", 1.9, -1.6],
      ["door", -0.4, 2.2]
    ];
    for (const [kind, ox, oz] of nearSeeds) {
      this.spawnLooseScrap(kind, this.px + ox, this.pz + oz);
    }
    for (let i = 0; i < 9; i++) {
      const a = i / 9 * Math.PI * 2;
      const r = 6.5 + i % 3 * 2.1;
      this.spawnLooseScrap(SCRAP_KINDS[i % 3], Math.cos(a) * r, Math.sin(a) * r);
    }
    updateTouchControls(true);
    this.emitHud();
  }
  applyOpenWorldUpgrades() {
    this.magnetRadius = 5.6 * Math.pow(1.22, this.upgradeCounts.radius);
    this.magnetPullSpeed = 17.5 * Math.pow(1.18, this.upgradeCounts.radius);
    this.basePlayerSpeed = 7.8 * Math.pow(1.1, this.upgradeCounts.light);
    this.armorSpeedFactor = Math.pow(0.72, this.upgradeCounts.light);
    this.throwDamageMult = Math.pow(1.28, this.upgradeCounts.throw);
    this.throwSpeedMult = Math.pow(1.12, this.upgradeCounts.throw);
    this.throwSplashRadius = this.upgradeCounts.throw > 0 ? 1.8 + this.upgradeCounts.throw * 0.6 : 0;
  }
  startOpenWorldRun(fromSave = true) {
    this.sound.unlock();
    this.sound.play("ui_click", 0.8);
    this.mode = "open_world";
    this.combatPolarity = "S";
    this.pulseCooldown = this.pulseUpgrade = this.pierceUpgrade = this.armorRenewal = 0;
    this.overloadTimer = this.harvestPulseCount = 0;
    this.railRide = null;
    this.stormEncounterTimer = 0;
    this.stormWasInside = false;
    this.clearDynamicEntities();
    this.classicArenaGroup.visible = false;
    this.openWorld.clearAllChunks();
    this.openWorld.renderOriginX = 0;
    this.openWorld.renderOriginZ = 0;
    this.openWorld.root.position.set(0, 0, 0);
    this.openWorld.setVisible(true);
    this.v5MissionGroup.visible = true;
    const save = fromSave && this.savedOpenWorld ? this.savedOpenWorld : createDefaultOpenWorldSave();
    this.screen = "playing";
    this.tutorialStep = 4;
    this.victory = false;
    this.wave = 1;
    this.score = save.score;
    this.kills = save.kills;
    this.noShake = save.noShake;
    this.discoveredBeacons = /* @__PURE__ */ new Set(["wp_workshop", ...save.discoveredBeacons]);
    this.completedObjectives = new Set(save.completedObjectives);
    this.objectiveProgress.clear();
    this.objectiveSpawned.clear();
    this.relayActiveId = null;
    this.relaySpawnTimer = 0;
    this.salvageDepositCooldown = 0;
    this.visitedFrontierChunks = new Set(save.visitedFrontierChunks);
    this.frontierEncounterCooldown.clear();
    this.upgradeCounts = { ...save.upgrades };
    this.discoveredSalvage = /* @__PURE__ */ new Set(["can", "cog", "door", ...save.discoveredSalvage || []]);
    this.favouriteSalvage = new Set(
      save.favouriteSalvage || ["spring", "battery_cell", "steel_plate", "rubber_insulator"]
    );
    this.unlockedRecipes = new Set(save.unlockedRecipes || []);
    this.bonusLives = save.bonusLives || 0;
    this.bonusArmor = save.bonusArmor || 0;
    this.repeatableCompleted = save.repeatableCompleted || 0;
    this.repeatableProgress = 0;
    this.puzzleHoldAccum = 0;
    this.courierActive = false;
    this.weightLightDone = false;
    this.weightHeavyDone = false;
    this.timedPlatformActive = false;
    this.timedPlatformTimer = 0;
    this.towCartX = 11;
    this.towCartZ = 3 * CHUNK_SIZE + 15;
    this.playerJumpY = 0;
    this.playerJumpVy = 0;
    this.springLeaping = false;
    this.turboTimer = 0;
    this.jammedTimer = 0;
    this.electricHazardCooldown = 0;
    this.completedMissions = new Set(save.completedMissions || []);
    this.missionPrizes = new Set(save.missionPrizes || []);
    this.practiceMissionId = null;
    this.trackedMissionId = save.trackedMissionId !== void 0 ? save.trackedMissionId : MISSION_CHAIN_DEFS.find((m) => !this.completedMissions.has(m.id))?.id ?? null;
    this.lives = this.getMaxLives();
    this.applyOpenWorldUpgrades();
    this.trackedObjectiveId = save.trackedObjectiveId && !this.completedObjectives.has(save.trackedObjectiveId) ? save.trackedObjectiveId : OBJECTIVE_DEFS.find((o) => !this.completedObjectives.has(o.id))?.id ?? null;
    this.safePos = { ...save.safePos };
    this.px = Number.isFinite(save.safePos.x) ? save.safePos.x : WORKSHOP_SPAWN_X;
    this.pz = Number.isFinite(save.safePos.z) ? save.safePos.z : WORKSHOP_SPAWN_Z;
    this.py = 0;
    this.pvx = 0;
    this.pvz = 0;
    this.pFacing = Math.PI;
    this.invulnTimer = 0;
    this.playerFlashTimer = 0;
    this.fireCooldownTimer = 0;
    this.noScrapTimer = 0;
    this.throwQueued = false;
    this.cycleQueued = false;
    this.paused = false;
    const ch = worldToChunk(this.px, this.pz);
    this.currentChunkX = ch.cx;
    this.currentChunkZ = ch.cz;
    this.lastAreaToastName = getAreaNameAtChunk(ch.cx, ch.cz);
    this.buildV5WorldEntities();
    this.syncOpenWorldChunks();
    this.addOrbitalScrap("can", true);
    this.addOrbitalScrap("cog", true);
    this.addOrbitalScrap("door", true);
    this.selectedIndex = 0;
    const rx = this.toRenderX(this.px);
    const rz = this.toRenderZ(this.pz);
    this.camPos.set(rx, 17.8, rz + 18.8);
    this.camLook.set(rx, 0.85, rz - 1.2);
    this.camLookAheadX = 0;
    this.camLookAheadZ = 0;
    this.bossZoomMult = 1;
    this.playerMesh.position.set(rx, this.py, rz);
    this.playerMesh.rotation.y = this.pFacing;
    this.showToast(
      fromSave && this.savedOpenWorld ? `\u5DF2\u8F09\u5165\u63A2\u96AA\u5B58\u6A94\uFF1A${this.lastAreaToastName}` : "V5 \u5DE5\u7A0B\u63A2\u96AA\u7248\u51FA\u767C\uFF01\u6311\u6230\u4E09\u5927\u4EFB\u52D9\u93C8\u8207\u56DB\u5927\u7269\u7406\u5DE5\u5177\uFF01",
      2.6
    );
    this.savedOpenWorld = this.buildOpenWorldSavePayload();
    void saveOpenWorldSave(this.savedOpenWorld);
    updateTouchControls(true);
    this.emitHud();
    this.renderFrame(1 / 60);
  }
  buildOpenWorldSavePayload() {
    return {
      schemaVersion: 5,
      noShake: this.noShake,
      muted: this.sound.isMuted(),
      discoveredBeacons: Array.from(this.discoveredBeacons),
      completedObjectives: Array.from(this.completedObjectives),
      trackedObjectiveId: this.trackedObjectiveId,
      score: Math.floor(this.score),
      kills: this.kills,
      upgrades: { ...this.upgradeCounts },
      safePos: { ...this.safePos },
      visitedFrontierChunks: Array.from(this.visitedFrontierChunks),
      discoveredSalvage: Array.from(this.discoveredSalvage),
      favouriteSalvage: Array.from(this.favouriteSalvage),
      unlockedRecipes: Array.from(this.unlockedRecipes),
      bonusLives: this.bonusLives,
      bonusArmor: this.bonusArmor,
      repeatableCompleted: this.repeatableCompleted,
      completedMissions: Array.from(this.completedMissions),
      missionPrizes: Array.from(this.missionPrizes),
      trackedMissionId: this.trackedMissionId
    };
  }
  async saveOpenWorldNow() {
    if (this.mode !== "open_world") return;
    const payload = this.buildOpenWorldSavePayload();
    this.savedOpenWorld = payload;
    await saveOpenWorldSave(payload);
    if (this.score > this.bestScore) {
      this.bestScore = Math.floor(this.score);
      await saveBestScore(this.bestScore);
    }
    this.emitHud();
  }
  async reloadOpenWorldFromSave() {
    const loaded = await loadOpenWorldSave();
    this.savedOpenWorld = loaded;
    this.startOpenWorldRun(true);
  }
  async resetOpenWorldSave() {
    await clearOpenWorldSave();
    this.savedOpenWorld = null;
    this.startOpenWorldRun(false);
    this.showToast("\u5DF2\u91CD\u8A2D\u958B\u653E\u4E16\u754C\u5B58\u6A94\uFF0C\u56DE\u5230\u4FEE\u7406\u5DE5\u574A\uFF01", 2.2);
  }
  returnToWorkshop() {
    if (this.mode !== "open_world" || this.screen !== "playing") return;
    this.travelToWaypoint("wp_workshop");
  }
  railOrigin() {
    if(this.mode!=="open_world"||this.railRide)return null;
    return WAYPOINT_DEFS.find(w=>SCRAP_RAIL_STATIONS.has(w.id)&&this.discoveredBeacons.has(w.id)&&
      Math.hypot(this.px-(w.cx*CHUNK_SIZE+w.localX),this.pz-(w.cz*CHUNK_SIZE+w.localZ))<=7)??null;
  }
  startRail(waypointId) {
    const origin=this.railOrigin();
    if(!origin||this.screen!=="playing"||this.paused||
      !SCRAP_RAIL_STATIONS.has(waypointId)||!this.discoveredBeacons.has(waypointId)||
      (origin.id==="wp_workshop") === (waypointId==="wp_workshop"))return false;
    const wp=WAYPOINT_DEFS.find(w=>w.id===waypointId);
    if(!wp)return false;
    const x=wp.cx*CHUNK_SIZE+wp.localX,z=wp.cz*CHUNK_SIZE+wp.localZ;
    this.railRide={to:wp.id,sx:this.px,sz:this.pz,x,z,age:0,duration:Math.max(1.1,Math.min(2.4,Math.hypot(x-this.px,z-this.pz)/31))};
    this.pvx=this.pvz=this.playerJumpVy=0;
    this.springLeaping=false;
    this.sound.play("snap",.9,0.25);
    this.showToast("磁索出發 · "+wp.name);
    return true;
  }
  stepRail(dt) {
    const r=this.railRide;if(!r)return false;
    r.age=Math.min(r.duration,r.age+dt);
    const f=r.age/r.duration,e=f*f*(3-2*f);
    this.px=r.sx+(r.x-r.sx)*e; this.pz=r.sz+(r.z-r.sz)*e;
    this.py=0; this.playerJumpY=Math.sin(f*Math.PI)*6;
    this.syncOpenWorldChunks();
    this.animatePlayerRig(dt,true);this.updateOrbitals(dt);
    if(Math.floor(r.age*18)!==Math.floor((r.age-dt)*18))
      this.vfx.spawnRing(this.toRenderX(this.px),this.toRenderZ(this.pz),0xffd360,1.1,.27);
    if(f>=1){
      this.railRide=null;this.playerJumpY=0;
      this.travelToWaypoint(r.to);
    }
    return true;
  }
  travelToWaypoint(waypointId) {
    if (this.mode !== "open_world" || this.screen !== "playing") return;
    const wp = WAYPOINT_DEFS.find((w) => w.id === waypointId);
    if (this.railRide || !wp || !this.discoveredBeacons.has(wp.id)) return;
    this.sound.unlock();
    this.sound.play("pickup", 0.85);
    const wx = wp.cx * CHUNK_SIZE + wp.localX;
    const wz = wp.cz * CHUNK_SIZE + wp.localZ;
    this.px = wx;
    this.pz = wz;
    this.pvx = 0;
    this.pvz = 0;
    this.lives = this.getMaxLives();
    this.safePos = { x: wx, z: wz, beaconId: wp.id };
    this.syncOpenWorldChunks();
    const rx = this.toRenderX(this.px);
    const rz = this.toRenderZ(this.pz);
    this.camPos.set(rx, 17.8, rz + 18.8);
    this.camLook.set(rx, 0.85, rz - 1.2);
    this.vfx.spawnRing(rx, rz, 3727288, 3.6, 0.45);
    this.showToast(`\u5DF2\u50B3\u9001\u81F3\uFF1A${wp.name}\uFF08\u8010\u4E45\u5168\u6EFF\uFF09`, 2);
    void this.saveOpenWorldNow();
    this.emitHud();
  }
  setTrackedObjective(objectiveId) {
    this.trackedObjectiveId = objectiveId;
    if (objectiveId) {
      this.trackedMissionId = null;
      const def = OBJECTIVE_DEFS.find((o) => o.id === objectiveId);
      if (def) {
        this.showToast(`\u8FFD\u8E64\u76EE\u6A19\uFF1A${def.title}\uFF08${DISTRICTS[def.districtId].name}\uFF09`, 1.8);
      }
    }
    if (this.mode === "open_world") {
      void this.saveOpenWorldNow();
    }
    this.emitHud();
  }
  setTrackedMission(missionId) {
    this.trackedMissionId = missionId;
    if (missionId) {
      const m = MISSION_CHAIN_DEFS.find((def) => def.id === missionId);
      if (m) {
        this.showToast(`\u6307\u5357\u91DD\u9396\u5B9A\uFF1A${m.title}`, 2);
      }
    }
    if (this.mode === "open_world") {
      void this.saveOpenWorldNow();
    }
    this.emitHud();
  }
  startMissionPractice(missionId, teleport = true) {
    if (this.mode !== "open_world") {
      this.startOpenWorldRun(true);
    }
    this.practiceMissionId = missionId;
    this.trackedMissionId = missionId;
    this.resetMissionChainRuntime(missionId);
    const def = MISSION_CHAIN_DEFS.find((m) => m.id === missionId);
    if (def && teleport) {
      this.px = def.startX;
      this.pz = def.startZ;
      this.pvx = 0;
      this.pvz = 0;
      this.syncOpenWorldChunks();
      const rx = this.toRenderX(this.px);
      const rz = this.toRenderZ(this.pz);
      this.camPos.set(rx, 17.8, rz + 18.8);
      this.camLook.set(rx, 0.85, rz - 1.2);
      this.vfx.spawnRing(rx, rz, 15906565, 4, 0.45);
    }
    if (def) {
      this.showToast(`\u7DF4\u7FD2\u6A21\u5F0F\u555F\u52D5\uFF1A${def.title}`, 2.4);
    }
    this.emitHud();
    this.renderFrame(1 / 60);
  }
  togglePolarityAtConsole() {
    if (this.harborConsoleMesh && Math.hypot(this.px - 106.5, this.pz - 41) < 3.2) this.togglePolarity();
  }
  togglePolarity() {
    if (this.mode !== "open_world" || this.screen !== "playing") return;
    if (!this.isNearHarborPolarityZone()) return;
    this.sound.unlock();
    this.harborPolarity = this.harborPolarity === "N" ? "S" : "N";
    this.combatPolarity=this.harborPolarity;
    this.applyPolarityPulse();
    const isN = this.harborPolarity === "N";
    this.sound.play("snap", 0.9, isN ? 0.16 : -0.1);
    const waveHex = isN ? 14241370 : 3454392;
    this.vfx.spawnRing(this.toRenderX(106.5), this.toRenderZ(41), waveHex, 5.2, 0.45);
    this.vfx.spawnRing(this.toRenderX(this.harborFerryX), this.toRenderZ(this.harborFerryZ), waveHex, 3.8, 0.4);
    if (this.harborConsoleMesh) {
      const bulb = this.harborConsoleMesh.getObjectByName("PolarityBulb");
      if (bulb) {
        const mat = bulb.material;
        mat.color.setHex(waveHex);
        mat.emissive.setHex(waveHex);
      }
    }
    this.showToast(
      isN ? "\u78C1\u66B4\u6E2F\u7063\u6975\u6027\u5207\u63DB\uFF1A\u3010N\u6975\u3011\u63A8\u96E2\u6E21\u8F2A\u5411\u6771\u30FB\u9396\u5B9A N \u8CA8\u6AC3\uFF01" : "\u78C1\u66B4\u6E2F\u7063\u6975\u6027\u5207\u63DB\uFF1A\u3010S\u6975\u3011\u53EC\u56DE\u6E21\u8F2A\u9760\u5CB8\u30FB\u9396\u5B9A S \u8CA8\u6AC3\uFF01",
      2.2
    );
    this.emitHud();
  }
  applyPolarityPulse() {
    if(this.pulseCooldown>0||this.railRide||this.paused||this.screen!=="playing")return false;
    this.pulseCooldown=Math.max(3,6-this.pulseUpgrade*1.35);
    const radius=5.8+this.pulseUpgrade*.8;
    const tone=this.combatPolarity==="N"?0xf78582:0x62e8fb;
    this.vfx.spawnRing(this.toRenderX(this.px),this.toRenderZ(this.pz),tone,radius,.39);
    const attracted=[];
    for(const e of [...this.enemies]){
      const dx=e.x-this.px,dz=e.z-this.pz,d=Math.hypot(dx,dz);
      if(d>radius||e.aiState==="burrowed"||e.hp<=0)continue;
      const same=e.pole===this.combatPolarity;
      if(same){
        const boosted=this.pulseUpgrade>0;
        this.damageEnemy(e,boosted?18:10,dx,dz,boosted?13:9,
          e.kind==="orbit_shield"||["charger","rammer"].includes(e.kind)?"battery_cell":"can");
      }else if(e.kind!=="boss"){
        attracted.push(e);
        if(e.aiState!=="staggered"){
          this.disposeEnemyTelegraph(e);e.aiState="staggered";e.stateTimer=.75;
        }
        e.vx-=dx/Math.max(1,d)*7;e.vz-=dz/Math.max(1,d)*7;
      }
    }
    if(attracted.length>=2){
      attracted.sort((a,b)=>Math.hypot(a.x-this.px,a.z-this.pz)-Math.hypot(b.x-this.px,b.z-this.pz));
      const [a,b]=attracted,dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz);
      if(d<=8){
        a.magneticLink={id:b.id,remaining:1.1};
        b.magneticLink={id:a.id,remaining:1.1};
        this.vfx.drawMagnetArc(this.toRenderX(a.x),1,this.toRenderZ(a.z),this.toRenderX(b.x),1,this.toRenderZ(b.z),this.elapsed,tone);
      }
    }
    this.activeEffectLabel=this.combatPolarity+" 極 · 磁脈衝";this.activeEffectTimer=1.1;
    return true;
  }
  switchBattlePolarity() {
    if(this.screen!=="playing"||this.paused||this.railRide||this.pulseCooldown>0)return false;
    this.combatPolarity=this.combatPolarity==="N"?"S":"N";
    const result=this.applyPolarityPulse();if(result)this.emitHud();return result;
  }
  interactContextual() {
    if(this.screen!=="playing"||this.paused||this.railRide)return;
    if(this.mode!=="open_world"){this.switchBattlePolarity();return;}
    const prompt = this.computeContextualPrompt();
    if (!prompt.visible) { this.switchBattlePolarity(); return; }
    if (prompt.kind === "polarity") {
      this.togglePolarity();
    } else if (prompt.kind === "socket") {
      this.tryPowerNearbySocket();
    } else if (prompt.kind === "dismantle") {
      this.tryDismantleNearbyCar(true);
    } else if (prompt.kind === "cart_repair") {
      this.landfillRepairProg = Math.min(100, this.landfillRepairProg + 55);
      this.sound.play("pickup", 0.85);
      this.vfx.spawnSparks(this.toRenderX(this.landfillCartX), 1.1, this.toRenderZ(this.landfillCartZ), 3727288, 12, 6);
    }
  }
  teleportToChunk(cx, cz) {
    if (this.mode !== "open_world") {
      this.startOpenWorldRun(true);
    }
    this.px = cx * CHUNK_SIZE + CHUNK_SIZE * 0.5;
    this.pz = cz * CHUNK_SIZE + CHUNK_SIZE * 0.5;
    this.pvx = 0;
    this.pvz = 0;
    this.syncOpenWorldChunks();
    const rx = this.toRenderX(this.px);
    const rz = this.toRenderZ(this.pz);
    this.camPos.set(rx, 17.8, rz + 18.8);
    this.camLook.set(rx, 0.85, rz - 1.2);
    this.emitHud();
    this.renderFrame(1 / 60);
  }
  teleportToObjective(objectiveId) {
    const def = OBJECTIVE_DEFS.find((o) => o.id === objectiveId);
    if (!def) return;
    if (this.mode !== "open_world") {
      this.startOpenWorldRun(true);
    }
    this.px = def.cx * CHUNK_SIZE + def.localX;
    this.pz = def.cz * CHUNK_SIZE + def.localZ;
    this.pvx = 0;
    this.pvz = 0;
    this.trackedObjectiveId = def.id;
    this.trackedMissionId = null;
    this.syncOpenWorldChunks();
    const rx = this.toRenderX(this.px);
    const rz = this.toRenderZ(this.pz);
    this.camPos.set(rx, 17.8, rz + 18.8);
    this.camLook.set(rx, 0.85, rz - 1.2);
    this.emitHud();
    this.renderFrame(1 / 60);
  }
  spawnTestScrapNearPlayer(kind) {
    const cKey = this.mode === "open_world" ? chunkKey(worldToChunk(this.px, this.pz).cx, worldToChunk(this.px, this.pz).cz) : void 0;
    this.spawnLooseScrap(kind, this.px + 1.4, this.pz + 1, 0, 0, 0, 0, cKey);
    this.emitHud();
  }
  selectScrapByIndex(index) {
    if (index < 0 || index >= this.orbitalScraps.length) return;
    this.selectedIndex = index;
    this.sound.play("ui_click", 0.6, 0.1);
    this.emitHud();
  }
  selectScrapByKind(kind) {
    const idx = this.orbitalScraps.findIndex((o) => o.kind === kind);
    if (idx >= 0) {
      this.selectScrapByIndex(idx);
    }
  }
  toggleFavouriteSalvage(kind) {
    if (this.favouriteSalvage.has(kind)) {
      this.favouriteSalvage.delete(kind);
    } else {
      this.favouriteSalvage.add(kind);
    }
    this.sound.play("ui_click", 0.55);
    if (this.mode === "open_world") {
      void this.saveOpenWorldNow();
    }
    this.emitHud();
  }
  setFamilyFilter(family) {
    this.activeFamilyFilter = family;
    this.sound.play("ui_click", 0.55);
    if (family !== "all") {
      const idx = this.orbitalScraps.findIndex((o) => SALVAGE_DEFS[o.kind].family === family);
      if (idx >= 0) this.selectedIndex = idx;
    }
    this.emitHud();
  }
  skipTutorial() {
    if (this.screen !== "playing" || this.tutorialStep >= 4) return;
    this.sound.unlock();
    this.sound.play("ui_click", 0.75);
    this.tutorialStep = 4;
    for (const e of this.enemies) {
      this.removeEnemyVisuals(e);
    }
    this.enemies = [];
    if (this.orbitalScraps.length === 0) {
      this.addOrbitalScrap("can", true);
      this.addOrbitalScrap("cog", true);
      this.addOrbitalScrap("door", true);
      this.selectedIndex = 0;
    }
    this.showToast("\u5DF2\u8DF3\u904E\u6559\u5B78\uFF0C\u7B2C 1 \u6CE2\u958B\u6230\uFF01", 1.8);
    this.startWave(1);
  }
  restartTutorial() {
    this.startNewRun();
    this.showToast("\u91CD\u65B0\u958B\u59CB\u65B0\u624B\u6559\u5B78\uFF01", 1.6);
  }
  setNoShake(enabled) {
    this.noShake = Boolean(enabled);
    if (this.noShake) {
      this.shakeTimer = 0;
      this.shakeAmp = 0;
    }
    void saveNoShake(this.noShake);
    this.emitHud();
  }
  toggleNoShake() {
    this.sound.unlock();
    this.sound.play("ui_click", 0.6);
    this.setNoShake(!this.noShake);
    return this.noShake;
  }
  showToast(msg, duration = 1.8) {
    this.statusToast = msg;
    this.statusToastTimer = duration;
  }
  startWave(waveNum) {
    this.wave = waveNum;
    this.pendingSpawns = [];
    this.bossReinforceTimer = 9.5;
    this.batterySpawnTimer = 8;
    if (waveNum === 1) {
      this.pendingSpawns.push(
        { kind: "scavenger", delay: 0.35 },
        { kind: "charger", delay: 1.3 },
        { kind: "scavenger", delay: 2.3 },
        { kind: "scavenger", delay: 3.4 },
        { kind: "charger", delay: 4.5 },
        { kind: "scavenger", delay: 5.6 }
      );
    } else if (waveNum === 2) {
      this.spawnBattery(0, -4.5);
      this.pendingSpawns.push(
        { kind: "scavenger", delay: 0.3 },
        { kind: "charger", delay: 0.9 },
        { kind: "scavenger", delay: 1.8 },
        { kind: "charger", delay: 2.7 },
        { kind: "scavenger", delay: 3.6 },
        { kind: "charger", delay: 4.5 },
        { kind: "scavenger", delay: 5.5 },
        { kind: "charger", delay: 6.4 },
        { kind: "scavenger", delay: 7.4 }
      );
    } else if (waveNum === 3) {
      this.spawnBattery(-5.5, 0);
      this.spawnBattery(5.5, 0);
      this.spawnEnemy("boss", 0, -9.5);
      this.sound.play("boss_warn", 0.9);
      this.pendingSpawns.push({ kind: "scavenger", delay: 4.5 });
    }
    this.ensureMinimumLooseScrap(MIN_LOOSE_SCRAP);
    this.emitHud();
  }
  selectUpgrade(id) {
    if (this.screen !== "upgrade") return;
    this.sound.unlock();
    this.sound.play("pickup", 0.85);
    if (id === "radius") {
      this.magnetRadius *= 1.45;
      this.magnetPullSpeed *= 1.35;
    } else if (id === "light") {
      this.armorSpeedFactor *= 0.4;
      this.basePlayerSpeed *= 1.15;
    } else if (id === "throw") {
      this.throwDamageMult *= 1.45;
      this.throwSpeedMult *= 1.25;
      this.throwSplashRadius = Math.max(2.4, this.throwSplashRadius + 1.2);
    } else if (id === "pierce") {
      this.pierceUpgrade++; this.throwSpeedMult*=1.10;
    } else if (id === "pulse") {
      this.pulseUpgrade++; this.pulseCooldown=0;
    } else if (id === "repair") {
      this.armorRenewal++;this.lives=Math.min(this.getMaxLives(),this.lives+1);
    } else return;
    this.screen = "playing";
    this.startWave(this.wave + 1);
    updateTouchControls(true);
    this.emitHud();
  }
  toggleMute() {
    this.sound.unlock();
    this.sound.play("ui_click", 0.6);
    return this.sound.toggleMute();
  }
  pause() {
    this.paused = true;
    this.sound.setMagnetHum(false);
    this.emitHud();
  }
  resume() {
    this.paused = false;
    this.emitHud();
  }
  sim(seconds) {
    const steps = Math.max(1, Math.round(seconds * 60));
    const dt = 1 / 60;
    for (let i = 0; i < steps; i++) {
      this.fixedUpdate(dt);
    }
    this.renderFrame(dt);
  }
  getStateSnapshot() {
    const boss = this.enemies.find((e) => e.kind === "boss" || Boolean(e.bossLabel));
    const inventory = this.orbitalScraps.map((o) => o.kind);
    const clampedIdx = inventory.length > 0 ? Math.max(0, Math.min(this.selectedIndex, inventory.length - 1)) : 0;
    const looseScrapCounts = { can: 0, cog: 0, door: 0 };
    for (const s of this.looseScraps) {
      looseScrapCounts[s.kind] = (looseScrapCounts[s.kind] || 0) + 1;
    }
    const ch = this.mode === "open_world" ? worldToChunk(this.px, this.pz) : { cx: 1, cz: 2 };
    const isFront = this.mode === "open_world" && !isCoreChunk(ch.cx, ch.cz);
    const distId = this.mode === "open_world" ? getDistrictAtChunk(ch.cx, ch.cz) : "workshop";
    const areaName = this.mode === "open_world" ? getAreaNameAtChunk(ch.cx, ch.cz) : "\u7D93\u5178\u7AF6\u6280\u5834";
    const distWorkshop = Math.round(Math.hypot(this.px - WORKSHOP_CENTER_X, this.pz - WORKSHOP_CENTER_Z));
    const inSafeZone = this.mode === "open_world" && Math.hypot(this.px - WORKSHOP_CENTER_X, this.pz - WORKSHOP_CENTER_Z) < 11.5;
    const objectives = OBJECTIVE_DEFS.map((def) => {
      const done = this.completedObjectives.has(def.id);
      const prog = done ? def.target : Math.min(def.target, this.objectiveProgress.get(def.id) || 0);
      return {
        id: def.id,
        title: def.title,
        districtId: def.districtId,
        districtName: DISTRICTS[def.districtId].name,
        type: def.type,
        nonCombat: def.nonCombat,
        isMainStory: def.isMainStory,
        cx: def.cx,
        cz: def.cz,
        x: def.cx * CHUNK_SIZE + def.localX,
        z: def.cz * CHUNK_SIZE + def.localZ,
        progress: Number(prog.toFixed(1)),
        target: def.target,
        completed: done,
        active: this.relayActiveId === def.id || this.objectiveSpawned.has(def.id) && !done,
        rewardLabel: def.rewardLabel,
        hint: def.hint
      };
    });
    const waypoints = WAYPOINT_DEFS.map((wp) => ({
      id: wp.id,
      name: wp.name,
      districtName: DISTRICTS[wp.districtId].name,
      cx: wp.cx,
      cz: wp.cz,
      x: wp.cx * CHUNK_SIZE + wp.localX,
      z: wp.cz * CHUNK_SIZE + wp.localZ,
      discovered: this.discoveredBeacons.has(wp.id)
    }));
    const mapStats = this.openWorld ? { ...STATIC_CORE_MAP_STATS, activeChunkCount: this.openWorld.getActiveChunkCount() } : STATIC_CORE_MAP_STATS;
    const mainRelaysRepaired = MAIN_RELAY_IDS.filter((id) => this.completedObjectives.has(id)).length;
    const fortressBridgeRestored = this.completedObjectives.has(FORTRESS_BRIDGE_ID);
    const dismantledCount = this.scrapCars.filter((c) => c.dismantled).length;
    const bridgePlacedCount = this.bridgeSockets.filter((b) => b.placed).length;
    const harborStep = (this.harborCrate1Locked ? 1 : 0) + (this.harborCrate2Locked ? 1 : 0) + (this.completedMissions.has("mission_harbor") && this.practiceMissionId !== "mission_harbor" ? 1 : 0);
    const landfillStep = this.landfillStage >= 6 ? 3 : this.landfillStage >= 4 ? 2 : this.landfillStage >= 2 ? 1 : 0;
    const missions = MISSION_CHAIN_DEFS.map((m) => {
      const done = this.completedMissions.has(m.id);
      const isPractice = this.practiceMissionId === m.id;
      let step = 0;
      let stepLabel = "";
      if (m.id === "mission_scrapyard") {
        step = bridgePlacedCount;
        stepLabel = bridgePlacedCount >= 3 ? "\u6A4B\u6A11\u5DF2\u8CAB\u901A\uFF01\u904E\u6A4B\u9818\u734E" : `\u62C6\u8ECA ${dismantledCount}/3 \xB7 \u6A4B\u677F ${bridgePlacedCount}/3`;
      } else if (m.id === "mission_harbor") {
        step = Math.min(3, harborStep);
        stepLabel = this.harborGateOpen ? "\u9598\u9580\u5DF2\u958B\uFF01\u5207 N \u6975\u642D\u6E21\u8F2A\u904E\u6D77" : `\u78C1\u6027\u8CA8\u6AC3 ${(this.harborCrate1Locked ? 1 : 0) + (this.harborCrate2Locked ? 1 : 0)}/2\uFF08${this.harborPolarity}\u6975\uFF09`;
      } else {
        step = landfillStep;
        stepLabel = this.landfillStage === 0 ? "\u9760\u8FD1\u56DE\u6536\u8ECA\u555F\u52D5\u8B77\u9001" : this.landfillStage === 2 || this.landfillStage === 4 ? `\u6AA2\u67E5\u7AD9\u7DAD\u4FEE\u4E2D (${Math.floor(this.landfillRepairProg)}%)` : this.landfillStage >= 6 ? "\u56DE\u6536\u8ECA\u5DF2\u62B5\u9054\u7E3D\u7AD9\uFF01" : `\u8B77\u9001\u56DE\u6536\u8ECA (\u8010\u4E45 ${Math.round(this.landfillCartHp)}%)`;
      }
      const target = this.getMissionCompassTarget(m.id);
      return {
        id: m.id,
        title: m.title,
        subtitle: m.subtitle,
        districtName: DISTRICTS[m.districtId].name,
        step,
        totalSteps: m.totalSteps,
        stepLabel,
        completed: done,
        practiceMode: isPractice,
        rewardLabel: m.rewardLabel,
        x: target?.x ?? m.startX,
        z: target?.z ?? m.startZ
      };
    });
    const contextualPrompt = this.mode === "open_world" && this.screen === "playing" ? this.computeContextualPrompt() : { visible: false, kind: "none", label: "", subLabel: "" };
    return {
      screen: this.screen,
      mode: this.mode,
      versionBadge: this.mode === "classic" && this.screen !== "title" ? VERSION_BADGE_V2 : VERSION_BADGE_V5,
      score: Math.floor(this.score),
      bestScore: Math.floor(this.bestScore),
      legacyBest: Math.floor(this.legacyBest || 0),
      lives: this.lives,
      maxLives: this.getMaxLives(),
      armor: inventory.length,
      maxArmor: this.getMaxArmor(),
      inventory,
      selectedIndex: clampedIdx,
      nextShotKind: inventory.length > 0 ? inventory[clampedIdx] : null,
      hasDoorShield: inventory.includes("door") || inventory.includes("brake_disc") || inventory.includes("steel_plate"),
      wave: this.wave,
      totalWaves: this.totalWaves,
      enemiesRemaining: this.enemies.length + this.pendingSpawns.length,
      kills: this.kills,
      victory: this.victory,
      tutorialStep: this.tutorialStep,
      magnetActive: this.isMagnetHeld(),
      magnetRadius: Number(this.getEffectiveMagnetRadius().toFixed(2)),
      speedRatio: Number(this.getSpeedMultiplier().toFixed(2)),
      noShake: this.noShake,
      noScrapPrompt: this.noScrapTimer > 0 || this.screen === "playing" && this.tutorialStep === 4 && this.orbitalScraps.length === 0,
      statusToast: this.statusToastTimer > 0 ? this.statusToast : "",
      bossHp: boss ? Math.max(0, Math.ceil(boss.hp)) : 0,
      bossMaxHp: boss ? boss.maxHp : 0,
      bossState: boss ? boss.aiState : "",
      bossName: boss ? boss.bossLabel || "\u88DD\u7532\u58D3\u788E\u6A5F\u9738\u738B" : "",
      looseScrapCounts,
      player: {
        x: Number(this.px.toFixed(2)),
        y: Number((this.py + this.playerJumpY).toFixed(2)),
        z: Number(this.pz.toFixed(2)),
        vx: Number(this.pvx.toFixed(2)),
        vz: Number(this.pvz.toFixed(2)),
        facing: Number(this.pFacing.toFixed(2))
      },
      hasSavedOpenWorld: Boolean(this.savedOpenWorld),
      chunkX: ch.cx,
      chunkZ: ch.cz,
      isFrontier: isFront,
      districtId: distId,
      areaName,
      zoneLabel: isFront ? "\u7A0B\u5E8F\u908A\u5883" : "\u6838\u5FC3\u5340 4\xD74",
      distanceFromWorkshop: distWorkshop,
      inSafeZone,
      mapStats,
      trackedObjectiveId: this.trackedObjectiveId,
      objectives,
      waypoints,
      completedObjectiveCount: this.completedObjectives.size,
      totalObjectiveCount: OBJECTIVE_DEFS.length,
      discoveredWaypointCount: this.discoveredBeacons.size,
      totalWaypointCount: WAYPOINT_DEFS.length,
      visitedFrontierCount: this.visitedFrontierChunks.size,
      discoveredSalvage: Array.from(this.discoveredSalvage),
      totalSalvageTypes: ALL_SCRAP_KINDS.length,
      favouriteSalvage: Array.from(this.favouriteSalvage),
      activeFamilyFilter: this.activeFamilyFilter,
      unlockedRecipes: Array.from(this.unlockedRecipes),
      mainRelaysRepaired,
      fortressBridgeRestored,
      repeatableContract: {
        id: "contract_regional_salvage",
        title: `\u65E5\u5E38\u59D4\u8A17 #${this.repeatableCompleted + 1}\uFF1A\u6536\u96C6\u5340\u57DF\u5EE2\u9435`,
        districtName: areaName,
        progress: this.repeatableProgress,
        target: 4,
        rewardScore: 180,
        completedCount: this.repeatableCompleted
      },
      activeEffectLabel: this.activeEffectTimer > 0 ? this.activeEffectLabel : "",
      paused: this.paused,
      missions,
      trackedMissionId: this.trackedMissionId,
      missionPrizes: Array.from(this.missionPrizes),
      harborPolarity: this.harborPolarity,
      combatPolarity:this.combatPolarity,pulseCooldown:this.pulseCooldown,
      overload:this.overloadTimer,railStation:this.railOrigin()?.id??null,railRide:!!this.railRide,
      magneticStorm:this.isInMagneticStorm(),pierceUpgrade:this.pierceUpgrade,
      pulseUpgrade:this.pulseUpgrade,armorRenewal:this.armorRenewal,
      harborFerryPos: {
        x: Number(this.harborFerryX.toFixed(2)),
        z: Number(this.harborFerryZ.toFixed(2))
      },
      harborCratePos: {
        x: Number(this.harborCrate1X.toFixed(2)),
        z: Number(this.harborCrate1Z.toFixed(2))
      },
      harborCrate2Pos: {
        x: Number(this.harborCrate2X.toFixed(2)),
        z: Number(this.harborCrate2Z.toFixed(2))
      },
      harborGateOpen: this.harborGateOpen,
      scrapyardDismantled: dismantledCount,
      scrapyardBridgePlaced: bridgePlacedCount,
      landfillCartPos: {
        x: Number(this.landfillCartX.toFixed(2)),
        z: Number(this.landfillCartZ.toFixed(2))
      },
      landfillCartHp: Math.round(this.landfillCartHp),
      landfillStage: this.landfillStage,
      contextualPrompt,
      insulated: inventory.includes("rubber_insulator"),
      placedSteelPlatesCount: this.placedPlates.filter((p) => p.kind === "steel_plate").length,
      poweredSocketsCount: this.powerSockets.filter((s) => s.powered).length
    };
  }
  removeEnemyVisuals(e) {
    this.scene.remove(e.mesh);
    if (e.carriedMesh) {
      this.scene.remove(e.carriedMesh);
      e.carriedMesh = void 0;
    }
    this.disposeEnemyTelegraph(e);
  }
  disposeEnemyTelegraph(e) {
    if (!e.telegraph) return;
    this.scene.remove(e.telegraph.group);
    e.telegraph.group.traverse((obj) => {
      if (obj.isMesh) {
        const m = obj;
        m.geometry.dispose();
        if (Array.isArray(m.material)) {
          m.material.forEach((mat) => mat.dispose());
        } else if (m.material) {
          m.material.dispose();
        }
      }
    });
    e.telegraph = void 0;
  }
  clearDynamicEntities() {
    for (const s of this.looseScraps) this.scene.remove(s.mesh);
    this.looseScraps = [];
    for (const o of this.orbitalScraps) this.scene.remove(o.mesh);
    this.orbitalScraps = [];
    this.selectedIndex = 0;
    for (const p of this.projectiles) this.scene.remove(p.mesh);
    this.projectiles = [];
    for (const e of this.enemies) {
      this.removeEnemyVisuals(e);
    }
    this.enemies = [];
    for (const b of this.batteries) this.scene.remove(b.mesh);
    this.batteries = [];
    for (const m of this.enemyMines) this.scene.remove(m.mesh);
    this.enemyMines = [];
    for (const pl of this.placedPlates) this.scene.remove(pl.mesh);
    this.placedPlates = [];
    this.powerSockets = [];
    this.ledgeLootSpawned.clear();
    this.v5MissionGroup.clear();
    this.v5MissionGroup.visible = false;
    this.scrapCars = [];
    this.bridgePieces = [];
    this.bridgeSockets = [];
    this.carryingBridgePieces = 0;
    this.carriedBridgeMesh = void 0;
    this.harborFerryMesh = void 0;
    this.harborCrate1Mesh = void 0;
    this.harborCrate2Mesh = void 0;
    this.harborGateMesh = void 0;
    this.harborConsoleMesh = void 0;
    this.landfillCartMesh = void 0;
    if (this.towCartMesh) {
      this.scene.remove(this.towCartMesh);
      this.towCartMesh = void 0;
    }
    if (this.trappedBotMesh) {
      this.scene.remove(this.trappedBotMesh);
      this.trappedBotMesh = void 0;
    }
    this.pendingSpawns = [];
    this.bossStarsGroup.visible = false;
    this.bossExposedRing.visible = false;
    this.aimReticle.visible = false;
    this.selectedOrbitHalo.visible = false;
    if (this.compassArrow) this.compassArrow.visible = false;
    this.vfx.clearTransient();
  }
  stepSimulation(dt) {
    this.simAccum += dt;
    const fixedDt = 1 / 60;
    let guard = 0;
    while (this.simAccum >= fixedDt && guard < 4) {
      this.fixedUpdate(fixedDt);
      this.simAccum -= fixedDt;
      guard++;
    }
  }
  fixedUpdate(dt) {
    this.elapsed += dt;
    this.vfx.beginFrame();
    if (this.classicArenaGroup.visible) {
      if (this.crusherPress) {
        const cycle = Math.sin(this.elapsed * 2.1);
        this.crusherPress.position.y = 2 + Math.abs(cycle) * 0.65;
      }
      if (this.crusherGearL) this.crusherGearL.rotation.x += dt * 1.4;
      if (this.crusherGearR) this.crusherGearR.rotation.x -= dt * 1.4;
      for (const slat of this.conveyorSlats) {
        slat.position.z += dt * 1.35;
        if (slat.position.z > 4.2) slat.position.z -= 8.4;
      }
      if (this.craneBoom) {
        this.craneBoom.rotation.y = Math.sin(this.elapsed * 0.45) * 0.28;
      }
      if (this.craneMagnet) {
        this.craneMagnet.rotation.z = Math.sin(this.elapsed * 1.6) * 0.08;
      }
    }
    if (this.screen === "title") {
      this.updateOrbitals(dt);
      this.playerMesh.rotation.y = Math.sin(this.elapsed * 0.8) * 0.35;
      this.vfx.updateMagnetAura(this.toRenderX(this.px), this.toRenderZ(this.pz), this.magnetRadius, false, dt);
      this.vfx.update(dt);
      return;
    }
    if (this.screen !== "playing") {
      this.sound.setMagnetHum(false);
      this.vfx.update(dt);
      return;
    }
    if(this.stepRail(dt)){this.sound.setMagnetHum(false);this.vfx.update(dt);return;}
    this.overloadTimer=Math.max(0,this.overloadTimer-dt);
    this.pulseCooldown=Math.max(0,this.pulseCooldown-dt);
    if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    if (this.playerFlashTimer > 0) this.playerFlashTimer = Math.max(0, this.playerFlashTimer - dt);
    if (this.throwAnimTimer > 0) this.throwAnimTimer = Math.max(0, this.throwAnimTimer - dt);
    if (this.fireCooldownTimer > 0) this.fireCooldownTimer = Math.max(0, this.fireCooldownTimer - dt);
    if (this.shakeTimer > 0) this.shakeTimer = Math.max(0, this.shakeTimer - dt);
    if (this.noScrapTimer > 0) this.noScrapTimer = Math.max(0, this.noScrapTimer - dt);
    if (this.emptyCooldown > 0) this.emptyCooldown = Math.max(0, this.emptyCooldown - dt);
    if (this.salvageDepositCooldown > 0) this.salvageDepositCooldown = Math.max(0, this.salvageDepositCooldown - dt);
    if (this.turboTimer > 0) this.turboTimer = Math.max(0, this.turboTimer - dt);
    if (this.jammedTimer > 0) this.jammedTimer = Math.max(0, this.jammedTimer - dt);
    if (this.antennaHealCooldown > 0) this.antennaHealCooldown = Math.max(0, this.antennaHealCooldown - dt);
    const padMagnet = this.isGamepadMagnetHeld();
    const padMagnetPressed = padMagnet && !this.gamepadMagnetWasHeld;
    this.gamepadMagnetWasHeld = padMagnet;
    if (padMagnetPressed && !this.keys.has("Space")) this.togglePolarityAtConsole();
    if (this.electricHazardCooldown > 0) this.electricHazardCooldown = Math.max(0, this.electricHazardCooldown - dt);
    if (this.activeEffectTimer > 0) {
      this.activeEffectTimer = Math.max(0, this.activeEffectTimer - dt);
      if (this.activeEffectTimer === 0) this.activeEffectLabel = "";
    }
    if (this.statusToastTimer > 0) {
      this.statusToastTimer = Math.max(0, this.statusToastTimer - dt);
      if (this.statusToastTimer === 0) this.statusToast = "";
    }
    if (this.playerJumpY > 0 || this.playerJumpVy > 0) {
      this.playerJumpVy -= 28 * dt;
      this.playerJumpY += this.playerJumpVy * dt;
      if (this.playerJumpY <= 0) {
        this.playerJumpY = 0;
        this.playerJumpVy = 0;
        if (this.springLeaping) {
          this.springLeaping = false;
          this.vfx.spawnRing(this.toRenderX(this.px), this.toRenderZ(this.pz), 16751206, 4.2, 0.32);
          for (const e of [...this.enemies]) {
            if (Math.hypot(e.x - this.px, e.z - this.pz) < 4.3) {
              this.damageEnemy(e, Math.round(28 * this.throwDamageMult), e.x - this.px, e.z - this.pz, 10.5, "spring");
            }
          }
        }
      }
    }
    const move = this.getMoveVector();
    const speedMult = this.getSpeedMultiplier() * (this.turboTimer > 0 ? 1.42 : 1);
    const curSpeed = this.basePlayerSpeed * speedMult;
    const prevX = this.px;
    const prevZ = this.pz;
    let convVx = 0;
    let convVz = 0;
    if (this.mode === "open_world" && this.playerJumpY < 0.25) {
      const cv = this.openWorld.getConveyorVelocityAt(this.px, this.pz);
      convVx = cv.vx;
      convVz = cv.vz;
    }
    this.pvx = move.x * curSpeed + convVx;
    this.pvz = move.z * curSpeed + convVz;
    this.px += this.pvx * dt;
    this.pz += this.pvz * dt;
    if (this.mode === "classic") {
      const distFromCenter = Math.hypot(this.px, this.pz);
      const maxR = ARENA_RADIUS - 0.75;
      if (distFromCenter > maxR) {
        const s = maxR / distFromCenter;
        this.px *= s;
        this.pz *= s;
      }
      this.py = 0;
    } else {
      const jumpTotal = this.py + this.playerJumpY;
      const resolved = this.openWorld.resolveCircleObstacles(this.px, this.pz, 0.72, jumpTotal);
      this.px = resolved.x;
      this.pz = resolved.z;
      const onPlacedPlate = this.placedPlates.some(
        (pl) => pl.kind === "steel_plate" && Math.abs(this.px - pl.x) < 1.85 && Math.abs(this.pz - pl.z) < 1.85
      );
      if (this.px >= 62 && this.px <= 88 && this.pz > 109.4 && this.pz < 114.6) {
        const onBridge = this.bridgeSockets.some((b) => b.placed && Math.abs(this.px - b.x) < 2.5);
        if (!onBridge && !onPlacedPlate && this.playerJumpY < 0.45) {
          this.pz = prevZ <= 112 ? 109.35 : 114.65;
          if (this.statusToastTimer <= 0) {
            this.showToast("\u5CFD\u8C37\u88C2\u7E2B\uFF01\u9700\u5B89\u88DD 3 \u584A\u6A4B\u9762\u677F\uFF08\u6216\u7528\u92FC\u677F/\u5F48\u7C27\u8DE8\u8D8A\uFF09", 1.6);
          }
        }
      }
      let onFerry = false;
      if (Math.abs(this.px - this.harborFerryX) < 2.1 && Math.abs(this.pz - this.harborFerryZ) < 2.15) {
        onFerry = true;
      }
      if (this.px > 109.3 && this.px < 115.9 && this.pz > 33.2 && this.pz < 48.8) {
        if (!onFerry && !onPlacedPlate && this.playerJumpY < 0.45) {
          this.px = prevX <= 112.6 ? 109.25 : 115.95;
          if (this.statusToastTimer <= 0) {
            this.showToast("\u78C1\u66B4\u6DF1\u6C34\u5340\uFF01\u5207\u63DB N/S \u6975\u6027\u642D\u4E58\u78C1\u6D6E\u6E21\u8F2A\u904E\u6D77", 1.7);
          }
        }
      }
      if (!this.harborGateOpen && this.px > 115.8 && this.pz > 33.5 && this.pz < 48.5) {
        this.px = 115.75;
        if (this.statusToastTimer <= 0) {
          this.showToast("\u98A8\u66B4\u9598\u9580\u5C01\u9396\u4E2D\uFF01\u5148\u5207\u63DB N/S \u6975\u6027\u9396\u5B9A 2 \u5EA7\u78C1\u6027\u8CA8\u6AC3\uFF01", 1.8);
        }
      }
      let groundY = this.openWorld.getGroundHeightAt(this.px, this.pz, jumpTotal);
      if (onFerry) groundY = Math.max(groundY, 0.34);
      if (onPlacedPlate) groundY = Math.max(groundY, 0.14);
      this.py = groundY;
      this.syncOpenWorldChunks();
    }
    const movedStep = Math.hypot(this.px - prevX, this.pz - prevZ);
    if (this.mode === "classic") {
      if (this.tutorialStep === 1) {
        this.tutMoveDist += movedStep;
        if (this.tutMoveDist >= 1.5) {
          this.sound.play("pickup", 0.6);
          if (this.tutAbsorbed >= 2 || this.orbitalScraps.length >= 2) {
            this.advanceToTutorialStep3();
          } else {
            this.tutorialStep = 2;
          }
        }
      } else if (this.tutorialStep === 2) {
        if (this.tutAbsorbed >= 2 || this.orbitalScraps.length >= 2) {
          this.advanceToTutorialStep3();
        }
      }
    }
    if (Math.hypot(move.x, move.z) > 0.1) {
      const targetAngle = Math.atan2(move.x, move.z);
      this.pFacing = this.lerpAngle(this.pFacing, targetAngle, Math.min(1, dt * 14));
      this.walkCycle += dt * (8 + speedMult * 5);
    }
    this.animatePlayerRig(dt, Math.hypot(move.x, move.z) > 0.1);
    const magnetOn = this.isMagnetHeld();
    const effRadius = this.getEffectiveMagnetRadius();
    this.sound.setMagnetHum(magnetOn);
    this.vfx.updateMagnetAura(this.toRenderX(this.px), this.toRenderZ(this.pz), effRadius, magnetOn, dt);
    const magOriginX = this.px + Math.sin(this.pFacing) * 0.9;
    const magOriginZ = this.pz + Math.cos(this.pFacing) * 0.9;
    const maxArmor = this.getMaxArmor();
    for (let i = this.looseScraps.length - 1; i >= 0; i--) {
      const sc = this.looseScraps[i];
      const groundFloorY = this.mode === "open_world" ? this.openWorld.getGroundHeightAt(sc.x, sc.z, 99) : 0;
      if (sc.spawnDelay > 0) {
        sc.spawnDelay -= dt;
        sc.y = Math.max(groundFloorY, sc.y - 9 * dt);
        sc.mesh.position.set(this.toRenderX(sc.x), sc.y, this.toRenderZ(sc.z));
        continue;
      }
      if (sc.y > groundFloorY || sc.vy > 0) {
        sc.vy -= 22 * dt;
        sc.y += sc.vy * dt;
        if (sc.y < groundFloorY) {
          sc.y = groundFloorY;
          sc.vy = 0;
          sc.vx *= 0.4;
          sc.vz *= 0.4;
        }
      } else {
        sc.y = groundFloorY;
      }
      if (this.mode === "open_world") {
        const scv = this.openWorld.getConveyorVelocityAt(sc.x, sc.z);
        sc.x += (sc.vx + scv.vx * 0.65) * dt;
        sc.z += (sc.vz + scv.vz * 0.65) * dt;
      } else {
        sc.x += sc.vx * dt;
        sc.z += sc.vz * dt;
      }
      sc.vx *= Math.pow(0.06, dt);
      sc.vz *= Math.pow(0.06, dt);
      if (this.mode === "classic") {
        const sr = Math.hypot(sc.x, sc.z);
        if (sr > ARENA_RADIUS - 0.9) {
          sc.x *= (ARENA_RADIUS - 0.9) / sr;
          sc.z *= (ARENA_RADIUS - 0.9) / sr;
        }
      }
      const dx = this.px - sc.x;
      const dz = this.pz - sc.z;
      const dist = Math.hypot(dx, dz);
      const canAbsorbMore = this.orbitalScraps.length < maxArmor;
      if (magnetOn && canAbsorbMore && dist <= effRadius) {
        sc.beingPulled = true;
        const nx = dx / (dist || 1);
        const nz = dz / (dist || 1);
        const pullBoost = this.orbitalScraps.some((o) => o.kind === "pulley" || o.kind === "bearing") ? 1.25 : 1;
        const pullFactor = this.magnetPullSpeed * pullBoost * (1.25 - 0.35 * (dist / Math.max(1, effRadius)));
        sc.x += nx * pullFactor * dt;
        sc.z += nz * pullFactor * dt;
        sc.y = Math.min(groundFloorY + 0.85, sc.y + 4.5 * dt);
        this.vfx.drawMagnetArc(
          this.toRenderX(magOriginX),
          0.95 + this.py + this.playerJumpY,
          this.toRenderZ(magOriginZ),
          this.toRenderX(sc.x),
          sc.y + 0.35,
          this.toRenderZ(sc.z),
          this.elapsed,
          SALVAGE_DEFS[sc.kind].sparkHex
        );
        if (dist < 1.45) {
          this.scene.remove(sc.mesh);
          this.looseScraps.splice(i, 1);
          this.addOrbitalScrap(sc.kind);
          this.sound.play("snap", 0.8);
          this.vfx.spawnSparks(
            this.toRenderX(this.px),
            0.9 + this.py + this.playerJumpY,
            this.toRenderZ(this.pz),
            SALVAGE_DEFS[sc.kind].sparkHex,
            7,
            5
          );
          this.score += 10;
          if(++this.harvestPulseCount>=4){
            this.harvestPulseCount=0;this.overloadTimer=3.5;
            this.vfx.spawnRing(this.toRenderX(this.px),this.toRenderZ(this.pz),0xffe579,3,.38);
            this.activeEffectLabel="⚡ 超載連射";this.activeEffectTimer=3.5;
          }
          if (this.mode === "open_world") {
            this.repeatableProgress++;
            if (this.repeatableProgress >= 4) {
              this.repeatableProgress = 0;
              this.repeatableCompleted++;
              this.score += 180;
              this.showToast(`\u65E5\u5E38\u59D4\u8A17 #${this.repeatableCompleted} \u5B8C\u6210\uFF01+180\u5206`, 2);
              void this.saveOpenWorldNow();
            }
          }
          if (this.mode === "classic" && this.tutorialStep <= 2) {
            this.tutAbsorbed++;
            if (this.tutorialStep === 2 && (this.tutAbsorbed >= 2 || this.orbitalScraps.length >= 2)) {
              this.advanceToTutorialStep3();
            }
          }
          continue;
        }
      } else {
        sc.beingPulled = false;
        if (dist < 0.95 && canAbsorbMore && !magnetOn) {
          sc.x -= dx / (dist || 1) * 2.5 * dt;
          sc.z -= dz / (dist || 1) * 2.5 * dt;
        }
      }
      sc.bobPhase += dt * 2.8;
      sc.mesh.position.set(this.toRenderX(sc.x), sc.y + Math.sin(sc.bobPhase) * 0.06, this.toRenderZ(sc.z));
      sc.mesh.rotation.y += dt * (sc.beingPulled ? 7.5 : 0.7);
    }
    const gpCycle = this.readGamepadCycle();
    if (gpCycle && !this.prevGamepadCycle) {
      this.cycleQueued = true;
    }
    this.prevGamepadCycle = gpCycle;
    if (this.cycleQueued) {
      this.cycleQueued = false;
      this.cycleScrap();
    }
    const gpThrow = this.readGamepadThrow();
    if (gpThrow && !this.prevGamepadThrow) {
      this.throwQueued = true;
    }
    this.prevGamepadThrow = gpThrow;
    if (this.throwQueued) {
      this.throwQueued = false;
      this.fireSelectedScrap();
    }
    this.updateOrbitals(dt);
    this.updateAimReticle();
    this.updateProjectiles(dt);
    this.updateEnemyMines(dt);
    if (this.mode === "classic") {
      if (this.tutorialStep === 4) {
        for (let i = this.pendingSpawns.length - 1; i >= 0; i--) {
          this.pendingSpawns[i].delay -= dt;
          if (this.pendingSpawns[i].delay <= 0) {
            const item = this.pendingSpawns.splice(i, 1)[0];
            this.spawnEnemyAtEdge(item.kind);
          }
        }
        if (this.wave === 3 && this.enemies.some((e) => e.kind === "boss")) {
          this.bossReinforceTimer -= dt;
          if (this.bossReinforceTimer <= 0) {
            this.bossReinforceTimer = 11.5;
            if (this.enemies.length < 4) {
              this.spawnEnemyAtEdge(Math.random() < 0.65 ? "scavenger" : "charger");
            }
          }
        }
        if (this.wave >= 2) {
          this.batterySpawnTimer -= dt;
          if (this.batterySpawnTimer <= 0) {
            this.batterySpawnTimer = 13.5;
            if (this.batteries.length < 2 && this.lives < this.getMaxLives()) {
              const ang = Math.random() * Math.PI * 2;
              const r = 4 + Math.random() * 6;
              this.spawnBattery(Math.cos(ang) * r, Math.sin(ang) * r);
            }
          }
        }
      }
    } else {
      this.updateOpenWorldSimulation(dt);
      this.updateMagneticStorm(dt);
    }
    this.updateEnemies(dt);
    this.updateBatteries(dt);
    this.scrapMaintainTimer -= dt;
    if (this.mode === "classic") {
      if (this.looseScraps.length === 0 || this.scrapMaintainTimer <= 0) {
        this.scrapMaintainTimer = 1;
        this.ensureMinimumLooseScrap(MIN_LOOSE_SCRAP);
      }
      if (this.tutorialStep === 4 && this.enemies.length === 0 && this.pendingSpawns.length === 0) {
        this.onWaveCleared();
      }
    } else if (this.scrapMaintainTimer <= 0) {
      this.scrapMaintainTimer = 1.5;
      let nearCount = 0;
      for (const s of this.looseScraps) {
        if (Math.hypot(s.x - this.px, s.z - this.pz) < 16) nearCount++;
      }
      if (nearCount < 4 && this.looseScraps.length < MAX_OPEN_WORLD_SCRAP) {
        const ch = worldToChunk(this.px, this.pz);
        const key = chunkKey(ch.cx, ch.cz);
        const distId = getDistrictAtChunk(ch.cx, ch.cz);
        for (let k = 0; k < 3; k++) {
          const ang = Math.random() * Math.PI * 2;
          const r = 4.5 + Math.random() * 6.5;
          const kind = pickRegionalScrapKind(distId, Math.random);
          this.spawnLooseScrap(kind, this.px + Math.cos(ang) * r, this.pz + Math.sin(ang) * r, 0, 0, 0, 0.12, key);
        }
      }
    }
    this.vfx.update(dt);
    this.hudEmitAccum += dt;
    if (this.mode === "classic" || this.hudEmitAccum >= 0.08) {
      this.hudEmitAccum = 0;
      this.emitHud();
    }
  }
  syncOpenWorldChunks() {
    if (!this.openWorld) return;
    const ch = worldToChunk(this.px, this.pz);
    if (ch.cx !== this.currentChunkX || ch.cz !== this.currentChunkZ) {
      this.currentChunkX = ch.cx;
      this.currentChunkZ = ch.cz;
      const newArea = getAreaNameAtChunk(ch.cx, ch.cz);
      if (newArea !== this.lastAreaToastName) {
        this.lastAreaToastName = newArea;
        const prefix = isCoreChunk(ch.cx, ch.cz) ? "\u9032\u5165\u5340\u57DF" : "\u9032\u5165\u7A0B\u5E8F\u908A\u5883";
        this.showToast(`${prefix}\uFF1A${newArea}\uFF08\u5340\u584A ${ch.cx}, ${ch.cz}\uFF09`, 2.2);
      }
      if (!isCoreChunk(ch.cx, ch.cz)) {
        const k = chunkKey(ch.cx, ch.cz);
        if (!this.visitedFrontierChunks.has(k)) {
          this.visitedFrontierChunks.add(k);
          void this.saveOpenWorldNow();
        }
      }
    }
    const { loaded, unloadedKeys } = this.openWorld.updateStreaming(
      this.px,
      this.pz,
      this.discoveredBeacons,
      this.completedObjectives
    );
    if (unloadedKeys.length > 0) {
      const unloadedSet = new Set(unloadedKeys);
      for (let i = this.looseScraps.length - 1; i >= 0; i--) {
        const sc = this.looseScraps[i];
        if (sc.chunkKey && unloadedSet.has(sc.chunkKey)) {
          this.scene.remove(sc.mesh);
          this.looseScraps.splice(i, 1);
        }
      }
      for (let i = this.enemies.length - 1; i >= 0; i--) {
        const e = this.enemies[i];
        if (e.chunkKey && unloadedSet.has(e.chunkKey) && !e.objectiveId) {
          this.removeEnemyVisuals(e);
          this.enemies.splice(i, 1);
        }
      }
      for (let i = this.batteries.length - 1; i >= 0; i--) {
        const b = this.batteries[i];
        if (b.chunkKey && unloadedSet.has(b.chunkKey)) {
          this.scene.remove(b.mesh);
          this.batteries.splice(i, 1);
        }
      }
    }
    for (const spec of loaded) {
      this.populateChunkEntities(spec);
    }
  }
  populateChunkEntities(spec) {
    const key = chunkKey(spec.cx, spec.cz);
    const existingScrap = this.looseScraps.filter((s) => s.chunkKey === key).length;
    if (existingScrap < 2) {
      for (const seed of spec.scrapSeeds) {
        if (this.looseScraps.length >= MAX_OPEN_WORLD_SCRAP) break;
        this.spawnLooseScrap(seed.kind, seed.x, seed.z, 0, 0, 0, 0, key);
      }
    }
    for (const ledge of spec.ledges) {
      if (!this.ledgeLootSpawned.has(ledge.id)) {
        this.ledgeLootSpawned.add(ledge.id);
        this.spawnLooseScrap(ledge.lootKind, ledge.x, ledge.z, 0, 0, 0, 0, key);
      }
    }
    if (spec.districtId === "workshop") return;
    if (this.enemies.length >= MAX_OPEN_WORLD_ENEMIES) return;
    const existingInChunk = this.enemies.filter((e) => e.chunkKey === key).length;
    if (existingInChunk > 0) return;
    const rng = makeSeededRng(chunkHash(spec.cx, spec.cz, 555));
    const baseX = spec.cx * CHUNK_SIZE;
    const baseZ = spec.cz * CHUNK_SIZE;
    if (spec.isFrontier) {
      const cd = this.frontierEncounterCooldown.get(key) || 0;
      if (this.elapsed < cd) return;
      const count = 2 + chunkHash(spec.cx, spec.cz, 19) % 2;
      for (let i = 0; i < count; i++) {
        if (this.enemies.length >= MAX_OPEN_WORLD_ENEMIES) break;
        const kind = pickRegionalEnemyKind("frontier", rng);
        const ex = baseX + 10 + rng() * 10;
        const ez = baseZ + 10 + rng() * 10;
        if (Math.hypot(ex - this.px, ez - this.pz) < 6.5) continue;
        this.spawnEnemy(kind, ex, ez, { chunkKey: key });
      }
    } else if (!spec.objectives.some((o) => !o.nonCombat)) {
      const count = spec.districtId === "fortress" ? 2 : 1;
      for (let i = 0; i < count; i++) {
        if (this.enemies.length >= MAX_OPEN_WORLD_ENEMIES) break;
        const patrolKind = pickRegionalEnemyKind(spec.districtId, rng);
        const ex = baseX + 15 + (rng() - 0.5) * 9;
        const ez = baseZ + 15 + (rng() - 0.5) * 9;
        if (Math.hypot(ex - this.px, ez - this.pz) > 8) {
          this.spawnEnemy(patrolKind, ex, ez, { chunkKey: key });
        }
      }
    }
  }
  ensureTowCartVisual() {
    if (this.towCartMesh || this.completedObjectives.has("obj_v4_tow_cart")) return;
    const g = new THREE6.Group();
    const body = new THREE6.Mesh(
      new THREE6.BoxGeometry(1.7, 0.9, 1.2),
      new THREE6.MeshStandardMaterial({ color: 15906565, roughness: 0.4, metalness: 0.25 })
    );
    body.position.y = 0.65;
    body.castShadow = true;
    g.add(body);
    const wheelGeo = new THREE6.CylinderGeometry(0.28, 0.28, 0.22, 12);
    wheelGeo.rotateX(Math.PI / 2);
    const wMat = new THREE6.MeshStandardMaterial({ color: 4859205, roughness: 0.6 });
    for (const wx of [-0.6, 0.6]) {
      for (const wz of [-0.62, 0.62]) {
        const w = new THREE6.Mesh(wheelGeo, wMat);
        w.position.set(wx, 0.28, wz);
        g.add(w);
      }
    }
    this.scene.add(g);
    this.towCartMesh = g;
  }
  ensureTrappedBotVisual(ox, oz) {
    if (this.trappedBotMesh || this.completedObjectives.has("obj_v4_free_bot")) return;
    const g = new THREE6.Group();
    const bot = new THREE6.Mesh(
      new THREE6.SphereGeometry(0.55, 14, 12),
      new THREE6.MeshStandardMaterial({ color: 2067084, emissive: 802111, roughness: 0.35 })
    );
    bot.position.y = 0.7;
    g.add(bot);
    const clampMat = new THREE6.MeshStandardMaterial({ color: 14241370, roughness: 0.45 });
    for (let i = 0; i < 3; i++) {
      const a = i / 3 * Math.PI * 2;
      const clamp = new THREE6.Mesh(new THREE6.BoxGeometry(0.28, 0.65, 0.28), clampMat);
      clamp.position.set(Math.cos(a) * 0.8, 0.45, Math.sin(a) * 0.8);
      g.add(clamp);
    }
    g.position.set(this.toRenderX(ox), 0, this.toRenderZ(oz));
    this.scene.add(g);
    this.trappedBotMesh = g;
  }
  advancePuzzleByShot(px, pz, kind) {
    if (this.mode !== "open_world") return;
    const isConductive = kind === "copper_spool" || kind === "battery_cell" || kind === "storm_coil" || kind === "antenna_mast";
    for (const obj of OBJECTIVE_DEFS) {
      if (this.completedObjectives.has(obj.id)) continue;
      const ox = obj.cx * CHUNK_SIZE + obj.localX;
      const oz = obj.cz * CHUNK_SIZE + obj.localZ;
      if (Math.hypot(px - ox, pz - oz) > 6) continue;
      if ((obj.type === "relay_repair" || obj.type === "cable_bridge") && isConductive) {
        const next = (this.objectiveProgress.get(obj.id) || 0) + 1;
        this.objectiveProgress.set(obj.id, next);
        this.sound.play("pickup", 0.85);
        this.vfx.spawnRing(this.toRenderX(ox), this.toRenderZ(oz), 15906565, 3.8, 0.4);
        this.showToast(`${obj.title}\uFF1A\u5C0E\u96FB\u5145\u80FD (${next}/${obj.target})`, 1.6);
        if (next >= obj.target) this.completeOpenWorldObjective(obj);
      } else if (obj.type === "polarity_gate" || obj.type === "free_bot") {
        const next = (this.objectiveProgress.get(obj.id) || 0) + 1;
        this.objectiveProgress.set(obj.id, next);
        this.sound.play("snap", 0.85);
        this.vfx.spawnSparks(this.toRenderX(ox), 1, this.toRenderZ(oz), 3727288, 12, 7);
        this.showToast(`${obj.title}\uFF1A\u6A5F\u95DC\u555F\u52D5 (${next}/${obj.target})`, 1.5);
        if (next >= obj.target) this.completeOpenWorldObjective(obj);
      }
    }
  }
  isInMagneticStorm() {
    return this.mode==="open_world"&&Math.hypot(this.px-SCRAP_STORM.x,this.pz-SCRAP_STORM.z)<SCRAP_STORM.r;
  }
  updateMagneticStorm(dt) {
    this.stormEncounterTimer=Math.max(0,this.stormEncounterTimer-dt);
    const inside=this.isInMagneticStorm();
    if(inside&&!this.stormWasInside)this.showToast("⚠ 高危磁暴區 · 稀有廢鐵掉率提升");
    this.stormWasInside=inside;
    const s=SCRAP_STORM;
    if(Math.hypot(this.px-s.x,this.pz-s.z)<20&&Math.floor(this.elapsed*2)!==Math.floor((this.elapsed-dt)*2))
      this.vfx.spawnRing(this.toRenderX(s.x),this.toRenderZ(s.z),0xc18bfc,s.r,.55);
    if(!inside||this.stormEncounterTimer>0||this.enemies.some(e=>e.stormElite)||this.enemies.length>MAX_OPEN_WORLD_ENEMIES-2)return;
    this.stormEncounterTimer=32;
    const spawn=(kind,x,z)=>{
      const at=this.openWorld.resolveCircleObstacles(x,z,1);
      this.spawnEnemy(kind,at.x,at.z,{chunkKey:"0,0",hpOverride:kind==="orbit_shield"?92:76,stormElite:true});
    };
    spawn("orbit_shield",s.x+3,s.z);
    spawn("coil_bot",s.x-3,s.z);
  }
  updateOpenWorldSimulation(dt) {
    this.openWorld.updateEnvironment(
      dt,
      this.elapsed,
      this.discoveredBeacons,
      this.completedObjectives,
      (pulseX, pulseZ, radius) => {
        this.vfx.spawnRing(this.toRenderX(pulseX), this.toRenderZ(pulseZ), 4581631, radius * 1.1, 0.45);
        for (const sc of this.looseScraps) {
          const dx = sc.x - pulseX;
          const dz = sc.z - pulseZ;
          const d = Math.hypot(dx, dz);
          if (d < radius && d > 0.1) {
            sc.vx += dx / d * 8.5;
            sc.vz += dz / d * 8.5;
            sc.vy = 3.2;
          }
        }
        const pd = Math.hypot(this.px - pulseX, this.pz - pulseZ);
        if (pd < radius - 0.35 && this.playerJumpY < 0.6) {
          this.sound.play("boss_slam", 0.45, 0.25);
          this.onPlayerHit(pulseX, pulseZ, false);
        }
      }
    );
    const distShop = Math.hypot(this.px - WORKSHOP_CENTER_X, this.pz - WORKSHOP_CENTER_Z);
    if (distShop < 9 && this.lives < this.getMaxLives()) {
      this.lives = this.getMaxLives();
      this.sound.play("pickup", 0.75);
      this.vfx.spawnRing(this.toRenderX(this.px), this.toRenderZ(this.pz), 3727288, 2.8, 0.38);
      this.showToast("\u4FEE\u7406\u5DE5\u574A\u5B89\u5168\u5340\uFF1A\u8010\u4E45\u5DF2\u5B8C\u5168\u4FEE\u5FA9\uFF01", 1.8);
    }
    for (const wp of WAYPOINT_DEFS) {
      const wx = wp.cx * CHUNK_SIZE + wp.localX;
      const wz = wp.cz * CHUNK_SIZE + wp.localZ;
      if (Math.hypot(this.px - wx, this.pz - wz) < 4.6) {
        if (!this.discoveredBeacons.has(wp.id)) {
          this.discoveredBeacons.add(wp.id);
          this.lives = this.getMaxLives();
          this.safePos = { x: wx, z: wz, beaconId: wp.id };
          this.sound.play("wave_clear", 0.8);
          this.vfx.spawnRing(this.toRenderX(wx), this.toRenderZ(wz), 3727288, 4.5, 0.5);
          this.showToast(`\u767C\u73FE\u4FE1\u6A19\uFF1A${wp.name}\uFF01\u5DF2\u4FEE\u5FA9\u4E26\u81EA\u52D5\u5B58\u6A94`, 2.6);
          void this.saveOpenWorldNow();
        } else if (this.safePos.beaconId !== wp.id) {
          this.safePos = { x: wx, z: wz, beaconId: wp.id };
          if (this.lives < this.getMaxLives()) {
            this.lives = this.getMaxLives();
            this.sound.play("pickup", 0.75);
            this.vfx.spawnRing(this.toRenderX(wx), this.toRenderZ(wz), 3727288, 3.2, 0.4);
            this.showToast(`\u4FE1\u6A19\u4FEE\u5FA9\uFF1A${wp.name}\uFF08\u8010\u4E45\u5168\u6EFF\uFF09`, 1.8);
          }
          void this.saveOpenWorldNow();
        }
      }
    }
    const magnetOn = this.isMagnetHeld();
    const hasConductive = this.orbitalScraps.some(
      (o) => o.kind === "copper_spool" || o.kind === "battery_cell" || o.kind === "antenna_mast" || o.kind === "storm_coil"
    );
    const hasHeavy = this.orbitalScraps.some((o) => SALVAGE_DEFS[o.kind].weight >= 4);
    const hasLight = this.orbitalScraps.some((o) => SALVAGE_DEFS[o.kind].weight <= 2);
    const hasTowBoost = this.orbitalScraps.some((o) => o.kind === "tractor_hub" || o.kind === "ballast_plate" || o.kind === "pulley");
    for (const obj of OBJECTIVE_DEFS) {
      if (this.completedObjectives.has(obj.id)) continue;
      const ox = obj.cx * CHUNK_SIZE + obj.localX;
      const oz = obj.cz * CHUNK_SIZE + obj.localZ;
      const dist = Math.hypot(this.px - ox, this.pz - oz);
      const key = chunkKey(obj.cx, obj.cz);
      if (obj.type === "salvage_deposit" || obj.type === "assemble_radio") {
        if (dist < 4.5 && this.orbitalScraps.length > 0 && this.salvageDepositCooldown <= 0) {
          this.salvageDepositCooldown = 0.42;
          const deposited = this.orbitalScraps.pop();
          this.scene.remove(deposited.mesh);
          this.selectedIndex = Math.max(0, Math.min(this.selectedIndex, Math.max(0, this.orbitalScraps.length - 1)));
          const nextProg = (this.objectiveProgress.get(obj.id) || 0) + 1;
          this.objectiveProgress.set(obj.id, nextProg);
          this.sound.play("pickup", 0.85);
          this.vfx.spawnSparks(this.toRenderX(ox), 1, this.toRenderZ(oz), 15906565, 10, 6);
          const actionTxt = obj.type === "assemble_radio" ? "\u7D44\u88DD\u96F6\u4EF6" : "\u56DE\u7E73\u5EE2\u9435";
          this.showToast(`${obj.title}\uFF1A${actionTxt} (${nextProg} / ${obj.target})`, 1.5);
          if (nextProg >= obj.target) {
            this.completeOpenWorldObjective(obj);
          }
        }
      } else if (obj.type === "relay_repair" || obj.type === "cable_bridge" || obj.type === "polarity_gate" || obj.type === "scan_landmarks" || obj.type === "free_bot") {
        if (obj.type === "free_bot" && dist < 24) {
          this.ensureTrappedBotVisual(ox, oz);
        }
        if (dist < 5.4 && magnetOn) {
          const rate = hasConductive ? 1.55 : 0.95;
          this.puzzleHoldAccum += dt * rate;
          this.vfx.drawMagnetArc(
            this.toRenderX(this.px),
            0.95 + this.py,
            this.toRenderZ(this.pz),
            this.toRenderX(ox),
            1.2,
            this.toRenderZ(oz),
            this.elapsed,
            15906565
          );
          if (this.puzzleHoldAccum >= 0.85) {
            this.puzzleHoldAccum = 0;
            const nextProg = (this.objectiveProgress.get(obj.id) || 0) + 1;
            this.objectiveProgress.set(obj.id, nextProg);
            this.sound.play("pickup", 0.85);
            this.vfx.spawnRing(this.toRenderX(ox), this.toRenderZ(oz), 3727288, 3.6, 0.38);
            this.showToast(`${obj.title}\uFF1A\u9032\u5EA6 ${nextProg} / ${obj.target}`, 1.5);
            if (nextProg >= obj.target) {
              if (obj.type === "free_bot" && this.trappedBotMesh) {
                this.scene.remove(this.trappedBotMesh);
                this.trappedBotMesh = void 0;
              }
              this.completeOpenWorldObjective(obj);
            }
          }
        }
      } else if (obj.type === "tow_cart") {
        if (dist < 28) this.ensureTowCartVisual();
        if (this.towCartMesh) {
          const cd = Math.hypot(this.px - this.towCartX, this.pz - this.towCartZ);
          if (magnetOn && cd < 6.8) {
            const towSpeed = hasTowBoost ? 6.5 : 3.6;
            const dirX = ox + 10 - this.towCartX;
            const dirZ = oz - this.towCartZ;
            const dLen = Math.hypot(dirX, dirZ) || 1;
            this.towCartX += dirX / dLen * towSpeed * dt;
            this.towCartZ += dirZ / dLen * towSpeed * dt;
            this.vfx.drawMagnetArc(
              this.toRenderX(this.px),
              0.95 + this.py,
              this.toRenderZ(this.pz),
              this.toRenderX(this.towCartX),
              0.7,
              this.toRenderZ(this.towCartZ),
              this.elapsed,
              15906565
            );
            const moved = Math.max(0, Math.min(10, this.towCartX - ox));
            this.objectiveProgress.set(obj.id, Number(moved.toFixed(1)));
            if (moved >= 9.4) {
              this.scene.remove(this.towCartMesh);
              this.towCartMesh = void 0;
              this.completeOpenWorldObjective(obj);
            }
          }
          if (this.towCartMesh) {
            this.towCartMesh.position.set(this.toRenderX(this.towCartX), 0, this.toRenderZ(this.towCartZ));
          }
        }
      } else if (obj.type === "weight_sort") {
        const distLight = Math.hypot(this.px - (ox - 2.1), this.pz - oz);
        const distHeavy = Math.hypot(this.px - (ox + 2.1), this.pz - oz);
        if (!this.weightLightDone && distLight < 2.3 && hasLight) {
          this.weightLightDone = true;
          const prog = (this.weightLightDone ? 1 : 0) + (this.weightHeavyDone ? 1 : 0);
          this.objectiveProgress.set(obj.id, prog);
          this.sound.play("pickup", 0.85);
          this.vfx.spawnRing(this.toRenderX(ox - 2.1), this.toRenderZ(oz), 2067084, 3, 0.4);
          this.showToast("\u9752\u8272\u8F15\u91CF\u79E4\u53F0\u5DF2\u555F\u52D5\uFF01(1/2)", 1.8);
          if (prog >= 2) this.completeOpenWorldObjective(obj);
        }
        if (!this.weightHeavyDone && distHeavy < 2.3 && hasHeavy) {
          this.weightHeavyDone = true;
          const prog = (this.weightLightDone ? 1 : 0) + (this.weightHeavyDone ? 1 : 0);
          this.objectiveProgress.set(obj.id, prog);
          this.sound.play("pickup", 0.85);
          this.vfx.spawnRing(this.toRenderX(ox + 2.1), this.toRenderZ(oz), 15906565, 3, 0.4);
          this.showToast("\u9EC3\u8272\u91CD\u578B\u79E4\u53F0\u5DF2\u555F\u52D5\uFF01(2/2)", 1.8);
          if (prog >= 2) this.completeOpenWorldObjective(obj);
        }
      } else if (obj.type === "battery_courier") {
        if (!this.courierActive && dist < 4) {
          this.courierActive = true;
          this.trackedObjectiveId = obj.id;
          this.sound.play("pickup", 0.85);
          this.showToast("\u5DF2\u9818\u53D6\u5145\u96FB\u5305\u88F9\uFF01\u8ACB\u9001\u5F80\u8F38\u9001\u5E36\u6A1E\u7D10\u7AD9 (0, 2)\uFF01", 2.6);
        } else if (this.courierActive) {
          const destX = 0 * CHUNK_SIZE + 15;
          const destZ = 2 * CHUNK_SIZE + 15;
          if (Math.hypot(this.px - destX, this.pz - destZ) < 5) {
            this.courierActive = false;
            this.completeOpenWorldObjective(obj);
          }
        }
      } else if (obj.type === "timed_platforms") {
        if (!this.timedPlatformActive && dist < 3.2) {
          this.timedPlatformActive = true;
          this.timedPlatformTimer = 25;
          this.objectiveProgress.set(obj.id, 1);
          this.sound.play("pickup", 0.85);
          this.showToast("\u9650\u6642\u5F48\u8DF3\u958B\u59CB\uFF0125\u79D2\u5167\u8E29\u904E 4 \u500B\u6AA2\u67E5\u9EDE\uFF01(1/4)", 2);
        } else if (this.timedPlatformActive) {
          this.timedPlatformTimer -= dt;
          const curStep = Math.floor(this.objectiveProgress.get(obj.id) || 1);
          const nextPadX = ox + curStep * 3.8;
          const nextPadZ = oz - (curStep % 2 === 0 ? 0 : 3.4);
          if (Math.hypot(this.px - nextPadX, this.pz - nextPadZ) < 3) {
            const nextStep = curStep + 1;
            this.objectiveProgress.set(obj.id, nextStep);
            this.sound.play("pickup", 0.85);
            this.vfx.spawnRing(this.toRenderX(nextPadX), this.toRenderZ(nextPadZ), 15906565, 3, 0.35);
            this.showToast(`\u6AA2\u67E5\u9EDE\u9054\u6210 (${nextStep}/4)\uFF01\u5269\u9918 ${Math.ceil(this.timedPlatformTimer)} \u79D2`, 1.4);
            if (nextStep >= 4) {
              this.timedPlatformActive = false;
              this.completeOpenWorldObjective(obj);
            }
          } else if (this.timedPlatformTimer <= 0) {
            this.timedPlatformActive = false;
            this.objectiveProgress.set(obj.id, 0);
            this.showToast("\u9650\u6642\u8DEF\u7DDA\u8D85\u6642\uFF0C\u53EF\u91CD\u65B0\u8E0F\u4E0A\u8D77\u9EDE\u6311\u6230\uFF01", 1.8);
          }
        }
      } else if (obj.type === "clear_waves") {
        if (dist < 13.5 && !this.objectiveSpawned.has(obj.id)) {
          this.objectiveSpawned.add(obj.id);
          this.trackedObjectiveId = obj.id;
          this.showToast(`\u958B\u59CB\u4EFB\u52D9\uFF1A${obj.title}\uFF01\u64CA\u9000 ${obj.target} \u53F0\u6575\u6A5F\uFF01`, 2.4);
          const rng = makeSeededRng(chunkHash(obj.cx, obj.cz, 77));
          for (let i = 0; i < obj.target; i++) {
            const ang = i / obj.target * Math.PI * 2;
            const r = 6.5 + i % 2 * 3;
            const kind = pickRegionalEnemyKind(obj.districtId, rng);
            this.spawnEnemy(kind, ox + Math.cos(ang) * r, oz + Math.sin(ang) * r, {
              chunkKey: key,
              objectiveId: obj.id
            });
          }
        }
      } else if (obj.type === "relay_defense") {
        if (dist < 5.5 && this.relayActiveId !== obj.id) {
          this.relayActiveId = obj.id;
          this.relaySpawnTimer = 1;
          this.trackedObjectiveId = obj.id;
          this.sound.play("boss_warn", 0.65);
          this.showToast(`\u555F\u52D5\u9632\u79A6\uFF1A${obj.title}\uFF01\u5B88\u5728\u4E2D\u7E7C\u5854\u9644\u8FD1 ${obj.target} \u79D2\uFF01`, 2.4);
        }
        if (this.relayActiveId === obj.id) {
          if (dist < 11.5) {
            const nextProg = (this.objectiveProgress.get(obj.id) || 0) + dt;
            this.objectiveProgress.set(obj.id, nextProg);
            this.relaySpawnTimer -= dt;
            if (this.relaySpawnTimer <= 0) {
              this.relaySpawnTimer = 5.2;
              if (this.enemies.length < MAX_OPEN_WORLD_ENEMIES) {
                const ang = Math.random() * Math.PI * 2;
                const kind = pickRegionalEnemyKind(obj.districtId, Math.random);
                this.spawnEnemy(kind, ox + Math.cos(ang) * 10.5, oz + Math.sin(ang) * 10.5, {
                  chunkKey: key,
                  objectiveId: obj.id
                });
              }
            }
            if (nextProg >= obj.target) {
              this.relayActiveId = null;
              this.completeOpenWorldObjective(obj);
            }
          }
        }
      } else if (obj.type === "miniboss") {
        if (dist < 13.5 && !this.objectiveSpawned.has(obj.id)) {
          this.objectiveSpawned.add(obj.id);
          this.trackedObjectiveId = obj.id;
          this.sound.play("boss_warn", 0.8);
          this.showToast(`\u906D\u9047\u83C1\u82F1\uFF1A${obj.title}\uFF01`, 2.4);
          const miniKind = obj.districtId === "pier" ? "crane_guard" : "rammer";
          this.spawnEnemy(miniKind, ox, oz - 4, {
            chunkKey: key,
            objectiveId: obj.id,
            hpOverride: 210,
            scaleOverride: 1.45,
            bossLabel: obj.title
          });
          this.spawnEnemy("repair_drone", ox - 5, oz + 2, { chunkKey: key });
        }
      } else if (obj.type === "boss") {
        if (dist < 14 && !this.objectiveSpawned.has(obj.id)) {
          this.objectiveSpawned.add(obj.id);
          this.trackedObjectiveId = obj.id;
          this.sound.play("boss_warn", 0.95);
          this.showToast("\u58D3\u788E\u6A5F\u8981\u585E\u9996\u9818\u73FE\u8EAB\uFF01\u6E96\u5099\u518D\u6230\uFF01", 2.8);
          this.spawnEnemy("boss", ox, oz - 5.5, {
            chunkKey: key,
            objectiveId: obj.id,
            hpOverride: 460,
            bossLabel: "\u88DD\u7532\u58D3\u788E\u6A5F\u9738\u738B\u30FB\u8981\u585E\u578B"
          });
        }
      }
    }
    this.updateV5MissionsAndTools(dt);
    if (this.compassArrow) {
      let tx = null;
      let tz = null;
      if (this.courierActive) {
        tx = 0 * CHUNK_SIZE + 15;
        tz = 2 * CHUNK_SIZE + 15;
      } else if (this.trackedMissionId) {
        const mTarget = this.getMissionCompassTarget(this.trackedMissionId);
        if (mTarget) {
          tx = mTarget.x;
          tz = mTarget.z;
        }
      }
      if (tx === null || tz === null) {
        const tracked = this.trackedObjectiveId ? OBJECTIVE_DEFS.find((o) => o.id === this.trackedObjectiveId && !this.completedObjectives.has(o.id)) : null;
        if (tracked) {
          tx = tracked.cx * CHUNK_SIZE + tracked.localX;
          tz = tracked.cz * CHUNK_SIZE + tracked.localZ;
        }
      }
      if (tx !== null && tz !== null) {
        const dx = tx - this.px;
        const dz = tz - this.pz;
        const dist = Math.hypot(dx, dz);
        if (dist > 3.5) {
          const ang = Math.atan2(dx, dz);
          this.compassArrow.visible = true;
          this.compassArrow.position.set(
            this.toRenderX(this.px) + Math.sin(ang) * 2.5,
            0.22 + this.py + this.playerJumpY,
            this.toRenderZ(this.pz) + Math.cos(ang) * 2.5
          );
          this.compassArrow.rotation.y = ang;
        } else {
          this.compassArrow.visible = false;
        }
      } else {
        this.compassArrow.visible = false;
      }
    }
  }
  buildV5WorldEntities() {
    this.v5MissionGroup.clear();
    this.powerSockets = [];
    this.scrapCars = [];
    this.bridgePieces = [];
    this.bridgeSockets = [];
    this.carryingBridgePieces = 0;
    const tex = this.assets.textures;
    const metalDark = new THREE6.MeshStandardMaterial({
      color: 4140359,
      roughness: 0.45,
      metalness: 0.3,
      normalMap: tex.metalNormal,
      roughnessMap: tex.metalRoughness
    });
    const mustardMat = new THREE6.MeshStandardMaterial({
      color: 15906565,
      roughness: 0.38,
      metalness: 0.2,
      normalMap: tex.metalNormal
    });
    const tealMat = new THREE6.MeshStandardMaterial({
      color: 2067084,
      roughness: 0.38,
      metalness: 0.2,
      normalMap: tex.metalNormal
    });
    const coralMat = new THREE6.MeshStandardMaterial({
      color: 14241370,
      roughness: 0.38,
      metalness: 0.2,
      normalMap: tex.metalNormal
    });
    for (const sDef of POWER_SOCKETS) {
      const g = new THREE6.Group();
      const base = new THREE6.Mesh(new THREE6.CylinderGeometry(0.75, 0.9, 0.85, 10), metalDark);
      base.position.y = 0.42;
      base.castShadow = true;
      g.add(base);
      const collar = new THREE6.Mesh(new THREE6.TorusGeometry(0.55, 0.1, 8, 16), mustardMat);
      collar.rotation.x = Math.PI / 2;
      collar.position.y = 0.86;
      g.add(collar);
      const coreMat = new THREE6.MeshStandardMaterial({
        color: 4543078,
        emissive: 0,
        emissiveIntensity: 0.2,
        roughness: 0.3
      });
      const coreMesh = new THREE6.Mesh(new THREE6.CylinderGeometry(0.32, 0.32, 0.65, 12), coreMat);
      coreMesh.position.y = 1.05;
      g.add(coreMesh);
      g.position.set(sDef.x, 0, sDef.z);
      this.v5MissionGroup.add(g);
      this.powerSockets.push({
        id: sDef.id,
        x: sDef.x,
        z: sDef.z,
        label: sDef.label,
        effect: sDef.effect,
        powered: false,
        mesh: g,
        coreMesh
      });
    }
    const carCoords = [
      [66.5, 98.5],
      [75, 96.5],
      [83.5, 98.5]
    ];
    carCoords.forEach(([cx, cz], idx) => {
      const g = new THREE6.Group();
      const chassis = new THREE6.Mesh(new THREE6.BoxGeometry(2.6, 0.9, 1.5), coralMat);
      chassis.position.y = 0.62;
      chassis.castShadow = true;
      g.add(chassis);
      const roof = new THREE6.Mesh(new THREE6.BoxGeometry(1.5, 0.65, 1.3), metalDark);
      roof.position.y = 1.35;
      roof.castShadow = true;
      g.add(roof);
      const girder = new THREE6.Mesh(new THREE6.BoxGeometry(2.2, 0.22, 0.85), mustardMat);
      girder.name = "CarGirder";
      girder.position.y = 1.8;
      g.add(girder);
      for (const wx of [-0.9, 0.9]) {
        for (const wz of [-0.82, 0.82]) {
          const wheel = new THREE6.Mesh(new THREE6.CylinderGeometry(0.32, 0.32, 0.2, 10), metalDark);
          wheel.rotation.x = Math.PI / 2;
          wheel.position.set(wx, 0.32, wz);
          g.add(wheel);
        }
      }
      g.position.set(cx, 0, cz);
      this.v5MissionGroup.add(g);
      this.scrapCars.push({ id: idx + 1, x: cx, z: cz, hp: 2, dismantled: false, mesh: g });
    });
    for (const bx of [70, 75, 80]) {
      const deck = new THREE6.Group();
      const plank = new THREE6.Mesh(new THREE6.BoxGeometry(4.7, 0.32, 5.5), mustardMat);
      plank.position.y = 0.08;
      plank.receiveShadow = true;
      deck.add(plank);
      const railL = new THREE6.Mesh(new THREE6.BoxGeometry(0.24, 0.45, 5.5), tealMat);
      railL.position.set(-2.2, 0.3, 0);
      deck.add(railL);
      const railR = new THREE6.Mesh(new THREE6.BoxGeometry(0.24, 0.45, 5.5), tealMat);
      railR.position.set(2.2, 0.3, 0);
      deck.add(railR);
      deck.position.set(bx, 0, 112);
      deck.visible = false;
      this.v5MissionGroup.add(deck);
      this.bridgeSockets.push({ x: bx, z: 112, placed: false, deckMesh: deck });
    }
    if (!this.carriedBridgeMesh) {
      this.carriedBridgeMesh = new THREE6.Mesh(
        new THREE6.BoxGeometry(1.5, 0.2, 0.7),
        new THREE6.MeshStandardMaterial({ color: 15906565, emissive: 7032064, emissiveIntensity: 0.45 })
      );
      this.carriedBridgeMesh.visible = false;
      this.scene.add(this.carriedBridgeMesh);
    }
    const consoleG = new THREE6.Group();
    const ped = new THREE6.Mesh(new THREE6.BoxGeometry(1.4, 1.3, 1), metalDark);
    ped.position.y = 0.65;
    ped.castShadow = true;
    consoleG.add(ped);
    const bulbMat = new THREE6.MeshStandardMaterial({
      color: 3454392,
      emissive: 3454392,
      emissiveIntensity: 0.9,
      roughness: 0.25
    });
    const bulb = new THREE6.Mesh(new THREE6.SphereGeometry(0.42, 14, 12), bulbMat);
    bulb.name = "PolarityBulb";
    bulb.position.y = 1.65;
    consoleG.add(bulb);
    consoleG.position.set(106.5, 0, 41);
    this.v5MissionGroup.add(consoleG);
    this.harborConsoleMesh = consoleG;
    const ferryG = new THREE6.Group();
    const hull = new THREE6.Mesh(new THREE6.BoxGeometry(4, 0.42, 4.2), tealMat);
    hull.position.y = 0.22;
    hull.castShadow = true;
    hull.receiveShadow = true;
    ferryG.add(hull);
    const trim = new THREE6.Mesh(new THREE6.BoxGeometry(4.2, 0.14, 4.4), mustardMat);
    trim.position.y = 0.42;
    ferryG.add(trim);
    const coilF = new THREE6.Mesh(
      new THREE6.CylinderGeometry(0.32, 0.32, 0.6, 10),
      new THREE6.MeshStandardMaterial({ color: 14241370, emissive: 6035486, emissiveIntensity: 0.5 })
    );
    coilF.position.set(0, 0.68, -1.65);
    ferryG.add(coilF);
    const routeArrow = new THREE6.ArrowHelper(new THREE6.Vector3(-1, 0, 0), new THREE6.Vector3(0, 0.59, 0), 1.55, 0xffec8b, 0.64, 0.58);
    routeArrow.name = "FerryRouteArrow";
    routeArrow.line.material.depthWrite = false;
    ferryG.add(routeArrow);
    ferryG.position.set(this.harborFerryX, 0, this.harborFerryZ);
    this.v5MissionGroup.add(ferryG);
    this.harborFerryMesh = ferryG;
    this.harborArrowEast = undefined;
    const c1G = new THREE6.Group();
    const c1Box = new THREE6.Mesh(new THREE6.BoxGeometry(1.5, 1.3, 1.5), coralMat);
    c1Box.position.y = 0.65;
    c1Box.castShadow = true;
    c1G.add(c1Box);
    const c1Band = new THREE6.Mesh(new THREE6.BoxGeometry(1.56, 0.24, 1.56), mustardMat);
    c1Band.position.y = 0.9;
    c1G.add(c1Band);
    c1G.position.set(this.harborCrate1X, 0, this.harborCrate1Z);
    this.v5MissionGroup.add(c1G);
    this.harborCrate1Mesh = c1G;
    const c2G = new THREE6.Group();
    const c2Box = new THREE6.Mesh(new THREE6.BoxGeometry(1.5, 1.3, 1.5), tealMat);
    c2Box.position.y = 0.65;
    c2Box.castShadow = true;
    c2G.add(c2Box);
    const c2Band = new THREE6.Mesh(new THREE6.BoxGeometry(1.56, 0.24, 1.56), mustardMat);
    c2Band.position.y = 0.9;
    c2G.add(c2Band);
    c2G.position.set(this.harborCrate2X, 0, this.harborCrate2Z);
    this.v5MissionGroup.add(c2G);
    this.harborCrate2Mesh = c2G;
    const gateG = new THREE6.Group();
    const postL = new THREE6.Mesh(new THREE6.BoxGeometry(0.65, 3.6, 0.65), metalDark);
    postL.position.set(0, 1.8, -5.5);
    gateG.add(postL);
    const postR = new THREE6.Mesh(new THREE6.BoxGeometry(0.65, 3.6, 0.65), metalDark);
    postR.position.set(0, 1.8, 5.5);
    gateG.add(postR);
    const barrier = new THREE6.Mesh(
      new THREE6.BoxGeometry(0.45, 2.5, 10.6),
      new THREE6.MeshStandardMaterial({ color: 14241370, emissive: 7017504, emissiveIntensity: 0.45 })
    );
    barrier.name = "GateBarrier";
    barrier.position.set(0, 1.35, 0);
    gateG.add(barrier);
    gateG.position.set(116.2, 0, 41);
    this.v5MissionGroup.add(gateG);
    this.harborGateMesh = gateG;
    const cartG = new THREE6.Group();
    const cartBody = new THREE6.Mesh(new THREE6.BoxGeometry(1.9, 1, 2.4), tealMat);
    cartBody.position.y = 0.72;
    cartBody.castShadow = true;
    cartG.add(cartBody);
    const hopper = new THREE6.Mesh(new THREE6.BoxGeometry(1.5, 0.55, 1.8), mustardMat);
    hopper.position.y = 1.35;
    cartG.add(hopper);
    const beacon = new THREE6.Mesh(
      new THREE6.SphereGeometry(0.28, 10, 8),
      new THREE6.MeshStandardMaterial({ color: 3727288, emissive: 3727288, emissiveIntensity: 0.9 })
    );
    beacon.name = "CartBeacon";
    beacon.position.set(0, 1.85, 0);
    cartG.add(beacon);
    for (const wx of [-1, 1]) {
      for (const wz of [-0.75, 0.75]) {
        const w = new THREE6.Mesh(new THREE6.CylinderGeometry(0.32, 0.32, 0.24, 12), metalDark);
        w.rotation.z = Math.PI / 2;
        w.position.set(wx, 0.32, wz);
        cartG.add(w);
      }
    }
    cartG.position.set(this.landfillCartX, 0, this.landfillCartZ);
    this.v5MissionGroup.add(cartG);
    this.landfillCartMesh = cartG;
    this.resetMissionChainRuntime("mission_scrapyard", true);
    this.resetMissionChainRuntime("mission_harbor", true);
    this.resetMissionChainRuntime("mission_landfill", true);
  }
  resetMissionChainRuntime(id, preserveCompletedVisual = false) {
    const alreadyDone = preserveCompletedVisual && this.completedMissions.has(id);
    if (id === "mission_scrapyard") {
      this.carryingBridgePieces = 0;
      for (const bp of this.bridgePieces) {
        this.v5MissionGroup.remove(bp.mesh);
      }
      this.bridgePieces = [];
      for (const car of this.scrapCars) {
        car.dismantled = alreadyDone;
        car.hp = alreadyDone ? 0 : 2;
        const g = car.mesh.getObjectByName("CarGirder");
        if (g) g.visible = !alreadyDone;
        car.mesh.scale.y = alreadyDone ? 0.45 : 1;
      }
      for (const sock of this.bridgeSockets) {
        sock.placed = alreadyDone;
        sock.deckMesh.visible = alreadyDone;
      }
    } else if (id === "mission_harbor") {
      this.harborPolarity = alreadyDone ? "N" : "S";
      this.harborFerryX = alreadyDone ? 114.8 : 110.2;
      this.harborCrate1X = alreadyDone ? 108 : 101.5;
      this.harborCrate1Locked = alreadyDone;
      this.harborCrate2X = alreadyDone ? 108 : 101.5;
      this.harborCrate2Locked = alreadyDone;
      this.harborGateOpen = alreadyDone;
      if (this.harborConsoleMesh) {
        this.harborConsoleMesh.position.set(this.toRenderX(106.5), 0, this.toRenderZ(41));
        const bulb = this.harborConsoleMesh.getObjectByName("PolarityBulb");
        if (bulb) {
          const hex = this.harborPolarity === "N" ? 14241370 : 3454392;
          const mat = bulb.material;
          mat.color.setHex(hex);
          mat.emissive.setHex(hex);
        }
      }
      if (this.harborFerryMesh) {
        this.harborFerryMesh.position.set(this.toRenderX(this.harborFerryX), 0, this.toRenderZ(this.harborFerryZ));
      }
      if (this.harborCrate1Mesh) {
        this.harborCrate1Mesh.position.set(this.toRenderX(this.harborCrate1X), 0, this.toRenderZ(this.harborCrate1Z));
      }
      if (this.harborCrate2Mesh) {
        this.harborCrate2Mesh.position.set(this.toRenderX(this.harborCrate2X), 0, this.toRenderZ(this.harborCrate2Z));
      }
      if (this.harborGateMesh) {
        this.harborGateMesh.position.set(this.toRenderX(116.2), 0, this.toRenderZ(41));
        const bar = this.harborGateMesh.getObjectByName("GateBarrier");
        if (bar) bar.position.y = alreadyDone ? 4.4 : 1.35;
      }
    } else if (id === "mission_landfill") {
      this.landfillCartX = alreadyDone ? 15 : 11;
      this.landfillCartZ = alreadyDone ? 36 : 74;
      this.landfillCartHp = 100;
      this.landfillStage = alreadyDone ? 6 : 0;
      this.landfillRepairProg = 0;
      this.landfillAmbushCooldown = 2;
      if (this.landfillCartMesh) {
        this.landfillCartMesh.position.set(this.toRenderX(this.landfillCartX), 0, this.toRenderZ(this.landfillCartZ));
      }
    }
  }
  isNearHarborPolarityZone() {
    if (this.mode !== "open_world") return false;
    return Math.hypot(this.px - 108.5, this.pz - 41) < 16.5;
  }
  computeContextualPrompt() {
    if (this.isNearHarborPolarityZone()) {
      const outbound = this.harborPolarity === "N";
      const crateStatus = (locked, pole) => `${locked ? "✓" : "○"}${pole}`;
      return {
        visible: true,
        kind: "polarity",
        label: outbound ? "N · 渡輪往東 →" : "S · ← 渡輪靠岸",
        subLabel: `按 R／點按切換 · 貨櫃 ${crateStatus(this.harborCrate1Locked, "N")} ${crateStatus(this.harborCrate2Locked, "S")}`,
        polarity: this.harborPolarity
      };
    }
    if (this.orbitalScraps.some((o) => o.kind === "battery_cell")) {
      const sock = this.powerSockets.find((s) => !s.powered && Math.hypot(this.px - s.x, this.pz - s.z) < 4.5);
      if (sock) {
        return {
          visible: true,
          kind: "socket",
          label: `\u96FB\u6C60\u4F9B\u96FB\uFF1A${sock.label}`,
          subLabel: "\u6309 R / F \u6216\u9EDE\u64CA\u63D2\u5165\u96FB\u6C60\u555F\u52D5"
        };
      }
    }
    const car = this.scrapCars.find((c) => !c.dismantled && Math.hypot(this.px - c.x, this.pz - c.z) < 4.6);
    if (car) {
      return {
        visible: true,
        kind: "dismantle",
        label: `\u62C6\u89E3\u5EE2\u8ECA\u7D44\u4EF6 #${car.id}`,
        subLabel: "\u6309\u4F4F\u7A7A\u767D\u9375 / \u6309 R \u6216 F \u62C6\u89E3\u53D6\u5F97\u6A4B\u9762\u677F"
      };
    }
    if ((this.landfillStage === 2 || this.landfillStage === 4) && Math.hypot(this.px - this.landfillCartX, this.pz - this.landfillCartZ) < 5) {
      return {
        visible: true,
        kind: "cart_repair",
        label: `\u7DAD\u4FEE\u56DE\u6536\u8ECA (${Math.floor(this.landfillRepairProg)}%)`,
        subLabel: "\u6309\u4F4F\u7A7A\u767D\u9375\u6216\u6309 R \u6436\u4FEE\u6AA2\u67E5\u7AD9"
      };
    }
    return { visible: false, kind: "none", label: "", subLabel: "" };
  }
  getMissionCompassTarget(id) {
    if (id === "mission_scrapyard") {
      if (this.carryingBridgePieces > 0) {
        const emptySock2 = this.bridgeSockets.find((s) => !s.placed);
        if (emptySock2) return { x: emptySock2.x, z: emptySock2.z };
      }
      const nextCar = this.scrapCars.find((c) => !c.dismantled);
      if (nextCar) return { x: nextCar.x, z: nextCar.z };
      const freePiece = this.bridgePieces.find((p) => !p.collected);
      if (freePiece) return { x: freePiece.x, z: freePiece.z };
      const emptySock = this.bridgeSockets.find((s) => !s.placed);
      if (emptySock) return { x: emptySock.x, z: emptySock.z };
      return { x: 75, z: 117.5 };
    }
    if (id === "mission_harbor") {
      if (!this.harborGateOpen) return { x: 106.5, z: 41 };
      if (this.px < 115.5) return { x: this.harborFerryX, z: this.harborFerryZ };
      return { x: 118.2, z: 41 };
    }
    if (this.landfillStage < 6) {
      return { x: this.landfillCartX, z: this.landfillCartZ };
    }
    return { x: 15, z: 36 };
  }
  tryDismantleNearbyCar(instant = false, cx = this.px, cz = this.pz) {
    const car = this.scrapCars.find((c) => !c.dismantled && Math.hypot(cx - c.x, cz - c.z) < 4.8);
    if (!car) return false;
    car.hp -= instant ? 2 : 1;
    this.vfx.spawnSparks(this.toRenderX(car.x), 1, this.toRenderZ(car.z), 15906565, 12, 7);
    this.sound.play("hit", 0.8);
    if (car.hp <= 0) {
      car.dismantled = true;
      const g = car.mesh.getObjectByName("CarGirder");
      if (g) g.visible = false;
      car.mesh.scale.y = 0.45;
      this.sound.play("destroy", 0.85);
      this.vfx.spawnRing(this.toRenderX(car.x), this.toRenderZ(car.z), 15906565, 3.8, 0.4);
      const pieceMesh = new THREE6.Group();
      const beam = new THREE6.Mesh(
        new THREE6.BoxGeometry(2.1, 0.28, 1.05),
        new THREE6.MeshStandardMaterial({ color: 15906565, emissive: 6046208, emissiveIntensity: 0.4 })
      );
      beam.position.y = 0.35;
      pieceMesh.add(beam);
      const px = car.x;
      const pz = car.z + 2.2;
      pieceMesh.position.set(px, 0, pz);
      this.v5MissionGroup.add(pieceMesh);
      this.bridgePieces.push({ x: px, z: pz, collected: false, mesh: pieceMesh });
      this.spawnLooseScrap("steel_plate", car.x - 1.4, car.z + 1.5, 0, 0, 3, 0, chunkKey(2, 3));
      this.showToast(`\u5EE2\u8ECA\u7D44\u4EF6 #${car.id} \u5DF2\u62C6\u89E3\uFF01\u62FE\u53D6\u6A4B\u9762\u677F\u524D\u5F80\u5CFD\u8C37\u5B89\u88DD\uFF01`, 2.4);
    }
    return true;
  }
  tryPowerNearbySocket(fromShot = false, sx = this.px, sz = this.pz) {
    const sock = this.powerSockets.find((s) => !s.powered && Math.hypot(sx - s.x, sz - s.z) < 4.5);
    if (!sock) return false;
    if (!fromShot) {
      const batIdx = this.orbitalScraps.findIndex((o) => o.kind === "battery_cell");
      if (batIdx < 0) return false;
      const spent = this.orbitalScraps.splice(batIdx, 1)[0];
      this.scene.remove(spent.mesh);
      this.selectedIndex = Math.max(0, Math.min(this.selectedIndex, Math.max(0, this.orbitalScraps.length - 1)));
    }
    sock.powered = true;
    const mat = sock.coreMesh.material;
    mat.color.setHex(5439391);
    mat.emissive.setHex(3139195);
    mat.emissiveIntensity = 1;
    this.sound.play("wave_clear", 0.85);
    this.vfx.spawnRing(this.toRenderX(sock.x), this.toRenderZ(sock.z), 5439391, 4.5, 0.45);
    this.score += 120;
    if (sock.effect === "heal_boost") {
      this.lives = this.getMaxLives();
      this.turboTimer = 5;
      this.showToast(`${sock.label}\u5DF2\u4F9B\u96FB\uFF01\u8010\u4E45\u5168\u6EFF\uFF0B\u6E26\u8F2A\u52A0\u901F\uFF01`, 2.2);
    } else if (sock.effect === "scrapyard_assist") {
      this.tryDismantleNearbyCar(true, 66.5, 98.5) || this.tryDismantleNearbyCar(true, 75, 96.5);
      this.showToast(`${sock.label}\u5DF2\u4F9B\u96FB\uFF01\u5CFD\u8C37\u540A\u81C2\u5354\u52A9\u62C6\u89E3\u5EE2\u8ECA\uFF01`, 2.2);
    } else if (sock.effect === "harbor_calm") {
      this.spawnLooseScrap("rubber_insulator", sock.x + 1.5, sock.z + 1.2, 0, 0, 3, 0, chunkKey(3, 1));
      this.showToast(`${sock.label}\u5DF2\u4F9B\u96FB\uFF01\u6E2F\u7063\u7A69\u58D3\u4E26\u91CB\u51FA\u6A61\u81A0\u7D55\u7DE3\u9AD4\uFF01`, 2.2);
    } else if (sock.effect === "landfill_repair") {
      this.landfillCartHp = 100;
      if (this.landfillStage === 2 || this.landfillStage === 4) {
        this.landfillRepairProg = 100;
      }
      this.showToast(`${sock.label}\u5DF2\u4F9B\u96FB\uFF01\u56DE\u6536\u8ECA\u8B77\u76FE\u4FEE\u5FA9\u81F3 100%\uFF01`, 2.2);
    }
    this.emitHud();
    return true;
  }
  placePhysicalPlate(kind, x, z) {
    const g = new THREE6.Group();
    if (kind === "steel_plate") {
      const slab = new THREE6.Mesh(
        new THREE6.BoxGeometry(2.7, 0.18, 2.7),
        new THREE6.MeshStandardMaterial({ color: 6783902, roughness: 0.45, metalness: 0.35 })
      );
      slab.position.y = 0.09;
      slab.receiveShadow = true;
      g.add(slab);
      const trim = new THREE6.Mesh(
        new THREE6.BoxGeometry(2.8, 0.08, 2.8),
        new THREE6.MeshBasicMaterial({ color: 15906565, transparent: true, opacity: 0.65 })
      );
      trim.position.y = 0.04;
      g.add(trim);
    } else {
      const matMesh = new THREE6.Mesh(
        new THREE6.BoxGeometry(2.5, 0.14, 2.5),
        new THREE6.MeshStandardMaterial({ color: 15108638, roughness: 0.75, metalness: 0.05 })
      );
      matMesh.position.y = 0.07;
      g.add(matMesh);
    }
    g.position.set(this.toRenderX(x), 0, this.toRenderZ(z));
    this.scene.add(g);
    this.placedPlates.push({ kind, x, z, life: 45, mesh: g });
    if (this.placedPlates.length > 6) {
      const oldest = this.placedPlates.shift();
      this.scene.remove(oldest.mesh);
    }
  }
  completeMissionChain(id) {
    const def = MISSION_CHAIN_DEFS.find((m) => m.id === id);
    if (!def) return;
    const isPracticeReplay = this.completedMissions.has(id);
    this.completedMissions.add(id);
    this.missionPrizes.add(def.rewardPrizeName);
    this.practiceMissionId = null;
    if (!isPracticeReplay) {
      this.score += def.rewardScore;
      this.upgradeCounts[def.rewardUpgrade] = Math.min(5, this.upgradeCounts[def.rewardUpgrade] + 1);
      this.applyOpenWorldUpgrades();
      this.showToast(`\u4EFB\u52D9\u93C8\u5B8C\u6210\uFF1A${def.title}\uFF01\u7372\u5F97 ${def.rewardLabel}`, 3.5);
    } else {
      this.score += 150;
      this.showToast(`\u7DF4\u7FD2\u91CD\u73A9\u5B8C\u6210\uFF1A${def.title}\uFF01+150\u5206`, 2.6);
    }
    this.lives = this.getMaxLives();
    this.sound.play("wave_clear", 0.95);
    this.vfx.spawnRing(this.toRenderX(this.px), this.toRenderZ(this.pz), 15906565, 5.5, 0.55);
    if (this.score > this.bestScore) {
      this.bestScore = Math.floor(this.score);
      void saveBestScore(this.bestScore);
    }
    if (this.trackedMissionId === id) {
      const next = MISSION_CHAIN_DEFS.find((m) => !this.completedMissions.has(m.id));
      this.trackedMissionId = next ? next.id : null;
    }
    void this.saveOpenWorldNow();
    this.emitHud();
  }
  updateV5MissionsAndTools(dt) {
    const magnetOn = this.isMagnetHeld();
    const isInsulated = this.orbitalScraps.some((o) => o.kind === "rubber_insulator");
    for (let i = this.placedPlates.length - 1; i >= 0; i--) {
      const pl = this.placedPlates[i];
      pl.life -= dt;
      pl.mesh.position.set(this.toRenderX(pl.x), 0, this.toRenderZ(pl.z));
      if (pl.kind === "steel_plate") {
        for (const e of this.enemies) {
          const ed = Math.hypot(e.x - pl.x, e.z - pl.z);
          if (ed < 1.65 && e.kind !== "boss" && (e.aiState === "lunge" || e.aiState === "charging")) {
            e.aiState = "staggered";
            e.stateTimer = 1.6;
            e.vx = -e.vx * 0.6;
            e.vz = -e.vz * 0.6;
            this.vfx.spawnSparks(this.toRenderX(pl.x), 0.6, this.toRenderZ(pl.z), 11195647, 10, 6);
          }
        }
      }
      if (pl.life <= 0) {
        this.scene.remove(pl.mesh);
        this.placedPlates.splice(i, 1);
      }
    }
    for (const sock of this.powerSockets) {
      sock.mesh.position.set(this.toRenderX(sock.x), 0, this.toRenderZ(sock.z));
      if (sock.powered) {
        sock.coreMesh.rotation.y += dt * 3.5;
      } else if (magnetOn && Math.hypot(this.px - sock.x, this.pz - sock.z) < 3.8) {
        this.tryPowerNearbySocket(false);
      }
    }
    const onSafePlate = this.placedPlates.some(
      (pl) => Math.abs(this.px - pl.x) < 1.8 && Math.abs(this.pz - pl.z) < 1.8
    );
    if (!isInsulated && !onSafePlate && this.playerJumpY < 0.45 && this.electricHazardCooldown <= 0) {
      for (const ef of ELECTRIC_FLOORS) {
        if (Math.abs(this.px - ef.x) <= ef.halfW && Math.abs(this.pz - ef.z) <= ef.halfL) {
          this.electricHazardCooldown = 1.1;
          this.vfx.spawnSparks(this.toRenderX(this.px), 0.7, this.toRenderZ(this.pz), 5436159, 12, 7);
          this.showToast("\u5E36\u96FB\u5730\u677F\uFF01\u651C\u5E36\u3010\u6A61\u81A0\u7D55\u7DE3\u9AD4\u3011\u6216\u92EA\u8A2D\u3010\u92FC\u677F\u3011\u53EF\u5B89\u5168\u901A\u904E\uFF01", 2);
          this.onPlayerHit(ef.x, ef.z, false);
          break;
        }
      }
    }
    for (const car of this.scrapCars) {
      car.mesh.position.set(this.toRenderX(car.x), 0, this.toRenderZ(car.z));
      if (!car.dismantled && magnetOn && Math.hypot(this.px - car.x, this.pz - car.z) < 4.2) {
        this.vfx.drawMagnetArc(
          this.toRenderX(this.px),
          0.95 + this.py,
          this.toRenderZ(this.pz),
          this.toRenderX(car.x),
          1.1,
          this.toRenderZ(car.z),
          this.elapsed,
          15906565
        );
        this.puzzleHoldAccum += dt * 1.4;
        if (this.puzzleHoldAccum >= 0.7) {
          this.puzzleHoldAccum = 0;
          this.tryDismantleNearbyCar(false);
        }
      }
    }
    for (const bp of this.bridgePieces) {
      if (bp.collected) continue;
      bp.mesh.position.set(this.toRenderX(bp.x), 0.1 + Math.sin(this.elapsed * 3.5) * 0.08, this.toRenderZ(bp.z));
      bp.mesh.rotation.y += dt * 1.8;
      const d = Math.hypot(this.px - bp.x, this.pz - bp.z);
      if (magnetOn && d < 6) {
        const dx = this.px - bp.x;
        const dz = this.pz - bp.z;
        bp.x += dx / (d || 1) * 11 * dt;
        bp.z += dz / (d || 1) * 11 * dt;
      }
      if (d < 1.85) {
        bp.collected = true;
        this.v5MissionGroup.remove(bp.mesh);
        this.carryingBridgePieces++;
        this.sound.play("snap", 0.85);
        this.showToast(`\u53D6\u5F97\u6A4B\u9762\u677F (${this.carryingBridgePieces})\uFF01\u5E36\u5230\u5357\u65B9\u5CFD\u8C37\u63D2\u69FD\u5B89\u88DD\uFF01`, 2);
      }
    }
    if (this.carriedBridgeMesh) {
      this.carriedBridgeMesh.visible = this.carryingBridgePieces > 0;
      if (this.carryingBridgePieces > 0) {
        this.carriedBridgeMesh.position.set(
          this.toRenderX(this.px),
          2.05 + this.py + this.playerJumpY,
          this.toRenderZ(this.pz)
        );
        this.carriedBridgeMesh.rotation.y += dt * 2.5;
      }
    }
    for (const sock of this.bridgeSockets) {
      sock.deckMesh.position.set(this.toRenderX(sock.x), 0, this.toRenderZ(sock.z));
      if (!sock.placed && this.carryingBridgePieces > 0 && Math.hypot(this.px - sock.x, this.pz - sock.z) < 3.4) {
        sock.placed = true;
        sock.deckMesh.visible = true;
        this.carryingBridgePieces--;
        this.sound.play("pickup", 0.9);
        this.vfx.spawnRing(this.toRenderX(sock.x), this.toRenderZ(sock.z), 3727288, 4, 0.45);
        const placedCount = this.bridgeSockets.filter((s) => s.placed).length;
        this.showToast(`\u6A4B\u9762\u677F\u5DF2\u5B89\u88DD (${placedCount}/3)\uFF01`, 1.8);
      }
    }
    const scrapDone = this.completedMissions.has("mission_scrapyard") && this.practiceMissionId !== "mission_scrapyard";
    if (!scrapDone && this.bridgeSockets.every((s) => s.placed) && Math.hypot(this.px - 75, this.pz - 117.5) < 3.5) {
      this.completeMissionChain("mission_scrapyard");
    }
    if (this.harborConsoleMesh) {
      this.harborConsoleMesh.position.set(this.toRenderX(106.5), 0, this.toRenderZ(41));
    }
    const ferryTargetX = this.harborPolarity === "N" ? 114.8 : 110.2;
    const prevFerryX = this.harborFerryX;
    if (Math.abs(this.harborFerryX - ferryTargetX) > 0.04) {
      const dir = ferryTargetX > this.harborFerryX ? 1 : -1;
      this.harborFerryX += dir * Math.min(Math.abs(ferryTargetX - this.harborFerryX), 4.6 * dt);
      const deltaFerryX = this.harborFerryX - prevFerryX;
      if (Math.abs(this.px - prevFerryX) < 2.25 && Math.abs(this.pz - this.harborFerryZ) < 2.25) {
        this.px += deltaFerryX;
      }
    }
    if (this.harborFerryMesh) {
      this.harborFerryMesh.position.set(
        this.toRenderX(this.harborFerryX),
        Math.sin(this.elapsed * 3) * 0.04,
        this.toRenderZ(this.harborFerryZ)
      );
      const routeArrow = this.harborFerryMesh.getObjectByName("FerryRouteArrow");
      const toEast = this.harborPolarity === "N";
      if (routeArrow && this.harborArrowEast !== toEast) {
        this.harborArrowEast = toEast;
        routeArrow.setDirection(new THREE6.Vector3(toEast ? 1 : -1, 0, 0));
        routeArrow.setColor(new THREE6.Color(toEast ? 0xffad72 : 0x7de8ff));
      }
    }
    const nearHarbor = this.isNearHarborPolarityZone();
    if (nearHarbor && !this.harborCrate1Locked) {
      const target1 = this.harborPolarity === "N" ? 108 : 101.5;
      if (Math.abs(this.harborCrate1X - target1) > 0.05) {
        const dir = target1 > this.harborCrate1X ? 1 : -1;
        this.harborCrate1X += dir * 5.2 * dt;
      }
      if (this.harborPolarity === "N" && this.harborCrate1X >= 107.6) {
        this.harborCrate1X = 108;
        this.harborCrate1Locked = true;
        this.sound.play("pickup", 0.9);
        this.vfx.spawnRing(this.toRenderX(108), this.toRenderZ(35.5), 3727288, 3.2, 0.4);
        const cnt = (this.harborCrate1Locked ? 1 : 0) + (this.harborCrate2Locked ? 1 : 0);
        this.showToast(`\u78C1\u6027\u8CA8\u6AC3 N \u5DF2\u9396\u5B9A\u5C31\u4F4D\uFF01(${cnt}/2)`, 1.8);
      }
    }
    if (this.harborCrate1Mesh) {
      this.harborCrate1Mesh.position.set(this.toRenderX(this.harborCrate1X), 0, this.toRenderZ(this.harborCrate1Z));
    }
    if (nearHarbor && !this.harborCrate2Locked) {
      const target2 = this.harborPolarity === "S" ? 108 : 101.5;
      if (Math.abs(this.harborCrate2X - target2) > 0.05) {
        const dir = target2 > this.harborCrate2X ? 1 : -1;
        this.harborCrate2X += dir * 5.2 * dt;
      }
      if (this.harborPolarity === "S" && this.harborCrate2X >= 107.6) {
        this.harborCrate2X = 108;
        this.harborCrate2Locked = true;
        this.sound.play("pickup", 0.9);
        this.vfx.spawnRing(this.toRenderX(108), this.toRenderZ(46.5), 3727288, 3.2, 0.4);
        const cnt = (this.harborCrate1Locked ? 1 : 0) + (this.harborCrate2Locked ? 1 : 0);
        this.showToast(`\u78C1\u6027\u8CA8\u6AC3 S \u5DF2\u9396\u5B9A\u5C31\u4F4D\uFF01(${cnt}/2)`, 1.8);
      }
    }
    if (this.harborCrate2Mesh) {
      this.harborCrate2Mesh.position.set(this.toRenderX(this.harborCrate2X), 0, this.toRenderZ(this.harborCrate2Z));
    }
    if (!this.harborGateOpen && this.harborCrate1Locked && this.harborCrate2Locked) {
      this.harborGateOpen = true;
      this.sound.play("wave_clear", 0.9);
      this.vfx.spawnRing(this.toRenderX(116.2), this.toRenderZ(41), 3727288, 5.5, 0.55);
      this.showToast("\u6E2F\u7063\u98A8\u66B4\u9598\u9580\u5DF2\u958B\u555F\uFF01\u5207\u63DB N \u6975\u642D\u4E58\u6E21\u8F2A\u524D\u5F80\u6771\u5CB8\u9818\u734E\uFF01", 2.8);
    }
    if (this.harborGateMesh) {
      this.harborGateMesh.position.set(this.toRenderX(116.2), 0, this.toRenderZ(41));
      const bar = this.harborGateMesh.getObjectByName("GateBarrier");
      if (bar) {
        const targetY = this.harborGateOpen ? 4.4 : 1.35;
        bar.position.y = THREE6.MathUtils.lerp(bar.position.y, targetY, Math.min(1, dt * 5));
      }
    }
    if (this.isNearHarborPolarityZone() && !this.harborGateOpen) {
      this.harborStormTimer -= dt;
      if (this.harborStormTimer <= 0) {
        this.harborStormTimer = 0.35;
        const calm = this.powerSockets.some((s) => s.id === "sock_harbor" && s.powered);
        if (!calm) {
          this.vfx.spawnSparks(
            this.toRenderX(104 + Math.random() * 10),
            2.4,
            this.toRenderZ(35 + Math.random() * 12),
            5688562,
            3,
            3
          );
        }
      }
    }
    const harborDone = this.completedMissions.has("mission_harbor") && this.practiceMissionId !== "mission_harbor";
    if (!harborDone && this.harborGateOpen && Math.hypot(this.px - 118.2, this.pz - 41) < 2.8) {
      this.completeMissionChain("mission_harbor");
    }
    const cartDist = Math.hypot(this.px - this.landfillCartX, this.pz - this.landfillCartZ);
    if (this.landfillStage === 0 && cartDist < 6.5) {
      this.landfillStage = 1;
      this.sound.play("pickup", 0.85);
      this.showToast("\u56DE\u6536\u8ECA\u8B77\u9001\u958B\u59CB\uFF01\u4FDD\u8B77\u5B83\u524D\u5F80\u7B2C\u4E00\u6AA2\u67E5\u7AD9\uFF01", 2.4);
    } else if (this.landfillStage === 1 || this.landfillStage === 3 || this.landfillStage === 5) {
      const targetX = 15;
      const targetZ = this.landfillStage === 1 ? 62.5 : this.landfillStage === 3 ? 48 : 36;
      if (cartDist < 10.5) {
        const dx = targetX - this.landfillCartX;
        const dz = targetZ - this.landfillCartZ;
        const d = Math.hypot(dx, dz) || 1;
        const step = Math.min(d, 3.6 * dt);
        this.landfillCartX += dx / d * step;
        this.landfillCartZ += dz / d * step;
        this.landfillAmbushCooldown -= dt;
        if (this.landfillAmbushCooldown <= 0 && this.enemies.length < MAX_OPEN_WORLD_ENEMIES) {
          this.landfillAmbushCooldown = 6.5;
          this.spawnEnemy(Math.random() < 0.5 ? "scuttler" : "rammer", this.landfillCartX + 4.5, this.landfillCartZ - 4, {
            chunkKey: chunkKey(0, 1)
          });
        }
        if (d < 0.6) {
          if (this.landfillStage === 1) {
            this.landfillStage = 2;
            this.landfillCartHp = Math.max(45, this.landfillCartHp - 25);
            this.landfillRepairProg = 0;
            this.showToast("\u62B5\u9054\u6AA2\u67E5\u7AD9 1\uFF01\u6309\u4F4F\u3010\u7A7A\u767D\u9375\u3011\u6216\u6309 R \u7DAD\u4FEE\u56DE\u6536\u8ECA\uFF01", 2.6);
          } else if (this.landfillStage === 3) {
            this.landfillStage = 4;
            this.landfillCartHp = Math.max(40, this.landfillCartHp - 30);
            this.landfillRepairProg = 0;
            this.showToast("\u62B5\u9054\u6AA2\u67E5\u7AD9 2\uFF01\u6309\u4F4F\u3010\u7A7A\u767D\u9375\u3011\u6216\u6309 R \u5B8C\u6210\u6700\u7D42\u7DAD\u4FEE\uFF01", 2.6);
          } else {
            this.landfillStage = 6;
            const landfillDone = this.completedMissions.has("mission_landfill") && this.practiceMissionId !== "mission_landfill";
            if (!landfillDone) {
              this.completeMissionChain("mission_landfill");
            }
          }
        }
      }
      for (const e of this.enemies) {
        if (Math.hypot(e.x - this.landfillCartX, e.z - this.landfillCartZ) < 1.9) {
          this.landfillCartHp = Math.max(15, this.landfillCartHp - 8 * dt);
        }
      }
    } else if (this.landfillStage === 2 || this.landfillStage === 4) {
      if (magnetOn && cartDist < 5) {
        this.landfillRepairProg = Math.min(100, this.landfillRepairProg + 85 * dt);
        this.vfx.drawMagnetArc(
          this.toRenderX(this.px),
          0.95 + this.py,
          this.toRenderZ(this.pz),
          this.toRenderX(this.landfillCartX),
          1.1,
          this.toRenderZ(this.landfillCartZ),
          this.elapsed,
          3727288
        );
      }
      if (this.landfillRepairProg >= 100) {
        this.landfillCartHp = 100;
        this.landfillRepairProg = 0;
        this.landfillStage = this.landfillStage === 2 ? 3 : 5;
        this.sound.play("wave_clear", 0.85);
        this.vfx.spawnRing(this.toRenderX(this.landfillCartX), this.toRenderZ(this.landfillCartZ), 3727288, 3.8, 0.4);
        this.showToast(
          this.landfillStage === 3 ? "\u6AA2\u67E5\u7AD9 1 \u7DAD\u4FEE\u5B8C\u6210\uFF01\u7E7C\u7E8C\u8B77\u9001\u524D\u5F80\u6AA2\u67E5\u7AD9 2\uFF01" : "\u6AA2\u67E5\u7AD9 2 \u7DAD\u4FEE\u5B8C\u6210\uFF01\u8B77\u9001\u56DE\u6536\u8ECA\u9032\u5165\u56DE\u6536\u7E3D\u7AD9\uFF01",
          2.4
        );
      }
    }
    if (this.landfillCartMesh) {
      this.landfillCartMesh.position.set(this.toRenderX(this.landfillCartX), 0, this.toRenderZ(this.landfillCartZ));
      const beacon = this.landfillCartMesh.getObjectByName("CartBeacon");
      if (beacon) {
        const mat = beacon.material;
        const needsRepair = this.landfillStage === 2 || this.landfillStage === 4;
        mat.color.setHex(needsRepair ? 14241370 : 3727288);
        mat.emissive.setHex(needsRepair ? 14241370 : 3727288);
      }
    }
  }
  completeOpenWorldObjective(obj) {
    if (this.completedObjectives.has(obj.id)) return;
    this.completedObjectives.add(obj.id);
    this.objectiveProgress.set(obj.id, obj.target);
    this.score += obj.rewardScore;
    if (this.score > this.bestScore) {
      this.bestScore = Math.floor(this.score);
      void saveBestScore(this.bestScore);
    }
    if (obj.rewardUpgrade) {
      this.upgradeCounts[obj.rewardUpgrade] = Math.min(5, this.upgradeCounts[obj.rewardUpgrade] + 1);
      this.applyOpenWorldUpgrades();
    }
    if (obj.rewardBonusLives) {
      this.bonusLives = Math.min(4, this.bonusLives + obj.rewardBonusLives);
    }
    if (obj.rewardBonusArmor) {
      this.bonusArmor = Math.min(4, this.bonusArmor + obj.rewardBonusArmor);
    }
    if (obj.rewardRecipe) {
      this.unlockedRecipes.add(obj.rewardRecipe);
    }
    this.lives = Math.min(this.getMaxLives(), this.lives + 2);
    const ox = obj.cx * CHUNK_SIZE + obj.localX;
    const oz = obj.cz * CHUNK_SIZE + obj.localZ;
    this.sound.play("wave_clear", 0.92);
    this.vfx.spawnRing(this.toRenderX(ox), this.toRenderZ(oz), 15906565, 5.2, 0.55);
    this.vfx.spawnSparks(this.toRenderX(ox), 1.4, this.toRenderZ(oz), 2067084, 22, 10);
    this.spawnBattery(ox + 1.5, oz + 1.5, chunkKey(obj.cx, obj.cz));
    const bonusScrap = pickRegionalScrapKind(obj.districtId, Math.random);
    this.spawnLooseScrap(bonusScrap, ox - 1.8, oz, 0, 0, 4.5, 0, chunkKey(obj.cx, obj.cz));
    this.showToast(`\u76EE\u6A19\u5B8C\u6210\uFF1A${obj.title}\uFF01\u7372\u5F97 ${obj.rewardLabel}`, 3);
    if (this.trackedObjectiveId === obj.id) {
      const next = OBJECTIVE_DEFS.find((o) => !this.completedObjectives.has(o.id));
      this.trackedObjectiveId = next ? next.id : null;
    }
    void this.saveOpenWorldNow();
    this.emitHud();
  }
  advanceToTutorialStep3() {
    if (this.tutorialStep >= 3) return;
    this.tutorialStep = 3;
    if (this.enemies.length === 0) {
      this.spawnEnemy("scavenger", 0, -5.8);
    }
    this.sound.play("pickup", 0.65);
  }
  getMoveVector() {
    let x = 0;
    let z = 0;
    if (this.keys.has("KeyA") || this.keys.has("ArrowLeft")) x -= 1;
    if (this.keys.has("KeyD") || this.keys.has("ArrowRight")) x += 1;
    if (this.keys.has("KeyW") || this.keys.has("ArrowUp")) z -= 1;
    if (this.keys.has("KeyS") || this.keys.has("ArrowDown")) z += 1;
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const gp of pads) {
      if (!gp) continue;
      const ax = gp.axes[0] || 0;
      const ay = gp.axes[1] || 0;
      if (Math.abs(ax) > 0.2) x += ax;
      if (Math.abs(ay) > 0.2) z += ay;
      if (gp.buttons[14]?.pressed) x -= 1;
      if (gp.buttons[15]?.pressed) x += 1;
      if (gp.buttons[12]?.pressed) z -= 1;
      if (gp.buttons[13]?.pressed) z += 1;
    }
    const len = Math.hypot(x, z);
    if (len > 1) {
      x /= len;
      z /= len;
    }
    return { x, z };
  }
  isMagnetHeld() {
    return this.keys.has("Space") || this.isGamepadMagnetHeld();
  }
  isGamepadMagnetHeld() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const gp of pads) {
      if (!gp) continue;
      if (gp.buttons[0]?.pressed || gp.buttons[6]?.pressed || gp.buttons[7]?.pressed) return true;
    }
    return false;
  }
  readGamepadThrow() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const gp of pads) {
      if (!gp) continue;
      if (gp.buttons[1]?.pressed || gp.buttons[2]?.pressed) return true;
    }
    return false;
  }
  readGamepadCycle() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const gp of pads) {
      if (!gp) continue;
      if (gp.buttons[3]?.pressed || gp.buttons[4]?.pressed || gp.buttons[5]?.pressed) return true;
    }
    return false;
  }
  getSpeedMultiplier() {
    let penalty = 0;
    for (const o of this.orbitalScraps) {
      const p = SALVAGE_DEFS[o.kind].speedPenalty;
      penalty += p > 0 ? p * this.armorSpeedFactor : p;
    }
    return Math.max(0.45, Math.min(1.28, 1 - penalty));
  }
  animatePlayerRig(dt, moving) {
    this.playerMesh.position.set(this.toRenderX(this.px), this.py + this.playerJumpY, this.toRenderZ(this.pz));
    this.playerMesh.rotation.y = this.pFacing;
    this.playerMesh.visible = true;
    const flashOn = this.invulnTimer > 0 && Math.floor(this.invulnTimer * 16) % 2 === 0;
    this.applyHitFlash(this.playerMesh, flashOn);
    const legAmp = moving ? 0.65 : 0;
    if (this.playerParts.leftLeg) {
      this.playerParts.leftLeg.rotation.x = Math.sin(this.walkCycle) * legAmp;
    }
    if (this.playerParts.rightLeg) {
      this.playerParts.rightLeg.rotation.x = -Math.sin(this.walkCycle) * legAmp;
    }
    if (this.playerParts.torso) {
      this.playerParts.torso.position.y = 0.44 + (moving ? Math.abs(Math.sin(this.walkCycle)) * 0.07 : Math.sin(this.elapsed * 3.5) * 0.02);
      this.playerParts.torso.rotation.x = moving ? -0.08 : 0;
    }
    if (this.playerParts.head) {
      this.playerParts.head.rotation.z = moving ? Math.sin(this.walkCycle * 0.5) * 0.06 : 0;
    }
    if (this.playerParts.leftArm) {
      this.playerParts.leftArm.rotation.x = moving ? -Math.sin(this.walkCycle) * 0.5 : 0.1;
    }
    const magnetOn = this.isMagnetHeld();
    if (this.playerParts.rightArm) {
      if (this.throwAnimTimer > 0) {
        this.playerParts.rightArm.rotation.x = -0.85;
      } else if (magnetOn) {
        this.playerParts.rightArm.rotation.x = -0.35 + Math.sin(this.elapsed * 32) * 0.05;
      } else {
        this.playerParts.rightArm.rotation.x = moving ? Math.sin(this.walkCycle) * 0.3 : 0;
      }
    }
    if (this.playerParts.magnet) {
      if (magnetOn) {
        this.playerParts.magnet.rotation.z = Math.sin(this.elapsed * 38) * 0.14;
      } else {
        this.playerParts.magnet.rotation.z = THREE6.MathUtils.lerp(
          this.playerParts.magnet.rotation.z,
          0,
          Math.min(1, dt * 12)
        );
      }
    }
  }
  addOrbitalScrap(kind, silentDiscovery = false) {
    if (this.orbitalScraps.length >= this.getMaxArmor()) return;
    this.noScrapTimer = 0;
    const cfg = SALVAGE_DEFS[kind];
    const mesh = this.createStyledScrapMesh(kind, cfg.orbitScale);
    this.scene.add(mesh);
    this.orbitalScraps.push({
      kind,
      mesh,
      spinPhase: Math.random() * Math.PI * 2
    });
    if (!this.discoveredSalvage.has(kind)) {
      this.discoveredSalvage.add(kind);
      if (!silentDiscovery && this.mode === "open_world") {
        this.score += 35;
        this.showToast(`\u5716\u9451\u89E3\u9396\uFF1A${cfg.name}\uFF08${cfg.roleLabel}\uFF09\uFF01`, 2.2);
        void this.saveOpenWorldNow();
      }
    }
    if (this.orbitalScraps.length === 1) {
      this.selectedIndex = 0;
    } else {
      this.selectedIndex = Math.max(0, Math.min(this.selectedIndex, this.orbitalScraps.length - 1));
    }
  }
  cycleScrap() {
    const count = this.orbitalScraps.length;
    if (count === 0) {
      this.sound.play("empty", 0.45);
      return;
    }
    if (count === 1) {
      this.selectedIndex = 0;
      this.sound.play("ui_click", 0.5, 0.1);
      this.emitHud();
      return;
    }
    const currentKind = this.orbitalScraps[this.selectedIndex]?.kind;
    let nextIdx = (this.selectedIndex + 1) % count;
    const matchesFilter = (k) => this.activeFamilyFilter === "all" || SALVAGE_DEFS[k].family === this.activeFamilyFilter;
    for (let offset = 1; offset < count; offset++) {
      const candidate = (this.selectedIndex + offset) % count;
      const candKind = this.orbitalScraps[candidate].kind;
      if (candKind !== currentKind && matchesFilter(candKind)) {
        nextIdx = candidate;
        break;
      }
    }
    this.selectedIndex = nextIdx;
    const sel = this.orbitalScraps[this.selectedIndex];
    this.sound.play("ui_click", 0.72, 0.12);
    this.vfx.spawnSparks(
      sel.mesh.position.x,
      sel.mesh.position.y + 0.15,
      sel.mesh.position.z,
      SALVAGE_DEFS[sel.kind].sparkHex,
      5,
      3.8
    );
    this.emitHud();
  }
  updateOrbitals(dt) {
    const count = this.orbitalScraps.length;
    if (count === 0) {
      this.selectedOrbitHalo.visible = false;
      return;
    }
    this.selectedIndex = Math.max(0, Math.min(this.selectedIndex, count - 1));
    const rpx = this.toRenderX(this.px);
    const rpz = this.toRenderZ(this.pz);
    for (let i = 0; i < count; i++) {
      const o = this.orbitalScraps[i];
      const cfg = SALVAGE_DEFS[o.kind];
      const isSelected = i === this.selectedIndex;
      o.spinPhase += dt * (o.kind === "cog" || o.kind === "fan_blade" ? 5.2 : 2.4);
      const baseAngle = this.elapsed * 2 + i / Math.max(1, count) * Math.PI * 2;
      const ringRadius = (isSelected ? 1.66 : 1.34) + (cfg.weight >= 4 ? 0.14 : 0);
      const ox = rpx + Math.cos(baseAngle) * ringRadius;
      const oz = rpz + Math.sin(baseAngle) * ringRadius;
      const oy = this.py + this.playerJumpY + (isSelected ? 1.05 : 0.84) + Math.sin(this.elapsed * 3.5 + i) * 0.11;
      o.mesh.position.set(ox, oy, oz);
      if (o.kind === "cog" || o.kind === "fan_blade" || o.kind === "bearing") {
        o.mesh.rotation.set(Math.PI * 0.15, o.spinPhase, 0);
      } else if (o.kind === "door" || o.kind === "brake_disc") {
        o.mesh.rotation.set(0, -baseAngle + Math.PI / 2, Math.sin(o.spinPhase * 0.6) * 0.12);
      } else {
        o.mesh.rotation.set(o.spinPhase * 0.45, -baseAngle + Math.PI / 2, Math.sin(o.spinPhase) * 0.25);
      }
      const pulse = isSelected ? 1.15 + Math.sin(this.elapsed * 10) * 0.06 : 1;
      o.mesh.scale.setScalar(cfg.orbitScale * pulse);
      if (isSelected) {
        this.selectedOrbitHalo.visible = true;
        this.selectedOrbitHalo.position.set(ox, oy - 0.12, oz);
        const haloMat = this.selectedOrbitHalo.material;
        haloMat.color.setHex(cfg.sparkHex);
        this.selectedOrbitHalo.scale.setScalar(cfg.orbitScale * (1.25 + Math.sin(this.elapsed * 9) * 0.12));
      }
    }
  }
  findAimTarget() {
    let nearest = null;
    let bestDist = 19;
    for (const e of this.enemies) {
      if (e.aiState === "burrowed") continue;
      const d = Math.hypot(e.x - this.px, e.z - this.pz);
      if (d < bestDist) {
        bestDist = d;
        nearest = e;
      }
    }
    if (nearest) {
      const dx = nearest.x - this.px;
      const dz = nearest.z - this.pz;
      const len = Math.hypot(dx, dz) || 1;
      return { enemy: nearest, dirX: dx / len, dirZ: dz / len };
    }
    if (this.mouseAimActive) {
      const dx = this.mouseGround.x - this.px;
      const dz = this.mouseGround.z - this.pz;
      const len = Math.hypot(dx, dz);
      if (len > 0.4) {
        return { enemy: null, dirX: dx / len, dirZ: dz / len };
      }
    }
    return { enemy: null, dirX: Math.sin(this.pFacing), dirZ: Math.cos(this.pFacing) };
  }
  updateAimReticle() {
    const aim = this.findAimTarget();
    if (aim.enemy && this.orbitalScraps.length > 0) {
      this.aimReticle.visible = true;
      this.aimReticle.position.set(this.toRenderX(aim.enemy.x), 0.1, this.toRenderZ(aim.enemy.z));
      const pulse = aim.enemy.radius * (1.2 + Math.sin(this.elapsed * 10) * 0.08);
      this.aimReticle.scale.setScalar(pulse);
    } else {
      this.aimReticle.visible = false;
    }
  }
  fireSelectedScrap() {
    if (this.screen !== "playing") return;
    if (this.fireCooldownTimer > 0) return;
    if (this.orbitalScraps.length === 0) {
      this.noScrapTimer = 2;
      if (this.emptyCooldown <= 0) {
        this.emptyCooldown = 0.28;
        this.sound.play("empty", 0.75);
        this.vfx.spawnSparks(this.toRenderX(this.px), 1 + this.py, this.toRenderZ(this.pz), 16735053, 5, 4);
      }
      this.emitHud();
      return;
    }
    this.selectedIndex = Math.max(0, Math.min(this.selectedIndex, this.orbitalScraps.length - 1));
    const spent = this.orbitalScraps.splice(this.selectedIndex, 1)[0];
    if (this.orbitalScraps.length > 0) {
      this.selectedIndex = this.selectedIndex % this.orbitalScraps.length;
    } else {
      this.selectedIndex = 0;
    }
    const cfg = SALVAGE_DEFS[spent.kind];
    this.fireCooldownTimer = cfg.fireCooldown * (this.overloadTimer>0?.48:1);
    const aim = this.findAimTarget();
    this.pFacing = Math.atan2(aim.dirX, aim.dirZ);
    this.throwAnimTimer = 0.18;
    const rpx = this.toRenderX(this.px);
    const rpz = this.toRenderZ(this.pz);
    if (spent.kind === "spring") {
      this.playerJumpVy = 14.5;
      this.springLeaping = true;
      this.px += aim.dirX * 2.4;
      this.pz += aim.dirZ * 2.4;
      this.activeEffectLabel = "\u5F48\u7C27\u9AD8\u8E8D\u885D\u64CA\uFF01";
      this.activeEffectTimer = 1.6;
      this.vfx.spawnRing(rpx, rpz, 16751206, 3.8, 0.35);
      for (const e of [...this.enemies]) {
        const d = Math.hypot(e.x - this.px, e.z - this.pz);
        if (d < 4.2) {
          this.damageEnemy(e, Math.round(cfg.damage * this.throwDamageMult), e.x - this.px, e.z - this.pz, 10.5, "spring");
        }
      }
    } else if (spent.kind === "conveyor_motor") {
      this.turboTimer = 2.8;
      this.activeEffectLabel = "\u99AC\u9054\u6E26\u8F2A\u52A0\u901F\uFF01";
      this.activeEffectTimer = 2.8;
      this.vfx.spawnRing(rpx, rpz, 15906565, 3.2, 0.32);
    } else if (spent.kind === "antenna_mast") {
      this.activeEffectLabel = "\u5929\u7DDA\u6383\u63CF\u8108\u885D\uFF01";
      this.activeEffectTimer = 1.8;
      this.vfx.spawnRing(rpx, rpz, 5688562, 7.5, 0.45);
      if (this.antennaHealCooldown <= 0 && this.lives < this.getMaxLives()) {
        this.antennaHealCooldown = 12;
        this.lives = Math.min(this.getMaxLives(), this.lives + 1);
        this.showToast("\u5929\u7DDA\u4FEE\u5FA9\u8108\u885D\uFF1A\u8010\u4E45 +1\uFF01", 1.6);
      }
      this.advancePuzzleByShot(this.px, this.pz, "antenna_mast");
    } else if (spent.kind === "fan_blade") {
      this.activeEffectLabel = "\u98A8\u6247\u8FF4\u65CB\u65AC\uFF01";
      this.activeEffectTimer = 1.5;
    } else if (spent.kind === "battery_cell") {
      this.activeEffectLabel = "\u96FB\u6C60\u4F9B\u96FB\u904E\u8F09\uFF01";
      this.activeEffectTimer = 1.6;
      if (this.mode === "open_world" && this.tryPowerNearbySocket(true, this.px, this.pz)) {
        this.emitHud();
        return;
      }
    } else if (spent.kind === "storm_coil") {
      this.activeEffectLabel = "\u9023\u9396\u9583\u96FB\uFF01";
      this.activeEffectTimer = 1.6;
    } else if (spent.kind === "steel_plate") {
      this.activeEffectLabel = "\u92FC\u677F\u67B6\u6A4B\u91CD\u64CA\uFF01";
      this.activeEffectTimer = 1.6;
    } else if (spent.kind === "rubber_insulator") {
      this.jammedTimer = 0;
      this.activeEffectLabel = "\u6A61\u81A0\u7D55\u7DE3\u9EBB\u75FA\u5F48\uFF01";
      this.activeEffectTimer = 1.6;
    } else if (spent.kind === "pressure_can") {
      this.activeEffectLabel = "\u9AD8\u58D3\u6C23\u7206\uFF01";
      this.activeEffectTimer = 1.6;
    } else if (spent.kind === "anchor" || spent.kind === "crane_hook" || spent.kind === "pulley") {
      this.activeEffectLabel = `${cfg.name}\u30FB${cfg.roleLabel}`;
      this.activeEffectTimer = 1.5;
    }
    const projMesh = spent.mesh;
    projMesh.scale.setScalar(cfg.projScale);
    const speed = cfg.projSpeed * this.throwSpeedMult;
    const startX = this.px + aim.dirX * 1.05;
    const startZ = this.pz + aim.dirZ * 1.05;
    projMesh.position.set(this.toRenderX(startX), 0.85 + this.py + this.playerJumpY, this.toRenderZ(startZ));
    const isRicochet = spent.kind === "cog" || spent.kind === "bearing";
    const isLinearHeavy = spent.kind === "door" || spent.kind === "rail_segment" || spent.kind === "steel_plate";
    const isBoomerang = spent.kind === "fan_blade";
    const projLife = isBoomerang ? 1.55 : isRicochet ? 1.75 : spent.kind === "steel_plate" ? 0.45 : spent.kind === "rubber_insulator" ? 0.65 : spent.kind === "crane_hook" ? 1.45 : isLinearHeavy ? 1.18 : 1.2;
    this.projectiles.push({
      kind: spent.kind,
      mesh: projMesh,
      x: startX,
      y: 0.85 + this.py + this.playerJumpY,
      z: startZ,
      vx: aim.dirX * speed,
      vz: aim.dirZ * speed,
      damage: Math.round(cfg.damage * this.throwDamageMult),
      hitRadius: cfg.hitRadius,
      knockback: cfg.knockback,
      life: projLife,
      maxLife: projLife,
      splashRadius: spent.kind === "pressure_can" ? 4.2 : spent.kind === "battery_cell" || spent.kind === "ballast_plate" || spent.kind === "anchor" || spent.kind === "steel_plate" ? 3.2 : this.throwSplashRadius,
      pierceLeft: isRicochet ? 2+this.pierceUpgrade : isLinearHeavy || isBoomerang ? 99 : this.pierceUpgrade,
      ricochetsLeft: isRicochet ? 2 : 0,
      hitEnemyIds: /* @__PURE__ */ new Set(),
      sweepTrailTimer: 0,
      isBoomerang,
      returning: false
    });
    this.sound.play("throw", cfg.weight >= 4 ? 0.95 : 0.8, cfg.weight <= 1 ? 0.14 : 0.06);
    this.vfx.spawnSparks(this.toRenderX(startX), 0.9 + this.py, this.toRenderZ(startZ), cfg.sparkHex, cfg.weight >= 4 ? 10 : 6, 5.5);
    if (isLinearHeavy) {
      this.vfx.spawnSweepStreak(
        this.toRenderX(startX + aim.dirX * 1.2),
        this.toRenderZ(startZ + aim.dirZ * 1.2),
        Math.atan2(aim.dirX, aim.dirZ),
        3.4,
        2.6,
        cfg.sparkHex,
        0.26
      );
    }
    if (this.mode === "classic" && this.tutorialStep === 3) {
      this.tutorialStep = 4;
      this.startWave(1);
    }
    this.emitHud();
  }
  updateProjectiles(dt) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      if (p.isBoomerang) {
        if (!p.returning && p.life < p.maxLife * 0.52) {
          p.returning = true;
          p.hitEnemyIds.clear();
        }
        if (p.returning) {
          const dx = this.px - p.x;
          const dz = this.pz - p.z;
          const d = Math.hypot(dx, dz) || 1;
          p.vx = THREE6.MathUtils.lerp(p.vx, dx / d * 24, Math.min(1, dt * 8));
          p.vz = THREE6.MathUtils.lerp(p.vz, dz / d * 24, Math.min(1, dt * 8));
          if (d < 1.35) {
            this.scene.remove(p.mesh);
            this.projectiles.splice(i, 1);
            this.addOrbitalScrap("fan_blade", true);
            this.sound.play("snap", 0.7);
            continue;
          }
        }
      }
      p.x += p.vx * dt;
      p.z += p.vz * dt;
      const rx = this.toRenderX(p.x);
      const rz = this.toRenderZ(p.z);
      p.mesh.position.set(rx, p.y, rz);
      if (p.kind === "cog" || p.kind === "fan_blade" || p.kind === "bearing") {
        p.mesh.rotation.y += dt * 26;
        p.mesh.rotation.x = 0.15;
      } else if (p.kind === "door" || p.kind === "rail_segment") {
        p.mesh.rotation.y = Math.atan2(p.vx, p.vz);
        p.mesh.rotation.z = Math.sin(this.elapsed * 20) * 0.12;
        p.sweepTrailTimer -= dt;
        if (p.sweepTrailTimer <= 0) {
          p.sweepTrailTimer = 0.065;
          this.vfx.spawnSweepStreak(rx, rz, Math.atan2(p.vx, p.vz), 3, 1.3, SALVAGE_DEFS[p.kind].sparkHex, 0.22);
        }
      } else {
        p.mesh.rotation.y += dt * 18;
        p.mesh.rotation.x += dt * 12;
      }
      for (let mIdx = this.enemyMines.length - 1; mIdx >= 0; mIdx--) {
        const mine = this.enemyMines[mIdx];
        if (Math.hypot(mine.x - p.x, mine.z - p.z) < p.hitRadius + 0.85) {
          this.scene.remove(mine.mesh);
          this.enemyMines.splice(mIdx, 1);
          this.vfx.spawnSparks(this.toRenderX(mine.x), 0.5, this.toRenderZ(mine.z), 16758070, 10, 6);
          this.sound.play("hit", 0.55);
        }
      }
      let consumed = false;
      for (const e of [...this.enemies]) {
        if (e.aiState === "burrowed" || p.hitEnemyIds.has(e.id)) continue;
        const d = Math.hypot(e.x - p.x, e.z - p.z);
        if (d <= e.radius + p.hitRadius) {
          p.hitEnemyIds.add(e.id);
          this.damageEnemy(e, p.damage, p.vx, p.vz, p.knockback, p.kind);
          if (p.kind === "storm_coil" || p.kind === "copper_spool") {
            let chains = p.kind === "storm_coil" ? 3 : 1;
            let lastX = e.x;
            let lastZ = e.z;
            for (const other of [...this.enemies]) {
              if (chains <= 0 || other === e || other.aiState === "burrowed") continue;
              if (Math.hypot(other.x - lastX, other.z - lastZ) < 8.5) {
                chains--;
                this.vfx.drawMagnetArc(
                  this.toRenderX(lastX),
                  1,
                  this.toRenderZ(lastZ),
                  this.toRenderX(other.x),
                  1,
                  this.toRenderZ(other.z),
                  this.elapsed,
                  12755967
                );
                this.damageEnemy(other, Math.round(p.damage * 0.65), other.x - lastX, other.z - lastZ, 4, p.kind);
                lastX = other.x;
                lastZ = other.z;
              }
            }
          }
          if (p.kind === "crane_hook" || p.kind === "pulley") {
            this.vfx.drawMagnetArc(
              this.toRenderX(this.px),
              0.9,
              this.toRenderZ(this.pz),
              this.toRenderX(e.x),
              0.9,
              this.toRenderZ(e.z),
              this.elapsed,
              16770181
            );
          }
          if (p.splashRadius > 0) {
            this.vfx.spawnRing(rx, rz, SALVAGE_DEFS[p.kind].sparkHex, p.splashRadius * 1.05, 0.3);
            for (const other of [...this.enemies]) {
              if (other === e || other.aiState === "burrowed") continue;
              const sd = Math.hypot(other.x - p.x, other.z - p.z);
              if (sd <= p.splashRadius + other.radius) {
                this.damageEnemy(
                  other,
                  Math.round(p.damage * 0.55),
                  other.x - p.x,
                  other.z - p.z,
                  p.knockback * 0.7,
                  p.kind
                );
              }
            }
          }
          if (p.kind === "cog" || p.kind === "bearing") {
            this.vfx.spawnSparks(rx, 0.95, rz, SALVAGE_DEFS[p.kind].sparkHex, 12, 9);
            this.vfx.spawnRing(rx, rz, SALVAGE_DEFS[p.kind].sparkHex, 2, 0.24);
            if (p.pierceLeft > 0) {
              p.pierceLeft--;
              let nextTarget = null;
              let bestDist = 11;
              for (const cand of this.enemies) {
                if (p.hitEnemyIds.has(cand.id) || cand.aiState === "burrowed") continue;
                const cd = Math.hypot(cand.x - p.x, cand.z - p.z);
                if (cd < bestDist) {
                  bestDist = cd;
                  nextTarget = cand;
                }
              }
              if (nextTarget && p.ricochetsLeft > 0) {
                p.ricochetsLeft--;
                const spd = Math.hypot(p.vx, p.vz) || 22;
                const ndx = nextTarget.x - p.x;
                const ndz = nextTarget.z - p.z;
                const nlen = Math.hypot(ndx, ndz) || 1;
                p.vx = ndx / nlen * spd;
                p.vz = ndz / nlen * spd;
              }
            } else {
              consumed = true;
              break;
            }
          } else if (p.kind === "door" || p.kind === "rail_segment" || p.kind === "steel_plate" || p.isBoomerang) {
            this.vfx.spawnRing(rx, rz, SALVAGE_DEFS[p.kind].sparkHex, 2.2, 0.25);
          } else if(p.pierceLeft>0) {
            p.pierceLeft--;
            this.vfx.spawnRing(rx,rz,0x9effe8,1.4,.22);
          } else {
            consumed = true;
            break;
          }
        }
      }
      let outOfBounds = false;
      if (this.mode === "classic") {
        const distFromOrigin = Math.hypot(p.x, p.z);
        outOfBounds = distFromOrigin > ARENA_RADIUS + 0.35;
        if (!consumed && outOfBounds && (p.kind === "cog" || p.kind === "bearing") && p.ricochetsLeft > 0) {
          p.ricochetsLeft--;
          const nx = p.x / (distFromOrigin || 1);
          const nz = p.z / (distFromOrigin || 1);
          const dot = p.vx * nx + p.vz * nz;
          p.vx -= 2 * dot * nx;
          p.vz -= 2 * dot * nz;
          p.x = nx * (ARENA_RADIUS - 0.3);
          p.z = nz * (ARENA_RADIUS - 0.3);
          this.vfx.spawnSparks(this.toRenderX(p.x), 0.85, this.toRenderZ(p.z), 16769098, 12, 8.5);
          this.sound.play("hit", 0.55, 0.18);
          continue;
        }
      } else {
        const obHit = this.openWorld.resolveCircleObstacles(p.x, p.z, 0.45);
        if (obHit.hit) {
          if ((p.kind === "cog" || p.kind === "bearing") && p.ricochetsLeft > 0) {
            p.ricochetsLeft--;
            p.vx = -p.vx * 0.9;
            p.vz = -p.vz * 0.9;
            p.x = obHit.x;
            p.z = obHit.z;
            this.vfx.spawnSparks(this.toRenderX(p.x), 0.85, this.toRenderZ(p.z), 16769098, 12, 8.5);
            this.sound.play("hit", 0.55, 0.18);
            continue;
          } else {
            outOfBounds = true;
          }
        }
      }
      if (consumed || outOfBounds || p.life <= 0) {
        this.advancePuzzleByShot(p.x, p.z, p.kind);
        if (this.mode === "open_world") {
          if (p.kind === "battery_cell") {
            this.tryPowerNearbySocket(true, p.x, p.z);
          }
          this.tryDismantleNearbyCar(false, p.x, p.z);
        }
        const dropChunk = this.mode === "open_world" ? chunkKey(worldToChunk(p.x, p.z).cx, worldToChunk(p.x, p.z).cz) : void 0;
        if (this.mode === "open_world" && (p.kind === "steel_plate" || p.kind === "rubber_insulator")) {
          this.placePhysicalPlate(p.kind, p.x, p.z);
          this.vfx.spawnRing(this.toRenderX(p.x), this.toRenderZ(p.z), SALVAGE_DEFS[p.kind].sparkHex, 2.5, 0.3);
          this.sound.play("snap", 0.8);
          this.showToast(
            p.kind === "steel_plate" ? "\u92FC\u677F\u5DF2\u92EA\u8A2D\u65BC\u5730\u9762\uFF08\u53EF\u7576\u6A4B\u6881\uFF0F\u64CB\u885D\u92D2\uFF09\uFF01" : "\u6A61\u81A0\u7D55\u7DE3\u588A\u5DF2\u92EA\u8A2D\u65BC\u5730\u9762\uFF08\u5B89\u5168\u901A\u904E\u5E36\u96FB\u5340\uFF09\uFF01",
            1.8
          );
        } else if (outOfBounds && this.mode === "classic") {
          this.vfx.spawnSparks(rx, 0.8, rz, SALVAGE_DEFS[p.kind].sparkHex, 6, 4.5);
          this.sound.play("hit", 0.45);
          const len = Math.hypot(p.x, p.z) || 1;
          this.spawnLooseScrap(
            p.kind,
            p.x / len * (ARENA_RADIUS - 1.3),
            p.z / len * (ARENA_RADIUS - 1.3),
            -p.vx * 0.2,
            -p.vz * 0.2,
            4
          );
        } else {
          this.spawnLooseScrap(
            p.kind,
            p.x,
            p.z,
            (Math.random() - 0.5) * 5.5,
            (Math.random() - 0.5) * 5.5,
            4.2,
            0,
            dropChunk
          );
        }
        this.scene.remove(p.mesh);
        this.projectiles.splice(i, 1);
      }
    }
  }
  spawnEnemyMine(x, z) {
    if (this.enemyMines.length >= 6) return;
    const g = new THREE6.Group();
    const core = new THREE6.Mesh(
      new THREE6.CylinderGeometry(0.45, 0.52, 0.3, 12),
      new THREE6.MeshStandardMaterial({ color: 4859205, roughness: 0.45 })
    );
    core.position.y = 0.16;
    g.add(core);
    const bulb = new THREE6.Mesh(
      new THREE6.SphereGeometry(0.22, 10, 8),
      new THREE6.MeshBasicMaterial({ color: 16729943 })
    );
    bulb.position.y = 0.36;
    g.add(bulb);
    const ringGeo = new THREE6.RingGeometry(2.4, 2.75, 28);
    ringGeo.rotateX(-Math.PI / 2);
    const ring = new THREE6.Mesh(
      ringGeo,
      new THREE6.MeshBasicMaterial({ color: 16735030, transparent: true, opacity: 0.55, side: THREE6.DoubleSide, depthWrite: false })
    );
    ring.position.y = 0.05;
    g.add(ring);
    g.position.set(this.toRenderX(x), 0, this.toRenderZ(z));
    this.scene.add(g);
    this.enemyMines.push({ mesh: g, x, z, timer: 3.2, radius: 2.75 });
  }
  updateEnemyMines(dt) {
    for (let i = this.enemyMines.length - 1; i >= 0; i--) {
      const m = this.enemyMines[i];
      m.timer -= dt;
      m.mesh.position.set(this.toRenderX(m.x), 0, this.toRenderZ(m.z));
      const pulse = 1 + Math.sin(this.elapsed * 18) * 0.12;
      m.mesh.scale.set(pulse, 1, pulse);
      const dist = Math.hypot(this.px - m.x, this.pz - m.z);
      if (m.timer <= 0 || dist < 1.25) {
        this.scene.remove(m.mesh);
        this.enemyMines.splice(i, 1);
        this.vfx.spawnRing(this.toRenderX(m.x), this.toRenderZ(m.z), 16735030, m.radius * 1.15, 0.35);
        this.vfx.spawnSparks(this.toRenderX(m.x), 0.5, this.toRenderZ(m.z), 16758070, 12, 7);
        this.sound.play("boss_slam", 0.45, 0.3);
        if (dist < m.radius && this.playerJumpY < 0.7) {
          this.onPlayerHit(m.x, m.z, false);
        }
      }
    }
  }
  damageEnemy(e, baseDmg, dirX, dirZ, knockback, sourceKind) {
    const isOverload = sourceKind === "battery_cell" || sourceKind === "storm_coil";
    const isInsulate = sourceKind === "rubber_insulator";
    const isElectricEnemy = e.kind === "coil_bot" || e.kind === "jammer" || e.kind === "orbit_shield";
    const isHeavy = sourceKind === "door" || sourceKind === "rail_segment" || sourceKind === "ballast_plate" || sourceKind === "anchor" || sourceKind === "pressure_can" || sourceKind === "steel_plate";
    let shieldMult = 1;
    if (e.kind === "orbit_shield" && e.shieldActive) {
      if (isOverload || isHeavy || isInsulate) {
        e.shieldActive = false;
        e.aiState = "staggered";
        e.stateTimer = isInsulate ? 2.8 : 2;
        this.sound.play("armor_break", 0.85);
        this.vfx.spawnRing(this.toRenderX(e.x), this.toRenderZ(e.z), 4577535, 2.8, 0.32);
        this.showToast(isInsulate ? "\u7D55\u7DE3\u65B7\u96FB\uFF01\u80FD\u91CF\u8B77\u76FE\u74E6\u89E3\uFF01" : "\u80FD\u91CF\u8B77\u76FE\u64CA\u788E\uFF01", 1.4);
      } else {
        shieldMult = 0.4;
      }
    }
    const insulateBonus = isInsulate && isElectricEnemy ? 1.65 : 1;
    const mult = (e.aiState === "vulnerable" ? 1.5 : e.aiState === "staggered" ? 1.4 : 1) * shieldMult * insulateBonus;
    const finalDmg = Math.max(4, Math.round(baseDmg * mult));
    e.hp -= finalDmg;
    e.hitFlash = 0.16;
    const len = Math.hypot(dirX, dirZ) || 1;
    const kbScale = e.kind === "boss" ? 0.22 : e.kind === "crane_guard" ? 0.4 : 1;
    e.vx += dirX / len * knockback * kbScale;
    e.vz += dirZ / len * knockback * kbScale;
    const causesStun = isOverload || isInsulate || sourceKind === "anchor" || sourceKind === "steel_plate" || sourceKind === "door" && (e.kind === "charger" || e.kind === "rammer") || sourceKind === "brake_disc" && (e.kind === "charger" || e.kind === "rammer");
    if (causesStun && e.kind !== "boss" && e.hp > 0) {
      this.disposeEnemyTelegraph(e);
      e.aiState = "staggered";
      e.stateTimer = isInsulate && isElectricEnemy ? 3.2 : sourceKind === "anchor" ? 2.6 : 2.1;
      this.sound.play("armor_break", 0.78, 0.12);
      this.vfx.spawnSparks(this.toRenderX(e.x), 1.1, this.toRenderZ(e.z), 16770142, 12, 8);
      this.vfx.spawnRing(this.toRenderX(e.x), this.toRenderZ(e.z), 5439448, 2.4, 0.32);
      if (sourceKind === "door" || sourceKind === "steel_plate") {
        this.showToast(`${SALVAGE_DEFS[sourceKind].name}\u91CD\u64CA\uFF01\u6575\u6A5F\u9677\u5165\u6688\u7729\uFF01`, 1.5);
      } else if (isInsulate) {
        this.showToast(isElectricEnemy ? "\u6A61\u81A0\u7D55\u7DE3\u77ED\u8DEF\uFF01\u96FB\u7CFB\u6575\u6A5F\u6DF1\u5EA6\u9EBB\u75FA\uFF01" : "\u7D55\u7DE3\u9AD4\u649E\u64CA\u9707\u6688\uFF01", 1.5);
      } else if (isOverload) {
        this.showToast("\u96FB\u78C1\u904E\u8F09\uFF01\u6575\u6A5F\u9EBB\u75FA\uFF01", 1.4);
      } else if (sourceKind === "brake_disc") {
        this.showToast("\u715E\u8ECA\u789F\u76E4\u6025\u715E\u5236\u52D5\uFF01", 1.4);
      }
    }
    if (e.kind === "scavenger" || e.kind === "can_thief") {
      if (e.carriedScrap) {
        const dropped = e.carriedScrap;
        e.carriedScrap = null;
        if (e.carriedMesh) {
          this.scene.remove(e.carriedMesh);
          e.carriedMesh = void 0;
        }
        this.spawnLooseScrap(
          dropped,
          e.x,
          e.z,
          (this.px - e.x) * 0.45,
          (this.pz - e.z) * 0.45,
          5.2
        );
        this.showToast("\u64CA\u4E2D\u5077\u7F50\u6575\u6A5F\uFF01\u596A\u56DE\u5EE2\u9435\uFF01", 1.4);
      } else if (e.dropHitCooldown <= 0 && e.hp > 0) {
        e.dropHitCooldown = 1.4;
        const dropKind = Math.random() < 0.65 ? "can" : "cog";
        this.spawnLooseScrap(
          dropKind,
          e.x,
          e.z,
          (Math.random() - 0.5) * 5,
          (Math.random() - 0.5) * 5,
          4.8
        );
      }
      if (e.aiState === "steal_warn") {
        this.disposeEnemyTelegraph(e);
        e.aiState = "chase";
        e.stateTimer = 1.1;
      }
    }
    this.sound.play("hit", 0.8);
    this.vfx.spawnSparks(
      this.toRenderX(e.x),
      1,
      this.toRenderZ(e.z),
      e.aiState === "vulnerable" || e.aiState === "staggered" ? 16770142 : 16742229,
      10,
      7.5
    );
    this.vfx.spawnRing(this.toRenderX(e.x), this.toRenderZ(e.z), 16769154, e.radius * 1.4, 0.24);
    this.score += e.aiState === "vulnerable" ? 35 : 20;
    if (e.hp <= 0) {
      this.killEnemy(e);
    }
  }
  killEnemy(e) {
    const idx = this.enemies.indexOf(e);
    if (idx >= 0) this.enemies.splice(idx, 1);
    const dropChunk = this.mode === "open_world" ? e.chunkKey || chunkKey(worldToChunk(e.x, e.z).cx, worldToChunk(e.x, e.z).cz) : void 0;
    if (e.carriedScrap) {
      this.spawnLooseScrap(e.carriedScrap, e.x, e.z, 0, 0, 5.2, 0, dropChunk);
      e.carriedScrap = null;
    }
    this.removeEnemyVisuals(e);
    if (e.kind === "splitter" && !e.splitChild && e.aiState !== "staggered" && this.enemies.length < MAX_OPEN_WORLD_ENEMIES) {
      for (const side of [-1, 1]) {
        this.spawnEnemy("scuttler", e.x + side * 1.1, e.z + 0.5, {
          chunkKey: e.chunkKey,
          hpOverride: 20,
          scaleOverride: 0.72
        });
      }
      this.showToast("\u5206\u88C2\u56DE\u6536\u6A5F\u5206\u88C2\u51FA\u5169\u53F0\u8FF7\u4F60\u722C\u884C\u6A5F\uFF01", 1.5);
    }
    this.kills++;
    const def = ENEMY_DEFS[e.kind];
    const bonus = e.bossLabel ? 260 : def ? def.scoreBonus : 100;
    this.score += bonus;
    this.sound.play("destroy", 0.85);
    this.vfx.spawnSparks(this.toRenderX(e.x), 1, this.toRenderZ(e.z), 16765030, 18, 9);
    this.vfx.spawnRing(this.toRenderX(e.x), this.toRenderZ(e.z), 5439448, e.radius * 2.4, 0.36);
    const dropCount = e.kind === "boss" ? 5 : e.bossLabel ? 3 : 2;
    const ch = worldToChunk(e.x, e.z);
    const distId = this.mode === "open_world" ? getDistrictAtChunk(ch.cx, ch.cz) : "workshop";
    for (let i = 0; i < dropCount; i++) {
      const ang = i / dropCount * Math.PI * 2 + Math.random();
      const dropKind = e.stormElite && Math.random()<.68 ? ["storm_coil","antenna_mast","rubber_insulator"][i%3]
        : this.mode === "open_world" ? pickRegionalScrapKind(distId, Math.random) : SCRAP_KINDS[i % 3];
      this.spawnLooseScrap(
        dropKind,
        e.x,
        e.z,
        Math.cos(ang) * 5.5,
        Math.sin(ang) * 5.5,
        5.5,
        0,
        dropChunk
      );
    }
    if (this.mode === "open_world") {
      if (e.kind === "boss") {
        this.bossStarsGroup.visible = false;
        this.bossExposedRing.visible = false;
        this.triggerShake(0.42, 0.35);
      }
      if (e.objectiveId) {
        const objDef = OBJECTIVE_DEFS.find((o) => o.id === e.objectiveId);
        if (objDef && !this.completedObjectives.has(objDef.id)) {
          if (objDef.type === "clear_waves") {
            const nextProg = (this.objectiveProgress.get(objDef.id) || 0) + 1;
            this.objectiveProgress.set(objDef.id, nextProg);
            if (nextProg >= objDef.target) {
              this.completeOpenWorldObjective(objDef);
            }
          } else if (objDef.type === "miniboss" || objDef.type === "boss") {
            this.completeOpenWorldObjective(objDef);
          }
        }
      } else if (e.chunkKey) {
        const [cxStr, czStr] = e.chunkKey.split(",");
        const cx = Number(cxStr);
        const cz = Number(czStr);
        if (!isCoreChunk(cx, cz) && !this.enemies.some((other) => other.chunkKey === e.chunkKey)) {
          this.frontierEncounterCooldown.set(e.chunkKey, this.elapsed + 35);
          this.score += 120;
          this.showToast(`\u7A0B\u5E8F\u908A\u5883\u5340\u584A (${cx}, ${cz}) \u906D\u9047\u6230\u5B8C\u6210\uFF01+120\u5206`, 2);
        }
      }
      return;
    }
    if (e.kind === "boss") {
      this.bossStarsGroup.visible = false;
      this.bossExposedRing.visible = false;
      this.triggerShake(0.42, 0.35);
      for (const rem of [...this.enemies]) {
        this.removeEnemyVisuals(rem);
      }
      this.enemies = [];
      this.pendingSpawns = [];
      this.finishRun(true);
    }
  }
  spawnEnemyAtEdge(kind) {
    let ang = Math.random() * Math.PI * 2;
    for (let attempt = 0; attempt < 5; attempt++) {
      const sx = Math.cos(ang) * (ARENA_RADIUS - 1.4);
      const sz = Math.sin(ang) * (ARENA_RADIUS - 1.4);
      if (Math.hypot(sx - this.px, sz - this.pz) > 6.5) {
        this.spawnEnemy(kind, sx, sz);
        return;
      }
      ang += 1.2;
    }
    this.spawnEnemy(
      kind,
      Math.cos(ang) * (ARENA_RADIUS - 1.4),
      Math.sin(ang) * (ARENA_RADIUS - 1.4)
    );
  }
  makeEnemyPoleMarker(pole) {
    let mat=this.enemyPoleLabels.get(pole);
    if(!mat){
      const canvas=document.createElement("canvas");canvas.width=canvas.height=64;
      const ctx=canvas.getContext("2d");
      ctx.fillStyle=pole==="N"?"#a43759":"#14618a";ctx.beginPath();ctx.arc(32,32,28,0,Math.PI*2);ctx.fill();
      ctx.lineWidth=4;ctx.strokeStyle="#fff5cf";ctx.stroke();ctx.font="bold 34px system-ui";
      ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle="#fff";ctx.fillText(pole,32,32);
      mat=new THREE6.SpriteMaterial({map:new THREE6.CanvasTexture(canvas),depthWrite:false});
      this.enemyPoleLabels.set(pole,mat);
    }
    const marker=new THREE6.Sprite(mat);
    marker.scale.setScalar(.62);marker.position.set(0,2.35,0);return marker;
  }
  spawnEnemy(kind, x, z, opts) {
    const def = ENEMY_DEFS[kind];
    let mesh;
    if (kind === "boss" || kind === "charger" || kind === "scavenger") {
      const modelKey = kind === "boss" ? "boss_crusher" : kind === "charger" ? "enemy_lunger" : "enemy_rusher";
      const scale = opts?.scaleOverride ?? (kind === "boss" ? 1.38 : kind === "charger" ? 1.16 : 0.84);
      mesh = this.assets.instantiate(modelKey, scale, true);
      this.applyEnemyTint(mesh, kind);
    } else {
      const scale = opts?.scaleOverride ?? 1.05;
      mesh = buildCustomEnemyMesh(kind, scale, this.assets);
    }
    mesh.position.set(this.toRenderX(x), 0, this.toRenderZ(z));
    this.scene.add(mesh);
    const maxHp = opts?.hpOverride ?? def.maxHp;
    const enemy = {
      id: this.nextEnemyId++,
      pole:this.nextEnemyId%2===0?"N":"S",
      stormElite:!!opts?.stormElite,
      kind,
      mesh,
      x,
      z,
      vx: 0,
      vz: 0,
      facing: Math.atan2(this.px - x, this.pz - z),
      hp: maxHp,
      maxHp,
      radius: opts?.scaleOverride ? def.radius * 1.2 : def.radius,
      speed: def.speed,
      hitFlash: 0,
      aiState: "chase",
      stateTimer: kind === "boss" ? 2.2 : 0.65,
      dirX: 0,
      dirZ: 1,
      carriedScrap: null,
      dropHitCooldown: 0,
      shieldActive: kind === "orbit_shield",
      strafeSign: Math.random() < 0.5 ? 1 : -1,
      actionCooldown: 1.8 + Math.random() * 1.4,
      chunkKey: opts?.chunkKey,
      objectiveId: opts?.objectiveId,
      bossLabel: opts?.bossLabel,
      parts: {
        body: mesh.getObjectByName("BodyPivot"),
        leftLeg: mesh.getObjectByName("LeftLegPivot") || mesh.getObjectByName("LeftWheelPivot"),
        rightLeg: mesh.getObjectByName("RightLegPivot") || mesh.getObjectByName("RightWheelPivot"),
        leftClaw: mesh.getObjectByName("LeftClawPivot"),
        rightClaw: mesh.getObjectByName("RightClawPivot"),
        spinner: mesh.getObjectByName("SpinnerPivot"),
        beacon: mesh.getObjectByName("BeaconBulb") || mesh.getObjectByName("BossSiren")
      }
    };
    this.vfx.spawnRing(this.toRenderX(x), this.toRenderZ(z), def.telegraphColor, enemy.radius * 2.2, 0.35);
    mesh.add(this.makeEnemyPoleMarker(enemy.pole));
    this.enemies.push(enemy);
  }
  // Distinct attack warning footprints with bright, clear colored boundaries + windup fill!
  setEnemyTelegraph(e, mode, radiusOrLen = 7, duration = 0.9) {
    this.disposeEnemyTelegraph(e);
    if (mode === "none") return;
    const group = new THREE6.Group();
    group.position.set(this.toRenderX(e.x), 0.07, this.toRenderZ(e.z));
    if (mode === "lane") {
      const width = e.kind === "boss" ? e.radius * 2.15 : e.radius * 2.05;
      const len = radiusOrLen;
      const fillColor = e.kind === "boss" ? 16723515 : 16738842;
      const borderColor = e.kind === "boss" ? 16770125 : 16773210;
      const fillMat = new THREE6.MeshBasicMaterial({
        color: fillColor,
        transparent: true,
        opacity: 0.3,
        side: THREE6.DoubleSide,
        depthWrite: false
      });
      const fillGeo = new THREE6.PlaneGeometry(width, len);
      fillGeo.rotateX(-Math.PI / 2);
      fillGeo.translate(0, 0, len * 0.5);
      const fillMesh = new THREE6.Mesh(fillGeo, fillMat);
      fillMesh.renderOrder = 2;
      group.add(fillMesh);
      const progMat = new THREE6.MeshBasicMaterial({
        color: fillColor,
        transparent: true,
        opacity: 0.56,
        side: THREE6.DoubleSide,
        depthWrite: false
      });
      const progGeo = new THREE6.PlaneGeometry(width * 0.88, len);
      progGeo.rotateX(-Math.PI / 2);
      progGeo.translate(0, 5e-3, len * 0.5);
      const progressMesh = new THREE6.Mesh(progGeo, progMat);
      progressMesh.scale.set(1, 1, 0.05);
      progressMesh.renderOrder = 3;
      group.add(progressMesh);
      const borderMat = new THREE6.MeshBasicMaterial({
        color: borderColor,
        transparent: true,
        opacity: 0.96,
        side: THREE6.DoubleSide,
        depthWrite: false
      });
      const bThick = 0.16;
      const addStrip = (w, h, ox, oz) => {
        const sg = new THREE6.PlaneGeometry(w, h);
        sg.rotateX(-Math.PI / 2);
        const sm = new THREE6.Mesh(sg, borderMat);
        sm.position.set(ox, 0.012, oz);
        sm.renderOrder = 4;
        group.add(sm);
      };
      addStrip(bThick, len, -width * 0.5, len * 0.5);
      addStrip(bThick, len, width * 0.5, len * 0.5);
      addStrip(width + bThick, bThick, 0, 0);
      addStrip(width + bThick, bThick, 0, len);
      group.rotation.y = Math.atan2(e.dirX, e.dirZ);
      this.scene.add(group);
      e.telegraph = {
        group,
        fillMat,
        borderMat,
        progressMesh,
        mode,
        duration,
        elapsed: 0,
        maxScale: 1
      };
    } else if (mode === "circle") {
      const r = radiusOrLen;
      const fillMat = new THREE6.MeshBasicMaterial({
        color: 16723515,
        transparent: true,
        opacity: 0.28,
        side: THREE6.DoubleSide,
        depthWrite: false
      });
      const discGeo = new THREE6.CircleGeometry(r, 48);
      discGeo.rotateX(-Math.PI / 2);
      const discMesh = new THREE6.Mesh(discGeo, fillMat);
      discMesh.renderOrder = 2;
      group.add(discMesh);
      const progMat = new THREE6.MeshBasicMaterial({
        color: 16734774,
        transparent: true,
        opacity: 0.54,
        side: THREE6.DoubleSide,
        depthWrite: false
      });
      const progGeo = new THREE6.CircleGeometry(r, 48);
      progGeo.rotateX(-Math.PI / 2);
      const progressMesh = new THREE6.Mesh(progGeo, progMat);
      progressMesh.position.y = 6e-3;
      progressMesh.scale.setScalar(0.12);
      progressMesh.renderOrder = 3;
      group.add(progressMesh);
      const borderMat = new THREE6.MeshBasicMaterial({
        color: 16770125,
        transparent: true,
        opacity: 0.98,
        side: THREE6.DoubleSide,
        depthWrite: false
      });
      const borderGeo = new THREE6.RingGeometry(r - 0.24, r + 0.04, 52);
      borderGeo.rotateX(-Math.PI / 2);
      const borderMesh = new THREE6.Mesh(borderGeo, borderMat);
      borderMesh.position.y = 0.014;
      borderMesh.renderOrder = 4;
      group.add(borderMesh);
      this.scene.add(group);
      e.telegraph = {
        group,
        fillMat,
        borderMat,
        progressMesh,
        mode,
        duration,
        elapsed: 0,
        maxScale: 1
      };
    } else if (mode === "steal") {
      const r = radiusOrLen;
      const fillMat = new THREE6.MeshBasicMaterial({
        color: 2025164,
        transparent: true,
        opacity: 0.24,
        side: THREE6.DoubleSide,
        depthWrite: false
      });
      const discGeo = new THREE6.CircleGeometry(r, 32);
      discGeo.rotateX(-Math.PI / 2);
      const disc = new THREE6.Mesh(discGeo, fillMat);
      disc.renderOrder = 2;
      group.add(disc);
      const borderMat = new THREE6.MeshBasicMaterial({
        color: 16772693,
        transparent: true,
        opacity: 0.96,
        side: THREE6.DoubleSide,
        depthWrite: false
      });
      const borderGeo = new THREE6.RingGeometry(r - 0.16, r, 36);
      borderGeo.rotateX(-Math.PI / 2);
      const border = new THREE6.Mesh(borderGeo, borderMat);
      border.position.y = 0.012;
      border.renderOrder = 4;
      group.add(border);
      this.scene.add(group);
      e.telegraph = {
        group,
        fillMat,
        borderMat,
        mode,
        duration,
        elapsed: 0,
        maxScale: 1
      };
    }
  }
  updateEnemyTelegraphVisual(e, dt) {
    const t = e.telegraph;
    if (!t) return;
    t.elapsed += dt;
    const p = Math.min(1, t.elapsed / Math.max(0.05, t.duration));
    const pulse = Math.abs(Math.sin(this.elapsed * 18));
    t.borderMat.opacity = 0.78 + pulse * 0.22;
    const rx = this.toRenderX(e.x);
    const rz = this.toRenderZ(e.z);
    if (t.mode === "lane" && t.progressMesh) {
      t.progressMesh.scale.set(1, 1, Math.max(0.05, p));
      t.group.position.set(rx, 0.07, rz);
    } else if (t.mode === "circle" && t.progressMesh) {
      t.progressMesh.scale.setScalar(0.12 + p * 0.88);
      t.group.position.set(rx, 0.07, rz);
    } else if (t.mode === "steal") {
      t.group.position.set(rx, 0.07, rz);
      t.group.scale.setScalar(0.88 + pulse * 0.14);
    }
  }
  updateEnemies(dt) {
    const linked=new Map(this.enemies.filter(e=>e.magneticLink).map(e=>[e.id,e]));
    for(const e of linked.values()){
      const link=e.magneticLink;if(!link)continue;
      const other=linked.get(link.id);link.remaining-=dt;
      if(!other||!other.magneticLink||link.remaining<=0){e.magneticLink=null;continue;}
      const dx=other.x-e.x,dz=other.z-e.z,d=Math.hypot(dx,dz)||.01;
      if(d<=e.radius+other.radius+.25&&e.id<other.id){
        e.magneticLink=other.magneticLink=null;
        this.vfx.spawnRing(this.toRenderX((e.x+other.x)/2),this.toRenderZ((e.z+other.z)/2),0xffd889,3,.3);
        this.damageEnemy(e,25,-dx,-dz,4,"can");this.damageEnemy(other,25,dx,dz,4,"can");
        this.showToast("磁吸撞爆！",1.2);
      }else{
        e.vx+=dx/d*44*dt;e.vz+=dz/d*44*dt;
        if(Math.floor(this.elapsed*12)!==Math.floor((this.elapsed-dt)*12)&&e.id<other.id)
          this.vfx.drawMagnetArc(this.toRenderX(e.x),1,this.toRenderZ(e.z),this.toRenderX(other.x),1,this.toRenderZ(other.z),this.elapsed,0x89eef7);
      }
    }
    for (const e of this.enemies) {
      const dx = this.px - e.x;
      const dz = this.pz - e.z;
      const dist = Math.hypot(dx, dz) || 1;
      const nx = dx / dist;
      const nz = dz / dist;
      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);
      if (e.dropHitCooldown > 0) e.dropHitCooldown = Math.max(0, e.dropHitCooldown - dt);
      if (e.telegraph) this.updateEnemyTelegraphVisual(e, dt);
      const aggroRange = e.objectiveId ? 34 : 20;
      if (this.mode === "open_world" && dist > aggroRange && e.aiState === "chase") {
        e.vx *= 0.9;
        e.vz *= 0.9;
      } else if (e.kind === "scavenger" || e.kind === "can_thief") {
        this.updateScavengerAI(e, dist, nx, nz, dt);
      } else if (e.kind === "charger") {
        this.updateChargerAI(e, dist, nx, nz, dt);
      } else if (e.kind === "boss") {
        this.updateBossAI(e, dx, dz, dist, nx, nz, dt);
      } else {
        this.updateV4EnemyAI(e, dist, nx, nz, dt);
      }
      if (this.mode === "open_world") {
        const cv = this.openWorld.getConveyorVelocityAt(e.x, e.z);
        e.x += (e.vx + cv.vx * 0.75) * dt;
        e.z += (e.vz + cv.vz * 0.75) * dt;
        const obs = this.openWorld.resolveCircleObstacles(e.x, e.z, e.radius);
        e.x = obs.x;
        e.z = obs.z;
        if (obs.hit && e.kind === "rammer" && e.aiState === "lunge") {
          e.vx = -e.vx * 0.75;
          e.vz = -e.vz * 0.75;
          this.vfx.spawnSparks(this.toRenderX(e.x), 0.7, this.toRenderZ(e.z), 15906565, 8, 5);
        }
        if (obs.hit && e.kind === "boss" && e.aiState === "charging") {
          e.aiState = "vulnerable";
          e.stateTimer = 2.6;
          this.triggerShake(0.3, 0.22);
          this.sound.play("boss_slam", 0.85);
          this.vfx.spawnSparks(this.toRenderX(e.x), 1.2, this.toRenderZ(e.z), 16770142, 14, 7);
        }
        const sdx = e.x - WORKSHOP_CENTER_X;
        const sdz = e.z - WORKSHOP_CENTER_Z;
        const sdist = Math.hypot(sdx, sdz) || 0.01;
        if (sdist < 11.8) {
          e.x = WORKSHOP_CENTER_X + sdx / sdist * 11.8;
          e.z = WORKSHOP_CENTER_Z + sdz / sdist * 11.8;
        }
      } else {
        e.x += e.vx * dt;
        e.z += e.vz * dt;
        const er = Math.hypot(e.x, e.z);
        const maxER = ARENA_RADIUS - e.radius * 0.65;
        if (er > maxER) {
          e.x *= maxER / er;
          e.z *= maxER / er;
          if (e.kind === "boss" && e.aiState === "charging") {
            e.aiState = "vulnerable";
            e.stateTimer = 2.6;
            this.triggerShake(0.3, 0.22);
            this.sound.play("boss_slam", 0.85);
            this.vfx.spawnSparks(e.x, 1.2, e.z, 16770142, 14, 7);
          }
        }
      }
      const pMinDist = e.radius + (e.kind === "boss" ? 1.05 : 0.74);
      const pDx = e.x - this.px;
      const pDz = e.z - this.pz;
      const pDist = Math.hypot(pDx, pDz) || 0.01;
      if (pDist < pMinDist) {
        const push = pMinDist - pDist;
        const snx = pDx / pDist;
        const snz = pDz / pDist;
        if (e.kind === "boss") {
          this.px -= snx * push;
          this.pz -= snz * push;
        } else {
          e.x += snx * push * 0.75;
          e.z += snz * push * 0.75;
          this.px -= snx * push * 0.25;
          this.pz -= snz * push * 0.25;
        }
      }
      const ey = this.mode === "open_world" ? this.openWorld.getGroundHeightAt(e.x, e.z) : 0;
      const rex = this.toRenderX(e.x);
      const rez = this.toRenderZ(e.z);
      e.mesh.position.set(rex, ey, rez);
      e.mesh.rotation.y = e.facing;
      if (e.carriedMesh) {
        e.carriedMesh.position.set(rex, ey + 1.28 + Math.sin(this.elapsed * 9 + e.id) * 0.06, rez);
        e.carriedMesh.rotation.y += dt * 4;
      }
      this.applyHitFlash(e.mesh, e.hitFlash > 0);
      const isHarmless = e.aiState === "vulnerable" || e.aiState === "staggered";
      if (pDist < pMinDist + 0.05 && !isHarmless) {
        const isHeavy = e.kind === "charger" && e.aiState === "lunge" || e.kind === "boss" && e.aiState === "charging";
        this.onPlayerHit(e.x, e.z, isHeavy);
      }
    }
    for (let i = 0; i < this.enemies.length; i++) {
      for (let j = i + 1; j < this.enemies.length; j++) {
        const a = this.enemies[i];
        const b = this.enemies[j];
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const d = Math.hypot(dx, dz) || 0.01;
        const minD = a.radius + b.radius;
        if (d < minD) {
          const push = (minD - d) * 0.35;
          const px = dx / d * push;
          const pz = dz / d * push;
          if (a.kind !== "boss") {
            a.x -= px;
            a.z -= pz;
          }
          if (b.kind !== "boss") {
            b.x += px;
            b.z += pz;
          }
        }
      }
    }
  }
  updateScavengerAI(e, distToPlayer, nxToPlayer, nzToPlayer, dt) {
    if (e.parts.spinner) e.parts.spinner.rotation.y += dt * 14;
    if (e.parts.body) {
      e.parts.body.position.y = 0.26 + Math.abs(Math.sin(this.elapsed * 11 + e.id)) * 0.06;
    }
    if (e.aiState === "flee") {
      e.stateTimer -= dt;
      const awayX = -nxToPlayer;
      const awayZ = -nzToPlayer;
      const tangentX = -awayZ * 0.55;
      const tangentZ = awayX * 0.55;
      const dirX = awayX + tangentX;
      const dirZ = awayZ + tangentZ;
      const len = Math.hypot(dirX, dirZ) || 1;
      e.facing = this.lerpAngle(e.facing, Math.atan2(dirX / len, dirZ / len), Math.min(1, dt * 8));
      e.vx = THREE6.MathUtils.lerp(e.vx, dirX / len * (e.speed * 0.95), Math.min(1, dt * 4.5));
      e.vz = THREE6.MathUtils.lerp(e.vz, dirZ / len * (e.speed * 0.95), Math.min(1, dt * 4.5));
      if (e.stateTimer <= 0 || !e.carriedScrap) {
        e.aiState = "chase";
        e.stateTimer = 1.2;
      }
      return;
    }
    if (e.aiState === "steal_warn") {
      e.stateTimer -= dt;
      e.vx *= 0.82;
      e.vz *= 0.82;
      if (e.stealTargetType === "player") {
        this.vfx.drawMagnetArc(e.x, 0.75, e.z, this.px, 0.95, this.pz, this.elapsed, 16772693);
      } else if (e.stealTargetLooseId !== void 0) {
        const loose = this.looseScraps.find((s) => s.id === e.stealTargetLooseId);
        if (loose) {
          this.vfx.drawMagnetArc(e.x, 0.75, e.z, loose.x, 0.35, loose.z, this.elapsed, 2159320);
        }
      }
      if (e.stateTimer <= 0) {
        this.disposeEnemyTelegraph(e);
        if (e.stealTargetType === "player") {
          const canIdx = this.orbitalScraps.findIndex((o) => o.kind === "can");
          if (canIdx >= 0 && distToPlayer < 3.4) {
            const stolen = this.orbitalScraps.splice(canIdx, 1)[0];
            this.scene.remove(stolen.mesh);
            if (this.orbitalScraps.length > 0) {
              this.selectedIndex = Math.min(this.selectedIndex, this.orbitalScraps.length - 1);
            } else {
              this.selectedIndex = 0;
            }
            this.mountScavengerScrap(e, "can");
            this.sound.play("armor_break", 0.65, 0.16);
            this.vfx.spawnSparks(this.px, 0.95, this.pz, 2159320, 8, 5);
            this.showToast("\u62FE\u8352\u6A5F\u5077\u8D70\u4E86\u4E00\u679A\u9435\u7F50\uFF01\u64CA\u4E2D\u5B83\u53EF\u596A\u56DE\uFF01", 1.8);
            e.aiState = "flee";
            e.stateTimer = 4.2;
            return;
          }
        } else if (e.stealTargetLooseId !== void 0) {
          const lIdx = this.looseScraps.findIndex((s) => s.id === e.stealTargetLooseId);
          if (lIdx >= 0) {
            const grabbed = this.looseScraps.splice(lIdx, 1)[0];
            this.scene.remove(grabbed.mesh);
            this.mountScavengerScrap(e, grabbed.kind);
            this.sound.play("snap", 0.6, 0.15);
            this.vfx.spawnSparks(e.x, 0.85, e.z, 2159320, 6, 4);
            e.aiState = "flee";
            e.stateTimer = 3.8;
            return;
          }
        }
        e.aiState = "chase";
        e.stateTimer = 1.2;
      }
      return;
    }
    if (e.stateTimer > 0) e.stateTimer -= dt;
    const playerHasCan = this.orbitalScraps.some((o) => o.kind === "can");
    let targetLoose = null;
    let bestLooseDist = 9.5;
    if (!e.carriedScrap) {
      for (const s of this.looseScraps) {
        if (s.beingPulled || s.spawnDelay > 0) continue;
        const d = Math.hypot(s.x - e.x, s.z - e.z);
        if (d < bestLooseDist) {
          bestLooseDist = d;
          targetLoose = s;
        }
      }
    }
    if (!e.carriedScrap && playerHasCan && distToPlayer < 4.5 && e.stateTimer <= 0) {
      e.facing = this.lerpAngle(e.facing, Math.atan2(nxToPlayer, nzToPlayer), Math.min(1, dt * 8));
      e.vx = THREE6.MathUtils.lerp(e.vx, nxToPlayer * e.speed, Math.min(1, dt * 4.5));
      e.vz = THREE6.MathUtils.lerp(e.vz, nzToPlayer * e.speed, Math.min(1, dt * 4.5));
      if (distToPlayer < 2.55) {
        e.aiState = "steal_warn";
        e.stateTimer = 0.78;
        e.stealTargetType = "player";
        e.stealTargetLooseId = void 0;
        this.setEnemyTelegraph(e, "steal", 1.45, 0.78);
        this.sound.play("ui_click", 0.55, 0.22);
      }
    } else if (!e.carriedScrap && targetLoose && e.stateTimer <= 0) {
      const ldx = targetLoose.x - e.x;
      const ldz = targetLoose.z - e.z;
      const lDist = Math.hypot(ldx, ldz) || 1;
      e.facing = this.lerpAngle(e.facing, Math.atan2(ldx / lDist, ldz / lDist), Math.min(1, dt * 8));
      e.vx = THREE6.MathUtils.lerp(e.vx, ldx / lDist * e.speed, Math.min(1, dt * 4.5));
      e.vz = THREE6.MathUtils.lerp(e.vz, ldz / lDist * e.speed, Math.min(1, dt * 4.5));
      if (lDist < 1.55) {
        e.aiState = "steal_warn";
        e.stateTimer = 0.65;
        e.stealTargetType = "loose";
        e.stealTargetLooseId = targetLoose.id;
        this.setEnemyTelegraph(e, "steal", 1.3, 0.65);
        this.sound.play("ui_click", 0.45, 0.22);
      }
    } else {
      e.facing = this.lerpAngle(e.facing, Math.atan2(nxToPlayer, nzToPlayer), Math.min(1, dt * 8));
      e.vx = THREE6.MathUtils.lerp(e.vx, nxToPlayer * e.speed, Math.min(1, dt * 4));
      e.vz = THREE6.MathUtils.lerp(e.vz, nzToPlayer * e.speed, Math.min(1, dt * 4));
    }
  }
  mountScavengerScrap(e, kind) {
    e.carriedScrap = kind;
    if (e.carriedMesh) {
      this.scene.remove(e.carriedMesh);
    }
    const m = this.createStyledScrapMesh(kind, SALVAGE_DEFS[kind].orbitScale * 0.85);
    m.position.set(this.toRenderX(e.x), 1.25, this.toRenderZ(e.z));
    this.scene.add(m);
    e.carriedMesh = m;
  }
  updateV4EnemyAI(e, dist, nx, nz, dt) {
    if (e.parts.spinner) {
      e.parts.spinner.rotation.y += dt * (e.kind === "orbit_shield" ? 3.2 : 12);
    }
    if (e.aiState === "staggered") {
      e.stateTimer -= dt;
      e.vx *= 0.85;
      e.vz *= 0.85;
      if (e.parts.body) e.parts.body.rotation.z = Math.sin(this.elapsed * 24) * 0.2;
      if (e.stateTimer <= 0) {
        if (e.parts.body) e.parts.body.rotation.z = 0;
        e.aiState = "chase";
        e.stateTimer = 0.8;
      }
      return;
    }
    e.actionCooldown = Math.max(0, (e.actionCooldown || 0) - dt);
    switch (e.kind) {
      case "scuttler": {
        const sign = e.strafeSign || 1;
        const tx = -nz * sign * 0.72 + nx * 0.68;
        const tz = nx * sign * 0.72 + nz * 0.68;
        const tLen = Math.hypot(tx, tz) || 1;
        e.facing = this.lerpAngle(e.facing, Math.atan2(tx / tLen, tz / tLen), Math.min(1, dt * 10));
        e.vx = THREE6.MathUtils.lerp(e.vx, tx / tLen * e.speed, Math.min(1, dt * 5));
        e.vz = THREE6.MathUtils.lerp(e.vz, tz / tLen * e.speed, Math.min(1, dt * 5));
        if (e.actionCooldown <= 0) {
          e.strafeSign = -sign;
          e.actionCooldown = 2.2;
        }
        break;
      }
      case "tunneler": {
        if (e.aiState === "burrowed") {
          e.stateTimer -= dt;
          e.mesh.position.y = -1.35;
          e.vx = nx * (e.speed * 1.45);
          e.vz = nz * (e.speed * 1.45);
          if (e.stateTimer <= 0 || dist < 2.2) {
            e.aiState = "recover";
            e.stateTimer = 0.9;
            e.vx = 0;
            e.vz = 0;
            this.vfx.spawnRing(this.toRenderX(e.x), this.toRenderZ(e.z), 16747576, 3, 0.35);
            this.sound.play("boss_slam", 0.45, 0.25);
            if (dist < 2.5 && this.playerJumpY < 0.5) {
              this.onPlayerHit(e.x, e.z, false);
            }
          }
        } else if (e.aiState === "telegraph") {
          e.stateTimer -= dt;
          e.vx *= 0.8;
          e.vz *= 0.8;
          if (e.stateTimer <= 0) {
            this.disposeEnemyTelegraph(e);
            e.aiState = "burrowed";
            e.stateTimer = 1.35;
          }
        } else if (e.aiState === "recover") {
          e.stateTimer -= dt;
          if (e.stateTimer <= 0) {
            e.aiState = "chase";
            e.actionCooldown = 3.2;
          }
        } else {
          e.facing = this.lerpAngle(e.facing, Math.atan2(nx, nz), Math.min(1, dt * 8));
          e.vx = THREE6.MathUtils.lerp(e.vx, nx * e.speed, Math.min(1, dt * 4));
          e.vz = THREE6.MathUtils.lerp(e.vz, nz * e.speed, Math.min(1, dt * 4));
          if (dist < 9.5 && e.actionCooldown <= 0) {
            e.aiState = "telegraph";
            e.stateTimer = 0.75;
            this.setEnemyTelegraph(e, "circle", 2.4, 0.75);
          }
        }
        break;
      }
      case "rammer": {
        if (e.aiState === "telegraph") {
          e.stateTimer -= dt;
          e.vx *= 0.85;
          e.vz *= 0.85;
          if (e.parts.spinner) e.parts.spinner.rotation.x += dt * 18;
          if (e.stateTimer <= 0) {
            this.disposeEnemyTelegraph(e);
            e.aiState = "lunge";
            e.stateTimer = 0.65;
            e.vx = e.dirX * 15.5;
            e.vz = e.dirZ * 15.5;
          }
        } else if (e.aiState === "lunge") {
          e.stateTimer -= dt;
          if (e.parts.spinner) e.parts.spinner.rotation.x += dt * 28;
          if (e.stateTimer <= 0) {
            e.aiState = "recover";
            e.stateTimer = 0.9;
            e.vx *= 0.25;
            e.vz *= 0.25;
          }
        } else if (e.aiState === "recover") {
          e.stateTimer -= dt;
          e.vx *= 0.88;
          e.vz *= 0.88;
          if (e.stateTimer <= 0) {
            e.aiState = "chase";
            e.actionCooldown = 2;
          }
        } else {
          e.facing = this.lerpAngle(e.facing, Math.atan2(nx, nz), Math.min(1, dt * 8));
          e.vx = THREE6.MathUtils.lerp(e.vx, nx * e.speed, Math.min(1, dt * 4));
          e.vz = THREE6.MathUtils.lerp(e.vz, nz * e.speed, Math.min(1, dt * 4));
          if (dist < 9 && e.actionCooldown <= 0) {
            e.aiState = "telegraph";
            e.stateTimer = 0.95;
            e.dirX = nx;
            e.dirZ = nz;
            e.facing = Math.atan2(nx, nz);
            this.setEnemyTelegraph(e, "lane", 10, 0.95);
            this.sound.play("boss_warn", 0.45, 0.25);
          }
        }
        break;
      }
      case "repair_drone": {
        let wounded = null;
        for (const ally of this.enemies) {
          if (ally !== e && ally.hp < ally.maxHp && Math.hypot(ally.x - e.x, ally.z - e.z) < 12) {
            wounded = ally;
            break;
          }
        }
        if (wounded) {
          const adx = wounded.x - e.x;
          const adz = wounded.z - e.z;
          const ad = Math.hypot(adx, adz) || 1;
          if (ad > 3.2) {
            e.vx = THREE6.MathUtils.lerp(e.vx, adx / ad * e.speed, Math.min(1, dt * 4));
            e.vz = THREE6.MathUtils.lerp(e.vz, adz / ad * e.speed, Math.min(1, dt * 4));
          } else {
            e.vx *= 0.85;
            e.vz *= 0.85;
            wounded.hp = Math.min(wounded.maxHp, wounded.hp + 9 * dt);
            this.vfx.drawMagnetArc(
              this.toRenderX(e.x),
              1.2,
              this.toRenderZ(e.z),
              this.toRenderX(wounded.x),
              0.9,
              this.toRenderZ(wounded.z),
              this.elapsed,
              5173406
            );
          }
          e.facing = this.lerpAngle(e.facing, Math.atan2(adx, adz), Math.min(1, dt * 8));
        } else {
          const want = dist < 6 ? -1 : 1;
          e.vx = THREE6.MathUtils.lerp(e.vx, nx * e.speed * 0.7 * want, Math.min(1, dt * 3.5));
          e.vz = THREE6.MathUtils.lerp(e.vz, nz * e.speed * 0.7 * want, Math.min(1, dt * 3.5));
          e.facing = this.lerpAngle(e.facing, Math.atan2(nx, nz), Math.min(1, dt * 8));
        }
        break;
      }
      case "coil_bot": {
        e.facing = this.lerpAngle(e.facing, Math.atan2(nx, nz), Math.min(1, dt * 8));
        if (e.aiState === "telegraph") {
          e.stateTimer -= dt;
          e.vx *= 0.82;
          e.vz *= 0.82;
          if (e.stateTimer <= 0) {
            this.disposeEnemyTelegraph(e);
            e.aiState = "chase";
            e.actionCooldown = 3;
            this.vfx.drawMagnetArc(
              this.toRenderX(e.x),
              1.4,
              this.toRenderZ(e.z),
              this.toRenderX(this.px),
              0.9,
              this.toRenderZ(this.pz),
              this.elapsed,
              10647039
            );
            this.vfx.spawnRing(this.toRenderX(this.px), this.toRenderZ(this.pz), 10647039, 2.2, 0.3);
            if (dist < 11 && Math.hypot(this.pvx, this.pvz) < 5) {
              this.onPlayerHit(e.x, e.z, false);
            }
          }
        } else {
          const want = dist < 6.5 ? -0.6 : dist > 10.5 ? 1 : 0;
          e.vx = THREE6.MathUtils.lerp(e.vx, nx * e.speed * want, Math.min(1, dt * 4));
          e.vz = THREE6.MathUtils.lerp(e.vz, nz * e.speed * want, Math.min(1, dt * 4));
          if (dist < 11.5 && e.actionCooldown <= 0) {
            e.aiState = "telegraph";
            e.stateTimer = 1.05;
            this.setEnemyTelegraph(e, "circle", 2.2, 1.05);
            this.sound.play("boss_warn", 0.4, 0.35);
          }
        }
        break;
      }
      case "jammer": {
        e.facing = this.lerpAngle(e.facing, Math.atan2(nx, nz), Math.min(1, dt * 6));
        e.vx = THREE6.MathUtils.lerp(e.vx, nx * e.speed, Math.min(1, dt * 3.5));
        e.vz = THREE6.MathUtils.lerp(e.vz, nz * e.speed, Math.min(1, dt * 3.5));
        if (dist < 6.8) {
          this.jammedTimer = 0.6;
        }
        if (e.actionCooldown <= 0) {
          e.actionCooldown = 2.6;
          this.vfx.spawnRing(this.toRenderX(e.x), this.toRenderZ(e.z), 14239471, 6.8, 0.45);
        }
        break;
      }
      case "hook_dragger": {
        e.facing = this.lerpAngle(e.facing, Math.atan2(nx, nz), Math.min(1, dt * 8));
        if (e.aiState === "telegraph") {
          e.stateTimer -= dt;
          e.vx *= 0.85;
          e.vz *= 0.85;
          if (e.stateTimer <= 0) {
            this.disposeEnemyTelegraph(e);
            e.aiState = "chase";
            e.actionCooldown = 3.2;
            if (dist < 9.5) {
              this.vfx.drawMagnetArc(
                this.toRenderX(e.x),
                0.9,
                this.toRenderZ(e.z),
                this.toRenderX(this.px),
                0.9,
                this.toRenderZ(this.pz),
                this.elapsed,
                16762941
              );
              this.px -= nx * 2.2;
              this.pz -= nz * 2.2;
              this.showToast("\u9264\u722A\u62D6\u66F3\u6A5F\u62C9\u626F\uFF01\u5FEB\u7528\u5074\u79FB\u6399\u812B\uFF01", 1.2);
            }
          }
        } else {
          e.vx = THREE6.MathUtils.lerp(e.vx, nx * e.speed, Math.min(1, dt * 4));
          e.vz = THREE6.MathUtils.lerp(e.vz, nz * e.speed, Math.min(1, dt * 4));
          if (dist < 8.8 && dist > 3.2 && e.actionCooldown <= 0) {
            e.aiState = "telegraph";
            e.stateTimer = 0.85;
            e.dirX = nx;
            e.dirZ = nz;
            this.setEnemyTelegraph(e, "lane", 8.8, 0.85);
            this.sound.play("ui_click", 0.55, 0.2);
          }
        }
        break;
      }
      case "mine_seeder": {
        const tx = -nz * 0.65 + nx * 0.55;
        const tz = nx * 0.65 + nz * 0.55;
        const tLen = Math.hypot(tx, tz) || 1;
        e.facing = this.lerpAngle(e.facing, Math.atan2(tx / tLen, tz / tLen), Math.min(1, dt * 7));
        e.vx = THREE6.MathUtils.lerp(e.vx, tx / tLen * e.speed, Math.min(1, dt * 4));
        e.vz = THREE6.MathUtils.lerp(e.vz, tz / tLen * e.speed, Math.min(1, dt * 4));
        if (dist < 11 && e.actionCooldown <= 0) {
          e.actionCooldown = 3.8;
          this.spawnEnemyMine(e.x, e.z);
        }
        break;
      }
      case "crane_guard": {
        e.facing = this.lerpAngle(e.facing, Math.atan2(nx, nz), Math.min(1, dt * 5));
        if (e.aiState === "slam_warn") {
          e.stateTimer -= dt;
          e.vx *= 0.85;
          e.vz *= 0.85;
          if (e.stateTimer <= 0) {
            this.disposeEnemyTelegraph(e);
            e.aiState = "chase";
            e.actionCooldown = 2.6;
            this.vfx.spawnRing(this.toRenderX(e.x), this.toRenderZ(e.z), 16747546, 4.2, 0.35);
            this.sound.play("boss_slam", 0.65, 0.2);
            if (dist < 4.1 && this.playerJumpY < 0.7) {
              this.onPlayerHit(e.x, e.z, true);
            }
          }
        } else {
          e.vx = THREE6.MathUtils.lerp(e.vx, nx * e.speed, Math.min(1, dt * 3.5));
          e.vz = THREE6.MathUtils.lerp(e.vz, nz * e.speed, Math.min(1, dt * 3.5));
          if (dist < 4.4 && e.actionCooldown <= 0) {
            e.aiState = "slam_warn";
            e.stateTimer = 1;
            this.setEnemyTelegraph(e, "circle", 4.1, 1);
            this.sound.play("boss_warn", 0.6, 0.15);
          }
        }
        break;
      }
      default: {
        e.facing = this.lerpAngle(e.facing, Math.atan2(nx, nz), Math.min(1, dt * 8));
        e.vx = THREE6.MathUtils.lerp(e.vx, nx * e.speed, Math.min(1, dt * 4));
        e.vz = THREE6.MathUtils.lerp(e.vz, nz * e.speed, Math.min(1, dt * 4));
        break;
      }
    }
  }
  updateChargerAI(e, dist, nx, nz, dt) {
    if (e.aiState === "staggered") {
      e.stateTimer -= dt;
      e.vx *= 0.86;
      e.vz *= 0.86;
      if (e.parts.body) {
        e.parts.body.position.y = 0.34;
        e.parts.body.rotation.z = Math.sin(this.elapsed * 24) * 0.22;
      }
      if (e.stateTimer <= 0) {
        if (e.parts.body) e.parts.body.rotation.z = 0;
        e.aiState = "chase";
        e.stateTimer = 1;
      }
      return;
    }
    if (e.aiState === "chase") {
      e.facing = this.lerpAngle(e.facing, Math.atan2(nx, nz), Math.min(1, dt * 8));
      e.vx = THREE6.MathUtils.lerp(e.vx, nx * e.speed, Math.min(1, dt * 4.5));
      e.vz = THREE6.MathUtils.lerp(e.vz, nz * e.speed, Math.min(1, dt * 4.5));
      if (dist < 7.4 && e.stateTimer <= 0) {
        e.aiState = "telegraph";
        e.stateTimer = 0.9;
        e.dirX = nx;
        e.dirZ = nz;
        e.facing = Math.atan2(nx, nz);
        e.vx = 0;
        e.vz = 0;
        this.setEnemyTelegraph(e, "lane", 8.2, 0.9);
        this.sound.play("boss_warn", 0.55, 0.2);
      } else if (e.stateTimer > 0) {
        e.stateTimer -= dt;
      }
      if (e.parts.body) e.parts.body.position.y = 0.44 + Math.sin(this.elapsed * 7 + e.id) * 0.05;
    } else if (e.aiState === "telegraph") {
      e.stateTimer -= dt;
      e.vx *= 0.85;
      e.vz *= 0.85;
      if (e.parts.body) e.parts.body.position.y = 0.24 + Math.sin(this.elapsed * 32) * 0.03;
      if (e.stateTimer <= 0) {
        this.setEnemyTelegraph(e, "none");
        e.aiState = "lunge";
        e.stateTimer = 0.48;
        e.vx = e.dirX * 16;
        e.vz = e.dirZ * 16;
        this.vfx.spawnSparks(e.x, 0.5, e.z, 16747546, 8, 5.5);
      }
    } else if (e.aiState === "lunge") {
      e.stateTimer -= dt;
      if (e.parts.body) e.parts.body.position.y = 0.62;
      if (e.stateTimer <= 0) {
        e.aiState = "recover";
        e.stateTimer = 0.7;
        e.vx *= 0.25;
        e.vz *= 0.25;
      }
    } else if (e.aiState === "recover") {
      e.stateTimer -= dt;
      e.vx *= 0.88;
      e.vz *= 0.88;
      if (e.parts.body) e.parts.body.position.y = 0.44;
      if (e.stateTimer <= 0) {
        e.aiState = "chase";
        e.stateTimer = 1.4;
      }
    }
  }
  updateBossAI(e, _dx, _dz, dist, nx, nz, dt) {
    e.stateTimer -= dt;
    if (e.aiState === "chase") {
      this.bossStarsGroup.visible = false;
      this.bossExposedRing.visible = false;
      e.facing = this.lerpAngle(e.facing, Math.atan2(nx, nz), Math.min(1, dt * 4.5));
      e.vx = THREE6.MathUtils.lerp(e.vx, nx * e.speed, Math.min(1, dt * 4));
      e.vz = THREE6.MathUtils.lerp(e.vz, nz * e.speed, Math.min(1, dt * 4));
      if (e.parts.leftLeg) e.parts.leftLeg.rotation.x = Math.sin(this.elapsed * 6) * 0.32;
      if (e.parts.rightLeg) e.parts.rightLeg.rotation.x = -Math.sin(this.elapsed * 6) * 0.32;
      if (e.parts.leftClaw)
        e.parts.leftClaw.rotation.x = THREE6.MathUtils.lerp(e.parts.leftClaw.rotation.x, 0, Math.min(1, dt * 8));
      if (e.parts.rightClaw)
        e.parts.rightClaw.rotation.x = THREE6.MathUtils.lerp(e.parts.rightClaw.rotation.x, 0, Math.min(1, dt * 8));
      if (e.stateTimer <= 0) {
        if (dist < 6.4) {
          e.aiState = "slam_warn";
          e.stateTimer = 1.15;
          e.vx = 0;
          e.vz = 0;
          this.setEnemyTelegraph(e, "circle", 5.4, 1.15);
          this.sound.play("boss_warn", 0.9);
        } else {
          e.aiState = "charge_warn";
          e.stateTimer = 1;
          e.dirX = nx;
          e.dirZ = nz;
          e.facing = Math.atan2(nx, nz);
          e.vx = 0;
          e.vz = 0;
          this.setEnemyTelegraph(e, "lane", 12, 1);
          this.sound.play("boss_warn", 0.9);
        }
      }
    } else if (e.aiState === "slam_warn") {
      e.vx *= 0.85;
      e.vz *= 0.85;
      if (e.parts.leftClaw)
        e.parts.leftClaw.rotation.x = THREE6.MathUtils.lerp(e.parts.leftClaw.rotation.x, 1.25, Math.min(1, dt * 8));
      if (e.parts.rightClaw)
        e.parts.rightClaw.rotation.x = THREE6.MathUtils.lerp(e.parts.rightClaw.rotation.x, 1.25, Math.min(1, dt * 8));
      if (e.stateTimer <= 0) {
        this.setEnemyTelegraph(e, "none");
        if (e.parts.leftClaw) e.parts.leftClaw.rotation.x = -0.35;
        if (e.parts.rightClaw) e.parts.rightClaw.rotation.x = -0.35;
        this.sound.play("boss_slam", 0.95);
        this.triggerShake(0.32, 0.25);
        this.vfx.spawnRing(e.x, e.z, 16730942, 5.6, 0.42);
        this.vfx.spawnSparks(e.x, 0.5, e.z, 16758070, 18, 8.5);
        if (dist <= 5.45) {
          this.onPlayerHit(e.x, e.z, true);
        }
        for (let k = 0; k < 3; k++) {
          const ang = k / 3 * Math.PI * 2 + Math.random();
          this.spawnLooseScrap(
            SCRAP_KINDS[k % 3],
            e.x + Math.cos(ang) * 2.4,
            e.z + Math.sin(ang) * 2.4,
            Math.cos(ang) * 4.5,
            Math.sin(ang) * 4.5,
            5
          );
        }
        e.aiState = "vulnerable";
        e.stateTimer = 2.6;
      }
    } else if (e.aiState === "charge_warn") {
      e.vx *= 0.85;
      e.vz *= 0.85;
      if (e.parts.body) e.parts.body.rotation.x = 0.14;
      if (e.stateTimer <= 0) {
        this.setEnemyTelegraph(e, "none");
        e.aiState = "charging";
        e.stateTimer = 0.72;
        e.vx = e.dirX * 14.5;
        e.vz = e.dirZ * 14.5;
        this.vfx.spawnSparks(e.x, 0.5, e.z, 16735053, 10, 6);
      }
    } else if (e.aiState === "charging") {
      if (e.parts.body) e.parts.body.rotation.x = -0.18;
      if (e.stateTimer <= 0) {
        e.vx *= 0.25;
        e.vz *= 0.25;
        e.aiState = "vulnerable";
        e.stateTimer = 2.5;
      }
    } else if (e.aiState === "vulnerable") {
      e.vx *= 0.86;
      e.vz *= 0.86;
      if (e.parts.body) e.parts.body.rotation.x = 0.22;
      if (e.parts.leftClaw) e.parts.leftClaw.rotation.x = -0.52;
      if (e.parts.rightClaw) e.parts.rightClaw.rotation.x = -0.52;
      this.bossStarsGroup.visible = true;
      this.bossStarsGroup.position.set(this.toRenderX(e.x), 3.05, this.toRenderZ(e.z));
      this.bossStarsGroup.rotation.y += dt * 5;
      this.bossExposedRing.visible = true;
      this.bossExposedRing.position.set(this.toRenderX(e.x), 0.085, this.toRenderZ(e.z));
      const pulse = 1 + Math.sin(this.elapsed * 12) * 0.09;
      this.bossExposedRing.scale.setScalar(pulse);
      this.bossExposedRing.material.opacity = 0.65 + Math.abs(Math.sin(this.elapsed * 10)) * 0.3;
      if (e.stateTimer <= 0) {
        this.bossStarsGroup.visible = false;
        this.bossExposedRing.visible = false;
        if (e.parts.body) e.parts.body.rotation.x = 0;
        e.aiState = "chase";
        e.stateTimer = 2.1;
      }
    }
  }
  handlePlayerZeroLives() {
    if (this.mode === "open_world") {
      this.lives = this.getMaxLives();
      this.px = Number.isFinite(this.safePos.x) ? this.safePos.x : WORKSHOP_SPAWN_X;
      this.pz = Number.isFinite(this.safePos.z) ? this.safePos.z : WORKSHOP_SPAWN_Z;
      this.pvx = 0;
      this.pvz = 0;
      this.invulnTimer = 2;
      this.relayActiveId = null;
      this.syncOpenWorldChunks();
      if (this.orbitalScraps.length === 0) {
        this.addOrbitalScrap("can", true);
        this.addOrbitalScrap("cog", true);
        this.addOrbitalScrap("door", true);
        this.selectedIndex = 0;
      }
      const rx = this.toRenderX(this.px);
      const rz = this.toRenderZ(this.pz);
      this.camPos.set(rx, 17.8, rz + 18.8);
      this.camLook.set(rx, 0.85, rz - 1.2);
      this.vfx.spawnRing(rx, rz, 3727288, 4, 0.5);
      this.showToast("\u6A5F\u9AD4\u53D7\u640D\uFF01\u5DF2\u7DCA\u6025\u50B3\u9001\u56DE\u5B89\u5168\u4FE1\u6A19\u4FEE\u5FA9\uFF01", 2.8);
      void this.saveOpenWorldNow();
      return;
    }
    this.finishRun(false);
  }
  onPlayerHit(sourceX, sourceZ, isHeavy = false) {
    if (this.invulnTimer > 0 || this.screen !== "playing") return;
    if (this.mode === "open_world" && Math.hypot(this.px - WORKSHOP_CENTER_X, this.pz - WORKSHOP_CENTER_Z) < 10.5) {
      return;
    }
    this.invulnTimer = 0.95;
    if(this.armorRenewal>0){
      this.armorRenewal--;
      this.vfx.spawnRing(this.toRenderX(this.px),this.toRenderZ(this.pz),0x84f9ba,2.3,.25);
      this.showToast("護盾回復 · 已擋一擊",1.3);return;
    }
    this.triggerShake(isHeavy ? 0.28 : 0.18, 0.22);
    const dx = this.px - sourceX;
    const dz = this.pz - sourceZ;
    const len = Math.hypot(dx, dz) || 1;
    this.px += dx / len * 0.8;
    this.pz += dz / len * 0.8;
    const rpx = this.toRenderX(this.px);
    const rpz = this.toRenderZ(this.pz);
    const dropChunk = this.mode === "open_world" ? chunkKey(worldToChunk(this.px, this.pz).cx, worldToChunk(this.px, this.pz).cz) : void 0;
    const shieldIdx = this.orbitalScraps.findIndex(
      (o) => o.kind === "door" || o.kind === "brake_disc" || o.kind === "steel_plate"
    );
    if (shieldIdx >= 0) {
      const lostShield = this.orbitalScraps.splice(shieldIdx, 1)[0];
      this.scene.remove(lostShield.mesh);
      if (this.orbitalScraps.length > 0) {
        this.selectedIndex = Math.min(this.selectedIndex, this.orbitalScraps.length - 1);
      } else {
        this.selectedIndex = 0;
      }
      this.sound.play("armor_break", 0.92, 0.04);
      this.vfx.spawnSparks(rpx, 1, rpz, 4577535, 16, 8);
      this.vfx.spawnRing(rpx, rpz, 16732771, 2.9, 0.34);
      this.spawnLooseScrap(lostShield.kind, this.px, this.pz, dx / len * 6, dz / len * 6, 4.5, 0, dropChunk);
      const shieldName = SALVAGE_DEFS[lostShield.kind].name;
      this.showToast(isHeavy ? `${shieldName}\u5438\u6536\u91CD\u64CA\uFF01\u8010\u4E45\u7121\u640D\uFF01` : `${shieldName}\u683C\u64CB\u50B7\u5BB3\uFF01`, 1.8);
      return;
    }
    if (this.orbitalScraps.length > 0) {
      const lost = this.orbitalScraps.pop();
      this.scene.remove(lost.mesh);
      if (this.orbitalScraps.length > 0) {
        this.selectedIndex = Math.min(this.selectedIndex, this.orbitalScraps.length - 1);
      } else {
        this.selectedIndex = 0;
      }
      this.sound.play("armor_break", 0.88);
      this.vfx.spawnSparks(rpx, 1, rpz, 5832672, 12, 7);
      this.vfx.spawnRing(rpx, rpz, 16765030, 2.3, 0.3);
      this.spawnLooseScrap(lost.kind, this.px, this.pz, dx / len * 6.2, dz / len * 6.2, 4.5, 0, dropChunk);
      if (isHeavy) {
        this.lives = Math.max(0, this.lives - 1);
        this.vfx.spawnSparks(rpx, 1, rpz, 16729917, 14, 7.5);
        this.showToast("\u91CD\u64CA\u8CAB\u7A7F\uFF01\u88DD\u5099\u8ECA\u9580\u6216\u715E\u8ECA\u789F\u76E4\u53EF\u7121\u50B7\u683C\u64CB\uFF01", 1.8);
        if (this.lives <= 0) {
          this.handlePlayerZeroLives();
        }
      }
    } else {
      this.lives = Math.max(0, this.lives - 1);
      this.sound.play("armor_break", 0.9, 0.05);
      this.vfx.spawnSparks(rpx, 1, rpz, 16729917, 16, 8);
      this.vfx.spawnRing(rpx, rpz, 16729917, 2.5, 0.32);
      if (this.lives <= 0) {
        this.handlePlayerZeroLives();
      }
    }
  }
  spawnBattery(x, z, cKey) {
    const mesh = this.assets.instantiate("pickup_battery", 1.15);
    mesh.position.set(this.toRenderX(x), 0.1, this.toRenderZ(z));
    this.scene.add(mesh);
    this.batteries.push({ mesh, x, z, phase: Math.random() * Math.PI * 2, chunkKey: cKey });
  }
  updateBatteries(dt) {
    for (let i = this.batteries.length - 1; i >= 0; i--) {
      const b = this.batteries[i];
      b.phase += dt * 3.2;
      b.mesh.position.set(this.toRenderX(b.x), 0.15 + Math.sin(b.phase) * 0.12, this.toRenderZ(b.z));
      b.mesh.rotation.y += dt * 2;
      if (Math.hypot(b.x - this.px, b.z - this.pz) < 1.35) {
        this.scene.remove(b.mesh);
        this.batteries.splice(i, 1);
        this.lives = Math.min(this.getMaxLives(), this.lives + 1);
        this.score += 50;
        this.sound.play("pickup", 0.85);
        this.vfx.spawnSparks(this.toRenderX(this.px), 1, this.toRenderZ(this.pz), 5832672, 12, 6);
        this.vfx.spawnRing(this.toRenderX(this.px), this.toRenderZ(this.pz), 5832672, 2.2, 0.3);
      }
    }
  }
  spawnLooseScrap(kind, x, z, vx = 0, vz = 0, vy = 0, spawnDelay = 0, cKey) {
    const cfg = SALVAGE_DEFS[kind];
    const mesh = this.createStyledScrapMesh(kind, cfg.looseScale);
    const y = spawnDelay > 0 ? 5.5 : 0;
    mesh.position.set(this.toRenderX(x), y, this.toRenderZ(z));
    mesh.rotation.y = Math.random() * Math.PI * 2;
    this.scene.add(mesh);
    this.looseScraps.push({
      id: this.nextLooseId++,
      kind,
      mesh,
      x,
      z,
      vx,
      vz,
      y,
      vy,
      bobPhase: Math.random() * Math.PI * 2,
      beingPulled: false,
      spawnDelay,
      chunkKey: cKey
    });
  }
  ensureMinimumLooseScrap(targetMin) {
    const counts = { can: 0, cog: 0, door: 0 };
    for (const s of this.looseScraps) counts[s.kind] = (counts[s.kind] || 0) + 1;
    for (const kind of SCRAP_KINDS) {
      if ((counts[kind] || 0) < 2) {
        const addCount = 2 - (counts[kind] || 0);
        for (let k = 0; k < addCount; k++) {
          const ang = Math.random() * Math.PI * 2;
          const r = 2.8 + Math.random() * (ARENA_RADIUS - 4.5);
          const sx = Math.cos(ang) * r;
          const sz = Math.sin(ang) * r;
          this.vfx.spawnRing(sx, sz, SALVAGE_DEFS[kind].sparkHex, 1.35, 0.35);
          this.spawnLooseScrap(kind, sx, sz, 0, 0, 0, 0.14);
          counts[kind] = (counts[kind] || 0) + 1;
        }
      }
    }
    const totalLoose = this.looseScraps.length;
    if (totalLoose >= targetMin) return;
    const needed = targetMin - totalLoose;
    for (let i = 0; i < needed; i++) {
      const kind = SCRAP_KINDS[i % 3];
      const ang = Math.random() * Math.PI * 2;
      const r = 2.6 + Math.random() * (ARENA_RADIUS - 4.2);
      const sx = Math.cos(ang) * r;
      const sz = Math.sin(ang) * r;
      this.vfx.spawnRing(sx, sz, 3727288, 1.35, 0.35);
      this.spawnLooseScrap(kind, sx, sz, 0, 0, 0, 0.12);
    }
  }
  onWaveCleared() {
    this.sound.setMagnetHum(false);
    this.sound.play("wave_clear", 0.9);
    this.score += 150 * this.wave;
    if (this.wave < this.totalWaves) {
      this.screen = "upgrade";
      updateTouchControls(false);
      this.emitHud();
      this.hudCb.onUpgradePrompt(this.wave);
    } else {
      this.finishRun(true);
    }
  }
  finishRun(won) {
    this.victory = won;
    if(won&&this.mode==="classic"){
      try{window.localStorage.setItem("scrap_kingdom_classic_clear_v1","true");}catch{}
    }
    this.screen = "gameover";
    this.sound.setMagnetHum(false);
    updateTouchControls(false);
    if (this.score > this.bestScore) {
      this.bestScore = Math.floor(this.score);
      void saveBestScore(this.bestScore);
    }
    const snap = this.getStateSnapshot();
    this.emitHud();
    this.hudCb.onGameOver(snap);
  }
  applyHitFlash(root, flashing) {
    root.traverse((obj) => {
      if (obj.isMesh) {
        const mat = obj.material;
        if (!mat || !mat.isMeshStandardMaterial) return;
        if (mat.name.startsWith("Glow")) return;
        if (flashing) {
          mat.emissive.setHex(16777215);
          mat.emissiveIntensity = 0.75;
        } else {
          mat.emissive.setHex(0);
          mat.emissiveIntensity = 0;
        }
      }
    });
  }
  triggerShake(amp, duration) {
    if (this.noShake) return;
    this.shakeAmp = Math.max(this.shakeAmp, amp);
    this.shakeTimer = Math.max(this.shakeTimer, duration);
  }
  lerpAngle(a, b, t) {
    let diff = (b - a + Math.PI) % (Math.PI * 2) - Math.PI;
    if (diff < -Math.PI) diff += Math.PI * 2;
    return a + diff * t;
  }
  emitHud() {
    this.hudCb.onStateChange(this.getStateSnapshot());
  }
  renderFrame(dt = 1 / 60) {
    const aspect = this.camera.aspect || 1.77;
    const zoomAdjust = aspect < 1.25 ? 1.22 : 1;
    if (this.screen === "title") {
      const orbit = Math.sin(this.elapsed * 0.45) * 2.6;
      this.camera.position.set(orbit, 5 * zoomAdjust, 1.2 * zoomAdjust);
      this.camera.lookAt(0, 0.35, -9.8);
      this.sunLight.target.position.set(0, 0, 0);
      this.sunLight.position.set(12, 24, 10);
    } else {
      const isBossActive = this.enemies.some((e) => e.kind === "boss");
      const targetBossMult = isBossActive ? 1.1 : 1;
      const dampZoom = 1 - Math.exp(-3.5 * dt);
      this.bossZoomMult = THREE6.MathUtils.lerp(this.bossZoomMult, targetBossMult, dampZoom);
      const camOffY = (this.mode === "open_world" ? 18.2 : 17.2) * zoomAdjust * this.bossZoomMult;
      const camOffZ = (this.mode === "open_world" ? 19.2 : 18.2) * zoomAdjust * this.bossZoomMult;
      const moveLen = Math.hypot(this.pvx, this.pvz);
      let desiredLaX = 0;
      let desiredLaZ = 0;
      if (moveLen > 0.35) {
        desiredLaX = this.pvx / moveLen * 1.45;
        desiredLaZ = this.pvz / moveLen * 1.45;
      } else {
        const aim = this.findAimTarget();
        desiredLaX = aim.dirX * 0.9;
        desiredLaZ = aim.dirZ * 0.9;
      }
      const dampLa = 1 - Math.exp(-4.5 * dt);
      this.camLookAheadX = THREE6.MathUtils.lerp(this.camLookAheadX, desiredLaX, dampLa);
      this.camLookAheadZ = THREE6.MathUtils.lerp(this.camLookAheadZ, desiredLaZ, dampLa);
      let shakeX = 0;
      let shakeZ = 0;
      if (!this.noShake && this.shakeTimer > 0) {
        shakeX = (Math.random() - 0.5) * this.shakeAmp;
        shakeZ = (Math.random() - 0.5) * this.shakeAmp;
      }
      const rpx = this.toRenderX(this.px);
      const rpz = this.toRenderZ(this.pz);
      const followScale = this.mode === "open_world" ? 1 : 0.68;
      const lookScale = this.mode === "open_world" ? 1 : 0.65;
      const targetCamX = rpx * followScale + this.camLookAheadX * 0.7 + shakeX;
      const targetCamZ = rpz * followScale + this.camLookAheadZ * 0.7 + camOffZ + shakeZ;
      const dampPos = 1 - Math.exp(-6.5 * dt);
      this.camPos.x = THREE6.MathUtils.lerp(this.camPos.x, targetCamX, dampPos);
      this.camPos.y = THREE6.MathUtils.lerp(this.camPos.y, camOffY, dampPos);
      this.camPos.z = THREE6.MathUtils.lerp(this.camPos.z, targetCamZ, dampPos);
      const targetLookX = rpx * lookScale + this.camLookAheadX;
      const targetLookZ = rpz * lookScale + this.camLookAheadZ - 1.2;
      const dampLook = 1 - Math.exp(-7.5 * dt);
      this.camLook.x = THREE6.MathUtils.lerp(this.camLook.x, targetLookX, dampLook);
      this.camLook.y = 0.8 + this.py * 0.5;
      this.camLook.z = THREE6.MathUtils.lerp(this.camLook.z, targetLookZ, dampLook);
      this.camera.position.copy(this.camPos);
      this.camera.lookAt(this.camLook);
      const sunFollowX = this.mode === "open_world" ? rpx : this.px * 0.5;
      const sunFollowZ = this.mode === "open_world" ? rpz : this.pz * 0.5;
      this.sunLight.target.position.set(sunFollowX, 0, sunFollowZ);
      this.sunLight.position.set(sunFollowX + 12, 24, sunFollowZ + 10);
    }
    this.composer.render();
  }
  onKeyDown(e) {
    this.sound.unlock();
    if (e.code === "Space") {
      e.preventDefault();
      if (!e.repeat && !this.keys.has("Space") && !this.gamepadMagnetWasHeld) this.togglePolarityAtConsole();
    }
    if (e.code === "KeyF" || e.key === "f" || e.key === "F" || e.code === "KeyJ") {
      if (!e.repeat && this.screen === "playing") {
        this.throwQueued = true;
      }
    }
    if (e.code === "KeyQ" || e.key === "q" || e.key === "Q") {
      if (!e.repeat && this.screen === "playing") {
        this.cycleQueued = true;
      }
    }
    if (e.code === "KeyR" || e.key === "r" || e.key === "R") {
      if (!e.repeat && this.screen === "playing") {
        this.interactContextual();
      }
    }
    this.keys.add(e.code);
  }
  onKeyUp(e) {
    this.keys.delete(e.code);
  }
  onPointerMove(e) {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    this.pointerNdc.x = (e.clientX - rect.left) / rect.width * 2 - 1;
    this.pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    if (this.raycaster.ray.intersectPlane(this.groundPlane, this.mouseGround)) {
      if (this.mode === "open_world" && this.openWorld) {
        this.mouseGround.x += this.openWorld.renderOriginX;
        this.mouseGround.z += this.openWorld.renderOriginZ;
      }
      this.mouseAimActive = true;
    }
  }
  onResize() {
    const parent = this.canvas.parentElement;
    const w = Math.max(320, parent ? parent.clientWidth : window.innerWidth);
    const h = Math.max(240, parent ? parent.clientHeight : window.innerHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
    this.bloomPass.resolution.set(Math.floor(w * 0.5), Math.floor(h * 0.5));
  }
  dispose() {
    cancelAnimationFrame(this.rafId);
    if (this.unsubAutoSave) {
      this.unsubAutoSave();
      this.unsubAutoSave = null;
    }
    window.removeEventListener("resize", this.resizeHandler);
    window.removeEventListener("keydown", this.keyDownHandler);
    window.removeEventListener("keyup", this.keyUpHandler);
    this.canvas.removeEventListener("pointermove", this.pointerMoveHandler);
    this.canvas.removeEventListener("webglcontextlost", this.contextLostHandler);
    this.sound.setMagnetHum(false);
    this.renderer.dispose();
  }
};

// src/ui_icons.ts
var MASCOT_BOT_SVG = `
<svg viewBox="0 0 120 120" width="96" height="96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- Antenna -->
  <line x1="60" y1="24" x2="60" y2="11" stroke="#4A2545" stroke-width="5" stroke-linecap="round"/>
  <circle cx="60" cy="10" r="6" fill="#F2B705" stroke="#4A2545" stroke-width="3.5"/>
  <!-- Ears / bolts -->
  <rect x="16" y="42" width="12" height="18" rx="5" fill="#F2B705" stroke="#4A2545" stroke-width="3.5"/>
  <rect x="92" y="42" width="12" height="18" rx="5" fill="#F2B705" stroke="#4A2545" stroke-width="3.5"/>
  <!-- Head cutout -->
  <rect x="26" y="24" width="68" height="50" rx="18" fill="#1F8A8C" stroke="#4A2545" stroke-width="4.5"/>
  <!-- Face visor -->
  <rect x="35" y="34" width="50" height="28" rx="11" fill="#FFF8E7" stroke="#4A2545" stroke-width="3.5"/>
  <!-- Expressive eyes -->
  <circle cx="49" cy="48" r="5.5" fill="#4A2545"/>
  <circle cx="71" cy="48" r="5.5" fill="#4A2545"/>
  <circle cx="51" cy="46" r="2" fill="#FFF8E7"/>
  <circle cx="73" cy="46" r="2" fill="#FFF8E7"/>
  <!-- Smile -->
  <path d="M55 54 Q60 59 65 54" stroke="#4A2545" stroke-width="3" stroke-linecap="round" fill="none"/>
  <!-- Body -->
  <rect x="34" y="76" width="52" height="32" rx="12" fill="#F2B705" stroke="#4A2545" stroke-width="4.5"/>
  <!-- Chest Magnet Stamp -->
  <path d="M51 85 v8 a9 9 0 0 0 18 0 v-8" stroke="#4A2545" stroke-width="5" stroke-linecap="round" fill="none"/>
  <rect x="48" y="83" width="6" height="5" rx="1.5" fill="#FFF8E7" stroke="#4A2545" stroke-width="2"/>
  <rect x="66" y="83" width="6" height="5" rx="1.5" fill="#FFF8E7" stroke="#4A2545" stroke-width="2"/>
  <!-- Little magnet arm waving -->
  <path d="M88 86 Q104 82 106 68" stroke="#4A2545" stroke-width="5" stroke-linecap="round" fill="none"/>
  <path d="M99 63 v-6 a7 7 0 0 1 14 0 v6" stroke="#D94E5A" stroke-width="4.5" stroke-linecap="round" fill="none"/>
</svg>
`;
var ICON_SVG = {
  magnet: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M6 5v7a6 6 0 0 0 12 0V5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><rect x="4.5" y="4" width="3.5" height="4" rx="1" fill="#F2B705" stroke="currentColor" stroke-width="1.6"/><rect x="16" y="4" width="3.5" height="4" rx="1" fill="#F2B705" stroke="currentColor" stroke-width="1.6"/></svg>`,
  map: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/><path d="M9 4v14M15 6v14" stroke="currentColor" stroke-width="2"/></svg>`,
  codex: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><rect x="4" y="3" width="16" height="18" rx="3" stroke="currentColor" stroke-width="2.3"/><path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  wheel: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="2.3"/><circle cx="12" cy="12" r="3" fill="#F2B705" stroke="currentColor" stroke-width="2"/><path d="M12 3.5V9M12 15v5.5M3.5 12H9M15 12h5.5" stroke="currentColor" stroke-width="2"/></svg>`,
  workshop: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9z" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/></svg>`,
  gear: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2.4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  pause: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><rect x="6" y="4" width="4.5" height="16" rx="1.5" fill="currentColor"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.5" fill="currentColor"/></svg>`,
  starFilled: `<svg viewBox="0 0 24 24" width="16" height="16" fill="#F2B705"><path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5z" stroke="#4A2545" stroke-width="2" stroke-linejoin="round"/></svg>`,
  starOutline: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none"><path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5z" stroke="#4A2545" stroke-width="2" stroke-linejoin="round"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M13 2L5 13h6l-1 9 9-12h-6l0-8z" fill="#F2B705" stroke="#4A2545" stroke-width="2" stroke-linejoin="round"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M12 3l8 3v6c0 5-3.4 8.2-8 9.5C7.4 20.2 4 17 4 12V6l8-3z" fill="#1F8A8C" stroke="#4A2545" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
  check: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none"><path d="M5 13l4 4L19 7" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};
function renderSalvageSvg(svgPath, size = 24) {
  return `<svg viewBox="0 0 32 32" width="${size}" height="${size}" fill="none" xmlns="http://www.w3.org/2000/svg">${svgPath}</svg>`;
}

// src/main.ts
function $(id) {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing element #${id}`);
  return el;
}
var canvas = document.getElementById("game-canvas");
var hpPipsEl = $("hp-pips");
var armorPipsEl = $("armor-pips");
var speedTagEl = $("speed-tag");
var doorShieldTagEl = $("door-shield-tag");
var nextShotPillEl = $("next-shot-pill");
var scoreEl = $("hud-score");
var bestEl = $("hud-best");
var hudCodexCountEl = $("hud-codex-count");
var hudVersionPillEl = $("hud-version-pill");
var classicWaveBadgeEl = $("classic-wave-badge");
var waveEl = $("hud-wave");
var enemiesEl = $("hud-enemies");
var owLocationBarEl = $("ow-location-bar");
var owZonePillEl = $("ow-zone-pill");
var owAreaNameEl = $("ow-area-name");
var owChunkCoordEl = $("ow-chunk-coord");
var owObjectivePillEl = $("ow-objective-pill");
var owObjectiveTextEl = $("ow-objective-text");
var minimapCardEl = $("minimap-card");
var minimapCanvas = document.getElementById("minimap-canvas");
var minimapCtx = minimapCanvas.getContext("2d");
var minimapCoreRatioEl = $("minimap-core-ratio");
var minimapFrontierLabelEl = $("minimap-frontier-label");
var worldModalEl = $("world-modal");
var binderBodyEl = $("binder-body");
var btnOpenWorldModal = $("btn-world-map");
var btnOpenCodex = $("btn-codex");
var btnCloseWorldModal = $("btn-world-close");
var btnReturnWorkshop = $("btn-workshop");
var btnPause = $("btn-pause");
var contextualActionPillEl = $("contextual-action-pill");
var contextualActionTitleEl = $("contextual-action-title");
var contextualActionSubEl = $("contextual-action-sub");
var quickWheelModalEl = $("quick-wheel-modal");
var wheelFamilyFiltersEl = $("wheel-family-filters");
var wheelSlotsEl = $("wheel-slots");
var wheelDetailBoxEl = $("wheel-detail-box");
var btnWheel = $("btn-wheel");
var btnWheelClose = $("btn-wheel-close");
var bossWrapEl = $("boss-bar-wrap");
var bossNameEl = $("boss-bar-name");
var bossFillEl = $("boss-bar-fill");
var bossHpTextEl = $("boss-hp-text");
var bossBannerEl = $("boss-status-banner");
var statusToastEl = $("status-toast");
var activeEffectBadgeEl = $("active-effect-badge");
var noScrapAlertEl = $("no-scrap-alert");
var tutBannerEl = $("tutorial-banner");
var tutStepLabelEl = $("tut-step-label");
var tutStepTextEl = $("tut-step-text");
var titleScreen = $("title-screen");
var titleMascotEl = $("title-mascot");
var titleBestEl = $("title-best");
var titleSaveNoteEl = $("title-save-note");
var upgradeScreen = $("upgrade-screen");
var upgradeWaveTitleEl = $("upgrade-wave-title");
var gameoverScreen = $("gameover-screen");
var endTitleEl = $("end-title");
var endDescEl = $("end-desc");
var endScoreEl = $("end-score");
var endBestEl = $("end-best");
var endWaveEl = $("end-wave");
var endKillsEl = $("end-kills");
var btnOpenWorld = $("btn-open-world");
var btnClassic = $("btn-classic");
var btnRetry = $("btn-retry");
var btnEndMenu = $("btn-end-menu");
var btnCycle = $("btn-cycle");
var btnTutSkip = $("btn-tut-skip");
var btnTutRestart = $("btn-tut-restart");
titleMascotEl.innerHTML = MASCOT_BOT_SVG;
btnOpenWorldModal.innerHTML = `${ICON_SVG.map}<span>\u5730\u5716</span>`;
btnOpenCodex.innerHTML = `${ICON_SVG.codex}<span>\u5716\u9451</span>`;
btnReturnWorkshop.innerHTML = `${ICON_SVG.workshop}<span>\u5DE5\u574A</span>`;
btnPause.innerHTML = `${ICON_SVG.pause}<span>\u66AB\u505C</span>`;
$("up-icon-radius").innerHTML = ICON_SVG.magnet;
$("up-icon-light").innerHTML = ICON_SVG.bolt;
$("up-icon-throw").innerHTML = ICON_SVG.gear;
var TUTORIAL_TEXTS = {
  1: { label: "\u65B0\u624B\u6559\u5B78 1 / 3", text: "\u4F7F\u7528 WASD / \u65B9\u5411\u9375\u79FB\u52D5\u6A5F\u5668\u4EBA\uFF01" },
  2: { label: "\u65B0\u624B\u6559\u5B78 2 / 3", text: "\u6309\u4F4F\u3010\u7A7A\u767D\u9375 / \u5438\u9435\u3011\u5438\u6536\u81F3\u5C11 2 \u4EF6\u5EE2\u9435\uFF01" },
  3: { label: "\u65B0\u624B\u6559\u5B78 3 / 3", text: "\u6309\u3010Q\u3011\u5207\u63DB\u5F48\u7A2E\uFF0C\u6309\u3010F / \u767C\u5C04\u3011\u7838\u51FA\u5EE2\u9435\uFF01" }
};
var latestState = null;
var binderOpen = false;
var activeTab = "quests";
var questFilter = "all";
var codexFilter = "all";
var wheelOpen = false;
function openBinder(tab) {
  if (!latestState || latestState.screen !== "playing") return;
  closeQuickWheel();
  activeTab = tab;
  binderOpen = true;
  if (tab === "settings") {
    game.pause();
  }
  updateTabButtons();
  renderBinder(latestState);
  worldModalEl.classList.add("visible");
}
function closeBinder() {
  if (!binderOpen) return;
  binderOpen = false;
  worldModalEl.classList.remove("visible");
  if (latestState?.paused) {
    game.resume();
  }
}
function openQuickWheel() {
  if (!latestState || latestState.screen !== "playing") return;
  closeBinder();
  wheelOpen = true;
  game.pause();
  renderQuickWheel(latestState);
  quickWheelModalEl.classList.add("visible");
}
function closeQuickWheel() {
  if(wheelOpen&&latestState?.paused)game.resume();
  wheelOpen = false;
  quickWheelModalEl.classList.remove("visible");
}
function updateTabButtons() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === activeTab);
  });
}
function renderQuickWheel(snap) {
  wheelFamilyFiltersEl.innerHTML = "";
  for (const fam of SALVAGE_FAMILIES) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "filter-chip" + (snap.activeFamilyFilter === fam.id ? " active" : "");
    b.textContent = fam.label;
    b.addEventListener("click", () => {
      game.setFamilyFilter(fam.id);
      if (latestState) renderQuickWheel(latestState);
    });
    wheelFamilyFiltersEl.appendChild(b);
  }
  wheelSlotsEl.innerHTML = "";
  const matching=snap.inventory.filter(kind=>snap.activeFamilyFilter==="all"||SALVAGE_DEFS[kind].family===snap.activeFamilyFilter);
  let wheelIndex=0;
  if (snap.inventory.length === 0) {
    wheelSlotsEl.innerHTML = '<div style="grid-column:1/-1;text-align:center;font-weight:800;padding:12px;">\u76EE\u524D\u6C92\u6709\u651C\u5E36\u5EE2\u9435\uFF0C\u6309\u4F4F\u7A7A\u767D\u9375\u5438\u53D6\uFF01</div>';
    return;
  }
  snap.inventory.forEach((kind, idx) => {
    const def = SALVAGE_DEFS[kind];
    if (snap.activeFamilyFilter !== "all" && def.family !== snap.activeFamilyFilter) return;
    const isFav = snap.favouriteSalvage.includes(kind);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "wheel-slot-btn" + (idx === snap.selectedIndex ? " active" : "");
    const angle=wheelIndex++/Math.max(1,matching.length)*Math.PI*2-Math.PI*.5;
    btn.style.setProperty("--wheel-x",String(Math.cos(angle)));
    btn.style.setProperty("--wheel-y",String(Math.sin(angle)));
    btn.setAttribute("aria-label",def.name+" · "+def.roleLabel);
    btn.innerHTML = `${renderSalvageSvg(def.svgPath, 34)}<span>${def.name}${isFav ? " \u2605" : ""}</span><span style="font-size:10.5px;color:#1F8A8C;">${def.roleLabel}</span>`;
    btn.addEventListener("click", () => {
      game.selectScrapByIndex(idx);
      wheelDetailBoxEl.innerHTML = `<strong>${def.name}</strong>\uFF08${def.roleLabel} \xB7 \u91CD\u91CF ${def.weight}\uFF09\uFF1A${def.codexDesc}`;
      closeQuickWheel();
    });
    wheelSlotsEl.appendChild(btn);
  });
  if (wheelSlotsEl.children.length === 0) {
    wheelSlotsEl.innerHTML = '<div style="grid-column:1/-1;text-align:center;font-weight:800;padding:12px;">\u6B64\u5206\u985E\u76EE\u524D\u7121\u5EAB\u5B58\u5EE2\u9435\uFF0C\u8ACB\u5207\u63DB\u300C\u5168\u90E8\u300D\u67E5\u770B\u3002</div>';
  }
}
function renderBinder(snap) {
  binderBodyEl.innerHTML = "";
  if (activeTab === "quests") {
    const story = document.createElement("div");
    story.className = "story-banner";
    const completedMissionCount = snap.missions.filter((m) => m.completed).length;
    story.innerHTML = `<div>\u4E3B\u7DDA\u9032\u5EA6\uFF1A\u5DE5\u7A0B\u4EFB\u52D9\u93C8 (${completedMissionCount}/3) \xB7 \u4E2D\u7E7C\u7AD9 (${snap.mainRelaysRepaired}/3) \u2192 \u8981\u585E\u5927\u6A4B (${snap.fortressBridgeRestored ? "\u5DF2\u901A" : "\u672A\u901A"})</div><span class="story-pill">${snap.missionPrizes.length > 0 ? `\u734E\u76C3 ${snap.missionPrizes.length}/3` : `${snap.repeatableContract.title} (${snap.repeatableContract.progress}/${snap.repeatableContract.target})`}</span>`;
    binderBodyEl.appendChild(story);
    const chainsHeader = document.createElement("div");
    chainsHeader.className = "area-summary-box";
    chainsHeader.style.padding = "8px 12px";
    chainsHeader.innerHTML = `<strong>\u4E09\u5927\u5DE5\u7A0B\u4EFB\u52D9\u93C8\uFF08\u652F\u63F4\u5730\u5716/\u6307\u5357\u91DD\u5C0E\u5F15\u3001\u734E\u76C3\u734E\u52F5\u8207\u96A8\u6642\u7DF4\u7FD2\u91CD\u73A9\uFF09</strong>` + (snap.missionPrizes.length > 0 ? `<div style="margin-top:4px;color:#1F8A8C;">\u5DF2\u7372\u5F97\u734E\u7AE0\uFF1A${snap.missionPrizes.join("\u3001")}</div>` : "");
    binderBodyEl.appendChild(chainsHeader);
    const missionGrid = document.createElement("div");
    missionGrid.className = "card-grid";
    for (const m of snap.missions) {
      const card = document.createElement("div");
      card.className = "mission-chain-card" + (m.completed ? " done" : m.id === snap.trackedMissionId ? " tracked" : "");
      const statusBadge = m.practiceMode ? "\u7DF4\u7FD2\u4E2D" : m.completed ? "\u5DF2\u5B8C\u6210" : `${m.step}/${m.totalSteps}`;
      card.innerHTML = `<div class="card-head"><span>${m.title}</span><span class="card-tag ${m.completed ? "" : "mustard"}">${m.districtName} \xB7 ${statusBadge}</span></div><div class="card-sub">${m.subtitle}</div><div class="card-sub" style="color:#1F8A8C;">${m.stepLabel}</div><div class="card-head" style="font-size:11.5px;margin-top:2px;"><span>\u734E\u52F5\uFF1A${m.rewardLabel}</span></div><div class="mission-actions"></div>`;
      const actionsEl = card.querySelector(".mission-actions");
      const trackBtn = document.createElement("button");
      trackBtn.type = "button";
      trackBtn.className = "mini-inline-btn" + (m.id === snap.trackedMissionId ? " mustard" : "");
      trackBtn.textContent = m.id === snap.trackedMissionId ? "\u6307\u5357\u91DD\u8FFD\u8E64\u4E2D" : "\u8FFD\u8E64\u8207\u5C0E\u822A";
      trackBtn.addEventListener("click", () => {
        game.setTrackedMission(m.id);
        closeBinder();
      });
      actionsEl.appendChild(trackBtn);
      const practiceBtn = document.createElement("button");
      practiceBtn.type = "button";
      practiceBtn.className = "mini-inline-btn mustard";
      practiceBtn.textContent = m.completed ? "\u91CD\u73A9 / \u7DF4\u7FD2" : "\u50B3\u9001\u7DF4\u7FD2";
      practiceBtn.addEventListener("click", () => {
        game.startMissionPractice(m.id, true);
        closeBinder();
      });
      actionsEl.appendChild(practiceBtn);
      missionGrid.appendChild(card);
    }
    binderBodyEl.appendChild(missionGrid);
    const filterRow = document.createElement("div");
    filterRow.className = "filter-row";
    const filters = [
      { id: "all", label: `\u5168\u90E8\u652F\u7DDA (${snap.completedObjectiveCount}/${snap.totalObjectiveCount})` },
      { id: "noncombat", label: "\u975E\u6230\u9B25\u89E3\u8B0E" },
      { id: "combat", label: "\u6230\u9B25\u6311\u6230" }
    ];
    for (const f of filters) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip" + (questFilter === f.id ? " active" : "");
      btn.textContent = f.label;
      btn.addEventListener("click", () => {
        questFilter = f.id;
        if (latestState) renderBinder(latestState);
      });
      filterRow.appendChild(btn);
    }
    binderBodyEl.appendChild(filterRow);
    const grid = document.createElement("div");
    grid.className = "card-grid";
    for (const ob of snap.objectives) {
      if (questFilter === "noncombat" && !ob.nonCombat) continue;
      if (questFilter === "combat" && ob.nonCombat) continue;
      const card = document.createElement("button");
      card.type = "button";
      card.className = "item-card";
      if (ob.completed) card.classList.add("done");
      else if (ob.id === snap.trackedObjectiveId) card.classList.add("tracked");
      const progText = ob.completed ? "\u5DF2\u5B8C\u6210" : ob.type === "relay_defense" ? `${Math.floor(ob.progress)}/${ob.target}\u79D2` : `${Math.floor(ob.progress)}/${ob.target}`;
      card.innerHTML = `<div class="card-head"><span>${ob.title}</span><span class="card-tag ${ob.nonCombat ? "" : "mustard"}">${ob.districtName}</span></div><div class="card-sub">${ob.hint}</div><div class="card-head" style="margin-top:auto;font-size:11.5px;"><span>\u9032\u5EA6\uFF1A${progText}</span><span style="color:#1F8A8C;">${ob.rewardLabel}</span></div>`;
      if (!ob.completed) {
        card.addEventListener("click", () => {
          game.setTrackedObjective(ob.id);
          closeBinder();
        });
      }
      grid.appendChild(card);
    }
    binderBodyEl.appendChild(grid);
  } else if (activeTab === "map") {
    const st = snap.mapStats;
    const summary = document.createElement("div");
    summary.className = "area-summary-box";
    summary.innerHTML = `<div><strong>\u6838\u5FC3\u958B\u653E\u4E16\u754C (${st.coreGridSize})\uFF1A</strong>16 \u5340\u584A \xB7 \u53EF\u884C\u8D70\u9762\u7A4D <strong style="color:#1F8A8C;">${st.coreWalkableAreaM2.toLocaleString()} m\xB2\uFF08${st.coreAreaRatio}\xD7 \u7D93\u5178\u6230\u5834\uFF09</strong></div><div><strong>${st.frontierLabel}</strong> \xB7 \u5DF2\u63A2\u7D22 ${snap.visitedFrontierCount} \u8655\u908A\u5883\u5340\u584A \xB7 \u52D5\u614B\u8F09\u5165 ${st.activeChunkCount} \u5340</div>`;
    binderBodyEl.appendChild(summary);
    const navKey=document.createElement("div");navKey.className="area-summary-box";
    navKey.textContent="⚡ 金色虛線：工坊磁索 · 紫圈：西北磁暴區";
    binderBodyEl.appendChild(navKey);
    const grid = document.createElement("div");
    grid.className = "card-grid";
    for (const wp of snap.waypoints) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "item-card" + (wp.discovered ? "" : " locked");
      card.disabled = !wp.discovered;
      const rail=snap.railStation&&SCRAP_RAIL_STATIONS.has(wp.id)&&
        (snap.railStation==="wp_workshop")!==(wp.id==="wp_workshop");
      card.innerHTML = `<div class="card-head"><span>${wp.name}</span><span class="card-tag ${wp.discovered ? "" : "mustard"}">${wp.discovered ? (rail?"⚡ 磁力滑索":"\u53EF\u50B3\u9001") : "\u672A\u767C\u73FE"}</span></div><div class="card-sub">${wp.districtName} \xB7 \u5340\u584A (${wp.cx}, ${wp.cz})</div>`;
      if (wp.discovered) {
        card.addEventListener("click", () => {
          if(!game.startRail(wp.id))game.travelToWaypoint(wp.id);
          closeBinder();
        });
      }
      grid.appendChild(card);
    }
    binderBodyEl.appendChild(grid);
  } else if (activeTab === "codex") {
    const headInfo = document.createElement("div");
    headInfo.className = "story-banner";
    headInfo.innerHTML = `<div>\u5EE2\u9435\u63A2\u96AA\u5716\u9451\uFF1A\u5DF2\u767C\u73FE ${snap.discoveredSalvage.length} / ${snap.totalSalvageTypes} \u7A2E\u5BE6\u9AD4\u5EE2\u9435</div><span class="story-pill">\u5DF2\u89E3\u9396\u914D\u65B9\uFF1A${snap.unlockedRecipes.length} \u9805</span>`;
    binderBodyEl.appendChild(headInfo);
    const filterRow = document.createElement("div");
    filterRow.className = "filter-row";
    for (const fam of SALVAGE_FAMILIES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip" + (codexFilter === fam.id ? " active" : "");
      btn.textContent = fam.label;
      btn.addEventListener("click", () => {
        codexFilter = fam.id;
        if (latestState) renderBinder(latestState);
      });
      filterRow.appendChild(btn);
    }
    binderBodyEl.appendChild(filterRow);
    const grid = document.createElement("div");
    grid.className = "codex-grid";
    for (const kind of ALL_SCRAP_KINDS) {
      const def = SALVAGE_DEFS[kind];
      if (codexFilter !== "all" && def.family !== codexFilter) continue;
      const found = snap.discoveredSalvage.includes(kind);
      const fav = snap.favouriteSalvage.includes(kind);
      const card = document.createElement("div");
      card.className = "codex-card" + (found ? "" : " undiscovered");
      card.innerHTML = `<div class="codex-top">${renderSalvageSvg(def.svgPath, 32)}<button type="button" class="fav-btn" title="\u52A0\u5165\u6700\u611B">${fav ? ICON_SVG.starFilled : ICON_SVG.starOutline}</button></div><div style="font-weight:800;font-size:13.5px;">${found ? def.name : "\u672A\u767C\u73FE\u5EE2\u9435"}</div><div style="font-size:11px;font-weight:800;color:#1F8A8C;">${def.roleLabel} \xB7 \u91CD\u91CF ${def.weight}</div><div class="card-sub" style="font-size:11.5px;">${found ? def.codexDesc : "\u63A2\u7D22\u5404\u5340\u5373\u53EF\u5438\u53D6\u89E3\u9396\u3002"}</div>`;
      const favBtn = card.querySelector(".fav-btn");
      favBtn.addEventListener("click", () => {
        game.toggleFavouriteSalvage(kind);
        if (latestState) renderBinder(latestState);
      });
      grid.appendChild(card);
    }
    binderBodyEl.appendChild(grid);
  } else {
    const box = document.createElement("div");
    box.className = "area-summary-box";
    box.innerHTML = `<strong>\u904A\u6232\u5DF2\u66AB\u505C</strong> \xB7 \u4F60\u53EF\u4EE5\u5207\u63DB\u97F3\u6548\u3001\u756B\u9762\u9707\u52D5\u3001\u624B\u52D5\u5B58\u6A94\u6216\u8FD4\u56DE\u4E3B\u9078\u55AE\uFF08\u5207\u63DB\u6A21\u5F0F\u4E0D\u6703\u91CD\u7F6E\u820A\u7D00\u9304\uFF09\u3002`;
    binderBodyEl.appendChild(box);
    const edition=document.createElement("div");edition.className="area-summary-box";
    edition.textContent=`${snap.versionBadge} · 圖鑑 ${snap.discoveredSalvage.length}/${snap.totalSalvageTypes}`;
    binderBodyEl.appendChild(edition);
    const row = document.createElement("div");
    row.style.display = "flex";
    row.style.flexWrap = "wrap";
    row.style.gap = "9px";
    const mkBtn = (label, cls, onClick) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `touch-chip-btn ${cls}`;
      b.textContent = label;
      b.addEventListener("click", onClick);
      row.appendChild(b);
      return b;
    };
    mkBtn("\u7E7C\u7E8C\u5192\u96AA", "mustard", () => closeBinder()).setAttribute("data-arcade-resume", "");
    mkBtn(`\u95DC\u9589\u9707\u52D5\uFF1A${snap.noShake ? "\u958B" : "\u95DC"}`, "", () => {
      game.toggleNoShake();
      if (latestState) renderBinder(latestState);
    });
    if(snap.mode==="classic") mkBtn("重玩本局","teal",()=>{closeBinder();game.startClassicRun();});
    mkBtn("\u5207\u63DB\u97F3\u6548", "", () => {
      game.toggleMute();
    });
    if (snap.mode === "open_world") {
      mkBtn("\u7ACB\u5373\u5B58\u6A94", "teal", () => {
        void game.saveOpenWorldNow();
        closeBinder();
      });
    }
    mkBtn("\u8FD4\u56DE\u4E3B\u9078\u55AE", "plum", () => {
      closeBinder();
      game.returnToTitle();
    });
    if (snap.mode === "open_world") {
      mkBtn("\u91CD\u8A2D\u958B\u653E\u4E16\u754C\u5B58\u6A94", "", () => {
        closeBinder();
        void game.resetOpenWorldSave();
      });
    }
    binderBodyEl.appendChild(row);
  }
}
function syncHud(snap) {
  latestState = snap;
  if (window.game) {
    window.game.state = snap;
  }
  if (hpPipsEl.children.length !== snap.maxLives) {
    hpPipsEl.innerHTML = "";
    for (let i = 0; i < snap.maxLives; i++) {
      const d = document.createElement("div");
      d.className = "hp-pip";
      hpPipsEl.appendChild(d);
    }
  }
  for (let i = 0; i < snap.maxLives; i++) {
    hpPipsEl.children[i]?.classList.toggle("filled", i < snap.lives);
  }
  if (armorPipsEl.children.length !== snap.maxArmor) {
    armorPipsEl.innerHTML = "";
    for (let i = 0; i < snap.maxArmor; i++) {
      const d = document.createElement("button");
      d.type = "button";
      d.className = "armor-pip";
      d.addEventListener("click", () => game.selectScrapByIndex(i));
      armorPipsEl.appendChild(d);
    }
  }
  for (let i = 0; i < snap.maxArmor; i++) {
    const pip = armorPipsEl.children[i];
    const kind = snap.inventory[i];
    pip.className = "armor-pip";
    if (kind) {
      const def = SALVAGE_DEFS[kind];
      pip.classList.add("filled");
      if (i === snap.selectedIndex) pip.classList.add("selected");
      pip.innerHTML = renderSalvageSvg(def.svgPath, 20);
      pip.title = `${def.name}\uFF08${def.roleLabel}\uFF09`;
    } else {
      pip.innerHTML = "";
      pip.title = "\u7A7A\u6B04\u4F4D";
    }
  }
  doorShieldTagEl.classList.toggle("visible", snap.hasDoorShield);
  speedTagEl.textContent = `${Math.round(snap.speedRatio * 100)}%`;
  nextShotPillEl.className = "next-shot-pill";
  if (snap.nextShotKind) {
    const def = SALVAGE_DEFS[snap.nextShotKind];
    nextShotPillEl.innerHTML = `${renderSalvageSvg(def.svgPath, 18)}<span>${def.name}\u30FB${def.roleLabel}</span>`;
  } else {
    nextShotPillEl.classList.add("empty");
    nextShotPillEl.textContent = "\u7121\u5F48\u85E5";
  }
  scoreEl.textContent = String(snap.score);
  bestEl.textContent = String(snap.bestScore);
  hudCodexCountEl.textContent = `\u5716\u9451 ${snap.discoveredSalvage.length}/${snap.totalSalvageTypes}`;
  hudVersionPillEl.textContent = snap.versionBadge;
  titleBestEl.textContent = snap.bestScore > 0 ? `最高紀錄：${snap.bestScore} 分` : "V5 尚未有紀錄";
  if(snap.legacyBest>0)titleBestEl.textContent+=` · 舊版共用 ${snap.legacyBest} 分`;
  titleSaveNoteEl.textContent = snap.hasSavedOpenWorld ? `\u5DF2\u5075\u6E2C\u63A2\u96AA\u5B58\u6A94 \xB7 \u5716\u9451 ${snap.discoveredSalvage.length}/${snap.totalSalvageTypes} \xB7 \u4E3B\u7DDA ${snap.missions.filter((m) => m.completed).length}/3 \xB7 \u652F\u7DDA ${snap.completedObjectiveCount}/${snap.totalObjectiveCount}` : `3 \u5927\u5B8C\u6574\u4EFB\u52D9\u93C8 + 4 \u7A2E\u7269\u7406\u5DE5\u5177 + 21 \u7A2E\u5EE2\u9435 + \u7121\u9650\u908A\u5883`;
  const isOW = snap.mode === "open_world";
  const poleChip=$("btn-battle-pole");
  poleChip.textContent=snap.pulseCooldown>0?`${snap.combatPolarity} · ${Math.ceil(snap.pulseCooldown)}s`:`${snap.combatPolarity} 極`;
  poleChip.disabled=snap.pulseCooldown>0||snap.railRide;
  poleChip.dataset.pole=snap.combatPolarity;
  poleChip.hidden=snap.screen!=="playing"||!!snap.contextualPrompt?.visible;
  classicWaveBadgeEl.style.display = isOW ? "none" : "flex";
  owLocationBarEl.style.display = isOW ? "flex" : "none";
  owObjectivePillEl.style.display = isOW ? "inline-flex" : "none";
  minimapCardEl.style.display = isOW ? "flex" : "none";
  btnOpenWorldModal.style.display = isOW ? "inline-flex" : "none";
  btnOpenCodex.style.display = isOW ? "inline-flex" : "none";
  btnReturnWorkshop.style.display = isOW ? "inline-flex" : "none";
  hudCodexCountEl.style.display = isOW ? "block" : "none";
  if (isOW && snap.screen === "playing" && snap.contextualPrompt?.visible) {
    contextualActionTitleEl.textContent = snap.contextualPrompt.label;
    contextualActionSubEl.textContent = snap.contextualPrompt.subLabel;
    contextualActionPillEl.className = "contextual-action-pill visible";
    if (snap.contextualPrompt.kind === "polarity") {
      contextualActionPillEl.classList.add(snap.contextualPrompt.polarity === "N" ? "pole-n" : "pole-s");
    }
  } else {
    contextualActionPillEl.className = "contextual-action-pill";
  }
  if (isOW) {
    owZonePillEl.textContent = snap.isFrontier ? "\u7A0B\u5E8F\u908A\u5883" : "\u6838\u5FC3\u5340";
    owZonePillEl.className = `ow-zone-pill ${snap.isFrontier ? "frontier" : "core"}`;
    owAreaNameEl.textContent = snap.inSafeZone ? `${snap.areaName}\uFF08\u5B89\u5168\u71DF\u5730\uFF09` : snap.areaName;
    owChunkCoordEl.textContent = `\u5340\u584A (${snap.chunkX}, ${snap.chunkZ}) \xB7 \u8DDD\u96E2\u5DE5\u574A ${snap.distanceFromWorkshop}m`;
    const trackedMission = snap.trackedMissionId ? snap.missions.find((m) => m.id === snap.trackedMissionId) : null;
    const trackedObj = snap.objectives.find((o) => o.id === snap.trackedObjectiveId && !o.completed);
    if (trackedMission && (!trackedMission.completed || trackedMission.practiceMode)) {
      owObjectiveTextEl.textContent = `${trackedMission.title} \xB7 ${trackedMission.stepLabel}`;
    } else if (trackedObj) {
      const prog = trackedObj.type === "relay_defense" ? `${Math.floor(trackedObj.progress)}/${trackedObj.target}\u79D2` : `${Math.floor(trackedObj.progress)}/${trackedObj.target}`;
      owObjectiveTextEl.textContent = `\u4E3B\u7DDA\u4E2D\u7E7C ${snap.mainRelaysRepaired}/3 \xB7 ${trackedObj.title} (${prog})`;
    } else {
      owObjectiveTextEl.textContent = `\u4EFB\u52D9\u93C8 ${snap.missions.filter((m) => m.completed).length}/3 \xB7 \u652F\u7DDA ${snap.completedObjectiveCount}/${snap.totalObjectiveCount}`;
    }
    minimapCoreRatioEl.textContent = `\u6838\u5FC3\u53EF\u884C\u8D70\u9762\u7A4D\uFF1A${snap.mapStats.coreAreaRatio}\xD7 \u7D93\u5178\u6230\u5834`;
    minimapFrontierLabelEl.textContent = snap.isFrontier ? `\u908A\u5883 (${snap.chunkX},${snap.chunkZ}) \xB7 \u8F09\u5165${snap.mapStats.activeChunkCount}\u5340` : `\u7A0B\u5E8F\u908A\u5883\uFF1A\u5168\u65B9\u5411\u7121\u9650\u5EF6\u4F38`;
    if (minimapCtx) {
      renderMinimapCanvas(
        minimapCtx,
        minimapCanvas.width,
        minimapCanvas.height,
        snap.player.x,
        snap.player.z,
        snap.player.facing,
        snap.waypoints,
        snap.objectives,
        snap.trackedObjectiveId,
        snap.missions,
        snap.trackedMissionId,
        snap.harborFerryPos,
        snap.landfillCartPos
      );
    }
  } else {
    const waveNames = ["", "\u62FE\u8352\u885D\u92D2\u9663", "\u78C1\u529B\u6DF7\u6230\u5340", "\u58D3\u788E\u6A5F\u9738\u738B"];
    waveEl.textContent = `\u7B2C ${snap.wave} / ${snap.totalWaves} \u6CE2\u30FB${waveNames[snap.wave] || ""}`;
    enemiesEl.textContent = snap.tutorialStep < 4 ? "\u6559\u5B78\u4E2D" : `\u5269\u9918 ${snap.enemiesRemaining}`;
  }
  if (snap.bossMaxHp > 0 && snap.screen === "playing") {
    bossWrapEl.classList.add("visible");
    bossNameEl.textContent = snap.bossName || "\u88DD\u7532\u58D3\u788E\u6A5F\u9738\u738B";
    const pct = Math.max(0, Math.min(100, snap.bossHp / snap.bossMaxHp * 100));
    bossFillEl.style.width = `${pct}%`;
    bossHpTextEl.textContent = `${snap.bossHp} / ${snap.bossMaxHp}`;
    if (snap.bossState === "vulnerable") {
      bossBannerEl.textContent = "\u9738\u738B\u904E\u71B1\u66B4\u9732\uFF01\u5FEB\u767C\u5C04\u5EE2\u9435\u75DB\u64CA\uFF081.5\u500D\u50B7\u5BB3\uFF09\uFF01";
      bossBannerEl.classList.add("visible");
    } else if (snap.bossState === "slam_warn") {
      bossBannerEl.textContent = "\u5927\u7BC4\u570D\u9707\u5730\u9810\u8B66\uFF01\u5FEB\u9003\u96E2\u8B66\u6212\u5708\uFF01";
      bossBannerEl.classList.add("visible");
    } else if (snap.bossState === "charge_warn") {
      bossBannerEl.textContent = "\u9738\u738B\u885D\u92D2\u8DEF\u5F91\u9396\u5B9A\uFF0C\u6E96\u5099\u5074\u9583\uFF01";
      bossBannerEl.classList.add("visible");
    } else {
      bossBannerEl.classList.remove("visible");
    }
  } else {
    bossWrapEl.classList.remove("visible");
    bossBannerEl.classList.remove("visible");
  }
  if (snap.screen === "playing" && snap.activeEffectLabel) {
    activeEffectBadgeEl.textContent = snap.activeEffectLabel;
    activeEffectBadgeEl.classList.add("visible");
  } else {
    activeEffectBadgeEl.classList.remove("visible");
  }
  if (snap.screen === "playing" && snap.statusToast) {
    statusToastEl.textContent = snap.statusToast;
    statusToastEl.classList.add("visible");
  } else {
    statusToastEl.classList.remove("visible");
  }
  if (!isOW && snap.screen === "playing" && snap.tutorialStep < 4) {
    const info = TUTORIAL_TEXTS[snap.tutorialStep];
    tutStepLabelEl.textContent = info.label;
    tutStepTextEl.textContent = info.text;
    tutBannerEl.classList.add("visible");
  } else {
    tutBannerEl.classList.remove("visible");
  }
  noScrapAlertEl.classList.toggle("visible", snap.screen === "playing" && snap.noScrapPrompt);
  const uiLayer = document.getElementById("ui-layer");
  if (uiLayer) {
    uiLayer.classList.toggle("hidden", snap.screen === "title");
  }
  titleScreen.classList.toggle("visible", snap.screen === "title");
  if (snap.screen !== "upgrade") {
    upgradeScreen.classList.remove("visible");
  }
  if (snap.screen !== "gameover") {
    gameoverScreen.classList.remove("visible");
  }
  if (snap.screen !== "playing") {
    closeBinder();
    closeQuickWheel();
  }
}
var game = new ScrapGame(canvas, {
  onStateChange: (snap) => syncHud(snap),
  onUpgradePrompt: (completedWave) => {
    upgradeWaveTitleEl.textContent = `\u7B2C ${completedWave} \u6CE2\u5B8C\u6210\uFF01\u9078\u64C7\u6539\u9020\u96F6\u4EF6`;
    upgradeScreen.classList.add("visible");
  },
  onGameOver: (snap) => {
    endTitleEl.textContent = snap.victory ? "\u5927\u52DD\u5229\uFF01\u5783\u573E\u738B\u570B\u5B88\u4F4F\u4E86\uFF01" : "\u6A5F\u9AD4\u6545\u969C\u2026\u518D\u6311\u6230\u4E00\u6B21\u5427\uFF01";
    endDescEl.textContent = snap.victory ? "\u4F60\u7528\u6230\u8853\u5EE2\u9435\u6210\u529F\u64CA\u5012\u4E86\u88DD\u7532\u58D3\u788E\u6A5F\u9738\u738B\uFF01" : "\u5584\u7528\u3010Q \u5207\u63DB\u3011\u642D\u914D\u8ECA\u9580\u64CB\u91CD\u64CA\u3001\u9F52\u8F2A\u7A7F\u900F\u8207\u9435\u7F50\u5FEB\u5C04\uFF01";
    endScoreEl.textContent = String(snap.score);
    endBestEl.textContent = String(snap.bestScore);
    endWaveEl.textContent = `${snap.wave} / ${snap.totalWaves}`;
    endKillsEl.textContent = String(snap.kills);
    gameoverScreen.classList.add("visible");
  }
});
window.game = {
  get state() {
    return latestState || game.getStateSnapshot();
  },
  set state(_v) {
  },
  sim: (seconds) => game.sim(seconds),
  pause: () => game.pause(),
  resume: () => game.resume(),
  selectUpgrade: (id) => game.selectUpgrade(id),
  startNewRun: () => game.startNewRun(),
  startOpenWorld: (fromSave = true) => game.startOpenWorldRun(fromSave),
  startClassic: () => game.startClassicRun(),
  returnToTitle: () => game.returnToTitle(),
  returnToWorkshop: () => game.returnToWorkshop(),
  travelToWaypoint: (waypointId) => game.travelToWaypoint(waypointId),
  setTrackedObjective: (objectiveId) => game.setTrackedObjective(objectiveId),
  setTrackedMission: (missionId) => game.setTrackedMission(missionId),
  startMissionPractice: (missionId, teleportToStart = true) => game.startMissionPractice(missionId, teleportToStart),
  togglePolarity: () => game.togglePolarity(),
  interactContextual: () => game.interactContextual(),
  teleportToChunk: (cx, cz) => game.teleportToChunk(cx, cz),
  saveOpenWorldNow: () => game.saveOpenWorldNow(),
  reloadOpenWorldFromSave: () => game.reloadOpenWorldFromSave(),
  resetOpenWorldSave: () => game.resetOpenWorldSave(),
  cycleScrap: () => game.cycleScrap(),
  selectScrapByIndex: (index) => game.selectScrapByIndex(index),
  selectScrapByKind: (kind) => game.selectScrapByKind(kind),
  toggleFavouriteSalvage: (kind) => game.toggleFavouriteSalvage(kind),
  setFamilyFilter: (family) => game.setFamilyFilter(family),
  fireSelectedScrap: () => game.fireSelectedScrap(),
  setNoShake: (enabled) => game.setNoShake(enabled),
  skipTutorial: () => game.skipTutorial(),
  restartTutorial: () => game.restartTutorial(),
  jumpToWave: (wave) => game.jumpToWave(wave),
  spawnTestScrapNearPlayer: (kind) => game.spawnTestScrapNearPlayer(kind),
  teleportToObjective: (objectiveId) => game.teleportToObjective(objectiveId)
};
$("btn-battle-pole").addEventListener("click",()=>game.switchBattlePolarity());
contextualActionPillEl.addEventListener("click", () => {
  game.interactContextual();
});
btnOpenWorld.addEventListener("click", () => {
  titleScreen.classList.remove("visible");
  game.startOpenWorldRun(true);
});
btnClassic.addEventListener("click", () => {
  titleScreen.classList.remove("visible");
  game.startClassicRun();
});
btnRetry.addEventListener("click", () => {
  gameoverScreen.classList.remove("visible");
  game.startClassicRun();
});
btnEndMenu.addEventListener("click", () => {
  gameoverScreen.classList.remove("visible");
  game.returnToTitle();
});
btnCycle.addEventListener("click", () => game.cycleScrap());
btnWheel.addEventListener("click", () => {
  if (wheelOpen) closeQuickWheel();
  else openQuickWheel();
});
btnWheelClose.addEventListener("click", () => closeQuickWheel());
btnTutSkip.addEventListener("click", () => game.skipTutorial());
btnTutRestart.addEventListener("click", () => game.restartTutorial());
btnOpenWorldModal.addEventListener("click", () => {
  if (binderOpen && activeTab === "map") closeBinder();
  else openBinder("map");
});
btnOpenCodex.addEventListener("click", () => {
  if (binderOpen && activeTab === "codex") closeBinder();
  else openBinder("codex");
});
btnPause.addEventListener("click", () => {
  if (binderOpen && activeTab === "settings") closeBinder();
  else openBinder("settings");
});
owObjectivePillEl.addEventListener("click", () => openBinder("quests"));
minimapCardEl.addEventListener("click", () => openBinder("map"));
btnCloseWorldModal.addEventListener("click", () => closeBinder());
btnReturnWorkshop.addEventListener("click", () => {
  closeBinder();
  game.returnToWorkshop();
});
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const tab = btn.dataset.tab;
    activeTab = tab;
    if (tab === "settings") game.pause();
    else if (latestState?.paused) game.resume();
    updateTabButtons();
    if (latestState) renderBinder(latestState);
  });
});
window.addEventListener("keydown", (e) => {
  if ((e.code === "KeyM" || e.key === "m" || e.key === "M") && !e.repeat) {
    if (latestState?.mode === "open_world" && latestState.screen === "playing") {
      if (binderOpen) closeBinder();
      else openBinder("quests");
    }
  } else if ((e.code === "KeyE" || e.key === "e" || e.key === "E" || e.code === "Tab") && !e.repeat) {
    if (latestState?.screen === "playing") {
      if (e.code === "Tab") e.preventDefault();
      if (wheelOpen) closeQuickWheel();
      else openQuickWheel();
    }
  } else if (e.code === "Escape") {
    if (binderOpen) closeBinder();
    else if (wheelOpen) closeQuickWheel();
    else if (latestState?.screen === "playing") openBinder("settings");
  }
});
document.querySelectorAll(".upgrade-card").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.upgrade;
    upgradeScreen.classList.remove("visible");
    game.selectUpgrade(id);
  });
});
void (async () => {
  try {
    await document.fonts.ready;
  } catch {
  }
  try {
    await game.init();
    btnOpenWorld.textContent = "開始探險（開放世界）";
    btnOpenWorld.disabled = false;
    btnClassic.disabled = false;
  } catch (error) {
    btnOpenWorld.textContent = "載入失敗，請重新整理";
    console.error("Unable to initialize Scrap Kingdom", error);
  }
})();
