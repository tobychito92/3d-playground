import {wheelSensitivity,wheelReturn,virtualWheelTarget,virtualWheelRecenter} from "./wheel-assist.mjs?v=1";
// src/main.ts
import * as THREE3 from "three";
import {extraParkingStages} from "./parking-stages.mjs?v=fleet24-1";
import {RADAR_MAX,clutchTravel,parkingRadar,radarBeepInterval,reverseGuide,countSteering,parkingMetrics,medalFor,ParkingReplay,drawParkingReplay} from "./parking-exam.mjs?v=exam-1";
import {expandParkingFleet} from "./parking-fleet.mjs?v=fleet24-1";

// src/audio.ts
var AudioSystem = class {
  ctx = null;
  buffers = /* @__PURE__ */ new Map();
  bgmEl = null;
  engineOsc1 = null;
  engineOsc2 = null;
  engineGain = null;
  revBeepTimer = 0;
  unlocked = false;
  muted = false;
  constructor(initialMuted = false) {
    this.muted = initialMuted;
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
    if (this.engineGain && this.ctx) {
      this.engineGain.gain.setTargetAtTime(m ? 0 : 0.05, this.ctx.currentTime, 0.06);
    }
  }
  unlock() {
    if (this.unlocked) {
      if (this.ctx?.state === "suspended") this.ctx.resume().catch(() => {
      });
      if (this.bgmEl && !this.muted && this.bgmEl.paused) this.bgmEl.play().catch(() => {
      });
      return;
    }
    this.unlocked = true;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.initEngineSynth();
        this.preloadSfx();
      }
    } catch {
    }
    try {
      this.bgmEl = new Audio("./ambient_hk.mp3");
      this.bgmEl.loop = true;
      this.bgmEl.volume = 0.24;
      this.bgmEl.muted = this.muted;
      if (!this.muted) {
        this.bgmEl.play().catch(() => {
        });
      }
    } catch {
    }
  }
  initEngineSynth() {
    if (!this.ctx) return;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc1.type = "sawtooth";
    osc2.type = "triangle";
    osc1.frequency.value = 54;
    osc2.frequency.value = 27;
    filter.type = "lowpass";
    filter.frequency.value = 170;
    filter.Q.value = 1.4;
    gain.gain.value = 0;
    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    osc1.start();
    osc2.start();
    this.engineOsc1 = osc1;
    this.engineOsc2 = osc2;
    this.engineGain = gain;
  }
  preloadSfx() {
    const names = [
      "shift_clunk",
      "gear_grind",
      "handbrake",
      "thud_bump",
      "stall_cough",
      "ignition",
      "park_chime",
      "ui_click"
    ];
    for (const name of names) {
      fetch(`./${name}.wav`).then((r) => r.ok ? r.arrayBuffer() : null).then((buf) => buf && this.ctx ? this.ctx.decodeAudioData(buf) : null).then((decoded) => {
        if (decoded) this.buffers.set(name, decoded);
      }).catch(() => {
      });
    }
  }
  play(name, volume = 0.65) {
    if (this.muted || !this.ctx || !this.unlocked) return;
    const buf = this.buffers.get(name);
    if (!buf) return;
    try {
      const src = this.ctx.createBufferSource();
      const g = this.ctx.createGain();
      src.buffer = buf;
      g.gain.value = volume;
      src.connect(g);
      g.connect(this.ctx.destination);
      src.start();
    } catch {
    }
  }
  updateEngine(dt, rpm, stalled, isHeavy, reversingBeep, playing) {
    if (!this.ctx || !this.engineOsc1 || !this.engineOsc2 || !this.engineGain) return;
    const now = this.ctx.currentTime;
    if (this.muted || !playing || stalled) {
      this.engineGain.gain.setTargetAtTime(0, now, 0.08);
      return;
    }
    const basePitch = isHeavy ? 34 : 46;
    const freq = basePitch + (Math.max(500, rpm) - 800) * (isHeavy ? 0.018 : 0.026);
    this.engineOsc1.frequency.setTargetAtTime(freq, now, 0.05);
    this.engineOsc2.frequency.setTargetAtTime(freq * 0.5, now, 0.05);
    const vol = 0.035 + Math.min(0.055, rpm / 5e3 * 0.045);
    this.engineGain.gain.setTargetAtTime(vol, now, 0.08);
    if (reversingBeep) {
      this.revBeepTimer -= dt;
      if (this.revBeepTimer <= 0) {
        this.revBeepTimer = 0.72;
        this.playReverseBeep();
      }
    } else {
      this.revBeepTimer = 0.1;
    }
  }
  cueTone(frequency, seconds=.09, volume=.075, type="sine", overtone=0) {
    if(!this.ctx || this.ctx.state!=="running" || this.muted || !this.unlocked)return;
    const now=this.ctx.currentTime, gain=this.ctx.createGain();
    const carrier=this.ctx.createOscillator();carrier.type=type;carrier.frequency.value=frequency;
    carrier.connect(gain);
    if(overtone){
      const partial=this.ctx.createOscillator();partial.type=type;partial.frequency.value=overtone;
      partial.connect(gain);partial.start(now);partial.stop(now+seconds+.03);
    }
    gain.gain.setValueAtTime(.001,now);gain.gain.exponentialRampToValueAtTime(volume,now+.015);
    gain.gain.exponentialRampToValueAtTime(.001,now+seconds+.024);
    gain.connect(this.ctx.destination);carrier.start(now);carrier.stop(now+seconds+.03);
  }
  playReverseBeep() {
    if (!this.ctx || this.muted) return;
    try {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 1120;
      const now = this.ctx.currentTime;
      g.gain.setValueAtTime(1e-3, now);
      g.gain.linearRampToValueAtTime(0.045, now + 0.02);
      g.gain.exponentialRampToValueAtTime(1e-3, now + 0.18);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    } catch {
    }
  }
};

