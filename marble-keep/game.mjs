import {hudIcon, marbleKeys, marbleShortcut} from "./hud-icons.mjs";
// src/main.ts
import {WORLDS,PATHS,MODES,SKINS,RARITIES,ACHIEVEMENTS,dailySpec,draftReward,starsFor,readProfile,saveProfile,variantWave,bossSpec,stepWorldBall,seedHash} from "./v2-rules.mjs";
import {toyEnvironment,makeToyFinish,decorateBoss} from "./v2-art.mjs";
import * as THREE2 from "three";
import { makeChapters, chapterDrafts, SPECIALISTS } from "./campaign.mjs?v=warfront1";
import {WAR_ENEMIES, ENEMY_BOOK, warIgnored, warGuard, warHit, warDeath, warStep} from "./campaign-enemies.mjs?v=warfront1";
import { createChapterScenery } from "./scenes.mjs?v=warfront1";
import {campaignHazards, stepCampaignHazards, renderCampaignHazards, disposeCampaignHazards} from "./campaign-hazards.mjs?v=1";
import { MARBLE_ELEMENTS, ELEMENT_KEYS, elementalStock, chainTargets, resonancePartner } from "./elements.mjs?v=1";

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
  tone(chain){
    if(this.muted||!this.ctx||!this.unlocked)return;
    const osc=this.ctx.createOscillator(),gain=this.ctx.createGain(),t=this.ctx.currentTime;
    osc.type="triangle";osc.frequency.value=392*2**([0,2,4,7,9,12,14,16][Math.min(7,Math.max(0,chain-2))]/12);
    gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.075,t+.015);gain.gain.exponentialRampToValueAtTime(.0001,t+.23);
    osc.connect(gain);gain.connect(this.ctx.destination);osc.start(t);osc.stop(t+.24);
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
var CHAPTERS = makeChapters();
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
  ["bumper", "lava", "portal"],
  ["rail", "prism", "portal"],
  ["frost", "rail", "wind"],
  ["prism", "frost", "ramp"],
  ["rail", "prism", "frost"]
];
function getDraftChoicesForBreak(stageClearedIndex) {
  const row = DRAFT_TABLE[stageClearedIndex % DRAFT_TABLE.length];
  return [...row];
}

