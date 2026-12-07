// src/main.ts
import * as THREE2 from "three";

// src/audio.ts
var SFX_LIST = [
  "launch",
  "wall",
  "bumper",
  "hit",
  "kill",
  "shield",
  "wind",
  "lava",
  "ramp",
  "portal",
  "gate_hit",
  "stage_clear",
  "ui"
];
var AudioSystem = class {
  ctx = null;
  buffers = /* @__PURE__ */ new Map();
  bgmEl = null;
  unlocked = false;
  muted = false;
  lastPlayed = /* @__PURE__ */ new Map();
  constructor() {
    this.bgmEl = new Audio("./bgm_mistvale.mp3");
    this.bgmEl.loop = true;
    this.bgmEl.volume = 0.28;
    this.bgmEl.preload = "auto";
  }
  isMuted() {
    return this.muted;
  }
  setMuted(m) {
    this.muted = m;
    if (this.bgmEl) {
      this.bgmEl.muted = m;
      if (!m && this.unlocked && this.bgmEl.paused) {
        this.bgmEl.play().catch(() => {
        });
      }
    }
  }
  unlock() {
    if (this.unlocked) return;
    this.unlocked = true;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC && !this.ctx) {
        this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {
        });
      }
      void this.preloadAll();
    } catch {
    }
    if (this.bgmEl && !this.muted) {
      this.bgmEl.play().catch(() => {
      });
    }
  }
  async preloadAll() {
    if (!this.ctx) return;
    await Promise.all(
      SFX_LIST.map(async (name) => {
        try {
          const resp = await fetch(`./sfx_${name}.wav`);
          if (!resp.ok) return;
          const arr = await resp.arrayBuffer();
          if (!this.ctx) return;
          const buf = await this.ctx.decodeAudioData(arr);
          this.buffers.set(name, buf);
        } catch {
        }
      })
    );
  }
  play(name, volume = 0.55, pitchJitter = 0.06) {
    if (this.muted || !this.ctx || !this.unlocked) return;
    const now = performance.now();
    const prev = this.lastPlayed.get(name) ?? 0;
    if (now - prev < 45) return;
    this.lastPlayed.set(name, now);
    const buf = this.buffers.get(name);
    if (!buf) return;
    try {
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = 1 + (Math.random() * 2 - 1) * pitchJitter;
      const gain = this.ctx.createGain();
      gain.gain.value = volume;
      src.connect(gain);
      gain.connect(this.ctx.destination);
      src.start(0);
    } catch {
    }
  }
};

// src/chapters.ts
var CHAPTERS = [
  {
    id: "mistvale_outpost",
    nameZh: "\u9727\u8C37\u524D\u54E8",
    nameEn: "Mistvale Outpost",
    stages: [
      // Stage 1: Two toy spearmen with an easy direct hit
      {
        index: 0,
        nameZh: "\u4E00\u30FB\u524D\u54E8\u8A66\u92D2",
        nameEn: "1 \xB7 First Volley",
        cueZh: "\u7784\u6E96\u5169\u540D\u9676\u571F\u9577\u77DB\u5175\uFF01",
        cueEn: "Line up an easy direct hit!",
        spawns: [
          { kind: "spearman", col: 1, zOffset: -4.2 },
          { kind: "spearman", col: 3, zOffset: -4.2 }
        ]
      },
      // Stage 2: Fast moss slimes and first placed device
      {
        index: 1,
        nameZh: "\u4E8C\u30FB\u82D4\u861A\u53F2\u840A\u59C6",
        nameEn: "2 \xB7 Moss Slimes",
        cueZh: "\u5584\u7528\u4F60\u7684\u9996\u5EA7\u6A5F\u95DC\u5F48\u64CA\u75BE\u884C\u53F2\u840A\u59C6",
        cueEn: "Bank off your new contraption!",
        spawns: [
          { kind: "slime", col: 0, zOffset: -6.2 },
          { kind: "slime", col: 2, zOffset: -5.2 },
          { kind: "slime", col: 4, zOffset: -6.2 }
        ]
      },
      // Stage 3: Shield soldiers weak from sides / spring ramp
      {
        index: 2,
        nameZh: "\u4E09\u30FB\u9285\u76FE\u6B65\u5175",
        nameEn: "3 \xB7 Shield Wall",
        cueZh: "\u6B63\u9762\u8209\u76FE\u683C\u64CB\uFF01\u7E5E\u5074\u64CA\u6216\u4EE5\u8DF3\u53F0\u98DB\u8D8A",
        cueEn: "Front shields block \u2014 flank or vault over!",
        spawns: [
          { kind: "shield", col: 1, zOffset: -5.4 },
          { kind: "shield", col: 3, zOffset: -5.4 },
          { kind: "spearman", col: 2, zOffset: -7.4 }
        ]
      },
      // Stage 4: Split slimes
      {
        index: 3,
        nameZh: "\u56DB\u30FB\u5206\u88C2\u53F2\u840A\u59C6",
        nameEn: "4 \xB7 Split Slimes",
        cueZh: "\u64CA\u7834\u5927\u53F2\u840A\u59C6\u6703\u5206\u88C2\u6210\u5169\u96BB\u5C0F\u53F2\u840A\u59C6",
        cueEn: "Big slimes split into two nimble minis!",
        spawns: [
          { kind: "split_slime", col: 1, zOffset: -5.8 },
          { kind: "split_slime", col: 3, zOffset: -5.8 },
          { kind: "slime", col: 2, zOffset: -7.5 }
        ]
      },
      // Stage 5: Marching pair across two lanes
      {
        index: 4,
        nameZh: "\u4E94\u30FB\u96D9\u8DEF\u4E26\u9032",
        nameEn: "5 \xB7 Twin Flanks",
        cueZh: "\u5DE6\u53F3\u96D9\u8DEF\u593E\u64CA\uFF0C\u5229\u7528\u6298\u5C04\u6E05\u5834",
        cueEn: "Twin lanes advancing \u2014 ricochet across!",
        spawns: [
          { kind: "shield", col: 0, zOffset: -5.5 },
          { kind: "spearman", col: 0, zOffset: -7.3 },
          { kind: "shield", col: 4, zOffset: -5.5 },
          { kind: "spearman", col: 4, zOffset: -7.3 }
        ]
      },
      // Stage 6: Rolling rock golems + hazard lane
      {
        index: 5,
        nameZh: "\u516D\u30FB\u6EFE\u5CA9\u9B54\u50CF",
        nameEn: "6 \xB7 Rock Golems",
        cueZh: "\u91CD\u7532\u5CA9\u50CF\u7DE9\u6B65\u903C\u8FD1\uFF0C\u5C0E\u5411\u7194\u5CA9\u69FD\u6216\u9023\u74B0\u5F48\u64CA",
        cueEn: "Heavy golems rolling in \u2014 watch the hazard lane!",
        spawns: [
          { kind: "golem", col: 1, zOffset: -6.2 },
          { kind: "golem", col: 3, zOffset: -6.8 },
          { kind: "slime", col: 2, zOffset: -7.8 }
        ]
      },
      // Stage 7: Mixed formation and flank
      {
        index: 6,
        nameZh: "\u4E03\u30FB\u524D\u54E8\u5408\u570D",
        nameEn: "7 \xB7 Mixed Assault",
        cueZh: "\u76FE\u5175\u8B77\u9663\u3001\u5206\u88C2\u602A\u7E5E\u7FFC",
        cueEn: "Shield vanguard with flanking slimes!",
        spawns: [
          { kind: "shield", col: 2, zOffset: -5.4 },
          { kind: "spearman", col: 1, zOffset: -6.6 },
          { kind: "spearman", col: 3, zOffset: -6.6 },
          { kind: "split_slime", col: 0, zOffset: -7.8 },
          { kind: "slime", col: 4, zOffset: -7.6 }
        ]
      },
      // Stage 8: Clay Fortress Captain boss
      {
        index: 7,
        nameZh: "\u516B\u30FB\u9676\u5821\u968A\u9577",
        nameEn: "8 \xB7 Clay Fortress Captain",
        cueZh: "\u5148\u64CA\u788E\u4E09\u5C64\u8B77\u7532\uFF0C\u518D\u7784\u6E96\u767C\u5149\u6838\u5FC3\uFF01",
        cueEn: "Shatter 3 armor plates to expose the glowing core!",
        spawns: [
          { kind: "boss", col: 2, zOffset: -6.4 },
          { kind: "spearman", col: 0, zOffset: -7.6 },
          { kind: "spearman", col: 4, zOffset: -7.6 }
        ]
      }
    ]
  }
];
var DRAFT_TABLE = [
  ["bumper", "paddle", "wind"],
  // After Stage 1
  ["ramp", "bumper", "portal"],
  // After Stage 2 (ramp ready right before Stage 3 shields!)
  ["wind", "lava", "paddle"],
  // After Stage 3
  ["portal", "bumper", "ramp"],
  // After Stage 4
  ["lava", "wind", "bumper"],
  // After Stage 5 (lava ready for Stage 6 golems!)
  ["paddle", "portal", "ramp"],
  // After Stage 6
  ["bumper", "lava", "portal"]
  // After Stage 7 (prep for Boss!)
];
function getDraftChoicesForBreak(stageClearedIndex) {
  const row = DRAFT_TABLE[stageClearedIndex % DRAFT_TABLE.length];
  return [...row];
}

// src/types.ts
var STAGE_MARBLE_CAPS = [2, 3, 4, 5, 6, 7, 8, 9];
function getMaxMarblesForStage(stageIndex) {
  const idx = Math.max(0, Math.min(STAGE_MARBLE_CAPS.length - 1, stageIndex));
  return STAGE_MARBLE_CAPS[idx];
}
var BOARD = {
  HALF_W: 6,
  TOP_Z: -9,
  BOT_Z: 9,
  GATE_Z: 6.5,
  LAUNCH_X: 0,
  LAUNCH_Z: 7.45,
  DRAIN_Z: 8.65,
  LAUNCH_COOLDOWN: 0.3,
  GRID_COLS: 5,
  GRID_ROWS: 5,
  TILE_SIZE: 2,
  GRID_ORIGIN_X: -4,
  // col 0..4 => x = -4, -2, 0, +2, +4
  GRID_ORIGIN_Z: -5.5,
  // row 0..4 => z = -5.5, -3.5, -1.5, +0.5, +2.5
  SLOPE_GRAVITY: 6.2,
  MAX_SPEED: 26,
  MIN_LAUNCH_SPEED: 13.5,
  MAX_LAUNCH_SPEED: 24.5,
  MARBLE_RADIUS: 0.38,
  TILT_RAD: 0.135
};
function tileToWorld(col, row) {
  return {
    x: BOARD.GRID_ORIGIN_X + col * BOARD.TILE_SIZE,
    z: BOARD.GRID_ORIGIN_Z + row * BOARD.TILE_SIZE
  };
}
function worldToTile(x, z) {
  const col = Math.round((x - BOARD.GRID_ORIGIN_X) / BOARD.TILE_SIZE);
  const row = Math.round((z - BOARD.GRID_ORIGIN_Z) / BOARD.TILE_SIZE);
  if (col < 0 || col >= BOARD.GRID_COLS || row < 0 || row >= BOARD.GRID_ROWS) {
    return null;
  }
  return { col, row };
}
function rotationToDir(rot) {
  const r = (rot % 4 + 4) % 4;
  if (r === 0) return { x: 0, z: -1 };
  if (r === 1) return { x: 1, z: 0 };
  if (r === 2) return { x: 0, z: 1 };
  return { x: -1, z: 0 };
}
var DEVICE_CATALOG = {
  bumper: {
    kind: "bumper",
    nameZh: "\u5F48\u8DF3\u83C7",
    nameEn: "Mushroom Bumper",
    tagZh: "\u9AD8\u901F\u5F48\u5C04",
    tagEn: "Speed Bounce",
    directional: false,
    accentHex: "#2eb8ac"
  },
  paddle: {
    kind: "paddle",
    nameZh: "\u767C\u689D\u6ED1\u677F",
    nameEn: "Clockwork Paddle",
    tagZh: "\u6A6B\u79FB\u6298\u5C04",
    tagEn: "Sliding Deflect",
    directional: false,
    accentHex: "#e0a943"
  },
  wind: {
    kind: "wind",
    nameZh: "\u5C0E\u98A8\u65D7",
    nameEn: "Wind Vane",
    tagZh: "\u5074\u7FFC\u63A8\u98A8",
    tagEn: "Flank Gust",
    directional: true,
    accentHex: "#4cd3a9"
  },
  lava: {
    kind: "lava",
    nameZh: "\u7194\u5CA9\u69FD",
    nameEn: "Lava Gutter",
    tagZh: "\u707C\u50B7\u6575\u8ECD\xB7\u614E\u5165",
    tagEn: "Burns Foes \xB7 Hazard",
    directional: false,
    accentHex: "#f26b3a"
  },
  ramp: {
    kind: "ramp",
    nameZh: "\u5F48\u7C27\u8DF3\u53F0",
    nameEn: "Spring Ramp",
    tagZh: "\u98DB\u8D8A\u76FE\u724C",
    tagEn: "Vaults Shields",
    directional: true,
    accentHex: "#f0b849"
  },
  portal: {
    kind: "portal",
    nameZh: "\u7B26\u6587\u50B3\u9001\u9580",
    nameEn: "Rune Gates",
    tagZh: "\u96D9\u5411\u77AC\u79FB",
    tagEn: "Linked Warp",
    directional: true,
    accentHex: "#9b6bff"
  }
};
var UI_TEXT = {
  zh: {
    title: "\u5F48\u73E0\u5B88\u57CE",
    subtitle: "\u9727\u8C37\u524D\u54E8",
    play: "\u958B\u59CB\u5B88\u57CE",
    stageLabel: "\u95DC\u5361",
    aimCue: "\u62D6\u66F3\u6216\u9EDE\u64CA\u7784\u6E96 \xB7 \u7A7A\u767D\u9375\u767C\u5C04",
    aimCueMobile: "\u62D6\u66F3\u6216\u9EDE\u64CA\u7784\u6E96\u767C\u5C04",
    fireBtn: "\u767C\u5C04",
    cooldownCue: "\u88DD\u586B\u4E2D",
    fullCue: "\u5F48\u73E0\u5DF2\u6EFF",
    relaunch: "\u56DE\u6536\u5F48\u73E0",
    restart: "\u91CD\u4F86",
    draftTitle: "\u9078\u64C7\u6A5F\u95DC",
    draftSub: "\u9EDE\u64CA\u4E00\u5F35\u6A5F\u95DC\u5361\u653E\u7F6E\u65BC\u68CB\u76E4",
    placeHint: "\u9EDE\u64CA\u77F3\u683C\u64FA\u653E\u6A5F\u95DC",
    rotate: "\u65CB\u8F49",
    confirm: "\u78BA\u8A8D\u653E\u7F6E",
    back: "\u91CD\u9078",
    invalidTile: "\u6B64\u683C\u7121\u6CD5\u653E\u7F6E",
    victoryTitle: "\u9727\u8C37\u524D\u54E8\u5B88\u4F4F\uFF01",
    victorySub: "\u516B\u9053\u9632\u7DDA\u5168\u6578\u544A\u6377",
    defeatTitle: "\u57CE\u9580\u5931\u5B88",
    defeatSub: "\u6574\u9813\u9632\u7DDA\u518D\u6B21\u8FCE\u6230",
    playAgain: "\u518D\u6230\u672C\u7AE0",
    bossArmor: "\u8B77\u7532",
    bossWeak: "\u5F31\u9EDE\u66B4\u9732\uFF01",
    shieldBlocked: "\u76FE\u64CB\uFF01",
    lavaHazard: "\u707C\u71B1\u9677\u9631\uFF01",
    flankHint: "\u7E5E\u5074\u6216\u8DF3\u53F0\u7834\u76FE"
  },
  en: {
    title: "Marble Keep",
    subtitle: "Mistvale Outpost",
    play: "Defend Gate",
    stageLabel: "Stage",
    aimCue: "Drag or tap to aim \xB7 Space",
    aimCueMobile: "Drag or tap to aim",
    fireBtn: "Fire",
    cooldownCue: "Reloading",
    fullCue: "Max Active",
    relaunch: "Recall Marbles",
    restart: "Restart",
    draftTitle: "Pick Contraption",
    draftSub: "Choose a device to place on the fort",
    placeHint: "Tap a stone tile to place",
    rotate: "Rotate",
    confirm: "Confirm",
    back: "Back",
    invalidTile: "Invalid tile",
    victoryTitle: "Mistvale Defended!",
    victorySub: "All 8 waves cleared",
    defeatTitle: "Gate Breached",
    defeatSub: "Rebuild your contraptions and retry",
    playAgain: "Replay Chapter",
    bossArmor: "Armor",
    bossWeak: "Core Exposed!",
    shieldBlocked: "Blocked!",
    lavaHazard: "Lava Melt!",
    flankHint: "Flank or Ramp over shields"
  }
};

// src/physics.ts
var SUBSTEPS = 16;
var MAX_MARBLE_LIFESPAN = 18;
var MAX_NO_ENEMY_HIT_TIME = 10;
var MAX_STUCK_TIME = 2.2;
var PinballSim = class {
  screen = "title";
  lang = "zh";
  score = 0;
  lives = 5;
  maxLives = 5;
  stageIndex = 0;
  // 0..7
  marbles = [];
  launchCooldown = 0;
  launcherFeedbackTimer = 0;
  launcherFeedbackKind = null;
  enemies = [];
  devices = [];
  draftChoices = [];
  pendingDeviceKind = null;
  previewTile = null;
  paused = false;
  time = 0;
  gateFlash = 0;
  screenShake = 0;
  stageBannerTimer = 0;
  nextMarbleId = 1;
  nextEnemyId = 1;
  nextDeviceId = 1;
  walls = [];
  cb;
  constructor(cb) {
    this.cb = cb;
    this.buildBoardWalls();
  }
  get maxMarbles() {
    return getMaxMarblesForStage(this.stageIndex);
  }
  get activeMarbleCount() {
    return this.marbles.length;
  }
  get availableMarbles() {
    return Math.max(0, this.maxMarbles - this.marbles.length);
  }
  canLaunch() {
    return this.screen === "playing" && this.launchCooldown <= 0 && this.marbles.length < this.maxMarbles;
  }
  createLaunchedMarble(vx, vz) {
    return {
      id: this.nextMarbleId++,
      x: BOARD.LAUNCH_X,
      z: BOARD.LAUNCH_Z,
      vx,
      vz,
      hopY: 0,
      vy: 0,
      radius: BOARD.MARBLE_RADIUS,
      hitFlash: 0,
      spinAngle: 0,
      age: 0,
      timeSinceEnemyHit: 0,
      stuckTimer: 0,
      anchorX: BOARD.LAUNCH_X,
      anchorZ: BOARD.LAUNCH_Z,
      lastDeviceId: null,
      sameDeviceCount: 0,
      topWallVerticalHits: 0,
      insideDeviceIds: /* @__PURE__ */ new Set(),
      deviceCooldowns: /* @__PURE__ */ new Map(),
      enemyCooldowns: /* @__PURE__ */ new Map(),
      trail: []
    };
  }
  buildBoardWalls() {
    const hw = BOARD.HALF_W;
    const top = BOARD.TOP_Z;
    const bot = BOARD.BOT_Z;
    this.walls = [
      // Top wall
      { ax: -hw + 1.4, az: top, bx: hw - 1.4, bz: top, restitution: 0.88, isTopWall: true },
      // Upper beveled corners so marble rebounds cleanly toward center
      { ax: -hw, az: top + 1.4, bx: -hw + 1.4, bz: top, restitution: 0.92 },
      { ax: hw - 1.4, az: top, bx: hw, bz: top + 1.4, restitution: 0.92 },
      // Left & right stone walls
      { ax: -hw, az: top + 1.4, bx: -hw, bz: bot, restitution: 0.88 },
      { ax: hw, az: top + 1.4, bx: hw, bz: bot, restitution: 0.88 },
      // Subtle lower corner bevels tucked outside lanes 0 & 4 to keep balls out of gate tower corners
      { ax: -hw, az: 5.9, bx: -4.95, bz: 6.75, restitution: 0.84 },
      { ax: hw, az: 5.9, bx: 4.95, bz: 6.75, restitution: 0.84 }
    ];
  }
  startNewChapter() {
    this.score = 0;
    this.lives = this.maxLives;
    this.stageIndex = 0;
    this.devices = [];
    this.draftChoices = [];
    this.pendingDeviceKind = null;
    this.previewTile = null;
    this.gateFlash = 0;
    this.screenShake = 0;
    this.loadStage(0);
    this.setScreen("playing");
  }
  loadStage(idx) {
    this.stageIndex = idx;
    const stageDef = CHAPTERS[0].stages[idx];
    this.enemies = [];
    for (const sp of stageDef.spawns) {
      this.enemies.push(this.createEnemy(sp.kind, sp.col, sp.zOffset));
    }
    this.resetMarbles();
    this.stageBannerTimer = 2.6;
    this.cb.onHudDirty();
  }
  createEnemy(kind, col, z) {
    const pos = tileToWorld(col, 0);
    const id = this.nextEnemyId++;
    switch (kind) {
      case "spearman":
        return {
          id,
          kind,
          x: pos.x,
          z,
          laneCol: col,
          hp: 2,
          maxHp: 2,
          armor: 0,
          maxArmor: 0,
          speed: 0.48,
          radius: 0.52,
          hitFlash: 0,
          shieldFlash: 0,
          burnTimer: 0,
          animPhase: id * 1.3,
          telegraphTimer: 0,
          surgeTimer: 0,
          alive: true
        };
      case "slime":
        return {
          id,
          kind,
          x: pos.x,
          z,
          laneCol: col,
          hp: 2,
          maxHp: 2,
          armor: 0,
          maxArmor: 0,
          speed: 0.72,
          radius: 0.5,
          hitFlash: 0,
          shieldFlash: 0,
          burnTimer: 0,
          animPhase: id * 1.7,
          telegraphTimer: 0,
          surgeTimer: 0,
          alive: true
        };
      case "mini_slime":
        return {
          id,
          kind,
          x: pos.x,
          z,
          laneCol: col,
          hp: 1,
          maxHp: 1,
          armor: 0,
          maxArmor: 0,
          speed: 0.85,
          radius: 0.38,
          hitFlash: 0,
          shieldFlash: 0,
          burnTimer: 0,
          animPhase: id * 2.1,
          telegraphTimer: 0,
          surgeTimer: 0,
          alive: true
        };
      case "shield":
        return {
          id,
          kind,
          x: pos.x,
          z,
          laneCol: col,
          hp: 3,
          maxHp: 3,
          armor: 0,
          maxArmor: 0,
          speed: 0.42,
          radius: 0.58,
          hitFlash: 0,
          shieldFlash: 0,
          burnTimer: 0,
          animPhase: id * 1.1,
          telegraphTimer: 0,
          surgeTimer: 0,
          alive: true
        };
      case "split_slime":
        return {
          id,
          kind,
          x: pos.x,
          z,
          laneCol: col,
          hp: 3,
          maxHp: 3,
          armor: 0,
          maxArmor: 0,
          speed: 0.52,
          radius: 0.62,
          hitFlash: 0,
          shieldFlash: 0,
          burnTimer: 0,
          animPhase: id * 1.5,
          telegraphTimer: 0,
          surgeTimer: 0,
          alive: true
        };
      case "golem":
        return {
          id,
          kind,
          x: pos.x,
          z,
          laneCol: col,
          hp: 6,
          maxHp: 6,
          armor: 0,
          maxArmor: 0,
          speed: 0.34,
          radius: 0.7,
          hitFlash: 0,
          shieldFlash: 0,
          burnTimer: 0,
          animPhase: id * 0.9,
          telegraphTimer: 0,
          surgeTimer: 0,
          alive: true
        };
      case "boss":
        return {
          id,
          kind,
          x: pos.x,
          z,
          laneCol: col,
          hp: 6,
          maxHp: 6,
          armor: 3,
          maxArmor: 3,
          speed: 0.28,
          radius: 0.96,
          hitFlash: 0,
          shieldFlash: 0,
          burnTimer: 0,
          animPhase: 0,
          telegraphTimer: 2.8,
          surgeTimer: 0,
          alive: true
        };
    }
  }
  resetMarbles() {
    this.marbles = [];
    this.launchCooldown = 0;
    this.launcherFeedbackTimer = 0;
    this.launcherFeedbackKind = null;
    this.cb.onHudDirty();
  }
  resetMarbleToCradle() {
    this.resetMarbles();
  }
  notifyBlockedLaunch() {
    if (this.marbles.length >= this.maxMarbles) {
      this.launcherFeedbackKind = "full";
      this.launcherFeedbackTimer = 0.75;
    } else if (this.launchCooldown > 0) {
      this.launcherFeedbackKind = "cooldown";
      this.launcherFeedbackTimer = 0.45;
    }
    this.cb.onSound("ui", 0.22);
    this.cb.onHudDirty();
  }
  launchMarble(dirX, dirZ, power01) {
    if (this.screen !== "playing") return false;
    if (!this.canLaunch()) {
      this.notifyBlockedLaunch();
      return false;
    }
    const len = Math.hypot(dirX, dirZ);
    if (len < 1e-3) return false;
    let nx = dirX / len;
    let nz = dirZ / len;
    if (nz > -0.22) {
      nz = -0.22;
      const nlen = Math.hypot(nx, nz);
      nx /= nlen;
      nz /= nlen;
    }
    const p = Math.max(0.15, Math.min(1, power01));
    const speed = BOARD.MIN_LAUNCH_SPEED + p * (BOARD.MAX_LAUNCH_SPEED - BOARD.MIN_LAUNCH_SPEED);
    const marble = this.createLaunchedMarble(nx * speed, nz * speed);
    this.marbles.push(marble);
    this.launchCooldown = BOARD.LAUNCH_COOLDOWN;
    this.launcherFeedbackTimer = 0;
    this.launcherFeedbackKind = null;
    this.cb.onSound("launch", 0.65);
    this.cb.onSpark({ x: marble.x, y: 0.35, z: marble.z, color: 6484704, count: 10 });
    this.cb.onHudDirty();
    return true;
  }
  setScreen(screen) {
    this.screen = screen;
    this.cb.onScreenChange(screen);
    this.cb.onHudDirty();
  }
  selectDraftCard(index) {
    if (this.screen !== "draft") return false;
    const kind = this.draftChoices[index];
    if (!kind) return false;
    this.pendingDeviceKind = kind;
    const defaultPos = this.findFirstValidTile(kind, 0);
    this.previewTile = defaultPos ?? { col: 2, row: 2, rotation: 0 };
    this.setScreen("placing");
    this.cb.onSound("ui", 0.5);
    return true;
  }
  cancelPlacement() {
    if (this.screen !== "placing") return;
    this.pendingDeviceKind = null;
    this.previewTile = null;
    this.setScreen("draft");
    this.cb.onSound("ui", 0.45);
  }
  getPortalExit(col, row, rotation) {
    const dir = rotationToDir(rotation);
    return {
      col: col + dir.x * 2,
      row: row + dir.z * 2
    };
  }
  isTileOccupied(col, row) {
    for (const d of this.devices) {
      if (d.col === col && d.row === row) return true;
      if (d.kind === "portal" && d.exitCol === col && d.exitRow === row) return true;
    }
    return false;
  }
  isValidPlacement(kind, col, row, rotation) {
    if (col < 0 || col >= BOARD.GRID_COLS || row < 0 || row >= BOARD.GRID_ROWS) return false;
    if (this.isTileOccupied(col, row)) return false;
    if (kind === "portal") {
      const ex = this.getPortalExit(col, row, rotation);
      if (ex.col < 0 || ex.col >= BOARD.GRID_COLS || ex.row < 0 || ex.row >= BOARD.GRID_ROWS) {
        return false;
      }
      if (this.isTileOccupied(ex.col, ex.row)) return false;
    }
    return true;
  }
  findFirstValidTile(kind, rotation) {
    const order = [2, 1, 3, 0, 4];
    for (const r of [2, 3, 1, 4, 0]) {
      for (const c of order) {
        if (this.isValidPlacement(kind, c, r, rotation)) {
          return { col: c, row: r, rotation };
        }
      }
    }
    for (let rot = 0; rot < 4; rot++) {
      for (let r = 0; r < BOARD.GRID_ROWS; r++) {
        for (let c = 0; c < BOARD.GRID_COLS; c++) {
          if (this.isValidPlacement(kind, c, r, rot)) {
            return { col: c, row: r, rotation: rot };
          }
        }
      }
    }
    return null;
  }
  setPreviewPlacement(col, row, rotation) {
    if (this.screen !== "placing" || !this.pendingDeviceKind) return false;
    const rot = rotation !== void 0 ? (rotation % 4 + 4) % 4 : this.previewTile?.rotation ?? 0;
    this.previewTile = { col, row, rotation: rot };
    this.cb.onHudDirty();
    return this.isValidPlacement(this.pendingDeviceKind, col, row, rot);
  }
  rotatePreview() {
    if (this.screen !== "placing" || !this.previewTile) return;
    this.previewTile.rotation = (this.previewTile.rotation + 1) % 4;
    this.cb.onSound("ui", 0.45);
    this.cb.onHudDirty();
  }
  confirmPlacement() {
    if (this.screen !== "placing" || !this.pendingDeviceKind || !this.previewTile) return false;
    const { col, row, rotation } = this.previewTile;
    if (!this.isValidPlacement(this.pendingDeviceKind, col, row, rotation)) {
      this.cb.onSound("shield", 0.4);
      return false;
    }
    const dev = {
      id: this.nextDeviceId++,
      kind: this.pendingDeviceKind,
      col,
      row,
      rotation,
      pulse: 1,
      slidePhase: 0
    };
    if (dev.kind === "portal") {
      const ex = this.getPortalExit(col, row, rotation);
      dev.exitCol = ex.col;
      dev.exitRow = ex.row;
    }
    this.devices.push(dev);
    const pos = tileToWorld(col, row);
    this.cb.onSpark({ x: pos.x, y: 0.5, z: pos.z, color: 6157e3, count: 16 });
    this.cb.onSound("stage_clear", 0.45);
    this.pendingDeviceKind = null;
    this.previewTile = null;
    this.loadStage(this.stageIndex + 1);
    this.setScreen("playing");
    return true;
  }
  tickCooldownMap(map, dt) {
    for (const [key, val] of map) {
      const next = val - dt;
      if (next <= 0) {
        map.delete(key);
      } else {
        map.set(key, next);
      }
    }
  }
  step(dt) {
    if (this.paused) return;
    this.time += dt;
    this.gateFlash = Math.max(0, this.gateFlash - dt * 2.5);
    this.screenShake = Math.max(0, this.screenShake - dt * 3.5);
    if (this.stageBannerTimer > 0) this.stageBannerTimer = Math.max(0, this.stageBannerTimer - dt);
    for (const d of this.devices) {
      d.pulse = Math.max(0, d.pulse - dt * 3);
      if (d.kind === "paddle") {
        d.slidePhase += dt * 2.15;
      }
    }
    if (this.screen !== "playing") return;
    if (this.launchCooldown > 0) {
      this.launchCooldown = Math.max(0, this.launchCooldown - dt);
      if (this.launchCooldown === 0) {
        this.cb.onHudDirty();
      }
    }
    if (this.launcherFeedbackTimer > 0) {
      this.launcherFeedbackTimer = Math.max(0, this.launcherFeedbackTimer - dt);
      if (this.launcherFeedbackTimer === 0) {
        this.launcherFeedbackKind = null;
        this.cb.onHudDirty();
      }
    }
    for (const m of this.marbles) {
      m.age += dt;
      m.timeSinceEnemyHit += dt;
      if (m.hitFlash > 0) m.hitFlash = Math.max(0, m.hitFlash - dt * 4);
      this.tickCooldownMap(m.deviceCooldowns, dt);
      this.tickCooldownMap(m.enemyCooldowns, dt);
      if (Math.hypot(m.x - m.anchorX, m.z - m.anchorZ) > 0.65 || m.hopY > 0.12) {
        m.anchorX = m.x;
        m.anchorZ = m.z;
        m.stuckTimer = 0;
      } else {
        m.stuckTimer += dt;
      }
    }
    const subDt = dt / SUBSTEPS;
    const removedIds = /* @__PURE__ */ new Set();
    for (let s = 0; s < SUBSTEPS; s++) {
      for (const m of this.marbles) {
        if (removedIds.has(m.id)) continue;
        const removeReason = this.stepMarbleSub(m, subDt);
        if (removeReason !== null) {
          removedIds.add(m.id);
        }
      }
    }
    for (const m of this.marbles) {
      if (removedIds.has(m.id)) continue;
      if (m.age >= MAX_MARBLE_LIFESPAN || m.timeSinceEnemyHit >= MAX_NO_ENEMY_HIT_TIME || m.stuckTimer >= MAX_STUCK_TIME) {
        removedIds.add(m.id);
        this.cb.onSpark({ x: m.x, y: m.hopY + 0.35, z: m.z, color: 8321004, count: 8 });
      }
    }
    if (removedIds.size > 0) {
      this.marbles = this.marbles.filter((m) => !removedIds.has(m.id));
      this.cb.onHudDirty();
    }
    for (const m of this.marbles) {
      m.trail.push({
        x: m.x,
        y: m.hopY + m.radius,
        z: m.z
      });
      if (m.trail.length > 10) m.trail.shift();
    }
    this.stepEnemies(dt);
    if (this.lives <= 0) {
      this.lives = 0;
      this.setScreen("gameover");
      return;
    }
    const aliveCount = this.enemies.reduce((acc, e) => acc + (e.alive ? 1 : 0), 0);
    if (aliveCount === 0) {
      this.cb.onSound("stage_clear", 0.65);
      this.score += 150 * (this.stageIndex + 1);
      if (this.stageIndex >= CHAPTERS[0].stages.length - 1) {
        this.resetMarbles();
        this.setScreen("victory");
      } else {
        this.draftChoices = getDraftChoicesForBreak(this.stageIndex);
        this.resetMarbles();
        this.setScreen("draft");
      }
    }
  }
  stepMarbleSub(m, dt) {
    m.vz += BOARD.SLOPE_GRAVITY * dt;
    if (m.hopY > 0 || m.vy !== 0) {
      m.hopY += m.vy * dt;
      m.vy -= 26 * dt;
      if (m.hopY <= 0) {
        m.hopY = 0;
        m.vy = 0;
        this.cb.onSpark({ x: m.x, y: 0.15, z: m.z, color: 15127992, count: 6 });
      }
    }
    const drag = Math.pow(0.992, dt * 60);
    m.vx *= drag;
    m.vz *= drag;
    const spd = Math.hypot(m.vx, m.vz);
    if (spd > BOARD.MAX_SPEED) {
      const s = BOARD.MAX_SPEED / spd;
      m.vx *= s;
      m.vz *= s;
    }
    m.x += m.vx * dt;
    m.z += m.vz * dt;
    m.spinAngle += spd * dt * 2.2;
    for (const w of this.walls) {
      const hit = this.collideCircleSegment(m, w.ax, w.az, w.bx, w.bz, 0.12, w.restitution, 0, 0, "wall");
      if (hit && w.isTopWall) {
        if (Math.abs(m.vx) < 0.75) {
          m.topWallVerticalHits += 1;
          if (m.topWallVerticalHits >= 2) {
            const sign = (m.id + m.topWallVerticalHits) % 2 === 0 ? 1 : -1;
            m.vx += sign * 2.4;
          }
        } else if (Math.abs(m.vx) >= 1.2) {
          m.topWallVerticalHits = 0;
        }
      }
    }
    const melted = this.collideDevices(m, dt);
    if (melted) return "lava";
    this.collideEnemies(m);
    if (m.z > BOARD.DRAIN_Z) {
      return "drain";
    }
    return null;
  }
  collideCircleSegment(m, ax, az, bx, bz, segRadius, restitution, segVx, segVz, soundTag) {
    const abx = bx - ax;
    const abz = bz - az;
    const abLenSq = abx * abx + abz * abz;
    const t = abLenSq > 1e-6 ? Math.max(0, Math.min(1, ((m.x - ax) * abx + (m.z - az) * abz) / abLenSq)) : 0;
    const cx = ax + abx * t;
    const cz = az + abz * t;
    const dx = m.x - cx;
    const dz = m.z - cz;
    const dist = Math.hypot(dx, dz);
    const minDist = m.radius + segRadius;
    if (dist < minDist && dist > 1e-6) {
      const nx = dx / dist;
      const nz = dz / dist;
      m.x = cx + nx * minDist;
      m.z = cz + nz * minDist;
      const relVx = m.vx - segVx;
      const relVz = m.vz - segVz;
      const vn = relVx * nx + relVz * nz;
      if (vn < 0) {
        m.vx -= (1 + restitution) * vn * nx;
        m.vz -= (1 + restitution) * vn * nz;
        if (Math.abs(vn) > 2.8) {
          this.cb.onSound(soundTag, 0.32);
          if (soundTag === "wall") {
            this.cb.onSpark({ x: cx, y: 0.35, z: cz, color: 16770216, count: 4 });
          }
        }
      }
      return true;
    }
    return false;
  }
  getPaddleCenter(d) {
    const base = tileToWorld(d.col, d.row);
    const offset = Math.sin(d.slidePhase) * 1.35;
    return {
      x: Math.max(-BOARD.HALF_W + 1.1, Math.min(BOARD.HALF_W - 1.1, base.x + offset)),
      z: base.z
    };
  }
  recordDeviceTrigger(m, deviceId) {
    if (m.lastDeviceId === deviceId) {
      m.sameDeviceCount += 1;
    } else {
      m.lastDeviceId = deviceId;
      m.sameDeviceCount = 1;
    }
    return m.sameDeviceCount;
  }
  collideDevices(m, dt) {
    const nextInside = /* @__PURE__ */ new Set();
    for (const d of this.devices) {
      const pos = tileToWorld(d.col, d.row);
      const wasInside = m.insideDeviceIds.has(d.id);
      const cd = m.deviceCooldowns.get(d.id) ?? 0;
      if (d.kind === "bumper") {
        const dx = m.x - pos.x;
        const dz = m.z - pos.z;
        const dist = Math.hypot(dx, dz);
        const minDist = m.radius + 0.68;
        if (dist < minDist && m.hopY < 1.1) {
          const nx = dist > 1e-5 ? dx / dist : 0;
          const nz = dist > 1e-5 ? dz / dist : 1;
          m.x = pos.x + nx * (minDist + 0.02);
          m.z = pos.z + nz * (minDist + 0.02);
          if (cd <= 0) {
            const repeat = this.recordDeviceTrigger(m, d.id);
            let bx = nx;
            let bz = nz;
            if (repeat >= 2 && Math.abs(bx) < 0.25) {
              const sign = Math.abs(dx) > 0.03 ? Math.sign(dx) : (m.id + d.id + repeat) % 2 === 0 ? 1 : -1;
              bx += sign * 0.3;
              const bl = Math.hypot(bx, bz);
              bx /= bl;
              bz /= bl;
            }
            const curSpd = Math.hypot(m.vx, m.vz);
            const nextSpd = Math.min(BOARD.MAX_SPEED, Math.max(16.5, curSpd * 1.25));
            m.vx = bx * nextSpd;
            m.vz = bz * nextSpd;
            m.deviceCooldowns.set(d.id, 0.08);
            d.pulse = 1;
            this.score += 15;
            this.cb.onSound("bumper", 0.6);
            this.cb.onSpark({ x: pos.x + nx * 0.6, y: 0.65, z: pos.z + nz * 0.6, color: 5109218, count: 12 });
          }
        }
      } else if (d.kind === "paddle") {
        const pc = this.getPaddleCenter(d);
        const slideVelX = Math.cos(d.slidePhase) * 1.35 * 2.15;
        if (m.hopY < 0.85) {
          const hit = this.collideCircleSegment(
            m,
            pc.x - 0.78,
            pc.z,
            pc.x + 0.78,
            pc.z,
            0.26,
            1.05,
            slideVelX,
            0,
            "bumper"
          );
          if (hit && cd <= 0) {
            const repeat = this.recordDeviceTrigger(m, d.id);
            d.pulse = 1;
            m.vx += slideVelX * 0.65;
            if (repeat >= 2 && Math.abs(m.vx) < 1.2) {
              const sign = (m.id + d.id + repeat) % 2 === 0 ? 1 : -1;
              m.vx += sign * 2.6;
            }
            m.deviceCooldowns.set(d.id, 0.08);
            this.cb.onSpark({ x: m.x, y: 0.45, z: m.z, color: 16765544, count: 9 });
          }
        }
      } else if (d.kind === "wind") {
        const dir = rotationToDir(d.rotation);
        const rx = m.x - pos.x;
        const rz = m.z - pos.z;
        const along = rx * dir.x + rz * dir.z;
        const perp = Math.abs(-rx * dir.z + rz * dir.x);
        if (along > -0.95 && along < 2.35 && perp < 1.05) {
          m.vx += dir.x * 36 * dt;
          m.vz += dir.z * 36 * dt;
          if (d.pulse < 0.25) {
            d.pulse = 0.8;
            this.cb.onSound("wind", 0.35);
          }
        }
      } else if (d.kind === "lava") {
        const inFootprint = Math.abs(m.x - pos.x) < 0.82 && Math.abs(m.z - pos.z) < 0.82;
        if (inFootprint) nextInside.add(d.id);
        if (inFootprint && !wasInside && m.hopY < 0.22 && cd <= 0) {
          m.deviceCooldowns.set(d.id, 1.2);
          d.pulse = 1;
          this.lives = Math.max(0, this.lives - 1);
          this.screenShake = 0.65;
          this.cb.onSound("lava", 0.7);
          this.cb.onSpark({ x: m.x, y: 0.25, z: m.z, color: 16734754, count: 22 });
          this.cb.onFloatingCue({
            x: pos.x,
            y: 1,
            z: pos.z,
            text: UI_TEXT[this.lang].lavaHazard,
            color: "#ff6b35",
            life: 1.1,
            maxLife: 1.1
          });
          return true;
        }
      } else if (d.kind === "ramp") {
        const inFootprint = Math.abs(m.x - pos.x) < 0.76 && Math.abs(m.z - pos.z) < 0.76;
        if (inFootprint) nextInside.add(d.id);
        if (inFootprint && !wasInside && m.hopY < 0.25 && cd <= 0) {
          const repeat = this.recordDeviceTrigger(m, d.id);
          const dir = rotationToDir(d.rotation);
          const perpX = -dir.z;
          const perpZ = dir.x;
          const vAlong = m.vx * dir.x + m.vz * dir.z;
          let vPerp = m.vx * perpX + m.vz * perpZ;
          const boostedAlong = Math.max(
            14.5,
            Math.min(BOARD.MAX_SPEED * 0.9, Math.max(vAlong * 1.12, Math.abs(vAlong) * 0.95))
          );
          if (repeat >= 2 && Math.abs(vPerp) < 1.5) {
            const offset = (m.x - pos.x) * perpX + (m.z - pos.z) * perpZ;
            const sign = Math.abs(offset) > 0.04 ? Math.sign(offset) : (m.id + d.id + repeat) % 2 === 0 ? 1 : -1;
            vPerp += sign * (2.6 + 0.6 * Math.min(3, repeat - 2));
          }
          m.vx = dir.x * boostedAlong + perpX * vPerp;
          m.vz = dir.z * boostedAlong + perpZ * vPerp;
          m.hopY = 0.28;
          m.vy = 11.2;
          m.deviceCooldowns.set(d.id, 0.35);
          d.pulse = 1;
          this.cb.onSound("ramp", 0.62);
          this.cb.onSpark({ x: pos.x, y: 0.5, z: pos.z, color: 16766814, count: 14 });
        }
      } else if (d.kind === "portal" && d.exitCol !== void 0 && d.exitRow !== void 0) {
        const posB = tileToWorld(d.exitCol, d.exitRow);
        const distA = Math.hypot(m.x - pos.x, m.z - pos.z);
        const distB = Math.hypot(m.x - posB.x, m.z - posB.z);
        const inFootprint = distA < 0.68 || distB < 0.68;
        if (inFootprint) nextInside.add(d.id);
        if (inFootprint && !wasInside && cd <= 0) {
          const repeat = this.recordDeviceTrigger(m, d.id);
          const dir = rotationToDir(d.rotation);
          const spd = Math.max(14.5, Math.hypot(m.vx, m.vz));
          const nudge = repeat >= 2 ? (m.id + d.id + repeat) % 2 === 0 ? 2.2 : -2.2 : 0;
          const perpX = -dir.z;
          const perpZ = dir.x;
          if (distA < 0.68) {
            m.x = posB.x + dir.x * 0.78;
            m.z = posB.z + dir.z * 0.78;
            m.vx = dir.x * spd + m.vx * 0.2 + perpX * nudge;
            m.vz = dir.z * spd + m.vz * 0.2 + perpZ * nudge;
            m.deviceCooldowns.set(d.id, 0.55);
            m.trail = [];
            d.pulse = 1;
            this.cb.onSound("portal", 0.6);
            this.cb.onSpark({ x: pos.x, y: 0.5, z: pos.z, color: 10909183, count: 12 });
            this.cb.onSpark({ x: posB.x, y: 0.5, z: posB.z, color: 5240294, count: 14 });
          } else if (distB < 0.68) {
            m.x = pos.x - dir.x * 0.78;
            m.z = pos.z - dir.z * 0.78;
            m.vx = -dir.x * spd + m.vx * 0.2 + perpX * nudge;
            m.vz = -dir.z * spd + m.vz * 0.2 + perpZ * nudge;
            m.deviceCooldowns.set(d.id, 0.55);
            m.trail = [];
            d.pulse = 1;
            this.cb.onSound("portal", 0.6);
            this.cb.onSpark({ x: posB.x, y: 0.5, z: posB.z, color: 10909183, count: 12 });
            this.cb.onSpark({ x: pos.x, y: 0.5, z: pos.z, color: 5240294, count: 14 });
          }
        }
      }
    }
    m.insideDeviceIds = nextInside;
    return false;
  }
  collideEnemies(m) {
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const dx = m.x - e.x;
      const dz = m.z - e.z;
      const dist = Math.hypot(dx, dz);
      const minDist = m.radius + e.radius;
      if (dist < minDist && dist > 1e-5) {
        const nx = dx / dist;
        const nz = dz / dist;
        m.x = e.x + nx * (minDist + 0.01);
        m.z = e.z + nz * (minDist + 0.01);
        const vn = m.vx * nx + m.vz * nz;
        if (vn < 0) {
          m.vx -= 1.88 * vn * nx;
          m.vz -= 1.88 * vn * nz;
        }
        const spd = Math.hypot(m.vx, m.vz);
        if (spd < 10.5) {
          const boost = 10.5 / Math.max(0.1, spd);
          m.vx *= boost;
          m.vz *= boost;
        }
        const enemyCd = m.enemyCooldowns.get(e.id) ?? 0;
        if (enemyCd > 0) continue;
        m.enemyCooldowns.set(e.id, 0.16);
        m.timeSinceEnemyHit = 0;
        const isAirborne = m.hopY > 0.38;
        if (e.kind === "shield" && !isAirborne && nz > 0.48) {
          e.shieldFlash = 1;
          this.cb.onSound("shield", 0.6);
          this.cb.onSpark({ x: e.x, y: 0.6, z: e.z + e.radius, color: 16766315, count: 12 });
          this.cb.onFloatingCue({
            x: e.x,
            y: 1.4,
            z: e.z,
            text: UI_TEXT[this.lang].shieldBlocked,
            color: "#ffd966",
            life: 0.75,
            maxLife: 0.75
          });
          continue;
        }
        if (e.kind === "boss" && e.armor > 0) {
          e.armor -= 1;
          e.hitFlash = 1;
          e.z = Math.max(BOARD.TOP_Z + 1.4, e.z - 0.35);
          this.score += 80;
          this.screenShake = 0.45;
          this.cb.onSound("shield", 0.65);
          this.cb.onSpark({ x: e.x + nx * e.radius, y: 0.9, z: e.z + nz * e.radius, color: 16762949, count: 18 });
          if (e.armor === 0) {
            this.cb.onFloatingCue({
              x: e.x,
              y: 2.1,
              z: e.z,
              text: UI_TEXT[this.lang].bossWeak,
              color: "#ffeb6b",
              life: 1.3,
              maxLife: 1.3
            });
          }
          this.cb.onHudDirty();
          continue;
        }
        const dmg = isAirborne || spd > 18.5 ? 2 : 1;
        this.damageEnemy(e, dmg, nx, nz);
      }
    }
  }
  damageEnemy(e, dmg, hitNx, hitNz) {
    e.hp -= dmg;
    e.hitFlash = 1;
    e.z = Math.max(BOARD.TOP_Z + 1, e.z - (e.kind === "golem" || e.kind === "boss" ? 0.22 : 0.48));
    this.score += 35 * dmg;
    this.screenShake = Math.max(this.screenShake, 0.25);
    this.cb.onSpark({
      x: e.x + hitNx * e.radius * 0.6,
      y: 0.75,
      z: e.z + hitNz * e.radius * 0.6,
      color: 16745547,
      count: 14
    });
    if (e.hp <= 0) {
      e.alive = false;
      this.score += e.kind === "boss" ? 500 : 100;
      this.cb.onSound("kill", 0.6);
      this.cb.onSpark({ x: e.x, y: 0.65, z: e.z, color: 16755285, count: 22 });
      if (e.kind === "split_slime") {
        const leftX = Math.max(-BOARD.HALF_W + 0.9, e.x - 0.85);
        const rightX = Math.min(BOARD.HALF_W - 0.9, e.x + 0.85);
        const m1 = this.createEnemy("mini_slime", e.laneCol, Math.max(BOARD.TOP_Z + 1, e.z - 0.2));
        const m2 = this.createEnemy("mini_slime", e.laneCol, Math.max(BOARD.TOP_Z + 1, e.z - 0.2));
        m1.x = leftX;
        m2.x = rightX;
        this.enemies.push(m1, m2);
      }
    } else {
      this.cb.onSound("hit", 0.55);
    }
    this.cb.onHudDirty();
  }
  stepEnemies(dt) {
    for (const e of this.enemies) {
      if (!e.alive) continue;
      e.hitFlash = Math.max(0, e.hitFlash - dt * 4.5);
      e.shieldFlash = Math.max(0, e.shieldFlash - dt * 4);
      e.animPhase += dt * (e.kind === "slime" || e.kind === "mini_slime" ? 7 : 4.2);
      let moveSpeed = e.speed;
      if (e.kind === "boss") {
        e.telegraphTimer -= dt;
        if (e.telegraphTimer <= 0) {
          if (e.surgeTimer <= 0) {
            e.surgeTimer = 1.1;
            e.telegraphTimer = 4.2;
          }
        }
        if (e.surgeTimer > 0) {
          e.surgeTimer -= dt;
          moveSpeed = e.speed * 2.4;
        } else if (e.telegraphTimer < 1) {
          moveSpeed = 0.04;
        }
      }
      e.z += moveSpeed * dt;
      for (const d of this.devices) {
        if (d.kind === "lava") {
          const lp = tileToWorld(d.col, d.row);
          if (Math.abs(e.x - lp.x) < 1.05 && Math.abs(e.z - lp.z) < 1.05) {
            e.burnTimer += dt;
            if (e.burnTimer >= 0.65) {
              e.burnTimer = 0;
              d.pulse = 0.85;
              this.cb.onSound("lava", 0.35);
              this.damageEnemy(e, 1, 0, -1);
            }
          }
        }
      }
      if (e.alive && e.z >= BOARD.GATE_Z) {
        e.alive = false;
        const dmg = e.kind === "boss" ? 2 : 1;
        this.lives = Math.max(0, this.lives - dmg);
        this.gateFlash = 1;
        this.screenShake = 0.75;
        this.cb.onSound("gate_hit", 0.75);
        this.cb.onSpark({ x: e.x, y: 0.7, z: BOARD.GATE_Z, color: 3528389, count: 20 });
        this.cb.onHudDirty();
      }
    }
  }
  /** Computes dotted aim trajectory preview from the launch cradle with 1 wall bounce */
  computeAimTrajectory(dirX, dirZ, power01) {
    const len = Math.hypot(dirX, dirZ);
    if (len < 1e-3) return [];
    let nx = dirX / len;
    let nz = dirZ / len;
    if (nz > -0.22) {
      nz = -0.22;
      const nl = Math.hypot(nx, nz);
      nx /= nl;
      nz /= nl;
    }
    const p = Math.max(0.15, Math.min(1, power01));
    const speed = BOARD.MIN_LAUNCH_SPEED + p * (BOARD.MAX_LAUNCH_SPEED - BOARD.MIN_LAUNCH_SPEED);
    let x = BOARD.LAUNCH_X;
    let z = BOARD.LAUNCH_Z;
    let vx = nx * speed;
    let vz = nz * speed;
    const pts = [];
    const dt = 0.016;
    let bounces = 0;
    for (let i = 0; i < 42; i++) {
      vz += BOARD.SLOPE_GRAVITY * dt;
      x += vx * dt;
      z += vz * dt;
      if (x < -BOARD.HALF_W + BOARD.MARBLE_RADIUS) {
        x = -BOARD.HALF_W + BOARD.MARBLE_RADIUS;
        vx = Math.abs(vx) * 0.88;
        bounces++;
      } else if (x > BOARD.HALF_W - BOARD.MARBLE_RADIUS) {
        x = BOARD.HALF_W - BOARD.MARBLE_RADIUS;
        vx = -Math.abs(vx) * 0.88;
        bounces++;
      }
      if (z < BOARD.TOP_Z + BOARD.MARBLE_RADIUS) {
        z = BOARD.TOP_Z + BOARD.MARBLE_RADIUS;
        vz = Math.abs(vz) * 0.88;
        bounces++;
      }
      if (i % 2 === 0) {
        pts.push({ x, y: 0.42, z });
      }
      if (bounces >= 2) break;
    }
    return pts;
  }
};

// src/platform.ts
var memStore = /* @__PURE__ */ new Map();
async function loadSetting(key) {
  try {
    const pf = window.pillowfort?.storage;
    if (pf && typeof pf.getItem === "function") {
      const val = await Promise.race([
        Promise.resolve(pf.getItem(key)),
        new Promise((res) => setTimeout(() => res(null), 250))
      ]);
      if (val !== null && val !== void 0) return String(val);
    }
  } catch {
  }
  try {
    const ls = window.localStorage.getItem(`marblekeep_${key}`);
    if (ls !== null) return ls;
  } catch {
  }
  return memStore.get(key) ?? null;
}
function saveSetting(key, value) {
  memStore.set(key, value);
  try {
    const pf = window.pillowfort?.storage;
    if (pf && typeof pf.setItem === "function") {
      void pf.setItem(key, value);
      return;
    }
  } catch {
  }
  try {
    window.localStorage.setItem(`marblekeep_${key}`, value);
  } catch {
  }
}

// src/renderer.ts
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
var DioramaRenderer = class {
  renderer;
  scene;
  camera;
  boardGroup;
  canvas;
  gltfTemplates = /* @__PURE__ */ new Map();
  enemyMeshes = /* @__PURE__ */ new Map();
  deviceMeshes = /* @__PURE__ */ new Map();
  cradleMarbleMesh;
  cradleShadow;
  cradleLight;
  cradleRingMat;
  marbleGeo;
  marbleMat;
  marbleShadowGeo;
  trailDotGeo;
  activeMarbleVisuals = /* @__PURE__ */ new Map();
  leadMarbleLight;
  aimDots = [];
  particles = [];
  mistPlanes = [];
  gateGroup;
  gateGlowMat;
  // Placement UI in 3D world
  placementGroup;
  gridTileMeshes = [];
  previewGhostGroup;
  previewArrowGroup;
  previewPortalExitMesh;
  raycaster = new THREE.Raycaster();
  boardPlaneMesh;
  resizeHandler;
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(10467527);
    this.scene.fog = new THREE.FogExp2(11124941, 0.019);
    this.camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.5, 120);
    this.boardGroup = new THREE.Group();
    this.boardGroup.rotation.x = BOARD.TILT_RAD;
    this.scene.add(this.boardGroup);
    this.setupLighting();
    this.cradleRingMat = new THREE.MeshStandardMaterial({
      color: 3520686,
      emissive: 1470056,
      emissiveIntensity: 0.4,
      roughness: 0.55
    });
    this.boardPlaneMesh = this.buildBoardEnvironment();
    this.gateGroup = new THREE.Group();
    this.gateGroup.position.set(0, 0, BOARD.GATE_Z + 0.55);
    this.boardGroup.add(this.gateGroup);
    this.gateGlowMat = new THREE.MeshStandardMaterial({
      color: 3858638,
      emissive: 2078890,
      emissiveIntensity: 0.9,
      roughness: 0.3
    });
    this.buildGateWardLine();
    this.marbleGeo = new THREE.SphereGeometry(BOARD.MARBLE_RADIUS, 24, 18);
    this.marbleMat = new THREE.MeshStandardMaterial({
      color: 8255467,
      emissive: 2541501,
      emissiveIntensity: 0.75,
      roughness: 0.16,
      metalness: 0.25
    });
    this.marbleShadowGeo = new THREE.CircleGeometry(BOARD.MARBLE_RADIUS * 0.95, 16);
    this.marbleShadowGeo.rotateX(-Math.PI / 2);
    this.trailDotGeo = new THREE.SphereGeometry(0.14, 10, 8);
    this.cradleMarbleMesh = new THREE.Mesh(this.marbleGeo, this.marbleMat);
    this.cradleMarbleMesh.castShadow = true;
    this.cradleMarbleMesh.position.set(BOARD.LAUNCH_X, BOARD.MARBLE_RADIUS, BOARD.LAUNCH_Z);
    this.boardGroup.add(this.cradleMarbleMesh);
    this.cradleShadow = new THREE.Mesh(
      this.marbleShadowGeo,
      new THREE.MeshBasicMaterial({ color: 1713712, transparent: true, opacity: 0.35, depthWrite: false })
    );
    this.cradleShadow.position.set(BOARD.LAUNCH_X, 0.03, BOARD.LAUNCH_Z);
    this.boardGroup.add(this.cradleShadow);
    this.cradleLight = new THREE.PointLight(6551016, 2.6, 5.5, 2);
    this.cradleLight.position.set(BOARD.LAUNCH_X, 0.95, BOARD.LAUNCH_Z);
    this.boardGroup.add(this.cradleLight);
    this.leadMarbleLight = new THREE.PointLight(6551016, 3, 7, 2);
    this.leadMarbleLight.visible = false;
    this.boardGroup.add(this.leadMarbleLight);
    const aimGeo = new THREE.SphereGeometry(0.13, 10, 8);
    for (let i = 0; i < 24; i++) {
      const m = new THREE.Mesh(
        aimGeo,
        new THREE.MeshBasicMaterial({ color: 16773286, transparent: true, opacity: 0.85 })
      );
      m.visible = false;
      this.boardGroup.add(m);
      this.aimDots.push(m);
    }
    this.placementGroup = new THREE.Group();
    this.placementGroup.visible = false;
    this.boardGroup.add(this.placementGroup);
    this.previewGhostGroup = new THREE.Group();
    this.placementGroup.add(this.previewGhostGroup);
    this.previewArrowGroup = new THREE.Group();
    this.placementGroup.add(this.previewArrowGroup);
    this.previewPortalExitMesh = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.72, 24),
      new THREE.MeshBasicMaterial({ color: 11961855, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    );
    this.previewPortalExitMesh.rotation.x = -Math.PI / 2;
    this.previewPortalExitMesh.position.y = 0.09;
    this.previewPortalExitMesh.visible = false;
    this.placementGroup.add(this.previewPortalExitMesh);
    this.buildPlacementGrid();
    this.resizeHandler = () => this.updateCameraFraming();
    window.addEventListener("resize", this.resizeHandler);
    this.canvas.addEventListener("webglcontextlost", (e) => e.preventDefault());
    this.updateCameraFraming();
  }
  async loadModels() {
    const loader = new GLTFLoader();
    const names = [
      "enemy_spearman",
      "enemy_slime",
      "enemy_shield",
      "enemy_golem",
      "enemy_boss",
      "device_bumper",
      "device_paddle",
      "device_wind",
      "device_ramp",
      "device_portal",
      "teal_gate"
    ];
    await Promise.all(
      names.map(async (name) => {
        try {
          const gltf = await loader.loadAsync(`./${name}.glb`);
          const root = gltf.scene;
          root.traverse((obj) => {
            if (obj.isMesh) {
              obj.castShadow = true;
              obj.receiveShadow = true;
            }
          });
          const box = new THREE.Box3().setFromObject(root);
          root.position.y -= box.min.y;
          const wrap = new THREE.Group();
          wrap.add(root);
          this.gltfTemplates.set(name, wrap);
        } catch (err) {
          console.warn(`Could not load model ${name}:`, err);
        }
      })
    );
    const gateTpl = this.gltfTemplates.get("teal_gate");
    if (gateTpl) {
      const gate = gateTpl.clone(true);
      gate.scale.set(1.06, 1, 1);
      this.gateGroup.add(gate);
    }
  }
  setupLighting() {
    const hemi = new THREE.HemisphereLight(14676735, 5665640, 1.35);
    this.scene.add(hemi);
    const key = new THREE.DirectionalLight(16773590, 2.35);
    key.position.set(10, 22, 12);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 2;
    key.shadow.camera.far = 55;
    key.shadow.camera.left = -13;
    key.shadow.camera.right = 13;
    key.shadow.camera.top = 14;
    key.shadow.camera.bottom = -14;
    key.shadow.bias = -8e-4;
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(16763271, 1.45);
    rim.position.set(-10, 11, -16);
    this.scene.add(rim);
  }
  buildBoardEnvironment() {
    const texLoader = new THREE.TextureLoader();
    const floorCol = texLoader.load("./limestone_floor.webp");
    floorCol.colorSpace = THREE.SRGBColorSpace;
    floorCol.wrapS = floorCol.wrapT = THREE.RepeatWrapping;
    floorCol.repeat.set(3, 4.5);
    const floorNorm = texLoader.load("./limestone_floor_normal.webp");
    floorNorm.wrapS = floorNorm.wrapT = THREE.RepeatWrapping;
    floorNorm.repeat.set(3, 4.5);
    const floorRough = texLoader.load("./limestone_floor_roughness.webp");
    floorRough.wrapS = floorRough.wrapT = THREE.RepeatWrapping;
    floorRough.repeat.set(3, 4.5);
    const cliffTex = texLoader.load("./cliff_stone.webp");
    cliffTex.colorSpace = THREE.SRGBColorSpace;
    cliffTex.wrapS = cliffTex.wrapT = THREE.RepeatWrapping;
    cliffTex.repeat.set(2.5, 1.5);
    const boardW = BOARD.HALF_W * 2;
    const boardL = BOARD.BOT_Z - BOARD.TOP_Z;
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorCol,
      normalMap: floorNorm,
      normalScale: new THREE.Vector2(0.7, 0.7),
      roughnessMap: floorRough,
      roughness: 0.85,
      metalness: 0.04,
      color: 14411501
    });
    const floorGeo = new THREE.BoxGeometry(boardW, 0.9, boardL);
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.position.set(0, -0.45, 0);
    floorMesh.receiveShadow = true;
    this.boardGroup.add(floorMesh);
    const seamMat = new THREE.MeshBasicMaterial({
      color: 3889251,
      transparent: true,
      opacity: 0.24
    });
    for (let c = 0; c <= BOARD.GRID_COLS; c++) {
      const x = BOARD.GRID_ORIGIN_X - BOARD.TILE_SIZE * 0.5 + c * BOARD.TILE_SIZE;
      const line = new THREE.Mesh(new THREE.PlaneGeometry(0.05, BOARD.GRID_ROWS * BOARD.TILE_SIZE), seamMat);
      line.rotation.x = -Math.PI / 2;
      line.position.set(x, 0.015, BOARD.GRID_ORIGIN_Z + (BOARD.GRID_ROWS - 1) * 0.5 * BOARD.TILE_SIZE);
      this.boardGroup.add(line);
    }
    for (let r = 0; r <= BOARD.GRID_ROWS; r++) {
      const z = BOARD.GRID_ORIGIN_Z - BOARD.TILE_SIZE * 0.5 + r * BOARD.TILE_SIZE;
      const line = new THREE.Mesh(new THREE.PlaneGeometry(BOARD.GRID_COLS * BOARD.TILE_SIZE, 0.05), seamMat);
      line.rotation.x = -Math.PI / 2;
      line.position.set(0, 0.015, z);
      this.boardGroup.add(line);
    }
    const wallMat = new THREE.MeshStandardMaterial({
      map: cliffTex,
      color: 11189449,
      roughness: 0.82
    });
    const mossMat = new THREE.MeshStandardMaterial({ color: 4036979, roughness: 0.78 });
    const tealTrimMat = new THREE.MeshStandardMaterial({ color: 2064258, roughness: 0.65 });
    for (const side of [-1, 1]) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.05, boardL + 1.2), wallMat);
      wall.position.set(side * (BOARD.HALF_W + 0.36), 0.35, 0);
      wall.castShadow = true;
      wall.receiveShadow = true;
      this.boardGroup.add(wall);
      const cornerBot = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.65, 0.42), tealTrimMat);
      cornerBot.position.set(side * 5.45, 0.32, 6.32);
      cornerBot.rotation.y = side * -0.68;
      cornerBot.castShadow = true;
      this.boardGroup.add(cornerBot);
      const corner = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.9, 0.5), wallMat);
      corner.position.set(side * (BOARD.HALF_W - 0.68), 0.42, BOARD.TOP_Z + 0.68);
      corner.rotation.y = side * -Math.PI / 4;
      corner.castShadow = true;
      this.boardGroup.add(corner);
    }
    const topWall = new THREE.Mesh(new THREE.BoxGeometry(boardW + 1.5, 1.15, 0.85), wallMat);
    topWall.position.set(0, 0.42, BOARD.TOP_Z - 0.4);
    topWall.castShadow = true;
    topWall.receiveShadow = true;
    this.boardGroup.add(topWall);
    const mossSpots = [
      [-6.2, 0.9, -7.2],
      [6.2, 0.9, -5],
      [-6.2, 0.9, -1.5],
      [6.2, 0.9, 1.8],
      [-5.6, 1, -9.2],
      [5.4, 1, -9.2],
      [0, 1.02, -9.3],
      [-2.8, 1, -9.3]
    ];
    for (const [mx, my, mz] of mossSpots) {
      const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), mossMat);
      tuft.scale.set(1.25, 0.55, 1.05);
      tuft.position.set(mx, my, mz);
      tuft.castShadow = true;
      this.boardGroup.add(tuft);
    }
    const cradle = new THREE.Mesh(
      new THREE.TorusGeometry(0.68, 0.12, 10, 24),
      this.cradleRingMat
    );
    cradle.rotation.x = Math.PI / 2;
    cradle.position.set(BOARD.LAUNCH_X, 0.08, BOARD.LAUNCH_Z);
    this.boardGroup.add(cradle);
    const cliffMat = new THREE.MeshStandardMaterial({
      map: cliffTex,
      color: 9348275,
      roughness: 0.86
    });
    const cliffDarkMat = new THREE.MeshStandardMaterial({
      color: 6058626,
      roughness: 0.9
    });
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(boardW + 2.4, 2.2, boardL + 2.4), cliffDarkMat);
    plinth.position.set(0, -1.75, 0);
    plinth.receiveShadow = true;
    this.boardGroup.add(plinth);
    const rockSpecs = [
      [-8.4, -0.6, -7.8, 2.6, 2.8],
      [-9, -1, -3.5, 2.9, 2.5],
      [-8.6, -0.9, 1.2, 2.7, 2.4],
      [-8.8, -1.2, 5.8, 2.5, 2.1],
      [8.4, -0.6, -7.8, 2.6, 2.8],
      [9, -1, -3.5, 2.9, 2.5],
      [8.6, -0.9, 1.2, 2.7, 2.4],
      [8.8, -1.2, 5.8, 2.5, 2.1],
      [-4.6, -0.4, -11.4, 2.8, 3],
      [0, -0.2, -11.8, 3.2, 3.2],
      [4.6, -0.4, -11.4, 2.8, 3]
    ];
    for (const [rx, ry, rz, rad, h] of rockSpecs) {
      const rock = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.86, rad * 1.08, h, 8), cliffMat);
      rock.position.set(rx, ry, rz);
      rock.rotation.y = (rx + rz) * 0.3;
      rock.castShadow = true;
      rock.receiveShadow = true;
      this.boardGroup.add(rock);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.72, rad * 0.84, 0.32, 8), mossMat);
      cap.position.set(rx, ry + h * 0.5 + 0.08, rz);
      cap.rotation.y = rock.rotation.y;
      cap.receiveShadow = true;
      this.boardGroup.add(cap);
    }
    const mistCanvas = document.createElement("canvas");
    mistCanvas.width = 256;
    mistCanvas.height = 256;
    const mctx = mistCanvas.getContext("2d");
    if (mctx) {
      const grad = mctx.createRadialGradient(128, 128, 8, 128, 128, 104);
      grad.addColorStop(0, "rgba(235, 248, 252, 0.42)");
      grad.addColorStop(0.5, "rgba(218, 238, 246, 0.16)");
      grad.addColorStop(1, "rgba(218, 238, 246, 0)");
      mctx.fillStyle = grad;
      mctx.fillRect(0, 0, 256, 256);
    }
    const mistTex = new THREE.CanvasTexture(mistCanvas);
    const mistMat = new THREE.MeshBasicMaterial({
      map: mistTex,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const mistSpecs = [
      { x: -10.5, y: 1.1, z: -9.5, w: 11, h: 11 },
      { x: 10.5, y: 1.2, z: -9.8, w: 11, h: 11 },
      { x: -11.2, y: 0.7, z: 0.5, w: 10, h: 10 },
      { x: 11.2, y: 0.7, z: 0.5, w: 10, h: 10 },
      { x: 0, y: 1.4, z: -12.8, w: 14, h: 10 }
    ];
    for (const ms of mistSpecs) {
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(ms.w, ms.h), mistMat);
      plane.rotation.x = -Math.PI / 2 + 0.12;
      plane.position.set(ms.x, ms.y, ms.z);
      plane.userData.baseX = ms.x;
      plane.userData.speed = 0.22 + Math.random() * 0.18;
      plane.userData.phase = Math.random() * Math.PI * 2;
      this.boardGroup.add(plane);
      this.mistPlanes.push(plane);
    }
    const rayPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(boardW + 6, boardL + 6),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    rayPlane.rotation.x = -Math.PI / 2;
    rayPlane.position.y = 0.02;
    this.boardGroup.add(rayPlane);
    return rayPlane;
  }
  buildGateWardLine() {
    const ward = new THREE.Mesh(new THREE.BoxGeometry(BOARD.HALF_W * 1.9, 0.08, 0.18), this.gateGlowMat);
    ward.position.set(0, 0.05, 0);
    this.gateGroup.add(ward);
  }
  buildPlacementGrid() {
    const geo = new THREE.PlaneGeometry(BOARD.TILE_SIZE - 0.16, BOARD.TILE_SIZE - 0.16);
    geo.rotateX(-Math.PI / 2);
    for (let r = 0; r < BOARD.GRID_ROWS; r++) {
      for (let c = 0; c < BOARD.GRID_COLS; c++) {
        const pos = tileToWorld(c, r);
        const mat = new THREE.MeshBasicMaterial({
          color: 4581576,
          transparent: true,
          opacity: 0.18,
          depthWrite: false
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(pos.x, 0.05, pos.z);
        this.placementGroup.add(mesh);
        this.gridTileMeshes.push({ col: c, row: r, mesh, mat });
      }
    }
  }
  updateCameraFraming() {
    const w = this.canvas.parentElement?.clientWidth || window.innerWidth;
    const h = this.canvas.parentElement?.clientHeight || window.innerHeight;
    const aspect = Math.max(0.45, w / Math.max(1, h));
    this.camera.aspect = aspect;
    if (aspect < 0.85) {
      this.camera.fov = 48;
      const distScale = 0.85 / aspect;
      this.camera.position.set(0, 21.6 * Math.min(1.45, distScale), 16.4 * Math.min(1.45, distScale));
      this.camera.lookAt(0, -0.4, 1);
    } else if (aspect < 1.25) {
      this.camera.fov = 43;
      this.camera.position.set(0, 20.6, 16.5);
      this.camera.lookAt(0, -0.5, 0.95);
    } else {
      this.camera.fov = 39;
      this.camera.position.set(0, 20.2, 16.2);
      this.camera.lookAt(0, -0.5, 1);
    }
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }
  /** Raycast screen client coordinates onto the sloped board's local (x, z) plane */
  screenToBoard(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    const ndcX = (clientX - rect.left) / rect.width * 2 - 1;
    const ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), this.camera);
    const hits = this.raycaster.intersectObject(this.boardPlaneMesh, false);
    if (hits.length === 0) return null;
    const localPt = this.boardGroup.worldToLocal(hits[0].point.clone());
    return { x: localPt.x, z: localPt.z };
  }
  spawnSparks(ev) {
    const geo = new THREE.SphereGeometry(0.1, 6, 6);
    for (let i = 0; i < ev.count; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: ev.color, transparent: true, opacity: 1 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(ev.x, ev.y, ev.z);
      const ang = Math.random() * Math.PI * 2;
      const spd = 2 + Math.random() * 5;
      this.boardGroup.add(mesh);
      this.particles.push({
        mesh,
        vx: Math.cos(ang) * spd,
        vy: 2.5 + Math.random() * 4,
        vz: Math.sin(ang) * spd,
        life: 0.35 + Math.random() * 0.25,
        maxLife: 0.55
      });
    }
  }
  createEnemyVisual(e) {
    const g = new THREE.Group();
    const modelMap = {
      spearman: "enemy_spearman",
      slime: "enemy_slime",
      mini_slime: "enemy_slime",
      shield: "enemy_shield",
      split_slime: "enemy_slime",
      golem: "enemy_golem",
      boss: "enemy_boss"
    };
    const tpl = this.gltfTemplates.get(modelMap[e.kind]);
    let body;
    if (tpl) {
      body = tpl.clone(true);
      const s = e.kind === "mini_slime" ? 0.68 : e.kind === "split_slime" ? 1.25 : e.kind === "golem" ? 1.15 : e.kind === "boss" ? 1.18 : 1.05;
      body.scale.setScalar(s);
    } else {
      body = new THREE.Mesh(
        new THREE.SphereGeometry(e.radius, 14, 12),
        new THREE.MeshStandardMaterial({ color: 15231814, roughness: 0.7 })
      );
      body.position.y = e.radius;
    }
    g.add(body);
    g.userData.body = body;
    const barW = e.kind === "boss" ? 1.7 : 0.95;
    const barBg = new THREE.Mesh(
      new THREE.PlaneGeometry(barW + 0.08, 0.16),
      new THREE.MeshBasicMaterial({ color: 1910318, side: THREE.DoubleSide })
    );
    const barH = e.kind === "boss" ? 2.55 : e.kind === "golem" ? 1.65 : 1.55;
    barBg.position.set(0, barH, 0);
    barBg.rotation.x = -0.65;
    g.add(barBg);
    const hpMat = new THREE.MeshBasicMaterial({
      color: e.kind === "boss" ? 16763719 : 16740167,
      side: THREE.DoubleSide
    });
    const hpFill = new THREE.Mesh(new THREE.PlaneGeometry(barW, 0.1), hpMat);
    hpFill.position.set(0, barH + 0.01, 0.02);
    hpFill.rotation.x = -0.65;
    g.add(hpFill);
    g.userData.hpFill = hpFill;
    g.userData.hpMat = hpMat;
    g.userData.barW = barW;
    if (e.kind === "boss") {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.95, 1.32, 28),
        new THREE.MeshBasicMaterial({ color: 16765514, side: THREE.DoubleSide, transparent: true, opacity: 0 })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.06;
      g.add(ring);
      g.userData.telegraphRing = ring;
    }
    this.boardGroup.add(g);
    return g;
  }
  createDeviceVisual(kind, rotation) {
    const g = new THREE.Group();
    if (kind === "lava") {
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(1.78, 0.16, 1.78),
        new THREE.MeshStandardMaterial({ color: 4147540, roughness: 0.85 })
      );
      frame.position.y = 0.08;
      frame.receiveShadow = true;
      g.add(frame);
      const pool = new THREE.Mesh(
        new THREE.PlaneGeometry(1.42, 1.42),
        new THREE.MeshStandardMaterial({
          color: 16736804,
          emissive: 16729362,
          emissiveIntensity: 1.5,
          roughness: 0.25
        })
      );
      pool.rotation.x = -Math.PI / 2;
      pool.position.y = 0.17;
      g.add(pool);
      const warnRing = new THREE.Mesh(
        new THREE.RingGeometry(0.76, 0.88, 4),
        new THREE.MeshBasicMaterial({ color: 16758832, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
      );
      warnRing.rotation.x = -Math.PI / 2;
      warnRing.rotation.z = Math.PI / 4;
      warnRing.position.y = 0.18;
      g.add(warnRing);
      return g;
    }
    const tpl = this.gltfTemplates.get(`device_${kind}`);
    if (tpl) {
      const m = tpl.clone(true);
      m.scale.setScalar(1);
      g.add(m);
    } else {
      const fallback = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.6, 0.6, 14),
        new THREE.MeshStandardMaterial({ color: 3065014, roughness: 0.6 })
      );
      fallback.position.y = 0.3;
      g.add(fallback);
    }
    if (kind === "wind") {
      const arrowMat = new THREE.MeshBasicMaterial({ color: 6289360, transparent: true, opacity: 0.68, side: THREE.DoubleSide });
      const chevrons = new THREE.Group();
      for (let i = 0; i < 3; i++) {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.42, 3), arrowMat);
        cone.rotation.x = -Math.PI / 2;
        cone.position.set(0, 0.36, -0.8 - i * 0.65);
        chevrons.add(cone);
      }
      g.add(chevrons);
      g.userData.windChevrons = chevrons;
    }
    if (kind === "paddle") {
      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 0.08, 0.22),
        new THREE.MeshStandardMaterial({ color: 10255160, roughness: 0.45, metalness: 0.5 })
      );
      rail.position.y = 0.05;
      g.userData.rail = rail;
    }
    g.rotation.y = -rotation * (Math.PI / 2);
    return g;
  }
  syncAndRender(sim, dt, aimPoints) {
    for (const mp of this.mistPlanes) {
      mp.position.x = mp.userData.baseX + Math.sin(sim.time * mp.userData.speed + mp.userData.phase) * 1.4;
    }
    if (sim.screenShake > 0.01) {
      const mag = sim.screenShake * 0.14;
      this.boardGroup.position.set((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag, 0);
    } else {
      this.boardGroup.position.set(0, 0, 0);
    }
    this.gateGlowMat.emissive.setHex(sim.gateFlash > 0.1 ? 16733491 : 2078890);
    this.gateGlowMat.emissiveIntensity = 0.9 + sim.gateFlash * 2.2;
    const showBoardMarbles = sim.screen !== "victory" && sim.screen !== "gameover";
    const hasCradleMarble = showBoardMarbles && sim.availableMarbles > 0;
    const coolFrac = sim.launchCooldown > 0 ? 1 - sim.launchCooldown / BOARD.LAUNCH_COOLDOWN : 1;
    const cradleScale = 0.4 + 0.6 * Math.max(0, Math.min(1, coolFrac));
    this.cradleMarbleMesh.visible = hasCradleMarble;
    this.cradleShadow.visible = hasCradleMarble;
    this.cradleLight.visible = hasCradleMarble && sim.launchCooldown <= 0;
    this.cradleMarbleMesh.scale.setScalar(cradleScale);
    this.cradleShadow.scale.setScalar(cradleScale);
    this.cradleRingMat.emissive.setHex(
      sim.launcherFeedbackKind === "full" && sim.launcherFeedbackTimer > 0 ? 16734774 : 1470056
    );
    this.cradleRingMat.emissiveIntensity = sim.availableMarbles > 0 ? 0.45 : 0.12;
    const liveIds = /* @__PURE__ */ new Set();
    for (const m of sim.marbles) {
      liveIds.add(m.id);
      let vis = this.activeMarbleVisuals.get(m.id);
      if (!vis) {
        const mesh = new THREE.Mesh(this.marbleGeo, this.marbleMat);
        mesh.castShadow = true;
        this.boardGroup.add(mesh);
        const shadow = new THREE.Mesh(
          this.marbleShadowGeo,
          new THREE.MeshBasicMaterial({ color: 1713712, transparent: true, opacity: 0.35, depthWrite: false })
        );
        shadow.position.y = 0.03;
        this.boardGroup.add(shadow);
        const trailDots = [];
        for (let i = 0; i < 10; i++) {
          const td = new THREE.Mesh(
            this.trailDotGeo,
            new THREE.MeshBasicMaterial({ color: 8321004, transparent: true, opacity: 0.45 })
          );
          td.visible = false;
          this.boardGroup.add(td);
          trailDots.push(td);
        }
        vis = { mesh, shadow, trailDots };
        this.activeMarbleVisuals.set(m.id, vis);
      }
      vis.mesh.visible = showBoardMarbles;
      vis.shadow.visible = showBoardMarbles;
      if (showBoardMarbles) {
        vis.mesh.position.set(m.x, m.hopY + m.radius, m.z);
        vis.mesh.rotation.x = m.spinAngle;
        vis.shadow.position.set(m.x, 0.03, m.z);
        const sScale = Math.max(0.45, 1 - m.hopY * 0.18);
        vis.shadow.scale.setScalar(sScale);
      }
      for (let i = 0; i < vis.trailDots.length; i++) {
        const dot = vis.trailDots[i];
        if (showBoardMarbles && i < m.trail.length) {
          const pt = m.trail[i];
          dot.visible = true;
          dot.position.set(pt.x, pt.y, pt.z);
          const frac = (i + 1) / m.trail.length;
          dot.scale.setScalar(0.35 + frac * 0.85);
          dot.material.opacity = frac * 0.5;
        } else {
          dot.visible = false;
        }
      }
    }
    for (const [id, vis] of this.activeMarbleVisuals) {
      if (!liveIds.has(id)) {
        this.boardGroup.remove(vis.mesh);
        this.boardGroup.remove(vis.shadow);
        vis.shadow.material.dispose();
        for (const td of vis.trailDots) {
          this.boardGroup.remove(td);
          td.material.dispose();
        }
        this.activeMarbleVisuals.delete(id);
      }
    }
    if (showBoardMarbles && sim.marbles.length > 0) {
      const lead = sim.marbles[0];
      this.leadMarbleLight.visible = true;
      this.leadMarbleLight.position.set(lead.x, lead.hopY + 0.95, lead.z);
    } else {
      this.leadMarbleLight.visible = false;
    }
    const aimReady = sim.canLaunch();
    for (let i = 0; i < this.aimDots.length; i++) {
      const dot = this.aimDots[i];
      if (i < aimPoints.length && sim.screen === "playing") {
        const pt = aimPoints[i];
        dot.visible = true;
        dot.position.set(pt.x, pt.y, pt.z);
        const fade = 1 - i / Math.max(1, aimPoints.length);
        dot.scale.setScalar(0.55 + fade * 0.65);
        dot.material.opacity = aimReady ? 0.35 + fade * 0.6 : 0.16 + fade * 0.22;
      } else {
        dot.visible = false;
      }
    }
    const activeIds = /* @__PURE__ */ new Set();
    for (const e of sim.enemies) {
      if (!e.alive) continue;
      activeIds.add(e.id);
      let g = this.enemyMeshes.get(e.id);
      if (!g) {
        g = this.createEnemyVisual(e);
        this.enemyMeshes.set(e.id, g);
      }
      const hop = e.kind === "slime" || e.kind === "mini_slime" || e.kind === "split_slime" ? Math.abs(Math.sin(e.animPhase)) * 0.24 : Math.abs(Math.sin(e.animPhase)) * 0.08;
      g.position.set(e.x, hop, e.z);
      g.rotation.z = Math.sin(e.animPhase) * (e.kind === "golem" ? 0.09 : 0.06);
      const body = g.userData.body;
      if (e.hitFlash > 0.05) {
        body.scale.y = 0.85 + (1 - e.hitFlash) * 0.15;
      } else {
        const baseScale = e.kind === "mini_slime" ? 0.68 : e.kind === "split_slime" ? 1.25 : e.kind === "golem" ? 1.15 : e.kind === "boss" ? 1.18 : 1.05;
        body.scale.setScalar(baseScale);
      }
      const hpFill = g.userData.hpFill;
      const hpMat = g.userData.hpMat;
      const barW = g.userData.barW;
      const ratio = e.kind === "boss" && e.armor > 0 ? e.armor / e.maxArmor : Math.max(0.02, e.hp / e.maxHp);
      hpFill.scale.x = ratio;
      hpFill.position.x = -(barW * (1 - ratio)) * 0.5;
      if (e.kind === "boss") {
        hpMat.color.setHex(e.armor > 0 ? 8173017 : 16763719);
      }
      const ring = g.userData.telegraphRing;
      if (ring) {
        const mat = ring.material;
        if (e.surgeTimer > 0) {
          mat.color.setHex(16730675);
          mat.opacity = 0.85;
          ring.scale.setScalar(1.2);
        } else if (e.telegraphTimer < 1) {
          mat.color.setHex(16765514);
          mat.opacity = 0.45 + 0.45 * Math.sin(sim.time * 18);
          ring.scale.setScalar(1 + 0.15 * Math.sin(sim.time * 18));
        } else if (e.armor === 0) {
          mat.color.setHex(16769382);
          mat.opacity = 0.35;
          ring.scale.setScalar(1);
        } else {
          mat.opacity = 0;
        }
      }
    }
    for (const [id, g] of this.enemyMeshes) {
      if (!activeIds.has(id)) {
        this.boardGroup.remove(g);
        this.enemyMeshes.delete(id);
      }
    }
    const activeDevIds = /* @__PURE__ */ new Set();
    for (const d of sim.devices) {
      activeDevIds.add(d.id);
      let g = this.deviceMeshes.get(d.id);
      if (!g) {
        g = new THREE.Group();
        const mainVis2 = this.createDeviceVisual(d.kind, d.rotation);
        g.add(mainVis2);
        g.userData.mainVis = mainVis2;
        if (d.kind === "paddle" && mainVis2.userData.rail) {
          const rail = mainVis2.userData.rail;
          const base2 = tileToWorld(d.col, d.row);
          rail.position.set(base2.x, 0.05, base2.z);
          this.boardGroup.add(rail);
          g.userData.worldRail = rail;
        }
        if (d.kind === "portal" && d.exitCol !== void 0 && d.exitRow !== void 0) {
          const exitVis = this.createDeviceVisual("portal", (d.rotation + 2) % 4);
          const posA = tileToWorld(d.col, d.row);
          const posB = tileToWorld(d.exitCol, d.exitRow);
          exitVis.position.set(posB.x - posA.x, 0, posB.z - posA.z);
          g.add(exitVis);
          const linkLen = Math.hypot(posB.x - posA.x, posB.z - posA.z);
          const link = new THREE.Mesh(
            new THREE.PlaneGeometry(0.22, linkLen),
            new THREE.MeshBasicMaterial({ color: 10909183, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
          );
          link.rotation.x = -Math.PI / 2;
          link.rotation.z = Math.atan2(posB.x - posA.x, posB.z - posA.z);
          link.position.set((posB.x - posA.x) * 0.5, 0.06, (posB.z - posA.z) * 0.5);
          g.add(link);
        }
        const base = tileToWorld(d.col, d.row);
        g.position.set(base.x, 0, base.z);
        this.boardGroup.add(g);
        this.deviceMeshes.set(d.id, g);
      }
      if (d.kind === "paddle") {
        const pc = sim.getPaddleCenter(d);
        g.position.set(pc.x, 0, pc.z);
      }
      const mainVis = g.userData.mainVis;
      const pScale = 1 + d.pulse * 0.22;
      mainVis.scale.set(pScale, 1 + d.pulse * 0.14, pScale);
      const chevrons = mainVis.userData.windChevrons;
      if (chevrons) {
        chevrons.children.forEach((c, idx) => {
          const t = (sim.time * 2.2 + idx * 0.33) % 1;
          c.position.z = -0.6 - t * 2;
        });
      }
    }
    for (const [id, g] of this.deviceMeshes) {
      if (!activeDevIds.has(id)) {
        if (g.userData.worldRail) this.boardGroup.remove(g.userData.worldRail);
        this.boardGroup.remove(g);
        this.deviceMeshes.delete(id);
      }
    }
    this.syncPlacementVisuals(sim);
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.boardGroup.remove(p.mesh);
        this.particles.splice(i, 1);
      } else {
        p.vy -= 14 * dt;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y = Math.max(0.05, p.mesh.position.y + p.vy * dt);
        p.mesh.position.z += p.vz * dt;
        const frac = p.life / p.maxLife;
        p.mesh.scale.setScalar(frac);
        p.mesh.material.opacity = frac;
      }
    }
    this.renderer.render(this.scene, this.camera);
  }
  lastPreviewKey = "";
  syncPlacementVisuals(sim) {
    const active = sim.screen === "placing" && sim.pendingDeviceKind !== null;
    this.placementGroup.visible = active;
    if (!active || !sim.pendingDeviceKind) return;
    const kind = sim.pendingDeviceKind;
    const prev = sim.previewTile;
    for (const tile of this.gridTileMeshes) {
      const occupied = sim.isTileOccupied(tile.col, tile.row);
      const isSelected = prev && prev.col === tile.col && prev.row === tile.row;
      if (isSelected) {
        const valid = sim.isValidPlacement(kind, tile.col, tile.row, prev.rotation);
        tile.mat.color.setHex(valid ? 5439435 : 16734794);
        tile.mat.opacity = 0.55;
      } else if (occupied) {
        tile.mat.color.setHex(5399664);
        tile.mat.opacity = 0.28;
      } else {
        tile.mat.color.setHex(6547664);
        tile.mat.opacity = 0.16;
      }
    }
    if (prev) {
      const key = `${kind}_${prev.col}_${prev.row}_${prev.rotation}`;
      if (key !== this.lastPreviewKey) {
        this.lastPreviewKey = key;
        this.previewGhostGroup.clear();
        this.previewArrowGroup.clear();
        const vis = this.createDeviceVisual(kind, prev.rotation);
        this.previewGhostGroup.add(vis);
        const dir = rotationToDir(prev.rotation);
        if (kind === "wind" || kind === "ramp") {
          const arrowMat = new THREE.MeshBasicMaterial({ color: 16773258 });
          for (let i = 1; i <= 5; i++) {
            const dot = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), arrowMat);
            const yArc = kind === "ramp" ? Math.sin(i / 5 * Math.PI) * 1.45 + 0.35 : 0.45;
            dot.position.set(dir.x * i * 0.65, yArc, dir.z * i * 0.65);
            this.previewArrowGroup.add(dot);
          }
        }
      }
      const pos = tileToWorld(prev.col, prev.row);
      this.previewGhostGroup.position.set(pos.x, 0.08 + Math.sin(sim.time * 5) * 0.05, pos.z);
      this.previewArrowGroup.position.set(pos.x, 0, pos.z);
      if (kind === "portal") {
        const ex = sim.getPortalExit(prev.col, prev.row, prev.rotation);
        const exPos = tileToWorld(ex.col, ex.row);
        const valid = sim.isValidPlacement(kind, prev.col, prev.row, prev.rotation);
        this.previewPortalExitMesh.visible = true;
        this.previewPortalExitMesh.position.set(exPos.x, 0.09, exPos.z);
        this.previewPortalExitMesh.material.color.setHex(valid ? 11961855 : 16733508);
      } else {
        this.previewPortalExitMesh.visible = false;
      }
    }
  }
  dispose() {
    window.removeEventListener("resize", this.resizeHandler);
    this.renderer.dispose();
  }
};

// src/ui.ts
var DEVICE_SVG = {
  bumper: `<svg viewBox="0 0 64 64" class="dev-svg"><ellipse cx="32" cy="48" rx="16" ry="7" fill="#6f8491"/><rect x="24" y="31" width="16" height="17" rx="6" fill="#f2e4c9"/><path d="M10 34 C10 14, 54 14, 54 34 Z" fill="#20a89f" stroke="#136e68" stroke-width="3"/><circle cx="24" cy="24" r="4.5" fill="#ffd966"/><circle cx="40" cy="24" r="4.5" fill="#ffd966"/><circle cx="32" cy="18" r="3.5" fill="#ffd966"/></svg>`,
  paddle: `<svg viewBox="0 0 64 64" class="dev-svg"><rect x="8" y="38" width="48" height="6" rx="3" fill="#9c7b38"/><rect x="14" y="24" width="36" height="16" rx="8" fill="#1ea39c" stroke="#126863" stroke-width="3"/><circle cx="32" cy="22" r="8" fill="#e6b64c" stroke="#9c7224" stroke-width="2.5"/><path d="M10 18 L18 14 L18 22 Z M54 18 L46 14 L46 22 Z" fill="#fff0a6"/></svg>`,
  wind: `<svg viewBox="0 0 64 64" class="dev-svg"><ellipse cx="32" cy="52" rx="14" ry="5" fill="#6c808d"/><rect x="29" y="24" width="6" height="28" rx="3" fill="#d9a844"/><path d="M16 26 L44 26 L44 18 L56 29 L44 40 L44 32 L16 32 Z" fill="#3cd4a8" stroke="#1b7d62" stroke-width="2.5"/><path d="M12 16 Q24 10 36 16" fill="none" stroke="#c8fff0" stroke-width="3" stroke-linecap="round"/></svg>`,
  lava: `<svg viewBox="0 0 64 64" class="dev-svg"><rect x="10" y="14" width="44" height="36" rx="8" fill="#44505c" stroke="#2c353d" stroke-width="3"/><rect x="16" y="20" width="32" height="24" rx="5" fill="#ff5a22"/><path d="M22 36 Q26 24 32 32 Q38 22 42 36" fill="none" stroke="#ffd559" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="26" r="2.5" fill="#fff3b0"/><circle cx="40" cy="25" r="2" fill="#fff3b0"/></svg>`,
  ramp: `<svg viewBox="0 0 64 64" class="dev-svg"><path d="M12 46 L50 20 L54 27 L16 51 Z" fill="#c98544" stroke="#7a4c21" stroke-width="2.5"/><path d="M40 32 L48 32 M38 38 L50 38 M36 44 L52 44" stroke="#e8b84b" stroke-width="3.5" stroke-linecap="round"/><path d="M22 24 Q34 10 50 14" fill="none" stroke="#62f2d2" stroke-width="3.5" stroke-dasharray="5 4" stroke-linecap="round"/></svg>`,
  portal: `<svg viewBox="0 0 64 64" class="dev-svg"><path d="M16 52 L16 22 Q16 12 32 12 Q48 12 48 22 L48 52" fill="none" stroke="#697d8a" stroke-width="8" stroke-linecap="round"/><ellipse cx="32" cy="34" rx="11" ry="15" fill="#7c4dff" stroke="#4ff5e6" stroke-width="3"/><circle cx="32" cy="34" r="5" fill="#d9c4ff"/></svg>`
};
var UiController = class {
  root;
  handlers;
  // Cached DOM refs
  hudEl;
  heartsEl;
  stageDotsEl;
  stageLabelEl;
  enemyCountEl;
  launcherBarEl;
  ammoPillEl;
  ammoDotsEl;
  ammoCountEl;
  ammoStatusEl;
  fireBtn;
  aimCueEl;
  muteBtn;
  langBtn;
  relaunchBtn;
  restartBtn;
  stageToastEl;
  titleOverlay;
  titleMainEl;
  titleSubEl;
  startBtn;
  titleLangBtn;
  draftOverlay;
  draftTitleEl;
  draftSubEl;
  draftCardsEl;
  placingBar;
  placingIconEl;
  placingNameEl;
  placingHintEl;
  rotateBtn;
  confirmBtn;
  backBtn;
  endOverlay;
  endTitleEl;
  endSubEl;
  endStatsEl;
  playAgainBtn;
  constructor(root, handlers) {
    this.root = root;
    this.handlers = handlers;
    this.root.innerHTML = `
      <!-- Top Minimal Combat HUD -->
      <div id="hud" class="hud hidden">
        <div class="hud-left">
          <div id="hearts" class="clay-pill hearts-pill"></div>
        </div>
        <div class="hud-center">
          <div class="clay-pill stage-pill">
            <span id="stage-label" class="stage-txt"></span>
            <div id="stage-dots" class="stage-dots"></div>
            <span class="sep"></span>
            <span id="enemy-count" class="enemy-txt"></span>
          </div>
        </div>
        <div class="hud-right">
          <button id="btn-relaunch" class="clay-btn icon-btn" type="button" title="Recall">\u21BA</button>
          <button id="btn-mute" class="clay-btn icon-btn" type="button" title="Mute">\u{1F50A}</button>
          <button id="btn-lang" class="clay-btn icon-btn" type="button" title="Language">\u7E41</button>
          <button id="btn-restart" class="clay-btn icon-btn warn-btn" type="button" title="Restart">\u27F3</button>
        </div>
      </div>

      <div id="stage-toast" class="stage-toast hidden"></div>

      <!-- Bottom Launcher Capacity & Compact Fire -->
      <div id="launcher-bar" class="launcher-bar hidden">
        <div id="ammo-pill" class="clay-pill ammo-pill">
          <div id="ammo-dots" class="ammo-dots"></div>
          <span id="ammo-count" class="ammo-count"></span>
          <span id="ammo-status" class="ammo-status hidden"></span>
        </div>
        <button id="btn-fire" class="clay-btn primary-btn fire-btn" type="button"></button>
        <div id="aim-cue" class="aim-cue"></div>
      </div>

      <!-- Title Overlay (transparent over live 3D board) -->
      <div id="title-overlay" class="overlay title-overlay">
        <div class="title-plaque">
          <div class="title-badge" id="title-sub">\u9727\u8C37\u524D\u54E8</div>
          <h1 class="title-main" id="title-main">\u5F48\u73E0\u5B88\u57CE</h1>
          <div class="title-actions">
            <button id="btn-start" class="clay-btn primary-btn big-btn" type="button">\u958B\u59CB\u5B88\u57CE</button>
            <button id="btn-title-lang" class="clay-btn secondary-btn" type="button">EN</button>
          </div>
        </div>
      </div>

      <!-- Between-Stage Contraption Draft -->
      <div id="draft-overlay" class="overlay draft-overlay hidden">
        <div class="draft-panel">
          <div class="draft-header">
            <h2 id="draft-title">\u9078\u64C7\u6A5F\u95DC</h2>
            <p id="draft-sub"></p>
          </div>
          <div id="draft-cards" class="draft-cards"></div>
        </div>
      </div>

      <!-- Non-Blocking Placement Bar -->
      <div id="placing-bar" class="placing-bar hidden">
        <div class="placing-info">
          <div id="placing-icon" class="placing-icon"></div>
          <div>
            <div id="placing-name" class="placing-name"></div>
            <div id="placing-hint" class="placing-hint"></div>
          </div>
        </div>
        <div class="placing-btns">
          <button id="btn-back" class="clay-btn secondary-btn" type="button"></button>
          <button id="btn-rotate" class="clay-btn accent-btn" type="button"></button>
          <button id="btn-confirm" class="clay-btn primary-btn" type="button"></button>
        </div>
      </div>

      <!-- Victory / Defeat Overlay -->
      <div id="end-overlay" class="overlay end-overlay hidden">
        <div class="end-plaque">
          <h2 id="end-title"></h2>
          <p id="end-sub"></p>
          <div id="end-stats" class="end-stats"></div>
          <button id="btn-play-again" class="clay-btn primary-btn big-btn" type="button"></button>
        </div>
      </div>
    `;
    this.hudEl = this.q("#hud");
    this.heartsEl = this.q("#hearts");
    this.stageDotsEl = this.q("#stage-dots");
    this.stageLabelEl = this.q("#stage-label");
    this.enemyCountEl = this.q("#enemy-count");
    this.launcherBarEl = this.q("#launcher-bar");
    this.ammoPillEl = this.q("#ammo-pill");
    this.ammoDotsEl = this.q("#ammo-dots");
    this.ammoCountEl = this.q("#ammo-count");
    this.ammoStatusEl = this.q("#ammo-status");
    this.fireBtn = this.q("#btn-fire");
    this.aimCueEl = this.q("#aim-cue");
    this.stageToastEl = this.q("#stage-toast");
    this.muteBtn = this.q("#btn-mute");
    this.langBtn = this.q("#btn-lang");
    this.relaunchBtn = this.q("#btn-relaunch");
    this.restartBtn = this.q("#btn-restart");
    this.titleOverlay = this.q("#title-overlay");
    this.titleMainEl = this.q("#title-main");
    this.titleSubEl = this.q("#title-sub");
    this.startBtn = this.q("#btn-start");
    this.titleLangBtn = this.q("#btn-title-lang");
    this.draftOverlay = this.q("#draft-overlay");
    this.draftTitleEl = this.q("#draft-title");
    this.draftSubEl = this.q("#draft-sub");
    this.draftCardsEl = this.q("#draft-cards");
    this.placingBar = this.q("#placing-bar");
    this.placingIconEl = this.q("#placing-icon");
    this.placingNameEl = this.q("#placing-name");
    this.placingHintEl = this.q("#placing-hint");
    this.rotateBtn = this.q("#btn-rotate");
    this.confirmBtn = this.q("#btn-confirm");
    this.backBtn = this.q("#btn-back");
    this.endOverlay = this.q("#end-overlay");
    this.endTitleEl = this.q("#end-title");
    this.endSubEl = this.q("#end-sub");
    this.endStatsEl = this.q("#end-stats");
    this.playAgainBtn = this.q("#btn-play-again");
    this.bindEvents();
  }
  q(sel) {
    const el = this.root.querySelector(sel);
    if (!el) throw new Error(`Missing UI element ${sel}`);
    return el;
  }
  bindEvents() {
    this.startBtn.addEventListener("click", () => this.handlers.onStart());
    this.titleLangBtn.addEventListener("click", () => this.handlers.onToggleLang());
    this.muteBtn.addEventListener("click", () => this.handlers.onToggleMute());
    this.langBtn.addEventListener("click", () => this.handlers.onToggleLang());
    this.relaunchBtn.addEventListener("click", () => this.handlers.onRelaunch());
    this.restartBtn.addEventListener("click", () => this.handlers.onRestart());
    this.fireBtn.addEventListener("click", () => this.handlers.onFire());
    this.rotateBtn.addEventListener("click", () => this.handlers.onRotate());
    this.confirmBtn.addEventListener("click", () => this.handlers.onConfirmPlace());
    this.backBtn.addEventListener("click", () => this.handlers.onCancelPlace());
    this.playAgainBtn.addEventListener("click", () => this.handlers.onRestart());
  }
  lastDraftSig = "";
  sync(sim, muted) {
    const lang = sim.lang;
    const pageLang = lang === "en" ? "en" : "zh-Hant";
    if (document.documentElement.lang !== pageLang) document.documentElement.lang = pageLang;
    const t = UI_TEXT[lang];
    const scr = sim.screen;
    this.titleOverlay.classList.toggle("hidden", scr !== "title");
    this.hudEl.classList.toggle("hidden", scr === "title");
    this.launcherBarEl.classList.toggle("hidden", scr !== "playing");
    this.draftOverlay.classList.toggle("hidden", scr !== "draft");
    this.placingBar.classList.toggle("hidden", scr !== "placing");
    this.endOverlay.classList.toggle("hidden", scr !== "victory" && scr !== "gameover");
    this.titleMainEl.textContent = t.title;
    this.titleSubEl.textContent = t.subtitle;
    this.startBtn.textContent = t.play;
    this.titleLangBtn.textContent = lang === "zh" ? "EN" : "\u7E41\u4E2D";
    this.muteBtn.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
    this.langBtn.textContent = lang === "zh" ? "EN" : "\u7E41";
    this.relaunchBtn.title = t.relaunch;
    this.restartBtn.title = t.restart;
    let heartsHtml = "";
    for (let i = 0; i < sim.maxLives; i++) {
      heartsHtml += `<span class="heart ${i < sim.lives ? "full" : "empty"}">\u2665</span>`;
    }
    this.heartsEl.innerHTML = heartsHtml;
    this.stageLabelEl.textContent = `${sim.stageIndex + 1}/8`;
    let dotsHtml = "";
    for (let i = 0; i < 8; i++) {
      const cls = i < sim.stageIndex ? "done" : i === sim.stageIndex ? "now" : "todo";
      dotsHtml += `<span class="sdot ${cls}"></span>`;
    }
    this.stageDotsEl.innerHTML = dotsHtml;
    const alive = sim.enemies.reduce((acc, e) => acc + (e.alive ? 1 : 0), 0);
    this.enemyCountEl.textContent = `\u2694 ${alive}`;
    const maxM = sim.maxMarbles;
    const availM = sim.availableMarbles;
    const cooling = sim.launchCooldown > 0 && availM > 0;
    let ammoHtml = "";
    for (let i = 0; i < maxM; i++) {
      let cls = "empty";
      if (i < availM) {
        cls = i === availM - 1 && cooling ? "cooling" : "ready";
      }
      ammoHtml += `<span class="mdot ${cls}"></span>`;
    }
    this.ammoDotsEl.innerHTML = ammoHtml;
    this.ammoCountEl.textContent = `${availM}/${maxM}`;
    const showFullCue = availM === 0 && (sim.launcherFeedbackKind === "full" && sim.launcherFeedbackTimer > 0);
    const showCoolCue = cooling && (sim.launcherFeedbackKind === "cooldown" && sim.launcherFeedbackTimer > 0);
    this.ammoPillEl.classList.toggle("cue-full", availM === 0 || showFullCue);
    this.ammoPillEl.classList.toggle("cue-cooldown", cooling || showCoolCue);
    if (showFullCue || availM === 0) {
      this.ammoStatusEl.textContent = t.fullCue;
      this.ammoStatusEl.classList.remove("hidden");
      this.ammoStatusEl.classList.add("full");
    } else if (cooling || showCoolCue) {
      this.ammoStatusEl.textContent = t.cooldownCue;
      this.ammoStatusEl.classList.remove("hidden", "full");
    } else {
      this.ammoStatusEl.classList.add("hidden");
    }
    this.fireBtn.textContent = `\u25CF ${t.fireBtn}`;
    this.fireBtn.disabled = !sim.canLaunch();
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    this.aimCueEl.textContent = isCoarse ? t.aimCueMobile : t.aimCue;
    this.aimCueEl.classList.toggle("dim", availM === 0);
    if (scr === "playing" && sim.stageBannerTimer > 0) {
      const st = CHAPTERS[0].stages[sim.stageIndex];
      this.stageToastEl.classList.remove("hidden");
      this.stageToastEl.innerHTML = `<strong>${lang === "zh" ? st.nameZh : st.nameEn}</strong> \xB7 ${lang === "zh" ? st.cueZh : st.cueEn}`;
    } else {
      this.stageToastEl.classList.add("hidden");
    }
    if (scr === "draft") {
      this.draftTitleEl.textContent = t.draftTitle;
      this.draftSubEl.textContent = t.draftSub;
      const sig = `${lang}_${sim.draftChoices.join(",")}`;
      if (sig !== this.lastDraftSig) {
        this.lastDraftSig = sig;
        this.draftCardsEl.innerHTML = "";
        sim.draftChoices.forEach((kind, idx) => {
          const meta = DEVICE_CATALOG[kind];
          const card = document.createElement("button");
          card.type = "button";
          card.className = "device-card";
          card.style.setProperty("--accent", meta.accentHex);
          card.innerHTML = `
            <div class="card-icon">${DEVICE_SVG[kind]}</div>
            <div class="card-name">${lang === "zh" ? meta.nameZh : meta.nameEn}</div>
            <div class="card-tag">${lang === "zh" ? meta.tagZh : meta.tagEn}</div>
          `;
          card.addEventListener("click", () => this.handlers.onSelectDraft(idx));
          this.draftCardsEl.appendChild(card);
        });
      }
    } else {
      this.lastDraftSig = "";
    }
    if (scr === "placing" && sim.pendingDeviceKind) {
      const meta = DEVICE_CATALOG[sim.pendingDeviceKind];
      this.placingIconEl.innerHTML = DEVICE_SVG[sim.pendingDeviceKind];
      this.placingNameEl.textContent = lang === "zh" ? meta.nameZh : meta.nameEn;
      const prev = sim.previewTile;
      const valid = prev ? sim.isValidPlacement(sim.pendingDeviceKind, prev.col, prev.row, prev.rotation) : false;
      this.placingHintEl.textContent = valid ? t.placeHint : t.invalidTile;
      this.placingHintEl.classList.toggle("bad", !valid);
      this.rotateBtn.classList.toggle("hidden", !meta.directional);
      this.rotateBtn.textContent = `\u21BB ${t.rotate}`;
      this.confirmBtn.textContent = `\u2713 ${t.confirm}`;
      this.confirmBtn.disabled = !valid;
      this.backBtn.textContent = `\u21A9 ${t.back}`;
    }
    if (scr === "victory" || scr === "gameover") {
      const won = scr === "victory";
      this.endTitleEl.textContent = won ? t.victoryTitle : t.defeatTitle;
      this.endSubEl.textContent = won ? t.victorySub : t.defeatSub;
      this.endStatsEl.textContent = `${t.stageLabel} ${sim.stageIndex + 1}/8 \xB7 \u2665 ${sim.lives}/${sim.maxLives} \xB7 \u2605 ${sim.score}`;
      this.playAgainBtn.textContent = t.playAgain;
    }
  }
};

// src/main.ts
async function bootstrap() {
  const canvas = document.getElementById("game-canvas");
  const uiRoot = document.getElementById("ui-root");
  const audio = new AudioSystem();
  const renderer = new DioramaRenderer(canvas);
  void renderer.loadModels();
  let hudDirty = true;
  const sim = new PinballSim({
    onSpark: (ev) => renderer.spawnSparks(ev),
    onSound: (name, vol) => audio.play(name, vol),
    onFloatingCue: () => {
    },
    onScreenChange: () => {
      hudDirty = true;
    },
    onHudDirty: () => {
      hudDirty = true;
    }
  });
  void loadSetting("lang").then((v) => {
    if (v === "en" || v === "zh") {
      sim.lang = v;
      hudDirty = true;
    }
  });
  void loadSetting("muted").then((v) => {
    if (v === "1") {
      audio.setMuted(true);
      hudDirty = true;
    }
  });
  sim.loadStage(0);
  let draggingAim = false;
  let aimDirX = 0;
  let aimDirZ = -1;
  let aimPower = 0.78;
  let keyAimAngle = 0;
  const ui = new UiController(uiRoot, {
    onStart: () => {
      audio.unlock();
      audio.play("ui", 0.5);
      sim.startNewChapter();
    },
    onRestart: () => {
      audio.unlock();
      audio.play("ui", 0.5);
      sim.startNewChapter();
    },
    onRelaunch: () => {
      audio.unlock();
      if (sim.screen === "playing") {
        audio.play("ui", 0.4);
        sim.resetMarbles();
      }
    },
    onFire: () => {
      audio.unlock();
      if (sim.screen === "playing") {
        sim.launchMarble(aimDirX, aimDirZ, aimPower);
      }
    },
    onToggleMute: () => {
      audio.unlock();
      const next = !audio.isMuted();
      audio.setMuted(next);
      saveSetting("muted", next ? "1" : "0");
      hudDirty = true;
    },
    onToggleLang: () => {
      audio.unlock();
      audio.play("ui", 0.45);
      const next = sim.lang === "zh" ? "en" : "zh";
      sim.lang = next;
      saveSetting("lang", next);
      hudDirty = true;
    },
    onSelectDraft: (idx) => {
      audio.unlock();
      sim.selectDraftCard(idx);
    },
    onRotate: () => {
      audio.unlock();
      sim.rotatePreview();
    },
    onConfirmPlace: () => {
      audio.unlock();
      sim.confirmPlacement();
    },
    onCancelPlace: () => {
      audio.unlock();
      sim.cancelPlacement();
    }
  });
  const updateAimFromBoardPt = (pt) => {
    const dx = BOARD.LAUNCH_X - pt.x;
    const dz = BOARD.LAUNCH_Z - pt.z;
    if (pt.z >= BOARD.LAUNCH_Z - 0.6) {
      const pullDist = Math.hypot(dx, dz);
      aimPower = Math.max(0.35, Math.min(1, pullDist / 2.6));
      if (pullDist > 0.12) {
        aimDirX = dx / pullDist;
        aimDirZ = Math.min(-0.25, dz / pullDist);
      } else {
        aimDirX = 0;
        aimDirZ = -1;
      }
    } else {
      const tx = pt.x - BOARD.LAUNCH_X;
      const tz = pt.z - BOARD.LAUNCH_Z;
      const dist = Math.hypot(tx, tz);
      aimPower = Math.max(0.6, Math.min(1, dist / 10));
      if (dist > 0.12) {
        aimDirX = tx / dist;
        aimDirZ = Math.min(-0.25, tz / dist);
      }
    }
    keyAimAngle = Math.atan2(aimDirX, -aimDirZ);
  };
  canvas.addEventListener("pointerdown", (e) => {
    audio.unlock();
    const pt = renderer.screenToBoard(e.clientX, e.clientY);
    if (!pt) return;
    if (sim.screen === "placing") {
      const tile = worldToTile(pt.x, pt.z);
      if (tile) {
        sim.setPreviewPlacement(tile.col, tile.row);
        audio.play("ui", 0.38);
      }
      return;
    }
    if (sim.screen === "playing") {
      draggingAim = true;
      canvas.setPointerCapture(e.pointerId);
      updateAimFromBoardPt(pt);
    }
  });
  canvas.addEventListener("pointermove", (e) => {
    const pt = renderer.screenToBoard(e.clientX, e.clientY);
    if (!pt) return;
    if (draggingAim && sim.screen === "playing") {
      updateAimFromBoardPt(pt);
    } else if (!draggingAim && e.pointerType === "mouse" && sim.screen === "playing" && Math.abs(pt.x) <= BOARD.HALF_W && pt.z >= BOARD.TOP_Z && pt.z < BOARD.LAUNCH_Z - 0.8) {
      updateAimFromBoardPt(pt);
    }
  });
  const finishAim = (e) => {
    if (!draggingAim) return;
    draggingAim = false;
    try {
      canvas.releasePointerCapture(e.pointerId);
    } catch {
    }
    if (sim.screen === "playing") {
      sim.launchMarble(aimDirX, aimDirZ, aimPower);
    }
  };
  canvas.addEventListener("pointerup", finishAim);
  canvas.addEventListener("pointercancel", finishAim);
  const keysHeld = /* @__PURE__ */ new Set();
  window.addEventListener("keydown", (e) => {
    audio.unlock();
    keysHeld.add(e.code);
    if (sim.screen === "title" && (e.code === "Space" || e.code === "Enter")) {
      e.preventDefault();
      sim.startNewChapter();
      return;
    }
    if (sim.screen === "placing") {
      if (e.code === "KeyR") {
        e.preventDefault();
        sim.rotatePreview();
      } else if (e.code === "Enter" || e.code === "Space") {
        e.preventDefault();
        sim.confirmPlacement();
      }
      return;
    }
    if (sim.screen !== "playing") return;
    if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
      e.preventDefault();
      sim.launchMarble(aimDirX, aimDirZ, aimPower);
    }
    if (e.code === "KeyR") {
      sim.resetMarbles();
    }
  });
  window.addEventListener("keyup", (e) => {
    keysHeld.delete(e.code);
  });
  let gpPrevLaunch = false;
  const pollGamepad = (dt) => {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const gp = pads[0];
    if (!gp || sim.screen !== "playing") return;
    const lx = gp.axes[0] ?? 0;
    if (Math.abs(lx) > 0.18) {
      keyAimAngle = Math.max(-0.95, Math.min(0.95, keyAimAngle + lx * 1.4 * dt));
      aimDirX = Math.sin(keyAimAngle);
      aimDirZ = -Math.cos(keyAimAngle);
    }
    const launchBtn = Boolean(gp.buttons[0]?.pressed);
    if (launchBtn && !gpPrevLaunch) {
      sim.launchMarble(aimDirX, aimDirZ, aimPower);
    }
    gpPrevLaunch = launchBtn;
  };
  const buildState = () => {
    const lead = sim.marbles[0];
    const leadPos = lead ? { x: +lead.x.toFixed(2), y: +lead.hopY.toFixed(2), z: +lead.z.toFixed(2) } : { x: BOARD.LAUNCH_X, y: 0, z: BOARD.LAUNCH_Z };
    return {
      screen: sim.screen,
      score: sim.score,
      lives: sim.lives,
      stage: sim.stageIndex + 1,
      enemiesRemaining: sim.enemies.reduce((acc, e) => acc + (e.alive ? 1 : 0), 0),
      placedDevices: sim.devices.length,
      marbleInCradle: sim.canLaunch(),
      marblePos: leadPos,
      activeMarbles: sim.activeMarbleCount,
      maxMarbles: sim.maxMarbles,
      availableMarbles: sim.availableMarbles,
      launchCooldown: +sim.launchCooldown.toFixed(3),
      marbles: sim.marbles.map((m) => ({
        id: m.id,
        x: +m.x.toFixed(2),
        y: +m.hopY.toFixed(2),
        z: +m.z.toFixed(2),
        vx: +m.vx.toFixed(2),
        vz: +m.vz.toFixed(2),
        age: +m.age.toFixed(2)
      })),
      lang: sim.lang,
      muted: audio.isMuted(),
      draftChoices: [...sim.draftChoices],
      player: leadPos
    };
  };
  const handle = {
    state: buildState(),
    sim(seconds) {
      const steps = Math.max(1, Math.round(seconds * 60));
      for (let i = 0; i < steps; i++) {
        sim.step(1 / 60);
      }
      handle.state = buildState();
      ui.sync(sim, audio.isMuted());
    },
    pause() {
      sim.paused = true;
    },
    resume() {
      sim.paused = false;
    },
    startGame() {
      sim.startNewChapter();
      handle.state = buildState();
      ui.sync(sim, audio.isMuted());
    },
    launch(angleRad, power01) {
      const ok = sim.launchMarble(Math.sin(angleRad), -Math.cos(angleRad), power01);
      handle.state = buildState();
      ui.sync(sim, audio.isMuted());
      return ok;
    },
    selectDraft(index) {
      sim.selectDraftCard(index);
      handle.state = buildState();
      ui.sync(sim, audio.isMuted());
    },
    previewPlace(col, row, rotation) {
      const ok = sim.setPreviewPlacement(col, row, rotation);
      handle.state = buildState();
      ui.sync(sim, audio.isMuted());
      return ok;
    },
    confirmPlace() {
      const ok = sim.confirmPlacement();
      handle.state = buildState();
      ui.sync(sim, audio.isMuted());
      return ok;
    },
    restart() {
      sim.startNewChapter();
      handle.state = buildState();
      ui.sync(sim, audio.isMuted());
    },
    setLang(lang) {
      sim.lang = lang;
      handle.state = buildState();
      ui.sync(sim, audio.isMuted());
    },
    getEnemies() {
      return sim.enemies.filter((e) => e.alive).map((e) => ({ id: e.id, kind: e.kind, x: +e.x.toFixed(2), z: +e.z.toFixed(2), hp: e.hp, armor: e.armor }));
    },
    getDevices() {
      return sim.devices.map((d) => ({ ...d }));
    }
  };
  window.game = handle;
  const timer = new THREE2.Timer();
  let accum = 0;
  const FIXED_DT = 1 / 60;
  ui.sync(sim, audio.isMuted());
  const animate = (now) => {
    requestAnimationFrame(animate);
    timer.update(now);
    const dt = Math.min(0.05, timer.getDelta());
    if (sim.screen !== "playing") {
      draggingAim = false;
    }
    if (sim.screen === "playing") {
      let changed = false;
      if (keysHeld.has("KeyQ")) {
        keyAimAngle = Math.max(-0.95, keyAimAngle - 1.5 * dt);
        changed = true;
      }
      if (keysHeld.has("KeyE")) {
        keyAimAngle = Math.min(0.95, keyAimAngle + 1.5 * dt);
        changed = true;
      }
      if (changed) {
        aimDirX = Math.sin(keyAimAngle);
        aimDirZ = -Math.cos(keyAimAngle);
      }
    }
    pollGamepad(dt);
    accum += dt;
    let stepped = false;
    while (accum >= FIXED_DT) {
      sim.step(FIXED_DT);
      accum -= FIXED_DT;
      stepped = true;
    }
    if (stepped || hudDirty) {
      handle.state = buildState();
      if (hudDirty || sim.stageBannerTimer > 0) {
        ui.sync(sim, audio.isMuted());
        hudDirty = false;
      }
    }
    let aimPts = [];
    if (sim.screen === "playing" && (sim.availableMarbles > 0 || draggingAim)) {
      aimPts = sim.computeAimTrajectory(aimDirX, aimDirZ, aimPower);
    }
    renderer.syncAndRender(sim, dt, aimPts);
  };
  requestAnimationFrame(animate);
}
void bootstrap();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vc3JjL21haW4udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9jaGFwdGVycy50cyIsICIuLi9zcmMvdHlwZXMudHMiLCAiLi4vc3JjL3BoeXNpY3MudHMiLCAiLi4vc3JjL3BsYXRmb3JtLnRzIiwgIi4uL3NyYy9yZW5kZXJlci50cyIsICIuLi9zcmMvdWkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImltcG9ydCAqIGFzIFRIUkVFIGZyb20gJ3RocmVlJztcbmltcG9ydCB7IEF1ZGlvU3lzdGVtLCBTZnhOYW1lIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBQaW5iYWxsU2ltIH0gZnJvbSAnLi9waHlzaWNzJztcbmltcG9ydCB7IGxvYWRTZXR0aW5nLCBzYXZlU2V0dGluZyB9IGZyb20gJy4vcGxhdGZvcm0nO1xuaW1wb3J0IHsgRGlvcmFtYVJlbmRlcmVyIH0gZnJvbSAnLi9yZW5kZXJlcic7XG5pbXBvcnQgeyBCT0FSRCwgR2FtZUhhbmRsZSwgTGFuZywgd29ybGRUb1RpbGUgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IFVpQ29udHJvbGxlciB9IGZyb20gJy4vdWknO1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IGNhbnZhcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lLWNhbnZhcycpIGFzIEhUTUxDYW52YXNFbGVtZW50O1xuICBjb25zdCB1aVJvb3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndWktcm9vdCcpIGFzIEhUTUxFbGVtZW50O1xuXG4gIGNvbnN0IGF1ZGlvID0gbmV3IEF1ZGlvU3lzdGVtKCk7XG4gIGNvbnN0IHJlbmRlcmVyID0gbmV3IERpb3JhbWFSZW5kZXJlcihjYW52YXMpO1xuICB2b2lkIHJlbmRlcmVyLmxvYWRNb2RlbHMoKTtcblxuICBsZXQgaHVkRGlydHkgPSB0cnVlO1xuICBjb25zdCBzaW0gPSBuZXcgUGluYmFsbFNpbSh7XG4gICAgb25TcGFyazogKGV2KSA9PiByZW5kZXJlci5zcGF3blNwYXJrcyhldiksXG4gICAgb25Tb3VuZDogKG5hbWUsIHZvbCkgPT4gYXVkaW8ucGxheShuYW1lIGFzIFNmeE5hbWUsIHZvbCksXG4gICAgb25GbG9hdGluZ0N1ZTogKCkgPT4ge1xuICAgICAgLy8gVmlzdWFsaXplZCB2aWEgc3BhcmtzICYgSFVEIGZsYXNoXG4gICAgfSxcbiAgICBvblNjcmVlbkNoYW5nZTogKCkgPT4ge1xuICAgICAgaHVkRGlydHkgPSB0cnVlO1xuICAgIH0sXG4gICAgb25IdWREaXJ0eTogKCkgPT4ge1xuICAgICAgaHVkRGlydHkgPSB0cnVlO1xuICAgIH0sXG4gIH0pO1xuXG4gIC8vIExvYWQgc2F2ZWQgbGFuZ3VhZ2UgJiBtdXRlIGFzeW5jaHJvbm91c2x5IHdpdGhvdXQgYmxvY2tpbmcgYm9vdFxuICB2b2lkIGxvYWRTZXR0aW5nKCdsYW5nJykudGhlbigodikgPT4ge1xuICAgIGlmICh2ID09PSAnZW4nIHx8IHYgPT09ICd6aCcpIHtcbiAgICAgIHNpbS5sYW5nID0gdjtcbiAgICAgIGh1ZERpcnR5ID0gdHJ1ZTtcbiAgICB9XG4gIH0pO1xuICB2b2lkIGxvYWRTZXR0aW5nKCdtdXRlZCcpLnRoZW4oKHYpID0+IHtcbiAgICBpZiAodiA9PT0gJzEnKSB7XG4gICAgICBhdWRpby5zZXRNdXRlZCh0cnVlKTtcbiAgICAgIGh1ZERpcnR5ID0gdHJ1ZTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIFBvcHVsYXRlIGluaXRpYWwgYmFja2dyb3VuZCBkaW9yYW1hIGVuZW1pZXMgZm9yIHRoZSBsaXZlIHRpdGxlIHNjcmVlblxuICBzaW0ubG9hZFN0YWdlKDApO1xuXG4gIC8vIFBvaW50ZXIgJiB0b3VjaCBhaW0vbGF1bmNoICsgdGlsZSBwbGFjZW1lbnQgc3RhdGVcbiAgbGV0IGRyYWdnaW5nQWltID0gZmFsc2U7XG4gIGxldCBhaW1EaXJYID0gMDtcbiAgbGV0IGFpbURpclogPSAtMTtcbiAgbGV0IGFpbVBvd2VyID0gMC43ODtcbiAgbGV0IGtleUFpbUFuZ2xlID0gMDsgLy8gcmFkaWFucyBmcm9tIHN0cmFpZ2h0IHVwICgtWilcblxuICBjb25zdCB1aSA9IG5ldyBVaUNvbnRyb2xsZXIodWlSb290LCB7XG4gICAgb25TdGFydDogKCkgPT4ge1xuICAgICAgYXVkaW8udW5sb2NrKCk7XG4gICAgICBhdWRpby5wbGF5KCd1aScsIDAuNSk7XG4gICAgICBzaW0uc3RhcnROZXdDaGFwdGVyKCk7XG4gICAgfSxcbiAgICBvblJlc3RhcnQ6ICgpID0+IHtcbiAgICAgIGF1ZGlvLnVubG9jaygpO1xuICAgICAgYXVkaW8ucGxheSgndWknLCAwLjUpO1xuICAgICAgc2ltLnN0YXJ0TmV3Q2hhcHRlcigpO1xuICAgIH0sXG4gICAgb25SZWxhdW5jaDogKCkgPT4ge1xuICAgICAgYXVkaW8udW5sb2NrKCk7XG4gICAgICBpZiAoc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIGF1ZGlvLnBsYXkoJ3VpJywgMC40KTtcbiAgICAgICAgc2ltLnJlc2V0TWFyYmxlcygpO1xuICAgICAgfVxuICAgIH0sXG4gICAgb25GaXJlOiAoKSA9PiB7XG4gICAgICBhdWRpby51bmxvY2soKTtcbiAgICAgIGlmIChzaW0uc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgc2ltLmxhdW5jaE1hcmJsZShhaW1EaXJYLCBhaW1EaXJaLCBhaW1Qb3dlcik7XG4gICAgICB9XG4gICAgfSxcbiAgICBvblRvZ2dsZU11dGU6ICgpID0+IHtcbiAgICAgIGF1ZGlvLnVubG9jaygpO1xuICAgICAgY29uc3QgbmV4dCA9ICFhdWRpby5pc011dGVkKCk7XG4gICAgICBhdWRpby5zZXRNdXRlZChuZXh0KTtcbiAgICAgIHNhdmVTZXR0aW5nKCdtdXRlZCcsIG5leHQgPyAnMScgOiAnMCcpO1xuICAgICAgaHVkRGlydHkgPSB0cnVlO1xuICAgIH0sXG4gICAgb25Ub2dnbGVMYW5nOiAoKSA9PiB7XG4gICAgICBhdWRpby51bmxvY2soKTtcbiAgICAgIGF1ZGlvLnBsYXkoJ3VpJywgMC40NSk7XG4gICAgICBjb25zdCBuZXh0OiBMYW5nID0gc2ltLmxhbmcgPT09ICd6aCcgPyAnZW4nIDogJ3poJztcbiAgICAgIHNpbS5sYW5nID0gbmV4dDtcbiAgICAgIHNhdmVTZXR0aW5nKCdsYW5nJywgbmV4dCk7XG4gICAgICBodWREaXJ0eSA9IHRydWU7XG4gICAgfSxcbiAgICBvblNlbGVjdERyYWZ0OiAoaWR4KSA9PiB7XG4gICAgICBhdWRpby51bmxvY2soKTtcbiAgICAgIHNpbS5zZWxlY3REcmFmdENhcmQoaWR4KTtcbiAgICB9LFxuICAgIG9uUm90YXRlOiAoKSA9PiB7XG4gICAgICBhdWRpby51bmxvY2soKTtcbiAgICAgIHNpbS5yb3RhdGVQcmV2aWV3KCk7XG4gICAgfSxcbiAgICBvbkNvbmZpcm1QbGFjZTogKCkgPT4ge1xuICAgICAgYXVkaW8udW5sb2NrKCk7XG4gICAgICBzaW0uY29uZmlybVBsYWNlbWVudCgpO1xuICAgIH0sXG4gICAgb25DYW5jZWxQbGFjZTogKCkgPT4ge1xuICAgICAgYXVkaW8udW5sb2NrKCk7XG4gICAgICBzaW0uY2FuY2VsUGxhY2VtZW50KCk7XG4gICAgfSxcbiAgfSk7XG5cbiAgY29uc3QgdXBkYXRlQWltRnJvbUJvYXJkUHQgPSAocHQ6IHsgeDogbnVtYmVyOyB6OiBudW1iZXIgfSkgPT4ge1xuICAgIC8vIFN1cHBvcnRzIGJvdGggc2xpbmdzaG90IHB1bGwtYmFjayBuZWFyL2JlbG93IGNyYWRsZSBBTkQgZGlyZWN0IHRhcC9kcmFnIGFpbSBvbiBib2FyZCFcbiAgICBjb25zdCBkeCA9IEJPQVJELkxBVU5DSF9YIC0gcHQueDtcbiAgICBjb25zdCBkeiA9IEJPQVJELkxBVU5DSF9aIC0gcHQuejtcbiAgICBpZiAocHQueiA+PSBCT0FSRC5MQVVOQ0hfWiAtIDAuNikge1xuICAgICAgY29uc3QgcHVsbERpc3QgPSBNYXRoLmh5cG90KGR4LCBkeik7XG4gICAgICBhaW1Qb3dlciA9IE1hdGgubWF4KDAuMzUsIE1hdGgubWluKDEuMCwgcHVsbERpc3QgLyAyLjYpKTtcbiAgICAgIGlmIChwdWxsRGlzdCA+IDAuMTIpIHtcbiAgICAgICAgYWltRGlyWCA9IGR4IC8gcHVsbERpc3Q7XG4gICAgICAgIGFpbURpclogPSBNYXRoLm1pbigtMC4yNSwgZHogLyBwdWxsRGlzdCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhaW1EaXJYID0gMDtcbiAgICAgICAgYWltRGlyWiA9IC0xO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCB0eCA9IHB0LnggLSBCT0FSRC5MQVVOQ0hfWDtcbiAgICAgIGNvbnN0IHR6ID0gcHQueiAtIEJPQVJELkxBVU5DSF9aO1xuICAgICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QodHgsIHR6KTtcbiAgICAgIGFpbVBvd2VyID0gTWF0aC5tYXgoMC42MCwgTWF0aC5taW4oMS4wLCBkaXN0IC8gMTAuMCkpO1xuICAgICAgaWYgKGRpc3QgPiAwLjEyKSB7XG4gICAgICAgIGFpbURpclggPSB0eCAvIGRpc3Q7XG4gICAgICAgIGFpbURpclogPSBNYXRoLm1pbigtMC4yNSwgdHogLyBkaXN0KTtcbiAgICAgIH1cbiAgICB9XG4gICAga2V5QWltQW5nbGUgPSBNYXRoLmF0YW4yKGFpbURpclgsIC1haW1EaXJaKTtcbiAgfTtcblxuICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCAoZSkgPT4ge1xuICAgIGF1ZGlvLnVubG9jaygpO1xuICAgIGNvbnN0IHB0ID0gcmVuZGVyZXIuc2NyZWVuVG9Cb2FyZChlLmNsaWVudFgsIGUuY2xpZW50WSk7XG4gICAgaWYgKCFwdCkgcmV0dXJuO1xuXG4gICAgaWYgKHNpbS5zY3JlZW4gPT09ICdwbGFjaW5nJykge1xuICAgICAgY29uc3QgdGlsZSA9IHdvcmxkVG9UaWxlKHB0LngsIHB0LnopO1xuICAgICAgaWYgKHRpbGUpIHtcbiAgICAgICAgc2ltLnNldFByZXZpZXdQbGFjZW1lbnQodGlsZS5jb2wsIHRpbGUucm93KTtcbiAgICAgICAgYXVkaW8ucGxheSgndWknLCAwLjM4KTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICBkcmFnZ2luZ0FpbSA9IHRydWU7XG4gICAgICBjYW52YXMuc2V0UG9pbnRlckNhcHR1cmUoZS5wb2ludGVySWQpO1xuICAgICAgdXBkYXRlQWltRnJvbUJvYXJkUHQocHQpO1xuICAgIH1cbiAgfSk7XG5cbiAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJtb3ZlJywgKGUpID0+IHtcbiAgICBjb25zdCBwdCA9IHJlbmRlcmVyLnNjcmVlblRvQm9hcmQoZS5jbGllbnRYLCBlLmNsaWVudFkpO1xuICAgIGlmICghcHQpIHJldHVybjtcbiAgICBpZiAoZHJhZ2dpbmdBaW0gJiYgc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB1cGRhdGVBaW1Gcm9tQm9hcmRQdChwdCk7XG4gICAgfSBlbHNlIGlmIChcbiAgICAgICFkcmFnZ2luZ0FpbSAmJlxuICAgICAgZS5wb2ludGVyVHlwZSA9PT0gJ21vdXNlJyAmJlxuICAgICAgc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmXG4gICAgICBNYXRoLmFicyhwdC54KSA8PSBCT0FSRC5IQUxGX1cgJiZcbiAgICAgIHB0LnogPj0gQk9BUkQuVE9QX1ogJiZcbiAgICAgIHB0LnogPCBCT0FSRC5MQVVOQ0hfWiAtIDAuOFxuICAgICkge1xuICAgICAgLy8gUmFwaWQgaG92ZXIgYWltaW5nIGZvciBtb3VzZSB1c2Vyc1xuICAgICAgdXBkYXRlQWltRnJvbUJvYXJkUHQocHQpO1xuICAgIH1cbiAgfSk7XG5cbiAgY29uc3QgZmluaXNoQWltID0gKGU6IFBvaW50ZXJFdmVudCkgPT4ge1xuICAgIGlmICghZHJhZ2dpbmdBaW0pIHJldHVybjtcbiAgICBkcmFnZ2luZ0FpbSA9IGZhbHNlO1xuICAgIHRyeSB7XG4gICAgICBjYW52YXMucmVsZWFzZVBvaW50ZXJDYXB0dXJlKGUucG9pbnRlcklkKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgICBpZiAoc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICBzaW0ubGF1bmNoTWFyYmxlKGFpbURpclgsIGFpbURpclosIGFpbVBvd2VyKTtcbiAgICB9XG4gIH07XG4gIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVydXAnLCBmaW5pc2hBaW0pO1xuICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmNhbmNlbCcsIGZpbmlzaEFpbSk7XG5cbiAgLy8gS2V5Ym9hcmQgY29udHJvbHMgKGFpbSBRL0UsIGxhdW5jaCBTcGFjZS9FbnRlci9XL1VwLCByZWNhbGwgUiwgcm90YXRlIGluIHBsYWNpbmcgUilcbiAgY29uc3Qga2V5c0hlbGQgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgIGF1ZGlvLnVubG9jaygpO1xuICAgIGtleXNIZWxkLmFkZChlLmNvZGUpO1xuXG4gICAgaWYgKHNpbS5zY3JlZW4gPT09ICd0aXRsZScgJiYgKGUuY29kZSA9PT0gJ1NwYWNlJyB8fCBlLmNvZGUgPT09ICdFbnRlcicpKSB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBzaW0uc3RhcnROZXdDaGFwdGVyKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChzaW0uc2NyZWVuID09PSAncGxhY2luZycpIHtcbiAgICAgIGlmIChlLmNvZGUgPT09ICdLZXlSJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHNpbS5yb3RhdGVQcmV2aWV3KCk7XG4gICAgICB9IGVsc2UgaWYgKGUuY29kZSA9PT0gJ0VudGVyJyB8fCBlLmNvZGUgPT09ICdTcGFjZScpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBzaW0uY29uZmlybVBsYWNlbWVudCgpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG5cbiAgICBpZiAoZS5jb2RlID09PSAnU3BhY2UnIHx8IGUuY29kZSA9PT0gJ0Fycm93VXAnIHx8IGUuY29kZSA9PT0gJ0tleVcnKSB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBzaW0ubGF1bmNoTWFyYmxlKGFpbURpclgsIGFpbURpclosIGFpbVBvd2VyKTtcbiAgICB9XG4gICAgaWYgKGUuY29kZSA9PT0gJ0tleVInKSB7XG4gICAgICBzaW0ucmVzZXRNYXJibGVzKCk7XG4gICAgfVxuICB9KTtcblxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5dXAnLCAoZSkgPT4ge1xuICAgIGtleXNIZWxkLmRlbGV0ZShlLmNvZGUpO1xuICB9KTtcblxuICAvLyBHYW1lcGFkIHBvbGxpbmcgaGVscGVyIChsZWZ0IHN0aWNrIGFpbSArIGJ1dHRvbiBBIGZpcmUpXG4gIGxldCBncFByZXZMYXVuY2ggPSBmYWxzZTtcbiAgY29uc3QgcG9sbEdhbWVwYWQgPSAoZHQ6IG51bWJlcikgPT4ge1xuICAgIGNvbnN0IHBhZHMgPSBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMgPyBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMoKSA6IFtdO1xuICAgIGNvbnN0IGdwID0gcGFkc1swXTtcbiAgICBpZiAoIWdwIHx8IHNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGNvbnN0IGx4ID0gZ3AuYXhlc1swXSA/PyAwO1xuICAgIGlmIChNYXRoLmFicyhseCkgPiAwLjE4KSB7XG4gICAgICBrZXlBaW1BbmdsZSA9IE1hdGgubWF4KC0wLjk1LCBNYXRoLm1pbigwLjk1LCBrZXlBaW1BbmdsZSArIGx4ICogMS40ICogZHQpKTtcbiAgICAgIGFpbURpclggPSBNYXRoLnNpbihrZXlBaW1BbmdsZSk7XG4gICAgICBhaW1EaXJaID0gLU1hdGguY29zKGtleUFpbUFuZ2xlKTtcbiAgICB9XG4gICAgY29uc3QgbGF1bmNoQnRuID0gQm9vbGVhbihncC5idXR0b25zWzBdPy5wcmVzc2VkKTtcbiAgICBpZiAobGF1bmNoQnRuICYmICFncFByZXZMYXVuY2gpIHtcbiAgICAgIHNpbS5sYXVuY2hNYXJibGUoYWltRGlyWCwgYWltRGlyWiwgYWltUG93ZXIpO1xuICAgIH1cbiAgICBncFByZXZMYXVuY2ggPSBsYXVuY2hCdG47XG4gIH07XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdGluZ1xuICBjb25zdCBidWlsZFN0YXRlID0gKCkgPT4ge1xuICAgIGNvbnN0IGxlYWQgPSBzaW0ubWFyYmxlc1swXTtcbiAgICBjb25zdCBsZWFkUG9zID0gbGVhZFxuICAgICAgPyB7IHg6ICtsZWFkLngudG9GaXhlZCgyKSwgeTogK2xlYWQuaG9wWS50b0ZpeGVkKDIpLCB6OiArbGVhZC56LnRvRml4ZWQoMikgfVxuICAgICAgOiB7IHg6IEJPQVJELkxBVU5DSF9YLCB5OiAwLCB6OiBCT0FSRC5MQVVOQ0hfWiB9O1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHNpbS5zY3JlZW4sXG4gICAgICBzY29yZTogc2ltLnNjb3JlLFxuICAgICAgbGl2ZXM6IHNpbS5saXZlcyxcbiAgICAgIHN0YWdlOiBzaW0uc3RhZ2VJbmRleCArIDEsXG4gICAgICBlbmVtaWVzUmVtYWluaW5nOiBzaW0uZW5lbWllcy5yZWR1Y2UoKGFjYywgZSkgPT4gYWNjICsgKGUuYWxpdmUgPyAxIDogMCksIDApLFxuICAgICAgcGxhY2VkRGV2aWNlczogc2ltLmRldmljZXMubGVuZ3RoLFxuICAgICAgbWFyYmxlSW5DcmFkbGU6IHNpbS5jYW5MYXVuY2goKSxcbiAgICAgIG1hcmJsZVBvczogbGVhZFBvcyxcbiAgICAgIGFjdGl2ZU1hcmJsZXM6IHNpbS5hY3RpdmVNYXJibGVDb3VudCxcbiAgICAgIG1heE1hcmJsZXM6IHNpbS5tYXhNYXJibGVzLFxuICAgICAgYXZhaWxhYmxlTWFyYmxlczogc2ltLmF2YWlsYWJsZU1hcmJsZXMsXG4gICAgICBsYXVuY2hDb29sZG93bjogK3NpbS5sYXVuY2hDb29sZG93bi50b0ZpeGVkKDMpLFxuICAgICAgbWFyYmxlczogc2ltLm1hcmJsZXMubWFwKChtKSA9PiAoe1xuICAgICAgICBpZDogbS5pZCxcbiAgICAgICAgeDogK20ueC50b0ZpeGVkKDIpLFxuICAgICAgICB5OiArbS5ob3BZLnRvRml4ZWQoMiksXG4gICAgICAgIHo6ICttLnoudG9GaXhlZCgyKSxcbiAgICAgICAgdng6ICttLnZ4LnRvRml4ZWQoMiksXG4gICAgICAgIHZ6OiArbS52ei50b0ZpeGVkKDIpLFxuICAgICAgICBhZ2U6ICttLmFnZS50b0ZpeGVkKDIpLFxuICAgICAgfSkpLFxuICAgICAgbGFuZzogc2ltLmxhbmcsXG4gICAgICBtdXRlZDogYXVkaW8uaXNNdXRlZCgpLFxuICAgICAgZHJhZnRDaG9pY2VzOiBbLi4uc2ltLmRyYWZ0Q2hvaWNlc10sXG4gICAgICBwbGF5ZXI6IGxlYWRQb3MsXG4gICAgfTtcbiAgfTtcblxuICBjb25zdCBoYW5kbGU6IEdhbWVIYW5kbGUgPSB7XG4gICAgc3RhdGU6IGJ1aWxkU3RhdGUoKSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDYwKSk7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgc2ltLnN0ZXAoMSAvIDYwKTtcbiAgICAgIH1cbiAgICAgIGhhbmRsZS5zdGF0ZSA9IGJ1aWxkU3RhdGUoKTtcbiAgICAgIHVpLnN5bmMoc2ltLCBhdWRpby5pc011dGVkKCkpO1xuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBzaW0ucGF1c2VkID0gdHJ1ZTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5wYXVzZWQgPSBmYWxzZTtcbiAgICB9LFxuICAgIHN0YXJ0R2FtZSgpIHtcbiAgICAgIHNpbS5zdGFydE5ld0NoYXB0ZXIoKTtcbiAgICAgIGhhbmRsZS5zdGF0ZSA9IGJ1aWxkU3RhdGUoKTtcbiAgICAgIHVpLnN5bmMoc2ltLCBhdWRpby5pc011dGVkKCkpO1xuICAgIH0sXG4gICAgbGF1bmNoKGFuZ2xlUmFkOiBudW1iZXIsIHBvd2VyMDE6IG51bWJlcikge1xuICAgICAgY29uc3Qgb2sgPSBzaW0ubGF1bmNoTWFyYmxlKE1hdGguc2luKGFuZ2xlUmFkKSwgLU1hdGguY29zKGFuZ2xlUmFkKSwgcG93ZXIwMSk7XG4gICAgICBoYW5kbGUuc3RhdGUgPSBidWlsZFN0YXRlKCk7XG4gICAgICB1aS5zeW5jKHNpbSwgYXVkaW8uaXNNdXRlZCgpKTtcbiAgICAgIHJldHVybiBvaztcbiAgICB9LFxuICAgIHNlbGVjdERyYWZ0KGluZGV4OiBudW1iZXIpIHtcbiAgICAgIHNpbS5zZWxlY3REcmFmdENhcmQoaW5kZXgpO1xuICAgICAgaGFuZGxlLnN0YXRlID0gYnVpbGRTdGF0ZSgpO1xuICAgICAgdWkuc3luYyhzaW0sIGF1ZGlvLmlzTXV0ZWQoKSk7XG4gICAgfSxcbiAgICBwcmV2aWV3UGxhY2UoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyLCByb3RhdGlvbj86IG51bWJlcikge1xuICAgICAgY29uc3Qgb2sgPSBzaW0uc2V0UHJldmlld1BsYWNlbWVudChjb2wsIHJvdywgcm90YXRpb24pO1xuICAgICAgaGFuZGxlLnN0YXRlID0gYnVpbGRTdGF0ZSgpO1xuICAgICAgdWkuc3luYyhzaW0sIGF1ZGlvLmlzTXV0ZWQoKSk7XG4gICAgICByZXR1cm4gb2s7XG4gICAgfSxcbiAgICBjb25maXJtUGxhY2UoKSB7XG4gICAgICBjb25zdCBvayA9IHNpbS5jb25maXJtUGxhY2VtZW50KCk7XG4gICAgICBoYW5kbGUuc3RhdGUgPSBidWlsZFN0YXRlKCk7XG4gICAgICB1aS5zeW5jKHNpbSwgYXVkaW8uaXNNdXRlZCgpKTtcbiAgICAgIHJldHVybiBvaztcbiAgICB9LFxuICAgIHJlc3RhcnQoKSB7XG4gICAgICBzaW0uc3RhcnROZXdDaGFwdGVyKCk7XG4gICAgICBoYW5kbGUuc3RhdGUgPSBidWlsZFN0YXRlKCk7XG4gICAgICB1aS5zeW5jKHNpbSwgYXVkaW8uaXNNdXRlZCgpKTtcbiAgICB9LFxuICAgIHNldExhbmcobGFuZzogTGFuZykge1xuICAgICAgc2ltLmxhbmcgPSBsYW5nO1xuICAgICAgaGFuZGxlLnN0YXRlID0gYnVpbGRTdGF0ZSgpO1xuICAgICAgdWkuc3luYyhzaW0sIGF1ZGlvLmlzTXV0ZWQoKSk7XG4gICAgfSxcbiAgICBnZXRFbmVtaWVzKCkge1xuICAgICAgcmV0dXJuIHNpbS5lbmVtaWVzXG4gICAgICAgIC5maWx0ZXIoKGUpID0+IGUuYWxpdmUpXG4gICAgICAgIC5tYXAoKGUpID0+ICh7IGlkOiBlLmlkLCBraW5kOiBlLmtpbmQsIHg6ICtlLngudG9GaXhlZCgyKSwgejogK2Uuei50b0ZpeGVkKDIpLCBocDogZS5ocCwgYXJtb3I6IGUuYXJtb3IgfSkpO1xuICAgIH0sXG4gICAgZ2V0RGV2aWNlcygpIHtcbiAgICAgIHJldHVybiBzaW0uZGV2aWNlcy5tYXAoKGQpID0+ICh7IC4uLmQgfSkpO1xuICAgIH0sXG4gIH07XG4gIHdpbmRvdy5nYW1lID0gaGFuZGxlO1xuXG4gIC8vIE1haW4gVEhSRUUuVGltZXIgbG9vcCB3aXRoIGZpeGVkIDEvNjBzIGFjY3VtdWxhdG9yXG4gIGNvbnN0IHRpbWVyID0gbmV3IFRIUkVFLlRpbWVyKCk7XG4gIGxldCBhY2N1bSA9IDA7XG4gIGNvbnN0IEZJWEVEX0RUID0gMSAvIDYwO1xuXG4gIHVpLnN5bmMoc2ltLCBhdWRpby5pc011dGVkKCkpO1xuXG4gIGNvbnN0IGFuaW1hdGUgPSAobm93OiBudW1iZXIpID0+IHtcbiAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoYW5pbWF0ZSk7XG4gICAgdGltZXIudXBkYXRlKG5vdyk7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjA1LCB0aW1lci5nZXREZWx0YSgpKTtcblxuICAgIGlmIChzaW0uc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIGRyYWdnaW5nQWltID0gZmFsc2U7XG4gICAgfVxuXG4gICAgLy8gS2V5Ym9hcmQgYWltIGFkanVzdG1lbnRcbiAgICBpZiAoc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICBsZXQgY2hhbmdlZCA9IGZhbHNlO1xuICAgICAgaWYgKGtleXNIZWxkLmhhcygnS2V5UScpKSB7XG4gICAgICAgIGtleUFpbUFuZ2xlID0gTWF0aC5tYXgoLTAuOTUsIGtleUFpbUFuZ2xlIC0gMS41ICogZHQpO1xuICAgICAgICBjaGFuZ2VkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICAgIGlmIChrZXlzSGVsZC5oYXMoJ0tleUUnKSkge1xuICAgICAgICBrZXlBaW1BbmdsZSA9IE1hdGgubWluKDAuOTUsIGtleUFpbUFuZ2xlICsgMS41ICogZHQpO1xuICAgICAgICBjaGFuZ2VkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICAgIGlmIChjaGFuZ2VkKSB7XG4gICAgICAgIGFpbURpclggPSBNYXRoLnNpbihrZXlBaW1BbmdsZSk7XG4gICAgICAgIGFpbURpclogPSAtTWF0aC5jb3Moa2V5QWltQW5nbGUpO1xuICAgICAgfVxuICAgIH1cbiAgICBwb2xsR2FtZXBhZChkdCk7XG5cbiAgICBhY2N1bSArPSBkdDtcbiAgICBsZXQgc3RlcHBlZCA9IGZhbHNlO1xuICAgIHdoaWxlIChhY2N1bSA+PSBGSVhFRF9EVCkge1xuICAgICAgc2ltLnN0ZXAoRklYRURfRFQpO1xuICAgICAgYWNjdW0gLT0gRklYRURfRFQ7XG4gICAgICBzdGVwcGVkID0gdHJ1ZTtcbiAgICB9XG5cbiAgICBpZiAoc3RlcHBlZCB8fCBodWREaXJ0eSkge1xuICAgICAgaGFuZGxlLnN0YXRlID0gYnVpbGRTdGF0ZSgpO1xuICAgICAgaWYgKGh1ZERpcnR5IHx8IHNpbS5zdGFnZUJhbm5lclRpbWVyID4gMCkge1xuICAgICAgICB1aS5zeW5jKHNpbSwgYXVkaW8uaXNNdXRlZCgpKTtcbiAgICAgICAgaHVkRGlydHkgPSBmYWxzZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDb21wdXRlIGxpdmUgYWltIHRyYWplY3RvcnkgcHJldmlldyB3aGVuIHBsYXlpbmcgJiBzbG90cyBhdmFpbGFibGUgKG9yIGFpbWluZylcbiAgICBsZXQgYWltUHRzOiBBcnJheTx7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfT4gPSBbXTtcbiAgICBpZiAoc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIChzaW0uYXZhaWxhYmxlTWFyYmxlcyA+IDAgfHwgZHJhZ2dpbmdBaW0pKSB7XG4gICAgICBhaW1QdHMgPSBzaW0uY29tcHV0ZUFpbVRyYWplY3RvcnkoYWltRGlyWCwgYWltRGlyWiwgYWltUG93ZXIpO1xuICAgIH1cblxuICAgIHJlbmRlcmVyLnN5bmNBbmRSZW5kZXIoc2ltLCBkdCwgYWltUHRzKTtcbiAgfTtcbiAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKGFuaW1hdGUpO1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgImNvbnN0IFNGWF9MSVNUID0gW1xuICAnbGF1bmNoJyxcbiAgJ3dhbGwnLFxuICAnYnVtcGVyJyxcbiAgJ2hpdCcsXG4gICdraWxsJyxcbiAgJ3NoaWVsZCcsXG4gICd3aW5kJyxcbiAgJ2xhdmEnLFxuICAncmFtcCcsXG4gICdwb3J0YWwnLFxuICAnZ2F0ZV9oaXQnLFxuICAnc3RhZ2VfY2xlYXInLFxuICAndWknLFxuXSBhcyBjb25zdDtcblxuZXhwb3J0IHR5cGUgU2Z4TmFtZSA9ICh0eXBlb2YgU0ZYX0xJU1QpW251bWJlcl07XG5cbmV4cG9ydCBjbGFzcyBBdWRpb1N5c3RlbSB7XG4gIHByaXZhdGUgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBidWZmZXJzID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBwcml2YXRlIGJnbUVsOiBIVE1MQXVkaW9FbGVtZW50IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgdW5sb2NrZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBtdXRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGxhc3RQbGF5ZWQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuYmdtRWwgPSBuZXcgQXVkaW8oJ2Fzc2V0cy9hdWRpby9iZ21fbWlzdHZhbGUubXAzJyk7XG4gICAgdGhpcy5iZ21FbC5sb29wID0gdHJ1ZTtcbiAgICB0aGlzLmJnbUVsLnZvbHVtZSA9IDAuMjg7XG4gICAgdGhpcy5iZ21FbC5wcmVsb2FkID0gJ2F1dG8nO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubXV0ZWQ7XG4gIH1cblxuICBwdWJsaWMgc2V0TXV0ZWQobTogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMubXV0ZWQgPSBtO1xuICAgIGlmICh0aGlzLmJnbUVsKSB7XG4gICAgICB0aGlzLmJnbUVsLm11dGVkID0gbTtcbiAgICAgIGlmICghbSAmJiB0aGlzLnVubG9ja2VkICYmIHRoaXMuYmdtRWwucGF1c2VkKSB7XG4gICAgICAgIHRoaXMuYmdtRWwucGxheSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnVubG9ja2VkKSByZXR1cm47XG4gICAgdGhpcy51bmxvY2tlZCA9IHRydWU7XG5cbiAgICB0cnkge1xuICAgICAgY29uc3QgQUMgPSB3aW5kb3cuQXVkaW9Db250ZXh0IHx8ICh3aW5kb3cgYXMgdW5rbm93biBhcyB7IHdlYmtpdEF1ZGlvQ29udGV4dDogdHlwZW9mIEF1ZGlvQ29udGV4dCB9KS53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICBpZiAoQUMgJiYgIXRoaXMuY3R4KSB7XG4gICAgICAgIHRoaXMuY3R4ID0gbmV3IEFDKCk7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5jdHggJiYgdGhpcy5jdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHRoaXMuY3R4LnJlc3VtZSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICAgIH1cbiAgICAgIHZvaWQgdGhpcy5wcmVsb2FkQWxsKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBoZWFkbGVzcyBicm93c2VyIHdpdGhvdXQgYXVkaW8gZGV2aWNlXG4gICAgfVxuXG4gICAgaWYgKHRoaXMuYmdtRWwgJiYgIXRoaXMubXV0ZWQpIHtcbiAgICAgIHRoaXMuYmdtRWwucGxheSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGFzeW5jIHByZWxvYWRBbGwoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKCF0aGlzLmN0eCkgcmV0dXJuO1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgU0ZYX0xJU1QubWFwKGFzeW5jIChuYW1lKSA9PiB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgcmVzcCA9IGF3YWl0IGZldGNoKGBhc3NldHMvYXVkaW8vc2Z4XyR7bmFtZX0ud2F2YCk7XG4gICAgICAgICAgaWYgKCFyZXNwLm9rKSByZXR1cm47XG4gICAgICAgICAgY29uc3QgYXJyID0gYXdhaXQgcmVzcC5hcnJheUJ1ZmZlcigpO1xuICAgICAgICAgIGlmICghdGhpcy5jdHgpIHJldHVybjtcbiAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCB0aGlzLmN0eC5kZWNvZGVBdWRpb0RhdGEoYXJyKTtcbiAgICAgICAgICB0aGlzLmJ1ZmZlcnMuc2V0KG5hbWUsIGJ1Zik7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZSBkZWNvZGUgaXNzdWVzXG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgKTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5KG5hbWU6IFNmeE5hbWUsIHZvbHVtZSA9IDAuNTUsIHBpdGNoSml0dGVyID0gMC4wNik6IHZvaWQge1xuICAgIGlmICh0aGlzLm11dGVkIHx8ICF0aGlzLmN0eCB8fCAhdGhpcy51bmxvY2tlZCkgcmV0dXJuO1xuICAgIGNvbnN0IG5vdyA9IHBlcmZvcm1hbmNlLm5vdygpO1xuICAgIGNvbnN0IHByZXYgPSB0aGlzLmxhc3RQbGF5ZWQuZ2V0KG5hbWUpID8/IDA7XG4gICAgaWYgKG5vdyAtIHByZXYgPCA0NSkgcmV0dXJuOyAvLyBwcmV2ZW50IG1hY2hpbmUtZ3VubmluZyBvbiByYXBpZCBjb250YWN0c1xuICAgIHRoaXMubGFzdFBsYXllZC5zZXQobmFtZSwgbm93KTtcblxuICAgIGNvbnN0IGJ1ZiA9IHRoaXMuYnVmZmVycy5nZXQobmFtZSk7XG4gICAgaWYgKCFidWYpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3Qgc3JjID0gdGhpcy5jdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBzcmMuYnVmZmVyID0gYnVmO1xuICAgICAgc3JjLnBsYXliYWNrUmF0ZS52YWx1ZSA9IDEgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIHBpdGNoSml0dGVyO1xuICAgICAgY29uc3QgZ2FpbiA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHZvbHVtZTtcbiAgICAgIHNyYy5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KHRoaXMuY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHNyYy5zdGFydCgwKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IENoYXB0ZXJEZWYsIERldmljZUtpbmQgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IENIQVBURVJTOiBDaGFwdGVyRGVmW10gPSBbXG4gIHtcbiAgICBpZDogJ21pc3R2YWxlX291dHBvc3QnLFxuICAgIG5hbWVaaDogJ1x1OTcyN1x1OEMzN1x1NTI0RFx1NTRFOCcsXG4gICAgbmFtZUVuOiAnTWlzdHZhbGUgT3V0cG9zdCcsXG4gICAgc3RhZ2VzOiBbXG4gICAgICAvLyBTdGFnZSAxOiBUd28gdG95IHNwZWFybWVuIHdpdGggYW4gZWFzeSBkaXJlY3QgaGl0XG4gICAgICB7XG4gICAgICAgIGluZGV4OiAwLFxuICAgICAgICBuYW1lWmg6ICdcdTRFMDBcdTMwRkJcdTUyNERcdTU0RThcdThBNjZcdTkyRDInLFxuICAgICAgICBuYW1lRW46ICcxIFx1MDBCNyBGaXJzdCBWb2xsZXknLFxuICAgICAgICBjdWVaaDogJ1x1Nzc4NFx1NkU5Nlx1NTE2OVx1NTQwRFx1OTY3Nlx1NTcxRlx1OTU3N1x1NzdEQlx1NTE3NVx1RkYwMScsXG4gICAgICAgIGN1ZUVuOiAnTGluZSB1cCBhbiBlYXN5IGRpcmVjdCBoaXQhJyxcbiAgICAgICAgc3Bhd25zOiBbXG4gICAgICAgICAgeyBraW5kOiAnc3BlYXJtYW4nLCBjb2w6IDEsIHpPZmZzZXQ6IC00LjIgfSxcbiAgICAgICAgICB7IGtpbmQ6ICdzcGVhcm1hbicsIGNvbDogMywgek9mZnNldDogLTQuMiB9LFxuICAgICAgICBdLFxuICAgICAgfSxcbiAgICAgIC8vIFN0YWdlIDI6IEZhc3QgbW9zcyBzbGltZXMgYW5kIGZpcnN0IHBsYWNlZCBkZXZpY2VcbiAgICAgIHtcbiAgICAgICAgaW5kZXg6IDEsXG4gICAgICAgIG5hbWVaaDogJ1x1NEU4Q1x1MzBGQlx1ODJENFx1ODYxQVx1NTNGMlx1ODQwQVx1NTlDNicsXG4gICAgICAgIG5hbWVFbjogJzIgXHUwMEI3IE1vc3MgU2xpbWVzJyxcbiAgICAgICAgY3VlWmg6ICdcdTU1ODRcdTc1MjhcdTRGNjBcdTc2ODRcdTk5OTZcdTVFQTdcdTZBNUZcdTk1RENcdTVGNDhcdTY0Q0FcdTc1QkVcdTg4NENcdTUzRjJcdTg0MEFcdTU5QzYnLFxuICAgICAgICBjdWVFbjogJ0Jhbmsgb2ZmIHlvdXIgbmV3IGNvbnRyYXB0aW9uIScsXG4gICAgICAgIHNwYXduczogW1xuICAgICAgICAgIHsga2luZDogJ3NsaW1lJywgY29sOiAwLCB6T2Zmc2V0OiAtNi4yIH0sXG4gICAgICAgICAgeyBraW5kOiAnc2xpbWUnLCBjb2w6IDIsIHpPZmZzZXQ6IC01LjIgfSxcbiAgICAgICAgICB7IGtpbmQ6ICdzbGltZScsIGNvbDogNCwgek9mZnNldDogLTYuMiB9LFxuICAgICAgICBdLFxuICAgICAgfSxcbiAgICAgIC8vIFN0YWdlIDM6IFNoaWVsZCBzb2xkaWVycyB3ZWFrIGZyb20gc2lkZXMgLyBzcHJpbmcgcmFtcFxuICAgICAge1xuICAgICAgICBpbmRleDogMixcbiAgICAgICAgbmFtZVpoOiAnXHU0RTA5XHUzMEZCXHU5Mjg1XHU3NkZFXHU2QjY1XHU1MTc1JyxcbiAgICAgICAgbmFtZUVuOiAnMyBcdTAwQjcgU2hpZWxkIFdhbGwnLFxuICAgICAgICBjdWVaaDogJ1x1NkI2M1x1OTc2Mlx1ODIwOVx1NzZGRVx1NjgzQ1x1NjRDQlx1RkYwMVx1N0U1RVx1NTA3NFx1NjRDQVx1NjIxNlx1NEVFNVx1OERGM1x1NTNGMFx1OThEQlx1OEQ4QScsXG4gICAgICAgIGN1ZUVuOiAnRnJvbnQgc2hpZWxkcyBibG9jayBcdTIwMTQgZmxhbmsgb3IgdmF1bHQgb3ZlciEnLFxuICAgICAgICBzcGF3bnM6IFtcbiAgICAgICAgICB7IGtpbmQ6ICdzaGllbGQnLCBjb2w6IDEsIHpPZmZzZXQ6IC01LjQgfSxcbiAgICAgICAgICB7IGtpbmQ6ICdzaGllbGQnLCBjb2w6IDMsIHpPZmZzZXQ6IC01LjQgfSxcbiAgICAgICAgICB7IGtpbmQ6ICdzcGVhcm1hbicsIGNvbDogMiwgek9mZnNldDogLTcuNCB9LFxuICAgICAgICBdLFxuICAgICAgfSxcbiAgICAgIC8vIFN0YWdlIDQ6IFNwbGl0IHNsaW1lc1xuICAgICAge1xuICAgICAgICBpbmRleDogMyxcbiAgICAgICAgbmFtZVpoOiAnXHU1NkRCXHUzMEZCXHU1MjA2XHU4OEMyXHU1M0YyXHU4NDBBXHU1OUM2JyxcbiAgICAgICAgbmFtZUVuOiAnNCBcdTAwQjcgU3BsaXQgU2xpbWVzJyxcbiAgICAgICAgY3VlWmg6ICdcdTY0Q0FcdTc4MzRcdTU5MjdcdTUzRjJcdTg0MEFcdTU5QzZcdTY3MDNcdTUyMDZcdTg4QzJcdTYyMTBcdTUxNjlcdTk2QkJcdTVDMEZcdTUzRjJcdTg0MEFcdTU5QzYnLFxuICAgICAgICBjdWVFbjogJ0JpZyBzbGltZXMgc3BsaXQgaW50byB0d28gbmltYmxlIG1pbmlzIScsXG4gICAgICAgIHNwYXduczogW1xuICAgICAgICAgIHsga2luZDogJ3NwbGl0X3NsaW1lJywgY29sOiAxLCB6T2Zmc2V0OiAtNS44IH0sXG4gICAgICAgICAgeyBraW5kOiAnc3BsaXRfc2xpbWUnLCBjb2w6IDMsIHpPZmZzZXQ6IC01LjggfSxcbiAgICAgICAgICB7IGtpbmQ6ICdzbGltZScsIGNvbDogMiwgek9mZnNldDogLTcuNSB9LFxuICAgICAgICBdLFxuICAgICAgfSxcbiAgICAgIC8vIFN0YWdlIDU6IE1hcmNoaW5nIHBhaXIgYWNyb3NzIHR3byBsYW5lc1xuICAgICAge1xuICAgICAgICBpbmRleDogNCxcbiAgICAgICAgbmFtZVpoOiAnXHU0RTk0XHUzMEZCXHU5NkQ5XHU4REVGXHU0RTI2XHU5MDMyJyxcbiAgICAgICAgbmFtZUVuOiAnNSBcdTAwQjcgVHdpbiBGbGFua3MnLFxuICAgICAgICBjdWVaaDogJ1x1NURFNlx1NTNGM1x1OTZEOVx1OERFRlx1NTkzRVx1NjRDQVx1RkYwQ1x1NTIyOVx1NzUyOFx1NjI5OFx1NUMwNFx1NkUwNVx1NTgzNCcsXG4gICAgICAgIGN1ZUVuOiAnVHdpbiBsYW5lcyBhZHZhbmNpbmcgXHUyMDE0IHJpY29jaGV0IGFjcm9zcyEnLFxuICAgICAgICBzcGF3bnM6IFtcbiAgICAgICAgICB7IGtpbmQ6ICdzaGllbGQnLCBjb2w6IDAsIHpPZmZzZXQ6IC01LjUgfSxcbiAgICAgICAgICB7IGtpbmQ6ICdzcGVhcm1hbicsIGNvbDogMCwgek9mZnNldDogLTcuMyB9LFxuICAgICAgICAgIHsga2luZDogJ3NoaWVsZCcsIGNvbDogNCwgek9mZnNldDogLTUuNSB9LFxuICAgICAgICAgIHsga2luZDogJ3NwZWFybWFuJywgY29sOiA0LCB6T2Zmc2V0OiAtNy4zIH0sXG4gICAgICAgIF0sXG4gICAgICB9LFxuICAgICAgLy8gU3RhZ2UgNjogUm9sbGluZyByb2NrIGdvbGVtcyArIGhhemFyZCBsYW5lXG4gICAgICB7XG4gICAgICAgIGluZGV4OiA1LFxuICAgICAgICBuYW1lWmg6ICdcdTUxNkRcdTMwRkJcdTZFRkVcdTVDQTlcdTlCNTRcdTUwQ0YnLFxuICAgICAgICBuYW1lRW46ICc2IFx1MDBCNyBSb2NrIEdvbGVtcycsXG4gICAgICAgIGN1ZVpoOiAnXHU5MUNEXHU3NTMyXHU1Q0E5XHU1MENGXHU3REU5XHU2QjY1XHU5MDNDXHU4RkQxXHVGRjBDXHU1QzBFXHU1NDExXHU3MTk0XHU1Q0E5XHU2OUZEXHU2MjE2XHU5MDIzXHU3NEIwXHU1RjQ4XHU2NENBJyxcbiAgICAgICAgY3VlRW46ICdIZWF2eSBnb2xlbXMgcm9sbGluZyBpbiBcdTIwMTQgd2F0Y2ggdGhlIGhhemFyZCBsYW5lIScsXG4gICAgICAgIHNwYXduczogW1xuICAgICAgICAgIHsga2luZDogJ2dvbGVtJywgY29sOiAxLCB6T2Zmc2V0OiAtNi4yIH0sXG4gICAgICAgICAgeyBraW5kOiAnZ29sZW0nLCBjb2w6IDMsIHpPZmZzZXQ6IC02LjggfSxcbiAgICAgICAgICB7IGtpbmQ6ICdzbGltZScsIGNvbDogMiwgek9mZnNldDogLTcuOCB9LFxuICAgICAgICBdLFxuICAgICAgfSxcbiAgICAgIC8vIFN0YWdlIDc6IE1peGVkIGZvcm1hdGlvbiBhbmQgZmxhbmtcbiAgICAgIHtcbiAgICAgICAgaW5kZXg6IDYsXG4gICAgICAgIG5hbWVaaDogJ1x1NEUwM1x1MzBGQlx1NTI0RFx1NTRFOFx1NTQwOFx1NTcwRCcsXG4gICAgICAgIG5hbWVFbjogJzcgXHUwMEI3IE1peGVkIEFzc2F1bHQnLFxuICAgICAgICBjdWVaaDogJ1x1NzZGRVx1NTE3NVx1OEI3N1x1OTY2M1x1MzAwMVx1NTIwNlx1ODhDMlx1NjAyQVx1N0U1RVx1N0ZGQycsXG4gICAgICAgIGN1ZUVuOiAnU2hpZWxkIHZhbmd1YXJkIHdpdGggZmxhbmtpbmcgc2xpbWVzIScsXG4gICAgICAgIHNwYXduczogW1xuICAgICAgICAgIHsga2luZDogJ3NoaWVsZCcsIGNvbDogMiwgek9mZnNldDogLTUuNCB9LFxuICAgICAgICAgIHsga2luZDogJ3NwZWFybWFuJywgY29sOiAxLCB6T2Zmc2V0OiAtNi42IH0sXG4gICAgICAgICAgeyBraW5kOiAnc3BlYXJtYW4nLCBjb2w6IDMsIHpPZmZzZXQ6IC02LjYgfSxcbiAgICAgICAgICB7IGtpbmQ6ICdzcGxpdF9zbGltZScsIGNvbDogMCwgek9mZnNldDogLTcuOCB9LFxuICAgICAgICAgIHsga2luZDogJ3NsaW1lJywgY29sOiA0LCB6T2Zmc2V0OiAtNy42IH0sXG4gICAgICAgIF0sXG4gICAgICB9LFxuICAgICAgLy8gU3RhZ2UgODogQ2xheSBGb3J0cmVzcyBDYXB0YWluIGJvc3NcbiAgICAgIHtcbiAgICAgICAgaW5kZXg6IDcsXG4gICAgICAgIG5hbWVaaDogJ1x1NTE2Qlx1MzBGQlx1OTY3Nlx1NTgyMVx1OTY4QVx1OTU3NycsXG4gICAgICAgIG5hbWVFbjogJzggXHUwMEI3IENsYXkgRm9ydHJlc3MgQ2FwdGFpbicsXG4gICAgICAgIGN1ZVpoOiAnXHU1MTQ4XHU2NENBXHU3ODhFXHU0RTA5XHU1QzY0XHU4Qjc3XHU3NTMyXHVGRjBDXHU1MThEXHU3Nzg0XHU2RTk2XHU3NjdDXHU1MTQ5XHU2ODM4XHU1RkMzXHVGRjAxJyxcbiAgICAgICAgY3VlRW46ICdTaGF0dGVyIDMgYXJtb3IgcGxhdGVzIHRvIGV4cG9zZSB0aGUgZ2xvd2luZyBjb3JlIScsXG4gICAgICAgIHNwYXduczogW1xuICAgICAgICAgIHsga2luZDogJ2Jvc3MnLCBjb2w6IDIsIHpPZmZzZXQ6IC02LjQgfSxcbiAgICAgICAgICB7IGtpbmQ6ICdzcGVhcm1hbicsIGNvbDogMCwgek9mZnNldDogLTcuNiB9LFxuICAgICAgICAgIHsga2luZDogJ3NwZWFybWFuJywgY29sOiA0LCB6T2Zmc2V0OiAtNy42IH0sXG4gICAgICAgIF0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5dO1xuXG4vKipcbiAqIEN1cmF0ZWQgYmFsYW5jZWQgMy1jYXJkIGRyYWZ0cyBhY3Jvc3MgdGhlIDcgYmV0d2Vlbi1zdGFnZSBicmVha3Mgc28gYWxsIDZcbiAqIHVuaXF1ZSBjb250cmFwdGlvbnMgYXJlIGd1YXJhbnRlZWQgdG8gYmUgb2ZmZXJlZCBhY3Jvc3MgYSBNaXN0dmFsZSBydW4uXG4gKi9cbmNvbnN0IERSQUZUX1RBQkxFOiBEZXZpY2VLaW5kW11bXSA9IFtcbiAgWydidW1wZXInLCAncGFkZGxlJywgJ3dpbmQnXSwgICAgICAvLyBBZnRlciBTdGFnZSAxXG4gIFsncmFtcCcsICdidW1wZXInLCAncG9ydGFsJ10sICAgICAgLy8gQWZ0ZXIgU3RhZ2UgMiAocmFtcCByZWFkeSByaWdodCBiZWZvcmUgU3RhZ2UgMyBzaGllbGRzISlcbiAgWyd3aW5kJywgJ2xhdmEnLCAncGFkZGxlJ10sICAgICAgICAvLyBBZnRlciBTdGFnZSAzXG4gIFsncG9ydGFsJywgJ2J1bXBlcicsICdyYW1wJ10sICAgICAgLy8gQWZ0ZXIgU3RhZ2UgNFxuICBbJ2xhdmEnLCAnd2luZCcsICdidW1wZXInXSwgICAgICAgIC8vIEFmdGVyIFN0YWdlIDUgKGxhdmEgcmVhZHkgZm9yIFN0YWdlIDYgZ29sZW1zISlcbiAgWydwYWRkbGUnLCAncG9ydGFsJywgJ3JhbXAnXSwgICAgICAvLyBBZnRlciBTdGFnZSA2XG4gIFsnYnVtcGVyJywgJ2xhdmEnLCAncG9ydGFsJ10sICAgICAgLy8gQWZ0ZXIgU3RhZ2UgNyAocHJlcCBmb3IgQm9zcyEpXG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gZ2V0RHJhZnRDaG9pY2VzRm9yQnJlYWsoc3RhZ2VDbGVhcmVkSW5kZXg6IG51bWJlcik6IERldmljZUtpbmRbXSB7XG4gIGNvbnN0IHJvdyA9IERSQUZUX1RBQkxFW3N0YWdlQ2xlYXJlZEluZGV4ICUgRFJBRlRfVEFCTEUubGVuZ3RoXTtcbiAgcmV0dXJuIFsuLi5yb3ddO1xufVxuIiwgImV4cG9ydCB0eXBlIExhbmcgPSAnemgnIHwgJ2VuJztcblxuZXhwb3J0IHR5cGUgR2FtZVNjcmVlbiA9XG4gIHwgJ3RpdGxlJ1xuICB8ICdwbGF5aW5nJ1xuICB8ICdkcmFmdCdcbiAgfCAncGxhY2luZydcbiAgfCAndmljdG9yeSdcbiAgfCAnZ2FtZW92ZXInO1xuXG5leHBvcnQgdHlwZSBFbmVteUtpbmQgPVxuICB8ICdzcGVhcm1hbidcbiAgfCAnc2xpbWUnXG4gIHwgJ21pbmlfc2xpbWUnXG4gIHwgJ3NoaWVsZCdcbiAgfCAnc3BsaXRfc2xpbWUnXG4gIHwgJ2dvbGVtJ1xuICB8ICdib3NzJztcblxuZXhwb3J0IHR5cGUgRGV2aWNlS2luZCA9XG4gIHwgJ2J1bXBlcidcbiAgfCAncGFkZGxlJ1xuICB8ICd3aW5kJ1xuICB8ICdsYXZhJ1xuICB8ICdyYW1wJ1xuICB8ICdwb3J0YWwnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFZlYzIge1xuICB4OiBudW1iZXI7XG4gIHo6IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBNYXJibGVTdGF0ZSB7XG4gIGlkOiBudW1iZXI7XG4gIHg6IG51bWJlcjtcbiAgejogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xuICB2ejogbnVtYmVyO1xuICBob3BZOiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIHJhZGl1czogbnVtYmVyO1xuICBoaXRGbGFzaDogbnVtYmVyO1xuICBzcGluQW5nbGU6IG51bWJlcjtcbiAgYWdlOiBudW1iZXI7XG4gIHRpbWVTaW5jZUVuZW15SGl0OiBudW1iZXI7XG4gIHN0dWNrVGltZXI6IG51bWJlcjtcbiAgYW5jaG9yWDogbnVtYmVyO1xuICBhbmNob3JaOiBudW1iZXI7XG4gIGxhc3REZXZpY2VJZDogbnVtYmVyIHwgbnVsbDtcbiAgc2FtZURldmljZUNvdW50OiBudW1iZXI7XG4gIHRvcFdhbGxWZXJ0aWNhbEhpdHM6IG51bWJlcjtcbiAgaW5zaWRlRGV2aWNlSWRzOiBTZXQ8bnVtYmVyPjtcbiAgZGV2aWNlQ29vbGRvd25zOiBNYXA8bnVtYmVyLCBudW1iZXI+O1xuICBlbmVteUNvb2xkb3duczogTWFwPG51bWJlciwgbnVtYmVyPjtcbiAgdHJhaWw6IEFycmF5PHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9Pjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBFbmVteVN0YXRlIHtcbiAgaWQ6IG51bWJlcjtcbiAga2luZDogRW5lbXlLaW5kO1xuICB4OiBudW1iZXI7XG4gIHo6IG51bWJlcjtcbiAgbGFuZUNvbDogbnVtYmVyO1xuICBocDogbnVtYmVyO1xuICBtYXhIcDogbnVtYmVyO1xuICBhcm1vcjogbnVtYmVyO1xuICBtYXhBcm1vcjogbnVtYmVyO1xuICBzcGVlZDogbnVtYmVyO1xuICByYWRpdXM6IG51bWJlcjtcbiAgaGl0Rmxhc2g6IG51bWJlcjtcbiAgc2hpZWxkRmxhc2g6IG51bWJlcjtcbiAgYnVyblRpbWVyOiBudW1iZXI7XG4gIGFuaW1QaGFzZTogbnVtYmVyO1xuICB0ZWxlZ3JhcGhUaW1lcjogbnVtYmVyO1xuICBzdXJnZVRpbWVyOiBudW1iZXI7XG4gIGFsaXZlOiBib29sZWFuO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFBsYWNlZERldmljZSB7XG4gIGlkOiBudW1iZXI7XG4gIGtpbmQ6IERldmljZUtpbmQ7XG4gIGNvbDogbnVtYmVyO1xuICByb3c6IG51bWJlcjtcbiAgLyoqIDAgPSBVcCAoLVopLCAxID0gUmlnaHQgKCtYKSwgMiA9IERvd24gKCtaKSwgMyA9IExlZnQgKC1YKSAqL1xuICByb3RhdGlvbjogbnVtYmVyO1xuICAvKiogTGlua2VkIGV4aXQgdGlsZSBmb3IgcG9ydGFsICovXG4gIGV4aXRDb2w/OiBudW1iZXI7XG4gIGV4aXRSb3c/OiBudW1iZXI7XG4gIC8qKiBSdW50aW1lIGFuaW1hdGlvbiBzdGF0ZSAqL1xuICBwdWxzZTogbnVtYmVyO1xuICBzbGlkZVBoYXNlOiBudW1iZXI7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgU3BhcmtFdmVudCB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB6OiBudW1iZXI7XG4gIGNvbG9yOiBudW1iZXI7XG4gIGNvdW50OiBudW1iZXI7XG4gIHNvdW5kPzogc3RyaW5nO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEZsb2F0aW5nQ3VlIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHo6IG51bWJlcjtcbiAgdGV4dDogc3RyaW5nO1xuICBjb2xvcjogc3RyaW5nO1xuICBsaWZlOiBudW1iZXI7XG4gIG1heExpZmU6IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBTdGFnZVdhdmVTcGF3biB7XG4gIGtpbmQ6IEVuZW15S2luZDtcbiAgY29sOiBudW1iZXI7XG4gIHpPZmZzZXQ6IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBTdGFnZURlZiB7XG4gIGluZGV4OiBudW1iZXI7IC8vIDAuLjdcbiAgbmFtZVpoOiBzdHJpbmc7XG4gIG5hbWVFbjogc3RyaW5nO1xuICBjdWVaaDogc3RyaW5nO1xuICBjdWVFbjogc3RyaW5nO1xuICBzcGF3bnM6IFN0YWdlV2F2ZVNwYXduW107XG4gIGhhemFyZExhdmFDb2xzPzogQXJyYXk8eyBjb2w6IG51bWJlcjsgcm93OiBudW1iZXIgfT47XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgQ2hhcHRlckRlZiB7XG4gIGlkOiBzdHJpbmc7XG4gIG5hbWVaaDogc3RyaW5nO1xuICBuYW1lRW46IHN0cmluZztcbiAgc3RhZ2VzOiBTdGFnZURlZltdO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIERldmljZU1ldGEge1xuICBraW5kOiBEZXZpY2VLaW5kO1xuICBuYW1lWmg6IHN0cmluZztcbiAgbmFtZUVuOiBzdHJpbmc7XG4gIHRhZ1poOiBzdHJpbmc7XG4gIHRhZ0VuOiBzdHJpbmc7XG4gIGRpcmVjdGlvbmFsOiBib29sZWFuO1xuICBhY2NlbnRIZXg6IHN0cmluZztcbn1cblxuZXhwb3J0IGNvbnN0IFNUQUdFX01BUkJMRV9DQVBTID0gWzIsIDMsIDQsIDUsIDYsIDcsIDgsIDldIGFzIGNvbnN0O1xuXG5leHBvcnQgZnVuY3Rpb24gZ2V0TWF4TWFyYmxlc0ZvclN0YWdlKHN0YWdlSW5kZXg6IG51bWJlcik6IG51bWJlciB7XG4gIGNvbnN0IGlkeCA9IE1hdGgubWF4KDAsIE1hdGgubWluKFNUQUdFX01BUkJMRV9DQVBTLmxlbmd0aCAtIDEsIHN0YWdlSW5kZXgpKTtcbiAgcmV0dXJuIFNUQUdFX01BUkJMRV9DQVBTW2lkeF07XG59XG5cbmV4cG9ydCBjb25zdCBCT0FSRCA9IHtcbiAgSEFMRl9XOiA2LjAsXG4gIFRPUF9aOiAtOS4wLFxuICBCT1RfWjogOS4wLFxuICBHQVRFX1o6IDYuNSxcbiAgTEFVTkNIX1g6IDAuMCxcbiAgTEFVTkNIX1o6IDcuNDUsXG4gIERSQUlOX1o6IDguNjUsXG4gIExBVU5DSF9DT09MRE9XTjogMC4zLFxuICBHUklEX0NPTFM6IDUsXG4gIEdSSURfUk9XUzogNSxcbiAgVElMRV9TSVpFOiAyLjAsXG4gIEdSSURfT1JJR0lOX1g6IC00LjAsIC8vIGNvbCAwLi40ID0+IHggPSAtNCwgLTIsIDAsICsyLCArNFxuICBHUklEX09SSUdJTl9aOiAtNS41LCAvLyByb3cgMC4uNCA9PiB6ID0gLTUuNSwgLTMuNSwgLTEuNSwgKzAuNSwgKzIuNVxuICBTTE9QRV9HUkFWSVRZOiA2LjIsXG4gIE1BWF9TUEVFRDogMjYuMCxcbiAgTUlOX0xBVU5DSF9TUEVFRDogMTMuNSxcbiAgTUFYX0xBVU5DSF9TUEVFRDogMjQuNSxcbiAgTUFSQkxFX1JBRElVUzogMC4zOCxcbiAgVElMVF9SQUQ6IDAuMTM1LFxufSBhcyBjb25zdDtcblxuZXhwb3J0IGZ1bmN0aW9uIHRpbGVUb1dvcmxkKGNvbDogbnVtYmVyLCByb3c6IG51bWJlcik6IFZlYzIge1xuICByZXR1cm4ge1xuICAgIHg6IEJPQVJELkdSSURfT1JJR0lOX1ggKyBjb2wgKiBCT0FSRC5USUxFX1NJWkUsXG4gICAgejogQk9BUkQuR1JJRF9PUklHSU5fWiArIHJvdyAqIEJPQVJELlRJTEVfU0laRSxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHdvcmxkVG9UaWxlKHg6IG51bWJlciwgejogbnVtYmVyKTogeyBjb2w6IG51bWJlcjsgcm93OiBudW1iZXIgfSB8IG51bGwge1xuICBjb25zdCBjb2wgPSBNYXRoLnJvdW5kKCh4IC0gQk9BUkQuR1JJRF9PUklHSU5fWCkgLyBCT0FSRC5USUxFX1NJWkUpO1xuICBjb25zdCByb3cgPSBNYXRoLnJvdW5kKCh6IC0gQk9BUkQuR1JJRF9PUklHSU5fWikgLyBCT0FSRC5USUxFX1NJWkUpO1xuICBpZiAoY29sIDwgMCB8fCBjb2wgPj0gQk9BUkQuR1JJRF9DT0xTIHx8IHJvdyA8IDAgfHwgcm93ID49IEJPQVJELkdSSURfUk9XUykge1xuICAgIHJldHVybiBudWxsO1xuICB9XG4gIHJldHVybiB7IGNvbCwgcm93IH07XG59XG5cbi8qKiBEaXJlY3Rpb24gdmVjdG9yIGZvciByb3RhdGlvbiAwLi4zOiAwPVVwKC1aKSwgMT1SaWdodCgrWCksIDI9RG93bigrWiksIDM9TGVmdCgtWCkgKi9cbmV4cG9ydCBmdW5jdGlvbiByb3RhdGlvblRvRGlyKHJvdDogbnVtYmVyKTogVmVjMiB7XG4gIGNvbnN0IHIgPSAoKHJvdCAlIDQpICsgNCkgJSA0O1xuICBpZiAociA9PT0gMCkgcmV0dXJuIHsgeDogMCwgejogLTEgfTtcbiAgaWYgKHIgPT09IDEpIHJldHVybiB7IHg6IDEsIHo6IDAgfTtcbiAgaWYgKHIgPT09IDIpIHJldHVybiB7IHg6IDAsIHo6IDEgfTtcbiAgcmV0dXJuIHsgeDogLTEsIHo6IDAgfTtcbn1cblxuZXhwb3J0IGNvbnN0IERFVklDRV9DQVRBTE9HOiBSZWNvcmQ8RGV2aWNlS2luZCwgRGV2aWNlTWV0YT4gPSB7XG4gIGJ1bXBlcjoge1xuICAgIGtpbmQ6ICdidW1wZXInLFxuICAgIG5hbWVaaDogJ1x1NUY0OFx1OERGM1x1ODNDNycsXG4gICAgbmFtZUVuOiAnTXVzaHJvb20gQnVtcGVyJyxcbiAgICB0YWdaaDogJ1x1OUFEOFx1OTAxRlx1NUY0OFx1NUMwNCcsXG4gICAgdGFnRW46ICdTcGVlZCBCb3VuY2UnLFxuICAgIGRpcmVjdGlvbmFsOiBmYWxzZSxcbiAgICBhY2NlbnRIZXg6ICcjMmViOGFjJyxcbiAgfSxcbiAgcGFkZGxlOiB7XG4gICAga2luZDogJ3BhZGRsZScsXG4gICAgbmFtZVpoOiAnXHU3NjdDXHU2ODlEXHU2RUQxXHU2NzdGJyxcbiAgICBuYW1lRW46ICdDbG9ja3dvcmsgUGFkZGxlJyxcbiAgICB0YWdaaDogJ1x1NkE2Qlx1NzlGQlx1NjI5OFx1NUMwNCcsXG4gICAgdGFnRW46ICdTbGlkaW5nIERlZmxlY3QnLFxuICAgIGRpcmVjdGlvbmFsOiBmYWxzZSxcbiAgICBhY2NlbnRIZXg6ICcjZTBhOTQzJyxcbiAgfSxcbiAgd2luZDoge1xuICAgIGtpbmQ6ICd3aW5kJyxcbiAgICBuYW1lWmg6ICdcdTVDMEVcdTk4QThcdTY1RDcnLFxuICAgIG5hbWVFbjogJ1dpbmQgVmFuZScsXG4gICAgdGFnWmg6ICdcdTUwNzRcdTdGRkNcdTYzQThcdTk4QTgnLFxuICAgIHRhZ0VuOiAnRmxhbmsgR3VzdCcsXG4gICAgZGlyZWN0aW9uYWw6IHRydWUsXG4gICAgYWNjZW50SGV4OiAnIzRjZDNhOScsXG4gIH0sXG4gIGxhdmE6IHtcbiAgICBraW5kOiAnbGF2YScsXG4gICAgbmFtZVpoOiAnXHU3MTk0XHU1Q0E5XHU2OUZEJyxcbiAgICBuYW1lRW46ICdMYXZhIEd1dHRlcicsXG4gICAgdGFnWmg6ICdcdTcwN0NcdTUwQjdcdTY1NzVcdThFQ0RcdTAwQjdcdTYxNEVcdTUxNjUnLFxuICAgIHRhZ0VuOiAnQnVybnMgRm9lcyBcdTAwQjcgSGF6YXJkJyxcbiAgICBkaXJlY3Rpb25hbDogZmFsc2UsXG4gICAgYWNjZW50SGV4OiAnI2YyNmIzYScsXG4gIH0sXG4gIHJhbXA6IHtcbiAgICBraW5kOiAncmFtcCcsXG4gICAgbmFtZVpoOiAnXHU1RjQ4XHU3QzI3XHU4REYzXHU1M0YwJyxcbiAgICBuYW1lRW46ICdTcHJpbmcgUmFtcCcsXG4gICAgdGFnWmg6ICdcdTk4REJcdThEOEFcdTc2RkVcdTcyNEMnLFxuICAgIHRhZ0VuOiAnVmF1bHRzIFNoaWVsZHMnLFxuICAgIGRpcmVjdGlvbmFsOiB0cnVlLFxuICAgIGFjY2VudEhleDogJyNmMGI4NDknLFxuICB9LFxuICBwb3J0YWw6IHtcbiAgICBraW5kOiAncG9ydGFsJyxcbiAgICBuYW1lWmg6ICdcdTdCMjZcdTY1ODdcdTUwQjNcdTkwMDFcdTk1ODAnLFxuICAgIG5hbWVFbjogJ1J1bmUgR2F0ZXMnLFxuICAgIHRhZ1poOiAnXHU5NkQ5XHU1NDExXHU3N0FDXHU3OUZCJyxcbiAgICB0YWdFbjogJ0xpbmtlZCBXYXJwJyxcbiAgICBkaXJlY3Rpb25hbDogdHJ1ZSxcbiAgICBhY2NlbnRIZXg6ICcjOWI2YmZmJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBVSV9URVhUID0ge1xuICB6aDoge1xuICAgIHRpdGxlOiAnXHU1RjQ4XHU3M0UwXHU1Qjg4XHU1N0NFJyxcbiAgICBzdWJ0aXRsZTogJ1x1OTcyN1x1OEMzN1x1NTI0RFx1NTRFOCcsXG4gICAgcGxheTogJ1x1OTU4Qlx1NTlDQlx1NUI4OFx1NTdDRScsXG4gICAgc3RhZ2VMYWJlbDogJ1x1OTVEQ1x1NTM2MScsXG4gICAgYWltQ3VlOiAnXHU2MkQ2XHU2NkYzXHU2MjE2XHU5RURFXHU2NENBXHU3Nzg0XHU2RTk2IFx1MDBCNyBcdTdBN0FcdTc2N0RcdTkzNzVcdTc2N0NcdTVDMDQnLFxuICAgIGFpbUN1ZU1vYmlsZTogJ1x1NjJENlx1NjZGM1x1NjIxNlx1OUVERVx1NjRDQVx1Nzc4NFx1NkU5Nlx1NzY3Q1x1NUMwNCcsXG4gICAgZmlyZUJ0bjogJ1x1NzY3Q1x1NUMwNCcsXG4gICAgY29vbGRvd25DdWU6ICdcdTg4RERcdTU4NkJcdTRFMkQnLFxuICAgIGZ1bGxDdWU6ICdcdTVGNDhcdTczRTBcdTVERjJcdTZFRkYnLFxuICAgIHJlbGF1bmNoOiAnXHU1NkRFXHU2NTM2XHU1RjQ4XHU3M0UwJyxcbiAgICByZXN0YXJ0OiAnXHU5MUNEXHU0Rjg2JyxcbiAgICBkcmFmdFRpdGxlOiAnXHU5MDc4XHU2NEM3XHU2QTVGXHU5NURDJyxcbiAgICBkcmFmdFN1YjogJ1x1OUVERVx1NjRDQVx1NEUwMFx1NUYzNVx1NkE1Rlx1OTVEQ1x1NTM2MVx1NjUzRVx1N0Y2RVx1NjVCQ1x1NjhDQlx1NzZFNCcsXG4gICAgcGxhY2VIaW50OiAnXHU5RURFXHU2NENBXHU3N0YzXHU2ODNDXHU2NEZBXHU2NTNFXHU2QTVGXHU5NURDJyxcbiAgICByb3RhdGU6ICdcdTY1Q0JcdThGNDknLFxuICAgIGNvbmZpcm06ICdcdTc4QkFcdThBOERcdTY1M0VcdTdGNkUnLFxuICAgIGJhY2s6ICdcdTkxQ0RcdTkwNzgnLFxuICAgIGludmFsaWRUaWxlOiAnXHU2QjY0XHU2ODNDXHU3MTIxXHU2Q0Q1XHU2NTNFXHU3RjZFJyxcbiAgICB2aWN0b3J5VGl0bGU6ICdcdTk3MjdcdThDMzdcdTUyNERcdTU0RThcdTVCODhcdTRGNEZcdUZGMDEnLFxuICAgIHZpY3RvcnlTdWI6ICdcdTUxNkJcdTkwNTNcdTk2MzJcdTdEREFcdTUxNjhcdTY1NzhcdTU0NEFcdTYzNzcnLFxuICAgIGRlZmVhdFRpdGxlOiAnXHU1N0NFXHU5NTgwXHU1OTMxXHU1Qjg4JyxcbiAgICBkZWZlYXRTdWI6ICdcdTY1NzRcdTk4MTNcdTk2MzJcdTdEREFcdTUxOERcdTZCMjFcdThGQ0VcdTYyMzAnLFxuICAgIHBsYXlBZ2FpbjogJ1x1NTE4RFx1NjIzMFx1NjcyQ1x1N0FFMCcsXG4gICAgYm9zc0FybW9yOiAnXHU4Qjc3XHU3NTMyJyxcbiAgICBib3NzV2VhazogJ1x1NUYzMVx1OUVERVx1NjZCNFx1OTczMlx1RkYwMScsXG4gICAgc2hpZWxkQmxvY2tlZDogJ1x1NzZGRVx1NjRDQlx1RkYwMScsXG4gICAgbGF2YUhhemFyZDogJ1x1NzA3Q1x1NzFCMVx1OTY3N1x1OTYzMVx1RkYwMScsXG4gICAgZmxhbmtIaW50OiAnXHU3RTVFXHU1MDc0XHU2MjE2XHU4REYzXHU1M0YwXHU3ODM0XHU3NkZFJyxcbiAgfSxcbiAgZW46IHtcbiAgICB0aXRsZTogJ01hcmJsZSBLZWVwJyxcbiAgICBzdWJ0aXRsZTogJ01pc3R2YWxlIE91dHBvc3QnLFxuICAgIHBsYXk6ICdEZWZlbmQgR2F0ZScsXG4gICAgc3RhZ2VMYWJlbDogJ1N0YWdlJyxcbiAgICBhaW1DdWU6ICdEcmFnIG9yIHRhcCB0byBhaW0gXHUwMEI3IFNwYWNlJyxcbiAgICBhaW1DdWVNb2JpbGU6ICdEcmFnIG9yIHRhcCB0byBhaW0nLFxuICAgIGZpcmVCdG46ICdGaXJlJyxcbiAgICBjb29sZG93bkN1ZTogJ1JlbG9hZGluZycsXG4gICAgZnVsbEN1ZTogJ01heCBBY3RpdmUnLFxuICAgIHJlbGF1bmNoOiAnUmVjYWxsIE1hcmJsZXMnLFxuICAgIHJlc3RhcnQ6ICdSZXN0YXJ0JyxcbiAgICBkcmFmdFRpdGxlOiAnUGljayBDb250cmFwdGlvbicsXG4gICAgZHJhZnRTdWI6ICdDaG9vc2UgYSBkZXZpY2UgdG8gcGxhY2Ugb24gdGhlIGZvcnQnLFxuICAgIHBsYWNlSGludDogJ1RhcCBhIHN0b25lIHRpbGUgdG8gcGxhY2UnLFxuICAgIHJvdGF0ZTogJ1JvdGF0ZScsXG4gICAgY29uZmlybTogJ0NvbmZpcm0nLFxuICAgIGJhY2s6ICdCYWNrJyxcbiAgICBpbnZhbGlkVGlsZTogJ0ludmFsaWQgdGlsZScsXG4gICAgdmljdG9yeVRpdGxlOiAnTWlzdHZhbGUgRGVmZW5kZWQhJyxcbiAgICB2aWN0b3J5U3ViOiAnQWxsIDggd2F2ZXMgY2xlYXJlZCcsXG4gICAgZGVmZWF0VGl0bGU6ICdHYXRlIEJyZWFjaGVkJyxcbiAgICBkZWZlYXRTdWI6ICdSZWJ1aWxkIHlvdXIgY29udHJhcHRpb25zIGFuZCByZXRyeScsXG4gICAgcGxheUFnYWluOiAnUmVwbGF5IENoYXB0ZXInLFxuICAgIGJvc3NBcm1vcjogJ0FybW9yJyxcbiAgICBib3NzV2VhazogJ0NvcmUgRXhwb3NlZCEnLFxuICAgIHNoaWVsZEJsb2NrZWQ6ICdCbG9ja2VkIScsXG4gICAgbGF2YUhhemFyZDogJ0xhdmEgTWVsdCEnLFxuICAgIGZsYW5rSGludDogJ0ZsYW5rIG9yIFJhbXAgb3ZlciBzaGllbGRzJyxcbiAgfSxcbn0gYXMgY29uc3Q7XG5cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZUhhbmRsZVN0YXRlIHtcbiAgc2NyZWVuOiBHYW1lU2NyZWVuO1xuICBzY29yZTogbnVtYmVyO1xuICBsaXZlczogbnVtYmVyO1xuICBzdGFnZTogbnVtYmVyOyAvLyAxLi44XG4gIGVuZW1pZXNSZW1haW5pbmc6IG51bWJlcjtcbiAgcGxhY2VkRGV2aWNlczogbnVtYmVyO1xuICBtYXJibGVJbkNyYWRsZTogYm9vbGVhbjtcbiAgbWFyYmxlUG9zOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB6OiBudW1iZXIgfTtcbiAgYWN0aXZlTWFyYmxlczogbnVtYmVyO1xuICBtYXhNYXJibGVzOiBudW1iZXI7XG4gIGF2YWlsYWJsZU1hcmJsZXM6IG51bWJlcjtcbiAgbGF1bmNoQ29vbGRvd246IG51bWJlcjtcbiAgbWFyYmxlczogQXJyYXk8eyBpZDogbnVtYmVyOyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyOyB2eDogbnVtYmVyOyB2ejogbnVtYmVyOyBhZ2U6IG51bWJlciB9PjtcbiAgbGFuZzogTGFuZztcbiAgbXV0ZWQ6IGJvb2xlYW47XG4gIGRyYWZ0Q2hvaWNlczogRGV2aWNlS2luZFtdO1xuICBwbGF5ZXI6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9O1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVIYW5kbGUge1xuICBzdGF0ZTogR2FtZUhhbmRsZVN0YXRlO1xuICBzaW0oc2Vjb25kczogbnVtYmVyKTogdm9pZDtcbiAgcGF1c2UoKTogdm9pZDtcbiAgcmVzdW1lKCk6IHZvaWQ7XG4gIHN0YXJ0R2FtZSgpOiB2b2lkO1xuICBsYXVuY2goYW5nbGVSYWQ6IG51bWJlciwgcG93ZXIwMTogbnVtYmVyKTogYm9vbGVhbjtcbiAgc2VsZWN0RHJhZnQoaW5kZXg6IG51bWJlcik6IHZvaWQ7XG4gIHByZXZpZXdQbGFjZShjb2w6IG51bWJlciwgcm93OiBudW1iZXIsIHJvdGF0aW9uPzogbnVtYmVyKTogYm9vbGVhbjtcbiAgY29uZmlybVBsYWNlKCk6IGJvb2xlYW47XG4gIHJlc3RhcnQoKTogdm9pZDtcbiAgc2V0TGFuZyhsYW5nOiBMYW5nKTogdm9pZDtcbiAgZ2V0RW5lbWllcygpOiBBcnJheTx7IGlkOiBudW1iZXI7IGtpbmQ6IEVuZW15S2luZDsgeDogbnVtYmVyOyB6OiBudW1iZXI7IGhwOiBudW1iZXI7IGFybW9yOiBudW1iZXIgfT47XG4gIGdldERldmljZXMoKTogUGxhY2VkRGV2aWNlW107XG59XG5cbmRlY2xhcmUgZ2xvYmFsIHtcbiAgaW50ZXJmYWNlIFdpbmRvdyB7XG4gICAgZ2FtZT86IEdhbWVIYW5kbGU7XG4gICAgcGlsbG93Zm9ydD86IHtcbiAgICAgIHN0b3JhZ2U/OiB7XG4gICAgICAgIGdldEl0ZW0/KGtleTogc3RyaW5nKTogUHJvbWlzZTxzdHJpbmcgfCBudWxsPiB8IHN0cmluZyB8IG51bGw7XG4gICAgICAgIHNldEl0ZW0/KGtleTogc3RyaW5nLCB2YWx1ZTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB8IHZvaWQ7XG4gICAgICB9O1xuICAgICAgZ2FtZXBhZD86IHVua25vd247XG4gICAgICBtdWx0aXBsYXllcj86IHVua25vd247XG4gICAgfTtcbiAgfVxufVxuIiwgImltcG9ydCB7IENIQVBURVJTLCBnZXREcmFmdENob2ljZXNGb3JCcmVhayB9IGZyb20gJy4vY2hhcHRlcnMnO1xuaW1wb3J0IHtcbiAgQk9BUkQsXG4gIERldmljZUtpbmQsXG4gIEVuZW15S2luZCxcbiAgRW5lbXlTdGF0ZSxcbiAgRmxvYXRpbmdDdWUsXG4gIEdhbWVTY3JlZW4sXG4gIExhbmcsXG4gIE1hcmJsZVN0YXRlLFxuICBQbGFjZWREZXZpY2UsXG4gIFNwYXJrRXZlbnQsXG4gIFVJX1RFWFQsXG4gIFZlYzIsXG4gIGdldE1heE1hcmJsZXNGb3JTdGFnZSxcbiAgcm90YXRpb25Ub0RpcixcbiAgdGlsZVRvV29ybGQsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNpbUNhbGxiYWNrcyB7XG4gIG9uU3Bhcms6IChldjogU3BhcmtFdmVudCkgPT4gdm9pZDtcbiAgb25Tb3VuZDogKG5hbWU6IHN0cmluZywgdm9sPzogbnVtYmVyKSA9PiB2b2lkO1xuICBvbkZsb2F0aW5nQ3VlOiAoY3VlOiBGbG9hdGluZ0N1ZSkgPT4gdm9pZDtcbiAgb25TY3JlZW5DaGFuZ2U6IChzY3JlZW46IEdhbWVTY3JlZW4pID0+IHZvaWQ7XG4gIG9uSHVkRGlydHk6ICgpID0+IHZvaWQ7XG59XG5cbmNvbnN0IFNVQlNURVBTID0gMTY7XG5jb25zdCBNQVhfTUFSQkxFX0xJRkVTUEFOID0gMTguMDtcbmNvbnN0IE1BWF9OT19FTkVNWV9ISVRfVElNRSA9IDEwLjA7XG5jb25zdCBNQVhfU1RVQ0tfVElNRSA9IDIuMjtcblxuaW50ZXJmYWNlIFdhbGxTZWdtZW50IHtcbiAgYXg6IG51bWJlcjtcbiAgYXo6IG51bWJlcjtcbiAgYng6IG51bWJlcjtcbiAgYno6IG51bWJlcjtcbiAgcmVzdGl0dXRpb246IG51bWJlcjtcbiAgaXNUb3BXYWxsPzogYm9vbGVhbjtcbn1cblxuZXhwb3J0IGNsYXNzIFBpbmJhbGxTaW0ge1xuICBwdWJsaWMgc2NyZWVuOiBHYW1lU2NyZWVuID0gJ3RpdGxlJztcbiAgcHVibGljIGxhbmc6IExhbmcgPSAnemgnO1xuICBwdWJsaWMgc2NvcmUgPSAwO1xuICBwdWJsaWMgbGl2ZXMgPSA1O1xuICBwdWJsaWMgbWF4TGl2ZXMgPSA1O1xuICBwdWJsaWMgc3RhZ2VJbmRleCA9IDA7IC8vIDAuLjdcbiAgcHVibGljIG1hcmJsZXM6IE1hcmJsZVN0YXRlW10gPSBbXTtcbiAgcHVibGljIGxhdW5jaENvb2xkb3duID0gMDtcbiAgcHVibGljIGxhdW5jaGVyRmVlZGJhY2tUaW1lciA9IDA7XG4gIHB1YmxpYyBsYXVuY2hlckZlZWRiYWNrS2luZDogJ2Nvb2xkb3duJyB8ICdmdWxsJyB8IG51bGwgPSBudWxsO1xuICBwdWJsaWMgZW5lbWllczogRW5lbXlTdGF0ZVtdID0gW107XG4gIHB1YmxpYyBkZXZpY2VzOiBQbGFjZWREZXZpY2VbXSA9IFtdO1xuICBwdWJsaWMgZHJhZnRDaG9pY2VzOiBEZXZpY2VLaW5kW10gPSBbXTtcbiAgcHVibGljIHBlbmRpbmdEZXZpY2VLaW5kOiBEZXZpY2VLaW5kIHwgbnVsbCA9IG51bGw7XG4gIHB1YmxpYyBwcmV2aWV3VGlsZTogeyBjb2w6IG51bWJlcjsgcm93OiBudW1iZXI7IHJvdGF0aW9uOiBudW1iZXIgfSB8IG51bGwgPSBudWxsO1xuICBwdWJsaWMgcGF1c2VkID0gZmFsc2U7XG4gIHB1YmxpYyB0aW1lID0gMDtcbiAgcHVibGljIGdhdGVGbGFzaCA9IDA7XG4gIHB1YmxpYyBzY3JlZW5TaGFrZSA9IDA7XG4gIHB1YmxpYyBzdGFnZUJhbm5lclRpbWVyID0gMDtcblxuICBwcml2YXRlIG5leHRNYXJibGVJZCA9IDE7XG4gIHByaXZhdGUgbmV4dEVuZW15SWQgPSAxO1xuICBwcml2YXRlIG5leHREZXZpY2VJZCA9IDE7XG4gIHByaXZhdGUgd2FsbHM6IFdhbGxTZWdtZW50W10gPSBbXTtcbiAgcHJpdmF0ZSBjYjogU2ltQ2FsbGJhY2tzO1xuXG4gIGNvbnN0cnVjdG9yKGNiOiBTaW1DYWxsYmFja3MpIHtcbiAgICB0aGlzLmNiID0gY2I7XG4gICAgdGhpcy5idWlsZEJvYXJkV2FsbHMoKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXQgbWF4TWFyYmxlcygpOiBudW1iZXIge1xuICAgIHJldHVybiBnZXRNYXhNYXJibGVzRm9yU3RhZ2UodGhpcy5zdGFnZUluZGV4KTtcbiAgfVxuXG4gIHB1YmxpYyBnZXQgYWN0aXZlTWFyYmxlQ291bnQoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy5tYXJibGVzLmxlbmd0aDtcbiAgfVxuXG4gIHB1YmxpYyBnZXQgYXZhaWxhYmxlTWFyYmxlcygpOiBudW1iZXIge1xuICAgIHJldHVybiBNYXRoLm1heCgwLCB0aGlzLm1heE1hcmJsZXMgLSB0aGlzLm1hcmJsZXMubGVuZ3RoKTtcbiAgfVxuXG4gIHB1YmxpYyBjYW5MYXVuY2goKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgdGhpcy5sYXVuY2hDb29sZG93biA8PSAwICYmIHRoaXMubWFyYmxlcy5sZW5ndGggPCB0aGlzLm1heE1hcmJsZXM7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUxhdW5jaGVkTWFyYmxlKHZ4OiBudW1iZXIsIHZ6OiBudW1iZXIpOiBNYXJibGVTdGF0ZSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIGlkOiB0aGlzLm5leHRNYXJibGVJZCsrLFxuICAgICAgeDogQk9BUkQuTEFVTkNIX1gsXG4gICAgICB6OiBCT0FSRC5MQVVOQ0hfWixcbiAgICAgIHZ4LFxuICAgICAgdnosXG4gICAgICBob3BZOiAwLFxuICAgICAgdnk6IDAsXG4gICAgICByYWRpdXM6IEJPQVJELk1BUkJMRV9SQURJVVMsXG4gICAgICBoaXRGbGFzaDogMCxcbiAgICAgIHNwaW5BbmdsZTogMCxcbiAgICAgIGFnZTogMCxcbiAgICAgIHRpbWVTaW5jZUVuZW15SGl0OiAwLFxuICAgICAgc3R1Y2tUaW1lcjogMCxcbiAgICAgIGFuY2hvclg6IEJPQVJELkxBVU5DSF9YLFxuICAgICAgYW5jaG9yWjogQk9BUkQuTEFVTkNIX1osXG4gICAgICBsYXN0RGV2aWNlSWQ6IG51bGwsXG4gICAgICBzYW1lRGV2aWNlQ291bnQ6IDAsXG4gICAgICB0b3BXYWxsVmVydGljYWxIaXRzOiAwLFxuICAgICAgaW5zaWRlRGV2aWNlSWRzOiBuZXcgU2V0PG51bWJlcj4oKSxcbiAgICAgIGRldmljZUNvb2xkb3duczogbmV3IE1hcDxudW1iZXIsIG51bWJlcj4oKSxcbiAgICAgIGVuZW15Q29vbGRvd25zOiBuZXcgTWFwPG51bWJlciwgbnVtYmVyPigpLFxuICAgICAgdHJhaWw6IFtdLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkQm9hcmRXYWxscygpOiB2b2lkIHtcbiAgICBjb25zdCBodyA9IEJPQVJELkhBTEZfVztcbiAgICBjb25zdCB0b3AgPSBCT0FSRC5UT1BfWjtcbiAgICBjb25zdCBib3QgPSBCT0FSRC5CT1RfWjtcbiAgICB0aGlzLndhbGxzID0gW1xuICAgICAgLy8gVG9wIHdhbGxcbiAgICAgIHsgYXg6IC1odyArIDEuNCwgYXo6IHRvcCwgYng6IGh3IC0gMS40LCBiejogdG9wLCByZXN0aXR1dGlvbjogMC44OCwgaXNUb3BXYWxsOiB0cnVlIH0sXG4gICAgICAvLyBVcHBlciBiZXZlbGVkIGNvcm5lcnMgc28gbWFyYmxlIHJlYm91bmRzIGNsZWFubHkgdG93YXJkIGNlbnRlclxuICAgICAgeyBheDogLWh3LCBhejogdG9wICsgMS40LCBieDogLWh3ICsgMS40LCBiejogdG9wLCByZXN0aXR1dGlvbjogMC45MiB9LFxuICAgICAgeyBheDogaHcgLSAxLjQsIGF6OiB0b3AsIGJ4OiBodywgYno6IHRvcCArIDEuNCwgcmVzdGl0dXRpb246IDAuOTIgfSxcbiAgICAgIC8vIExlZnQgJiByaWdodCBzdG9uZSB3YWxsc1xuICAgICAgeyBheDogLWh3LCBhejogdG9wICsgMS40LCBieDogLWh3LCBiejogYm90LCByZXN0aXR1dGlvbjogMC44OCB9LFxuICAgICAgeyBheDogaHcsIGF6OiB0b3AgKyAxLjQsIGJ4OiBodywgYno6IGJvdCwgcmVzdGl0dXRpb246IDAuODggfSxcbiAgICAgIC8vIFN1YnRsZSBsb3dlciBjb3JuZXIgYmV2ZWxzIHR1Y2tlZCBvdXRzaWRlIGxhbmVzIDAgJiA0IHRvIGtlZXAgYmFsbHMgb3V0IG9mIGdhdGUgdG93ZXIgY29ybmVyc1xuICAgICAgeyBheDogLWh3LCBhejogNS45LCBieDogLTQuOTUsIGJ6OiA2Ljc1LCByZXN0aXR1dGlvbjogMC44NCB9LFxuICAgICAgeyBheDogaHcsIGF6OiA1LjksIGJ4OiA0Ljk1LCBiejogNi43NSwgcmVzdGl0dXRpb246IDAuODQgfSxcbiAgICBdO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0TmV3Q2hhcHRlcigpOiB2b2lkIHtcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLmxpdmVzID0gdGhpcy5tYXhMaXZlcztcbiAgICB0aGlzLnN0YWdlSW5kZXggPSAwO1xuICAgIHRoaXMuZGV2aWNlcyA9IFtdO1xuICAgIHRoaXMuZHJhZnRDaG9pY2VzID0gW107XG4gICAgdGhpcy5wZW5kaW5nRGV2aWNlS2luZCA9IG51bGw7XG4gICAgdGhpcy5wcmV2aWV3VGlsZSA9IG51bGw7XG4gICAgdGhpcy5nYXRlRmxhc2ggPSAwO1xuICAgIHRoaXMuc2NyZWVuU2hha2UgPSAwO1xuICAgIHRoaXMubG9hZFN0YWdlKDApO1xuICAgIHRoaXMuc2V0U2NyZWVuKCdwbGF5aW5nJyk7XG4gIH1cblxuICBwdWJsaWMgbG9hZFN0YWdlKGlkeDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5zdGFnZUluZGV4ID0gaWR4O1xuICAgIGNvbnN0IHN0YWdlRGVmID0gQ0hBUFRFUlNbMF0uc3RhZ2VzW2lkeF07XG4gICAgdGhpcy5lbmVtaWVzID0gW107XG4gICAgZm9yIChjb25zdCBzcCBvZiBzdGFnZURlZi5zcGF3bnMpIHtcbiAgICAgIHRoaXMuZW5lbWllcy5wdXNoKHRoaXMuY3JlYXRlRW5lbXkoc3Aua2luZCwgc3AuY29sLCBzcC56T2Zmc2V0KSk7XG4gICAgfVxuICAgIHRoaXMucmVzZXRNYXJibGVzKCk7XG4gICAgdGhpcy5zdGFnZUJhbm5lclRpbWVyID0gMi42O1xuICAgIHRoaXMuY2Iub25IdWREaXJ0eSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVFbmVteShraW5kOiBFbmVteUtpbmQsIGNvbDogbnVtYmVyLCB6OiBudW1iZXIpOiBFbmVteVN0YXRlIHtcbiAgICBjb25zdCBwb3MgPSB0aWxlVG9Xb3JsZChjb2wsIDApO1xuICAgIGNvbnN0IGlkID0gdGhpcy5uZXh0RW5lbXlJZCsrO1xuICAgIHN3aXRjaCAoa2luZCkge1xuICAgICAgY2FzZSAnc3BlYXJtYW4nOlxuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIGlkLCBraW5kLCB4OiBwb3MueCwgeiwgbGFuZUNvbDogY29sLFxuICAgICAgICAgIGhwOiAyLCBtYXhIcDogMiwgYXJtb3I6IDAsIG1heEFybW9yOiAwLFxuICAgICAgICAgIHNwZWVkOiAwLjQ4LCByYWRpdXM6IDAuNTIsXG4gICAgICAgICAgaGl0Rmxhc2g6IDAsIHNoaWVsZEZsYXNoOiAwLCBidXJuVGltZXI6IDAsIGFuaW1QaGFzZTogaWQgKiAxLjMsXG4gICAgICAgICAgdGVsZWdyYXBoVGltZXI6IDAsIHN1cmdlVGltZXI6IDAsIGFsaXZlOiB0cnVlLFxuICAgICAgICB9O1xuICAgICAgY2FzZSAnc2xpbWUnOlxuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIGlkLCBraW5kLCB4OiBwb3MueCwgeiwgbGFuZUNvbDogY29sLFxuICAgICAgICAgIGhwOiAyLCBtYXhIcDogMiwgYXJtb3I6IDAsIG1heEFybW9yOiAwLFxuICAgICAgICAgIHNwZWVkOiAwLjcyLCByYWRpdXM6IDAuNTAsXG4gICAgICAgICAgaGl0Rmxhc2g6IDAsIHNoaWVsZEZsYXNoOiAwLCBidXJuVGltZXI6IDAsIGFuaW1QaGFzZTogaWQgKiAxLjcsXG4gICAgICAgICAgdGVsZWdyYXBoVGltZXI6IDAsIHN1cmdlVGltZXI6IDAsIGFsaXZlOiB0cnVlLFxuICAgICAgICB9O1xuICAgICAgY2FzZSAnbWluaV9zbGltZSc6XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgaWQsIGtpbmQsIHg6IHBvcy54LCB6LCBsYW5lQ29sOiBjb2wsXG4gICAgICAgICAgaHA6IDEsIG1heEhwOiAxLCBhcm1vcjogMCwgbWF4QXJtb3I6IDAsXG4gICAgICAgICAgc3BlZWQ6IDAuODUsIHJhZGl1czogMC4zOCxcbiAgICAgICAgICBoaXRGbGFzaDogMCwgc2hpZWxkRmxhc2g6IDAsIGJ1cm5UaW1lcjogMCwgYW5pbVBoYXNlOiBpZCAqIDIuMSxcbiAgICAgICAgICB0ZWxlZ3JhcGhUaW1lcjogMCwgc3VyZ2VUaW1lcjogMCwgYWxpdmU6IHRydWUsXG4gICAgICAgIH07XG4gICAgICBjYXNlICdzaGllbGQnOlxuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIGlkLCBraW5kLCB4OiBwb3MueCwgeiwgbGFuZUNvbDogY29sLFxuICAgICAgICAgIGhwOiAzLCBtYXhIcDogMywgYXJtb3I6IDAsIG1heEFybW9yOiAwLFxuICAgICAgICAgIHNwZWVkOiAwLjQyLCByYWRpdXM6IDAuNTgsXG4gICAgICAgICAgaGl0Rmxhc2g6IDAsIHNoaWVsZEZsYXNoOiAwLCBidXJuVGltZXI6IDAsIGFuaW1QaGFzZTogaWQgKiAxLjEsXG4gICAgICAgICAgdGVsZWdyYXBoVGltZXI6IDAsIHN1cmdlVGltZXI6IDAsIGFsaXZlOiB0cnVlLFxuICAgICAgICB9O1xuICAgICAgY2FzZSAnc3BsaXRfc2xpbWUnOlxuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIGlkLCBraW5kLCB4OiBwb3MueCwgeiwgbGFuZUNvbDogY29sLFxuICAgICAgICAgIGhwOiAzLCBtYXhIcDogMywgYXJtb3I6IDAsIG1heEFybW9yOiAwLFxuICAgICAgICAgIHNwZWVkOiAwLjUyLCByYWRpdXM6IDAuNjIsXG4gICAgICAgICAgaGl0Rmxhc2g6IDAsIHNoaWVsZEZsYXNoOiAwLCBidXJuVGltZXI6IDAsIGFuaW1QaGFzZTogaWQgKiAxLjUsXG4gICAgICAgICAgdGVsZWdyYXBoVGltZXI6IDAsIHN1cmdlVGltZXI6IDAsIGFsaXZlOiB0cnVlLFxuICAgICAgICB9O1xuICAgICAgY2FzZSAnZ29sZW0nOlxuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIGlkLCBraW5kLCB4OiBwb3MueCwgeiwgbGFuZUNvbDogY29sLFxuICAgICAgICAgIGhwOiA2LCBtYXhIcDogNiwgYXJtb3I6IDAsIG1heEFybW9yOiAwLFxuICAgICAgICAgIHNwZWVkOiAwLjM0LCByYWRpdXM6IDAuNzAsXG4gICAgICAgICAgaGl0Rmxhc2g6IDAsIHNoaWVsZEZsYXNoOiAwLCBidXJuVGltZXI6IDAsIGFuaW1QaGFzZTogaWQgKiAwLjksXG4gICAgICAgICAgdGVsZWdyYXBoVGltZXI6IDAsIHN1cmdlVGltZXI6IDAsIGFsaXZlOiB0cnVlLFxuICAgICAgICB9O1xuICAgICAgY2FzZSAnYm9zcyc6XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgaWQsIGtpbmQsIHg6IHBvcy54LCB6LCBsYW5lQ29sOiBjb2wsXG4gICAgICAgICAgaHA6IDYsIG1heEhwOiA2LCBhcm1vcjogMywgbWF4QXJtb3I6IDMsXG4gICAgICAgICAgc3BlZWQ6IDAuMjgsIHJhZGl1czogMC45NixcbiAgICAgICAgICBoaXRGbGFzaDogMCwgc2hpZWxkRmxhc2g6IDAsIGJ1cm5UaW1lcjogMCwgYW5pbVBoYXNlOiAwLFxuICAgICAgICAgIHRlbGVncmFwaFRpbWVyOiAyLjgsIHN1cmdlVGltZXI6IDAsIGFsaXZlOiB0cnVlLFxuICAgICAgICB9O1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyByZXNldE1hcmJsZXMoKTogdm9pZCB7XG4gICAgdGhpcy5tYXJibGVzID0gW107XG4gICAgdGhpcy5sYXVuY2hDb29sZG93biA9IDA7XG4gICAgdGhpcy5sYXVuY2hlckZlZWRiYWNrVGltZXIgPSAwO1xuICAgIHRoaXMubGF1bmNoZXJGZWVkYmFja0tpbmQgPSBudWxsO1xuICAgIHRoaXMuY2Iub25IdWREaXJ0eSgpO1xuICB9XG5cbiAgcHVibGljIHJlc2V0TWFyYmxlVG9DcmFkbGUoKTogdm9pZCB7XG4gICAgdGhpcy5yZXNldE1hcmJsZXMoKTtcbiAgfVxuXG4gIHByaXZhdGUgbm90aWZ5QmxvY2tlZExhdW5jaCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5tYXJibGVzLmxlbmd0aCA+PSB0aGlzLm1heE1hcmJsZXMpIHtcbiAgICAgIHRoaXMubGF1bmNoZXJGZWVkYmFja0tpbmQgPSAnZnVsbCc7XG4gICAgICB0aGlzLmxhdW5jaGVyRmVlZGJhY2tUaW1lciA9IDAuNzU7XG4gICAgfSBlbHNlIGlmICh0aGlzLmxhdW5jaENvb2xkb3duID4gMCkge1xuICAgICAgdGhpcy5sYXVuY2hlckZlZWRiYWNrS2luZCA9ICdjb29sZG93bic7XG4gICAgICB0aGlzLmxhdW5jaGVyRmVlZGJhY2tUaW1lciA9IDAuNDU7XG4gICAgfVxuICAgIHRoaXMuY2Iub25Tb3VuZCgndWknLCAwLjIyKTtcbiAgICB0aGlzLmNiLm9uSHVkRGlydHkoKTtcbiAgfVxuXG4gIHB1YmxpYyBsYXVuY2hNYXJibGUoZGlyWDogbnVtYmVyLCBkaXJaOiBudW1iZXIsIHBvd2VyMDE6IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKCF0aGlzLmNhbkxhdW5jaCgpKSB7XG4gICAgICB0aGlzLm5vdGlmeUJsb2NrZWRMYXVuY2goKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgY29uc3QgbGVuID0gTWF0aC5oeXBvdChkaXJYLCBkaXJaKTtcbiAgICBpZiAobGVuIDwgMC4wMDEpIHJldHVybiBmYWxzZTtcblxuICAgIC8vIERldGVybWluaXN0aWMgYWltZWQgbGF1bmNoIChubyByYW5kb20gc2NhdHRlciEpXG4gICAgbGV0IG54ID0gZGlyWCAvIGxlbjtcbiAgICBsZXQgbnogPSBkaXJaIC8gbGVuO1xuICAgIGlmIChueiA+IC0wLjIyKSB7XG4gICAgICBueiA9IC0wLjIyO1xuICAgICAgY29uc3QgbmxlbiA9IE1hdGguaHlwb3QobngsIG56KTtcbiAgICAgIG54IC89IG5sZW47XG4gICAgICBueiAvPSBubGVuO1xuICAgIH1cbiAgICBjb25zdCBwID0gTWF0aC5tYXgoMC4xNSwgTWF0aC5taW4oMS4wLCBwb3dlcjAxKSk7XG4gICAgY29uc3Qgc3BlZWQgPSBCT0FSRC5NSU5fTEFVTkNIX1NQRUVEICsgcCAqIChCT0FSRC5NQVhfTEFVTkNIX1NQRUVEIC0gQk9BUkQuTUlOX0xBVU5DSF9TUEVFRCk7XG5cbiAgICBjb25zdCBtYXJibGUgPSB0aGlzLmNyZWF0ZUxhdW5jaGVkTWFyYmxlKG54ICogc3BlZWQsIG56ICogc3BlZWQpO1xuICAgIHRoaXMubWFyYmxlcy5wdXNoKG1hcmJsZSk7XG4gICAgdGhpcy5sYXVuY2hDb29sZG93biA9IEJPQVJELkxBVU5DSF9DT09MRE9XTjtcbiAgICB0aGlzLmxhdW5jaGVyRmVlZGJhY2tUaW1lciA9IDA7XG4gICAgdGhpcy5sYXVuY2hlckZlZWRiYWNrS2luZCA9IG51bGw7XG5cbiAgICB0aGlzLmNiLm9uU291bmQoJ2xhdW5jaCcsIDAuNjUpO1xuICAgIHRoaXMuY2Iub25TcGFyayh7IHg6IG1hcmJsZS54LCB5OiAwLjM1LCB6OiBtYXJibGUueiwgY29sb3I6IDB4NjJmMmUwLCBjb3VudDogMTAgfSk7XG4gICAgdGhpcy5jYi5vbkh1ZERpcnR5KCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgc2V0U2NyZWVuKHNjcmVlbjogR2FtZVNjcmVlbik6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gc2NyZWVuO1xuICAgIHRoaXMuY2Iub25TY3JlZW5DaGFuZ2Uoc2NyZWVuKTtcbiAgICB0aGlzLmNiLm9uSHVkRGlydHkoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZWxlY3REcmFmdENhcmQoaW5kZXg6IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ2RyYWZ0JykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGtpbmQgPSB0aGlzLmRyYWZ0Q2hvaWNlc1tpbmRleF07XG4gICAgaWYgKCFraW5kKSByZXR1cm4gZmFsc2U7XG4gICAgdGhpcy5wZW5kaW5nRGV2aWNlS2luZCA9IGtpbmQ7XG4gICAgY29uc3QgZGVmYXVsdFBvcyA9IHRoaXMuZmluZEZpcnN0VmFsaWRUaWxlKGtpbmQsIDApO1xuICAgIHRoaXMucHJldmlld1RpbGUgPSBkZWZhdWx0UG9zID8/IHsgY29sOiAyLCByb3c6IDIsIHJvdGF0aW9uOiAwIH07XG4gICAgdGhpcy5zZXRTY3JlZW4oJ3BsYWNpbmcnKTtcbiAgICB0aGlzLmNiLm9uU291bmQoJ3VpJywgMC41KTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBjYW5jZWxQbGFjZW1lbnQoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxhY2luZycpIHJldHVybjtcbiAgICB0aGlzLnBlbmRpbmdEZXZpY2VLaW5kID0gbnVsbDtcbiAgICB0aGlzLnByZXZpZXdUaWxlID0gbnVsbDtcbiAgICB0aGlzLnNldFNjcmVlbignZHJhZnQnKTtcbiAgICB0aGlzLmNiLm9uU291bmQoJ3VpJywgMC40NSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0UG9ydGFsRXhpdChjb2w6IG51bWJlciwgcm93OiBudW1iZXIsIHJvdGF0aW9uOiBudW1iZXIpOiB7IGNvbDogbnVtYmVyOyByb3c6IG51bWJlciB9IHtcbiAgICBjb25zdCBkaXIgPSByb3RhdGlvblRvRGlyKHJvdGF0aW9uKTtcbiAgICByZXR1cm4ge1xuICAgICAgY29sOiBjb2wgKyBkaXIueCAqIDIsXG4gICAgICByb3c6IHJvdyArIGRpci56ICogMixcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIGlzVGlsZU9jY3VwaWVkKGNvbDogbnVtYmVyLCByb3c6IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGZvciAoY29uc3QgZCBvZiB0aGlzLmRldmljZXMpIHtcbiAgICAgIGlmIChkLmNvbCA9PT0gY29sICYmIGQucm93ID09PSByb3cpIHJldHVybiB0cnVlO1xuICAgICAgaWYgKGQua2luZCA9PT0gJ3BvcnRhbCcgJiYgZC5leGl0Q29sID09PSBjb2wgJiYgZC5leGl0Um93ID09PSByb3cpIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICBwdWJsaWMgaXNWYWxpZFBsYWNlbWVudChraW5kOiBEZXZpY2VLaW5kLCBjb2w6IG51bWJlciwgcm93OiBudW1iZXIsIHJvdGF0aW9uOiBudW1iZXIpOiBib29sZWFuIHtcbiAgICBpZiAoY29sIDwgMCB8fCBjb2wgPj0gQk9BUkQuR1JJRF9DT0xTIHx8IHJvdyA8IDAgfHwgcm93ID49IEJPQVJELkdSSURfUk9XUykgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLmlzVGlsZU9jY3VwaWVkKGNvbCwgcm93KSkgcmV0dXJuIGZhbHNlO1xuICAgIGlmIChraW5kID09PSAncG9ydGFsJykge1xuICAgICAgY29uc3QgZXggPSB0aGlzLmdldFBvcnRhbEV4aXQoY29sLCByb3csIHJvdGF0aW9uKTtcbiAgICAgIGlmIChleC5jb2wgPCAwIHx8IGV4LmNvbCA+PSBCT0FSRC5HUklEX0NPTFMgfHwgZXgucm93IDwgMCB8fCBleC5yb3cgPj0gQk9BUkQuR1JJRF9ST1dTKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmlzVGlsZU9jY3VwaWVkKGV4LmNvbCwgZXgucm93KSkgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgZmluZEZpcnN0VmFsaWRUaWxlKGtpbmQ6IERldmljZUtpbmQsIHJvdGF0aW9uOiBudW1iZXIpOiB7IGNvbDogbnVtYmVyOyByb3c6IG51bWJlcjsgcm90YXRpb246IG51bWJlciB9IHwgbnVsbCB7XG4gICAgY29uc3Qgb3JkZXIgPSBbMiwgMSwgMywgMCwgNF07XG4gICAgZm9yIChjb25zdCByIG9mIFsyLCAzLCAxLCA0LCAwXSkge1xuICAgICAgZm9yIChjb25zdCBjIG9mIG9yZGVyKSB7XG4gICAgICAgIGlmICh0aGlzLmlzVmFsaWRQbGFjZW1lbnQoa2luZCwgYywgciwgcm90YXRpb24pKSB7XG4gICAgICAgICAgcmV0dXJuIHsgY29sOiBjLCByb3c6IHIsIHJvdGF0aW9uIH07XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgZm9yIChsZXQgcm90ID0gMDsgcm90IDwgNDsgcm90KyspIHtcbiAgICAgIGZvciAobGV0IHIgPSAwOyByIDwgQk9BUkQuR1JJRF9ST1dTOyByKyspIHtcbiAgICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBCT0FSRC5HUklEX0NPTFM7IGMrKykge1xuICAgICAgICAgIGlmICh0aGlzLmlzVmFsaWRQbGFjZW1lbnQoa2luZCwgYywgciwgcm90KSkge1xuICAgICAgICAgICAgcmV0dXJuIHsgY29sOiBjLCByb3c6IHIsIHJvdGF0aW9uOiByb3QgfTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBwdWJsaWMgc2V0UHJldmlld1BsYWNlbWVudChjb2w6IG51bWJlciwgcm93OiBudW1iZXIsIHJvdGF0aW9uPzogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxhY2luZycgfHwgIXRoaXMucGVuZGluZ0RldmljZUtpbmQpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCByb3QgPSByb3RhdGlvbiAhPT0gdW5kZWZpbmVkID8gKChyb3RhdGlvbiAlIDQpICsgNCkgJSA0IDogKHRoaXMucHJldmlld1RpbGU/LnJvdGF0aW9uID8/IDApO1xuICAgIHRoaXMucHJldmlld1RpbGUgPSB7IGNvbCwgcm93LCByb3RhdGlvbjogcm90IH07XG4gICAgdGhpcy5jYi5vbkh1ZERpcnR5KCk7XG4gICAgcmV0dXJuIHRoaXMuaXNWYWxpZFBsYWNlbWVudCh0aGlzLnBlbmRpbmdEZXZpY2VLaW5kLCBjb2wsIHJvdywgcm90KTtcbiAgfVxuXG4gIHB1YmxpYyByb3RhdGVQcmV2aWV3KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYWNpbmcnIHx8ICF0aGlzLnByZXZpZXdUaWxlKSByZXR1cm47XG4gICAgdGhpcy5wcmV2aWV3VGlsZS5yb3RhdGlvbiA9ICh0aGlzLnByZXZpZXdUaWxlLnJvdGF0aW9uICsgMSkgJSA0O1xuICAgIHRoaXMuY2Iub25Tb3VuZCgndWknLCAwLjQ1KTtcbiAgICB0aGlzLmNiLm9uSHVkRGlydHkoKTtcbiAgfVxuXG4gIHB1YmxpYyBjb25maXJtUGxhY2VtZW50KCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYWNpbmcnIHx8ICF0aGlzLnBlbmRpbmdEZXZpY2VLaW5kIHx8ICF0aGlzLnByZXZpZXdUaWxlKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgeyBjb2wsIHJvdywgcm90YXRpb24gfSA9IHRoaXMucHJldmlld1RpbGU7XG4gICAgaWYgKCF0aGlzLmlzVmFsaWRQbGFjZW1lbnQodGhpcy5wZW5kaW5nRGV2aWNlS2luZCwgY29sLCByb3csIHJvdGF0aW9uKSkge1xuICAgICAgdGhpcy5jYi5vblNvdW5kKCdzaGllbGQnLCAwLjQpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBjb25zdCBkZXY6IFBsYWNlZERldmljZSA9IHtcbiAgICAgIGlkOiB0aGlzLm5leHREZXZpY2VJZCsrLFxuICAgICAga2luZDogdGhpcy5wZW5kaW5nRGV2aWNlS2luZCxcbiAgICAgIGNvbCxcbiAgICAgIHJvdyxcbiAgICAgIHJvdGF0aW9uLFxuICAgICAgcHVsc2U6IDEuMCxcbiAgICAgIHNsaWRlUGhhc2U6IDAsXG4gICAgfTtcbiAgICBpZiAoZGV2LmtpbmQgPT09ICdwb3J0YWwnKSB7XG4gICAgICBjb25zdCBleCA9IHRoaXMuZ2V0UG9ydGFsRXhpdChjb2wsIHJvdywgcm90YXRpb24pO1xuICAgICAgZGV2LmV4aXRDb2wgPSBleC5jb2w7XG4gICAgICBkZXYuZXhpdFJvdyA9IGV4LnJvdztcbiAgICB9XG4gICAgdGhpcy5kZXZpY2VzLnB1c2goZGV2KTtcbiAgICBjb25zdCBwb3MgPSB0aWxlVG9Xb3JsZChjb2wsIHJvdyk7XG4gICAgdGhpcy5jYi5vblNwYXJrKHsgeDogcG9zLngsIHk6IDAuNSwgejogcG9zLnosIGNvbG9yOiAweDVkZjJjOCwgY291bnQ6IDE2IH0pO1xuICAgIHRoaXMuY2Iub25Tb3VuZCgnc3RhZ2VfY2xlYXInLCAwLjQ1KTtcblxuICAgIHRoaXMucGVuZGluZ0RldmljZUtpbmQgPSBudWxsO1xuICAgIHRoaXMucHJldmlld1RpbGUgPSBudWxsO1xuICAgIHRoaXMubG9hZFN0YWdlKHRoaXMuc3RhZ2VJbmRleCArIDEpO1xuICAgIHRoaXMuc2V0U2NyZWVuKCdwbGF5aW5nJyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwcml2YXRlIHRpY2tDb29sZG93bk1hcChtYXA6IE1hcDxudW1iZXIsIG51bWJlcj4sIGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IFtrZXksIHZhbF0gb2YgbWFwKSB7XG4gICAgICBjb25zdCBuZXh0ID0gdmFsIC0gZHQ7XG4gICAgICBpZiAobmV4dCA8PSAwKSB7XG4gICAgICAgIG1hcC5kZWxldGUoa2V5KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIG1hcC5zZXQoa2V5LCBuZXh0KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc3RlcChkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucGF1c2VkKSByZXR1cm47XG4gICAgdGhpcy50aW1lICs9IGR0O1xuICAgIHRoaXMuZ2F0ZUZsYXNoID0gTWF0aC5tYXgoMCwgdGhpcy5nYXRlRmxhc2ggLSBkdCAqIDIuNSk7XG4gICAgdGhpcy5zY3JlZW5TaGFrZSA9IE1hdGgubWF4KDAsIHRoaXMuc2NyZWVuU2hha2UgLSBkdCAqIDMuNSk7XG4gICAgaWYgKHRoaXMuc3RhZ2VCYW5uZXJUaW1lciA+IDApIHRoaXMuc3RhZ2VCYW5uZXJUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMuc3RhZ2VCYW5uZXJUaW1lciAtIGR0KTtcblxuICAgIC8vIFVwZGF0ZSBpZGxlIGRldmljZSBhbmltYXRpb25zIGV2ZW4gb24gdGl0bGUvcGxhY2luZ1xuICAgIGZvciAoY29uc3QgZCBvZiB0aGlzLmRldmljZXMpIHtcbiAgICAgIGQucHVsc2UgPSBNYXRoLm1heCgwLCBkLnB1bHNlIC0gZHQgKiAzLjApO1xuICAgICAgaWYgKGQua2luZCA9PT0gJ3BhZGRsZScpIHtcbiAgICAgICAgZC5zbGlkZVBoYXNlICs9IGR0ICogMi4xNTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuXG4gICAgLy8gTGF1bmNoZXIgY29vbGRvd24gJiBsaWdodHdlaWdodCBmZWVkYmFjayBjdWUgdGltZXJzXG4gICAgaWYgKHRoaXMubGF1bmNoQ29vbGRvd24gPiAwKSB7XG4gICAgICB0aGlzLmxhdW5jaENvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5sYXVuY2hDb29sZG93biAtIGR0KTtcbiAgICAgIGlmICh0aGlzLmxhdW5jaENvb2xkb3duID09PSAwKSB7XG4gICAgICAgIHRoaXMuY2Iub25IdWREaXJ0eSgpO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAodGhpcy5sYXVuY2hlckZlZWRiYWNrVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLmxhdW5jaGVyRmVlZGJhY2tUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMubGF1bmNoZXJGZWVkYmFja1RpbWVyIC0gZHQpO1xuICAgICAgaWYgKHRoaXMubGF1bmNoZXJGZWVkYmFja1RpbWVyID09PSAwKSB7XG4gICAgICAgIHRoaXMubGF1bmNoZXJGZWVkYmFja0tpbmQgPSBudWxsO1xuICAgICAgICB0aGlzLmNiLm9uSHVkRGlydHkoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgcGVyLW1hcmJsZSB0aW1lcnNcbiAgICBmb3IgKGNvbnN0IG0gb2YgdGhpcy5tYXJibGVzKSB7XG4gICAgICBtLmFnZSArPSBkdDtcbiAgICAgIG0udGltZVNpbmNlRW5lbXlIaXQgKz0gZHQ7XG4gICAgICBpZiAobS5oaXRGbGFzaCA+IDApIG0uaGl0Rmxhc2ggPSBNYXRoLm1heCgwLCBtLmhpdEZsYXNoIC0gZHQgKiA0KTtcbiAgICAgIHRoaXMudGlja0Nvb2xkb3duTWFwKG0uZGV2aWNlQ29vbGRvd25zLCBkdCk7XG4gICAgICB0aGlzLnRpY2tDb29sZG93bk1hcChtLmVuZW15Q29vbGRvd25zLCBkdCk7XG5cbiAgICAgIGlmIChNYXRoLmh5cG90KG0ueCAtIG0uYW5jaG9yWCwgbS56IC0gbS5hbmNob3JaKSA+IDAuNjUgfHwgbS5ob3BZID4gMC4xMikge1xuICAgICAgICBtLmFuY2hvclggPSBtLng7XG4gICAgICAgIG0uYW5jaG9yWiA9IG0uejtcbiAgICAgICAgbS5zdHVja1RpbWVyID0gMDtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIG0uc3R1Y2tUaW1lciArPSBkdDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBTdWJzdGVwcGVkIHBoeXNpY3MgbG9vcCBwcmV2ZW50cyB0dW5uZWxpbmchXG4gICAgY29uc3Qgc3ViRHQgPSBkdCAvIFNVQlNURVBTO1xuICAgIGNvbnN0IHJlbW92ZWRJZHMgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgICBmb3IgKGxldCBzID0gMDsgcyA8IFNVQlNURVBTOyBzKyspIHtcbiAgICAgIGZvciAoY29uc3QgbSBvZiB0aGlzLm1hcmJsZXMpIHtcbiAgICAgICAgaWYgKHJlbW92ZWRJZHMuaGFzKG0uaWQpKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgcmVtb3ZlUmVhc29uID0gdGhpcy5zdGVwTWFyYmxlU3ViKG0sIHN1YkR0KTtcbiAgICAgICAgaWYgKHJlbW92ZVJlYXNvbiAhPT0gbnVsbCkge1xuICAgICAgICAgIHJlbW92ZWRJZHMuYWRkKG0uaWQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgYm91bmRlZCBuby1wcm9ncmVzcyAvIHRvdGFsIGxpZmVzcGFuIGV4cGlyeSBpbmRpdmlkdWFsbHlcbiAgICBmb3IgKGNvbnN0IG0gb2YgdGhpcy5tYXJibGVzKSB7XG4gICAgICBpZiAocmVtb3ZlZElkcy5oYXMobS5pZCkpIGNvbnRpbnVlO1xuICAgICAgaWYgKG0uYWdlID49IE1BWF9NQVJCTEVfTElGRVNQQU4gfHwgbS50aW1lU2luY2VFbmVteUhpdCA+PSBNQVhfTk9fRU5FTVlfSElUX1RJTUUgfHwgbS5zdHVja1RpbWVyID49IE1BWF9TVFVDS19USU1FKSB7XG4gICAgICAgIHJlbW92ZWRJZHMuYWRkKG0uaWQpO1xuICAgICAgICB0aGlzLmNiLm9uU3BhcmsoeyB4OiBtLngsIHk6IG0uaG9wWSArIDAuMzUsIHo6IG0ueiwgY29sb3I6IDB4N2VmN2VjLCBjb3VudDogOCB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAocmVtb3ZlZElkcy5zaXplID4gMCkge1xuICAgICAgdGhpcy5tYXJibGVzID0gdGhpcy5tYXJibGVzLmZpbHRlcigobSkgPT4gIXJlbW92ZWRJZHMuaGFzKG0uaWQpKTtcbiAgICAgIHRoaXMuY2Iub25IdWREaXJ0eSgpO1xuICAgIH1cblxuICAgIC8vIFJlY29yZCBnbG93aW5nIHRyYWlsIHBvaW50cyBmb3IgYWN0aXZlIG1hcmJsZXNcbiAgICBmb3IgKGNvbnN0IG0gb2YgdGhpcy5tYXJibGVzKSB7XG4gICAgICBtLnRyYWlsLnB1c2goe1xuICAgICAgICB4OiBtLngsXG4gICAgICAgIHk6IG0uaG9wWSArIG0ucmFkaXVzLFxuICAgICAgICB6OiBtLnosXG4gICAgICB9KTtcbiAgICAgIGlmIChtLnRyYWlsLmxlbmd0aCA+IDEwKSBtLnRyYWlsLnNoaWZ0KCk7XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIGVuZW1pZXNcbiAgICB0aGlzLnN0ZXBFbmVtaWVzKGR0KTtcblxuICAgIC8vIENoZWNrIHN0YWdlIGNvbXBsZXRpb24gb3IgZGVmZWF0XG4gICAgaWYgKHRoaXMubGl2ZXMgPD0gMCkge1xuICAgICAgdGhpcy5saXZlcyA9IDA7XG4gICAgICB0aGlzLnNldFNjcmVlbignZ2FtZW92ZXInKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBhbGl2ZUNvdW50ID0gdGhpcy5lbmVtaWVzLnJlZHVjZSgoYWNjLCBlKSA9PiBhY2MgKyAoZS5hbGl2ZSA/IDEgOiAwKSwgMCk7XG4gICAgaWYgKGFsaXZlQ291bnQgPT09IDApIHtcbiAgICAgIHRoaXMuY2Iub25Tb3VuZCgnc3RhZ2VfY2xlYXInLCAwLjY1KTtcbiAgICAgIHRoaXMuc2NvcmUgKz0gMTUwICogKHRoaXMuc3RhZ2VJbmRleCArIDEpO1xuICAgICAgaWYgKHRoaXMuc3RhZ2VJbmRleCA+PSBDSEFQVEVSU1swXS5zdGFnZXMubGVuZ3RoIC0gMSkge1xuICAgICAgICB0aGlzLnJlc2V0TWFyYmxlcygpO1xuICAgICAgICB0aGlzLnNldFNjcmVlbigndmljdG9yeScpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5kcmFmdENob2ljZXMgPSBnZXREcmFmdENob2ljZXNGb3JCcmVhayh0aGlzLnN0YWdlSW5kZXgpO1xuICAgICAgICB0aGlzLnJlc2V0TWFyYmxlcygpO1xuICAgICAgICB0aGlzLnNldFNjcmVlbignZHJhZnQnKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN0ZXBNYXJibGVTdWIobTogTWFyYmxlU3RhdGUsIGR0OiBudW1iZXIpOiAnZHJhaW4nIHwgJ2xhdmEnIHwgbnVsbCB7XG4gICAgLy8gU2xvcGUgZ3Jhdml0eSBwdWxscyBtYXJibGUgdG93YXJkICt6IChkb3duIHRoZSBib2FyZClcbiAgICBtLnZ6ICs9IEJPQVJELlNMT1BFX0dSQVZJVFkgKiBkdDtcblxuICAgIC8vIFZlcnRpY2FsIGhvcCBhcmMgKGZyb20gU3ByaW5nIFJhbXAgXHUyMDE0IHN0cmljdGx5IHNlcGFyYXRlIGZyb20gYm9hcmQtcGxhbmUgdHJhdmVsISlcbiAgICBpZiAobS5ob3BZID4gMCB8fCBtLnZ5ICE9PSAwKSB7XG4gICAgICBtLmhvcFkgKz0gbS52eSAqIGR0O1xuICAgICAgbS52eSAtPSAyNi4wICogZHQ7XG4gICAgICBpZiAobS5ob3BZIDw9IDApIHtcbiAgICAgICAgbS5ob3BZID0gMDtcbiAgICAgICAgbS52eSA9IDA7XG4gICAgICAgIHRoaXMuY2Iub25TcGFyayh7IHg6IG0ueCwgeTogMC4xNSwgejogbS56LCBjb2xvcjogMHhlNmQ1YjgsIGNvdW50OiA2IH0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEdlbnRsZSBhaXIvc3RvbmUgZHJhZ1xuICAgIGNvbnN0IGRyYWcgPSBNYXRoLnBvdygwLjk5MiwgZHQgKiA2MCk7XG4gICAgbS52eCAqPSBkcmFnO1xuICAgIG0udnogKj0gZHJhZztcblxuICAgIC8vIENsYW1wIG1heCBzcGVlZFxuICAgIGNvbnN0IHNwZCA9IE1hdGguaHlwb3QobS52eCwgbS52eik7XG4gICAgaWYgKHNwZCA+IEJPQVJELk1BWF9TUEVFRCkge1xuICAgICAgY29uc3QgcyA9IEJPQVJELk1BWF9TUEVFRCAvIHNwZDtcbiAgICAgIG0udnggKj0gcztcbiAgICAgIG0udnogKj0gcztcbiAgICB9XG5cbiAgICBtLnggKz0gbS52eCAqIGR0O1xuICAgIG0ueiArPSBtLnZ6ICogZHQ7XG4gICAgbS5zcGluQW5nbGUgKz0gc3BkICogZHQgKiAyLjI7XG5cbiAgICAvLyBXYWxsIGNvbGxpc2lvbnNcbiAgICBmb3IgKGNvbnN0IHcgb2YgdGhpcy53YWxscykge1xuICAgICAgY29uc3QgaGl0ID0gdGhpcy5jb2xsaWRlQ2lyY2xlU2VnbWVudChtLCB3LmF4LCB3LmF6LCB3LmJ4LCB3LmJ6LCAwLjEyLCB3LnJlc3RpdHV0aW9uLCAwLCAwLCAnd2FsbCcpO1xuICAgICAgaWYgKGhpdCAmJiB3LmlzVG9wV2FsbCkge1xuICAgICAgICBpZiAoTWF0aC5hYnMobS52eCkgPCAwLjc1KSB7XG4gICAgICAgICAgbS50b3BXYWxsVmVydGljYWxIaXRzICs9IDE7XG4gICAgICAgICAgaWYgKG0udG9wV2FsbFZlcnRpY2FsSGl0cyA+PSAyKSB7XG4gICAgICAgICAgICBjb25zdCBzaWduID0gKG0uaWQgKyBtLnRvcFdhbGxWZXJ0aWNhbEhpdHMpICUgMiA9PT0gMCA/IDEgOiAtMTtcbiAgICAgICAgICAgIG0udnggKz0gc2lnbiAqIDIuNDtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAoTWF0aC5hYnMobS52eCkgPj0gMS4yKSB7XG4gICAgICAgICAgbS50b3BXYWxsVmVydGljYWxIaXRzID0gMDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFBsYWNlZCBkZXZpY2UgaW50ZXJhY3Rpb25zXG4gICAgY29uc3QgbWVsdGVkID0gdGhpcy5jb2xsaWRlRGV2aWNlcyhtLCBkdCk7XG4gICAgaWYgKG1lbHRlZCkgcmV0dXJuICdsYXZhJztcblxuICAgIC8vIEVuZW15IGNvbGxpc2lvbnNcbiAgICB0aGlzLmNvbGxpZGVFbmVtaWVzKG0pO1xuXG4gICAgLy8gT3JkaW5hcnkgZHJhaW4gYXQgYm90dG9tIC0+IHJlY3ljbGUgdGhpcyBzaW5nbGUgbWFyYmxlIGNsZWFubHksIG5vIHNjb3JlL2hlYWx0aCBwZW5hbHR5XG4gICAgaWYgKG0ueiA+IEJPQVJELkRSQUlOX1opIHtcbiAgICAgIHJldHVybiAnZHJhaW4nO1xuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIHByaXZhdGUgY29sbGlkZUNpcmNsZVNlZ21lbnQoXG4gICAgbTogTWFyYmxlU3RhdGUsXG4gICAgYXg6IG51bWJlcixcbiAgICBhejogbnVtYmVyLFxuICAgIGJ4OiBudW1iZXIsXG4gICAgYno6IG51bWJlcixcbiAgICBzZWdSYWRpdXM6IG51bWJlcixcbiAgICByZXN0aXR1dGlvbjogbnVtYmVyLFxuICAgIHNlZ1Z4OiBudW1iZXIsXG4gICAgc2VnVno6IG51bWJlcixcbiAgICBzb3VuZFRhZzogc3RyaW5nXG4gICk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IGFieCA9IGJ4IC0gYXg7XG4gICAgY29uc3QgYWJ6ID0gYnogLSBhejtcbiAgICBjb25zdCBhYkxlblNxID0gYWJ4ICogYWJ4ICsgYWJ6ICogYWJ6O1xuICAgIGNvbnN0IHQgPSBhYkxlblNxID4gMWUtNiA/IE1hdGgubWF4KDAsIE1hdGgubWluKDEsICgobS54IC0gYXgpICogYWJ4ICsgKG0ueiAtIGF6KSAqIGFieikgLyBhYkxlblNxKSkgOiAwO1xuICAgIGNvbnN0IGN4ID0gYXggKyBhYnggKiB0O1xuICAgIGNvbnN0IGN6ID0gYXogKyBhYnogKiB0O1xuICAgIGNvbnN0IGR4ID0gbS54IC0gY3g7XG4gICAgY29uc3QgZHogPSBtLnogLSBjejtcbiAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHopO1xuICAgIGNvbnN0IG1pbkRpc3QgPSBtLnJhZGl1cyArIHNlZ1JhZGl1cztcbiAgICBpZiAoZGlzdCA8IG1pbkRpc3QgJiYgZGlzdCA+IDFlLTYpIHtcbiAgICAgIGNvbnN0IG54ID0gZHggLyBkaXN0O1xuICAgICAgY29uc3QgbnogPSBkeiAvIGRpc3Q7XG4gICAgICBtLnggPSBjeCArIG54ICogbWluRGlzdDtcbiAgICAgIG0ueiA9IGN6ICsgbnogKiBtaW5EaXN0O1xuXG4gICAgICBjb25zdCByZWxWeCA9IG0udnggLSBzZWdWeDtcbiAgICAgIGNvbnN0IHJlbFZ6ID0gbS52eiAtIHNlZ1Z6O1xuICAgICAgY29uc3Qgdm4gPSByZWxWeCAqIG54ICsgcmVsVnogKiBuejtcbiAgICAgIGlmICh2biA8IDApIHtcbiAgICAgICAgbS52eCAtPSAoMSArIHJlc3RpdHV0aW9uKSAqIHZuICogbng7XG4gICAgICAgIG0udnogLT0gKDEgKyByZXN0aXR1dGlvbikgKiB2biAqIG56O1xuICAgICAgICBpZiAoTWF0aC5hYnModm4pID4gMi44KSB7XG4gICAgICAgICAgdGhpcy5jYi5vblNvdW5kKHNvdW5kVGFnLCAwLjMyKTtcbiAgICAgICAgICBpZiAoc291bmRUYWcgPT09ICd3YWxsJykge1xuICAgICAgICAgICAgdGhpcy5jYi5vblNwYXJrKHsgeDogY3gsIHk6IDAuMzUsIHo6IGN6LCBjb2xvcjogMHhmZmU0YTgsIGNvdW50OiA0IH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRQYWRkbGVDZW50ZXIoZDogUGxhY2VkRGV2aWNlKTogVmVjMiB7XG4gICAgY29uc3QgYmFzZSA9IHRpbGVUb1dvcmxkKGQuY29sLCBkLnJvdyk7XG4gICAgY29uc3Qgb2Zmc2V0ID0gTWF0aC5zaW4oZC5zbGlkZVBoYXNlKSAqIDEuMzU7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IE1hdGgubWF4KC1CT0FSRC5IQUxGX1cgKyAxLjEsIE1hdGgubWluKEJPQVJELkhBTEZfVyAtIDEuMSwgYmFzZS54ICsgb2Zmc2V0KSksXG4gICAgICB6OiBiYXNlLnosXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgcmVjb3JkRGV2aWNlVHJpZ2dlcihtOiBNYXJibGVTdGF0ZSwgZGV2aWNlSWQ6IG51bWJlcik6IG51bWJlciB7XG4gICAgaWYgKG0ubGFzdERldmljZUlkID09PSBkZXZpY2VJZCkge1xuICAgICAgbS5zYW1lRGV2aWNlQ291bnQgKz0gMTtcbiAgICB9IGVsc2Uge1xuICAgICAgbS5sYXN0RGV2aWNlSWQgPSBkZXZpY2VJZDtcbiAgICAgIG0uc2FtZURldmljZUNvdW50ID0gMTtcbiAgICB9XG4gICAgcmV0dXJuIG0uc2FtZURldmljZUNvdW50O1xuICB9XG5cbiAgcHJpdmF0ZSBjb2xsaWRlRGV2aWNlcyhtOiBNYXJibGVTdGF0ZSwgZHQ6IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGNvbnN0IG5leHRJbnNpZGUgPSBuZXcgU2V0PG51bWJlcj4oKTtcblxuICAgIGZvciAoY29uc3QgZCBvZiB0aGlzLmRldmljZXMpIHtcbiAgICAgIGNvbnN0IHBvcyA9IHRpbGVUb1dvcmxkKGQuY29sLCBkLnJvdyk7XG4gICAgICBjb25zdCB3YXNJbnNpZGUgPSBtLmluc2lkZURldmljZUlkcy5oYXMoZC5pZCk7XG4gICAgICBjb25zdCBjZCA9IG0uZGV2aWNlQ29vbGRvd25zLmdldChkLmlkKSA/PyAwO1xuXG4gICAgICBpZiAoZC5raW5kID09PSAnYnVtcGVyJykge1xuICAgICAgICBjb25zdCBkeCA9IG0ueCAtIHBvcy54O1xuICAgICAgICBjb25zdCBkeiA9IG0ueiAtIHBvcy56O1xuICAgICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHopO1xuICAgICAgICBjb25zdCBtaW5EaXN0ID0gbS5yYWRpdXMgKyAwLjY4O1xuICAgICAgICBpZiAoZGlzdCA8IG1pbkRpc3QgJiYgbS5ob3BZIDwgMS4xKSB7XG4gICAgICAgICAgY29uc3QgbnggPSBkaXN0ID4gMWUtNSA/IGR4IC8gZGlzdCA6IDA7XG4gICAgICAgICAgY29uc3QgbnogPSBkaXN0ID4gMWUtNSA/IGR6IC8gZGlzdCA6IDE7XG4gICAgICAgICAgLy8gQ2xlYXIgc2VwYXJhdGlvbiBvdXRzaWRlIGJ1bXBlciByYWRpdXNcbiAgICAgICAgICBtLnggPSBwb3MueCArIG54ICogKG1pbkRpc3QgKyAwLjAyKTtcbiAgICAgICAgICBtLnogPSBwb3MueiArIG56ICogKG1pbkRpc3QgKyAwLjAyKTtcblxuICAgICAgICAgIGlmIChjZCA8PSAwKSB7XG4gICAgICAgICAgICBjb25zdCByZXBlYXQgPSB0aGlzLnJlY29yZERldmljZVRyaWdnZXIobSwgZC5pZCk7XG4gICAgICAgICAgICBsZXQgYnggPSBueDtcbiAgICAgICAgICAgIGxldCBieiA9IG56O1xuICAgICAgICAgICAgLy8gRGV0ZXJtaW5pc3RpYyBvZmYtYXhpcyBlc2NhcGUgaWYgYm91bmNpbmcgdmVydGljYWxseSBvbiBzYW1lIGJ1bXBlciByZXBlYXRlZGx5XG4gICAgICAgICAgICBpZiAocmVwZWF0ID49IDIgJiYgTWF0aC5hYnMoYngpIDwgMC4yNSkge1xuICAgICAgICAgICAgICBjb25zdCBzaWduID0gTWF0aC5hYnMoZHgpID4gMC4wMyA/IE1hdGguc2lnbihkeCkgOiAoKG0uaWQgKyBkLmlkICsgcmVwZWF0KSAlIDIgPT09IDAgPyAxIDogLTEpO1xuICAgICAgICAgICAgICBieCArPSBzaWduICogMC4zMDtcbiAgICAgICAgICAgICAgY29uc3QgYmwgPSBNYXRoLmh5cG90KGJ4LCBieik7XG4gICAgICAgICAgICAgIGJ4IC89IGJsO1xuICAgICAgICAgICAgICBieiAvPSBibDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNvbnN0IGN1clNwZCA9IE1hdGguaHlwb3QobS52eCwgbS52eik7XG4gICAgICAgICAgICBjb25zdCBuZXh0U3BkID0gTWF0aC5taW4oQk9BUkQuTUFYX1NQRUVELCBNYXRoLm1heCgxNi41LCBjdXJTcGQgKiAxLjI1KSk7XG4gICAgICAgICAgICBtLnZ4ID0gYnggKiBuZXh0U3BkO1xuICAgICAgICAgICAgbS52eiA9IGJ6ICogbmV4dFNwZDtcbiAgICAgICAgICAgIG0uZGV2aWNlQ29vbGRvd25zLnNldChkLmlkLCAwLjA4KTtcbiAgICAgICAgICAgIGQucHVsc2UgPSAxLjA7XG4gICAgICAgICAgICB0aGlzLnNjb3JlICs9IDE1O1xuICAgICAgICAgICAgdGhpcy5jYi5vblNvdW5kKCdidW1wZXInLCAwLjYpO1xuICAgICAgICAgICAgdGhpcy5jYi5vblNwYXJrKHsgeDogcG9zLnggKyBueCAqIDAuNiwgeTogMC42NSwgejogcG9zLnogKyBueiAqIDAuNiwgY29sb3I6IDB4NGRmNWUyLCBjb3VudDogMTIgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGQua2luZCA9PT0gJ3BhZGRsZScpIHtcbiAgICAgICAgLy8gUGxhY2VhYmxlIHNpZGV3YXlzLW1vdmluZyBjbG9ja3dvcmsgZGVmbGVjdG9yIGNvbnRyYXB0aW9uIChrZXB0IGludGFjdCEpXG4gICAgICAgIGNvbnN0IHBjID0gdGhpcy5nZXRQYWRkbGVDZW50ZXIoZCk7XG4gICAgICAgIGNvbnN0IHNsaWRlVmVsWCA9IE1hdGguY29zKGQuc2xpZGVQaGFzZSkgKiAxLjM1ICogMi4xNTtcbiAgICAgICAgaWYgKG0uaG9wWSA8IDAuODUpIHtcbiAgICAgICAgICBjb25zdCBoaXQgPSB0aGlzLmNvbGxpZGVDaXJjbGVTZWdtZW50KFxuICAgICAgICAgICAgbSxcbiAgICAgICAgICAgIHBjLnggLSAwLjc4LFxuICAgICAgICAgICAgcGMueixcbiAgICAgICAgICAgIHBjLnggKyAwLjc4LFxuICAgICAgICAgICAgcGMueixcbiAgICAgICAgICAgIDAuMjYsXG4gICAgICAgICAgICAxLjA1LFxuICAgICAgICAgICAgc2xpZGVWZWxYLFxuICAgICAgICAgICAgMCxcbiAgICAgICAgICAgICdidW1wZXInXG4gICAgICAgICAgKTtcbiAgICAgICAgICBpZiAoaGl0ICYmIGNkIDw9IDApIHtcbiAgICAgICAgICAgIGNvbnN0IHJlcGVhdCA9IHRoaXMucmVjb3JkRGV2aWNlVHJpZ2dlcihtLCBkLmlkKTtcbiAgICAgICAgICAgIGQucHVsc2UgPSAxLjA7XG4gICAgICAgICAgICBtLnZ4ICs9IHNsaWRlVmVsWCAqIDAuNjU7XG4gICAgICAgICAgICBpZiAocmVwZWF0ID49IDIgJiYgTWF0aC5hYnMobS52eCkgPCAxLjIpIHtcbiAgICAgICAgICAgICAgY29uc3Qgc2lnbiA9IChtLmlkICsgZC5pZCArIHJlcGVhdCkgJSAyID09PSAwID8gMSA6IC0xO1xuICAgICAgICAgICAgICBtLnZ4ICs9IHNpZ24gKiAyLjY7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBtLmRldmljZUNvb2xkb3ducy5zZXQoZC5pZCwgMC4wOCk7XG4gICAgICAgICAgICB0aGlzLmNiLm9uU3BhcmsoeyB4OiBtLngsIHk6IDAuNDUsIHo6IG0ueiwgY29sb3I6IDB4ZmZkMjY4LCBjb3VudDogOSB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoZC5raW5kID09PSAnd2luZCcpIHtcbiAgICAgICAgY29uc3QgZGlyID0gcm90YXRpb25Ub0RpcihkLnJvdGF0aW9uKTtcbiAgICAgICAgY29uc3QgcnggPSBtLnggLSBwb3MueDtcbiAgICAgICAgY29uc3QgcnogPSBtLnogLSBwb3MuejtcbiAgICAgICAgY29uc3QgYWxvbmcgPSByeCAqIGRpci54ICsgcnogKiBkaXIuejtcbiAgICAgICAgY29uc3QgcGVycCA9IE1hdGguYWJzKC1yeCAqIGRpci56ICsgcnogKiBkaXIueCk7XG4gICAgICAgIGlmIChhbG9uZyA+IC0wLjk1ICYmIGFsb25nIDwgMi4zNSAmJiBwZXJwIDwgMS4wNSkge1xuICAgICAgICAgIG0udnggKz0gZGlyLnggKiAzNi4wICogZHQ7XG4gICAgICAgICAgbS52eiArPSBkaXIueiAqIDM2LjAgKiBkdDtcbiAgICAgICAgICBpZiAoZC5wdWxzZSA8IDAuMjUpIHtcbiAgICAgICAgICAgIGQucHVsc2UgPSAwLjg7XG4gICAgICAgICAgICB0aGlzLmNiLm9uU291bmQoJ3dpbmQnLCAwLjM1KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoZC5raW5kID09PSAnbGF2YScpIHtcbiAgICAgICAgY29uc3QgaW5Gb290cHJpbnQgPSBNYXRoLmFicyhtLnggLSBwb3MueCkgPCAwLjgyICYmIE1hdGguYWJzKG0ueiAtIHBvcy56KSA8IDAuODI7XG4gICAgICAgIGlmIChpbkZvb3RwcmludCkgbmV4dEluc2lkZS5hZGQoZC5pZCk7XG4gICAgICAgIGlmIChpbkZvb3RwcmludCAmJiAhd2FzSW5zaWRlICYmIG0uaG9wWSA8IDAuMjIgJiYgY2QgPD0gMCkge1xuICAgICAgICAgIG0uZGV2aWNlQ29vbGRvd25zLnNldChkLmlkLCAxLjIpO1xuICAgICAgICAgIGQucHVsc2UgPSAxLjA7XG4gICAgICAgICAgdGhpcy5saXZlcyA9IE1hdGgubWF4KDAsIHRoaXMubGl2ZXMgLSAxKTtcbiAgICAgICAgICB0aGlzLnNjcmVlblNoYWtlID0gMC42NTtcbiAgICAgICAgICB0aGlzLmNiLm9uU291bmQoJ2xhdmEnLCAwLjcpO1xuICAgICAgICAgIHRoaXMuY2Iub25TcGFyayh7IHg6IG0ueCwgeTogMC4yNSwgejogbS56LCBjb2xvcjogMHhmZjVhMjIsIGNvdW50OiAyMiB9KTtcbiAgICAgICAgICB0aGlzLmNiLm9uRmxvYXRpbmdDdWUoe1xuICAgICAgICAgICAgeDogcG9zLngsXG4gICAgICAgICAgICB5OiAxLjAsXG4gICAgICAgICAgICB6OiBwb3MueixcbiAgICAgICAgICAgIHRleHQ6IFVJX1RFWFRbdGhpcy5sYW5nXS5sYXZhSGF6YXJkLFxuICAgICAgICAgICAgY29sb3I6ICcjZmY2YjM1JyxcbiAgICAgICAgICAgIGxpZmU6IDEuMSxcbiAgICAgICAgICAgIG1heExpZmU6IDEuMSxcbiAgICAgICAgICB9KTtcbiAgICAgICAgICAvLyBNZWx0ICYgcmVjeWNsZSBvbmx5IHRoaXMgbWFyYmxlXG4gICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoZC5raW5kID09PSAncmFtcCcpIHtcbiAgICAgICAgLy8gU3ByaW5nIHJhbXA6IGNvbnRhY3QtZW50cnkgKyBjb29sZG93biArIGZvb3RwcmludCB0cmFja2luZywgcHJlc2VydmluZyBmb3J3YXJkL3NpZGUgYm9hcmQtcGxhbmUgbW90aW9uIVxuICAgICAgICBjb25zdCBpbkZvb3RwcmludCA9IE1hdGguYWJzKG0ueCAtIHBvcy54KSA8IDAuNzYgJiYgTWF0aC5hYnMobS56IC0gcG9zLnopIDwgMC43NjtcbiAgICAgICAgaWYgKGluRm9vdHByaW50KSBuZXh0SW5zaWRlLmFkZChkLmlkKTtcblxuICAgICAgICBpZiAoaW5Gb290cHJpbnQgJiYgIXdhc0luc2lkZSAmJiBtLmhvcFkgPCAwLjI1ICYmIGNkIDw9IDApIHtcbiAgICAgICAgICBjb25zdCByZXBlYXQgPSB0aGlzLnJlY29yZERldmljZVRyaWdnZXIobSwgZC5pZCk7XG4gICAgICAgICAgY29uc3QgZGlyID0gcm90YXRpb25Ub0RpcihkLnJvdGF0aW9uKTtcbiAgICAgICAgICBjb25zdCBwZXJwWCA9IC1kaXIuejtcbiAgICAgICAgICBjb25zdCBwZXJwWiA9IGRpci54O1xuXG4gICAgICAgICAgY29uc3QgdkFsb25nID0gbS52eCAqIGRpci54ICsgbS52eiAqIGRpci56O1xuICAgICAgICAgIGxldCB2UGVycCA9IG0udnggKiBwZXJwWCArIG0udnogKiBwZXJwWjtcblxuICAgICAgICAgIC8vIEtlZXAgbWVhbmluZ2Z1bCBmb3J3YXJkL3NpZGV3YXlzIG1vdGlvbiBvbiBib2FyZCBwbGFuZTsgYm9vc3QgYWxvbmcgcmFtcCBkaXJlY3Rpb25cbiAgICAgICAgICBjb25zdCBib29zdGVkQWxvbmcgPSBNYXRoLm1heChcbiAgICAgICAgICAgIDE0LjUsXG4gICAgICAgICAgICBNYXRoLm1pbihCT0FSRC5NQVhfU1BFRUQgKiAwLjksIE1hdGgubWF4KHZBbG9uZyAqIDEuMTIsIE1hdGguYWJzKHZBbG9uZykgKiAwLjk1KSlcbiAgICAgICAgICApO1xuXG4gICAgICAgICAgLy8gRGV0ZXJtaW5pc3RpYyBvZmYtYXhpcyBlc2NhcGUgaWYgcmVwZWF0aW5nIHNhbWUtbGFuZSBzYW1lLWRldmljZSBwaW5nLXBvbmdcbiAgICAgICAgICBpZiAocmVwZWF0ID49IDIgJiYgTWF0aC5hYnModlBlcnApIDwgMS41KSB7XG4gICAgICAgICAgICBjb25zdCBvZmZzZXQgPSAobS54IC0gcG9zLngpICogcGVycFggKyAobS56IC0gcG9zLnopICogcGVycFo7XG4gICAgICAgICAgICBjb25zdCBzaWduID0gTWF0aC5hYnMob2Zmc2V0KSA+IDAuMDQgPyBNYXRoLnNpZ24ob2Zmc2V0KSA6ICgobS5pZCArIGQuaWQgKyByZXBlYXQpICUgMiA9PT0gMCA/IDEgOiAtMSk7XG4gICAgICAgICAgICB2UGVycCArPSBzaWduICogKDIuNiArIDAuNiAqIE1hdGgubWluKDMsIHJlcGVhdCAtIDIpKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBtLnZ4ID0gZGlyLnggKiBib29zdGVkQWxvbmcgKyBwZXJwWCAqIHZQZXJwO1xuICAgICAgICAgIG0udnogPSBkaXIueiAqIGJvb3N0ZWRBbG9uZyArIHBlcnBaICogdlBlcnA7XG5cbiAgICAgICAgICAvLyBWZXJ0aWNhbCBwb3AgaXMgc2VwYXJhdGUgZnJvbSBib2FyZC1wbGFuZSB0cmF2ZWxcbiAgICAgICAgICBtLmhvcFkgPSAwLjI4O1xuICAgICAgICAgIG0udnkgPSAxMS4yO1xuICAgICAgICAgIG0uZGV2aWNlQ29vbGRvd25zLnNldChkLmlkLCAwLjM1KTtcblxuICAgICAgICAgIGQucHVsc2UgPSAxLjA7XG4gICAgICAgICAgdGhpcy5jYi5vblNvdW5kKCdyYW1wJywgMC42Mik7XG4gICAgICAgICAgdGhpcy5jYi5vblNwYXJrKHsgeDogcG9zLngsIHk6IDAuNSwgejogcG9zLnosIGNvbG9yOiAweGZmZDc1ZSwgY291bnQ6IDE0IH0pO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGQua2luZCA9PT0gJ3BvcnRhbCcgJiYgZC5leGl0Q29sICE9PSB1bmRlZmluZWQgJiYgZC5leGl0Um93ICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgY29uc3QgcG9zQiA9IHRpbGVUb1dvcmxkKGQuZXhpdENvbCwgZC5leGl0Um93KTtcbiAgICAgICAgY29uc3QgZGlzdEEgPSBNYXRoLmh5cG90KG0ueCAtIHBvcy54LCBtLnogLSBwb3Mueik7XG4gICAgICAgIGNvbnN0IGRpc3RCID0gTWF0aC5oeXBvdChtLnggLSBwb3NCLngsIG0ueiAtIHBvc0Iueik7XG4gICAgICAgIGNvbnN0IGluRm9vdHByaW50ID0gZGlzdEEgPCAwLjY4IHx8IGRpc3RCIDwgMC42ODtcbiAgICAgICAgaWYgKGluRm9vdHByaW50KSBuZXh0SW5zaWRlLmFkZChkLmlkKTtcblxuICAgICAgICBpZiAoaW5Gb290cHJpbnQgJiYgIXdhc0luc2lkZSAmJiBjZCA8PSAwKSB7XG4gICAgICAgICAgY29uc3QgcmVwZWF0ID0gdGhpcy5yZWNvcmREZXZpY2VUcmlnZ2VyKG0sIGQuaWQpO1xuICAgICAgICAgIGNvbnN0IGRpciA9IHJvdGF0aW9uVG9EaXIoZC5yb3RhdGlvbik7XG4gICAgICAgICAgY29uc3Qgc3BkID0gTWF0aC5tYXgoMTQuNSwgTWF0aC5oeXBvdChtLnZ4LCBtLnZ6KSk7XG4gICAgICAgICAgY29uc3QgbnVkZ2UgPSByZXBlYXQgPj0gMiA/ICgobS5pZCArIGQuaWQgKyByZXBlYXQpICUgMiA9PT0gMCA/IDIuMiA6IC0yLjIpIDogMDtcbiAgICAgICAgICBjb25zdCBwZXJwWCA9IC1kaXIuejtcbiAgICAgICAgICBjb25zdCBwZXJwWiA9IGRpci54O1xuXG4gICAgICAgICAgaWYgKGRpc3RBIDwgMC42OCkge1xuICAgICAgICAgICAgbS54ID0gcG9zQi54ICsgZGlyLnggKiAwLjc4O1xuICAgICAgICAgICAgbS56ID0gcG9zQi56ICsgZGlyLnogKiAwLjc4O1xuICAgICAgICAgICAgbS52eCA9IGRpci54ICogc3BkICsgbS52eCAqIDAuMiArIHBlcnBYICogbnVkZ2U7XG4gICAgICAgICAgICBtLnZ6ID0gZGlyLnogKiBzcGQgKyBtLnZ6ICogMC4yICsgcGVycFogKiBudWRnZTtcbiAgICAgICAgICAgIG0uZGV2aWNlQ29vbGRvd25zLnNldChkLmlkLCAwLjU1KTtcbiAgICAgICAgICAgIG0udHJhaWwgPSBbXTtcbiAgICAgICAgICAgIGQucHVsc2UgPSAxLjA7XG4gICAgICAgICAgICB0aGlzLmNiLm9uU291bmQoJ3BvcnRhbCcsIDAuNik7XG4gICAgICAgICAgICB0aGlzLmNiLm9uU3BhcmsoeyB4OiBwb3MueCwgeTogMC41LCB6OiBwb3MueiwgY29sb3I6IDB4YTY3NWZmLCBjb3VudDogMTIgfSk7XG4gICAgICAgICAgICB0aGlzLmNiLm9uU3BhcmsoeyB4OiBwb3NCLngsIHk6IDAuNSwgejogcG9zQi56LCBjb2xvcjogMHg0ZmY1ZTYsIGNvdW50OiAxNCB9KTtcbiAgICAgICAgICB9IGVsc2UgaWYgKGRpc3RCIDwgMC42OCkge1xuICAgICAgICAgICAgbS54ID0gcG9zLnggLSBkaXIueCAqIDAuNzg7XG4gICAgICAgICAgICBtLnogPSBwb3MueiAtIGRpci56ICogMC43ODtcbiAgICAgICAgICAgIG0udnggPSAtZGlyLnggKiBzcGQgKyBtLnZ4ICogMC4yICsgcGVycFggKiBudWRnZTtcbiAgICAgICAgICAgIG0udnogPSAtZGlyLnogKiBzcGQgKyBtLnZ6ICogMC4yICsgcGVycFogKiBudWRnZTtcbiAgICAgICAgICAgIG0uZGV2aWNlQ29vbGRvd25zLnNldChkLmlkLCAwLjU1KTtcbiAgICAgICAgICAgIG0udHJhaWwgPSBbXTtcbiAgICAgICAgICAgIGQucHVsc2UgPSAxLjA7XG4gICAgICAgICAgICB0aGlzLmNiLm9uU291bmQoJ3BvcnRhbCcsIDAuNik7XG4gICAgICAgICAgICB0aGlzLmNiLm9uU3BhcmsoeyB4OiBwb3NCLngsIHk6IDAuNSwgejogcG9zQi56LCBjb2xvcjogMHhhNjc1ZmYsIGNvdW50OiAxMiB9KTtcbiAgICAgICAgICAgIHRoaXMuY2Iub25TcGFyayh7IHg6IHBvcy54LCB5OiAwLjUsIHo6IHBvcy56LCBjb2xvcjogMHg0ZmY1ZTYsIGNvdW50OiAxNCB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBtLmluc2lkZURldmljZUlkcyA9IG5leHRJbnNpZGU7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcHJpdmF0ZSBjb2xsaWRlRW5lbWllcyhtOiBNYXJibGVTdGF0ZSk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgZSBvZiB0aGlzLmVuZW1pZXMpIHtcbiAgICAgIGlmICghZS5hbGl2ZSkgY29udGludWU7XG4gICAgICBjb25zdCBkeCA9IG0ueCAtIGUueDtcbiAgICAgIGNvbnN0IGR6ID0gbS56IC0gZS56O1xuICAgICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHgsIGR6KTtcbiAgICAgIGNvbnN0IG1pbkRpc3QgPSBtLnJhZGl1cyArIGUucmFkaXVzO1xuICAgICAgaWYgKGRpc3QgPCBtaW5EaXN0ICYmIGRpc3QgPiAxZS01KSB7XG4gICAgICAgIGNvbnN0IG54ID0gZHggLyBkaXN0O1xuICAgICAgICBjb25zdCBueiA9IGR6IC8gZGlzdDtcbiAgICAgICAgLy8gU2VwYXJhdGUgbWFyYmxlIGZyb20gZW5lbXkgY2xlYW5seVxuICAgICAgICBtLnggPSBlLnggKyBueCAqIChtaW5EaXN0ICsgMC4wMSk7XG4gICAgICAgIG0ueiA9IGUueiArIG56ICogKG1pbkRpc3QgKyAwLjAxKTtcblxuICAgICAgICAvLyBSZWZsZWN0IG1hcmJsZSB2ZWxvY2l0eVxuICAgICAgICBjb25zdCB2biA9IG0udnggKiBueCArIG0udnogKiBuejtcbiAgICAgICAgaWYgKHZuIDwgMCkge1xuICAgICAgICAgIG0udnggLT0gMS44OCAqIHZuICogbng7XG4gICAgICAgICAgbS52eiAtPSAxLjg4ICogdm4gKiBuejtcbiAgICAgICAgfVxuICAgICAgICAvLyBFbnN1cmUgbGl2ZWx5IGJvdW5jZSBzcGVlZFxuICAgICAgICBjb25zdCBzcGQgPSBNYXRoLmh5cG90KG0udngsIG0udnopO1xuICAgICAgICBpZiAoc3BkIDwgMTAuNSkge1xuICAgICAgICAgIGNvbnN0IGJvb3N0ID0gMTAuNSAvIE1hdGgubWF4KDAuMSwgc3BkKTtcbiAgICAgICAgICBtLnZ4ICo9IGJvb3N0O1xuICAgICAgICAgIG0udnogKj0gYm9vc3Q7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBQcmV2ZW50IHBoYW50b20gZHVwbGljYXRlIGRhbWFnZSBvbiBvdmVybGFwcyB2aWEgcGVyLWJhbGwgcGVyLWVuZW15IGNvb2xkb3duXG4gICAgICAgIGNvbnN0IGVuZW15Q2QgPSBtLmVuZW15Q29vbGRvd25zLmdldChlLmlkKSA/PyAwO1xuICAgICAgICBpZiAoZW5lbXlDZCA+IDApIGNvbnRpbnVlO1xuXG4gICAgICAgIG0uZW5lbXlDb29sZG93bnMuc2V0KGUuaWQsIDAuMTYpO1xuICAgICAgICBtLnRpbWVTaW5jZUVuZW15SGl0ID0gMDtcblxuICAgICAgICBjb25zdCBpc0FpcmJvcm5lID0gbS5ob3BZID4gMC4zODtcblxuICAgICAgICAvLyBTaGllbGQgU29sZGllciBmcm9udCBjaGVjazogZnJvbnQgZmFjZSBpcyArWlxuICAgICAgICBpZiAoZS5raW5kID09PSAnc2hpZWxkJyAmJiAhaXNBaXJib3JuZSAmJiBueiA+IDAuNDgpIHtcbiAgICAgICAgICBlLnNoaWVsZEZsYXNoID0gMS4wO1xuICAgICAgICAgIHRoaXMuY2Iub25Tb3VuZCgnc2hpZWxkJywgMC42KTtcbiAgICAgICAgICB0aGlzLmNiLm9uU3BhcmsoeyB4OiBlLngsIHk6IDAuNiwgejogZS56ICsgZS5yYWRpdXMsIGNvbG9yOiAweGZmZDU2YiwgY291bnQ6IDEyIH0pO1xuICAgICAgICAgIHRoaXMuY2Iub25GbG9hdGluZ0N1ZSh7XG4gICAgICAgICAgICB4OiBlLngsXG4gICAgICAgICAgICB5OiAxLjQsXG4gICAgICAgICAgICB6OiBlLnosXG4gICAgICAgICAgICB0ZXh0OiBVSV9URVhUW3RoaXMubGFuZ10uc2hpZWxkQmxvY2tlZCxcbiAgICAgICAgICAgIGNvbG9yOiAnI2ZmZDk2NicsXG4gICAgICAgICAgICBsaWZlOiAwLjc1LFxuICAgICAgICAgICAgbWF4TGlmZTogMC43NSxcbiAgICAgICAgICB9KTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEJvc3MgYXJtb3IgcGxhdGVzIGNoZWNrXG4gICAgICAgIGlmIChlLmtpbmQgPT09ICdib3NzJyAmJiBlLmFybW9yID4gMCkge1xuICAgICAgICAgIGUuYXJtb3IgLT0gMTtcbiAgICAgICAgICBlLmhpdEZsYXNoID0gMS4wO1xuICAgICAgICAgIGUueiA9IE1hdGgubWF4KEJPQVJELlRPUF9aICsgMS40LCBlLnogLSAwLjM1KTtcbiAgICAgICAgICB0aGlzLnNjb3JlICs9IDgwO1xuICAgICAgICAgIHRoaXMuc2NyZWVuU2hha2UgPSAwLjQ1O1xuICAgICAgICAgIHRoaXMuY2Iub25Tb3VuZCgnc2hpZWxkJywgMC42NSk7XG4gICAgICAgICAgdGhpcy5jYi5vblNwYXJrKHsgeDogZS54ICsgbnggKiBlLnJhZGl1cywgeTogMC45LCB6OiBlLnogKyBueiAqIGUucmFkaXVzLCBjb2xvcjogMHhmZmM4NDUsIGNvdW50OiAxOCB9KTtcbiAgICAgICAgICBpZiAoZS5hcm1vciA9PT0gMCkge1xuICAgICAgICAgICAgdGhpcy5jYi5vbkZsb2F0aW5nQ3VlKHtcbiAgICAgICAgICAgICAgeDogZS54LFxuICAgICAgICAgICAgICB5OiAyLjEsXG4gICAgICAgICAgICAgIHo6IGUueixcbiAgICAgICAgICAgICAgdGV4dDogVUlfVEVYVFt0aGlzLmxhbmddLmJvc3NXZWFrLFxuICAgICAgICAgICAgICBjb2xvcjogJyNmZmViNmInLFxuICAgICAgICAgICAgICBsaWZlOiAxLjMsXG4gICAgICAgICAgICAgIG1heExpZmU6IDEuMyxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgICB0aGlzLmNiLm9uSHVkRGlydHkoKTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEFwcGx5IGRhbWFnZSAoYWlyYm9ybmUgZGl2ZSBvciBmYXN0IG1hcmJsZSBkZWFscyBib251cyBkYW1hZ2UhKVxuICAgICAgICBjb25zdCBkbWcgPSBpc0FpcmJvcm5lIHx8IHNwZCA+IDE4LjUgPyAyIDogMTtcbiAgICAgICAgdGhpcy5kYW1hZ2VFbmVteShlLCBkbWcsIG54LCBueik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkYW1hZ2VFbmVteShlOiBFbmVteVN0YXRlLCBkbWc6IG51bWJlciwgaGl0Tng6IG51bWJlciwgaGl0Tno6IG51bWJlcik6IHZvaWQge1xuICAgIGUuaHAgLT0gZG1nO1xuICAgIGUuaGl0Rmxhc2ggPSAxLjA7XG4gICAgZS56ID0gTWF0aC5tYXgoQk9BUkQuVE9QX1ogKyAxLjAsIGUueiAtIChlLmtpbmQgPT09ICdnb2xlbScgfHwgZS5raW5kID09PSAnYm9zcycgPyAwLjIyIDogMC40OCkpO1xuICAgIHRoaXMuc2NvcmUgKz0gMzUgKiBkbWc7XG4gICAgdGhpcy5zY3JlZW5TaGFrZSA9IE1hdGgubWF4KHRoaXMuc2NyZWVuU2hha2UsIDAuMjUpO1xuXG4gICAgdGhpcy5jYi5vblNwYXJrKHtcbiAgICAgIHg6IGUueCArIGhpdE54ICogZS5yYWRpdXMgKiAwLjYsXG4gICAgICB5OiAwLjc1LFxuICAgICAgejogZS56ICsgaGl0TnogKiBlLnJhZGl1cyAqIDAuNixcbiAgICAgIGNvbG9yOiAweGZmODQ0YixcbiAgICAgIGNvdW50OiAxNCxcbiAgICB9KTtcblxuICAgIGlmIChlLmhwIDw9IDApIHtcbiAgICAgIGUuYWxpdmUgPSBmYWxzZTtcbiAgICAgIHRoaXMuc2NvcmUgKz0gZS5raW5kID09PSAnYm9zcycgPyA1MDAgOiAxMDA7XG4gICAgICB0aGlzLmNiLm9uU291bmQoJ2tpbGwnLCAwLjYpO1xuICAgICAgdGhpcy5jYi5vblNwYXJrKHsgeDogZS54LCB5OiAwLjY1LCB6OiBlLnosIGNvbG9yOiAweGZmYWE1NSwgY291bnQ6IDIyIH0pO1xuXG4gICAgICBpZiAoZS5raW5kID09PSAnc3BsaXRfc2xpbWUnKSB7XG4gICAgICAgIGNvbnN0IGxlZnRYID0gTWF0aC5tYXgoLUJPQVJELkhBTEZfVyArIDAuOSwgZS54IC0gMC44NSk7XG4gICAgICAgIGNvbnN0IHJpZ2h0WCA9IE1hdGgubWluKEJPQVJELkhBTEZfVyAtIDAuOSwgZS54ICsgMC44NSk7XG4gICAgICAgIGNvbnN0IG0xID0gdGhpcy5jcmVhdGVFbmVteSgnbWluaV9zbGltZScsIGUubGFuZUNvbCwgTWF0aC5tYXgoQk9BUkQuVE9QX1ogKyAxLjAsIGUueiAtIDAuMikpO1xuICAgICAgICBjb25zdCBtMiA9IHRoaXMuY3JlYXRlRW5lbXkoJ21pbmlfc2xpbWUnLCBlLmxhbmVDb2wsIE1hdGgubWF4KEJPQVJELlRPUF9aICsgMS4wLCBlLnogLSAwLjIpKTtcbiAgICAgICAgbTEueCA9IGxlZnRYO1xuICAgICAgICBtMi54ID0gcmlnaHRYO1xuICAgICAgICB0aGlzLmVuZW1pZXMucHVzaChtMSwgbTIpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmNiLm9uU291bmQoJ2hpdCcsIDAuNTUpO1xuICAgIH1cbiAgICB0aGlzLmNiLm9uSHVkRGlydHkoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3RlcEVuZW1pZXMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAoY29uc3QgZSBvZiB0aGlzLmVuZW1pZXMpIHtcbiAgICAgIGlmICghZS5hbGl2ZSkgY29udGludWU7XG4gICAgICBlLmhpdEZsYXNoID0gTWF0aC5tYXgoMCwgZS5oaXRGbGFzaCAtIGR0ICogNC41KTtcbiAgICAgIGUuc2hpZWxkRmxhc2ggPSBNYXRoLm1heCgwLCBlLnNoaWVsZEZsYXNoIC0gZHQgKiA0LjApO1xuICAgICAgZS5hbmltUGhhc2UgKz0gZHQgKiAoZS5raW5kID09PSAnc2xpbWUnIHx8IGUua2luZCA9PT0gJ21pbmlfc2xpbWUnID8gNy4wIDogNC4yKTtcblxuICAgICAgbGV0IG1vdmVTcGVlZCA9IGUuc3BlZWQ7XG5cbiAgICAgIGlmIChlLmtpbmQgPT09ICdib3NzJykge1xuICAgICAgICBlLnRlbGVncmFwaFRpbWVyIC09IGR0O1xuICAgICAgICBpZiAoZS50ZWxlZ3JhcGhUaW1lciA8PSAwKSB7XG4gICAgICAgICAgaWYgKGUuc3VyZ2VUaW1lciA8PSAwKSB7XG4gICAgICAgICAgICBlLnN1cmdlVGltZXIgPSAxLjE7XG4gICAgICAgICAgICBlLnRlbGVncmFwaFRpbWVyID0gNC4yO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBpZiAoZS5zdXJnZVRpbWVyID4gMCkge1xuICAgICAgICAgIGUuc3VyZ2VUaW1lciAtPSBkdDtcbiAgICAgICAgICBtb3ZlU3BlZWQgPSBlLnNwZWVkICogMi40O1xuICAgICAgICB9IGVsc2UgaWYgKGUudGVsZWdyYXBoVGltZXIgPCAxLjApIHtcbiAgICAgICAgICBtb3ZlU3BlZWQgPSAwLjA0O1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGUueiArPSBtb3ZlU3BlZWQgKiBkdDtcblxuICAgICAgLy8gTGF2YSBndXR0ZXIgYnVybnMgZW5lbWllcyBjcm9zc2luZyBpdCFcbiAgICAgIGZvciAoY29uc3QgZCBvZiB0aGlzLmRldmljZXMpIHtcbiAgICAgICAgaWYgKGQua2luZCA9PT0gJ2xhdmEnKSB7XG4gICAgICAgICAgY29uc3QgbHAgPSB0aWxlVG9Xb3JsZChkLmNvbCwgZC5yb3cpO1xuICAgICAgICAgIGlmIChNYXRoLmFicyhlLnggLSBscC54KSA8IDEuMDUgJiYgTWF0aC5hYnMoZS56IC0gbHAueikgPCAxLjA1KSB7XG4gICAgICAgICAgICBlLmJ1cm5UaW1lciArPSBkdDtcbiAgICAgICAgICAgIGlmIChlLmJ1cm5UaW1lciA+PSAwLjY1KSB7XG4gICAgICAgICAgICAgIGUuYnVyblRpbWVyID0gMDtcbiAgICAgICAgICAgICAgZC5wdWxzZSA9IDAuODU7XG4gICAgICAgICAgICAgIHRoaXMuY2Iub25Tb3VuZCgnbGF2YScsIDAuMzUpO1xuICAgICAgICAgICAgICB0aGlzLmRhbWFnZUVuZW15KGUsIDEsIDAsIC0xKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gQ2hlY2sgVGVhbCBHdWFyZCBHYXRlIGJyZWFjaCFcbiAgICAgIGlmIChlLmFsaXZlICYmIGUueiA+PSBCT0FSRC5HQVRFX1opIHtcbiAgICAgICAgZS5hbGl2ZSA9IGZhbHNlO1xuICAgICAgICBjb25zdCBkbWcgPSBlLmtpbmQgPT09ICdib3NzJyA/IDIgOiAxO1xuICAgICAgICB0aGlzLmxpdmVzID0gTWF0aC5tYXgoMCwgdGhpcy5saXZlcyAtIGRtZyk7XG4gICAgICAgIHRoaXMuZ2F0ZUZsYXNoID0gMS4wO1xuICAgICAgICB0aGlzLnNjcmVlblNoYWtlID0gMC43NTtcbiAgICAgICAgdGhpcy5jYi5vblNvdW5kKCdnYXRlX2hpdCcsIDAuNzUpO1xuICAgICAgICB0aGlzLmNiLm9uU3BhcmsoeyB4OiBlLngsIHk6IDAuNywgejogQk9BUkQuR0FURV9aLCBjb2xvcjogMHgzNWQ2YzUsIGNvdW50OiAyMCB9KTtcbiAgICAgICAgdGhpcy5jYi5vbkh1ZERpcnR5KCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLyoqIENvbXB1dGVzIGRvdHRlZCBhaW0gdHJhamVjdG9yeSBwcmV2aWV3IGZyb20gdGhlIGxhdW5jaCBjcmFkbGUgd2l0aCAxIHdhbGwgYm91bmNlICovXG4gIHB1YmxpYyBjb21wdXRlQWltVHJhamVjdG9yeShkaXJYOiBudW1iZXIsIGRpclo6IG51bWJlciwgcG93ZXIwMTogbnVtYmVyKTogQXJyYXk8eyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0+IHtcbiAgICBjb25zdCBsZW4gPSBNYXRoLmh5cG90KGRpclgsIGRpclopO1xuICAgIGlmIChsZW4gPCAwLjAwMSkgcmV0dXJuIFtdO1xuICAgIGxldCBueCA9IGRpclggLyBsZW47XG4gICAgbGV0IG56ID0gZGlyWiAvIGxlbjtcbiAgICBpZiAobnogPiAtMC4yMikge1xuICAgICAgbnogPSAtMC4yMjtcbiAgICAgIGNvbnN0IG5sID0gTWF0aC5oeXBvdChueCwgbnopO1xuICAgICAgbnggLz0gbmw7XG4gICAgICBueiAvPSBubDtcbiAgICB9XG4gICAgY29uc3QgcCA9IE1hdGgubWF4KDAuMTUsIE1hdGgubWluKDEuMCwgcG93ZXIwMSkpO1xuICAgIGNvbnN0IHNwZWVkID0gQk9BUkQuTUlOX0xBVU5DSF9TUEVFRCArIHAgKiAoQk9BUkQuTUFYX0xBVU5DSF9TUEVFRCAtIEJPQVJELk1JTl9MQVVOQ0hfU1BFRUQpO1xuXG4gICAgbGV0IHggPSBCT0FSRC5MQVVOQ0hfWDtcbiAgICBsZXQgeiA9IEJPQVJELkxBVU5DSF9aO1xuICAgIGxldCB2eCA9IG54ICogc3BlZWQ7XG4gICAgbGV0IHZ6ID0gbnogKiBzcGVlZDtcbiAgICBjb25zdCBwdHM6IEFycmF5PHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9PiA9IFtdO1xuICAgIGNvbnN0IGR0ID0gMC4wMTY7XG4gICAgbGV0IGJvdW5jZXMgPSAwO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA0MjsgaSsrKSB7XG4gICAgICB2eiArPSBCT0FSRC5TTE9QRV9HUkFWSVRZICogZHQ7XG4gICAgICB4ICs9IHZ4ICogZHQ7XG4gICAgICB6ICs9IHZ6ICogZHQ7XG4gICAgICBpZiAoeCA8IC1CT0FSRC5IQUxGX1cgKyBCT0FSRC5NQVJCTEVfUkFESVVTKSB7XG4gICAgICAgIHggPSAtQk9BUkQuSEFMRl9XICsgQk9BUkQuTUFSQkxFX1JBRElVUztcbiAgICAgICAgdnggPSBNYXRoLmFicyh2eCkgKiAwLjg4O1xuICAgICAgICBib3VuY2VzKys7XG4gICAgICB9IGVsc2UgaWYgKHggPiBCT0FSRC5IQUxGX1cgLSBCT0FSRC5NQVJCTEVfUkFESVVTKSB7XG4gICAgICAgIHggPSBCT0FSRC5IQUxGX1cgLSBCT0FSRC5NQVJCTEVfUkFESVVTO1xuICAgICAgICB2eCA9IC1NYXRoLmFicyh2eCkgKiAwLjg4O1xuICAgICAgICBib3VuY2VzKys7XG4gICAgICB9XG4gICAgICBpZiAoeiA8IEJPQVJELlRPUF9aICsgQk9BUkQuTUFSQkxFX1JBRElVUykge1xuICAgICAgICB6ID0gQk9BUkQuVE9QX1ogKyBCT0FSRC5NQVJCTEVfUkFESVVTO1xuICAgICAgICB2eiA9IE1hdGguYWJzKHZ6KSAqIDAuODg7XG4gICAgICAgIGJvdW5jZXMrKztcbiAgICAgIH1cbiAgICAgIGlmIChpICUgMiA9PT0gMCkge1xuICAgICAgICBwdHMucHVzaCh7IHgsIHk6IDAuNDIsIHogfSk7XG4gICAgICB9XG4gICAgICBpZiAoYm91bmNlcyA+PSAyKSBicmVhaztcbiAgICB9XG4gICAgcmV0dXJuIHB0cztcbiAgfVxufVxuIiwgImNvbnN0IG1lbVN0b3JlID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTZXR0aW5nKGtleTogc3RyaW5nKTogUHJvbWlzZTxzdHJpbmcgfCBudWxsPiB7XG4gIHRyeSB7XG4gICAgY29uc3QgcGYgPSB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZTtcbiAgICBpZiAocGYgJiYgdHlwZW9mIHBmLmdldEl0ZW0gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgIGNvbnN0IHZhbCA9IGF3YWl0IFByb21pc2UucmFjZShbXG4gICAgICAgIFByb21pc2UucmVzb2x2ZShwZi5nZXRJdGVtKGtleSkpLFxuICAgICAgICBuZXcgUHJvbWlzZTxudWxsPigocmVzKSA9PiBzZXRUaW1lb3V0KCgpID0+IHJlcyhudWxsKSwgMjUwKSksXG4gICAgICBdKTtcbiAgICAgIGlmICh2YWwgIT09IG51bGwgJiYgdmFsICE9PSB1bmRlZmluZWQpIHJldHVybiBTdHJpbmcodmFsKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIGZhbGxiYWNrIGJlbG93XG4gIH1cbiAgdHJ5IHtcbiAgICBjb25zdCBscyA9IHdpbmRvdy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbShgbWFyYmxla2VlcF8ke2tleX1gKTtcbiAgICBpZiAobHMgIT09IG51bGwpIHJldHVybiBscztcbiAgfSBjYXRjaCB7XG4gICAgLy8gc2FuZGJveGVkIGlmcmFtZVxuICB9XG4gIHJldHVybiBtZW1TdG9yZS5nZXQoa2V5KSA/PyBudWxsO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2F2ZVNldHRpbmcoa2V5OiBzdHJpbmcsIHZhbHVlOiBzdHJpbmcpOiB2b2lkIHtcbiAgbWVtU3RvcmUuc2V0KGtleSwgdmFsdWUpO1xuICB0cnkge1xuICAgIGNvbnN0IHBmID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gICAgaWYgKHBmICYmIHR5cGVvZiBwZi5zZXRJdGVtID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICB2b2lkIHBmLnNldEl0ZW0oa2V5LCB2YWx1ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuICB0cnkge1xuICAgIHdpbmRvdy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbShgbWFyYmxla2VlcF8ke2tleX1gLCB2YWx1ZSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIHNhbmRib3hlZCBpZnJhbWVcbiAgfVxufVxuIiwgImltcG9ydCAqIGFzIFRIUkVFIGZyb20gJ3RocmVlJztcbmltcG9ydCB7IEdMVEZMb2FkZXIgfSBmcm9tICd0aHJlZS9hZGRvbnMvbG9hZGVycy9HTFRGTG9hZGVyLmpzJztcbmltcG9ydCB7IFBpbmJhbGxTaW0gfSBmcm9tICcuL3BoeXNpY3MnO1xuaW1wb3J0IHtcbiAgQk9BUkQsXG4gIERldmljZUtpbmQsXG4gIEVuZW15S2luZCxcbiAgRW5lbXlTdGF0ZSxcbiAgUGxhY2VkRGV2aWNlLFxuICBTcGFya0V2ZW50LFxuICByb3RhdGlvblRvRGlyLFxuICB0aWxlVG9Xb3JsZCxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmludGVyZmFjZSBQYXJ0aWNsZSB7XG4gIG1lc2g6IFRIUkVFLk1lc2g7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIHZ6OiBudW1iZXI7XG4gIGxpZmU6IG51bWJlcjtcbiAgbWF4TGlmZTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgRGlvcmFtYVJlbmRlcmVyIHtcbiAgcHVibGljIHJlbmRlcmVyOiBUSFJFRS5XZWJHTFJlbmRlcmVyO1xuICBwdWJsaWMgc2NlbmU6IFRIUkVFLlNjZW5lO1xuICBwdWJsaWMgY2FtZXJhOiBUSFJFRS5QZXJzcGVjdGl2ZUNhbWVyYTtcbiAgcHVibGljIGJvYXJkR3JvdXA6IFRIUkVFLkdyb3VwO1xuXG4gIHByaXZhdGUgY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudDtcbiAgcHJpdmF0ZSBnbHRmVGVtcGxhdGVzID0gbmV3IE1hcDxzdHJpbmcsIFRIUkVFLkdyb3VwPigpO1xuICBwcml2YXRlIGVuZW15TWVzaGVzID0gbmV3IE1hcDxudW1iZXIsIFRIUkVFLkdyb3VwPigpO1xuICBwcml2YXRlIGRldmljZU1lc2hlcyA9IG5ldyBNYXA8bnVtYmVyLCBUSFJFRS5Hcm91cD4oKTtcbiAgcHJpdmF0ZSBjcmFkbGVNYXJibGVNZXNoOiBUSFJFRS5NZXNoO1xuICBwcml2YXRlIGNyYWRsZVNoYWRvdzogVEhSRUUuTWVzaDtcbiAgcHJpdmF0ZSBjcmFkbGVMaWdodDogVEhSRUUuUG9pbnRMaWdodDtcbiAgcHJpdmF0ZSBjcmFkbGVSaW5nTWF0OiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbDtcbiAgcHJpdmF0ZSBtYXJibGVHZW86IFRIUkVFLlNwaGVyZUdlb21ldHJ5O1xuICBwcml2YXRlIG1hcmJsZU1hdDogVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWw7XG4gIHByaXZhdGUgbWFyYmxlU2hhZG93R2VvOiBUSFJFRS5DaXJjbGVHZW9tZXRyeTtcbiAgcHJpdmF0ZSB0cmFpbERvdEdlbzogVEhSRUUuU3BoZXJlR2VvbWV0cnk7XG4gIHByaXZhdGUgYWN0aXZlTWFyYmxlVmlzdWFscyA9IG5ldyBNYXA8XG4gICAgbnVtYmVyLFxuICAgIHsgbWVzaDogVEhSRUUuTWVzaDsgc2hhZG93OiBUSFJFRS5NZXNoOyB0cmFpbERvdHM6IFRIUkVFLk1lc2hbXSB9XG4gID4oKTtcbiAgcHJpdmF0ZSBsZWFkTWFyYmxlTGlnaHQ6IFRIUkVFLlBvaW50TGlnaHQ7XG4gIHByaXZhdGUgYWltRG90czogVEhSRUUuTWVzaFtdID0gW107XG4gIHByaXZhdGUgcGFydGljbGVzOiBQYXJ0aWNsZVtdID0gW107XG4gIHByaXZhdGUgbWlzdFBsYW5lczogVEhSRUUuTWVzaFtdID0gW107XG4gIHByaXZhdGUgZ2F0ZUdyb3VwOiBUSFJFRS5Hcm91cDtcbiAgcHJpdmF0ZSBnYXRlR2xvd01hdDogVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWw7XG5cbiAgLy8gUGxhY2VtZW50IFVJIGluIDNEIHdvcmxkXG4gIHByaXZhdGUgcGxhY2VtZW50R3JvdXA6IFRIUkVFLkdyb3VwO1xuICBwcml2YXRlIGdyaWRUaWxlTWVzaGVzOiBBcnJheTx7IGNvbDogbnVtYmVyOyByb3c6IG51bWJlcjsgbWVzaDogVEhSRUUuTWVzaDsgbWF0OiBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCB9PiA9IFtdO1xuICBwcml2YXRlIHByZXZpZXdHaG9zdEdyb3VwOiBUSFJFRS5Hcm91cDtcbiAgcHJpdmF0ZSBwcmV2aWV3QXJyb3dHcm91cDogVEhSRUUuR3JvdXA7XG4gIHByaXZhdGUgcHJldmlld1BvcnRhbEV4aXRNZXNoOiBUSFJFRS5NZXNoO1xuXG4gIHByaXZhdGUgcmF5Y2FzdGVyID0gbmV3IFRIUkVFLlJheWNhc3RlcigpO1xuICBwcml2YXRlIGJvYXJkUGxhbmVNZXNoOiBUSFJFRS5NZXNoO1xuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI6ICgpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCkge1xuICAgIHRoaXMuY2FudmFzID0gY2FudmFzO1xuICAgIHRoaXMucmVuZGVyZXIgPSBuZXcgVEhSRUUuV2ViR0xSZW5kZXJlcih7IGNhbnZhcywgYW50aWFsaWFzOiB0cnVlLCBwb3dlclByZWZlcmVuY2U6ICdoaWdoLXBlcmZvcm1hbmNlJyB9KTtcbiAgICB0aGlzLnJlbmRlcmVyLnNldFBpeGVsUmF0aW8oTWF0aC5taW4od2luZG93LmRldmljZVBpeGVsUmF0aW8gfHwgMSwgMikpO1xuICAgIHRoaXMucmVuZGVyZXIub3V0cHV0Q29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICAgIHRoaXMucmVuZGVyZXIudG9uZU1hcHBpbmcgPSBUSFJFRS5BQ0VTRmlsbWljVG9uZU1hcHBpbmc7XG4gICAgdGhpcy5yZW5kZXJlci50b25lTWFwcGluZ0V4cG9zdXJlID0gMS4xMjtcbiAgICB0aGlzLnJlbmRlcmVyLnNoYWRvd01hcC5lbmFibGVkID0gdHJ1ZTtcbiAgICB0aGlzLnJlbmRlcmVyLnNoYWRvd01hcC50eXBlID0gVEhSRUUuUENGU2hhZG93TWFwO1xuXG4gICAgdGhpcy5zY2VuZSA9IG5ldyBUSFJFRS5TY2VuZSgpO1xuICAgIHRoaXMuc2NlbmUuYmFja2dyb3VuZCA9IG5ldyBUSFJFRS5Db2xvcigweDlmYjhjNyk7XG4gICAgdGhpcy5zY2VuZS5mb2cgPSBuZXcgVEhSRUUuRm9nRXhwMigweGE5YzBjZCwgMC4wMTkpO1xuXG4gICAgdGhpcy5jYW1lcmEgPSBuZXcgVEhSRUUuUGVyc3BlY3RpdmVDYW1lcmEoNDAsIDE2IC8gOSwgMC41LCAxMjApO1xuXG4gICAgLy8gTWFzdGVyIHNsb3BlZCBtaW5pYXR1cmUgYm9hcmQgZ3JvdXBcbiAgICB0aGlzLmJvYXJkR3JvdXAgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgICB0aGlzLmJvYXJkR3JvdXAucm90YXRpb24ueCA9IEJPQVJELlRJTFRfUkFEO1xuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMuYm9hcmRHcm91cCk7XG5cbiAgICAvLyBMaWdodGluZzogd2FybSBjbGF5IHJpbSBsaWdodCArIGNyaXNwIGtleSArIGNvb2wgbWlzdCBoZW1pc3BoZXJlIGZpbGxcbiAgICB0aGlzLnNldHVwTGlnaHRpbmcoKTtcblxuICAgIHRoaXMuY3JhZGxlUmluZ01hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogMHgzNWI4YWUsXG4gICAgICBlbWlzc2l2ZTogMHgxNjZlNjgsXG4gICAgICBlbWlzc2l2ZUludGVuc2l0eTogMC40LFxuICAgICAgcm91Z2huZXNzOiAwLjU1LFxuICAgIH0pO1xuXG4gICAgLy8gQnVpbGQgbWluaWF0dXJlIGZvcnQgYm9hcmQsIGxheWVyZWQgY2xpZmZzLCBkcmlmdGluZyBtaXN0XG4gICAgdGhpcy5ib2FyZFBsYW5lTWVzaCA9IHRoaXMuYnVpbGRCb2FyZEVudmlyb25tZW50KCk7XG5cbiAgICAvLyBUZWFsIEd1YXJkIEdhdGUgY29udGFpbmVyIChwb3B1bGF0ZWQgd2l0aCB0ZWFsX2dhdGUuZ2xiIG9uY2UgbG9hZGVkKVxuICAgIHRoaXMuZ2F0ZUdyb3VwID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgdGhpcy5nYXRlR3JvdXAucG9zaXRpb24uc2V0KDAsIDAsIEJPQVJELkdBVEVfWiArIDAuNTUpO1xuICAgIHRoaXMuYm9hcmRHcm91cC5hZGQodGhpcy5nYXRlR3JvdXApO1xuICAgIHRoaXMuZ2F0ZUdsb3dNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IDB4M2FlMGNlLFxuICAgICAgZW1pc3NpdmU6IDB4MWZiOGFhLFxuICAgICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuOSxcbiAgICAgIHJvdWdobmVzczogMC4zLFxuICAgIH0pO1xuICAgIHRoaXMuYnVpbGRHYXRlV2FyZExpbmUoKTtcblxuICAgIC8vIFNoYXJlZCBtYXJibGUgZ2VvbWV0cmllcyAmIG1hdGVyaWFsXG4gICAgdGhpcy5tYXJibGVHZW8gPSBuZXcgVEhSRUUuU3BoZXJlR2VvbWV0cnkoQk9BUkQuTUFSQkxFX1JBRElVUywgMjQsIDE4KTtcbiAgICB0aGlzLm1hcmJsZU1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogMHg3ZGY3ZWIsXG4gICAgICBlbWlzc2l2ZTogMHgyNmM3YmQsXG4gICAgICBlbWlzc2l2ZUludGVuc2l0eTogMC43NSxcbiAgICAgIHJvdWdobmVzczogMC4xNixcbiAgICAgIG1ldGFsbmVzczogMC4yNSxcbiAgICB9KTtcbiAgICB0aGlzLm1hcmJsZVNoYWRvd0dlbyA9IG5ldyBUSFJFRS5DaXJjbGVHZW9tZXRyeShCT0FSRC5NQVJCTEVfUkFESVVTICogMC45NSwgMTYpO1xuICAgIHRoaXMubWFyYmxlU2hhZG93R2VvLnJvdGF0ZVgoLU1hdGguUEkgLyAyKTtcbiAgICB0aGlzLnRyYWlsRG90R2VvID0gbmV3IFRIUkVFLlNwaGVyZUdlb21ldHJ5KDAuMTQsIDEwLCA4KTtcblxuICAgIC8vIENyYWRsZSByZWFkeSBtYXJibGUgKyBzaGFkb3cgKyBwb2ludCBsaWdodFxuICAgIHRoaXMuY3JhZGxlTWFyYmxlTWVzaCA9IG5ldyBUSFJFRS5NZXNoKHRoaXMubWFyYmxlR2VvLCB0aGlzLm1hcmJsZU1hdCk7XG4gICAgdGhpcy5jcmFkbGVNYXJibGVNZXNoLmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgIHRoaXMuY3JhZGxlTWFyYmxlTWVzaC5wb3NpdGlvbi5zZXQoQk9BUkQuTEFVTkNIX1gsIEJPQVJELk1BUkJMRV9SQURJVVMsIEJPQVJELkxBVU5DSF9aKTtcbiAgICB0aGlzLmJvYXJkR3JvdXAuYWRkKHRoaXMuY3JhZGxlTWFyYmxlTWVzaCk7XG5cbiAgICB0aGlzLmNyYWRsZVNoYWRvdyA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgdGhpcy5tYXJibGVTaGFkb3dHZW8sXG4gICAgICBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoeyBjb2xvcjogMHgxYTI2MzAsIHRyYW5zcGFyZW50OiB0cnVlLCBvcGFjaXR5OiAwLjM1LCBkZXB0aFdyaXRlOiBmYWxzZSB9KVxuICAgICk7XG4gICAgdGhpcy5jcmFkbGVTaGFkb3cucG9zaXRpb24uc2V0KEJPQVJELkxBVU5DSF9YLCAwLjAzLCBCT0FSRC5MQVVOQ0hfWik7XG4gICAgdGhpcy5ib2FyZEdyb3VwLmFkZCh0aGlzLmNyYWRsZVNoYWRvdyk7XG5cbiAgICB0aGlzLmNyYWRsZUxpZ2h0ID0gbmV3IFRIUkVFLlBvaW50TGlnaHQoMHg2M2Y1ZTgsIDIuNiwgNS41LCAyKTtcbiAgICB0aGlzLmNyYWRsZUxpZ2h0LnBvc2l0aW9uLnNldChCT0FSRC5MQVVOQ0hfWCwgMC45NSwgQk9BUkQuTEFVTkNIX1opO1xuICAgIHRoaXMuYm9hcmRHcm91cC5hZGQodGhpcy5jcmFkbGVMaWdodCk7XG5cbiAgICB0aGlzLmxlYWRNYXJibGVMaWdodCA9IG5ldyBUSFJFRS5Qb2ludExpZ2h0KDB4NjNmNWU4LCAzLjAsIDcuMCwgMik7XG4gICAgdGhpcy5sZWFkTWFyYmxlTGlnaHQudmlzaWJsZSA9IGZhbHNlO1xuICAgIHRoaXMuYm9hcmRHcm91cC5hZGQodGhpcy5sZWFkTWFyYmxlTGlnaHQpO1xuXG4gICAgLy8gQWltIGRvdHNcbiAgICBjb25zdCBhaW1HZW8gPSBuZXcgVEhSRUUuU3BoZXJlR2VvbWV0cnkoMC4xMywgMTAsIDgpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjQ7IGkrKykge1xuICAgICAgY29uc3QgbSA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICBhaW1HZW8sXG4gICAgICAgIG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiAweGZmZjBhNiwgdHJhbnNwYXJlbnQ6IHRydWUsIG9wYWNpdHk6IDAuODUgfSlcbiAgICAgICk7XG4gICAgICBtLnZpc2libGUgPSBmYWxzZTtcbiAgICAgIHRoaXMuYm9hcmRHcm91cC5hZGQobSk7XG4gICAgICB0aGlzLmFpbURvdHMucHVzaChtKTtcbiAgICB9XG5cbiAgICAvLyBQbGFjZW1lbnQgZ3JpZCAmIHByZXZpZXdcbiAgICB0aGlzLnBsYWNlbWVudEdyb3VwID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgdGhpcy5wbGFjZW1lbnRHcm91cC52aXNpYmxlID0gZmFsc2U7XG4gICAgdGhpcy5ib2FyZEdyb3VwLmFkZCh0aGlzLnBsYWNlbWVudEdyb3VwKTtcbiAgICB0aGlzLnByZXZpZXdHaG9zdEdyb3VwID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgdGhpcy5wbGFjZW1lbnRHcm91cC5hZGQodGhpcy5wcmV2aWV3R2hvc3RHcm91cCk7XG4gICAgdGhpcy5wcmV2aWV3QXJyb3dHcm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICAgIHRoaXMucGxhY2VtZW50R3JvdXAuYWRkKHRoaXMucHJldmlld0Fycm93R3JvdXApO1xuICAgIHRoaXMucHJldmlld1BvcnRhbEV4aXRNZXNoID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICBuZXcgVEhSRUUuUmluZ0dlb21ldHJ5KDAuNDUsIDAuNzIsIDI0KSxcbiAgICAgIG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiAweGI2ODVmZiwgc2lkZTogVEhSRUUuRG91YmxlU2lkZSwgdHJhbnNwYXJlbnQ6IHRydWUsIG9wYWNpdHk6IDAuOSB9KVxuICAgICk7XG4gICAgdGhpcy5wcmV2aWV3UG9ydGFsRXhpdE1lc2gucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgICB0aGlzLnByZXZpZXdQb3J0YWxFeGl0TWVzaC5wb3NpdGlvbi55ID0gMC4wOTtcbiAgICB0aGlzLnByZXZpZXdQb3J0YWxFeGl0TWVzaC52aXNpYmxlID0gZmFsc2U7XG4gICAgdGhpcy5wbGFjZW1lbnRHcm91cC5hZGQodGhpcy5wcmV2aWV3UG9ydGFsRXhpdE1lc2gpO1xuICAgIHRoaXMuYnVpbGRQbGFjZW1lbnRHcmlkKCk7XG5cbiAgICAvLyBSZXNwb25zaXZlIGZyYW1pbmdcbiAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSAoKSA9PiB0aGlzLnVwZGF0ZUNhbWVyYUZyYW1pbmcoKTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICB0aGlzLmNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IGUucHJldmVudERlZmF1bHQoKSk7XG4gICAgdGhpcy51cGRhdGVDYW1lcmFGcmFtaW5nKCk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgbG9hZE1vZGVscygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBjb25zdCBsb2FkZXIgPSBuZXcgR0xURkxvYWRlcigpO1xuICAgIGNvbnN0IG5hbWVzID0gW1xuICAgICAgJ2VuZW15X3NwZWFybWFuJyxcbiAgICAgICdlbmVteV9zbGltZScsXG4gICAgICAnZW5lbXlfc2hpZWxkJyxcbiAgICAgICdlbmVteV9nb2xlbScsXG4gICAgICAnZW5lbXlfYm9zcycsXG4gICAgICAnZGV2aWNlX2J1bXBlcicsXG4gICAgICAnZGV2aWNlX3BhZGRsZScsXG4gICAgICAnZGV2aWNlX3dpbmQnLFxuICAgICAgJ2RldmljZV9yYW1wJyxcbiAgICAgICdkZXZpY2VfcG9ydGFsJyxcbiAgICAgICd0ZWFsX2dhdGUnLFxuICAgIF07XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBuYW1lcy5tYXAoYXN5bmMgKG5hbWUpID0+IHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBnbHRmID0gYXdhaXQgbG9hZGVyLmxvYWRBc3luYyhgYXNzZXRzL21vZGVscy8ke25hbWV9LmdsYmApO1xuICAgICAgICAgIGNvbnN0IHJvb3QgPSBnbHRmLnNjZW5lO1xuICAgICAgICAgIHJvb3QudHJhdmVyc2UoKG9iaikgPT4ge1xuICAgICAgICAgICAgaWYgKChvYmogYXMgVEhSRUUuTWVzaCkuaXNNZXNoKSB7XG4gICAgICAgICAgICAgIG9iai5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICAgICAgICAgICAgb2JqLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIC8vIEdyb3VuZCBhdCB5ID0gMFxuICAgICAgICAgIGNvbnN0IGJveCA9IG5ldyBUSFJFRS5Cb3gzKCkuc2V0RnJvbU9iamVjdChyb290KTtcbiAgICAgICAgICByb290LnBvc2l0aW9uLnkgLT0gYm94Lm1pbi55O1xuICAgICAgICAgIGNvbnN0IHdyYXAgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgICAgICAgICB3cmFwLmFkZChyb290KTtcbiAgICAgICAgICB0aGlzLmdsdGZUZW1wbGF0ZXMuc2V0KG5hbWUsIHdyYXApO1xuICAgICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgICBjb25zb2xlLndhcm4oYENvdWxkIG5vdCBsb2FkIG1vZGVsICR7bmFtZX06YCwgZXJyKTtcbiAgICAgICAgfVxuICAgICAgfSlcbiAgICApO1xuXG4gICAgLy8gTW91bnQgVGVhbCBHdWFyZCBHYXRlIEdMQlxuICAgIGNvbnN0IGdhdGVUcGwgPSB0aGlzLmdsdGZUZW1wbGF0ZXMuZ2V0KCd0ZWFsX2dhdGUnKTtcbiAgICBpZiAoZ2F0ZVRwbCkge1xuICAgICAgY29uc3QgZ2F0ZSA9IGdhdGVUcGwuY2xvbmUodHJ1ZSk7XG4gICAgICBnYXRlLnNjYWxlLnNldCgxLjA2LCAxLjAsIDEuMCk7XG4gICAgICB0aGlzLmdhdGVHcm91cC5hZGQoZ2F0ZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzZXR1cExpZ2h0aW5nKCk6IHZvaWQge1xuICAgIGNvbnN0IGhlbWkgPSBuZXcgVEhSRUUuSGVtaXNwaGVyZUxpZ2h0KDB4ZGZmMmZmLCAweDU2NzM2OCwgMS4zNSk7XG4gICAgdGhpcy5zY2VuZS5hZGQoaGVtaSk7XG5cbiAgICAvLyBXYXJtIHN1bmxpdCBrZXkgbGlnaHRcbiAgICBjb25zdCBrZXkgPSBuZXcgVEhSRUUuRGlyZWN0aW9uYWxMaWdodCgweGZmZjFkNiwgMi4zNSk7XG4gICAga2V5LnBvc2l0aW9uLnNldCgxMCwgMjIsIDEyKTtcbiAgICBrZXkuY2FzdFNoYWRvdyA9IHRydWU7XG4gICAga2V5LnNoYWRvdy5tYXBTaXplLnNldCgxMDI0LCAxMDI0KTtcbiAgICBrZXkuc2hhZG93LmNhbWVyYS5uZWFyID0gMjtcbiAgICBrZXkuc2hhZG93LmNhbWVyYS5mYXIgPSA1NTtcbiAgICBrZXkuc2hhZG93LmNhbWVyYS5sZWZ0ID0gLTEzO1xuICAgIGtleS5zaGFkb3cuY2FtZXJhLnJpZ2h0ID0gMTM7XG4gICAga2V5LnNoYWRvdy5jYW1lcmEudG9wID0gMTQ7XG4gICAga2V5LnNoYWRvdy5jYW1lcmEuYm90dG9tID0gLTE0O1xuICAgIGtleS5zaGFkb3cuYmlhcyA9IC0wLjAwMDg7XG4gICAgdGhpcy5zY2VuZS5hZGQoa2V5KTtcblxuICAgIC8vIFdhcm0gZ29sZGVuIHJpbSBsaWdodCBmcm9tIGJlaGluZCB0aGUgY2xpZmZzIGZvciBtaW5pYXR1cmUgY2xheSByZWFkYWJpbGl0eVxuICAgIGNvbnN0IHJpbSA9IG5ldyBUSFJFRS5EaXJlY3Rpb25hbExpZ2h0KDB4ZmZjOTg3LCAxLjQ1KTtcbiAgICByaW0ucG9zaXRpb24uc2V0KC0xMCwgMTEsIC0xNik7XG4gICAgdGhpcy5zY2VuZS5hZGQocmltKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRCb2FyZEVudmlyb25tZW50KCk6IFRIUkVFLk1lc2gge1xuICAgIGNvbnN0IHRleExvYWRlciA9IG5ldyBUSFJFRS5UZXh0dXJlTG9hZGVyKCk7XG5cbiAgICBjb25zdCBmbG9vckNvbCA9IHRleExvYWRlci5sb2FkKCdhc3NldHMvdGV4dHVyZXMvbGltZXN0b25lX2Zsb29yLnBuZycpO1xuICAgIGZsb29yQ29sLmNvbG9yU3BhY2UgPSBUSFJFRS5TUkdCQ29sb3JTcGFjZTtcbiAgICBmbG9vckNvbC53cmFwUyA9IGZsb29yQ29sLndyYXBUID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gICAgZmxvb3JDb2wucmVwZWF0LnNldCgzLCA0LjUpO1xuXG4gICAgY29uc3QgZmxvb3JOb3JtID0gdGV4TG9hZGVyLmxvYWQoJ2Fzc2V0cy90ZXh0dXJlcy9saW1lc3RvbmVfZmxvb3Jfbm9ybWFsLnBuZycpO1xuICAgIGZsb29yTm9ybS53cmFwUyA9IGZsb29yTm9ybS53cmFwVCA9IFRIUkVFLlJlcGVhdFdyYXBwaW5nO1xuICAgIGZsb29yTm9ybS5yZXBlYXQuc2V0KDMsIDQuNSk7XG5cbiAgICBjb25zdCBmbG9vclJvdWdoID0gdGV4TG9hZGVyLmxvYWQoJ2Fzc2V0cy90ZXh0dXJlcy9saW1lc3RvbmVfZmxvb3Jfcm91Z2huZXNzLnBuZycpO1xuICAgIGZsb29yUm91Z2gud3JhcFMgPSBmbG9vclJvdWdoLndyYXBUID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gICAgZmxvb3JSb3VnaC5yZXBlYXQuc2V0KDMsIDQuNSk7XG5cbiAgICBjb25zdCBjbGlmZlRleCA9IHRleExvYWRlci5sb2FkKCdhc3NldHMvdGV4dHVyZXMvY2xpZmZfc3RvbmUucG5nJyk7XG4gICAgY2xpZmZUZXguY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICAgIGNsaWZmVGV4LndyYXBTID0gY2xpZmZUZXgud3JhcFQgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgICBjbGlmZlRleC5yZXBlYXQuc2V0KDIuNSwgMS41KTtcblxuICAgIC8vIE1haW4gbGltZXN0b25lIHBsYXlmaWVsZCBzbGFiXG4gICAgY29uc3QgYm9hcmRXID0gQk9BUkQuSEFMRl9XICogMjtcbiAgICBjb25zdCBib2FyZEwgPSBCT0FSRC5CT1RfWiAtIEJPQVJELlRPUF9aO1xuICAgIGNvbnN0IGZsb29yTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIG1hcDogZmxvb3JDb2wsXG4gICAgICBub3JtYWxNYXA6IGZsb29yTm9ybSxcbiAgICAgIG5vcm1hbFNjYWxlOiBuZXcgVEhSRUUuVmVjdG9yMigwLjcsIDAuNyksXG4gICAgICByb3VnaG5lc3NNYXA6IGZsb29yUm91Z2gsXG4gICAgICByb3VnaG5lc3M6IDAuODUsXG4gICAgICBtZXRhbG5lc3M6IDAuMDQsXG4gICAgICBjb2xvcjogMHhkYmU2ZWQsXG4gICAgfSk7XG4gICAgY29uc3QgZmxvb3JHZW8gPSBuZXcgVEhSRUUuQm94R2VvbWV0cnkoYm9hcmRXLCAwLjksIGJvYXJkTCk7XG4gICAgY29uc3QgZmxvb3JNZXNoID0gbmV3IFRIUkVFLk1lc2goZmxvb3JHZW8sIGZsb29yTWF0KTtcbiAgICBmbG9vck1lc2gucG9zaXRpb24uc2V0KDAsIC0wLjQ1LCAwKTtcbiAgICBmbG9vck1lc2gucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgdGhpcy5ib2FyZEdyb3VwLmFkZChmbG9vck1lc2gpO1xuXG4gICAgLy8gU3VidGxlIHRpbGUgc2VhbSBsaW5lcyBvbiB0aGUgNXg1IGJ1aWxkYWJsZSBncmlkIHNvIGxhbmVzICYgdGlsZXMgcmVhZCBjbGVhbmx5XG4gICAgY29uc3Qgc2VhbU1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogMHgzYjU4NjMsXG4gICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgIG9wYWNpdHk6IDAuMjQsXG4gICAgfSk7XG4gICAgZm9yIChsZXQgYyA9IDA7IGMgPD0gQk9BUkQuR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgIGNvbnN0IHggPSBCT0FSRC5HUklEX09SSUdJTl9YIC0gQk9BUkQuVElMRV9TSVpFICogMC41ICsgYyAqIEJPQVJELlRJTEVfU0laRTtcbiAgICAgIGNvbnN0IGxpbmUgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeSgwLjA1LCBCT0FSRC5HUklEX1JPV1MgKiBCT0FSRC5USUxFX1NJWkUpLCBzZWFtTWF0KTtcbiAgICAgIGxpbmUucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgICAgIGxpbmUucG9zaXRpb24uc2V0KHgsIDAuMDE1LCBCT0FSRC5HUklEX09SSUdJTl9aICsgKEJPQVJELkdSSURfUk9XUyAtIDEpICogMC41ICogQk9BUkQuVElMRV9TSVpFKTtcbiAgICAgIHRoaXMuYm9hcmRHcm91cC5hZGQobGluZSk7XG4gICAgfVxuICAgIGZvciAobGV0IHIgPSAwOyByIDw9IEJPQVJELkdSSURfUk9XUzsgcisrKSB7XG4gICAgICBjb25zdCB6ID0gQk9BUkQuR1JJRF9PUklHSU5fWiAtIEJPQVJELlRJTEVfU0laRSAqIDAuNSArIHIgKiBCT0FSRC5USUxFX1NJWkU7XG4gICAgICBjb25zdCBsaW5lID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoQk9BUkQuR1JJRF9DT0xTICogQk9BUkQuVElMRV9TSVpFLCAwLjA1KSwgc2VhbU1hdCk7XG4gICAgICBsaW5lLnJvdGF0aW9uLnggPSAtTWF0aC5QSSAvIDI7XG4gICAgICBsaW5lLnBvc2l0aW9uLnNldCgwLCAwLjAxNSwgeik7XG4gICAgICB0aGlzLmJvYXJkR3JvdXAuYWRkKGxpbmUpO1xuICAgIH1cblxuICAgIC8vIFNjdWxwdGVkIGJsdWUtZ3JheSBsaW1lc3RvbmUgZm9ydCBib3JkZXIgd2FsbHNcbiAgICBjb25zdCB3YWxsTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIG1hcDogY2xpZmZUZXgsXG4gICAgICBjb2xvcjogMHhhYWJjYzksXG4gICAgICByb3VnaG5lc3M6IDAuODIsXG4gICAgfSk7XG4gICAgY29uc3QgbW9zc01hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweDNkOTk3Mywgcm91Z2huZXNzOiAwLjc4IH0pO1xuICAgIGNvbnN0IHRlYWxUcmltTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4MWY3ZjgyLCByb3VnaG5lc3M6IDAuNjUgfSk7XG5cbiAgICAvLyBMZWZ0ICYgcmlnaHQgd2FsbHNcbiAgICBmb3IgKGNvbnN0IHNpZGUgb2YgWy0xLCAxXSkge1xuICAgICAgY29uc3Qgd2FsbCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSgwLjc1LCAxLjA1LCBib2FyZEwgKyAxLjIpLCB3YWxsTWF0KTtcbiAgICAgIHdhbGwucG9zaXRpb24uc2V0KHNpZGUgKiAoQk9BUkQuSEFMRl9XICsgMC4zNiksIDAuMzUsIDApO1xuICAgICAgd2FsbC5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICAgIHdhbGwucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgICB0aGlzLmJvYXJkR3JvdXAuYWRkKHdhbGwpO1xuXG4gICAgICAvLyBTdWJ0bGUgbG93ZXIgY29ybmVyIGJldmVscyB0dWNrZWQgb3V0c2lkZSBsYW5lcyAwICYgNCBpbiBmcm9udCBvZiBnYXRlIHRvd2Vyc1xuICAgICAgY29uc3QgY29ybmVyQm90ID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDEuNDUsIDAuNjUsIDAuNDIpLCB0ZWFsVHJpbU1hdCk7XG4gICAgICBjb3JuZXJCb3QucG9zaXRpb24uc2V0KHNpZGUgKiA1LjQ1LCAwLjMyLCA2LjMyKTtcbiAgICAgIGNvcm5lckJvdC5yb3RhdGlvbi55ID0gc2lkZSAqIC0wLjY4O1xuICAgICAgY29ybmVyQm90LmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgICAgdGhpcy5ib2FyZEdyb3VwLmFkZChjb3JuZXJCb3QpO1xuXG4gICAgICAvLyBVcHBlciBjb3JuZXIgYmV2ZWwgYnVtcGVyc1xuICAgICAgY29uc3QgY29ybmVyID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDIuMSwgMC45LCAwLjUpLCB3YWxsTWF0KTtcbiAgICAgIGNvcm5lci5wb3NpdGlvbi5zZXQoc2lkZSAqIChCT0FSRC5IQUxGX1cgLSAwLjY4KSwgMC40MiwgQk9BUkQuVE9QX1ogKyAwLjY4KTtcbiAgICAgIGNvcm5lci5yb3RhdGlvbi55ID0gc2lkZSAqIC1NYXRoLlBJIC8gNDtcbiAgICAgIGNvcm5lci5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICAgIHRoaXMuYm9hcmRHcm91cC5hZGQoY29ybmVyKTtcbiAgICB9XG5cbiAgICAvLyBUb3AgcmFtcGFydCB3YWxsIHdpdGggYmF0dGxlbWVudHNcbiAgICBjb25zdCB0b3BXYWxsID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KGJvYXJkVyArIDEuNSwgMS4xNSwgMC44NSksIHdhbGxNYXQpO1xuICAgIHRvcFdhbGwucG9zaXRpb24uc2V0KDAsIDAuNDIsIEJPQVJELlRPUF9aIC0gMC40KTtcbiAgICB0b3BXYWxsLmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgIHRvcFdhbGwucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgdGhpcy5ib2FyZEdyb3VwLmFkZCh0b3BXYWxsKTtcblxuICAgIC8vIE1pbmlhdHVyZSBqYWRlIG1vc3MgdHVmdHMgYWxvbmcgd2FsbHNcbiAgICBjb25zdCBtb3NzU3BvdHMgPSBbXG4gICAgICBbLTYuMiwgMC45LCAtNy4yXSwgWzYuMiwgMC45LCAtNS4wXSwgWy02LjIsIDAuOSwgLTEuNV0sIFs2LjIsIDAuOSwgMS44XSxcbiAgICAgIFstNS42LCAxLjAsIC05LjJdLCBbNS40LCAxLjAsIC05LjJdLCBbMC4wLCAxLjAyLCAtOS4zXSwgWy0yLjgsIDEuMCwgLTkuM10sXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IFtteCwgbXksIG16XSBvZiBtb3NzU3BvdHMpIHtcbiAgICAgIGNvbnN0IHR1ZnQgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuU3BoZXJlR2VvbWV0cnkoMC40MiwgMTAsIDgpLCBtb3NzTWF0KTtcbiAgICAgIHR1ZnQuc2NhbGUuc2V0KDEuMjUsIDAuNTUsIDEuMDUpO1xuICAgICAgdHVmdC5wb3NpdGlvbi5zZXQobXgsIG15LCBteik7XG4gICAgICB0dWZ0LmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgICAgdGhpcy5ib2FyZEdyb3VwLmFkZCh0dWZ0KTtcbiAgICB9XG5cbiAgICAvLyBMYXVuY2ggY3JhZGxlIGNhcnZlZCBzdG9uZSByaW5nIGF0IGJvdHRvbSBjZW50ZXJcbiAgICBjb25zdCBjcmFkbGUgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5Ub3J1c0dlb21ldHJ5KDAuNjgsIDAuMTIsIDEwLCAyNCksXG4gICAgICB0aGlzLmNyYWRsZVJpbmdNYXRcbiAgICApO1xuICAgIGNyYWRsZS5yb3RhdGlvbi54ID0gTWF0aC5QSSAvIDI7XG4gICAgY3JhZGxlLnBvc2l0aW9uLnNldChCT0FSRC5MQVVOQ0hfWCwgMC4wOCwgQk9BUkQuTEFVTkNIX1opO1xuICAgIHRoaXMuYm9hcmRHcm91cC5hZGQoY3JhZGxlKTtcblxuICAgIC8vIExheWVyZWQgbWluaWF0dXJlIGNsYXkgY2xpZmYgdGVycmFjZXMgJiBib3VsZGVycyBzdXJyb3VuZGluZyB0aGUgZm9ydCBib2FyZCAobm8gc3RyZXRjaGVkIFVWcyEpXG4gICAgY29uc3QgY2xpZmZNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgbWFwOiBjbGlmZlRleCxcbiAgICAgIGNvbG9yOiAweDhlYTRiMyxcbiAgICAgIHJvdWdobmVzczogMC44NixcbiAgICB9KTtcbiAgICBjb25zdCBjbGlmZkRhcmtNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IDB4NWM3MjgyLFxuICAgICAgcm91Z2huZXNzOiAwLjksXG4gICAgfSk7XG5cbiAgICAvLyBTb2xpZCBzY3VscHRlZCBkaW9yYW1hIHBsaW50aCBkaXJlY3RseSB1bmRlciB0aGUgYm9hcmRcbiAgICBjb25zdCBwbGludGggPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkoYm9hcmRXICsgMi40LCAyLjIsIGJvYXJkTCArIDIuNCksIGNsaWZmRGFya01hdCk7XG4gICAgcGxpbnRoLnBvc2l0aW9uLnNldCgwLCAtMS43NSwgMCk7XG4gICAgcGxpbnRoLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgIHRoaXMuYm9hcmRHcm91cC5hZGQocGxpbnRoKTtcblxuICAgIC8vIFNjdWxwdGVkIGxheWVyZWQgb2N0YWdvbmFsIGNsYXkgY2xpZmYgcGlsbGFycyBmbGFua2luZyB0aGUgZm9ydFxuICAgIGNvbnN0IHJvY2tTcGVjczogQXJyYXk8W251bWJlciwgbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyXT4gPSBbXG4gICAgICBbLTguNCwgLTAuNiwgLTcuOCwgMi42LCAyLjhdLFxuICAgICAgWy05LjAsIC0xLjAsIC0zLjUsIDIuOSwgMi41XSxcbiAgICAgIFstOC42LCAtMC45LCAxLjIsIDIuNywgMi40XSxcbiAgICAgIFstOC44LCAtMS4yLCA1LjgsIDIuNSwgMi4xXSxcbiAgICAgIFs4LjQsIC0wLjYsIC03LjgsIDIuNiwgMi44XSxcbiAgICAgIFs5LjAsIC0xLjAsIC0zLjUsIDIuOSwgMi41XSxcbiAgICAgIFs4LjYsIC0wLjksIDEuMiwgMi43LCAyLjRdLFxuICAgICAgWzguOCwgLTEuMiwgNS44LCAyLjUsIDIuMV0sXG4gICAgICBbLTQuNiwgLTAuNCwgLTExLjQsIDIuOCwgMy4wXSxcbiAgICAgIFswLjAsIC0wLjIsIC0xMS44LCAzLjIsIDMuMl0sXG4gICAgICBbNC42LCAtMC40LCAtMTEuNCwgMi44LCAzLjBdLFxuICAgIF07XG4gICAgZm9yIChjb25zdCBbcngsIHJ5LCByeiwgcmFkLCBoXSBvZiByb2NrU3BlY3MpIHtcbiAgICAgIGNvbnN0IHJvY2sgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQ3lsaW5kZXJHZW9tZXRyeShyYWQgKiAwLjg2LCByYWQgKiAxLjA4LCBoLCA4KSwgY2xpZmZNYXQpO1xuICAgICAgcm9jay5wb3NpdGlvbi5zZXQocngsIHJ5LCByeik7XG4gICAgICByb2NrLnJvdGF0aW9uLnkgPSAocnggKyByeikgKiAwLjM7XG4gICAgICByb2NrLmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgICAgcm9jay5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgICAgIHRoaXMuYm9hcmRHcm91cC5hZGQocm9jayk7XG5cbiAgICAgIC8vIEphZGUgbW9zcyBjYXAgb24gdG9wIG9mIGNsaWZmIGxlZGdlc1xuICAgICAgY29uc3QgY2FwID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkocmFkICogMC43MiwgcmFkICogMC44NCwgMC4zMiwgOCksIG1vc3NNYXQpO1xuICAgICAgY2FwLnBvc2l0aW9uLnNldChyeCwgcnkgKyBoICogMC41ICsgMC4wOCwgcnopO1xuICAgICAgY2FwLnJvdGF0aW9uLnkgPSByb2NrLnJvdGF0aW9uLnk7XG4gICAgICBjYXAucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgICB0aGlzLmJvYXJkR3JvdXAuYWRkKGNhcCk7XG4gICAgfVxuXG4gICAgLy8gU29mdC1lZGdlZCBkcmlmdGluZyBtaXN0IGNsb3VkcyAoZmFkZSB0byAwIHdlbGwgaW5zaWRlIGNhbnZhcyBib3VuZHMgc28gbm8gYm94IGVkZ2UgZXZlciBhcHBlYXJzKVxuICAgIGNvbnN0IG1pc3RDYW52YXMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdjYW52YXMnKTtcbiAgICBtaXN0Q2FudmFzLndpZHRoID0gMjU2O1xuICAgIG1pc3RDYW52YXMuaGVpZ2h0ID0gMjU2O1xuICAgIGNvbnN0IG1jdHggPSBtaXN0Q2FudmFzLmdldENvbnRleHQoJzJkJyk7XG4gICAgaWYgKG1jdHgpIHtcbiAgICAgIGNvbnN0IGdyYWQgPSBtY3R4LmNyZWF0ZVJhZGlhbEdyYWRpZW50KDEyOCwgMTI4LCA4LCAxMjgsIDEyOCwgMTA0KTtcbiAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAsICdyZ2JhKDIzNSwgMjQ4LCAyNTIsIDAuNDIpJyk7XG4gICAgICBncmFkLmFkZENvbG9yU3RvcCgwLjUsICdyZ2JhKDIxOCwgMjM4LCAyNDYsIDAuMTYpJyk7XG4gICAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSgyMTgsIDIzOCwgMjQ2LCAwKScpO1xuICAgICAgbWN0eC5maWxsU3R5bGUgPSBncmFkO1xuICAgICAgbWN0eC5maWxsUmVjdCgwLCAwLCAyNTYsIDI1Nik7XG4gICAgfVxuICAgIGNvbnN0IG1pc3RUZXggPSBuZXcgVEhSRUUuQ2FudmFzVGV4dHVyZShtaXN0Q2FudmFzKTtcbiAgICBjb25zdCBtaXN0TWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICAgIG1hcDogbWlzdFRleCxcbiAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgb3BhY2l0eTogMC42NSxcbiAgICAgIGRlcHRoV3JpdGU6IGZhbHNlLFxuICAgICAgc2lkZTogVEhSRUUuRG91YmxlU2lkZSxcbiAgICB9KTtcbiAgICBjb25zdCBtaXN0U3BlY3MgPSBbXG4gICAgICB7IHg6IC0xMC41LCB5OiAxLjEsIHo6IC05LjUsIHc6IDExLCBoOiAxMSB9LFxuICAgICAgeyB4OiAxMC41LCB5OiAxLjIsIHo6IC05LjgsIHc6IDExLCBoOiAxMSB9LFxuICAgICAgeyB4OiAtMTEuMiwgeTogMC43LCB6OiAwLjUsIHc6IDEwLCBoOiAxMCB9LFxuICAgICAgeyB4OiAxMS4yLCB5OiAwLjcsIHo6IDAuNSwgdzogMTAsIGg6IDEwIH0sXG4gICAgICB7IHg6IDAsIHk6IDEuNCwgejogLTEyLjgsIHc6IDE0LCBoOiAxMCB9LFxuICAgIF07XG4gICAgZm9yIChjb25zdCBtcyBvZiBtaXN0U3BlY3MpIHtcbiAgICAgIGNvbnN0IHBsYW5lID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkobXMudywgbXMuaCksIG1pc3RNYXQpO1xuICAgICAgcGxhbmUucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMiArIDAuMTI7XG4gICAgICBwbGFuZS5wb3NpdGlvbi5zZXQobXMueCwgbXMueSwgbXMueik7XG4gICAgICBwbGFuZS51c2VyRGF0YS5iYXNlWCA9IG1zLng7XG4gICAgICBwbGFuZS51c2VyRGF0YS5zcGVlZCA9IDAuMjIgKyBNYXRoLnJhbmRvbSgpICogMC4xODtcbiAgICAgIHBsYW5lLnVzZXJEYXRhLnBoYXNlID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgICAgdGhpcy5ib2FyZEdyb3VwLmFkZChwbGFuZSk7XG4gICAgICB0aGlzLm1pc3RQbGFuZXMucHVzaChwbGFuZSk7XG4gICAgfVxuXG4gICAgLy8gSW52aXNpYmxlIHJheWNhc3QgcGxhbmUgZm9yIHBvaW50ZXIgYWltaW5nICYgdGlsZSBzZWxlY3Rpb25cbiAgICBjb25zdCByYXlQbGFuZSA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgbmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoYm9hcmRXICsgNiwgYm9hcmRMICsgNiksXG4gICAgICBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoeyB2aXNpYmxlOiBmYWxzZSB9KVxuICAgICk7XG4gICAgcmF5UGxhbmUucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgICByYXlQbGFuZS5wb3NpdGlvbi55ID0gMC4wMjtcbiAgICB0aGlzLmJvYXJkR3JvdXAuYWRkKHJheVBsYW5lKTtcbiAgICByZXR1cm4gcmF5UGxhbmU7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkR2F0ZVdhcmRMaW5lKCk6IHZvaWQge1xuICAgIGNvbnN0IHdhcmQgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkoQk9BUkQuSEFMRl9XICogMS45LCAwLjA4LCAwLjE4KSwgdGhpcy5nYXRlR2xvd01hdCk7XG4gICAgd2FyZC5wb3NpdGlvbi5zZXQoMCwgMC4wNSwgMCk7XG4gICAgdGhpcy5nYXRlR3JvdXAuYWRkKHdhcmQpO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFBsYWNlbWVudEdyaWQoKTogdm9pZCB7XG4gICAgY29uc3QgZ2VvID0gbmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoQk9BUkQuVElMRV9TSVpFIC0gMC4xNiwgQk9BUkQuVElMRV9TSVpFIC0gMC4xNik7XG4gICAgZ2VvLnJvdGF0ZVgoLU1hdGguUEkgLyAyKTtcbiAgICBmb3IgKGxldCByID0gMDsgciA8IEJPQVJELkdSSURfUk9XUzsgcisrKSB7XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IEJPQVJELkdSSURfQ09MUzsgYysrKSB7XG4gICAgICAgIGNvbnN0IHBvcyA9IHRpbGVUb1dvcmxkKGMsIHIpO1xuICAgICAgICBjb25zdCBtYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgICAgICAgIGNvbG9yOiAweDQ1ZThjOCxcbiAgICAgICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgICAgICBvcGFjaXR5OiAwLjE4LFxuICAgICAgICAgIGRlcHRoV3JpdGU6IGZhbHNlLFxuICAgICAgICB9KTtcbiAgICAgICAgY29uc3QgbWVzaCA9IG5ldyBUSFJFRS5NZXNoKGdlbywgbWF0KTtcbiAgICAgICAgbWVzaC5wb3NpdGlvbi5zZXQocG9zLngsIDAuMDUsIHBvcy56KTtcbiAgICAgICAgdGhpcy5wbGFjZW1lbnRHcm91cC5hZGQobWVzaCk7XG4gICAgICAgIHRoaXMuZ3JpZFRpbGVNZXNoZXMucHVzaCh7IGNvbDogYywgcm93OiByLCBtZXNoLCBtYXQgfSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVwZGF0ZUNhbWVyYUZyYW1pbmcoKTogdm9pZCB7XG4gICAgY29uc3QgdyA9IHRoaXMuY2FudmFzLnBhcmVudEVsZW1lbnQ/LmNsaWVudFdpZHRoIHx8IHdpbmRvdy5pbm5lcldpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLmNhbnZhcy5wYXJlbnRFbGVtZW50Py5jbGllbnRIZWlnaHQgfHwgd2luZG93LmlubmVySGVpZ2h0O1xuICAgIGNvbnN0IGFzcGVjdCA9IE1hdGgubWF4KDAuNDUsIHcgLyBNYXRoLm1heCgxLCBoKSk7XG4gICAgdGhpcy5jYW1lcmEuYXNwZWN0ID0gYXNwZWN0O1xuXG4gICAgLy8gUmVzcG9uc2l2ZSBmcmFtaW5nIHNvIHRoZSBlbnRpcmUgc2xvcGVkIGZvcnQgYm9hcmQgKyB0ZWFsIGdhdGUgKyBsYXVuY2ggem9uZSBzdGF5cyBjb21mb3J0YWJseSBmcmFtZWQgb24gYm90aCBkZXNrdG9wIGFuZCBwb3J0cmFpdCBwaG9uZXNcbiAgICBpZiAoYXNwZWN0IDwgMC44NSkge1xuICAgICAgLy8gUG9ydHJhaXQgbW9iaWxlXG4gICAgICB0aGlzLmNhbWVyYS5mb3YgPSA0ODtcbiAgICAgIGNvbnN0IGRpc3RTY2FsZSA9IDAuODUgLyBhc3BlY3Q7XG4gICAgICB0aGlzLmNhbWVyYS5wb3NpdGlvbi5zZXQoMCwgMjEuNiAqIE1hdGgubWluKDEuNDUsIGRpc3RTY2FsZSksIDE2LjQgKiBNYXRoLm1pbigxLjQ1LCBkaXN0U2NhbGUpKTtcbiAgICAgIHRoaXMuY2FtZXJhLmxvb2tBdCgwLCAtMC40LCAxLjApO1xuICAgIH0gZWxzZSBpZiAoYXNwZWN0IDwgMS4yNSkge1xuICAgICAgLy8gTmFycm93IGVkaXRvciBwYW5lIC8gdGFibGV0XG4gICAgICB0aGlzLmNhbWVyYS5mb3YgPSA0MztcbiAgICAgIHRoaXMuY2FtZXJhLnBvc2l0aW9uLnNldCgwLCAyMC42LCAxNi41KTtcbiAgICAgIHRoaXMuY2FtZXJhLmxvb2tBdCgwLCAtMC41LCAwLjk1KTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gV2lkZXNjcmVlbiBkZXNrdG9wXG4gICAgICB0aGlzLmNhbWVyYS5mb3YgPSAzOTtcbiAgICAgIHRoaXMuY2FtZXJhLnBvc2l0aW9uLnNldCgwLCAyMC4yLCAxNi4yKTtcbiAgICAgIHRoaXMuY2FtZXJhLmxvb2tBdCgwLCAtMC41LCAxLjApO1xuICAgIH1cbiAgICB0aGlzLmNhbWVyYS51cGRhdGVQcm9qZWN0aW9uTWF0cml4KCk7XG4gICAgdGhpcy5yZW5kZXJlci5zZXRTaXplKHcsIGgsIGZhbHNlKTtcbiAgfVxuXG4gIC8qKiBSYXljYXN0IHNjcmVlbiBjbGllbnQgY29vcmRpbmF0ZXMgb250byB0aGUgc2xvcGVkIGJvYXJkJ3MgbG9jYWwgKHgsIHopIHBsYW5lICovXG4gIHB1YmxpYyBzY3JlZW5Ub0JvYXJkKGNsaWVudFg6IG51bWJlciwgY2xpZW50WTogbnVtYmVyKTogeyB4OiBudW1iZXI7IHo6IG51bWJlciB9IHwgbnVsbCB7XG4gICAgY29uc3QgcmVjdCA9IHRoaXMuY2FudmFzLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgIGlmIChyZWN0LndpZHRoIDw9IDAgfHwgcmVjdC5oZWlnaHQgPD0gMCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgbmRjWCA9ICgoY2xpZW50WCAtIHJlY3QubGVmdCkgLyByZWN0LndpZHRoKSAqIDIgLSAxO1xuICAgIGNvbnN0IG5kY1kgPSAtKChjbGllbnRZIC0gcmVjdC50b3ApIC8gcmVjdC5oZWlnaHQpICogMiArIDE7XG4gICAgdGhpcy5yYXljYXN0ZXIuc2V0RnJvbUNhbWVyYShuZXcgVEhSRUUuVmVjdG9yMihuZGNYLCBuZGNZKSwgdGhpcy5jYW1lcmEpO1xuICAgIGNvbnN0IGhpdHMgPSB0aGlzLnJheWNhc3Rlci5pbnRlcnNlY3RPYmplY3QodGhpcy5ib2FyZFBsYW5lTWVzaCwgZmFsc2UpO1xuICAgIGlmIChoaXRzLmxlbmd0aCA9PT0gMCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgbG9jYWxQdCA9IHRoaXMuYm9hcmRHcm91cC53b3JsZFRvTG9jYWwoaGl0c1swXS5wb2ludC5jbG9uZSgpKTtcbiAgICByZXR1cm4geyB4OiBsb2NhbFB0LngsIHo6IGxvY2FsUHQueiB9O1xuICB9XG5cbiAgcHVibGljIHNwYXduU3BhcmtzKGV2OiBTcGFya0V2ZW50KTogdm9pZCB7XG4gICAgY29uc3QgZ2VvID0gbmV3IFRIUkVFLlNwaGVyZUdlb21ldHJ5KDAuMTAsIDYsIDYpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgZXYuY291bnQ7IGkrKykge1xuICAgICAgY29uc3QgbWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHsgY29sb3I6IGV2LmNvbG9yLCB0cmFuc3BhcmVudDogdHJ1ZSwgb3BhY2l0eTogMSB9KTtcbiAgICAgIGNvbnN0IG1lc2ggPSBuZXcgVEhSRUUuTWVzaChnZW8sIG1hdCk7XG4gICAgICBtZXNoLnBvc2l0aW9uLnNldChldi54LCBldi55LCBldi56KTtcbiAgICAgIGNvbnN0IGFuZyA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICAgIGNvbnN0IHNwZCA9IDIuMCArIE1hdGgucmFuZG9tKCkgKiA1LjA7XG4gICAgICB0aGlzLmJvYXJkR3JvdXAuYWRkKG1lc2gpO1xuICAgICAgdGhpcy5wYXJ0aWNsZXMucHVzaCh7XG4gICAgICAgIG1lc2gsXG4gICAgICAgIHZ4OiBNYXRoLmNvcyhhbmcpICogc3BkLFxuICAgICAgICB2eTogMi41ICsgTWF0aC5yYW5kb20oKSAqIDQuMCxcbiAgICAgICAgdno6IE1hdGguc2luKGFuZykgKiBzcGQsXG4gICAgICAgIGxpZmU6IDAuMzUgKyBNYXRoLnJhbmRvbSgpICogMC4yNSxcbiAgICAgICAgbWF4TGlmZTogMC41NSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlRW5lbXlWaXN1YWwoZTogRW5lbXlTdGF0ZSk6IFRIUkVFLkdyb3VwIHtcbiAgICBjb25zdCBnID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgY29uc3QgbW9kZWxNYXA6IFJlY29yZDxFbmVteUtpbmQsIHN0cmluZz4gPSB7XG4gICAgICBzcGVhcm1hbjogJ2VuZW15X3NwZWFybWFuJyxcbiAgICAgIHNsaW1lOiAnZW5lbXlfc2xpbWUnLFxuICAgICAgbWluaV9zbGltZTogJ2VuZW15X3NsaW1lJyxcbiAgICAgIHNoaWVsZDogJ2VuZW15X3NoaWVsZCcsXG4gICAgICBzcGxpdF9zbGltZTogJ2VuZW15X3NsaW1lJyxcbiAgICAgIGdvbGVtOiAnZW5lbXlfZ29sZW0nLFxuICAgICAgYm9zczogJ2VuZW15X2Jvc3MnLFxuICAgIH07XG4gICAgY29uc3QgdHBsID0gdGhpcy5nbHRmVGVtcGxhdGVzLmdldChtb2RlbE1hcFtlLmtpbmRdKTtcbiAgICBsZXQgYm9keTogVEhSRUUuT2JqZWN0M0Q7XG4gICAgaWYgKHRwbCkge1xuICAgICAgYm9keSA9IHRwbC5jbG9uZSh0cnVlKTtcbiAgICAgIGNvbnN0IHMgPVxuICAgICAgICBlLmtpbmQgPT09ICdtaW5pX3NsaW1lJyA/IDAuNjggOlxuICAgICAgICBlLmtpbmQgPT09ICdzcGxpdF9zbGltZScgPyAxLjI1IDpcbiAgICAgICAgZS5raW5kID09PSAnZ29sZW0nID8gMS4xNSA6XG4gICAgICAgIGUua2luZCA9PT0gJ2Jvc3MnID8gMS4xOCA6IDEuMDU7XG4gICAgICBib2R5LnNjYWxlLnNldFNjYWxhcihzKTtcbiAgICB9IGVsc2Uge1xuICAgICAgYm9keSA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICBuZXcgVEhSRUUuU3BoZXJlR2VvbWV0cnkoZS5yYWRpdXMsIDE0LCAxMiksXG4gICAgICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweGU4NmI0Niwgcm91Z2huZXNzOiAwLjcgfSlcbiAgICAgICk7XG4gICAgICBib2R5LnBvc2l0aW9uLnkgPSBlLnJhZGl1cztcbiAgICB9XG4gICAgZy5hZGQoYm9keSk7XG4gICAgZy51c2VyRGF0YS5ib2R5ID0gYm9keTtcblxuICAgIC8vIERpZWdldGljIEhQIGJhciBhYm92ZSBlbmVteVxuICAgIGNvbnN0IGJhclcgPSBlLmtpbmQgPT09ICdib3NzJyA/IDEuNyA6IDAuOTU7XG4gICAgY29uc3QgYmFyQmcgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KGJhclcgKyAwLjA4LCAwLjE2KSxcbiAgICAgIG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiAweDFkMjYyZSwgc2lkZTogVEhSRUUuRG91YmxlU2lkZSB9KVxuICAgICk7XG4gICAgY29uc3QgYmFySCA9IGUua2luZCA9PT0gJ2Jvc3MnID8gMi41NSA6IGUua2luZCA9PT0gJ2dvbGVtJyA/IDEuNjUgOiAxLjU1O1xuICAgIGJhckJnLnBvc2l0aW9uLnNldCgwLCBiYXJILCAwKTtcbiAgICBiYXJCZy5yb3RhdGlvbi54ID0gLTAuNjU7XG4gICAgZy5hZGQoYmFyQmcpO1xuXG4gICAgY29uc3QgaHBNYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IGUua2luZCA9PT0gJ2Jvc3MnID8gMHhmZmNiNDcgOiAweGZmNmY0NyxcbiAgICAgIHNpZGU6IFRIUkVFLkRvdWJsZVNpZGUsXG4gICAgfSk7XG4gICAgY29uc3QgaHBGaWxsID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoYmFyVywgMC4xMCksIGhwTWF0KTtcbiAgICBocEZpbGwucG9zaXRpb24uc2V0KDAsIGJhckggKyAwLjAxLCAwLjAyKTtcbiAgICBocEZpbGwucm90YXRpb24ueCA9IC0wLjY1O1xuICAgIGcuYWRkKGhwRmlsbCk7XG4gICAgZy51c2VyRGF0YS5ocEZpbGwgPSBocEZpbGw7XG4gICAgZy51c2VyRGF0YS5ocE1hdCA9IGhwTWF0O1xuICAgIGcudXNlckRhdGEuYmFyVyA9IGJhclc7XG5cbiAgICAvLyBCb3NzIHRlbGVncmFwaCBncm91bmQgcmluZ1xuICAgIGlmIChlLmtpbmQgPT09ICdib3NzJykge1xuICAgICAgY29uc3QgcmluZyA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICBuZXcgVEhSRUUuUmluZ0dlb21ldHJ5KDAuOTUsIDEuMzIsIDI4KSxcbiAgICAgICAgbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHsgY29sb3I6IDB4ZmZkMjRhLCBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlLCB0cmFuc3BhcmVudDogdHJ1ZSwgb3BhY2l0eTogMC4wIH0pXG4gICAgICApO1xuICAgICAgcmluZy5yb3RhdGlvbi54ID0gLU1hdGguUEkgLyAyO1xuICAgICAgcmluZy5wb3NpdGlvbi55ID0gMC4wNjtcbiAgICAgIGcuYWRkKHJpbmcpO1xuICAgICAgZy51c2VyRGF0YS50ZWxlZ3JhcGhSaW5nID0gcmluZztcbiAgICB9XG5cbiAgICB0aGlzLmJvYXJkR3JvdXAuYWRkKGcpO1xuICAgIHJldHVybiBnO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVEZXZpY2VWaXN1YWwoa2luZDogRGV2aWNlS2luZCwgcm90YXRpb246IG51bWJlcik6IFRIUkVFLkdyb3VwIHtcbiAgICBjb25zdCBnID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgaWYgKGtpbmQgPT09ICdsYXZhJykge1xuICAgICAgLy8gU2N1bHB0ZWQgZ2xvd3N0b25lIG1vbHRlbiBsYXZhIHRyZW5jaFxuICAgICAgY29uc3QgZnJhbWUgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgbmV3IFRIUkVFLkJveEdlb21ldHJ5KDEuNzgsIDAuMTYsIDEuNzgpLFxuICAgICAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHgzZjQ5NTQsIHJvdWdobmVzczogMC44NSB9KVxuICAgICAgKTtcbiAgICAgIGZyYW1lLnBvc2l0aW9uLnkgPSAwLjA4O1xuICAgICAgZnJhbWUucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgICBnLmFkZChmcmFtZSk7XG5cbiAgICAgIGNvbnN0IHBvb2wgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgbmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoMS40MiwgMS40MiksXG4gICAgICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICAgICAgY29sb3I6IDB4ZmY2MjI0LFxuICAgICAgICAgIGVtaXNzaXZlOiAweGZmNDUxMixcbiAgICAgICAgICBlbWlzc2l2ZUludGVuc2l0eTogMS41LFxuICAgICAgICAgIHJvdWdobmVzczogMC4yNSxcbiAgICAgICAgfSlcbiAgICAgICk7XG4gICAgICBwb29sLnJvdGF0aW9uLnggPSAtTWF0aC5QSSAvIDI7XG4gICAgICBwb29sLnBvc2l0aW9uLnkgPSAwLjE3O1xuICAgICAgZy5hZGQocG9vbCk7XG5cbiAgICAgIC8vIENsZWFyIGhhemFyZCB3YXJuaW5nIGNvcm5lciBjaGV2cm9ucyBzbyBwbGF5ZXJzIGtub3cgbWFyYmxlIG1lbHRzIGhlcmUhXG4gICAgICBjb25zdCB3YXJuUmluZyA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICBuZXcgVEhSRUUuUmluZ0dlb21ldHJ5KDAuNzYsIDAuODgsIDQpLFxuICAgICAgICBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoeyBjb2xvcjogMHhmZmI4MzAsIHNpZGU6IFRIUkVFLkRvdWJsZVNpZGUsIHRyYW5zcGFyZW50OiB0cnVlLCBvcGFjaXR5OiAwLjg1IH0pXG4gICAgICApO1xuICAgICAgd2FyblJpbmcucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgICAgIHdhcm5SaW5nLnJvdGF0aW9uLnogPSBNYXRoLlBJIC8gNDtcbiAgICAgIHdhcm5SaW5nLnBvc2l0aW9uLnkgPSAwLjE4O1xuICAgICAgZy5hZGQod2FyblJpbmcpO1xuICAgICAgcmV0dXJuIGc7XG4gICAgfVxuXG4gICAgY29uc3QgdHBsID0gdGhpcy5nbHRmVGVtcGxhdGVzLmdldChgZGV2aWNlXyR7a2luZH1gKTtcbiAgICBpZiAodHBsKSB7XG4gICAgICBjb25zdCBtID0gdHBsLmNsb25lKHRydWUpO1xuICAgICAgbS5zY2FsZS5zZXRTY2FsYXIoMS4wKTtcbiAgICAgIGcuYWRkKG0pO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBmYWxsYmFjayA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICBuZXcgVEhSRUUuQ3lsaW5kZXJHZW9tZXRyeSgwLjU1LCAwLjYsIDAuNiwgMTQpLFxuICAgICAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHgyZWM0YjYsIHJvdWdobmVzczogMC42IH0pXG4gICAgICApO1xuICAgICAgZmFsbGJhY2sucG9zaXRpb24ueSA9IDAuMztcbiAgICAgIGcuYWRkKGZhbGxiYWNrKTtcbiAgICB9XG5cbiAgICAvLyBXaW5kIHZhbmUgdmlzaWJsZSBhaXJmbG93IGNoZXZyb25zXG4gICAgaWYgKGtpbmQgPT09ICd3aW5kJykge1xuICAgICAgY29uc3QgYXJyb3dNYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoeyBjb2xvcjogMHg1ZmY3ZDAsIHRyYW5zcGFyZW50OiB0cnVlLCBvcGFjaXR5OiAwLjY4LCBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlIH0pO1xuICAgICAgY29uc3QgY2hldnJvbnMgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICAgIGNvbnN0IGNvbmUgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQ29uZUdlb21ldHJ5KDAuMjQsIDAuNDIsIDMpLCBhcnJvd01hdCk7XG4gICAgICAgIGNvbmUucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgICAgICAgY29uZS5wb3NpdGlvbi5zZXQoMCwgMC4zNiwgLTAuOCAtIGkgKiAwLjY1KTtcbiAgICAgICAgY2hldnJvbnMuYWRkKGNvbmUpO1xuICAgICAgfVxuICAgICAgZy5hZGQoY2hldnJvbnMpO1xuICAgICAgZy51c2VyRGF0YS53aW5kQ2hldnJvbnMgPSBjaGV2cm9ucztcbiAgICB9XG5cbiAgICAvLyBDbG9ja3dvcmsgcGFkZGxlIGJyYXNzIHJhaWwgdW5kZXJuZWF0aFxuICAgIGlmIChraW5kID09PSAncGFkZGxlJykge1xuICAgICAgY29uc3QgcmFpbCA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkoMy4yLCAwLjA4LCAwLjIyKSxcbiAgICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4OWM3YjM4LCByb3VnaG5lc3M6IDAuNDUsIG1ldGFsbmVzczogMC41IH0pXG4gICAgICApO1xuICAgICAgcmFpbC5wb3NpdGlvbi55ID0gMC4wNTtcbiAgICAgIGcudXNlckRhdGEucmFpbCA9IHJhaWw7XG4gICAgfVxuXG4gICAgLy8gUm90YXRpb246IDA9LVosIDE9K1gsIDI9K1osIDM9LVggPT4gVGhyZWUuanMgWSByb3RhdGlvbiA9IC1yb3QgKiBQSS8yXG4gICAgZy5yb3RhdGlvbi55ID0gLXJvdGF0aW9uICogKE1hdGguUEkgLyAyKTtcbiAgICByZXR1cm4gZztcbiAgfVxuXG4gIHB1YmxpYyBzeW5jQW5kUmVuZGVyKFxuICAgIHNpbTogUGluYmFsbFNpbSxcbiAgICBkdDogbnVtYmVyLFxuICAgIGFpbVBvaW50czogQXJyYXk8eyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0+XG4gICk6IHZvaWQge1xuICAgIC8vIEFuaW1hdGUgZHJpZnRpbmcgbWlzdFxuICAgIGZvciAoY29uc3QgbXAgb2YgdGhpcy5taXN0UGxhbmVzKSB7XG4gICAgICBtcC5wb3NpdGlvbi54ID0gbXAudXNlckRhdGEuYmFzZVggKyBNYXRoLnNpbihzaW0udGltZSAqIG1wLnVzZXJEYXRhLnNwZWVkICsgbXAudXNlckRhdGEucGhhc2UpICogMS40O1xuICAgIH1cblxuICAgIC8vIFNjcmVlbiBzaGFrZSBvbiBib2FyZEdyb3VwXG4gICAgaWYgKHNpbS5zY3JlZW5TaGFrZSA+IDAuMDEpIHtcbiAgICAgIGNvbnN0IG1hZyA9IHNpbS5zY3JlZW5TaGFrZSAqIDAuMTQ7XG4gICAgICB0aGlzLmJvYXJkR3JvdXAucG9zaXRpb24uc2V0KChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIG1hZywgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogbWFnLCAwKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5ib2FyZEdyb3VwLnBvc2l0aW9uLnNldCgwLCAwLCAwKTtcbiAgICB9XG5cbiAgICAvLyBHYXRlIGhpdCBmbGFzaFxuICAgIHRoaXMuZ2F0ZUdsb3dNYXQuZW1pc3NpdmUuc2V0SGV4KHNpbS5nYXRlRmxhc2ggPiAwLjEgPyAweGZmNTUzMyA6IDB4MWZiOGFhKTtcbiAgICB0aGlzLmdhdGVHbG93TWF0LmVtaXNzaXZlSW50ZW5zaXR5ID0gMC45ICsgc2ltLmdhdGVGbGFzaCAqIDIuMjtcblxuICAgIC8vIENyYWRsZSByZWFkeSBtYXJibGUgKHNjYWxlcyBzbW9vdGhseSBkdXJpbmcgMC4zcyBjb29sZG93bjsgaGlkZGVuIHdoZW4gY2FwYWNpdHkgZnVsbClcbiAgICBjb25zdCBzaG93Qm9hcmRNYXJibGVzID0gc2ltLnNjcmVlbiAhPT0gJ3ZpY3RvcnknICYmIHNpbS5zY3JlZW4gIT09ICdnYW1lb3Zlcic7XG4gICAgY29uc3QgaGFzQ3JhZGxlTWFyYmxlID0gc2hvd0JvYXJkTWFyYmxlcyAmJiBzaW0uYXZhaWxhYmxlTWFyYmxlcyA+IDA7XG4gICAgY29uc3QgY29vbEZyYWMgPSBzaW0ubGF1bmNoQ29vbGRvd24gPiAwID8gMSAtIHNpbS5sYXVuY2hDb29sZG93biAvIEJPQVJELkxBVU5DSF9DT09MRE9XTiA6IDE7XG4gICAgY29uc3QgY3JhZGxlU2NhbGUgPSAwLjQgKyAwLjYgKiBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBjb29sRnJhYykpO1xuICAgIHRoaXMuY3JhZGxlTWFyYmxlTWVzaC52aXNpYmxlID0gaGFzQ3JhZGxlTWFyYmxlO1xuICAgIHRoaXMuY3JhZGxlU2hhZG93LnZpc2libGUgPSBoYXNDcmFkbGVNYXJibGU7XG4gICAgdGhpcy5jcmFkbGVMaWdodC52aXNpYmxlID0gaGFzQ3JhZGxlTWFyYmxlICYmIHNpbS5sYXVuY2hDb29sZG93biA8PSAwO1xuICAgIHRoaXMuY3JhZGxlTWFyYmxlTWVzaC5zY2FsZS5zZXRTY2FsYXIoY3JhZGxlU2NhbGUpO1xuICAgIHRoaXMuY3JhZGxlU2hhZG93LnNjYWxlLnNldFNjYWxhcihjcmFkbGVTY2FsZSk7XG4gICAgdGhpcy5jcmFkbGVSaW5nTWF0LmVtaXNzaXZlLnNldEhleChcbiAgICAgIHNpbS5sYXVuY2hlckZlZWRiYWNrS2luZCA9PT0gJ2Z1bGwnICYmIHNpbS5sYXVuY2hlckZlZWRiYWNrVGltZXIgPiAwID8gMHhmZjVhMzYgOiAweDE2NmU2OFxuICAgICk7XG4gICAgdGhpcy5jcmFkbGVSaW5nTWF0LmVtaXNzaXZlSW50ZW5zaXR5ID0gc2ltLmF2YWlsYWJsZU1hcmJsZXMgPiAwID8gMC40NSA6IDAuMTI7XG5cbiAgICAvLyBBY3RpdmUgbGF1bmNoZWQgbWFyYmxlc1xuICAgIGNvbnN0IGxpdmVJZHMgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgICBmb3IgKGNvbnN0IG0gb2Ygc2ltLm1hcmJsZXMpIHtcbiAgICAgIGxpdmVJZHMuYWRkKG0uaWQpO1xuICAgICAgbGV0IHZpcyA9IHRoaXMuYWN0aXZlTWFyYmxlVmlzdWFscy5nZXQobS5pZCk7XG4gICAgICBpZiAoIXZpcykge1xuICAgICAgICBjb25zdCBtZXNoID0gbmV3IFRIUkVFLk1lc2godGhpcy5tYXJibGVHZW8sIHRoaXMubWFyYmxlTWF0KTtcbiAgICAgICAgbWVzaC5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5ib2FyZEdyb3VwLmFkZChtZXNoKTtcblxuICAgICAgICBjb25zdCBzaGFkb3cgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgICB0aGlzLm1hcmJsZVNoYWRvd0dlbyxcbiAgICAgICAgICBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoeyBjb2xvcjogMHgxYTI2MzAsIHRyYW5zcGFyZW50OiB0cnVlLCBvcGFjaXR5OiAwLjM1LCBkZXB0aFdyaXRlOiBmYWxzZSB9KVxuICAgICAgICApO1xuICAgICAgICBzaGFkb3cucG9zaXRpb24ueSA9IDAuMDM7XG4gICAgICAgIHRoaXMuYm9hcmRHcm91cC5hZGQoc2hhZG93KTtcblxuICAgICAgICBjb25zdCB0cmFpbERvdHM6IFRIUkVFLk1lc2hbXSA9IFtdO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDEwOyBpKyspIHtcbiAgICAgICAgICBjb25zdCB0ZCA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICAgICAgdGhpcy50cmFpbERvdEdlbyxcbiAgICAgICAgICAgIG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiAweDdlZjdlYywgdHJhbnNwYXJlbnQ6IHRydWUsIG9wYWNpdHk6IDAuNDUgfSlcbiAgICAgICAgICApO1xuICAgICAgICAgIHRkLnZpc2libGUgPSBmYWxzZTtcbiAgICAgICAgICB0aGlzLmJvYXJkR3JvdXAuYWRkKHRkKTtcbiAgICAgICAgICB0cmFpbERvdHMucHVzaCh0ZCk7XG4gICAgICAgIH1cbiAgICAgICAgdmlzID0geyBtZXNoLCBzaGFkb3csIHRyYWlsRG90cyB9O1xuICAgICAgICB0aGlzLmFjdGl2ZU1hcmJsZVZpc3VhbHMuc2V0KG0uaWQsIHZpcyk7XG4gICAgICB9XG5cbiAgICAgIHZpcy5tZXNoLnZpc2libGUgPSBzaG93Qm9hcmRNYXJibGVzO1xuICAgICAgdmlzLnNoYWRvdy52aXNpYmxlID0gc2hvd0JvYXJkTWFyYmxlcztcbiAgICAgIGlmIChzaG93Qm9hcmRNYXJibGVzKSB7XG4gICAgICAgIHZpcy5tZXNoLnBvc2l0aW9uLnNldChtLngsIG0uaG9wWSArIG0ucmFkaXVzLCBtLnopO1xuICAgICAgICB2aXMubWVzaC5yb3RhdGlvbi54ID0gbS5zcGluQW5nbGU7XG4gICAgICAgIHZpcy5zaGFkb3cucG9zaXRpb24uc2V0KG0ueCwgMC4wMywgbS56KTtcbiAgICAgICAgY29uc3Qgc1NjYWxlID0gTWF0aC5tYXgoMC40NSwgMS4wIC0gbS5ob3BZICogMC4xOCk7XG4gICAgICAgIHZpcy5zaGFkb3cuc2NhbGUuc2V0U2NhbGFyKHNTY2FsZSk7XG4gICAgICB9XG5cbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdmlzLnRyYWlsRG90cy5sZW5ndGg7IGkrKykge1xuICAgICAgICBjb25zdCBkb3QgPSB2aXMudHJhaWxEb3RzW2ldO1xuICAgICAgICBpZiAoc2hvd0JvYXJkTWFyYmxlcyAmJiBpIDwgbS50cmFpbC5sZW5ndGgpIHtcbiAgICAgICAgICBjb25zdCBwdCA9IG0udHJhaWxbaV07XG4gICAgICAgICAgZG90LnZpc2libGUgPSB0cnVlO1xuICAgICAgICAgIGRvdC5wb3NpdGlvbi5zZXQocHQueCwgcHQueSwgcHQueik7XG4gICAgICAgICAgY29uc3QgZnJhYyA9IChpICsgMSkgLyBtLnRyYWlsLmxlbmd0aDtcbiAgICAgICAgICBkb3Quc2NhbGUuc2V0U2NhbGFyKDAuMzUgKyBmcmFjICogMC44NSk7XG4gICAgICAgICAgKGRvdC5tYXRlcmlhbCBhcyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCkub3BhY2l0eSA9IGZyYWMgKiAwLjU7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgZG90LnZpc2libGUgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAoY29uc3QgW2lkLCB2aXNdIG9mIHRoaXMuYWN0aXZlTWFyYmxlVmlzdWFscykge1xuICAgICAgaWYgKCFsaXZlSWRzLmhhcyhpZCkpIHtcbiAgICAgICAgdGhpcy5ib2FyZEdyb3VwLnJlbW92ZSh2aXMubWVzaCk7XG4gICAgICAgIHRoaXMuYm9hcmRHcm91cC5yZW1vdmUodmlzLnNoYWRvdyk7XG4gICAgICAgICh2aXMuc2hhZG93Lm1hdGVyaWFsIGFzIFRIUkVFLk1hdGVyaWFsKS5kaXNwb3NlKCk7XG4gICAgICAgIGZvciAoY29uc3QgdGQgb2YgdmlzLnRyYWlsRG90cykge1xuICAgICAgICAgIHRoaXMuYm9hcmRHcm91cC5yZW1vdmUodGQpO1xuICAgICAgICAgICh0ZC5tYXRlcmlhbCBhcyBUSFJFRS5NYXRlcmlhbCkuZGlzcG9zZSgpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuYWN0aXZlTWFyYmxlVmlzdWFscy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChzaG93Qm9hcmRNYXJibGVzICYmIHNpbS5tYXJibGVzLmxlbmd0aCA+IDApIHtcbiAgICAgIGNvbnN0IGxlYWQgPSBzaW0ubWFyYmxlc1swXTtcbiAgICAgIHRoaXMubGVhZE1hcmJsZUxpZ2h0LnZpc2libGUgPSB0cnVlO1xuICAgICAgdGhpcy5sZWFkTWFyYmxlTGlnaHQucG9zaXRpb24uc2V0KGxlYWQueCwgbGVhZC5ob3BZICsgMC45NSwgbGVhZC56KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5sZWFkTWFyYmxlTGlnaHQudmlzaWJsZSA9IGZhbHNlO1xuICAgIH1cblxuICAgIC8vIEFpbSB0cmFqZWN0b3J5IGRvdHNcbiAgICBjb25zdCBhaW1SZWFkeSA9IHNpbS5jYW5MYXVuY2goKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuYWltRG90cy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgZG90ID0gdGhpcy5haW1Eb3RzW2ldO1xuICAgICAgaWYgKGkgPCBhaW1Qb2ludHMubGVuZ3RoICYmIHNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICBjb25zdCBwdCA9IGFpbVBvaW50c1tpXTtcbiAgICAgICAgZG90LnZpc2libGUgPSB0cnVlO1xuICAgICAgICBkb3QucG9zaXRpb24uc2V0KHB0LngsIHB0LnksIHB0LnopO1xuICAgICAgICBjb25zdCBmYWRlID0gMSAtIGkgLyBNYXRoLm1heCgxLCBhaW1Qb2ludHMubGVuZ3RoKTtcbiAgICAgICAgZG90LnNjYWxlLnNldFNjYWxhcigwLjU1ICsgZmFkZSAqIDAuNjUpO1xuICAgICAgICAoZG90Lm1hdGVyaWFsIGFzIFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKS5vcGFjaXR5ID0gKGFpbVJlYWR5ID8gMC4zNSArIGZhZGUgKiAwLjYgOiAwLjE2ICsgZmFkZSAqIDAuMjIpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZG90LnZpc2libGUgPSBmYWxzZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBTeW5jIEVuZW1pZXNcbiAgICBjb25zdCBhY3RpdmVJZHMgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgICBmb3IgKGNvbnN0IGUgb2Ygc2ltLmVuZW1pZXMpIHtcbiAgICAgIGlmICghZS5hbGl2ZSkgY29udGludWU7XG4gICAgICBhY3RpdmVJZHMuYWRkKGUuaWQpO1xuICAgICAgbGV0IGcgPSB0aGlzLmVuZW15TWVzaGVzLmdldChlLmlkKTtcbiAgICAgIGlmICghZykge1xuICAgICAgICBnID0gdGhpcy5jcmVhdGVFbmVteVZpc3VhbChlKTtcbiAgICAgICAgdGhpcy5lbmVteU1lc2hlcy5zZXQoZS5pZCwgZyk7XG4gICAgICB9XG4gICAgICBjb25zdCBob3AgPSBlLmtpbmQgPT09ICdzbGltZScgfHwgZS5raW5kID09PSAnbWluaV9zbGltZScgfHwgZS5raW5kID09PSAnc3BsaXRfc2xpbWUnXG4gICAgICAgID8gTWF0aC5hYnMoTWF0aC5zaW4oZS5hbmltUGhhc2UpKSAqIDAuMjRcbiAgICAgICAgOiBNYXRoLmFicyhNYXRoLnNpbihlLmFuaW1QaGFzZSkpICogMC4wODtcbiAgICAgIGcucG9zaXRpb24uc2V0KGUueCwgaG9wLCBlLnopO1xuICAgICAgZy5yb3RhdGlvbi56ID0gTWF0aC5zaW4oZS5hbmltUGhhc2UpICogKGUua2luZCA9PT0gJ2dvbGVtJyA/IDAuMDkgOiAwLjA2KTtcblxuICAgICAgLy8gU3F1YXNoIG9uIGhpdFxuICAgICAgY29uc3QgYm9keSA9IGcudXNlckRhdGEuYm9keSBhcyBUSFJFRS5PYmplY3QzRDtcbiAgICAgIGlmIChlLmhpdEZsYXNoID4gMC4wNSkge1xuICAgICAgICBib2R5LnNjYWxlLnkgPSAwLjg1ICsgKDEgLSBlLmhpdEZsYXNoKSAqIDAuMTU7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBiYXNlU2NhbGUgPVxuICAgICAgICAgIGUua2luZCA9PT0gJ21pbmlfc2xpbWUnID8gMC42OCA6XG4gICAgICAgICAgZS5raW5kID09PSAnc3BsaXRfc2xpbWUnID8gMS4yNSA6XG4gICAgICAgICAgZS5raW5kID09PSAnZ29sZW0nID8gMS4xNSA6XG4gICAgICAgICAgZS5raW5kID09PSAnYm9zcycgPyAxLjE4IDogMS4wNTtcbiAgICAgICAgYm9keS5zY2FsZS5zZXRTY2FsYXIoYmFzZVNjYWxlKTtcbiAgICAgIH1cblxuICAgICAgLy8gSFAgYmFyIHVwZGF0ZVxuICAgICAgY29uc3QgaHBGaWxsID0gZy51c2VyRGF0YS5ocEZpbGwgYXMgVEhSRUUuTWVzaDtcbiAgICAgIGNvbnN0IGhwTWF0ID0gZy51c2VyRGF0YS5ocE1hdCBhcyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbDtcbiAgICAgIGNvbnN0IGJhclcgPSBnLnVzZXJEYXRhLmJhclcgYXMgbnVtYmVyO1xuICAgICAgY29uc3QgcmF0aW8gPSBlLmtpbmQgPT09ICdib3NzJyAmJiBlLmFybW9yID4gMFxuICAgICAgICA/IGUuYXJtb3IgLyBlLm1heEFybW9yXG4gICAgICAgIDogTWF0aC5tYXgoMC4wMiwgZS5ocCAvIGUubWF4SHApO1xuICAgICAgaHBGaWxsLnNjYWxlLnggPSByYXRpbztcbiAgICAgIGhwRmlsbC5wb3NpdGlvbi54ID0gLShiYXJXICogKDEgLSByYXRpbykpICogMC41O1xuICAgICAgaWYgKGUua2luZCA9PT0gJ2Jvc3MnKSB7XG4gICAgICAgIGhwTWF0LmNvbG9yLnNldEhleChlLmFybW9yID4gMCA/IDB4N2NiNWQ5IDogMHhmZmNiNDcpO1xuICAgICAgfVxuXG4gICAgICAvLyBCb3NzIHRlbGVncmFwaCByaW5nXG4gICAgICBjb25zdCByaW5nID0gZy51c2VyRGF0YS50ZWxlZ3JhcGhSaW5nIGFzIFRIUkVFLk1lc2ggfCB1bmRlZmluZWQ7XG4gICAgICBpZiAocmluZykge1xuICAgICAgICBjb25zdCBtYXQgPSByaW5nLm1hdGVyaWFsIGFzIFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsO1xuICAgICAgICBpZiAoZS5zdXJnZVRpbWVyID4gMCkge1xuICAgICAgICAgIG1hdC5jb2xvci5zZXRIZXgoMHhmZjRhMzMpO1xuICAgICAgICAgIG1hdC5vcGFjaXR5ID0gMC44NTtcbiAgICAgICAgICByaW5nLnNjYWxlLnNldFNjYWxhcigxLjIpO1xuICAgICAgICB9IGVsc2UgaWYgKGUudGVsZWdyYXBoVGltZXIgPCAxLjApIHtcbiAgICAgICAgICBtYXQuY29sb3Iuc2V0SGV4KDB4ZmZkMjRhKTtcbiAgICAgICAgICBtYXQub3BhY2l0eSA9IDAuNDUgKyAwLjQ1ICogTWF0aC5zaW4oc2ltLnRpbWUgKiAxOCk7XG4gICAgICAgICAgcmluZy5zY2FsZS5zZXRTY2FsYXIoMS4wICsgMC4xNSAqIE1hdGguc2luKHNpbS50aW1lICogMTgpKTtcbiAgICAgICAgfSBlbHNlIGlmIChlLmFybW9yID09PSAwKSB7XG4gICAgICAgICAgbWF0LmNvbG9yLnNldEhleCgweGZmZTE2Nik7XG4gICAgICAgICAgbWF0Lm9wYWNpdHkgPSAwLjM1O1xuICAgICAgICAgIHJpbmcuc2NhbGUuc2V0U2NhbGFyKDEuMCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgbWF0Lm9wYWNpdHkgPSAwLjA7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgZm9yIChjb25zdCBbaWQsIGddIG9mIHRoaXMuZW5lbXlNZXNoZXMpIHtcbiAgICAgIGlmICghYWN0aXZlSWRzLmhhcyhpZCkpIHtcbiAgICAgICAgdGhpcy5ib2FyZEdyb3VwLnJlbW92ZShnKTtcbiAgICAgICAgdGhpcy5lbmVteU1lc2hlcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFN5bmMgUGxhY2VkIERldmljZXNcbiAgICBjb25zdCBhY3RpdmVEZXZJZHMgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgICBmb3IgKGNvbnN0IGQgb2Ygc2ltLmRldmljZXMpIHtcbiAgICAgIGFjdGl2ZURldklkcy5hZGQoZC5pZCk7XG4gICAgICBsZXQgZyA9IHRoaXMuZGV2aWNlTWVzaGVzLmdldChkLmlkKTtcbiAgICAgIGlmICghZykge1xuICAgICAgICBnID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgICAgIGNvbnN0IG1haW5WaXMgPSB0aGlzLmNyZWF0ZURldmljZVZpc3VhbChkLmtpbmQsIGQucm90YXRpb24pO1xuICAgICAgICBnLmFkZChtYWluVmlzKTtcbiAgICAgICAgZy51c2VyRGF0YS5tYWluVmlzID0gbWFpblZpcztcblxuICAgICAgICBpZiAoZC5raW5kID09PSAncGFkZGxlJyAmJiBtYWluVmlzLnVzZXJEYXRhLnJhaWwpIHtcbiAgICAgICAgICBjb25zdCByYWlsID0gbWFpblZpcy51c2VyRGF0YS5yYWlsIGFzIFRIUkVFLk1lc2g7XG4gICAgICAgICAgY29uc3QgYmFzZSA9IHRpbGVUb1dvcmxkKGQuY29sLCBkLnJvdyk7XG4gICAgICAgICAgcmFpbC5wb3NpdGlvbi5zZXQoYmFzZS54LCAwLjA1LCBiYXNlLnopO1xuICAgICAgICAgIHRoaXMuYm9hcmRHcm91cC5hZGQocmFpbCk7XG4gICAgICAgICAgZy51c2VyRGF0YS53b3JsZFJhaWwgPSByYWlsO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGQua2luZCA9PT0gJ3BvcnRhbCcgJiYgZC5leGl0Q29sICE9PSB1bmRlZmluZWQgJiYgZC5leGl0Um93ICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICBjb25zdCBleGl0VmlzID0gdGhpcy5jcmVhdGVEZXZpY2VWaXN1YWwoJ3BvcnRhbCcsIChkLnJvdGF0aW9uICsgMikgJSA0KTtcbiAgICAgICAgICBjb25zdCBwb3NBID0gdGlsZVRvV29ybGQoZC5jb2wsIGQucm93KTtcbiAgICAgICAgICBjb25zdCBwb3NCID0gdGlsZVRvV29ybGQoZC5leGl0Q29sLCBkLmV4aXRSb3cpO1xuICAgICAgICAgIGV4aXRWaXMucG9zaXRpb24uc2V0KHBvc0IueCAtIHBvc0EueCwgMCwgcG9zQi56IC0gcG9zQS56KTtcbiAgICAgICAgICBnLmFkZChleGl0VmlzKTtcblxuICAgICAgICAgIC8vIEdsb3dpbmcgcnVuZSBsaW5rIHJpYmJvbiBiZXR3ZWVuIHBhaXJlZCBwb3J0YWxzXG4gICAgICAgICAgY29uc3QgbGlua0xlbiA9IE1hdGguaHlwb3QocG9zQi54IC0gcG9zQS54LCBwb3NCLnogLSBwb3NBLnopO1xuICAgICAgICAgIGNvbnN0IGxpbmsgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgICAgIG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KDAuMjIsIGxpbmtMZW4pLFxuICAgICAgICAgICAgbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHsgY29sb3I6IDB4YTY3NWZmLCB0cmFuc3BhcmVudDogdHJ1ZSwgb3BhY2l0eTogMC40NSwgc2lkZTogVEhSRUUuRG91YmxlU2lkZSB9KVxuICAgICAgICAgICk7XG4gICAgICAgICAgbGluay5yb3RhdGlvbi54ID0gLU1hdGguUEkgLyAyO1xuICAgICAgICAgIGxpbmsucm90YXRpb24ueiA9IE1hdGguYXRhbjIocG9zQi54IC0gcG9zQS54LCBwb3NCLnogLSBwb3NBLnopO1xuICAgICAgICAgIGxpbmsucG9zaXRpb24uc2V0KChwb3NCLnggLSBwb3NBLngpICogMC41LCAwLjA2LCAocG9zQi56IC0gcG9zQS56KSAqIDAuNSk7XG4gICAgICAgICAgZy5hZGQobGluayk7XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBiYXNlID0gdGlsZVRvV29ybGQoZC5jb2wsIGQucm93KTtcbiAgICAgICAgZy5wb3NpdGlvbi5zZXQoYmFzZS54LCAwLCBiYXNlLnopO1xuICAgICAgICB0aGlzLmJvYXJkR3JvdXAuYWRkKGcpO1xuICAgICAgICB0aGlzLmRldmljZU1lc2hlcy5zZXQoZC5pZCwgZyk7XG4gICAgICB9XG5cbiAgICAgIGlmIChkLmtpbmQgPT09ICdwYWRkbGUnKSB7XG4gICAgICAgIGNvbnN0IHBjID0gc2ltLmdldFBhZGRsZUNlbnRlcihkKTtcbiAgICAgICAgZy5wb3NpdGlvbi5zZXQocGMueCwgMCwgcGMueik7XG4gICAgICB9XG5cbiAgICAgIC8vIFB1bHNlIGFuaW1hdGlvbiBvbiBhY3RpdmF0aW9uXG4gICAgICBjb25zdCBtYWluVmlzID0gZy51c2VyRGF0YS5tYWluVmlzIGFzIFRIUkVFLkdyb3VwO1xuICAgICAgY29uc3QgcFNjYWxlID0gMS4wICsgZC5wdWxzZSAqIDAuMjI7XG4gICAgICBtYWluVmlzLnNjYWxlLnNldChwU2NhbGUsIDEuMCArIGQucHVsc2UgKiAwLjE0LCBwU2NhbGUpO1xuXG4gICAgICAvLyBBbmltYXRlIHdpbmQgY2hldnJvbnMgc2Nyb2xsaW5nXG4gICAgICBjb25zdCBjaGV2cm9ucyA9IG1haW5WaXMudXNlckRhdGEud2luZENoZXZyb25zIGFzIFRIUkVFLkdyb3VwIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKGNoZXZyb25zKSB7XG4gICAgICAgIGNoZXZyb25zLmNoaWxkcmVuLmZvckVhY2goKGMsIGlkeCkgPT4ge1xuICAgICAgICAgIGNvbnN0IHQgPSAoKHNpbS50aW1lICogMi4yICsgaWR4ICogMC4zMykgJSAxKTtcbiAgICAgICAgICBjLnBvc2l0aW9uLnogPSAtMC42IC0gdCAqIDIuMDtcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuICAgIGZvciAoY29uc3QgW2lkLCBnXSBvZiB0aGlzLmRldmljZU1lc2hlcykge1xuICAgICAgaWYgKCFhY3RpdmVEZXZJZHMuaGFzKGlkKSkge1xuICAgICAgICBpZiAoZy51c2VyRGF0YS53b3JsZFJhaWwpIHRoaXMuYm9hcmRHcm91cC5yZW1vdmUoZy51c2VyRGF0YS53b3JsZFJhaWwgYXMgVEhSRUUuT2JqZWN0M0QpO1xuICAgICAgICB0aGlzLmJvYXJkR3JvdXAucmVtb3ZlKGcpO1xuICAgICAgICB0aGlzLmRldmljZU1lc2hlcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFBsYWNlbWVudCBNb2RlIEdyaWQgJiBTbmFwIFByZXZpZXdcbiAgICB0aGlzLnN5bmNQbGFjZW1lbnRWaXN1YWxzKHNpbSk7XG5cbiAgICAvLyBVcGRhdGUgY29udGFjdCBzcGFyayBwYXJ0aWNsZXNcbiAgICBmb3IgKGxldCBpID0gdGhpcy5wYXJ0aWNsZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnBhcnRpY2xlc1tpXTtcbiAgICAgIHAubGlmZSAtPSBkdDtcbiAgICAgIGlmIChwLmxpZmUgPD0gMCkge1xuICAgICAgICB0aGlzLmJvYXJkR3JvdXAucmVtb3ZlKHAubWVzaCk7XG4gICAgICAgIHRoaXMucGFydGljbGVzLnNwbGljZShpLCAxKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHAudnkgLT0gMTQuMCAqIGR0O1xuICAgICAgICBwLm1lc2gucG9zaXRpb24ueCArPSBwLnZ4ICogZHQ7XG4gICAgICAgIHAubWVzaC5wb3NpdGlvbi55ID0gTWF0aC5tYXgoMC4wNSwgcC5tZXNoLnBvc2l0aW9uLnkgKyBwLnZ5ICogZHQpO1xuICAgICAgICBwLm1lc2gucG9zaXRpb24ueiArPSBwLnZ6ICogZHQ7XG4gICAgICAgIGNvbnN0IGZyYWMgPSBwLmxpZmUgLyBwLm1heExpZmU7XG4gICAgICAgIHAubWVzaC5zY2FsZS5zZXRTY2FsYXIoZnJhYyk7XG4gICAgICAgIChwLm1lc2gubWF0ZXJpYWwgYXMgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwpLm9wYWNpdHkgPSBmcmFjO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMucmVuZGVyZXIucmVuZGVyKHRoaXMuc2NlbmUsIHRoaXMuY2FtZXJhKTtcbiAgfVxuXG4gIHByaXZhdGUgbGFzdFByZXZpZXdLZXkgPSAnJztcblxuICBwcml2YXRlIHN5bmNQbGFjZW1lbnRWaXN1YWxzKHNpbTogUGluYmFsbFNpbSk6IHZvaWQge1xuICAgIGNvbnN0IGFjdGl2ZSA9IHNpbS5zY3JlZW4gPT09ICdwbGFjaW5nJyAmJiBzaW0ucGVuZGluZ0RldmljZUtpbmQgIT09IG51bGw7XG4gICAgdGhpcy5wbGFjZW1lbnRHcm91cC52aXNpYmxlID0gYWN0aXZlO1xuICAgIGlmICghYWN0aXZlIHx8ICFzaW0ucGVuZGluZ0RldmljZUtpbmQpIHJldHVybjtcblxuICAgIGNvbnN0IGtpbmQgPSBzaW0ucGVuZGluZ0RldmljZUtpbmQ7XG4gICAgY29uc3QgcHJldiA9IHNpbS5wcmV2aWV3VGlsZTtcblxuICAgIGZvciAoY29uc3QgdGlsZSBvZiB0aGlzLmdyaWRUaWxlTWVzaGVzKSB7XG4gICAgICBjb25zdCBvY2N1cGllZCA9IHNpbS5pc1RpbGVPY2N1cGllZCh0aWxlLmNvbCwgdGlsZS5yb3cpO1xuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IHByZXYgJiYgcHJldi5jb2wgPT09IHRpbGUuY29sICYmIHByZXYucm93ID09PSB0aWxlLnJvdztcbiAgICAgIGlmIChpc1NlbGVjdGVkKSB7XG4gICAgICAgIGNvbnN0IHZhbGlkID0gc2ltLmlzVmFsaWRQbGFjZW1lbnQoa2luZCwgdGlsZS5jb2wsIHRpbGUucm93LCBwcmV2LnJvdGF0aW9uKTtcbiAgICAgICAgdGlsZS5tYXQuY29sb3Iuc2V0SGV4KHZhbGlkID8gMHg1MmZmY2IgOiAweGZmNWE0YSk7XG4gICAgICAgIHRpbGUubWF0Lm9wYWNpdHkgPSAwLjU1O1xuICAgICAgfSBlbHNlIGlmIChvY2N1cGllZCkge1xuICAgICAgICB0aWxlLm1hdC5jb2xvci5zZXRIZXgoMHg1MjY0NzApO1xuICAgICAgICB0aWxlLm1hdC5vcGFjaXR5ID0gMC4yODtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRpbGUubWF0LmNvbG9yLnNldEhleCgweDYzZThkMCk7XG4gICAgICAgIHRpbGUubWF0Lm9wYWNpdHkgPSAwLjE2O1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChwcmV2KSB7XG4gICAgICBjb25zdCBrZXkgPSBgJHtraW5kfV8ke3ByZXYuY29sfV8ke3ByZXYucm93fV8ke3ByZXYucm90YXRpb259YDtcbiAgICAgIGlmIChrZXkgIT09IHRoaXMubGFzdFByZXZpZXdLZXkpIHtcbiAgICAgICAgdGhpcy5sYXN0UHJldmlld0tleSA9IGtleTtcbiAgICAgICAgdGhpcy5wcmV2aWV3R2hvc3RHcm91cC5jbGVhcigpO1xuICAgICAgICB0aGlzLnByZXZpZXdBcnJvd0dyb3VwLmNsZWFyKCk7XG4gICAgICAgIGNvbnN0IHZpcyA9IHRoaXMuY3JlYXRlRGV2aWNlVmlzdWFsKGtpbmQsIHByZXYucm90YXRpb24pO1xuICAgICAgICB0aGlzLnByZXZpZXdHaG9zdEdyb3VwLmFkZCh2aXMpO1xuXG4gICAgICAgIC8vIFByZXZpZXcgdHJhamVjdG9yeSBmb3IgZGlyZWN0aW9uYWwgZGV2aWNlcyAod2luZCwgcmFtcCwgcG9ydGFsKVxuICAgICAgICBjb25zdCBkaXIgPSByb3RhdGlvblRvRGlyKHByZXYucm90YXRpb24pO1xuICAgICAgICBpZiAoa2luZCA9PT0gJ3dpbmQnIHx8IGtpbmQgPT09ICdyYW1wJykge1xuICAgICAgICAgIGNvbnN0IGFycm93TWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHsgY29sb3I6IDB4ZmZmMDhhIH0pO1xuICAgICAgICAgIGZvciAobGV0IGkgPSAxOyBpIDw9IDU7IGkrKykge1xuICAgICAgICAgICAgY29uc3QgZG90ID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLlNwaGVyZUdlb21ldHJ5KDAuMTQsIDgsIDgpLCBhcnJvd01hdCk7XG4gICAgICAgICAgICBjb25zdCB5QXJjID0ga2luZCA9PT0gJ3JhbXAnID8gTWF0aC5zaW4oKGkgLyA1KSAqIE1hdGguUEkpICogMS40NSArIDAuMzUgOiAwLjQ1O1xuICAgICAgICAgICAgZG90LnBvc2l0aW9uLnNldChkaXIueCAqIGkgKiAwLjY1LCB5QXJjLCBkaXIueiAqIGkgKiAwLjY1KTtcbiAgICAgICAgICAgIHRoaXMucHJldmlld0Fycm93R3JvdXAuYWRkKGRvdCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBjb25zdCBwb3MgPSB0aWxlVG9Xb3JsZChwcmV2LmNvbCwgcHJldi5yb3cpO1xuICAgICAgdGhpcy5wcmV2aWV3R2hvc3RHcm91cC5wb3NpdGlvbi5zZXQocG9zLngsIDAuMDggKyBNYXRoLnNpbihzaW0udGltZSAqIDUpICogMC4wNSwgcG9zLnopO1xuICAgICAgdGhpcy5wcmV2aWV3QXJyb3dHcm91cC5wb3NpdGlvbi5zZXQocG9zLngsIDAsIHBvcy56KTtcblxuICAgICAgaWYgKGtpbmQgPT09ICdwb3J0YWwnKSB7XG4gICAgICAgIGNvbnN0IGV4ID0gc2ltLmdldFBvcnRhbEV4aXQocHJldi5jb2wsIHByZXYucm93LCBwcmV2LnJvdGF0aW9uKTtcbiAgICAgICAgY29uc3QgZXhQb3MgPSB0aWxlVG9Xb3JsZChleC5jb2wsIGV4LnJvdyk7XG4gICAgICAgIGNvbnN0IHZhbGlkID0gc2ltLmlzVmFsaWRQbGFjZW1lbnQoa2luZCwgcHJldi5jb2wsIHByZXYucm93LCBwcmV2LnJvdGF0aW9uKTtcbiAgICAgICAgdGhpcy5wcmV2aWV3UG9ydGFsRXhpdE1lc2gudmlzaWJsZSA9IHRydWU7XG4gICAgICAgIHRoaXMucHJldmlld1BvcnRhbEV4aXRNZXNoLnBvc2l0aW9uLnNldChleFBvcy54LCAwLjA5LCBleFBvcy56KTtcbiAgICAgICAgKHRoaXMucHJldmlld1BvcnRhbEV4aXRNZXNoLm1hdGVyaWFsIGFzIFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKS5jb2xvci5zZXRIZXgodmFsaWQgPyAweGI2ODVmZiA6IDB4ZmY1NTQ0KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMucHJldmlld1BvcnRhbEV4aXRNZXNoLnZpc2libGUgPSBmYWxzZTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICB0aGlzLnJlbmRlcmVyLmRpc3Bvc2UoKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IENIQVBURVJTIH0gZnJvbSAnLi9jaGFwdGVycyc7XG5pbXBvcnQgeyBQaW5iYWxsU2ltIH0gZnJvbSAnLi9waHlzaWNzJztcbmltcG9ydCB7IERFVklDRV9DQVRBTE9HLCBEZXZpY2VLaW5kLCBMYW5nLCBVSV9URVhUIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgVWlIYW5kbGVycyB7XG4gIG9uU3RhcnQ6ICgpID0+IHZvaWQ7XG4gIG9uUmVzdGFydDogKCkgPT4gdm9pZDtcbiAgb25SZWxhdW5jaDogKCkgPT4gdm9pZDtcbiAgb25GaXJlOiAoKSA9PiB2b2lkO1xuICBvblRvZ2dsZU11dGU6ICgpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlTGFuZzogKCkgPT4gdm9pZDtcbiAgb25TZWxlY3REcmFmdDogKGluZGV4OiBudW1iZXIpID0+IHZvaWQ7XG4gIG9uUm90YXRlOiAoKSA9PiB2b2lkO1xuICBvbkNvbmZpcm1QbGFjZTogKCkgPT4gdm9pZDtcbiAgb25DYW5jZWxQbGFjZTogKCkgPT4gdm9pZDtcbn1cblxuY29uc3QgREVWSUNFX1NWRzogUmVjb3JkPERldmljZUtpbmQsIHN0cmluZz4gPSB7XG4gIGJ1bXBlcjogYDxzdmcgdmlld0JveD1cIjAgMCA2NCA2NFwiIGNsYXNzPVwiZGV2LXN2Z1wiPjxlbGxpcHNlIGN4PVwiMzJcIiBjeT1cIjQ4XCIgcng9XCIxNlwiIHJ5PVwiN1wiIGZpbGw9XCIjNmY4NDkxXCIvPjxyZWN0IHg9XCIyNFwiIHk9XCIzMVwiIHdpZHRoPVwiMTZcIiBoZWlnaHQ9XCIxN1wiIHJ4PVwiNlwiIGZpbGw9XCIjZjJlNGM5XCIvPjxwYXRoIGQ9XCJNMTAgMzQgQzEwIDE0LCA1NCAxNCwgNTQgMzQgWlwiIGZpbGw9XCIjMjBhODlmXCIgc3Ryb2tlPVwiIzEzNmU2OFwiIHN0cm9rZS13aWR0aD1cIjNcIi8+PGNpcmNsZSBjeD1cIjI0XCIgY3k9XCIyNFwiIHI9XCI0LjVcIiBmaWxsPVwiI2ZmZDk2NlwiLz48Y2lyY2xlIGN4PVwiNDBcIiBjeT1cIjI0XCIgcj1cIjQuNVwiIGZpbGw9XCIjZmZkOTY2XCIvPjxjaXJjbGUgY3g9XCIzMlwiIGN5PVwiMThcIiByPVwiMy41XCIgZmlsbD1cIiNmZmQ5NjZcIi8+PC9zdmc+YCxcbiAgcGFkZGxlOiBgPHN2ZyB2aWV3Qm94PVwiMCAwIDY0IDY0XCIgY2xhc3M9XCJkZXYtc3ZnXCI+PHJlY3QgeD1cIjhcIiB5PVwiMzhcIiB3aWR0aD1cIjQ4XCIgaGVpZ2h0PVwiNlwiIHJ4PVwiM1wiIGZpbGw9XCIjOWM3YjM4XCIvPjxyZWN0IHg9XCIxNFwiIHk9XCIyNFwiIHdpZHRoPVwiMzZcIiBoZWlnaHQ9XCIxNlwiIHJ4PVwiOFwiIGZpbGw9XCIjMWVhMzljXCIgc3Ryb2tlPVwiIzEyNjg2M1wiIHN0cm9rZS13aWR0aD1cIjNcIi8+PGNpcmNsZSBjeD1cIjMyXCIgY3k9XCIyMlwiIHI9XCI4XCIgZmlsbD1cIiNlNmI2NGNcIiBzdHJva2U9XCIjOWM3MjI0XCIgc3Ryb2tlLXdpZHRoPVwiMi41XCIvPjxwYXRoIGQ9XCJNMTAgMTggTDE4IDE0IEwxOCAyMiBaIE01NCAxOCBMNDYgMTQgTDQ2IDIyIFpcIiBmaWxsPVwiI2ZmZjBhNlwiLz48L3N2Zz5gLFxuICB3aW5kOiBgPHN2ZyB2aWV3Qm94PVwiMCAwIDY0IDY0XCIgY2xhc3M9XCJkZXYtc3ZnXCI+PGVsbGlwc2UgY3g9XCIzMlwiIGN5PVwiNTJcIiByeD1cIjE0XCIgcnk9XCI1XCIgZmlsbD1cIiM2YzgwOGRcIi8+PHJlY3QgeD1cIjI5XCIgeT1cIjI0XCIgd2lkdGg9XCI2XCIgaGVpZ2h0PVwiMjhcIiByeD1cIjNcIiBmaWxsPVwiI2Q5YTg0NFwiLz48cGF0aCBkPVwiTTE2IDI2IEw0NCAyNiBMNDQgMTggTDU2IDI5IEw0NCA0MCBMNDQgMzIgTDE2IDMyIFpcIiBmaWxsPVwiIzNjZDRhOFwiIHN0cm9rZT1cIiMxYjdkNjJcIiBzdHJva2Utd2lkdGg9XCIyLjVcIi8+PHBhdGggZD1cIk0xMiAxNiBRMjQgMTAgMzYgMTZcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiNjOGZmZjBcIiBzdHJva2Utd2lkdGg9XCIzXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBsYXZhOiBgPHN2ZyB2aWV3Qm94PVwiMCAwIDY0IDY0XCIgY2xhc3M9XCJkZXYtc3ZnXCI+PHJlY3QgeD1cIjEwXCIgeT1cIjE0XCIgd2lkdGg9XCI0NFwiIGhlaWdodD1cIjM2XCIgcng9XCI4XCIgZmlsbD1cIiM0NDUwNWNcIiBzdHJva2U9XCIjMmMzNTNkXCIgc3Ryb2tlLXdpZHRoPVwiM1wiLz48cmVjdCB4PVwiMTZcIiB5PVwiMjBcIiB3aWR0aD1cIjMyXCIgaGVpZ2h0PVwiMjRcIiByeD1cIjVcIiBmaWxsPVwiI2ZmNWEyMlwiLz48cGF0aCBkPVwiTTIyIDM2IFEyNiAyNCAzMiAzMiBRMzggMjIgNDIgMzZcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiNmZmQ1NTlcIiBzdHJva2Utd2lkdGg9XCI0XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48Y2lyY2xlIGN4PVwiMjRcIiBjeT1cIjI2XCIgcj1cIjIuNVwiIGZpbGw9XCIjZmZmM2IwXCIvPjxjaXJjbGUgY3g9XCI0MFwiIGN5PVwiMjVcIiByPVwiMlwiIGZpbGw9XCIjZmZmM2IwXCIvPjwvc3ZnPmAsXG4gIHJhbXA6IGA8c3ZnIHZpZXdCb3g9XCIwIDAgNjQgNjRcIiBjbGFzcz1cImRldi1zdmdcIj48cGF0aCBkPVwiTTEyIDQ2IEw1MCAyMCBMNTQgMjcgTDE2IDUxIFpcIiBmaWxsPVwiI2M5ODU0NFwiIHN0cm9rZT1cIiM3YTRjMjFcIiBzdHJva2Utd2lkdGg9XCIyLjVcIi8+PHBhdGggZD1cIk00MCAzMiBMNDggMzIgTTM4IDM4IEw1MCAzOCBNMzYgNDQgTDUyIDQ0XCIgc3Ryb2tlPVwiI2U4Yjg0YlwiIHN0cm9rZS13aWR0aD1cIjMuNVwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PHBhdGggZD1cIk0yMiAyNCBRMzQgMTAgNTAgMTRcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiM2MmYyZDJcIiBzdHJva2Utd2lkdGg9XCIzLjVcIiBzdHJva2UtZGFzaGFycmF5PVwiNSA0XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBwb3J0YWw6IGA8c3ZnIHZpZXdCb3g9XCIwIDAgNjQgNjRcIiBjbGFzcz1cImRldi1zdmdcIj48cGF0aCBkPVwiTTE2IDUyIEwxNiAyMiBRMTYgMTIgMzIgMTIgUTQ4IDEyIDQ4IDIyIEw0OCA1MlwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiIzY5N2Q4YVwiIHN0cm9rZS13aWR0aD1cIjhcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjxlbGxpcHNlIGN4PVwiMzJcIiBjeT1cIjM0XCIgcng9XCIxMVwiIHJ5PVwiMTVcIiBmaWxsPVwiIzdjNGRmZlwiIHN0cm9rZT1cIiM0ZmY1ZTZcIiBzdHJva2Utd2lkdGg9XCIzXCIvPjxjaXJjbGUgY3g9XCIzMlwiIGN5PVwiMzRcIiByPVwiNVwiIGZpbGw9XCIjZDljNGZmXCIvPjwvc3ZnPmAsXG59O1xuXG5leHBvcnQgY2xhc3MgVWlDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSByb290OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBoYW5kbGVyczogVWlIYW5kbGVycztcblxuICAvLyBDYWNoZWQgRE9NIHJlZnNcbiAgcHJpdmF0ZSBodWRFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaGVhcnRzRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHN0YWdlRG90c0VsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBzdGFnZUxhYmVsRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVuZW15Q291bnRFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgbGF1bmNoZXJCYXJFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYW1tb1BpbGxFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYW1tb0RvdHNFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYW1tb0NvdW50RWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGFtbW9TdGF0dXNFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZmlyZUJ0bjogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYWltQ3VlRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG11dGVCdG46IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGxhbmdCdG46IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlbGF1bmNoQnRuOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSByZXN0YXJ0QnRuOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBzdGFnZVRvYXN0RWw6IEhUTUxFbGVtZW50O1xuXG4gIHByaXZhdGUgdGl0bGVPdmVybGF5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB0aXRsZU1haW5FbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdGl0bGVTdWJFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgc3RhcnRCdG46IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHRpdGxlTGFuZ0J0bjogSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBkcmFmdE92ZXJsYXk6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGRyYWZ0VGl0bGVFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZHJhZnRTdWJFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZHJhZnRDYXJkc0VsOiBIVE1MRWxlbWVudDtcblxuICBwcml2YXRlIHBsYWNpbmdCYXI6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHBsYWNpbmdJY29uRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHBsYWNpbmdOYW1lRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHBsYWNpbmdIaW50RWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHJvdGF0ZUJ0bjogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgY29uZmlybUJ0bjogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYmFja0J0bjogSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBlbmRPdmVybGF5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbmRUaXRsZUVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbmRTdWJFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZW5kU3RhdHNFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcGxheUFnYWluQnRuOiBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBjb25zdHJ1Y3Rvcihyb290OiBIVE1MRWxlbWVudCwgaGFuZGxlcnM6IFVpSGFuZGxlcnMpIHtcbiAgICB0aGlzLnJvb3QgPSByb290O1xuICAgIHRoaXMuaGFuZGxlcnMgPSBoYW5kbGVycztcblxuICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSBgXG4gICAgICA8IS0tIFRvcCBNaW5pbWFsIENvbWJhdCBIVUQgLS0+XG4gICAgICA8ZGl2IGlkPVwiaHVkXCIgY2xhc3M9XCJodWQgaGlkZGVuXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJodWQtbGVmdFwiPlxuICAgICAgICAgIDxkaXYgaWQ9XCJoZWFydHNcIiBjbGFzcz1cImNsYXktcGlsbCBoZWFydHMtcGlsbFwiPjwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1jZW50ZXJcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2xheS1waWxsIHN0YWdlLXBpbGxcIj5cbiAgICAgICAgICAgIDxzcGFuIGlkPVwic3RhZ2UtbGFiZWxcIiBjbGFzcz1cInN0YWdlLXR4dFwiPjwvc3Bhbj5cbiAgICAgICAgICAgIDxkaXYgaWQ9XCJzdGFnZS1kb3RzXCIgY2xhc3M9XCJzdGFnZS1kb3RzXCI+PC9kaXY+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInNlcFwiPjwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGlkPVwiZW5lbXktY291bnRcIiBjbGFzcz1cImVuZW15LXR4dFwiPjwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJodWQtcmlnaHRcIj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXJlbGF1bmNoXCIgY2xhc3M9XCJjbGF5LWJ0biBpY29uLWJ0blwiIHR5cGU9XCJidXR0b25cIiB0aXRsZT1cIlJlY2FsbFwiPlx1MjFCQTwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tbXV0ZVwiIGNsYXNzPVwiY2xheS1idG4gaWNvbi1idG5cIiB0eXBlPVwiYnV0dG9uXCIgdGl0bGU9XCJNdXRlXCI+XHVEODNEXHVERDBBPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1sYW5nXCIgY2xhc3M9XCJjbGF5LWJ0biBpY29uLWJ0blwiIHR5cGU9XCJidXR0b25cIiB0aXRsZT1cIkxhbmd1YWdlXCI+XHU3RTQxPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1yZXN0YXJ0XCIgY2xhc3M9XCJjbGF5LWJ0biBpY29uLWJ0biB3YXJuLWJ0blwiIHR5cGU9XCJidXR0b25cIiB0aXRsZT1cIlJlc3RhcnRcIj5cdTI3RjM8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBpZD1cInN0YWdlLXRvYXN0XCIgY2xhc3M9XCJzdGFnZS10b2FzdCBoaWRkZW5cIj48L2Rpdj5cblxuICAgICAgPCEtLSBCb3R0b20gTGF1bmNoZXIgQ2FwYWNpdHkgJiBDb21wYWN0IEZpcmUgLS0+XG4gICAgICA8ZGl2IGlkPVwibGF1bmNoZXItYmFyXCIgY2xhc3M9XCJsYXVuY2hlci1iYXIgaGlkZGVuXCI+XG4gICAgICAgIDxkaXYgaWQ9XCJhbW1vLXBpbGxcIiBjbGFzcz1cImNsYXktcGlsbCBhbW1vLXBpbGxcIj5cbiAgICAgICAgICA8ZGl2IGlkPVwiYW1tby1kb3RzXCIgY2xhc3M9XCJhbW1vLWRvdHNcIj48L2Rpdj5cbiAgICAgICAgICA8c3BhbiBpZD1cImFtbW8tY291bnRcIiBjbGFzcz1cImFtbW8tY291bnRcIj48L3NwYW4+XG4gICAgICAgICAgPHNwYW4gaWQ9XCJhbW1vLXN0YXR1c1wiIGNsYXNzPVwiYW1tby1zdGF0dXMgaGlkZGVuXCI+PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1maXJlXCIgY2xhc3M9XCJjbGF5LWJ0biBwcmltYXJ5LWJ0biBmaXJlLWJ0blwiIHR5cGU9XCJidXR0b25cIj48L2J1dHRvbj5cbiAgICAgICAgPGRpdiBpZD1cImFpbS1jdWVcIiBjbGFzcz1cImFpbS1jdWVcIj48L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8IS0tIFRpdGxlIE92ZXJsYXkgKHRyYW5zcGFyZW50IG92ZXIgbGl2ZSAzRCBib2FyZCkgLS0+XG4gICAgICA8ZGl2IGlkPVwidGl0bGUtb3ZlcmxheVwiIGNsYXNzPVwib3ZlcmxheSB0aXRsZS1vdmVybGF5XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1wbGFxdWVcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtYmFkZ2VcIiBpZD1cInRpdGxlLXN1YlwiPlx1OTcyN1x1OEMzN1x1NTI0RFx1NTRFODwvZGl2PlxuICAgICAgICAgIDxoMSBjbGFzcz1cInRpdGxlLW1haW5cIiBpZD1cInRpdGxlLW1haW5cIj5cdTVGNDhcdTczRTBcdTVCODhcdTU3Q0U8L2gxPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1hY3Rpb25zXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXN0YXJ0XCIgY2xhc3M9XCJjbGF5LWJ0biBwcmltYXJ5LWJ0biBiaWctYnRuXCIgdHlwZT1cImJ1dHRvblwiPlx1OTU4Qlx1NTlDQlx1NUI4OFx1NTdDRTwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi10aXRsZS1sYW5nXCIgY2xhc3M9XCJjbGF5LWJ0biBzZWNvbmRhcnktYnRuXCIgdHlwZT1cImJ1dHRvblwiPkVOPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDwhLS0gQmV0d2Vlbi1TdGFnZSBDb250cmFwdGlvbiBEcmFmdCAtLT5cbiAgICAgIDxkaXYgaWQ9XCJkcmFmdC1vdmVybGF5XCIgY2xhc3M9XCJvdmVybGF5IGRyYWZ0LW92ZXJsYXkgaGlkZGVuXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJkcmFmdC1wYW5lbFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJkcmFmdC1oZWFkZXJcIj5cbiAgICAgICAgICAgIDxoMiBpZD1cImRyYWZ0LXRpdGxlXCI+XHU5MDc4XHU2NEM3XHU2QTVGXHU5NURDPC9oMj5cbiAgICAgICAgICAgIDxwIGlkPVwiZHJhZnQtc3ViXCI+PC9wPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgaWQ9XCJkcmFmdC1jYXJkc1wiIGNsYXNzPVwiZHJhZnQtY2FyZHNcIj48L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPCEtLSBOb24tQmxvY2tpbmcgUGxhY2VtZW50IEJhciAtLT5cbiAgICAgIDxkaXYgaWQ9XCJwbGFjaW5nLWJhclwiIGNsYXNzPVwicGxhY2luZy1iYXIgaGlkZGVuXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJwbGFjaW5nLWluZm9cIj5cbiAgICAgICAgICA8ZGl2IGlkPVwicGxhY2luZy1pY29uXCIgY2xhc3M9XCJwbGFjaW5nLWljb25cIj48L2Rpdj5cbiAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgPGRpdiBpZD1cInBsYWNpbmctbmFtZVwiIGNsYXNzPVwicGxhY2luZy1uYW1lXCI+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGlkPVwicGxhY2luZy1oaW50XCIgY2xhc3M9XCJwbGFjaW5nLWhpbnRcIj48L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJwbGFjaW5nLWJ0bnNcIj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWJhY2tcIiBjbGFzcz1cImNsYXktYnRuIHNlY29uZGFyeS1idG5cIiB0eXBlPVwiYnV0dG9uXCI+PC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1yb3RhdGVcIiBjbGFzcz1cImNsYXktYnRuIGFjY2VudC1idG5cIiB0eXBlPVwiYnV0dG9uXCI+PC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1jb25maXJtXCIgY2xhc3M9XCJjbGF5LWJ0biBwcmltYXJ5LWJ0blwiIHR5cGU9XCJidXR0b25cIj48L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPCEtLSBWaWN0b3J5IC8gRGVmZWF0IE92ZXJsYXkgLS0+XG4gICAgICA8ZGl2IGlkPVwiZW5kLW92ZXJsYXlcIiBjbGFzcz1cIm92ZXJsYXkgZW5kLW92ZXJsYXkgaGlkZGVuXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJlbmQtcGxhcXVlXCI+XG4gICAgICAgICAgPGgyIGlkPVwiZW5kLXRpdGxlXCI+PC9oMj5cbiAgICAgICAgICA8cCBpZD1cImVuZC1zdWJcIj48L3A+XG4gICAgICAgICAgPGRpdiBpZD1cImVuZC1zdGF0c1wiIGNsYXNzPVwiZW5kLXN0YXRzXCI+PC9kaXY+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1wbGF5LWFnYWluXCIgY2xhc3M9XCJjbGF5LWJ0biBwcmltYXJ5LWJ0biBiaWctYnRuXCIgdHlwZT1cImJ1dHRvblwiPjwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLmh1ZEVsID0gdGhpcy5xKCcjaHVkJyk7XG4gICAgdGhpcy5oZWFydHNFbCA9IHRoaXMucSgnI2hlYXJ0cycpO1xuICAgIHRoaXMuc3RhZ2VEb3RzRWwgPSB0aGlzLnEoJyNzdGFnZS1kb3RzJyk7XG4gICAgdGhpcy5zdGFnZUxhYmVsRWwgPSB0aGlzLnEoJyNzdGFnZS1sYWJlbCcpO1xuICAgIHRoaXMuZW5lbXlDb3VudEVsID0gdGhpcy5xKCcjZW5lbXktY291bnQnKTtcbiAgICB0aGlzLmxhdW5jaGVyQmFyRWwgPSB0aGlzLnEoJyNsYXVuY2hlci1iYXInKTtcbiAgICB0aGlzLmFtbW9QaWxsRWwgPSB0aGlzLnEoJyNhbW1vLXBpbGwnKTtcbiAgICB0aGlzLmFtbW9Eb3RzRWwgPSB0aGlzLnEoJyNhbW1vLWRvdHMnKTtcbiAgICB0aGlzLmFtbW9Db3VudEVsID0gdGhpcy5xKCcjYW1tby1jb3VudCcpO1xuICAgIHRoaXMuYW1tb1N0YXR1c0VsID0gdGhpcy5xKCcjYW1tby1zdGF0dXMnKTtcbiAgICB0aGlzLmZpcmVCdG4gPSB0aGlzLnEoJyNidG4tZmlyZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuYWltQ3VlRWwgPSB0aGlzLnEoJyNhaW0tY3VlJyk7XG4gICAgdGhpcy5zdGFnZVRvYXN0RWwgPSB0aGlzLnEoJyNzdGFnZS10b2FzdCcpO1xuXG4gICAgdGhpcy5tdXRlQnRuID0gdGhpcy5xKCcjYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICB0aGlzLmxhbmdCdG4gPSB0aGlzLnEoJyNidG4tbGFuZycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMucmVsYXVuY2hCdG4gPSB0aGlzLnEoJyNidG4tcmVsYXVuY2gnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICB0aGlzLnJlc3RhcnRCdG4gPSB0aGlzLnEoJyNidG4tcmVzdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gICAgdGhpcy50aXRsZU92ZXJsYXkgPSB0aGlzLnEoJyN0aXRsZS1vdmVybGF5Jyk7XG4gICAgdGhpcy50aXRsZU1haW5FbCA9IHRoaXMucSgnI3RpdGxlLW1haW4nKTtcbiAgICB0aGlzLnRpdGxlU3ViRWwgPSB0aGlzLnEoJyN0aXRsZS1zdWInKTtcbiAgICB0aGlzLnN0YXJ0QnRuID0gdGhpcy5xKCcjYnRuLXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy50aXRsZUxhbmdCdG4gPSB0aGlzLnEoJyNidG4tdGl0bGUtbGFuZycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gICAgdGhpcy5kcmFmdE92ZXJsYXkgPSB0aGlzLnEoJyNkcmFmdC1vdmVybGF5Jyk7XG4gICAgdGhpcy5kcmFmdFRpdGxlRWwgPSB0aGlzLnEoJyNkcmFmdC10aXRsZScpO1xuICAgIHRoaXMuZHJhZnRTdWJFbCA9IHRoaXMucSgnI2RyYWZ0LXN1YicpO1xuICAgIHRoaXMuZHJhZnRDYXJkc0VsID0gdGhpcy5xKCcjZHJhZnQtY2FyZHMnKTtcblxuICAgIHRoaXMucGxhY2luZ0JhciA9IHRoaXMucSgnI3BsYWNpbmctYmFyJyk7XG4gICAgdGhpcy5wbGFjaW5nSWNvbkVsID0gdGhpcy5xKCcjcGxhY2luZy1pY29uJyk7XG4gICAgdGhpcy5wbGFjaW5nTmFtZUVsID0gdGhpcy5xKCcjcGxhY2luZy1uYW1lJyk7XG4gICAgdGhpcy5wbGFjaW5nSGludEVsID0gdGhpcy5xKCcjcGxhY2luZy1oaW50Jyk7XG4gICAgdGhpcy5yb3RhdGVCdG4gPSB0aGlzLnEoJyNidG4tcm90YXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy5jb25maXJtQnRuID0gdGhpcy5xKCcjYnRuLWNvbmZpcm0nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICB0aGlzLmJhY2tCdG4gPSB0aGlzLnEoJyNidG4tYmFjaycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gICAgdGhpcy5lbmRPdmVybGF5ID0gdGhpcy5xKCcjZW5kLW92ZXJsYXknKTtcbiAgICB0aGlzLmVuZFRpdGxlRWwgPSB0aGlzLnEoJyNlbmQtdGl0bGUnKTtcbiAgICB0aGlzLmVuZFN1YkVsID0gdGhpcy5xKCcjZW5kLXN1YicpO1xuICAgIHRoaXMuZW5kU3RhdHNFbCA9IHRoaXMucSgnI2VuZC1zdGF0cycpO1xuICAgIHRoaXMucGxheUFnYWluQnRuID0gdGhpcy5xKCcjYnRuLXBsYXktYWdhaW4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICB9XG5cbiAgcHJpdmF0ZSBxKHNlbDogc3RyaW5nKTogSFRNTEVsZW1lbnQge1xuICAgIGNvbnN0IGVsID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3Ioc2VsKTtcbiAgICBpZiAoIWVsKSB0aHJvdyBuZXcgRXJyb3IoYE1pc3NpbmcgVUkgZWxlbWVudCAke3NlbH1gKTtcbiAgICByZXR1cm4gZWwgYXMgSFRNTEVsZW1lbnQ7XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgdGhpcy5zdGFydEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuaGFuZGxlcnMub25TdGFydCgpKTtcbiAgICB0aGlzLnRpdGxlTGFuZ0J0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuaGFuZGxlcnMub25Ub2dnbGVMYW5nKCkpO1xuICAgIHRoaXMubXV0ZUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuaGFuZGxlcnMub25Ub2dnbGVNdXRlKCkpO1xuICAgIHRoaXMubGFuZ0J0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuaGFuZGxlcnMub25Ub2dnbGVMYW5nKCkpO1xuICAgIHRoaXMucmVsYXVuY2hCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmhhbmRsZXJzLm9uUmVsYXVuY2goKSk7XG4gICAgdGhpcy5yZXN0YXJ0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5oYW5kbGVycy5vblJlc3RhcnQoKSk7XG4gICAgdGhpcy5maXJlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5oYW5kbGVycy5vbkZpcmUoKSk7XG4gICAgdGhpcy5yb3RhdGVCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmhhbmRsZXJzLm9uUm90YXRlKCkpO1xuICAgIHRoaXMuY29uZmlybUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuaGFuZGxlcnMub25Db25maXJtUGxhY2UoKSk7XG4gICAgdGhpcy5iYWNrQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5oYW5kbGVycy5vbkNhbmNlbFBsYWNlKCkpO1xuICAgIHRoaXMucGxheUFnYWluQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5oYW5kbGVycy5vblJlc3RhcnQoKSk7XG4gIH1cblxuICBwcml2YXRlIGxhc3REcmFmdFNpZyA9ICcnO1xuXG4gIHB1YmxpYyBzeW5jKHNpbTogUGluYmFsbFNpbSwgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBsYW5nOiBMYW5nID0gc2ltLmxhbmc7XG4gICAgY29uc3QgdCA9IFVJX1RFWFRbbGFuZ107XG4gICAgY29uc3Qgc2NyID0gc2ltLnNjcmVlbjtcblxuICAgIC8vIE92ZXJsYXlzIHZpc2liaWxpdHlcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzY3IgIT09ICd0aXRsZScpO1xuICAgIHRoaXMuaHVkRWwuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc2NyID09PSAndGl0bGUnKTtcbiAgICB0aGlzLmxhdW5jaGVyQmFyRWwuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc2NyICE9PSAncGxheWluZycpO1xuICAgIHRoaXMuZHJhZnRPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNjciAhPT0gJ2RyYWZ0Jyk7XG4gICAgdGhpcy5wbGFjaW5nQmFyLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNjciAhPT0gJ3BsYWNpbmcnKTtcbiAgICB0aGlzLmVuZE92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc2NyICE9PSAndmljdG9yeScgJiYgc2NyICE9PSAnZ2FtZW92ZXInKTtcblxuICAgIC8vIFRpdGxlIGNvcHlcbiAgICB0aGlzLnRpdGxlTWFpbkVsLnRleHRDb250ZW50ID0gdC50aXRsZTtcbiAgICB0aGlzLnRpdGxlU3ViRWwudGV4dENvbnRlbnQgPSB0LnN1YnRpdGxlO1xuICAgIHRoaXMuc3RhcnRCdG4udGV4dENvbnRlbnQgPSB0LnBsYXk7XG4gICAgdGhpcy50aXRsZUxhbmdCdG4udGV4dENvbnRlbnQgPSBsYW5nID09PSAnemgnID8gJ0VOJyA6ICdcdTdFNDFcdTRFMkQnO1xuXG4gICAgLy8gVG9wLXJpZ2h0IHRvZ2dsZXNcbiAgICB0aGlzLm11dGVCdG4udGV4dENvbnRlbnQgPSBtdXRlZCA/ICdcdUQ4M0RcdUREMDcnIDogJ1x1RDgzRFx1REQwQSc7XG4gICAgdGhpcy5sYW5nQnRuLnRleHRDb250ZW50ID0gbGFuZyA9PT0gJ3poJyA/ICdFTicgOiAnXHU3RTQxJztcbiAgICB0aGlzLnJlbGF1bmNoQnRuLnRpdGxlID0gdC5yZWxhdW5jaDtcbiAgICB0aGlzLnJlc3RhcnRCdG4udGl0bGUgPSB0LnJlc3RhcnQ7XG5cbiAgICAvLyBIZWFydHNcbiAgICBsZXQgaGVhcnRzSHRtbCA9ICcnO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc2ltLm1heExpdmVzOyBpKyspIHtcbiAgICAgIGhlYXJ0c0h0bWwgKz0gYDxzcGFuIGNsYXNzPVwiaGVhcnQgJHtpIDwgc2ltLmxpdmVzID8gJ2Z1bGwnIDogJ2VtcHR5J31cIj5cdTI2NjU8L3NwYW4+YDtcbiAgICB9XG4gICAgdGhpcy5oZWFydHNFbC5pbm5lckhUTUwgPSBoZWFydHNIdG1sO1xuXG4gICAgLy8gU3RhZ2UgZG90cyAoOCBjb250aWd1b3VzIHN1Yi1zdGFnZXMpXG4gICAgdGhpcy5zdGFnZUxhYmVsRWwudGV4dENvbnRlbnQgPSBgJHtzaW0uc3RhZ2VJbmRleCArIDF9LzhgO1xuICAgIGxldCBkb3RzSHRtbCA9ICcnO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgODsgaSsrKSB7XG4gICAgICBjb25zdCBjbHMgPSBpIDwgc2ltLnN0YWdlSW5kZXggPyAnZG9uZScgOiBpID09PSBzaW0uc3RhZ2VJbmRleCA/ICdub3cnIDogJ3RvZG8nO1xuICAgICAgZG90c0h0bWwgKz0gYDxzcGFuIGNsYXNzPVwic2RvdCAke2Nsc31cIj48L3NwYW4+YDtcbiAgICB9XG4gICAgdGhpcy5zdGFnZURvdHNFbC5pbm5lckhUTUwgPSBkb3RzSHRtbDtcblxuICAgIC8vIFJlbWFpbmluZyBlbmVtaWVzXG4gICAgY29uc3QgYWxpdmUgPSBzaW0uZW5lbWllcy5yZWR1Y2UoKGFjYywgZSkgPT4gYWNjICsgKGUuYWxpdmUgPyAxIDogMCksIDApO1xuICAgIHRoaXMuZW5lbXlDb3VudEVsLnRleHRDb250ZW50ID0gYFx1MjY5NCAke2FsaXZlfWA7XG5cbiAgICAvLyBNYXJibGUgY2FwYWNpdHkgZG90cyArIHJlYWR5L21heCBpbmRpY2F0b3IgKyBsaWdodHdlaWdodCBjb29sZG93bi9mdWxsIGN1ZXNcbiAgICBjb25zdCBtYXhNID0gc2ltLm1heE1hcmJsZXM7XG4gICAgY29uc3QgYXZhaWxNID0gc2ltLmF2YWlsYWJsZU1hcmJsZXM7XG4gICAgY29uc3QgY29vbGluZyA9IHNpbS5sYXVuY2hDb29sZG93biA+IDAgJiYgYXZhaWxNID4gMDtcbiAgICBsZXQgYW1tb0h0bWwgPSAnJztcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IG1heE07IGkrKykge1xuICAgICAgbGV0IGNscyA9ICdlbXB0eSc7XG4gICAgICBpZiAoaSA8IGF2YWlsTSkge1xuICAgICAgICBjbHMgPSBpID09PSBhdmFpbE0gLSAxICYmIGNvb2xpbmcgPyAnY29vbGluZycgOiAncmVhZHknO1xuICAgICAgfVxuICAgICAgYW1tb0h0bWwgKz0gYDxzcGFuIGNsYXNzPVwibWRvdCAke2Nsc31cIj48L3NwYW4+YDtcbiAgICB9XG4gICAgdGhpcy5hbW1vRG90c0VsLmlubmVySFRNTCA9IGFtbW9IdG1sO1xuICAgIHRoaXMuYW1tb0NvdW50RWwudGV4dENvbnRlbnQgPSBgJHthdmFpbE19LyR7bWF4TX1gO1xuXG4gICAgY29uc3Qgc2hvd0Z1bGxDdWUgPSBhdmFpbE0gPT09IDAgJiYgKHNpbS5sYXVuY2hlckZlZWRiYWNrS2luZCA9PT0gJ2Z1bGwnICYmIHNpbS5sYXVuY2hlckZlZWRiYWNrVGltZXIgPiAwKTtcbiAgICBjb25zdCBzaG93Q29vbEN1ZSA9IGNvb2xpbmcgJiYgKHNpbS5sYXVuY2hlckZlZWRiYWNrS2luZCA9PT0gJ2Nvb2xkb3duJyAmJiBzaW0ubGF1bmNoZXJGZWVkYmFja1RpbWVyID4gMCk7XG4gICAgdGhpcy5hbW1vUGlsbEVsLmNsYXNzTGlzdC50b2dnbGUoJ2N1ZS1mdWxsJywgYXZhaWxNID09PSAwIHx8IHNob3dGdWxsQ3VlKTtcbiAgICB0aGlzLmFtbW9QaWxsRWwuY2xhc3NMaXN0LnRvZ2dsZSgnY3VlLWNvb2xkb3duJywgY29vbGluZyB8fCBzaG93Q29vbEN1ZSk7XG5cbiAgICBpZiAoc2hvd0Z1bGxDdWUgfHwgYXZhaWxNID09PSAwKSB7XG4gICAgICB0aGlzLmFtbW9TdGF0dXNFbC50ZXh0Q29udGVudCA9IHQuZnVsbEN1ZTtcbiAgICAgIHRoaXMuYW1tb1N0YXR1c0VsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5hbW1vU3RhdHVzRWwuY2xhc3NMaXN0LmFkZCgnZnVsbCcpO1xuICAgIH0gZWxzZSBpZiAoY29vbGluZyB8fCBzaG93Q29vbEN1ZSkge1xuICAgICAgdGhpcy5hbW1vU3RhdHVzRWwudGV4dENvbnRlbnQgPSB0LmNvb2xkb3duQ3VlO1xuICAgICAgdGhpcy5hbW1vU3RhdHVzRWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJywgJ2Z1bGwnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hbW1vU3RhdHVzRWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgdGhpcy5maXJlQnRuLnRleHRDb250ZW50ID0gYFx1MjVDRiAke3QuZmlyZUJ0bn1gO1xuICAgIHRoaXMuZmlyZUJ0bi5kaXNhYmxlZCA9ICFzaW0uY2FuTGF1bmNoKCk7XG5cbiAgICBjb25zdCBpc0NvYXJzZSA9IHdpbmRvdy5tYXRjaE1lZGlhKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXM7XG4gICAgdGhpcy5haW1DdWVFbC50ZXh0Q29udGVudCA9IGlzQ29hcnNlID8gdC5haW1DdWVNb2JpbGUgOiB0LmFpbUN1ZTtcbiAgICB0aGlzLmFpbUN1ZUVsLmNsYXNzTGlzdC50b2dnbGUoJ2RpbScsIGF2YWlsTSA9PT0gMCk7XG5cbiAgICAvLyBCcmllZiBzdGFnZSBjdWUgdG9hc3RcbiAgICBpZiAoc2NyID09PSAncGxheWluZycgJiYgc2ltLnN0YWdlQmFubmVyVGltZXIgPiAwKSB7XG4gICAgICBjb25zdCBzdCA9IENIQVBURVJTWzBdLnN0YWdlc1tzaW0uc3RhZ2VJbmRleF07XG4gICAgICB0aGlzLnN0YWdlVG9hc3RFbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc3RhZ2VUb2FzdEVsLmlubmVySFRNTCA9IGA8c3Ryb25nPiR7bGFuZyA9PT0gJ3poJyA/IHN0Lm5hbWVaaCA6IHN0Lm5hbWVFbn08L3N0cm9uZz4gXHUwMEI3ICR7bGFuZyA9PT0gJ3poJyA/IHN0LmN1ZVpoIDogc3QuY3VlRW59YDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdGFnZVRvYXN0RWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gRHJhZnQgQ2FyZHNcbiAgICBpZiAoc2NyID09PSAnZHJhZnQnKSB7XG4gICAgICB0aGlzLmRyYWZ0VGl0bGVFbC50ZXh0Q29udGVudCA9IHQuZHJhZnRUaXRsZTtcbiAgICAgIHRoaXMuZHJhZnRTdWJFbC50ZXh0Q29udGVudCA9IHQuZHJhZnRTdWI7XG4gICAgICBjb25zdCBzaWcgPSBgJHtsYW5nfV8ke3NpbS5kcmFmdENob2ljZXMuam9pbignLCcpfWA7XG4gICAgICBpZiAoc2lnICE9PSB0aGlzLmxhc3REcmFmdFNpZykge1xuICAgICAgICB0aGlzLmxhc3REcmFmdFNpZyA9IHNpZztcbiAgICAgICAgdGhpcy5kcmFmdENhcmRzRWwuaW5uZXJIVE1MID0gJyc7XG4gICAgICAgIHNpbS5kcmFmdENob2ljZXMuZm9yRWFjaCgoa2luZCwgaWR4KSA9PiB7XG4gICAgICAgICAgY29uc3QgbWV0YSA9IERFVklDRV9DQVRBTE9HW2tpbmRdO1xuICAgICAgICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgICBjYXJkLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgICAgICBjYXJkLmNsYXNzTmFtZSA9ICdkZXZpY2UtY2FyZCc7XG4gICAgICAgICAgY2FyZC5zdHlsZS5zZXRQcm9wZXJ0eSgnLS1hY2NlbnQnLCBtZXRhLmFjY2VudEhleCk7XG4gICAgICAgICAgY2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1pY29uXCI+JHtERVZJQ0VfU1ZHW2tpbmRdfTwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNhcmQtbmFtZVwiPiR7bGFuZyA9PT0gJ3poJyA/IG1ldGEubmFtZVpoIDogbWV0YS5uYW1lRW59PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC10YWdcIj4ke2xhbmcgPT09ICd6aCcgPyBtZXRhLnRhZ1poIDogbWV0YS50YWdFbn08L2Rpdj5cbiAgICAgICAgICBgO1xuICAgICAgICAgIGNhcmQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmhhbmRsZXJzLm9uU2VsZWN0RHJhZnQoaWR4KSk7XG4gICAgICAgICAgdGhpcy5kcmFmdENhcmRzRWwuYXBwZW5kQ2hpbGQoY2FyZCk7XG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmxhc3REcmFmdFNpZyA9ICcnO1xuICAgIH1cblxuICAgIC8vIFBsYWNlbWVudCBCYXJcbiAgICBpZiAoc2NyID09PSAncGxhY2luZycgJiYgc2ltLnBlbmRpbmdEZXZpY2VLaW5kKSB7XG4gICAgICBjb25zdCBtZXRhID0gREVWSUNFX0NBVEFMT0dbc2ltLnBlbmRpbmdEZXZpY2VLaW5kXTtcbiAgICAgIHRoaXMucGxhY2luZ0ljb25FbC5pbm5lckhUTUwgPSBERVZJQ0VfU1ZHW3NpbS5wZW5kaW5nRGV2aWNlS2luZF07XG4gICAgICB0aGlzLnBsYWNpbmdOYW1lRWwudGV4dENvbnRlbnQgPSBsYW5nID09PSAnemgnID8gbWV0YS5uYW1lWmggOiBtZXRhLm5hbWVFbjtcbiAgICAgIGNvbnN0IHByZXYgPSBzaW0ucHJldmlld1RpbGU7XG4gICAgICBjb25zdCB2YWxpZCA9IHByZXYgPyBzaW0uaXNWYWxpZFBsYWNlbWVudChzaW0ucGVuZGluZ0RldmljZUtpbmQsIHByZXYuY29sLCBwcmV2LnJvdywgcHJldi5yb3RhdGlvbikgOiBmYWxzZTtcbiAgICAgIHRoaXMucGxhY2luZ0hpbnRFbC50ZXh0Q29udGVudCA9IHZhbGlkID8gdC5wbGFjZUhpbnQgOiB0LmludmFsaWRUaWxlO1xuICAgICAgdGhpcy5wbGFjaW5nSGludEVsLmNsYXNzTGlzdC50b2dnbGUoJ2JhZCcsICF2YWxpZCk7XG4gICAgICB0aGlzLnJvdGF0ZUJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhbWV0YS5kaXJlY3Rpb25hbCk7XG4gICAgICB0aGlzLnJvdGF0ZUJ0bi50ZXh0Q29udGVudCA9IGBcdTIxQkIgJHt0LnJvdGF0ZX1gO1xuICAgICAgdGhpcy5jb25maXJtQnRuLnRleHRDb250ZW50ID0gYFx1MjcxMyAke3QuY29uZmlybX1gO1xuICAgICAgdGhpcy5jb25maXJtQnRuLmRpc2FibGVkID0gIXZhbGlkO1xuICAgICAgdGhpcy5iYWNrQnRuLnRleHRDb250ZW50ID0gYFx1MjFBOSAke3QuYmFja31gO1xuICAgIH1cblxuICAgIC8vIFZpY3RvcnkgLyBEZWZlYXRcbiAgICBpZiAoc2NyID09PSAndmljdG9yeScgfHwgc2NyID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICBjb25zdCB3b24gPSBzY3IgPT09ICd2aWN0b3J5JztcbiAgICAgIHRoaXMuZW5kVGl0bGVFbC50ZXh0Q29udGVudCA9IHdvbiA/IHQudmljdG9yeVRpdGxlIDogdC5kZWZlYXRUaXRsZTtcbiAgICAgIHRoaXMuZW5kU3ViRWwudGV4dENvbnRlbnQgPSB3b24gPyB0LnZpY3RvcnlTdWIgOiB0LmRlZmVhdFN1YjtcbiAgICAgIHRoaXMuZW5kU3RhdHNFbC50ZXh0Q29udGVudCA9IGAke3Quc3RhZ2VMYWJlbH0gJHtzaW0uc3RhZ2VJbmRleCArIDF9LzggXHUwMEI3IFx1MjY2NSAke3NpbS5saXZlc30vJHtzaW0ubWF4TGl2ZXN9IFx1MDBCNyBcdTI2MDUgJHtzaW0uc2NvcmV9YDtcbiAgICAgIHRoaXMucGxheUFnYWluQnRuLnRleHRDb250ZW50ID0gdC5wbGF5QWdhaW47XG4gICAgfVxuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQUEsWUFBWUEsWUFBVzs7O0FDQXZCLElBQU0sV0FBVztBQUFBLEVBQ2Y7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFDRjtBQUlPLElBQU0sY0FBTixNQUFrQjtBQUFBLEVBQ2YsTUFBMkI7QUFBQSxFQUMzQixVQUFVLG9CQUFJLElBQXlCO0FBQUEsRUFDdkMsUUFBaUM7QUFBQSxFQUNqQyxXQUFXO0FBQUEsRUFDWCxRQUFRO0FBQUEsRUFDUixhQUFhLG9CQUFJLElBQW9CO0FBQUEsRUFFN0MsY0FBYztBQUNaLFNBQUssUUFBUSxJQUFJLE1BQU0sK0JBQStCO0FBQ3RELFNBQUssTUFBTSxPQUFPO0FBQ2xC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QUFBLEVBQ1IsTUFBTTtBQUFBLEVBQ04sTUFBTTtBQUFBLEVBQ04sTUFBTTtBQUFBLEVBQ04sUUFBUTtBQUNWO0FBRU8sSUFBTSxlQUFOLE1BQW1CO0FBQUEsRUFDaEI7QUFBQSxFQUNBO0FBQUE7QUFBQSxFQUdBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBRUE7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFFQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBRUE7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUVBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBRVIsWUFBWSxNQUFtQixVQUFzQjtBQUNuRCxTQUFLLE9BQU87QUFDWixTQUFLLFdBQVc7QUFFaEIsU0FBSyxLQUFLLFlBQVk7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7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LGFBQVM7QUFDVCxRQUFJLFVBQVU7QUFDZCxXQUFPLFNBQVMsVUFBVTtBQUN4QixVQUFJLEtBQUssUUFBUTtBQUNqQixlQUFTO0FBQ1QsZ0JBQVU7QUFBQSxJQUNaO0FBRUEsUUFBSSxXQUFXLFVBQVU7QUFDdkIsYUFBTyxRQUFRLFdBQVc7QUFDMUIsVUFBSSxZQUFZLElBQUksbUJBQW1CLEdBQUc7QUFDeEMsV0FBRyxLQUFLLEtBQUssTUFBTSxRQUFRLENBQUM7QUFDNUIsbUJBQVc7QUFBQSxNQUNiO0FBQUEsSUFDRjtBQUdBLFFBQUksU0FBcUQsQ0FBQztBQUMxRCxRQUFJLElBQUksV0FBVyxjQUFjLElBQUksbUJBQW1CLEtBQUssY0FBYztBQUN6RSxlQUFTLElBQUkscUJBQXFCLFNBQVMsU0FBUyxRQUFRO0FBQUEsSUFDOUQ7QUFFQSxhQUFTLGNBQWMsS0FBSyxJQUFJLE1BQU07QUFBQSxFQUN4QztBQUNBLHdCQUFzQixPQUFPO0FBQy9CO0FBRUEsS0FBSyxVQUFVOyIsCiAgIm5hbWVzIjogWyJUSFJFRSIsICJtYWluVmlzIiwgImJhc2UiXQp9Cg==