// src/challenges.ts
var CHALLENGES = [
  // =========================================================================
  // 1. LOK FU ESTATE-INSPIRED INDOOR CARPARK (2.1m clearance)
  // =========================================================================
  {
    id: "lok_fu_1",
    index: 1,
    locationId: "lok_fu",
    locationZh: "\u6A02\u5BCC\u90A8\u9748\u611F\u5BA4\u5167\u505C\u8ECA\u5834",
    locationEn: "Lok Fu-Inspired Indoor Carpark",
    titleZh: "L\u5B57\u5012\u8ECA\u5165\u4F4D",
    titleEn: "Reverse Perpendicular L Bay",
    briefZh: "\u5C4B\u90A8\u591A\u5C64\u505C\u8ECA\u5834\u6A19\u6E96\u8ECA\u4F4D\uFF0C\u8ACB\u7559\u610F\u67F1\u4F4D\u53CA\u5169\u65C1\u6CCA\u8ECA\uFF0C\u4EE5\u5012\u8ECA\u65B9\u5F0F\u5E73\u7A69\u5165\u4F4D\u3002",
    briefEn: "Reverse cleanly into a standard estate bay between parked cars and columns.",
    manoeuvre: "reverse_L",
    defaultVehicle: "hatchback",
    allowedVehicles: ["hatchback", "van"],
    clearanceHeight: 2.1,
    lighting: "indoor",
    slopeGrade: 0,
    // Car starts in the driving aisle facing -Z (north), ready to reverse right into bay at x=+4.2, z=+1.5
    spawn: { x: -1.6, z: -4.2, yaw: 0 },
    bay: {
      x: 4.5,
      z: 1.5,
      yaw: Math.PI / 2,
      // Nose pointing -X (out into the aisle) after reversing in
      width: 2.6,
      length: 5.2,
      labelZh: "A-12 \u8ECA\u4F4D",
      labelEn: "BAY A-12"
    },
    obstacles: [
      // Concrete structural columns (yellow/black striped)
      { id: "lf1_col1", kind: "pillar", x: 2.1, z: -2.2, width: 0.72, length: 0.72, height: 3.2, yaw: 0 },
      { id: "lf1_col2", kind: "pillar", x: 2.1, z: 5.2, width: 0.72, length: 0.72, height: 3.2, yaw: 0 },
      { id: "lf1_col3", kind: "pillar", x: -6.2, z: -2.2, width: 0.72, length: 0.72, height: 3.2, yaw: 0 },
      { id: "lf1_col4", kind: "pillar", x: -6.2, z: 5.2, width: 0.72, length: 0.72, height: 3.2, yaw: 0 },
      // Parked neighbor cars flanking bay A-12
      { id: "lf1_npc1", kind: "npc_car", x: 4.6, z: -1.3, width: 1.76, length: 4.35, height: 1.48, yaw: Math.PI / 2, npcModel: "sedan", color: 13223096 },
      { id: "lf1_npc2", kind: "npc_car", x: 4.6, z: 4.3, width: 1.82, length: 4.65, height: 1.74, yaw: Math.PI / 2, npcModel: "mpv", color: 3556436 },
      // Back concrete wheelstop wall behind bays
      { id: "lf1_wall_r", kind: "wall", x: 7.7, z: 0, width: 0.6, length: 24, height: 3.2, yaw: 0 },
      { id: "lf1_wall_l", kind: "wall", x: -8.5, z: 0, width: 0.6, length: 24, height: 3.2, yaw: 0 },
      { id: "lf1_wall_f", kind: "wall", x: 0, z: -11.5, width: 17, length: 0.6, height: 3.2, yaw: 0 },
      { id: "lf1_wall_b", kind: "wall", x: 0, z: 11.5, width: 17, length: 0.6, height: 3.2, yaw: 0 }
    ],
    signs: [
      { x: 7.3, y: 2, z: 1.5, yaw: -Math.PI / 2, textZh: "\u6A02\u5BCC\u5EE3\u5834 2/F \u6CCA\u8ECA\u5340", textEn: "LOK FU CARPARK 2/F \xB7 MAX 2.1M", bg: "#f6f1e4", fg: "#18222a", width: 3.4, height: 0.85 },
      { x: 0, y: 2.2, z: -11.1, yaw: 0, textZh: "\u9650\u9AD8 2.1 \u7C73 \xB7 \u6162\u99DB", textEn: "CLEARANCE 2.1M \xB7 SLOW", bg: "#f2c138", fg: "#191919", width: 3.6, height: 0.75 }
    ],
    lotBounds: { minX: -8.2, maxX: 7.4, minZ: -11.2, maxZ: 11.2 }
  },
  {
    id: "lok_fu_2",
    index: 2,
    locationId: "lok_fu",
    locationZh: "\u6A02\u5BCC\u90A8\u9748\u611F\u5BA4\u5167\u505C\u8ECA\u5834",
    locationEn: "Lok Fu-Inspired Indoor Carpark",
    titleZh: "\u96D9\u67F1\u7A84\u4F4D\u5012\u8ECA",
    titleEn: "Tight Two-Column L Bay",
    briefZh: "\u5169\u689D\u7D50\u69CB\u67F1\u593E\u4F4F\u5605\u7D93\u5178\u5C4B\u90A8\u7A84\u4F4D\uFF0C\u5C0D\u9762\u4EA6\u6709\u505C\u6CCA\u8ECA\u8F1B\uFF0C\u8F49\u5411\u6642\u5207\u8A18\u7559\u610F\u8ECA\u982D\u6383\u89D2\u3002",
    briefEn: "Tight estate slot flanked by two structural pillars and an opposite parked car.",
    manoeuvre: "reverse_L",
    defaultVehicle: "hatchback",
    allowedVehicles: ["hatchback", "van"],
    clearanceHeight: 2.1,
    lighting: "indoor",
    slopeGrade: 0,
    spawn: { x: -1.3, z: -4.6, yaw: 0 },
    bay: {
      x: 4.5,
      z: 1.2,
      yaw: Math.PI / 2,
      width: 2.42,
      length: 5.05,
      labelZh: "B-08 \u67F1\u4F4D",
      labelEn: "BAY B-08"
    },
    obstacles: [
      // Tight two columns flanking bay entrance
      { id: "lf2_col1", kind: "pillar", x: 2.15, z: -0.45, width: 0.68, length: 0.68, height: 3.2, yaw: 0 },
      { id: "lf2_col2", kind: "pillar", x: 2.15, z: 2.85, width: 0.68, length: 0.68, height: 3.2, yaw: 0 },
      { id: "lf2_col3", kind: "pillar", x: -5.4, z: -0.45, width: 0.68, length: 0.68, height: 3.2, yaw: 0 },
      { id: "lf2_col4", kind: "pillar", x: -5.4, z: 2.85, width: 0.68, length: 0.68, height: 3.2, yaw: 0 },
      // Opposite parked car narrowing aisle swing room
      { id: "lf2_opp", kind: "npc_car", x: -5.2, z: -3.2, width: 1.76, length: 4.35, height: 1.48, yaw: -Math.PI / 2, npcModel: "sedan", color: 9321270 },
      { id: "lf2_npc1", kind: "npc_car", x: 4.7, z: -2.2, width: 1.76, length: 4.35, height: 1.48, yaw: Math.PI / 2, npcModel: "sedan", color: 12107458 },
      { id: "lf2_npc2", kind: "npc_car", x: 4.7, z: 4.6, width: 1.82, length: 4.65, height: 1.74, yaw: Math.PI / 2, npcModel: "mpv", color: 3095368 },
      { id: "lf2_wall_r", kind: "wall", x: 7.5, z: 0, width: 0.6, length: 24, height: 3.2, yaw: 0 },
      { id: "lf2_wall_l", kind: "wall", x: -8, z: 0, width: 0.6, length: 24, height: 3.2, yaw: 0 },
      { id: "lf2_wall_f", kind: "wall", x: 0, z: -11.5, width: 17, length: 0.6, height: 3.2, yaw: 0 },
      { id: "lf2_wall_b", kind: "wall", x: 0, z: 11.5, width: 17, length: 0.6, height: 3.2, yaw: 0 }
    ],
    signs: [
      { x: 7.1, y: 2, z: 1.2, yaw: -Math.PI / 2, textZh: "B\u5340\u7A84\u4F4D \xB7 \u5C0F\u5FC3\u8ECA\u9580", textEn: "ZONE B \xB7 WATCH PILLARS", bg: "#f6f1e4", fg: "#18222a", width: 3.4, height: 0.85 }
    ],
    lotBounds: { minX: -7.7, maxX: 7.2, minZ: -11.2, maxZ: 11.2 }
  },
  // =========================================================================
  // 2. WEST KOWLOON WATERFRONT-INSPIRED OUTDOOR LOT (Open air)
  // =========================================================================
  {
    id: "west_kowloon_1",
    index: 3,
    locationId: "west_kowloon",
    locationZh: "\u897F\u4E5D\u6D77\u6FF1\u9748\u611F\u9732\u5929\u8ECA\u5834",
    locationEn: "West Kowloon-Inspired Waterfront Lot",
    titleZh: "\u6D77\u6FF1\u9EC3\u660F\u76F4\u4F4D",
    titleEn: "Waterfront Dusk Straight Bay",
    briefZh: "\u9EC3\u660F\u6D77\u98A8\u5FAE\u62C2\uFF0C\u9732\u5929\u8ECA\u5834\u8996\u91CE\u958B\u63DA\uFF0C\u8ACB\u6CBF\u5DE6\u5074\u884C\u8ECA\u7DDA\u8F49\u5165\u7A7A\u7F6E\u76F4\u4F4D\u3002",
    briefEn: "Open dusk waterfront carpark. Approach from the left lane and park neatly in the open bay.",
    manoeuvre: "straight",
    defaultVehicle: "hatchback",
    allowedVehicles: ["hatchback", "van", "minibus"],
    clearanceHeight: 9.9,
    lighting: "dusk",
    slopeGrade: 0,
    spawn: { x: -2.2, z: 7.5, yaw: 0 },
    bay: {
      x: 4.8,
      z: -1.5,
      yaw: -Math.PI / 2,
      // Nose-in or reverse both accepted!
      anyDirection: true,
      width: 2.8,
      length: 5.8,
      labelZh: "\u6D77\u6FF1 05",
      labelEn: "BAY W-05"
    },
    obstacles: [
      { id: "wk1_npc1", kind: "npc_car", x: 4.8, z: -4.9, width: 1.76, length: 4.35, height: 1.48, yaw: -Math.PI / 2, npcModel: "sedan", color: 14078664 },
      { id: "wk1_npc2", kind: "npc_car", x: 4.8, z: 1.9, width: 1.82, length: 4.65, height: 1.74, yaw: Math.PI / 2, npcModel: "mpv", color: 3887715 },
      { id: "wk1_npc3", kind: "npc_car", x: 4.8, z: 5.3, width: 1.76, length: 4.35, height: 1.48, yaw: -Math.PI / 2, npcModel: "sedan", color: 6057560 },
      // Waterfront promenade curb & railing along +X edge
      { id: "wk1_curb_r", kind: "curb", x: 8.6, z: 0, width: 0.8, length: 28, height: 0.28, yaw: 0 },
      { id: "wk1_rail_r", kind: "railing", x: 9.2, z: 0, width: 0.18, length: 28, height: 1.15, yaw: 0 },
      // Left planter curb
      { id: "wk1_curb_l", kind: "curb", x: -7.2, z: 0, width: 1.2, length: 28, height: 0.42, yaw: 0 }
    ],
    signs: [
      { x: 8.4, y: 1.9, z: -1.5, yaw: -Math.PI / 2, textZh: "\u897F\u4E5D\u6D77\u6FF1\u9732\u5929\u6CCA\u8ECA\u8655", textEn: "WEST KOWLOON WATERFRONT LOT", bg: "#1f6f4a", fg: "#f8f5ea", width: 4, height: 0.9 }
    ],
    lotBounds: { minX: -6.5, maxX: 8.2, minZ: -13.5, maxZ: 13.5 }
  },
  {
    id: "west_kowloon_2",
    index: 4,
    locationId: "west_kowloon",
    locationZh: "\u897F\u4E5D\u6D77\u6FF1\u9748\u611F\u9732\u5929\u8ECA\u5834",
    locationEn: "West Kowloon-Inspired Waterfront Lot",
    titleZh: "\u6D77\u6FF1 45\xB0 \u659C\u4F4D",
    titleEn: "Waterfront 45\xB0 Diagonal Bay",
    briefZh: "\u9B5A\u9AA8\u5F62 45 \u5EA6\u659C\u6CCA\u8ECA\u4F4D\uFF0C\u5C0D\u6E96\u6A19\u7DDA\u4E00\u6B21\u99DB\u5165\uFF0C\u907F\u514D\u522E\u82B1\u5169\u5074\u8ECA\u8F1B\u3002",
    briefEn: "Herringbone 45\xB0 diagonal bay between parked cars. Align smoothly with the painted lines.",
    manoeuvre: "diagonal",
    defaultVehicle: "van",
    allowedVehicles: ["hatchback", "van"],
    clearanceHeight: 9.9,
    lighting: "dusk",
    slopeGrade: 0,
    spawn: { x: -2.4, z: 8, yaw: 0 },
    bay: {
      x: 4.2,
      z: -1.2,
      yaw: -Math.PI / 4,
      // Facing NE (-Z, +X)
      anyDirection: true,
      width: 2.7,
      length: 5.4,
      labelZh: "\u659C\u4F4D D-03",
      labelEn: "DIAG D-03"
    },
    obstacles: [
      { id: "wk2_npc1", kind: "npc_car", x: 4.2, z: -5.4, width: 1.76, length: 4.35, height: 1.48, yaw: -Math.PI / 4, npcModel: "sedan", color: 12742227 },
      { id: "wk2_npc2", kind: "npc_car", x: 4.2, z: 3, width: 1.82, length: 4.65, height: 1.74, yaw: -Math.PI / 4, npcModel: "mpv", color: 3029830 },
      { id: "wk2_curb_r", kind: "curb", x: 8.4, z: 0, width: 0.8, length: 28, height: 0.28, yaw: 0 },
      { id: "wk2_rail_r", kind: "railing", x: 9, z: 0, width: 0.18, length: 28, height: 1.15, yaw: 0 },
      { id: "wk2_curb_l", kind: "curb", x: -7.2, z: 0, width: 1.2, length: 28, height: 0.42, yaw: 0 }
    ],
    signs: [
      { x: 8.2, y: 1.9, z: -1.2, yaw: -Math.PI / 2, textZh: "\u659C\u6CCA\u8ECA\u4F4D \xB7 \u4F9D\u7BAD\u5634\u65B9\u5411", textEn: "DIAGONAL BAYS \xB7 FOLLOW ARROWS", bg: "#1f6f4a", fg: "#f8f5ea", width: 4, height: 0.9 }
    ],
    lotBounds: { minX: -6.5, maxX: 8, minZ: -13.5, maxZ: 13.5 }
  },
  // =========================================================================
  // 3. SHAM SHUI PO SIDE STREET (Day + Wet Night Parallel S-Slot)
  // =========================================================================
  {
    id: "sham_shui_po_1",
    index: 5,
    locationId: "sham_shui_po",
    locationZh: "\u6DF1\u6C34\u57D7\u798F\u69AE\u91CC\u9748\u611F\u6A6B\u8857",
    locationEn: "Sham Shui Po-Inspired Side Street",
    titleZh: "\u65E5\u9593\u8857\u908A S \u4F4D\u6CCA\u8ECA",
    titleEn: "Daytime Parallel S-Slot",
    briefZh: "\u7D93\u5178\u9999\u6E2F\u5510\u6A13\u6A6B\u8857\uFF0C\u5DE6\u5074\u8DEF\u908A\u524D\u5F8C\u8ECA\u4E4B\u9593\u7559\u6709\u7DCA\u6E4A S \u4F4D\uFF0C\u5584\u7528\u5DE6\u5074\u93E1\u89C0\u5BDF\u77F3\u58C6\u3002",
    briefEn: "Genuine tight parallel S-slot along the left curb between two parked cars.",
    manoeuvre: "parallel_S",
    defaultVehicle: "hatchback",
    allowedVehicles: ["hatchback", "van"],
    clearanceHeight: 4.8,
    lighting: "day",
    slopeGrade: 0,
    // Spawn parallel beside front parked car, ready for classic S-reverse into left curb slot
    spawn: { x: -0.6, z: -4.2, yaw: 0 },
    bay: {
      x: -3.25,
      z: 0,
      yaw: 0,
      width: 2.25,
      length: 5.55,
      labelZh: "\u54AA\u9336\u4F4D 02",
      labelEn: "METER 02"
    },
    obstacles: [
      // Front & rear parked cars framing the parallel S-slot
      { id: "ssp1_front", kind: "npc_car", x: -3.25, z: -5.45, width: 1.76, length: 4.35, height: 1.48, yaw: 0, npcModel: "sedan", color: 14604750 },
      { id: "ssp1_rear", kind: "npc_car", x: -3.25, z: 5.45, width: 1.82, length: 4.65, height: 1.74, yaw: 0, npcModel: "mpv", color: 3885400 },
      // Opposite side parked car
      { id: "ssp1_opp", kind: "npc_car", x: 3.1, z: 1.2, width: 1.76, length: 4.35, height: 1.48, yaw: Math.PI, npcModel: "sedan", color: 7044206 },
      // Raised HK concrete sidewalk curbs both sides
      { id: "ssp1_curb_l", kind: "curb", x: -5.05, z: 0, width: 1.1, length: 30, height: 0.24, yaw: 0 },
      { id: "ssp1_curb_r", kind: "curb", x: 4.95, z: 0, width: 1.1, length: 30, height: 0.24, yaw: 0 }
    ],
    signs: [
      { x: -5.4, y: 2.8, z: -1.5, yaw: Math.PI / 2, textZh: "\u798F\u69AE\u91CC FUK WING LANE", textEn: "\u6DF1\u6C34\u57D7\u5340 \xB7 SHAM SHUI PO", bg: "#f8f5ec", fg: "#161a1e", width: 3.4, height: 0.85 }
    ],
    lotBounds: { minX: -4.4, maxX: 4.3, minZ: -14.5, maxZ: 14.5 }
  },
  {
    id: "sham_shui_po_2",
    index: 6,
    locationId: "sham_shui_po",
    locationZh: "\u6DF1\u6C34\u57D7\u798F\u69AE\u91CC\u9748\u611F\u6A6B\u8857",
    locationEn: "Sham Shui Po-Inspired Side Street",
    titleZh: "\u96E8\u591C\u6A6B\u8857 S \u4F4D",
    titleEn: "Wet Night Parallel S-Slot",
    briefZh: "\u7D30\u96E8\u5F8C\u5605\u9713\u8679\u591C\u8857\uFF0C\u8DEF\u9762\u53CD\u5149\u800C\u4E14\u4F4D\u8DDD\u66F4\u7DCA\u6E4A\uFF0C\u4F9D\u9760\u4E09\u93E1\u71C8\u5F71\u7CBE\u6E96\u5165\u4F4D\u3002",
    briefEn: "Rain-slicked evening side street with tighter slot geometry and glowing shopfront reflections.",
    manoeuvre: "parallel_S",
    defaultVehicle: "hatchback",
    allowedVehicles: ["hatchback", "van"],
    clearanceHeight: 4.8,
    lighting: "wet_night",
    slopeGrade: 0,
    spawn: { x: -0.45, z: 5.2, yaw: 0 },
    bay: {
      x: -3.25,
      z: -1.6,
      yaw: 0,
      width: 2.18,
      length: 5.35,
      labelZh: "\u591C\u6CCA\u4F4D 04",
      labelEn: "NIGHT BAY 04"
    },
    obstacles: [
      { id: "ssp2_front", kind: "npc_car", x: -3.25, z: -6.95, width: 1.82, length: 4.65, height: 1.74, yaw: 0, npcModel: "mpv", color: 2502973 },
      { id: "ssp2_rear", kind: "npc_car", x: -3.25, z: 3.75, width: 1.76, length: 4.35, height: 1.48, yaw: 0, npcModel: "sedan", color: 11905952 },
      { id: "ssp2_opp1", kind: "npc_car", x: 3.05, z: -3.8, width: 1.76, length: 4.35, height: 1.48, yaw: Math.PI, npcModel: "sedan", color: 4545126 },
      { id: "ssp2_cone", kind: "cone", x: 2.35, z: 2.4, width: 0.48, length: 0.48, height: 0.72, yaw: 0 },
      { id: "ssp2_curb_l", kind: "curb", x: -5.05, z: 0, width: 1.1, length: 30, height: 0.24, yaw: 0 },
      { id: "ssp2_curb_r", kind: "curb", x: 4.95, z: 0, width: 1.1, length: 30, height: 0.24, yaw: 0 }
    ],
    signs: [
      { x: -5.4, y: 2.8, z: -1.8, yaw: Math.PI / 2, textZh: "\u798F\u69AE\u91CC\u591C\u5E02\u65C1", textEn: "FUK WING LANE \xB7 WET ROAD", bg: "#1e2730", fg: "#f8d274", width: 3.4, height: 0.85 }
    ],
    lotBounds: { minX: -4.4, maxX: 4.3, minZ: -14.5, maxZ: 14.5 }
  },
  // =========================================================================
  // 4. SAI YING PUN SLOPE (Real 3D elevation & gravity!)
  // =========================================================================
  {
    id: "sai_ying_pun_1",
    index: 7,
    locationId: "sai_ying_pun",
    locationZh: "\u897F\u71DF\u76E4\u6B63\u8857\u9748\u611F\u659C\u8DEF",
    locationEn: "Sai Ying Pun-Inspired Steep Slope",
    titleZh: "\u659C\u8DEF\u8D77\u6B65\u505C\u6CCA",
    titleEn: "Uphill Start & Curb Park",
    briefZh: "\u6E2F\u5CF6\u897F\u5340 8\xB0 \u8A13\u7DF4\u659C\u8DEF\uFF01\u653E\u958B\u715E\u8ECA\u6703\u771F\u5BE6\u6E9C\u5F8C\uFF0C\u5584\u7528\u624B\u63A3\u6216\u68CD\u6CE2\u6469\u64E6\u9EDE\u5E73\u7A69\u4E0A\u659C\u5165\u4F4D\u3002",
    briefEn: "Real 8\xB0 hillside gradient! Use handbrake or clutch bite point to climb without rolling back.",
    manoeuvre: "slope",
    defaultVehicle: "hatchback",
    allowedVehicles: ["hatchback", "van"],
    clearanceHeight: 6,
    lighting: "morning_hill",
    slopeGrade: 0.135,
    // ~7.7 degrees uphill toward -Z
    spawn: { x: -1.4, z: 7.2, yaw: 0 },
    bay: {
      x: -2.9,
      z: -3.6,
      yaw: 0,
      width: 2.45,
      length: 5.5,
      labelZh: "\u659C\u8DEF\u6CCA\u4F4D 1",
      labelEn: "SLOPE BAY 1"
    },
    obstacles: [
      // Rear safety barrier behind spawn (don't roll back into it!)
      { id: "syp1_back_cone1", kind: "cone", x: -2.2, z: 10.6, width: 0.5, length: 0.5, height: 0.75, yaw: 0 },
      { id: "syp1_back_cone2", kind: "cone", x: -0.6, z: 10.6, width: 0.5, length: 0.5, height: 0.75, yaw: 0 },
      // Parked car ahead of the uphill bay
      { id: "syp1_ahead", kind: "npc_car", x: -2.9, z: -9.4, width: 1.76, length: 4.35, height: 1.48, yaw: 0, npcModel: "sedan", color: 13157304 },
      // Retaining walls & sidewalks
      { id: "syp1_curb_l", kind: "curb", x: -4.9, z: 0, width: 1.2, length: 30, height: 0.35, yaw: 0 },
      { id: "syp1_curb_r", kind: "curb", x: 4.9, z: 0, width: 1.2, length: 30, height: 0.35, yaw: 0 }
    ],
    signs: [
      { x: -4.6, y: 2.3, z: -3.5, yaw: Math.PI / 2, textZh: "\u6B63\u8857\u659C\u8DEF\u8A13\u7DF4\u6BB5 1:7", textEn: "CENTRE ST. SLOPE \xB7 1:7 GRADE", bg: "#f8f4e8", fg: "#182026", width: 3.6, height: 0.85 }
    ],
    lotBounds: { minX: -4.2, maxX: 4.2, minZ: -14, maxZ: 13 }
  },
  {
    id: "sai_ying_pun_2",
    index: 8,
    locationId: "sai_ying_pun",
    locationZh: "\u897F\u71DF\u76E4\u6B63\u8857\u9748\u611F\u659C\u8DEF",
    locationEn: "Sai Ying Pun-Inspired Steep Slope",
    titleZh: "\u659C\u5761\u8CA8Van\u659C\u5012\u4F4D",
    titleEn: "Sloped Angled Reverse Van Bay",
    briefZh: "\u5728\u659C\u5761\u4E0A\u5C07\u5BA2\u8CA8\u8ECA\u5012\u8ECA\u5165\u659C\u5411\u5378\u8CA8\u4F4D\uFF0C\u63A7\u5236\u91CD\u529B\u901F\u5EA6\u4E26\u4EE5\u4E09\u93E1\u6821\u6E96\u659C\u5EA6\u3002",
    briefEn: "Reverse the panel van into an angled hillside loading bay with real elevation change.",
    manoeuvre: "slope",
    defaultVehicle: "van",
    allowedVehicles: ["van", "hatchback"],
    clearanceHeight: 6,
    lighting: "morning_hill",
    slopeGrade: 0.115,
    spawn: { x: -1.8, z: -6.2, yaw: 0 },
    bay: {
      x: 2.4,
      z: 1.4,
      yaw: 0.52,
      // Nose pointing up-left (~30 deg) after reversing in
      width: 2.75,
      length: 5.5,
      labelZh: "\u659C\u5761\u5378\u8CA8\u4F4D",
      labelEn: "HILL LOAD BAY"
    },
    obstacles: [
      { id: "syp2_npc1", kind: "npc_car", x: 2.5, z: -4.2, width: 1.82, length: 4.65, height: 1.74, yaw: 0.52, npcModel: "mpv", color: 4938857 },
      { id: "syp2_cone1", kind: "cone", x: 0.7, z: 4.9, width: 0.5, length: 0.5, height: 0.75, yaw: 0 },
      { id: "syp2_curb_l", kind: "curb", x: -5.2, z: 0, width: 1.2, length: 30, height: 0.35, yaw: 0 },
      { id: "syp2_curb_r", kind: "curb", x: 5.4, z: 0, width: 1.2, length: 30, height: 0.35, yaw: 0 }
    ],
    signs: [
      { x: 4.9, y: 2.2, z: 1.4, yaw: -Math.PI / 2, textZh: "\u659C\u5761\u5378\u8CA8\u5340 \xB7 \u5FC5\u9808\u62C9\u624B\u63A3", textEn: "SLOPE LOADING \xB7 ENGAGE P-BRAKE", bg: "#f2c138", fg: "#191919", width: 3.6, height: 0.85 }
    ],
    lotBounds: { minX: -4.5, maxX: 4.7, minZ: -14, maxZ: 13 }
  },
  // =========================================================================
  // 5. KOWLOON CITY TERMINUS-INSPIRED SHELTERED BAYS (4.8m clearance)
  // =========================================================================
  {
    id: "kowloon_city_1",
    index: 9,
    locationId: "kowloon_city",
    locationZh: "\u4E5D\u9F8D\u57CE\u5C0F\u5DF4\u7E3D\u7AD9\u9748\u611F\u7AD9\u53F0",
    locationEn: "Kowloon City-Inspired Sheltered Terminus",
    titleZh: "\u7DA0\u9802\u5C0F\u5DF4\u7CBE\u6E96\u57CB\u7AD9",
    titleEn: "Green Minibus Berth Docking",
    briefZh: "\u99DB\u5165\u6709\u84CB\u516C\u5171\u904B\u8F38\u4EA4\u532F\u8655\uFF0C\u7CBE\u6E96\u8CBC\u9F4A\u5019\u8ECA\u6B04\u6746\u505C\u6CCA\u65BC\u5C08\u7DDA\u5C0F\u5DF4\u7AD9\u5751\u3002",
    briefEn: "Dock the green-roof minibus cleanly inside the sheltered passenger berth.",
    manoeuvre: "berth",
    defaultVehicle: "minibus",
    allowedVehicles: ["minibus", "van", "hatchback"],
    clearanceHeight: 4.8,
    lighting: "sheltered",
    slopeGrade: 0,
    spawn: { x: -3.2, z: 10.5, yaw: 0 },
    bay: {
      x: 1.8,
      z: -2.2,
      yaw: 0,
      width: 2.75,
      length: 7.6,
      labelZh: "18M \u5C0F\u5DF4\u7AD9\u5751",
      labelEn: "MINIBUS BERTH 1"
    },
    obstacles: [
      // Metal passenger waiting railings on right side of berth
      { id: "kc1_rail_r", kind: "railing", x: 3.65, z: -2.2, width: 0.25, length: 10.5, height: 1.15, yaw: 0 },
      // Island divider railing separating adjacent lane
      { id: "kc1_rail_m", kind: "railing", x: -0.35, z: -2.2, width: 0.25, length: 9.5, height: 1.15, yaw: 0 },
      // Shelter roof support columns
      { id: "kc1_col1", kind: "pillar", x: 4.4, z: -7.5, width: 0.6, length: 0.6, height: 5, yaw: 0 },
      { id: "kc1_col2", kind: "pillar", x: 4.4, z: 3.5, width: 0.6, length: 0.6, height: 5, yaw: 0 },
      { id: "kc1_col3", kind: "pillar", x: -6.8, z: -7.5, width: 0.6, length: 0.6, height: 5, yaw: 0 },
      { id: "kc1_col4", kind: "pillar", x: -6.8, z: 3.5, width: 0.6, length: 0.6, height: 5, yaw: 0 },
      // Front stop curb
      { id: "kc1_stop", kind: "curb", x: 1.8, z: -7.1, width: 3, length: 0.5, height: 0.25, yaw: 0 }
    ],
    signs: [
      { x: 1.8, y: 3.6, z: -7.2, yaw: 0, textZh: "\u4E5D\u9F8D\u57CE\u5C08\u7DDA\u5C0F\u5DF4\u7E3D\u7AD9 \xB7 1\u865F\u5751", textEn: "KOWLOON CITY MINIBUS \xB7 BERTH 1", bg: "#156b3c", fg: "#ffffff", width: 4.6, height: 0.95 }
    ],
    lotBounds: { minX: -9, maxX: 9, minZ: -15, maxZ: 16.5 }
  },
  {
    id: "kowloon_city_2",
    index: 10,
    locationId: "kowloon_city",
    locationZh: "\u4E5D\u9F8D\u57CE\u5C0F\u5DF4\u7E3D\u7AD9\u9748\u611F\u7AD9\u53F0",
    locationEn: "Kowloon City-Inspired Sheltered Terminus",
    titleZh: "\u96D9\u5C64\u5DF4\u58EB\u7CBE\u6E96\u5165\u5751",
    titleEn: "Double-Decker Bus Precise Berth",
    briefZh: "\u99D5\u99DB 10.4 \u7C73\u96D9\u5C64\u5DF4\u58EB\u8F49\u5165\u7E3D\u7AD9\u9577\u5751\uFF01\u7559\u610F\u95CA\u8ECA\u982D\u524D\u64FA\u53CA\u5167\u8F2A\u5DEE\uFF0C\u4E2D\u592E\u87A2\u5E55\u70BA\u5012\u8ECA\u93E1\u982D\u3002",
    briefEn: "Thread the 10.4m double-decker bus into the sheltered berth. Watch front sweep & use side mirrors + rear cam.",
    manoeuvre: "berth",
    defaultVehicle: "bus",
    allowedVehicles: ["bus", "minibus"],
    clearanceHeight: 4.8,
    lighting: "sheltered",
    slopeGrade: 0,
    spawn: { x: -4.2, z: 12.8, yaw: -0.18 },
    bay: {
      x: 2.2,
      z: -3.2,
      yaw: 0,
      width: 3.25,
      length: 11.6,
      labelZh: "\u96D9\u5C64\u5DF4\u7E3D\u7AD9 2\u865F\u5751",
      labelEn: "BUS BERTH 2"
    },
    obstacles: [
      { id: "kc2_rail_r", kind: "railing", x: 4.35, z: -3.2, width: 0.28, length: 13, height: 1.15, yaw: 0 },
      { id: "kc2_rail_l", kind: "railing", x: -0.15, z: -3.8, width: 0.28, length: 10.5, height: 1.15, yaw: 0 },
      { id: "kc2_col1", kind: "pillar", x: 5.5, z: -9.8, width: 0.7, length: 0.7, height: 5, yaw: 0 },
      { id: "kc2_col2", kind: "pillar", x: 5.5, z: 4.2, width: 0.7, length: 0.7, height: 5, yaw: 0 },
      { id: "kc2_col3", kind: "pillar", x: -8.2, z: -9.8, width: 0.7, length: 0.7, height: 5, yaw: 0 },
      { id: "kc2_col4", kind: "pillar", x: -8.2, z: 4.2, width: 0.7, length: 0.7, height: 5, yaw: 0 },
      { id: "kc2_stop", kind: "curb", x: 2.2, z: -9.9, width: 3.6, length: 0.55, height: 0.28, yaw: 0 }
    ],
    signs: [
      { x: 2.2, y: 3.8, z: -9.9, yaw: 0, textZh: "\u4E5D\u9F8D\u57CE\u5DF4\u58EB\u7E3D\u7AD9 \xB7 \u9650\u9AD8 4.8M", textEn: "KOWLOON CITY BUS TERMINUS \xB7 4.8M", bg: "#b83228", fg: "#ffffff", width: 5, height: 0.95 }
    ],
    lotBounds: { minX: -10.5, maxX: 10.5, minZ: -16.5, maxZ: 20 }
  },
  // =========================================================================
  // 6. KWAI CHUNG FREIGHT YARD-INSPIRED (Heavy Box Truck & Bus)
  // =========================================================================
  {
    id: "kwai_chung_1",
    index: 11,
    locationId: "kwai_chung",
    locationZh: "\u8475\u6D8C\u8CA8\u904B\u5834\u9748\u611F\u7269\u6D41\u5340",
    locationEn: "Kwai Chung-Inspired Freight Yard",
    titleZh: "\u91CD\u578B\u8CA8\u8ECA L \u5B57\u57CB\u53F0",
    titleEn: "Heavy Truck Loading Dock Reverse L",
    briefZh: "\u8475\u6D8C\u8CA8\u6AC3\u78BC\u982D\u65C1\u7269\u6D41\u5834\uFF0C\u5229\u7528\u96D9\u5074\u93E1\u53CA\u5408\u898F\u5012\u8ECA\u93E1\u982D\u5C07\u5BC6\u6597\u8CA8\u8ECA\u5C3E\u5C0D\u9F4A\u5378\u8CA8\u53F0\u3002",
    briefEn: "Reverse the heavy box truck squarely to the raised loading dock using side mirrors & rear visibility cam.",
    manoeuvre: "dock",
    defaultVehicle: "truck",
    allowedVehicles: ["truck", "bus", "minibus", "van"],
    clearanceHeight: 9.9,
    lighting: "freight",
    slopeGrade: 0,
    spawn: { x: -3.2, z: -6.5, yaw: 0 },
    bay: {
      x: 6.2,
      z: 3.5,
      yaw: Math.PI / 2,
      // Nose pointing -X out into yard, tail squarely against dock at +X
      width: 3.35,
      length: 9.6,
      labelZh: "\u5378\u8CA8\u53F0 DOCK-04",
      labelEn: "DOCK 04"
    },
    obstacles: [
      // Raised concrete loading dock platform along +X
      { id: "kc_d1_dock", kind: "dock", x: 12.6, z: 0, width: 2.8, length: 24, height: 1.25, yaw: 0 },
      // Adjacent shipping containers framing dock lane
      { id: "kc_d1_cont1", kind: "container", x: 6.6, z: -1.6, width: 2.5, length: 6.4, height: 2.6, yaw: Math.PI / 2, color: 2514291 },
      { id: "kc_d1_cont2", kind: "container", x: 6.6, z: 8.6, width: 2.5, length: 6.4, height: 2.6, yaw: Math.PI / 2, color: 11027250 },
      // Yard perimeter containers on left
      { id: "kc_d1_cont3", kind: "container", x: -11.5, z: -3, width: 2.5, length: 12, height: 2.6, yaw: 0, color: 3894860 },
      { id: "kc_d1_cont4", kind: "container", x: -11.5, z: 10, width: 2.5, length: 10, height: 2.6, yaw: 0, color: 12749358 }
    ],
    signs: [
      { x: 11.1, y: 2.6, z: 3.5, yaw: -Math.PI / 2, textZh: "\u8475\u6D8C\u7269\u6D41\u5834 \xB7 4\u865F\u5378\u8CA8\u53F0", textEn: "KWAI CHUNG YARD \xB7 LOADING DOCK 04", bg: "#f2c138", fg: "#161a1e", width: 4.8, height: 0.95 }
    ],
    lotBounds: { minX: -10, maxX: 11.2, minZ: -16, maxZ: 16.5 }
  },
  {
    id: "kwai_chung_2",
    index: 12,
    locationId: "kwai_chung",
    locationZh: "\u8475\u6D8C\u8CA8\u904B\u5834\u9748\u611F\u7269\u6D41\u5340",
    locationEn: "Kwai Chung-Inspired Freight Yard",
    titleZh: "\u96EA\u7CD5\u7B52\u504F\u79FB\u5378\u8CA8\u5340",
    titleEn: "Offset Loading Bay Past Cones",
    briefZh: "\u7E5E\u904E\u5834\u5167\u5B89\u5168\u96EA\u7CD5\u7B52\uFF0C\u518D\u5012\u8ECA\u6216\u76F4\u5165\u5C0D\u6E96\u504F\u79FB\u8CA8\u6AC3\u6CCA\u4F4D\uFF0C\u8003\u9A57\u9577\u8EF8\u8DDD\u7CBE\u6E96\u638C\u63A7\u3002",
    briefEn: "Weave past safety cones and align the heavy truck cleanly inside the offset freight bay.",
    manoeuvre: "dock",
    defaultVehicle: "truck",
    allowedVehicles: ["truck", "bus", "minibus"],
    clearanceHeight: 9.9,
    lighting: "freight",
    slopeGrade: 0,
    spawn: { x: -4.8, z: 11.5, yaw: 0 },
    bay: {
      x: 3.8,
      z: -6.2,
      yaw: 0,
      anyDirection: true,
      width: 3.35,
      length: 10.2,
      labelZh: "\u8CA8\u5834 07 \u5340",
      labelEn: "FREIGHT BAY 07"
    },
    obstacles: [
      // Safety cones forming an offset chicane
      { id: "kc_d2_c1", kind: "cone", x: -1.6, z: 4.2, width: 0.55, length: 0.55, height: 0.78, yaw: 0 },
      { id: "kc_d2_c2", kind: "cone", x: -1.6, z: 2.2, width: 0.55, length: 0.55, height: 0.78, yaw: 0 },
      { id: "kc_d2_c3", kind: "cone", x: 1.1, z: -0.6, width: 0.55, length: 0.55, height: 0.78, yaw: 0 },
      { id: "kc_d2_c4", kind: "cone", x: 6.4, z: -1.5, width: 0.55, length: 0.55, height: 0.78, yaw: 0 },
      // Flanking containers
      { id: "kc_d2_cont1", kind: "container", x: 7.4, z: -6.4, width: 2.5, length: 10.5, height: 2.6, yaw: 0, color: 11552818 },
      { id: "kc_d2_cont2", kind: "container", x: -10.5, z: -5, width: 2.5, length: 12, height: 2.6, yaw: 0, color: 2777722 },
      { id: "kc_d2_cont3", kind: "container", x: 3.8, z: -13.2, width: 10, length: 2.5, height: 2.6, yaw: 0, color: 3894860 }
    ],
    signs: [
      { x: 3.8, y: 3.2, z: -11.8, yaw: 0, textZh: "07\u865F\u504F\u79FB\u5378\u8CA8\u5340 \xB7 \u6CE8\u610F\u96EA\u7CD5\u7B52", textEn: "OFFSET BAY 07 \xB7 WATCH CONES", bg: "#f2c138", fg: "#161a1e", width: 4.8, height: 0.95 }
    ],
    lotBounds: { minX: -9.5, maxX: 10.5, minZ: -15.5, maxZ: 17.5 }
  }
];
function getChallengeById(id) {
  return CHALLENGES.find((c) => c.id === id) ?? CHALLENGES[0];
}