// src/types.ts
var EXPANSION_RAILS = {
  8: [[-5.65,-2.55,-5.08,-0.8],[5.08,-0.8,5.65,-2.55]],
  9: [[-5.65,-5.1,-4.95,-6.85],[4.95,-6.85,5.65,-5.1]],
  10: [[-3.15,-7.08,-1.45,-7.88],[1.45,-7.88,3.15,-7.08]],
  11: [[-5.65,-3.8,-5.1,-2.15],[5.10,-2.15,5.65,-3.8],[-0.95,-8.2,0.95,-8.2]]
};
var STAGE_MARBLE_CAPS = [2, 3, 4, 5, 6, 7, 8, 9, 10];
function campaignRails(chapterIndex, waveIndex) {
  if (chapterIndex === 0) return EXPANSION_RAILS[waveIndex] || [];
  if (waveIndex < 2) return [];
  const inner = -1.45 - ((chapterIndex + waveIndex) % 3) * 1.1;
  const layout = chapterIndex % 3;
  if (layout===0) return [[-5.7,inner-1.3,-5.15,inner],[5.15,inner,5.7,inner-1.3]];
  if (layout===1) return [[-5.7,inner,-5.11,inner-1.6],[5.1,-7.7,5.7,-6.2]];
  return [[-5.7,-6.2,-5.1,-7.7],[5.12,inner-1.4,5.7,inner]];
}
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
  },
  frost: {"kind":"frost","nameZh":"冰霜燈","nameEn":"Frost Lantern","tagZh":"持續減慢附近敵人","tagEn":"Slows enemies in range","directional":false,"accentHex":"#84e9fa"},
  prism: {"kind":"prism","nameZh":"破甲稜鏡","nameEn":"Piercing Prism","tagZh":"下一擊破正面盾，並加傷","tagEn":"Next hit pierces shields and hits harder","directional":false,"accentHex":"#fca1fa"},
  rail: {"kind":"rail","nameZh":"御風轉向盤","nameEn":"Gale Turntable","tagZh":"沿箭頭方向加速轉向","tagEn":"Accelerates marbles along the arrow","directional":true,"accentHex":"#ffd78b"}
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
    readyCue: "就緒",
    cooldownCue: "\u88DD\u586B\u4E2D",
    recallCue: "自動回收",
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
    readyCue: "Ready",
    cooldownCue: "Reloading",
    recallCue: "Auto-recalled",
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
var MAX_IDLE_CONTACT_TIME = 10;
var MAX_STUCK_TIME = 2.2;
var PinballSim = class {
  screen = "title";
  lang = "zh";
  score = 0;
  lives = 5;
  maxLives = 5;
  stageIndex = 0;
  chapterIndex = 0;
  completedChapters = new Set();
  chapterBest = {};
  get chapter() { return CHAPTERS[this.chapterIndex]; }
  mode="campaign";
  seed=21217;
  day=null;
  profile=readProfile(null);
  runRanks={};
  draftPick=0;
  charge=0;
  bestCombo=0;
  fieldEffects=[];
  slowFor=0;
  kills=0;
  modeStage=null;
  aimSafety=false;
  player2Cooldown=0;
  get playedWorld(){return this.modeStage?.styleChapter??this.chapterIndex;}
  get world(){return WORLDS[this.playedWorld];}
  get activeStage(){return this.modeStage??this.chapter.stages[this.stageIndex];}
  get waveLimit(){return this.mode==="endless"||this.mode==="sandbox"?Infinity:this.mode==="rush"?8:this.chapter.stages.length;}
  rank(key){return this.runRanks[key]||0;}
  award(key){if(this.duelMode||this.aimSafety||this.mode==="sandbox"||this.profile.unlocks.has(key))return;this.profile.unlocks.add(key);this.cb.onProfile?.();this.cb.onHudDirty();}
  rewardCard(i){return draftReward(this.seed,this.playedWorld,this.stageIndex,this.draftChoices[i],i,this.runRanks);}
  startMode(mode,chapter=this.chapterIndex,day){
    if(!Object.hasOwn(MODES,mode)||!CHAPTERS[chapter])return false;
    this.mode=mode;const d=dailySpec(day);this.day=mode==="daily"?d.day:null;
    this.seed=mode==="daily"?d.seed:seedHash(mode+"/"+chapter);
    return this.startNewChapter(mode==="daily"?d.chapter:mode==="rush"?0:chapter);
  }
  snapshotCheckpoint(){
    if(this.duelMode||this.mode==="sandbox"||this.screen!=="playing")return null;
    return {version:2,mode:this.mode,chapter:this.chapterIndex,wave:this.stageIndex,seed:this.seed,day:this.day,score:this.score,lives:this.lives,ranks:{...this.runRanks},rerolls:this.draftRerolls,
      devices:this.devices.map(({kind,col,row,rotation,tier})=>({kind,col,row,rotation,tier}))};
  }
  restoreCheckpoint(p){
    if(!p||p.version!==2||!Object.hasOwn(MODES,p.mode)||p.mode==="sandbox"||!Number.isInteger(p.chapter)||!CHAPTERS[p.chapter]||!Number.isInteger(p.wave)||p.wave<0||p.wave>=(p.mode==="endless"?1e9:p.mode==="rush"?8:9))return false;
    if(p.mode==="daily"&&p.day!==dailySpec().day)return false;
    this.startMode(p.mode,p.chapter,p.day);
    this.runRanks={};
    for(const k of Object.keys(PATHS))if(Number.isInteger(p.ranks?.[k]))this.runRanks[k]=Math.max(0,Math.min(9,p.ranks[k]));
    this.devices=[];
    for(const d of Array.isArray(p.devices)?p.devices.slice(0,24):[]){
      if(!Object.hasOwn(DEVICE_CATALOG,d?.kind)||![d.col,d.row,d.rotation].every(Number.isInteger)||!this.isValidPlacement(d.kind,d.col,d.row,d.rotation))continue;
      const dev={kind:d.kind,col:d.col,row:d.row,rotation:((d.rotation%4)+4)%4,tier:Math.max(1,Math.min(3,Math.floor(Number(d.tier)||1))),pulse:0,slidePhase:0,id:this.nextDeviceId++};
      if(d.kind==="portal"){const ex=this.getPortalExit(dev.col,dev.row,dev.rotation);dev.exitCol=ex.col;dev.exitRow=ex.row;}
      this.devices.push(dev);
    }
    this.score=Number.isFinite(p.score)?Math.min(1e10,Math.max(0,Math.floor(p.score))):0;
    this.lives=Number.isFinite(p.lives)?Math.min(this.maxLives,Math.max(1,Math.floor(p.lives))):this.maxLives;
    this.draftRerolls=p.rerolls?1:0;
    this.loadStage(p.wave);this.saveCheckpoint();
    return true;
  }
  saveCheckpoint(){const p=this.snapshotCheckpoint();if(p){this.profile.checkpoint=p;this.cb.onProfile?.();}}
  recordResult(won){
    if(this.mode==="sandbox"||this.duelMode)return;
    if(this.mode==="campaign"&&won){
      this.profile.stars[this.chapterIndex]=Math.max(this.profile.stars[this.chapterIndex]||0,starsFor(this.lives,this.maxLives));
      this.award("first");if(this.lives===this.maxLives)this.award("perfect");
      if(Object.keys(this.profile.stars).length>=20)this.award("all");
    } else if(this.mode!=="campaign"){
      const field=this.mode==="daily"?"daily:"+this.day:this.mode;
      this.profile.records[field]=Math.max(this.profile.records[field]||0,this.mode==="endless"?this.stageIndex+Number(won):this.score);
      if(this.mode==="endless"&&this.stageIndex>=8)this.award("endless");
      if(won&&["daily","rush","coop"].includes(this.mode))this.award(this.mode);
    }
    this.profile.checkpoint=null;this.cb.onProfile?.();
  }
  editSandbox(kind,col,row,rotation=0){
    if(this.mode!=="sandbox"||this.screen!=="playing"||![col,row,rotation].every(Number.isInteger)||!worldToTile(tileToWorld(col,row).x,tileToWorld(col,row).z))return false;
    if(kind==="erase"){
      const i=this.devices.findIndex(d=>d.col===col&&d.row===row||d.exitCol===col&&d.exitRow===row);if(i<0)return false;this.devices.splice(i,1);
    } else if(kind==="dummy"){
      if(this.enemies.filter(e=>e.alive).length>=18)return false;
      const e=this.createEnemy("golem",col,tileToWorld(col,row).z);e.speed=0;this.enemies.push(e);
    } else {
      if(!Object.hasOwn(DEVICE_CATALOG,kind)||!this.isValidPlacement(kind,col,row,rotation))return false;
      const dev={id:this.nextDeviceId++,kind,col,row,rotation,tier:1,pulse:1,slidePhase:0};
      if(kind==="portal"){const ex=this.getPortalExit(col,row,rotation);dev.exitCol=ex.col;dev.exitRow=ex.row;}
      this.devices.push(dev);
    }
    this.aimCache=null;this.cb.onHudDirty();return true;
  }
  sandboxBlueprint(){
    if(this.mode!=="sandbox")return null;
    return {chapter:this.chapterIndex,devices:this.devices.map(({kind,col,row,rotation})=>({kind,col,row,rotation}))};
  }
  restoreSandbox(p){
    if(this.mode!=="sandbox"||!p||!Number.isInteger(p.chapter)||!CHAPTERS[p.chapter]||!Array.isArray(p.devices))return false;
    this.startMode("sandbox",p.chapter);
    for(const d of p.devices.slice(0,25))if(d&&Object.hasOwn(DEVICE_CATALOG,d.kind))this.editSandbox(d.kind,d.col,d.row,d.rotation);
    return true;
  }
  launchCoop(x,z,power){
    if(this.mode!=="coop"||this.paused||this.player2Cooldown>0||this.availableMarbles<1||this.screen!=="playing")return false;
    const prior=this.launchCooldown, ok=this.launchMarble(x,z,power,2);
    this.launchCooldown=prior;if(ok)this.player2Cooldown=Math.max(.33,this.chapter.interval);
    return ok;
  }
  useUltimate(){
    if(this.duelMode||this.paused||this.screen!=="playing"||this.charge<100)return false;
    this.charge=0;this.slowFor=.42;this.screenShake=.66;
    for(const e of this.enemies.slice())if(e.alive){
      if(e.armor)e.armor=Math.max(0,e.armor-2);else this.damageEnemy(e,3,0,-1);
      this.cb.onSpark({x:e.x,y:.48,z:e.z,color:0xffdc87,count:9});
    }
    this.cb.onTone?.(7);this.award("ultimate");this.cb.onHudDirty();return true;
  }
  marbles = [];
  element = "plain";
  elementStock = elementalStock(0);
  shardQueue = [];
  aimCache = null;
  get loadedElement(){return this.duelMode?"plain":this.element;}
  setElement(key){
    if(this.duelMode||this.screen!=="playing"||!Object.hasOwn(MARBLE_ELEMENTS,key)||key!=="plain"&&!(this.elementStock[key]>0))return false;
    this.element=key;
    this.aimCache=null;
    this.cb.onHudDirty();
    return true;
  }
  nextElement(){
    const i=ELEMENT_KEYS.indexOf(this.element);
    for(let j=1;j<=ELEMENT_KEYS.length;j++)if(this.setElement(ELEMENT_KEYS[(i+j)%ELEMENT_KEYS.length]))return;
  }
  launchCooldown = 0;
  launcherFeedbackTimer = 0;
  launcherFeedbackKind = null;
  enemies = [];
  waveTime = 0;
  spawnCursor = 0;
  get pendingEnemies() { return this.activeStage.spawns.length - this.spawnCursor; }
  devices = [];
  draftChoices = [];
  draftRerolls = 1;
  fastForward = false;
  pendingDeviceKind = null;
  previewTile = null;
  practice = null;
  autoRecallTimer = 0;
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
  duelMode = false;
  duelRules = null;
  get maxMarbles() {
    if (this.duelMode) return this.duelRules?.ammo ?? 3;
    if(this.mode==="sandbox")return 10;
    return Math.min(this.chapter.ammo+Number(this.mode==="coop"), getMaxMarblesForStage(this.stageIndex) + (this.chapterIndex>=7 ? 1 : 0)+ Number(this.mode==="coop"));
  }
  get activeMarbleCount() {
    return this.marbles.reduce((count,m)=>count+!m.shard,0);
  }
  get availableMarbles() {
    return Math.max(0, this.maxMarbles - this.activeMarbleCount);
  }
  canLaunch() {
    return this.screen === "playing" && !this.paused && this.launchCooldown <= 0 && this.availableMarbles > 0;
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
      element: "plain", hitCount:0, comboAt:0, resonanceAt:-1, resonanceTarget:null,
      hitFlash: 0,
      spinAngle: 0,
      age: 0,
      timeSinceEnemyHit: 0,
      timeSinceMeaningfulContact: 0,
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
  startNewChapter(chapterIndex = this.chapterIndex) {
    if (!Number.isInteger(chapterIndex) || !CHAPTERS[chapterIndex]) return false;
    this.chapterIndex = chapterIndex;
    this.runRanks=this.mode==="daily"?{[dailySpec(this.day).path]:2}:{};
    this.maxLives=this.mode==="coop"?6:5;
    this.charge=0;this.slowFor=0;this.bestCombo=0;this.kills=0;this.player2Cooldown=0;
    this.fieldEffects=[];
    this.draftRerolls = 1;
    this.fastForward = false;
    this.paused = false;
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
    this.saveCheckpoint();
    return true;
  }
  selectChapter(chapterIndex) {
    this.mode="campaign";
    if (!Number.isInteger(chapterIndex) || !CHAPTERS[chapterIndex]) return false;
    this.chapterIndex = chapterIndex;
    this.loadStage(0);
    return true;
  }
  openCampaign() {
    this.mode="campaign";
    this.devices = [];
    this.draftChoices = [];
    this.pendingDeviceKind = null;
    this.previewTile = null;
    this.loadStage(0);
    this.setScreen("title");
  }
  loadStage(idx) {
    this.stageIndex = idx;
    this.modeStage=variantWave(this.mode,this.chapterIndex,idx,CHAPTERS,this.seed);
    this.fieldEffects=[];
    this.repairMeter=0;
    this.bambooHP=[2,2];
    this.element = "plain";
    this.elementStock = elementalStock(idx,this.chapterIndex,this.duelMode);
    for(const key of ["frost","void","crit"])this.elementStock[key]=this.duelMode?0:Math.max(this.mode==="sandbox"?99:1,Number(this.rank(key)>0)+Number(this.rank(key)>=3));
    for(const key of ["ember","storm","split"])if(!this.duelMode)this.elementStock[key]=this.mode==="sandbox"?99:(this.elementStock[key]+Math.floor(this.rank(key)/2));
    if(this.mode==="sandbox")this.elementStock.iron=99;
    this.aimCache = null;
    this.buildBoardWalls();
    for (const [ax,az,bx,bz] of campaignRails(this.playedWorld, Math.min(idx,8))) this.walls.push({ax,az,bx,bz,restitution:0.94});
    this.enemies = [];
    this.waveTime = 0;
    this.spawnCursor = 0;
    this.advanceReinforcements(0);
    this.resetMarbles();
    this.stageBannerTimer = 2.6;
    this.cb.onHudDirty();
  }
  advanceReinforcements(dt) {
    this.waveTime += dt;
    const queue = this.activeStage.spawns;
    let changed = false;
    while (this.spawnCursor < queue.length && queue[this.spawnCursor].at <= this.waveTime + .00001) {
      const sp = queue[this.spawnCursor++];
      const e = this.createEnemy(sp.kind==="black_captain"&&this.playedWorld===19?"boss":sp.kind, sp.col, sp.zOffset);
      if(e.kind==="boss"&&!this.duelMode){
        const style=bossSpec(sp.bossWorld??this.playedWorld);
        Object.assign(e,{bossStyle:style,bossPhase:1,bossClock:2.4,bossTell:.9,hp:style.hp,maxHp:style.hp,armor:style.armor,maxArmor:style.armor,radius:.95,speed:.25+this.playedWorld*.009});
        this.slowFor=.25;this.cb.onSound("stage_clear",.45);
        this.cb.onFloatingCue({x:e.x,y:2.7,z:e.z,text:style.names[this.lang==="zh"?0:1],color:"#ffd996",life:1.7});
      }
      if(!this.duelMode&&this.mode!=="sandbox")this.profile.seen.add(sp.kind);
      e.speed *= this.chapter.speed * (this.mode==="endless"?1+Math.min(.7,Math.floor(this.stageIndex/9)*.09):this.mode==="coop"?1.14:1);
      this.enemies.push(e);
      changed = true;
      if (sp.at > 0) this.cb.onSpark({x:e.x,y:.25,z:e.z,color:0xffd293,count:4});
    }
    if(changed) this.cb.onHudDirty();
  }
  createEnemy(kind, col, z) {
    const pos = tileToWorld(col, 0);
    const id = this.nextEnemyId++;
    const war = WAR_ENEMIES[kind];
    if(war) return {id,kind,x:pos.x,z,laneCol:col,hp:war.hp,maxHp:war.hp,armor:war.armor,maxArmor:war.armor,
      war,skillTimer:Math.max(.6,war.firstPeriod*.46+(id%3)*.27),skillActive:0,usedWar:false,
      hitFlash:0,shieldFlash:0,burnTimer:0,speed:war.speed,radius:war.radius,animPhase:id*1.37,telegraphTimer:2,surgeTimer:0,alive:true};
    const trait = SPECIALISTS[kind];
    if (trait) {
      return {id,kind,x:pos.x,z,laneCol:col, hp:trait.hp,maxHp:trait.hp,armor:0,maxArmor:0,
        trait:trait.habit,hitFlash:0,shieldFlash:0,burnTimer:0,speed:trait.speed,radius:trait.radius,
        animPhase:id*1.37,telegraphTimer:1.5+id%3*.35,surgeTimer:0,traitUsed:false,alive:true};
    }
    switch (kind) {
      case "raider":
      case "scout":
      case "medic": {
        const hp = kind === "medic" ? 4 : kind === "raider" ? 3 : 2;
        return {id, kind, x: pos.x, z, laneCol: col, hp, maxHp: hp, armor: 0, maxArmor: 0,
          speed: kind === "scout" ? 0.48 : kind === "medic" ? 0.40 : 0.54,
          radius: kind === "scout" ? 0.48 : 0.58, hitFlash: 0, shieldFlash: 0, burnTimer: 0,
          animPhase: id * 1.27, telegraphTimer: 2.1 + id % 3 * 0.3, surgeTimer: 0, alive: true};
      }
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
    this.shardQueue = [];
    this.autoRecallTimer = 0;
    this.launchCooldown = 0;
    this.launcherFeedbackTimer = 0;
    this.launcherFeedbackKind = null;
    this.cb.onHudDirty();
  }
  resetMarbleToCradle() {
    this.resetMarbles();
  }
  notifyBlockedLaunch() {
    if (this.availableMarbles === 0) {
      this.launcherFeedbackKind = "full";
      this.launcherFeedbackTimer = 0.75;
    } else if (this.launchCooldown > 0) {
      this.launcherFeedbackKind = "cooldown";
      this.launcherFeedbackTimer = 0.45;
    }
    this.cb.onSound("ui", 0.22);
    this.cb.onHudDirty();
  }
  launchMarble(dirX, dirZ, power01, owner=1) {
    if (this.screen !== "playing"||this.paused||![dirX,dirZ,power01].every(Number.isFinite)) return false;
    if (owner===1&&!this.canLaunch()) {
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
    const kind = this.loadedElement;
    const speed = (BOARD.MIN_LAUNCH_SPEED + p * (BOARD.MAX_LAUNCH_SPEED - BOARD.MIN_LAUNCH_SPEED))*MARBLE_ELEMENTS[kind].speed;
    const marble = this.createLaunchedMarble(nx * speed, nz * speed);
    marble.element=kind;marble.owner=owner;
    if(owner===2)marble.x=marble.anchorX=1.65;
    if(this.mode==="coop"&&owner===1)marble.x=marble.anchorX=-1.65;
    if(kind!=="plain" && this.mode!=="sandbox" && --this.elementStock[kind]===0)this.element="plain";
    this.marbles.push(marble);
    this.launchCooldown = this.duelMode ? (this.duelRules?.interval ?? .40) : this.chapter.interval;
    this.launcherFeedbackTimer = 0;
    this.launcherFeedbackKind = null;
    this.cb.onSound("launch", 0.65);
    this.cb.onSpark({ x: marble.x, y: 0.35, z: marble.z, color: MARBLE_ELEMENTS[marble.element].color, count: 10 });
    this.cb.onHudDirty();
    return true;
  }
  get playbackRate() {
    return this.fastForward && !this.paused && this.screen === "playing" && !this.duelMode ? 2 : 1;
  }
  setFastForward(held) {
    const next = !!held && !this.paused && this.screen === "playing" && !this.duelMode;
    if (next === this.fastForward) return;
    this.fastForward = next;
    this.cb.onHudDirty();
  }
  setScreen(screen) {
    if (screen !== "playing") this.fastForward = false;
    if (screen !== "placing") this.practice = null;
    if (screen === "draft") {
      const valid = this.draftChoices.filter((kind) => typeof kind === "string" && Object.hasOwn(DEVICE_CATALOG, kind));
      this.draftChoices = Array.from(new Set([...valid, "bumper", "ramp", "wind"])).slice(0, 3);
    }
    this.screen = screen;
    this.cb.onScreenChange(screen);
    this.cb.onHudDirty();
  }
  rerollDraft() {
    if (this.duelMode || this.screen !== "draft" || this.draftRerolls <= 0) return false;
    const previous = new Set(this.draftChoices);
    const catalog = Object.keys(DEVICE_CATALOG);
    const start = (this.chapterIndex * 5 + this.stageIndex * 7) % catalog.length;
    const candidates = [...new Set([
      ...chapterDrafts(this.chapterIndex, this.stageIndex + 1, getDraftChoicesForBreak),
      ...catalog.slice(start), ...catalog.slice(0,start)
    ])].filter(kind => !previous.has(kind) && this.findFirstValidTile(kind,0));
    const choices = [...candidates,...this.draftChoices.filter(kind=>this.findFirstValidTile(kind,0))].slice(0,3);
    if (choices.length !== 3 || !choices.some(kind => !previous.has(kind))) return false;
    this.draftRerolls--;
    this.draftChoices = choices;
    this.cb.onSound("ui", .5);
    this.cb.onHudDirty();
    return true;
  }
  selectDraftCard(index) {
    if (this.screen !== "draft") return false;
    const kind = this.draftChoices[index];
    if (!kind || !Object.hasOwn(DEVICE_CATALOG, kind)) return false;
    this.pendingDeviceKind = kind;
    this.draftPick=index;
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
    const order = kind==="lava"?[0,4,1,3,2]:[2,1,3,0,4];
    for (const r of kind==="lava"?[1,0,2,3,4]:[2,3,1,4,0]) {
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
    this.practice = null;
    this.cb.onHudDirty();
    return this.isValidPlacement(this.pendingDeviceKind, col, row, rot);
  }
  rotatePreview() {
    if (this.screen !== "placing" || !this.previewTile) return;
    this.previewTile.rotation = (this.previewTile.rotation + 1) % 4;
    this.practice = null;
    this.cb.onSound("ui", 0.45);
    this.cb.onHudDirty();
  }
  canPracticePlacement() {
    const p = this.previewTile;
    const kind = this.pendingDeviceKind;
    return this.screen === "placing" && !!p && !!kind && kind !== "frost" &&
      !this.devices.some(d => d.kind === kind) &&
      this.isValidPlacement(kind, p.col, p.row, p.rotation);
  }
  testPlacement() {
    if (!this.canPracticePlacement() || this.practice?.running) return false;
    const pending = { id: this.nextDeviceId, kind: this.pendingDeviceKind, ...this.previewTile, pulse: 0, slidePhase: 0 };
    if (pending.kind === "portal") {
      const exit = this.getPortalExit(pending.col, pending.row, pending.rotation);
      pending.exitCol = exit.col;
      pending.exitRow = exit.row;
    }
    const target = tileToWorld(pending.col, pending.row);
    const dir = Math.atan2(target.x - BOARD.LAUNCH_X, BOARD.LAUNCH_Z - target.z);
    const attempt = (angle, power) => {
      const sandbox = new PinballSim({ onSound() {}, onSpark() {}, onFloatingCue() {} });
      sandbox.devices = [...this.devices.map(d => ({ ...d, pulse: 0 })), { ...pending }];
      sandbox.walls.push(...campaignRails(this.chapterIndex, this.stageIndex + 1)
        .map(([ax,az,bx,bz]) => ({ax,az,bx,bz,restitution:.94})));
      sandbox.chapterIndex = this.playedWorld;
      sandbox.stageIndex = Math.min(this.stageIndex + 1,8);
      sandbox.aimSafety=true;
      sandbox.bambooHP=[2,2];
      sandbox.nextMarbleId = this.nextMarbleId;
      const speed = BOARD.MIN_LAUNCH_SPEED + power * (BOARD.MAX_LAUNCH_SPEED - BOARD.MIN_LAUNCH_SPEED);
      const m = sandbox.createLaunchedMarble(Math.sin(angle) * speed, -Math.cos(angle) * speed);
      const device = sandbox.devices.at(-1);
      const frames = [];
      let contact = -1;
      let landing = -1;
      let landingPoint = null;
      let airborne = false;
      const dt = 1 / 60;
      for (let i = 0; i < 170; i++) {
        sandbox.waveTime = (i + 1) * dt;
        for (const d of sandbox.devices) {
          d.pulse = Math.max(0, d.pulse - dt * 3);
          if (d.kind === "paddle") d.slidePhase += dt * 2.15;
        }
        sandbox.tickCooldownMap(m.deviceCooldowns, dt);
        let reason = null;
        for (let k = 0; k < SUBSTEPS && reason === null; k++) {
          reason = sandbox.stepMarbleSub(m, dt / SUBSTEPS);
          if (contact < 0 && device.pulse > 0) contact = i;
          // Track the true touchdown even if it starts and ends between rendered frames.
          if (contact >= 0 && m.hopY > 0.1) airborne = true;
          if (airborne && m.hopY === 0 && landing < 0) {
            landing = i;
            landingPoint = { x: m.x, z: m.z };
          }
        }
        frames.push({x:m.x,z:m.z,hopY:m.hopY,prismCharge:m.prismCharge,spinAngle:m.spinAngle,
          pulse:device.pulse,slidePhase:device.slidePhase,hazardClock:sandbox.waveTime,
          paddlePhases:sandbox.devices.filter(d=>d.kind==="paddle").map(d=>d.slidePhase)});
        if (reason || (landing >= 0 && i > landing + 26)) break;
      }
      return { frames, contact, landing, landingPoint };
    };
    // Try the centre shot first, then a few nearby banks at real launch speeds.
    let result;
    for (const power of [1, .82]) {
      for (const offset of [0, -.035, .035, -.085, .085, -.17, .17, -.31, .31, -.5, .5]) {
        const angle = Math.max(-1.26, Math.min(1.26, dir + offset));
        const sample = attempt(angle, power);
        if (!result || sample.contact >= 0) result = sample;
        if (sample.contact >= 0) break;
      }
      if (result.contact >= 0) break;
    }
    this.practice = { ...result, index: -1, running: true, kind: pending.kind, marble: null };
    this.cb.onSound("launch", .42);
    this.cb.onHudDirty();
    return true;
  }
  stepPlacementPractice() {
    const p = this.practice;
    if (!p?.running) return;
    if (++p.index >= p.frames.length) {
      p.running = false;
      p.marble = null;
      this.cb.onHudDirty();
      return;
    }
    const f = p.frames[p.index];
    let trail = p.marble?.trail || [];
    if (p.marble && Math.hypot(f.x-p.marble.x, f.z-p.marble.z) > 1.45) trail = [];
    trail = [...trail.slice(-9), {x:f.x,y:f.hopY+BOARD.MARBLE_RADIUS,z:f.z}];
    p.marble = { ...f, id: -1, radius: BOARD.MARBLE_RADIUS, trail };
    if (p.index === p.contact) {
      const sounds = { ramp:"ramp", wind:"wind", rail:"wind", bumper:"bumper", paddle:"bumper", lava:"lava", portal:"portal", prism:"portal" };
      this.cb.onSound(sounds[p.kind] || "ui", .46);
      this.cb.onSpark({ x:f.x, y:f.hopY+.42, z:f.z, color:0xf7d781, count:14 });
    }
    if (p.index === p.landing && p.landingPoint) {
      this.cb.onSpark({ ...p.landingPoint, y:.18, color:0xffedbd, count:12 });
    }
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
    const reward=this.rewardCard(this.draftPick);
    this.runRanks[reward.path]=reward.next;
    dev.tier=reward.tier;this.devices.push(dev);
    if(this.devices.length>=4)this.award("device");
    const pos = tileToWorld(col, row);
    this.cb.onSpark({ x: pos.x, y: 0.5, z: pos.z, color: 6157e3, count: 16 });
    this.cb.onSound("stage_clear", 0.45);
    this.pendingDeviceKind = null;
    this.previewTile = null;
    this.loadStage(this.stageIndex + 1);
    this.setScreen("playing");
    this.saveCheckpoint();
    return true;
  }
  skipDraft(){
    if(this.screen!=="draft")return false;this.loadStage(this.stageIndex+1);this.setScreen("playing");this.saveCheckpoint();return true;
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
    this.player2Cooldown=Math.max(0,this.player2Cooldown-dt);
    this.slowFor=Math.max(0,this.slowFor-dt);
    this.fieldEffects=this.fieldEffects.filter(f=>f.until>this.time);
    this.gateFlash = Math.max(0, this.gateFlash - dt * 2.5);
    this.screenShake = Math.max(0, this.screenShake - dt * 3.5);
    if (this.stageBannerTimer > 0) { this.stageBannerTimer=Math.max(0,this.stageBannerTimer-dt);if(this.stageBannerTimer===0)this.cb.onHudDirty(); }
    for (const d of this.devices) {
      d.pulse = Math.max(0, d.pulse - dt * 3);
      if (d.kind === "paddle") {
        d.slidePhase += dt * 2.15;
      }
    }
    if (this.screen === "placing") this.stepPlacementPractice();
    if (this.screen !== "playing") return;
    if (!this.duelMode) this.advanceReinforcements(dt);
    if (this.autoRecallTimer > 0) {
      this.autoRecallTimer = Math.max(0, this.autoRecallTimer - dt);
      if (this.autoRecallTimer === 0) this.cb.onHudDirty();
    }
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
      m.timeSinceMeaningfulContact += dt;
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
    let idlingRecall = false;
    for (const m of this.marbles) {
      if (removedIds.has(m.id)) continue;
      const idleTime = this.duelMode ? m.timeSinceEnemyHit : m.timeSinceMeaningfulContact;
      const noContact = idleTime >= MAX_IDLE_CONTACT_TIME - 1e-7;
      if (m.age >= (m.shard?1.8:MAX_MARBLE_LIFESPAN) || noContact || m.stuckTimer >= MAX_STUCK_TIME) {
        if (noContact && !this.duelMode&&!m.shard) idlingRecall = true;
        removedIds.add(m.id);
        this.cb.onSpark({ x: m.x, y: m.hopY + 0.35, z: m.z, color: 8321004, count: 8 });
      }
    }
    if (idlingRecall) {
      this.autoRecallTimer = 1.55;
      this.cb.onSound("ui", .32);
    }
    if (removedIds.size > 0) {
      this.marbles = this.marbles.filter((m) => !removedIds.has(m.id));
      this.cb.onHudDirty();
    }
    if(this.shardQueue.length){this.marbles.push(...this.shardQueue);this.shardQueue.length=0;}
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
      this.recordResult(false);
      this.setScreen("gameover");
      return;
    }
    const aliveCount = this.enemies.reduce((acc, e) => acc + (e.alive ? 1 : 0), 0);
    if (!this.duelMode && this.mode!=="sandbox" && aliveCount === 0 && this.pendingEnemies === 0) {
      this.cb.onSound("stage_clear", 0.65);
      this.score += 150 * (this.stageIndex + 1);
      if (this.stageIndex >= this.waveLimit - 1) {
        if(this.mode==="campaign"){
          this.completedChapters.add(this.chapterIndex);
          this.chapterBest[this.chapterIndex] = Math.max(this.chapterBest[this.chapterIndex]||0,this.score);
          this.cb.onChapterCleared?.();
        }
        this.recordResult(true);
        this.resetMarbles();
        this.setScreen("victory");
      } else {
        if(this.mode==="endless"){
          this.profile.records.endless=Math.max(this.profile.records.endless||0,this.stageIndex+1);
          if(this.stageIndex>=7)this.award("endless");
          if(this.devices.length>=12)this.devices.shift();
        }
        this.draftChoices = chapterDrafts(this.playedWorld, this.stageIndex%9, getDraftChoicesForBreak);
        this.resetMarbles();
        this.setScreen("draft");
      }
    }
  }
  stepMarbleSub(m, dt) {
    m.vz += BOARD.SLOPE_GRAVITY * dt;
    for(const f of this.fieldEffects)if(f.kind==="boss-fire"&&m.hopY<.55&&Math.hypot(m.x-f.x,m.z-f.z)<f.range){
      m.vx*=1-.5*dt;m.vz*=1-.5*dt;
    }
    if(m.thermal>0)m.thermal-=dt;
    if(!this.duelMode){
      stepWorldBall(this.world,m,dt,this.waveTime);
      if(this.world.id==="bamboo"){
        for(let j=0;j<2;j++)if(this.bambooHP?.[j]>0&&m.hopY<.43){
          const x=j===0?-2.24:2.24,z=-3.2-j*.72;
          if(this.collideCircleSegment(m,x-.53,z,x+.53,z,.11,.86,0,0,"bumper")){
            this.bambooHP[j]--;m.banks=(m.banks||0)+1;
            if(!this.bambooHP[j]&&!this.aimSafety){
              const ambush=this.createEnemy("bamboo_ambusher",j===0?1:3,z-.84);this.enemies.push(ambush);
              this.cb.onSpark({x,z,y:.62,color:0xb4ed73,count:20});
            }
          }
        }
      }
    }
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
      if (hit) m.banks=(m.banks||0)+1;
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
    stepCampaignHazards(this,m,dt);
    if(!this.duelMode&&this.fieldEffects.length){
      for(const f of this.fieldEffects)if(f.kind==="void"&&m.hopY<.55&&f.owner!==m.id){
        const dx=f.x-m.x,dz=f.z-m.z,r=Math.hypot(dx,dz);
        if(r>.16&&r<f.range){const p=(1-r/f.range)*22*dt/r;m.vx+=dx*p;m.vz+=dz*p;}
      }
    }
    const melted = this.collideDevices(m, dt);
    if (melted) return "lava";
    if(!this.aimSafety)this.collideEnemies(m);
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
    m.timeSinceMeaningfulContact = 0;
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
            const curSpd = Math.hypot(m.vx, m.vz), approach=Math.abs((m.vx*nx+m.vz*nz)/Math.max(.01,curSpd));
            const nextSpd = Math.min(BOARD.MAX_SPEED, Math.max(16.5+(d.tier||1)-1, curSpd * (1.20+.05*(d.tier||1))));
            m.banks=(m.banks||0)+1;
            if(!this.duelMode&&curSpd>18&&approach>.79&&!m.perfect){
              m.perfect=true;this.charge=Math.min(100,this.charge+9);this.cb.onTone?.(3);
              this.cb.onFloatingCue({x:m.x,y:.8,z:m.z,text:this.lang==="zh"?"完美反彈":"PERFECT BANK",color:"#ffe59c",life:.8});
            }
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
            m.vx += slideVelX * (.60+.05*(d.tier||1));
            if (repeat >= 2 && Math.abs(m.vx) < 1.2) {
              const sign = (m.id + d.id + repeat) % 2 === 0 ? 1 : -1;
              m.vx += sign * 2.6;
            }
            m.deviceCooldowns.set(d.id, 0.08);
            this.cb.onSpark({ x: m.x, y: 0.45, z: m.z, color: 16765544, count: 9 });
          }
        }
      } else if (d.kind === "prism" || d.kind === "rail") {
        const inside = Math.abs(m.x - pos.x) < 0.79 && Math.abs(m.z - pos.z) < 0.79;
        if (inside) nextInside.add(d.id);
        if (inside && !wasInside && cd <= 0 && m.hopY < 0.38) {
          m.timeSinceMeaningfulContact = 0;
          m.deviceCooldowns.set(d.id, d.kind === "rail" ? 0.85 : 0.6);
          d.pulse = 1;
          if (d.kind === "prism") {
            m.prismCharge = true;
            if((d.tier||1)>=2)m.resonantUntil=this.time+.65+.38*d.tier;
            this.cb.onSound("portal", 0.48);
          } else {
            const dir = rotationToDir(d.rotation);
            const speed = Math.min(BOARD.MAX_SPEED - 0.8, Math.max(18, Math.hypot(m.vx,m.vz) * (1.08+.03*(d.tier||1))));
            const side = ((m.id + d.id) % 2 === 0 ? 1 : -1) * 1.2;
            m.vx = dir.x * speed - dir.z * side;
            m.vz = dir.z * speed + dir.x * side;
            this.markBoostLink(m,d);
            this.cb.onSound("wind", 0.55);
          }
          this.cb.onSpark({x:pos.x,y:0.5,z:pos.z,color:d.kind === "prism" ? 0xfb9aff : 0xffd68d,count:16});
        }
      } else if (d.kind === "wind") {
        const dir = rotationToDir(d.rotation);
        const rx = m.x - pos.x;
        const rz = m.z - pos.z;
        const along = rx * dir.x + rz * dir.z;
        const perp = Math.abs(-rx * dir.z + rz * dir.x);
        if (along > -0.95 && along < 2.35 && perp < 1.05) {
          m.timeSinceMeaningfulContact = 0;
          m.vx += dir.x * (32+4*(d.tier||1)) * dt;
          m.vz += dir.z * (32+4*(d.tier||1)) * dt;
          if(m.resonanceSource!==d.id||m.resonanceAt<=this.time)this.markBoostLink(m,d);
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
          if(m.shard)return true;
          if((d.hotUntil||0)>this.time)continue;
          if(m.element==="ember"&&this.rank("ember")>=2){m.resonantUntil=this.time+2.2;continue;}
          d.hotUntil=this.time+(this.world.id==="forge"?4.3:3.0)-.30*((d.tier||1)-1);
          this.launchCooldown=Math.max(this.launchCooldown,.42);
          this.screenShake = 0.65;
          this.cb.onSound("lava", 0.7);
          this.cb.onSpark({ x: m.x, y: 0.25, z: m.z, color: 16734754, count: 22 });
          this.cb.onFloatingCue({
            x: pos.x,
            y: 1,
            z: pos.z,
            text: this.lang==="zh"?"熔岩回收 · 過熱":"Melted · Cooling",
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
          m.vy = 11.2+.45*((d.tier||1)-1);
          if(m.resonanceTarget===d.id&&m.resonanceAt>this.time){
            const burst=Math.min(BOARD.MAX_SPEED, boostedAlong*1.35);
            m.vx=dir.x*burst+perpX*vPerp*.55;
            m.vz=dir.z*burst+perpZ*vPerp*.55;
            m.vy=13.1; m.resonantUntil=this.time+1.8;
            m.resonanceTarget=null; m.resonanceAt=-1;
            if(!this.duelMode)this.cb.onFloatingCue({x:m.x,y:1.35,z:m.z,text:this.lang==="zh"?"機關共振":"RESONANCE",color:"#ffe59a",life:.9});
            this.cb.onSpark({x:m.x,y:.62,z:m.z,color:0xffe58f,count:26});
          }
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
            m.deviceCooldowns.set(d.id, .61-.06*(d.tier||1));
            m.trail = [];
            if(m.element==="void"&&!this.aimSafety&&!m.echoed){m.echoed=true;this.spawnShards(m,null,1,"void");}
            d.pulse = 1;
            this.cb.onSound("portal", 0.6);
            this.cb.onSpark({ x: pos.x, y: 0.5, z: pos.z, color: 10909183, count: 12 });
            this.cb.onSpark({ x: posB.x, y: 0.5, z: posB.z, color: 5240294, count: 14 });
          } else if (distB < 0.68) {
            m.x = pos.x - dir.x * 0.78;
            m.z = pos.z - dir.z * 0.78;
            m.vx = -dir.x * spd + m.vx * 0.2 + perpX * nudge;
            m.vz = -dir.z * spd + m.vz * 0.2 + perpZ * nudge;
            m.deviceCooldowns.set(d.id, .61-.06*(d.tier||1));
            m.trail = [];
            if(m.element==="void"&&!this.aimSafety&&!m.echoed){m.echoed=true;this.spawnShards(m,null,1,"void");}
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
  markBoostLink(m,d){
    if(this.duelMode)return;
    const ramp=resonancePartner(this.devices,d,tileToWorld,rotationToDir);
    if(ramp){m.resonanceAt=this.time+1.4;m.resonanceSource=d.id;m.resonanceTarget=ramp.id;}
  }
  noteMarbleCombo(m,e){
    if(this.duelMode||m.shard)return;
    if((m.comboAt??0)<this.time)m.hitCount=0;
    m.hitCount=(m.hitCount??0)+1;
    m.comboAt=this.time+1.9;
    this.bestCombo=Math.max(this.bestCombo,m.hitCount);
    this.charge=Math.min(100,this.charge+4+Math.min(12,m.hitCount*2));
    if(m.hitCount>=10)this.award("combo");
    if(m.hitCount%3===0){this.score+=m.hitCount*30;this.slowFor=m.hitCount>=9?.20:this.slowFor;}
    if(m.hitCount>=2){this.cb.onTone?.(m.hitCount);

      const c=MARBLE_ELEMENTS[m.element??"plain"];
      this.cb.onFloatingCue({x:e.x,y:1.6,z:e.z,text:"×"+m.hitCount,color:"#"+c.color.toString(16).padStart(6,"0"),life:.86});
    }
  }
  spawnShards(m,e,count,kind,splitDepth=0){
    const speed=Math.max(13,Math.hypot(m.vx,m.vz))*.84,angle=Math.atan2(m.vz,m.vx);
    for(let i=0;i<count;i++){
      if(this.shardQueue.length+this.marbles.filter(x=>x.shard).length>=9)break;
      const a=angle+(count===1?.5:(i-(count-1)/2)*.62),x=Math.cos(a),z=Math.sin(a);
      const q=this.createLaunchedMarble(x*speed,z*speed);
      Object.assign(q,{x:m.x+x*.36,z:m.z+z*.36,anchorX:m.x,anchorZ:m.z,hopY:m.hopY,radius:BOARD.MARBLE_RADIUS*.57,element:kind,shard:true,owner:m.owner,splitDepth});
      if(e)q.enemyCooldowns.set(e.id,.34);
      this.shardQueue.push(q);
    }
  }
  effectAfterImpact(m,e){
    if(this.duelMode||this.aimSafety)return;
    const kind=m.element,r=this.rank(kind);
    if(m.shard){
      if(kind==="split"&&m.splitDepth===1&&r>=5&&!m.splitUsed){m.splitUsed=true;this.spawnShards(m,e,2,"split",2);}
      return;
    }
    if(kind==="ember"&&e.war?.ability!=="fire"&&e.trait!=="forge"){
      if(e.alive){e.elementBurn=r>=3?3:2;e.elementClock=.68;}
      if(r>=2&&this.fieldEffects.length<10)this.fieldEffects.push({kind,x:e.x,z:e.z,range:1.0+r*.10,until:this.time+2.3});
      if(!e.alive&&r>=3){
        const chain=[e], seen=new Set([e.id]);
        while(chain.length&&seen.size<20){
          const src=chain.shift();
          for(const o of this.enemies.slice())if(o.alive&&!seen.has(o.id)&&Math.hypot(o.x-src.x,o.z-src.z)<1.6+r*.10){
            seen.add(o.id);const ignited=o.elementBurn>0;
            if(o.armor)o.armor--;else this.damageEnemy(o,1+Number(r>=6),0,0);
            if(!o.alive&&ignited){chain.push(o);this.cb.onSpark({x:o.x,z:o.z,y:.73,color:0xff723b,count:15});}
          }
        }
      }
      this.cb.onSpark({x:e.x,y:.68,z:e.z,color:0xff6233,count:r>=3?22:12});
    }
    if(kind==="storm"){
      for(const [from,to] of chainTargets(this.enemies,e,Math.min(4,1+Math.floor(r/2)+Number(m.resonantUntil>this.time)),3.25+r*.08)){
        for(let i=0;i<=8;i++){
          const q=i/8,j=i%2===0?0:.19;
          this.cb.onSpark({x:from.x+(to.x-from.x)*q+j,y:.82+.25*Math.sin(q*Math.PI),z:from.z+(to.z-from.z)*q-j,count:2,color:0xb991ff});
        }
        if(r>=1)to.stunFor=.24+r*.075;
        if(to.armor>0){to.armor=Math.max(0,to.armor-(r>=5?2:1));to.shieldFlash=1;}else this.damageEnemy(to,1+Number(r>=6),0,0);
      }
      if(r>=4&&m.hitCount%3===0)this.charge=Math.min(100,this.charge+12);
    }
    if(kind==="frost"&&e.alive){
      if(!m.lastShattered)e.elementFreeze=.8+.21*r;
      if(r>=3)for(const o of this.enemies)if(o.alive&&o!==e&&Math.hypot(o.x-e.x,o.z-e.z)<1.5)o.elementChill=.8+.11*r;
      this.cb.onSpark({x:e.x,y:.58,z:e.z,color:0x91edff,count:16});
    }
    if(kind==="void"&&this.fieldEffects.length<10&&this.time>=(m.voidNext||0)){
      m.voidNext=this.time+.6;
      this.fieldEffects.push({kind,x:e.x,z:e.z,owner:m.id,range:1.25+.14*r,until:this.time+1.05+.13*r});
      this.cb.onSpark({x:e.x,y:.65,z:e.z,color:0xe7baff,count:23});
    }
    if(kind==="split"&&!m.splitUsed){
      m.splitUsed=true;this.spawnShards(m,e,r>=3?3:2,"split",1);
      this.cb.onSpark({x:m.x,y:m.hopY+.45,z:m.z,color:0xa4ffe9,count:16});
    }
  }
  stepBoss(e,dt){
    e.bossTell=Math.max(0,(e.bossTell||0)-dt);e.bossClock-=dt;
    if(e.bossReborn>0){e.bossReborn=Math.max(0,e.bossReborn-dt);return 0;}
    if(e.bossClock<=0){
      e.bossClock=Math.max(2.4,4.8-e.bossPhase*.66);e.surgeTimer=.52;e.bossTell=.62;
      const style=e.bossStyle, role=style.role;
      const allies=this.enemies.filter(o=>o.alive&&o!==e&&Math.hypot(o.x-e.x,o.z-e.z)<3.3);
      if(["ward","root","veil","mirror"].includes(role))e.armor=Math.min(e.maxArmor,e.armor+1);
      if(role==="heal")for(const o of allies)o.hp=Math.min(o.maxHp,o.hp+1);
      if(role==="shock"||role==="split"||role==="phoenix"){
        if(this.enemies.filter(a=>a.alive).length<13){
          const col=e.id%2?1:3;
          const minion=this.createEnemy(role==="split"?"bamboo_ambusher":role==="phoenix"?"royal_oath":"scout",col,Math.max(-8,e.z-1.7));
          this.enemies.push(minion);
        }
      }
      if(role==="tide"||role==="phoenix"||role==="forge"){
        if(this.fieldEffects.length<10)this.fieldEffects.push({kind:role==="tide"?"void":"boss-fire",x:e.x,z:Math.min(4.6,e.z+2.4),range:2.05,until:this.time+1.8});
      }
      this.cb.onSpark({x:e.x,y:1.08,z:e.z,count:18,color:e.bossStyle.color});
    }
    if(["ram","phoenix","split","tide"].includes(e.bossStyle.role)){
      e.x=Math.sin(e.animPhase*(.37+e.bossPhase*.10))*(.46+.40*e.bossPhase);
    }
    e.surgeTimer=Math.max(0,e.surgeTimer-dt);
    return e.speed*(e.surgeTimer>0?1.85+e.bossPhase*.16:1)+(e.bossPhase-1)*.075;
  }
  collideEnemies(m) {
    for (const e of this.enemies) {
      if (!e.alive||e.bossReborn>0) continue;
      if ((e.trait === "leap" && e.surgeTimer > 0 && m.hopY < 0.65) || warIgnored(e,m)) continue;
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
        m.timeSinceMeaningfulContact = 0;
        const piercing = !!m.prismCharge || m.perfect;
        m.perfect=false;
        m.prismCharge = false;
        const isAirborne = m.hopY > 0.38;
        const guarded = e.kind === "shield" && nz > 0.48 ||
          e.trait === "shell" && e.surgeTimer > 0 ||
          e.trait === "reflect" && spd < 16.9 && nz > 0.2;
        if ((guarded && !isAirborne && !piercing) || warGuard(this,e,m,{nx,nz,spd,piercing,airborne:isAirborne})) {
          if(e.trait === "reflect") {
            m.vx *= 1.22;
            m.vz *= 1.22;
          }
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
        this.noteMarbleCombo(m,e);
        if (e.armor > 0) {
          const prior=e.armor;
          e.armor = Math.max(0, e.armor - (piercing || m.element==="iron" || m.resonantUntil>this.time ? 2 : 1));
          if(!this.duelMode&&this.world.id==="carpentry"&&e.armor<prior){
            this.repairMeter=(this.repairMeter||0)+(prior-e.armor);
            if(this.repairMeter>=3&&this.lives<this.maxLives){this.repairMeter-=3;this.lives++;
              this.cb.onFloatingCue({x:0,y:1.2,z:BOARD.GATE_Z,text:"+1 ♥",color:"#9ff3bc",life:1});}
          }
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
          this.effectAfterImpact(m,e);
          this.cb.onHudDirty();
          continue;
        }
        let dmg = m.shard?1:(isAirborne || spd > 18.5 ? 2 : 1) + (piercing || m.element==="iron" || m.resonantUntil>this.time ? 1 : 0);
        if (!piercing && dmg>1 && e.trait!=="formation" && e.maxHp <= 4 &&
            this.enemies.some(a => a.alive && a.trait==="formation" && Math.hypot(e.x-a.x,e.z-a.z)<2.5)) dmg--;
        if(!this.duelMode&&m.element==="crit"&&(spd>19-this.rank("crit")*.42||(m.banks||0)>=1||e.bossPhase&&e.armor===0)){
          dmg+=1+Math.floor(this.rank("crit")/3);m.banks=0;this.slowFor=.12;
          this.cb.onFloatingCue({x:e.x,y:1.7,z:e.z,text:this.lang==="zh"?"暴擊":"CRITICAL",color:"#ffe397",life:.7});
          this.cb.onSpark({x:e.x,y:1,z:e.z,color:0xffe190,count:21});
        }
        m.lastShattered=e.elementFreeze>.18;
        if(m.lastShattered){e.elementFreeze=0;dmg+=1+Math.floor(this.rank("frost")/3);
          this.cb.onSpark({x:e.x,y:.79,z:e.z,color:0x9ffaff,count:22});}
        if (e.trait === "chill") {m.vx*=0.63;m.vz*=0.63;}
        this.damageEnemy(e, warHit(this,e,m,dmg,{nx,nz,spd,piercing}), nx, nz);
        this.effectAfterImpact(m,e);
      }
    }
  }
  damageEnemy(e, dmg, hitNx, hitNz) {
    if(!e.alive||e.bossReborn>0||!Number.isFinite(dmg)||dmg<=0)return;
    e.hp -= dmg;
    e.hitFlash = 1;
    const inert = e.war?.ability==="heavy" ? 0 : (e.war?.ability==="rage" && e.hp<=e.maxHp*.5) || e.kind==="golem" || e.kind==="boss" ? .22 : .48;
    e.z = Math.max(BOARD.TOP_Z + 1, e.z - inert);
    this.score += 35 * dmg;
    this.screenShake = Math.max(this.screenShake, 0.25);
    this.cb.onSpark({
      x: e.x + hitNx * e.radius * 0.6,
      y: 0.75,
      z: e.z + hitNz * e.radius * 0.6,
      color: 16745547,
      count: 14
    });
    if(e.hp<=0&&e.bossStyle&&e.bossPhase<e.bossStyle.phases){
      e.bossPhase++;e.hp=e.maxHp=e.bossStyle.hp+e.bossPhase-1;
      e.armor=Math.max(1,e.bossStyle.armor-1);e.maxArmor=e.armor;
      e.bossTell=1;e.bossClock=1.9;e.bossReborn=.75;
      e.z=Math.max(-7.6,e.z-(e.bossStyle.role==="phoenix"?3.4:1.35));this.slowFor=.38;this.screenShake=.67;
      const phoenix=e.bossStyle.role==="phoenix";
      this.cb.onFloatingCue({x:e.x,y:2.8,z:e.z,text:phoenix?(this.lang==="zh"?(e.bossPhase===2?"灰燼重生":"浴火終相"):(e.bossPhase===2?"REBORN":"FINAL FORM")):"Ⅱ",color:"#ffdc88",life:1.4});
      this.cb.onSpark({x:e.x,y:1.55,z:e.z,color:e.bossStyle.color,count:42});
      this.cb.onTone?.(6);this.cb.onHudDirty();return;
    }
    if (e.hp <= 0) {
      e.alive = false;
      this.kills++;
      if(e.bossStyle){this.award("boss");if(e.bossStyle.role==="phoenix")this.award("phoenix");this.slowFor=.45;this.screenShake=.8;this.cb.onTone?.(9);}
      warDeath(this,e);
      this.score += e.kind === "boss" ? 500 : 100;
      this.cb.onSound("kill", 0.6);
      this.cb.onSpark({ x: e.x, y: 0.65, z: e.z, color: 16755285, count: 22 });
      if (e.kind === "split_slime" || e.trait === "moon") {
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
      if(e.elementBurn>0 && (e.elementClock-=dt)<=0){
        e.elementClock+=.68;e.elementBurn--;
        this.cb.onSpark({x:e.x,y:.68,z:e.z,color:0xff7937,count:10});
        if(e.armor>0){e.armor--;e.shieldFlash=1;this.cb.onHudDirty();}
        else this.damageEnemy(e,1,0,0);
        if(!e.alive)continue;
      }
      e.hitFlash = Math.max(0, e.hitFlash - dt * 4.5);
      e.shieldFlash = Math.max(0, e.shieldFlash - dt * 4);
      e.animPhase += dt * (e.kind === "slime" || e.kind === "mini_slime" ? 7 : 4.2);
      let moveSpeed = e.speed;
      e.rallyTimer = Math.max(0,(e.rallyTimer || 0)-dt);
      if (e.trait === "drum") {
        const old = e.telegraphTimer;
        e.telegraphTimer -= dt;
        if (old > 0 && e.telegraphTimer <= 0) {
          e.telegraphTimer = 3.7;
          e.surgeTimer = .6;
          for (const ally of this.enemies) if (ally.alive && ally !== e && ally.trait !== "drum" && Math.hypot(ally.x-e.x,ally.z-e.z)<3.9) ally.rallyTimer=1.2;
          this.cb.onSpark({x:e.x,y:.52,z:e.z,color:0xf8bf66,count:10});
        } else e.surgeTimer = Math.max(0,e.surgeTimer-dt);
      } else if (e.trait === "burrow") {
        if (!e.traitUsed && e.z > -2.55) {
          e.traitUsed=true;
          e.burrowGoal=tileToWorld(Math.max(0,Math.min(4,e.laneCol+(e.laneCol===2?(e.id%2?1:-1):e.laneCol<2?1:-1))),0).x;
          e.surgeTimer=.62;
          this.cb.onSpark({x:e.x,y:.18,z:e.z,color:0xcd9ed8,count:8});
        }
        if (e.surgeTimer>0) {
          e.surgeTimer=Math.max(0,e.surgeTimer-dt);
          e.x+=(e.burrowGoal-e.x)*Math.min(1,dt*7.5);
        }
      }
      if(e.bossStyle)moveSpeed=this.stepBoss(e,dt);
      else if (e.kind === "boss") {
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
      if (e.kind === "raider") {
        const home = tileToWorld(e.laneCol, 0).x;
        e.x = Math.max(-BOARD.HALF_W + 0.75, Math.min(BOARD.HALF_W - 0.75, home + Math.sin(e.animPhase * 0.59) * 1.3));
      } else if (e.kind === "scout") {
        e.telegraphTimer -= dt;
        if (e.telegraphTimer <= 0) {
          e.telegraphTimer = 3.6;
          e.surgeTimer = 0.63;
          this.cb.onSpark({x:e.x, y:0.45, z:e.z, color:0xffa64e, count:10});
        }
        if (e.surgeTimer > 0) {
          e.surgeTimer -= dt;
          moveSpeed *= 3.5;
        } else if (e.telegraphTimer < 0.55) {
          moveSpeed = 0.05;
        }
      } else if (e.kind === "medic") {
        e.telegraphTimer -= dt;
        if (e.telegraphTimer <= 0) {
          e.telegraphTimer = 3.6;
          const target = this.enemies.filter(a => a.alive && a !== e && a.kind !== "medic" && a.hp < a.maxHp && Math.hypot(a.x-e.x, a.z-e.z) <= 3.4)
            .sort((a,b) => a.hp/a.maxHp - b.hp/b.maxHp || a.id-b.id)[0];
          if (target) {
            target.hp = Math.min(target.maxHp, target.hp+1);
            e.surgeTimer = 0.5;
            this.cb.onSpark({x:target.x, y:0.82, z:target.z, color:0x7dfbb8, count:15});
            this.cb.onFloatingCue({x:target.x,y:1.6,z:target.z,text:"+1 ♥",color:"#86ffd1",life:0.75,maxLife:0.75});
          }
        }
        e.surgeTimer = Math.max(0, e.surgeTimer - dt);
      }
      if (e.trait === "leap" || e.trait === "shell" || e.trait === "surge" ||
          e.trait === "stitch" || e.trait === "ward") {
        e.telegraphTimer -= dt;
        e.surgeTimer = Math.max(0,e.surgeTimer-dt);
        if (e.telegraphTimer <= 0) {
          e.telegraphTimer = e.trait==="surge" ? 2.1 : e.trait==="shell" ? 3.2 : e.trait==="leap" ? 3.3 : 2.9;
          if (e.trait === "stitch") {
            const ally = this.enemies.find(a => a !== e && a.alive && !a.trait && a.hp < a.maxHp && Math.hypot(a.x-e.x,a.z-e.z) <= 3.7);
            if (ally) {
              ally.hp = Math.min(ally.maxHp, ally.hp+2);
              this.cb.onSpark({x:ally.x,y:0.65,z:ally.z,color:0xffd799,count:12});
              e.surgeTimer=0.48;
            }
          } else if (e.trait === "ward") {
            const ally = this.enemies.find(a => a.alive && a.kind === "boss" && a.armor < a.maxArmor && Math.hypot(a.x-e.x,a.z-e.z)<3.5);
            if (ally && !e.traitUsed) {
              ally.armor++; e.traitUsed=true; e.surgeTimer=.52;
              this.cb.onSpark({x:ally.x,y:1,z:ally.z,color:0xb5ddff,count:14});
            }
          } else {
            e.surgeTimer = e.trait==="shell" ? 0.8 : 0.52;
          }
        }
        if (e.surgeTimer > 0) {
          moveSpeed *= e.trait==="surge" ? 3.1 : e.trait==="leap" ? 1.95 : e.trait==="shell" ? .53 : 1;
        }
      }
      moveSpeed=warStep(this,e,moveSpeed,dt,tileToWorld);
      for(const key of ["elementFreeze","elementChill","stunFor"])e[key]=Math.max(0,(e[key]||0)-dt);
      if(e.elementFreeze>0&&!e.bossStyle)moveSpeed*=.1;
      else if(e.stunFor>0&&!e.bossStyle)moveSpeed*=.3;
      else if(e.elementChill>0)moveSpeed*=.65;
      if(!this.duelMode&&this.world.id==="frost"&&Math.abs(e.x)<1.8&&Math.abs(e.z+2.9)<.75){
        if(!e.bossStyle&&Number(e.iceReady||0)<=this.time&&Math.sin(this.waveTime*1.7)>.6){e.iceReady=this.time+3.4;e.elementFreeze=.43;}
        moveSpeed*=.55;
      }
      if(!this.duelMode){for(const f of this.fieldEffects){
        if(Math.hypot(e.x-f.x,e.z-f.z)>=f.range)continue;
        if(f.kind==="ember"&&e.war?.ability!=="fire"&&e.trait!=="forge"){
          e.poolBurn=(e.poolBurn||0)+dt;if(e.poolBurn>=.72){
            e.poolBurn=0;if(e.armor)e.armor--;else this.damageEnemy(e,1,0,0);
          }
        }else if(f.kind==="void"&&!e.bossStyle){
          e.x+=(f.x-e.x)*dt*.65;moveSpeed*=.79;
        }
      }}
      if(!e.alive) continue;
      for (const d of this.devices) {
        if (d.kind !== "frost") continue;
        const p = tileToWorld(d.col, d.row);
        if (Math.hypot(e.x-p.x, e.z-p.z) < 1.63+.18*((d.tier||1)-1)) {
          moveSpeed *= .63-.08*(d.tier||1);
          d.pulse = Math.max(d.pulse, 0.45);
          break;
        }
      }
      if(e.rallyTimer > 0) moveSpeed *= 1.34;
      e.z += moveSpeed * dt;
      for (const d of this.devices) {
        if (d.kind === "lava" && e.trait !== "forge" && e.war?.ability !== "fire") {
          const lp = tileToWorld(d.col, d.row);
          if (Math.abs(e.x - lp.x) < 1.05 && Math.abs(e.z - lp.z) < 1.05) {
            e.burnTimer += dt;
            if (e.burnTimer >= .72-.07*(d.tier||1)) {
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
        const dmg = e.kind === "boss" || e.trait === "breach" || e.war?.ability==="gate" || e.war?.ability==="paladin" ? 2 : 1;
        this.lives = Math.max(0, this.lives - dmg);
        this.gateFlash = 1;
        this.screenShake = 0.75;
        this.cb.onSound("gate_hit", 0.75);
        this.cb.onSpark({ x: e.x, y: 0.7, z: BOARD.GATE_Z, color: 3528389, count: 20 });
        this.cb.onHudDirty();
      }
    }
  }
  /** Same fixed substeps as live ball flight; fixtures are projected, enemies are not. */
  computeAimTrajectory(dirX,dirZ,power01,owner=1,showCues=false){
    const len=Math.hypot(dirX,dirZ);if(!Number.isFinite(len)||len<.001||!Number.isFinite(power01))return [];
    let nx=dirX/len,nz=Math.min(-.22,dirZ/len);const norm=Math.hypot(nx,nz);nx/=norm;nz/=norm;
    const power=Math.max(.15,Math.min(1,power01)), id=this.nextMarbleId;
    const animated=this.devices.some(d=>d.kind==="paddle")||campaignHazards(this.playedWorld,Math.min(this.stageIndex,8)).length||this.world.rule;
    const key=[nx.toFixed(4),nz.toFixed(4),power.toFixed(3),owner,this.loadedElement,this.stageIndex,this.playedWorld,this.mode,id,animated?Math.floor(this.waveTime*8):0,this.bambooHP?.join(),...this.devices.map(d=>[d.id,d.tier,(d.hotUntil||0)>this.time]),this.fieldEffects.length].join("/");
    const withCues=showCues&&this.mode==="campaign"&&!this.duelMode&&owner===1;
    const cacheKey=withCues?key+"/cues":key;
    this.aimCaches??=new Map();
    if(this.aimCaches.get(owner)?.key===cacheKey)return this.aimCaches.get(owner).points;
    const cues=withCues?{device:null,lava:null}:null;
    const ghost=new PinballSim({onSound(){},onSpark(){},onFloatingCue(){},onHudDirty(){}});
    Object.assign(ghost,{aimSafety:true,mode:this.mode,modeStage:this.modeStage,chapterIndex:this.chapterIndex,stageIndex:this.stageIndex,walls:this.walls,devices:this.devices.map(d=>({...d})),duelMode:this.duelMode,nextMarbleId:id,runRanks:this.runRanks,waveTime:this.waveTime,time:this.time,bambooHP:[...(this.bambooHP||[2,2])],fieldEffects:this.fieldEffects.map(f=>({...f}))});
    if(cues){
      // Observe only the projected ball's existing device hooks. A wall bank
      // doesn't call these; real shots never run these ghost-only wrappers.
      const note=(m,id)=>{cues.device??={deviceId:id,x:m.x,y:m.hopY+.44,z:m.z};};
      const trigger=ghost.recordDeviceTrigger, boost=ghost.markBoostLink;
      ghost.recordDeviceTrigger=function(m,id){note(m,id);return trigger.call(this,m,id);};
      ghost.markBoostLink=function(m,d){note(m,d.id);return boost.call(this,m,d);};
    }
    const speed=(BOARD.MIN_LAUNCH_SPEED+power*(BOARD.MAX_LAUNCH_SPEED-BOARD.MIN_LAUNCH_SPEED))*MARBLE_ELEMENTS[this.loadedElement].speed;
    const m=ghost.createLaunchedMarble(nx*speed,nz*speed);m.element=this.loadedElement;
    if(this.mode==="coop")m.x=owner===2?1.65:-1.65;
    const dt=1/60,points=[];let lastBanks=0;
    for(let frame=1;frame<=126;frame++){
      ghost.waveTime+=dt;ghost.time+=dt;
      ghost.fieldEffects=ghost.fieldEffects.filter(f=>f.until>ghost.time);
      for(const d of ghost.devices){if(d.kind==="paddle")d.slidePhase+=dt*2.15;d.pulse=Math.max(0,d.pulse-dt*3);}
      ghost.tickCooldownMap(m.deviceCooldowns,dt);
      let end=null;const ox=m.x,oz=m.z;
      for(let j=0;j<SUBSTEPS&&!end;j++)end=ghost.stepMarbleSub(m,dt/SUBSTEPS);
      const bank=(m.banks||0)>lastBanks;lastBanks=m.banks||0;
      const warp=Math.hypot(m.x-ox,m.z-oz)>1.5;
      if(frame%4===0||bank||end||warp)points.push({x:m.x,y:m.hopY+.44,z:m.z,bank:bank||warp,bankNumber:lastBanks,end,frame});
      if(cues&&end==="lava")cues.lava={x:m.x,y:m.hopY+.44,z:m.z};
      if(end||points.length>=36)break;
    }
    this.aimCaches.set(owner,{key:cacheKey,points,cues});return points;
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
  floatingLabels=[];
  elementalMaterials=new Map();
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
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.matchMedia("(pointer: coarse)").matches?1.55:1.8));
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
    this.particleCap=window.matchMedia("(pointer: coarse)").matches?112:208;
    this.sparkGeo=new THREE.OctahedronGeometry(.105,0);
    this.sparkMat=new THREE.MeshBasicMaterial({color:0xffffff});
    this.sparkBatch=new THREE.InstancedMesh(this.sparkGeo,this.sparkMat,this.particleCap);
    this.sparkBatch.instanceMatrix.setUsage(THREE.DynamicDrawUsage);this.sparkBatch.frustumCulled=false;this.sparkBatch.count=0;
    this.sparkDummy=new THREE.Object3D();this.sparkColor=new THREE.Color();
    this.boardGroup.add(this.sparkBatch);
    this.setupLighting();
    this.envMap=toyEnvironment(THREE,this.scene);
    this.toyFinish=makeToyFinish(THREE,this.scene,this.boardGroup);
    this.reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
    this.marbleMat.roughness=.23;
    this.marbleMat.metalness=.42;
    this.marbleMat.envMapIntensity=1.25;
    this.coopCradle=new THREE.Mesh(this.marbleGeo,new THREE.MeshStandardMaterial({color:0xffd983,emissive:0xffa240,emissiveIntensity:.5,roughness:.23}));
    this.coopCradle.position.set(1.65,.37,BOARD.LAUNCH_Z);this.coopCradle.visible=false;this.boardGroup.add(this.coopCradle);
    for(const [key,c] of Object.entries(MARBLE_ELEMENTS)){
      if(key==="plain")this.elementalMaterials.set(key,this.marbleMat);
      else this.elementalMaterials.set(key,new THREE.MeshStandardMaterial({
        color:c.color,emissive:c.glow,emissiveIntensity:.63,roughness:.18,metalness:key==="iron"?.72:.35,envMapIntensity:1.25
      }));
    }
    this.elementBandGeo=new THREE.TorusGeometry(BOARD.MARBLE_RADIUS*.93,.022,6,24);
    this.elementBandMats=new Map(Object.entries(MARBLE_ELEMENTS).filter(([k])=>k!=="plain").map(([k,c])=>[k,new THREE.MeshBasicMaterial({color:c.color})]));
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
    for (let i = 0; i < 72; i++) {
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
    this.coverageGroup=new THREE.Group();
    this.placementGroup.add(this.coverageGroup);
    this.previewPortalExitMesh = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.72, 24),
      new THREE.MeshBasicMaterial({ color: 11961855, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    );
    this.previewPortalExitMesh.rotation.x = -Math.PI / 2;
    this.previewPortalExitMesh.position.y = 0.09;
    this.previewPortalExitMesh.visible = false;
    this.placementGroup.add(this.previewPortalExitMesh);
    this.buildPlacementGrid();
    this.chapterScenery = createChapterScenery(THREE, this.scene, BOARD, {boardGroup:this.boardGroup, mistPlanes:this.mistPlanes});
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
    this.keyLight=key;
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
      this.camera.fov = 44.5;
      this.camera.position.set(0, 20.2, 16.2);
      this.camera.lookAt(0, 0.0, -0.50);
    }
    this.restFov=this.camera.fov;
    this.restAimZ=aspect<1.25?.98:-.50;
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
    const count=Math.min(ev.count,this.particleCap);
    if(this.particles.length+count>this.particleCap)this.particles.splice(0,this.particles.length+count-this.particleCap);
    for(let i=0;i<count;i++){
      const a=Math.random()*Math.PI*2,spd=1.8+Math.random()*4.8,life=.27+Math.random()*.31;
      this.particles.push({x:ev.x,y:ev.y,z:ev.z,color:ev.color,vx:Math.cos(a)*spd,vz:Math.sin(a)*spd,vy:2.1+Math.random()*4.5,spin:a,life,frac:1/life,size:.52+Math.random()*.82});
    }
  }
  createExpansionEnemy(kind, signature) {
    const group = new THREE.Group();
    const isScout = kind === "scout", isMedic = kind === "medic";
    const palette = signature ? [signature.color,0xe9f9ed,0x344e62] : isMedic ? [0x58b88d,0xd9ffb0,0x214d43] : isScout ? [0xe77f5d,0xffe18d,0x633b54] : [0x9167bf,0xc8a6f4,0x3d365e];
    const clay = new THREE.MeshStandardMaterial({color:palette[0],roughness:0.62});
    const garnish = new THREE.MeshStandardMaterial({color:palette[1],roughness:0.43,metalness:0.16});
    const accent = new THREE.MeshStandardMaterial({color:palette[2],roughness:0.82});
    const glow = new THREE.MeshStandardMaterial({color:palette[1],emissive:palette[1],emissiveIntensity:0.33,roughness:0.32});
    const add=(geo,mat,x,y,z,sx=1,sy=1,sz=1)=>{
      const m=new THREE.Mesh(geo,mat); m.position.set(x,y,z); m.scale.set(sx,sy,sz); m.castShadow=true; group.add(m); return m;
    };
    const trait = signature?.habit;
    const orb = (r,mat,x,y,z,sx=1,sy=1,sz=1)=>add(new THREE.SphereGeometry(r,12,9),mat,x,y,z,sx,sy,sz);
    const crystal = (r,mat,x,y,z,sx=1,sy=1,sz=1)=>add(new THREE.OctahedronGeometry(r),mat,x,y,z,sx,sy,sz);
    if (trait==="drum") {
      orb(.32,clay,0,.58,0,1,.95,.69);
      orb(.20,accent,0,.93,-.02);
      add(new THREE.CylinderGeometry(.27,.27,.37,12),accent,0,.61,.31).rotation.x=Math.PI/2;
      add(new THREE.CylinderGeometry(.24,.24,.036,12),clay,0,.61,.51).rotation.x=Math.PI/2;
      add(new THREE.TorusGeometry(.245,.030,6,20),glow,0,.61,.54);
      for(const side of [-1,1]){
        orb(.092,garnish,side*.23,.17,.05,1,1,1.31);
        add(new THREE.CapsuleGeometry(.027,.36,3,6),garnish,side*.26,.74,.39).rotation.z=side*.67;
      }
      return group;
    }
    if (trait==="burrow") {
      orb(.36,clay,0,.39,0,1.04,.66,1.15);
      orb(.21,accent,0,.58,.14,.98,.87,.88);
      crystal(.25,garnish,0,.32,.43,.79,.67,1.40);
      for(const side of [-1,1]){
        orb(.051,glow,side*.12,.59,.31);
        crystal(.21,clay,side*.37,.27,.20,1.33,.63,1);
      }
      return group;
    }
    if (trait==="shell") {
      // Low shell, side claws and articulated legs present a true crab silhouette from overhead.
      orb(.48,accent,0,.30,-.035,1.05,.70,.82);
      orb(.40,clay,0,.43,-.055,1.13,.83,.91);
      for(const side of [-1,1]){
        for(let j=0;j<3;j++)add(new THREE.CapsuleGeometry(.036,.25,2,6),clay,side*(.38+j*.023),.22,.17-j*.19).rotation.z=side*(.91+j*.18);
        orb(.19,clay,side*.43,.31,.32,1.05,.86,1.12);
        orb(.115,clay,side*.51,.34,.47,.86,.79,1.29);
        orb(.076,accent,side*.14,.49,.29);
        orb(.046,glow,side*.14,.51,.343);
      }
      const shellBand=add(new THREE.TorusGeometry(.32,.031,6,20),garnish,0,.63,-.055);
      shellBand.rotation.x=Math.PI/2;
      return group;
    }
    if (trait==="chill") {
      crystal(.43,clay,0,.62,0,.88,1.38,.86);
      crystal(.34,glow,0,.66,.10,.64,1.1,.57);
      for(const side of [-1,1]){
        crystal(.16,clay,side*.36,.67,-.08,.72,1.5,.9).rotation.z=side*.32;
        orb(.048,accent,side*.094,.68,.33);
      }
      const halo=add(new THREE.TorusGeometry(.41,.022,6,21),garnish,0,.46,0);halo.rotation.x=Math.PI/2.3;
      return group;
    }
    if (trait==="moon") {
      for(const side of [-1,1]){
        orb(.25,clay,side*.225,.45,-side*.08,.88,1.24,.79);
        orb(.12,accent,side*.225,.54,.14,1,.74,.51);
        orb(.047,glow,side*.225,.55,.218);
        const arc=add(new THREE.TorusGeometry(.20,.045,7,20,Math.PI*1.32),glow,side*.25,.74,-side*.10);
        arc.rotation.z=side*.35+.64;
      }
      return group;
    }
    if (isMedic) {
      add(new THREE.CylinderGeometry(0.25,0.42,0.54,12),clay,0,0.41,0);
      add(new THREE.SphereGeometry(0.29,16,12),clay,0,0.89,0);
      add(new THREE.SphereGeometry(0.21,14,10),accent,0,0.86,0.153,1,0.75,0.53);
      for (const x of [-0.07,0.07]) add(new THREE.SphereGeometry(0.035,9,7),glow,x,0.88,0.258);
      add(new THREE.CylinderGeometry(0.028,0.036,0.96,8),accent,0.38,0.56,0.14);
      add(new THREE.CylinderGeometry(0.087,0.165,0.23,12),garnish,0.38,1.06,0.14);
      add(new THREE.SphereGeometry(0.052,9,7),glow,0.38,0.927,0.14);
      add(new THREE.TorusGeometry(0.24,0.028,8,22),garnish,0,0.63,0).rotation.x=Math.PI/2;
    } else if (isScout) {
      add(new THREE.SphereGeometry(0.38,16,12),clay,0,0.4,0,0.90,0.87,1.26);
      add(new THREE.SphereGeometry(0.28,16,12),clay,0,0.65,0.23,0.91,1,1.02);
      for (const side of [-1,1]) {
        add(new THREE.SphereGeometry(0.12,12,10),garnish,side*0.15,0.84,0.13,0.65,1.35,0.58).rotation.z = -side * 0.45;
        add(new THREE.SphereGeometry(0.095,10,8),accent,side*0.24,0.13,0.15,0.95,0.65,1.34);
        add(new THREE.SphereGeometry(0.043,9,7),glow,side*0.106,0.68,0.46);
        add(new THREE.ConeGeometry(0.14,0.45,8),accent,side*0.23,0.41,-0.39).rotation.x = -Math.PI / 2;
      }
      add(new THREE.ConeGeometry(0.12,0.22,5),garnish,0,0.48,0.49).rotation.x = Math.PI/2;
    } else {
      add(new THREE.SphereGeometry(0.38,18,13),clay,0,0.46,0,1,1,0.87);
      add(new THREE.SphereGeometry(0.29,16,12),accent,0,0.85,0,1,1.05,0.95);
      add(new THREE.SphereGeometry(0.245,16,11),clay,0,0.85,0.16,1,0.52,0.46);
      for (const side of [-1,1]) {
        add(new THREE.SphereGeometry(0.09,10,8),garnish,side*0.12,0.855,0.25,0.87,0.28,0.40).rotation.z = -side * 0.22;
        add(new THREE.SphereGeometry(0.11,11,9),accent,side*0.18,0.15,0.08,1.25,0.62,1.35);
        add(new THREE.SphereGeometry(0.15,11,8),clay,side*0.38,0.55,0,0.89,1.18,0.92);
      }
      add(new THREE.ConeGeometry(0.12,0.48,4),garnish,0.43,0.58,0.17).rotation.z=-0.63;
      add(new THREE.TorusGeometry(0.31,0.035,8,20),garnish,0,0.38,0).rotation.x=Math.PI/2;
    }
    if (signature) {
      if (trait==="breach") {
        for(const side of [-1,1]) {
          add(new THREE.ConeGeometry(.111,.41,6),garnish,side*.24,1.03,-.04).rotation.z=-side*.43;
          add(new THREE.BoxGeometry(.245,.22,.25),clay,side*.36,.63,.02).rotation.z=side*.22;
        }
      } else if (trait==="leap") {
        for(const side of [-1,1]) {
          crystal(.21,clay,side*.28,.58,-.20,.58,.56,1.33).rotation.y=side*.51;
          add(new THREE.ConeGeometry(.10,.55,6),garnish,side*.22,.24,-.24).rotation.x=-1.11;
        }
      } else if (trait==="forge") {
        add(new THREE.CylinderGeometry(.28,.23,.48,10),accent,0,.58,-.38);
        add(new THREE.TorusGeometry(.234,.056,8,14),garnish,0,.83,-.38).rotation.x=Math.PI/2;
        crystal(.25,glow,0,.95,-.37,.79,1.18,.85);
      } else if (trait==="stitch") {
        for(const side of [-1,1]){
          add(new THREE.CylinderGeometry(.15,.19,.36,8),garnish,side*.23,.42,-.31);
          add(new THREE.TorusGeometry(.143,.026,6,13),clay,side*.23,.48,-.31).rotation.x=Math.PI/2;
        }
      } else if (trait==="reflect") {
        for(const [x,y,r] of [[-.31,.65,.28],[.31,.65,.28],[0,1.17,.36]]) {
          crystal(r,clay,x,y,-.16,.81,1.38,.91).rotation.z=x*.9;
        }
      } else if (trait==="surge") {
        for(const side of [-1,1]) {
          add(new THREE.ConeGeometry(.14,.68,4),glow,side*.25,.66,-.30).rotation.x=-1.06;
          crystal(.15,garnish,side*.36,.50,.10,.55,.71,1.55).rotation.z=side*.45;
        }
      } else if (trait==="formation") {
        add(new THREE.CylinderGeometry(.36,.36,.095,7),clay,.29,.62,.40).rotation.x=Math.PI/2;
        add(new THREE.CylinderGeometry(.25,.25,.098,7),garnish,.29,.62,.45).rotation.x=Math.PI/2;
        crystal(.14,clay,.29,.62,.51,.89,1.17,.60);
      } else if (trait==="ward") {
        const halo=add(new THREE.TorusGeometry(.31,.041,8,19),garnish,0,1.19,-.03);
        halo.rotation.x=Math.PI/2.1;
        for(const side of [-1,1]) crystal(.15,glow,side*.30,.79,-.16,.80,1.23,.85);
      }
      if(signature.ability){
        const groupKinds={
          nimbus:["veil","fade","float","flicker","low","wind","orbit","skim","sweep","hop","sidestep","sprint"],
          armor:["front","back","side","firstguard","plate","fire","heavy","rage","paladin","gate","glance","duel","inertia"],
          pulse:["siphon","pull","crosswind","bubble","snare","echo","refract","blast","toll"],
          growth:["fork","thorn","ferment","wake","rewind"],
          support:["mend","brace","ritual","ward","signal","push","swap"]
        };
        const kind=Object.keys(groupKinds).find(k=>groupKinds[k].includes(signature.ability));
        if(kind==="nimbus"){for(const side of [-1,1]){
          const sail=add(new THREE.SphereGeometry(.29,10,7),clay,side*.33,.62,-.09,.9,.20,1.31);
          sail.rotation.z=side*.5;sail.rotation.y=side*.51;
        }}
        if(kind==="armor"){
          const plating=add(new THREE.CylinderGeometry(.28,.32,.10,6),garnish,0,.55,signature.ability==="back"?-.43:.45);
          plating.rotation.x=Math.PI/2;
          if(signature.ability==="side"){plating.position.x=.42;plating.rotation.y=Math.PI/2;}
          for(const side of [-1,1])add(new THREE.BoxGeometry(.19,.18,.30),accent,side*.29,.49,0).rotation.y=side*.30;
        }
        if(kind==="pulse"){
          const arc=add(new THREE.TorusGeometry(.29,.044,6,18),glow,0,1.05,-.14);
          arc.rotation.x=Math.PI/2.6;
          for(const side of [-1,1]) crystal(.12,clay,side*.31,.68,.03,.64,1.36,.68);
        }
        if(kind==="growth"){
          for(const side of [-1,1]) add(new THREE.SphereGeometry(.15,10,7),glow,side*.26,.39,-.30,.82,1.18,.78);
        }
        if(kind==="support"){
          add(new THREE.CylinderGeometry(.025,.036,.83,7),accent,.37,.57,0);
          const totem=add(new THREE.ConeGeometry(.15,.31,6),glow,.37,1.03,0);
          if(signature.ability==="signal")totem.rotation.z=-Math.PI/2.5;
        }
      }
      const crest = new THREE.Mesh(
        signature.habit==="reflect" ? new THREE.OctahedronGeometry(.23) :
        signature.habit==="shell" || signature.habit==="formation" ? new THREE.CylinderGeometry(.24,.31,.11,7) :
        signature.habit==="ward" || signature.habit==="stitch" ? new THREE.TorusGeometry(.19,.049,8,16) : new THREE.ConeGeometry(.18,.34,5),
        glow);
      crest.position.set(.05,1.07,.025);crest.rotation.x=signature.habit==="shell" ? Math.PI*.5 : 0;
      crest.castShadow=true;group.add(crest);
    }
    return group;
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
    if (e.war) {
      body = this.createExpansionEnemy(e.war.mesh, e.war);
    } else if (e.trait) {
      body = this.createExpansionEnemy(SPECIALISTS[e.kind].mesh, SPECIALISTS[e.kind]);
    } else if (["raider","scout","medic"].includes(e.kind)) {
      body = this.createExpansionEnemy(e.kind);
    } else if (tpl) {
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
    g.userData.ownsBody = !tpl || !!e.trait;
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
    if (e.war || e.kind === "boss" || e.kind === "scout" || e.kind === "medic" || ["leap","shell","surge","stitch","ward","drum","burrow"].includes(e.trait)) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(e.kind === "boss" ? 0.95 : 0.55, e.kind === "boss" ? 1.32 : 0.78, 28),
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
    if (["frost", "prism", "rail"].includes(kind)) {
      const c = kind === "frost" ? 0x8bddff : kind === "prism" ? 0xf28fec : 0xf8cc7a;
      const baseMat = new THREE.MeshStandardMaterial({color:kind === "rail" ? 0x895b41 : 0x315668,roughness:0.52,metalness:0.24});
      const glowMat = new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:0.5,roughness:0.28,metalness:0.18});
      const add = (geometry, material, x, y, z) => {const m=new THREE.Mesh(geometry,material);m.position.set(x,y,z);m.castShadow=true;g.add(m);return m;};
      add(new THREE.CylinderGeometry(0.66,0.74,0.18,12),baseMat,0,0.09,0);
      add(new THREE.TorusGeometry(0.58,0.055,9,24),glowMat,0,0.2,0).rotation.x=Math.PI/2;
      if (kind === "rail") {
        add(new THREE.BoxGeometry(0.21,0.11,0.60),glowMat,0,0.26,0.075);
        const arrow = add(new THREE.ConeGeometry(0.31,0.45,4),glowMat,0,0.27,-0.36);
        arrow.rotation.x = -Math.PI / 2;
        for (const x of [-0.38,0.38]) add(new THREE.BoxGeometry(0.08,0.11,0.55),baseMat,x,0.23,0.06);
      } else if (kind === "prism") {
        add(new THREE.OctahedronGeometry(0.48,0),glowMat,0,0.58,0).scale.set(0.80,1.18,0.80);
        for (const side of [-1,1]) {
          const crystal=add(new THREE.OctahedronGeometry(0.23,0),glowMat,side*0.38,0.37,0);
          crystal.rotation.z = -side*0.33;
        }
      } else {
        add(new THREE.SphereGeometry(0.31,16,14),glowMat,0,0.49,0);
        add(new THREE.ConeGeometry(0.38,0.22,8),baseMat,0,0.84,0);
        for (let i=0;i<4;i++) {
          const a=i*Math.PI/2+Math.PI/4;
          add(new THREE.CylinderGeometry(0.032,0.055,0.51,7),baseMat,Math.cos(a)*0.33,0.47,Math.sin(a)*0.33);
        }
        add(new THREE.RingGeometry(1.55,1.61,32),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide,transparent:true,opacity:0.46,depthWrite:false}),0,0.046,0).rotation.x=-Math.PI/2;
      }
      g.rotation.y = -rotation * (Math.PI / 2);
      return g;
    }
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
  syncExpansionRails(chapterIndex, stageIndex) {
    const railKey=chapterIndex*10+stageIndex;
    if (this.expansionRailStage === railKey) return;
    this.expansionRailStage = railKey;
    if (this.expansionRailGroup) {
      this.expansionRailGroup.traverse(node => {
        if (node.isMesh) { node.geometry.dispose(); node.material.dispose(); }
      });
      this.boardGroup.remove(this.expansionRailGroup);
    }
    const g = new THREE.Group();
    for (const [ax,az,bx,bz] of campaignRails(chapterIndex,stageIndex)) {
      const len = Math.hypot(bx-ax,bz-az);
      const color = [0xe993fe,0x8acaff,0x91edbb,0xffc281][(stageIndex+chapterIndex)%4];
      const stand=new THREE.Mesh(new THREE.BoxGeometry(len,0.30,0.23),new THREE.MeshStandardMaterial({color:0x43475d,roughness:0.51,metalness:0.2}));
      stand.position.set((ax+bx)/2,0.15,(az+bz)/2);
      stand.rotation.y = -Math.atan2(bz-az,bx-ax);
      stand.castShadow = true;
      const stripe=new THREE.Mesh(new THREE.BoxGeometry(len,0.053,0.11),new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:0.55,roughness:0.35}));
      stripe.position.y=0.17;
      stand.add(stripe);g.add(stand);
      for (const [x,z] of [[ax,az],[bx,bz]]) {
        const bolt=new THREE.Mesh(new THREE.CylinderGeometry(0.14,0.19,0.39,8),new THREE.MeshStandardMaterial({color:0xa9764a,roughness:0.47,metalness:0.46}));
        bolt.position.set(x,0.18,z);g.add(bolt);
      }
    }
    this.expansionRailGroup = g;
    this.boardGroup.add(g);
  }
  syncAimCues(cues) {
    // Two reusable, high-contrast shapes; don't allocate them for the default
    // setting or in any other mode.
    if ((cues?.device || cues?.lava) && !this.aimCueSprites) {
      const makeCue = (kind) => {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 64;
        const ctx = canvas.getContext("2d");
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        if (kind === "device") {
          ctx.moveTo(32, 8); ctx.lineTo(56, 32); ctx.lineTo(32, 56); ctx.lineTo(8, 32); ctx.closePath();
        } else {
          ctx.moveTo(14, 14); ctx.lineTo(50, 50); ctx.moveTo(50, 14); ctx.lineTo(14, 50);
        }
        ctx.lineWidth = 13;
        ctx.strokeStyle = "#21192b";
        ctx.stroke();
        ctx.lineWidth = 6;
        ctx.strokeStyle = kind === "device" ? "#fff1bc" : "#ff9a78";
        ctx.stroke();
        const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
          map: new THREE.CanvasTexture(canvas), depthTest: false, depthWrite: false
        }));
        sprite.scale.set(.72, .72, 1);
        sprite.renderOrder = 12;
        sprite.visible = false;
        this.boardGroup.add(sprite);
        return sprite;
      };
      this.aimCueSprites = { device: makeCue("device"), lava: makeCue("lava") };
    }
    if (!this.aimCueSprites) return;
    for (const kind of ["device","lava"]) {
      const marker = this.aimCueSprites[kind], point = cues?.[kind];
      marker.visible = !!point;
      if (point) marker.position.set(point.x, point.y + .22, point.z);
    }
  }
  syncAndRender(sim, dt, aimPoints, aimCues = null) {
    this.chapterScenery.setChapter(sim.playedWorld);
    const glow=this.toyFinish.step(sim,sim.screen!=="title"), skin=SKINS.find(s=>s.id===sim.profile.skin);
    if(!sim.duelMode){
      this.marbleMat.color.setHex(skin?.color??0x7df9eb);
      const stageBoss=sim.enemies.find(e=>e.alive&&e.bossStyle);
      let cinematic=(!this.reducedMotion&&sim.screen==="playing"&&sim.stageBannerTimer>1.55&&stageBoss)?Math.min(1,(sim.stageBannerTimer-1.55)*1.3):0;
      if(!this.reducedMotion&&sim.screen==="victory")cinematic=.58;
      this.cinematic=(this.cinematic||0)+(cinematic-(this.cinematic||0))*Math.min(1,dt*4.4);
      this.camera.fov=this.restFov-this.cinematic*3.2;
      this.camera.lookAt(0,0,this.restAimZ-(stageBoss?1.78:.85)*this.cinematic);
      this.camera.updateProjectionMatrix();
      this.keyLight.intensity=2.27+(this.reducedMotion?0:Math.sin(sim.time*.73+sim.playedWorld)*.20);
    }
    renderCampaignHazards(THREE,this.boardGroup,sim);
    this.syncExpansionRails(sim.playedWorld, Math.min(8,sim.stageIndex + (sim.screen === "placing" ? 1 : 0)));
    for (const mp of this.mistPlanes) {
      mp.position.x = mp.userData.baseX + Math.sin(sim.time * mp.userData.speed + mp.userData.phase) * 1.4;
    }
    if (sim.screenShake > 0.01&&!this.reducedMotion) {
      const mag = sim.screenShake * 0.14;
      this.boardGroup.position.set((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag, 0);
    } else {
      this.boardGroup.position.set(0, 0, 0);
    }
    this.gateGlowMat.emissive.setHex(sim.gateFlash > 0.1 ? 0xff653e : glow ?? 0x1fb87d);
    this.gateGlowMat.emissiveIntensity = 0.9 + sim.gateFlash * 2.2;
    const showBoardMarbles = sim.screen !== "victory" && sim.screen !== "gameover";
    const practiceMarble = sim.practice?.marble;
    const hasCradleMarble = showBoardMarbles && sim.availableMarbles > 0 && !practiceMarble;
    const coolFrac = sim.launchCooldown > 0 ? 1 - sim.launchCooldown / BOARD.LAUNCH_COOLDOWN : 1;
    const cradleScale = 0.4 + 0.6 * Math.max(0, Math.min(1, coolFrac));
    const co=sim.mode==="coop";
    this.coopCradle.visible=co&&hasCradleMarble;
    this.cradleMarbleMesh.visible = hasCradleMarble;
    for(const bit of [this.cradleMarbleMesh,this.cradleShadow,this.cradleLight])bit.position.x=co?-1.65:0;
    const loaded=MARBLE_ELEMENTS[sim.loadedElement??"plain"];
    this.cradleMarbleMesh.material=this.elementalMaterials.get(sim.loadedElement??"plain");
    this.cradleLight.color.setHex(loaded.color);
    this.cradleShadow.visible = hasCradleMarble;
    this.cradleLight.visible = hasCradleMarble && sim.launchCooldown <= 0;
    this.cradleMarbleMesh.scale.setScalar(cradleScale);
    this.cradleShadow.scale.setScalar(cradleScale);
    this.cradleRingMat.emissive.setHex(
      sim.launcherFeedbackKind === "full" && sim.launcherFeedbackTimer > 0 ? 16734774 : 1470056
    );
    this.cradleRingMat.emissiveIntensity = sim.availableMarbles > 0 ? 0.45 : 0.12;
    const liveIds = /* @__PURE__ */ new Set();
    for (const m of practiceMarble ? [practiceMarble] : sim.marbles) {
      liveIds.add(m.id);
      let vis = this.activeMarbleVisuals.get(m.id);
      if (!vis) {
        const kind=m.element??"plain";
        const mesh = new THREE.Mesh(this.marbleGeo, m.id === -1 ? this.marbleMat.clone() : this.elementalMaterials.get(kind));
        if (m.id === -1) mesh.material.color.setHex(0xffe39d);
        if(kind!=="plain"&&!m.shard){
          const band=new THREE.Mesh(this.elementBandGeo,this.elementBandMats.get(kind));
          const cross=band.clone();band.rotation.x=.7;cross.rotation.y=1.52;
          mesh.add(band,cross);
        }
        mesh.scale.setScalar(m.radius/BOARD.MARBLE_RADIUS);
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
          const combo=m.comboAt>sim.time?m.hitCount:0;
          dot.material.color.setHex(m.resonantUntil>sim.time?0xffde83:m.prismCharge?0xfa8eff:m.id===-1?0xffdfa6:combo>=4?0xff6bd5:combo>=2?0xffe47c:MARBLE_ELEMENTS[m.element??"plain"].color);
          dot.scale.setScalar((m.shard?.63:1)*(0.35 + frac * 0.85 + Math.min(4,combo||0)*.06));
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
        if (id === -1) vis.mesh.material.dispose();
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
      this.leadMarbleLight.color.setHex(MARBLE_ELEMENTS[lead.element??"plain"].color);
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
        const fade = 1 - (pt.index??i) / Math.max(1,pt.count??aimPoints.length);
        dot.scale.setScalar(pt.bank?1.63:.54+fade*.66);
        dot.material.color.setHex(pt.end==="lava"?0xff694c:pt.owner===2?0xffdf81:pt.bank?0xffb567:pt.bankNumber?0x91e4ed:loaded.color);
        dot.material.opacity = aimReady ? 0.27 + fade * 0.65 : 0.14 + fade * 0.22;
      } else {
        dot.visible = false;
      }
    }
    if(aimCues||this.aimCueSprites)this.syncAimCues(sim.screen==="playing"&&!sim.paused&&sim.mode==="campaign"&&!sim.duelMode&&aimPoints.length?aimCues:null);
    const activeIds = /* @__PURE__ */ new Set();
    for (const e of sim.enemies) {
      if (!e.alive) continue;
      activeIds.add(e.id);
      let g = this.enemyMeshes.get(e.id);
      if (!g) {
        g = this.createEnemyVisual(e);
        g.userData.crown=decorateBoss(THREE,g,e);
        this.enemyMeshes.set(e.id, g);
      }
      const hop = e.kind === "slime" || e.kind === "mini_slime" || e.kind === "split_slime" ? Math.abs(Math.sin(e.animPhase)) * 0.24 : Math.abs(Math.sin(e.animPhase)) * 0.08;
      const raised=e.war && ["hop","veil","float"].includes(e.war.ability) && e.skillActive>0;
      g.position.set(e.x, hop + (raised?Math.sin(Math.min(1,e.skillActive/.65)*Math.PI)*.79:0) + (e.trait==="leap" && e.surgeTimer>0 ? Math.sin(e.surgeTimer/.52 * Math.PI)*0.88 : 0), e.z);
      if(e.war){g.userData.body.visible=true; if(e.war.ability==="fade" && e.skillActive>0)g.userData.body.visible=(Math.floor(sim.time*22+e.id)%3)!==0;}
      g.rotation.z = Math.sin(e.animPhase) * (e.kind === "golem" ? 0.09 : 0.06);
      const body = g.userData.body;
      if (e.hitFlash > 0.05) {
        body.scale.y = 0.85 + (1 - e.hitFlash) * 0.15;
      } else {
        const baseScale = e.kind === "mini_slime" ? 0.68 : e.kind === "split_slime" ? 1.25 : e.kind === "golem" ? 1.15 : e.kind === "boss" ? 1.18 : 1.05;
        body.scale.setScalar(baseScale);
      }
      if(e.bossStyle){
        g.scale.setScalar(e.bossStyle.size);
        const royal=g.userData.crown;if(royal){royal.core.rotation.y+=dt*(1+e.bossPhase);royal.color.emissiveIntensity=.25+e.bossPhase*.22+(e.bossTell||0)*.7;royal.a.rotation.y=Math.sin(sim.time*.9)*.09;}
        if(e.bossReborn>0)g.position.y+=Math.sin(e.bossReborn/.75*Math.PI)*1.2;
      }
      const hpFill = g.userData.hpFill;
      const hpMat = g.userData.hpMat;
      const barW = g.userData.barW;
      const ratio = e.armor > 0 ? e.armor / e.maxArmor : Math.max(0.02, e.hp / e.maxHp);
      hpFill.scale.x = ratio;
      hpFill.position.x = -(barW * (1 - ratio)) * 0.5;
      if (e.kind === "boss" || e.war?.armor) {
        hpMat.color.setHex(e.armor > 0 ? 8173017 : e.kind === "boss" ? 16763719 : 16740167);
      }
      const ring = g.userData.telegraphRing;
      if (ring) {
        const mat = ring.material;
        if(e.war){mat.color.setHex(e.war.color);mat.opacity=e.skillActive>0?.6:e.shieldFlash>0?.52:e.guardToken?.3:0;ring.scale.setScalar(1+Math.min(.5,e.skillActive*.65));continue;}
        if (e.trait === "drum" || e.trait === "burrow") {
          mat.color.setHex(e.trait === "drum" ? 0xf8bf66 : 0xcd9ed8);
          mat.opacity = e.surgeTimer > 0 ? .84 : 0;
          ring.scale.setScalar(1 + (0.65-e.surgeTimer)*1.25);
        } else if (e.trait === "shell") {
          mat.color.setHex(0x77def8);
          mat.opacity = e.surgeTimer > 0 ? .85 : 0;
          ring.scale.setScalar(1.02);
        } else if (e.kind === "medic" || e.trait === "stitch" || e.trait === "ward") {
          mat.color.setHex(e.trait === "ward" ? 0x96d9ff : 0x8effb0);
          mat.opacity = e.surgeTimer > 0 ? e.surgeTimer * 1.4 : 0;
          ring.scale.setScalar(1 + (0.5 - e.surgeTimer)*2.8);
        } else if (e.surgeTimer > 0) {
          mat.color.setHex(16730675);
          mat.opacity = 0.85;
          ring.scale.setScalar(1.2);
        } else if (e.telegraphTimer < 1) {
          mat.color.setHex(16765514);
          mat.opacity = 0.45 + 0.45 * Math.sin(sim.time * 18);
          ring.scale.setScalar(1 + 0.15 * Math.sin(sim.time * 18));
        } else if (e.kind === "boss" && e.armor === 0) {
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
        const geos = new Set(), mats = new Set();
        const body = g.userData.body;
        for (const child of g.children) {
          if (child === body && !g.userData.ownsBody) continue; // shared GLB geometry/materials
          child.traverse((node) => {
            if (!node.isMesh) return;
            if (node.geometry) geos.add(node.geometry);
            for (const mat of Array.isArray(node.material) ? node.material : [node.material]) if (mat) mats.add(mat);
          });
        }
        for (const geometry of geos) geometry.dispose();
        for (const material of mats) material.dispose();
        this.enemyMeshes.delete(id);
      }
    }
    const activeDevIds = /* @__PURE__ */ new Set();
    let practicePaddleIndex = 0;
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
        const practicePhase = practiceMarble?.paddlePhases[practicePaddleIndex++];
        const pc = sim.getPaddleCenter(practicePhase === undefined ? d : {...d, slidePhase:practicePhase});
        g.position.set(pc.x, 0, pc.z);
      }
      const mainVis = g.userData.mainVis;
      const pScale = 1 + d.pulse * 0.22 + ((d.tier||1)-1)*.09;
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
    let active=0;
    for(let i=0;i<this.particles.length;i++){
      const p=this.particles[i];p.life-=dt;if(p.life<=0)continue;
      this.particles[active]=p;
      p.vy-=14*dt;p.x+=p.vx*dt;p.y=Math.max(.052,p.y+p.vy*dt);p.z+=p.vz*dt;p.spin+=dt*8.6;
      this.sparkDummy.position.set(p.x,p.y,p.z);this.sparkDummy.scale.setScalar(p.life*p.frac*p.size);this.sparkDummy.rotation.set(p.spin,p.spin*.4,0);
      this.sparkDummy.updateMatrix();this.sparkBatch.setMatrixAt(active,this.sparkDummy.matrix);
      this.sparkBatch.setColorAt(active,this.sparkColor.setHex(p.color));active++;
    }
    this.particles.length=active;this.sparkBatch.count=active;
    if(active){this.sparkBatch.instanceMatrix.needsUpdate=true;this.sparkBatch.instanceColor.needsUpdate=true;}
    this.renderer.render(this.scene, this.camera);
    this.syncFloatingLabels(dt);
  }
  addFloatingLabel(ev){
    if(!ev?.text||!/^×|RESONANCE|機關共振/.test(ev.text))return;
    if(this.floatingLabels.length>=10)this.floatingLabels.shift().node.remove();
    const node=document.createElement("span");node.className="board-impact-label";
    node.textContent=ev.text;node.style.color=ev.color??"#ffe59a";
    node.setAttribute("aria-hidden","true");
    document.body.append(node);
    this.floatingLabels.push({...ev,node,age:0});
  }
  syncFloatingLabels(dt){
    if(!this.floatingLabels.length)return;
    const box=this.canvas.getBoundingClientRect();
    for(let i=this.floatingLabels.length-1;i>=0;i--){
      const fx=this.floatingLabels[i];fx.age+=dt;
      if(fx.age>=fx.life){fx.node.remove();this.floatingLabels.splice(i,1);continue;}
      const pos=new THREE.Vector3(fx.x,fx.y,fx.z);
      this.boardGroup.localToWorld(pos);pos.project(this.camera);
      fx.node.style.left=(box.left+(1+pos.x)*box.width*.5)+"px";
      fx.node.style.top=(box.top+(1-pos.y)*box.height*.5)+"px";
      fx.node.style.opacity=String(Math.min(1,(1-fx.age/fx.life)*3));
      fx.node.style.transform="translate(-50%, "+(-44-42*fx.age)+"px) scale("+(1+.27*Math.sin(Math.min(1,fx.age*5)*Math.PI))+")";
    }
  }
  lastPreviewKey = "";
  syncPlacementVisuals(sim) {
    const active = sim.screen === "placing" && sim.pendingDeviceKind !== null;
    const sandbox=sim.mode==="sandbox"&&sim.screen==="playing"&&sim.sandboxDraw!==false;
    this.placementGroup.visible = active||sandbox;
    for(const item of [this.previewGhostGroup,this.previewArrowGroup,this.coverageGroup])item.visible=active;
    if(sandbox){
      this.previewPortalExitMesh.visible=false;
      for(const tile of this.gridTileMeshes){const has=sim.isTileOccupied(tile.col,tile.row);tile.mat.color.setHex(has?0xf9bf82:0x64dcca);tile.mat.opacity=has?.40:.19;}
    }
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
        const oldArrowMats=new Set();
        for(const m of [...this.previewArrowGroup.children]){
          oldArrowMats.add(m.material);m.geometry.dispose();m.removeFromParent();
        }
        for(const mat of oldArrowMats)mat.dispose();
        const vis = this.createDeviceVisual(kind, prev.rotation);
        this.previewGhostGroup.add(vis);
        const dir = rotationToDir(prev.rotation);
        for(const obj of [...this.coverageGroup.children]){
          obj.geometry.dispose();obj.material.dispose();this.coverageGroup.remove(obj);
        }
        const aligned=resonancePartner(sim.devices,{...prev,kind,id:-1},tileToWorld,rotationToDir);
        const color=aligned?0xffd87c:0x87ffda;
        const mat=new THREE.MeshBasicMaterial({color,transparent:true,opacity:.31,side:THREE.DoubleSide,depthWrite:false});
        const radius=({bumper:1.06,paddle:1.30,frost:1.63,lava:1.05,ramp:.88,portal:.68,prism:.89,rail:.89})[kind]??.85;
        const visual=new THREE.Mesh(kind==="wind"?new THREE.PlaneGeometry(2.10,3.30):new THREE.RingGeometry(radius*.88,radius,40),mat);
        visual.rotation.x=-Math.PI/2;
        visual.rotation.z=Math.atan2(dir.x,dir.z);
        visual.position.set(kind==="wind"?dir.x*.70:0,.04,kind==="wind"?dir.z*.70:0);
        this.coverageGroup.add(visual);
        if (kind === "wind" || kind === "ramp" || kind === "rail") {
          const arrowMat = new THREE.MeshBasicMaterial({ color: 16773258 });
          for (let i = 1; i <= 5; i++) {
            const dot = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), arrowMat);
            const yArc = kind === "ramp" ? Math.sin(i / 5 * Math.PI) * 1.45 + 0.35 : 0.45;
            dot.position.set(dir.x * i * 0.65, yArc, dir.z * i * 0.65);
            this.previewArrowGroup.add(dot);
          }
          const head=new THREE.Mesh(new THREE.ConeGeometry(.24,.53,4),arrowMat);
          head.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(dir.x,0,dir.z));
          head.position.set(dir.x*3.59,.45,dir.z*3.59);
          this.previewArrowGroup.add(head);
        }
      }
      const pos = tileToWorld(prev.col, prev.row);
      const shot = sim.practice?.marble;
      const ghostX = kind === "paddle" && shot ? sim.getPaddleCenter({...prev, slidePhase:shot.slidePhase}).x : pos.x;
      this.previewGhostGroup.position.set(ghostX, 0.08 + Math.sin(sim.time * 5) * 0.05, pos.z);
      this.previewGhostGroup.scale.setScalar(1 + (shot?.pulse || 0) * 0.14);
      this.previewArrowGroup.position.set(pos.x, 0, pos.z);
      this.coverageGroup.position.set(pos.x, 0, pos.z);
      const validCoverage=sim.isValidPlacement(kind,prev.col,prev.row,prev.rotation);
      for(const item of this.coverageGroup.children)item.visible=validCoverage;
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
    this.chapterScenery.dispose();
    this.envMap?.dispose();
    this.sparkGeo?.dispose();this.sparkMat?.dispose();
    disposeCampaignHazards(this.boardGroup);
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
  portal: `<svg viewBox="0 0 64 64" class="dev-svg"><path d="M16 52 L16 22 Q16 12 32 12 Q48 12 48 22 L48 52" fill="none" stroke="#697d8a" stroke-width="8" stroke-linecap="round"/><ellipse cx="32" cy="34" rx="11" ry="15" fill="#7c4dff" stroke="#4ff5e6" stroke-width="3"/><circle cx="32" cy="34" r="5" fill="#d9c4ff"/></svg>`,
  frost: `<svg viewBox="0 0 64 64" class="dev-svg" aria-hidden="true"><ellipse cx="32" cy="53" rx="19" ry="5" fill="#536980"/><path d="M25 14V11a7 7 0 0 1 14 0v3" fill="none" stroke="#45617a" stroke-width="4"/><path d="M21 16h22l6 32H15z" fill="#80ecf3" stroke="#345f7f" stroke-width="3.5" stroke-linejoin="round"/><path d="M32 22v22m-9-17 18 12m0-12L23 39m6-14 3 3 3-3m-6 16 3-3 3 3" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M17 48h30" stroke="#567eaa" stroke-width="4" stroke-linecap="round"/></svg>`,
  prism: `<svg viewBox="0 0 64 64" class="dev-svg" aria-hidden="true"><ellipse cx="32" cy="53" rx="19" ry="5" fill="#594b6e"/><path d="M32 7 49 28 41 45 32 53 21 43 15 28z" fill="#df72d8" stroke="#714781" stroke-width="3.5" stroke-linejoin="round"/><path d="m32 7 7 21-7 25-9-25z" fill="#fbb8f6"/><path d="M16 28h32M24 16l8 10 8-11" stroke="#fff0f8" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M48 12v10m-5-5h10M12 37v8m-4-4h8" stroke="#ffdb7d" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  rail: `<svg viewBox="0 0 64 64" class="dev-svg" aria-hidden="true"><ellipse cx="32" cy="51" rx="23" ry="6" fill="#5c5c70"/><path d="M10 33h44v10c0 7-10 12-22 12S10 50 10 43z" fill="#ba7250" stroke="#693e4c" stroke-width="3"/><ellipse cx="32" cy="33" rx="22" ry="13" fill="#ffc36e" stroke="#8c4c5a" stroke-width="3"/><path d="M22 40v-7c0-5 4-7 9-7h9m-5-4 6 4-6 5" fill="none" stroke="#fff3c8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="21" cy="33" r="3" fill="#c06951"/><circle cx="43" cy="37" r="3" fill="#c06951"/></svg>`
};
const FALLBACK_DEVICE_SVG = `<svg viewBox="0 0 64 64" class="dev-svg" aria-hidden="true"><ellipse cx="32" cy="49" rx="19" ry="6" fill="#68899b"/><path d="M17 21 32 12 47 21V42L32 51 17 42z" fill="#f4bf80" stroke="#8c5860" stroke-width="3"/><path d="m17 21 15 9 15-9m-15 9v21" fill="none" stroke="#fff1bf" stroke-width="3"/></svg>`;
const deviceIcon = (kind) => Object.hasOwn(DEVICE_SVG, kind) ? DEVICE_SVG[kind] : FALLBACK_DEVICE_SVG;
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
  ammoDotSignature;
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
          <button id="btn-chapter-map" class="clay-btn icon-btn" type="button" title="Campaign">☰</button>
          <button id="btn-restart" class="clay-btn icon-btn warn-btn" type="button" title="Restart">\u27F3</button>
        </div>
      </div>

      <div id="stage-toast" class="stage-toast hidden"></div>

      <!-- Bottom Launcher Capacity & Compact Fire -->
      <div id="launcher-bar" class="launcher-bar hidden">
        <div id="ammo-pill" class="clay-pill ammo-pill">
          <div id="ammo-dots" class="ammo-dots"></div>
          <span id="ammo-count" class="ammo-count"></span>
          <span id="ammo-status" class="ammo-status" role="status"></span>
        </div>
        <button id="btn-fire" class="clay-btn primary-btn fire-btn" type="button"></button>
        <div class="marble-loadout"><button id="v2-marble-menu" type="button" class="clay-btn" aria-expanded="false"></button><div id="marble-palette" class="clay-pill marble-palette" role="group"></div><small id="marble-selection" class="marble-selection" role="status"></small></div>
        <button id="v2-ult" type="button" class="clay-btn" aria-label="Siege Burst"></button>
        <button id="v2-p2" type="button" class="clay-btn hidden">● P2</button>
        <details id="v2-aim"><summary>◎</summary><div><label id="v2-aim-power" for="v2-power"></label><input id="v2-power" type="range" min=".30" max="1" step=".01" value=".78"><button id="v2-left" type="button" class="clay-btn" aria-label="←">‹</button><button id="v2-right" type="button" class="clay-btn" aria-label="→">›</button><button id="v2-input" type="button" class="clay-btn"></button><aside id="v2-aim-cue-controls" class="hidden"><button id="v2-aim-cues" type="button" class="clay-btn" aria-pressed="false"></button><small id="v2-aim-cue-legend" class="hidden"></small></aside></div></details>
        <button id="btn-fast-forward" class="clay-btn speed-btn" type="button" aria-pressed="false">2×</button>
        <div id="aim-cue" class="aim-cue"></div>
      </div>

      <div id="v2-boss" class="hidden"><b id="v2-boss-name"></b><meter id="v2-boss-hp" min="0" max="1"></meter><span id="v2-boss-phase"></span></div>
      <aside id="v2-build" class="hidden"><select id="v2-device" aria-label="Device"></select><button id="v2-rotate" class="clay-btn" type="button" aria-label="Rotate">↻</button><button id="v2-draw" class="clay-btn" type="button"></button><button id="v2-save-board" class="clay-btn" type="button">↓</button><button id="v2-load-board" class="clay-btn" type="button">↑</button></aside>
      <!-- Title Overlay (transparent over live 3D board) -->
      <div id="title-overlay" class="overlay title-overlay">
        <div class="title-plaque">
          <div class="title-badge" id="title-sub">\u9727\u8C37\u524D\u54E8</div>
          <h1 class="title-main" id="title-main">\u5F48\u73E0\u5B88\u57CE</h1>
          <div class="campaign-select-wrap">
            <label for="chapter-select" id="campaign-label" class="campaign-label"></label>
            <select id="chapter-select" class="campaign-select clay-btn"></select>
            <p id="campaign-guide" class="campaign-guide"></p>
          </div>
          <div class="v2-modes"><label for="v2-mode" id="v2-mode-label"></label><select id="v2-mode" class="campaign-select clay-btn"></select><button id="v2-resume" type="button" class="clay-btn hidden"></button></div>
          <p id="v2-mode-help"></p>
          <details id="v2-collection" class="enemy-book"><summary id="v2-collection-label"></summary><div id="v2-progress"></div><label id="v2-skin-label" for="v2-skin"></label><select id="v2-skin"></select></details>
          <details id="enemy-book" class="enemy-book">
            <summary id="enemy-book-summary"></summary>
            <label for="enemy-book-filter" class="enemy-book-label" id="enemy-book-label"></label>
            <input id="enemy-book-filter" type="search" class="enemy-book-filter" autocomplete="off">
            <ul id="enemy-book-list" class="enemy-book-list"></ul>
          </details>
          <div class="title-actions">
            <button id="btn-start" class="clay-btn primary-btn big-btn" type="button">\u958B\u59CB\u5B88\u57CE</button>
            <a id="btn-duel" class="clay-btn duel-entry" href="./duel.html?lang=zh&amp;v=2.2">⚔ 五心對打</a>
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
          <button id="v2-skip" type="button" class="clay-btn secondary-btn"></button>
          <button id="btn-draft-reroll" class="clay-btn secondary-btn reroll-btn" type="button"></button>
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
          <button id="btn-test-placement" class="clay-btn accent-btn" type="button"></button>
          <button id="btn-confirm" class="clay-btn primary-btn" type="button"></button>
        </div>
      </div>

      <!-- Victory / Defeat Overlay -->
      <div id="end-overlay" class="overlay end-overlay hidden">
        <div class="end-plaque">
          <h2 id="end-title"></h2>
          <p id="end-sub"></p>
          <div id="end-stats" class="end-stats"></div>
          <div class="end-actions">
            <button id="btn-next-chapter" class="clay-btn primary-btn big-btn hidden" type="button"></button>
            <button id="btn-play-again" class="clay-btn secondary-btn" type="button"></button>
            <button id="btn-end-map" class="clay-btn secondary-btn" type="button"></button>
          </div>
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
    this.speedBtn = this.q("#btn-fast-forward");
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
    this.duelLink = this.q("#btn-duel");
    this.draftOverlay = this.q("#draft-overlay");
    this.draftTitleEl = this.q("#draft-title");
    this.draftSubEl = this.q("#draft-sub");
    this.draftCardsEl = this.q("#draft-cards");
    this.rerollBtn = this.q("#btn-draft-reroll");
    this.placingBar = this.q("#placing-bar");
    this.placingIconEl = this.q("#placing-icon");
    this.placingNameEl = this.q("#placing-name");
    this.placingHintEl = this.q("#placing-hint");
    this.rotateBtn = this.q("#btn-rotate");
    this.confirmBtn = this.q("#btn-confirm");
    this.testPlacementBtn = this.q("#btn-test-placement");
    this.backBtn = this.q("#btn-back");
    this.endOverlay = this.q("#end-overlay");
    this.endTitleEl = this.q("#end-title");
    this.endSubEl = this.q("#end-sub");
    this.endStatsEl = this.q("#end-stats");
    this.playAgainBtn = this.q("#btn-play-again");
    this.bindEvents();
    const el=id=>this.q("#"+id);
    el("v2-mode").addEventListener("change",ev=>this.handlers.onMode(ev.target.value));
    el("v2-resume").addEventListener("click",()=>this.handlers.onResumeV2());
    el("v2-skin").addEventListener("change",ev=>this.handlers.onSkin(ev.target.value));
    el("v2-ult").addEventListener("click",()=>this.handlers.onBurst());
    el("v2-skip").addEventListener("click",()=>this.handlers.onSkip());
    el("v2-p2").addEventListener("click",()=>this.handlers.onFire2());
    el("v2-left").addEventListener("click",()=>this.handlers.onNudge(-1));
    el("v2-right").addEventListener("click",()=>this.handlers.onNudge(1));
    el("v2-power").addEventListener("input",ev=>this.handlers.onPower(Number(ev.target.value)));
    el("v2-input").addEventListener("click",()=>this.handlers.onInputSwitch());
    el("v2-aim-cues").addEventListener("click",()=>this.handlers.onAimCueSwitch());
    el("v2-device").addEventListener("change",ev=>this.handlers.onSandboxKind(ev.target.value));
    el("v2-rotate").addEventListener("click",()=>this.handlers.onSandboxRotate());
    el("v2-draw").addEventListener("click",()=>this.handlers.onSandboxToggle());
    el("v2-save-board").addEventListener("click",()=>this.handlers.onSandboxSave());
    el("v2-load-board").addEventListener("click",()=>this.handlers.onSandboxLoad());
    el("v2-marble-menu").addEventListener("click",()=>{
      const m=el("v2-marble-menu");const open=m.getAttribute("aria-expanded")!=="true";
      m.setAttribute("aria-expanded",String(open));this.elementPalette.classList.toggle("v2-open",open);
    });
  }
  q(sel) {
    const el = this.root.querySelector(sel);
    if (!el) throw new Error(`Missing UI element ${sel}`);
    return el;
  }
  bindEvents() {
    this.chapterSelect = this.q("#chapter-select");
    this.chapterLabel = this.q("#campaign-label");
    this.chapterGuide = this.q("#campaign-guide");
    this.enemyBook = this.q("#enemy-book");
    this.enemyBookSummary = this.q("#enemy-book-summary");
    this.enemyBookFilter = this.q("#enemy-book-filter");
    this.enemyBookLabel = this.q("#enemy-book-label");
    this.enemyBookList = this.q("#enemy-book-list");
    this.enemyBookFilter.addEventListener("input", () => this.syncEnemyBook(this.enemyBookLang||"zh"));
    this.enemyBook.addEventListener("toggle", () => this.syncEnemyBook(this.enemyBookLang||"zh"));
    this.mapBtn = this.q("#btn-chapter-map");
    this.nextChapterBtn = this.q("#btn-next-chapter");
    this.endMapBtn = this.q("#btn-end-map");
    this.chapterSelect.addEventListener("change", () => this.handlers.onSelectChapter(Number(this.chapterSelect.value)));
    this.mapBtn.addEventListener("click", () => this.handlers.onCampaign());
    this.endMapBtn.addEventListener("click", () => this.handlers.onCampaign());
    this.nextChapterBtn.addEventListener("click", () => this.handlers.onNextChapter());
    this.startBtn.addEventListener("click", () => this.handlers.onStart());
    this.titleLangBtn.addEventListener("click", () => this.handlers.onToggleLang());
    this.muteBtn.addEventListener("click", () => this.handlers.onToggleMute());
    this.langBtn.addEventListener("click", () => this.handlers.onToggleLang());
    this.relaunchBtn.addEventListener("click", () => this.handlers.onRelaunch());
    this.restartBtn.addEventListener("click", () => this.handlers.onRestart());
    this.fireBtn.addEventListener("click", () => this.handlers.onFire());
    this.elementPalette=this.q("#marble-palette");
    this.elementSelection=this.q("#marble-selection");
    const menu=this.q("#v2-marble-menu");
    menu.setAttribute("aria-controls","marble-palette");
    const closePalette=()=>{
      menu.setAttribute("aria-expanded","false");
      this.elementPalette.classList.remove("v2-open");
    };
    document.addEventListener("pointerdown",event=>{
      if(!event.target.closest(".marble-loadout"))closePalette();
    });
    this.describeMarble=(key)=>{
      const button=this.elementPalette.querySelector('[data-element="'+key+'"]');
      this.elementSelection.textContent=button.dataset.description;
      this.elementSelection.style.color=button.style.getPropertyValue("--element-color");
    };
    this.chooseMarble=key=>{
      this.handlers.onElement(key);
      this.describeMarble(key);
    };
    for(const [key,meta] of Object.entries(MARBLE_ELEMENTS)){
      const button=document.createElement("button");button.type="button";
      button.className="marble-choice";button.dataset.element=key;
      button.style.setProperty("--element-color","#"+meta.color.toString(16).padStart(6,"0"));
      button.innerHTML=hudIcon(key)+'<kbd>'+marbleKeys[key]+'</kbd><span class="stock"></span>';
      button.setAttribute("aria-keyshortcuts",marbleKeys[key]);
      button.addEventListener("pointerenter",e=>{
        if(e.pointerType==="mouse")this.describeMarble(key);
      });
      button.addEventListener("focus",()=>this.describeMarble(key));
      button.addEventListener("click",event=>{
        this.chooseMarble(key);
        // Pointer users can immediately press Space to fire.
        if(event.detail)button.blur();
      });
      this.elementPalette.append(button);
    }
    const showLoaded=()=>this.describeMarble(this.elementPalette.querySelector('[aria-pressed="true"]').dataset.element);
    this.elementPalette.addEventListener("pointerleave",e=>{
      if(e.pointerType==="mouse")showLoaded();
    });
    menu.addEventListener("click",showLoaded);
    this.rerollBtn.addEventListener("click", () => this.handlers.onRerollDraft());
    let speedPointer = null;
    let speedFocusKey = null;
    const finishSpeedPointer = (event) => {
      if (speedPointer !== event.pointerId) return;
      speedPointer = null;
      this.handlers.onSpeedInput("pointer", false);
    };
    this.speedBtn.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || speedPointer !== null) return;
      event.preventDefault();
      speedPointer = event.pointerId;
      this.speedBtn.setPointerCapture(event.pointerId);
      this.handlers.onSpeedInput("pointer", true);
    });
    for (const type of ["pointerup","pointercancel","lostpointercapture"]) {
      this.speedBtn.addEventListener(type, finishSpeedPointer);
    }
    this.speedBtn.addEventListener("keydown", (event) => {
      if (event.code !== "Space" && event.code !== "Enter") return;
      event.preventDefault();
      event.stopPropagation();
      if (!event.repeat) {
        speedFocusKey = event.code;
        this.handlers.onSpeedInput("focus-key", true);
      }
    });
    this.speedBtn.addEventListener("keyup", (event) => {
      if (event.code !== speedFocusKey) return;
      event.preventDefault();
      speedFocusKey = null;
      this.handlers.onSpeedInput("focus-key", false);
    });
    this.speedBtn.addEventListener("blur", () => {
      speedFocusKey = null;
      this.handlers.onSpeedInput("focus-key", false);
    });
    this.rotateBtn.addEventListener("click", () => this.handlers.onRotate());
    this.confirmBtn.addEventListener("click", () => this.handlers.onConfirmPlace());
    this.testPlacementBtn.addEventListener("click", () => this.handlers.onTestPlacement());
    this.backBtn.addEventListener("click", () => this.handlers.onCancelPlace());
    this.playAgainBtn.addEventListener("click", () => this.handlers.onRestart());
  }
  lastDraftSig = "";
  syncEnemyBook(lang) {
    this.enemyBookLang = lang;
    const zh=lang==="zh";
    const count=Object.keys(ENEMY_BOOK).length;
    this.enemyBookSummary.textContent=zh?"敵人圖鑑 · "+count:"Enemy Field Guide · "+count;
    this.enemyBookLabel.textContent=zh?"搜尋敵人或技能":"Search enemies or skills";
    this.enemyBookFilter.placeholder=zh?"搜尋敵人…":"Search enemies…";
    if(!this.enemyBook.open)return;
    const value=this.enemyBookFilter.value.trim().toLocaleLowerCase();
    const key=lang+"|"+value;
    if(this.enemyBookSig===key)return;
    this.enemyBookSig=key;
    const nodes=[];
    for(const entry of Object.values(ENEMY_BOOK)){
      if(value&&!([entry.nameZh,entry.nameEn,entry.cueZh,entry.cueEn,entry.ability].filter(Boolean).join(" ").toLocaleLowerCase().includes(value)))continue;
      const li=document.createElement("li"), name=document.createElement("strong"), cue=document.createElement("span");
      name.textContent=zh?entry.nameZh:entry.nameEn;
      cue.textContent=zh?entry.cueZh:entry.cueEn;
      li.append(name,cue);nodes.push(li);
    }
    if(!nodes.length){
      const li=document.createElement("li");li.textContent=zh?"搵唔到配對嘅敵人。":"No matching enemies.";nodes.push(li);
    }
    this.enemyBookList.replaceChildren(...nodes);
  }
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
    const zh = lang === "zh";
    const el=id=>this.q("#"+id), l=zh?0:1;
    const totalStages = sim.waveLimit;
    const mode=this.handlers.getMode(),option=el("v2-mode");
    if(scr==="title"){
      const locked=mode==="daily"||mode==="rush";
      this.chapterSelect.disabled=locked;
      el("v2-mode-label").textContent=zh?"玩法":"Mode";
      if(this.v2Locale!==lang){
        this.v2Locale=lang;
        option.replaceChildren(...Object.entries(MODES).map(([k,n])=>new Option(n[l],k)));
        el("v2-device").replaceChildren(...Object.entries(DEVICE_CATALOG).map(([k,n])=>new Option(zh?n.nameZh:n.nameEn,k)),new Option(zh?"假人":"Dummy","dummy"),new Option(zh?"移除":"Erase","erase"));
      }
      option.value=mode;
      const d=dailySpec(),n=CHAPTERS[d.chapter];
      const detail={
        campaign:["20 大關・三星挑戰","20 worlds · Earn three stars"],
        daily:[d.day+" UTC · "+n.nameZh+" · "+PATHS[d.path].label[0],d.day+" UTC · "+n.nameEn+" · "+PATHS[d.path].label[1]],
        endless:["波次無上限；機關上限 12","Unlimited waves · 12-device limit"],
        rush:["八位首領 · 一條命線","Eight bosses · One defense run"],
        coop:["P1：Q/E + 空格 · P2：←/→ + Enter","P1: Q/E + Space · P2: ←/→ + Enter"],
        sandbox:["擺機關、放假人、任試彈道","Place devices and dummies · unlimited shots"]
      }[mode];
      el("v2-mode-help").textContent=detail[l];
      const check=sim.profile.checkpoint,available=check&&(!check.day||check.day===d.day)&&Object.hasOwn(MODES,check.mode);
      el("v2-resume").classList.toggle("hidden",!available);
      el("v2-resume").textContent=available?(zh?"繼續 · ":"Resume · ")+MODES[check.mode][l]+" "+(check.wave+1):"";
      const stars=Object.values(sim.profile.stars).reduce((a,b)=>a+b,0);
      el("v2-collection-label").textContent=(zh?"藏品":"Collection")+" · ★ "+stars+"/60 · "+sim.profile.unlocks.size+"/"+ACHIEVEMENTS.length;
      const p=sim.profile;
      const stamp=[lang,stars,p.skin,p.seen.size,[...p.unlocks].join(),JSON.stringify(p.records)].join("/");
      if(this.collectionStamp!==stamp){
        this.collectionStamp=stamp;
        el("v2-progress").replaceChildren();
        const seen=document.createElement("p");seen.textContent=(zh?"已遇敵人 ":"Enemy sightings ")+p.seen.size+" · "+(zh?"無盡紀錄 ":"Endless best ")+(p.records.endless||0);
        el("v2-progress").append(seen);
        const record=document.createElement("p"),daily=p.records["daily:"+d.day];
        record.textContent=(zh?"首領最高分 ":"Boss Rush best ")+(p.records.rush||0)+(daily?" · "+(zh?"今日 ":"Today ")+daily:"");
        el("v2-progress").append(record);
        for(const [key,zhText,enText] of ACHIEVEMENTS){
          const b=document.createElement("span");b.className="v2-ach";b.dataset.won=String(p.unlocks.has(key));b.textContent=(p.unlocks.has(key)?"✓ ":"◇ ")+(zh?zhText:enText);el("v2-progress").append(b);
        }
        el("v2-skin-label").textContent=zh?"城堡＋彈珠":"Keep + marble";
        el("v2-skin").replaceChildren(...SKINS.map(k=>{
          const o=new Option(k.name[l]+(k.need>stars?" · ★"+k.need:""),k.id);o.disabled=k.need>stars;return o;
        }));
        el("v2-skin").value=p.skin;
      }
    }
    const playing=scr==="playing",coop=playing&&sim.mode==="coop";
    el("v2-p2").classList.toggle("hidden",!coop);el("v2-p2").disabled=sim.player2Cooldown>0||sim.availableMarbles<1||sim.paused;
    el("v2-ult").disabled=sim.charge<100||!playing||sim.paused;
    el("v2-ult").textContent="✷ "+Math.floor(sim.charge)+"%";
    el("v2-ult").setAttribute("aria-label",zh?"守城爆發":"Siege Burst");

    el("v2-aim").querySelector("summary").setAttribute("aria-label",zh?"微調瞄準":"Aim adjustments");
    el("v2-aim-power").textContent=zh?"力度":"Power";
    el("v2-input").textContent=this.handlers.getTap()?(zh?"點選瞄準":"Tap to aim"):(zh?"拖放發射":"Drag to shoot");
    const campaignCues=playing&&sim.mode==="campaign"&&!sim.duelMode;
    const cuesOn=campaignCues&&this.handlers.getAimCues();
    el("v2-aim-cue-controls").classList.toggle("hidden",!campaignCues);
    el("v2-aim-cues").textContent=zh?"彈道提示":"Aim cues";
    el("v2-aim-cues").setAttribute("aria-pressed",String(cuesOn));
    el("v2-aim-cue-legend").textContent=zh?"◇ 機關　× 熔岩":"◇ Device · × Lava";
    el("v2-aim-cue-legend").title=zh?"彈道只係估算，唔計敵人。":"Estimate only; does not include enemies.";
    el("v2-aim-cue-legend").classList.toggle("hidden",!cuesOn);
    el("v2-build").classList.toggle("hidden",!playing||sim.mode!=="sandbox");
    el("v2-draw").textContent=this.handlers.getDraw()?(zh?"擺放中":"Build"):(zh?"試射中":"Test");
    el("v2-skip").textContent=zh?"跳過":"Skip";
    el("v2-save-board").setAttribute("aria-label",zh?"儲存棋盤":"Save board");
    el("v2-save-board").title=el("v2-save-board").getAttribute("aria-label");
    el("v2-load-board").setAttribute("aria-label",zh?"載入棋盤":"Load board");
    el("v2-load-board").title=el("v2-load-board").getAttribute("aria-label");
    const boss=playing&&sim.enemies.find(e=>e.alive&&e.bossStyle);
    el("v2-boss").classList.toggle("hidden",!boss);
    if(boss){el("v2-boss-name").textContent=boss.bossStyle.names[l];el("v2-boss-hp").value=Math.max(0,boss.hp/boss.maxHp);el("v2-boss-phase").textContent=boss.bossPhase+"/"+boss.bossStyle.phases;}

    const waves=CHAPTERS.reduce((sum,c)=>sum+c.stages.length,0);
    this.titleSubEl.textContent = zh ? `${CHAPTERS.length} 大關・${waves} 波` : `${CHAPTERS.length} worlds · ${waves} waves`;
    if(scr === "title") {
      this.syncEnemyBook(lang);
      const sig = lang + JSON.stringify(sim.profile.stars) + "_" + [...sim.completedChapters].sort((a,b)=>a-b).join(",");
      if(this.chapterSig !== sig) {
        this.chapterSig = sig;
        this.chapterSelect.replaceChildren(...CHAPTERS.map((chapter, i) => {
          const option = document.createElement("option");
          option.value = String(i);
          option.textContent = String(i+1).padStart(2,"0") + " · " + (zh ? chapter.nameZh : chapter.nameEn) + (sim.profile.stars[i]||sim.completedChapters.has(i) ? "  "+"★".repeat(sim.profile.stars[i]||1) : "");
          return option;
        }));
      }
      this.chapterSelect.value = String(sim.chapterIndex);
      this.chapterLabel.textContent = zh ? "選擇關卡" : "Choose level";
      const c=mode==="daily"?CHAPTERS[dailySpec().chapter]:sim.chapter;
      this.chapterGuide.textContent = (zh ? `難度 ${c.difficulty}/${CHAPTERS.length} · ${c.patternZh} · ${c.cueZh}` : `Difficulty ${c.difficulty}/${CHAPTERS.length} · ${c.patternEn} · ${c.cueEn}`);
    }
    this.startBtn.textContent = mode==="campaign"?t.play:(zh?"開始":"Play")+" "+MODES[mode][l];
    const duelLabel = zh ? "⚔ 五心對打" : "⚔ Five-Heart Duel";
    if(this.duelLink.textContent!==duelLabel)this.duelLink.textContent=duelLabel;
    const duelHref="./duel.html?lang="+lang+"&v=2.2";
    if(this.duelLink.getAttribute("href")!==duelHref)this.duelLink.setAttribute("href",duelHref);
    this.mapBtn.title = zh ? "選擇關卡" : "Choose level";
    this.mapBtn.setAttribute("aria-label",this.mapBtn.title);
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
    this.stageLabelEl.textContent = (sim.playedWorld+1)+" · "+(sim.stageIndex+1)+"/"+(Number.isFinite(totalStages)?totalStages:"∞");
    this.stageLabelEl.title = sim.chapter[zh ? "nameZh" : "nameEn"];
    let dotsHtml = "";
    for (let i = 0; i < (Number.isFinite(totalStages)?totalStages:0); i++) {
      const cls = i < sim.stageIndex ? "done" : i === sim.stageIndex ? "now" : "todo";
      dotsHtml += `<span class="sdot ${cls}"></span>`;
    }
    this.stageDotsEl.innerHTML = dotsHtml;
    const alive = sim.enemies.reduce((acc, e) => acc + (e.alive ? 1 : 0), 0);
    const incoming = scr === "playing" ? sim.pendingEnemies : 0;
    this.enemyCountEl.textContent = `⚔ ${alive}` + (incoming ? ` · +${incoming}` : "");
    this.enemyCountEl.setAttribute("aria-label", zh ? `敵人 ${alive}，未入場 ${incoming}` : `${alive} enemies on board, ${incoming} incoming`);
    const maxM = sim.maxMarbles;
    const availM = sim.availableMarbles;
    const cooling = sim.launchCooldown > 0 && availM > 0;
    // The slot remains in the layout, and an unchanged cue is not re-announced.
    const dotSignature = `${maxM}:${availM}:${cooling}`;
    if (this.ammoDotSignature !== dotSignature) {
      this.ammoDotSignature = dotSignature;
      let ammoHtml = "";
      for (let i = 0; i < maxM; i++) {
        const cls = i >= availM ? "empty" : (i === availM - 1 && cooling ? "cooling" : "ready");
        ammoHtml += `<span class="mdot ${cls}"></span>`;
      }
      this.ammoDotsEl.innerHTML = ammoHtml;
      this.ammoCountEl.textContent = `${availM}/${maxM}`;
      this.ammoPillEl.classList.toggle("cue-full", availM === 0);
      this.ammoPillEl.classList.toggle("cue-cooldown", cooling);
    }
    const cue = sim.autoRecallTimer > 0 ? "recall" : availM === 0 ? "full" : cooling ? "cooldown" : "ready";
    if (this.ammoStatusEl.dataset.cue !== cue) this.ammoStatusEl.dataset.cue = cue;
    const cueLabel = t[cue + "Cue"];
    if (this.ammoStatusEl.textContent !== cueLabel) this.ammoStatusEl.textContent = cueLabel;
    const fireLabel = `● ${t.fireBtn}`;
    if (this.fireBtn.textContent !== fireLabel) this.fireBtn.textContent = fireLabel;
    const cannotFire = !sim.canLaunch();
    if (this.fireBtn.disabled !== cannotFire) this.fireBtn.disabled = cannotFire;
    this.elementPalette.setAttribute("aria-label",zh?"彈珠元素":"Marble element");
    const paletteSig=[lang,sim.mode,sim.loadedElement,...Object.values(sim.elementStock)].join("|");
    if(this.paletteSig!==paletteSig){
      this.paletteSig=paletteSig;
      const active=MARBLE_ELEMENTS[sim.loadedElement];
      const menu=this.q("#v2-marble-menu");
      menu.innerHTML=hudIcon(sim.loadedElement)+(zh?"彈珠":"Marble");
      menu.setAttribute("aria-label",(zh?"揀彈珠，已選":"Marbles, selected ")+(zh?active.zh:active.en));
      for(const button of this.elementPalette.children){
        const key=button.dataset.element,c=MARBLE_ELEMENTS[key],title=zh?c.zh:c.en,tip=zh?c.tipZh:c.tipEn;
        const count=key==="plain"||sim.mode==="sandbox"?"∞":String(sim.elementStock[key]??0);
        button.querySelector(".stock").textContent=count;
        button.dataset.description=title+" · "+tip+(count==="0"?(zh?" · 已用完":" · Empty"):"");
        button.setAttribute("aria-label",button.dataset.description+" · "+count+" · "+marbleKeys[key]);
        button.setAttribute("aria-pressed",String(key===sim.loadedElement));
        // Empty slots still explain their effect on touch and keyboard focus.
        button.setAttribute("aria-disabled",String(count==="0"));
      }
      this.describeMarble(sim.loadedElement);
    }
    const fastLabel = zh ? "按住 2× 快轉（X）" : "Hold for 2× speed (X)";
    this.speedBtn.title = fastLabel;
    this.speedBtn.setAttribute("aria-label", fastLabel);
    this.speedBtn.setAttribute("aria-pressed", String(sim.playbackRate === 2));
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    this.aimCueEl.textContent = this.handlers.getTap()?(zh?"點棋盤瞄準 · 撳掣發射":"Tap board to aim · Fire to launch"):isCoarse?t.aimCueMobile:t.aimCue;
    this.aimCueEl.classList.toggle("dim", availM === 0);
    if (scr === "playing" && sim.stageBannerTimer > 0 && !boss) {
      const st = sim.activeStage;
      this.stageToastEl.classList.remove("hidden");
      const hazards=campaignHazards(sim.chapterIndex,sim.stageIndex),moving=hazards.some(h=>h.kind==="baffle"),swirl=hazards.some(h=>h.kind==="vortex");
      const boardName=zh?st.nameZh:st.nameEn;
      const notice=hazards.length?(zh?[moving&&"琥珀滑欄",swirl&&"藍色渦流"]:[moving&&"Amber sweep rail",swirl&&"Blue vortex"]).filter(Boolean).join(" / "):(zh?st.cueZh:st.cueEn);
      const worldText=sim.world?.[zh?"zh":"en"]||notice;
      this.stageToastEl.textContent=window.matchMedia("(max-width:600px)").matches
        ? boardName+" · "+worldText.split(" · ")[0]
        : boardName+" · "+worldText+(hazards.length?" · "+notice:"");
    } else {
      this.stageToastEl.classList.add("hidden");
    }
    if (scr === "draft") {
      this.draftTitleEl.textContent = t.draftTitle;
      this.draftSubEl.textContent = t.draftSub;
      const reroll = sim.draftRerolls > 0;
      this.rerollBtn.textContent = reroll ? (zh ? "↻ 免費重抽 · 1" : "↻ Free reroll · 1") : (zh ? "重抽已用" : "Reroll used");
      this.rerollBtn.disabled = !reroll;
      const sig = `${lang}_${sim.draftChoices.join(",")}`;
      if (sig !== this.lastDraftSig) {
        this.lastDraftSig = sig;
        this.draftCardsEl.innerHTML = "";
        sim.draftChoices.forEach((kind, idx) => {
          const meta = Object.hasOwn(DEVICE_CATALOG, kind) ? DEVICE_CATALOG[kind] : null;
          if (!meta) return;
          const card = document.createElement("button");
          card.type = "button";
          card.className = "device-card";
          const reward=sim.rewardCard(idx), path=PATHS[reward.path], rarity=RARITIES[reward.rarity];
          card.style.setProperty("--accent", meta.accentHex);
          card.style.setProperty("--rare",rarity[2]);
          card.innerHTML = `
            <div class="card-icon">${deviceIcon(kind)}</div>
            <div class="card-name">${lang === "zh" ? meta.nameZh : meta.nameEn}</div>
            <div class="card-tag">${kind==="lava"?(zh?"燒走珠 · 不扣心":"Melts shot · No heart loss"):(zh?meta.tagZh:meta.tagEn)}</div>
            <div class="v2-card-rank">${path.icon} ${path.label[l]} Lv.${reward.next} · ${rarity[l]} ${reward.tier>1?"↑"+reward.tier:""}</div>
            <div class="v2-card-tip">${path.bonus[l]}</div>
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
      this.placingIconEl.innerHTML = deviceIcon(sim.pendingDeviceKind);
      this.placingNameEl.textContent = lang === "zh" ? meta.nameZh : meta.nameEn;
      const prev = sim.previewTile;
      const valid = prev ? sim.isValidPlacement(sim.pendingDeviceKind, prev.col, prev.row, prev.rotation) : false;
      const shot = sim.practice;
      const msg = shot?.running ? (zh ? "試射唔扣彈珠" : "Practice uses no marbles") :
        shot && shot.contact < 0 ? (zh ? "未掂到機關，試吓移位" : "Missed. Try another tile.") :
        shot ? (zh ? "可旋轉或確認" : "Adjust or confirm") :
        sim.pendingDeviceKind==="lava"?(zh?"建議放邊線 · 食珠後冷卻":"Side lane advised · Cools after a melt") : sim.pendingDeviceKind === "frost" ? (zh ? meta.tagZh : meta.tagEn) : t.placeHint;
      const linked=valid&&resonancePartner(sim.devices,{...prev,kind:sim.pendingDeviceKind,id:-1},tileToWorld,rotationToDir);
      this.placingHintEl.textContent = valid ? linked&&!shot?(zh?"機關共振已對準":"Resonance linked"):msg : t.invalidTile;
      this.testPlacementBtn.classList.toggle("hidden", !sim.canPracticePlacement());
      this.testPlacementBtn.disabled = !!shot?.running;
      this.testPlacementBtn.textContent = shot ? (zh ? "再試" : "Retry") : (zh ? "試射" : "Test Shot");
      this.placingHintEl.classList.toggle("bad", !valid);
      this.rotateBtn.classList.toggle("hidden", !meta.directional);
      this.rotateBtn.textContent = `\u21BB ${t.rotate}`;
      this.confirmBtn.textContent = `\u2713 ${t.confirm}`;
      this.confirmBtn.disabled = !valid;
      this.backBtn.textContent = `\u21A9 ${t.back}`;
    }
    if (scr === "victory" || scr === "gameover") {
      const won = scr === "victory";
      this.endTitleEl.textContent = won ? (zh ? sim.chapter.nameZh+"守住咗！" : sim.chapter.nameEn+" Defended!") : t.defeatTitle;
      this.endSubEl.textContent = won ? (zh ? "成功守住全部 "+totalStages+" 波" : "All "+totalStages+" waves cleared") : t.defeatSub;
      this.nextChapterBtn.textContent = zh ? "下一關 →" : "Next Level →";
      this.nextChapterBtn.classList.toggle("hidden", !won || sim.mode!=="campaign" || sim.chapterIndex >= CHAPTERS.length-1);
      this.endMapBtn.textContent = zh ? "選擇關卡" : "Level Select";
      this.endStatsEl.textContent = `${t.stageLabel} ${sim.stageIndex + 1}/${totalStages} \xB7 \u2665 ${sim.lives}/${sim.maxLives} \xB7 \u2605 ${sim.score}`;
      if(won&&sim.mode==="campaign")this.endStatsEl.textContent+=" · "+"★".repeat(starsFor(sim.lives,sim.maxLives));
      if(sim.mode!=="campaign"){this.endTitleEl.textContent=MODES[sim.mode][l]+" · "+(won?(zh?"守住咗":"Cleared"):(zh?"結算":"Results"));this.endSubEl.textContent=(zh?"最佳連擊 ×":"Best chain ×")+sim.bestCombo;}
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
  let chosenMode="campaign",aim2=0,sandboxKind="bumper",sandboxRotation=0,sandboxDraw=true;
  let tapAim=window.matchMedia("(pointer: coarse)").matches;
  void loadSetting("v2-input").then(v=>{if(v!==null){tapAim=v==="tap";hudDirty=true;}});
  let showAimCues = false, aimCueTouched = false;
  void loadSetting("campaign_aim_cues").then(v=>{
    if(!aimCueTouched){showAimCues=v==="1";hudDirty=true;}
  });
  const speedInputs = new Set();
  const clearSpeedInputs = () => {
    speedInputs.clear();
    sim.setFastForward(false);
  };
  const sim = new PinballSim({
    onSpark: (ev) => renderer.spawnSparks(ev),
    onSound: (name, vol) => audio.play(name, vol),
    onTone: count=>audio.tone(count),
    onProfile:()=>saveSetting("profile-v2",saveProfile(sim.profile)),
    onFloatingCue: (ev) => renderer.addFloatingLabel(ev),
    onScreenChange: (screen) => {
      if (screen !== "playing") speedInputs.clear();
      hudDirty = true;
    },
    onHudDirty: () => {
      hudDirty = true;
    },
    onChapterCleared: () => saveSetting("campaign-v1",JSON.stringify({done:[...sim.completedChapters],best:sim.chapterBest}))
  });
  void loadSetting("profile-v2").then(raw=>{if(raw&&sim.screen==="title"){const v=readProfile(raw);for(const [i,n] of Object.entries(sim.profile.stars))v.stars[i]=Math.max(v.stars[i]||0,n);sim.profile=v;hudDirty=true;}});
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
  void loadSetting("campaign-v1").then(raw => {
    if (!raw) return;
    try {
      const p=JSON.parse(raw);
      for(const i of Array.isArray(p.done)?p.done:[]) if(Number.isInteger(i)&&CHAPTERS[i]){sim.completedChapters.add(i);sim.profile.stars[i]??=1;}
      for (const [i,score] of Object.entries(p.best||{})) if(CHAPTERS[i]&&Number.isFinite(score)) sim.chapterBest[i]=Math.max(sim.chapterBest[i]||0,score);
      hudDirty=true;
    } catch { /* tolerate old or malformed storage */ }
  });
  sim.loadStage(0);
  let aimPointerId = null, aimPointer2=null;
  let aimDirX = 0;
  let aimDirZ = -1;
  let aimPower = 0.78;
  let keyAimAngle = 0;
  const applyAngle=a=>{keyAimAngle=Math.max(-1.22,Math.min(1.22,a));aimDirX=Math.sin(keyAimAngle);aimDirZ=-Math.cos(keyAimAngle);};
  const startV2=()=>{aim2=0;sim.startMode(chosenMode,sim.chapterIndex);};
  const ui = new UiController(uiRoot, {
    getMode:()=>chosenMode, getTap:()=>tapAim,getDraw:()=>sandboxDraw,getAimCues:()=>showAimCues,
    onAimCueSwitch:()=>{
      if(sim.screen!=="playing"||sim.mode!=="campaign"||sim.duelMode)return;
      aimCueTouched=true;showAimCues=!showAimCues;
      saveSetting("campaign_aim_cues",showAimCues?"1":"0");hudDirty=true;
    },
    onMode:k=>{if(Object.hasOwn(MODES,k)){chosenMode=k;hudDirty=true;}},
    onResumeV2:()=>{audio.unlock();if(sim.restoreCheckpoint(sim.profile.checkpoint))chosenMode=sim.mode;},
    onSkin:k=>{
      const q=SKINS.find(s=>s.id===k),sum=Object.values(sim.profile.stars).reduce((a,b)=>a+b,0);
      if(q&&q.need<=sum){sim.profile.skin=q.id;sim.cb.onProfile();hudDirty=true;}
    },
    onBurst:()=>{audio.unlock();sim.useUltimate();},
    onSkip:()=>sim.skipDraft(),
    onFire2:()=>{audio.unlock();sim.launchCoop(Math.sin(aim2),-Math.cos(aim2),aimPower);},
    onNudge:d=>applyAngle(keyAimAngle+d*.018),
    onPower:p=>{if(Number.isFinite(p))aimPower=p;},
    onInputSwitch:()=>{tapAim=!tapAim;saveSetting("v2-input",tapAim?"tap":"drag");hudDirty=true;},
    onSandboxKind:k=>sandboxKind=k,
    onSandboxRotate:()=>{sandboxRotation=(sandboxRotation+1)%4;},
    onSandboxToggle:()=>{sandboxDraw=!sandboxDraw;sim.sandboxDraw=sandboxDraw;hudDirty=true;},
    onSandboxSave:()=>{const p=sim.sandboxBlueprint();if(p){saveSetting("sandbox-v2",JSON.stringify(p));audio.unlock();audio.tone(3);renderer.addFloatingLabel({x:0,y:1,z:0,text:sim.lang==="zh"?"棋盤已儲存":"BOARD SAVED",color:"#c7ffd2",life:1.1});}},
    onSandboxLoad:()=>{void loadSetting("sandbox-v2").then(raw=>{if(!raw)return;try{sim.restoreSandbox(JSON.parse(raw));}catch{}});},

    onSelectChapter: index => { if(sim.screen==="title") sim.selectChapter(index); },
    onCampaign: () => {chosenMode="campaign";sim.openCampaign();},
    onNextChapter: () => { if(sim.screen==="victory") sim.startNewChapter(sim.chapterIndex+1); },
    onStart: () => {
      audio.unlock();
      audio.play("ui", 0.5);
      startV2();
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
    onElement: key => {if(!sim.paused&&sim.setElement(key)){audio.unlock();audio.play("ui",.32);}},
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
    onSpeedInput: (source, held) => {
      if (held && sim.screen === "playing" && !sim.paused) speedInputs.add(source);
      else speedInputs.delete(source);
      sim.setFastForward(speedInputs.size > 0);
    },
    onRerollDraft: () => {
      audio.unlock();
      sim.rerollDraft();
      // Keep focus in the updated choices for keyboard players.
      if (sim.draftRerolls === 0) requestAnimationFrame(() => ui.draftCardsEl.querySelector("button")?.focus());
    },
    onSelectDraft: (idx) => {
      audio.unlock();
      sim.selectDraftCard(idx);
    },
    onRotate: () => {
      audio.unlock();
      sim.rotatePreview();
    },
    onTestPlacement: () => {
      audio.unlock();
      sim.testPlacement();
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
    const launchX=sim.mode==="coop"?-1.65:0;
    const dx = launchX - pt.x;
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
      const tx = pt.x - launchX;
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
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const rec=canvas.getBoundingClientRect();
    if(sim.mode==="coop"&&sim.screen==="playing"&&e.pointerType!=="mouse"&&(e.clientX-rec.left)/rec.width>.52){
      if(aimPointer2!==null)return;
      const pt=renderer.screenToBoard(e.clientX,e.clientY);if(!pt)return;
      audio.unlock();canvas.setPointerCapture(e.pointerId);aimPointer2=e.pointerId;
      aim2=Math.max(-1.22,Math.min(1.22,Math.atan2(pt.x-1.65,Math.max(1,BOARD.LAUNCH_Z-pt.z))));
      return;
    }
    if(aimPointerId!==null)return;
    audio.unlock();
    const pt = renderer.screenToBoard(e.clientX, e.clientY);
    if (!pt) return;
    if(sim.mode==="sandbox"&&sim.screen==="playing"&&sandboxDraw){
      const tile=worldToTile(pt.x,pt.z);
      if(tile)sim.editSandbox(sandboxKind,tile.col,tile.row,sandboxRotation);
      return;
    }
    if (sim.screen === "placing") {
      const tile = worldToTile(pt.x, pt.z);
      if (tile) {
        sim.setPreviewPlacement(tile.col, tile.row);
        audio.play("ui", 0.38);
      }
      return;
    }
    if (sim.screen === "playing") {
      canvas.setPointerCapture(e.pointerId);
      aimPointerId = e.pointerId;
      updateAimFromBoardPt(pt);
    }
  });
  canvas.addEventListener("pointermove", (e) => {
    if(e.pointerId===aimPointer2){
      const pt=renderer.screenToBoard(e.clientX,e.clientY);
      if(pt)aim2=Math.max(-1.22,Math.min(1.22,Math.atan2(pt.x-1.65,Math.max(1,BOARD.LAUNCH_Z-pt.z))));
      return;
    }
    if (aimPointerId !== null && e.pointerId !== aimPointerId) return;
    const pt = renderer.screenToBoard(e.clientX, e.clientY);
    if (!pt) return;
    if (aimPointerId !== null && sim.screen === "playing") {
      updateAimFromBoardPt(pt);
    } else if (aimPointerId === null && e.pointerType === "mouse" && sim.screen === "playing" && Math.abs(pt.x) <= BOARD.HALF_W && pt.z >= BOARD.TOP_Z && pt.z < BOARD.LAUNCH_Z - 0.8) {
      updateAimFromBoardPt(pt);
    }
  });
  const finishAim = (e, shouldFire) => {
    if(e.pointerId===aimPointer2){
      aimPointer2=null;try{canvas.releasePointerCapture(e.pointerId);}catch{}
      if(shouldFire&&!tapAim)sim.launchCoop(Math.sin(aim2),-Math.cos(aim2),aimPower);
      return;
    }
    if (e.pointerId !== aimPointerId) return;
    aimPointerId = null;
    try {
      canvas.releasePointerCapture(e.pointerId);
    } catch {
    }
    if (shouldFire && !tapAim && sim.screen === "playing") {
      sim.launchMarble(aimDirX, aimDirZ, aimPower);
    }
  };
  canvas.addEventListener("pointerup", e => finishAim(e, true));
  canvas.addEventListener("pointercancel", e => finishAim(e, false));
  canvas.addEventListener("lostpointercapture", e => finishAim(e, false));
  const keysHeld = /* @__PURE__ */ new Set();
  window.addEventListener("keydown", (e) => {
    if(e.ctrlKey||e.altKey||e.metaKey||e.target?.matches?.("input, select, textarea"))return;
    if(sim.paused)return;
    const key=marbleShortcut(e);
    if(key && sim.screen==="playing"){
      e.preventDefault();
      if(!e.repeat){
        ui.chooseMarble(key);
        if(e.target?.closest?.(".marble-loadout"))e.target.blur();
      }
      return;
    }
    audio.unlock();
    keysHeld.add(e.code);
    if(sim.mode==="coop"&&sim.screen==="playing"&&!e.target?.closest?.("button,summary")){
      if(e.code==="ArrowLeft"||e.code==="ArrowRight"){e.preventDefault();aim2=Math.max(-1.22,Math.min(1.22,aim2+(e.code==="ArrowLeft"?-.045:.045)));return;}
      if(e.code==="Enter"){e.preventDefault();if(!e.repeat)sim.launchCoop(Math.sin(aim2),-Math.cos(aim2),aimPower);return;}
    }
    if(e.code==="KeyG"&&sim.screen==="playing"){e.preventDefault();if(!e.repeat)sim.useUltimate();return;}

    if (sim.screen === "title" && (e.code === "Space" || e.code === "Enter") && !e.target?.closest?.("select, button, input, summary")) {
      e.preventDefault();
      startV2();
      return;
    }
    if (sim.screen === "placing") {
      if ((e.code === "Enter" || e.code === "Space") && e.target?.closest?.("button")) return;
      if (e.code === "KeyT" && !e.repeat) {
        e.preventDefault();
        sim.testPlacement();
      } else if (e.code === "KeyR") {
        e.preventDefault();
        sim.rotatePreview();
      } else if (e.code === "Enter" || e.code === "Space") {
        e.preventDefault();
        sim.confirmPlacement();
      }
      return;
    }
    if (sim.screen !== "playing") return;
    if(e.code==="KeyF"&&!e.repeat){ e.preventDefault(); sim.nextElement();return; }
    if (e.code === "KeyX" && !e.repeat && !e.target?.closest?.("input, select, textarea")) {
      e.preventDefault();
      speedInputs.add("shortcut");
      sim.setFastForward(true);
      return;
    }
    if ((e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW")&&!e.target?.closest?.("button,summary")) {
      e.preventDefault();
      sim.launchMarble(aimDirX, aimDirZ, aimPower);
    }
    if (e.code === "KeyR") {
      sim.resetMarbles();
    }
  });
  window.addEventListener("keyup", (e) => {
    keysHeld.delete(e.code);
    if (e.code === "KeyX") {
      speedInputs.delete("shortcut");
      sim.setFastForward(speedInputs.size > 0);
    }
  });
  window.addEventListener("blur", () => { keysHeld.clear(); clearSpeedInputs();if(aimPointerId!==null)finishAim({pointerId:aimPointerId},false);if(aimPointer2!==null)finishAim({pointerId:aimPointer2},false); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) clearSpeedInputs(); });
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
      totalStages: Number.isFinite(sim.waveLimit)?sim.waveLimit:null,
      mode:sim.mode, world:sim.world.id, power:aimPower,charge:Math.floor(sim.charge),combo:sim.bestCombo,
      ranks:{...sim.runRanks},stars:{...sim.profile.stars},skin:sim.profile.skin,bosses:sim.enemies.filter(e=>e.alive&&e.bossStyle).map(e=>({phase:e.bossPhase,hp:e.hp,armor:e.armor,name:e.bossStyle.role})),
      chapter: sim.chapterIndex+1,
      chapterId:sim.chapter.id,
      chapters:CHAPTERS.length,
      completedChapters:[...sim.completedChapters],
      enemiesRemaining: sim.enemies.reduce((acc, e) => acc + (e.alive ? 1 : 0), 0) + sim.pendingEnemies,
      incomingEnemies: sim.pendingEnemies,
      placedDevices: sim.devices.length,
      placementTest: sim.practice ? { running: sim.practice.running, kind:sim.practice.kind, hit:sim.practice.index >= sim.practice.contact && sim.practice.contact >= 0 } : null,
      marbleInCradle: sim.canLaunch(),
      marblePos: leadPos,
      activeMarbles: sim.activeMarbleCount,
      maxMarbles: sim.maxMarbles,
      availableMarbles: sim.availableMarbles,
      launchCooldown: +sim.launchCooldown.toFixed(3),
      loadedElement:sim.loadedElement,
      marbles: sim.marbles.map((m) => ({
        id: m.id, element:m.element, owner:m.owner,shard:!!m.shard, hits:m.hitCount,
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
      draftRerolls: sim.draftRerolls,
      playbackRate: sim.playbackRate,
      waveTime: +sim.waveTime.toFixed(3),
      autoRecall: sim.autoRecallTimer > 0,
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
      clearSpeedInputs();
      sim.paused = true;
    },
    resume() {
      sim.paused = false;
    },
    startGame(chapterIndex = sim.chapterIndex) {
      sim.startMode("campaign",chapterIndex);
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
    getChapters() {
      return CHAPTERS.map(c=>({id:c.id,nameZh:c.nameZh,nameEn:c.nameEn,waveCount:c.stages.length}));
    },
    getEnemyBook() {return Object.values(ENEMY_BOOK).map(({kind,nameZh,nameEn,cueZh,cueEn})=>({kind,nameZh,nameEn,cueZh,cueEn}));},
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
    if (sim.screen !== "playing" && aimPointerId !== null) {
      finishAim({pointerId:aimPointerId}, false);
    }
    if(sim.screen!=="playing"&&aimPointer2!==null)finishAim({pointerId:aimPointer2},false);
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
    const frameRate = sim.playbackRate;
    accum += dt * frameRate*(sim.slowFor>0&&!renderer.reducedMotion?.63:1);
    let stepped = false;
    while (accum >= FIXED_DT) {
      sim.step(FIXED_DT);
      accum -= FIXED_DT;
      stepped = true;
      if (frameRate === 2 && sim.playbackRate !== 2) { accum = 0; break; }
    }
    if (stepped || hudDirty) {
      handle.state = buildState();
      if (hudDirty || sim.stageBannerTimer > 0 || (sim.mode==="coop"&&sim.player2Cooldown===0&&ui.q("#v2-p2").disabled&&sim.availableMarbles>0)) {
        ui.sync(sim, audio.isMuted());
        hudDirty = false;
      }
    }
    let aimPts = [], aimCues = null;
    if (sim.screen === "playing" && (sim.availableMarbles > 0 || aimPointerId !== null)) {
      aimPts=sim.computeAimTrajectory(aimDirX,aimDirZ,aimPower,1,showAimCues);
      if(showAimCues&&aimPts.length)aimCues=sim.aimCaches?.get(1)?.cues;
      if(sim.mode==="coop"){
        const p2=sim.computeAimTrajectory(Math.sin(aim2),-Math.cos(aim2),aimPower,2);
        aimPts=[...aimPts,...p2.map((p,i)=>({...p,owner:2,index:i,count:p2.length}))];
      }
    }
    renderer.syncAndRender(sim, dt, aimPts, aimCues);
  };
  requestAnimationFrame(animate);
}
export { PinballSim, DioramaRenderer, BOARD };
if (typeof document !== "undefined" && document.querySelector("#game-canvas")) void bootstrap();