// src/i18n.ts
var DICT = {
  title: { zh: "\u9999\u6E2F\u6CCA\u8ECA\u8A8C", en: "Hong Kong Parking Diary" },
  subtitle: { zh: "\u53F3\u8EDA\u5BE6\u666F\u4E09\u93E1\u6CCA\u8ECA\u7DF4\u7FD2", en: "RHD 3-Mirror Precision Parking" },
  start: { zh: "\u958B\u59CB\u6CCA\u8ECA", en: "Start Driving" },
  stages: { zh: "\u5834\u5730\u8207\u8ECA\u8F1B", en: "Stages & Fleet" },
  auto: { zh: "\u81EA\u52D5\u6CE2", en: "Auto" },
  manual: { zh: "\u68CD\u6CE2", en: "Manual" },
  forgiving: { zh: "\u68CD\u6CE2\u7DF4\u7FD2\u8F14\u52A9", en: "Forgiving Clutch" },
  cockpit: { zh: "\u8ECA\u5EC2\u8996\u89D2", en: "Cockpit" },
  chase: { zh: "\u8ECA\u5916\u8996\u89D2", en: "Chase" },
  retry: { zh: "\u91CD\u8A66", en: "Retry" },
  mute: { zh: "\u975C\u97F3", en: "Mute" },
  sound: { zh: "\u97F3\u6548", en: "Sound" },
  help: { zh: "\u6309\u9375", en: "Keys" },
  leftMirror: { zh: "\u5DE6\u5074\u93E1", en: "Left Mirror" },
  rightMirror: { zh: "\u53F3\u5074\u93E1", en: "Right Mirror" },
  centerMirror: { zh: "\u5012\u5F8C\u93E1", en: "Rearview" },
  rearCam: { zh: "\u5012\u8ECA\u93E1\u982D", en: "REAR CAM" },
  contacts: { zh: "\u78B0\u64E6", en: "Hits" },
  bayStatus: { zh: "\u8ECA\u4F4D", en: "Bay" },
  speed: { zh: "\u6642\u901F", en: "km/h" },
  rpm: { zh: "\u8F49\u901F", en: "RPM" },
  clutch: { zh: "\u6975\u529B\u5B50", en: "Clutch" },
  brake: { zh: "\u715E\u8ECA", en: "Brake" },
  throttle: { zh: "\u6CB9\u9580", en: "Gas" },
  handbrake: { zh: "\u624B\u63A3", en: "P-Brake" },
  ignition: { zh: "\u64BB\u8ECA", en: "Start" },
  stalledMsg: { zh: "\u6B7B\u706B\uFF01\u6309\u300C\u64BB\u8ECA\u300D\u6216 I \u9375\u91CD\u555F\u5F15\u64CE", en: "Stalled! Tap Start or press I" },
  needClutchMsg: { zh: "\u8F49\u6CE2\u524D\u8ACB\u5148\u8E29\u6975\u529B\u5B50 (Shift)", en: "Press Clutch (Shift) before shifting" },
  revLockoutMsg: { zh: "\u884C\u99DB\u4E2D\u9396\u5B9A\u5012\u6CE2\uFF0C\u8ACB\u5148\u505C\u8ECA", en: "Reverse lockout \u2014 stop before R" },
  needBrakeShiftMsg: { zh: "\u8ACB\u6E1B\u901F\u4E26\u8F15\u8E29\u715E\u8ECA\u8F49\u6CE2", en: "Slow down & press Brake to shift" },
  contactMsg: { zh: "\u6CE8\u610F\u78B0\u64E6\uFF01", en: "Bump! Watch clearance" },
  practice: { zh: "練習模式", en: "Practice" },
  master: { zh: "車廂大師", en: "Cockpit master" },
  masterLock: { zh: "車廂鎖定", en: "Cockpit locked" },
  masterStamp: { zh: "大師過關", en: "Master pass" },
  masterInfo: { zh: "只用車廂及三鏡，沒有泊車雷達、輔助線或倒帶。", en: "Cockpit and mirrors only. No parking aids or rewind." },
  aidsOn: { zh: "輔助 ✓", en: "Aids ✓" }, aidsOff: { zh: "輔助 ×", en: "Aids ×" },
  radar: { zh: "泊車雷達", en: "Parking sensors" },
  wiperOn: { zh: "雨刷 ✓", en: "Wipers ✓" }, wiperOff: { zh: "雨刷 ×", en: "Wipers ×" },
  bite: { zh: "極力子咬合區", en: "Clutch biting zone" },
  oneTake: { zh: "一 Take Pass · 金牌", en: "One-take pass · Gold" },
  report: { zh: "泊位體檢", en: "Parking report" },
  leftClear: { zh: "左留位", en: "Left gap" }, rightClear: { zh: "右留位", en: "Right gap" },
  angleError: { zh: "角度偏差", en: "Heading error" },
  steeringCuts: { zh: "手軚", en: "Steering turns" }, stalls: { zh: "死火", en: "Stalls" },
  replay3: { zh: "↻ 尾段俯瞰重播", en: "↻ Overhead replay" },
  waitingCar: { zh: "後面有車等候", en: "Car waiting behind you" },
  practiceNoScore: { zh: "練習不計成績", en: "Practice · No scores saved" },
  practiceDone: { zh: "練習完成！", en: "Practice complete!" },
  practiceExit: { zh: "返回挑戰", en: "Back to challenge" },
  rewind: { zh: "↶ 3 秒", en: "↶ 3s" },
  rewindLabel: { zh: "倒帶 3 秒", en: "Rewind 3 seconds" },
  rewound: { zh: "已倒帶 3 秒", en: "Rewound 3 seconds" },
  parkAlignLeft: { zh: "車頭向左校正", en: "Nose a little left" },
  parkAlignRight: { zh: "車頭向右校正", en: "Nose a little right" },
  parkWrongWay: { zh: "車頭方向掉轉咗", en: "Facing the wrong way" },
  parkStop: { zh: "煞停架車", en: "Brake to a stop" },
  parkSecureAuto: { zh: "拉手掣或入 P 波", en: "Handbrake or shift to P" },
  parkSecureManual: { zh: "拉手掣", en: "Set the handbrake" },
  parkSuccessTitle: { zh: "\u6CCA\u8ECA\u5B8C\u6210\uFF01", en: "Parked Cleanly!" },
  medalGold: { zh: "\u91D1\u724C", en: "GOLD" },
  medalSilver: { zh: "\u9280\u724C", en: "SILVER" },
  medalBronze: { zh: "\u9285\u724C", en: "BRONZE" },
  accuracy: { zh: "\u6E96\u78BA\u5EA6", en: "Accuracy" },
  nextStage: { zh: "\u4E0B\u4E00\u95DC", en: "Next Stage" },
  replay: { zh: "\u518D\u8A66\u4E00\u6B21", en: "Replay" },
  close: { zh: "\u95DC\u9589", en: "Close" },
  selectStage: {zh:"關卡",en:"Challenges"},
  selectVehicle: {zh:"車庫",en:"Garage"},
  lowClearance: {zh:"唔適合呢個泊位",en:"Not suited to this bay"},
  inspiredNote: {
    zh:"香港取景靈感 · 原創車模及虛構車牌",
    en:"HK-inspired locations · Original models and fictional plates"
  },
  keysShort: {
    zh: "A/D \u8EDA\u76E4 \xB7 W/S \u6CB9\u9580\u715E\u8ECA \xB7 Shift \u6975\u529B\u5B50 \xB7 1-5/R/N \u6CE2\u6BB5 \xB7 Space \u624B\u63A3",
    en: "A/D Steer \xB7 W/S Gas/Brake \xB7 Shift Clutch \xB7 1-5/R/N Gears \xB7 Space P-Brake"
  },
  keysDetailTitle: { zh: "\u99D5\u99DB\u64CD\u4F5C\u6307\u5357", en: "Driving Controls Guide" },
  keysDetailBody: {
    zh: "\u3010\u9375\u76E4\u3011A/D \u6216 \u2190/\u2192 \u8F49\u5411\uFF08\u505C\u8ECA\u4E0D\u53EF\u539F\u5730\u77AC\u8F49\uFF09\uFF5CW/\u2191 \u6CB9\u9580\uFF5CS/\u2193 \u715E\u8ECA\uFF5CSpace \u624B\u63A3\uFF5CC \u5207\u63DB\u8ECA\u5EC2/\u8ECA\u5916\u8996\u89D2\uFF5CR \u91CD\u8A66\uFF5CI \u6B7B\u706B\u64BB\u8ECA\u3002\n\u3010\u81EA\u52D5\u6CE2\u3011\u6309 Q/E \u6216\u9EDE\u9078 P/R/N/D\uFF1B\u653E\u958B\u715E\u8ECA\u6703\u81EA\u7136\u6E9C\u524D/\u6E9C\u5F8C\u3002\n\u3010\u68CD\u6CE2\u3011\u6309\u4F4F Shift \u8E29\u4F4E\u6975\u529B\u5B50\u518D\u6309 1\u20135\u3001N\u30010/X(\u5012\u6CE2 R) \u8F49\u6CE2\uFF0C\u6162\u653E\u6975\u529B\u5B50\u914D\u5408\u6CB9\u9580\u8D77\u6B65\uFF1B\u884C\u8ECA\u4E2D\u9396\u5B9A R \u6CE2\u3002\n\u3010\u4E09\u9762\u5BE6\u6642\u5012\u5F8C\u93E1\u3011\u9EDE\u64CA\u4EFB\u4F55\u4E00\u9762\u93E1\u53EF\u66AB\u6642\u653E\u5927\u89C0\u5BDF\u908A\u4F4D\u3002",
    en: "[Keyboard] A/D or Arrows: Steer (no stationary teleport) | W/Up: Throttle | S/Down: Brake | Space: Handbrake | C: Cockpit/Chase Cam | R: Retry | I: Restart stalled engine.\n[Auto] Q/E or tap P/R/N/D; realistic creep in D & R.\n[Manual] Hold Shift (Clutch) then press 1\u20135, N, or 0/X (Reverse); release clutch progressively with throttle. Reverse locked while moving.\n[Live Mirrors] Tap any of the 3 live mirrors to enlarge temporarily."
  }
};
function t(key, lang) {
  const entry = DICT[key];
  if (!entry) return key;
  return lang === "zh" ? entry.zh : entry.en;
}

// src/input.ts
var InputManager = class {
  keys = /* @__PURE__ */ new Set();
  touchState = {
    steerInput: 0,
    wheelTarget: null,
    throttle: 0,
    brake: 0,
    clutch: 0
  };
  scriptOverride = null;
  wheelRecent = false;
  wheelReturn = "normal";
  actions;
  getTransmission;
  isPlaying;
  prevGamepadButtons = [];
  constructor(actions, getTransmission, isPlaying) {
    this.actions = actions;
    this.getTransmission = getTransmission;
    this.isPlaying = isPlaying;
    window.addEventListener("keydown", this.handleKeyDown);
    window.addEventListener("keyup", this.handleKeyUp);
    window.addEventListener("blur", this.handleBlur);
  }
  dispose() {
    window.removeEventListener("keydown", this.handleKeyDown);
    window.removeEventListener("keyup", this.handleKeyUp);
    window.removeEventListener("blur", this.handleBlur);
  }
  handleBlur = () => {
    this.keys.clear();
    this.touchState.wheelTarget = null;
    this.wheelRecent = false;
  };
  handleKeyDown = (e) => {
    this.actions.onFirstGesture();
    const code = e.code;
    this.keys.add(code);
    if (!this.isPlaying()) return;
    if (code === "Space") {
      e.preventDefault();
      if (!e.repeat) this.actions.onToggleHandbrake();
      return;
    }
    if (e.repeat) return;
    const trans = this.getTransmission();
    if (code === "KeyC") {
      this.actions.onToggleCamera();
    } else if (code === "KeyI" || code === "Enter") {
      this.actions.onRestartIgnition();
    } else if (code === "KeyR" && !e.shiftKey && trans === "auto") {
      this.actions.onShiftGear("R");
    } else if (code === "KeyR" && trans === "manual") {
      this.actions.onShiftGear("R");
    } else if (code === "Backspace") {
      this.actions.onRetry();
    } else if (trans === "auto") {
      if (code === "KeyQ") this.actions.onAutoShiftStep(-1);
      else if (code === "KeyE") this.actions.onAutoShiftStep(1);
      else if (code === "KeyP") this.actions.onShiftGear("P");
      else if (code === "KeyN") this.actions.onShiftGear("N");
      else if (code === "Digit1" || code === "Digit2") this.actions.onShiftGear("D");
    } else {
      if (code === "Digit1") this.actions.onShiftGear("1");
      else if (code === "Digit2") this.actions.onShiftGear("2");
      else if (code === "Digit3") this.actions.onShiftGear("3");
      else if (code === "Digit4") this.actions.onShiftGear("4");
      else if (code === "Digit5") this.actions.onShiftGear("5");
      else if (code === "KeyN") this.actions.onShiftGear("N");
      else if (code === "Digit0" || code === "KeyX") this.actions.onShiftGear("R");
    }
  };
  handleKeyUp = (e) => {
    this.keys.delete(e.code);
  };
  poll() {
    let kbSteer = 0;
    if (this.keys.has("KeyA") || this.keys.has("ArrowLeft")) kbSteer += 1;
    if (this.keys.has("KeyD") || this.keys.has("ArrowRight")) kbSteer -= 1;
    const kbThrottle = this.keys.has("KeyW") || this.keys.has("ArrowUp") ? 1 : 0;
    const kbBrake = this.keys.has("KeyS") || this.keys.has("ArrowDown") ? 1 : 0;
    const kbClutch = this.keys.has("ShiftLeft") || this.keys.has("ShiftRight") ? 1 : 0;
    let gpSteer = 0;
    let gpThrottle = 0;
    let gpBrake = 0;
    let gpClutch = 0;
    try {
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const pad = pads?.[0];
      if (pad && this.isPlaying()) {
        const ax0 = pad.axes[0] ?? 0;
        if (Math.abs(ax0) > 0.12) gpSteer = -ax0;
        gpThrottle = pad.buttons[7]?.value ?? 0;
        gpBrake = pad.buttons[6]?.value ?? 0;
        gpClutch = pad.buttons[4]?.pressed ? 1 : 0;
        const btnEdge = (idx) => {
          const cur = Boolean(pad.buttons[idx]?.pressed);
          const prev = Boolean(this.prevGamepadButtons[idx]);
          this.prevGamepadButtons[idx] = cur;
          return cur && !prev;
        };
        if (btnEdge(0)) this.actions.onToggleHandbrake();
        if (btnEdge(3)) this.actions.onToggleCamera();
        if (btnEdge(1)) this.actions.onRestartIgnition();
        if (btnEdge(5) && this.getTransmission() === "auto") this.actions.onAutoShiftStep(1);
      }
    } catch {
    }
    const steerInput = Math.max(-1, Math.min(1, kbSteer + this.touchState.steerInput + gpSteer));
    const throttle = Math.max(kbThrottle, this.touchState.throttle, gpThrottle);
    const brake = Math.max(kbBrake, this.touchState.brake, gpBrake);
    const clutch = Math.max(kbClutch, this.touchState.clutch, gpClutch);
    const wheelTarget = this.touchState.wheelTarget;
    if(wheelTarget===null&&Math.abs(steerInput)>.01)this.wheelRecent=false;
    const merged = {
      steerInput,
      wheelTarget,
      wheelReturnScale:virtualWheelRecenter(this.wheelReturn,this.wheelRecent),
      throttle,
      brake,
      clutch
    };
    if (this.scriptOverride) {
      return {
        steerInput: this.scriptOverride.steerInput ?? merged.steerInput,
        wheelTarget: this.scriptOverride.wheelTarget !== void 0 ? this.scriptOverride.wheelTarget : merged.wheelTarget,
        wheelReturnScale: this.scriptOverride.steerInput!==void 0 || this.scriptOverride.wheelTarget!==void 0 ? 1 : merged.wheelReturnScale,
        throttle: this.scriptOverride.throttle ?? merged.throttle,
        brake: this.scriptOverride.brake ?? merged.brake,
        clutch: this.scriptOverride.clutch ?? merged.clutch
      };
    }
    return merged;
  }
};

// src/mirrors.ts
import * as THREE from "three";
var MIRROR_TEX_W = 256;
var MIRROR_TEX_H = 160;
var LiveMirrorSystem = class {
  leftCam;
  centerCam;
  rightCam;
  leftRT;
  centerRT;
  rightRT;
  overlayScene;
  overlayCam;
  leftMesh;
  centerMesh;
  rightMesh;
  isRearCam = false;
  enlargedSlot = null;
  enlargeTimer = 0;
  zoomAnim = { left: 0, center: 0, right: 0 };
  rects = {
    left: { slot: "left", x: 10, y: 50, w: 150, h: 94 },
    center: { slot: "center", x: 300, y: 12, w: 220, h: 86 },
    right: { slot: "right", x: 600, y: 50, w: 150, h: 94 }
  };
  constructor() {
    const aspect = MIRROR_TEX_W / MIRROR_TEX_H;
    this.leftCam = new THREE.PerspectiveCamera(48, aspect, 0.15, 95);
    this.rightCam = new THREE.PerspectiveCamera(48, aspect, 0.15, 95);
    this.centerCam = new THREE.PerspectiveCamera(46, 2.2, 0.15, 95);
    const rtOpts = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      depthBuffer: true
    };
    this.leftRT = new THREE.WebGLRenderTarget(MIRROR_TEX_W, MIRROR_TEX_H, rtOpts);
    this.centerRT = new THREE.WebGLRenderTarget(MIRROR_TEX_W, MIRROR_TEX_H, rtOpts);
    this.rightRT = new THREE.WebGLRenderTarget(MIRROR_TEX_W, MIRROR_TEX_H, rtOpts);
    this.overlayScene = new THREE.Scene();
    this.overlayCam = new THREE.OrthographicCamera(0, 1280, 720, 0, -10, 10);
    const makeQuad = (tex, flipX) => {
      const geo = new THREE.PlaneGeometry(1, 1);
      if (flipX) {
        const uv = geo.attributes.uv;
        for (let i = 0; i < uv.count; i++) {
          uv.setX(i, 1 - uv.getX(i));
        }
      }
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        toneMapped: false
      });
      return new THREE.Mesh(geo, mat);
    };
    this.leftMesh = makeQuad(this.leftRT.texture, true);
    this.rightMesh = makeQuad(this.rightRT.texture, true);
    this.centerMesh = makeQuad(this.centerRT.texture, true);
    this.overlayScene.add(this.leftMesh,this.centerMesh,this.rightMesh);
  }
  attachToVehicle(vehicleRoot, spec) {
    this.leftCam.removeFromParent();
    this.centerCam.removeFromParent();
    this.rightCam.removeFromParent();
    vehicleRoot.add(this.leftCam, this.centerCam, this.rightCam);
    this.leftCam.position.set(spec.leftMirrorPos.x, spec.leftMirrorPos.y, spec.leftMirrorPos.z);
    this.leftCam.rotation.order = "YXZ";
    this.leftCam.rotation.set(-0.07, Math.PI + spec.leftMirrorYaw, 0);
    this.rightCam.position.set(spec.rightMirrorPos.x, spec.rightMirrorPos.y, spec.rightMirrorPos.z);
    this.rightCam.rotation.order = "YXZ";
    this.rightCam.rotation.set(-0.07, Math.PI + spec.rightMirrorYaw, 0);
    this.centerCam.position.set(spec.centerMirrorPos.x, spec.centerMirrorPos.y, spec.centerMirrorPos.z);
    this.centerCam.rotation.order = "YXZ";
    this.centerCam.rotation.set(spec.centerMirrorPitch, Math.PI, 0);
    this.centerCam.fov = spec.centerMirrorFov;
    this.centerCam.aspect = spec.hasRearCam ? 1.65 : 2.35;
    this.centerCam.updateProjectionMatrix();
    this.isRearCam = spec.hasRearCam;
    const uv = this.centerMesh.geometry.attributes.uv;
    if (spec.hasRearCam) {
      uv.setXY(0, 0, 1);
      uv.setXY(1, 1, 1);
      uv.setXY(2, 0, 0);
      uv.setXY(3, 1, 0);
    } else {
      uv.setXY(0, 1, 1);
      uv.setXY(1, 0, 1);
      uv.setXY(2, 1, 0);
      uv.setXY(3, 0, 0);
    }
    uv.needsUpdate = true;
  }
  getEnlargedSlot() {
    return this.enlargedSlot;
  }
  toggleZoom(slot) {
    if (slot === null || this.enlargedSlot === slot) {
      this.enlargedSlot = null;
      this.enlargeTimer = 0;
    } else {
      this.enlargedSlot = slot;
      this.enlargeTimer = 5.5;
    }
  }
  updateLayout(dt, viewW, viewH) {
    if (this.enlargedSlot) {
      this.enlargeTimer -= dt;
      if (this.enlargeTimer <= 0) {
        this.enlargedSlot = null;
      }
    }
    const slots = ["left", "center", "right"];
    for (const s of slots) {
      const target = this.enlargedSlot === s ? 1 : 0;
      this.zoomAnim[s] += (target - this.zoomAnim[s]) * Math.min(1, dt * 12);
    }
    this.overlayCam.left = 0;
    this.overlayCam.right = viewW;
    this.overlayCam.top = viewH;
    this.overlayCam.bottom = 0;
    this.overlayCam.updateProjectionMatrix();
    const compact = viewH < 520 || viewW < 760;
    const narrow=viewW<760 && viewH>=520;
    const topSafe = narrow ? 94 : compact ? 42 : 54;
    const sideW = Math.round(narrow ? viewW*.245 : Math.max(106, Math.min(176, viewW * 0.155)));
    const sideH = Math.round(sideW * 0.62);
    const centerW = Math.round(
      narrow ? viewW*.39 : this.isRearCam ? Math.max(132, Math.min(220, viewW * 0.19)) : Math.max(150, Math.min(256, viewW * 0.22))
    );
    const centerH = Math.round(this.isRearCam ? centerW * 0.6 : centerW * 0.37);
    const base = {
      left: { x: 10, y: topSafe + 8, w: sideW, h: sideH },
      center: { x: Math.round((viewW - centerW) * 0.5), y: narrow ? topSafe+8 : compact ? 6 : 10, w: centerW, h: centerH },
      right: { x: viewW - sideW - 10, y: topSafe + 8, w: sideW, h: sideH }
    };
    const zoomScale = compact ? 1.65 : 1.95;
    for (const s of slots) {
      const b = base[s];
      const z = this.zoomAnim[s];
      const w = Math.round(b.w * (1 + (zoomScale - 1) * z));
      const h = Math.round(b.h * (1 + (zoomScale - 1) * z));
      let x = b.x;
      if (s === "center") x = Math.round((viewW - w) * 0.5);
      else if (s === "right") x = viewW - w - 10;
      const y = b.y + Math.round(z * 6);
      this.rects[s] = { slot: s, x, y, w, h };
    }
    const placeMesh = (mesh, r, zDepth) => {
      mesh.scale.set(r.w, r.h, 1);
      mesh.position.set(r.x + r.w * 0.5, viewH - (r.y + r.h * 0.5), zDepth);
    };
    placeMesh(this.leftMesh, this.rects.left, this.enlargedSlot === "left" ? 2 : 0);
    placeMesh(this.centerMesh, this.rects.center, this.enlargedSlot === "center" ? 2 : 0);
    placeMesh(this.rightMesh, this.rects.right, this.enlargedSlot === "right" ? 2 : 0);
  }
  /** Renders all 3 live mirrors to their render targets */
  renderMirrors(renderer, scene, cockpitGroup) {
    const prevCockpitVis = cockpitGroup.visible;
    cockpitGroup.visible = false;
    const prevRT = renderer.getRenderTarget();
    renderer.setRenderTarget(this.leftRT);
    renderer.clear();
    renderer.render(scene, this.leftCam);
    renderer.setRenderTarget(this.centerRT);
    renderer.clear();
    renderer.render(scene, this.centerCam);
    renderer.setRenderTarget(this.rightRT);
    renderer.clear();
    renderer.render(scene, this.rightCam);
    renderer.setRenderTarget(prevRT);
    cockpitGroup.visible = prevCockpitVis;
  }
  /** Composites the 3 live mirror textures onto the main canvas */
  renderOverlay(renderer) {
    const prevAutoClear = renderer.autoClear;
    renderer.autoClear = false;
    renderer.clearDepth();
    renderer.render(this.overlayScene, this.overlayCam);
    renderer.autoClear = prevAutoClear;
  }
  /** Sample small RGB fingerprint from each live render target (for automated verification) */
  samplePixels(renderer) {
    const readSample = (rt) => {
      const buf = new Uint8Array(4 * 4 * 4);
      renderer.readRenderTargetPixels(rt, 120, 72, 4, 4, buf);
      return Array.from(buf);
    };
    return {
      left: readSample(this.leftRT),
      center: readSample(this.centerRT),
      right: readSample(this.rightRT)
    };
  }
};

// src/physics.ts
var MANUAL_RATIOS = {
  R: -3.2,
  N: 0,
  "1": 3.4,
  "2": 2.15,
  "3": 1.45,
  "4": 1.05,
  "5": 0.82
};
function getBoxCorners2D(cx, cz, width, length, yaw) {
  const fx = -Math.sin(yaw);
  const fz = -Math.cos(yaw);
  const rx = Math.cos(yaw);
  const rz = -Math.sin(yaw);
  const hw = width * 0.5;
  const hl = length * 0.5;
  return [
    { x: cx + fx * hl - rx * hw, z: cz + fz * hl - rz * hw },
    { x: cx + fx * hl + rx * hw, z: cz + fz * hl + rz * hw },
    { x: cx - fx * hl - rx * hw, z: cz - fz * hl - rz * hw },
    { x: cx - fx * hl + rx * hw, z: cz - fz * hl + rz * hw }
  ];
}
function getAxes(corners) {
  const e1 = { x: corners[1].x - corners[0].x, z: corners[1].z - corners[0].z };
  const e2 = { x: corners[2].x - corners[0].x, z: corners[2].z - corners[0].z };
  const l1 = Math.hypot(e1.x, e1.z) || 1;
  const l2 = Math.hypot(e2.x, e2.z) || 1;
  return [
    { x: -e1.z / l1, z: e1.x / l1 },
    { x: -e2.z / l2, z: e2.x / l2 }
  ];
}
function projectPoly(corners, axis) {
  let min = Infinity;
  let max = -Infinity;
  for (const c of corners) {
    const p = c.x * axis.x + c.z * axis.z;
    if (p < min) min = p;
    if (p > max) max = p;
  }
  return [min, max];
}
function satMTV(polyA, polyB) {
  const axes = [...getAxes(polyA), ...getAxes(polyB)];
  let minOverlap = Infinity;
  let bestAxis = { x: 0, z: 0 };
  for (const axis of axes) {
    const [minA, maxA] = projectPoly(polyA, axis);
    const [minB, maxB] = projectPoly(polyB, axis);
    const overlap = Math.min(maxA, maxB) - Math.max(minA, minB);
    if (overlap <= 0) return null;
    if (overlap < minOverlap) {
      minOverlap = overlap;
      bestAxis = axis;
    }
  }
  const cAx = (polyA[0].x + polyA[1].x + polyA[2].x + polyA[3].x) * 0.25;
  const cAz = (polyA[0].z + polyA[1].z + polyA[2].z + polyA[3].z) * 0.25;
  const cBx = (polyB[0].x + polyB[1].x + polyB[2].x + polyB[3].x) * 0.25;
  const cBz = (polyB[0].z + polyB[1].z + polyB[2].z + polyB[3].z) * 0.25;
  const dir = (cAx - cBx) * bestAxis.x + (cAz - cBz) * bestAxis.z;
  const sign = dir < 0 ? -1 : 1;
  return { x: bestAxis.x * sign * minOverlap, z: bestAxis.z * sign * minOverlap, depth: minOverlap };
}
// One ordered set of finish conditions drives both the HUD and win detection.
function parkingFinishHint(s, headingErrorRad) {
  if (!s.allCornersIn) return null;
  if (s.headingErrDeg > 13) {
    if (s.headingErrDeg >= 90) return "parkWrongWay";
    return headingErrorRad > 0 ? "parkAlignLeft" : "parkAlignRight";
  }
  if (Math.abs(s.speed) >= 0.08) return "parkStop";
  if (!s.handbrake && !(s.transmission === "auto" && s.gear === "P")) {
    return s.transmission === "auto" ? "parkSecureAuto" : "parkSecureManual";
  }
  return null;
}
function normalizeAngle(rad) {
  let a = rad;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}
function getGroundHeight(challenge, _x, z) {
  if (challenge.slopeGrade === 0) return 0;
  return -z * challenge.slopeGrade;
}
var VehiclePhysics = class {
  state;
  vehicle;
  challenge;
  callbacks;
  contactCooldowns = /* @__PURE__ */ new Map();
  constructor(vehicle, challenge, transmission, forgivingClutch, callbacks = {}) {
    this.vehicle = vehicle;
    this.challenge = challenge;
    this.callbacks = callbacks;
    this.state = this.createInitialState(transmission, forgivingClutch);
    this.updateSurfaceAndBay();
  }
  capturePracticeState() {
    return {
      car: { ...this.state, cornersInBay: [...this.state.cornersInBay] },
      cooldowns: [...this.contactCooldowns]
    };
  }
  restorePracticeState(snapshot) {
    this.state = { ...snapshot.car, cornersInBay: [...snapshot.car.cornersInBay] };
    this.contactCooldowns = new Map(snapshot.cooldowns);
  }
  createInitialState(transmission, forgivingClutch) {
    const { x, z, yaw } = this.challenge.spawn;
    const y = getGroundHeight(this.challenge, x, z);
    const startOnSlope = Math.abs(this.challenge.slopeGrade) > 0.01;
    return {
      x,
      y,
      z,
      yaw,
      pitch: 0,
      roll: 0,
      speed: 0,
      steerAngle: 0,
      wheelSpin: 0,
      transmission,
      forgivingClutch,
      gear: transmission === "auto" ? "D" : "N",
      rpm: 850,
      stalled: false,
      handbrake: startOnSlope,
      // Start with handbrake on slopes so player doesn't roll immediately!
      throttle: 0,
      brake: 0,
      clutch: 0,
      contacts: 0,
      steeringCuts: 0, steerCutSign: 0, stalls: 0,
      lastContactId: null,
      contactFlash: 0,
      cornersInBay: [false, false, false, false],
      allCornersIn: false,
      headingErrDeg: 90,
      centerErrM: 10,
      accuracyPct: 0,
      parkReady: false,
      parkingHint: null
    };
  }
  reset(vehicle, challenge, transmission, forgivingClutch) {
    this.vehicle = vehicle;
    this.challenge = challenge;
    this.contactCooldowns.clear();
    this.state = this.createInitialState(transmission, forgivingClutch);
    this.updateSurfaceAndBay();
  }
  setTransmission(mode, forgivingClutch) {
    this.state.transmission = mode;
    if (typeof forgivingClutch === "boolean") {
      this.state.forgivingClutch = forgivingClutch;
    }
    this.state.stalled = false;
    this.state.rpm = 850;
    this.state.gear = mode === "auto" ? "D" : "N";
  }
  toggleHandbrake(force) {
    const next = typeof force === "boolean" ? force : !this.state.handbrake;
    if (next !== this.state.handbrake) {
      this.state.handbrake = next;
      this.callbacks.onHandbrakeToggle?.(next);
    }
  }
  restartIgnition() {
    if (this.state.stalled) {
      this.state.stalled = false;
      this.state.rpm = 950;
      if (this.state.transmission === "manual" && this.state.gear !== "N" && this.state.clutch < 0.5) {
        this.state.gear = "N";
      }
    }
  }
  shiftGear(target, liveClutch) {
    const s = this.state;
    if (s.gear === target) return true;
    if (s.transmission === "auto") {
      const valid = ["P", "R", "N", "D"];
      if (!valid.includes(target)) return false;
      if (Math.abs(s.speed) > 0.6 && (target === "P" || target === "R" && s.speed > 0.4 || target === "D" && s.speed < -0.4)) {
        this.callbacks.onShiftRejected?.("need_brake");
        return false;
      }
      s.gear = target;
      this.callbacks.onShiftSuccess?.(target);
      return true;
    }
    const validM = ["R", "N", "1", "2", "3", "4", "5"];
    if (!validM.includes(target)) return false;
    if (target === "R" && s.speed > 0.35) {
      this.callbacks.onShiftRejected?.("rev_lockout");
      return false;
    }
    const effectiveClutch = Math.max(s.clutch, liveClutch ?? 0);
    const requiredClutch = target === "N" ? 0.35 : 0.62;
    if (effectiveClutch < requiredClutch) {
      this.callbacks.onShiftRejected?.("need_clutch");
      return false;
    }
    s.gear = target;
    this.callbacks.onShiftSuccess?.(target);
    return true;
  }
  placeVehicle(x, z, yaw) {
    this.state.x = x;
    this.state.z = z;
    this.state.yaw = yaw;
    this.state.speed = 0;
    this.updateSurfaceAndBay();
  }
  step(dt, input) {
    const s = this.state;
    const v = this.vehicle;
    if (s.contactFlash > 0) s.contactFlash = Math.max(0, s.contactFlash - dt * 2.2);
    for (const [id, rem] of this.contactCooldowns.entries()) {
      if (rem - dt <= 0) this.contactCooldowns.delete(id);
      else this.contactCooldowns.set(id, rem - dt);
    }
    s.throttle = Math.max(0, Math.min(1, input.throttle));
    s.brake = Math.max(0, Math.min(1, input.brake));
    s.clutch = s.transmission === "manual" ? Math.max(0, Math.min(1, input.clutch)) : 0;
    const steerRate = 2.6;
    if (input.wheelTarget !== null) {
      const targetAngle = Math.max(-1, Math.min(1, input.wheelTarget)) * v.maxSteerRad;
      const diff = targetAngle - s.steerAngle;
      const maxDelta = steerRate * 1.6 * dt;
      s.steerAngle += Math.max(-maxDelta, Math.min(maxDelta, diff));
    } else if (Math.abs(input.steerInput) > 0.01) {
      s.steerAngle += input.steerInput * steerRate * dt;
      s.steerAngle = Math.max(-v.maxSteerRad, Math.min(v.maxSteerRad, s.steerAngle));
    } else {
      const rollingFactor = Math.min(1, Math.abs(s.speed) / 2.2);
      if (rollingFactor > 0.02) {
        const recenter = 1.9 * rollingFactor * dt * (input.wheelReturnScale ?? 1);
        if (Math.abs(s.steerAngle) <= recenter) s.steerAngle = 0;
        else s.steerAngle -= Math.sign(s.steerAngle) * recenter;
      }
    }
    const slopeSin = this.challenge.slopeGrade / Math.sqrt(1 + this.challenge.slopeGrade * this.challenge.slopeGrade);
    const slopeAccel = -9.81 * slopeSin * Math.cos(s.yaw);
    let driveAccel = 0;
    const isAutoPark = s.transmission === "auto" && s.gear === "P";
    if (s.transmission === "auto") {
      s.stalled = false;
      const gear = s.gear;
      if (gear === "D") {
        const creep = s.handbrake ? 0 : 1.05 * Math.max(0, 1 - s.speed / 1.9);
        const speedLim = Math.max(0, 1 - s.speed / v.maxForwardSpeed);
        driveAccel = (creep + s.throttle * v.accelForce) * speedLim;
        s.rpm = 820 + Math.abs(s.speed) * 260 + s.throttle * 1800;
      } else if (gear === "R") {
        const creep = s.handbrake ? 0 : -0.92 * Math.max(0, 1 - Math.abs(s.speed) / 1.45);
        const speedLim = Math.max(0, 1 - Math.abs(s.speed) / v.maxReverseSpeed);
        driveAccel = (creep - s.throttle * v.accelForce * 0.72) * speedLim;
        s.rpm = 840 + Math.abs(s.speed) * 320 + s.throttle * 1650;
      } else {
        driveAccel = 0;
        s.rpm = 800 + s.throttle * 2600;
      }
    } else {
      const gear = s.gear;
      const ratio = MANUAL_RATIOS[gear];
      if (s.stalled) {
        s.rpm = Math.max(0, s.rpm - 1800 * dt);
        driveAccel = 0;
      } else if (gear === "N" || ratio === 0) {
        const targetRpm = 850 + s.throttle * 3800;
        s.rpm += (targetRpm - s.rpm) * Math.min(1, dt * 8);
        driveAccel = 0;
      } else {
        const pedalRelease = 1 - s.clutch;
        const {start:biteStart,end:biteEnd} = clutchTravel(s.forgivingClutch);
        const engagement = Math.max(0, Math.min(1, (pedalRelease - biteStart) / (biteEnd - biteStart)));
        const dir = Math.sign(ratio);
        const absRatio = Math.abs(ratio);
        const wheelRpm = Math.max(0, s.speed * dir * absRatio * 145);
        const freeRpm = 850 + s.throttle * 4200;
        const targetRpm = freeRpm * (1 - engagement * 0.88) + wheelRpm * (engagement * 0.88);
        const idleTorque = s.forgivingClutch ? 1.35 : 0.78;
        const loadDrag = engagement * Math.max(0, 1 - Math.abs(s.speed) / 2.2) * (s.handbrake || s.brake > 0.35 ? 2.1 : 1);
        s.rpm += (targetRpm - s.rpm) * Math.min(1, dt * 7.5);
        if (engagement > 0.65 && Math.abs(s.speed) < 0.75) {
          const throttleSupport = s.throttle * (s.forgivingClutch ? 1400 : 1050);
          const stallPull = (engagement - 0.55) * (s.forgivingClutch ? 950 : 1380) * loadDrag - throttleSupport;
          if (stallPull > 0) {
            s.rpm -= stallPull * dt;
          }
        }
        if (s.rpm < 450) {
          s.stalled = true;
          s.stalls += 1;
          s.rpm = 0;
          this.callbacks.onStall?.();
        } else {
          const maxGearSpeed = (dir > 0 ? v.maxForwardSpeed : v.maxReverseSpeed) * (3.4 / absRatio);
          const cappedMax = Math.min(dir > 0 ? v.maxForwardSpeed : v.maxReverseSpeed, maxGearSpeed);
          const speedRatio = Math.abs(s.speed) / Math.max(0.5, cappedMax);
          const speedLim = Math.max(0, 1 - speedRatio);
          const torque = (idleTorque * (s.rpm > 650 ? 1 : 0.4) + s.throttle * v.accelForce * (absRatio / 3)) * engagement;
          driveAccel = dir * torque * speedLim;
        }
      }
    }
    let netAccel = driveAccel + slopeAccel;
    const brakeDecel = s.brake * v.brakeForce + (s.handbrake ? v.brakeForce * 1.15 : 0) + (isAutoPark ? v.brakeForce * 1.4 : 0);
    const rollingDrag = 0.45 + 0.04 * Math.abs(s.speed);
    let nextSpeed = s.speed + netAccel * dt;
    const totalResist = (brakeDecel + rollingDrag) * dt;
    if (Math.abs(nextSpeed) <= totalResist) {
      nextSpeed = 0;
    } else {
      nextSpeed -= Math.sign(nextSpeed) * totalResist;
    }
    nextSpeed = Math.max(-v.maxReverseSpeed, Math.min(v.maxForwardSpeed, nextSpeed));
    s.speed = nextSpeed;
    const ds = s.speed * dt;
    if (Math.abs(ds) > 1e-6) {
      countSteering(s,s.steerAngle,Math.abs(s.speed)>.16);
      const angularRate = Math.tan(s.steerAngle) / v.wheelbase;
      const dyaw = ds * angularRate;
      const midYaw = s.yaw + dyaw * 0.5;
      s.x += -Math.sin(midYaw) * ds;
      s.z += -Math.cos(midYaw) * ds;
      s.yaw = normalizeAngle(s.yaw + dyaw);
      s.wheelSpin += ds / 0.34;
    }
    this.resolveCollisions();
    this.updateSurfaceAndBay();
  }
  resolveCollisions() {
    const s = this.state;
    const v = this.vehicle;
    const bounds = this.challenge.lotBounds;
    const margin = Math.min(v.width, v.length) * 0.45;
    const atBoundary=s.x<bounds.minX+margin||s.x>bounds.maxX-margin||s.z<bounds.minZ+margin||s.z>bounds.maxZ-margin;
    if(atBoundary&&!this.contactCooldowns.has("boundary")){
      this.contactCooldowns.set("boundary",.75);s.contacts++;s.lastContactId="boundary";s.contactFlash=1;
      this.callbacks.onContact?.("boundary",Math.abs(s.speed));
    }
    if (s.x < bounds.minX + margin) {
      s.x = bounds.minX + margin;
      s.speed *= -0.1;
    } else if (s.x > bounds.maxX - margin) {
      s.x = bounds.maxX - margin;
      s.speed *= -0.1;
    }
    if (s.z < bounds.minZ + margin) {
      s.z = bounds.minZ + margin;
      s.speed *= -0.1;
    } else if (s.z > bounds.maxZ - margin) {
      s.z = bounds.maxZ - margin;
      s.speed *= -0.1;
    }
    for (const obs of [...this.challenge.obstacles,...(this.traffic?[this.traffic]:[])]) {
      const carPoly = getBoxCorners2D(s.x, s.z, v.width * 0.96, v.length * 0.97, s.yaw);
      const obsPoly = getBoxCorners2D(obs.x, obs.z, obs.width, obs.length, obs.yaw);
      const mtv = satMTV(carPoly, obsPoly);
      if (mtv && mtv.depth > 2e-3) {
        s.x += mtv.x;
        s.z += mtv.z;
        const impactSpeed = Math.abs(s.speed);
        s.speed *= -0.12;
        if (Math.abs(s.speed) < 0.15) s.speed = 0;
        if (!this.contactCooldowns.has(obs.id)) {
          this.contactCooldowns.set(obs.id, 0.75);
          s.contacts += 1;
          s.lastContactId = obs.id;
          s.contactFlash = 1;
          this.callbacks.onContact?.(obs.id, impactSpeed);
        }
      }
    }
  }
  updateSurfaceAndBay() {
    const s = this.state;
    const v = this.vehicle;
    const bay = this.challenge.bay;
    s.y = getGroundHeight(this.challenge, s.x, s.z);
    if (Math.abs(this.challenge.slopeGrade) > 1e-4) {
      const gradeAngle = Math.atan(this.challenge.slopeGrade);
      s.pitch = gradeAngle * Math.cos(s.yaw);
      s.roll = -gradeAngle * Math.sin(s.yaw);
    } else {
      s.pitch = 0;
      s.roll = 0;
    }
    const carCorners = getBoxCorners2D(s.x, s.z, v.width, v.length, s.yaw);
    const fx = -Math.sin(bay.yaw);
    const fz = -Math.cos(bay.yaw);
    const rx = Math.cos(bay.yaw);
    const rz = -Math.sin(bay.yaw);
    const halfW = bay.width * 0.5;
    const halfL = bay.length * 0.5;
    let inCount = 0;
    const flags = [false, false, false, false];
    for (let i = 0; i < 4; i++) {
      const dx = carCorners[i].x - bay.x;
      const dz = carCorners[i].z - bay.z;
      const localRight = dx * rx + dz * rz;
      const localFwd = dx * fx + dz * fz;
      const inside = Math.abs(localRight) <= halfW && Math.abs(localFwd) <= halfL;
      flags[i] = inside;
      if (inside) inCount++;
    }
    s.cornersInBay = flags;
    s.allCornersIn = inCount === 4;
    let headingErrorRad = normalizeAngle(bay.yaw - s.yaw);
    if (bay.anyDirection) {
      const altError = normalizeAngle(bay.yaw + Math.PI - s.yaw);
      if (Math.abs(altError) < Math.abs(headingErrorRad)) headingErrorRad = altError;
    }
    s.headingErrDeg = Math.abs(headingErrorRad) * 180 / Math.PI;
    s.centerErrM = Math.hypot(s.x - bay.x, s.z - bay.z);
    const headingScore = Math.max(0, 1 - s.headingErrDeg / 16);
    const centerScore = Math.max(0, 1 - s.centerErrM / 1.2);
    const cornerRatio = inCount / 4;
    s.accuracyPct = Math.round((headingScore * 0.45 + centerScore * 0.35 + cornerRatio * 0.2) * 100);
    s.parkingHint = parkingFinishHint(s, headingErrorRad);
    s.parkReady = s.allCornersIn && s.parkingHint === null;
  }
  computeMedal() {
    const s = this.state;
    return medalFor(s);
  }
};

// Snapshots use simulation time, so a paused tab does not fill the buffer.
const REWIND_SECONDS = 3;
class PracticeHistory {
  time = 0;
  frames = [];
  reset(physics = null) {
    this.time = 0;
    this.frames = physics ? [{ time: 0, snapshot: physics.capturePracticeState() }] : [];
  }
  advance(dt, physics) {
    this.time += dt;
    const previous = this.frames.at(-1);
    if (!previous || this.time - previous.time >= 1 / 60 - 1e-9) {
      this.frames.push({ time: this.time, snapshot: physics.capturePracticeState() });
    }
    // Keep the last sample before the target as well as everything after it.
    while (this.frames.length > 1 && this.frames[1].time <= this.time - REWIND_SECONDS + 1e-9) {
      this.frames.shift();
    }
  }
  canRewind() {
    return !!this.frames.length && this.time - this.frames[0].time >= REWIND_SECONDS - 1e-9;
  }
  rewind(physics) {
    if (!this.canRewind()) return false;
    const frame = this.frames[0];
    physics.restorePracticeState(frame.snapshot);
    this.time = frame.time;
    this.frames.length = 1;
    return true;
  }
}

// src/platform.ts
var SAVE_KEY = "hk_parking_diary_v1";
var DEFAULT_SAVE = {
  schemaVersion: 1,
  lang: "zh",
  transmission: "auto",
  forgivingClutch: true,
  wheelSensitivity: "normal",
  wheelReturn: "normal",
  muted: false,
  parkingAssists: true, masterPasses: {}, oneTakePasses: {},
  medals: {},
  bestAccuracy: {},
  lastChallengeId: "lok_fu_1",
  lastVehicleId: null
};
var memFallback = /* @__PURE__ */ new Map();
function cloneDefault() {
  return {
    ...DEFAULT_SAVE,
    medals: {}, masterPasses: {}, oneTakePasses: {},
    bestAccuracy: {}
  };
}
async function loadSave() {
  try {
    const storage = window.pillowfort?.storage;
    let raw = null;
    if (storage) {
      raw = await Promise.race([
        storage.get(SAVE_KEY, void 0),
        new Promise((resolve) => setTimeout(() => resolve(null), 600))
      ]);
    } else if (memFallback.has(SAVE_KEY)) {
      raw = memFallback.get(SAVE_KEY);
    } else {
      try {
        const str = window.localStorage.getItem(SAVE_KEY);
        if (str) raw = JSON.parse(str);
      } catch {
      }
    }
    if (!raw || typeof raw !== "object") return cloneDefault();
    const obj = raw;
    return {
      ...cloneDefault(),
      lang: obj.lang === "en" ? "en" : "zh",
      transmission: obj.transmission === "manual" ? "manual" : "auto",
      forgivingClutch: typeof obj.forgivingClutch === "boolean" ? obj.forgivingClutch : true,
      wheelSensitivity:wheelSensitivity(obj.wheelSensitivity),
      wheelReturn:wheelReturn(obj.wheelReturn),
      muted: Boolean(obj.muted),
      parkingAssists: obj.parkingAssists!==false,
      masterPasses: obj.masterPasses&&typeof obj.masterPasses==="object"?{...obj.masterPasses}:{},
      oneTakePasses: obj.oneTakePasses&&typeof obj.oneTakePasses==="object"?{...obj.oneTakePasses}:{},
      medals: obj.medals && typeof obj.medals === "object" ? { ...obj.medals } : {},
      bestAccuracy: obj.bestAccuracy && typeof obj.bestAccuracy === "object" ? { ...obj.bestAccuracy } : {},
      lastChallengeId: typeof obj.lastChallengeId === "string" && obj.lastChallengeId.length > 0 ? obj.lastChallengeId : DEFAULT_SAVE.lastChallengeId,
      lastVehicleId: typeof obj.lastVehicleId === "string" && Object.hasOwn(VEHICLES,obj.lastVehicleId) ? obj.lastVehicleId : null
    };
  } catch {
    return cloneDefault();
  }
}
function persistSave(data) {
  memFallback.set(SAVE_KEY, data);
  const storage = window.pillowfort?.storage;
  if (storage) {
    storage.set(SAVE_KEY, data).catch(() => {
    });
  } else {
    try {
      window.localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch {
    }
  }
}
function registerAutoSave(getData) {
  const storage = window.pillowfort?.storage;
  if (storage?.onAutoSave) {
    return storage.onAutoSave(
      () => ({
        [SAVE_KEY]: getData()
      }),
      { intervalMs: 12e3 }
    );
  }
  return () => {
  };
}

// src/sceneBuilder.ts
import * as THREE2 from "three";
import { makeVehicle, enrichCockpit, dressLocation, disposeDressing } from "./visuals.mjs?v=fleet24-1";
var SceneBuilder = class {
  texLoader = new THREE2.TextureLoader();
  textures;
  stripeTex;
  baySignTexCache = /* @__PURE__ */ new Map();
  constructor() {
    const loadTile = (path, rx, ry) => {
      const tex = this.texLoader.load(path);
      tex.colorSpace = THREE2.SRGBColorSpace;
      tex.wrapS = THREE2.RepeatWrapping;
      tex.wrapT = THREE2.RepeatWrapping;
      tex.repeat.set(rx, ry);
      tex.anisotropy = 4;
      return tex;
    };
    this.textures = {
      asphalt: loadTile("./asphalt_wet.webp", 10, 14),
      concreteFloor: loadTile("./concrete_floor.webp", 8, 12),
      concreteWall: loadTile("./concrete_wall.webp", 6, 2),
      paving: loadTile("./paving_blocks.webp", 2, 16)
    };
    this.stripeTex = this.createHazardStripeTexture();
  }
  createHazardStripeTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#e6b832";
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = "#1f2328";
    for (let i = -256; i < 512; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 32, 0);
      ctx.lineTo(i - 224, 256);
      ctx.lineTo(i - 256, 256);
      ctx.closePath();
      ctx.fill();
    }
    const tex = new THREE2.CanvasTexture(c);
    tex.colorSpace = THREE2.SRGBColorSpace;
    tex.wrapS = THREE2.RepeatWrapping;
    tex.wrapT = THREE2.RepeatWrapping;
    return tex;
  }
  createSignTexture(sign) {
    const key = `${sign.textZh}|${sign.textEn}|${sign.bg}|${sign.fg}`;
    const cached = this.baySignTexCache.get(key);
    if (cached) return cached;
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 144;
    const ctx = c.getContext("2d");
    const bg = sign.bg ?? "#f8f4e8";
    const fg = sign.fg ?? "#182026";
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 144);
    ctx.strokeStyle = fg;
    ctx.lineWidth = 10;
    ctx.strokeRect(8, 8, 496, 128);
    ctx.lineWidth = 3;
    ctx.strokeRect(18, 18, 476, 108);
    ctx.fillStyle = fg;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = 'bold 42px "PingFang HK", "Noto Sans TC", "Microsoft JhengHei", sans-serif';
    ctx.fillText(sign.textZh, 256, 56);
    ctx.font = 'bold 22px "SpaceMono", monospace, sans-serif';
    ctx.fillText(sign.textEn, 256, 104);
    const tex = new THREE2.CanvasTexture(c);
    tex.colorSpace = THREE2.SRGBColorSpace;
    this.baySignTexCache.set(key, tex);
    return tex;
  }
  createBayFloorTexture(labelZh, labelEn) {
    const key = `bay|${labelZh}|${labelEn}`;
    const cached = this.baySignTexCache.get(key);
    if (cached) return cached;
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 1024;
    const ctx = c.getContext("2d");
    ctx.clearRect(0, 0, 512, 1024);
    ctx.fillStyle = "rgba(56, 196, 128, 0.16)";
    ctx.fillRect(16, 16, 480, 992);
    ctx.strokeStyle = "#f8f3dc";
    ctx.lineWidth = 22;
    ctx.strokeRect(18, 18, 476, 988);
    ctx.strokeStyle = "#4be39a";
    ctx.lineWidth = 14;
    const corner = 72;
    const drawCorner = (x, y, dx, dy) => {
      ctx.beginPath();
      ctx.moveTo(x + dx * corner, y);
      ctx.lineTo(x, y);
      ctx.lineTo(x, y + dy * corner);
      ctx.stroke();
    };
    drawCorner(36, 36, 1, 1);
    drawCorner(476, 36, -1, 1);
    drawCorner(36, 988, 1, -1);
    drawCorner(476, 988, -1, -1);
    ctx.fillStyle = "rgba(248, 243, 220, 0.92)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 170px sans-serif";
    ctx.fillText("P", 256, 420);
    ctx.font = 'bold 48px "PingFang HK", "Noto Sans TC", sans-serif';
    ctx.fillText(labelZh, 256, 600);
    ctx.font = "bold 34px monospace";
    ctx.fillText(labelEn, 256, 668);
    ctx.strokeStyle = "rgba(248, 243, 220, 0.85)";
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(186, 200);
    ctx.lineTo(256, 128);
    ctx.lineTo(326, 200);
    ctx.stroke();
    const tex = new THREE2.CanvasTexture(c);
    tex.colorSpace = THREE2.SRGBColorSpace;
    this.baySignTexCache.set(key, tex);
    return tex;
  }
  async buildPlayerRig(spec) {
    const root = new THREE2.Group();
    const exteriorGroup = makeVehicle(spec);
    const cockpitGroup = new THREE2.Group();
    const dashMat = new THREE2.MeshStandardMaterial({ color: spec.dashColor, roughness: 0.72, metalness: 0.1 });
    const trimMat = new THREE2.MeshStandardMaterial({ color: 1448478, roughness: 0.65 });
    const dialMat = new THREE2.MeshStandardMaterial({
      color: 1778732,
      emissive: 3897964,
      emissiveIntensity: 0.45,
      roughness: 0.3
    });
    const dashW = spec.width * 0.84;
    const dash = new THREE2.Mesh(new THREE2.BoxGeometry(dashW, 0.24, 0.38), dashMat);
    dash.position.set(0, spec.dashY, spec.dashZ);
    cockpitGroup.add(dash);
    const binnacle = new THREE2.Mesh(new THREE2.BoxGeometry(0.46, 0.15, 0.26), trimMat);
    binnacle.position.set(spec.driverEye.x, spec.dashY + 0.15, spec.dashZ + 0.02);
    cockpitGroup.add(binnacle);
    const dialFace = new THREE2.Mesh(new THREE2.PlaneGeometry(0.36, 0.09), dialMat);
    dialFace.position.set(spec.driverEye.x, spec.dashY + 0.15, spec.dashZ + 0.16);
    cockpitGroup.add(dialFace);
    const steeringWheel = new THREE2.Group();
    steeringWheel.position.set(spec.driverEye.x, spec.dashY + 0.08, spec.dashZ + 0.26);
    steeringWheel.rotation.x = -0.34;
    const wheelRadius = spec.id === "bus" || spec.id === "truck" ? 0.21 : 0.165;
    const rim = new THREE2.Mesh(
      new THREE2.TorusGeometry(wheelRadius, 0.018, 10, 28),
      new THREE2.MeshStandardMaterial({ color: 1975080, roughness: 0.55 })
    );
    steeringWheel.add(rim);
    const topMark = new THREE2.Mesh(
      new THREE2.BoxGeometry(0.028, 0.024, 0.024),
      new THREE2.MeshStandardMaterial({ color: 15115058, roughness: 0.4 })
    );
    topMark.position.set(0, wheelRadius, 0);
    steeringWheel.add(topMark);
    const spokeH = new THREE2.Mesh(new THREE2.BoxGeometry(wheelRadius * 1.85, 0.026, 0.016), trimMat);
    const spokeV = new THREE2.Mesh(new THREE2.BoxGeometry(0.028, wheelRadius * 0.9, 0.016), trimMat);
    spokeV.position.y = -wheelRadius * 0.45;
    const hub = new THREE2.Mesh(
      new THREE2.CylinderGeometry(0.048, 0.048, 0.026, 16),
      new THREE2.MeshStandardMaterial({ color: spec.accentColor, roughness: 0.4 })
    );
    hub.rotation.x = Math.PI / 2;
    steeringWheel.add(spokeH, spokeV, hub);
    cockpitGroup.add(steeringWheel);
    const stalk = new THREE2.Mesh(new THREE2.BoxGeometry(0.03, 0.1, 0.03), trimMat);
    stalk.position.set(0, spec.driverEye.y + 0.18, spec.dashZ + 0.08);
    cockpitGroup.add(stalk);
    enrichCockpit(cockpitGroup,spec);
    root.add(exteriorGroup);
    root.add(cockpitGroup);
    return { root, exteriorGroup, cockpitGroup, steeringWheel, spec };
  }
  buildEnvironment(scene, challenge) {
    const envGroup = new THREE2.Group();
    const { skyColor, fogColor, fogNear, fogFar, hemiSky, hemiGnd, hemiInt, sunColor, sunInt, sunPos } = this.getLightingPreset(challenge.lighting);
    scene.background = new THREE2.Color(skyColor);
    scene.fog = new THREE2.Fog(fogColor, fogNear, fogFar);
    const hemi = new THREE2.HemisphereLight(hemiSky, hemiGnd, hemiInt);
    envGroup.add(hemi);
    const sunLight = new THREE2.DirectionalLight(sunColor, sunInt);
    sunLight.position.set(sunPos[0], sunPos[1], sunPos[2]);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 75;
    const d = 22;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -3e-4;
    sunLight.shadow.normalBias = .016;
    envGroup.add(sunLight);
    envGroup.add(sunLight.target);
    const isIndoor = challenge.locationId === "lok_fu";
    const isWet = challenge.lighting === "wet_night" || challenge.locationId === "west_kowloon" || challenge.locationId === "sham_shui_po";
    const groundTex = isIndoor ? this.textures.concreteFloor : this.textures.asphalt;
    const groundMat = new THREE2.MeshStandardMaterial({
      map: groundTex,
      roughness: challenge.lighting === "wet_night" ? 0.24 : isWet ? 0.42 : 0.72,
      metalness: challenge.lighting === "wet_night" ? 0.22 : 0.06,
      color: challenge.lighting === "wet_night" ? 10395576 : 16777215
    });
    const groundW = 54;
    const groundL = 56;
    const groundGeo = new THREE2.PlaneGeometry(groundW, groundL, 1, 1);
    groundGeo.rotateX(-Math.PI / 2);
    const ground = new THREE2.Mesh(groundGeo, groundMat);
    ground.receiveShadow = true;
    if (Math.abs(challenge.slopeGrade) > 1e-4) {
      ground.rotation.x = Math.atan(challenge.slopeGrade);
    }
    envGroup.add(ground);
    const bayTex = this.createBayFloorTexture(challenge.bay.labelZh, challenge.bay.labelEn);
    const bayMat = new THREE2.MeshBasicMaterial({
      map: bayTex,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2
    });
    const bayGeo = new THREE2.PlaneGeometry(challenge.bay.width, challenge.bay.length);
    bayGeo.rotateX(-Math.PI / 2);
    const bayMesh = new THREE2.Mesh(bayGeo, bayMat);
    const bayY = getGroundHeight(challenge, challenge.bay.x, challenge.bay.z) + 0.03;
    bayMesh.position.set(challenge.bay.x, bayY, challenge.bay.z);
    if (Math.abs(challenge.slopeGrade) > 1e-4) {
      const gradeAngle = Math.atan(challenge.slopeGrade);
      bayMesh.rotation.order = "YXZ";
      bayMesh.rotation.y = challenge.bay.yaw;
      bayMesh.rotation.x = gradeAngle * Math.cos(challenge.bay.yaw);
      bayMesh.rotation.z = -gradeAngle * Math.sin(challenge.bay.yaw);
    } else {
      bayMesh.rotation.y = challenge.bay.yaw;
    }
    envGroup.add(bayMesh);
    this.addRoadMarkings(envGroup, challenge);
    for (const obs of challenge.obstacles) {
      const mesh = this.createObstacleMesh(obs, challenge);
      envGroup.add(mesh);
    }
    for (const sign of challenge.signs) {
      envGroup.add(this.createSignMesh(sign, challenge));
    }
    dressLocation(envGroup,challenge,(x,z)=>getGroundHeight(challenge,x,z),(...args)=>this.addCustomSign(envGroup,...args));
    scene.add(envGroup);
    return { envGroup, sunLight };
  }
  getLightingPreset(mode) {
    switch (mode) {
      case "indoor":
        return {
          skyColor: 3883592,
          fogColor: 3883592,
          fogNear: 22,
          fogFar: 55,
          hemiSky: 16775404,
          hemiGnd: 6055020,
          hemiInt: 1.45,
          sunColor: 16054783,
          sunInt: 1.52,
          sunPos: [6, 14, 8]
        };
      case "dusk":
        return {
          skyColor: 14261094,
          fogColor: 13209443,
          fogNear: 28,
          fogFar: 95,
          hemiSky: 16766888,
          hemiGnd: 4542558,
          hemiInt: 1.4,
          sunColor: 16758635,
          sunInt: 2.6,
          sunPos: [18, 12, -16]
        };
      case "wet_night":
        return {
          skyColor: 1778740,
          fogColor: 2042171,
          fogNear: 18,
          fogFar: 62,
          hemiSky: 8166340,
          hemiGnd: 3883596,
          hemiInt: 1.25,
          // Keep well-lit so night curbs/cars stay super readable!
          sunColor: 16765324,
          sunInt: 1.9,
          sunPos: [-10, 16, 6]
        };
      case "morning_hill":
        return {
          skyColor: 10470616,
          fogColor: 11981535,
          fogNear: 26,
          fogFar: 85,
          hemiSky: 15398655,
          hemiGnd: 7039071,
          hemiInt: 1.5,
          sunColor: 16773846,
          sunInt: 2.6,
          sunPos: [14, 22, 10]
        };
      case "sheltered":
        return {
          skyColor: 10203839,
          fogColor: 10006201,
          fogNear: 26,
          fogFar: 80,
          hemiSky: 16054524,
          hemiGnd: 5791846,
          hemiInt: 1.45,
          sunColor: 16774110,
          sunInt: 2.1,
          sunPos: [-12, 18, 14]
        };
      case "freight":
        return {
          skyColor: 9416900,
          fogColor: 10336455,
          fogNear: 30,
          fogFar: 100,
          hemiSky: 15135480,
          hemiGnd: 5923430,
          hemiInt: 1.45,
          sunColor: 16773332,
          sunInt: 2.5,
          sunPos: [16, 22, -10]
        };
      default:
        return {
          skyColor: 10798812,
          fogColor: 11849952,
          fogNear: 28,
          fogFar: 90,
          hemiSky: 15923455,
          hemiGnd: 6974568,
          hemiInt: 1.55,
          sunColor: 16774624,
          sunInt: 2.5,
          sunPos: [14, 24, 12]
        };
    }
  }
  addRoadMarkings(envGroup, challenge) {
    const lineMat = new THREE2.MeshBasicMaterial({ color: 15788758 });
    const yellowMat = new THREE2.MeshBasicMaterial({ color: 15250732 });
    const gradeAngle = Math.atan(challenge.slopeGrade);
    for (let z = -12; z <= 12; z += 3.2) {
      const dash = new THREE2.Mesh(new THREE2.PlaneGeometry(0.14, 1.5), lineMat);
      dash.rotation.x = -Math.PI / 2 + gradeAngle;
      dash.position.set(0, getGroundHeight(challenge, 0, z) + 0.022, z);
      envGroup.add(dash);
    }
    if (challenge.locationId === "sham_shui_po" || challenge.locationId === "sai_ying_pun") {
      const yLine = new THREE2.Mesh(new THREE2.PlaneGeometry(0.12, 26), yellowMat);
      yLine.rotation.x = -Math.PI / 2 + gradeAngle;
      yLine.position.set(4.1, getGroundHeight(challenge, 4.1, 0) + 0.022, 0);
      envGroup.add(yLine);
    }
  }
  createObstacleMesh(obs, challenge) {
    const yBase = getGroundHeight(challenge, obs.x, obs.z);
    const group = new THREE2.Group();
    group.position.set(obs.x, yBase, obs.z);
    group.rotation.y = obs.yaw;
    if (obs.kind === "npc_car") {
      const mpv=obs.npcModel==="mpv";
      group.add(makeVehicle({id:mpv?"mpv":"sedan",width:obs.width,length:obs.length,height:obs.height,color:obs.color}));
      if (Math.abs(challenge.slopeGrade) > 1e-4) {
        const gradeAngle = Math.atan(challenge.slopeGrade);
        group.rotation.order = "YXZ";
        group.rotation.x = gradeAngle * Math.cos(obs.yaw);
        group.rotation.z = -gradeAngle * Math.sin(obs.yaw);
      }
      return group;
    }
    if (obs.kind === "pillar") {
      const topH = Math.max(0.5, obs.height - 1.15);
      const lower = new THREE2.Mesh(
        new THREE2.BoxGeometry(obs.width, 1.15, obs.length),
        new THREE2.MeshStandardMaterial({ map: this.stripeTex, roughness: 0.65 })
      );
      lower.position.y = 1.15 * 0.5;
      lower.castShadow = true;
      lower.receiveShadow = true;
      const upper = new THREE2.Mesh(
        new THREE2.BoxGeometry(obs.width, topH, obs.length),
        new THREE2.MeshStandardMaterial({ map: this.textures.concreteWall, roughness: 0.85 })
      );
      upper.position.y = 1.15 + topH * 0.5;
      upper.castShadow = true;
      upper.receiveShadow = true;
      group.add(lower, upper);
      return group;
    }
    if (obs.kind === "cone") {
      const base = new THREE2.Mesh(
        new THREE2.BoxGeometry(0.46, 0.06, 0.46),
        new THREE2.MeshStandardMaterial({ color: 2237995, roughness: 0.8 })
      );
      base.position.y = 0.03;
      const cone = new THREE2.Mesh(
        new THREE2.ConeGeometry(0.19, 0.68, 12),
        new THREE2.MeshStandardMaterial({ color: 15227428, roughness: 0.45 })
      );
      cone.position.y = 0.37;
      cone.castShadow = true;
      const band = new THREE2.Mesh(
        new THREE2.CylinderGeometry(0.085, 0.125, 0.14, 12),
        new THREE2.MeshStandardMaterial({ color: 16316661, emissive: 14540253, emissiveIntensity: 0.35 })
      );
      band.position.y = 0.44;
      group.add(base, cone, band);
      return group;
    }
    if (obs.kind === "railing") {
      const railMat = new THREE2.MeshStandardMaterial({ color: 14212320, roughness: 0.42, metalness: 0.5 });
      const topBar = new THREE2.Mesh(new THREE2.BoxGeometry(obs.width * 0.6, 0.07, obs.length), railMat);
      topBar.position.y = obs.height;
      const midBar = new THREE2.Mesh(new THREE2.BoxGeometry(obs.width * 0.5, 0.05, obs.length), railMat);
      midBar.position.y = obs.height * 0.55;
      group.add(topBar, midBar);
      const count = Math.max(2, Math.round(obs.length / 1.8));
      for (let i = 0; i <= count; i++) {
        const z = -obs.length * 0.5 + i / count * obs.length;
        const post = new THREE2.Mesh(new THREE2.BoxGeometry(0.08, obs.height, 0.08), railMat);
        post.position.set(0, obs.height * 0.5, z);
        post.castShadow = true;
        group.add(post);
      }
      return group;
    }
    if (obs.kind === "container") {
      const mat = new THREE2.MeshStandardMaterial({
        color: obs.color ?? 2908280,
        roughness: 0.58,
        metalness: 0.25
      });
      const box = new THREE2.Mesh(new THREE2.BoxGeometry(obs.width, obs.height, obs.length), mat);
      box.position.y = obs.height * 0.5;
      box.castShadow = true;
      box.receiveShadow = true;
      group.add(box);
      return group;
    }
    if (obs.kind === "dock") {
      const mat = new THREE2.MeshStandardMaterial({ map: this.textures.concreteWall, roughness: 0.85, color: 13157564 });
      const plat = new THREE2.Mesh(new THREE2.BoxGeometry(obs.width, obs.height, obs.length), mat);
      plat.position.y = obs.height * 0.5;
      plat.receiveShadow = true;
      plat.castShadow = true;
      const strip = new THREE2.Mesh(
        new THREE2.BoxGeometry(0.18, 0.24, obs.length),
        new THREE2.MeshStandardMaterial({ map: this.stripeTex, roughness: 0.6 })
      );
      strip.position.set(-obs.width * 0.5 - 0.02, obs.height - 0.14, 0);
      group.add(plat, strip);
      return group;
    }
    if (obs.kind === "curb") {
      const mat = new THREE2.MeshStandardMaterial({ map: this.textures.paving, roughness: 0.82 });
      const mesh = new THREE2.Mesh(new THREE2.BoxGeometry(obs.width, obs.height, obs.length), mat);
      mesh.position.y = obs.height * 0.5;
      mesh.receiveShadow = true;
      mesh.castShadow = true;
      if (Math.abs(challenge.slopeGrade) > 1e-4) {
        mesh.rotation.x = Math.atan(challenge.slopeGrade);
      }
      group.add(mesh);
      return group;
    }
    const wall = new THREE2.Mesh(
      new THREE2.BoxGeometry(obs.width, obs.height, obs.length),
      new THREE2.MeshStandardMaterial({ map: this.textures.concreteWall, roughness: 0.88 })
    );
    wall.position.y = obs.height * 0.5;
    wall.receiveShadow = true;
    wall.castShadow = true;
    group.add(wall);
    return group;
  }
  createSignMesh(sign, challenge) {
    const tex = this.createSignTexture(sign);
    const w = sign.width ?? 3.4;
    const h = sign.height ?? 0.85;
    const group = new THREE2.Group();
    const yBase = getGroundHeight(challenge, sign.x, sign.z);
    group.position.set(sign.x, yBase + sign.y, sign.z);
    group.rotation.y = sign.yaw;
    const board = new THREE2.Mesh(
      new THREE2.BoxGeometry(w, h, 0.08),
      new THREE2.MeshStandardMaterial({
        map: tex,
        roughness: 0.45,
        emissive: challenge.lighting === "wet_night" ? 4471332 : 0,
        emissiveIntensity: challenge.lighting === "wet_night" ? 0.5 : 0
      })
    );
    group.add(board);
    return group;
  }
  addCustomSign(env,key,title,sub,w,h,x,y,z,angle,style) {
    const sign={textZh:title,textEn:sub,bg:style?.bg,fg:style?.ink,width:w,height:h};
    const board=new THREE2.Mesh(
      new THREE2.BoxGeometry(w,h,.046),
      new THREE2.MeshStandardMaterial({map:this.createSignTexture(sign),emissive:0xffffff,emissiveMap:this.createSignTexture(sign),emissiveIntensity:style?.glow??.08,roughness:.57})
    );
    board.position.set(x,y,z);board.rotation.y=angle;env.add(board);
  }
};

// src/vehicles.ts
var VEHICLES = {
  hatchback: {
    id: "hatchback",
    modelPath: "./hatchback.glb",
    nameZh: "\u63ED\u80CC\u79C1\u5BB6\u8ECA",
    nameEn: "Compact Hatchback",
    descZh: "\u8EF8\u8DDD\u77ED\u3001\u8F49\u5F4E\u9748\u6D3B\uFF0C\u9069\u5408\u5C4B\u90A8\u7A84\u4F4D\u53CA\u8857\u908AS\u4F4D",
    descEn: "Short wheelbase & nimble lock for tight estate bays & S-slots",
    length: 3.96,
    width: 1.72,
    height: 1.5,
    wheelbase: 2.5,
    frontOverhang: 0.73,
    rearOverhang: 0.73,
    maxSteerRad: 0.64,
    // ~36.5 deg
    maxForwardSpeed: 10.5,
    maxReverseSpeed: 4.5,
    accelForce: 6.2,
    brakeForce: 11.5,
    mass: 1180,
    hasRearCam: false,
    driverEye: { x: 0.36, y: 1.24, z: 0.04 },
    leftMirrorPos: { x: -1.04, y: 1.02, z: -0.48 },
    rightMirrorPos: { x: 1.04, y: 1.02, z: -0.48 },
    centerMirrorPos: { x: 0, y: 1.32, z: -0.35 },
    leftMirrorYaw: 0.22,
    rightMirrorYaw: -0.22,
    centerMirrorPitch: -0.05,
    centerMirrorFov: 46,
    dashY: 0.78,
    dashZ: -0.58,
    dashColor: 2501682,
    accentColor: 5737635,
    hasReverseBeep: false
  },
  van: {
    id: "van",
    modelPath: "./van.glb",
    nameZh: "\u5BA2\u8CA8\u8ECA (\u8CA8Van)",
    nameEn: "HK Panel Cargo Van",
    descZh: "\u5E73\u982D\u5750\u59FF\u8996\u91CE\u9AD8\uFF0C\u8ECA\u8EAB\u65B9\u6B63\u9069\u5408\u659C\u5761\u53CA\u7A84\u5DF7",
    descEn: "High cab-over seating & boxy flanks for slopes and loading lanes",
    length: 4.68,
    width: 1.78,
    height: 1.96,
    wheelbase: 2.85,
    frontOverhang: 0.89,
    rearOverhang: 0.94,
    maxSteerRad: 0.62,
    maxForwardSpeed: 10,
    maxReverseSpeed: 4.2,
    accelForce: 5.4,
    brakeForce: 10.5,
    mass: 1850,
    hasRearCam: false,
    driverEye: { x: 0.44, y: 1.56, z: -1.25 },
    leftMirrorPos: { x: -1.08, y: 1.28, z: -1.66 },
    rightMirrorPos: { x: 1.08, y: 1.28, z: -1.66 },
    centerMirrorPos: { x: 0, y: 1.68, z: -1.55 },
    leftMirrorYaw: 0.2,
    rightMirrorYaw: -0.2,
    centerMirrorPitch: -0.07,
    centerMirrorFov: 48,
    dashY: 1.08,
    dashZ: -1.82,
    dashColor: 2830390,
    accentColor: 14212320,
    hasReverseBeep: false
  },
  minibus: {
    id: "minibus",
    modelPath: "./minibus.glb",
    nameZh: "\u7DA0\u9802\u5C08\u7DDA\u5C0F\u5DF4",
    nameEn: "Green-Roof Minibus",
    descZh: "\u9577\u8ECA\u8EAB\u914D\u5BEC\u95CA\u8ECA\u982D\uFF0C\u8F49\u5F4E\u9700\u9810\u7559\u5167\u8F2A\u5DEE",
    descEn: "Longer wheelbase with panoramic cab; watch inner rear wheel cut-in",
    length: 6.6,
    width: 2.04,
    height: 2.66,
    wheelbase: 3.8,
    frontOverhang: 1.35,
    rearOverhang: 1.45,
    maxSteerRad: 0.6,
    maxForwardSpeed: 9.5,
    maxReverseSpeed: 3.8,
    accelForce: 4.6,
    brakeForce: 9.8,
    mass: 3600,
    hasRearCam: false,
    driverEye: { x: 0.54, y: 1.88, z: -2.42 },
    leftMirrorPos: { x: -1.22, y: 1.56, z: -2.9 },
    rightMirrorPos: { x: 1.22, y: 1.56, z: -2.9 },
    centerMirrorPos: { x: 0, y: 2.08, z: -2.7 },
    leftMirrorYaw: 0.18,
    rightMirrorYaw: -0.18,
    centerMirrorPitch: -0.08,
    centerMirrorFov: 50,
    dashY: 1.35,
    dashZ: -2.92,
    dashColor: 2372394,
    accentColor: 1735234,
    hasReverseBeep: true
  },
  bus: {
    id: "bus",
    modelPath: "./bus.glb",
    nameZh: "\u96D9\u5C64\u5DF4\u58EB",
    nameEn: "Double-Decker Bus",
    descZh: "\u5DE8\u578B\u95CA\u73BB\u7483\u8ECA\u982D\uFF0C\u914D\u5099\u5408\u898F\u5012\u8ECA\u93E1\u982D\uFF0C\u9650\u9AD8\u5834\u5730\u7981\u5165",
    descEn: "Broad glazed nose & legal rear visibility cam; high clearance only",
    length: 10.4,
    width: 2.48,
    height: 4.22,
    wheelbase: 5.55,
    frontOverhang: 2.1,
    rearOverhang: 2.75,
    maxSteerRad: 0.65,
    maxForwardSpeed: 8.8,
    maxReverseSpeed: 3.2,
    accelForce: 3.7,
    brakeForce: 9,
    mass: 14500,
    hasRearCam: true,
    driverEye: { x: 0.72, y: 2.1, z: -4.45 },
    leftMirrorPos: { x: -1.48, y: 1.98, z: -5.12 },
    rightMirrorPos: { x: 1.48, y: 1.98, z: -5.12 },
    // Mounted high on rear exterior bulkhead pointing down-back
    centerMirrorPos: { x: 0, y: 3.3, z: 5.18 },
    leftMirrorYaw: 0.16,
    rightMirrorYaw: -0.16,
    centerMirrorPitch: -0.44,
    centerMirrorFov: 82,
    dashY: 1.54,
    dashZ: -4.96,
    dashColor: 2500138,
    accentColor: 14065213,
    hasReverseBeep: true
  },
  truck: {
    id: "truck",
    modelPath: "./truck.glb",
    nameZh: "\u91CD\u578B\u5BC6\u6597\u8CA8\u8ECA",
    nameEn: "Heavy Box Truck",
    descZh: "\u9AD8\u99D5\u99DB\u5BA4\u914D\u5BC6\u6597\u8CA8\u7BB1\uFF0C\u5584\u7528\u96D9\u5074\u93E1\u8207\u5012\u8ECA\u93E1\u982D\u57CB\u53F0",
    descEn: "High cab & rigid cargo box; rely on side mirrors + wide rear cam",
    length: 8.6,
    width: 2.42,
    height: 3.45,
    wheelbase: 4.9,
    frontOverhang: 1.55,
    rearOverhang: 2.15,
    maxSteerRad: 0.62,
    maxForwardSpeed: 8.8,
    maxReverseSpeed: 3.2,
    accelForce: 3.9,
    brakeForce: 9.2,
    mass: 11200,
    hasRearCam: true,
    driverEye: { x: 0.66, y: 2.3, z: -3.55 },
    leftMirrorPos: { x: -1.44, y: 2.12, z: -4.08 },
    rightMirrorPos: { x: 1.44, y: 2.12, z: -4.08 },
    // Mounted high on rear of cargo box pointing down-back at dock
    centerMirrorPos: { x: 0, y: 3.25, z: 4.3 },
    leftMirrorYaw: 0.16,
    rightMirrorYaw: -0.16,
    centerMirrorPitch: -0.48,
    centerMirrorFov: 84,
    dashY: 1.74,
    dashZ: -4.04,
    dashColor: 2305331,
    accentColor: 2650245,
    hasReverseBeep: true
  }
};
var VEHICLE_ORDER = ["hatchback", "van", "minibus", "bus", "truck"];
const extraFleet=expandParkingFleet(VEHICLES);
VEHICLE_ORDER.push(...Object.keys(extraFleet));
const freshStages=extraParkingStages(CHALLENGES);
for(const c of CHALLENGES){
  const old=c.allowedVehicles.slice();
  for(const v of Object.values(extraFleet)){
    if(old.includes(v.baseVehicle) && (!c.clearanceHeight||v.height<=c.clearanceHeight-.06) &&
       v.width<=c.bay.width-.19 && v.length<=c.bay.length-.26) c.allowedVehicles.push(v.id);
  }
}
CHALLENGES.push(...freshStages);

// src/ui.ts
var UIController = class {
  root;
  cb;
  input;
  pickerTab = "stage";
  // Dynamic elements cached for 60fps updates without innerHTML thrashing
  titleOverlay;
  hudLayer;
  statusBanner;
  displayedStatus = "";
  practiceTools;
  practiceRewindBtn;
  practiceWinRewindBtn;
  statusTimer = 0;
  mirrorHits;
  mirrorLabels;
  centerBadge;
  stageLabelEl;
  contactsEl;
  speedEl;
  rpmEl;
  gearReadoutEl;
  bayDots;
  wheelRotor;
  clutchPedal;
  brakePedal;
  throttlePedal;
  clutchBar;
  brakeBar;
  throttleBar;
  gearBoxEl;
  hbBtn;
  ignBtn;
  camBtn;
  muteBtn;
  langBtn;
  transHudBtn;
  pickerModal;
  helpModal;
  winModal;
  wheelPointerId = null;
  wheelCenter = { x: 0, y: 0 };
  wheelStartAngle = 0;
  wheelAccum = 0;
  wheelSensitivity = "normal";
  lastLang = "zh";
  lastTrans = "auto";
  lastGear = "D";
  lastVehicleId = "hatchback";
  lastChallengeId = "lok_fu_1";
  constructor(root, input, cb) {
    this.root = root;
    this.input = input;
    this.cb = cb;
    this.buildDOM();
  }
  buildDOM() {
    this.root.innerHTML = `
      <!-- TITLE OVERLAY -->
      <div id="title-overlay">
        <div class="title-top-bar">
          <div class="hk-street-sign">
            <h1 id="t-title">\u9999\u6E2F\u6CCA\u8ECA\u8A8C</h1>
            <div class="subtitle" id="t-sub">HONG KONG PARKING DIARY \xB7 RHD 3-MIRROR</div>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="hk-btn" id="t-lang-btn">EN / \u7E41</button>
            <button class="hk-btn" id="t-mute-btn">\u{1F50A}</button>
          </div>
        </div>

        <div class="title-bottom-dock">
          <div class="title-card">
            <div style="font-size:13px; color:#f7c768; font-weight:700;" id="t-current-stage"></div>
            <div style="font-size:12px; opacity:0.85; margin-top:3px;" id="t-inspired"></div>
            <div id="mode-note" style="font-size:12px;line-height:1.45;color:#fff1c1;margin:6px 0"></div><div class="title-card-row">
              <button class="hk-btn dark" id="t-trans-auto"></button>
              <button class="hk-btn dark" id="t-trans-manual"></button>
              <button class="hk-btn dark" id="t-forgiving-btn"></button>
            </div>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
            <button class="hk-btn amber" id="t-stages-btn" style="padding:12px 18px; font-size:15px;"></button>
            <button class="hk-btn dark" id="t-practice-btn" type="button"></button>
            <button class="hk-btn dark" id="t-master-btn" type="button"></button>
            <button class="hk-btn primary title-cta" id="t-start-btn" aria-label="Start" data-start="true"></button>
          </div>
        </div>
      </div>

      <!-- IN-GAME HUD -->
      <div id="hud-layer" class="hidden">
        <!-- Top Bar -->
        <div class="hud-top">
          <div class="hud-left-cluster">
            <button class="hk-btn dark" id="h-menu-btn">\u2630</button>
            <div class="hud-pill" id="h-stage-pill"></div>
            <div class="hud-pill"><span id="h-hits-lbl">\u78B0\u64E6</span> <strong class="mono" id="h-hits-val">0</strong></div>
          </div>
          <div class="hud-right-cluster">
            <button class="hk-btn dark" id="h-trans-btn"></button>
            <button class="hk-btn dark" id="h-cam-btn"></button>
            <button class="hk-btn dark" id="h-retry-btn"></button>
            <button class="hk-btn dark" id="h-help-btn">?</button>
            <button class="hk-btn dark" id="h-mute-btn">\u{1F50A}</button>
            <button class="hk-btn dark" id="h-lang-btn">EN</button>
          </div>
        </div>

        <div id="practice-tools" hidden>
          <button class="hk-btn amber" type="button" id="h-rewind-btn" disabled></button>
          <button class="hk-btn dark" type="button" id="h-practice-exit"></button>
        </div>

        <div class="exam-tools">
          <button class="hk-btn dark" id="h-aids-btn" type="button"></button>
          <button class="hk-btn dark" id="h-wiper-btn" type="button" hidden></button>
        </div>
        <div id="parking-radar" hidden>
          <svg viewBox="0 0 120 62" aria-hidden="true">
            <path d="M54 57L9 51A52 52 0 0 1 28 14L55 50Z"/>
            <path d="M57 49L33 11A52 52 0 0 1 87 11L63 49Z"/>
            <path d="M65 50L92 14A52 52 0 0 1 111 51L66 57Z"/>
          </svg>
          <strong id="parking-radar-text"></strong>
        </div>
        <canvas id="parking-weather" aria-hidden="true"></canvas>
        <!-- 3 Live Mirror Interactive Hitboxes -->
        <div class="mirror-hit" id="m-hit-left">
          <span class="mirror-label" id="m-lbl-left">\u5DE6\u5074\u93E1</span>
        </div>
        <div class="mirror-hit" id="m-hit-center">
          <span class="mirror-label" id="m-lbl-center">\u5012\u5F8C\u93E1</span>
          <svg id="parking-reverse" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" hidden>
            <path/><path/>
          </svg>
          <span class="mirror-badge" id="m-badge-center" style="display:none;">REAR CAM</span>
        </div>
        <div class="mirror-hit" id="m-hit-right">
          <span class="mirror-label" id="m-lbl-right">\u53F3\u5074\u93E1</span>
        </div>

        <!-- Center Status Toast -->
        <div id="status-banner" role="status"></div>

        <!-- Bottom Controls -->
        <div class="controls-bottom">
          <!-- Left: Sculpted Steering Wheel + Holdable Left/Right Directional Pads -->
          <div class="steer-cluster">
            <div class="wheel-pad" id="wheel-pad">
              <div class="wheel-rotor" id="wheel-rotor">
                <div class="wheel-spoke-h"></div>
                <div class="wheel-spoke-v"></div>
                <div class="wheel-hub"></div>
              </div>
            </div>
            <div class="steer-arrow-row">
              <button class="steer-arrow-btn" id="steer-l-btn">\u25C0</button>
              <button class="steer-arrow-btn" id="steer-r-btn">\u25B6</button>
            </div>
          </div>

          <!-- Center: Compact Telemetry + 4-Corner Bay Indicator + Terse Key Guide -->
          <div style="display:flex; flex-direction:column; align-items:center; gap:4px; pointer-events:none;">
            <button class="hud-pill" id="h-keyguide-pill" style="font-size:10px; opacity:0.88; padding:3px 9px; cursor:pointer;">\u2328 A/D \xB7 W/S \xB7 Shift \xB7 Space</button>
            <div class="center-dash-pill" id="center-dash">
              <div class="dash-stat">
                <span class="val" id="d-gear">D</span>
                <span class="lbl" id="d-trans-lbl">\u81EA\u52D5\u6CE2</span>
              </div>
              <div class="dash-stat">
                <span class="val" id="d-speed">0</span>
                <span class="lbl">km/h</span>
              </div>
              <div class="dash-stat">
                <span class="val" id="d-rpm">850</span>
                <span class="lbl">RPM</span>
              </div>
              <div class="dash-stat">
                <div class="bay-dots">
                  <span class="bay-dot" id="bd-0"></span>
                  <span class="bay-dot" id="bd-1"></span>
                  <span class="bay-dot" id="bd-2"></span>
                  <span class="bay-dot" id="bd-3"></span>
                </div>
                <span class="lbl" id="d-bay-lbl">\u8ECA\u4F4D</span>
              </div>
            </div>
          </div>

          <!-- Right: Gearbox + Handbrake/Ignition + Multi-Touch Pedals -->
          <div class="right-drive-cluster">
            <div class="gear-box" id="gear-box"></div>
            <div class="aux-lever-col">
              <button class="ign-btn" id="ign-btn">\u64BB\u8ECA</button>
              <button class="hb-btn" id="hb-btn">
                <span>P</span>
                <span id="hb-lbl">\u624B\u63A3</span>
              </button>
            </div>
            <div class="pedals-row">
              <div class="pedal clutch" id="pedal-clutch" style="display:none;">
                <span id="p-clutch-lbl">\u6975\u529B\u5B50</span>
                <div class="pedal-bar"><div class="pedal-bar-fill" id="pb-clutch"></div><span id="clutch-bite-zone"></span></div>
              </div>
              <div class="pedal brake" id="pedal-brake">
                <span id="p-brake-lbl">\u715E\u8ECA</span>
                <div class="pedal-bar"><div class="pedal-bar-fill" id="pb-brake"></div></div>
              </div>
              <div class="pedal throttle" id="pedal-throttle">
                <span id="p-gas-lbl">\u6CB9\u9580</span>
                <div class="pedal-bar"><div class="pedal-bar-fill" id="pb-gas"></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- STAGE & VEHICLE PICKER MODAL -->
      <div class="hk-modal hidden" id="picker-modal">
        <div class="hk-modal-card">
          <div class="hk-modal-header">
            <h2 id="pm-title">\u5834\u5730\u8207\u8ECA\u8F1B</h2>
            <button class="hk-btn" id="pm-close">\u2715</button>
          </div>
          <div class="hk-modal-body" id="pm-body"></div>
        </div>
      </div>

      <!-- CONTROLS HELP MODAL -->
      <div class="hk-modal hidden" id="help-modal">
        <div class="hk-modal-card" style="max-width:560px;">
          <div class="hk-modal-header">
            <h2 id="hm-title">\u99D5\u99DB\u64CD\u4F5C\u6307\u5357</h2>
            <button class="hk-btn" id="hm-close">\u2715</button>
          </div>
          <div class="hk-modal-body">
            <fieldset id="parking-wheel-prefs">
              <legend id="parking-wheel-prefs-title"></legend>
              <label for="parking-wheel-sensitivity"></label>
              <select id="parking-wheel-sensitivity">
                <option value="fine"></option><option value="normal"></option><option value="quick"></option>
              </select>
              <label for="parking-wheel-return"></label>
              <select id="parking-wheel-return">
                <option value="slow"></option><option value="normal"></option><option value="fast"></option>
              </select>
            </fieldset>
            <div id="hm-body" style="white-space:pre-line; line-height:1.65; font-size:14px;"></div>
            <div style="display:flex; justify-content:flex-end;">
              <button class="hk-btn primary" id="hm-ok">OK</button>
            </div>
          </div>
        </div>
      </div>

      <!-- VICTORY MEDAL MODAL -->
      <div class="hk-modal hidden" id="win-modal">
        <div class="hk-modal-card" style="max-width:480px;">
          <div class="hk-modal-header">
            <h2 id="wm-title">\u6CCA\u8ECA\u5B8C\u6210\uFF01</h2>
            <span class="medal-badge medal-gold" id="wm-medal">\u91D1\u724C</span>
          </div>
          <div class="hk-modal-body">
            <div style="font-size:14px; font-weight:700;" id="wm-stage"></div>
            <div class="win-stats">
              <div class="win-stat-box">
                <div class="big" id="wm-acc">96%</div>
                <div style="font-size:12px;" id="wm-acc-lbl">\u6E96\u78BA\u5EA6</div>
              </div>
              <div class="win-stat-box">
                <div class="big" id="wm-hits">0</div>
                <div style="font-size:12px;" id="wm-hits-lbl">\u78B0\u64E6</div>
              </div>
              <div class="win-stat-box">
                <div class="big" id="wm-mode">\u81EA\u52D5\u6CE2</div>
                <div style="font-size:12px;" id="wm-veh-lbl">\u79C1\u5BB6\u8ECA</div>
              </div>
            </div>
            <div id="wm-exam">
              <div class="exam-report-top"><strong id="wm-report"></strong><button class="hk-btn dark" id="wm-view-replay" type="button"></button></div>
              <canvas id="wm-overhead" width="420" height="145"></canvas>
              <div class="exam-report-stats" id="wm-report-stats"></div>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:flex-end; margin-top:4px;">
              <button class="hk-btn amber" type="button" id="wm-rewind" hidden disabled></button>
              <button class="hk-btn" id="wm-replay"></button>
              <button class="hk-btn primary" id="wm-next"></button>
            </div>
          </div>
        </div>
      </div>
    `;
    this.titleOverlay = this.root.querySelector("#title-overlay");
    this.hudLayer = this.root.querySelector("#hud-layer");
    this.statusBanner = this.root.querySelector("#status-banner");
    this.practiceTools = this.root.querySelector("#practice-tools");
    this.practiceRewindBtn = this.root.querySelector("#h-rewind-btn");
    this.practiceWinRewindBtn = this.root.querySelector("#wm-rewind");
    this.mirrorHits = {
      left: this.root.querySelector("#m-hit-left"),
      center: this.root.querySelector("#m-hit-center"),
      right: this.root.querySelector("#m-hit-right")
    };
    this.mirrorLabels = {
      left: this.root.querySelector("#m-lbl-left"),
      center: this.root.querySelector("#m-lbl-center"),
      right: this.root.querySelector("#m-lbl-right")
    };
    this.centerBadge = this.root.querySelector("#m-badge-center");
    this.stageLabelEl = this.root.querySelector("#h-stage-pill");
    this.contactsEl = this.root.querySelector("#h-hits-val");
    this.speedEl = this.root.querySelector("#d-speed");
    this.rpmEl = this.root.querySelector("#d-rpm");
    this.gearReadoutEl = this.root.querySelector("#d-gear");
    this.bayDots = [0, 1, 2, 3].map((i) => this.root.querySelector(`#bd-${i}`));
    this.wheelRotor = this.root.querySelector("#wheel-rotor");
    this.clutchPedal = this.root.querySelector("#pedal-clutch");
    this.brakePedal = this.root.querySelector("#pedal-brake");
    this.throttlePedal = this.root.querySelector("#pedal-throttle");
    this.clutchBar = this.root.querySelector("#pb-clutch");
    this.brakeBar = this.root.querySelector("#pb-brake");
    this.throttleBar = this.root.querySelector("#pb-gas");
    this.gearBoxEl = this.root.querySelector("#gear-box");
    this.hbBtn = this.root.querySelector("#hb-btn");
    this.ignBtn = this.root.querySelector("#ign-btn");
    this.camBtn = this.root.querySelector("#h-cam-btn");
    this.muteBtn = this.root.querySelector("#h-mute-btn");
    this.langBtn = this.root.querySelector("#h-lang-btn");
    this.transHudBtn = this.root.querySelector("#h-trans-btn");
    this.pickerModal = this.root.querySelector("#picker-modal");
    this.helpModal = this.root.querySelector("#help-modal");
    this.winModal = this.root.querySelector("#win-modal");
    this.bindEvents();
  }
  bindEvents() {
    const tap = (sel, fn) => {
      const el = this.root.querySelector(sel);
      if (el) {
        el.addEventListener("click", () => {
          this.cb.onFirstGesture();
          fn();
        });
      }
    };
    tap("#t-start-btn", () => this.cb.onStart(false));
    tap("#t-practice-btn", () => this.cb.onStart(true));
    tap("#t-master-btn", () => this.cb.onStart(false,true));
    tap("#h-aids-btn", () => this.cb.onToggleAids());
    tap("#h-wiper-btn", () => this.cb.onToggleWipers());
    tap("#wm-view-replay", () => this.cb.onViewReplay());
    tap("#h-practice-exit", () => this.cb.onStart(false));
    tap("#h-rewind-btn", () => this.cb.onRewind());
    tap("#wm-rewind", () => this.cb.onRewind());
    tap("#t-stages-btn", () => this.openPicker());
    tap("#t-lang-btn", () => this.cb.onToggleLang());
    tap("#t-mute-btn", () => this.cb.onToggleMute());
    tap("#t-trans-auto", () => this.cb.onSetTransmission("auto"));
    tap("#t-trans-manual", () => this.cb.onSetTransmission("manual"));
    tap("#t-forgiving-btn", () => this.cb.onSetTransmission("manual", void 0));
    tap("#h-menu-btn", () => this.openPicker());
    tap("#h-cam-btn", () => this.cb.onToggleCamera());
    tap("#h-retry-btn", () => this.cb.onRetry());
    tap("#h-mute-btn", () => this.cb.onToggleMute());
    tap("#h-lang-btn", () => this.cb.onToggleLang());
    tap("#h-help-btn", () => this.helpModal.classList.remove("hidden"));
    tap("#h-keyguide-pill", () => this.helpModal.classList.remove("hidden"));
    for(const [id,key] of [["#parking-wheel-sensitivity","wheelSensitivity"],["#parking-wheel-return","wheelReturn"]]){
      const select=this.root.querySelector(id);
      select.addEventListener("change",()=>this.cb.onWheelPreference(key,select.value));
      // Arrow keys adjust the select instead of simultaneously steering the car.
      for(const event of ["keydown","keyup"])select.addEventListener(event,e=>e.stopPropagation());
    }
    tap(
      "#h-trans-btn",
      () => this.cb.onSetTransmission(this.lastTrans === "auto" ? "manual" : "auto")
    );
    tap("#hb-btn", () => this.cb.onToggleHandbrake());
    tap("#ign-btn", () => this.cb.onRestartIgnition());
    tap("#m-hit-left", () => this.cb.onTapMirror("left"));
    tap("#m-hit-center", () => this.cb.onTapMirror("center"));
    tap("#m-hit-right", () => this.cb.onTapMirror("right"));
    tap("#pm-close", () => this.pickerModal.classList.add("hidden"));
    tap("#hm-close", () => this.helpModal.classList.add("hidden"));
    tap("#hm-ok", () => this.helpModal.classList.add("hidden"));
    tap("#wm-replay", () => {
      this.winModal.classList.add("hidden");
      this.cb.onRetry();
    });
    tap("#wm-next", () => {
      this.winModal.classList.add("hidden");
      this.cb.onNextChallenge();
    });
    this.bindHoldPedal(this.throttlePedal, (v) => this.input.touchState.throttle = v);
    this.bindHoldPedal(this.brakePedal, (v) => this.input.touchState.brake = v);
    this.bindHoldPedal(this.clutchPedal, (v) => this.input.touchState.clutch = v);
    const steerL = this.root.querySelector("#steer-l-btn");
    const steerR = this.root.querySelector("#steer-r-btn");
    this.bindHoldSteerBtn(steerL, 1);
    this.bindHoldSteerBtn(steerR, -1);
    const wheelPad = this.root.querySelector("#wheel-pad");
    wheelPad.addEventListener("pointerdown", (e) => {
      this.cb.onFirstGesture();
      if (this.wheelPointerId !== null) return;
      this.wheelPointerId = e.pointerId;
      wheelPad.setPointerCapture(e.pointerId);
      const r = wheelPad.getBoundingClientRect();
      this.wheelCenter = { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
      this.wheelStartAngle = Math.atan2(e.clientY - this.wheelCenter.y, e.clientX - this.wheelCenter.x);
      this.wheelAccum = 0;
    });
    wheelPad.addEventListener("pointermove", (e) => {
      if (e.pointerId !== this.wheelPointerId) return;
      const cur = Math.atan2(e.clientY - this.wheelCenter.y, e.clientX - this.wheelCenter.x);
      this.wheelAccum = virtualWheelTarget(this.wheelAccum,this.wheelStartAngle,cur,this.wheelSensitivity);
      this.wheelStartAngle = cur;
      this.input.wheelRecent = true;
      this.input.touchState.wheelTarget = this.wheelAccum;
    });
    const endWheel = (e) => {
      if (e.pointerId !== this.wheelPointerId) return;
      this.wheelPointerId = null;
      this.input.touchState.wheelTarget = null;
    };
    wheelPad.addEventListener("pointerup", endWheel);
    wheelPad.addEventListener("pointercancel", endWheel);
    wheelPad.addEventListener("lostpointercapture", endWheel);
    window.addEventListener("blur",()=>{this.wheelPointerId=null;});
  }
  bindHoldPedal(el, setter) {
    let activeId = null;
    el.addEventListener("pointerdown", (e) => {
      this.cb.onFirstGesture();
      activeId = e.pointerId;
      el.setPointerCapture(e.pointerId);
      el.classList.add("pressed");
      setter(1);
    });
    const release = (e) => {
      if (e.pointerId !== activeId) return;
      activeId = null;
      el.classList.remove("pressed");
      setter(0);
    };
    el.addEventListener("pointerup", release);
    el.addEventListener("pointercancel", release);
  }
  bindHoldSteerBtn(el, dir) {
    let activeId = null;
    el.addEventListener("pointerdown", (e) => {
      this.cb.onFirstGesture();
      activeId = e.pointerId;
      el.setPointerCapture(e.pointerId);
      el.classList.add("pressed");
      this.input.touchState.wheelTarget = null;
      this.input.touchState.steerInput = dir;
    });
    const release = (e) => {
      if (e.pointerId !== activeId) return;
      activeId = null;
      el.classList.remove("pressed");
      if (this.input.touchState.steerInput === dir) {
        this.input.touchState.steerInput = 0;
      }
    };
    el.addEventListener("pointerup", release);
    el.addEventListener("pointercancel", release);
  }
  rebuildGearbox(trans, activeGear) {
    this.gearBoxEl.innerHTML = "";
    if (trans === "auto") {
      const wrap = document.createElement("div");
      wrap.className = "auto-gates";
      const gates = ["P", "R", "N", "D"];
      for (const g of gates) {
        const b = document.createElement("button");
        b.className = `gate-btn${g === "R" ? " rev" : ""}${g === activeGear ? " active" : ""}`;
        b.textContent = g;
        b.dataset.gear = g;
        b.addEventListener("click", () => {
          this.cb.onFirstGesture();
          this.cb.onShiftGear(g);
        });
        wrap.appendChild(b);
      }
      this.gearBoxEl.appendChild(wrap);
    } else {
      const wrap = document.createElement("div");
      wrap.className = "h-gates";
      const layout = ["1", "3", "5", "N", "2", "4", "R"];
      for (const g of layout) {
        const b = document.createElement("button");
        b.className = `gate-btn${g === "R" ? " rev" : ""}${g === "N" ? " wide" : ""}${g === activeGear ? " active" : ""}`;
        b.textContent = g;
        b.dataset.gear = g;
        b.addEventListener("click", () => {
          this.cb.onFirstGesture();
          this.cb.onShiftGear(g);
        });
        wrap.appendChild(b);
      }
      this.gearBoxEl.appendChild(wrap);
    }
  }
  renderBanner(msg, variant = "info") {
    const signature = msg ? variant + ":" + msg : "";
    if (signature === this.displayedStatus) return;
    this.displayedStatus = signature;
    this.statusBanner.textContent = msg;
    this.statusBanner.className = msg ? `visible${variant === "danger" ? " danger" : variant === "success" ? " success" : ""}` : "";
  }
  showBanner(msg, variant = "info", duration = 2.2) {
    this.renderBanner(msg, variant);
    this.statusTimer = duration;
  }
  syncStaticText(lang, challenge, vehicle, trans, forgiving, cameraMode, muted, save) {
    document.documentElement.lang = lang === "en" ? "en" : "zh-Hant-HK";
    this.lastLang = lang;
    this.lastTrans = trans;
    this.lastVehicleId = vehicle.id;
    this.lastChallengeId = challenge.id;
    this.root.querySelector("#t-title").textContent = t("title", lang);
    this.root.querySelector("#t-sub").textContent = lang === "zh" ? "HONG KONG PARKING DIARY \xB7 \u53F3\u8EDA\u5BE6\u666F\u4E09\u93E1" : "HONG KONG PARKING DIARY \xB7 RHD 3-MIRROR";
    this.root.querySelector("#t-start-btn").textContent = `\u25B6 ${t("start", lang)}`;
    this.root.querySelector("#t-stages-btn").textContent = t("stages", lang);
    const masterBtn=this.root.querySelector("#t-master-btn");
    masterBtn.textContent=t("master",lang)+(save.masterPasses?.[challenge.id]?" ✓":"");
    masterBtn.title=t("masterInfo",lang);
    this.root.querySelector("#mode-note").textContent=lang==="zh"
      ?"一般泊車可切換視角，輔助毋須解鎖，✓ 代表已開。車廂大師只用三鏡，停用輔助及倒帶。"
      :"Standard: switch views and toggle aids anytime (✓ on). Master: cockpit and mirrors only, no aids or rewind.";
    this.root.querySelector("#clutch-bite-zone").title=t("bite",lang);
    this.root.querySelector("#parking-radar").setAttribute("aria-label",t("radar",lang));
    const practiceBtn = this.root.querySelector("#t-practice-btn");
    practiceBtn.textContent = t("practice", lang);
    practiceBtn.title = t("practiceNoScore", lang);
    this.root.querySelector("#h-practice-exit").textContent = t("practiceExit", lang);
    for (const rewindBtn of [this.practiceRewindBtn, this.practiceWinRewindBtn]) {
      rewindBtn.textContent = t("rewind", lang);
      rewindBtn.setAttribute("aria-label", t("rewindLabel", lang));
    }
    this.root.querySelector("#t-lang-btn").textContent = lang === "zh" ? "EN" : "\u7E41\u4E2D";
    this.root.querySelector("#t-mute-btn").textContent = muted ? "\u{1F507}" : "\u{1F50A}";
    this.root.querySelector("#t-inspired").textContent = t("inspiredNote", lang);
    this.root.querySelector("#t-current-stage").textContent = `${challenge.index}/${CHALLENGES.length} \xB7 ${lang === "zh" ? challenge.locationZh : challenge.locationEn} \u2014 ${lang === "zh" ? challenge.titleZh : challenge.titleEn} (${lang === "zh" ? vehicle.nameZh : vehicle.nameEn})`;
    const autoBtn = this.root.querySelector("#t-trans-auto");
    const manBtn = this.root.querySelector("#t-trans-manual");
    const forgBtn = this.root.querySelector("#t-forgiving-btn");
    autoBtn.textContent = `${t("auto", lang)} (D/N/R/P)`;
    manBtn.textContent = `${t("manual", lang)} (H-Pattern)`;
    forgBtn.textContent = `${t("forgiving", lang)}: ${forgiving ? "ON" : "OFF"}`;
    autoBtn.classList.toggle("active", trans === "auto");
    manBtn.classList.toggle("active", trans === "manual");
    forgBtn.classList.toggle("active", trans === "manual" && forgiving);
    forgBtn.style.display = trans === "manual" ? "inline-flex" : "none";
    this.stageLabelEl.textContent = `${challenge.index}. ${lang === "zh" ? challenge.titleZh : challenge.titleEn}`;
    this.root.querySelector("#h-hits-lbl").textContent = t("contacts", lang);
    this.transHudBtn.textContent = trans === "auto" ? t("auto", lang) : t("manual", lang);
    this.camBtn.textContent = cameraMode === "cockpit" ? t("cockpit", lang) : t("chase", lang);
    this.root.querySelector("#h-retry-btn").textContent = t("retry", lang);
    this.muteBtn.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
    this.langBtn.textContent = lang === "zh" ? "EN" : "\u7E41";
    this.mirrorLabels.left.textContent = t("leftMirror", lang);
    this.mirrorLabels.right.textContent = t("rightMirror", lang);
    this.mirrorLabels.center.textContent = vehicle.hasRearCam ? t("rearCam", lang) : t("centerMirror", lang);
    this.centerBadge.style.display = vehicle.hasRearCam ? "inline-block" : "none";
    this.root.querySelector("#d-trans-lbl").textContent = trans === "auto" ? t("auto", lang) : t("manual", lang);
    this.root.querySelector("#d-bay-lbl").textContent = t("bayStatus", lang);
    this.root.querySelector("#hb-lbl").textContent = t("handbrake", lang);
    this.ignBtn.textContent = t("ignition", lang);
    this.root.querySelector("#p-clutch-lbl").textContent = t("clutch", lang);
    this.root.querySelector("#p-brake-lbl").textContent = t("brake", lang);
    this.root.querySelector("#p-gas-lbl").textContent = t("throttle", lang);
    this.clutchPedal.style.display = trans === "manual" ? "flex" : "none";
    this.root.querySelector("#hm-title").textContent = t("keysDetailTitle", lang);
    this.root.querySelector("#hm-body").textContent = t("keysDetailBody", lang);
    const zh=lang==="zh";
    this.root.querySelector("#parking-wheel-prefs-title").textContent=zh?"觸控軚盤":"Touch wheel";
    this.wheelSensitivity=wheelSensitivity(save.wheelSensitivity);
    for(const [id,label,choices,value] of [
      ["parking-wheel-sensitivity",zh?"軚盤靈敏度":"Wheel sensitivity",zh?["精細","標準","靈敏"]:["Fine","Standard","Quick"],this.wheelSensitivity],
      ["parking-wheel-return",zh?"回正速度":"Self-centering",zh?["慢","標準","快"]:["Slow","Standard","Fast"],wheelReturn(save.wheelReturn)]
    ]){
      const select=this.root.querySelector("#"+id);
      this.root.querySelector('label[for="'+id+'"]').textContent=label;
      [...select.options].forEach((option,i)=>option.textContent=choices[i]);
      select.value=value;
    }
    if (!this.pickerModal.classList.contains("hidden")) {
      this.renderPickerContent(lang, challenge, vehicle, save);
    }
  }
  setScreen(screen) {
    this.titleOverlay.classList.toggle("hidden", screen !== "title");
    this.hudLayer.classList.toggle("hidden", screen === "title");
    if (screen !== "won") {
      this.winModal.classList.add("hidden");
    }
  }
  syncPracticeControls(practice, canRewind) {
    if (this.practiceTools.hidden === practice) this.practiceTools.hidden = !practice;
    if (this.practiceWinRewindBtn.hidden === practice) this.practiceWinRewindBtn.hidden = !practice;
    for (const btn of [this.practiceRewindBtn, this.practiceWinRewindBtn]) {
      if (btn.disabled === canRewind) btn.disabled = !canRewind;
    }
  }
  openPicker(save, challenge, vehicle) {
    this.pickerModal.classList.remove("hidden");
    if (save && challenge && vehicle) {
      this.renderPickerContent(this.lastLang, challenge, vehicle, save);
    } else {
      this.pickerModal.dispatchEvent(new CustomEvent("request-render"));
    }
  }
  renderPickerContent(lang, currentChallenge, currentVehicle, save) {
    this.root.querySelector("#pm-title").textContent = t("stages", lang);
    const body = this.root.querySelector("#pm-body");
    const medalHtml = (m) => {
      if (!m || m === "none") return "";
      const cls = m === "gold" ? "medal-gold" : m === "silver" ? "medal-silver" : "medal-bronze";
      const txt = m === "gold" ? t("medalGold", lang) : m === "silver" ? t("medalSilver", lang) : t("medalBronze", lang);
      return `<span class="medal-badge ${cls}">${txt}</span>`;
    };
    const vehicleCards = VEHICLE_ORDER.map((vid) => {
      const v = VEHICLES[vid];
      const allowed = currentChallenge.allowedVehicles.includes(vid);
      const selected = currentVehicle.id === vid;
      const badge = !allowed ? `<span class="medal-badge" style="background:#d9a6a0;color:#4a1510;">${t("lowClearance", lang)}</span>` : `<span style="font-family:var(--font-mono);font-size:11px;">${v.length.toFixed(1)}m</span>`;
      return `
        <button type="button" aria-pressed="${selected}" class="choice-card${selected ? " selected" : ""}${!allowed ? " locked" : ""}" data-veh="${vid}" ${!allowed ? "disabled" : ""}>
          <div class="tag-row">
            <strong>${lang === "zh" ? v.nameZh : v.nameEn}</strong>
            ${badge}
          </div>
          <div style="font-size:11px; color:#45505b;">${lang === "zh" ? v.descZh : v.descEn}</div>
        </button>
      `;
    }).join("");
    const stageCards = CHALLENGES.map((c) => {
      const selected = currentChallenge.id === c.id;
      const m = save.medals[c.id];
      return `
        <button type="button" aria-pressed="${selected}" class="choice-card${selected ? " selected" : ""}" data-stage="${c.id}">
          <div class="tag-row">
            <span>#${c.index} \xB7 ${lang === "zh" ? c.locationZh : c.locationEn}</span>
            <span class="stage-exam-badges">
              ${save.oneTakePasses?.[c.id]?'<span class="medal-badge medal-gold">'+t("oneTake",lang)+'</span>':medalHtml(m)}
              ${save.masterPasses?.[c.id]?'<span class="medal-badge medal-master">'+t("masterStamp",lang)+'</span>':""}
            </span>
          </div>
          <strong style="font-size:14px;">${lang === "zh" ? c.titleZh : c.titleEn}</strong>
          <div style="font-size:11px; color:#45505b;">${lang === "zh" ? c.briefZh : c.briefEn}</div>
        </button>
      `;
    }).join("");
    body.innerHTML = `
      <div class="picker-tabs" aria-label="${t("stages",lang)}">
        <button type="button" data-picker-tab="stage" aria-pressed="false" aria-controls="parking-pane-stage">${t("selectStage",lang)} <small>${CHALLENGES.length}</small></button>
        <button type="button" data-picker-tab="fleet" aria-pressed="false" aria-controls="parking-pane-fleet">${t("selectVehicle",lang)} <small>${VEHICLE_ORDER.length}</small></button>
      </div>
      <div id="parking-pane-fleet" data-picker-pane="fleet" hidden>
        <div class="grid-cards">${vehicleCards}</div>
      </div>
      <div id="parking-pane-stage" data-picker-pane="stage" hidden>
        <div class="grid-cards">${stageCards}</div>
      </div>
    `;
    const showTab=(tab,resetScroll=false)=>{
      this.pickerTab=tab;
      for(const btn of body.querySelectorAll("[data-picker-tab]"))btn.setAttribute("aria-pressed",String(btn.dataset.pickerTab===tab));
      for(const pane of body.querySelectorAll("[data-picker-pane]"))pane.hidden=pane.dataset.pickerPane!==tab;
      if(resetScroll)body.scrollTop=0;
    };
    for(const btn of body.querySelectorAll("[data-picker-tab]"))btn.addEventListener("click",()=>showTab(btn.dataset.pickerTab,true));
    showTab(this.pickerTab);
    body.querySelectorAll("[data-veh]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const vid = btn.dataset.veh;
        this.cb.onSelectVehicle(vid);
      });
    });
    body.querySelectorAll("[data-stage]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = btn.dataset.stage;
        this.cb.onSelectChallenge(cid);
        this.pickerModal.classList.add("hidden");
      });
    });
  }
  showWinModal(lang, challenge, vehicle, state, medal, master, report) {
    const practice = medal === null;
    this.root.querySelector("#wm-title").textContent = t(practice ? "practiceDone" : "parkSuccessTitle", lang);
    const mEl = this.root.querySelector("#wm-medal");
    mEl.className = practice ? "medal-badge" : `medal-badge medal-${medal}`;
    mEl.textContent = practice ? t("practiceNoScore", lang) : medal === "gold" ? t("oneTake", lang) : medal === "silver" ? t("medalSilver", lang) : t("medalBronze", lang);
    const reportHost=this.root.querySelector("#wm-report-stats");
    const values=[["leftClear",report.leftCm+" cm"],["rightClear",report.rightCm+" cm"],["angleError",report.headingDeg.toFixed(1)+"°"],["steeringCuts",report.steeringCuts]];
    if(state.transmission==="manual")values.push(["stalls",report.stalls]);
    reportHost.replaceChildren(...values.map(([key,value])=>{
      const pill=document.createElement("span");pill.textContent=t(key,lang)+" "+value;return pill;
    }));
    this.root.querySelector("#wm-report").textContent=t("report",lang)+(master?" · "+t("masterStamp",lang):"");
    this.root.querySelector("#wm-view-replay").textContent=t("replay3",lang);
    this.root.querySelector("#wm-stage").textContent = `${challenge.index}. ${lang === "zh" ? challenge.locationZh : challenge.locationEn} \u2014 ${lang === "zh" ? challenge.titleZh : challenge.titleEn}`;
    this.root.querySelector("#wm-acc").textContent = `${state.accuracyPct}%`;
    this.root.querySelector("#wm-acc-lbl").textContent = t("accuracy", lang);
    this.root.querySelector("#wm-hits").textContent = String(state.contacts);
    this.root.querySelector("#wm-hits-lbl").textContent = t("contacts", lang);
    this.root.querySelector("#wm-mode").textContent = state.transmission === "auto" ? t("auto", lang) : t("manual", lang);
    this.root.querySelector("#wm-veh-lbl").textContent = lang === "zh" ? vehicle.nameZh : vehicle.nameEn;
    this.root.querySelector("#wm-replay").textContent = t("replay", lang);
    this.root.querySelector("#wm-next").textContent = t("nextStage", lang);
    this.winModal.classList.remove("hidden");
  }
  updateFrame(dt, state, vehicle, mirrorRects, enlargedMirror, parkingHint) {
    this.statusTimer = Math.max(0, this.statusTimer - dt);
    if (this.statusTimer === 0) {
      this.renderBanner(parkingHint ? t(parkingHint, this.lastLang) : "");
    }
    const slots = ["left", "center", "right"];
    for (const s of slots) {
      const r = mirrorRects[s];
      const el = this.mirrorHits[s];
      el.style.left = `${r.x}px`;
      el.style.top = `${r.y}px`;
      el.style.width = `${r.w}px`;
      el.style.height = `${r.h}px`;
      el.style.zIndex = enlargedMirror === s ? "17" : "12";
      el.classList.toggle("enlarged", enlargedMirror === s);
    }
    if (state.transmission !== this.lastTrans || state.gear !== this.lastGear || this.gearBoxEl.childElementCount === 0) {
      this.lastTrans = state.transmission;
      this.lastGear = state.gear;
      this.rebuildGearbox(state.transmission, state.gear);
    }
    this.contactsEl.textContent = String(state.contacts);
    this.speedEl.textContent = String(Math.round(Math.abs(state.speed) * 3.6));
    this.rpmEl.textContent = String(Math.round(state.rpm));
    this.gearReadoutEl.textContent = state.gear;
    for (let i = 0; i < 4; i++) {
      this.bayDots[i].classList.toggle("in", state.cornersInBay[i]);
    }
    const wheelDeg = -(state.steerAngle / vehicle.maxSteerRad) * 240;
    this.wheelRotor.style.transform = `rotate(${wheelDeg.toFixed(1)}deg)`;
    this.throttleBar.style.width = `${Math.round(state.throttle * 100)}%`;
    this.brakeBar.style.width = `${Math.round(state.brake * 100)}%`;
    this.clutchBar.style.width = `${Math.round(state.clutch * 100)}%`;
    const biteZone=this.root.querySelector("#clutch-bite-zone"), bite=clutchTravel(state.forgivingClutch);
    const release=1-state.clutch;
    biteZone.style.left=(1-bite.end)*100+"%";
    biteZone.style.width=(bite.end-bite.start)*100+"%";
    biteZone.classList.toggle("engaged",release>=bite.start&&release<=bite.end);

    this.hbBtn.classList.toggle("engaged", state.handbrake);
    this.ignBtn.classList.toggle("stalled", state.stalled);
  }
};

// src/main.ts
var HKParkingGame = class {
  canvas;
  uiRoot;
  renderer;
  scene;
  mainCamera;
  timer;
  sceneBuilder;
  mirrors;
  audio;
  input;
  ui;
  physics;
  save = { ...DEFAULT_SAVE, medals: {}, bestAccuracy: {} };
  screen = "title";
  practice = false;
  master = false;
  wipers = true;
  rainTime = 0;
  parkedReplay = new ParkingReplay();
  replayView = null;
  radarTimer = 0;
  radarAudioTimer = 0;
  sensors = [null,null,null];
  traffic = null;
  practiceHistory = new PracticeHistory();
  paused = false;
  cameraMode = "cockpit";
  currentChallenge = CHALLENGES[0];
  currentVehicle = VEHICLES.hatchback;
  envGroup = null;
  sunLight = null;
  playerRig = null;
  titleOrbitAngle = 0.55;
  isLoadingStage = false;
  stageLoadVersion = 0;
  unsubscribeAutoSave = () => {
  };
  constructor() {
    this.canvas = document.getElementById("gl-canvas");
    this.uiRoot = document.getElementById("ui-layer");
    this.renderer = new THREE3.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: "high-performance"
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE3.SRGBColorSpace;
    this.renderer.toneMapping = THREE3.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE3.PCFShadowMap;
    this.scene = new THREE3.Scene();
    this.mainCamera = new THREE3.PerspectiveCamera(62, 16 / 9, 0.12, 160);
    this.timer = new THREE3.Timer();
    this.sceneBuilder = new SceneBuilder();
    this.mirrors = new LiveMirrorSystem();
    this.audio = new AudioSystem(false);
    this.input = new InputManager(
      {
        onShiftGear: (g) => this.shiftGear(g),
        onAutoShiftStep: (dir) => this.stepAutoGear(dir),
        onToggleHandbrake: () => this.physics?.toggleHandbrake(),
        onRestartIgnition: () => this.restartIgnition(),
        onToggleCamera: () => this.setCameraMode(this.cameraMode === "cockpit" ? "chase" : "cockpit"),
        onRetry: () => this.resetCurrentStage(),
        onFirstGesture: () => this.audio.unlock()
      },
      () => this.save.transmission,
      () => this.screen === "playing" && !this.paused
    );
    this.ui = new UIController(this.uiRoot, this.input, {
      onStart: (practice,master) => this.startGame(practice,master),
      onWheelPreference: (key,value) => {
        if(key==="wheelSensitivity")this.save.wheelSensitivity=wheelSensitivity(value);
        else if(key==="wheelReturn")this.save.wheelReturn=wheelReturn(value);
        else return;
        persistSave(this.save);
        this.syncUI();
      },
      onToggleAids: () => {
        if(this.master)this.startGame(false,false);
        else {this.save.parkingAssists=!this.save.parkingAssists;persistSave(this.save);this.syncExamControls();}
      },
      onToggleWipers: () => {this.wipers=!this.wipers;this.syncExamControls();},
      onViewReplay: () => {if(this.replayView)this.replayView.elapsed=0;},
      onRewind: () => this.rewindPractice(),
      onSelectChallenge: (id) => {
        this.audio.play("ui_click", 0.45);
        this.selectChallenge(id);
      },
      onSelectVehicle: (id) => {
        this.audio.play("ui_click", 0.45);
        this.selectVehicle(id);
      },
      onToggleLang: () => {
        this.audio.play("ui_click", 0.45);
        this.save.lang = this.save.lang === "zh" ? "en" : "zh";
        persistSave(this.save);
        this.syncUI();
      },
      onSetTransmission: (mode, forgiving) => {
        this.audio.play("ui_click", 0.45);
        const nextForgiving = mode === "manual" && this.save.transmission === "manual" && forgiving === void 0 ? !this.save.forgivingClutch : forgiving ?? this.save.forgivingClutch;
        this.setTransmission(mode, nextForgiving);
      },
      onToggleCamera: () => {
        this.audio.play("ui_click", 0.45);
        this.setCameraMode(this.cameraMode === "cockpit" ? "chase" : "cockpit");
      },
      onRetry: () => {
        this.audio.play("ui_click", 0.45);
        this.resetCurrentStage();
      },
      onToggleMute: () => {
        this.save.muted = !this.save.muted;
        this.audio.setMuted(this.save.muted);
        persistSave(this.save);
        this.syncUI();
      },
      onShiftGear: (g) => this.shiftGear(g),
      onToggleHandbrake: () => this.physics?.toggleHandbrake(),
      onRestartIgnition: () => this.restartIgnition(),
      onTapMirror: (slot) => {
        this.audio.play("ui_click", 0.35);
        this.mirrors.toggleZoom(slot);
      },
      onNextChallenge: () => {
        this.audio.play("ui_click", 0.45);
        const idx = CHALLENGES.findIndex((c) => c.id === this.currentChallenge.id);
        const next = CHALLENGES[(idx + 1) % CHALLENGES.length];
        this.selectChallenge(next.id);
      },
      onFirstGesture: () => this.audio.unlock()
    });
    const q=selector=>this.uiRoot.querySelector(selector);
    const radar=q("#parking-radar"), rearGuide=q("#parking-reverse");
    this.examUI={radar, rearGuide, radarWedges:radar.querySelectorAll("path"),
      guidePaths:rearGuide.querySelectorAll("path"), radarText:radar.querySelector("strong"),
      weather:q("#parking-weather"), overhead:q("#wm-overhead")};
    this.projectedGuidePoint=new THREE3.Vector3();
    this.guideDepthPoint=new THREE3.Vector3();
    const pickerModal = this.uiRoot.querySelector("#picker-modal");
    pickerModal?.addEventListener("request-render", () => {
      this.ui.renderPickerContent(this.save.lang, this.currentChallenge, this.currentVehicle, this.save);
    });
    this.physics = this.createPhysics();
    this.handleResize();
    window.addEventListener("resize", this.handleResize);
    this.canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      this.paused = true;
    });
    this.canvas.addEventListener("webglcontextrestored", () => {
      this.paused = false;
    });
    this.exposeWindowHandle();
    this.syncUI();
    this.boot();
  }
  createPhysics() {
    return new VehiclePhysics(
      this.currentVehicle,
      this.currentChallenge,
      this.save.transmission,
      this.save.forgivingClutch,
      {
        onContact: (_id, speed) => {
          this.audio.play("thud_bump", Math.min(0.9, 0.35 + speed * 0.18));
          this.ui.showBanner(t("contactMsg", this.save.lang), "danger", 1.6);
        },
        onStall: () => {
          this.audio.play("stall_cough", 0.75);
          this.ui.showBanner(t("stalledMsg", this.save.lang), "danger", 3.5);
        },
        onShiftRejected: (reason) => {
          this.audio.play("gear_grind", 0.65);
          if (reason === "need_clutch") {
            this.ui.showBanner(t("needClutchMsg", this.save.lang), "danger", 2);
          } else if (reason === "rev_lockout") {
            this.ui.showBanner(t("revLockoutMsg", this.save.lang), "danger", 2);
          } else {
            this.ui.showBanner(t("needBrakeShiftMsg", this.save.lang), "info", 1.8);
          }
        },
        onShiftSuccess: () => {
          this.audio.play("shift_clunk", 0.6);
        },
        onHandbrakeToggle: () => {
          this.audio.play("handbrake", 0.6);
        }
      }
    );
  }
  async boot() {
    const loadedSave = await loadSave();
    this.save = loadedSave;
    this.audio.setMuted(this.save.muted);
    this.currentChallenge = getChallengeById(this.save.lastChallengeId);
    this.currentVehicle = VEHICLES[this.currentChallenge.allowedVehicles.includes(this.save.lastVehicleId) ? this.save.lastVehicleId : this.currentChallenge.defaultVehicle];
    this.unsubscribeAutoSave = registerAutoSave(() => this.save);
    await this.loadStageAndVehicle(this.currentChallenge, this.currentVehicle);
    this.syncUI();
    this.ui.setScreen(this.screen);
    this.requestNextFrame();
  }
  async loadStageAndVehicle(challenge, vehicle) {
    const loadVersion = ++this.stageLoadVersion;
    this.isLoadingStage = true;
    this.clearTraffic();
    this.clearPracticeHistory(false);
    this.currentChallenge = challenge;
    this.currentVehicle = vehicle;
    if (this.envGroup) {
      disposeDressing(this.envGroup);
      this.scene.remove(this.envGroup);
      this.envGroup = null;
    }
    if (this.playerRig) {
      this.scene.remove(this.playerRig.root);
      this.playerRig = null;
    }
    const built = this.sceneBuilder.buildEnvironment(this.scene, challenge);
    this.envGroup = built.envGroup;
    this.sunLight = built.sunLight;
    const playerRig = await this.sceneBuilder.buildPlayerRig(vehicle);
    if (loadVersion !== this.stageLoadVersion) return;
    this.playerRig = playerRig;
    this.scene.add(this.playerRig.root);
    this.mirrors.attachToVehicle(this.playerRig.root, vehicle);
    this.physics.reset(vehicle, challenge, this.save.transmission, this.save.forgivingClutch);
    this.syncVehicleTransform();
    this.isLoadingStage = false;
    this.resetExamRun();
    this.clearPracticeHistory();
    this.syncUI();
  }
  syncUI() {
    this.input.wheelReturn=wheelReturn(this.save.wheelReturn);
    this.ui.syncStaticText(
      this.save.lang,
      this.currentChallenge,
      this.currentVehicle,
      this.save.transmission,
      this.save.forgivingClutch,
      this.cameraMode,
      this.save.muted,
      this.save
    );
    this.refreshPracticeControls();
    this.syncExamControls();
  }
  isWetWeather() {return this.currentChallenge.lighting==="wet_night";}
  aidsEnabled(){return this.save.parkingAssists!==false&&!this.master;}
  syncExamControls(){
    const lang=this.save.lang, aide=this.uiRoot.querySelector("#h-aids-btn"), wiper=this.uiRoot.querySelector("#h-wiper-btn");
    this.ui.camBtn.disabled=this.master;
    if(this.master)this.ui.camBtn.textContent=t("masterLock",lang);
    aide.textContent=this.master?(lang==="zh"?"退出大師":"Exit master"):t(this.aidsEnabled()?"aidsOn":"aidsOff",lang);
    aide.setAttribute("aria-label",this.master?aide.textContent:t("radar",lang)+" / "+aide.textContent);
    aide.setAttribute("aria-pressed",String(this.aidsEnabled()));
    wiper.hidden=!this.isWetWeather();wiper.textContent=t(this.wipers?"wiperOn":"wiperOff",lang);
    wiper.setAttribute("aria-pressed",String(this.wipers));
    this.radarTimer=0;
  }
  clearTraffic() {
    if(this.traffic){
      this.scene.remove(this.traffic.model);
      // Vehicle construction shares imported GLB GPU resources; never dispose them with an actor.
      this.traffic=null;
    }
    if(this.physics)this.physics.traffic=null;
  }
  resetExamRun(){
    this.parkedReplay.reset(this.physics.state);
    this.replayView=null;this.rainTime=0;
    this.radarTimer=this.radarAudioTimer=0;this.sensors=[null,null,null];
    this.clearTraffic();
    if(!this.practice)this.prepareTraffic();
  }
  prepareTraffic(){
    const ch=this.currentChallenge;
    if(!["sham_shui_po","west_kowloon"].includes(ch.locationId))return;
    const {spawn,lotBounds:b}=ch, v=this.currentVehicle, fx=-Math.sin(spawn.yaw),fz=-Math.cos(spawn.yaw);
    // An authored lane test: require a generous staging interval behind the player.
    const w=1.72,l=4.12;
    const inBounds=(p,margin)=>p.every(q=>q.x>b.minX+margin&&q.x<b.maxX-margin&&q.z>b.minZ+margin&&q.z<b.maxZ-margin);
    const clear=p=>inBounds(p,.20)&&!satMTV(p,getBoxCorners2D(ch.bay.x,ch.bay.z,ch.bay.width+.2,ch.bay.length+.2,ch.bay.yaw))&&
      !ch.obstacles.some(o=>satMTV(p,getBoxCorners2D(o.x,o.z,o.width+.22,o.length+.22,o.yaw)));
    const positions=[];
    for(let d=Math.max(5.85,v.length*.5+2.75);d<=11.5;d+=.25){
      const x=spawn.x-fx*d,z=spawn.z-fz*d;
      if(clear(getBoxCorners2D(x,z,w,l,spawn.yaw)))positions.push(d);
      else if(positions.length)break;
    }
    if(positions.length<4)return;
    const origin=positions.at(-1), end=positions[0], x=spawn.x-fx*origin,z=spawn.z-fz*origin;
    const box={id:"waiting_traffic",kind:"npc_car",x,z,width:w,length:l,height:1.42,yaw:spawn.yaw};
    if(satMTV(getBoxCorners2D(x,z,w,l,spawn.yaw),getBoxCorners2D(spawn.x,spawn.z,v.width+.8,v.length+.8,spawn.yaw)))return;
    const model=makeVehicle({id:"sedan",width:w,length:l,height:1.42,color:0xecae57});
    model.rotation.y=spawn.yaw;
    model.position.set(x,getGroundHeight(ch,x,z),z);
    this.scene.add(model);
    this.traffic={box,model,origin,end,d:origin,age:0,wait:0,horn:0};
    this.physics.traffic=box;
  }
  stepTraffic(dt){
    const q=this.traffic;if(!q)return;
    q.age+=dt;q.horn=Math.max(0,q.horn-dt);
    const s=this.physics.state, v=this.currentVehicle, spawn=this.currentChallenge.spawn;
    const fx=-Math.sin(spawn.yaw),fz=-Math.cos(spawn.yaw);
    const forward=(s.x-q.box.x)*fx+(s.z-q.box.z)*fz;
    const across=Math.abs((s.x-q.box.x)*Math.cos(spawn.yaw)-(s.z-q.box.z)*Math.sin(spawn.yaw));
    const waiting=forward>0&&forward<10&&across<(v.width+q.box.width)/2+.4;
    const next=Math.max(q.end,q.d-dt*1.2);
    if(q.age>3&&next<q.d){
      const x=spawn.x-fx*next,z=spawn.z-fz*next;
      const predicted=getBoxCorners2D(x,z,q.box.width+.4,q.box.length+1,spawn.yaw);
      if(!satMTV(predicted,getBoxCorners2D(s.x,s.z,v.width+.4,v.length+1,s.yaw))){
        q.d=next;q.box.x=x;q.box.z=z;
        q.model.position.set(x,getGroundHeight(this.currentChallenge,x,z),z);
      }
    }
    q.wait=waiting?q.wait+dt:0;
    if(q.wait>6&&q.horn===0){
      q.horn=9;this.audio.cueTone(306,.28,.045,"triangle",378);
      if(!s.parkReady)this.ui.showBanner(t("waitingCar",this.save.lang),"info",1.05);
    }
  }
  clearPracticeHistory(seed = true) {
    this.practiceHistory.reset(seed && this.practice && !this.isLoadingStage ? this.physics : null);
    this.refreshPracticeControls();
  }
  refreshPracticeControls() {
    this.ui.syncPracticeControls(this.practice, this.canRewind());
  }
  canRewind() {
    return this.practice && !this.isLoadingStage &&
      (this.screen === "playing" || this.screen === "won") && this.practiceHistory.canRewind();
  }
  rewindPractice() {
    if (!this.canRewind() || !this.practiceHistory.rewind(this.physics)) return false;
    this.screen = "playing";
    this.ui.setScreen("playing");
    this.parkedReplay.reset(this.physics.state);
    this.replayView=null;this.radarTimer=0;
    this.syncVehicleTransform();
    this.ui.showBanner(t("rewound", this.save.lang), "success", 1.15);
    this.refreshPracticeControls();
    this.updateWindowState();
    return true;
  }
  startGame(practice = false, master = false) {
    this.audio.unlock();
    this.audio.play("ignition", 0.55);
    const fromPractice = this.practice, fromMaster=this.master;
    this.practice = practice === true;
    this.master = !this.practice&&master===true;
    if(this.master)this.cameraMode="cockpit";
    // Never inherit a practice pose when returning to the scored challenge.
    if (fromPractice || this.practice || fromMaster || this.master) this.resetCurrentStage();
    this.screen = "playing";
    this.ui.setScreen("playing");
    if (this.practice) this.ui.showBanner(t("practiceNoScore", this.save.lang), "info", 2.3);
    else if(this.master)this.ui.showBanner(t("masterInfo",this.save.lang),"info",2.5);
    else if (fromPractice) this.ui.showBanner("", "info", 0);
    this.syncUI();
  }
  selectChallenge(id) {
    const ch = getChallengeById(id);
    const veh = ch.allowedVehicles.includes(this.currentVehicle.id) ? this.currentVehicle : VEHICLES[ch.defaultVehicle];
    this.save.lastChallengeId = ch.id;
    this.save.lastVehicleId = veh.id;
    persistSave(this.save);
    if (this.screen === "won") this.screen = "playing";
    this.ui.setScreen(this.screen);
    this.loadStageAndVehicle(ch, veh);
  }
  selectVehicle(id) {
    if (!this.currentChallenge.allowedVehicles.includes(id)) return;
    const veh = VEHICLES[id];
    this.save.lastVehicleId = veh.id;
    persistSave(this.save);
    if (this.screen === "won") this.screen = "playing";
    this.ui.setScreen(this.screen);
    this.loadStageAndVehicle(this.currentChallenge, veh);
  }
  setTransmission(mode, forgiving) {
    this.save.transmission = mode;
    if (typeof forgiving === "boolean") this.save.forgivingClutch = forgiving;
    persistSave(this.save);
    this.physics.setTransmission(mode, this.save.forgivingClutch);
    this.clearPracticeHistory();
    this.syncUI();
  }
  shiftGear(gear) {
    const liveClutch = this.input.poll().clutch;
    return this.physics.shiftGear(gear, liveClutch);
  }
  stepAutoGear(dir) {
    const order = ["P", "R", "N", "D"];
    const idx = order.indexOf(this.physics.state.gear);
    const nextIdx = Math.max(0, Math.min(order.length - 1, idx + dir));
    this.physics.shiftGear(order[nextIdx]);
  }
  restartIgnition() {
    if (this.physics.state.stalled) {
      this.physics.restartIgnition();
      this.audio.play("ignition", 0.65);
    }
  }
  setCameraMode(mode) {
    if(this.master&&mode!=="cockpit")return false;
    this.cameraMode = mode;
    this.syncUI();
  }
  resetCurrentStage() {
    this.physics.reset(
      this.currentVehicle,
      this.currentChallenge,
      this.save.transmission,
      this.save.forgivingClutch
    );
    if (this.screen === "won") {
      this.screen = "playing";
      this.ui.setScreen("playing");
    }
    this.clearPracticeHistory();
    this.resetExamRun();
    this.syncVehicleTransform();
  }
  handleResize = () => {
    const w = this.canvas.parentElement?.clientWidth || window.innerWidth;
    const h = this.canvas.parentElement?.clientHeight || window.innerHeight;
    this.mainCamera.aspect = w / Math.max(1, h);
    this.mainCamera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.mirrors.updateLayout(0, w, h);
  };
  syncVehicleTransform() {
    if (!this.playerRig) return;
    const s = this.physics.state;
    const root = this.playerRig.root;
    root.position.set(s.x, s.y, s.z);
    root.rotation.order = "YXZ";
    root.rotation.set(s.pitch, s.yaw, s.roll);
    const wheelNorm = s.steerAngle / this.currentVehicle.maxSteerRad;
    this.playerRig.steeringWheel.rotation.z = wheelNorm * 4.2;
    if (this.sunLight) {
      this.sunLight.target.position.set(s.x, s.y, s.z);
      this.sunLight.target.updateMatrixWorld();
    }
  }
  keepCameraInView(state,desiredX,desiredY,desiredZ) {
    const sx=state.x,sy=state.y+.80,sz=state.z;
    const dx=desiredX-sx,dy=desiredY-sy,dz=desiredZ-sz;
    const limitKinds=["wall","pillar","container","dock","barrier","building"];
    let best=1;
    for(const o of this.currentChallenge.obstacles){
      if(!limitKinds.includes(o.kind)||o.height<.8)continue;
      const cs=Math.cos(o.yaw),sn=Math.sin(o.yaw),ox=sx-o.x,oz=sz-o.z;
      const ground=getGroundHeight(this.currentChallenge,o.x,o.z);
      const origin=[ox*cs-oz*sn,sy-ground,ox*sn+oz*cs];
      const delta=[dx*cs-dz*sn,dy,dx*sn+dz*cs];
      const low=[-o.width/2-.10,-.10,-o.length/2-.10],high=[o.width/2+.10,o.height+.10,o.length/2+.10];
      let near=0,far=best;
      for(let j=0;j<3;j++){
        if(Math.abs(delta[j])<1e-6){
          if(origin[j]<low[j]||origin[j]>high[j]){near=1.1;break;}
        } else {
          const a=(low[j]-origin[j])/delta[j], b=(high[j]-origin[j])/delta[j];
          near=Math.max(near,Math.min(a,b));far=Math.min(far,Math.max(a,b));
          if(near>far)break;
        }
      }
      if(near<=far&&near>=0)best=Math.min(best,Math.max(.08,near-.045));
    }
    this.mainCamera.position.set(sx+dx*best,sy+dy*best,sz+dz*best);
  }
  updateMainCamera(dt) {
    const s = this.physics.state;
    const v = this.currentVehicle;
    if (this.screen === "title") {
      this.titleOrbitAngle += dt * 0.22;
      const isIndoor = this.currentChallenge.locationId === "lok_fu";
      const dist = isIndoor ? 5.6 : Math.max(7, v.length * 1.3);
      const camY = isIndoor ? 2.25 : 3.1;
      const cx = s.x + Math.sin(this.titleOrbitAngle) * dist;
      const cz = s.z + Math.cos(this.titleOrbitAngle) * dist;
      this.keepCameraInView(s,cx,s.y+camY,cz);
      this.mainCamera.lookAt(s.x, s.y + 0.95, s.z);
      if (this.playerRig) this.playerRig.cockpitGroup.visible = false;
      return;
    }
    if (this.cameraMode === "cockpit" && this.playerRig) {
      this.playerRig.cockpitGroup.visible = true;
      this.playerRig.root.updateMatrixWorld(true);
      const eyeLocal = new THREE3.Vector3(v.driverEye.x, v.driverEye.y, v.driverEye.z);
      const lookLocal = new THREE3.Vector3(v.driverEye.x, v.driverEye.y - 0.1, v.driverEye.z - 12);
      const eyeWorld = eyeLocal.applyMatrix4(this.playerRig.root.matrixWorld);
      const lookWorld = lookLocal.applyMatrix4(this.playerRig.root.matrixWorld);
      this.mainCamera.position.copy(eyeWorld);
      this.mainCamera.lookAt(lookWorld);
      this.mainCamera.fov = 66;
      this.mainCamera.updateProjectionMatrix();
    } else if (this.playerRig) {
      this.playerRig.cockpitGroup.visible = false;
      const isIndoor = this.currentChallenge.locationId === "lok_fu";
      const backDist = Math.max(5.6, v.length * 1.12);
      const height = isIndoor ? 2.65 : Math.max(3, v.height * 1.5);
      const fx = -Math.sin(s.yaw);
      const fz = -Math.cos(s.yaw);
      this.keepCameraInView(s,s.x-fx*backDist,s.y+height,s.z-fz*backDist);
      this.mainCamera.lookAt(s.x + fx * 2.5, s.y + v.height * 0.5, s.z + fz * 2.5);
      this.mainCamera.fov = 58;
      this.mainCamera.updateProjectionMatrix();
    }
  }
  stepSimulation(dt) {
    if (this.isLoadingStage || this.paused) return;
    if (this.screen === "playing") {
      const inp = this.input.poll();
      this.stepTraffic(dt);
      this.physics.step(dt, inp);
      this.parkedReplay.capture(dt,this.physics.state);
      if (this.practice) {
        this.practiceHistory.advance(dt, this.physics);
        this.refreshPracticeControls();
      }
      this.syncVehicleTransform();
      const s = this.physics.state;
      if (s.parkReady) {
        this.handleWin();
      }
    }
  }
  handleWin() {
    this.screen = "won";
    const medal = this.practice ? null : this.physics.computeMedal();
    this.audio.play("park_chime", 0.75);
    if (!this.practice) this.recordChallengeResult(medal);
    this.refreshPracticeControls();
    this.replayView={recording:this.parkedReplay.snapshot(),elapsed:0};
    this.ui.showWinModal(
      this.save.lang,
      this.currentChallenge,
      this.currentVehicle,
      this.physics.state,
      medal, this.master,
      parkingMetrics(this.physics.state,this.currentVehicle,this.currentChallenge.bay)
    );
  }
  recordChallengeResult(medal) {
    const cid = this.currentChallenge.id;
    const rank = { none: 0, bronze: 1, silver: 2, gold: 3 };
    if(this.master)this.save.masterPasses[cid]=true;
    if(medal==="gold")this.save.oneTakePasses[cid]=true;
    const prev = this.save.medals[cid] ?? "none";
    if (rank[medal] > rank[prev]) {
      this.save.medals[cid] = medal;
    }
    this.save.bestAccuracy[cid] = Math.max(
      this.save.bestAccuracy[cid] ?? 0,
      this.physics.state.accuracyPct
    );
    persistSave(this.save);
  }
  requestNextFrame() {
    requestAnimationFrame(this.loop);
  }
  loop = (time) => {
    this.requestNextFrame();
    this.timer.update(time);
    const dt = Math.min(0.05, Math.max(1e-3, this.timer.getDelta()));
    this.stepSimulation(dt);
    this.updateMainCamera(dt);
    const s = this.physics.state;
    const isHeavy = this.currentVehicle.id === "bus" || this.currentVehicle.id === "truck";
    const reversingBeep = this.currentVehicle.hasReverseBeep && s.gear === "R" && this.screen === "playing";
    this.audio.updateEngine(dt, s.rpm, s.stalled, isHeavy, reversingBeep, this.screen === "playing");
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.mirrors.updateLayout(dt, w, h);
    if (this.screen !== "title" && this.playerRig) {
      this.playerRig.root.updateMatrixWorld(true);
      this.mirrors.renderMirrors(this.renderer, this.scene, this.playerRig.cockpitGroup);
    }
    // Mirrors still need the exterior, but the driver's camera sits inside it.
    const shell=this.playerRig?.exteriorGroup;
    if(shell) shell.visible=!this.playerRig.cockpitGroup.visible;
    this.renderer.render(this.scene, this.mainCamera);
    if(shell) shell.visible=true;
    if (this.screen !== "title") {
      this.mirrors.renderOverlay(this.renderer);
      this.updateExamUI(dt,w,h);
      this.ui.updateFrame(dt, s, this.currentVehicle, this.mirrors.rects, this.mirrors.getEnlargedSlot(),
        this.screen === "playing" && !this.isLoadingStage ? s.parkingHint : null);
    }
    this.updateWindowState();
  };
  updateExamUI(dt,w,h){
    const s=this.physics.state, v=this.currentVehicle, ch=this.currentChallenge;
    const active=this.screen==="playing"&&!this.isLoadingStage&&!this.paused;
    const reversing=s.gear==="R"||s.speed<-.15;
    const {radar,rearGuide:guide, radarWedges, radarText, guidePaths, overhead}=this.examUI;
    const visible=active&&this.aidsEnabled();
    radar.hidden=!visible;
    guide.hidden=!visible||!reversing;
    if(visible){
      this.radarTimer-=dt;
      if(this.radarTimer<=0||this.radarReversing!==reversing){
        this.radarTimer=.095;this.radarReversing=reversing;
        this.sensors=parkingRadar(s,v,[...ch.obstacles,...(this.traffic?[this.traffic.box]:[])],ch.lotBounds,reversing);
        this.sensors.forEach((distance,i)=>{
          radarWedges[i].dataset.zone=distance===null?"clear":distance<.48?"red":distance<1.3?"amber":"green";
        });
        const distance=this.sensors.reduce((min,x)=>x===null?min:Math.min(x,min),Infinity);
        const tag=this.save.lang==="zh"?(reversing?"尾":"頭"):(reversing?"REAR":"FRONT");
        radarText.textContent=tag+" · "+(Number.isFinite(distance)?Math.round(distance*100)+" cm":"—");
        radar.classList.toggle("rear",reversing);
      }
      const nearest=this.sensors.reduce((min,x)=>x===null?min:Math.min(x,min),Infinity);
      const inMotion=reversing||Math.abs(s.speed)>.08;
      this.radarAudioTimer-=dt;
      if(inMotion&&nearest<=RADAR_MAX&&this.radarAudioTimer<=0){
        this.audio.cueTone(nearest<.48?1220:970,.066,nearest<.48?.085:.054);
        this.radarAudioTimer=radarBeepInterval(nearest);
      }else if(!inMotion||!Number.isFinite(nearest))this.radarAudioTimer=0;
      if(reversing&&this.playerRig){
        const cam=this.mirrors.centerCam, projected=this.projectedGuidePoint, depth=this.guideDepthPoint;
        reverseGuide(s,v,ch).forEach((line,i)=>{
          let part="",down=false;
          for(const p of line){
            projected.set(p.x,p.y,p.z);
            depth.copy(projected).applyMatrix4(cam.matrixWorldInverse);
            if(depth.z>=-.13){down=false;continue;}
            projected.project(cam);
            if(Math.abs(projected.x)>3||Math.abs(projected.y)>3){down=false;continue;}
            const x=50+projected.x*(v.hasRearCam?50:-50), y=50-projected.y*50;
            part+=(down?"L":"M")+x.toFixed(1)+" "+y.toFixed(1);down=true;
          }
          guidePaths[i].setAttribute("d",part);
        });
      }
    }else if(this.sensors.some(x=>x!==null))this.sensors=[null,null,null];
    if(this.replayView&&this.screen==="won"&&this.replayView.elapsed<=this.replayView.recording.duration){
      const view=this.replayView;
      drawParkingReplay(overhead,view.recording,view.elapsed,ch,v);
      view.elapsed+=dt;
      if(view.elapsed>view.recording.duration)drawParkingReplay(overhead,view.recording,view.recording.duration,ch,v);
    }
    this.drawWindshield(dt,w,h,active);
  }
  drawWindshield(dt,w,h,active){
    const wet=this.isWetWeather()&&this.screen==="playing", canvas=this.examUI.weather;
    if(wet!==this.lastWetFrame){
      this.lastWetFrame=wet;
      this.ui.hudLayer.classList.toggle("wet-parking",wet);
      for(const slot of ["leftMesh","centerMesh","rightMesh"])this.mirrors[slot].material.color.setHex(wet?0xcadced:0xffffff);
    }
    const show=wet&&this.cameraMode==="cockpit";
    canvas.hidden=!show;
    if(!show)return;
    if(active)this.rainTime+=dt;
    const ctx=canvas.getContext("2d");
    if(!ctx)return;
    const cw=Math.max(1,Math.floor(w*.60)),ch=Math.max(1,Math.floor(h*.36));
    if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch;}
    ctx.clearRect(0,0,cw,ch);
    const cycle=this.rainTime%2.10;
    const sweep=this.wipers&&cycle<.79?Math.sin(cycle/.79*Math.PI):0;
    ctx.lineWidth=1;ctx.strokeStyle="#c4ebff88";ctx.beginPath();
    for(let i=0;i<44;i++){
      const x=((i*71.71)%100)/100*cw;
      const y=((((i*56.27)+this.rainTime*(6+i%5))%100)/100)*ch;
      const rx=x-cw*.50,ry=y-ch*.97;
      // Both arms clear the drops across the portion they have swept.
      const clearing=this.wipers&&cycle<1.32&&Math.abs(rx)<cw*(.11+sweep*.31)&&ry<0&&Math.hypot(rx,ry)<ch*.93;
      if(clearing)continue;
      ctx.moveTo(x,y);ctx.lineTo(x-1-(i%2),y+3+i%4);
    }
    ctx.stroke();
    if(sweep>.003){
      ctx.lineWidth=3.5;ctx.strokeStyle="#17232de6";ctx.lineCap="round";
      for(const q of [.33,.75]){
        const x=cw*q,y=ch*.99,a=-.15-sweep*1.42;
        const ex=x+Math.cos(a)*cw*.11,ey=y+Math.sin(a)*ch*.71;
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(ex,ey);ctx.stroke();
        ctx.beginPath();ctx.moveTo(ex-cw*.053,ey+ch*.13);ctx.lineTo(ex+cw*.044,ey-ch*.15);ctx.stroke();
      }
    }
  }
  updateWindowState() {
    const s = this.physics.state;
    if (!window.game) return;
    window.game.state = {
      screen: this.screen === "won" ? "gameover" : this.screen,
      score: s.accuracyPct,
      lives: Math.max(0, 3 - s.contacts),
      challengeId: this.currentChallenge.id,
      vehicleId: this.currentVehicle.id,
      transmission: s.transmission,
      gear: s.gear,
      stalled: s.stalled,
      handbrake: s.handbrake,
      contacts: s.contacts,
      accuracyPct: s.accuracyPct,
      allCornersIn: s.allCornersIn,
      parkReady: s.parkReady,
      parkingHint: s.parkingHint,
      practice: this.practice,
      canRewind: this.canRewind(),
      master:this.master, parkingAssists:this.aidsEnabled(), sensors:[...this.sensors],
      steeringCuts:s.steeringCuts, stalls:s.stalls,
      waitingTraffic:this.traffic?{x:this.traffic.box.x,z:this.traffic.box.z}:null,
      cameraMode: this.cameraMode,
      enlargedMirror: this.mirrors.getEnlargedSlot(),
      lang: this.save.lang,
      player: {
        x: Math.round(s.x * 1e3) / 1e3,
        y: Math.round(s.y * 1e3) / 1e3,
        z: Math.round(s.z * 1e3) / 1e3,
        yaw: Math.round(s.yaw * 1e3) / 1e3,
        speed: Math.round(s.speed * 1e3) / 1e3,
        steerAngle: Math.round(s.steerAngle * 1e3) / 1e3,
        rpm: Math.round(s.rpm)
      }
    };
  }
  exposeWindowHandle() {
    const handle = {
      state: {
        screen: "title",
        score: 0,
        lives: 3,
        challengeId: this.currentChallenge.id,
        vehicleId: this.currentVehicle.id,
        transmission: this.save.transmission,
        gear: "D",
        stalled: false,
        handbrake: false,
        contacts: 0,
        accuracyPct: 0,
        allCornersIn: false,
        parkReady: false,
        cameraMode: this.cameraMode,
        enlargedMirror: null,
        lang: this.save.lang,
        player: { x: 0, y: 0, z: 0, yaw: 0, speed: 0, steerAngle: 0, rpm: 850 }
      },
      sim: (seconds) => {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = 1 / 60;
        for (let i = 0; i < steps; i++) {
          this.stepSimulation(dt);
        }
        this.updateMainCamera(dt);
        if (this.screen !== "title" && this.playerRig) {
          this.playerRig.root.updateMatrixWorld(true);
          this.mirrors.renderMirrors(this.renderer, this.scene, this.playerRig.cockpitGroup);
        }
        this.updateWindowState();
      },
      pause: () => {
        this.input.handleBlur();
        this.input.touchState.steerInput = 0;
        this.input.touchState.wheelTarget = null;
        this.input.touchState.throttle = 0;
        this.input.touchState.brake = 0;
        this.input.touchState.clutch = 0;
        this.paused = true;
      },
      resume: () => {
        this.paused = false;
      },
      startGame: () => this.startGame(),
      startPractice: () => this.startGame(true),
      rewindPractice: () => this.rewindPractice(),
      selectChallenge: (id) => this.selectChallenge(id),
      selectVehicle: (id) => this.selectVehicle(id),
      setTransmission: (mode, forgiving) => this.setTransmission(mode, forgiving),
      setControls: (ctrl) => {
        this.input.scriptOverride = Object.keys(ctrl).length > 0 ? ctrl : null;
      },
      shiftGear: (g) => this.shiftGear(g),
      setHandbrake: (on) => this.physics.toggleHandbrake(on),
      restartIgnition: () => this.restartIgnition(),
      setCameraMode: (m) => this.setCameraMode(m),
      toggleMirrorZoom: (slot) => this.mirrors.toggleZoom(slot),
      placeVehicle: (x, z, yaw) => {
        this.physics.placeVehicle(x, z, yaw);
        this.clearPracticeHistory();
        this.syncVehicleTransform();
        this.updateWindowState();
      },
      sampleMirrors: () => {
        if (this.playerRig) {
          this.playerRig.root.updateMatrixWorld(true);
          this.mirrors.renderMirrors(this.renderer, this.scene, this.playerRig.cockpitGroup);
        }
        return this.mirrors.samplePixels(this.renderer);
      }
    };
    window.game = handle;
    this.updateWindowState();
  }
};
new HKParkingGame();
