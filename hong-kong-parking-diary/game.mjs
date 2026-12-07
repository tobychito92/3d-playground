// src/main.ts
import * as THREE3 from "three";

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
  parkAlmostMsg: { zh: "\u56DB\u8F2A\u5165\u4F4D\uFF01\u505C\u8ECA\u4E26\u62C9\u624B\u63A3\uFF0F\u5165P\u6CE2\u5B8C\u6210", en: "In bay! Stop & pull P-Brake or P" },
  parkSuccessTitle: { zh: "\u6CCA\u8ECA\u5B8C\u6210\uFF01", en: "Parked Cleanly!" },
  medalGold: { zh: "\u91D1\u724C", en: "GOLD" },
  medalSilver: { zh: "\u9280\u724C", en: "SILVER" },
  medalBronze: { zh: "\u9285\u724C", en: "BRONZE" },
  accuracy: { zh: "\u6E96\u78BA\u5EA6", en: "Accuracy" },
  nextStage: { zh: "\u4E0B\u4E00\u95DC", en: "Next Stage" },
  replay: { zh: "\u518D\u8A66\u4E00\u6B21", en: "Replay" },
  close: { zh: "\u95DC\u9589", en: "Close" },
  selectStage: { zh: "\u9078\u64C7\u5834\u5730\u8207\u95DC\u5361\uFF0812\u95DC\uFF09", en: "Select Location & Challenge (12)" },
  selectVehicle: { zh: "\u9078\u64C7\u5EA7\u99D5\uFF085\u6B3E\u8ECA\u578B\uFF09", en: "Select Vehicle (5 Models)" },
  lowClearance: { zh: "\u9650\u9AD8\u4E0D\u5165", en: "Low Clearance" },
  inspiredNote: {
    zh: "\u539F\u5275\u9999\u6E2F\u98A8\u8C8C\u9748\u611F\u5834\u666F \xB7 \u7121\u771F\u5BE6\u8ECA\u724C\u53CA\u54C1\u724C",
    en: "Original HK-inspired scenes \xB7 Fictional signs & plates"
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
    const merged = {
      steerInput,
      wheelTarget,
      throttle,
      brake,
      clutch
    };
    if (this.scriptOverride) {
      return {
        steerInput: this.scriptOverride.steerInput ?? merged.steerInput,
        wheelTarget: this.scriptOverride.wheelTarget !== void 0 ? this.scriptOverride.wheelTarget : merged.wheelTarget,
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
  guideLinesMesh;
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
    this.guideLinesMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({
        map: this.createRearCamOverlayTex(),
        transparent: true,
        toneMapped: false
      })
    );
    this.guideLinesMesh.visible = false;
    this.overlayScene.add(this.leftMesh, this.centerMesh, this.rightMesh, this.guideLinesMesh);
  }
  createRearCamOverlayTex() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 160;
    const ctx = c.getContext("2d");
    ctx.clearRect(0, 0, 256, 160);
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(72, 224, 138, 0.85)";
    ctx.beginPath();
    ctx.moveTo(42, 154);
    ctx.lineTo(74, 52);
    ctx.moveTo(214, 154);
    ctx.lineTo(182, 52);
    ctx.stroke();
    ctx.strokeStyle = "rgba(242, 193, 56, 0.85)";
    ctx.beginPath();
    ctx.moveTo(58, 102);
    ctx.lineTo(198, 102);
    ctx.stroke();
    ctx.strokeStyle = "rgba(232, 76, 66, 0.9)";
    ctx.beginPath();
    ctx.moveTo(46, 138);
    ctx.lineTo(210, 138);
    ctx.stroke();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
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
    this.guideLinesMesh.visible = spec.hasRearCam;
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
    const topSafe = compact ? 42 : 54;
    const sideW = Math.round(Math.max(106, Math.min(176, viewW * 0.155)));
    const sideH = Math.round(sideW * 0.62);
    const centerW = Math.round(
      this.isRearCam ? Math.max(132, Math.min(220, viewW * 0.19)) : Math.max(150, Math.min(256, viewW * 0.22))
    );
    const centerH = Math.round(this.isRearCam ? centerW * 0.6 : centerW * 0.37);
    const base = {
      left: { x: 10, y: topSafe + 8, w: sideW, h: sideH },
      center: { x: Math.round((viewW - centerW) * 0.5), y: compact ? 6 : 10, w: centerW, h: centerH },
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
    placeMesh(this.guideLinesMesh, this.rects.center, this.enlargedSlot === "center" ? 3 : 1);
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
      lastContactId: null,
      contactFlash: 0,
      cornersInBay: [false, false, false, false],
      allCornersIn: false,
      headingErrDeg: 90,
      centerErrM: 10,
      accuracyPct: 0,
      parkReady: false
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
        const recenter = 1.9 * rollingFactor * dt;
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
        const biteStart = s.forgivingClutch ? 0.18 : 0.28;
        const biteEnd = s.forgivingClutch ? 0.78 : 0.72;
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
    for (const obs of this.challenge.obstacles) {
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
    let errRad = Math.abs(normalizeAngle(s.yaw - bay.yaw));
    if (bay.anyDirection) {
      const altErr = Math.abs(normalizeAngle(s.yaw - (bay.yaw + Math.PI)));
      errRad = Math.min(errRad, altErr);
    }
    s.headingErrDeg = errRad * 180 / Math.PI;
    s.centerErrM = Math.hypot(s.x - bay.x, s.z - bay.z);
    const headingScore = Math.max(0, 1 - s.headingErrDeg / 16);
    const centerScore = Math.max(0, 1 - s.centerErrM / 1.2);
    const cornerRatio = inCount / 4;
    s.accuracyPct = Math.round((headingScore * 0.45 + centerScore * 0.35 + cornerRatio * 0.2) * 100);
    const parkedSecured = s.handbrake || s.transmission === "auto" && s.gear === "P";
    s.parkReady = s.allCornersIn && s.headingErrDeg <= 13 && Math.abs(s.speed) < 0.08 && parkedSecured;
  }
  computeMedal() {
    const s = this.state;
    if (!s.parkReady) return "none";
    if (s.contacts === 0 && s.accuracyPct >= 82) return "gold";
    if (s.contacts <= 1 && s.accuracyPct >= 62) return "silver";
    return "bronze";
  }
};

// src/platform.ts
var SAVE_KEY = "hk_parking_diary_v1";
var DEFAULT_SAVE = {
  schemaVersion: 1,
  lang: "zh",
  transmission: "auto",
  forgivingClutch: true,
  muted: false,
  medals: {},
  bestAccuracy: {},
  lastChallengeId: "lok_fu_1"
};
var memFallback = /* @__PURE__ */ new Map();
function cloneDefault() {
  return {
    ...DEFAULT_SAVE,
    medals: {},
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
      muted: Boolean(obj.muted),
      medals: obj.medals && typeof obj.medals === "object" ? { ...obj.medals } : {},
      bestAccuracy: obj.bestAccuracy && typeof obj.bestAccuracy === "object" ? { ...obj.bestAccuracy } : {},
      lastChallengeId: typeof obj.lastChallengeId === "string" && obj.lastChallengeId.length > 0 ? obj.lastChallengeId : DEFAULT_SAVE.lastChallengeId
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
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
var SceneBuilder = class {
  loader = new GLTFLoader();
  texLoader = new THREE2.TextureLoader();
  glbCache = /* @__PURE__ */ new Map();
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
  async preloadModels() {
    const paths = [
      "./hatchback.glb",
      "./van.glb",
      "./minibus.glb",
      "./bus.glb",
      "./truck.glb",
      "./npc_sedan.glb",
      "./npc_mpv.glb"
    ];
    await Promise.all(
      paths.map(async (p) => {
        if (this.glbCache.has(p)) return;
        try {
          const gltf = await this.loader.loadAsync(p);
          gltf.scene.traverse((obj) => {
            if (obj.isMesh) {
              const m = obj;
              m.castShadow = true;
              m.receiveShadow = true;
            }
          });
          this.glbCache.set(p, gltf.scene);
        } catch (err) {
          console.warn("Model load fallback for", p, err);
        }
      })
    );
  }
  async buildPlayerRig(spec) {
    if (!this.glbCache.has(spec.modelPath)) {
      await this.preloadModels();
    }
    const root = new THREE2.Group();
    const exteriorGroup = new THREE2.Group();
    const cockpitGroup = new THREE2.Group();
    const cached = this.glbCache.get(spec.modelPath);
    if (cached) {
      const clone = cached.clone(true);
      exteriorGroup.add(clone);
    } else {
      const fallback = new THREE2.Mesh(
        new THREE2.BoxGeometry(spec.width, spec.height * 0.7, spec.length),
        new THREE2.MeshStandardMaterial({ color: spec.accentColor, roughness: 0.4 })
      );
      fallback.position.y = spec.height * 0.45;
      exteriorGroup.add(fallback);
    }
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
    sunLight.shadow.bias = -5e-4;
    envGroup.add(sunLight);
    envGroup.add(sunLight.target);
    const isIndoor = challenge.locationId === "lok_fu";
    const isWet = challenge.lighting === "wet_night" || challenge.locationId === "west_kowloon" || challenge.locationId === "sham_shui_po";
    const groundTex = isIndoor ? this.textures.concreteFloor : this.textures.asphalt;
    const groundMat = new THREE2.MeshStandardMaterial({
      map: groundTex,
      roughness: challenge.lighting === "wet_night" ? 0.24 : isWet ? 0.42 : 0.72,
      metalness: challenge.lighting === "wet_night" ? 0.22 : 0.06,
      color: challenge.lighting === "wet_night" ? 7108228 : 16777215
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
    this.addLocationSetDressing(envGroup, challenge);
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
          hemiInt: 1.55,
          sunColor: 16774366,
          sunInt: 1.85,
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
      const path = obs.npcModel === "mpv" ? "./npc_mpv.glb" : "./npc_sedan.glb";
      const cached = this.glbCache.get(path);
      if (cached) {
        const clone = cached.clone(true);
        if (obs.color !== void 0) {
          clone.traverse((child) => {
            if (child.isMesh) {
              const m = child;
              const mat = m.material;
              if (mat && (mat.name.includes("NpcBody") || mat.name.includes("NpcMpvBody"))) {
                const copy = mat.clone();
                copy.color.setHex(obs.color);
                m.material = copy;
              }
            }
          });
        }
        group.add(clone);
      } else {
        const m = new THREE2.Mesh(
          new THREE2.BoxGeometry(obs.width, obs.height, obs.length),
          new THREE2.MeshStandardMaterial({ color: obs.color ?? 9147806, roughness: 0.4 })
        );
        m.position.y = obs.height * 0.5;
        m.castShadow = true;
        m.receiveShadow = true;
        group.add(m);
      }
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
  addLocationSetDressing(envGroup, challenge) {
    if (challenge.locationId === "lok_fu") {
      const ceil = new THREE2.Mesh(
        new THREE2.PlaneGeometry(20, 26),
        new THREE2.MeshStandardMaterial({ color: 6910072, roughness: 0.9, side: THREE2.DoubleSide })
      );
      ceil.rotation.x = Math.PI / 2;
      ceil.position.y = 3.65;
      envGroup.add(ceil);
      const tubeMat = new THREE2.MeshBasicMaterial({ color: 16775398 });
      for (let z = -8; z <= 8; z += 4) {
        const tube = new THREE2.Mesh(new THREE2.BoxGeometry(2.6, 0.08, 0.22), tubeMat);
        tube.position.set(-1.5, 3.58, z);
        envGroup.add(tube);
      }
      const ramp = new THREE2.Mesh(
        new THREE2.BoxGeometry(4.2, 0.3, 6),
        new THREE2.MeshStandardMaterial({ map: this.textures.concreteFloor, roughness: 0.8 })
      );
      ramp.position.set(-4.6, 0.9, -9.2);
      ramp.rotation.x = 0.28;
      envGroup.add(ramp);
    } else if (challenge.locationId === "west_kowloon") {
      const water = new THREE2.Mesh(
        new THREE2.PlaneGeometry(140, 140),
        new THREE2.MeshStandardMaterial({ color: 2837859, roughness: 0.22, metalness: 0.35 })
      );
      water.rotation.x = -Math.PI / 2;
      water.position.set(62, -1.1, 0);
      envGroup.add(water);
      const bldgColors = [4016990, 4937064, 3556436, 5594219];
      for (let i = 0; i < 14; i++) {
        const h = 14 + i * 19 % 28;
        const w = 4 + i * 7 % 5;
        const tower = new THREE2.Mesh(
          new THREE2.BoxGeometry(w, h, w),
          new THREE2.MeshStandardMaterial({ color: bldgColors[i % bldgColors.length], roughness: 0.7 })
        );
        tower.position.set(42 + i % 3 * 7, h * 0.5 - 1, -45 + i * 7.2);
        envGroup.add(tower);
      }
    } else if (challenge.locationId === "sham_shui_po") {
      const palette = [13944498, 12892326, 12108988, 14203044, 12560786];
      const isNight = challenge.lighting === "wet_night";
      for (let side of [-1, 1]) {
        for (let i = 0; i < 6; i++) {
          const z = -12.5 + i * 5;
          const h = 9.5 + i % 3 * 2.5;
          const bldg = new THREE2.Mesh(
            new THREE2.BoxGeometry(4.5, h, 4.7),
            new THREE2.MeshStandardMaterial({
              map: this.textures.concreteWall,
              color: palette[(i + (side > 0 ? 2 : 0)) % palette.length],
              roughness: 0.85
            })
          );
          bldg.position.set(side * 7.8, h * 0.5, z);
          envGroup.add(bldg);
          const signCol = i % 2 === 0 ? 14703162 : 2396520;
          const sb = new THREE2.Mesh(
            new THREE2.BoxGeometry(1.4, 0.75, 0.14),
            new THREE2.MeshStandardMaterial({
              color: signCol,
              emissive: signCol,
              emissiveIntensity: isNight ? 0.95 : 0.12,
              roughness: 0.35
            })
          );
          sb.position.set(side * 5, 3.6 + i % 2 * 0.8, z);
          envGroup.add(sb);
        }
      }
    } else if (challenge.locationId === "sai_ying_pun") {
      const wallMat = new THREE2.MeshStandardMaterial({ map: this.textures.concreteWall, color: 10262153, roughness: 0.9 });
      for (let i = 0; i < 6; i++) {
        const z = -12 + i * 4.8;
        const y = getGroundHeight(challenge, 0, z);
        const terraceL = new THREE2.Mesh(new THREE2.BoxGeometry(4.2, 5.5, 4.6), wallMat);
        terraceL.position.set(-7.6, y + 2.4, z);
        const terraceR = new THREE2.Mesh(new THREE2.BoxGeometry(4.2, 4.2, 4.6), wallMat);
        terraceR.position.set(7.8, y + 1.8, z);
        envGroup.add(terraceL, terraceR);
      }
    } else if (challenge.locationId === "kowloon_city") {
      const canopy = new THREE2.Mesh(
        new THREE2.BoxGeometry(18.5, 0.35, 22),
        new THREE2.MeshStandardMaterial({ color: 6122872, roughness: 0.65, metalness: 0.25 })
      );
      canopy.position.set(-1, 5.1, -2.5);
      canopy.castShadow = true;
      envGroup.add(canopy);
    } else if (challenge.locationId === "kwai_chung") {
      const craneMat = new THREE2.MeshStandardMaterial({ color: 3894924, roughness: 0.6 });
      for (let i = 0; i < 3; i++) {
        const leg = new THREE2.Mesh(new THREE2.BoxGeometry(1.2, 22, 1.2), craneMat);
        leg.position.set(24, 11, -18 + i * 16);
        const boom = new THREE2.Mesh(new THREE2.BoxGeometry(16, 1.1, 1.1), craneMat);
        boom.position.set(20, 20, -18 + i * 16);
        envGroup.add(leg, boom);
      }
    }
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

// src/ui.ts
var UIController = class {
  root;
  cb;
  input;
  // Dynamic elements cached for 60fps updates without innerHTML thrashing
  titleOverlay;
  hudLayer;
  statusBanner;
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
            <div class="title-card-row">
              <button class="hk-btn dark" id="t-trans-auto"></button>
              <button class="hk-btn dark" id="t-trans-manual"></button>
              <button class="hk-btn dark" id="t-forgiving-btn"></button>
            </div>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
            <button class="hk-btn amber" id="t-stages-btn" style="padding:12px 18px; font-size:15px;"></button>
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

        <!-- 3 Live Mirror Interactive Hitboxes -->
        <div class="mirror-hit" id="m-hit-left">
          <span class="mirror-label" id="m-lbl-left">\u5DE6\u5074\u93E1</span>
        </div>
        <div class="mirror-hit" id="m-hit-center">
          <span class="mirror-label" id="m-lbl-center">\u5012\u5F8C\u93E1</span>
          <span class="mirror-badge" id="m-badge-center" style="display:none;">REAR CAM</span>
        </div>
        <div class="mirror-hit" id="m-hit-right">
          <span class="mirror-label" id="m-lbl-right">\u53F3\u5074\u93E1</span>
        </div>

        <!-- Center Status Toast -->
        <div id="status-banner"></div>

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
            <button class="hud-pill" id="h-keyguide-pill" style="font-size:10px; opacity:0.88; padding:3px 9px; cursor:pointer;">\u2328 A/D \xB7 W/S \xB7 Shift \xB7 Space \xB7 ?</button>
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
                <div class="pedal-bar"><div class="pedal-bar-fill" id="pb-clutch"></div></div>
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
            <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:4px;">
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
    tap("#t-start-btn", () => this.cb.onStart());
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
      let delta = cur - this.wheelStartAngle;
      while (delta > Math.PI) delta -= Math.PI * 2;
      while (delta < -Math.PI) delta += Math.PI * 2;
      this.wheelStartAngle = cur;
      this.wheelAccum = Math.max(-1, Math.min(1, this.wheelAccum - delta / 2.2));
      this.input.touchState.wheelTarget = this.wheelAccum;
    });
    const endWheel = (e) => {
      if (e.pointerId !== this.wheelPointerId) return;
      this.wheelPointerId = null;
      this.input.touchState.wheelTarget = null;
    };
    wheelPad.addEventListener("pointerup", endWheel);
    wheelPad.addEventListener("pointercancel", endWheel);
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
  showBanner(msg, variant = "info", duration = 2.2) {
    this.statusBanner.textContent = msg;
    this.statusBanner.className = `visible${variant === "danger" ? " danger" : variant === "success" ? " success" : ""}`;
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
    this.root.querySelector("#t-lang-btn").textContent = lang === "zh" ? "EN" : "\u7E41\u4E2D";
    this.root.querySelector("#t-mute-btn").textContent = muted ? "\u{1F507}" : "\u{1F50A}";
    this.root.querySelector("#t-inspired").textContent = t("inspiredNote", lang);
    this.root.querySelector("#t-current-stage").textContent = `${challenge.index}/12 \xB7 ${lang === "zh" ? challenge.locationZh : challenge.locationEn} \u2014 ${lang === "zh" ? challenge.titleZh : challenge.titleEn} (${lang === "zh" ? vehicle.nameZh : vehicle.nameEn})`;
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
        <button class="choice-card${selected ? " selected" : ""}${!allowed ? " locked" : ""}" data-veh="${vid}" ${!allowed ? "disabled" : ""}>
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
        <button class="choice-card${selected ? " selected" : ""}" data-stage="${c.id}">
          <div class="tag-row">
            <span>#${c.index} \xB7 ${lang === "zh" ? c.locationZh : c.locationEn}</span>
            ${medalHtml(m)}
          </div>
          <strong style="font-size:14px;">${lang === "zh" ? c.titleZh : c.titleEn}</strong>
          <div style="font-size:11px; color:#45505b;">${lang === "zh" ? c.briefZh : c.briefEn}</div>
        </button>
      `;
    }).join("");
    body.innerHTML = `
      <div>
        <div style="font-weight:700; margin-bottom:8px; font-size:14px;">${t("selectVehicle", lang)}</div>
        <div class="grid-cards">${vehicleCards}</div>
      </div>
      <div>
        <div style="font-weight:700; margin-bottom:8px; font-size:14px;">${t("selectStage", lang)}</div>
        <div class="grid-cards">${stageCards}</div>
      </div>
    `;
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
  showWinModal(lang, challenge, vehicle, state, medal) {
    this.root.querySelector("#wm-title").textContent = t("parkSuccessTitle", lang);
    const mEl = this.root.querySelector("#wm-medal");
    mEl.className = `medal-badge medal-${medal}`;
    mEl.textContent = medal === "gold" ? t("medalGold", lang) : medal === "silver" ? t("medalSilver", lang) : t("medalBronze", lang);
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
  updateFrame(dt, state, vehicle, mirrorRects, enlargedMirror) {
    if (this.statusTimer > 0) {
      this.statusTimer -= dt;
      if (this.statusTimer <= 0) {
        this.statusBanner.classList.remove("visible");
      }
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
  paused = false;
  cameraMode = "cockpit";
  currentChallenge = CHALLENGES[0];
  currentVehicle = VEHICLES.hatchback;
  envGroup = null;
  sunLight = null;
  playerRig = null;
  titleOrbitAngle = 0.55;
  almostHintCooldown = 0;
  isLoadingStage = false;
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
      onStart: () => this.startGame(),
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
    const [loadedSave] = await Promise.all([loadSave(), this.sceneBuilder.preloadModels()]);
    this.save = loadedSave;
    this.audio.setMuted(this.save.muted);
    this.currentChallenge = getChallengeById(this.save.lastChallengeId);
    this.currentVehicle = VEHICLES[this.currentChallenge.defaultVehicle];
    this.unsubscribeAutoSave = registerAutoSave(() => this.save);
    await this.loadStageAndVehicle(this.currentChallenge, this.currentVehicle);
    this.syncUI();
    this.ui.setScreen(this.screen);
    this.requestNextFrame();
  }
  async loadStageAndVehicle(challenge, vehicle) {
    this.isLoadingStage = true;
    this.currentChallenge = challenge;
    this.currentVehicle = vehicle;
    if (this.envGroup) {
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
    this.playerRig = await this.sceneBuilder.buildPlayerRig(vehicle);
    this.scene.add(this.playerRig.root);
    this.mirrors.attachToVehicle(this.playerRig.root, vehicle);
    this.physics.reset(vehicle, challenge, this.save.transmission, this.save.forgivingClutch);
    this.syncVehicleTransform();
    this.syncUI();
    this.isLoadingStage = false;
  }
  syncUI() {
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
  }
  startGame() {
    this.audio.unlock();
    this.audio.play("ignition", 0.55);
    this.screen = "playing";
    this.ui.setScreen("playing");
    this.syncUI();
  }
  selectChallenge(id) {
    const ch = getChallengeById(id);
    const veh = ch.allowedVehicles.includes(this.currentVehicle.id) ? this.currentVehicle : VEHICLES[ch.defaultVehicle];
    this.save.lastChallengeId = ch.id;
    persistSave(this.save);
    if (this.screen === "won") this.screen = "playing";
    this.ui.setScreen(this.screen);
    this.loadStageAndVehicle(ch, veh);
  }
  selectVehicle(id) {
    if (!this.currentChallenge.allowedVehicles.includes(id)) return;
    const veh = VEHICLES[id];
    if (this.screen === "won") this.screen = "playing";
    this.ui.setScreen(this.screen);
    this.loadStageAndVehicle(this.currentChallenge, veh);
  }
  setTransmission(mode, forgiving) {
    this.save.transmission = mode;
    if (typeof forgiving === "boolean") this.save.forgivingClutch = forgiving;
    persistSave(this.save);
    this.physics.setTransmission(mode, this.save.forgivingClutch);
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
      this.mainCamera.position.set(cx, s.y + camY, cz);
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
      this.mainCamera.position.set(s.x - fx * backDist, s.y + height, s.z - fz * backDist);
      this.mainCamera.lookAt(s.x + fx * 2.5, s.y + v.height * 0.5, s.z + fz * 2.5);
      this.mainCamera.fov = 58;
      this.mainCamera.updateProjectionMatrix();
    }
  }
  stepSimulation(dt) {
    if (this.isLoadingStage || this.paused) return;
    if (this.screen === "playing") {
      const inp = this.input.poll();
      this.physics.step(dt, inp);
      this.syncVehicleTransform();
      const s = this.physics.state;
      if (s.allCornersIn && s.headingErrDeg <= 13 && !s.parkReady) {
        this.almostHintCooldown -= dt;
        if (this.almostHintCooldown <= 0) {
          this.almostHintCooldown = 3.2;
          this.ui.showBanner(t("parkAlmostMsg", this.save.lang), "success", 2.4);
        }
      }
      if (s.parkReady) {
        this.handleWin();
      }
    }
  }
  handleWin() {
    this.screen = "won";
    const medal = this.physics.computeMedal();
    this.audio.play("park_chime", 0.75);
    const cid = this.currentChallenge.id;
    const rank = { none: 0, bronze: 1, silver: 2, gold: 3 };
    const prev = this.save.medals[cid] ?? "none";
    if (rank[medal] > rank[prev]) {
      this.save.medals[cid] = medal;
    }
    this.save.bestAccuracy[cid] = Math.max(
      this.save.bestAccuracy[cid] ?? 0,
      this.physics.state.accuracyPct
    );
    persistSave(this.save);
    this.ui.showWinModal(
      this.save.lang,
      this.currentChallenge,
      this.currentVehicle,
      this.physics.state,
      medal
    );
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
    this.renderer.render(this.scene, this.mainCamera);
    if (this.screen !== "title") {
      this.mirrors.renderOverlay(this.renderer);
      this.ui.updateFrame(dt, s, this.currentVehicle, this.mirrors.rects, this.mirrors.getEnlargedSlot());
    }
    this.updateWindowState();
  };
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
        this.paused = true;
      },
      resume: () => {
        this.paused = false;
      },
      startGame: () => this.startGame(),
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vc3JjL21haW4udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9jaGFsbGVuZ2VzLnRzIiwgIi4uL3NyYy9pMThuLnRzIiwgIi4uL3NyYy9pbnB1dC50cyIsICIuLi9zcmMvbWlycm9ycy50cyIsICIuLi9zcmMvcGh5c2ljcy50cyIsICIuLi9zcmMvcGxhdGZvcm0udHMiLCAiLi4vc3JjL3NjZW5lQnVpbGRlci50cyIsICIuLi9zcmMvdmVoaWNsZXMudHMiLCAiLi4vc3JjL3VpLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQgKiBhcyBUSFJFRSBmcm9tICd0aHJlZSc7XG5pbXBvcnQgeyBBdWRpb1N5c3RlbSB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgQ0hBTExFTkdFUywgZ2V0Q2hhbGxlbmdlQnlJZCB9IGZyb20gJy4vY2hhbGxlbmdlcyc7XG5pbXBvcnQgeyB0IH0gZnJvbSAnLi9pMThuJztcbmltcG9ydCB7IElucHV0TWFuYWdlciB9IGZyb20gJy4vaW5wdXQnO1xuaW1wb3J0IHsgTGl2ZU1pcnJvclN5c3RlbSB9IGZyb20gJy4vbWlycm9ycyc7XG5pbXBvcnQgeyBWZWhpY2xlUGh5c2ljcyB9IGZyb20gJy4vcGh5c2ljcyc7XG5pbXBvcnQgeyBERUZBVUxUX1NBVkUsIGxvYWRTYXZlLCBwZXJzaXN0U2F2ZSwgcmVnaXN0ZXJBdXRvU2F2ZSB9IGZyb20gJy4vcGxhdGZvcm0nO1xuaW1wb3J0IHsgTG9hZGVkUGxheWVyUmlnLCBTY2VuZUJ1aWxkZXIgfSBmcm9tICcuL3NjZW5lQnVpbGRlcic7XG5pbXBvcnQge1xuICBBdXRvR2VhcixcbiAgQ2FtZXJhTW9kZSxcbiAgQ2hhbGxlbmdlU3BlYyxcbiAgR2FtZUhhbmRsZSxcbiAgR2VhcixcbiAgSW5wdXRTdGF0ZSxcbiAgTWVkYWwsXG4gIE1pcnJvclNsb3QsXG4gIFNhdmVEYXRhLFxuICBTY3JlZW5Nb2RlLFxuICBUcmFuc21pc3Npb25Nb2RlLFxuICBWZWhpY2xlSWQsXG4gIFZlaGljbGVTcGVjLFxufSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IFVJQ29udHJvbGxlciB9IGZyb20gJy4vdWknO1xuaW1wb3J0IHsgVkVISUNMRVMgfSBmcm9tICcuL3ZlaGljbGVzJztcblxuY2xhc3MgSEtQYXJraW5nR2FtZSB7XG4gIHByaXZhdGUgY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudDtcbiAgcHJpdmF0ZSB1aVJvb3Q6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHJlbmRlcmVyOiBUSFJFRS5XZWJHTFJlbmRlcmVyO1xuICBwcml2YXRlIHNjZW5lOiBUSFJFRS5TY2VuZTtcbiAgcHJpdmF0ZSBtYWluQ2FtZXJhOiBUSFJFRS5QZXJzcGVjdGl2ZUNhbWVyYTtcbiAgcHJpdmF0ZSB0aW1lcjogVEhSRUUuVGltZXI7XG5cbiAgcHJpdmF0ZSBzY2VuZUJ1aWxkZXI6IFNjZW5lQnVpbGRlcjtcbiAgcHJpdmF0ZSBtaXJyb3JzOiBMaXZlTWlycm9yU3lzdGVtO1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb1N5c3RlbTtcbiAgcHJpdmF0ZSBpbnB1dDogSW5wdXRNYW5hZ2VyO1xuICBwcml2YXRlIHVpOiBVSUNvbnRyb2xsZXI7XG4gIHByaXZhdGUgcGh5c2ljcyE6IFZlaGljbGVQaHlzaWNzO1xuXG4gIHByaXZhdGUgc2F2ZTogU2F2ZURhdGEgPSB7IC4uLkRFRkFVTFRfU0FWRSwgbWVkYWxzOiB7fSwgYmVzdEFjY3VyYWN5OiB7fSB9O1xuICBwcml2YXRlIHNjcmVlbjogU2NyZWVuTW9kZSA9ICd0aXRsZSc7XG4gIHByaXZhdGUgcGF1c2VkID0gZmFsc2U7XG4gIHByaXZhdGUgY2FtZXJhTW9kZTogQ2FtZXJhTW9kZSA9ICdjb2NrcGl0JztcblxuICBwcml2YXRlIGN1cnJlbnRDaGFsbGVuZ2U6IENoYWxsZW5nZVNwZWMgPSBDSEFMTEVOR0VTWzBdO1xuICBwcml2YXRlIGN1cnJlbnRWZWhpY2xlOiBWZWhpY2xlU3BlYyA9IFZFSElDTEVTLmhhdGNoYmFjaztcblxuICBwcml2YXRlIGVudkdyb3VwOiBUSFJFRS5Hcm91cCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHN1bkxpZ2h0OiBUSFJFRS5EaXJlY3Rpb25hbExpZ2h0IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcGxheWVyUmlnOiBMb2FkZWRQbGF5ZXJSaWcgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIHRpdGxlT3JiaXRBbmdsZSA9IDAuNTU7XG4gIHByaXZhdGUgYWxtb3N0SGludENvb2xkb3duID0gMDtcbiAgcHJpdmF0ZSBpc0xvYWRpbmdTdGFnZSA9IGZhbHNlO1xuICBwcml2YXRlIHVuc3Vic2NyaWJlQXV0b1NhdmU6ICgpID0+IHZvaWQgPSAoKSA9PiB7fTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmNhbnZhcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnbC1jYW52YXMnKSBhcyBIVE1MQ2FudmFzRWxlbWVudDtcbiAgICB0aGlzLnVpUm9vdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1sYXllcicpIGFzIEhUTUxFbGVtZW50O1xuXG4gICAgdGhpcy5yZW5kZXJlciA9IG5ldyBUSFJFRS5XZWJHTFJlbmRlcmVyKHtcbiAgICAgIGNhbnZhczogdGhpcy5jYW52YXMsXG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBwb3dlclByZWZlcmVuY2U6ICdoaWdoLXBlcmZvcm1hbmNlJyxcbiAgICB9KTtcbiAgICB0aGlzLnJlbmRlcmVyLnNldFBpeGVsUmF0aW8oTWF0aC5taW4od2luZG93LmRldmljZVBpeGVsUmF0aW8gfHwgMSwgMikpO1xuICAgIHRoaXMucmVuZGVyZXIub3V0cHV0Q29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICAgIHRoaXMucmVuZGVyZXIudG9uZU1hcHBpbmcgPSBUSFJFRS5BQ0VTRmlsbWljVG9uZU1hcHBpbmc7XG4gICAgdGhpcy5yZW5kZXJlci50b25lTWFwcGluZ0V4cG9zdXJlID0gMS4wODtcbiAgICB0aGlzLnJlbmRlcmVyLnNoYWRvd01hcC5lbmFibGVkID0gdHJ1ZTtcbiAgICB0aGlzLnJlbmRlcmVyLnNoYWRvd01hcC50eXBlID0gVEhSRUUuUENGU2hhZG93TWFwO1xuXG4gICAgdGhpcy5zY2VuZSA9IG5ldyBUSFJFRS5TY2VuZSgpO1xuICAgIHRoaXMubWFpbkNhbWVyYSA9IG5ldyBUSFJFRS5QZXJzcGVjdGl2ZUNhbWVyYSg2MiwgMTYgLyA5LCAwLjEyLCAxNjApO1xuICAgIHRoaXMudGltZXIgPSBuZXcgVEhSRUUuVGltZXIoKTtcblxuICAgIHRoaXMuc2NlbmVCdWlsZGVyID0gbmV3IFNjZW5lQnVpbGRlcigpO1xuICAgIHRoaXMubWlycm9ycyA9IG5ldyBMaXZlTWlycm9yU3lzdGVtKCk7XG4gICAgdGhpcy5hdWRpbyA9IG5ldyBBdWRpb1N5c3RlbShmYWxzZSk7XG5cbiAgICB0aGlzLmlucHV0ID0gbmV3IElucHV0TWFuYWdlcihcbiAgICAgIHtcbiAgICAgICAgb25TaGlmdEdlYXI6IChnKSA9PiB0aGlzLnNoaWZ0R2VhcihnKSxcbiAgICAgICAgb25BdXRvU2hpZnRTdGVwOiAoZGlyKSA9PiB0aGlzLnN0ZXBBdXRvR2VhcihkaXIpLFxuICAgICAgICBvblRvZ2dsZUhhbmRicmFrZTogKCkgPT4gdGhpcy5waHlzaWNzPy50b2dnbGVIYW5kYnJha2UoKSxcbiAgICAgICAgb25SZXN0YXJ0SWduaXRpb246ICgpID0+IHRoaXMucmVzdGFydElnbml0aW9uKCksXG4gICAgICAgIG9uVG9nZ2xlQ2FtZXJhOiAoKSA9PiB0aGlzLnNldENhbWVyYU1vZGUodGhpcy5jYW1lcmFNb2RlID09PSAnY29ja3BpdCcgPyAnY2hhc2UnIDogJ2NvY2twaXQnKSxcbiAgICAgICAgb25SZXRyeTogKCkgPT4gdGhpcy5yZXNldEN1cnJlbnRTdGFnZSgpLFxuICAgICAgICBvbkZpcnN0R2VzdHVyZTogKCkgPT4gdGhpcy5hdWRpby51bmxvY2soKSxcbiAgICAgIH0sXG4gICAgICAoKSA9PiB0aGlzLnNhdmUudHJhbnNtaXNzaW9uLFxuICAgICAgKCkgPT4gdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5wYXVzZWRcbiAgICApO1xuXG4gICAgdGhpcy51aSA9IG5ldyBVSUNvbnRyb2xsZXIodGhpcy51aVJvb3QsIHRoaXMuaW5wdXQsIHtcbiAgICAgIG9uU3RhcnQ6ICgpID0+IHRoaXMuc3RhcnRHYW1lKCksXG4gICAgICBvblNlbGVjdENoYWxsZW5nZTogKGlkKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgndWlfY2xpY2snLCAwLjQ1KTtcbiAgICAgICAgdGhpcy5zZWxlY3RDaGFsbGVuZ2UoaWQpO1xuICAgICAgfSxcbiAgICAgIG9uU2VsZWN0VmVoaWNsZTogKGlkKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgndWlfY2xpY2snLCAwLjQ1KTtcbiAgICAgICAgdGhpcy5zZWxlY3RWZWhpY2xlKGlkKTtcbiAgICAgIH0sXG4gICAgICBvblRvZ2dsZUxhbmc6ICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCd1aV9jbGljaycsIDAuNDUpO1xuICAgICAgICB0aGlzLnNhdmUubGFuZyA9IHRoaXMuc2F2ZS5sYW5nID09PSAnemgnID8gJ2VuJyA6ICd6aCc7XG4gICAgICAgIHBlcnNpc3RTYXZlKHRoaXMuc2F2ZSk7XG4gICAgICAgIHRoaXMuc3luY1VJKCk7XG4gICAgICB9LFxuICAgICAgb25TZXRUcmFuc21pc3Npb246IChtb2RlLCBmb3JnaXZpbmcpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCd1aV9jbGljaycsIDAuNDUpO1xuICAgICAgICBjb25zdCBuZXh0Rm9yZ2l2aW5nID1cbiAgICAgICAgICBtb2RlID09PSAnbWFudWFsJyAmJiB0aGlzLnNhdmUudHJhbnNtaXNzaW9uID09PSAnbWFudWFsJyAmJiBmb3JnaXZpbmcgPT09IHVuZGVmaW5lZFxuICAgICAgICAgICAgPyAhdGhpcy5zYXZlLmZvcmdpdmluZ0NsdXRjaFxuICAgICAgICAgICAgOiBmb3JnaXZpbmcgPz8gdGhpcy5zYXZlLmZvcmdpdmluZ0NsdXRjaDtcbiAgICAgICAgdGhpcy5zZXRUcmFuc21pc3Npb24obW9kZSwgbmV4dEZvcmdpdmluZyk7XG4gICAgICB9LFxuICAgICAgb25Ub2dnbGVDYW1lcmE6ICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCd1aV9jbGljaycsIDAuNDUpO1xuICAgICAgICB0aGlzLnNldENhbWVyYU1vZGUodGhpcy5jYW1lcmFNb2RlID09PSAnY29ja3BpdCcgPyAnY2hhc2UnIDogJ2NvY2twaXQnKTtcbiAgICAgIH0sXG4gICAgICBvblJldHJ5OiAoKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgndWlfY2xpY2snLCAwLjQ1KTtcbiAgICAgICAgdGhpcy5yZXNldEN1cnJlbnRTdGFnZSgpO1xuICAgICAgfSxcbiAgICAgIG9uVG9nZ2xlTXV0ZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnNhdmUubXV0ZWQgPSAhdGhpcy5zYXZlLm11dGVkO1xuICAgICAgICB0aGlzLmF1ZGlvLnNldE11dGVkKHRoaXMuc2F2ZS5tdXRlZCk7XG4gICAgICAgIHBlcnNpc3RTYXZlKHRoaXMuc2F2ZSk7XG4gICAgICAgIHRoaXMuc3luY1VJKCk7XG4gICAgICB9LFxuICAgICAgb25TaGlmdEdlYXI6IChnKSA9PiB0aGlzLnNoaWZ0R2VhcihnKSxcbiAgICAgIG9uVG9nZ2xlSGFuZGJyYWtlOiAoKSA9PiB0aGlzLnBoeXNpY3M/LnRvZ2dsZUhhbmRicmFrZSgpLFxuICAgICAgb25SZXN0YXJ0SWduaXRpb246ICgpID0+IHRoaXMucmVzdGFydElnbml0aW9uKCksXG4gICAgICBvblRhcE1pcnJvcjogKHNsb3QpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCd1aV9jbGljaycsIDAuMzUpO1xuICAgICAgICB0aGlzLm1pcnJvcnMudG9nZ2xlWm9vbShzbG90KTtcbiAgICAgIH0sXG4gICAgICBvbk5leHRDaGFsbGVuZ2U6ICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCd1aV9jbGljaycsIDAuNDUpO1xuICAgICAgICBjb25zdCBpZHggPSBDSEFMTEVOR0VTLmZpbmRJbmRleCgoYykgPT4gYy5pZCA9PT0gdGhpcy5jdXJyZW50Q2hhbGxlbmdlLmlkKTtcbiAgICAgICAgY29uc3QgbmV4dCA9IENIQUxMRU5HRVNbKGlkeCArIDEpICUgQ0hBTExFTkdFUy5sZW5ndGhdO1xuICAgICAgICB0aGlzLnNlbGVjdENoYWxsZW5nZShuZXh0LmlkKTtcbiAgICAgIH0sXG4gICAgICBvbkZpcnN0R2VzdHVyZTogKCkgPT4gdGhpcy5hdWRpby51bmxvY2soKSxcbiAgICB9KTtcblxuICAgIC8vIExpc3RlbiBmb3IgcGlja2VyIG9wZW4gcmVxdWVzdCBzbyBpdCBhbHdheXMgcmVuZGVycyBsYXRlc3QgbWVkYWxzL2NsZWFyYW5jZVxuICAgIGNvbnN0IHBpY2tlck1vZGFsID0gdGhpcy51aVJvb3QucXVlcnlTZWxlY3RvcignI3BpY2tlci1tb2RhbCcpO1xuICAgIHBpY2tlck1vZGFsPy5hZGRFdmVudExpc3RlbmVyKCdyZXF1ZXN0LXJlbmRlcicsICgpID0+IHtcbiAgICAgIHRoaXMudWkucmVuZGVyUGlja2VyQ29udGVudCh0aGlzLnNhdmUubGFuZywgdGhpcy5jdXJyZW50Q2hhbGxlbmdlLCB0aGlzLmN1cnJlbnRWZWhpY2xlLCB0aGlzLnNhdmUpO1xuICAgIH0pO1xuXG4gICAgLy8gSW5pdCBwaHlzaWNzIGltbWVkaWF0ZWx5IHdpdGggZGVmYXVsdCBjaGFsbGVuZ2UgJiB2ZWhpY2xlIHNvIHdpbmRvdy5nYW1lIGlzIHZhbGlkIGF0IGJvb3RcbiAgICB0aGlzLnBoeXNpY3MgPSB0aGlzLmNyZWF0ZVBoeXNpY3MoKTtcblxuICAgIHRoaXMuaGFuZGxlUmVzaXplKCk7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3Jlc2l6ZScsIHRoaXMuaGFuZGxlUmVzaXplKTtcbiAgICB0aGlzLmNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIHRoaXMucGF1c2VkID0gdHJ1ZTtcbiAgICB9KTtcbiAgICB0aGlzLmNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRyZXN0b3JlZCcsICgpID0+IHtcbiAgICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgfSk7XG5cbiAgICB0aGlzLmV4cG9zZVdpbmRvd0hhbmRsZSgpO1xuICAgIHRoaXMuc3luY1VJKCk7XG4gICAgdGhpcy5ib290KCk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVBoeXNpY3MoKTogVmVoaWNsZVBoeXNpY3Mge1xuICAgIHJldHVybiBuZXcgVmVoaWNsZVBoeXNpY3MoXG4gICAgICB0aGlzLmN1cnJlbnRWZWhpY2xlLFxuICAgICAgdGhpcy5jdXJyZW50Q2hhbGxlbmdlLFxuICAgICAgdGhpcy5zYXZlLnRyYW5zbWlzc2lvbixcbiAgICAgIHRoaXMuc2F2ZS5mb3JnaXZpbmdDbHV0Y2gsXG4gICAgICB7XG4gICAgICAgIG9uQ29udGFjdDogKF9pZCwgc3BlZWQpID0+IHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3RodWRfYnVtcCcsIE1hdGgubWluKDAuOSwgMC4zNSArIHNwZWVkICogMC4xOCkpO1xuICAgICAgICAgIHRoaXMudWkuc2hvd0Jhbm5lcih0KCdjb250YWN0TXNnJywgdGhpcy5zYXZlLmxhbmcpLCAnZGFuZ2VyJywgMS42KTtcbiAgICAgICAgfSxcbiAgICAgICAgb25TdGFsbDogKCkgPT4ge1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheSgnc3RhbGxfY291Z2gnLCAwLjc1KTtcbiAgICAgICAgICB0aGlzLnVpLnNob3dCYW5uZXIodCgnc3RhbGxlZE1zZycsIHRoaXMuc2F2ZS5sYW5nKSwgJ2RhbmdlcicsIDMuNSk7XG4gICAgICAgIH0sXG4gICAgICAgIG9uU2hpZnRSZWplY3RlZDogKHJlYXNvbikgPT4ge1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheSgnZ2Vhcl9ncmluZCcsIDAuNjUpO1xuICAgICAgICAgIGlmIChyZWFzb24gPT09ICduZWVkX2NsdXRjaCcpIHtcbiAgICAgICAgICAgIHRoaXMudWkuc2hvd0Jhbm5lcih0KCduZWVkQ2x1dGNoTXNnJywgdGhpcy5zYXZlLmxhbmcpLCAnZGFuZ2VyJywgMi4wKTtcbiAgICAgICAgICB9IGVsc2UgaWYgKHJlYXNvbiA9PT0gJ3Jldl9sb2Nrb3V0Jykge1xuICAgICAgICAgICAgdGhpcy51aS5zaG93QmFubmVyKHQoJ3JldkxvY2tvdXRNc2cnLCB0aGlzLnNhdmUubGFuZyksICdkYW5nZXInLCAyLjApO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLnVpLnNob3dCYW5uZXIodCgnbmVlZEJyYWtlU2hpZnRNc2cnLCB0aGlzLnNhdmUubGFuZyksICdpbmZvJywgMS44KTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIG9uU2hpZnRTdWNjZXNzOiAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdzaGlmdF9jbHVuaycsIDAuNik7XG4gICAgICAgIH0sXG4gICAgICAgIG9uSGFuZGJyYWtlVG9nZ2xlOiAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdoYW5kYnJha2UnLCAwLjYpO1xuICAgICAgICB9LFxuICAgICAgfVxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIGFzeW5jIGJvb3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgLy8gSHlkcmF0ZSBzYXZlZCBwcmVmZXJlbmNlcyAmIG1lZGFscyBhc3luY2hyb25vdXNseSB3aXRob3V0IGJsb2NraW5nIHJlbmRlclxuICAgIGNvbnN0IFtsb2FkZWRTYXZlXSA9IGF3YWl0IFByb21pc2UuYWxsKFtsb2FkU2F2ZSgpLCB0aGlzLnNjZW5lQnVpbGRlci5wcmVsb2FkTW9kZWxzKCldKTtcbiAgICB0aGlzLnNhdmUgPSBsb2FkZWRTYXZlO1xuICAgIHRoaXMuYXVkaW8uc2V0TXV0ZWQodGhpcy5zYXZlLm11dGVkKTtcbiAgICB0aGlzLmN1cnJlbnRDaGFsbGVuZ2UgPSBnZXRDaGFsbGVuZ2VCeUlkKHRoaXMuc2F2ZS5sYXN0Q2hhbGxlbmdlSWQpO1xuICAgIHRoaXMuY3VycmVudFZlaGljbGUgPSBWRUhJQ0xFU1t0aGlzLmN1cnJlbnRDaGFsbGVuZ2UuZGVmYXVsdFZlaGljbGVdO1xuICAgIHRoaXMudW5zdWJzY3JpYmVBdXRvU2F2ZSA9IHJlZ2lzdGVyQXV0b1NhdmUoKCkgPT4gdGhpcy5zYXZlKTtcblxuICAgIGF3YWl0IHRoaXMubG9hZFN0YWdlQW5kVmVoaWNsZSh0aGlzLmN1cnJlbnRDaGFsbGVuZ2UsIHRoaXMuY3VycmVudFZlaGljbGUpO1xuICAgIHRoaXMuc3luY1VJKCk7XG4gICAgdGhpcy51aS5zZXRTY3JlZW4odGhpcy5zY3JlZW4pO1xuICAgIHRoaXMucmVxdWVzdE5leHRGcmFtZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBsb2FkU3RhZ2VBbmRWZWhpY2xlKGNoYWxsZW5nZTogQ2hhbGxlbmdlU3BlYywgdmVoaWNsZTogVmVoaWNsZVNwZWMpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0aGlzLmlzTG9hZGluZ1N0YWdlID0gdHJ1ZTtcbiAgICB0aGlzLmN1cnJlbnRDaGFsbGVuZ2UgPSBjaGFsbGVuZ2U7XG4gICAgdGhpcy5jdXJyZW50VmVoaWNsZSA9IHZlaGljbGU7XG5cbiAgICAvLyBEaXNwb3NlIG9sZCBlbnZpcm9ubWVudFxuICAgIGlmICh0aGlzLmVudkdyb3VwKSB7XG4gICAgICB0aGlzLnNjZW5lLnJlbW92ZSh0aGlzLmVudkdyb3VwKTtcbiAgICAgIHRoaXMuZW52R3JvdXAgPSBudWxsO1xuICAgIH1cbiAgICBpZiAodGhpcy5wbGF5ZXJSaWcpIHtcbiAgICAgIHRoaXMuc2NlbmUucmVtb3ZlKHRoaXMucGxheWVyUmlnLnJvb3QpO1xuICAgICAgdGhpcy5wbGF5ZXJSaWcgPSBudWxsO1xuICAgIH1cblxuICAgIGNvbnN0IGJ1aWx0ID0gdGhpcy5zY2VuZUJ1aWxkZXIuYnVpbGRFbnZpcm9ubWVudCh0aGlzLnNjZW5lLCBjaGFsbGVuZ2UpO1xuICAgIHRoaXMuZW52R3JvdXAgPSBidWlsdC5lbnZHcm91cDtcbiAgICB0aGlzLnN1bkxpZ2h0ID0gYnVpbHQuc3VuTGlnaHQ7XG5cbiAgICB0aGlzLnBsYXllclJpZyA9IGF3YWl0IHRoaXMuc2NlbmVCdWlsZGVyLmJ1aWxkUGxheWVyUmlnKHZlaGljbGUpO1xuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMucGxheWVyUmlnLnJvb3QpO1xuICAgIHRoaXMubWlycm9ycy5hdHRhY2hUb1ZlaGljbGUodGhpcy5wbGF5ZXJSaWcucm9vdCwgdmVoaWNsZSk7XG5cbiAgICB0aGlzLnBoeXNpY3MucmVzZXQodmVoaWNsZSwgY2hhbGxlbmdlLCB0aGlzLnNhdmUudHJhbnNtaXNzaW9uLCB0aGlzLnNhdmUuZm9yZ2l2aW5nQ2x1dGNoKTtcbiAgICB0aGlzLnN5bmNWZWhpY2xlVHJhbnNmb3JtKCk7XG4gICAgdGhpcy5zeW5jVUkoKTtcbiAgICB0aGlzLmlzTG9hZGluZ1N0YWdlID0gZmFsc2U7XG4gIH1cblxuICBwcml2YXRlIHN5bmNVSSgpOiB2b2lkIHtcbiAgICB0aGlzLnVpLnN5bmNTdGF0aWNUZXh0KFxuICAgICAgdGhpcy5zYXZlLmxhbmcsXG4gICAgICB0aGlzLmN1cnJlbnRDaGFsbGVuZ2UsXG4gICAgICB0aGlzLmN1cnJlbnRWZWhpY2xlLFxuICAgICAgdGhpcy5zYXZlLnRyYW5zbWlzc2lvbixcbiAgICAgIHRoaXMuc2F2ZS5mb3JnaXZpbmdDbHV0Y2gsXG4gICAgICB0aGlzLmNhbWVyYU1vZGUsXG4gICAgICB0aGlzLnNhdmUubXV0ZWQsXG4gICAgICB0aGlzLnNhdmVcbiAgICApO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0R2FtZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIHRoaXMuYXVkaW8ucGxheSgnaWduaXRpb24nLCAwLjU1KTtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnVpLnNldFNjcmVlbigncGxheWluZycpO1xuICAgIHRoaXMuc3luY1VJKCk7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0Q2hhbGxlbmdlKGlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBjaCA9IGdldENoYWxsZW5nZUJ5SWQoaWQpO1xuICAgIGNvbnN0IHZlaCA9IGNoLmFsbG93ZWRWZWhpY2xlcy5pbmNsdWRlcyh0aGlzLmN1cnJlbnRWZWhpY2xlLmlkKVxuICAgICAgPyB0aGlzLmN1cnJlbnRWZWhpY2xlXG4gICAgICA6IFZFSElDTEVTW2NoLmRlZmF1bHRWZWhpY2xlXTtcbiAgICB0aGlzLnNhdmUubGFzdENoYWxsZW5nZUlkID0gY2guaWQ7XG4gICAgcGVyc2lzdFNhdmUodGhpcy5zYXZlKTtcbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd3b24nKSB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnVpLnNldFNjcmVlbih0aGlzLnNjcmVlbik7XG4gICAgdGhpcy5sb2FkU3RhZ2VBbmRWZWhpY2xlKGNoLCB2ZWgpO1xuICB9XG5cbiAgcHVibGljIHNlbGVjdFZlaGljbGUoaWQ6IFZlaGljbGVJZCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdXJyZW50Q2hhbGxlbmdlLmFsbG93ZWRWZWhpY2xlcy5pbmNsdWRlcyhpZCkpIHJldHVybjtcbiAgICBjb25zdCB2ZWggPSBWRUhJQ0xFU1tpZF07XG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAnd29uJykgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy51aS5zZXRTY3JlZW4odGhpcy5zY3JlZW4pO1xuICAgIHRoaXMubG9hZFN0YWdlQW5kVmVoaWNsZSh0aGlzLmN1cnJlbnRDaGFsbGVuZ2UsIHZlaCk7XG4gIH1cblxuICBwdWJsaWMgc2V0VHJhbnNtaXNzaW9uKG1vZGU6IFRyYW5zbWlzc2lvbk1vZGUsIGZvcmdpdmluZz86IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnNhdmUudHJhbnNtaXNzaW9uID0gbW9kZTtcbiAgICBpZiAodHlwZW9mIGZvcmdpdmluZyA9PT0gJ2Jvb2xlYW4nKSB0aGlzLnNhdmUuZm9yZ2l2aW5nQ2x1dGNoID0gZm9yZ2l2aW5nO1xuICAgIHBlcnNpc3RTYXZlKHRoaXMuc2F2ZSk7XG4gICAgdGhpcy5waHlzaWNzLnNldFRyYW5zbWlzc2lvbihtb2RlLCB0aGlzLnNhdmUuZm9yZ2l2aW5nQ2x1dGNoKTtcbiAgICB0aGlzLnN5bmNVSSgpO1xuICB9XG5cbiAgcHVibGljIHNoaWZ0R2VhcihnZWFyOiBHZWFyKTogYm9vbGVhbiB7XG4gICAgY29uc3QgbGl2ZUNsdXRjaCA9IHRoaXMuaW5wdXQucG9sbCgpLmNsdXRjaDtcbiAgICByZXR1cm4gdGhpcy5waHlzaWNzLnNoaWZ0R2VhcihnZWFyLCBsaXZlQ2x1dGNoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3RlcEF1dG9HZWFyKGRpcjogMSB8IC0xKTogdm9pZCB7XG4gICAgY29uc3Qgb3JkZXI6IEF1dG9HZWFyW10gPSBbJ1AnLCAnUicsICdOJywgJ0QnXTtcbiAgICBjb25zdCBpZHggPSBvcmRlci5pbmRleE9mKHRoaXMucGh5c2ljcy5zdGF0ZS5nZWFyIGFzIEF1dG9HZWFyKTtcbiAgICBjb25zdCBuZXh0SWR4ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4ob3JkZXIubGVuZ3RoIC0gMSwgaWR4ICsgZGlyKSk7XG4gICAgdGhpcy5waHlzaWNzLnNoaWZ0R2VhcihvcmRlcltuZXh0SWR4XSk7XG4gIH1cblxuICBwdWJsaWMgcmVzdGFydElnbml0aW9uKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnBoeXNpY3Muc3RhdGUuc3RhbGxlZCkge1xuICAgICAgdGhpcy5waHlzaWNzLnJlc3RhcnRJZ25pdGlvbigpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdpZ25pdGlvbicsIDAuNjUpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzZXRDYW1lcmFNb2RlKG1vZGU6IENhbWVyYU1vZGUpOiB2b2lkIHtcbiAgICB0aGlzLmNhbWVyYU1vZGUgPSBtb2RlO1xuICAgIHRoaXMuc3luY1VJKCk7XG4gIH1cblxuICBwdWJsaWMgcmVzZXRDdXJyZW50U3RhZ2UoKTogdm9pZCB7XG4gICAgdGhpcy5waHlzaWNzLnJlc2V0KFxuICAgICAgdGhpcy5jdXJyZW50VmVoaWNsZSxcbiAgICAgIHRoaXMuY3VycmVudENoYWxsZW5nZSxcbiAgICAgIHRoaXMuc2F2ZS50cmFuc21pc3Npb24sXG4gICAgICB0aGlzLnNhdmUuZm9yZ2l2aW5nQ2x1dGNoXG4gICAgKTtcbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd3b24nKSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICAgIHRoaXMudWkuc2V0U2NyZWVuKCdwbGF5aW5nJyk7XG4gICAgfVxuICAgIHRoaXMuc3luY1ZlaGljbGVUcmFuc2Zvcm0oKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlUmVzaXplID0gKCk6IHZvaWQgPT4ge1xuICAgIGNvbnN0IHcgPSB0aGlzLmNhbnZhcy5wYXJlbnRFbGVtZW50Py5jbGllbnRXaWR0aCB8fCB3aW5kb3cuaW5uZXJXaWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5jYW52YXMucGFyZW50RWxlbWVudD8uY2xpZW50SGVpZ2h0IHx8IHdpbmRvdy5pbm5lckhlaWdodDtcbiAgICB0aGlzLm1haW5DYW1lcmEuYXNwZWN0ID0gdyAvIE1hdGgubWF4KDEsIGgpO1xuICAgIHRoaXMubWFpbkNhbWVyYS51cGRhdGVQcm9qZWN0aW9uTWF0cml4KCk7XG4gICAgdGhpcy5yZW5kZXJlci5zZXRTaXplKHcsIGgsIGZhbHNlKTtcbiAgICB0aGlzLm1pcnJvcnMudXBkYXRlTGF5b3V0KDAsIHcsIGgpO1xuICB9O1xuXG4gIHByaXZhdGUgc3luY1ZlaGljbGVUcmFuc2Zvcm0oKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnBsYXllclJpZykgcmV0dXJuO1xuICAgIGNvbnN0IHMgPSB0aGlzLnBoeXNpY3Muc3RhdGU7XG4gICAgY29uc3Qgcm9vdCA9IHRoaXMucGxheWVyUmlnLnJvb3Q7XG4gICAgcm9vdC5wb3NpdGlvbi5zZXQocy54LCBzLnksIHMueik7XG4gICAgcm9vdC5yb3RhdGlvbi5vcmRlciA9ICdZWFonO1xuICAgIHJvb3Qucm90YXRpb24uc2V0KHMucGl0Y2gsIHMueWF3LCBzLnJvbGwpO1xuXG4gICAgLy8gUm90YXRlIGNvY2twaXQgc3RlZXJpbmcgd2hlZWwgc21vb3RobHkgd2l0aCBmcm9udCB3aGVlbCBzdGVlciBhbmdsZVxuICAgIGNvbnN0IHdoZWVsTm9ybSA9IHMuc3RlZXJBbmdsZSAvIHRoaXMuY3VycmVudFZlaGljbGUubWF4U3RlZXJSYWQ7XG4gICAgdGhpcy5wbGF5ZXJSaWcuc3RlZXJpbmdXaGVlbC5yb3RhdGlvbi56ID0gd2hlZWxOb3JtICogNC4yO1xuXG4gICAgLy8gS2VlcCBzaGFkb3cgZnJ1c3R1bSBjZW50ZXJlZCBuZWFyIHBsYXllciB2ZWhpY2xlXG4gICAgaWYgKHRoaXMuc3VuTGlnaHQpIHtcbiAgICAgIHRoaXMuc3VuTGlnaHQudGFyZ2V0LnBvc2l0aW9uLnNldChzLngsIHMueSwgcy56KTtcbiAgICAgIHRoaXMuc3VuTGlnaHQudGFyZ2V0LnVwZGF0ZU1hdHJpeFdvcmxkKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVNYWluQ2FtZXJhKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5waHlzaWNzLnN0YXRlO1xuICAgIGNvbnN0IHYgPSB0aGlzLmN1cnJlbnRWZWhpY2xlO1xuXG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICAvLyBTY2VuaWMgbGl2ZSAzRCBzaG93Y2FzZSBvcmJpdCBhcm91bmQgdmVoaWNsZSAmIEhvbmcgS29uZyBsb3QgKGtlcHQgY2xlYW5seSBiZWxvdyBpbmRvb3IgY2VpbGluZyEpXG4gICAgICB0aGlzLnRpdGxlT3JiaXRBbmdsZSArPSBkdCAqIDAuMjI7XG4gICAgICBjb25zdCBpc0luZG9vciA9IHRoaXMuY3VycmVudENoYWxsZW5nZS5sb2NhdGlvbklkID09PSAnbG9rX2Z1JztcbiAgICAgIGNvbnN0IGRpc3QgPSBpc0luZG9vciA/IDUuNiA6IE1hdGgubWF4KDcuMCwgdi5sZW5ndGggKiAxLjMpO1xuICAgICAgY29uc3QgY2FtWSA9IGlzSW5kb29yID8gMi4yNSA6IDMuMTtcbiAgICAgIGNvbnN0IGN4ID0gcy54ICsgTWF0aC5zaW4odGhpcy50aXRsZU9yYml0QW5nbGUpICogZGlzdDtcbiAgICAgIGNvbnN0IGN6ID0gcy56ICsgTWF0aC5jb3ModGhpcy50aXRsZU9yYml0QW5nbGUpICogZGlzdDtcbiAgICAgIHRoaXMubWFpbkNhbWVyYS5wb3NpdGlvbi5zZXQoY3gsIHMueSArIGNhbVksIGN6KTtcbiAgICAgIHRoaXMubWFpbkNhbWVyYS5sb29rQXQocy54LCBzLnkgKyAwLjk1LCBzLnopO1xuICAgICAgaWYgKHRoaXMucGxheWVyUmlnKSB0aGlzLnBsYXllclJpZy5jb2NrcGl0R3JvdXAudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmNhbWVyYU1vZGUgPT09ICdjb2NrcGl0JyAmJiB0aGlzLnBsYXllclJpZykge1xuICAgICAgLy8gUmlnaHQtaGFuZC1kcml2ZSBkcml2ZXIncyBzZWF0IG1haW4gcGxheSBjYW1lcmEhXG4gICAgICB0aGlzLnBsYXllclJpZy5jb2NrcGl0R3JvdXAudmlzaWJsZSA9IHRydWU7XG4gICAgICB0aGlzLnBsYXllclJpZy5yb290LnVwZGF0ZU1hdHJpeFdvcmxkKHRydWUpO1xuICAgICAgY29uc3QgZXllTG9jYWwgPSBuZXcgVEhSRUUuVmVjdG9yMyh2LmRyaXZlckV5ZS54LCB2LmRyaXZlckV5ZS55LCB2LmRyaXZlckV5ZS56KTtcbiAgICAgIGNvbnN0IGxvb2tMb2NhbCA9IG5ldyBUSFJFRS5WZWN0b3IzKHYuZHJpdmVyRXllLngsIHYuZHJpdmVyRXllLnkgLSAwLjEwLCB2LmRyaXZlckV5ZS56IC0gMTIpO1xuICAgICAgY29uc3QgZXllV29ybGQgPSBleWVMb2NhbC5hcHBseU1hdHJpeDQodGhpcy5wbGF5ZXJSaWcucm9vdC5tYXRyaXhXb3JsZCk7XG4gICAgICBjb25zdCBsb29rV29ybGQgPSBsb29rTG9jYWwuYXBwbHlNYXRyaXg0KHRoaXMucGxheWVyUmlnLnJvb3QubWF0cml4V29ybGQpO1xuICAgICAgdGhpcy5tYWluQ2FtZXJhLnBvc2l0aW9uLmNvcHkoZXllV29ybGQpO1xuICAgICAgdGhpcy5tYWluQ2FtZXJhLmxvb2tBdChsb29rV29ybGQpO1xuICAgICAgdGhpcy5tYWluQ2FtZXJhLmZvdiA9IDY2O1xuICAgICAgdGhpcy5tYWluQ2FtZXJhLnVwZGF0ZVByb2plY3Rpb25NYXRyaXgoKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMucGxheWVyUmlnKSB7XG4gICAgICAvLyBPcHRpb25hbCBDaGFzZSBWaWV3IChubyBmb3JjZWQgc3dpdGNoLCBrZXB0IHVuZGVyIGluZG9vciBjZWlsaW5nKVxuICAgICAgdGhpcy5wbGF5ZXJSaWcuY29ja3BpdEdyb3VwLnZpc2libGUgPSBmYWxzZTtcbiAgICAgIGNvbnN0IGlzSW5kb29yID0gdGhpcy5jdXJyZW50Q2hhbGxlbmdlLmxvY2F0aW9uSWQgPT09ICdsb2tfZnUnO1xuICAgICAgY29uc3QgYmFja0Rpc3QgPSBNYXRoLm1heCg1LjYsIHYubGVuZ3RoICogMS4xMik7XG4gICAgICBjb25zdCBoZWlnaHQgPSBpc0luZG9vciA/IDIuNjUgOiBNYXRoLm1heCgzLjAsIHYuaGVpZ2h0ICogMS41KTtcbiAgICAgIGNvbnN0IGZ4ID0gLU1hdGguc2luKHMueWF3KTtcbiAgICAgIGNvbnN0IGZ6ID0gLU1hdGguY29zKHMueWF3KTtcbiAgICAgIHRoaXMubWFpbkNhbWVyYS5wb3NpdGlvbi5zZXQocy54IC0gZnggKiBiYWNrRGlzdCwgcy55ICsgaGVpZ2h0LCBzLnogLSBmeiAqIGJhY2tEaXN0KTtcbiAgICAgIHRoaXMubWFpbkNhbWVyYS5sb29rQXQocy54ICsgZnggKiAyLjUsIHMueSArIHYuaGVpZ2h0ICogMC41LCBzLnogKyBmeiAqIDIuNSk7XG4gICAgICB0aGlzLm1haW5DYW1lcmEuZm92ID0gNTg7XG4gICAgICB0aGlzLm1haW5DYW1lcmEudXBkYXRlUHJvamVjdGlvbk1hdHJpeCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3RlcFNpbXVsYXRpb24oZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLmlzTG9hZGluZ1N0YWdlIHx8IHRoaXMucGF1c2VkKSByZXR1cm47XG5cbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgY29uc3QgaW5wID0gdGhpcy5pbnB1dC5wb2xsKCk7XG4gICAgICB0aGlzLnBoeXNpY3Muc3RlcChkdCwgaW5wKTtcbiAgICAgIHRoaXMuc3luY1ZlaGljbGVUcmFuc2Zvcm0oKTtcblxuICAgICAgY29uc3QgcyA9IHRoaXMucGh5c2ljcy5zdGF0ZTtcbiAgICAgIC8vIFByb21wdCBwbGF5ZXIgdG8gcHVsbCBoYW5kYnJha2UgLyBQIHdoZW4gYWxsIDQgY29ybmVycyBhcmUgaW5zaWRlIGJheVxuICAgICAgaWYgKHMuYWxsQ29ybmVyc0luICYmIHMuaGVhZGluZ0VyckRlZyA8PSAxMyAmJiAhcy5wYXJrUmVhZHkpIHtcbiAgICAgICAgdGhpcy5hbG1vc3RIaW50Q29vbGRvd24gLT0gZHQ7XG4gICAgICAgIGlmICh0aGlzLmFsbW9zdEhpbnRDb29sZG93biA8PSAwKSB7XG4gICAgICAgICAgdGhpcy5hbG1vc3RIaW50Q29vbGRvd24gPSAzLjI7XG4gICAgICAgICAgdGhpcy51aS5zaG93QmFubmVyKHQoJ3BhcmtBbG1vc3RNc2cnLCB0aGlzLnNhdmUubGFuZyksICdzdWNjZXNzJywgMi40KTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBDaGVjayB2aWN0b3J5IVxuICAgICAgaWYgKHMucGFya1JlYWR5KSB7XG4gICAgICAgIHRoaXMuaGFuZGxlV2luKCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVXaW4oKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSAnd29uJztcbiAgICBjb25zdCBtZWRhbCA9IHRoaXMucGh5c2ljcy5jb21wdXRlTWVkYWwoKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXkoJ3BhcmtfY2hpbWUnLCAwLjc1KTtcblxuICAgIGNvbnN0IGNpZCA9IHRoaXMuY3VycmVudENoYWxsZW5nZS5pZDtcbiAgICBjb25zdCByYW5rOiBSZWNvcmQ8TWVkYWwsIG51bWJlcj4gPSB7IG5vbmU6IDAsIGJyb256ZTogMSwgc2lsdmVyOiAyLCBnb2xkOiAzIH07XG4gICAgY29uc3QgcHJldiA9IHRoaXMuc2F2ZS5tZWRhbHNbY2lkXSA/PyAnbm9uZSc7XG4gICAgaWYgKHJhbmtbbWVkYWxdID4gcmFua1twcmV2XSkge1xuICAgICAgdGhpcy5zYXZlLm1lZGFsc1tjaWRdID0gbWVkYWw7XG4gICAgfVxuICAgIHRoaXMuc2F2ZS5iZXN0QWNjdXJhY3lbY2lkXSA9IE1hdGgubWF4KFxuICAgICAgdGhpcy5zYXZlLmJlc3RBY2N1cmFjeVtjaWRdID8/IDAsXG4gICAgICB0aGlzLnBoeXNpY3Muc3RhdGUuYWNjdXJhY3lQY3RcbiAgICApO1xuICAgIHBlcnNpc3RTYXZlKHRoaXMuc2F2ZSk7XG5cbiAgICB0aGlzLnVpLnNob3dXaW5Nb2RhbChcbiAgICAgIHRoaXMuc2F2ZS5sYW5nLFxuICAgICAgdGhpcy5jdXJyZW50Q2hhbGxlbmdlLFxuICAgICAgdGhpcy5jdXJyZW50VmVoaWNsZSxcbiAgICAgIHRoaXMucGh5c2ljcy5zdGF0ZSxcbiAgICAgIG1lZGFsXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVxdWVzdE5leHRGcmFtZSgpOiB2b2lkIHtcbiAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGhpcy5sb29wKTtcbiAgfVxuXG4gIHByaXZhdGUgbG9vcCA9ICh0aW1lOiBudW1iZXIpOiB2b2lkID0+IHtcbiAgICB0aGlzLnJlcXVlc3ROZXh0RnJhbWUoKTtcbiAgICB0aGlzLnRpbWVyLnVwZGF0ZSh0aW1lKTtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKDAuMDUsIE1hdGgubWF4KDAuMDAxLCB0aGlzLnRpbWVyLmdldERlbHRhKCkpKTtcblxuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgIHRoaXMudXBkYXRlTWFpbkNhbWVyYShkdCk7XG5cbiAgICBjb25zdCBzID0gdGhpcy5waHlzaWNzLnN0YXRlO1xuICAgIGNvbnN0IGlzSGVhdnkgPSB0aGlzLmN1cnJlbnRWZWhpY2xlLmlkID09PSAnYnVzJyB8fCB0aGlzLmN1cnJlbnRWZWhpY2xlLmlkID09PSAndHJ1Y2snO1xuICAgIGNvbnN0IHJldmVyc2luZ0JlZXAgPVxuICAgICAgdGhpcy5jdXJyZW50VmVoaWNsZS5oYXNSZXZlcnNlQmVlcCAmJiBzLmdlYXIgPT09ICdSJyAmJiB0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuYXVkaW8udXBkYXRlRW5naW5lKGR0LCBzLnJwbSwgcy5zdGFsbGVkLCBpc0hlYXZ5LCByZXZlcnNpbmdCZWVwLCB0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKTtcblxuICAgIGNvbnN0IHcgPSB0aGlzLmNhbnZhcy5jbGllbnRXaWR0aCB8fCB3aW5kb3cuaW5uZXJXaWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5jYW52YXMuY2xpZW50SGVpZ2h0IHx8IHdpbmRvdy5pbm5lckhlaWdodDtcbiAgICB0aGlzLm1pcnJvcnMudXBkYXRlTGF5b3V0KGR0LCB3LCBoKTtcblxuICAgIC8vIFJlbmRlciBsaXZlIDMgbWlycm9ycyBPTkxZIHdoZW4gcGxheWluZy93b24gKG9uIHRpdGxlIHNjcmVlbiBzaG93IGNsZWFuIHVub2JzdHJ1Y3RlZCAzRCBzaG93Y2FzZSlcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICd0aXRsZScgJiYgdGhpcy5wbGF5ZXJSaWcpIHtcbiAgICAgIHRoaXMucGxheWVyUmlnLnJvb3QudXBkYXRlTWF0cml4V29ybGQodHJ1ZSk7XG4gICAgICB0aGlzLm1pcnJvcnMucmVuZGVyTWlycm9ycyh0aGlzLnJlbmRlcmVyLCB0aGlzLnNjZW5lLCB0aGlzLnBsYXllclJpZy5jb2NrcGl0R3JvdXApO1xuICAgIH1cblxuICAgIC8vIE1haW4gdmlld3BvcnQgcmVuZGVyXG4gICAgdGhpcy5yZW5kZXJlci5yZW5kZXIodGhpcy5zY2VuZSwgdGhpcy5tYWluQ2FtZXJhKTtcblxuICAgIC8vIENvbXBvc2l0ZSAzIGxpdmUgbWlycm9yIHF1YWRzIG9uIHRvcCBvZiBtYWluIGNhbnZhc1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy5taXJyb3JzLnJlbmRlck92ZXJsYXkodGhpcy5yZW5kZXJlcik7XG4gICAgICB0aGlzLnVpLnVwZGF0ZUZyYW1lKGR0LCBzLCB0aGlzLmN1cnJlbnRWZWhpY2xlLCB0aGlzLm1pcnJvcnMucmVjdHMsIHRoaXMubWlycm9ycy5nZXRFbmxhcmdlZFNsb3QoKSk7XG4gICAgfVxuXG4gICAgdGhpcy51cGRhdGVXaW5kb3dTdGF0ZSgpO1xuICB9O1xuXG4gIHByaXZhdGUgdXBkYXRlV2luZG93U3RhdGUoKTogdm9pZCB7XG4gICAgY29uc3QgcyA9IHRoaXMucGh5c2ljcy5zdGF0ZTtcbiAgICBpZiAoIXdpbmRvdy5nYW1lKSByZXR1cm47XG4gICAgd2luZG93LmdhbWUuc3RhdGUgPSB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuID09PSAnd29uJyA/ICdnYW1lb3ZlcicgOiB0aGlzLnNjcmVlbixcbiAgICAgIHNjb3JlOiBzLmFjY3VyYWN5UGN0LFxuICAgICAgbGl2ZXM6IE1hdGgubWF4KDAsIDMgLSBzLmNvbnRhY3RzKSxcbiAgICAgIGNoYWxsZW5nZUlkOiB0aGlzLmN1cnJlbnRDaGFsbGVuZ2UuaWQsXG4gICAgICB2ZWhpY2xlSWQ6IHRoaXMuY3VycmVudFZlaGljbGUuaWQsXG4gICAgICB0cmFuc21pc3Npb246IHMudHJhbnNtaXNzaW9uLFxuICAgICAgZ2Vhcjogcy5nZWFyLFxuICAgICAgc3RhbGxlZDogcy5zdGFsbGVkLFxuICAgICAgaGFuZGJyYWtlOiBzLmhhbmRicmFrZSxcbiAgICAgIGNvbnRhY3RzOiBzLmNvbnRhY3RzLFxuICAgICAgYWNjdXJhY3lQY3Q6IHMuYWNjdXJhY3lQY3QsXG4gICAgICBhbGxDb3JuZXJzSW46IHMuYWxsQ29ybmVyc0luLFxuICAgICAgcGFya1JlYWR5OiBzLnBhcmtSZWFkeSxcbiAgICAgIGNhbWVyYU1vZGU6IHRoaXMuY2FtZXJhTW9kZSxcbiAgICAgIGVubGFyZ2VkTWlycm9yOiB0aGlzLm1pcnJvcnMuZ2V0RW5sYXJnZWRTbG90KCksXG4gICAgICBsYW5nOiB0aGlzLnNhdmUubGFuZyxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICB4OiBNYXRoLnJvdW5kKHMueCAqIDEwMDApIC8gMTAwMCxcbiAgICAgICAgeTogTWF0aC5yb3VuZChzLnkgKiAxMDAwKSAvIDEwMDAsXG4gICAgICAgIHo6IE1hdGgucm91bmQocy56ICogMTAwMCkgLyAxMDAwLFxuICAgICAgICB5YXc6IE1hdGgucm91bmQocy55YXcgKiAxMDAwKSAvIDEwMDAsXG4gICAgICAgIHNwZWVkOiBNYXRoLnJvdW5kKHMuc3BlZWQgKiAxMDAwKSAvIDEwMDAsXG4gICAgICAgIHN0ZWVyQW5nbGU6IE1hdGgucm91bmQocy5zdGVlckFuZ2xlICogMTAwMCkgLyAxMDAwLFxuICAgICAgICBycG06IE1hdGgucm91bmQocy5ycG0pLFxuICAgICAgfSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBleHBvc2VXaW5kb3dIYW5kbGUoKTogdm9pZCB7XG4gICAgY29uc3QgaGFuZGxlOiBHYW1lSGFuZGxlID0ge1xuICAgICAgc3RhdGU6IHtcbiAgICAgICAgc2NyZWVuOiAndGl0bGUnLFxuICAgICAgICBzY29yZTogMCxcbiAgICAgICAgbGl2ZXM6IDMsXG4gICAgICAgIGNoYWxsZW5nZUlkOiB0aGlzLmN1cnJlbnRDaGFsbGVuZ2UuaWQsXG4gICAgICAgIHZlaGljbGVJZDogdGhpcy5jdXJyZW50VmVoaWNsZS5pZCxcbiAgICAgICAgdHJhbnNtaXNzaW9uOiB0aGlzLnNhdmUudHJhbnNtaXNzaW9uLFxuICAgICAgICBnZWFyOiAnRCcsXG4gICAgICAgIHN0YWxsZWQ6IGZhbHNlLFxuICAgICAgICBoYW5kYnJha2U6IGZhbHNlLFxuICAgICAgICBjb250YWN0czogMCxcbiAgICAgICAgYWNjdXJhY3lQY3Q6IDAsXG4gICAgICAgIGFsbENvcm5lcnNJbjogZmFsc2UsXG4gICAgICAgIHBhcmtSZWFkeTogZmFsc2UsXG4gICAgICAgIGNhbWVyYU1vZGU6IHRoaXMuY2FtZXJhTW9kZSxcbiAgICAgICAgZW5sYXJnZWRNaXJyb3I6IG51bGwsXG4gICAgICAgIGxhbmc6IHRoaXMuc2F2ZS5sYW5nLFxuICAgICAgICBwbGF5ZXI6IHsgeDogMCwgeTogMCwgejogMCwgeWF3OiAwLCBzcGVlZDogMCwgc3RlZXJBbmdsZTogMCwgcnBtOiA4NTAgfSxcbiAgICAgIH0sXG4gICAgICBzaW06IChzZWNvbmRzOiBudW1iZXIpID0+IHtcbiAgICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgICBjb25zdCBkdCA9IDEgLyA2MDtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgICAgdGhpcy5zdGVwU2ltdWxhdGlvbihkdCk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy51cGRhdGVNYWluQ2FtZXJhKGR0KTtcbiAgICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAndGl0bGUnICYmIHRoaXMucGxheWVyUmlnKSB7XG4gICAgICAgICAgdGhpcy5wbGF5ZXJSaWcucm9vdC51cGRhdGVNYXRyaXhXb3JsZCh0cnVlKTtcbiAgICAgICAgICB0aGlzLm1pcnJvcnMucmVuZGVyTWlycm9ycyh0aGlzLnJlbmRlcmVyLCB0aGlzLnNjZW5lLCB0aGlzLnBsYXllclJpZy5jb2NrcGl0R3JvdXApO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMudXBkYXRlV2luZG93U3RhdGUoKTtcbiAgICAgIH0sXG4gICAgICBwYXVzZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnBhdXNlZCA9IHRydWU7XG4gICAgICB9LFxuICAgICAgcmVzdW1lOiAoKSA9PiB7XG4gICAgICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgICB9LFxuICAgICAgc3RhcnRHYW1lOiAoKSA9PiB0aGlzLnN0YXJ0R2FtZSgpLFxuICAgICAgc2VsZWN0Q2hhbGxlbmdlOiAoaWQ6IHN0cmluZykgPT4gdGhpcy5zZWxlY3RDaGFsbGVuZ2UoaWQpLFxuICAgICAgc2VsZWN0VmVoaWNsZTogKGlkOiBWZWhpY2xlSWQpID0+IHRoaXMuc2VsZWN0VmVoaWNsZShpZCksXG4gICAgICBzZXRUcmFuc21pc3Npb246IChtb2RlOiBUcmFuc21pc3Npb25Nb2RlLCBmb3JnaXZpbmc/OiBib29sZWFuKSA9PiB0aGlzLnNldFRyYW5zbWlzc2lvbihtb2RlLCBmb3JnaXZpbmcpLFxuICAgICAgc2V0Q29udHJvbHM6IChjdHJsOiBQYXJ0aWFsPElucHV0U3RhdGU+KSA9PiB7XG4gICAgICAgIHRoaXMuaW5wdXQuc2NyaXB0T3ZlcnJpZGUgPSBPYmplY3Qua2V5cyhjdHJsKS5sZW5ndGggPiAwID8gY3RybCA6IG51bGw7XG4gICAgICB9LFxuICAgICAgc2hpZnRHZWFyOiAoZzogR2VhcikgPT4gdGhpcy5zaGlmdEdlYXIoZyksXG4gICAgICBzZXRIYW5kYnJha2U6IChvbjogYm9vbGVhbikgPT4gdGhpcy5waHlzaWNzLnRvZ2dsZUhhbmRicmFrZShvbiksXG4gICAgICByZXN0YXJ0SWduaXRpb246ICgpID0+IHRoaXMucmVzdGFydElnbml0aW9uKCksXG4gICAgICBzZXRDYW1lcmFNb2RlOiAobTogQ2FtZXJhTW9kZSkgPT4gdGhpcy5zZXRDYW1lcmFNb2RlKG0pLFxuICAgICAgdG9nZ2xlTWlycm9yWm9vbTogKHNsb3Q6IE1pcnJvclNsb3QgfCBudWxsKSA9PiB0aGlzLm1pcnJvcnMudG9nZ2xlWm9vbShzbG90KSxcbiAgICAgIHBsYWNlVmVoaWNsZTogKHg6IG51bWJlciwgejogbnVtYmVyLCB5YXc6IG51bWJlcikgPT4ge1xuICAgICAgICB0aGlzLnBoeXNpY3MucGxhY2VWZWhpY2xlKHgsIHosIHlhdyk7XG4gICAgICAgIHRoaXMuc3luY1ZlaGljbGVUcmFuc2Zvcm0oKTtcbiAgICAgICAgdGhpcy51cGRhdGVXaW5kb3dTdGF0ZSgpO1xuICAgICAgfSxcbiAgICAgIHNhbXBsZU1pcnJvcnM6ICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMucGxheWVyUmlnKSB7XG4gICAgICAgICAgdGhpcy5wbGF5ZXJSaWcucm9vdC51cGRhdGVNYXRyaXhXb3JsZCh0cnVlKTtcbiAgICAgICAgICB0aGlzLm1pcnJvcnMucmVuZGVyTWlycm9ycyh0aGlzLnJlbmRlcmVyLCB0aGlzLnNjZW5lLCB0aGlzLnBsYXllclJpZy5jb2NrcGl0R3JvdXApO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0aGlzLm1pcnJvcnMuc2FtcGxlUGl4ZWxzKHRoaXMucmVuZGVyZXIpO1xuICAgICAgfSxcbiAgICB9O1xuICAgIHdpbmRvdy5nYW1lID0gaGFuZGxlO1xuICAgIHRoaXMudXBkYXRlV2luZG93U3RhdGUoKTtcbiAgfVxufVxuXG5uZXcgSEtQYXJraW5nR2FtZSgpO1xuIiwgImV4cG9ydCB0eXBlIFNmeE5hbWUgPVxuICB8ICdzaGlmdF9jbHVuaydcbiAgfCAnZ2Vhcl9ncmluZCdcbiAgfCAnaGFuZGJyYWtlJ1xuICB8ICd0aHVkX2J1bXAnXG4gIHwgJ3N0YWxsX2NvdWdoJ1xuICB8ICdpZ25pdGlvbidcbiAgfCAncGFya19jaGltZSdcbiAgfCAndWlfY2xpY2snO1xuXG5leHBvcnQgY2xhc3MgQXVkaW9TeXN0ZW0ge1xuICBwcml2YXRlIGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYnVmZmVycyA9IG5ldyBNYXA8U2Z4TmFtZSwgQXVkaW9CdWZmZXI+KCk7XG4gIHByaXZhdGUgYmdtRWw6IEhUTUxBdWRpb0VsZW1lbnQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBlbmdpbmVPc2MxOiBPc2NpbGxhdG9yTm9kZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGVuZ2luZU9zYzI6IE9zY2lsbGF0b3JOb2RlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgZW5naW5lR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSByZXZCZWVwVGltZXIgPSAwO1xuICBwcml2YXRlIHVubG9ja2VkID0gZmFsc2U7XG4gIHByaXZhdGUgbXV0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3Rvcihpbml0aWFsTXV0ZWQgPSBmYWxzZSkge1xuICAgIHRoaXMubXV0ZWQgPSBpbml0aWFsTXV0ZWQ7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tdXRlZDtcbiAgfVxuXG4gIHB1YmxpYyBzZXRNdXRlZChtOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5tdXRlZCA9IG07XG4gICAgaWYgKHRoaXMuYmdtRWwpIHtcbiAgICAgIHRoaXMuYmdtRWwubXV0ZWQgPSBtO1xuICAgICAgaWYgKCFtICYmIHRoaXMudW5sb2NrZWQgJiYgdGhpcy5iZ21FbC5wYXVzZWQpIHtcbiAgICAgICAgdGhpcy5iZ21FbC5wbGF5KCkuY2F0Y2goKCkgPT4ge30pO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAodGhpcy5lbmdpbmVHYWluICYmIHRoaXMuY3R4KSB7XG4gICAgICB0aGlzLmVuZ2luZUdhaW4uZ2Fpbi5zZXRUYXJnZXRBdFRpbWUobSA/IDAgOiAwLjA1LCB0aGlzLmN0eC5jdXJyZW50VGltZSwgMC4wNik7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVubG9jaygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy51bmxvY2tlZCkge1xuICAgICAgaWYgKHRoaXMuY3R4Py5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHRoaXMuY3R4LnJlc3VtZSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICAgIGlmICh0aGlzLmJnbUVsICYmICF0aGlzLm11dGVkICYmIHRoaXMuYmdtRWwucGF1c2VkKSB0aGlzLmJnbUVsLnBsYXkoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMudW5sb2NrZWQgPSB0cnVlO1xuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IEF1ZGlvQ3R4ID0gd2luZG93LkF1ZGlvQ29udGV4dCB8fCAod2luZG93IGFzIHVua25vd24gYXMgeyB3ZWJraXRBdWRpb0NvbnRleHQ6IHR5cGVvZiBBdWRpb0NvbnRleHQgfSkud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgaWYgKEF1ZGlvQ3R4KSB7XG4gICAgICAgIHRoaXMuY3R4ID0gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICAgIHRoaXMuaW5pdEVuZ2luZVN5bnRoKCk7XG4gICAgICAgIHRoaXMucHJlbG9hZFNmeCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSGVhZGxlc3Mgb3IgYXVkaW8tcmVzdHJpY3RlZCBicm93c2VyXG4gICAgfVxuXG4gICAgdHJ5IHtcbiAgICAgIHRoaXMuYmdtRWwgPSBuZXcgQXVkaW8oJ2Fzc2V0cy9hdWRpby9hbWJpZW50X2hrLm1wMycpO1xuICAgICAgdGhpcy5iZ21FbC5sb29wID0gdHJ1ZTtcbiAgICAgIHRoaXMuYmdtRWwudm9sdW1lID0gMC4yNDtcbiAgICAgIHRoaXMuYmdtRWwubXV0ZWQgPSB0aGlzLm11dGVkO1xuICAgICAgaWYgKCF0aGlzLm11dGVkKSB7XG4gICAgICAgIHRoaXMuYmdtRWwucGxheSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBhdWRpbyBlbGVtZW50IGVycm9yc1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgaW5pdEVuZ2luZVN5bnRoKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHgpIHJldHVybjtcbiAgICBjb25zdCBvc2MxID0gdGhpcy5jdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IG9zYzIgPSB0aGlzLmN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZmlsdGVyID0gdGhpcy5jdHguY3JlYXRlQmlxdWFkRmlsdGVyKCk7XG4gICAgY29uc3QgZ2FpbiA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcblxuICAgIG9zYzEudHlwZSA9ICdzYXd0b290aCc7XG4gICAgb3NjMi50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICBvc2MxLmZyZXF1ZW5jeS52YWx1ZSA9IDU0O1xuICAgIG9zYzIuZnJlcXVlbmN5LnZhbHVlID0gMjc7XG5cbiAgICBmaWx0ZXIudHlwZSA9ICdsb3dwYXNzJztcbiAgICBmaWx0ZXIuZnJlcXVlbmN5LnZhbHVlID0gMTcwO1xuICAgIGZpbHRlci5RLnZhbHVlID0gMS40O1xuXG4gICAgZ2Fpbi5nYWluLnZhbHVlID0gMDtcblxuICAgIG9zYzEuY29ubmVjdChmaWx0ZXIpO1xuICAgIG9zYzIuY29ubmVjdChmaWx0ZXIpO1xuICAgIGZpbHRlci5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdCh0aGlzLmN0eC5kZXN0aW5hdGlvbik7XG5cbiAgICBvc2MxLnN0YXJ0KCk7XG4gICAgb3NjMi5zdGFydCgpO1xuXG4gICAgdGhpcy5lbmdpbmVPc2MxID0gb3NjMTtcbiAgICB0aGlzLmVuZ2luZU9zYzIgPSBvc2MyO1xuICAgIHRoaXMuZW5naW5lR2FpbiA9IGdhaW47XG4gIH1cblxuICBwcml2YXRlIHByZWxvYWRTZngoKTogdm9pZCB7XG4gICAgY29uc3QgbmFtZXM6IFNmeE5hbWVbXSA9IFtcbiAgICAgICdzaGlmdF9jbHVuaycsXG4gICAgICAnZ2Vhcl9ncmluZCcsXG4gICAgICAnaGFuZGJyYWtlJyxcbiAgICAgICd0aHVkX2J1bXAnLFxuICAgICAgJ3N0YWxsX2NvdWdoJyxcbiAgICAgICdpZ25pdGlvbicsXG4gICAgICAncGFya19jaGltZScsXG4gICAgICAndWlfY2xpY2snLFxuICAgIF07XG4gICAgZm9yIChjb25zdCBuYW1lIG9mIG5hbWVzKSB7XG4gICAgICBmZXRjaChgYXNzZXRzL2F1ZGlvLyR7bmFtZX0ud2F2YClcbiAgICAgICAgLnRoZW4oKHIpID0+IChyLm9rID8gci5hcnJheUJ1ZmZlcigpIDogbnVsbCkpXG4gICAgICAgIC50aGVuKChidWYpID0+IChidWYgJiYgdGhpcy5jdHggPyB0aGlzLmN0eC5kZWNvZGVBdWRpb0RhdGEoYnVmKSA6IG51bGwpKVxuICAgICAgICAudGhlbigoZGVjb2RlZCkgPT4ge1xuICAgICAgICAgIGlmIChkZWNvZGVkKSB0aGlzLmJ1ZmZlcnMuc2V0KG5hbWUsIGRlY29kZWQpO1xuICAgICAgICB9KVxuICAgICAgICAuY2F0Y2goKCkgPT4ge30pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5KG5hbWU6IFNmeE5hbWUsIHZvbHVtZSA9IDAuNjUpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5tdXRlZCB8fCAhdGhpcy5jdHggfHwgIXRoaXMudW5sb2NrZWQpIHJldHVybjtcbiAgICBjb25zdCBidWYgPSB0aGlzLmJ1ZmZlcnMuZ2V0KG5hbWUpO1xuICAgIGlmICghYnVmKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHNyYyA9IHRoaXMuY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZyA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNyYy5idWZmZXIgPSBidWY7XG4gICAgICBnLmdhaW4udmFsdWUgPSB2b2x1bWU7XG4gICAgICBzcmMuY29ubmVjdChnKTtcbiAgICAgIGcuY29ubmVjdCh0aGlzLmN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzcmMuc3RhcnQoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGVFbmdpbmUoXG4gICAgZHQ6IG51bWJlcixcbiAgICBycG06IG51bWJlcixcbiAgICBzdGFsbGVkOiBib29sZWFuLFxuICAgIGlzSGVhdnk6IGJvb2xlYW4sXG4gICAgcmV2ZXJzaW5nQmVlcDogYm9vbGVhbixcbiAgICBwbGF5aW5nOiBib29sZWFuXG4gICk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHggfHwgIXRoaXMuZW5naW5lT3NjMSB8fCAhdGhpcy5lbmdpbmVPc2MyIHx8ICF0aGlzLmVuZ2luZUdhaW4pIHJldHVybjtcbiAgICBjb25zdCBub3cgPSB0aGlzLmN0eC5jdXJyZW50VGltZTtcblxuICAgIGlmICh0aGlzLm11dGVkIHx8ICFwbGF5aW5nIHx8IHN0YWxsZWQpIHtcbiAgICAgIHRoaXMuZW5naW5lR2Fpbi5nYWluLnNldFRhcmdldEF0VGltZSgwLCBub3csIDAuMDgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IGJhc2VQaXRjaCA9IGlzSGVhdnkgPyAzNCA6IDQ2O1xuICAgIGNvbnN0IGZyZXEgPSBiYXNlUGl0Y2ggKyAoTWF0aC5tYXgoNTAwLCBycG0pIC0gODAwKSAqIChpc0hlYXZ5ID8gMC4wMTggOiAwLjAyNik7XG4gICAgdGhpcy5lbmdpbmVPc2MxLmZyZXF1ZW5jeS5zZXRUYXJnZXRBdFRpbWUoZnJlcSwgbm93LCAwLjA1KTtcbiAgICB0aGlzLmVuZ2luZU9zYzIuZnJlcXVlbmN5LnNldFRhcmdldEF0VGltZShmcmVxICogMC41LCBub3csIDAuMDUpO1xuICAgIGNvbnN0IHZvbCA9IDAuMDM1ICsgTWF0aC5taW4oMC4wNTUsIChycG0gLyA1MDAwKSAqIDAuMDQ1KTtcbiAgICB0aGlzLmVuZ2luZUdhaW4uZ2Fpbi5zZXRUYXJnZXRBdFRpbWUodm9sLCBub3csIDAuMDgpO1xuXG4gICAgLy8gU3VidGxlIEhLIGNvbW1lcmNpYWwgdmVoaWNsZSByZXZlcnNlIHdhcm5pbmcgY2hpbWUgKFwiYmktYmlcIilcbiAgICBpZiAocmV2ZXJzaW5nQmVlcCkge1xuICAgICAgdGhpcy5yZXZCZWVwVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5yZXZCZWVwVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLnJldkJlZXBUaW1lciA9IDAuNzI7XG4gICAgICAgIHRoaXMucGxheVJldmVyc2VCZWVwKCk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucmV2QmVlcFRpbWVyID0gMC4xO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcGxheVJldmVyc2VCZWVwKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHggfHwgdGhpcy5tdXRlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBvc2MgPSB0aGlzLmN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBnID0gdGhpcy5jdHguY3JlYXRlR2FpbigpO1xuICAgICAgb3NjLnR5cGUgPSAnc2luZSc7XG4gICAgICBvc2MuZnJlcXVlbmN5LnZhbHVlID0gMTEyMDtcbiAgICAgIGNvbnN0IG5vdyA9IHRoaXMuY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAxLCBub3cpO1xuICAgICAgZy5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMDQ1LCBub3cgKyAwLjAyKTtcbiAgICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjE4KTtcbiAgICAgIG9zYy5jb25uZWN0KGcpO1xuICAgICAgZy5jb25uZWN0KHRoaXMuY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIG9zYy5zdGFydChub3cpO1xuICAgICAgb3NjLnN0b3Aobm93ICsgMC4yKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IENoYWxsZW5nZVNwZWMgfSBmcm9tICcuL3R5cGVzJztcblxuLyoqXG4gKiAxMiByZWFsIGNoYWxsZW5nZXMgYWNyb3NzIDYgZGlzdGluY3QgSG9uZyBLb25nLWluc3BpcmVkIGxvY2F0aW9ucy5cbiAqIENvb3JkaW5hdGUgc3lzdGVtOiArWCByaWdodCwgK1kgdXAsIC1aIGZvcndhcmQuXG4gKiBMZWZ0LXNpZGUgcm9hZCBsYXlvdXRzIChSSEQgdmVoaWNsZXMgZHJpdmluZyBvbiB0aGUgbGVmdCBsYW5lKS5cbiAqL1xuZXhwb3J0IGNvbnN0IENIQUxMRU5HRVM6IENoYWxsZW5nZVNwZWNbXSA9IFtcbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICAvLyAxLiBMT0sgRlUgRVNUQVRFLUlOU1BJUkVEIElORE9PUiBDQVJQQVJLICgyLjFtIGNsZWFyYW5jZSlcbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICB7XG4gICAgaWQ6ICdsb2tfZnVfMScsXG4gICAgaW5kZXg6IDEsXG4gICAgbG9jYXRpb25JZDogJ2xva19mdScsXG4gICAgbG9jYXRpb25aaDogJ1x1NkEwMlx1NUJDQ1x1OTBBOFx1OTc0OFx1NjExRlx1NUJBNFx1NTE2N1x1NTA1Q1x1OEVDQVx1NTgzNCcsXG4gICAgbG9jYXRpb25FbjogJ0xvayBGdS1JbnNwaXJlZCBJbmRvb3IgQ2FycGFyaycsXG4gICAgdGl0bGVaaDogJ0xcdTVCNTdcdTUwMTJcdThFQ0FcdTUxNjVcdTRGNEQnLFxuICAgIHRpdGxlRW46ICdSZXZlcnNlIFBlcnBlbmRpY3VsYXIgTCBCYXknLFxuICAgIGJyaWVmWmg6ICdcdTVDNEJcdTkwQThcdTU5MUFcdTVDNjRcdTUwNUNcdThFQ0FcdTU4MzRcdTZBMTlcdTZFOTZcdThFQ0FcdTRGNERcdUZGMENcdThBQ0JcdTc1NTlcdTYxMEZcdTY3RjFcdTRGNERcdTUzQ0FcdTUxNjlcdTY1QzFcdTZDQ0FcdThFQ0FcdUZGMENcdTRFRTVcdTUwMTJcdThFQ0FcdTY1QjlcdTVGMEZcdTVFNzNcdTdBNjlcdTUxNjVcdTRGNERcdTMwMDInLFxuICAgIGJyaWVmRW46ICdSZXZlcnNlIGNsZWFubHkgaW50byBhIHN0YW5kYXJkIGVzdGF0ZSBiYXkgYmV0d2VlbiBwYXJrZWQgY2FycyBhbmQgY29sdW1ucy4nLFxuICAgIG1hbm9ldXZyZTogJ3JldmVyc2VfTCcsXG4gICAgZGVmYXVsdFZlaGljbGU6ICdoYXRjaGJhY2snLFxuICAgIGFsbG93ZWRWZWhpY2xlczogWydoYXRjaGJhY2snLCAndmFuJ10sXG4gICAgY2xlYXJhbmNlSGVpZ2h0OiAyLjEsXG4gICAgbGlnaHRpbmc6ICdpbmRvb3InLFxuICAgIHNsb3BlR3JhZGU6IDAsXG4gICAgLy8gQ2FyIHN0YXJ0cyBpbiB0aGUgZHJpdmluZyBhaXNsZSBmYWNpbmcgLVogKG5vcnRoKSwgcmVhZHkgdG8gcmV2ZXJzZSByaWdodCBpbnRvIGJheSBhdCB4PSs0LjIsIHo9KzEuNVxuICAgIHNwYXduOiB7IHg6IC0xLjYsIHo6IC00LjIsIHlhdzogMCB9LFxuICAgIGJheToge1xuICAgICAgeDogNC41LFxuICAgICAgejogMS41LFxuICAgICAgeWF3OiBNYXRoLlBJIC8gMiwgLy8gTm9zZSBwb2ludGluZyAtWCAob3V0IGludG8gdGhlIGFpc2xlKSBhZnRlciByZXZlcnNpbmcgaW5cbiAgICAgIHdpZHRoOiAyLjYsXG4gICAgICBsZW5ndGg6IDUuMixcbiAgICAgIGxhYmVsWmg6ICdBLTEyIFx1OEVDQVx1NEY0RCcsXG4gICAgICBsYWJlbEVuOiAnQkFZIEEtMTInLFxuICAgIH0sXG4gICAgb2JzdGFjbGVzOiBbXG4gICAgICAvLyBDb25jcmV0ZSBzdHJ1Y3R1cmFsIGNvbHVtbnMgKHllbGxvdy9ibGFjayBzdHJpcGVkKVxuICAgICAgeyBpZDogJ2xmMV9jb2wxJywga2luZDogJ3BpbGxhcicsIHg6IDIuMSwgejogLTIuMiwgd2lkdGg6IDAuNzIsIGxlbmd0aDogMC43MiwgaGVpZ2h0OiAzLjIsIHlhdzogMCB9LFxuICAgICAgeyBpZDogJ2xmMV9jb2wyJywga2luZDogJ3BpbGxhcicsIHg6IDIuMSwgejogNS4yLCB3aWR0aDogMC43MiwgbGVuZ3RoOiAwLjcyLCBoZWlnaHQ6IDMuMiwgeWF3OiAwIH0sXG4gICAgICB7IGlkOiAnbGYxX2NvbDMnLCBraW5kOiAncGlsbGFyJywgeDogLTYuMiwgejogLTIuMiwgd2lkdGg6IDAuNzIsIGxlbmd0aDogMC43MiwgaGVpZ2h0OiAzLjIsIHlhdzogMCB9LFxuICAgICAgeyBpZDogJ2xmMV9jb2w0Jywga2luZDogJ3BpbGxhcicsIHg6IC02LjIsIHo6IDUuMiwgd2lkdGg6IDAuNzIsIGxlbmd0aDogMC43MiwgaGVpZ2h0OiAzLjIsIHlhdzogMCB9LFxuICAgICAgLy8gUGFya2VkIG5laWdoYm9yIGNhcnMgZmxhbmtpbmcgYmF5IEEtMTJcbiAgICAgIHsgaWQ6ICdsZjFfbnBjMScsIGtpbmQ6ICducGNfY2FyJywgeDogNC42LCB6OiAtMS4zLCB3aWR0aDogMS43NiwgbGVuZ3RoOiA0LjM1LCBoZWlnaHQ6IDEuNDgsIHlhdzogTWF0aC5QSSAvIDIsIG5wY01vZGVsOiAnc2VkYW4nLCBjb2xvcjogMHhjOWM0YjggfSxcbiAgICAgIHsgaWQ6ICdsZjFfbnBjMicsIGtpbmQ6ICducGNfY2FyJywgeDogNC42LCB6OiA0LjMsIHdpZHRoOiAxLjgyLCBsZW5ndGg6IDQuNjUsIGhlaWdodDogMS43NCwgeWF3OiBNYXRoLlBJIC8gMiwgbnBjTW9kZWw6ICdtcHYnLCBjb2xvcjogMHgzNjQ0NTQgfSxcbiAgICAgIC8vIEJhY2sgY29uY3JldGUgd2hlZWxzdG9wIHdhbGwgYmVoaW5kIGJheXNcbiAgICAgIHsgaWQ6ICdsZjFfd2FsbF9yJywga2luZDogJ3dhbGwnLCB4OiA3LjcsIHo6IDAsIHdpZHRoOiAwLjYsIGxlbmd0aDogMjQsIGhlaWdodDogMy4yLCB5YXc6IDAgfSxcbiAgICAgIHsgaWQ6ICdsZjFfd2FsbF9sJywga2luZDogJ3dhbGwnLCB4OiAtOC41LCB6OiAwLCB3aWR0aDogMC42LCBsZW5ndGg6IDI0LCBoZWlnaHQ6IDMuMiwgeWF3OiAwIH0sXG4gICAgICB7IGlkOiAnbGYxX3dhbGxfZicsIGtpbmQ6ICd3YWxsJywgeDogMCwgejogLTExLjUsIHdpZHRoOiAxNywgbGVuZ3RoOiAwLjYsIGhlaWdodDogMy4yLCB5YXc6IDAgfSxcbiAgICAgIHsgaWQ6ICdsZjFfd2FsbF9iJywga2luZDogJ3dhbGwnLCB4OiAwLCB6OiAxMS41LCB3aWR0aDogMTcsIGxlbmd0aDogMC42LCBoZWlnaHQ6IDMuMiwgeWF3OiAwIH0sXG4gICAgXSxcbiAgICBzaWduczogW1xuICAgICAgeyB4OiA3LjMsIHk6IDIuMCwgejogMS41LCB5YXc6IC1NYXRoLlBJIC8gMiwgdGV4dFpoOiAnXHU2QTAyXHU1QkNDXHU1RUUzXHU1ODM0IDIvRiBcdTZDQ0FcdThFQ0FcdTUzNDAnLCB0ZXh0RW46ICdMT0sgRlUgQ0FSUEFSSyAyL0YgXHUwMEI3IE1BWCAyLjFNJywgYmc6ICcjZjZmMWU0JywgZmc6ICcjMTgyMjJhJywgd2lkdGg6IDMuNCwgaGVpZ2h0OiAwLjg1IH0sXG4gICAgICB7IHg6IDAsIHk6IDIuMiwgejogLTExLjEsIHlhdzogMCwgdGV4dFpoOiAnXHU5NjUwXHU5QUQ4IDIuMSBcdTdDNzMgXHUwMEI3IFx1NjE2Mlx1OTlEQicsIHRleHRFbjogJ0NMRUFSQU5DRSAyLjFNIFx1MDBCNyBTTE9XJywgYmc6ICcjZjJjMTM4JywgZmc6ICcjMTkxOTE5Jywgd2lkdGg6IDMuNiwgaGVpZ2h0OiAwLjc1IH0sXG4gICAgXSxcbiAgICBsb3RCb3VuZHM6IHsgbWluWDogLTguMiwgbWF4WDogNy40LCBtaW5aOiAtMTEuMiwgbWF4WjogMTEuMiB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdsb2tfZnVfMicsXG4gICAgaW5kZXg6IDIsXG4gICAgbG9jYXRpb25JZDogJ2xva19mdScsXG4gICAgbG9jYXRpb25aaDogJ1x1NkEwMlx1NUJDQ1x1OTBBOFx1OTc0OFx1NjExRlx1NUJBNFx1NTE2N1x1NTA1Q1x1OEVDQVx1NTgzNCcsXG4gICAgbG9jYXRpb25FbjogJ0xvayBGdS1JbnNwaXJlZCBJbmRvb3IgQ2FycGFyaycsXG4gICAgdGl0bGVaaDogJ1x1OTZEOVx1NjdGMVx1N0E4NFx1NEY0RFx1NTAxMlx1OEVDQScsXG4gICAgdGl0bGVFbjogJ1RpZ2h0IFR3by1Db2x1bW4gTCBCYXknLFxuICAgIGJyaWVmWmg6ICdcdTUxNjlcdTY4OURcdTdENTBcdTY5Q0JcdTY3RjFcdTU5M0VcdTRGNEZcdTU2MDVcdTdEOTNcdTUxNzhcdTVDNEJcdTkwQThcdTdBODRcdTRGNERcdUZGMENcdTVDMERcdTk3NjJcdTRFQTZcdTY3MDlcdTUwNUNcdTZDQ0FcdThFQ0FcdThGMUJcdUZGMENcdThGNDlcdTU0MTFcdTY2NDJcdTUyMDdcdThBMThcdTc1NTlcdTYxMEZcdThFQ0FcdTk4MkRcdTYzODNcdTg5RDJcdTMwMDInLFxuICAgIGJyaWVmRW46ICdUaWdodCBlc3RhdGUgc2xvdCBmbGFua2VkIGJ5IHR3byBzdHJ1Y3R1cmFsIHBpbGxhcnMgYW5kIGFuIG9wcG9zaXRlIHBhcmtlZCBjYXIuJyxcbiAgICBtYW5vZXV2cmU6ICdyZXZlcnNlX0wnLFxuICAgIGRlZmF1bHRWZWhpY2xlOiAnaGF0Y2hiYWNrJyxcbiAgICBhbGxvd2VkVmVoaWNsZXM6IFsnaGF0Y2hiYWNrJywgJ3ZhbiddLFxuICAgIGNsZWFyYW5jZUhlaWdodDogMi4xLFxuICAgIGxpZ2h0aW5nOiAnaW5kb29yJyxcbiAgICBzbG9wZUdyYWRlOiAwLFxuICAgIHNwYXduOiB7IHg6IC0xLjMsIHo6IC00LjYsIHlhdzogMCB9LFxuICAgIGJheToge1xuICAgICAgeDogNC41LFxuICAgICAgejogMS4yLFxuICAgICAgeWF3OiBNYXRoLlBJIC8gMixcbiAgICAgIHdpZHRoOiAyLjQyLFxuICAgICAgbGVuZ3RoOiA1LjA1LFxuICAgICAgbGFiZWxaaDogJ0ItMDggXHU2N0YxXHU0RjREJyxcbiAgICAgIGxhYmVsRW46ICdCQVkgQi0wOCcsXG4gICAgfSxcbiAgICBvYnN0YWNsZXM6IFtcbiAgICAgIC8vIFRpZ2h0IHR3byBjb2x1bW5zIGZsYW5raW5nIGJheSBlbnRyYW5jZVxuICAgICAgeyBpZDogJ2xmMl9jb2wxJywga2luZDogJ3BpbGxhcicsIHg6IDIuMTUsIHo6IC0wLjQ1LCB3aWR0aDogMC42OCwgbGVuZ3RoOiAwLjY4LCBoZWlnaHQ6IDMuMiwgeWF3OiAwIH0sXG4gICAgICB7IGlkOiAnbGYyX2NvbDInLCBraW5kOiAncGlsbGFyJywgeDogMi4xNSwgejogMi44NSwgd2lkdGg6IDAuNjgsIGxlbmd0aDogMC42OCwgaGVpZ2h0OiAzLjIsIHlhdzogMCB9LFxuICAgICAgeyBpZDogJ2xmMl9jb2wzJywga2luZDogJ3BpbGxhcicsIHg6IC01LjQsIHo6IC0wLjQ1LCB3aWR0aDogMC42OCwgbGVuZ3RoOiAwLjY4LCBoZWlnaHQ6IDMuMiwgeWF3OiAwIH0sXG4gICAgICB7IGlkOiAnbGYyX2NvbDQnLCBraW5kOiAncGlsbGFyJywgeDogLTUuNCwgejogMi44NSwgd2lkdGg6IDAuNjgsIGxlbmd0aDogMC42OCwgaGVpZ2h0OiAzLjIsIHlhdzogMCB9LFxuICAgICAgLy8gT3Bwb3NpdGUgcGFya2VkIGNhciBuYXJyb3dpbmcgYWlzbGUgc3dpbmcgcm9vbVxuICAgICAgeyBpZDogJ2xmMl9vcHAnLCBraW5kOiAnbnBjX2NhcicsIHg6IC01LjIsIHo6IC0zLjIsIHdpZHRoOiAxLjc2LCBsZW5ndGg6IDQuMzUsIGhlaWdodDogMS40OCwgeWF3OiAtTWF0aC5QSSAvIDIsIG5wY01vZGVsOiAnc2VkYW4nLCBjb2xvcjogMHg4ZTNiMzYgfSxcbiAgICAgIHsgaWQ6ICdsZjJfbnBjMScsIGtpbmQ6ICducGNfY2FyJywgeDogNC43LCB6OiAtMi4yLCB3aWR0aDogMS43NiwgbGVuZ3RoOiA0LjM1LCBoZWlnaHQ6IDEuNDgsIHlhdzogTWF0aC5QSSAvIDIsIG5wY01vZGVsOiAnc2VkYW4nLCBjb2xvcjogMHhiOGJlYzIgfSxcbiAgICAgIHsgaWQ6ICdsZjJfbnBjMicsIGtpbmQ6ICducGNfY2FyJywgeDogNC43LCB6OiA0LjYsIHdpZHRoOiAxLjgyLCBsZW5ndGg6IDQuNjUsIGhlaWdodDogMS43NCwgeWF3OiBNYXRoLlBJIC8gMiwgbnBjTW9kZWw6ICdtcHYnLCBjb2xvcjogMHgyZjNiNDggfSxcbiAgICAgIHsgaWQ6ICdsZjJfd2FsbF9yJywga2luZDogJ3dhbGwnLCB4OiA3LjUsIHo6IDAsIHdpZHRoOiAwLjYsIGxlbmd0aDogMjQsIGhlaWdodDogMy4yLCB5YXc6IDAgfSxcbiAgICAgIHsgaWQ6ICdsZjJfd2FsbF9sJywga2luZDogJ3dhbGwnLCB4OiAtOC4wLCB6OiAwLCB3aWR0aDogMC42LCBsZW5ndGg6IDI0LCBoZWlnaHQ6IDMuMiwgeWF3OiAwIH0sXG4gICAgICB7IGlkOiAnbGYyX3dhbGxfZicsIGtpbmQ6ICd3YWxsJywgeDogMCwgejogLTExLjUsIHdpZHRoOiAxNywgbGVuZ3RoOiAwLjYsIGhlaWdodDogMy4yLCB5YXc6IDAgfSxcbiAgICAgIHsgaWQ6ICdsZjJfd2FsbF9iJywga2luZDogJ3dhbGwnLCB4OiAwLCB6OiAxMS41LCB3aWR0aDogMTcsIGxlbmd0aDogMC42LCBoZWlnaHQ6IDMuMiwgeWF3OiAwIH0sXG4gICAgXSxcbiAgICBzaWduczogW1xuICAgICAgeyB4OiA3LjEsIHk6IDIuMCwgejogMS4yLCB5YXc6IC1NYXRoLlBJIC8gMiwgdGV4dFpoOiAnQlx1NTM0MFx1N0E4NFx1NEY0RCBcdTAwQjcgXHU1QzBGXHU1RkMzXHU4RUNBXHU5NTgwJywgdGV4dEVuOiAnWk9ORSBCIFx1MDBCNyBXQVRDSCBQSUxMQVJTJywgYmc6ICcjZjZmMWU0JywgZmc6ICcjMTgyMjJhJywgd2lkdGg6IDMuNCwgaGVpZ2h0OiAwLjg1IH0sXG4gICAgXSxcbiAgICBsb3RCb3VuZHM6IHsgbWluWDogLTcuNywgbWF4WDogNy4yLCBtaW5aOiAtMTEuMiwgbWF4WjogMTEuMiB9LFxuICB9LFxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgLy8gMi4gV0VTVCBLT1dMT09OIFdBVEVSRlJPTlQtSU5TUElSRUQgT1VURE9PUiBMT1QgKE9wZW4gYWlyKVxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gIHtcbiAgICBpZDogJ3dlc3Rfa293bG9vbl8xJyxcbiAgICBpbmRleDogMyxcbiAgICBsb2NhdGlvbklkOiAnd2VzdF9rb3dsb29uJyxcbiAgICBsb2NhdGlvblpoOiAnXHU4OTdGXHU0RTVEXHU2RDc3XHU2RkYxXHU5NzQ4XHU2MTFGXHU5NzMyXHU1OTI5XHU4RUNBXHU1ODM0JyxcbiAgICBsb2NhdGlvbkVuOiAnV2VzdCBLb3dsb29uLUluc3BpcmVkIFdhdGVyZnJvbnQgTG90JyxcbiAgICB0aXRsZVpoOiAnXHU2RDc3XHU2RkYxXHU5RUMzXHU2NjBGXHU3NkY0XHU0RjREJyxcbiAgICB0aXRsZUVuOiAnV2F0ZXJmcm9udCBEdXNrIFN0cmFpZ2h0IEJheScsXG4gICAgYnJpZWZaaDogJ1x1OUVDM1x1NjYwRlx1NkQ3N1x1OThBOFx1NUZBRVx1NjJDMlx1RkYwQ1x1OTczMlx1NTkyOVx1OEVDQVx1NTgzNFx1ODk5Nlx1OTFDRVx1OTU4Qlx1NjNEQVx1RkYwQ1x1OEFDQlx1NkNCRlx1NURFNlx1NTA3NFx1ODg0Q1x1OEVDQVx1N0REQVx1OEY0OVx1NTE2NVx1N0E3QVx1N0Y2RVx1NzZGNFx1NEY0RFx1MzAwMicsXG4gICAgYnJpZWZFbjogJ09wZW4gZHVzayB3YXRlcmZyb250IGNhcnBhcmsuIEFwcHJvYWNoIGZyb20gdGhlIGxlZnQgbGFuZSBhbmQgcGFyayBuZWF0bHkgaW4gdGhlIG9wZW4gYmF5LicsXG4gICAgbWFub2V1dnJlOiAnc3RyYWlnaHQnLFxuICAgIGRlZmF1bHRWZWhpY2xlOiAnaGF0Y2hiYWNrJyxcbiAgICBhbGxvd2VkVmVoaWNsZXM6IFsnaGF0Y2hiYWNrJywgJ3ZhbicsICdtaW5pYnVzJ10sXG4gICAgY2xlYXJhbmNlSGVpZ2h0OiA5LjksXG4gICAgbGlnaHRpbmc6ICdkdXNrJyxcbiAgICBzbG9wZUdyYWRlOiAwLFxuICAgIHNwYXduOiB7IHg6IC0yLjIsIHo6IDcuNSwgeWF3OiAwIH0sXG4gICAgYmF5OiB7XG4gICAgICB4OiA0LjgsXG4gICAgICB6OiAtMS41LFxuICAgICAgeWF3OiAtTWF0aC5QSSAvIDIsIC8vIE5vc2UtaW4gb3IgcmV2ZXJzZSBib3RoIGFjY2VwdGVkIVxuICAgICAgYW55RGlyZWN0aW9uOiB0cnVlLFxuICAgICAgd2lkdGg6IDIuOCxcbiAgICAgIGxlbmd0aDogNS44LFxuICAgICAgbGFiZWxaaDogJ1x1NkQ3N1x1NkZGMSAwNScsXG4gICAgICBsYWJlbEVuOiAnQkFZIFctMDUnLFxuICAgIH0sXG4gICAgb2JzdGFjbGVzOiBbXG4gICAgICB7IGlkOiAnd2sxX25wYzEnLCBraW5kOiAnbnBjX2NhcicsIHg6IDQuOCwgejogLTQuOSwgd2lkdGg6IDEuNzYsIGxlbmd0aDogNC4zNSwgaGVpZ2h0OiAxLjQ4LCB5YXc6IC1NYXRoLlBJIC8gMiwgbnBjTW9kZWw6ICdzZWRhbicsIGNvbG9yOiAweGQ2ZDJjOCB9LFxuICAgICAgeyBpZDogJ3drMV9ucGMyJywga2luZDogJ25wY19jYXInLCB4OiA0LjgsIHo6IDEuOSwgd2lkdGg6IDEuODIsIGxlbmd0aDogNC42NSwgaGVpZ2h0OiAxLjc0LCB5YXc6IE1hdGguUEkgLyAyLCBucGNNb2RlbDogJ21wdicsIGNvbG9yOiAweDNiNTI2MyB9LFxuICAgICAgeyBpZDogJ3drMV9ucGMzJywga2luZDogJ25wY19jYXInLCB4OiA0LjgsIHo6IDUuMywgd2lkdGg6IDEuNzYsIGxlbmd0aDogNC4zNSwgaGVpZ2h0OiAxLjQ4LCB5YXc6IC1NYXRoLlBJIC8gMiwgbnBjTW9kZWw6ICdzZWRhbicsIGNvbG9yOiAweDVjNmU1OCB9LFxuICAgICAgLy8gV2F0ZXJmcm9udCBwcm9tZW5hZGUgY3VyYiAmIHJhaWxpbmcgYWxvbmcgK1ggZWRnZVxuICAgICAgeyBpZDogJ3drMV9jdXJiX3InLCBraW5kOiAnY3VyYicsIHg6IDguNiwgejogMCwgd2lkdGg6IDAuOCwgbGVuZ3RoOiAyOCwgaGVpZ2h0OiAwLjI4LCB5YXc6IDAgfSxcbiAgICAgIHsgaWQ6ICd3azFfcmFpbF9yJywga2luZDogJ3JhaWxpbmcnLCB4OiA5LjIsIHo6IDAsIHdpZHRoOiAwLjE4LCBsZW5ndGg6IDI4LCBoZWlnaHQ6IDEuMTUsIHlhdzogMCB9LFxuICAgICAgLy8gTGVmdCBwbGFudGVyIGN1cmJcbiAgICAgIHsgaWQ6ICd3azFfY3VyYl9sJywga2luZDogJ2N1cmInLCB4OiAtNy4yLCB6OiAwLCB3aWR0aDogMS4yLCBsZW5ndGg6IDI4LCBoZWlnaHQ6IDAuNDIsIHlhdzogMCB9LFxuICAgIF0sXG4gICAgc2lnbnM6IFtcbiAgICAgIHsgeDogOC40LCB5OiAxLjksIHo6IC0xLjUsIHlhdzogLU1hdGguUEkgLyAyLCB0ZXh0Wmg6ICdcdTg5N0ZcdTRFNURcdTZENzdcdTZGRjFcdTk3MzJcdTU5MjlcdTZDQ0FcdThFQ0FcdTg2NTUnLCB0ZXh0RW46ICdXRVNUIEtPV0xPT04gV0FURVJGUk9OVCBMT1QnLCBiZzogJyMxZjZmNGEnLCBmZzogJyNmOGY1ZWEnLCB3aWR0aDogNC4wLCBoZWlnaHQ6IDAuOSB9LFxuICAgIF0sXG4gICAgbG90Qm91bmRzOiB7IG1pblg6IC02LjUsIG1heFg6IDguMiwgbWluWjogLTEzLjUsIG1heFo6IDEzLjUgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnd2VzdF9rb3dsb29uXzInLFxuICAgIGluZGV4OiA0LFxuICAgIGxvY2F0aW9uSWQ6ICd3ZXN0X2tvd2xvb24nLFxuICAgIGxvY2F0aW9uWmg6ICdcdTg5N0ZcdTRFNURcdTZENzdcdTZGRjFcdTk3NDhcdTYxMUZcdTk3MzJcdTU5MjlcdThFQ0FcdTU4MzQnLFxuICAgIGxvY2F0aW9uRW46ICdXZXN0IEtvd2xvb24tSW5zcGlyZWQgV2F0ZXJmcm9udCBMb3QnLFxuICAgIHRpdGxlWmg6ICdcdTZENzdcdTZGRjEgNDVcdTAwQjAgXHU2NTlDXHU0RjREJyxcbiAgICB0aXRsZUVuOiAnV2F0ZXJmcm9udCA0NVx1MDBCMCBEaWFnb25hbCBCYXknLFxuICAgIGJyaWVmWmg6ICdcdTlCNUFcdTlBQThcdTVGNjIgNDUgXHU1RUE2XHU2NTlDXHU2Q0NBXHU4RUNBXHU0RjREXHVGRjBDXHU1QzBEXHU2RTk2XHU2QTE5XHU3RERBXHU0RTAwXHU2QjIxXHU5OURCXHU1MTY1XHVGRjBDXHU5MDdGXHU1MTREXHU1MjJFXHU4MkIxXHU1MTY5XHU1MDc0XHU4RUNBXHU4RjFCXHUzMDAyJyxcbiAgICBicmllZkVuOiAnSGVycmluZ2JvbmUgNDVcdTAwQjAgZGlhZ29uYWwgYmF5IGJldHdlZW4gcGFya2VkIGNhcnMuIEFsaWduIHNtb290aGx5IHdpdGggdGhlIHBhaW50ZWQgbGluZXMuJyxcbiAgICBtYW5vZXV2cmU6ICdkaWFnb25hbCcsXG4gICAgZGVmYXVsdFZlaGljbGU6ICd2YW4nLFxuICAgIGFsbG93ZWRWZWhpY2xlczogWydoYXRjaGJhY2snLCAndmFuJ10sXG4gICAgY2xlYXJhbmNlSGVpZ2h0OiA5LjksXG4gICAgbGlnaHRpbmc6ICdkdXNrJyxcbiAgICBzbG9wZUdyYWRlOiAwLFxuICAgIHNwYXduOiB7IHg6IC0yLjQsIHo6IDguMCwgeWF3OiAwIH0sXG4gICAgYmF5OiB7XG4gICAgICB4OiA0LjIsXG4gICAgICB6OiAtMS4yLFxuICAgICAgeWF3OiAtTWF0aC5QSSAvIDQsIC8vIEZhY2luZyBORSAoLVosICtYKVxuICAgICAgYW55RGlyZWN0aW9uOiB0cnVlLFxuICAgICAgd2lkdGg6IDIuNyxcbiAgICAgIGxlbmd0aDogNS40LFxuICAgICAgbGFiZWxaaDogJ1x1NjU5Q1x1NEY0RCBELTAzJyxcbiAgICAgIGxhYmVsRW46ICdESUFHIEQtMDMnLFxuICAgIH0sXG4gICAgb2JzdGFjbGVzOiBbXG4gICAgICB7IGlkOiAnd2syX25wYzEnLCBraW5kOiAnbnBjX2NhcicsIHg6IDQuMiwgejogLTUuNCwgd2lkdGg6IDEuNzYsIGxlbmd0aDogNC4zNSwgaGVpZ2h0OiAxLjQ4LCB5YXc6IC1NYXRoLlBJIC8gNCwgbnBjTW9kZWw6ICdzZWRhbicsIGNvbG9yOiAweGMyNmU1MyB9LFxuICAgICAgeyBpZDogJ3drMl9ucGMyJywga2luZDogJ25wY19jYXInLCB4OiA0LjIsIHo6IDMuMCwgd2lkdGg6IDEuODIsIGxlbmd0aDogNC42NSwgaGVpZ2h0OiAxLjc0LCB5YXc6IC1NYXRoLlBJIC8gNCwgbnBjTW9kZWw6ICdtcHYnLCBjb2xvcjogMHgyZTNiNDYgfSxcbiAgICAgIHsgaWQ6ICd3azJfY3VyYl9yJywga2luZDogJ2N1cmInLCB4OiA4LjQsIHo6IDAsIHdpZHRoOiAwLjgsIGxlbmd0aDogMjgsIGhlaWdodDogMC4yOCwgeWF3OiAwIH0sXG4gICAgICB7IGlkOiAnd2syX3JhaWxfcicsIGtpbmQ6ICdyYWlsaW5nJywgeDogOS4wLCB6OiAwLCB3aWR0aDogMC4xOCwgbGVuZ3RoOiAyOCwgaGVpZ2h0OiAxLjE1LCB5YXc6IDAgfSxcbiAgICAgIHsgaWQ6ICd3azJfY3VyYl9sJywga2luZDogJ2N1cmInLCB4OiAtNy4yLCB6OiAwLCB3aWR0aDogMS4yLCBsZW5ndGg6IDI4LCBoZWlnaHQ6IDAuNDIsIHlhdzogMCB9LFxuICAgIF0sXG4gICAgc2lnbnM6IFtcbiAgICAgIHsgeDogOC4yLCB5OiAxLjksIHo6IC0xLjIsIHlhdzogLU1hdGguUEkgLyAyLCB0ZXh0Wmg6ICdcdTY1OUNcdTZDQ0FcdThFQ0FcdTRGNEQgXHUwMEI3IFx1NEY5RFx1N0JBRFx1NTYzNFx1NjVCOVx1NTQxMScsIHRleHRFbjogJ0RJQUdPTkFMIEJBWVMgXHUwMEI3IEZPTExPVyBBUlJPV1MnLCBiZzogJyMxZjZmNGEnLCBmZzogJyNmOGY1ZWEnLCB3aWR0aDogNC4wLCBoZWlnaHQ6IDAuOSB9LFxuICAgIF0sXG4gICAgbG90Qm91bmRzOiB7IG1pblg6IC02LjUsIG1heFg6IDguMCwgbWluWjogLTEzLjUsIG1heFo6IDEzLjUgfSxcbiAgfSxcblxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gIC8vIDMuIFNIQU0gU0hVSSBQTyBTSURFIFNUUkVFVCAoRGF5ICsgV2V0IE5pZ2h0IFBhcmFsbGVsIFMtU2xvdClcbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICB7XG4gICAgaWQ6ICdzaGFtX3NodWlfcG9fMScsXG4gICAgaW5kZXg6IDUsXG4gICAgbG9jYXRpb25JZDogJ3NoYW1fc2h1aV9wbycsXG4gICAgbG9jYXRpb25aaDogJ1x1NkRGMVx1NkMzNFx1NTdEN1x1Nzk4Rlx1NjlBRVx1OTFDQ1x1OTc0OFx1NjExRlx1NkE2Qlx1ODg1NycsXG4gICAgbG9jYXRpb25FbjogJ1NoYW0gU2h1aSBQby1JbnNwaXJlZCBTaWRlIFN0cmVldCcsXG4gICAgdGl0bGVaaDogJ1x1NjVFNVx1OTU5M1x1ODg1N1x1OTA4QSBTIFx1NEY0RFx1NkNDQVx1OEVDQScsXG4gICAgdGl0bGVFbjogJ0RheXRpbWUgUGFyYWxsZWwgUy1TbG90JyxcbiAgICBicmllZlpoOiAnXHU3RDkzXHU1MTc4XHU5OTk5XHU2RTJGXHU1NTEwXHU2QTEzXHU2QTZCXHU4ODU3XHVGRjBDXHU1REU2XHU1MDc0XHU4REVGXHU5MDhBXHU1MjREXHU1RjhDXHU4RUNBXHU0RTRCXHU5NTkzXHU3NTU5XHU2NzA5XHU3RENBXHU2RTRBIFMgXHU0RjREXHVGRjBDXHU1NTg0XHU3NTI4XHU1REU2XHU1MDc0XHU5M0UxXHU4OUMwXHU1QkRGXHU3N0YzXHU1OEM2XHUzMDAyJyxcbiAgICBicmllZkVuOiAnR2VudWluZSB0aWdodCBwYXJhbGxlbCBTLXNsb3QgYWxvbmcgdGhlIGxlZnQgY3VyYiBiZXR3ZWVuIHR3byBwYXJrZWQgY2Fycy4nLFxuICAgIG1hbm9ldXZyZTogJ3BhcmFsbGVsX1MnLFxuICAgIGRlZmF1bHRWZWhpY2xlOiAnaGF0Y2hiYWNrJyxcbiAgICBhbGxvd2VkVmVoaWNsZXM6IFsnaGF0Y2hiYWNrJywgJ3ZhbiddLFxuICAgIGNsZWFyYW5jZUhlaWdodDogNC44LFxuICAgIGxpZ2h0aW5nOiAnZGF5JyxcbiAgICBzbG9wZUdyYWRlOiAwLFxuICAgIC8vIFNwYXduIHBhcmFsbGVsIGJlc2lkZSBmcm9udCBwYXJrZWQgY2FyLCByZWFkeSBmb3IgY2xhc3NpYyBTLXJldmVyc2UgaW50byBsZWZ0IGN1cmIgc2xvdFxuICAgIHNwYXduOiB7IHg6IC0wLjYsIHo6IC00LjIsIHlhdzogMCB9LFxuICAgIGJheToge1xuICAgICAgeDogLTMuMjUsXG4gICAgICB6OiAwLjAsXG4gICAgICB5YXc6IDAsXG4gICAgICB3aWR0aDogMi4yNSxcbiAgICAgIGxlbmd0aDogNS41NSxcbiAgICAgIGxhYmVsWmg6ICdcdTU0QUFcdTkzMzZcdTRGNEQgMDInLFxuICAgICAgbGFiZWxFbjogJ01FVEVSIDAyJyxcbiAgICB9LFxuICAgIG9ic3RhY2xlczogW1xuICAgICAgLy8gRnJvbnQgJiByZWFyIHBhcmtlZCBjYXJzIGZyYW1pbmcgdGhlIHBhcmFsbGVsIFMtc2xvdFxuICAgICAgeyBpZDogJ3NzcDFfZnJvbnQnLCBraW5kOiAnbnBjX2NhcicsIHg6IC0zLjI1LCB6OiAtNS40NSwgd2lkdGg6IDEuNzYsIGxlbmd0aDogNC4zNSwgaGVpZ2h0OiAxLjQ4LCB5YXc6IDAsIG5wY01vZGVsOiAnc2VkYW4nLCBjb2xvcjogMHhkZWQ5Y2UgfSxcbiAgICAgIHsgaWQ6ICdzc3AxX3JlYXInLCBraW5kOiAnbnBjX2NhcicsIHg6IC0zLjI1LCB6OiA1LjQ1LCB3aWR0aDogMS44MiwgbGVuZ3RoOiA0LjY1LCBoZWlnaHQ6IDEuNzQsIHlhdzogMCwgbnBjTW9kZWw6ICdtcHYnLCBjb2xvcjogMHgzYjQ5NTggfSxcbiAgICAgIC8vIE9wcG9zaXRlIHNpZGUgcGFya2VkIGNhclxuICAgICAgeyBpZDogJ3NzcDFfb3BwJywga2luZDogJ25wY19jYXInLCB4OiAzLjEsIHo6IDEuMiwgd2lkdGg6IDEuNzYsIGxlbmd0aDogNC4zNSwgaGVpZ2h0OiAxLjQ4LCB5YXc6IE1hdGguUEksIG5wY01vZGVsOiAnc2VkYW4nLCBjb2xvcjogMHg2YjdjNmUgfSxcbiAgICAgIC8vIFJhaXNlZCBISyBjb25jcmV0ZSBzaWRld2FsayBjdXJicyBib3RoIHNpZGVzXG4gICAgICB7IGlkOiAnc3NwMV9jdXJiX2wnLCBraW5kOiAnY3VyYicsIHg6IC01LjA1LCB6OiAwLCB3aWR0aDogMS4xLCBsZW5ndGg6IDMwLCBoZWlnaHQ6IDAuMjQsIHlhdzogMCB9LFxuICAgICAgeyBpZDogJ3NzcDFfY3VyYl9yJywga2luZDogJ2N1cmInLCB4OiA0Ljk1LCB6OiAwLCB3aWR0aDogMS4xLCBsZW5ndGg6IDMwLCBoZWlnaHQ6IDAuMjQsIHlhdzogMCB9LFxuICAgIF0sXG4gICAgc2lnbnM6IFtcbiAgICAgIHsgeDogLTUuNCwgeTogMi44LCB6OiAtMS41LCB5YXc6IE1hdGguUEkgLyAyLCB0ZXh0Wmg6ICdcdTc5OEZcdTY5QUVcdTkxQ0MgRlVLIFdJTkcgTEFORScsIHRleHRFbjogJ1x1NkRGMVx1NkMzNFx1NTdEN1x1NTM0MCBcdTAwQjcgU0hBTSBTSFVJIFBPJywgYmc6ICcjZjhmNWVjJywgZmc6ICcjMTYxYTFlJywgd2lkdGg6IDMuNCwgaGVpZ2h0OiAwLjg1IH0sXG4gICAgXSxcbiAgICBsb3RCb3VuZHM6IHsgbWluWDogLTQuNCwgbWF4WDogNC4zLCBtaW5aOiAtMTQuNSwgbWF4WjogMTQuNSB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdzaGFtX3NodWlfcG9fMicsXG4gICAgaW5kZXg6IDYsXG4gICAgbG9jYXRpb25JZDogJ3NoYW1fc2h1aV9wbycsXG4gICAgbG9jYXRpb25aaDogJ1x1NkRGMVx1NkMzNFx1NTdEN1x1Nzk4Rlx1NjlBRVx1OTFDQ1x1OTc0OFx1NjExRlx1NkE2Qlx1ODg1NycsXG4gICAgbG9jYXRpb25FbjogJ1NoYW0gU2h1aSBQby1JbnNwaXJlZCBTaWRlIFN0cmVldCcsXG4gICAgdGl0bGVaaDogJ1x1OTZFOFx1NTkxQ1x1NkE2Qlx1ODg1NyBTIFx1NEY0RCcsXG4gICAgdGl0bGVFbjogJ1dldCBOaWdodCBQYXJhbGxlbCBTLVNsb3QnLFxuICAgIGJyaWVmWmg6ICdcdTdEMzBcdTk2RThcdTVGOENcdTU2MDVcdTk3MTNcdTg2NzlcdTU5MUNcdTg4NTdcdUZGMENcdThERUZcdTk3NjJcdTUzQ0RcdTUxNDlcdTgwMENcdTRFMTRcdTRGNERcdThERERcdTY2RjRcdTdEQ0FcdTZFNEFcdUZGMENcdTRGOURcdTk3NjBcdTRFMDlcdTkzRTFcdTcxQzhcdTVGNzFcdTdDQkVcdTZFOTZcdTUxNjVcdTRGNERcdTMwMDInLFxuICAgIGJyaWVmRW46ICdSYWluLXNsaWNrZWQgZXZlbmluZyBzaWRlIHN0cmVldCB3aXRoIHRpZ2h0ZXIgc2xvdCBnZW9tZXRyeSBhbmQgZ2xvd2luZyBzaG9wZnJvbnQgcmVmbGVjdGlvbnMuJyxcbiAgICBtYW5vZXV2cmU6ICdwYXJhbGxlbF9TJyxcbiAgICBkZWZhdWx0VmVoaWNsZTogJ2hhdGNoYmFjaycsXG4gICAgYWxsb3dlZFZlaGljbGVzOiBbJ2hhdGNoYmFjaycsICd2YW4nXSxcbiAgICBjbGVhcmFuY2VIZWlnaHQ6IDQuOCxcbiAgICBsaWdodGluZzogJ3dldF9uaWdodCcsXG4gICAgc2xvcGVHcmFkZTogMCxcbiAgICBzcGF3bjogeyB4OiAtMC40NSwgejogNS4yLCB5YXc6IDAgfSxcbiAgICBiYXk6IHtcbiAgICAgIHg6IC0zLjI1LFxuICAgICAgejogLTEuNixcbiAgICAgIHlhdzogMCxcbiAgICAgIHdpZHRoOiAyLjE4LFxuICAgICAgbGVuZ3RoOiA1LjM1LFxuICAgICAgbGFiZWxaaDogJ1x1NTkxQ1x1NkNDQVx1NEY0RCAwNCcsXG4gICAgICBsYWJlbEVuOiAnTklHSFQgQkFZIDA0JyxcbiAgICB9LFxuICAgIG9ic3RhY2xlczogW1xuICAgICAgeyBpZDogJ3NzcDJfZnJvbnQnLCBraW5kOiAnbnBjX2NhcicsIHg6IC0zLjI1LCB6OiAtNi45NSwgd2lkdGg6IDEuODIsIGxlbmd0aDogNC42NSwgaGVpZ2h0OiAxLjc0LCB5YXc6IDAsIG5wY01vZGVsOiAnbXB2JywgY29sb3I6IDB4MjYzMTNkIH0sXG4gICAgICB7IGlkOiAnc3NwMl9yZWFyJywga2luZDogJ25wY19jYXInLCB4OiAtMy4yNSwgejogMy43NSwgd2lkdGg6IDEuNzYsIGxlbmd0aDogNC4zNSwgaGVpZ2h0OiAxLjQ4LCB5YXc6IDAsIG5wY01vZGVsOiAnc2VkYW4nLCBjb2xvcjogMHhiNWFiYTAgfSxcbiAgICAgIHsgaWQ6ICdzc3AyX29wcDEnLCBraW5kOiAnbnBjX2NhcicsIHg6IDMuMDUsIHo6IC0zLjgsIHdpZHRoOiAxLjc2LCBsZW5ndGg6IDQuMzUsIGhlaWdodDogMS40OCwgeWF3OiBNYXRoLlBJLCBucGNNb2RlbDogJ3NlZGFuJywgY29sb3I6IDB4NDU1YTY2IH0sXG4gICAgICB7IGlkOiAnc3NwMl9jb25lJywga2luZDogJ2NvbmUnLCB4OiAyLjM1LCB6OiAyLjQsIHdpZHRoOiAwLjQ4LCBsZW5ndGg6IDAuNDgsIGhlaWdodDogMC43MiwgeWF3OiAwIH0sXG4gICAgICB7IGlkOiAnc3NwMl9jdXJiX2wnLCBraW5kOiAnY3VyYicsIHg6IC01LjA1LCB6OiAwLCB3aWR0aDogMS4xLCBsZW5ndGg6IDMwLCBoZWlnaHQ6IDAuMjQsIHlhdzogMCB9LFxuICAgICAgeyBpZDogJ3NzcDJfY3VyYl9yJywga2luZDogJ2N1cmInLCB4OiA0Ljk1LCB6OiAwLCB3aWR0aDogMS4xLCBsZW5ndGg6IDMwLCBoZWlnaHQ6IDAuMjQsIHlhdzogMCB9LFxuICAgIF0sXG4gICAgc2lnbnM6IFtcbiAgICAgIHsgeDogLTUuNCwgeTogMi44LCB6OiAtMS44LCB5YXc6IE1hdGguUEkgLyAyLCB0ZXh0Wmg6ICdcdTc5OEZcdTY5QUVcdTkxQ0NcdTU5MUNcdTVFMDJcdTY1QzEnLCB0ZXh0RW46ICdGVUsgV0lORyBMQU5FIFx1MDBCNyBXRVQgUk9BRCcsIGJnOiAnIzFlMjczMCcsIGZnOiAnI2Y4ZDI3NCcsIHdpZHRoOiAzLjQsIGhlaWdodDogMC44NSB9LFxuICAgIF0sXG4gICAgbG90Qm91bmRzOiB7IG1pblg6IC00LjQsIG1heFg6IDQuMywgbWluWjogLTE0LjUsIG1heFo6IDE0LjUgfSxcbiAgfSxcblxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gIC8vIDQuIFNBSSBZSU5HIFBVTiBTTE9QRSAoUmVhbCAzRCBlbGV2YXRpb24gJiBncmF2aXR5ISlcbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICB7XG4gICAgaWQ6ICdzYWlfeWluZ19wdW5fMScsXG4gICAgaW5kZXg6IDcsXG4gICAgbG9jYXRpb25JZDogJ3NhaV95aW5nX3B1bicsXG4gICAgbG9jYXRpb25aaDogJ1x1ODk3Rlx1NzFERlx1NzZFNFx1NkI2M1x1ODg1N1x1OTc0OFx1NjExRlx1NjU5Q1x1OERFRicsXG4gICAgbG9jYXRpb25FbjogJ1NhaSBZaW5nIFB1bi1JbnNwaXJlZCBTdGVlcCBTbG9wZScsXG4gICAgdGl0bGVaaDogJ1x1NjU5Q1x1OERFRlx1OEQ3N1x1NkI2NVx1NTA1Q1x1NkNDQScsXG4gICAgdGl0bGVFbjogJ1VwaGlsbCBTdGFydCAmIEN1cmIgUGFyaycsXG4gICAgYnJpZWZaaDogJ1x1NkUyRlx1NUNGNlx1ODk3Rlx1NTM0MCA4XHUwMEIwIFx1OEExM1x1N0RGNFx1NjU5Q1x1OERFRlx1RkYwMVx1NjUzRVx1OTU4Qlx1NzE1RVx1OEVDQVx1NjcwM1x1NzcxRlx1NUJFNlx1NkU5Q1x1NUY4Q1x1RkYwQ1x1NTU4NFx1NzUyOFx1NjI0Qlx1NjNBM1x1NjIxNlx1NjhDRFx1NkNFMlx1NjQ2OVx1NjRFNlx1OUVERVx1NUU3M1x1N0E2OVx1NEUwQVx1NjU5Q1x1NTE2NVx1NEY0RFx1MzAwMicsXG4gICAgYnJpZWZFbjogJ1JlYWwgOFx1MDBCMCBoaWxsc2lkZSBncmFkaWVudCEgVXNlIGhhbmRicmFrZSBvciBjbHV0Y2ggYml0ZSBwb2ludCB0byBjbGltYiB3aXRob3V0IHJvbGxpbmcgYmFjay4nLFxuICAgIG1hbm9ldXZyZTogJ3Nsb3BlJyxcbiAgICBkZWZhdWx0VmVoaWNsZTogJ2hhdGNoYmFjaycsXG4gICAgYWxsb3dlZFZlaGljbGVzOiBbJ2hhdGNoYmFjaycsICd2YW4nXSxcbiAgICBjbGVhcmFuY2VIZWlnaHQ6IDYuMCxcbiAgICBsaWdodGluZzogJ21vcm5pbmdfaGlsbCcsXG4gICAgc2xvcGVHcmFkZTogMC4xMzUsIC8vIH43LjcgZGVncmVlcyB1cGhpbGwgdG93YXJkIC1aXG4gICAgc3Bhd246IHsgeDogLTEuNCwgejogNy4yLCB5YXc6IDAgfSxcbiAgICBiYXk6IHtcbiAgICAgIHg6IC0yLjksXG4gICAgICB6OiAtMy42LFxuICAgICAgeWF3OiAwLFxuICAgICAgd2lkdGg6IDIuNDUsXG4gICAgICBsZW5ndGg6IDUuNSxcbiAgICAgIGxhYmVsWmg6ICdcdTY1OUNcdThERUZcdTZDQ0FcdTRGNEQgMScsXG4gICAgICBsYWJlbEVuOiAnU0xPUEUgQkFZIDEnLFxuICAgIH0sXG4gICAgb2JzdGFjbGVzOiBbXG4gICAgICAvLyBSZWFyIHNhZmV0eSBiYXJyaWVyIGJlaGluZCBzcGF3biAoZG9uJ3Qgcm9sbCBiYWNrIGludG8gaXQhKVxuICAgICAgeyBpZDogJ3N5cDFfYmFja19jb25lMScsIGtpbmQ6ICdjb25lJywgeDogLTIuMiwgejogMTAuNiwgd2lkdGg6IDAuNSwgbGVuZ3RoOiAwLjUsIGhlaWdodDogMC43NSwgeWF3OiAwIH0sXG4gICAgICB7IGlkOiAnc3lwMV9iYWNrX2NvbmUyJywga2luZDogJ2NvbmUnLCB4OiAtMC42LCB6OiAxMC42LCB3aWR0aDogMC41LCBsZW5ndGg6IDAuNSwgaGVpZ2h0OiAwLjc1LCB5YXc6IDAgfSxcbiAgICAgIC8vIFBhcmtlZCBjYXIgYWhlYWQgb2YgdGhlIHVwaGlsbCBiYXlcbiAgICAgIHsgaWQ6ICdzeXAxX2FoZWFkJywga2luZDogJ25wY19jYXInLCB4OiAtMi45LCB6OiAtOS40LCB3aWR0aDogMS43NiwgbGVuZ3RoOiA0LjM1LCBoZWlnaHQ6IDEuNDgsIHlhdzogMCwgbnBjTW9kZWw6ICdzZWRhbicsIGNvbG9yOiAweGM4YzNiOCB9LFxuICAgICAgLy8gUmV0YWluaW5nIHdhbGxzICYgc2lkZXdhbGtzXG4gICAgICB7IGlkOiAnc3lwMV9jdXJiX2wnLCBraW5kOiAnY3VyYicsIHg6IC00LjksIHo6IDAsIHdpZHRoOiAxLjIsIGxlbmd0aDogMzAsIGhlaWdodDogMC4zNSwgeWF3OiAwIH0sXG4gICAgICB7IGlkOiAnc3lwMV9jdXJiX3InLCBraW5kOiAnY3VyYicsIHg6IDQuOSwgejogMCwgd2lkdGg6IDEuMiwgbGVuZ3RoOiAzMCwgaGVpZ2h0OiAwLjM1LCB5YXc6IDAgfSxcbiAgICBdLFxuICAgIHNpZ25zOiBbXG4gICAgICB7IHg6IC00LjYsIHk6IDIuMywgejogLTMuNSwgeWF3OiBNYXRoLlBJIC8gMiwgdGV4dFpoOiAnXHU2QjYzXHU4ODU3XHU2NTlDXHU4REVGXHU4QTEzXHU3REY0XHU2QkI1IDE6NycsIHRleHRFbjogJ0NFTlRSRSBTVC4gU0xPUEUgXHUwMEI3IDE6NyBHUkFERScsIGJnOiAnI2Y4ZjRlOCcsIGZnOiAnIzE4MjAyNicsIHdpZHRoOiAzLjYsIGhlaWdodDogMC44NSB9LFxuICAgIF0sXG4gICAgbG90Qm91bmRzOiB7IG1pblg6IC00LjIsIG1heFg6IDQuMiwgbWluWjogLTE0LjAsIG1heFo6IDEzLjAgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2FpX3lpbmdfcHVuXzInLFxuICAgIGluZGV4OiA4LFxuICAgIGxvY2F0aW9uSWQ6ICdzYWlfeWluZ19wdW4nLFxuICAgIGxvY2F0aW9uWmg6ICdcdTg5N0ZcdTcxREZcdTc2RTRcdTZCNjNcdTg4NTdcdTk3NDhcdTYxMUZcdTY1OUNcdThERUYnLFxuICAgIGxvY2F0aW9uRW46ICdTYWkgWWluZyBQdW4tSW5zcGlyZWQgU3RlZXAgU2xvcGUnLFxuICAgIHRpdGxlWmg6ICdcdTY1OUNcdTU3NjFcdThDQThWYW5cdTY1OUNcdTUwMTJcdTRGNEQnLFxuICAgIHRpdGxlRW46ICdTbG9wZWQgQW5nbGVkIFJldmVyc2UgVmFuIEJheScsXG4gICAgYnJpZWZaaDogJ1x1NTcyOFx1NjU5Q1x1NTc2MVx1NEUwQVx1NUMwN1x1NUJBMlx1OENBOFx1OEVDQVx1NTAxMlx1OEVDQVx1NTE2NVx1NjU5Q1x1NTQxMVx1NTM3OFx1OENBOFx1NEY0RFx1RkYwQ1x1NjNBN1x1NTIzNlx1OTFDRFx1NTI5Qlx1OTAxRlx1NUVBNlx1NEUyNlx1NEVFNVx1NEUwOVx1OTNFMVx1NjgyMVx1NkU5Nlx1NjU5Q1x1NUVBNlx1MzAwMicsXG4gICAgYnJpZWZFbjogJ1JldmVyc2UgdGhlIHBhbmVsIHZhbiBpbnRvIGFuIGFuZ2xlZCBoaWxsc2lkZSBsb2FkaW5nIGJheSB3aXRoIHJlYWwgZWxldmF0aW9uIGNoYW5nZS4nLFxuICAgIG1hbm9ldXZyZTogJ3Nsb3BlJyxcbiAgICBkZWZhdWx0VmVoaWNsZTogJ3ZhbicsXG4gICAgYWxsb3dlZFZlaGljbGVzOiBbJ3ZhbicsICdoYXRjaGJhY2snXSxcbiAgICBjbGVhcmFuY2VIZWlnaHQ6IDYuMCxcbiAgICBsaWdodGluZzogJ21vcm5pbmdfaGlsbCcsXG4gICAgc2xvcGVHcmFkZTogMC4xMTUsXG4gICAgc3Bhd246IHsgeDogLTEuOCwgejogLTYuMiwgeWF3OiAwIH0sXG4gICAgYmF5OiB7XG4gICAgICB4OiAyLjQsXG4gICAgICB6OiAxLjQsXG4gICAgICB5YXc6IDAuNTIsIC8vIE5vc2UgcG9pbnRpbmcgdXAtbGVmdCAofjMwIGRlZykgYWZ0ZXIgcmV2ZXJzaW5nIGluXG4gICAgICB3aWR0aDogMi43NSxcbiAgICAgIGxlbmd0aDogNS41LFxuICAgICAgbGFiZWxaaDogJ1x1NjU5Q1x1NTc2MVx1NTM3OFx1OENBOFx1NEY0RCcsXG4gICAgICBsYWJlbEVuOiAnSElMTCBMT0FEIEJBWScsXG4gICAgfSxcbiAgICBvYnN0YWNsZXM6IFtcbiAgICAgIHsgaWQ6ICdzeXAyX25wYzEnLCBraW5kOiAnbnBjX2NhcicsIHg6IDIuNSwgejogLTQuMiwgd2lkdGg6IDEuODIsIGxlbmd0aDogNC42NSwgaGVpZ2h0OiAxLjc0LCB5YXc6IDAuNTIsIG5wY01vZGVsOiAnbXB2JywgY29sb3I6IDB4NGI1YzY5IH0sXG4gICAgICB7IGlkOiAnc3lwMl9jb25lMScsIGtpbmQ6ICdjb25lJywgeDogMC43LCB6OiA0LjksIHdpZHRoOiAwLjUsIGxlbmd0aDogMC41LCBoZWlnaHQ6IDAuNzUsIHlhdzogMCB9LFxuICAgICAgeyBpZDogJ3N5cDJfY3VyYl9sJywga2luZDogJ2N1cmInLCB4OiAtNS4yLCB6OiAwLCB3aWR0aDogMS4yLCBsZW5ndGg6IDMwLCBoZWlnaHQ6IDAuMzUsIHlhdzogMCB9LFxuICAgICAgeyBpZDogJ3N5cDJfY3VyYl9yJywga2luZDogJ2N1cmInLCB4OiA1LjQsIHo6IDAsIHdpZHRoOiAxLjIsIGxlbmd0aDogMzAsIGhlaWdodDogMC4zNSwgeWF3OiAwIH0sXG4gICAgXSxcbiAgICBzaWduczogW1xuICAgICAgeyB4OiA0LjksIHk6IDIuMiwgejogMS40LCB5YXc6IC1NYXRoLlBJIC8gMiwgdGV4dFpoOiAnXHU2NTlDXHU1NzYxXHU1Mzc4XHU4Q0E4XHU1MzQwIFx1MDBCNyBcdTVGQzVcdTk4MDhcdTYyQzlcdTYyNEJcdTYzQTMnLCB0ZXh0RW46ICdTTE9QRSBMT0FESU5HIFx1MDBCNyBFTkdBR0UgUC1CUkFLRScsIGJnOiAnI2YyYzEzOCcsIGZnOiAnIzE5MTkxOScsIHdpZHRoOiAzLjYsIGhlaWdodDogMC44NSB9LFxuICAgIF0sXG4gICAgbG90Qm91bmRzOiB7IG1pblg6IC00LjUsIG1heFg6IDQuNywgbWluWjogLTE0LjAsIG1heFo6IDEzLjAgfSxcbiAgfSxcblxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gIC8vIDUuIEtPV0xPT04gQ0lUWSBURVJNSU5VUy1JTlNQSVJFRCBTSEVMVEVSRUQgQkFZUyAoNC44bSBjbGVhcmFuY2UpXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAge1xuICAgIGlkOiAna293bG9vbl9jaXR5XzEnLFxuICAgIGluZGV4OiA5LFxuICAgIGxvY2F0aW9uSWQ6ICdrb3dsb29uX2NpdHknLFxuICAgIGxvY2F0aW9uWmg6ICdcdTRFNURcdTlGOERcdTU3Q0VcdTVDMEZcdTVERjRcdTdFM0RcdTdBRDlcdTk3NDhcdTYxMUZcdTdBRDlcdTUzRjAnLFxuICAgIGxvY2F0aW9uRW46ICdLb3dsb29uIENpdHktSW5zcGlyZWQgU2hlbHRlcmVkIFRlcm1pbnVzJyxcbiAgICB0aXRsZVpoOiAnXHU3REEwXHU5ODAyXHU1QzBGXHU1REY0XHU3Q0JFXHU2RTk2XHU1N0NCXHU3QUQ5JyxcbiAgICB0aXRsZUVuOiAnR3JlZW4gTWluaWJ1cyBCZXJ0aCBEb2NraW5nJyxcbiAgICBicmllZlpoOiAnXHU5OURCXHU1MTY1XHU2NzA5XHU4NENCXHU1MTZDXHU1MTcxXHU5MDRCXHU4RjM4XHU0RUE0XHU1MzJGXHU4NjU1XHVGRjBDXHU3Q0JFXHU2RTk2XHU4Q0JDXHU5RjRBXHU1MDE5XHU4RUNBXHU2QjA0XHU2NzQ2XHU1MDVDXHU2Q0NBXHU2NUJDXHU1QzA4XHU3RERBXHU1QzBGXHU1REY0XHU3QUQ5XHU1NzUxXHUzMDAyJyxcbiAgICBicmllZkVuOiAnRG9jayB0aGUgZ3JlZW4tcm9vZiBtaW5pYnVzIGNsZWFubHkgaW5zaWRlIHRoZSBzaGVsdGVyZWQgcGFzc2VuZ2VyIGJlcnRoLicsXG4gICAgbWFub2V1dnJlOiAnYmVydGgnLFxuICAgIGRlZmF1bHRWZWhpY2xlOiAnbWluaWJ1cycsXG4gICAgYWxsb3dlZFZlaGljbGVzOiBbJ21pbmlidXMnLCAndmFuJywgJ2hhdGNoYmFjayddLFxuICAgIGNsZWFyYW5jZUhlaWdodDogNC44LFxuICAgIGxpZ2h0aW5nOiAnc2hlbHRlcmVkJyxcbiAgICBzbG9wZUdyYWRlOiAwLFxuICAgIHNwYXduOiB7IHg6IC0zLjIsIHo6IDEwLjUsIHlhdzogMCB9LFxuICAgIGJheToge1xuICAgICAgeDogMS44LFxuICAgICAgejogLTIuMixcbiAgICAgIHlhdzogMCxcbiAgICAgIHdpZHRoOiAyLjc1LFxuICAgICAgbGVuZ3RoOiA3LjYsXG4gICAgICBsYWJlbFpoOiAnMThNIFx1NUMwRlx1NURGNFx1N0FEOVx1NTc1MScsXG4gICAgICBsYWJlbEVuOiAnTUlOSUJVUyBCRVJUSCAxJyxcbiAgICB9LFxuICAgIG9ic3RhY2xlczogW1xuICAgICAgLy8gTWV0YWwgcGFzc2VuZ2VyIHdhaXRpbmcgcmFpbGluZ3Mgb24gcmlnaHQgc2lkZSBvZiBiZXJ0aFxuICAgICAgeyBpZDogJ2tjMV9yYWlsX3InLCBraW5kOiAncmFpbGluZycsIHg6IDMuNjUsIHo6IC0yLjIsIHdpZHRoOiAwLjI1LCBsZW5ndGg6IDEwLjUsIGhlaWdodDogMS4xNSwgeWF3OiAwIH0sXG4gICAgICAvLyBJc2xhbmQgZGl2aWRlciByYWlsaW5nIHNlcGFyYXRpbmcgYWRqYWNlbnQgbGFuZVxuICAgICAgeyBpZDogJ2tjMV9yYWlsX20nLCBraW5kOiAncmFpbGluZycsIHg6IC0wLjM1LCB6OiAtMi4yLCB3aWR0aDogMC4yNSwgbGVuZ3RoOiA5LjUsIGhlaWdodDogMS4xNSwgeWF3OiAwIH0sXG4gICAgICAvLyBTaGVsdGVyIHJvb2Ygc3VwcG9ydCBjb2x1bW5zXG4gICAgICB7IGlkOiAna2MxX2NvbDEnLCBraW5kOiAncGlsbGFyJywgeDogNC40LCB6OiAtNy41LCB3aWR0aDogMC42LCBsZW5ndGg6IDAuNiwgaGVpZ2h0OiA1LjAsIHlhdzogMCB9LFxuICAgICAgeyBpZDogJ2tjMV9jb2wyJywga2luZDogJ3BpbGxhcicsIHg6IDQuNCwgejogMy41LCB3aWR0aDogMC42LCBsZW5ndGg6IDAuNiwgaGVpZ2h0OiA1LjAsIHlhdzogMCB9LFxuICAgICAgeyBpZDogJ2tjMV9jb2wzJywga2luZDogJ3BpbGxhcicsIHg6IC02LjgsIHo6IC03LjUsIHdpZHRoOiAwLjYsIGxlbmd0aDogMC42LCBoZWlnaHQ6IDUuMCwgeWF3OiAwIH0sXG4gICAgICB7IGlkOiAna2MxX2NvbDQnLCBraW5kOiAncGlsbGFyJywgeDogLTYuOCwgejogMy41LCB3aWR0aDogMC42LCBsZW5ndGg6IDAuNiwgaGVpZ2h0OiA1LjAsIHlhdzogMCB9LFxuICAgICAgLy8gRnJvbnQgc3RvcCBjdXJiXG4gICAgICB7IGlkOiAna2MxX3N0b3AnLCBraW5kOiAnY3VyYicsIHg6IDEuOCwgejogLTcuMSwgd2lkdGg6IDMuMCwgbGVuZ3RoOiAwLjUsIGhlaWdodDogMC4yNSwgeWF3OiAwIH0sXG4gICAgXSxcbiAgICBzaWduczogW1xuICAgICAgeyB4OiAxLjgsIHk6IDMuNiwgejogLTcuMiwgeWF3OiAwLCB0ZXh0Wmg6ICdcdTRFNURcdTlGOERcdTU3Q0VcdTVDMDhcdTdEREFcdTVDMEZcdTVERjRcdTdFM0RcdTdBRDkgXHUwMEI3IDFcdTg2NUZcdTU3NTEnLCB0ZXh0RW46ICdLT1dMT09OIENJVFkgTUlOSUJVUyBcdTAwQjcgQkVSVEggMScsIGJnOiAnIzE1NmIzYycsIGZnOiAnI2ZmZmZmZicsIHdpZHRoOiA0LjYsIGhlaWdodDogMC45NSB9LFxuICAgIF0sXG4gICAgbG90Qm91bmRzOiB7IG1pblg6IC05LjAsIG1heFg6IDkuMCwgbWluWjogLTE1LjAsIG1heFo6IDE2LjUgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAna293bG9vbl9jaXR5XzInLFxuICAgIGluZGV4OiAxMCxcbiAgICBsb2NhdGlvbklkOiAna293bG9vbl9jaXR5JyxcbiAgICBsb2NhdGlvblpoOiAnXHU0RTVEXHU5RjhEXHU1N0NFXHU1QzBGXHU1REY0XHU3RTNEXHU3QUQ5XHU5NzQ4XHU2MTFGXHU3QUQ5XHU1M0YwJyxcbiAgICBsb2NhdGlvbkVuOiAnS293bG9vbiBDaXR5LUluc3BpcmVkIFNoZWx0ZXJlZCBUZXJtaW51cycsXG4gICAgdGl0bGVaaDogJ1x1OTZEOVx1NUM2NFx1NURGNFx1NThFQlx1N0NCRVx1NkU5Nlx1NTE2NVx1NTc1MScsXG4gICAgdGl0bGVFbjogJ0RvdWJsZS1EZWNrZXIgQnVzIFByZWNpc2UgQmVydGgnLFxuICAgIGJyaWVmWmg6ICdcdTk5RDVcdTk5REIgMTAuNCBcdTdDNzNcdTk2RDlcdTVDNjRcdTVERjRcdTU4RUJcdThGNDlcdTUxNjVcdTdFM0RcdTdBRDlcdTk1NzdcdTU3NTFcdUZGMDFcdTc1NTlcdTYxMEZcdTk1Q0FcdThFQ0FcdTk4MkRcdTUyNERcdTY0RkFcdTUzQ0FcdTUxNjdcdThGMkFcdTVERUVcdUZGMENcdTRFMkRcdTU5MkVcdTg3QTJcdTVFNTVcdTcwQkFcdTUwMTJcdThFQ0FcdTkzRTFcdTk4MkRcdTMwMDInLFxuICAgIGJyaWVmRW46ICdUaHJlYWQgdGhlIDEwLjRtIGRvdWJsZS1kZWNrZXIgYnVzIGludG8gdGhlIHNoZWx0ZXJlZCBiZXJ0aC4gV2F0Y2ggZnJvbnQgc3dlZXAgJiB1c2Ugc2lkZSBtaXJyb3JzICsgcmVhciBjYW0uJyxcbiAgICBtYW5vZXV2cmU6ICdiZXJ0aCcsXG4gICAgZGVmYXVsdFZlaGljbGU6ICdidXMnLFxuICAgIGFsbG93ZWRWZWhpY2xlczogWydidXMnLCAnbWluaWJ1cyddLFxuICAgIGNsZWFyYW5jZUhlaWdodDogNC44LFxuICAgIGxpZ2h0aW5nOiAnc2hlbHRlcmVkJyxcbiAgICBzbG9wZUdyYWRlOiAwLFxuICAgIHNwYXduOiB7IHg6IC00LjIsIHo6IDEyLjgsIHlhdzogLTAuMTggfSxcbiAgICBiYXk6IHtcbiAgICAgIHg6IDIuMixcbiAgICAgIHo6IC0zLjIsXG4gICAgICB5YXc6IDAsXG4gICAgICB3aWR0aDogMy4yNSxcbiAgICAgIGxlbmd0aDogMTEuNixcbiAgICAgIGxhYmVsWmg6ICdcdTk2RDlcdTVDNjRcdTVERjRcdTdFM0RcdTdBRDkgMlx1ODY1Rlx1NTc1MScsXG4gICAgICBsYWJlbEVuOiAnQlVTIEJFUlRIIDInLFxuICAgIH0sXG4gICAgb2JzdGFjbGVzOiBbXG4gICAgICB7IGlkOiAna2MyX3JhaWxfcicsIGtpbmQ6ICdyYWlsaW5nJywgeDogNC4zNSwgejogLTMuMiwgd2lkdGg6IDAuMjgsIGxlbmd0aDogMTMuMCwgaGVpZ2h0OiAxLjE1LCB5YXc6IDAgfSxcbiAgICAgIHsgaWQ6ICdrYzJfcmFpbF9sJywga2luZDogJ3JhaWxpbmcnLCB4OiAtMC4xNSwgejogLTMuOCwgd2lkdGg6IDAuMjgsIGxlbmd0aDogMTAuNSwgaGVpZ2h0OiAxLjE1LCB5YXc6IDAgfSxcbiAgICAgIHsgaWQ6ICdrYzJfY29sMScsIGtpbmQ6ICdwaWxsYXInLCB4OiA1LjUsIHo6IC05LjgsIHdpZHRoOiAwLjcsIGxlbmd0aDogMC43LCBoZWlnaHQ6IDUuMCwgeWF3OiAwIH0sXG4gICAgICB7IGlkOiAna2MyX2NvbDInLCBraW5kOiAncGlsbGFyJywgeDogNS41LCB6OiA0LjIsIHdpZHRoOiAwLjcsIGxlbmd0aDogMC43LCBoZWlnaHQ6IDUuMCwgeWF3OiAwIH0sXG4gICAgICB7IGlkOiAna2MyX2NvbDMnLCBraW5kOiAncGlsbGFyJywgeDogLTguMiwgejogLTkuOCwgd2lkdGg6IDAuNywgbGVuZ3RoOiAwLjcsIGhlaWdodDogNS4wLCB5YXc6IDAgfSxcbiAgICAgIHsgaWQ6ICdrYzJfY29sNCcsIGtpbmQ6ICdwaWxsYXInLCB4OiAtOC4yLCB6OiA0LjIsIHdpZHRoOiAwLjcsIGxlbmd0aDogMC43LCBoZWlnaHQ6IDUuMCwgeWF3OiAwIH0sXG4gICAgICB7IGlkOiAna2MyX3N0b3AnLCBraW5kOiAnY3VyYicsIHg6IDIuMiwgejogLTkuOSwgd2lkdGg6IDMuNiwgbGVuZ3RoOiAwLjU1LCBoZWlnaHQ6IDAuMjgsIHlhdzogMCB9LFxuICAgIF0sXG4gICAgc2lnbnM6IFtcbiAgICAgIHsgeDogMi4yLCB5OiAzLjgsIHo6IC05LjksIHlhdzogMCwgdGV4dFpoOiAnXHU0RTVEXHU5RjhEXHU1N0NFXHU1REY0XHU1OEVCXHU3RTNEXHU3QUQ5IFx1MDBCNyBcdTk2NTBcdTlBRDggNC44TScsIHRleHRFbjogJ0tPV0xPT04gQ0lUWSBCVVMgVEVSTUlOVVMgXHUwMEI3IDQuOE0nLCBiZzogJyNiODMyMjgnLCBmZzogJyNmZmZmZmYnLCB3aWR0aDogNS4wLCBoZWlnaHQ6IDAuOTUgfSxcbiAgICBdLFxuICAgIGxvdEJvdW5kczogeyBtaW5YOiAtMTAuNSwgbWF4WDogMTAuNSwgbWluWjogLTE2LjUsIG1heFo6IDIwLjAgfSxcbiAgfSxcblxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gIC8vIDYuIEtXQUkgQ0hVTkcgRlJFSUdIVCBZQVJELUlOU1BJUkVEIChIZWF2eSBCb3ggVHJ1Y2sgJiBCdXMpXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAge1xuICAgIGlkOiAna3dhaV9jaHVuZ18xJyxcbiAgICBpbmRleDogMTEsXG4gICAgbG9jYXRpb25JZDogJ2t3YWlfY2h1bmcnLFxuICAgIGxvY2F0aW9uWmg6ICdcdTg0NzVcdTZEOENcdThDQThcdTkwNEJcdTU4MzRcdTk3NDhcdTYxMUZcdTcyNjlcdTZENDFcdTUzNDAnLFxuICAgIGxvY2F0aW9uRW46ICdLd2FpIENodW5nLUluc3BpcmVkIEZyZWlnaHQgWWFyZCcsXG4gICAgdGl0bGVaaDogJ1x1OTFDRFx1NTc4Qlx1OENBOFx1OEVDQSBMIFx1NUI1N1x1NTdDQlx1NTNGMCcsXG4gICAgdGl0bGVFbjogJ0hlYXZ5IFRydWNrIExvYWRpbmcgRG9jayBSZXZlcnNlIEwnLFxuICAgIGJyaWVmWmg6ICdcdTg0NzVcdTZEOENcdThDQThcdTZBQzNcdTc4QkNcdTk4MkRcdTY1QzFcdTcyNjlcdTZENDFcdTU4MzRcdUZGMENcdTUyMjlcdTc1MjhcdTk2RDlcdTUwNzRcdTkzRTFcdTUzQ0FcdTU0MDhcdTg5OEZcdTUwMTJcdThFQ0FcdTkzRTFcdTk4MkRcdTVDMDdcdTVCQzZcdTY1OTdcdThDQThcdThFQ0FcdTVDM0VcdTVDMERcdTlGNEFcdTUzNzhcdThDQThcdTUzRjBcdTMwMDInLFxuICAgIGJyaWVmRW46ICdSZXZlcnNlIHRoZSBoZWF2eSBib3ggdHJ1Y2sgc3F1YXJlbHkgdG8gdGhlIHJhaXNlZCBsb2FkaW5nIGRvY2sgdXNpbmcgc2lkZSBtaXJyb3JzICYgcmVhciB2aXNpYmlsaXR5IGNhbS4nLFxuICAgIG1hbm9ldXZyZTogJ2RvY2snLFxuICAgIGRlZmF1bHRWZWhpY2xlOiAndHJ1Y2snLFxuICAgIGFsbG93ZWRWZWhpY2xlczogWyd0cnVjaycsICdidXMnLCAnbWluaWJ1cycsICd2YW4nXSxcbiAgICBjbGVhcmFuY2VIZWlnaHQ6IDkuOSxcbiAgICBsaWdodGluZzogJ2ZyZWlnaHQnLFxuICAgIHNsb3BlR3JhZGU6IDAsXG4gICAgc3Bhd246IHsgeDogLTMuMiwgejogLTYuNSwgeWF3OiAwIH0sXG4gICAgYmF5OiB7XG4gICAgICB4OiA2LjIsXG4gICAgICB6OiAzLjUsXG4gICAgICB5YXc6IE1hdGguUEkgLyAyLCAvLyBOb3NlIHBvaW50aW5nIC1YIG91dCBpbnRvIHlhcmQsIHRhaWwgc3F1YXJlbHkgYWdhaW5zdCBkb2NrIGF0ICtYXG4gICAgICB3aWR0aDogMy4zNSxcbiAgICAgIGxlbmd0aDogOS42LFxuICAgICAgbGFiZWxaaDogJ1x1NTM3OFx1OENBOFx1NTNGMCBET0NLLTA0JyxcbiAgICAgIGxhYmVsRW46ICdET0NLIDA0JyxcbiAgICB9LFxuICAgIG9ic3RhY2xlczogW1xuICAgICAgLy8gUmFpc2VkIGNvbmNyZXRlIGxvYWRpbmcgZG9jayBwbGF0Zm9ybSBhbG9uZyArWFxuICAgICAgeyBpZDogJ2tjX2QxX2RvY2snLCBraW5kOiAnZG9jaycsIHg6IDEyLjYsIHo6IDAsIHdpZHRoOiAyLjgsIGxlbmd0aDogMjQsIGhlaWdodDogMS4yNSwgeWF3OiAwIH0sXG4gICAgICAvLyBBZGphY2VudCBzaGlwcGluZyBjb250YWluZXJzIGZyYW1pbmcgZG9jayBsYW5lXG4gICAgICB7IGlkOiAna2NfZDFfY29udDEnLCBraW5kOiAnY29udGFpbmVyJywgeDogNi42LCB6OiAtMS42LCB3aWR0aDogMi41LCBsZW5ndGg6IDYuNCwgaGVpZ2h0OiAyLjYsIHlhdzogTWF0aC5QSSAvIDIsIGNvbG9yOiAweDI2NWQ3MyB9LFxuICAgICAgeyBpZDogJ2tjX2QxX2NvbnQyJywga2luZDogJ2NvbnRhaW5lcicsIHg6IDYuNiwgejogOC42LCB3aWR0aDogMi41LCBsZW5ndGg6IDYuNCwgaGVpZ2h0OiAyLjYsIHlhdzogTWF0aC5QSSAvIDIsIGNvbG9yOiAweGE4NDMzMiB9LFxuICAgICAgLy8gWWFyZCBwZXJpbWV0ZXIgY29udGFpbmVycyBvbiBsZWZ0XG4gICAgICB7IGlkOiAna2NfZDFfY29udDMnLCBraW5kOiAnY29udGFpbmVyJywgeDogLTExLjUsIHo6IC0zLjAsIHdpZHRoOiAyLjUsIGxlbmd0aDogMTIuMCwgaGVpZ2h0OiAyLjYsIHlhdzogMCwgY29sb3I6IDB4M2I2ZTRjIH0sXG4gICAgICB7IGlkOiAna2NfZDFfY29udDQnLCBraW5kOiAnY29udGFpbmVyJywgeDogLTExLjUsIHo6IDEwLjAsIHdpZHRoOiAyLjUsIGxlbmd0aDogMTAuMCwgaGVpZ2h0OiAyLjYsIHlhdzogMCwgY29sb3I6IDB4YzI4YTJlIH0sXG4gICAgXSxcbiAgICBzaWduczogW1xuICAgICAgeyB4OiAxMS4xLCB5OiAyLjYsIHo6IDMuNSwgeWF3OiAtTWF0aC5QSSAvIDIsIHRleHRaaDogJ1x1ODQ3NVx1NkQ4Q1x1NzI2OVx1NkQ0MVx1NTgzNCBcdTAwQjcgNFx1ODY1Rlx1NTM3OFx1OENBOFx1NTNGMCcsIHRleHRFbjogJ0tXQUkgQ0hVTkcgWUFSRCBcdTAwQjcgTE9BRElORyBET0NLIDA0JywgYmc6ICcjZjJjMTM4JywgZmc6ICcjMTYxYTFlJywgd2lkdGg6IDQuOCwgaGVpZ2h0OiAwLjk1IH0sXG4gICAgXSxcbiAgICBsb3RCb3VuZHM6IHsgbWluWDogLTEwLjAsIG1heFg6IDExLjIsIG1pblo6IC0xNi4wLCBtYXhaOiAxNi41IH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2t3YWlfY2h1bmdfMicsXG4gICAgaW5kZXg6IDEyLFxuICAgIGxvY2F0aW9uSWQ6ICdrd2FpX2NodW5nJyxcbiAgICBsb2NhdGlvblpoOiAnXHU4NDc1XHU2RDhDXHU4Q0E4XHU5MDRCXHU1ODM0XHU5NzQ4XHU2MTFGXHU3MjY5XHU2RDQxXHU1MzQwJyxcbiAgICBsb2NhdGlvbkVuOiAnS3dhaSBDaHVuZy1JbnNwaXJlZCBGcmVpZ2h0IFlhcmQnLFxuICAgIHRpdGxlWmg6ICdcdTk2RUFcdTdDRDVcdTdCNTJcdTUwNEZcdTc5RkJcdTUzNzhcdThDQThcdTUzNDAnLFxuICAgIHRpdGxlRW46ICdPZmZzZXQgTG9hZGluZyBCYXkgUGFzdCBDb25lcycsXG4gICAgYnJpZWZaaDogJ1x1N0U1RVx1OTA0RVx1NTgzNFx1NTE2N1x1NUI4OVx1NTE2OFx1OTZFQVx1N0NENVx1N0I1Mlx1RkYwQ1x1NTE4RFx1NTAxMlx1OEVDQVx1NjIxNlx1NzZGNFx1NTE2NVx1NUMwRFx1NkU5Nlx1NTA0Rlx1NzlGQlx1OENBOFx1NkFDM1x1NkNDQVx1NEY0RFx1RkYwQ1x1ODAwM1x1OUE1N1x1OTU3N1x1OEVGOFx1OERERFx1N0NCRVx1NkU5Nlx1NjM4Q1x1NjNBN1x1MzAwMicsXG4gICAgYnJpZWZFbjogJ1dlYXZlIHBhc3Qgc2FmZXR5IGNvbmVzIGFuZCBhbGlnbiB0aGUgaGVhdnkgdHJ1Y2sgY2xlYW5seSBpbnNpZGUgdGhlIG9mZnNldCBmcmVpZ2h0IGJheS4nLFxuICAgIG1hbm9ldXZyZTogJ2RvY2snLFxuICAgIGRlZmF1bHRWZWhpY2xlOiAndHJ1Y2snLFxuICAgIGFsbG93ZWRWZWhpY2xlczogWyd0cnVjaycsICdidXMnLCAnbWluaWJ1cyddLFxuICAgIGNsZWFyYW5jZUhlaWdodDogOS45LFxuICAgIGxpZ2h0aW5nOiAnZnJlaWdodCcsXG4gICAgc2xvcGVHcmFkZTogMCxcbiAgICBzcGF3bjogeyB4OiAtNC44LCB6OiAxMS41LCB5YXc6IDAgfSxcbiAgICBiYXk6IHtcbiAgICAgIHg6IDMuOCxcbiAgICAgIHo6IC02LjIsXG4gICAgICB5YXc6IDAsXG4gICAgICBhbnlEaXJlY3Rpb246IHRydWUsXG4gICAgICB3aWR0aDogMy4zNSxcbiAgICAgIGxlbmd0aDogMTAuMixcbiAgICAgIGxhYmVsWmg6ICdcdThDQThcdTU4MzQgMDcgXHU1MzQwJyxcbiAgICAgIGxhYmVsRW46ICdGUkVJR0hUIEJBWSAwNycsXG4gICAgfSxcbiAgICBvYnN0YWNsZXM6IFtcbiAgICAgIC8vIFNhZmV0eSBjb25lcyBmb3JtaW5nIGFuIG9mZnNldCBjaGljYW5lXG4gICAgICB7IGlkOiAna2NfZDJfYzEnLCBraW5kOiAnY29uZScsIHg6IC0xLjYsIHo6IDQuMiwgd2lkdGg6IDAuNTUsIGxlbmd0aDogMC41NSwgaGVpZ2h0OiAwLjc4LCB5YXc6IDAgfSxcbiAgICAgIHsgaWQ6ICdrY19kMl9jMicsIGtpbmQ6ICdjb25lJywgeDogLTEuNiwgejogMi4yLCB3aWR0aDogMC41NSwgbGVuZ3RoOiAwLjU1LCBoZWlnaHQ6IDAuNzgsIHlhdzogMCB9LFxuICAgICAgeyBpZDogJ2tjX2QyX2MzJywga2luZDogJ2NvbmUnLCB4OiAxLjEsIHo6IC0wLjYsIHdpZHRoOiAwLjU1LCBsZW5ndGg6IDAuNTUsIGhlaWdodDogMC43OCwgeWF3OiAwIH0sXG4gICAgICB7IGlkOiAna2NfZDJfYzQnLCBraW5kOiAnY29uZScsIHg6IDYuNCwgejogLTEuNSwgd2lkdGg6IDAuNTUsIGxlbmd0aDogMC41NSwgaGVpZ2h0OiAwLjc4LCB5YXc6IDAgfSxcbiAgICAgIC8vIEZsYW5raW5nIGNvbnRhaW5lcnNcbiAgICAgIHsgaWQ6ICdrY19kMl9jb250MScsIGtpbmQ6ICdjb250YWluZXInLCB4OiA3LjQsIHo6IC02LjQsIHdpZHRoOiAyLjUsIGxlbmd0aDogMTAuNSwgaGVpZ2h0OiAyLjYsIHlhdzogMCwgY29sb3I6IDB4YjA0ODMyIH0sXG4gICAgICB7IGlkOiAna2NfZDJfY29udDInLCBraW5kOiAnY29udGFpbmVyJywgeDogLTEwLjUsIHo6IC01LjAsIHdpZHRoOiAyLjUsIGxlbmd0aDogMTIuMCwgaGVpZ2h0OiAyLjYsIHlhdzogMCwgY29sb3I6IDB4MmE2MjdhIH0sXG4gICAgICB7IGlkOiAna2NfZDJfY29udDMnLCBraW5kOiAnY29udGFpbmVyJywgeDogMy44LCB6OiAtMTMuMiwgd2lkdGg6IDEwLjAsIGxlbmd0aDogMi41LCBoZWlnaHQ6IDIuNiwgeWF3OiAwLCBjb2xvcjogMHgzYjZlNGMgfSxcbiAgICBdLFxuICAgIHNpZ25zOiBbXG4gICAgICB7IHg6IDMuOCwgeTogMy4yLCB6OiAtMTEuOCwgeWF3OiAwLCB0ZXh0Wmg6ICcwN1x1ODY1Rlx1NTA0Rlx1NzlGQlx1NTM3OFx1OENBOFx1NTM0MCBcdTAwQjcgXHU2Q0U4XHU2MTBGXHU5NkVBXHU3Q0Q1XHU3QjUyJywgdGV4dEVuOiAnT0ZGU0VUIEJBWSAwNyBcdTAwQjcgV0FUQ0ggQ09ORVMnLCBiZzogJyNmMmMxMzgnLCBmZzogJyMxNjFhMWUnLCB3aWR0aDogNC44LCBoZWlnaHQ6IDAuOTUgfSxcbiAgICBdLFxuICAgIGxvdEJvdW5kczogeyBtaW5YOiAtOS41LCBtYXhYOiAxMC41LCBtaW5aOiAtMTUuNSwgbWF4WjogMTcuNSB9LFxuICB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldENoYWxsZW5nZUJ5SWQoaWQ6IHN0cmluZyk6IENoYWxsZW5nZVNwZWMge1xuICByZXR1cm4gQ0hBTExFTkdFUy5maW5kKChjKSA9PiBjLmlkID09PSBpZCkgPz8gQ0hBTExFTkdFU1swXTtcbn1cbiIsICJpbXBvcnQgeyBMYW5nIH0gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IERJQ1Q6IFJlY29yZDxzdHJpbmcsIHsgemg6IHN0cmluZzsgZW46IHN0cmluZyB9PiA9IHtcbiAgdGl0bGU6IHsgemg6ICdcdTk5OTlcdTZFMkZcdTZDQ0FcdThFQ0FcdThBOEMnLCBlbjogJ0hvbmcgS29uZyBQYXJraW5nIERpYXJ5JyB9LFxuICBzdWJ0aXRsZTogeyB6aDogJ1x1NTNGM1x1OEVEQVx1NUJFNlx1NjY2Rlx1NEUwOVx1OTNFMVx1NkNDQVx1OEVDQVx1N0RGNFx1N0ZEMicsIGVuOiAnUkhEIDMtTWlycm9yIFByZWNpc2lvbiBQYXJraW5nJyB9LFxuICBzdGFydDogeyB6aDogJ1x1OTU4Qlx1NTlDQlx1NkNDQVx1OEVDQScsIGVuOiAnU3RhcnQgRHJpdmluZycgfSxcbiAgc3RhZ2VzOiB7IHpoOiAnXHU1ODM0XHU1NzMwXHU4MjA3XHU4RUNBXHU4RjFCJywgZW46ICdTdGFnZXMgJiBGbGVldCcgfSxcbiAgYXV0bzogeyB6aDogJ1x1ODFFQVx1NTJENVx1NkNFMicsIGVuOiAnQXV0bycgfSxcbiAgbWFudWFsOiB7IHpoOiAnXHU2OENEXHU2Q0UyJywgZW46ICdNYW51YWwnIH0sXG4gIGZvcmdpdmluZzogeyB6aDogJ1x1NjhDRFx1NkNFMlx1N0RGNFx1N0ZEMlx1OEYxNFx1NTJBOScsIGVuOiAnRm9yZ2l2aW5nIENsdXRjaCcgfSxcbiAgY29ja3BpdDogeyB6aDogJ1x1OEVDQVx1NUVDMlx1ODk5Nlx1ODlEMicsIGVuOiAnQ29ja3BpdCcgfSxcbiAgY2hhc2U6IHsgemg6ICdcdThFQ0FcdTU5MTZcdTg5OTZcdTg5RDInLCBlbjogJ0NoYXNlJyB9LFxuICByZXRyeTogeyB6aDogJ1x1OTFDRFx1OEE2NicsIGVuOiAnUmV0cnknIH0sXG4gIG11dGU6IHsgemg6ICdcdTk3NUNcdTk3RjMnLCBlbjogJ011dGUnIH0sXG4gIHNvdW5kOiB7IHpoOiAnXHU5N0YzXHU2NTQ4JywgZW46ICdTb3VuZCcgfSxcbiAgaGVscDogeyB6aDogJ1x1NjMwOVx1OTM3NScsIGVuOiAnS2V5cycgfSxcbiAgbGVmdE1pcnJvcjogeyB6aDogJ1x1NURFNlx1NTA3NFx1OTNFMScsIGVuOiAnTGVmdCBNaXJyb3InIH0sXG4gIHJpZ2h0TWlycm9yOiB7IHpoOiAnXHU1M0YzXHU1MDc0XHU5M0UxJywgZW46ICdSaWdodCBNaXJyb3InIH0sXG4gIGNlbnRlck1pcnJvcjogeyB6aDogJ1x1NTAxMlx1NUY4Q1x1OTNFMScsIGVuOiAnUmVhcnZpZXcnIH0sXG4gIHJlYXJDYW06IHsgemg6ICdcdTUwMTJcdThFQ0FcdTkzRTFcdTk4MkQnLCBlbjogJ1JFQVIgQ0FNJyB9LFxuICBjb250YWN0czogeyB6aDogJ1x1NzhCMFx1NjRFNicsIGVuOiAnSGl0cycgfSxcbiAgYmF5U3RhdHVzOiB7IHpoOiAnXHU4RUNBXHU0RjREJywgZW46ICdCYXknIH0sXG4gIHNwZWVkOiB7IHpoOiAnXHU2NjQyXHU5MDFGJywgZW46ICdrbS9oJyB9LFxuICBycG06IHsgemg6ICdcdThGNDlcdTkwMUYnLCBlbjogJ1JQTScgfSxcbiAgY2x1dGNoOiB7IHpoOiAnXHU2OTc1XHU1MjlCXHU1QjUwJywgZW46ICdDbHV0Y2gnIH0sXG4gIGJyYWtlOiB7IHpoOiAnXHU3MTVFXHU4RUNBJywgZW46ICdCcmFrZScgfSxcbiAgdGhyb3R0bGU6IHsgemg6ICdcdTZDQjlcdTk1ODAnLCBlbjogJ0dhcycgfSxcbiAgaGFuZGJyYWtlOiB7IHpoOiAnXHU2MjRCXHU2M0EzJywgZW46ICdQLUJyYWtlJyB9LFxuICBpZ25pdGlvbjogeyB6aDogJ1x1NjRCQlx1OEVDQScsIGVuOiAnU3RhcnQnIH0sXG4gIHN0YWxsZWRNc2c6IHsgemg6ICdcdTZCN0JcdTcwNkJcdUZGMDFcdTYzMDlcdTMwMENcdTY0QkJcdThFQ0FcdTMwMERcdTYyMTYgSSBcdTkzNzVcdTkxQ0RcdTU1NUZcdTVGMTVcdTY0Q0UnLCBlbjogJ1N0YWxsZWQhIFRhcCBTdGFydCBvciBwcmVzcyBJJyB9LFxuICBuZWVkQ2x1dGNoTXNnOiB7IHpoOiAnXHU4RjQ5XHU2Q0UyXHU1MjREXHU4QUNCXHU1MTQ4XHU4RTI5XHU2OTc1XHU1MjlCXHU1QjUwIChTaGlmdCknLCBlbjogJ1ByZXNzIENsdXRjaCAoU2hpZnQpIGJlZm9yZSBzaGlmdGluZycgfSxcbiAgcmV2TG9ja291dE1zZzogeyB6aDogJ1x1ODg0Q1x1OTlEQlx1NEUyRFx1OTM5Nlx1NUI5QVx1NTAxMlx1NkNFMlx1RkYwQ1x1OEFDQlx1NTE0OFx1NTA1Q1x1OEVDQScsIGVuOiAnUmV2ZXJzZSBsb2Nrb3V0IFx1MjAxNCBzdG9wIGJlZm9yZSBSJyB9LFxuICBuZWVkQnJha2VTaGlmdE1zZzogeyB6aDogJ1x1OEFDQlx1NkUxQlx1OTAxRlx1NEUyNlx1OEYxNVx1OEUyOVx1NzE1RVx1OEVDQVx1OEY0OVx1NkNFMicsIGVuOiAnU2xvdyBkb3duICYgcHJlc3MgQnJha2UgdG8gc2hpZnQnIH0sXG4gIGNvbnRhY3RNc2c6IHsgemg6ICdcdTZDRThcdTYxMEZcdTc4QjBcdTY0RTZcdUZGMDEnLCBlbjogJ0J1bXAhIFdhdGNoIGNsZWFyYW5jZScgfSxcbiAgcGFya0FsbW9zdE1zZzogeyB6aDogJ1x1NTZEQlx1OEYyQVx1NTE2NVx1NEY0RFx1RkYwMVx1NTA1Q1x1OEVDQVx1NEUyNlx1NjJDOVx1NjI0Qlx1NjNBM1x1RkYwRlx1NTE2NVBcdTZDRTJcdTVCOENcdTYyMTAnLCBlbjogJ0luIGJheSEgU3RvcCAmIHB1bGwgUC1CcmFrZSBvciBQJyB9LFxuICBwYXJrU3VjY2Vzc1RpdGxlOiB7IHpoOiAnXHU2Q0NBXHU4RUNBXHU1QjhDXHU2MjEwXHVGRjAxJywgZW46ICdQYXJrZWQgQ2xlYW5seSEnIH0sXG4gIG1lZGFsR29sZDogeyB6aDogJ1x1OTFEMVx1NzI0QycsIGVuOiAnR09MRCcgfSxcbiAgbWVkYWxTaWx2ZXI6IHsgemg6ICdcdTkyODBcdTcyNEMnLCBlbjogJ1NJTFZFUicgfSxcbiAgbWVkYWxCcm9uemU6IHsgemg6ICdcdTkyODVcdTcyNEMnLCBlbjogJ0JST05aRScgfSxcbiAgYWNjdXJhY3k6IHsgemg6ICdcdTZFOTZcdTc4QkFcdTVFQTYnLCBlbjogJ0FjY3VyYWN5JyB9LFxuICBuZXh0U3RhZ2U6IHsgemg6ICdcdTRFMEJcdTRFMDBcdTk1REMnLCBlbjogJ05leHQgU3RhZ2UnIH0sXG4gIHJlcGxheTogeyB6aDogJ1x1NTE4RFx1OEE2Nlx1NEUwMFx1NkIyMScsIGVuOiAnUmVwbGF5JyB9LFxuICBjbG9zZTogeyB6aDogJ1x1OTVEQ1x1OTU4OScsIGVuOiAnQ2xvc2UnIH0sXG4gIHNlbGVjdFN0YWdlOiB7IHpoOiAnXHU5MDc4XHU2NEM3XHU1ODM0XHU1NzMwXHU4MjA3XHU5NURDXHU1MzYxXHVGRjA4MTJcdTk1RENcdUZGMDknLCBlbjogJ1NlbGVjdCBMb2NhdGlvbiAmIENoYWxsZW5nZSAoMTIpJyB9LFxuICBzZWxlY3RWZWhpY2xlOiB7IHpoOiAnXHU5MDc4XHU2NEM3XHU1RUE3XHU5OUQ1XHVGRjA4NVx1NkIzRVx1OEVDQVx1NTc4Qlx1RkYwOScsIGVuOiAnU2VsZWN0IFZlaGljbGUgKDUgTW9kZWxzKScgfSxcbiAgbG93Q2xlYXJhbmNlOiB7IHpoOiAnXHU5NjUwXHU5QUQ4XHU0RTBEXHU1MTY1JywgZW46ICdMb3cgQ2xlYXJhbmNlJyB9LFxuICBpbnNwaXJlZE5vdGU6IHtcbiAgICB6aDogJ1x1NTM5Rlx1NTI3NVx1OTk5OVx1NkUyRlx1OThBOFx1OEM4Q1x1OTc0OFx1NjExRlx1NTgzNFx1NjY2RiBcdTAwQjcgXHU3MTIxXHU3NzFGXHU1QkU2XHU4RUNBXHU3MjRDXHU1M0NBXHU1NEMxXHU3MjRDJyxcbiAgICBlbjogJ09yaWdpbmFsIEhLLWluc3BpcmVkIHNjZW5lcyBcdTAwQjcgRmljdGlvbmFsIHNpZ25zICYgcGxhdGVzJyxcbiAgfSxcbiAga2V5c1Nob3J0OiB7XG4gICAgemg6ICdBL0QgXHU4RURBXHU3NkU0IFx1MDBCNyBXL1MgXHU2Q0I5XHU5NTgwXHU3MTVFXHU4RUNBIFx1MDBCNyBTaGlmdCBcdTY5NzVcdTUyOUJcdTVCNTAgXHUwMEI3IDEtNS9SL04gXHU2Q0UyXHU2QkI1IFx1MDBCNyBTcGFjZSBcdTYyNEJcdTYzQTMnLFxuICAgIGVuOiAnQS9EIFN0ZWVyIFx1MDBCNyBXL1MgR2FzL0JyYWtlIFx1MDBCNyBTaGlmdCBDbHV0Y2ggXHUwMEI3IDEtNS9SL04gR2VhcnMgXHUwMEI3IFNwYWNlIFAtQnJha2UnLFxuICB9LFxuICBrZXlzRGV0YWlsVGl0bGU6IHsgemg6ICdcdTk5RDVcdTk5REJcdTY0Q0RcdTRGNUNcdTYzMDdcdTUzNTcnLCBlbjogJ0RyaXZpbmcgQ29udHJvbHMgR3VpZGUnIH0sXG4gIGtleXNEZXRhaWxCb2R5OiB7XG4gICAgemg6ICdcdTMwMTBcdTkzNzVcdTc2RTRcdTMwMTFBL0QgXHU2MjE2IFx1MjE5MC9cdTIxOTIgXHU4RjQ5XHU1NDExXHVGRjA4XHU1MDVDXHU4RUNBXHU0RTBEXHU1M0VGXHU1MzlGXHU1NzMwXHU3N0FDXHU4RjQ5XHVGRjA5XHVGRjVDVy9cdTIxOTEgXHU2Q0I5XHU5NTgwXHVGRjVDUy9cdTIxOTMgXHU3MTVFXHU4RUNBXHVGRjVDU3BhY2UgXHU2MjRCXHU2M0EzXHVGRjVDQyBcdTUyMDdcdTYzREJcdThFQ0FcdTVFQzIvXHU4RUNBXHU1OTE2XHU4OTk2XHU4OUQyXHVGRjVDUiBcdTkxQ0RcdThBNjZcdUZGNUNJIFx1NkI3Qlx1NzA2Qlx1NjRCQlx1OEVDQVx1MzAwMlxcblx1MzAxMFx1ODFFQVx1NTJENVx1NkNFMlx1MzAxMVx1NjMwOSBRL0UgXHU2MjE2XHU5RURFXHU5MDc4IFAvUi9OL0RcdUZGMUJcdTY1M0VcdTk1OEJcdTcxNUVcdThFQ0FcdTY3MDNcdTgxRUFcdTcxMzZcdTZFOUNcdTUyNEQvXHU2RTlDXHU1RjhDXHUzMDAyXFxuXHUzMDEwXHU2OENEXHU2Q0UyXHUzMDExXHU2MzA5XHU0RjRGIFNoaWZ0IFx1OEUyOVx1NEY0RVx1Njk3NVx1NTI5Qlx1NUI1MFx1NTE4RFx1NjMwOSAxXHUyMDEzNVx1MzAwMU5cdTMwMDEwL1goXHU1MDEyXHU2Q0UyIFIpIFx1OEY0OVx1NkNFMlx1RkYwQ1x1NjE2Mlx1NjUzRVx1Njk3NVx1NTI5Qlx1NUI1MFx1OTE0RFx1NTQwOFx1NkNCOVx1OTU4MFx1OEQ3N1x1NkI2NVx1RkYxQlx1ODg0Q1x1OEVDQVx1NEUyRFx1OTM5Nlx1NUI5QSBSIFx1NkNFMlx1MzAwMlxcblx1MzAxMFx1NEUwOVx1OTc2Mlx1NUJFNlx1NjY0Mlx1NTAxMlx1NUY4Q1x1OTNFMVx1MzAxMVx1OUVERVx1NjRDQVx1NEVGQlx1NEY1NVx1NEUwMFx1OTc2Mlx1OTNFMVx1NTNFRlx1NjZBQlx1NjY0Mlx1NjUzRVx1NTkyN1x1ODlDMFx1NUJERlx1OTA4QVx1NEY0RFx1MzAwMicsXG4gICAgZW46ICdbS2V5Ym9hcmRdIEEvRCBvciBBcnJvd3M6IFN0ZWVyIChubyBzdGF0aW9uYXJ5IHRlbGVwb3J0KSB8IFcvVXA6IFRocm90dGxlIHwgUy9Eb3duOiBCcmFrZSB8IFNwYWNlOiBIYW5kYnJha2UgfCBDOiBDb2NrcGl0L0NoYXNlIENhbSB8IFI6IFJldHJ5IHwgSTogUmVzdGFydCBzdGFsbGVkIGVuZ2luZS5cXG5bQXV0b10gUS9FIG9yIHRhcCBQL1IvTi9EOyByZWFsaXN0aWMgY3JlZXAgaW4gRCAmIFIuXFxuW01hbnVhbF0gSG9sZCBTaGlmdCAoQ2x1dGNoKSB0aGVuIHByZXNzIDFcdTIwMTM1LCBOLCBvciAwL1ggKFJldmVyc2UpOyByZWxlYXNlIGNsdXRjaCBwcm9ncmVzc2l2ZWx5IHdpdGggdGhyb3R0bGUuIFJldmVyc2UgbG9ja2VkIHdoaWxlIG1vdmluZy5cXG5bTGl2ZSBNaXJyb3JzXSBUYXAgYW55IG9mIHRoZSAzIGxpdmUgbWlycm9ycyB0byBlbmxhcmdlIHRlbXBvcmFyaWx5LicsXG4gIH0sXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gdChrZXk6IHN0cmluZywgbGFuZzogTGFuZyk6IHN0cmluZyB7XG4gIGNvbnN0IGVudHJ5ID0gRElDVFtrZXldO1xuICBpZiAoIWVudHJ5KSByZXR1cm4ga2V5O1xuICByZXR1cm4gbGFuZyA9PT0gJ3poJyA/IGVudHJ5LnpoIDogZW50cnkuZW47XG59XG4iLCAiaW1wb3J0IHsgR2VhciwgSW5wdXRTdGF0ZSwgVHJhbnNtaXNzaW9uTW9kZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIElucHV0QWN0aW9ucyB7XG4gIG9uU2hpZnRHZWFyOiAoZ2VhcjogR2VhcikgPT4gdm9pZDtcbiAgb25BdXRvU2hpZnRTdGVwOiAoZGlyOiAxIHwgLTEpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlSGFuZGJyYWtlOiAoKSA9PiB2b2lkO1xuICBvblJlc3RhcnRJZ25pdGlvbjogKCkgPT4gdm9pZDtcbiAgb25Ub2dnbGVDYW1lcmE6ICgpID0+IHZvaWQ7XG4gIG9uUmV0cnk6ICgpID0+IHZvaWQ7XG4gIG9uRmlyc3RHZXN0dXJlOiAoKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgSW5wdXRNYW5hZ2VyIHtcbiAgcHJpdmF0ZSBrZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIHB1YmxpYyB0b3VjaFN0YXRlOiBJbnB1dFN0YXRlID0ge1xuICAgIHN0ZWVySW5wdXQ6IDAsXG4gICAgd2hlZWxUYXJnZXQ6IG51bGwsXG4gICAgdGhyb3R0bGU6IDAsXG4gICAgYnJha2U6IDAsXG4gICAgY2x1dGNoOiAwLFxuICB9O1xuICBwdWJsaWMgc2NyaXB0T3ZlcnJpZGU6IFBhcnRpYWw8SW5wdXRTdGF0ZT4gfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBhY3Rpb25zOiBJbnB1dEFjdGlvbnM7XG4gIHByaXZhdGUgZ2V0VHJhbnNtaXNzaW9uOiAoKSA9PiBUcmFuc21pc3Npb25Nb2RlO1xuICBwcml2YXRlIGlzUGxheWluZzogKCkgPT4gYm9vbGVhbjtcbiAgcHJpdmF0ZSBwcmV2R2FtZXBhZEJ1dHRvbnM6IGJvb2xlYW5bXSA9IFtdO1xuXG4gIGNvbnN0cnVjdG9yKFxuICAgIGFjdGlvbnM6IElucHV0QWN0aW9ucyxcbiAgICBnZXRUcmFuc21pc3Npb246ICgpID0+IFRyYW5zbWlzc2lvbk1vZGUsXG4gICAgaXNQbGF5aW5nOiAoKSA9PiBib29sZWFuXG4gICkge1xuICAgIHRoaXMuYWN0aW9ucyA9IGFjdGlvbnM7XG4gICAgdGhpcy5nZXRUcmFuc21pc3Npb24gPSBnZXRUcmFuc21pc3Npb247XG4gICAgdGhpcy5pc1BsYXlpbmcgPSBpc1BsYXlpbmc7XG5cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIHRoaXMuaGFuZGxlS2V5RG93bik7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleXVwJywgdGhpcy5oYW5kbGVLZXlVcCk7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2JsdXInLCB0aGlzLmhhbmRsZUJsdXIpO1xuICB9XG5cbiAgcHVibGljIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCB0aGlzLmhhbmRsZUtleURvd24pO1xuICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdrZXl1cCcsIHRoaXMuaGFuZGxlS2V5VXApO1xuICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdibHVyJywgdGhpcy5oYW5kbGVCbHVyKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlQmx1ciA9ICgpOiB2b2lkID0+IHtcbiAgICB0aGlzLmtleXMuY2xlYXIoKTtcbiAgfTtcblxuICBwcml2YXRlIGhhbmRsZUtleURvd24gPSAoZTogS2V5Ym9hcmRFdmVudCk6IHZvaWQgPT4ge1xuICAgIHRoaXMuYWN0aW9ucy5vbkZpcnN0R2VzdHVyZSgpO1xuICAgIGNvbnN0IGNvZGUgPSBlLmNvZGU7XG4gICAgdGhpcy5rZXlzLmFkZChjb2RlKTtcblxuICAgIGlmICghdGhpcy5pc1BsYXlpbmcoKSkgcmV0dXJuO1xuXG4gICAgaWYgKGNvZGUgPT09ICdTcGFjZScpIHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIGlmICghZS5yZXBlYXQpIHRoaXMuYWN0aW9ucy5vblRvZ2dsZUhhbmRicmFrZSgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoZS5yZXBlYXQpIHJldHVybjtcblxuICAgIGNvbnN0IHRyYW5zID0gdGhpcy5nZXRUcmFuc21pc3Npb24oKTtcbiAgICBpZiAoY29kZSA9PT0gJ0tleUMnKSB7XG4gICAgICB0aGlzLmFjdGlvbnMub25Ub2dnbGVDYW1lcmEoKTtcbiAgICB9IGVsc2UgaWYgKGNvZGUgPT09ICdLZXlJJyB8fCBjb2RlID09PSAnRW50ZXInKSB7XG4gICAgICB0aGlzLmFjdGlvbnMub25SZXN0YXJ0SWduaXRpb24oKTtcbiAgICB9IGVsc2UgaWYgKGNvZGUgPT09ICdLZXlSJyAmJiAhZS5zaGlmdEtleSAmJiB0cmFucyA9PT0gJ2F1dG8nKSB7XG4gICAgICAvLyBJbiBhdXRvIG1vZGUsICdSJyBjYW4gc2hpZnQgdG8gUmV2ZXJzZSBpZiBTaGlmdCBub3QgaGVsZDsgcmV0cnkgaXMgQmFja3NwYWNlL0Y1IG9yIFVJIGJ1dHRvblxuICAgICAgLy8gV2FpdDogdXNlciBtaWdodCBwcmVzcyBSIHRvIHNoaWZ0IHRvIFIgaW4gTWFudWFsIHRvbyEgTGV0J3MgbWFrZSBLZXlSIHNoaWZ0IHRvICdSJywgYW5kIEJhY2tzcGFjZS9LZXlUIHJldHJ5IVxuICAgICAgdGhpcy5hY3Rpb25zLm9uU2hpZnRHZWFyKCdSJyk7XG4gICAgfSBlbHNlIGlmIChjb2RlID09PSAnS2V5UicgJiYgdHJhbnMgPT09ICdtYW51YWwnKSB7XG4gICAgICB0aGlzLmFjdGlvbnMub25TaGlmdEdlYXIoJ1InKTtcbiAgICB9IGVsc2UgaWYgKGNvZGUgPT09ICdCYWNrc3BhY2UnKSB7XG4gICAgICB0aGlzLmFjdGlvbnMub25SZXRyeSgpO1xuICAgIH0gZWxzZSBpZiAodHJhbnMgPT09ICdhdXRvJykge1xuICAgICAgaWYgKGNvZGUgPT09ICdLZXlRJykgdGhpcy5hY3Rpb25zLm9uQXV0b1NoaWZ0U3RlcCgtMSk7XG4gICAgICBlbHNlIGlmIChjb2RlID09PSAnS2V5RScpIHRoaXMuYWN0aW9ucy5vbkF1dG9TaGlmdFN0ZXAoMSk7XG4gICAgICBlbHNlIGlmIChjb2RlID09PSAnS2V5UCcpIHRoaXMuYWN0aW9ucy5vblNoaWZ0R2VhcignUCcpO1xuICAgICAgZWxzZSBpZiAoY29kZSA9PT0gJ0tleU4nKSB0aGlzLmFjdGlvbnMub25TaGlmdEdlYXIoJ04nKTtcbiAgICAgIGVsc2UgaWYgKGNvZGUgPT09ICdEaWdpdDEnIHx8IGNvZGUgPT09ICdEaWdpdDInKSB0aGlzLmFjdGlvbnMub25TaGlmdEdlYXIoJ0QnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gTWFudWFsIEgtcGF0dGVybiBrZXlzXG4gICAgICBpZiAoY29kZSA9PT0gJ0RpZ2l0MScpIHRoaXMuYWN0aW9ucy5vblNoaWZ0R2VhcignMScpO1xuICAgICAgZWxzZSBpZiAoY29kZSA9PT0gJ0RpZ2l0MicpIHRoaXMuYWN0aW9ucy5vblNoaWZ0R2VhcignMicpO1xuICAgICAgZWxzZSBpZiAoY29kZSA9PT0gJ0RpZ2l0MycpIHRoaXMuYWN0aW9ucy5vblNoaWZ0R2VhcignMycpO1xuICAgICAgZWxzZSBpZiAoY29kZSA9PT0gJ0RpZ2l0NCcpIHRoaXMuYWN0aW9ucy5vblNoaWZ0R2VhcignNCcpO1xuICAgICAgZWxzZSBpZiAoY29kZSA9PT0gJ0RpZ2l0NScpIHRoaXMuYWN0aW9ucy5vblNoaWZ0R2VhcignNScpO1xuICAgICAgZWxzZSBpZiAoY29kZSA9PT0gJ0tleU4nKSB0aGlzLmFjdGlvbnMub25TaGlmdEdlYXIoJ04nKTtcbiAgICAgIGVsc2UgaWYgKGNvZGUgPT09ICdEaWdpdDAnIHx8IGNvZGUgPT09ICdLZXlYJykgdGhpcy5hY3Rpb25zLm9uU2hpZnRHZWFyKCdSJyk7XG4gICAgfVxuICB9O1xuXG4gIHByaXZhdGUgaGFuZGxlS2V5VXAgPSAoZTogS2V5Ym9hcmRFdmVudCk6IHZvaWQgPT4ge1xuICAgIHRoaXMua2V5cy5kZWxldGUoZS5jb2RlKTtcbiAgfTtcblxuICBwdWJsaWMgcG9sbCgpOiBJbnB1dFN0YXRlIHtcbiAgICAvLyAxLiBLZXlib2FyZCBpbnB1dHNcbiAgICBsZXQga2JTdGVlciA9IDA7XG4gICAgaWYgKHRoaXMua2V5cy5oYXMoJ0tleUEnKSB8fCB0aGlzLmtleXMuaGFzKCdBcnJvd0xlZnQnKSkga2JTdGVlciArPSAxO1xuICAgIGlmICh0aGlzLmtleXMuaGFzKCdLZXlEJykgfHwgdGhpcy5rZXlzLmhhcygnQXJyb3dSaWdodCcpKSBrYlN0ZWVyIC09IDE7XG5cbiAgICBjb25zdCBrYlRocm90dGxlID0gdGhpcy5rZXlzLmhhcygnS2V5VycpIHx8IHRoaXMua2V5cy5oYXMoJ0Fycm93VXAnKSA/IDEgOiAwO1xuICAgIGNvbnN0IGtiQnJha2UgPSB0aGlzLmtleXMuaGFzKCdLZXlTJykgfHwgdGhpcy5rZXlzLmhhcygnQXJyb3dEb3duJykgPyAxIDogMDtcbiAgICBjb25zdCBrYkNsdXRjaCA9IHRoaXMua2V5cy5oYXMoJ1NoaWZ0TGVmdCcpIHx8IHRoaXMua2V5cy5oYXMoJ1NoaWZ0UmlnaHQnKSA/IDEgOiAwO1xuXG4gICAgLy8gMi4gSGFyZHdhcmUgR2FtZXBhZCBzdXBwb3J0IChuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMpXG4gICAgbGV0IGdwU3RlZXIgPSAwO1xuICAgIGxldCBncFRocm90dGxlID0gMDtcbiAgICBsZXQgZ3BCcmFrZSA9IDA7XG4gICAgbGV0IGdwQ2x1dGNoID0gMDtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcGFkcyA9IG5hdmlnYXRvci5nZXRHYW1lcGFkcyA/IG5hdmlnYXRvci5nZXRHYW1lcGFkcygpIDogW107XG4gICAgICBjb25zdCBwYWQgPSBwYWRzPy5bMF07XG4gICAgICBpZiAocGFkICYmIHRoaXMuaXNQbGF5aW5nKCkpIHtcbiAgICAgICAgY29uc3QgYXgwID0gcGFkLmF4ZXNbMF0gPz8gMDtcbiAgICAgICAgaWYgKE1hdGguYWJzKGF4MCkgPiAwLjEyKSBncFN0ZWVyID0gLWF4MDsgLy8gK2xlZnQsIC1yaWdodFxuICAgICAgICBncFRocm90dGxlID0gcGFkLmJ1dHRvbnNbN10/LnZhbHVlID8/IDA7IC8vIFJUXG4gICAgICAgIGdwQnJha2UgPSBwYWQuYnV0dG9uc1s2XT8udmFsdWUgPz8gMDsgLy8gTFRcbiAgICAgICAgZ3BDbHV0Y2ggPSBwYWQuYnV0dG9uc1s0XT8ucHJlc3NlZCA/IDEgOiAwOyAvLyBMQlxuXG4gICAgICAgIGNvbnN0IGJ0bkVkZ2UgPSAoaWR4OiBudW1iZXIpID0+IHtcbiAgICAgICAgICBjb25zdCBjdXIgPSBCb29sZWFuKHBhZC5idXR0b25zW2lkeF0/LnByZXNzZWQpO1xuICAgICAgICAgIGNvbnN0IHByZXYgPSBCb29sZWFuKHRoaXMucHJldkdhbWVwYWRCdXR0b25zW2lkeF0pO1xuICAgICAgICAgIHRoaXMucHJldkdhbWVwYWRCdXR0b25zW2lkeF0gPSBjdXI7XG4gICAgICAgICAgcmV0dXJuIGN1ciAmJiAhcHJldjtcbiAgICAgICAgfTtcbiAgICAgICAgaWYgKGJ0bkVkZ2UoMCkpIHRoaXMuYWN0aW9ucy5vblRvZ2dsZUhhbmRicmFrZSgpOyAvLyBBXG4gICAgICAgIGlmIChidG5FZGdlKDMpKSB0aGlzLmFjdGlvbnMub25Ub2dnbGVDYW1lcmEoKTsgLy8gWVxuICAgICAgICBpZiAoYnRuRWRnZSgxKSkgdGhpcy5hY3Rpb25zLm9uUmVzdGFydElnbml0aW9uKCk7IC8vIEJcbiAgICAgICAgaWYgKGJ0bkVkZ2UoNSkgJiYgdGhpcy5nZXRUcmFuc21pc3Npb24oKSA9PT0gJ2F1dG8nKSB0aGlzLmFjdGlvbnMub25BdXRvU2hpZnRTdGVwKDEpOyAvLyBSQlxuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGdhbWVwYWQgQVBJIGVycm9yc1xuICAgIH1cblxuICAgIC8vIDMuIE1lcmdlIEtleWJvYXJkICsgVG91Y2ggKyBHYW1lcGFkIChzdXBwb3J0cyBzaW11bHRhbmVvdXMgaGVsZCBzdGVlcmluZyArIHBlZGFscyEpXG4gICAgY29uc3Qgc3RlZXJJbnB1dCA9IE1hdGgubWF4KC0xLCBNYXRoLm1pbigxLCBrYlN0ZWVyICsgdGhpcy50b3VjaFN0YXRlLnN0ZWVySW5wdXQgKyBncFN0ZWVyKSk7XG4gICAgY29uc3QgdGhyb3R0bGUgPSBNYXRoLm1heChrYlRocm90dGxlLCB0aGlzLnRvdWNoU3RhdGUudGhyb3R0bGUsIGdwVGhyb3R0bGUpO1xuICAgIGNvbnN0IGJyYWtlID0gTWF0aC5tYXgoa2JCcmFrZSwgdGhpcy50b3VjaFN0YXRlLmJyYWtlLCBncEJyYWtlKTtcbiAgICBjb25zdCBjbHV0Y2ggPSBNYXRoLm1heChrYkNsdXRjaCwgdGhpcy50b3VjaFN0YXRlLmNsdXRjaCwgZ3BDbHV0Y2gpO1xuICAgIGNvbnN0IHdoZWVsVGFyZ2V0ID0gdGhpcy50b3VjaFN0YXRlLndoZWVsVGFyZ2V0O1xuXG4gICAgY29uc3QgbWVyZ2VkOiBJbnB1dFN0YXRlID0ge1xuICAgICAgc3RlZXJJbnB1dCxcbiAgICAgIHdoZWVsVGFyZ2V0LFxuICAgICAgdGhyb3R0bGUsXG4gICAgICBicmFrZSxcbiAgICAgIGNsdXRjaCxcbiAgICB9O1xuXG4gICAgaWYgKHRoaXMuc2NyaXB0T3ZlcnJpZGUpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHN0ZWVySW5wdXQ6IHRoaXMuc2NyaXB0T3ZlcnJpZGUuc3RlZXJJbnB1dCA/PyBtZXJnZWQuc3RlZXJJbnB1dCxcbiAgICAgICAgd2hlZWxUYXJnZXQ6IHRoaXMuc2NyaXB0T3ZlcnJpZGUud2hlZWxUYXJnZXQgIT09IHVuZGVmaW5lZCA/IHRoaXMuc2NyaXB0T3ZlcnJpZGUud2hlZWxUYXJnZXQgOiBtZXJnZWQud2hlZWxUYXJnZXQsXG4gICAgICAgIHRocm90dGxlOiB0aGlzLnNjcmlwdE92ZXJyaWRlLnRocm90dGxlID8/IG1lcmdlZC50aHJvdHRsZSxcbiAgICAgICAgYnJha2U6IHRoaXMuc2NyaXB0T3ZlcnJpZGUuYnJha2UgPz8gbWVyZ2VkLmJyYWtlLFxuICAgICAgICBjbHV0Y2g6IHRoaXMuc2NyaXB0T3ZlcnJpZGUuY2x1dGNoID8/IG1lcmdlZC5jbHV0Y2gsXG4gICAgICB9O1xuICAgIH1cblxuICAgIHJldHVybiBtZXJnZWQ7XG4gIH1cbn1cbiIsICJpbXBvcnQgKiBhcyBUSFJFRSBmcm9tICd0aHJlZSc7XG5pbXBvcnQgeyBNaXJyb3JTbG90LCBWZWhpY2xlU3BlYyB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIE1pcnJvclJlY3RQeCB7XG4gIHNsb3Q6IE1pcnJvclNsb3Q7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyOyAvLyBDU1MgdG9wIGluIHB4XG4gIHc6IG51bWJlcjtcbiAgaDogbnVtYmVyO1xufVxuXG5jb25zdCBNSVJST1JfVEVYX1cgPSAyNTY7XG5jb25zdCBNSVJST1JfVEVYX0ggPSAxNjA7XG5cbi8qKlxuICogUmVuZGVycyBUSFJFRSBzaW11bHRhbmVvdXMgbGl2ZSBQZXJzcGVjdGl2ZUNhbWVyYSBmZWVkcyB0byBib3VuZGVkIFdlYkdMUmVuZGVyVGFyZ2V0czpcbiAqICAtIExlZnQgZG9vciBtaXJyb3IgKGhvcml6b250YWxseSBtaXJyb3JlZCBsaWtlIHJlYWwgZ2xhc3MpXG4gKiAgLSBSaWdodCBkb29yIG1pcnJvciAoaG9yaXpvbnRhbGx5IG1pcnJvcmVkIGxpa2UgcmVhbCBnbGFzcylcbiAqICAtIENlbnRlciByZWFydmlldyBtaXJyb3IgKGhvcml6b250YWxseSBtaXJyb3JlZCkgT1IgbGVnYWwgd2lkZSBSZWFyIFZpc2liaWxpdHkgQ2FtZXJhIChidXMvdHJ1Y2spXG4gKlxuICogRGlzcGxheWVkIHZpYSBhIGxpZ2h0d2VpZ2h0IG9ydGhvZ3JhcGhpYyBXZWJHTCBvdmVybGF5IHBhc3MgZGlyZWN0bHkgb24gdGhlIG1haW4gY2FudmFzLlxuICovXG5leHBvcnQgY2xhc3MgTGl2ZU1pcnJvclN5c3RlbSB7XG4gIHB1YmxpYyBsZWZ0Q2FtOiBUSFJFRS5QZXJzcGVjdGl2ZUNhbWVyYTtcbiAgcHVibGljIGNlbnRlckNhbTogVEhSRUUuUGVyc3BlY3RpdmVDYW1lcmE7XG4gIHB1YmxpYyByaWdodENhbTogVEhSRUUuUGVyc3BlY3RpdmVDYW1lcmE7XG5cbiAgcHJpdmF0ZSBsZWZ0UlQ6IFRIUkVFLldlYkdMUmVuZGVyVGFyZ2V0O1xuICBwcml2YXRlIGNlbnRlclJUOiBUSFJFRS5XZWJHTFJlbmRlclRhcmdldDtcbiAgcHJpdmF0ZSByaWdodFJUOiBUSFJFRS5XZWJHTFJlbmRlclRhcmdldDtcblxuICBwcml2YXRlIG92ZXJsYXlTY2VuZTogVEhSRUUuU2NlbmU7XG4gIHByaXZhdGUgb3ZlcmxheUNhbTogVEhSRUUuT3J0aG9ncmFwaGljQ2FtZXJhO1xuICBwcml2YXRlIGxlZnRNZXNoOiBUSFJFRS5NZXNoO1xuICBwcml2YXRlIGNlbnRlck1lc2g6IFRIUkVFLk1lc2g7XG4gIHByaXZhdGUgcmlnaHRNZXNoOiBUSFJFRS5NZXNoO1xuXG4gIHByaXZhdGUgZ3VpZGVMaW5lc01lc2g6IFRIUkVFLk1lc2g7XG4gIHByaXZhdGUgaXNSZWFyQ2FtID0gZmFsc2U7XG4gIHByaXZhdGUgZW5sYXJnZWRTbG90OiBNaXJyb3JTbG90IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgZW5sYXJnZVRpbWVyID0gMDtcbiAgcHJpdmF0ZSB6b29tQW5pbTogUmVjb3JkPE1pcnJvclNsb3QsIG51bWJlcj4gPSB7IGxlZnQ6IDAsIGNlbnRlcjogMCwgcmlnaHQ6IDAgfTtcblxuICBwdWJsaWMgcmVjdHM6IFJlY29yZDxNaXJyb3JTbG90LCBNaXJyb3JSZWN0UHg+ID0ge1xuICAgIGxlZnQ6IHsgc2xvdDogJ2xlZnQnLCB4OiAxMCwgeTogNTAsIHc6IDE1MCwgaDogOTQgfSxcbiAgICBjZW50ZXI6IHsgc2xvdDogJ2NlbnRlcicsIHg6IDMwMCwgeTogMTIsIHc6IDIyMCwgaDogODYgfSxcbiAgICByaWdodDogeyBzbG90OiAncmlnaHQnLCB4OiA2MDAsIHk6IDUwLCB3OiAxNTAsIGg6IDk0IH0sXG4gIH07XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgY29uc3QgYXNwZWN0ID0gTUlSUk9SX1RFWF9XIC8gTUlSUk9SX1RFWF9IO1xuICAgIHRoaXMubGVmdENhbSA9IG5ldyBUSFJFRS5QZXJzcGVjdGl2ZUNhbWVyYSg0OCwgYXNwZWN0LCAwLjE1LCA5NSk7XG4gICAgdGhpcy5yaWdodENhbSA9IG5ldyBUSFJFRS5QZXJzcGVjdGl2ZUNhbWVyYSg0OCwgYXNwZWN0LCAwLjE1LCA5NSk7XG4gICAgdGhpcy5jZW50ZXJDYW0gPSBuZXcgVEhSRUUuUGVyc3BlY3RpdmVDYW1lcmEoNDYsIDIuMiwgMC4xNSwgOTUpO1xuXG4gICAgY29uc3QgcnRPcHRzOiBUSFJFRS5SZW5kZXJUYXJnZXRPcHRpb25zID0ge1xuICAgICAgbWluRmlsdGVyOiBUSFJFRS5MaW5lYXJGaWx0ZXIsXG4gICAgICBtYWdGaWx0ZXI6IFRIUkVFLkxpbmVhckZpbHRlcixcbiAgICAgIGZvcm1hdDogVEhSRUUuUkdCQUZvcm1hdCxcbiAgICAgIGRlcHRoQnVmZmVyOiB0cnVlLFxuICAgIH07XG4gICAgdGhpcy5sZWZ0UlQgPSBuZXcgVEhSRUUuV2ViR0xSZW5kZXJUYXJnZXQoTUlSUk9SX1RFWF9XLCBNSVJST1JfVEVYX0gsIHJ0T3B0cyk7XG4gICAgdGhpcy5jZW50ZXJSVCA9IG5ldyBUSFJFRS5XZWJHTFJlbmRlclRhcmdldChNSVJST1JfVEVYX1csIE1JUlJPUl9URVhfSCwgcnRPcHRzKTtcbiAgICB0aGlzLnJpZ2h0UlQgPSBuZXcgVEhSRUUuV2ViR0xSZW5kZXJUYXJnZXQoTUlSUk9SX1RFWF9XLCBNSVJST1JfVEVYX0gsIHJ0T3B0cyk7XG5cbiAgICB0aGlzLm92ZXJsYXlTY2VuZSA9IG5ldyBUSFJFRS5TY2VuZSgpO1xuICAgIHRoaXMub3ZlcmxheUNhbSA9IG5ldyBUSFJFRS5PcnRob2dyYXBoaWNDYW1lcmEoMCwgMTI4MCwgNzIwLCAwLCAtMTAsIDEwKTtcblxuICAgIC8vIEhvcml6b250YWxseSBmbGlwcGVkIFVWcyAodSAtPiAxIC0gdSkgZm9yIGF1dGhlbnRpYyBvcHRpY2FsIG1pcnJvciByZWZsZWN0aW9uIVxuICAgIGNvbnN0IG1ha2VRdWFkID0gKHRleDogVEhSRUUuVGV4dHVyZSwgZmxpcFg6IGJvb2xlYW4pID0+IHtcbiAgICAgIGNvbnN0IGdlbyA9IG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KDEsIDEpO1xuICAgICAgaWYgKGZsaXBYKSB7XG4gICAgICAgIGNvbnN0IHV2ID0gZ2VvLmF0dHJpYnV0ZXMudXY7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdXYuY291bnQ7IGkrKykge1xuICAgICAgICAgIHV2LnNldFgoaSwgMSAtIHV2LmdldFgoaSkpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBjb25zdCBtYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgICAgICBtYXA6IHRleCxcbiAgICAgICAgdG9uZU1hcHBlZDogZmFsc2UsXG4gICAgICB9KTtcbiAgICAgIHJldHVybiBuZXcgVEhSRUUuTWVzaChnZW8sIG1hdCk7XG4gICAgfTtcblxuICAgIHRoaXMubGVmdE1lc2ggPSBtYWtlUXVhZCh0aGlzLmxlZnRSVC50ZXh0dXJlLCB0cnVlKTtcbiAgICB0aGlzLnJpZ2h0TWVzaCA9IG1ha2VRdWFkKHRoaXMucmlnaHRSVC50ZXh0dXJlLCB0cnVlKTtcbiAgICB0aGlzLmNlbnRlck1lc2ggPSBtYWtlUXVhZCh0aGlzLmNlbnRlclJULnRleHR1cmUsIHRydWUpO1xuXG4gICAgLy8gTGVnYWwtc3R5bGUgYmFja3VwIGNhbWVyYSBwYXJraW5nIGd1aWRlIGxpbmVzIG92ZXJsYXkgKHNob3duIG9ubHkgb24gYnVzL3RydWNrIFJFQVIgQ0FNKVxuICAgIHRoaXMuZ3VpZGVMaW5lc01lc2ggPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KDEsIDEpLFxuICAgICAgbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICAgICAgbWFwOiB0aGlzLmNyZWF0ZVJlYXJDYW1PdmVybGF5VGV4KCksXG4gICAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgICB0b25lTWFwcGVkOiBmYWxzZSxcbiAgICAgIH0pXG4gICAgKTtcbiAgICB0aGlzLmd1aWRlTGluZXNNZXNoLnZpc2libGUgPSBmYWxzZTtcblxuICAgIHRoaXMub3ZlcmxheVNjZW5lLmFkZCh0aGlzLmxlZnRNZXNoLCB0aGlzLmNlbnRlck1lc2gsIHRoaXMucmlnaHRNZXNoLCB0aGlzLmd1aWRlTGluZXNNZXNoKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlUmVhckNhbU92ZXJsYXlUZXgoKTogVEhSRUUuQ2FudmFzVGV4dHVyZSB7XG4gICAgY29uc3QgYyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2NhbnZhcycpO1xuICAgIGMud2lkdGggPSAyNTY7XG4gICAgYy5oZWlnaHQgPSAxNjA7XG4gICAgY29uc3QgY3R4ID0gYy5nZXRDb250ZXh0KCcyZCcpITtcbiAgICBjdHguY2xlYXJSZWN0KDAsIDAsIDI1NiwgMTYwKTtcblxuICAgIC8vIFN1YnRsZSBncmVlbiAvIGFtYmVyIC8gcmVkIGRpc3RhbmNlIGd1aWRlIGxpbmVzIGZvciB0cnVjay9idXMgcmVhciBjYW1cbiAgICBjdHgubGluZVdpZHRoID0gMztcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSg3MiwgMjI0LCAxMzgsIDAuODUpJztcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4Lm1vdmVUbyg0MiwgMTU0KTtcbiAgICBjdHgubGluZVRvKDc0LCA1Mik7XG4gICAgY3R4Lm1vdmVUbygyMTQsIDE1NCk7XG4gICAgY3R4LmxpbmVUbygxODIsIDUyKTtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgyNDIsIDE5MywgNTYsIDAuODUpJztcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4Lm1vdmVUbyg1OCwgMTAyKTtcbiAgICBjdHgubGluZVRvKDE5OCwgMTAyKTtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgyMzIsIDc2LCA2NiwgMC45KSc7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8oNDYsIDEzOCk7XG4gICAgY3R4LmxpbmVUbygyMTAsIDEzOCk7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgY29uc3QgdGV4ID0gbmV3IFRIUkVFLkNhbnZhc1RleHR1cmUoYyk7XG4gICAgdGV4LmNvbG9yU3BhY2UgPSBUSFJFRS5TUkdCQ29sb3JTcGFjZTtcbiAgICByZXR1cm4gdGV4O1xuICB9XG5cbiAgcHVibGljIGF0dGFjaFRvVmVoaWNsZSh2ZWhpY2xlUm9vdDogVEhSRUUuR3JvdXAsIHNwZWM6IFZlaGljbGVTcGVjKTogdm9pZCB7XG4gICAgLy8gUmVwYXJlbnQgbWlycm9yIGNhbWVyYXMgdG8gdmVoaWNsZSBsb2NhbCBzcGFjZSBzbyB0aGV5IG1vdmUvcGl0Y2gvcm9sbCBhY2N1cmF0ZWx5IHdpdGggdGhlIGNoYXNzaXMhXG4gICAgdGhpcy5sZWZ0Q2FtLnJlbW92ZUZyb21QYXJlbnQoKTtcbiAgICB0aGlzLmNlbnRlckNhbS5yZW1vdmVGcm9tUGFyZW50KCk7XG4gICAgdGhpcy5yaWdodENhbS5yZW1vdmVGcm9tUGFyZW50KCk7XG5cbiAgICB2ZWhpY2xlUm9vdC5hZGQodGhpcy5sZWZ0Q2FtLCB0aGlzLmNlbnRlckNhbSwgdGhpcy5yaWdodENhbSk7XG5cbiAgICAvLyBWZWhpY2xlIGZvcndhcmQgaXMgLVosIHJlYXJ3YXJkIGlzICtaLiBEZWZhdWx0IGNhbWVyYSBsb29rcyBhbG9uZyAtWiwgc28gcm90YXRlIFkgYnkgUEkgdG8gbG9vayByZWFyd2FyZCAoK1opLlxuICAgIHRoaXMubGVmdENhbS5wb3NpdGlvbi5zZXQoc3BlYy5sZWZ0TWlycm9yUG9zLngsIHNwZWMubGVmdE1pcnJvclBvcy55LCBzcGVjLmxlZnRNaXJyb3JQb3Mueik7XG4gICAgdGhpcy5sZWZ0Q2FtLnJvdGF0aW9uLm9yZGVyID0gJ1lYWic7XG4gICAgdGhpcy5sZWZ0Q2FtLnJvdGF0aW9uLnNldCgtMC4wNywgTWF0aC5QSSArIHNwZWMubGVmdE1pcnJvcllhdywgMCk7XG5cbiAgICB0aGlzLnJpZ2h0Q2FtLnBvc2l0aW9uLnNldChzcGVjLnJpZ2h0TWlycm9yUG9zLngsIHNwZWMucmlnaHRNaXJyb3JQb3MueSwgc3BlYy5yaWdodE1pcnJvclBvcy56KTtcbiAgICB0aGlzLnJpZ2h0Q2FtLnJvdGF0aW9uLm9yZGVyID0gJ1lYWic7XG4gICAgdGhpcy5yaWdodENhbS5yb3RhdGlvbi5zZXQoLTAuMDcsIE1hdGguUEkgKyBzcGVjLnJpZ2h0TWlycm9yWWF3LCAwKTtcblxuICAgIHRoaXMuY2VudGVyQ2FtLnBvc2l0aW9uLnNldChzcGVjLmNlbnRlck1pcnJvclBvcy54LCBzcGVjLmNlbnRlck1pcnJvclBvcy55LCBzcGVjLmNlbnRlck1pcnJvclBvcy56KTtcbiAgICB0aGlzLmNlbnRlckNhbS5yb3RhdGlvbi5vcmRlciA9ICdZWFonO1xuICAgIHRoaXMuY2VudGVyQ2FtLnJvdGF0aW9uLnNldChzcGVjLmNlbnRlck1pcnJvclBpdGNoLCBNYXRoLlBJLCAwKTtcbiAgICB0aGlzLmNlbnRlckNhbS5mb3YgPSBzcGVjLmNlbnRlck1pcnJvckZvdjtcbiAgICB0aGlzLmNlbnRlckNhbS5hc3BlY3QgPSBzcGVjLmhhc1JlYXJDYW0gPyAxLjY1IDogMi4zNTtcbiAgICB0aGlzLmNlbnRlckNhbS51cGRhdGVQcm9qZWN0aW9uTWF0cml4KCk7XG5cbiAgICAvLyBVcGRhdGUgY2VudGVyIG1pcnJvciBob3Jpem9udGFsIGZsaXA6IG9wdGljYWwgbWlycm9yIGlzIGZsaXBwZWQ7IHJlYXIgY2FtZXJhIG1vbml0b3IgaXMgbm9uLWZsaXBwZWQgd2l0aCBndWlkZSBsaW5lc1xuICAgIHRoaXMuaXNSZWFyQ2FtID0gc3BlYy5oYXNSZWFyQ2FtO1xuICAgIHRoaXMuZ3VpZGVMaW5lc01lc2gudmlzaWJsZSA9IHNwZWMuaGFzUmVhckNhbTtcbiAgICBjb25zdCB1diA9ICh0aGlzLmNlbnRlck1lc2guZ2VvbWV0cnkgYXMgVEhSRUUuUGxhbmVHZW9tZXRyeSkuYXR0cmlidXRlcy51djtcbiAgICBpZiAoc3BlYy5oYXNSZWFyQ2FtKSB7XG4gICAgICB1di5zZXRYWSgwLCAwLCAxKTtcbiAgICAgIHV2LnNldFhZKDEsIDEsIDEpO1xuICAgICAgdXYuc2V0WFkoMiwgMCwgMCk7XG4gICAgICB1di5zZXRYWSgzLCAxLCAwKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdXYuc2V0WFkoMCwgMSwgMSk7XG4gICAgICB1di5zZXRYWSgxLCAwLCAxKTtcbiAgICAgIHV2LnNldFhZKDIsIDEsIDApO1xuICAgICAgdXYuc2V0WFkoMywgMCwgMCk7XG4gICAgfVxuICAgIHV2Lm5lZWRzVXBkYXRlID0gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRFbmxhcmdlZFNsb3QoKTogTWlycm9yU2xvdCB8IG51bGwge1xuICAgIHJldHVybiB0aGlzLmVubGFyZ2VkU2xvdDtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVab29tKHNsb3Q6IE1pcnJvclNsb3QgfCBudWxsKTogdm9pZCB7XG4gICAgaWYgKHNsb3QgPT09IG51bGwgfHwgdGhpcy5lbmxhcmdlZFNsb3QgPT09IHNsb3QpIHtcbiAgICAgIHRoaXMuZW5sYXJnZWRTbG90ID0gbnVsbDtcbiAgICAgIHRoaXMuZW5sYXJnZVRpbWVyID0gMDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbmxhcmdlZFNsb3QgPSBzbG90O1xuICAgICAgdGhpcy5lbmxhcmdlVGltZXIgPSA1LjU7IC8vIEVubGFyZ2UgdGVtcG9yYXJpbHkgZm9yIDUuNSBzZWNvbmRzIChvciB0YXAgYWdhaW4pXG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVwZGF0ZUxheW91dChkdDogbnVtYmVyLCB2aWV3VzogbnVtYmVyLCB2aWV3SDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuZW5sYXJnZWRTbG90KSB7XG4gICAgICB0aGlzLmVubGFyZ2VUaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLmVubGFyZ2VUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuZW5sYXJnZWRTbG90ID0gbnVsbDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBzbG90czogTWlycm9yU2xvdFtdID0gWydsZWZ0JywgJ2NlbnRlcicsICdyaWdodCddO1xuICAgIGZvciAoY29uc3QgcyBvZiBzbG90cykge1xuICAgICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5lbmxhcmdlZFNsb3QgPT09IHMgPyAxIDogMDtcbiAgICAgIHRoaXMuem9vbUFuaW1bc10gKz0gKHRhcmdldCAtIHRoaXMuem9vbUFuaW1bc10pICogTWF0aC5taW4oMSwgZHQgKiAxMik7XG4gICAgfVxuXG4gICAgdGhpcy5vdmVybGF5Q2FtLmxlZnQgPSAwO1xuICAgIHRoaXMub3ZlcmxheUNhbS5yaWdodCA9IHZpZXdXO1xuICAgIHRoaXMub3ZlcmxheUNhbS50b3AgPSB2aWV3SDtcbiAgICB0aGlzLm92ZXJsYXlDYW0uYm90dG9tID0gMDtcbiAgICB0aGlzLm92ZXJsYXlDYW0udXBkYXRlUHJvamVjdGlvbk1hdHJpeCgpO1xuXG4gICAgY29uc3QgY29tcGFjdCA9IHZpZXdIIDwgNTIwIHx8IHZpZXdXIDwgNzYwO1xuICAgIGNvbnN0IHRvcFNhZmUgPSBjb21wYWN0ID8gNDIgOiA1NDtcbiAgICBjb25zdCBzaWRlVyA9IE1hdGgucm91bmQoTWF0aC5tYXgoMTA2LCBNYXRoLm1pbigxNzYsIHZpZXdXICogMC4xNTUpKSk7XG4gICAgY29uc3Qgc2lkZUggPSBNYXRoLnJvdW5kKHNpZGVXICogMC42Mik7XG4gICAgY29uc3QgY2VudGVyVyA9IE1hdGgucm91bmQoXG4gICAgICB0aGlzLmlzUmVhckNhbVxuICAgICAgICA/IE1hdGgubWF4KDEzMiwgTWF0aC5taW4oMjIwLCB2aWV3VyAqIDAuMTkpKVxuICAgICAgICA6IE1hdGgubWF4KDE1MCwgTWF0aC5taW4oMjU2LCB2aWV3VyAqIDAuMjIpKVxuICAgICk7XG4gICAgY29uc3QgY2VudGVySCA9IE1hdGgucm91bmQodGhpcy5pc1JlYXJDYW0gPyBjZW50ZXJXICogMC42MCA6IGNlbnRlclcgKiAwLjM3KTtcblxuICAgIC8vIEJhc2UgcG9zaXRpb25zIChrZWVwIGNsZWFybHkgdmlzaWJsZSAmIG5vbi1vdmVybGFwcGluZyBvbiBkZXNrdG9wIGFuZCBtb2JpbGUgbGFuZHNjYXBlISlcbiAgICBjb25zdCBiYXNlOiBSZWNvcmQ8TWlycm9yU2xvdCwgeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgdzogbnVtYmVyOyBoOiBudW1iZXIgfT4gPSB7XG4gICAgICBsZWZ0OiB7IHg6IDEwLCB5OiB0b3BTYWZlICsgOCwgdzogc2lkZVcsIGg6IHNpZGVIIH0sXG4gICAgICBjZW50ZXI6IHsgeDogTWF0aC5yb3VuZCgodmlld1cgLSBjZW50ZXJXKSAqIDAuNSksIHk6IGNvbXBhY3QgPyA2IDogMTAsIHc6IGNlbnRlclcsIGg6IGNlbnRlckggfSxcbiAgICAgIHJpZ2h0OiB7IHg6IHZpZXdXIC0gc2lkZVcgLSAxMCwgeTogdG9wU2FmZSArIDgsIHc6IHNpZGVXLCBoOiBzaWRlSCB9LFxuICAgIH07XG5cbiAgICBjb25zdCB6b29tU2NhbGUgPSBjb21wYWN0ID8gMS42NSA6IDEuOTU7XG4gICAgZm9yIChjb25zdCBzIG9mIHNsb3RzKSB7XG4gICAgICBjb25zdCBiID0gYmFzZVtzXTtcbiAgICAgIGNvbnN0IHogPSB0aGlzLnpvb21BbmltW3NdO1xuICAgICAgY29uc3QgdyA9IE1hdGgucm91bmQoYi53ICogKDEgKyAoem9vbVNjYWxlIC0gMSkgKiB6KSk7XG4gICAgICBjb25zdCBoID0gTWF0aC5yb3VuZChiLmggKiAoMSArICh6b29tU2NhbGUgLSAxKSAqIHopKTtcbiAgICAgIGxldCB4ID0gYi54O1xuICAgICAgaWYgKHMgPT09ICdjZW50ZXInKSB4ID0gTWF0aC5yb3VuZCgodmlld1cgLSB3KSAqIDAuNSk7XG4gICAgICBlbHNlIGlmIChzID09PSAncmlnaHQnKSB4ID0gdmlld1cgLSB3IC0gMTA7XG4gICAgICBjb25zdCB5ID0gYi55ICsgTWF0aC5yb3VuZCh6ICogNik7XG4gICAgICB0aGlzLnJlY3RzW3NdID0geyBzbG90OiBzLCB4LCB5LCB3LCBoIH07XG4gICAgfVxuXG4gICAgLy8gUGxhY2UgV2ViR0wgb3ZlcmxheSBxdWFkcyAob3J0aG8gWT0wIGlzIGJvdHRvbSwgQ1NTIFk9MCBpcyB0b3AhKVxuICAgIGNvbnN0IHBsYWNlTWVzaCA9IChtZXNoOiBUSFJFRS5NZXNoLCByOiBNaXJyb3JSZWN0UHgsIHpEZXB0aDogbnVtYmVyKSA9PiB7XG4gICAgICBtZXNoLnNjYWxlLnNldChyLncsIHIuaCwgMSk7XG4gICAgICBtZXNoLnBvc2l0aW9uLnNldChyLnggKyByLncgKiAwLjUsIHZpZXdIIC0gKHIueSArIHIuaCAqIDAuNSksIHpEZXB0aCk7XG4gICAgfTtcblxuICAgIHBsYWNlTWVzaCh0aGlzLmxlZnRNZXNoLCB0aGlzLnJlY3RzLmxlZnQsIHRoaXMuZW5sYXJnZWRTbG90ID09PSAnbGVmdCcgPyAyIDogMCk7XG4gICAgcGxhY2VNZXNoKHRoaXMuY2VudGVyTWVzaCwgdGhpcy5yZWN0cy5jZW50ZXIsIHRoaXMuZW5sYXJnZWRTbG90ID09PSAnY2VudGVyJyA/IDIgOiAwKTtcbiAgICBwbGFjZU1lc2godGhpcy5yaWdodE1lc2gsIHRoaXMucmVjdHMucmlnaHQsIHRoaXMuZW5sYXJnZWRTbG90ID09PSAncmlnaHQnID8gMiA6IDApO1xuICAgIHBsYWNlTWVzaCh0aGlzLmd1aWRlTGluZXNNZXNoLCB0aGlzLnJlY3RzLmNlbnRlciwgdGhpcy5lbmxhcmdlZFNsb3QgPT09ICdjZW50ZXInID8gMyA6IDEpO1xuICB9XG5cbiAgLyoqIFJlbmRlcnMgYWxsIDMgbGl2ZSBtaXJyb3JzIHRvIHRoZWlyIHJlbmRlciB0YXJnZXRzICovXG4gIHB1YmxpYyByZW5kZXJNaXJyb3JzKHJlbmRlcmVyOiBUSFJFRS5XZWJHTFJlbmRlcmVyLCBzY2VuZTogVEhSRUUuU2NlbmUsIGNvY2twaXRHcm91cDogVEhSRUUuR3JvdXApOiB2b2lkIHtcbiAgICBjb25zdCBwcmV2Q29ja3BpdFZpcyA9IGNvY2twaXRHcm91cC52aXNpYmxlO1xuICAgIC8vIEhpZGUgaW50ZXJpb3IgZGFzaGJvYXJkIGR1cmluZyBtaXJyb3IgcGFzc2VzIHNvIGV4dGVyaW9yIGJvZHkgZWRnZXMvbWFya2luZ3Mgc2hvdyBjbGVhbmx5XG4gICAgY29ja3BpdEdyb3VwLnZpc2libGUgPSBmYWxzZTtcblxuICAgIGNvbnN0IHByZXZSVCA9IHJlbmRlcmVyLmdldFJlbmRlclRhcmdldCgpO1xuXG4gICAgcmVuZGVyZXIuc2V0UmVuZGVyVGFyZ2V0KHRoaXMubGVmdFJUKTtcbiAgICByZW5kZXJlci5jbGVhcigpO1xuICAgIHJlbmRlcmVyLnJlbmRlcihzY2VuZSwgdGhpcy5sZWZ0Q2FtKTtcblxuICAgIHJlbmRlcmVyLnNldFJlbmRlclRhcmdldCh0aGlzLmNlbnRlclJUKTtcbiAgICByZW5kZXJlci5jbGVhcigpO1xuICAgIHJlbmRlcmVyLnJlbmRlcihzY2VuZSwgdGhpcy5jZW50ZXJDYW0pO1xuXG4gICAgcmVuZGVyZXIuc2V0UmVuZGVyVGFyZ2V0KHRoaXMucmlnaHRSVCk7XG4gICAgcmVuZGVyZXIuY2xlYXIoKTtcbiAgICByZW5kZXJlci5yZW5kZXIoc2NlbmUsIHRoaXMucmlnaHRDYW0pO1xuXG4gICAgcmVuZGVyZXIuc2V0UmVuZGVyVGFyZ2V0KHByZXZSVCk7XG4gICAgY29ja3BpdEdyb3VwLnZpc2libGUgPSBwcmV2Q29ja3BpdFZpcztcbiAgfVxuXG4gIC8qKiBDb21wb3NpdGVzIHRoZSAzIGxpdmUgbWlycm9yIHRleHR1cmVzIG9udG8gdGhlIG1haW4gY2FudmFzICovXG4gIHB1YmxpYyByZW5kZXJPdmVybGF5KHJlbmRlcmVyOiBUSFJFRS5XZWJHTFJlbmRlcmVyKTogdm9pZCB7XG4gICAgY29uc3QgcHJldkF1dG9DbGVhciA9IHJlbmRlcmVyLmF1dG9DbGVhcjtcbiAgICByZW5kZXJlci5hdXRvQ2xlYXIgPSBmYWxzZTtcbiAgICByZW5kZXJlci5jbGVhckRlcHRoKCk7XG4gICAgcmVuZGVyZXIucmVuZGVyKHRoaXMub3ZlcmxheVNjZW5lLCB0aGlzLm92ZXJsYXlDYW0pO1xuICAgIHJlbmRlcmVyLmF1dG9DbGVhciA9IHByZXZBdXRvQ2xlYXI7XG4gIH1cblxuICAvKiogU2FtcGxlIHNtYWxsIFJHQiBmaW5nZXJwcmludCBmcm9tIGVhY2ggbGl2ZSByZW5kZXIgdGFyZ2V0IChmb3IgYXV0b21hdGVkIHZlcmlmaWNhdGlvbikgKi9cbiAgcHVibGljIHNhbXBsZVBpeGVscyhyZW5kZXJlcjogVEhSRUUuV2ViR0xSZW5kZXJlcik6IHsgbGVmdDogbnVtYmVyW107IGNlbnRlcjogbnVtYmVyW107IHJpZ2h0OiBudW1iZXJbXSB9IHtcbiAgICBjb25zdCByZWFkU2FtcGxlID0gKHJ0OiBUSFJFRS5XZWJHTFJlbmRlclRhcmdldCkgPT4ge1xuICAgICAgY29uc3QgYnVmID0gbmV3IFVpbnQ4QXJyYXkoNCAqIDQgKiA0KTtcbiAgICAgIHJlbmRlcmVyLnJlYWRSZW5kZXJUYXJnZXRQaXhlbHMocnQsIDEyMCwgNzIsIDQsIDQsIGJ1Zik7XG4gICAgICByZXR1cm4gQXJyYXkuZnJvbShidWYpO1xuICAgIH07XG4gICAgcmV0dXJuIHtcbiAgICAgIGxlZnQ6IHJlYWRTYW1wbGUodGhpcy5sZWZ0UlQpLFxuICAgICAgY2VudGVyOiByZWFkU2FtcGxlKHRoaXMuY2VudGVyUlQpLFxuICAgICAgcmlnaHQ6IHJlYWRTYW1wbGUodGhpcy5yaWdodFJUKSxcbiAgICB9O1xuICB9XG59XG4iLCAiaW1wb3J0IHtcbiAgQXV0b0dlYXIsXG4gIENhclBoeXNpY3NTdGF0ZSxcbiAgQ2hhbGxlbmdlU3BlYyxcbiAgR2VhcixcbiAgSW5wdXRTdGF0ZSxcbiAgTWFudWFsR2VhcixcbiAgTWVkYWwsXG4gIE9ic3RhY2xlQm94LFxuICBUcmFuc21pc3Npb25Nb2RlLFxuICBWZWhpY2xlU3BlYyxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgUGh5c2ljc0NhbGxiYWNrcyB7XG4gIG9uQ29udGFjdD86IChvYnN0YWNsZUlkOiBzdHJpbmcsIHNwZWVkOiBudW1iZXIpID0+IHZvaWQ7XG4gIG9uU3RhbGw/OiAoKSA9PiB2b2lkO1xuICBvblNoaWZ0UmVqZWN0ZWQ/OiAocmVhc29uOiAnbmVlZF9jbHV0Y2gnIHwgJ3Jldl9sb2Nrb3V0JyB8ICduZWVkX2JyYWtlJykgPT4gdm9pZDtcbiAgb25TaGlmdFN1Y2Nlc3M/OiAoZ2VhcjogR2VhcikgPT4gdm9pZDtcbiAgb25IYW5kYnJha2VUb2dnbGU/OiAoZW5nYWdlZDogYm9vbGVhbikgPT4gdm9pZDtcbn1cblxuY29uc3QgTUFOVUFMX1JBVElPUzogUmVjb3JkPE1hbnVhbEdlYXIsIG51bWJlcj4gPSB7XG4gIFI6IC0zLjIsXG4gIE46IDAsXG4gICcxJzogMy40LFxuICAnMic6IDIuMTUsXG4gICczJzogMS40NSxcbiAgJzQnOiAxLjA1LFxuICAnNSc6IDAuODIsXG59O1xuXG5pbnRlcmZhY2UgVmVjMiB7XG4gIHg6IG51bWJlcjtcbiAgejogbnVtYmVyO1xufVxuXG5mdW5jdGlvbiBnZXRCb3hDb3JuZXJzMkQoY3g6IG51bWJlciwgY3o6IG51bWJlciwgd2lkdGg6IG51bWJlciwgbGVuZ3RoOiBudW1iZXIsIHlhdzogbnVtYmVyKTogVmVjMltdIHtcbiAgLy8gRm9yd2FyZCBpcyAoLXNpbih5YXcpLCAtY29zKHlhdykpLCBSaWdodCBpcyAoY29zKHlhdyksIC1zaW4oeWF3KSlcbiAgY29uc3QgZnggPSAtTWF0aC5zaW4oeWF3KTtcbiAgY29uc3QgZnogPSAtTWF0aC5jb3MoeWF3KTtcbiAgY29uc3QgcnggPSBNYXRoLmNvcyh5YXcpO1xuICBjb25zdCByeiA9IC1NYXRoLnNpbih5YXcpO1xuICBjb25zdCBodyA9IHdpZHRoICogMC41O1xuICBjb25zdCBobCA9IGxlbmd0aCAqIDAuNTtcbiAgLy8gRkwsIEZSLCBSTCwgUlJcbiAgcmV0dXJuIFtcbiAgICB7IHg6IGN4ICsgZnggKiBobCAtIHJ4ICogaHcsIHo6IGN6ICsgZnogKiBobCAtIHJ6ICogaHcgfSxcbiAgICB7IHg6IGN4ICsgZnggKiBobCArIHJ4ICogaHcsIHo6IGN6ICsgZnogKiBobCArIHJ6ICogaHcgfSxcbiAgICB7IHg6IGN4IC0gZnggKiBobCAtIHJ4ICogaHcsIHo6IGN6IC0gZnogKiBobCAtIHJ6ICogaHcgfSxcbiAgICB7IHg6IGN4IC0gZnggKiBobCArIHJ4ICogaHcsIHo6IGN6IC0gZnogKiBobCArIHJ6ICogaHcgfSxcbiAgXTtcbn1cblxuZnVuY3Rpb24gZ2V0QXhlcyhjb3JuZXJzOiBWZWMyW10pOiBWZWMyW10ge1xuICBjb25zdCBlMSA9IHsgeDogY29ybmVyc1sxXS54IC0gY29ybmVyc1swXS54LCB6OiBjb3JuZXJzWzFdLnogLSBjb3JuZXJzWzBdLnogfTtcbiAgY29uc3QgZTIgPSB7IHg6IGNvcm5lcnNbMl0ueCAtIGNvcm5lcnNbMF0ueCwgejogY29ybmVyc1syXS56IC0gY29ybmVyc1swXS56IH07XG4gIGNvbnN0IGwxID0gTWF0aC5oeXBvdChlMS54LCBlMS56KSB8fCAxO1xuICBjb25zdCBsMiA9IE1hdGguaHlwb3QoZTIueCwgZTIueikgfHwgMTtcbiAgcmV0dXJuIFtcbiAgICB7IHg6IC1lMS56IC8gbDEsIHo6IGUxLnggLyBsMSB9LFxuICAgIHsgeDogLWUyLnogLyBsMiwgejogZTIueCAvIGwyIH0sXG4gIF07XG59XG5cbmZ1bmN0aW9uIHByb2plY3RQb2x5KGNvcm5lcnM6IFZlYzJbXSwgYXhpczogVmVjMik6IFtudW1iZXIsIG51bWJlcl0ge1xuICBsZXQgbWluID0gSW5maW5pdHk7XG4gIGxldCBtYXggPSAtSW5maW5pdHk7XG4gIGZvciAoY29uc3QgYyBvZiBjb3JuZXJzKSB7XG4gICAgY29uc3QgcCA9IGMueCAqIGF4aXMueCArIGMueiAqIGF4aXMuejtcbiAgICBpZiAocCA8IG1pbikgbWluID0gcDtcbiAgICBpZiAocCA+IG1heCkgbWF4ID0gcDtcbiAgfVxuICByZXR1cm4gW21pbiwgbWF4XTtcbn1cblxuLyoqIDJEIFNBVCBtaW5pbXVtIHRyYW5zbGF0aW9uIHZlY3RvciBwdXNoaW5nIHBvbHlBIG91dCBvZiBwb2x5QiAqL1xuZnVuY3Rpb24gc2F0TVRWKHBvbHlBOiBWZWMyW10sIHBvbHlCOiBWZWMyW10pOiB7IHg6IG51bWJlcjsgejogbnVtYmVyOyBkZXB0aDogbnVtYmVyIH0gfCBudWxsIHtcbiAgY29uc3QgYXhlcyA9IFsuLi5nZXRBeGVzKHBvbHlBKSwgLi4uZ2V0QXhlcyhwb2x5QildO1xuICBsZXQgbWluT3ZlcmxhcCA9IEluZmluaXR5O1xuICBsZXQgYmVzdEF4aXM6IFZlYzIgPSB7IHg6IDAsIHo6IDAgfTtcblxuICBmb3IgKGNvbnN0IGF4aXMgb2YgYXhlcykge1xuICAgIGNvbnN0IFttaW5BLCBtYXhBXSA9IHByb2plY3RQb2x5KHBvbHlBLCBheGlzKTtcbiAgICBjb25zdCBbbWluQiwgbWF4Ql0gPSBwcm9qZWN0UG9seShwb2x5QiwgYXhpcyk7XG4gICAgY29uc3Qgb3ZlcmxhcCA9IE1hdGgubWluKG1heEEsIG1heEIpIC0gTWF0aC5tYXgobWluQSwgbWluQik7XG4gICAgaWYgKG92ZXJsYXAgPD0gMCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKG92ZXJsYXAgPCBtaW5PdmVybGFwKSB7XG4gICAgICBtaW5PdmVybGFwID0gb3ZlcmxhcDtcbiAgICAgIGJlc3RBeGlzID0gYXhpcztcbiAgICB9XG4gIH1cblxuICAvLyBFbnN1cmUgTVRWIHBvaW50cyBmcm9tIEIgY2VudGVyIHRvd2FyZCBBIGNlbnRlclxuICBjb25zdCBjQXggPSAocG9seUFbMF0ueCArIHBvbHlBWzFdLnggKyBwb2x5QVsyXS54ICsgcG9seUFbM10ueCkgKiAwLjI1O1xuICBjb25zdCBjQXogPSAocG9seUFbMF0ueiArIHBvbHlBWzFdLnogKyBwb2x5QVsyXS56ICsgcG9seUFbM10ueikgKiAwLjI1O1xuICBjb25zdCBjQnggPSAocG9seUJbMF0ueCArIHBvbHlCWzFdLnggKyBwb2x5QlsyXS54ICsgcG9seUJbM10ueCkgKiAwLjI1O1xuICBjb25zdCBjQnogPSAocG9seUJbMF0ueiArIHBvbHlCWzFdLnogKyBwb2x5QlsyXS56ICsgcG9seUJbM10ueikgKiAwLjI1O1xuICBjb25zdCBkaXIgPSAoY0F4IC0gY0J4KSAqIGJlc3RBeGlzLnggKyAoY0F6IC0gY0J6KSAqIGJlc3RBeGlzLno7XG4gIGNvbnN0IHNpZ24gPSBkaXIgPCAwID8gLTEgOiAxO1xuICByZXR1cm4geyB4OiBiZXN0QXhpcy54ICogc2lnbiAqIG1pbk92ZXJsYXAsIHo6IGJlc3RBeGlzLnogKiBzaWduICogbWluT3ZlcmxhcCwgZGVwdGg6IG1pbk92ZXJsYXAgfTtcbn1cblxuZnVuY3Rpb24gbm9ybWFsaXplQW5nbGUocmFkOiBudW1iZXIpOiBudW1iZXIge1xuICBsZXQgYSA9IHJhZDtcbiAgd2hpbGUgKGEgPiBNYXRoLlBJKSBhIC09IE1hdGguUEkgKiAyO1xuICB3aGlsZSAoYSA8IC1NYXRoLlBJKSBhICs9IE1hdGguUEkgKiAyO1xuICByZXR1cm4gYTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldEdyb3VuZEhlaWdodChjaGFsbGVuZ2U6IENoYWxsZW5nZVNwZWMsIF94OiBudW1iZXIsIHo6IG51bWJlcik6IG51bWJlciB7XG4gIGlmIChjaGFsbGVuZ2Uuc2xvcGVHcmFkZSA9PT0gMCkgcmV0dXJuIDA7XG4gIC8vIEdyb3VuZCBjbGltYnMgYWxvbmcgLVogKHVwaGlsbCBhcyB6IGRlY3JlYXNlcylcbiAgcmV0dXJuIC16ICogY2hhbGxlbmdlLnNsb3BlR3JhZGU7XG59XG5cbmV4cG9ydCBjbGFzcyBWZWhpY2xlUGh5c2ljcyB7XG4gIHB1YmxpYyBzdGF0ZTogQ2FyUGh5c2ljc1N0YXRlO1xuICBwcml2YXRlIHZlaGljbGU6IFZlaGljbGVTcGVjO1xuICBwcml2YXRlIGNoYWxsZW5nZTogQ2hhbGxlbmdlU3BlYztcbiAgcHJpdmF0ZSBjYWxsYmFja3M6IFBoeXNpY3NDYWxsYmFja3M7XG4gIHByaXZhdGUgY29udGFjdENvb2xkb3ducyA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgY29uc3RydWN0b3IoXG4gICAgdmVoaWNsZTogVmVoaWNsZVNwZWMsXG4gICAgY2hhbGxlbmdlOiBDaGFsbGVuZ2VTcGVjLFxuICAgIHRyYW5zbWlzc2lvbjogVHJhbnNtaXNzaW9uTW9kZSxcbiAgICBmb3JnaXZpbmdDbHV0Y2g6IGJvb2xlYW4sXG4gICAgY2FsbGJhY2tzOiBQaHlzaWNzQ2FsbGJhY2tzID0ge31cbiAgKSB7XG4gICAgdGhpcy52ZWhpY2xlID0gdmVoaWNsZTtcbiAgICB0aGlzLmNoYWxsZW5nZSA9IGNoYWxsZW5nZTtcbiAgICB0aGlzLmNhbGxiYWNrcyA9IGNhbGxiYWNrcztcbiAgICB0aGlzLnN0YXRlID0gdGhpcy5jcmVhdGVJbml0aWFsU3RhdGUodHJhbnNtaXNzaW9uLCBmb3JnaXZpbmdDbHV0Y2gpO1xuICAgIHRoaXMudXBkYXRlU3VyZmFjZUFuZEJheSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVJbml0aWFsU3RhdGUodHJhbnNtaXNzaW9uOiBUcmFuc21pc3Npb25Nb2RlLCBmb3JnaXZpbmdDbHV0Y2g6IGJvb2xlYW4pOiBDYXJQaHlzaWNzU3RhdGUge1xuICAgIGNvbnN0IHsgeCwgeiwgeWF3IH0gPSB0aGlzLmNoYWxsZW5nZS5zcGF3bjtcbiAgICBjb25zdCB5ID0gZ2V0R3JvdW5kSGVpZ2h0KHRoaXMuY2hhbGxlbmdlLCB4LCB6KTtcbiAgICBjb25zdCBzdGFydE9uU2xvcGUgPSBNYXRoLmFicyh0aGlzLmNoYWxsZW5nZS5zbG9wZUdyYWRlKSA+IDAuMDE7XG4gICAgcmV0dXJuIHtcbiAgICAgIHgsXG4gICAgICB5LFxuICAgICAgeixcbiAgICAgIHlhdyxcbiAgICAgIHBpdGNoOiAwLFxuICAgICAgcm9sbDogMCxcbiAgICAgIHNwZWVkOiAwLFxuICAgICAgc3RlZXJBbmdsZTogMCxcbiAgICAgIHdoZWVsU3BpbjogMCxcbiAgICAgIHRyYW5zbWlzc2lvbixcbiAgICAgIGZvcmdpdmluZ0NsdXRjaCxcbiAgICAgIGdlYXI6IHRyYW5zbWlzc2lvbiA9PT0gJ2F1dG8nID8gJ0QnIDogJ04nLFxuICAgICAgcnBtOiA4NTAsXG4gICAgICBzdGFsbGVkOiBmYWxzZSxcbiAgICAgIGhhbmRicmFrZTogc3RhcnRPblNsb3BlLCAvLyBTdGFydCB3aXRoIGhhbmRicmFrZSBvbiBzbG9wZXMgc28gcGxheWVyIGRvZXNuJ3Qgcm9sbCBpbW1lZGlhdGVseSFcbiAgICAgIHRocm90dGxlOiAwLFxuICAgICAgYnJha2U6IDAsXG4gICAgICBjbHV0Y2g6IDAsXG4gICAgICBjb250YWN0czogMCxcbiAgICAgIGxhc3RDb250YWN0SWQ6IG51bGwsXG4gICAgICBjb250YWN0Rmxhc2g6IDAsXG4gICAgICBjb3JuZXJzSW5CYXk6IFtmYWxzZSwgZmFsc2UsIGZhbHNlLCBmYWxzZV0sXG4gICAgICBhbGxDb3JuZXJzSW46IGZhbHNlLFxuICAgICAgaGVhZGluZ0VyckRlZzogOTAsXG4gICAgICBjZW50ZXJFcnJNOiAxMCxcbiAgICAgIGFjY3VyYWN5UGN0OiAwLFxuICAgICAgcGFya1JlYWR5OiBmYWxzZSxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIHJlc2V0KHZlaGljbGU6IFZlaGljbGVTcGVjLCBjaGFsbGVuZ2U6IENoYWxsZW5nZVNwZWMsIHRyYW5zbWlzc2lvbjogVHJhbnNtaXNzaW9uTW9kZSwgZm9yZ2l2aW5nQ2x1dGNoOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy52ZWhpY2xlID0gdmVoaWNsZTtcbiAgICB0aGlzLmNoYWxsZW5nZSA9IGNoYWxsZW5nZTtcbiAgICB0aGlzLmNvbnRhY3RDb29sZG93bnMuY2xlYXIoKTtcbiAgICB0aGlzLnN0YXRlID0gdGhpcy5jcmVhdGVJbml0aWFsU3RhdGUodHJhbnNtaXNzaW9uLCBmb3JnaXZpbmdDbHV0Y2gpO1xuICAgIHRoaXMudXBkYXRlU3VyZmFjZUFuZEJheSgpO1xuICB9XG5cbiAgcHVibGljIHNldFRyYW5zbWlzc2lvbihtb2RlOiBUcmFuc21pc3Npb25Nb2RlLCBmb3JnaXZpbmdDbHV0Y2g/OiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS50cmFuc21pc3Npb24gPSBtb2RlO1xuICAgIGlmICh0eXBlb2YgZm9yZ2l2aW5nQ2x1dGNoID09PSAnYm9vbGVhbicpIHtcbiAgICAgIHRoaXMuc3RhdGUuZm9yZ2l2aW5nQ2x1dGNoID0gZm9yZ2l2aW5nQ2x1dGNoO1xuICAgIH1cbiAgICB0aGlzLnN0YXRlLnN0YWxsZWQgPSBmYWxzZTtcbiAgICB0aGlzLnN0YXRlLnJwbSA9IDg1MDtcbiAgICB0aGlzLnN0YXRlLmdlYXIgPSBtb2RlID09PSAnYXV0bycgPyAnRCcgOiAnTic7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlSGFuZGJyYWtlKGZvcmNlPzogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IG5leHQgPSB0eXBlb2YgZm9yY2UgPT09ICdib29sZWFuJyA/IGZvcmNlIDogIXRoaXMuc3RhdGUuaGFuZGJyYWtlO1xuICAgIGlmIChuZXh0ICE9PSB0aGlzLnN0YXRlLmhhbmRicmFrZSkge1xuICAgICAgdGhpcy5zdGF0ZS5oYW5kYnJha2UgPSBuZXh0O1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25IYW5kYnJha2VUb2dnbGU/LihuZXh0KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcmVzdGFydElnbml0aW9uKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnN0YWxsZWQpIHtcbiAgICAgIHRoaXMuc3RhdGUuc3RhbGxlZCA9IGZhbHNlO1xuICAgICAgdGhpcy5zdGF0ZS5ycG0gPSA5NTA7XG4gICAgICBpZiAodGhpcy5zdGF0ZS50cmFuc21pc3Npb24gPT09ICdtYW51YWwnICYmIHRoaXMuc3RhdGUuZ2VhciAhPT0gJ04nICYmIHRoaXMuc3RhdGUuY2x1dGNoIDwgMC41KSB7XG4gICAgICAgIC8vIFB1dCBpbiBuZXV0cmFsIG9uIHF1aWNrIHJlc3RhcnQgaWYgY2x1dGNoIGlzbid0IGhlbGQgc28gaXQgd29uJ3QgaW5zdGFudGx5IHJlLXN0YWxsXG4gICAgICAgIHRoaXMuc3RhdGUuZ2VhciA9ICdOJztcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2hpZnRHZWFyKHRhcmdldDogR2VhciwgbGl2ZUNsdXRjaD86IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlO1xuICAgIGlmIChzLmdlYXIgPT09IHRhcmdldCkgcmV0dXJuIHRydWU7XG5cbiAgICBpZiAocy50cmFuc21pc3Npb24gPT09ICdhdXRvJykge1xuICAgICAgY29uc3QgdmFsaWQ6IEF1dG9HZWFyW10gPSBbJ1AnLCAnUicsICdOJywgJ0QnXTtcbiAgICAgIGlmICghdmFsaWQuaW5jbHVkZXModGFyZ2V0IGFzIEF1dG9HZWFyKSkgcmV0dXJuIGZhbHNlO1xuICAgICAgLy8gUHJldmVudCBzbGFtbWluZyBiZXR3ZWVuIEQvUi9QIGF0IHNwZWVkXG4gICAgICBpZiAoTWF0aC5hYnMocy5zcGVlZCkgPiAwLjYgJiYgKHRhcmdldCA9PT0gJ1AnIHx8ICh0YXJnZXQgPT09ICdSJyAmJiBzLnNwZWVkID4gMC40KSB8fCAodGFyZ2V0ID09PSAnRCcgJiYgcy5zcGVlZCA8IC0wLjQpKSkge1xuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblNoaWZ0UmVqZWN0ZWQ/LignbmVlZF9icmFrZScpO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICBzLmdlYXIgPSB0YXJnZXQ7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblNoaWZ0U3VjY2Vzcz8uKHRhcmdldCk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICAvLyBHZW51aW5lIE1hbnVhbCBUcmFuc21pc3Npb25cbiAgICBjb25zdCB2YWxpZE06IE1hbnVhbEdlYXJbXSA9IFsnUicsICdOJywgJzEnLCAnMicsICczJywgJzQnLCAnNSddO1xuICAgIGlmICghdmFsaWRNLmluY2x1ZGVzKHRhcmdldCBhcyBNYW51YWxHZWFyKSkgcmV0dXJuIGZhbHNlO1xuXG4gICAgLy8gRXhwbGljaXQgcmV2ZXJzZSBsb2Nrb3V0IHdoZW4gbW92aW5nIGZvcndhcmQhXG4gICAgaWYgKHRhcmdldCA9PT0gJ1InICYmIHMuc3BlZWQgPiAwLjM1KSB7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblNoaWZ0UmVqZWN0ZWQ/LigncmV2X2xvY2tvdXQnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgLy8gU2hpZnRpbmcgb3V0IG9mIE4gb3IgaW50byBhbnkgZ2VhciByZXF1aXJlcyBjbHV0Y2ggZGVwcmVzc2VkID49IDYyJVxuICAgIC8vIChBbGxvdyBzbGlwcGluZyBpbnRvIE4gZWFzaWx5IGlmIGNsdXRjaCA+PSAzNSUpXG4gICAgY29uc3QgZWZmZWN0aXZlQ2x1dGNoID0gTWF0aC5tYXgocy5jbHV0Y2gsIGxpdmVDbHV0Y2ggPz8gMCk7XG4gICAgY29uc3QgcmVxdWlyZWRDbHV0Y2ggPSB0YXJnZXQgPT09ICdOJyA/IDAuMzUgOiAwLjYyO1xuICAgIGlmIChlZmZlY3RpdmVDbHV0Y2ggPCByZXF1aXJlZENsdXRjaCkge1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TaGlmdFJlamVjdGVkPy4oJ25lZWRfY2x1dGNoJyk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgcy5nZWFyID0gdGFyZ2V0O1xuICAgIHRoaXMuY2FsbGJhY2tzLm9uU2hpZnRTdWNjZXNzPy4odGFyZ2V0KTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBwbGFjZVZlaGljbGUoeDogbnVtYmVyLCB6OiBudW1iZXIsIHlhdzogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS54ID0geDtcbiAgICB0aGlzLnN0YXRlLnogPSB6O1xuICAgIHRoaXMuc3RhdGUueWF3ID0geWF3O1xuICAgIHRoaXMuc3RhdGUuc3BlZWQgPSAwO1xuICAgIHRoaXMudXBkYXRlU3VyZmFjZUFuZEJheSgpO1xuICB9XG5cbiAgcHVibGljIHN0ZXAoZHQ6IG51bWJlciwgaW5wdXQ6IElucHV0U3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcbiAgICBjb25zdCB2ID0gdGhpcy52ZWhpY2xlO1xuXG4gICAgLy8gVXBkYXRlIGNvbnRhY3QgZmxhc2ggJiBjb29sZG93bnNcbiAgICBpZiAocy5jb250YWN0Rmxhc2ggPiAwKSBzLmNvbnRhY3RGbGFzaCA9IE1hdGgubWF4KDAsIHMuY29udGFjdEZsYXNoIC0gZHQgKiAyLjIpO1xuICAgIGZvciAoY29uc3QgW2lkLCByZW1dIG9mIHRoaXMuY29udGFjdENvb2xkb3ducy5lbnRyaWVzKCkpIHtcbiAgICAgIGlmIChyZW0gLSBkdCA8PSAwKSB0aGlzLmNvbnRhY3RDb29sZG93bnMuZGVsZXRlKGlkKTtcbiAgICAgIGVsc2UgdGhpcy5jb250YWN0Q29vbGRvd25zLnNldChpZCwgcmVtIC0gZHQpO1xuICAgIH1cblxuICAgIHMudGhyb3R0bGUgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBpbnB1dC50aHJvdHRsZSkpO1xuICAgIHMuYnJha2UgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBpbnB1dC5icmFrZSkpO1xuICAgIHMuY2x1dGNoID0gcy50cmFuc21pc3Npb24gPT09ICdtYW51YWwnID8gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgaW5wdXQuY2x1dGNoKSkgOiAwO1xuXG4gICAgLy8gMS4gU3RlZXJpbmcgYW5nbGUgdXBkYXRlICh3aGVlbCB0dXJucyBzbW9vdGhseSwgTkVWRVIgdGVsZXBvcnRzIGNoYXNzaXMgd2hlbiBzdG9wcGVkISlcbiAgICBjb25zdCBzdGVlclJhdGUgPSAyLjY7IC8vIHJhZC9zIGxvY2stdG8tbG9jayBmZWVsXG4gICAgaWYgKGlucHV0LndoZWVsVGFyZ2V0ICE9PSBudWxsKSB7XG4gICAgICBjb25zdCB0YXJnZXRBbmdsZSA9IE1hdGgubWF4KC0xLCBNYXRoLm1pbigxLCBpbnB1dC53aGVlbFRhcmdldCkpICogdi5tYXhTdGVlclJhZDtcbiAgICAgIGNvbnN0IGRpZmYgPSB0YXJnZXRBbmdsZSAtIHMuc3RlZXJBbmdsZTtcbiAgICAgIGNvbnN0IG1heERlbHRhID0gc3RlZXJSYXRlICogMS42ICogZHQ7XG4gICAgICBzLnN0ZWVyQW5nbGUgKz0gTWF0aC5tYXgoLW1heERlbHRhLCBNYXRoLm1pbihtYXhEZWx0YSwgZGlmZikpO1xuICAgIH0gZWxzZSBpZiAoTWF0aC5hYnMoaW5wdXQuc3RlZXJJbnB1dCkgPiAwLjAxKSB7XG4gICAgICBzLnN0ZWVyQW5nbGUgKz0gaW5wdXQuc3RlZXJJbnB1dCAqIHN0ZWVyUmF0ZSAqIGR0O1xuICAgICAgcy5zdGVlckFuZ2xlID0gTWF0aC5tYXgoLXYubWF4U3RlZXJSYWQsIE1hdGgubWluKHYubWF4U3RlZXJSYWQsIHMuc3RlZXJBbmdsZSkpO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBHZW50bGUgc2VsZi1jZW50ZXJpbmcgT05MWSB3aGlsZSByb2xsaW5nIChyZWFsaXN0aWMgY2FzdGVyIHRyYWlsISlcbiAgICAgIGNvbnN0IHJvbGxpbmdGYWN0b3IgPSBNYXRoLm1pbigxLCBNYXRoLmFicyhzLnNwZWVkKSAvIDIuMik7XG4gICAgICBpZiAocm9sbGluZ0ZhY3RvciA+IDAuMDIpIHtcbiAgICAgICAgY29uc3QgcmVjZW50ZXIgPSAxLjkgKiByb2xsaW5nRmFjdG9yICogZHQ7XG4gICAgICAgIGlmIChNYXRoLmFicyhzLnN0ZWVyQW5nbGUpIDw9IHJlY2VudGVyKSBzLnN0ZWVyQW5nbGUgPSAwO1xuICAgICAgICBlbHNlIHMuc3RlZXJBbmdsZSAtPSBNYXRoLnNpZ24ocy5zdGVlckFuZ2xlKSAqIHJlY2VudGVyO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDIuIFNsb3BlIGdyYXZpdHkgY29tcG9uZW50IGFsb25nIHZlaGljbGUgZm9yd2FyZCBheGlzICgtc2luKHlhdyksIC1jb3MoeWF3KSlcbiAgICAvLyBHcm91bmQgaGVpZ2h0IHkgPSAteiAqIHNsb3BlR3JhZGUuIFN0ZWVwZXN0IHVwaGlsbCBpcyAtWi5cbiAgICAvLyBVcGhpbGwgY29tcG9uZW50IG9mIHZlaGljbGUgZm9yd2FyZCB2ZWN0b3IgPSBjb3MoeWF3KS5cbiAgICAvLyBEb3duaGlsbCBhY2NlbGVyYXRpb24gYWxvbmcgdmVoaWNsZSBmb3J3YXJkID0gLWcgKiBzaW4oYXRhbihzbG9wZUdyYWRlKSkgKiBjb3MoeWF3KS5cbiAgICBjb25zdCBzbG9wZVNpbiA9IHRoaXMuY2hhbGxlbmdlLnNsb3BlR3JhZGUgLyBNYXRoLnNxcnQoMSArIHRoaXMuY2hhbGxlbmdlLnNsb3BlR3JhZGUgKiB0aGlzLmNoYWxsZW5nZS5zbG9wZUdyYWRlKTtcbiAgICBjb25zdCBzbG9wZUFjY2VsID0gLTkuODEgKiBzbG9wZVNpbiAqIE1hdGguY29zKHMueWF3KTtcblxuICAgIC8vIDMuIERyaXZldHJhaW4gdG9ycXVlICYgUlBNXG4gICAgbGV0IGRyaXZlQWNjZWwgPSAwO1xuICAgIGNvbnN0IGlzQXV0b1BhcmsgPSBzLnRyYW5zbWlzc2lvbiA9PT0gJ2F1dG8nICYmIHMuZ2VhciA9PT0gJ1AnO1xuXG4gICAgaWYgKHMudHJhbnNtaXNzaW9uID09PSAnYXV0bycpIHtcbiAgICAgIHMuc3RhbGxlZCA9IGZhbHNlO1xuICAgICAgY29uc3QgZ2VhciA9IHMuZ2VhciBhcyBBdXRvR2VhcjtcbiAgICAgIGlmIChnZWFyID09PSAnRCcpIHtcbiAgICAgICAgLy8gUmVhbGlzdGljIGF1dG9tYXRpYyBjcmVlcCArIHRocm90dGxlXG4gICAgICAgIGNvbnN0IGNyZWVwID0gcy5oYW5kYnJha2UgPyAwIDogMS4wNSAqIE1hdGgubWF4KDAsIDEgLSBzLnNwZWVkIC8gMS45KTtcbiAgICAgICAgY29uc3Qgc3BlZWRMaW0gPSBNYXRoLm1heCgwLCAxIC0gcy5zcGVlZCAvIHYubWF4Rm9yd2FyZFNwZWVkKTtcbiAgICAgICAgZHJpdmVBY2NlbCA9IChjcmVlcCArIHMudGhyb3R0bGUgKiB2LmFjY2VsRm9yY2UpICogc3BlZWRMaW07XG4gICAgICAgIHMucnBtID0gODIwICsgTWF0aC5hYnMocy5zcGVlZCkgKiAyNjAgKyBzLnRocm90dGxlICogMTgwMDtcbiAgICAgIH0gZWxzZSBpZiAoZ2VhciA9PT0gJ1InKSB7XG4gICAgICAgIGNvbnN0IGNyZWVwID0gcy5oYW5kYnJha2UgPyAwIDogLTAuOTIgKiBNYXRoLm1heCgwLCAxIC0gTWF0aC5hYnMocy5zcGVlZCkgLyAxLjQ1KTtcbiAgICAgICAgY29uc3Qgc3BlZWRMaW0gPSBNYXRoLm1heCgwLCAxIC0gTWF0aC5hYnMocy5zcGVlZCkgLyB2Lm1heFJldmVyc2VTcGVlZCk7XG4gICAgICAgIGRyaXZlQWNjZWwgPSAoY3JlZXAgLSBzLnRocm90dGxlICogdi5hY2NlbEZvcmNlICogMC43MikgKiBzcGVlZExpbTtcbiAgICAgICAgcy5ycG0gPSA4NDAgKyBNYXRoLmFicyhzLnNwZWVkKSAqIDMyMCArIHMudGhyb3R0bGUgKiAxNjUwO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gUCBvciBOXG4gICAgICAgIGRyaXZlQWNjZWwgPSAwO1xuICAgICAgICBzLnJwbSA9IDgwMCArIHMudGhyb3R0bGUgKiAyNjAwO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICAvLyBHZW51aW5lIE1hbnVhbCBUcmFuc21pc3Npb24gd2l0aCBwcm9ncmVzc2l2ZSBjbHV0Y2ggYml0ZSAmIHN0YWxsXG4gICAgICBjb25zdCBnZWFyID0gcy5nZWFyIGFzIE1hbnVhbEdlYXI7XG4gICAgICBjb25zdCByYXRpbyA9IE1BTlVBTF9SQVRJT1NbZ2Vhcl07XG5cbiAgICAgIGlmIChzLnN0YWxsZWQpIHtcbiAgICAgICAgcy5ycG0gPSBNYXRoLm1heCgwLCBzLnJwbSAtIDE4MDAgKiBkdCk7XG4gICAgICAgIGRyaXZlQWNjZWwgPSAwO1xuICAgICAgfSBlbHNlIGlmIChnZWFyID09PSAnTicgfHwgcmF0aW8gPT09IDApIHtcbiAgICAgICAgY29uc3QgdGFyZ2V0UnBtID0gODUwICsgcy50aHJvdHRsZSAqIDM4MDA7XG4gICAgICAgIHMucnBtICs9ICh0YXJnZXRScG0gLSBzLnJwbSkgKiBNYXRoLm1pbigxLCBkdCAqIDgpO1xuICAgICAgICBkcml2ZUFjY2VsID0gMDtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIENsdXRjaCBlbmdhZ2VtZW50OiAwID0gZnVsbHkgcHJlc3NlZCAoZGlzZW5nYWdlZCksIDEgPSBmdWxseSByZWxlYXNlZCAoZW5nYWdlZClcbiAgICAgICAgY29uc3QgcGVkYWxSZWxlYXNlID0gMSAtIHMuY2x1dGNoO1xuICAgICAgICAvLyBCaXRlIHpvbmU6IFswLjIyLi4wLjc4XSBpbiBmb3JnaXZpbmcgbW9kZSwgWzAuMzAuLjAuNzJdIGluIHN0YW5kYXJkIG1vZGVcbiAgICAgICAgY29uc3QgYml0ZVN0YXJ0ID0gcy5mb3JnaXZpbmdDbHV0Y2ggPyAwLjE4IDogMC4yODtcbiAgICAgICAgY29uc3QgYml0ZUVuZCA9IHMuZm9yZ2l2aW5nQ2x1dGNoID8gMC43OCA6IDAuNzI7XG4gICAgICAgIGNvbnN0IGVuZ2FnZW1lbnQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCAocGVkYWxSZWxlYXNlIC0gYml0ZVN0YXJ0KSAvIChiaXRlRW5kIC0gYml0ZVN0YXJ0KSkpO1xuXG4gICAgICAgIC8vIFdoZWVsLXJlZmxlY3RlZCBlbmdpbmUgUlBNIGF0IGN1cnJlbnQgc3BlZWRcbiAgICAgICAgY29uc3QgZGlyID0gTWF0aC5zaWduKHJhdGlvKTtcbiAgICAgICAgY29uc3QgYWJzUmF0aW8gPSBNYXRoLmFicyhyYXRpbyk7XG4gICAgICAgIGNvbnN0IHdoZWVsUnBtID0gTWF0aC5tYXgoMCwgcy5zcGVlZCAqIGRpciAqIGFic1JhdGlvICogMTQ1KTtcbiAgICAgICAgY29uc3QgZnJlZVJwbSA9IDg1MCArIHMudGhyb3R0bGUgKiA0MjAwO1xuXG4gICAgICAgIC8vIEJsZW5kZWQgUlBNIHVuZGVyIGNsdXRjaCBzbGlwXG4gICAgICAgIGNvbnN0IHRhcmdldFJwbSA9IGZyZWVScG0gKiAoMSAtIGVuZ2FnZW1lbnQgKiAwLjg4KSArIHdoZWVsUnBtICogKGVuZ2FnZW1lbnQgKiAwLjg4KTtcbiAgICAgICAgLy8gQW50aS1zdGFsbCBpZGxlIGdvdmVybm9yIChzdHJvbmdlciBpbiBmb3JnaXZpbmcgcHJhY3RpY2UgbW9kZSwgc3RpbGwgc3RhbGxzIGlmIGR1bXBlZCEpXG4gICAgICAgIGNvbnN0IGlkbGVUb3JxdWUgPSBzLmZvcmdpdmluZ0NsdXRjaCA/IDEuMzUgOiAwLjc4O1xuICAgICAgICBjb25zdCBsb2FkRHJhZyA9IGVuZ2FnZW1lbnQgKiBNYXRoLm1heCgwLCAxIC0gTWF0aC5hYnMocy5zcGVlZCkgLyAyLjIpICogKHMuaGFuZGJyYWtlIHx8IHMuYnJha2UgPiAwLjM1ID8gMi4xIDogMS4wKTtcblxuICAgICAgICBzLnJwbSArPSAodGFyZ2V0UnBtIC0gcy5ycG0pICogTWF0aC5taW4oMSwgZHQgKiA3LjUpO1xuICAgICAgICAvLyBJZiBjbHV0Y2ggaXMgZW5nYWdlZCBzdHJvbmdseSBhdCBuZWFyLXplcm8gc3BlZWQgd2l0aCBpbnN1ZmZpY2llbnQgdGhyb3R0bGUgKG9yIGJyYWtpbmcgdG8gYSBoYWx0KVxuICAgICAgICBpZiAoZW5nYWdlbWVudCA+IDAuNjUgJiYgTWF0aC5hYnMocy5zcGVlZCkgPCAwLjc1KSB7XG4gICAgICAgICAgY29uc3QgdGhyb3R0bGVTdXBwb3J0ID0gcy50aHJvdHRsZSAqIChzLmZvcmdpdmluZ0NsdXRjaCA/IDE0MDAgOiAxMDUwKTtcbiAgICAgICAgICBjb25zdCBzdGFsbFB1bGwgPSAoZW5nYWdlbWVudCAtIDAuNTUpICogKHMuZm9yZ2l2aW5nQ2x1dGNoID8gOTUwIDogMTM4MCkgKiBsb2FkRHJhZyAtIHRocm90dGxlU3VwcG9ydDtcbiAgICAgICAgICBpZiAoc3RhbGxQdWxsID4gMCkge1xuICAgICAgICAgICAgcy5ycG0gLT0gc3RhbGxQdWxsICogZHQ7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHMucnBtIDwgNDUwKSB7XG4gICAgICAgICAgcy5zdGFsbGVkID0gdHJ1ZTtcbiAgICAgICAgICBzLnJwbSA9IDA7XG4gICAgICAgICAgdGhpcy5jYWxsYmFja3Mub25TdGFsbD8uKCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgLy8gQ29tcHV0ZSBmb3J3YXJkL3JldmVyc2UgZHJpdmUgYWNjZWxlcmF0aW9uIHRocm91Z2ggY2x1dGNoIGVuZ2FnZW1lbnRcbiAgICAgICAgICBjb25zdCBtYXhHZWFyU3BlZWQgPSAoZGlyID4gMCA/IHYubWF4Rm9yd2FyZFNwZWVkIDogdi5tYXhSZXZlcnNlU3BlZWQpICogKDMuNCAvIGFic1JhdGlvKTtcbiAgICAgICAgICBjb25zdCBjYXBwZWRNYXggPSBNYXRoLm1pbihkaXIgPiAwID8gdi5tYXhGb3J3YXJkU3BlZWQgOiB2Lm1heFJldmVyc2VTcGVlZCwgbWF4R2VhclNwZWVkKTtcbiAgICAgICAgICBjb25zdCBzcGVlZFJhdGlvID0gTWF0aC5hYnMocy5zcGVlZCkgLyBNYXRoLm1heCgwLjUsIGNhcHBlZE1heCk7XG4gICAgICAgICAgY29uc3Qgc3BlZWRMaW0gPSBNYXRoLm1heCgwLCAxIC0gc3BlZWRSYXRpbyk7XG4gICAgICAgICAgY29uc3QgdG9ycXVlID0gKGlkbGVUb3JxdWUgKiAocy5ycG0gPiA2NTAgPyAxIDogMC40KSArIHMudGhyb3R0bGUgKiB2LmFjY2VsRm9yY2UgKiAoYWJzUmF0aW8gLyAzLjApKSAqIGVuZ2FnZW1lbnQ7XG4gICAgICAgICAgZHJpdmVBY2NlbCA9IGRpciAqIHRvcnF1ZSAqIHNwZWVkTGltO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNC4gQnJha2luZywgcm9sbGluZyBkcmFnLCBoYW5kYnJha2UgJiBQYXJrIHBhd2xcbiAgICBsZXQgbmV0QWNjZWwgPSBkcml2ZUFjY2VsICsgc2xvcGVBY2NlbDtcbiAgICBjb25zdCBicmFrZURlY2VsID0gcy5icmFrZSAqIHYuYnJha2VGb3JjZSArIChzLmhhbmRicmFrZSA/IHYuYnJha2VGb3JjZSAqIDEuMTUgOiAwKSArIChpc0F1dG9QYXJrID8gdi5icmFrZUZvcmNlICogMS40IDogMCk7XG4gICAgY29uc3Qgcm9sbGluZ0RyYWcgPSAwLjQ1ICsgMC4wNCAqIE1hdGguYWJzKHMuc3BlZWQpO1xuXG4gICAgLy8gQXBwbHkgZHJpdmUgKyBzbG9wZSBmaXJzdFxuICAgIGxldCBuZXh0U3BlZWQgPSBzLnNwZWVkICsgbmV0QWNjZWwgKiBkdDtcblxuICAgIC8vIEFwcGx5IHJlc2lzdGl2ZSBicmFraW5nICYgZHJhZyBvcHBvc2luZyBtb3Rpb24gKGFuZCBob2xkaW5nIHN0YXRpYyBvbiBzbG9wZXMhKVxuICAgIGNvbnN0IHRvdGFsUmVzaXN0ID0gKGJyYWtlRGVjZWwgKyByb2xsaW5nRHJhZykgKiBkdDtcbiAgICBpZiAoTWF0aC5hYnMobmV4dFNwZWVkKSA8PSB0b3RhbFJlc2lzdCkge1xuICAgICAgbmV4dFNwZWVkID0gMDtcbiAgICB9IGVsc2Uge1xuICAgICAgbmV4dFNwZWVkIC09IE1hdGguc2lnbihuZXh0U3BlZWQpICogdG90YWxSZXNpc3Q7XG4gICAgfVxuXG4gICAgLy8gQ2xhbXAgdG9wIHNwZWVkc1xuICAgIG5leHRTcGVlZCA9IE1hdGgubWF4KC12Lm1heFJldmVyc2VTcGVlZCwgTWF0aC5taW4odi5tYXhGb3J3YXJkU3BlZWQsIG5leHRTcGVlZCkpO1xuICAgIHMuc3BlZWQgPSBuZXh0U3BlZWQ7XG5cbiAgICAvLyA1LiBBY2tlcm1hbm4gYmljeWNsZSBraW5lbWF0aWNzIChTVFJJQ1RMWSBwcm9wb3J0aW9uYWwgdG8gZGlzdGFuY2UgdHJhdmVsZWQgZHMgPSBzcGVlZCAqIGR0ISlcbiAgICAvLyBXaGVuIHNwZWVkID09PSAwLCBkcyA9PT0gMCA9PiBkeWF3ID09PSAwIChOTyBzdGVlcmluZy13aGlsZS1zdG9wcGVkIHRlbGVwb3J0ISlcbiAgICBjb25zdCBkcyA9IHMuc3BlZWQgKiBkdDtcbiAgICBpZiAoTWF0aC5hYnMoZHMpID4gMWUtNikge1xuICAgICAgY29uc3QgYW5ndWxhclJhdGUgPSBNYXRoLnRhbihzLnN0ZWVyQW5nbGUpIC8gdi53aGVlbGJhc2U7XG4gICAgICBjb25zdCBkeWF3ID0gZHMgKiBhbmd1bGFyUmF0ZTtcbiAgICAgIGNvbnN0IG1pZFlhdyA9IHMueWF3ICsgZHlhdyAqIDAuNTtcbiAgICAgIHMueCArPSAtTWF0aC5zaW4obWlkWWF3KSAqIGRzO1xuICAgICAgcy56ICs9IC1NYXRoLmNvcyhtaWRZYXcpICogZHM7XG4gICAgICBzLnlhdyA9IG5vcm1hbGl6ZUFuZ2xlKHMueWF3ICsgZHlhdyk7XG4gICAgICBzLndoZWVsU3BpbiArPSBkcyAvIDAuMzQ7XG4gICAgfVxuXG4gICAgLy8gNi4gUmVzb2x2ZSBjb2xsaXNpb25zIGFnYWluc3QgYWxsIG9ic3RhY2xlcyAmIGxvdCBib3VuZHNcbiAgICB0aGlzLnJlc29sdmVDb2xsaXNpb25zKCk7XG5cbiAgICAvLyA3LiBVcGRhdGUgZ3JvdW5kIGVsZXZhdGlvbiwgc2xvcGUgcGl0Y2gvcm9sbCwgYW5kIDQtY29ybmVyIGxlZ2FsIGJheSBjaGVja1xuICAgIHRoaXMudXBkYXRlU3VyZmFjZUFuZEJheSgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZXNvbHZlQ29sbGlzaW9ucygpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcbiAgICBjb25zdCB2ID0gdGhpcy52ZWhpY2xlO1xuICAgIGNvbnN0IGJvdW5kcyA9IHRoaXMuY2hhbGxlbmdlLmxvdEJvdW5kcztcblxuICAgIC8vIENsYW1wIHRvIG91dGVyIGxvdCBib3VuZHMgc29mdGx5XG4gICAgY29uc3QgbWFyZ2luID0gTWF0aC5taW4odi53aWR0aCwgdi5sZW5ndGgpICogMC40NTtcbiAgICBpZiAocy54IDwgYm91bmRzLm1pblggKyBtYXJnaW4pIHtcbiAgICAgIHMueCA9IGJvdW5kcy5taW5YICsgbWFyZ2luO1xuICAgICAgcy5zcGVlZCAqPSAtMC4xO1xuICAgIH0gZWxzZSBpZiAocy54ID4gYm91bmRzLm1heFggLSBtYXJnaW4pIHtcbiAgICAgIHMueCA9IGJvdW5kcy5tYXhYIC0gbWFyZ2luO1xuICAgICAgcy5zcGVlZCAqPSAtMC4xO1xuICAgIH1cbiAgICBpZiAocy56IDwgYm91bmRzLm1pblogKyBtYXJnaW4pIHtcbiAgICAgIHMueiA9IGJvdW5kcy5taW5aICsgbWFyZ2luO1xuICAgICAgcy5zcGVlZCAqPSAtMC4xO1xuICAgIH0gZWxzZSBpZiAocy56ID4gYm91bmRzLm1heFogLSBtYXJnaW4pIHtcbiAgICAgIHMueiA9IGJvdW5kcy5tYXhaIC0gbWFyZ2luO1xuICAgICAgcy5zcGVlZCAqPSAtMC4xO1xuICAgIH1cblxuICAgIC8vIEV4YWN0IFNBVCBPQkIgY2hlY2sgYWdhaW5zdCBldmVyeSBvYnN0YWNsZVxuICAgIGZvciAoY29uc3Qgb2JzIG9mIHRoaXMuY2hhbGxlbmdlLm9ic3RhY2xlcykge1xuICAgICAgY29uc3QgY2FyUG9seSA9IGdldEJveENvcm5lcnMyRChzLngsIHMueiwgdi53aWR0aCAqIDAuOTYsIHYubGVuZ3RoICogMC45Nywgcy55YXcpO1xuICAgICAgY29uc3Qgb2JzUG9seSA9IGdldEJveENvcm5lcnMyRChvYnMueCwgb2JzLnosIG9icy53aWR0aCwgb2JzLmxlbmd0aCwgb2JzLnlhdyk7XG4gICAgICBjb25zdCBtdHYgPSBzYXRNVFYoY2FyUG9seSwgb2JzUG9seSk7XG4gICAgICBpZiAobXR2ICYmIG10di5kZXB0aCA+IDAuMDAyKSB7XG4gICAgICAgIHMueCArPSBtdHYueDtcbiAgICAgICAgcy56ICs9IG10di56O1xuICAgICAgICBjb25zdCBpbXBhY3RTcGVlZCA9IE1hdGguYWJzKHMuc3BlZWQpO1xuICAgICAgICAvLyBEYW1wIHNwZWVkIGFsb25nIGltcGFjdFxuICAgICAgICBzLnNwZWVkICo9IC0wLjEyO1xuICAgICAgICBpZiAoTWF0aC5hYnMocy5zcGVlZCkgPCAwLjE1KSBzLnNwZWVkID0gMDtcblxuICAgICAgICBpZiAoIXRoaXMuY29udGFjdENvb2xkb3ducy5oYXMob2JzLmlkKSkge1xuICAgICAgICAgIHRoaXMuY29udGFjdENvb2xkb3ducy5zZXQob2JzLmlkLCAwLjc1KTtcbiAgICAgICAgICBzLmNvbnRhY3RzICs9IDE7XG4gICAgICAgICAgcy5sYXN0Q29udGFjdElkID0gb2JzLmlkO1xuICAgICAgICAgIHMuY29udGFjdEZsYXNoID0gMS4wO1xuICAgICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uQ29udGFjdD8uKG9icy5pZCwgaW1wYWN0U3BlZWQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVTdXJmYWNlQW5kQmF5KCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlO1xuICAgIGNvbnN0IHYgPSB0aGlzLnZlaGljbGU7XG4gICAgY29uc3QgYmF5ID0gdGhpcy5jaGFsbGVuZ2UuYmF5O1xuXG4gICAgLy8gR3JvdW5kIGhlaWdodCAmIHNsb3BlIHBpdGNoL3JvbGxcbiAgICBzLnkgPSBnZXRHcm91bmRIZWlnaHQodGhpcy5jaGFsbGVuZ2UsIHMueCwgcy56KTtcbiAgICBpZiAoTWF0aC5hYnModGhpcy5jaGFsbGVuZ2Uuc2xvcGVHcmFkZSkgPiAxZS00KSB7XG4gICAgICBjb25zdCBncmFkZUFuZ2xlID0gTWF0aC5hdGFuKHRoaXMuY2hhbGxlbmdlLnNsb3BlR3JhZGUpO1xuICAgICAgLy8gV2hlbiB5YXc9MCAoZmFjaW5nIC1aIHVwaGlsbCksIG5vc2UgcGl0Y2hlcyBVUCAoK3BpdGNoIGFyb3VuZCBsb2NhbCBYKVxuICAgICAgcy5waXRjaCA9IGdyYWRlQW5nbGUgKiBNYXRoLmNvcyhzLnlhdyk7XG4gICAgICBzLnJvbGwgPSAtZ3JhZGVBbmdsZSAqIE1hdGguc2luKHMueWF3KTtcbiAgICB9IGVsc2Uge1xuICAgICAgcy5waXRjaCA9IDA7XG4gICAgICBzLnJvbGwgPSAwO1xuICAgIH1cblxuICAgIC8vIENoZWNrIGFsbCA0IGNvcm5lcnMgb2YgdGhlIHZlaGljbGUgaW5zaWRlIGxlZ2FsIGJheSBib3VuZGFyaWVzXG4gICAgY29uc3QgY2FyQ29ybmVycyA9IGdldEJveENvcm5lcnMyRChzLngsIHMueiwgdi53aWR0aCwgdi5sZW5ndGgsIHMueWF3KTtcbiAgICBjb25zdCBmeCA9IC1NYXRoLnNpbihiYXkueWF3KTtcbiAgICBjb25zdCBmeiA9IC1NYXRoLmNvcyhiYXkueWF3KTtcbiAgICBjb25zdCByeCA9IE1hdGguY29zKGJheS55YXcpO1xuICAgIGNvbnN0IHJ6ID0gLU1hdGguc2luKGJheS55YXcpO1xuICAgIGNvbnN0IGhhbGZXID0gYmF5LndpZHRoICogMC41O1xuICAgIGNvbnN0IGhhbGZMID0gYmF5Lmxlbmd0aCAqIDAuNTtcblxuICAgIGxldCBpbkNvdW50ID0gMDtcbiAgICBjb25zdCBmbGFnczogW2Jvb2xlYW4sIGJvb2xlYW4sIGJvb2xlYW4sIGJvb2xlYW5dID0gW2ZhbHNlLCBmYWxzZSwgZmFsc2UsIGZhbHNlXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykge1xuICAgICAgY29uc3QgZHggPSBjYXJDb3JuZXJzW2ldLnggLSBiYXkueDtcbiAgICAgIGNvbnN0IGR6ID0gY2FyQ29ybmVyc1tpXS56IC0gYmF5Lno7XG4gICAgICBjb25zdCBsb2NhbFJpZ2h0ID0gZHggKiByeCArIGR6ICogcno7XG4gICAgICBjb25zdCBsb2NhbEZ3ZCA9IGR4ICogZnggKyBkeiAqIGZ6O1xuICAgICAgY29uc3QgaW5zaWRlID0gTWF0aC5hYnMobG9jYWxSaWdodCkgPD0gaGFsZlcgJiYgTWF0aC5hYnMobG9jYWxGd2QpIDw9IGhhbGZMO1xuICAgICAgZmxhZ3NbaV0gPSBpbnNpZGU7XG4gICAgICBpZiAoaW5zaWRlKSBpbkNvdW50Kys7XG4gICAgfVxuICAgIHMuY29ybmVyc0luQmF5ID0gZmxhZ3M7XG4gICAgcy5hbGxDb3JuZXJzSW4gPSBpbkNvdW50ID09PSA0O1xuXG4gICAgLy8gSGVhZGluZyBlcnJvciAoZGVnKVxuICAgIGxldCBlcnJSYWQgPSBNYXRoLmFicyhub3JtYWxpemVBbmdsZShzLnlhdyAtIGJheS55YXcpKTtcbiAgICBpZiAoYmF5LmFueURpcmVjdGlvbikge1xuICAgICAgY29uc3QgYWx0RXJyID0gTWF0aC5hYnMobm9ybWFsaXplQW5nbGUocy55YXcgLSAoYmF5LnlhdyArIE1hdGguUEkpKSk7XG4gICAgICBlcnJSYWQgPSBNYXRoLm1pbihlcnJSYWQsIGFsdEVycik7XG4gICAgfVxuICAgIHMuaGVhZGluZ0VyckRlZyA9IChlcnJSYWQgKiAxODApIC8gTWF0aC5QSTtcblxuICAgIC8vIENlbnRlciBlcnJvciAobSlcbiAgICBzLmNlbnRlckVyck0gPSBNYXRoLmh5cG90KHMueCAtIGJheS54LCBzLnogLSBiYXkueik7XG5cbiAgICAvLyBBY2N1cmFjeSBzY29yZSAwLi4xMDBcbiAgICBjb25zdCBoZWFkaW5nU2NvcmUgPSBNYXRoLm1heCgwLCAxIC0gcy5oZWFkaW5nRXJyRGVnIC8gMTYpO1xuICAgIGNvbnN0IGNlbnRlclNjb3JlID0gTWF0aC5tYXgoMCwgMSAtIHMuY2VudGVyRXJyTSAvIDEuMik7XG4gICAgY29uc3QgY29ybmVyUmF0aW8gPSBpbkNvdW50IC8gNDtcbiAgICBzLmFjY3VyYWN5UGN0ID0gTWF0aC5yb3VuZCgoaGVhZGluZ1Njb3JlICogMC40NSArIGNlbnRlclNjb3JlICogMC4zNSArIGNvcm5lclJhdGlvICogMC4yKSAqIDEwMCk7XG5cbiAgICAvLyBMZWdhbCBQYXJrIFJlYWR5IGNoZWNrOlxuICAgIC8vIDEuIEFsbCA0IGNvcm5lcnMgaW5zaWRlIGJheVxuICAgIC8vIDIuIEFsaWduZWQgPD0gMTMgZGVncmVlc1xuICAgIC8vIDMuIFN0YXRpb25hcnkgKHxzcGVlZHwgPCAwLjA4IG0vcylcbiAgICAvLyA0LiBIYW5kYnJha2UgZW5nYWdlZCBPUiBBdXRvIGluICdQJ1xuICAgIGNvbnN0IHBhcmtlZFNlY3VyZWQgPSBzLmhhbmRicmFrZSB8fCAocy50cmFuc21pc3Npb24gPT09ICdhdXRvJyAmJiBzLmdlYXIgPT09ICdQJyk7XG4gICAgcy5wYXJrUmVhZHkgPSBzLmFsbENvcm5lcnNJbiAmJiBzLmhlYWRpbmdFcnJEZWcgPD0gMTMgJiYgTWF0aC5hYnMocy5zcGVlZCkgPCAwLjA4ICYmIHBhcmtlZFNlY3VyZWQ7XG4gIH1cblxuICBwdWJsaWMgY29tcHV0ZU1lZGFsKCk6IE1lZGFsIHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcbiAgICBpZiAoIXMucGFya1JlYWR5KSByZXR1cm4gJ25vbmUnO1xuICAgIGlmIChzLmNvbnRhY3RzID09PSAwICYmIHMuYWNjdXJhY3lQY3QgPj0gODIpIHJldHVybiAnZ29sZCc7XG4gICAgaWYgKHMuY29udGFjdHMgPD0gMSAmJiBzLmFjY3VyYWN5UGN0ID49IDYyKSByZXR1cm4gJ3NpbHZlcic7XG4gICAgcmV0dXJuICdicm9uemUnO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgU2F2ZURhdGEgfSBmcm9tICcuL3R5cGVzJztcblxuY29uc3QgU0FWRV9LRVkgPSAnaGtfcGFya2luZ19kaWFyeV92MSc7XG5cbmV4cG9ydCBjb25zdCBERUZBVUxUX1NBVkU6IFNhdmVEYXRhID0ge1xuICBzY2hlbWFWZXJzaW9uOiAxLFxuICBsYW5nOiAnemgnLFxuICB0cmFuc21pc3Npb246ICdhdXRvJyxcbiAgZm9yZ2l2aW5nQ2x1dGNoOiB0cnVlLFxuICBtdXRlZDogZmFsc2UsXG4gIG1lZGFsczoge30sXG4gIGJlc3RBY2N1cmFjeToge30sXG4gIGxhc3RDaGFsbGVuZ2VJZDogJ2xva19mdV8xJyxcbn07XG5cbmNvbnN0IG1lbUZhbGxiYWNrID0gbmV3IE1hcDxzdHJpbmcsIHVua25vd24+KCk7XG5cbmZ1bmN0aW9uIGNsb25lRGVmYXVsdCgpOiBTYXZlRGF0YSB7XG4gIHJldHVybiB7XG4gICAgLi4uREVGQVVMVF9TQVZFLFxuICAgIG1lZGFsczoge30sXG4gICAgYmVzdEFjY3VyYWN5OiB7fSxcbiAgfTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTYXZlKCk6IFByb21pc2U8U2F2ZURhdGE+IHtcbiAgdHJ5IHtcbiAgICBjb25zdCBzdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gICAgbGV0IHJhdzogdW5rbm93biA9IG51bGw7XG4gICAgaWYgKHN0b3JhZ2UpIHtcbiAgICAgIHJhdyA9IGF3YWl0IFByb21pc2UucmFjZShbXG4gICAgICAgIHN0b3JhZ2UuZ2V0PFNhdmVEYXRhPihTQVZFX0tFWSwgdW5kZWZpbmVkKSxcbiAgICAgICAgbmV3IFByb21pc2U8bnVsbD4oKHJlc29sdmUpID0+IHNldFRpbWVvdXQoKCkgPT4gcmVzb2x2ZShudWxsKSwgNjAwKSksXG4gICAgICBdKTtcbiAgICB9IGVsc2UgaWYgKG1lbUZhbGxiYWNrLmhhcyhTQVZFX0tFWSkpIHtcbiAgICAgIHJhdyA9IG1lbUZhbGxiYWNrLmdldChTQVZFX0tFWSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHN0ciA9IHdpbmRvdy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbShTQVZFX0tFWSk7XG4gICAgICAgIGlmIChzdHIpIHJhdyA9IEpTT04ucGFyc2Uoc3RyKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBTYW5kYm94ZWQgaWZyYW1lIHdpdGhvdXQgbG9jYWxTdG9yYWdlXG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKCFyYXcgfHwgdHlwZW9mIHJhdyAhPT0gJ29iamVjdCcpIHJldHVybiBjbG9uZURlZmF1bHQoKTtcbiAgICBjb25zdCBvYmogPSByYXcgYXMgUGFydGlhbDxTYXZlRGF0YT47XG4gICAgcmV0dXJuIHtcbiAgICAgIC4uLmNsb25lRGVmYXVsdCgpLFxuICAgICAgbGFuZzogb2JqLmxhbmcgPT09ICdlbicgPyAnZW4nIDogJ3poJyxcbiAgICAgIHRyYW5zbWlzc2lvbjogb2JqLnRyYW5zbWlzc2lvbiA9PT0gJ21hbnVhbCcgPyAnbWFudWFsJyA6ICdhdXRvJyxcbiAgICAgIGZvcmdpdmluZ0NsdXRjaDogdHlwZW9mIG9iai5mb3JnaXZpbmdDbHV0Y2ggPT09ICdib29sZWFuJyA/IG9iai5mb3JnaXZpbmdDbHV0Y2ggOiB0cnVlLFxuICAgICAgbXV0ZWQ6IEJvb2xlYW4ob2JqLm11dGVkKSxcbiAgICAgIG1lZGFsczogb2JqLm1lZGFscyAmJiB0eXBlb2Ygb2JqLm1lZGFscyA9PT0gJ29iamVjdCcgPyB7IC4uLm9iai5tZWRhbHMgfSA6IHt9LFxuICAgICAgYmVzdEFjY3VyYWN5OlxuICAgICAgICBvYmouYmVzdEFjY3VyYWN5ICYmIHR5cGVvZiBvYmouYmVzdEFjY3VyYWN5ID09PSAnb2JqZWN0JyA/IHsgLi4ub2JqLmJlc3RBY2N1cmFjeSB9IDoge30sXG4gICAgICBsYXN0Q2hhbGxlbmdlSWQ6XG4gICAgICAgIHR5cGVvZiBvYmoubGFzdENoYWxsZW5nZUlkID09PSAnc3RyaW5nJyAmJiBvYmoubGFzdENoYWxsZW5nZUlkLmxlbmd0aCA+IDBcbiAgICAgICAgICA/IG9iai5sYXN0Q2hhbGxlbmdlSWRcbiAgICAgICAgICA6IERFRkFVTFRfU0FWRS5sYXN0Q2hhbGxlbmdlSWQsXG4gICAgfTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGNsb25lRGVmYXVsdCgpO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwZXJzaXN0U2F2ZShkYXRhOiBTYXZlRGF0YSk6IHZvaWQge1xuICBtZW1GYWxsYmFjay5zZXQoU0FWRV9LRVksIGRhdGEpO1xuICBjb25zdCBzdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlKSB7XG4gICAgc3RvcmFnZS5zZXQoU0FWRV9LRVksIGRhdGEpLmNhdGNoKCgpID0+IHt9KTtcbiAgfSBlbHNlIHtcbiAgICB0cnkge1xuICAgICAgd2luZG93LmxvY2FsU3RvcmFnZS5zZXRJdGVtKFNBVkVfS0VZLCBKU09OLnN0cmluZ2lmeShkYXRhKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmUgaW4gc2FuZGJveFxuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShnZXREYXRhOiAoKSA9PiBTYXZlRGF0YSk6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShcbiAgICAgICgpID0+ICh7XG4gICAgICAgIFtTQVZFX0tFWV06IGdldERhdGEoKSxcbiAgICAgIH0pLFxuICAgICAgeyBpbnRlcnZhbE1zOiAxMjAwMCB9XG4gICAgKTtcbiAgfVxuICByZXR1cm4gKCkgPT4ge307XG59XG4iLCAiaW1wb3J0ICogYXMgVEhSRUUgZnJvbSAndGhyZWUnO1xuaW1wb3J0IHsgR0xURkxvYWRlciB9IGZyb20gJ3RocmVlL2FkZG9ucy9sb2FkZXJzL0dMVEZMb2FkZXIuanMnO1xuaW1wb3J0IHsgQ2hhbGxlbmdlU3BlYywgT2JzdGFjbGVCb3gsIFNpZ25EZWYsIFZlaGljbGVJZCwgVmVoaWNsZVNwZWMgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IGdldEdyb3VuZEhlaWdodCB9IGZyb20gJy4vcGh5c2ljcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgTG9hZGVkUGxheWVyUmlnIHtcbiAgcm9vdDogVEhSRUUuR3JvdXA7XG4gIGV4dGVyaW9yR3JvdXA6IFRIUkVFLkdyb3VwO1xuICBjb2NrcGl0R3JvdXA6IFRIUkVFLkdyb3VwO1xuICBzdGVlcmluZ1doZWVsOiBUSFJFRS5Hcm91cDtcbiAgc3BlYzogVmVoaWNsZVNwZWM7XG59XG5cbmV4cG9ydCBjbGFzcyBTY2VuZUJ1aWxkZXIge1xuICBwcml2YXRlIGxvYWRlciA9IG5ldyBHTFRGTG9hZGVyKCk7XG4gIHByaXZhdGUgdGV4TG9hZGVyID0gbmV3IFRIUkVFLlRleHR1cmVMb2FkZXIoKTtcbiAgcHJpdmF0ZSBnbGJDYWNoZSA9IG5ldyBNYXA8c3RyaW5nLCBUSFJFRS5Hcm91cD4oKTtcbiAgcHJpdmF0ZSB0ZXh0dXJlczoge1xuICAgIGFzcGhhbHQ6IFRIUkVFLlRleHR1cmU7XG4gICAgY29uY3JldGVGbG9vcjogVEhSRUUuVGV4dHVyZTtcbiAgICBjb25jcmV0ZVdhbGw6IFRIUkVFLlRleHR1cmU7XG4gICAgcGF2aW5nOiBUSFJFRS5UZXh0dXJlO1xuICB9O1xuICBwcml2YXRlIHN0cmlwZVRleDogVEhSRUUuQ2FudmFzVGV4dHVyZTtcbiAgcHJpdmF0ZSBiYXlTaWduVGV4Q2FjaGUgPSBuZXcgTWFwPHN0cmluZywgVEhSRUUuQ2FudmFzVGV4dHVyZT4oKTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBjb25zdCBsb2FkVGlsZSA9IChwYXRoOiBzdHJpbmcsIHJ4OiBudW1iZXIsIHJ5OiBudW1iZXIpID0+IHtcbiAgICAgIGNvbnN0IHRleCA9IHRoaXMudGV4TG9hZGVyLmxvYWQocGF0aCk7XG4gICAgICB0ZXguY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICAgICAgdGV4LndyYXBTID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gICAgICB0ZXgud3JhcFQgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgICAgIHRleC5yZXBlYXQuc2V0KHJ4LCByeSk7XG4gICAgICB0ZXguYW5pc290cm9weSA9IDQ7XG4gICAgICByZXR1cm4gdGV4O1xuICAgIH07XG5cbiAgICB0aGlzLnRleHR1cmVzID0ge1xuICAgICAgYXNwaGFsdDogbG9hZFRpbGUoJ2Fzc2V0cy90ZXh0dXJlcy9hc3BoYWx0X3dldC5wbmcnLCAxMCwgMTQpLFxuICAgICAgY29uY3JldGVGbG9vcjogbG9hZFRpbGUoJ2Fzc2V0cy90ZXh0dXJlcy9jb25jcmV0ZV9mbG9vci5wbmcnLCA4LCAxMiksXG4gICAgICBjb25jcmV0ZVdhbGw6IGxvYWRUaWxlKCdhc3NldHMvdGV4dHVyZXMvY29uY3JldGVfd2FsbC5wbmcnLCA2LCAyKSxcbiAgICAgIHBhdmluZzogbG9hZFRpbGUoJ2Fzc2V0cy90ZXh0dXJlcy9wYXZpbmdfYmxvY2tzLnBuZycsIDIsIDE2KSxcbiAgICB9O1xuXG4gICAgdGhpcy5zdHJpcGVUZXggPSB0aGlzLmNyZWF0ZUhhemFyZFN0cmlwZVRleHR1cmUoKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSGF6YXJkU3RyaXBlVGV4dHVyZSgpOiBUSFJFRS5DYW52YXNUZXh0dXJlIHtcbiAgICBjb25zdCBjID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnY2FudmFzJyk7XG4gICAgYy53aWR0aCA9IDI1NjtcbiAgICBjLmhlaWdodCA9IDI1NjtcbiAgICBjb25zdCBjdHggPSBjLmdldENvbnRleHQoJzJkJykhO1xuICAgIGN0eC5maWxsU3R5bGUgPSAnI2U2YjgzMic7XG4gICAgY3R4LmZpbGxSZWN0KDAsIDAsIDI1NiwgMjU2KTtcbiAgICBjdHguZmlsbFN0eWxlID0gJyMxZjIzMjgnO1xuICAgIGZvciAobGV0IGkgPSAtMjU2OyBpIDwgNTEyOyBpICs9IDY0KSB7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKGksIDApO1xuICAgICAgY3R4LmxpbmVUbyhpICsgMzIsIDApO1xuICAgICAgY3R4LmxpbmVUbyhpIC0gMjI0LCAyNTYpO1xuICAgICAgY3R4LmxpbmVUbyhpIC0gMjU2LCAyNTYpO1xuICAgICAgY3R4LmNsb3NlUGF0aCgpO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICB9XG4gICAgY29uc3QgdGV4ID0gbmV3IFRIUkVFLkNhbnZhc1RleHR1cmUoYyk7XG4gICAgdGV4LmNvbG9yU3BhY2UgPSBUSFJFRS5TUkdCQ29sb3JTcGFjZTtcbiAgICB0ZXgud3JhcFMgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgICB0ZXgud3JhcFQgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgICByZXR1cm4gdGV4O1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVTaWduVGV4dHVyZShzaWduOiBTaWduRGVmKTogVEhSRUUuQ2FudmFzVGV4dHVyZSB7XG4gICAgY29uc3Qga2V5ID0gYCR7c2lnbi50ZXh0Wmh9fCR7c2lnbi50ZXh0RW59fCR7c2lnbi5iZ318JHtzaWduLmZnfWA7XG4gICAgY29uc3QgY2FjaGVkID0gdGhpcy5iYXlTaWduVGV4Q2FjaGUuZ2V0KGtleSk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcblxuICAgIGNvbnN0IGMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdjYW52YXMnKTtcbiAgICBjLndpZHRoID0gNTEyO1xuICAgIGMuaGVpZ2h0ID0gMTQ0O1xuICAgIGNvbnN0IGN0eCA9IGMuZ2V0Q29udGV4dCgnMmQnKSE7XG4gICAgY29uc3QgYmcgPSBzaWduLmJnID8/ICcjZjhmNGU4JztcbiAgICBjb25zdCBmZyA9IHNpZ24uZmcgPz8gJyMxODIwMjYnO1xuXG4gICAgY3R4LmZpbGxTdHlsZSA9IGJnO1xuICAgIGN0eC5maWxsUmVjdCgwLCAwLCA1MTIsIDE0NCk7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gZmc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDEwO1xuICAgIGN0eC5zdHJva2VSZWN0KDgsIDgsIDQ5NiwgMTI4KTtcbiAgICBjdHgubGluZVdpZHRoID0gMztcbiAgICBjdHguc3Ryb2tlUmVjdCgxOCwgMTgsIDQ3NiwgMTA4KTtcblxuICAgIGN0eC5maWxsU3R5bGUgPSBmZztcbiAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgY3R4LnRleHRCYXNlbGluZSA9ICdtaWRkbGUnO1xuICAgIGN0eC5mb250ID0gJ2JvbGQgNDJweCBcIlBpbmdGYW5nIEhLXCIsIFwiTm90byBTYW5zIFRDXCIsIFwiTWljcm9zb2Z0IEpoZW5nSGVpXCIsIHNhbnMtc2VyaWYnO1xuICAgIGN0eC5maWxsVGV4dChzaWduLnRleHRaaCwgMjU2LCA1Nik7XG4gICAgY3R4LmZvbnQgPSAnYm9sZCAyMnB4IFwiU3BhY2VNb25vXCIsIG1vbm9zcGFjZSwgc2Fucy1zZXJpZic7XG4gICAgY3R4LmZpbGxUZXh0KHNpZ24udGV4dEVuLCAyNTYsIDEwNCk7XG5cbiAgICBjb25zdCB0ZXggPSBuZXcgVEhSRUUuQ2FudmFzVGV4dHVyZShjKTtcbiAgICB0ZXguY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICAgIHRoaXMuYmF5U2lnblRleENhY2hlLnNldChrZXksIHRleCk7XG4gICAgcmV0dXJuIHRleDtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlQmF5Rmxvb3JUZXh0dXJlKGxhYmVsWmg6IHN0cmluZywgbGFiZWxFbjogc3RyaW5nKTogVEhSRUUuQ2FudmFzVGV4dHVyZSB7XG4gICAgY29uc3Qga2V5ID0gYGJheXwke2xhYmVsWmh9fCR7bGFiZWxFbn1gO1xuICAgIGNvbnN0IGNhY2hlZCA9IHRoaXMuYmF5U2lnblRleENhY2hlLmdldChrZXkpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG5cbiAgICBjb25zdCBjID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnY2FudmFzJyk7XG4gICAgYy53aWR0aCA9IDUxMjtcbiAgICBjLmhlaWdodCA9IDEwMjQ7XG4gICAgY29uc3QgY3R4ID0gYy5nZXRDb250ZXh0KCcyZCcpITtcbiAgICBjdHguY2xlYXJSZWN0KDAsIDAsIDUxMiwgMTAyNCk7XG5cbiAgICAvLyBTdWJ0bGUgZ3JlZW4tdGludGVkIGxlZ2FsIGJheSBmaWxsXG4gICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDU2LCAxOTYsIDEyOCwgMC4xNiknO1xuICAgIGN0eC5maWxsUmVjdCgxNiwgMTYsIDQ4MCwgOTkyKTtcblxuICAgIC8vIENyaXNwIEhLIHdoaXRlL3llbGxvdyBwYXJraW5nIGJveCBib3JkZXJcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAnI2Y4ZjNkYyc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDIyO1xuICAgIGN0eC5zdHJva2VSZWN0KDE4LCAxOCwgNDc2LCA5ODgpO1xuXG4gICAgLy8gQ29ybmVyIHRpY2tzXG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJyM0YmUzOWEnO1xuICAgIGN0eC5saW5lV2lkdGggPSAxNDtcbiAgICBjb25zdCBjb3JuZXIgPSA3MjtcbiAgICBjb25zdCBkcmF3Q29ybmVyID0gKHg6IG51bWJlciwgeTogbnVtYmVyLCBkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKHggKyBkeCAqIGNvcm5lciwgeSk7XG4gICAgICBjdHgubGluZVRvKHgsIHkpO1xuICAgICAgY3R4LmxpbmVUbyh4LCB5ICsgZHkgKiBjb3JuZXIpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgIH07XG4gICAgZHJhd0Nvcm5lcigzNiwgMzYsIDEsIDEpO1xuICAgIGRyYXdDb3JuZXIoNDc2LCAzNiwgLTEsIDEpO1xuICAgIGRyYXdDb3JuZXIoMzYsIDk4OCwgMSwgLTEpO1xuICAgIGRyYXdDb3JuZXIoNDc2LCA5ODgsIC0xLCAtMSk7XG5cbiAgICAvLyBQYWludGVkIFwiUFwiICYgYmF5IGxhYmVsXG4gICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDI0OCwgMjQzLCAyMjAsIDAuOTIpJztcbiAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgY3R4LnRleHRCYXNlbGluZSA9ICdtaWRkbGUnO1xuICAgIGN0eC5mb250ID0gJ2JvbGQgMTcwcHggc2Fucy1zZXJpZic7XG4gICAgY3R4LmZpbGxUZXh0KCdQJywgMjU2LCA0MjApO1xuICAgIGN0eC5mb250ID0gJ2JvbGQgNDhweCBcIlBpbmdGYW5nIEhLXCIsIFwiTm90byBTYW5zIFRDXCIsIHNhbnMtc2VyaWYnO1xuICAgIGN0eC5maWxsVGV4dChsYWJlbFpoLCAyNTYsIDYwMCk7XG4gICAgY3R4LmZvbnQgPSAnYm9sZCAzNHB4IG1vbm9zcGFjZSc7XG4gICAgY3R4LmZpbGxUZXh0KGxhYmVsRW4sIDI1NiwgNjY4KTtcblxuICAgIC8vIE5vc2UgZGlyZWN0aW9uIGNoZXZyb24gbmVhciB0b3BcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgyNDgsIDI0MywgMjIwLCAwLjg1KSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDE2O1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgubW92ZVRvKDE4NiwgMjAwKTtcbiAgICBjdHgubGluZVRvKDI1NiwgMTI4KTtcbiAgICBjdHgubGluZVRvKDMyNiwgMjAwKTtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICBjb25zdCB0ZXggPSBuZXcgVEhSRUUuQ2FudmFzVGV4dHVyZShjKTtcbiAgICB0ZXguY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICAgIHRoaXMuYmF5U2lnblRleENhY2hlLnNldChrZXksIHRleCk7XG4gICAgcmV0dXJuIHRleDtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBwcmVsb2FkTW9kZWxzKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGNvbnN0IHBhdGhzID0gW1xuICAgICAgJ2Fzc2V0cy9tb2RlbHMvaGF0Y2hiYWNrLmdsYicsXG4gICAgICAnYXNzZXRzL21vZGVscy92YW4uZ2xiJyxcbiAgICAgICdhc3NldHMvbW9kZWxzL21pbmlidXMuZ2xiJyxcbiAgICAgICdhc3NldHMvbW9kZWxzL2J1cy5nbGInLFxuICAgICAgJ2Fzc2V0cy9tb2RlbHMvdHJ1Y2suZ2xiJyxcbiAgICAgICdhc3NldHMvbW9kZWxzL25wY19zZWRhbi5nbGInLFxuICAgICAgJ2Fzc2V0cy9tb2RlbHMvbnBjX21wdi5nbGInLFxuICAgIF07XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBwYXRocy5tYXAoYXN5bmMgKHApID0+IHtcbiAgICAgICAgaWYgKHRoaXMuZ2xiQ2FjaGUuaGFzKHApKSByZXR1cm47XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgZ2x0ZiA9IGF3YWl0IHRoaXMubG9hZGVyLmxvYWRBc3luYyhwKTtcbiAgICAgICAgICBnbHRmLnNjZW5lLnRyYXZlcnNlKChvYmopID0+IHtcbiAgICAgICAgICAgIGlmICgob2JqIGFzIFRIUkVFLk1lc2gpLmlzTWVzaCkge1xuICAgICAgICAgICAgICBjb25zdCBtID0gb2JqIGFzIFRIUkVFLk1lc2g7XG4gICAgICAgICAgICAgIG0uY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgICAgICAgICAgIG0ucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgdGhpcy5nbGJDYWNoZS5zZXQocCwgZ2x0Zi5zY2VuZSk7XG4gICAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAgIGNvbnNvbGUud2FybignTW9kZWwgbG9hZCBmYWxsYmFjayBmb3InLCBwLCBlcnIpO1xuICAgICAgICB9XG4gICAgICB9KVxuICAgICk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgYnVpbGRQbGF5ZXJSaWcoc3BlYzogVmVoaWNsZVNwZWMpOiBQcm9taXNlPExvYWRlZFBsYXllclJpZz4ge1xuICAgIGlmICghdGhpcy5nbGJDYWNoZS5oYXMoc3BlYy5tb2RlbFBhdGgpKSB7XG4gICAgICBhd2FpdCB0aGlzLnByZWxvYWRNb2RlbHMoKTtcbiAgICB9XG5cbiAgICBjb25zdCByb290ID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgY29uc3QgZXh0ZXJpb3JHcm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICAgIGNvbnN0IGNvY2twaXRHcm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuXG4gICAgY29uc3QgY2FjaGVkID0gdGhpcy5nbGJDYWNoZS5nZXQoc3BlYy5tb2RlbFBhdGgpO1xuICAgIGlmIChjYWNoZWQpIHtcbiAgICAgIGNvbnN0IGNsb25lID0gY2FjaGVkLmNsb25lKHRydWUpO1xuICAgICAgZXh0ZXJpb3JHcm91cC5hZGQoY2xvbmUpO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBTYWZlIGZhbGxiYWNrIGJveCBpZiBHTEIgc29tZWhvdyB1bmF2YWlsYWJsZVxuICAgICAgY29uc3QgZmFsbGJhY2sgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgbmV3IFRIUkVFLkJveEdlb21ldHJ5KHNwZWMud2lkdGgsIHNwZWMuaGVpZ2h0ICogMC43LCBzcGVjLmxlbmd0aCksXG4gICAgICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiBzcGVjLmFjY2VudENvbG9yLCByb3VnaG5lc3M6IDAuNCB9KVxuICAgICAgKTtcbiAgICAgIGZhbGxiYWNrLnBvc2l0aW9uLnkgPSBzcGVjLmhlaWdodCAqIDAuNDU7XG4gICAgICBleHRlcmlvckdyb3VwLmFkZChmYWxsYmFjayk7XG4gICAgfVxuXG4gICAgLy8gQnVpbGQgdGFjdGlsZSBSSEQgQ29ja3BpdCBEYXNoYm9hcmQgJiBBbmltYXRlZCBTdGVlcmluZyBXaGVlbCBpbnNpZGUgdGhlIHZlaGljbGUhXG4gICAgY29uc3QgZGFzaE1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiBzcGVjLmRhc2hDb2xvciwgcm91Z2huZXNzOiAwLjcyLCBtZXRhbG5lc3M6IDAuMSB9KTtcbiAgICBjb25zdCB0cmltTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4MTYxYTFlLCByb3VnaG5lc3M6IDAuNjUgfSk7XG4gICAgY29uc3QgZGlhbE1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogMHgxYjI0MmMsXG4gICAgICBlbWlzc2l2ZTogMHgzYjdhNmMsXG4gICAgICBlbWlzc2l2ZUludGVuc2l0eTogMC40NSxcbiAgICAgIHJvdWdobmVzczogMC4zLFxuICAgIH0pO1xuXG4gICAgLy8gTWFpbiBkYXNoYm9hcmQgY293bGluZyBzcGFubmluZyBjYWJpbiB3aWR0aFxuICAgIGNvbnN0IGRhc2hXID0gc3BlYy53aWR0aCAqIDAuODQ7XG4gICAgY29uc3QgZGFzaCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeShkYXNoVywgMC4yNCwgMC4zOCksIGRhc2hNYXQpO1xuICAgIGRhc2gucG9zaXRpb24uc2V0KDAsIHNwZWMuZGFzaFksIHNwZWMuZGFzaFopO1xuICAgIGNvY2twaXRHcm91cC5hZGQoZGFzaCk7XG5cbiAgICAvLyBJbnN0cnVtZW50IGJpbm5hY2xlIGluIGZyb250IG9mIFJIRCBkcml2ZXIgKCtYIHNpZGUhKVxuICAgIGNvbnN0IGJpbm5hY2xlID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDAuNDYsIDAuMTUsIDAuMjYpLCB0cmltTWF0KTtcbiAgICBiaW5uYWNsZS5wb3NpdGlvbi5zZXQoc3BlYy5kcml2ZXJFeWUueCwgc3BlYy5kYXNoWSArIDAuMTUsIHNwZWMuZGFzaFogKyAwLjAyKTtcbiAgICBjb2NrcGl0R3JvdXAuYWRkKGJpbm5hY2xlKTtcblxuICAgIGNvbnN0IGRpYWxGYWNlID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoMC4zNiwgMC4wOSksIGRpYWxNYXQpO1xuICAgIGRpYWxGYWNlLnBvc2l0aW9uLnNldChzcGVjLmRyaXZlckV5ZS54LCBzcGVjLmRhc2hZICsgMC4xNSwgc3BlYy5kYXNoWiArIDAuMTYpO1xuICAgIGNvY2twaXRHcm91cC5hZGQoZGlhbEZhY2UpO1xuXG4gICAgLy8gQW5pbWF0ZWQgUkhEIFN0ZWVyaW5nIFdoZWVsIEFzc2VtYmx5XG4gICAgY29uc3Qgc3RlZXJpbmdXaGVlbCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICAgIHN0ZWVyaW5nV2hlZWwucG9zaXRpb24uc2V0KHNwZWMuZHJpdmVyRXllLngsIHNwZWMuZGFzaFkgKyAwLjA4LCBzcGVjLmRhc2haICsgMC4yNik7XG4gICAgc3RlZXJpbmdXaGVlbC5yb3RhdGlvbi54ID0gLTAuMzQ7IC8vIFRpbHRlZCBlcmdvbm9taWNhbGx5IHRvd2FyZCBkcml2ZXJcblxuICAgIGNvbnN0IHdoZWVsUmFkaXVzID0gc3BlYy5pZCA9PT0gJ2J1cycgfHwgc3BlYy5pZCA9PT0gJ3RydWNrJyA/IDAuMjEgOiAwLjE2NTtcbiAgICBjb25zdCByaW0gPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5Ub3J1c0dlb21ldHJ5KHdoZWVsUmFkaXVzLCAwLjAxOCwgMTAsIDI4KSxcbiAgICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweDFlMjMyOCwgcm91Z2huZXNzOiAwLjU1IH0pXG4gICAgKTtcbiAgICBzdGVlcmluZ1doZWVsLmFkZChyaW0pO1xuXG4gICAgLy8gVG9wIGNlbnRlciBhbWJlciBhbGlnbm1lbnQgbWFya2VyIG9uIHdoZWVsIHJpbVxuICAgIGNvbnN0IHRvcE1hcmsgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSgwLjAyOCwgMC4wMjQsIDAuMDI0KSxcbiAgICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweGU2YTMzMiwgcm91Z2huZXNzOiAwLjQgfSlcbiAgICApO1xuICAgIHRvcE1hcmsucG9zaXRpb24uc2V0KDAsIHdoZWVsUmFkaXVzLCAwKTtcbiAgICBzdGVlcmluZ1doZWVsLmFkZCh0b3BNYXJrKTtcblxuICAgIGNvbnN0IHNwb2tlSCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSh3aGVlbFJhZGl1cyAqIDEuODUsIDAuMDI2LCAwLjAxNiksIHRyaW1NYXQpO1xuICAgIGNvbnN0IHNwb2tlViA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSgwLjAyOCwgd2hlZWxSYWRpdXMgKiAwLjksIDAuMDE2KSwgdHJpbU1hdCk7XG4gICAgc3Bva2VWLnBvc2l0aW9uLnkgPSAtd2hlZWxSYWRpdXMgKiAwLjQ1O1xuICAgIGNvbnN0IGh1YiA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgbmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoMC4wNDgsIDAuMDQ4LCAwLjAyNiwgMTYpLFxuICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IHNwZWMuYWNjZW50Q29sb3IsIHJvdWdobmVzczogMC40IH0pXG4gICAgKTtcbiAgICBodWIucm90YXRpb24ueCA9IE1hdGguUEkgLyAyO1xuICAgIHN0ZWVyaW5nV2hlZWwuYWRkKHNwb2tlSCwgc3Bva2VWLCBodWIpO1xuXG4gICAgY29ja3BpdEdyb3VwLmFkZChzdGVlcmluZ1doZWVsKTtcblxuICAgIC8vIFN1YnRsZSBpbnRlcmlvciByZWFydmlldyBtaXJyb3Igc3RhbGsgKG9yIFJlYXIgQ2FtIGhvdXNpbmcgZm9yIEJ1cy9UcnVjaylcbiAgICBjb25zdCBzdGFsayA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSgwLjAzLCAwLjEwLCAwLjAzKSwgdHJpbU1hdCk7XG4gICAgc3RhbGsucG9zaXRpb24uc2V0KDAsIHNwZWMuZHJpdmVyRXllLnkgKyAwLjE4LCBzcGVjLmRhc2haICsgMC4wOCk7XG4gICAgY29ja3BpdEdyb3VwLmFkZChzdGFsayk7XG5cbiAgICByb290LmFkZChleHRlcmlvckdyb3VwKTtcbiAgICByb290LmFkZChjb2NrcGl0R3JvdXApO1xuXG4gICAgcmV0dXJuIHsgcm9vdCwgZXh0ZXJpb3JHcm91cCwgY29ja3BpdEdyb3VwLCBzdGVlcmluZ1doZWVsLCBzcGVjIH07XG4gIH1cblxuICBwdWJsaWMgYnVpbGRFbnZpcm9ubWVudChcbiAgICBzY2VuZTogVEhSRUUuU2NlbmUsXG4gICAgY2hhbGxlbmdlOiBDaGFsbGVuZ2VTcGVjXG4gICk6IHsgZW52R3JvdXA6IFRIUkVFLkdyb3VwOyBzdW5MaWdodDogVEhSRUUuRGlyZWN0aW9uYWxMaWdodCB9IHtcbiAgICBjb25zdCBlbnZHcm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuXG4gICAgLy8gMS4gTGlnaHRpbmcgJiBTa3kgQXRtb3NwaGVyZSBwZXIgbG9jYXRpb25cbiAgICBjb25zdCB7IHNreUNvbG9yLCBmb2dDb2xvciwgZm9nTmVhciwgZm9nRmFyLCBoZW1pU2t5LCBoZW1pR25kLCBoZW1pSW50LCBzdW5Db2xvciwgc3VuSW50LCBzdW5Qb3MgfSA9XG4gICAgICB0aGlzLmdldExpZ2h0aW5nUHJlc2V0KGNoYWxsZW5nZS5saWdodGluZyk7XG5cbiAgICBzY2VuZS5iYWNrZ3JvdW5kID0gbmV3IFRIUkVFLkNvbG9yKHNreUNvbG9yKTtcbiAgICBzY2VuZS5mb2cgPSBuZXcgVEhSRUUuRm9nKGZvZ0NvbG9yLCBmb2dOZWFyLCBmb2dGYXIpO1xuXG4gICAgY29uc3QgaGVtaSA9IG5ldyBUSFJFRS5IZW1pc3BoZXJlTGlnaHQoaGVtaVNreSwgaGVtaUduZCwgaGVtaUludCk7XG4gICAgZW52R3JvdXAuYWRkKGhlbWkpO1xuXG4gICAgY29uc3Qgc3VuTGlnaHQgPSBuZXcgVEhSRUUuRGlyZWN0aW9uYWxMaWdodChzdW5Db2xvciwgc3VuSW50KTtcbiAgICBzdW5MaWdodC5wb3NpdGlvbi5zZXQoc3VuUG9zWzBdLCBzdW5Qb3NbMV0sIHN1blBvc1syXSk7XG4gICAgc3VuTGlnaHQuY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgc3VuTGlnaHQuc2hhZG93Lm1hcFNpemUuc2V0KDEwMjQsIDEwMjQpO1xuICAgIHN1bkxpZ2h0LnNoYWRvdy5jYW1lcmEubmVhciA9IDI7XG4gICAgc3VuTGlnaHQuc2hhZG93LmNhbWVyYS5mYXIgPSA3NTtcbiAgICBjb25zdCBkID0gMjI7XG4gICAgc3VuTGlnaHQuc2hhZG93LmNhbWVyYS5sZWZ0ID0gLWQ7XG4gICAgc3VuTGlnaHQuc2hhZG93LmNhbWVyYS5yaWdodCA9IGQ7XG4gICAgc3VuTGlnaHQuc2hhZG93LmNhbWVyYS50b3AgPSBkO1xuICAgIHN1bkxpZ2h0LnNoYWRvdy5jYW1lcmEuYm90dG9tID0gLWQ7XG4gICAgc3VuTGlnaHQuc2hhZG93LmJpYXMgPSAtMC4wMDA1O1xuICAgIGVudkdyb3VwLmFkZChzdW5MaWdodCk7XG4gICAgZW52R3JvdXAuYWRkKHN1bkxpZ2h0LnRhcmdldCk7XG5cbiAgICAvLyAyLiBHcm91bmQgU3VyZmFjZSAodGlsdGVkIGNsZWFubHkgaWYgU2FpIFlpbmcgUHVuIHNsb3BlISlcbiAgICBjb25zdCBpc0luZG9vciA9IGNoYWxsZW5nZS5sb2NhdGlvbklkID09PSAnbG9rX2Z1JztcbiAgICBjb25zdCBpc1dldCA9IGNoYWxsZW5nZS5saWdodGluZyA9PT0gJ3dldF9uaWdodCcgfHwgY2hhbGxlbmdlLmxvY2F0aW9uSWQgPT09ICd3ZXN0X2tvd2xvb24nIHx8IGNoYWxsZW5nZS5sb2NhdGlvbklkID09PSAnc2hhbV9zaHVpX3BvJztcbiAgICBjb25zdCBncm91bmRUZXggPSBpc0luZG9vciA/IHRoaXMudGV4dHVyZXMuY29uY3JldGVGbG9vciA6IHRoaXMudGV4dHVyZXMuYXNwaGFsdDtcbiAgICBjb25zdCBncm91bmRNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgbWFwOiBncm91bmRUZXgsXG4gICAgICByb3VnaG5lc3M6IGNoYWxsZW5nZS5saWdodGluZyA9PT0gJ3dldF9uaWdodCcgPyAwLjI0IDogaXNXZXQgPyAwLjQyIDogMC43MixcbiAgICAgIG1ldGFsbmVzczogY2hhbGxlbmdlLmxpZ2h0aW5nID09PSAnd2V0X25pZ2h0JyA/IDAuMjIgOiAwLjA2LFxuICAgICAgY29sb3I6IGNoYWxsZW5nZS5saWdodGluZyA9PT0gJ3dldF9uaWdodCcgPyAweDZjNzY4NCA6IDB4ZmZmZmZmLFxuICAgIH0pO1xuXG4gICAgY29uc3QgZ3JvdW5kVyA9IDU0O1xuICAgIGNvbnN0IGdyb3VuZEwgPSA1NjtcbiAgICBjb25zdCBncm91bmRHZW8gPSBuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeShncm91bmRXLCBncm91bmRMLCAxLCAxKTtcbiAgICBncm91bmRHZW8ucm90YXRlWCgtTWF0aC5QSSAvIDIpO1xuICAgIGNvbnN0IGdyb3VuZCA9IG5ldyBUSFJFRS5NZXNoKGdyb3VuZEdlbywgZ3JvdW5kTWF0KTtcbiAgICBncm91bmQucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgaWYgKE1hdGguYWJzKGNoYWxsZW5nZS5zbG9wZUdyYWRlKSA+IDFlLTQpIHtcbiAgICAgIGdyb3VuZC5yb3RhdGlvbi54ID0gTWF0aC5hdGFuKGNoYWxsZW5nZS5zbG9wZUdyYWRlKTtcbiAgICB9XG4gICAgZW52R3JvdXAuYWRkKGdyb3VuZCk7XG5cbiAgICAvLyAzLiBQYWludGVkIExlZ2FsIFBhcmtpbmcgQmF5IE92ZXJsYXkgKGNvbmZvcm1zIHRvIHNsb3BlISlcbiAgICBjb25zdCBiYXlUZXggPSB0aGlzLmNyZWF0ZUJheUZsb29yVGV4dHVyZShjaGFsbGVuZ2UuYmF5LmxhYmVsWmgsIGNoYWxsZW5nZS5iYXkubGFiZWxFbik7XG4gICAgY29uc3QgYmF5TWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICAgIG1hcDogYmF5VGV4LFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBkZXB0aFdyaXRlOiBmYWxzZSxcbiAgICAgIHBvbHlnb25PZmZzZXQ6IHRydWUsXG4gICAgICBwb2x5Z29uT2Zmc2V0RmFjdG9yOiAtMixcbiAgICB9KTtcbiAgICBjb25zdCBiYXlHZW8gPSBuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeShjaGFsbGVuZ2UuYmF5LndpZHRoLCBjaGFsbGVuZ2UuYmF5Lmxlbmd0aCk7XG4gICAgYmF5R2VvLnJvdGF0ZVgoLU1hdGguUEkgLyAyKTtcbiAgICBjb25zdCBiYXlNZXNoID0gbmV3IFRIUkVFLk1lc2goYmF5R2VvLCBiYXlNYXQpO1xuICAgIGNvbnN0IGJheVkgPSBnZXRHcm91bmRIZWlnaHQoY2hhbGxlbmdlLCBjaGFsbGVuZ2UuYmF5LngsIGNoYWxsZW5nZS5iYXkueikgKyAwLjAzO1xuICAgIGJheU1lc2gucG9zaXRpb24uc2V0KGNoYWxsZW5nZS5iYXkueCwgYmF5WSwgY2hhbGxlbmdlLmJheS56KTtcbiAgICBpZiAoTWF0aC5hYnMoY2hhbGxlbmdlLnNsb3BlR3JhZGUpID4gMWUtNCkge1xuICAgICAgY29uc3QgZ3JhZGVBbmdsZSA9IE1hdGguYXRhbihjaGFsbGVuZ2Uuc2xvcGVHcmFkZSk7XG4gICAgICBiYXlNZXNoLnJvdGF0aW9uLm9yZGVyID0gJ1lYWic7XG4gICAgICBiYXlNZXNoLnJvdGF0aW9uLnkgPSBjaGFsbGVuZ2UuYmF5LnlhdztcbiAgICAgIGJheU1lc2gucm90YXRpb24ueCA9IGdyYWRlQW5nbGUgKiBNYXRoLmNvcyhjaGFsbGVuZ2UuYmF5Lnlhdyk7XG4gICAgICBiYXlNZXNoLnJvdGF0aW9uLnogPSAtZ3JhZGVBbmdsZSAqIE1hdGguc2luKGNoYWxsZW5nZS5iYXkueWF3KTtcbiAgICB9IGVsc2Uge1xuICAgICAgYmF5TWVzaC5yb3RhdGlvbi55ID0gY2hhbGxlbmdlLmJheS55YXc7XG4gICAgfVxuICAgIGVudkdyb3VwLmFkZChiYXlNZXNoKTtcblxuICAgIC8vIExlZnQtc2lkZSBISyByb2FkIGNlbnRlciBkYXNoZWQgbGluZSAodmlzdWFsIGxlZnQtaGFuZCB0cmFmZmljIGN1ZSlcbiAgICB0aGlzLmFkZFJvYWRNYXJraW5ncyhlbnZHcm91cCwgY2hhbGxlbmdlKTtcblxuICAgIC8vIDQuIFBoeXNpY2FsIE9ic3RhY2xlcyAocGlsbGFycywgY3VyYnMsIHdhbGxzLCBwYXJrZWQgTlBDIGNhcnMsIGNvbmVzLCBkb2NrcywgcmFpbGluZ3MsIGNvbnRhaW5lcnMpXG4gICAgZm9yIChjb25zdCBvYnMgb2YgY2hhbGxlbmdlLm9ic3RhY2xlcykge1xuICAgICAgY29uc3QgbWVzaCA9IHRoaXMuY3JlYXRlT2JzdGFjbGVNZXNoKG9icywgY2hhbGxlbmdlKTtcbiAgICAgIGVudkdyb3VwLmFkZChtZXNoKTtcbiAgICB9XG5cbiAgICAvLyA1LiBBdXRoZW50aWMgQmlsaW5ndWFsIEZpY3Rpb25hbCBISyBTdHJlZXQgU2lnbnNcbiAgICBmb3IgKGNvbnN0IHNpZ24gb2YgY2hhbGxlbmdlLnNpZ25zKSB7XG4gICAgICBlbnZHcm91cC5hZGQodGhpcy5jcmVhdGVTaWduTWVzaChzaWduLCBjaGFsbGVuZ2UpKTtcbiAgICB9XG5cbiAgICAvLyA2LiBEaXN0aW5jdCBMb2NhdGlvbiBBcmNoaXRlY3R1cmFsIFNldCBEcmVzc2luZ1xuICAgIHRoaXMuYWRkTG9jYXRpb25TZXREcmVzc2luZyhlbnZHcm91cCwgY2hhbGxlbmdlKTtcblxuICAgIHNjZW5lLmFkZChlbnZHcm91cCk7XG4gICAgcmV0dXJuIHsgZW52R3JvdXAsIHN1bkxpZ2h0IH07XG4gIH1cblxuICBwcml2YXRlIGdldExpZ2h0aW5nUHJlc2V0KG1vZGU6IENoYWxsZW5nZVNwZWNbJ2xpZ2h0aW5nJ10pIHtcbiAgICBzd2l0Y2ggKG1vZGUpIHtcbiAgICAgIGNhc2UgJ2luZG9vcic6XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgc2t5Q29sb3I6IDB4M2I0MjQ4LFxuICAgICAgICAgIGZvZ0NvbG9yOiAweDNiNDI0OCxcbiAgICAgICAgICBmb2dOZWFyOiAyMixcbiAgICAgICAgICBmb2dGYXI6IDU1LFxuICAgICAgICAgIGhlbWlTa3k6IDB4ZmZmOGVjLFxuICAgICAgICAgIGhlbWlHbmQ6IDB4NWM2NDZjLFxuICAgICAgICAgIGhlbWlJbnQ6IDEuNTUsXG4gICAgICAgICAgc3VuQ29sb3I6IDB4ZmZmNGRlLFxuICAgICAgICAgIHN1bkludDogMS44NSxcbiAgICAgICAgICBzdW5Qb3M6IFs2LCAxNCwgOF0gYXMgW251bWJlciwgbnVtYmVyLCBudW1iZXJdLFxuICAgICAgICB9O1xuICAgICAgY2FzZSAnZHVzayc6XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgc2t5Q29sb3I6IDB4ZDk5YjY2LFxuICAgICAgICAgIGZvZ0NvbG9yOiAweGM5OGY2MyxcbiAgICAgICAgICBmb2dOZWFyOiAyOCxcbiAgICAgICAgICBmb2dGYXI6IDk1LFxuICAgICAgICAgIGhlbWlTa3k6IDB4ZmZkN2E4LFxuICAgICAgICAgIGhlbWlHbmQ6IDB4NDU1MDVlLFxuICAgICAgICAgIGhlbWlJbnQ6IDEuNCxcbiAgICAgICAgICBzdW5Db2xvcjogMHhmZmI3NmIsXG4gICAgICAgICAgc3VuSW50OiAyLjYsXG4gICAgICAgICAgc3VuUG9zOiBbMTgsIDEyLCAtMTZdIGFzIFtudW1iZXIsIG51bWJlciwgbnVtYmVyXSxcbiAgICAgICAgfTtcbiAgICAgIGNhc2UgJ3dldF9uaWdodCc6XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgc2t5Q29sb3I6IDB4MWIyNDM0LFxuICAgICAgICAgIGZvZ0NvbG9yOiAweDFmMjkzYixcbiAgICAgICAgICBmb2dOZWFyOiAxOCxcbiAgICAgICAgICBmb2dGYXI6IDYyLFxuICAgICAgICAgIGhlbWlTa3k6IDB4N2M5YmM0LFxuICAgICAgICAgIGhlbWlHbmQ6IDB4M2I0MjRjLFxuICAgICAgICAgIGhlbWlJbnQ6IDEuMjUsIC8vIEtlZXAgd2VsbC1saXQgc28gbmlnaHQgY3VyYnMvY2FycyBzdGF5IHN1cGVyIHJlYWRhYmxlIVxuICAgICAgICAgIHN1bkNvbG9yOiAweGZmZDE4YyxcbiAgICAgICAgICBzdW5JbnQ6IDEuOSxcbiAgICAgICAgICBzdW5Qb3M6IFstMTAsIDE2LCA2XSBhcyBbbnVtYmVyLCBudW1iZXIsIG51bWJlcl0sXG4gICAgICAgIH07XG4gICAgICBjYXNlICdtb3JuaW5nX2hpbGwnOlxuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIHNreUNvbG9yOiAweDlmYzRkOCxcbiAgICAgICAgICBmb2dDb2xvcjogMHhiNmQyZGYsXG4gICAgICAgICAgZm9nTmVhcjogMjYsXG4gICAgICAgICAgZm9nRmFyOiA4NSxcbiAgICAgICAgICBoZW1pU2t5OiAweGVhZjZmZixcbiAgICAgICAgICBoZW1pR25kOiAweDZiNjg1ZixcbiAgICAgICAgICBoZW1pSW50OiAxLjUsXG4gICAgICAgICAgc3VuQ29sb3I6IDB4ZmZmMmQ2LFxuICAgICAgICAgIHN1bkludDogMi42LFxuICAgICAgICAgIHN1blBvczogWzE0LCAyMiwgMTBdIGFzIFtudW1iZXIsIG51bWJlciwgbnVtYmVyXSxcbiAgICAgICAgfTtcbiAgICAgIGNhc2UgJ3NoZWx0ZXJlZCc6XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgc2t5Q29sb3I6IDB4OWJiMmJmLFxuICAgICAgICAgIGZvZ0NvbG9yOiAweDk4YWViOSxcbiAgICAgICAgICBmb2dOZWFyOiAyNixcbiAgICAgICAgICBmb2dGYXI6IDgwLFxuICAgICAgICAgIGhlbWlTa3k6IDB4ZjRmOGZjLFxuICAgICAgICAgIGhlbWlHbmQ6IDB4NTg2MDY2LFxuICAgICAgICAgIGhlbWlJbnQ6IDEuNDUsXG4gICAgICAgICAgc3VuQ29sb3I6IDB4ZmZmM2RlLFxuICAgICAgICAgIHN1bkludDogMi4xLFxuICAgICAgICAgIHN1blBvczogWy0xMiwgMTgsIDE0XSBhcyBbbnVtYmVyLCBudW1iZXIsIG51bWJlcl0sXG4gICAgICAgIH07XG4gICAgICBjYXNlICdmcmVpZ2h0JzpcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICBza3lDb2xvcjogMHg4ZmIwYzQsXG4gICAgICAgICAgZm9nQ29sb3I6IDB4OWRiOGM3LFxuICAgICAgICAgIGZvZ05lYXI6IDMwLFxuICAgICAgICAgIGZvZ0ZhcjogMTAwLFxuICAgICAgICAgIGhlbWlTa3k6IDB4ZTZmMmY4LFxuICAgICAgICAgIGhlbWlHbmQ6IDB4NWE2MjY2LFxuICAgICAgICAgIGhlbWlJbnQ6IDEuNDUsXG4gICAgICAgICAgc3VuQ29sb3I6IDB4ZmZmMGQ0LFxuICAgICAgICAgIHN1bkludDogMi41LFxuICAgICAgICAgIHN1blBvczogWzE2LCAyMiwgLTEwXSBhcyBbbnVtYmVyLCBudW1iZXIsIG51bWJlcl0sXG4gICAgICAgIH07XG4gICAgICBkZWZhdWx0OiAvLyBkYXlcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICBza3lDb2xvcjogMHhhNGM2ZGMsXG4gICAgICAgICAgZm9nQ29sb3I6IDB4YjRkMGUwLFxuICAgICAgICAgIGZvZ05lYXI6IDI4LFxuICAgICAgICAgIGZvZ0ZhcjogOTAsXG4gICAgICAgICAgaGVtaVNreTogMHhmMmY4ZmYsXG4gICAgICAgICAgaGVtaUduZDogMHg2YTZjNjgsXG4gICAgICAgICAgaGVtaUludDogMS41NSxcbiAgICAgICAgICBzdW5Db2xvcjogMHhmZmY1ZTAsXG4gICAgICAgICAgc3VuSW50OiAyLjUsXG4gICAgICAgICAgc3VuUG9zOiBbMTQsIDI0LCAxMl0gYXMgW251bWJlciwgbnVtYmVyLCBudW1iZXJdLFxuICAgICAgICB9O1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYWRkUm9hZE1hcmtpbmdzKGVudkdyb3VwOiBUSFJFRS5Hcm91cCwgY2hhbGxlbmdlOiBDaGFsbGVuZ2VTcGVjKTogdm9pZCB7XG4gICAgY29uc3QgbGluZU1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiAweGYwZWFkNiB9KTtcbiAgICBjb25zdCB5ZWxsb3dNYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoeyBjb2xvcjogMHhlOGI1MmMgfSk7XG4gICAgY29uc3QgZ3JhZGVBbmdsZSA9IE1hdGguYXRhbihjaGFsbGVuZ2Uuc2xvcGVHcmFkZSk7XG5cbiAgICAvLyBEYXNoZWQgY2VudGVybGluZSBhbG9uZyByb2FkIGFpc2xlIChzbGlnaHRseSBvZmZzZXQgZm9yIEhLIGxlZnQtaGFuZCBkcml2aW5nKVxuICAgIGZvciAobGV0IHogPSAtMTI7IHogPD0gMTI7IHogKz0gMy4yKSB7XG4gICAgICBjb25zdCBkYXNoID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoMC4xNCwgMS41KSwgbGluZU1hdCk7XG4gICAgICBkYXNoLnJvdGF0aW9uLnggPSAtTWF0aC5QSSAvIDIgKyBncmFkZUFuZ2xlO1xuICAgICAgZGFzaC5wb3NpdGlvbi5zZXQoMCwgZ2V0R3JvdW5kSGVpZ2h0KGNoYWxsZW5nZSwgMCwgeikgKyAwLjAyMiwgeik7XG4gICAgICBlbnZHcm91cC5hZGQoZGFzaCk7XG4gICAgfVxuXG4gICAgLy8gWWVsbG93IGRvdWJsZSBjdXJiIGxpbmUgb24gU2hhbSBTaHVpIFBvIC8gU2FpIFlpbmcgUHVuXG4gICAgaWYgKGNoYWxsZW5nZS5sb2NhdGlvbklkID09PSAnc2hhbV9zaHVpX3BvJyB8fCBjaGFsbGVuZ2UubG9jYXRpb25JZCA9PT0gJ3NhaV95aW5nX3B1bicpIHtcbiAgICAgIGNvbnN0IHlMaW5lID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoMC4xMiwgMjYpLCB5ZWxsb3dNYXQpO1xuICAgICAgeUxpbmUucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMiArIGdyYWRlQW5nbGU7XG4gICAgICB5TGluZS5wb3NpdGlvbi5zZXQoNC4xLCBnZXRHcm91bmRIZWlnaHQoY2hhbGxlbmdlLCA0LjEsIDApICsgMC4wMjIsIDApO1xuICAgICAgZW52R3JvdXAuYWRkKHlMaW5lKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZU9ic3RhY2xlTWVzaChvYnM6IE9ic3RhY2xlQm94LCBjaGFsbGVuZ2U6IENoYWxsZW5nZVNwZWMpOiBUSFJFRS5PYmplY3QzRCB7XG4gICAgY29uc3QgeUJhc2UgPSBnZXRHcm91bmRIZWlnaHQoY2hhbGxlbmdlLCBvYnMueCwgb2JzLnopO1xuICAgIGNvbnN0IGdyb3VwID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgZ3JvdXAucG9zaXRpb24uc2V0KG9icy54LCB5QmFzZSwgb2JzLnopO1xuICAgIGdyb3VwLnJvdGF0aW9uLnkgPSBvYnMueWF3O1xuXG4gICAgaWYgKG9icy5raW5kID09PSAnbnBjX2NhcicpIHtcbiAgICAgIGNvbnN0IHBhdGggPSBvYnMubnBjTW9kZWwgPT09ICdtcHYnID8gJ2Fzc2V0cy9tb2RlbHMvbnBjX21wdi5nbGInIDogJ2Fzc2V0cy9tb2RlbHMvbnBjX3NlZGFuLmdsYic7XG4gICAgICBjb25zdCBjYWNoZWQgPSB0aGlzLmdsYkNhY2hlLmdldChwYXRoKTtcbiAgICAgIGlmIChjYWNoZWQpIHtcbiAgICAgICAgY29uc3QgY2xvbmUgPSBjYWNoZWQuY2xvbmUodHJ1ZSk7XG4gICAgICAgIGlmIChvYnMuY29sb3IgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgIGNsb25lLnRyYXZlcnNlKChjaGlsZCkgPT4ge1xuICAgICAgICAgICAgaWYgKChjaGlsZCBhcyBUSFJFRS5NZXNoKS5pc01lc2gpIHtcbiAgICAgICAgICAgICAgY29uc3QgbSA9IGNoaWxkIGFzIFRIUkVFLk1lc2g7XG4gICAgICAgICAgICAgIGNvbnN0IG1hdCA9IG0ubWF0ZXJpYWwgYXMgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWw7XG4gICAgICAgICAgICAgIGlmIChtYXQgJiYgKG1hdC5uYW1lLmluY2x1ZGVzKCdOcGNCb2R5JykgfHwgbWF0Lm5hbWUuaW5jbHVkZXMoJ05wY01wdkJvZHknKSkpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBjb3B5ID0gbWF0LmNsb25lKCk7XG4gICAgICAgICAgICAgICAgY29weS5jb2xvci5zZXRIZXgob2JzLmNvbG9yISk7XG4gICAgICAgICAgICAgICAgbS5tYXRlcmlhbCA9IGNvcHk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICBncm91cC5hZGQoY2xvbmUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgbSA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICAgIG5ldyBUSFJFRS5Cb3hHZW9tZXRyeShvYnMud2lkdGgsIG9icy5oZWlnaHQsIG9icy5sZW5ndGgpLFxuICAgICAgICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiBvYnMuY29sb3IgPz8gMHg4Yjk1OWUsIHJvdWdobmVzczogMC40IH0pXG4gICAgICAgICk7XG4gICAgICAgIG0ucG9zaXRpb24ueSA9IG9icy5oZWlnaHQgKiAwLjU7XG4gICAgICAgIG0uY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgICAgIG0ucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgICAgIGdyb3VwLmFkZChtKTtcbiAgICAgIH1cbiAgICAgIGlmIChNYXRoLmFicyhjaGFsbGVuZ2Uuc2xvcGVHcmFkZSkgPiAxZS00KSB7XG4gICAgICAgIGNvbnN0IGdyYWRlQW5nbGUgPSBNYXRoLmF0YW4oY2hhbGxlbmdlLnNsb3BlR3JhZGUpO1xuICAgICAgICBncm91cC5yb3RhdGlvbi5vcmRlciA9ICdZWFonO1xuICAgICAgICBncm91cC5yb3RhdGlvbi54ID0gZ3JhZGVBbmdsZSAqIE1hdGguY29zKG9icy55YXcpO1xuICAgICAgICBncm91cC5yb3RhdGlvbi56ID0gLWdyYWRlQW5nbGUgKiBNYXRoLnNpbihvYnMueWF3KTtcbiAgICAgIH1cbiAgICAgIHJldHVybiBncm91cDtcbiAgICB9XG5cbiAgICBpZiAob2JzLmtpbmQgPT09ICdwaWxsYXInKSB7XG4gICAgICBjb25zdCB0b3BIID0gTWF0aC5tYXgoMC41LCBvYnMuaGVpZ2h0IC0gMS4xNSk7XG4gICAgICBjb25zdCBsb3dlciA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkob2JzLndpZHRoLCAxLjE1LCBvYnMubGVuZ3RoKSxcbiAgICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgbWFwOiB0aGlzLnN0cmlwZVRleCwgcm91Z2huZXNzOiAwLjY1IH0pXG4gICAgICApO1xuICAgICAgbG93ZXIucG9zaXRpb24ueSA9IDEuMTUgKiAwLjU7XG4gICAgICBsb3dlci5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICAgIGxvd2VyLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgICAgY29uc3QgdXBwZXIgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgbmV3IFRIUkVFLkJveEdlb21ldHJ5KG9icy53aWR0aCwgdG9wSCwgb2JzLmxlbmd0aCksXG4gICAgICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IG1hcDogdGhpcy50ZXh0dXJlcy5jb25jcmV0ZVdhbGwsIHJvdWdobmVzczogMC44NSB9KVxuICAgICAgKTtcbiAgICAgIHVwcGVyLnBvc2l0aW9uLnkgPSAxLjE1ICsgdG9wSCAqIDAuNTtcbiAgICAgIHVwcGVyLmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgICAgdXBwZXIucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgICBncm91cC5hZGQobG93ZXIsIHVwcGVyKTtcbiAgICAgIHJldHVybiBncm91cDtcbiAgICB9XG5cbiAgICBpZiAob2JzLmtpbmQgPT09ICdjb25lJykge1xuICAgICAgY29uc3QgYmFzZSA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkoMC40NiwgMC4wNiwgMC40NiksXG4gICAgICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweDIyMjYyYiwgcm91Z2huZXNzOiAwLjggfSlcbiAgICAgICk7XG4gICAgICBiYXNlLnBvc2l0aW9uLnkgPSAwLjAzO1xuICAgICAgY29uc3QgY29uZSA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICBuZXcgVEhSRUUuQ29uZUdlb21ldHJ5KDAuMTksIDAuNjgsIDEyKSxcbiAgICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4ZTg1YTI0LCByb3VnaG5lc3M6IDAuNDUgfSlcbiAgICAgICk7XG4gICAgICBjb25lLnBvc2l0aW9uLnkgPSAwLjM3O1xuICAgICAgY29uZS5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICAgIGNvbnN0IGJhbmQgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgbmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoMC4wODUsIDAuMTI1LCAwLjE0LCAxMiksXG4gICAgICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweGY4ZjhmNSwgZW1pc3NpdmU6IDB4ZGRkZGRkLCBlbWlzc2l2ZUludGVuc2l0eTogMC4zNSB9KVxuICAgICAgKTtcbiAgICAgIGJhbmQucG9zaXRpb24ueSA9IDAuNDQ7XG4gICAgICBncm91cC5hZGQoYmFzZSwgY29uZSwgYmFuZCk7XG4gICAgICByZXR1cm4gZ3JvdXA7XG4gICAgfVxuXG4gICAgaWYgKG9icy5raW5kID09PSAncmFpbGluZycpIHtcbiAgICAgIC8vIENsYXNzaWMgSEsgZ3JleS93aGl0ZSBwZWRlc3RyaWFuIGJhcnJpZXIgcmFpbGluZ1xuICAgICAgY29uc3QgcmFpbE1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweGQ4ZGNlMCwgcm91Z2huZXNzOiAwLjQyLCBtZXRhbG5lc3M6IDAuNSB9KTtcbiAgICAgIGNvbnN0IHRvcEJhciA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeShvYnMud2lkdGggKiAwLjYsIDAuMDcsIG9icy5sZW5ndGgpLCByYWlsTWF0KTtcbiAgICAgIHRvcEJhci5wb3NpdGlvbi55ID0gb2JzLmhlaWdodDtcbiAgICAgIGNvbnN0IG1pZEJhciA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeShvYnMud2lkdGggKiAwLjUsIDAuMDUsIG9icy5sZW5ndGgpLCByYWlsTWF0KTtcbiAgICAgIG1pZEJhci5wb3NpdGlvbi55ID0gb2JzLmhlaWdodCAqIDAuNTU7XG4gICAgICBncm91cC5hZGQodG9wQmFyLCBtaWRCYXIpO1xuICAgICAgY29uc3QgY291bnQgPSBNYXRoLm1heCgyLCBNYXRoLnJvdW5kKG9icy5sZW5ndGggLyAxLjgpKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDw9IGNvdW50OyBpKyspIHtcbiAgICAgICAgY29uc3QgeiA9IC1vYnMubGVuZ3RoICogMC41ICsgKGkgLyBjb3VudCkgKiBvYnMubGVuZ3RoO1xuICAgICAgICBjb25zdCBwb3N0ID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDAuMDgsIG9icy5oZWlnaHQsIDAuMDgpLCByYWlsTWF0KTtcbiAgICAgICAgcG9zdC5wb3NpdGlvbi5zZXQoMCwgb2JzLmhlaWdodCAqIDAuNSwgeik7XG4gICAgICAgIHBvc3QuY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgICAgIGdyb3VwLmFkZChwb3N0KTtcbiAgICAgIH1cbiAgICAgIHJldHVybiBncm91cDtcbiAgICB9XG5cbiAgICBpZiAob2JzLmtpbmQgPT09ICdjb250YWluZXInKSB7XG4gICAgICBjb25zdCBtYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgICBjb2xvcjogb2JzLmNvbG9yID8/IDB4MmM2MDc4LFxuICAgICAgICByb3VnaG5lc3M6IDAuNTgsXG4gICAgICAgIG1ldGFsbmVzczogMC4yNSxcbiAgICAgIH0pO1xuICAgICAgY29uc3QgYm94ID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KG9icy53aWR0aCwgb2JzLmhlaWdodCwgb2JzLmxlbmd0aCksIG1hdCk7XG4gICAgICBib3gucG9zaXRpb24ueSA9IG9icy5oZWlnaHQgKiAwLjU7XG4gICAgICBib3guY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgICBib3gucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgICBncm91cC5hZGQoYm94KTtcbiAgICAgIHJldHVybiBncm91cDtcbiAgICB9XG5cbiAgICBpZiAob2JzLmtpbmQgPT09ICdkb2NrJykge1xuICAgICAgY29uc3QgbWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgbWFwOiB0aGlzLnRleHR1cmVzLmNvbmNyZXRlV2FsbCwgcm91Z2huZXNzOiAwLjg1LCBjb2xvcjogMHhjOGM0YmMgfSk7XG4gICAgICBjb25zdCBwbGF0ID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KG9icy53aWR0aCwgb2JzLmhlaWdodCwgb2JzLmxlbmd0aCksIG1hdCk7XG4gICAgICBwbGF0LnBvc2l0aW9uLnkgPSBvYnMuaGVpZ2h0ICogMC41O1xuICAgICAgcGxhdC5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgICAgIHBsYXQuY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgICBjb25zdCBzdHJpcCA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkoMC4xOCwgMC4yNCwgb2JzLmxlbmd0aCksXG4gICAgICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IG1hcDogdGhpcy5zdHJpcGVUZXgsIHJvdWdobmVzczogMC42IH0pXG4gICAgICApO1xuICAgICAgc3RyaXAucG9zaXRpb24uc2V0KC1vYnMud2lkdGggKiAwLjUgLSAwLjAyLCBvYnMuaGVpZ2h0IC0gMC4xNCwgMCk7XG4gICAgICBncm91cC5hZGQocGxhdCwgc3RyaXApO1xuICAgICAgcmV0dXJuIGdyb3VwO1xuICAgIH1cblxuICAgIGlmIChvYnMua2luZCA9PT0gJ2N1cmInKSB7XG4gICAgICBjb25zdCBtYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBtYXA6IHRoaXMudGV4dHVyZXMucGF2aW5nLCByb3VnaG5lc3M6IDAuODIgfSk7XG4gICAgICBjb25zdCBtZXNoID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KG9icy53aWR0aCwgb2JzLmhlaWdodCwgb2JzLmxlbmd0aCksIG1hdCk7XG4gICAgICBtZXNoLnBvc2l0aW9uLnkgPSBvYnMuaGVpZ2h0ICogMC41O1xuICAgICAgbWVzaC5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgICAgIG1lc2guY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgICBpZiAoTWF0aC5hYnMoY2hhbGxlbmdlLnNsb3BlR3JhZGUpID4gMWUtNCkge1xuICAgICAgICBtZXNoLnJvdGF0aW9uLnggPSBNYXRoLmF0YW4oY2hhbGxlbmdlLnNsb3BlR3JhZGUpO1xuICAgICAgfVxuICAgICAgZ3JvdXAuYWRkKG1lc2gpO1xuICAgICAgcmV0dXJuIGdyb3VwO1xuICAgIH1cblxuICAgIC8vIERlZmF1bHQgY29uY3JldGUgd2FsbFxuICAgIGNvbnN0IHdhbGwgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5Cb3hHZW9tZXRyeShvYnMud2lkdGgsIG9icy5oZWlnaHQsIG9icy5sZW5ndGgpLFxuICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgbWFwOiB0aGlzLnRleHR1cmVzLmNvbmNyZXRlV2FsbCwgcm91Z2huZXNzOiAwLjg4IH0pXG4gICAgKTtcbiAgICB3YWxsLnBvc2l0aW9uLnkgPSBvYnMuaGVpZ2h0ICogMC41O1xuICAgIHdhbGwucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgd2FsbC5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICBncm91cC5hZGQod2FsbCk7XG4gICAgcmV0dXJuIGdyb3VwO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVTaWduTWVzaChzaWduOiBTaWduRGVmLCBjaGFsbGVuZ2U6IENoYWxsZW5nZVNwZWMpOiBUSFJFRS5PYmplY3QzRCB7XG4gICAgY29uc3QgdGV4ID0gdGhpcy5jcmVhdGVTaWduVGV4dHVyZShzaWduKTtcbiAgICBjb25zdCB3ID0gc2lnbi53aWR0aCA/PyAzLjQ7XG4gICAgY29uc3QgaCA9IHNpZ24uaGVpZ2h0ID8/IDAuODU7XG4gICAgY29uc3QgZ3JvdXAgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgICBjb25zdCB5QmFzZSA9IGdldEdyb3VuZEhlaWdodChjaGFsbGVuZ2UsIHNpZ24ueCwgc2lnbi56KTtcbiAgICBncm91cC5wb3NpdGlvbi5zZXQoc2lnbi54LCB5QmFzZSArIHNpZ24ueSwgc2lnbi56KTtcbiAgICBncm91cC5yb3RhdGlvbi55ID0gc2lnbi55YXc7XG5cbiAgICBjb25zdCBib2FyZCA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgbmV3IFRIUkVFLkJveEdlb21ldHJ5KHcsIGgsIDAuMDgpLFxuICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgICAgbWFwOiB0ZXgsXG4gICAgICAgIHJvdWdobmVzczogMC40NSxcbiAgICAgICAgZW1pc3NpdmU6IGNoYWxsZW5nZS5saWdodGluZyA9PT0gJ3dldF9uaWdodCcgPyAweDQ0M2EyNCA6IDB4MDAwMDAwLFxuICAgICAgICBlbWlzc2l2ZUludGVuc2l0eTogY2hhbGxlbmdlLmxpZ2h0aW5nID09PSAnd2V0X25pZ2h0JyA/IDAuNSA6IDAsXG4gICAgICB9KVxuICAgICk7XG4gICAgZ3JvdXAuYWRkKGJvYXJkKTtcbiAgICByZXR1cm4gZ3JvdXA7XG4gIH1cblxuICBwcml2YXRlIGFkZExvY2F0aW9uU2V0RHJlc3NpbmcoZW52R3JvdXA6IFRIUkVFLkdyb3VwLCBjaGFsbGVuZ2U6IENoYWxsZW5nZVNwZWMpOiB2b2lkIHtcbiAgICBpZiAoY2hhbGxlbmdlLmxvY2F0aW9uSWQgPT09ICdsb2tfZnUnKSB7XG4gICAgICAvLyBJbmRvb3IgY2VpbGluZyBzbGFiICgzLjY1bSBoaWdoIHNvIGNhbWVyYXMgc3RheSBjbGVhbmx5IGJlbmVhdGggd2hpbGUgY2xlYXJhbmNlIHNpZ24gbWFya3MgMi4xbSEpXG4gICAgICBjb25zdCBjZWlsID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICAgIG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KDIwLCAyNiksXG4gICAgICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweDY5NzA3OCwgcm91Z2huZXNzOiAwLjksIHNpZGU6IFRIUkVFLkRvdWJsZVNpZGUgfSlcbiAgICAgICk7XG4gICAgICBjZWlsLnJvdGF0aW9uLnggPSBNYXRoLlBJIC8gMjtcbiAgICAgIGNlaWwucG9zaXRpb24ueSA9IDMuNjU7XG4gICAgICBlbnZHcm91cC5hZGQoY2VpbCk7XG5cbiAgICAgIGNvbnN0IHR1YmVNYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoeyBjb2xvcjogMHhmZmY4ZTYgfSk7XG4gICAgICBmb3IgKGxldCB6ID0gLTg7IHogPD0gODsgeiArPSA0KSB7XG4gICAgICAgIGNvbnN0IHR1YmUgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkoMi42LCAwLjA4LCAwLjIyKSwgdHViZU1hdCk7XG4gICAgICAgIHR1YmUucG9zaXRpb24uc2V0KC0xLjUsIDMuNTgsIHopO1xuICAgICAgICBlbnZHcm91cC5hZGQodHViZSk7XG4gICAgICB9XG4gICAgICAvLyBTdWJ0bGUgY29uY3JldGUgcmFtcCBzaWxob3VldHRlIGF0IG5vcnRoIGVuZFxuICAgICAgY29uc3QgcmFtcCA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkoNC4yLCAwLjMsIDYuMCksXG4gICAgICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IG1hcDogdGhpcy50ZXh0dXJlcy5jb25jcmV0ZUZsb29yLCByb3VnaG5lc3M6IDAuOCB9KVxuICAgICAgKTtcbiAgICAgIHJhbXAucG9zaXRpb24uc2V0KC00LjYsIDAuOSwgLTkuMik7XG4gICAgICByYW1wLnJvdGF0aW9uLnggPSAwLjI4O1xuICAgICAgZW52R3JvdXAuYWRkKHJhbXApO1xuICAgIH0gZWxzZSBpZiAoY2hhbGxlbmdlLmxvY2F0aW9uSWQgPT09ICd3ZXN0X2tvd2xvb24nKSB7XG4gICAgICAvLyBWaWN0b3JpYSBIYXJib3VyLWluc3BpcmVkIHdhdGVyIHBsYW5lICsgZGlzdGFudCBISyBza3lsaW5lIHNpbGhvdWV0dGVzIVxuICAgICAgY29uc3Qgd2F0ZXIgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgbmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoMTQwLCAxNDApLFxuICAgICAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHgyYjRkNjMsIHJvdWdobmVzczogMC4yMiwgbWV0YWxuZXNzOiAwLjM1IH0pXG4gICAgICApO1xuICAgICAgd2F0ZXIucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgICAgIHdhdGVyLnBvc2l0aW9uLnNldCg2MiwgLTEuMSwgMCk7XG4gICAgICBlbnZHcm91cC5hZGQod2F0ZXIpO1xuXG4gICAgICBjb25zdCBibGRnQ29sb3JzID0gWzB4M2Q0YjVlLCAweDRiNTU2OCwgMHgzNjQ0NTQsIDB4NTU1YzZiXTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTQ7IGkrKykge1xuICAgICAgICBjb25zdCBoID0gMTQgKyAoKGkgKiAxOSkgJSAyOCk7XG4gICAgICAgIGNvbnN0IHcgPSA0ICsgKChpICogNykgJSA1KTtcbiAgICAgICAgY29uc3QgdG93ZXIgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkodywgaCwgdyksXG4gICAgICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IGJsZGdDb2xvcnNbaSAlIGJsZGdDb2xvcnMubGVuZ3RoXSwgcm91Z2huZXNzOiAwLjcgfSlcbiAgICAgICAgKTtcbiAgICAgICAgdG93ZXIucG9zaXRpb24uc2V0KDQyICsgKGkgJSAzKSAqIDcsIGggKiAwLjUgLSAxLjAsIC00NSArIGkgKiA3LjIpO1xuICAgICAgICBlbnZHcm91cC5hZGQodG93ZXIpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoY2hhbGxlbmdlLmxvY2F0aW9uSWQgPT09ICdzaGFtX3NodWlfcG8nKSB7XG4gICAgICAvLyBDbGFzc2ljIEhvbmcgS29uZyBUb25nLUxhdSBzaG9waG91c2UgZmFjYWRlcyBmbGFua2luZyBib3RoIHNpZGVzIG9mIHRoZSBzdHJlZXRcbiAgICAgIGNvbnN0IHBhbGV0dGUgPSBbMHhkNGM2YjIsIDB4YzRiOGE2LCAweGI4YzRiYywgMHhkOGI4YTQsIDB4YmZhOTkyXTtcbiAgICAgIGNvbnN0IGlzTmlnaHQgPSBjaGFsbGVuZ2UubGlnaHRpbmcgPT09ICd3ZXRfbmlnaHQnO1xuICAgICAgZm9yIChsZXQgc2lkZSBvZiBbLTEsIDFdKSB7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNjsgaSsrKSB7XG4gICAgICAgICAgY29uc3QgeiA9IC0xMi41ICsgaSAqIDUuMDtcbiAgICAgICAgICBjb25zdCBoID0gOS41ICsgKGkgJSAzKSAqIDIuNTtcbiAgICAgICAgICBjb25zdCBibGRnID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICAgICAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkoNC41LCBoLCA0LjcpLFxuICAgICAgICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgICAgICAgICAgbWFwOiB0aGlzLnRleHR1cmVzLmNvbmNyZXRlV2FsbCxcbiAgICAgICAgICAgICAgY29sb3I6IHBhbGV0dGVbKGkgKyAoc2lkZSA+IDAgPyAyIDogMCkpICUgcGFsZXR0ZS5sZW5ndGhdLFxuICAgICAgICAgICAgICByb3VnaG5lc3M6IDAuODUsXG4gICAgICAgICAgICB9KVxuICAgICAgICAgICk7XG4gICAgICAgICAgYmxkZy5wb3NpdGlvbi5zZXQoc2lkZSAqIDcuOCwgaCAqIDAuNSwgeik7XG4gICAgICAgICAgZW52R3JvdXAuYWRkKGJsZGcpO1xuXG4gICAgICAgICAgLy8gQ2FudGlsZXZlcmVkIEhLIHNob3Agc2lnbmJvYXJkIHN0aWNraW5nIG91dCBvdmVyIHNpZGV3YWxrIVxuICAgICAgICAgIGNvbnN0IHNpZ25Db2wgPSBpICUgMiA9PT0gMCA/IDB4ZTA1YTNhIDogMHgyNDkxNjg7XG4gICAgICAgICAgY29uc3Qgc2IgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgICAgIG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSgxLjQsIDAuNzUsIDAuMTQpLFxuICAgICAgICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgICAgICAgICAgY29sb3I6IHNpZ25Db2wsXG4gICAgICAgICAgICAgIGVtaXNzaXZlOiBzaWduQ29sLFxuICAgICAgICAgICAgICBlbWlzc2l2ZUludGVuc2l0eTogaXNOaWdodCA/IDAuOTUgOiAwLjEyLFxuICAgICAgICAgICAgICByb3VnaG5lc3M6IDAuMzUsXG4gICAgICAgICAgICB9KVxuICAgICAgICAgICk7XG4gICAgICAgICAgc2IucG9zaXRpb24uc2V0KHNpZGUgKiA1LjAsIDMuNiArIChpICUgMikgKiAwLjgsIHopO1xuICAgICAgICAgIGVudkdyb3VwLmFkZChzYik7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGNoYWxsZW5nZS5sb2NhdGlvbklkID09PSAnc2FpX3lpbmdfcHVuJykge1xuICAgICAgLy8gU3RlcHBlZCBzdG9uZSByZXRhaW5pbmcgd2FsbHMgJiBoaWxsc2lkZSB0b3duaG91c2VzIGFsb25nIHRoZSA4LWRlZ3JlZSBzbG9wZVxuICAgICAgY29uc3Qgd2FsbE1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IG1hcDogdGhpcy50ZXh0dXJlcy5jb25jcmV0ZVdhbGwsIGNvbG9yOiAweDljOTY4OSwgcm91Z2huZXNzOiAwLjkgfSk7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDY7IGkrKykge1xuICAgICAgICBjb25zdCB6ID0gLTEyICsgaSAqIDQuODtcbiAgICAgICAgY29uc3QgeSA9IGdldEdyb3VuZEhlaWdodChjaGFsbGVuZ2UsIDAsIHopO1xuICAgICAgICBjb25zdCB0ZXJyYWNlTCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSg0LjIsIDUuNSwgNC42KSwgd2FsbE1hdCk7XG4gICAgICAgIHRlcnJhY2VMLnBvc2l0aW9uLnNldCgtNy42LCB5ICsgMi40LCB6KTtcbiAgICAgICAgY29uc3QgdGVycmFjZVIgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkoNC4yLCA0LjIsIDQuNiksIHdhbGxNYXQpO1xuICAgICAgICB0ZXJyYWNlUi5wb3NpdGlvbi5zZXQoNy44LCB5ICsgMS44LCB6KTtcbiAgICAgICAgZW52R3JvdXAuYWRkKHRlcnJhY2VMLCB0ZXJyYWNlUik7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChjaGFsbGVuZ2UubG9jYXRpb25JZCA9PT0gJ2tvd2xvb25fY2l0eScpIHtcbiAgICAgIC8vIFNoZWx0ZXJlZCBwdWJsaWMgdHJhbnNwb3J0IGludGVyY2hhbmdlIGNhbm9weSByb29mXG4gICAgICBjb25zdCBjYW5vcHkgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgbmV3IFRIUkVFLkJveEdlb21ldHJ5KDE4LjUsIDAuMzUsIDIyKSxcbiAgICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4NWQ2ZDc4LCByb3VnaG5lc3M6IDAuNjUsIG1ldGFsbmVzczogMC4yNSB9KVxuICAgICAgKTtcbiAgICAgIGNhbm9weS5wb3NpdGlvbi5zZXQoLTEuMCwgNS4xLCAtMi41KTtcbiAgICAgIGNhbm9weS5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICAgIGVudkdyb3VwLmFkZChjYW5vcHkpO1xuICAgIH0gZWxzZSBpZiAoY2hhbGxlbmdlLmxvY2F0aW9uSWQgPT09ICdrd2FpX2NodW5nJykge1xuICAgICAgLy8gRGlzdGFudCBoYXJib3IgZ2FudHJ5IGNyYW5lIHNpbGhvdWV0dGVzIGZvciBhdXRoZW50aWMgS3dhaSBDaHVuZyBmcmVpZ2h0IHlhcmQgdmliZVxuICAgICAgY29uc3QgY3JhbmVNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHgzYjZlOGMsIHJvdWdobmVzczogMC42IH0pO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHtcbiAgICAgICAgY29uc3QgbGVnID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDEuMiwgMjIsIDEuMiksIGNyYW5lTWF0KTtcbiAgICAgICAgbGVnLnBvc2l0aW9uLnNldCgyNCwgMTEsIC0xOCArIGkgKiAxNik7XG4gICAgICAgIGNvbnN0IGJvb20gPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkoMTYsIDEuMSwgMS4xKSwgY3JhbmVNYXQpO1xuICAgICAgICBib29tLnBvc2l0aW9uLnNldCgyMCwgMjAsIC0xOCArIGkgKiAxNik7XG4gICAgICAgIGVudkdyb3VwLmFkZChsZWcsIGJvb20pO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IFZlaGljbGVJZCwgVmVoaWNsZVNwZWMgfSBmcm9tICcuL3R5cGVzJztcblxuLyoqXG4gKiBDb29yZGluYXRlIGNvbnZlbnRpb24gaW4gVGhyZWUuanMgdmVoaWNsZSBsb2NhbCBzcGFjZTpcbiAqICArWCA9IHJpZ2h0IChkcml2ZXIgc2lkZSBpbiBSaWdodC1IYW5kLURyaXZlIEhLIHZlaGljbGVzISlcbiAqICArWSA9IHVwXG4gKiAgLVogPSBmb3J3YXJkIChub3NlIG9mIHZlaGljbGUpXG4gKiAgK1ogPSBiYWNrd2FyZCAodGFpbCBvZiB2ZWhpY2xlKVxuICovXG5leHBvcnQgY29uc3QgVkVISUNMRVM6IFJlY29yZDxWZWhpY2xlSWQsIFZlaGljbGVTcGVjPiA9IHtcbiAgaGF0Y2hiYWNrOiB7XG4gICAgaWQ6ICdoYXRjaGJhY2snLFxuICAgIG1vZGVsUGF0aDogJ2Fzc2V0cy9tb2RlbHMvaGF0Y2hiYWNrLmdsYicsXG4gICAgbmFtZVpoOiAnXHU2M0VEXHU4MENDXHU3OUMxXHU1QkI2XHU4RUNBJyxcbiAgICBuYW1lRW46ICdDb21wYWN0IEhhdGNoYmFjaycsXG4gICAgZGVzY1poOiAnXHU4RUY4XHU4REREXHU3N0VEXHUzMDAxXHU4RjQ5XHU1RjRFXHU5NzQ4XHU2RDNCXHVGRjBDXHU5MDY5XHU1NDA4XHU1QzRCXHU5MEE4XHU3QTg0XHU0RjREXHU1M0NBXHU4ODU3XHU5MDhBU1x1NEY0RCcsXG4gICAgZGVzY0VuOiAnU2hvcnQgd2hlZWxiYXNlICYgbmltYmxlIGxvY2sgZm9yIHRpZ2h0IGVzdGF0ZSBiYXlzICYgUy1zbG90cycsXG4gICAgbGVuZ3RoOiAzLjk2LFxuICAgIHdpZHRoOiAxLjcyLFxuICAgIGhlaWdodDogMS41MCxcbiAgICB3aGVlbGJhc2U6IDIuNTAsXG4gICAgZnJvbnRPdmVyaGFuZzogMC43MyxcbiAgICByZWFyT3Zlcmhhbmc6IDAuNzMsXG4gICAgbWF4U3RlZXJSYWQ6IDAuNjQsIC8vIH4zNi41IGRlZ1xuICAgIG1heEZvcndhcmRTcGVlZDogMTAuNSxcbiAgICBtYXhSZXZlcnNlU3BlZWQ6IDQuNSxcbiAgICBhY2NlbEZvcmNlOiA2LjIsXG4gICAgYnJha2VGb3JjZTogMTEuNSxcbiAgICBtYXNzOiAxMTgwLFxuICAgIGhhc1JlYXJDYW06IGZhbHNlLFxuICAgIGRyaXZlckV5ZTogeyB4OiAwLjM2LCB5OiAxLjI0LCB6OiAwLjA0IH0sXG4gICAgbGVmdE1pcnJvclBvczogeyB4OiAtMS4wNCwgeTogMS4wMiwgejogLTAuNDggfSxcbiAgICByaWdodE1pcnJvclBvczogeyB4OiAxLjA0LCB5OiAxLjAyLCB6OiAtMC40OCB9LFxuICAgIGNlbnRlck1pcnJvclBvczogeyB4OiAwLjAsIHk6IDEuMzIsIHo6IC0wLjM1IH0sXG4gICAgbGVmdE1pcnJvcllhdzogMC4yMixcbiAgICByaWdodE1pcnJvcllhdzogLTAuMjIsXG4gICAgY2VudGVyTWlycm9yUGl0Y2g6IC0wLjA1LFxuICAgIGNlbnRlck1pcnJvckZvdjogNDYsXG4gICAgZGFzaFk6IDAuNzgsXG4gICAgZGFzaFo6IC0wLjU4LFxuICAgIGRhc2hDb2xvcjogMHgyNjJjMzIsXG4gICAgYWNjZW50Q29sb3I6IDB4NTc4Y2EzLFxuICAgIGhhc1JldmVyc2VCZWVwOiBmYWxzZSxcbiAgfSxcbiAgdmFuOiB7XG4gICAgaWQ6ICd2YW4nLFxuICAgIG1vZGVsUGF0aDogJ2Fzc2V0cy9tb2RlbHMvdmFuLmdsYicsXG4gICAgbmFtZVpoOiAnXHU1QkEyXHU4Q0E4XHU4RUNBIChcdThDQThWYW4pJyxcbiAgICBuYW1lRW46ICdISyBQYW5lbCBDYXJnbyBWYW4nLFxuICAgIGRlc2NaaDogJ1x1NUU3M1x1OTgyRFx1NTc1MFx1NTlGRlx1ODk5Nlx1OTFDRVx1OUFEOFx1RkYwQ1x1OEVDQVx1OEVBQlx1NjVCOVx1NkI2M1x1OTA2OVx1NTQwOFx1NjU5Q1x1NTc2MVx1NTNDQVx1N0E4NFx1NURGNycsXG4gICAgZGVzY0VuOiAnSGlnaCBjYWItb3ZlciBzZWF0aW5nICYgYm94eSBmbGFua3MgZm9yIHNsb3BlcyBhbmQgbG9hZGluZyBsYW5lcycsXG4gICAgbGVuZ3RoOiA0LjY4LFxuICAgIHdpZHRoOiAxLjc4LFxuICAgIGhlaWdodDogMS45NixcbiAgICB3aGVlbGJhc2U6IDIuODUsXG4gICAgZnJvbnRPdmVyaGFuZzogMC44OSxcbiAgICByZWFyT3Zlcmhhbmc6IDAuOTQsXG4gICAgbWF4U3RlZXJSYWQ6IDAuNjIsXG4gICAgbWF4Rm9yd2FyZFNwZWVkOiAxMC4wLFxuICAgIG1heFJldmVyc2VTcGVlZDogNC4yLFxuICAgIGFjY2VsRm9yY2U6IDUuNCxcbiAgICBicmFrZUZvcmNlOiAxMC41LFxuICAgIG1hc3M6IDE4NTAsXG4gICAgaGFzUmVhckNhbTogZmFsc2UsXG4gICAgZHJpdmVyRXllOiB7IHg6IDAuNDQsIHk6IDEuNTYsIHo6IC0xLjI1IH0sXG4gICAgbGVmdE1pcnJvclBvczogeyB4OiAtMS4wOCwgeTogMS4yOCwgejogLTEuNjYgfSxcbiAgICByaWdodE1pcnJvclBvczogeyB4OiAxLjA4LCB5OiAxLjI4LCB6OiAtMS42NiB9LFxuICAgIGNlbnRlck1pcnJvclBvczogeyB4OiAwLjAsIHk6IDEuNjgsIHo6IC0xLjU1IH0sXG4gICAgbGVmdE1pcnJvcllhdzogMC4yMCxcbiAgICByaWdodE1pcnJvcllhdzogLTAuMjAsXG4gICAgY2VudGVyTWlycm9yUGl0Y2g6IC0wLjA3LFxuICAgIGNlbnRlck1pcnJvckZvdjogNDgsXG4gICAgZGFzaFk6IDEuMDgsXG4gICAgZGFzaFo6IC0xLjgyLFxuICAgIGRhc2hDb2xvcjogMHgyYjMwMzYsXG4gICAgYWNjZW50Q29sb3I6IDB4ZDhkY2UwLFxuICAgIGhhc1JldmVyc2VCZWVwOiBmYWxzZSxcbiAgfSxcbiAgbWluaWJ1czoge1xuICAgIGlkOiAnbWluaWJ1cycsXG4gICAgbW9kZWxQYXRoOiAnYXNzZXRzL21vZGVscy9taW5pYnVzLmdsYicsXG4gICAgbmFtZVpoOiAnXHU3REEwXHU5ODAyXHU1QzA4XHU3RERBXHU1QzBGXHU1REY0JyxcbiAgICBuYW1lRW46ICdHcmVlbi1Sb29mIE1pbmlidXMnLFxuICAgIGRlc2NaaDogJ1x1OTU3N1x1OEVDQVx1OEVBQlx1OTE0RFx1NUJFQ1x1OTVDQVx1OEVDQVx1OTgyRFx1RkYwQ1x1OEY0OVx1NUY0RVx1OTcwMFx1OTgxMFx1NzU1OVx1NTE2N1x1OEYyQVx1NURFRScsXG4gICAgZGVzY0VuOiAnTG9uZ2VyIHdoZWVsYmFzZSB3aXRoIHBhbm9yYW1pYyBjYWI7IHdhdGNoIGlubmVyIHJlYXIgd2hlZWwgY3V0LWluJyxcbiAgICBsZW5ndGg6IDYuNjAsXG4gICAgd2lkdGg6IDIuMDQsXG4gICAgaGVpZ2h0OiAyLjY2LFxuICAgIHdoZWVsYmFzZTogMy44MCxcbiAgICBmcm9udE92ZXJoYW5nOiAxLjM1LFxuICAgIHJlYXJPdmVyaGFuZzogMS40NSxcbiAgICBtYXhTdGVlclJhZDogMC42MCxcbiAgICBtYXhGb3J3YXJkU3BlZWQ6IDkuNSxcbiAgICBtYXhSZXZlcnNlU3BlZWQ6IDMuOCxcbiAgICBhY2NlbEZvcmNlOiA0LjYsXG4gICAgYnJha2VGb3JjZTogOS44LFxuICAgIG1hc3M6IDM2MDAsXG4gICAgaGFzUmVhckNhbTogZmFsc2UsXG4gICAgZHJpdmVyRXllOiB7IHg6IDAuNTQsIHk6IDEuODgsIHo6IC0yLjQyIH0sXG4gICAgbGVmdE1pcnJvclBvczogeyB4OiAtMS4yMiwgeTogMS41NiwgejogLTIuOTAgfSxcbiAgICByaWdodE1pcnJvclBvczogeyB4OiAxLjIyLCB5OiAxLjU2LCB6OiAtMi45MCB9LFxuICAgIGNlbnRlck1pcnJvclBvczogeyB4OiAwLjAsIHk6IDIuMDgsIHo6IC0yLjcwIH0sXG4gICAgbGVmdE1pcnJvcllhdzogMC4xOCxcbiAgICByaWdodE1pcnJvcllhdzogLTAuMTgsXG4gICAgY2VudGVyTWlycm9yUGl0Y2g6IC0wLjA4LFxuICAgIGNlbnRlck1pcnJvckZvdjogNTAsXG4gICAgZGFzaFk6IDEuMzUsXG4gICAgZGFzaFo6IC0yLjkyLFxuICAgIGRhc2hDb2xvcjogMHgyNDMzMmEsXG4gICAgYWNjZW50Q29sb3I6IDB4MWE3YTQyLFxuICAgIGhhc1JldmVyc2VCZWVwOiB0cnVlLFxuICB9LFxuICBidXM6IHtcbiAgICBpZDogJ2J1cycsXG4gICAgbW9kZWxQYXRoOiAnYXNzZXRzL21vZGVscy9idXMuZ2xiJyxcbiAgICBuYW1lWmg6ICdcdTk2RDlcdTVDNjRcdTVERjRcdTU4RUInLFxuICAgIG5hbWVFbjogJ0RvdWJsZS1EZWNrZXIgQnVzJyxcbiAgICBkZXNjWmg6ICdcdTVERThcdTU3OEJcdTk1Q0FcdTczQkJcdTc0ODNcdThFQ0FcdTk4MkRcdUZGMENcdTkxNERcdTUwOTlcdTU0MDhcdTg5OEZcdTUwMTJcdThFQ0FcdTkzRTFcdTk4MkRcdUZGMENcdTk2NTBcdTlBRDhcdTU4MzRcdTU3MzBcdTc5ODFcdTUxNjUnLFxuICAgIGRlc2NFbjogJ0Jyb2FkIGdsYXplZCBub3NlICYgbGVnYWwgcmVhciB2aXNpYmlsaXR5IGNhbTsgaGlnaCBjbGVhcmFuY2Ugb25seScsXG4gICAgbGVuZ3RoOiAxMC40MCxcbiAgICB3aWR0aDogMi40OCxcbiAgICBoZWlnaHQ6IDQuMjIsXG4gICAgd2hlZWxiYXNlOiA1LjU1LFxuICAgIGZyb250T3Zlcmhhbmc6IDIuMTAsXG4gICAgcmVhck92ZXJoYW5nOiAyLjc1LFxuICAgIG1heFN0ZWVyUmFkOiAwLjY1LFxuICAgIG1heEZvcndhcmRTcGVlZDogOC44LFxuICAgIG1heFJldmVyc2VTcGVlZDogMy4yLFxuICAgIGFjY2VsRm9yY2U6IDMuNyxcbiAgICBicmFrZUZvcmNlOiA5LjAsXG4gICAgbWFzczogMTQ1MDAsXG4gICAgaGFzUmVhckNhbTogdHJ1ZSxcbiAgICBkcml2ZXJFeWU6IHsgeDogMC43MiwgeTogMi4xMCwgejogLTQuNDUgfSxcbiAgICBsZWZ0TWlycm9yUG9zOiB7IHg6IC0xLjQ4LCB5OiAxLjk4LCB6OiAtNS4xMiB9LFxuICAgIHJpZ2h0TWlycm9yUG9zOiB7IHg6IDEuNDgsIHk6IDEuOTgsIHo6IC01LjEyIH0sXG4gICAgLy8gTW91bnRlZCBoaWdoIG9uIHJlYXIgZXh0ZXJpb3IgYnVsa2hlYWQgcG9pbnRpbmcgZG93bi1iYWNrXG4gICAgY2VudGVyTWlycm9yUG9zOiB7IHg6IDAuMCwgeTogMy4zMCwgejogNS4xOCB9LFxuICAgIGxlZnRNaXJyb3JZYXc6IDAuMTYsXG4gICAgcmlnaHRNaXJyb3JZYXc6IC0wLjE2LFxuICAgIGNlbnRlck1pcnJvclBpdGNoOiAtMC40NCxcbiAgICBjZW50ZXJNaXJyb3JGb3Y6IDgyLFxuICAgIGRhc2hZOiAxLjU0LFxuICAgIGRhc2haOiAtNC45NixcbiAgICBkYXNoQ29sb3I6IDB4MjYyNjJhLFxuICAgIGFjY2VudENvbG9yOiAweGQ2OWUzZCxcbiAgICBoYXNSZXZlcnNlQmVlcDogdHJ1ZSxcbiAgfSxcbiAgdHJ1Y2s6IHtcbiAgICBpZDogJ3RydWNrJyxcbiAgICBtb2RlbFBhdGg6ICdhc3NldHMvbW9kZWxzL3RydWNrLmdsYicsXG4gICAgbmFtZVpoOiAnXHU5MUNEXHU1NzhCXHU1QkM2XHU2NTk3XHU4Q0E4XHU4RUNBJyxcbiAgICBuYW1lRW46ICdIZWF2eSBCb3ggVHJ1Y2snLFxuICAgIGRlc2NaaDogJ1x1OUFEOFx1OTlENVx1OTlEQlx1NUJBNFx1OTE0RFx1NUJDNlx1NjU5N1x1OENBOFx1N0JCMVx1RkYwQ1x1NTU4NFx1NzUyOFx1OTZEOVx1NTA3NFx1OTNFMVx1ODIwN1x1NTAxMlx1OEVDQVx1OTNFMVx1OTgyRFx1NTdDQlx1NTNGMCcsXG4gICAgZGVzY0VuOiAnSGlnaCBjYWIgJiByaWdpZCBjYXJnbyBib3g7IHJlbHkgb24gc2lkZSBtaXJyb3JzICsgd2lkZSByZWFyIGNhbScsXG4gICAgbGVuZ3RoOiA4LjYwLFxuICAgIHdpZHRoOiAyLjQyLFxuICAgIGhlaWdodDogMy40NSxcbiAgICB3aGVlbGJhc2U6IDQuOTAsXG4gICAgZnJvbnRPdmVyaGFuZzogMS41NSxcbiAgICByZWFyT3Zlcmhhbmc6IDIuMTUsXG4gICAgbWF4U3RlZXJSYWQ6IDAuNjIsXG4gICAgbWF4Rm9yd2FyZFNwZWVkOiA4LjgsXG4gICAgbWF4UmV2ZXJzZVNwZWVkOiAzLjIsXG4gICAgYWNjZWxGb3JjZTogMy45LFxuICAgIGJyYWtlRm9yY2U6IDkuMixcbiAgICBtYXNzOiAxMTIwMCxcbiAgICBoYXNSZWFyQ2FtOiB0cnVlLFxuICAgIGRyaXZlckV5ZTogeyB4OiAwLjY2LCB5OiAyLjMwLCB6OiAtMy41NSB9LFxuICAgIGxlZnRNaXJyb3JQb3M6IHsgeDogLTEuNDQsIHk6IDIuMTIsIHo6IC00LjA4IH0sXG4gICAgcmlnaHRNaXJyb3JQb3M6IHsgeDogMS40NCwgeTogMi4xMiwgejogLTQuMDggfSxcbiAgICAvLyBNb3VudGVkIGhpZ2ggb24gcmVhciBvZiBjYXJnbyBib3ggcG9pbnRpbmcgZG93bi1iYWNrIGF0IGRvY2tcbiAgICBjZW50ZXJNaXJyb3JQb3M6IHsgeDogMC4wLCB5OiAzLjI1LCB6OiA0LjMwIH0sXG4gICAgbGVmdE1pcnJvcllhdzogMC4xNixcbiAgICByaWdodE1pcnJvcllhdzogLTAuMTYsXG4gICAgY2VudGVyTWlycm9yUGl0Y2g6IC0wLjQ4LFxuICAgIGNlbnRlck1pcnJvckZvdjogODQsXG4gICAgZGFzaFk6IDEuNzQsXG4gICAgZGFzaFo6IC00LjA0LFxuICAgIGRhc2hDb2xvcjogMHgyMzJkMzMsXG4gICAgYWNjZW50Q29sb3I6IDB4Mjg3MDg1LFxuICAgIGhhc1JldmVyc2VCZWVwOiB0cnVlLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IFZFSElDTEVfT1JERVI6IFZlaGljbGVJZFtdID0gWydoYXRjaGJhY2snLCAndmFuJywgJ21pbmlidXMnLCAnYnVzJywgJ3RydWNrJ107XG4iLCAiaW1wb3J0IHsgQ0hBTExFTkdFUyB9IGZyb20gJy4vY2hhbGxlbmdlcyc7XG5pbXBvcnQgeyB0IH0gZnJvbSAnLi9pMThuJztcbmltcG9ydCB7IElucHV0TWFuYWdlciB9IGZyb20gJy4vaW5wdXQnO1xuaW1wb3J0IHsgTWlycm9yUmVjdFB4IH0gZnJvbSAnLi9taXJyb3JzJztcbmltcG9ydCB7XG4gIEF1dG9HZWFyLFxuICBDYW1lcmFNb2RlLFxuICBDYXJQaHlzaWNzU3RhdGUsXG4gIENoYWxsZW5nZVNwZWMsXG4gIEdlYXIsXG4gIExhbmcsXG4gIE1hbnVhbEdlYXIsXG4gIE1lZGFsLFxuICBNaXJyb3JTbG90LFxuICBTYXZlRGF0YSxcbiAgU2NyZWVuTW9kZSxcbiAgVHJhbnNtaXNzaW9uTW9kZSxcbiAgVmVoaWNsZUlkLFxuICBWZWhpY2xlU3BlYyxcbn0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBWRUhJQ0xFX09SREVSLCBWRUhJQ0xFUyB9IGZyb20gJy4vdmVoaWNsZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFVJQ2FsbGJhY2tzIHtcbiAgb25TdGFydDogKCkgPT4gdm9pZDtcbiAgb25TZWxlY3RDaGFsbGVuZ2U6IChpZDogc3RyaW5nKSA9PiB2b2lkO1xuICBvblNlbGVjdFZlaGljbGU6IChpZDogVmVoaWNsZUlkKSA9PiB2b2lkO1xuICBvblRvZ2dsZUxhbmc6ICgpID0+IHZvaWQ7XG4gIG9uU2V0VHJhbnNtaXNzaW9uOiAobW9kZTogVHJhbnNtaXNzaW9uTW9kZSwgZm9yZ2l2aW5nPzogYm9vbGVhbikgPT4gdm9pZDtcbiAgb25Ub2dnbGVDYW1lcmE6ICgpID0+IHZvaWQ7XG4gIG9uUmV0cnk6ICgpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlTXV0ZTogKCkgPT4gdm9pZDtcbiAgb25TaGlmdEdlYXI6IChnZWFyOiBHZWFyKSA9PiB2b2lkO1xuICBvblRvZ2dsZUhhbmRicmFrZTogKCkgPT4gdm9pZDtcbiAgb25SZXN0YXJ0SWduaXRpb246ICgpID0+IHZvaWQ7XG4gIG9uVGFwTWlycm9yOiAoc2xvdDogTWlycm9yU2xvdCkgPT4gdm9pZDtcbiAgb25OZXh0Q2hhbGxlbmdlOiAoKSA9PiB2b2lkO1xuICBvbkZpcnN0R2VzdHVyZTogKCkgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIFVJQ29udHJvbGxlciB7XG4gIHByaXZhdGUgcm9vdDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgY2I6IFVJQ2FsbGJhY2tzO1xuICBwcml2YXRlIGlucHV0OiBJbnB1dE1hbmFnZXI7XG5cbiAgLy8gRHluYW1pYyBlbGVtZW50cyBjYWNoZWQgZm9yIDYwZnBzIHVwZGF0ZXMgd2l0aG91dCBpbm5lckhUTUwgdGhyYXNoaW5nXG4gIHByaXZhdGUgdGl0bGVPdmVybGF5ITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaHVkTGF5ZXIhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBzdGF0dXNCYW5uZXIhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBzdGF0dXNUaW1lciA9IDA7XG5cbiAgcHJpdmF0ZSBtaXJyb3JIaXRzITogUmVjb3JkPE1pcnJvclNsb3QsIEhUTUxFbGVtZW50PjtcbiAgcHJpdmF0ZSBtaXJyb3JMYWJlbHMhOiBSZWNvcmQ8TWlycm9yU2xvdCwgSFRNTEVsZW1lbnQ+O1xuICBwcml2YXRlIGNlbnRlckJhZGdlITogSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBzdGFnZUxhYmVsRWwhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBjb250YWN0c0VsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgc3BlZWRFbCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHJwbUVsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZ2VhclJlYWRvdXRFbCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJheURvdHMhOiBIVE1MRWxlbWVudFtdO1xuXG4gIHByaXZhdGUgd2hlZWxSb3RvciE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGNsdXRjaFBlZGFsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYnJha2VQZWRhbCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHRocm90dGxlUGVkYWwhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBjbHV0Y2hCYXIhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBicmFrZUJhciE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHRocm90dGxlQmFyITogSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBnZWFyQm94RWwhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBoYkJ0biE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGlnbkJ0biE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGNhbUJ0biE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG11dGVCdG4hOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBsYW5nQnRuITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdHJhbnNIdWRCdG4hOiBIVE1MRWxlbWVudDtcblxuICBwcml2YXRlIHBpY2tlck1vZGFsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaGVscE1vZGFsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgd2luTW9kYWwhOiBIVE1MRWxlbWVudDtcblxuICBwcml2YXRlIHdoZWVsUG9pbnRlcklkOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB3aGVlbENlbnRlciA9IHsgeDogMCwgeTogMCB9O1xuICBwcml2YXRlIHdoZWVsU3RhcnRBbmdsZSA9IDA7XG4gIHByaXZhdGUgd2hlZWxBY2N1bSA9IDA7XG5cbiAgcHJpdmF0ZSBsYXN0TGFuZzogTGFuZyA9ICd6aCc7XG4gIHByaXZhdGUgbGFzdFRyYW5zOiBUcmFuc21pc3Npb25Nb2RlID0gJ2F1dG8nO1xuICBwcml2YXRlIGxhc3RHZWFyOiBHZWFyID0gJ0QnO1xuICBwcml2YXRlIGxhc3RWZWhpY2xlSWQ6IFZlaGljbGVJZCA9ICdoYXRjaGJhY2snO1xuICBwcml2YXRlIGxhc3RDaGFsbGVuZ2VJZCA9ICdsb2tfZnVfMSc7XG5cbiAgY29uc3RydWN0b3Iocm9vdDogSFRNTEVsZW1lbnQsIGlucHV0OiBJbnB1dE1hbmFnZXIsIGNiOiBVSUNhbGxiYWNrcykge1xuICAgIHRoaXMucm9vdCA9IHJvb3Q7XG4gICAgdGhpcy5pbnB1dCA9IGlucHV0O1xuICAgIHRoaXMuY2IgPSBjYjtcbiAgICB0aGlzLmJ1aWxkRE9NKCk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkRE9NKCk6IHZvaWQge1xuICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSBgXG4gICAgICA8IS0tIFRJVExFIE9WRVJMQVkgLS0+XG4gICAgICA8ZGl2IGlkPVwidGl0bGUtb3ZlcmxheVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtdG9wLWJhclwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJoay1zdHJlZXQtc2lnblwiPlxuICAgICAgICAgICAgPGgxIGlkPVwidC10aXRsZVwiPlx1OTk5OVx1NkUyRlx1NkNDQVx1OEVDQVx1OEE4QzwvaDE+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VidGl0bGVcIiBpZD1cInQtc3ViXCI+SE9ORyBLT05HIFBBUktJTkcgRElBUlkgXHUwMEI3IFJIRCAzLU1JUlJPUjwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgc3R5bGU9XCJkaXNwbGF5OmZsZXg7IGdhcDo4cHg7IGZsZXgtd3JhcDp3cmFwO1wiPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImhrLWJ0blwiIGlkPVwidC1sYW5nLWJ0blwiPkVOIC8gXHU3RTQxPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiaGstYnRuXCIgaWQ9XCJ0LW11dGUtYnRuXCI+XHVEODNEXHVERDBBPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1ib3R0b20tZG9ja1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1jYXJkXCI+XG4gICAgICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEzcHg7IGNvbG9yOiNmN2M3Njg7IGZvbnQtd2VpZ2h0OjcwMDtcIiBpZD1cInQtY3VycmVudC1zdGFnZVwiPjwvZGl2PlxuICAgICAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxMnB4OyBvcGFjaXR5OjAuODU7IG1hcmdpbi10b3A6M3B4O1wiIGlkPVwidC1pbnNwaXJlZFwiPjwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWNhcmQtcm93XCI+XG4gICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJoay1idG4gZGFya1wiIGlkPVwidC10cmFucy1hdXRvXCI+PC9idXR0b24+XG4gICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJoay1idG4gZGFya1wiIGlkPVwidC10cmFucy1tYW51YWxcIj48L2J1dHRvbj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImhrLWJ0biBkYXJrXCIgaWQ9XCJ0LWZvcmdpdmluZy1idG5cIj48L2J1dHRvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgc3R5bGU9XCJkaXNwbGF5OmZsZXg7IGdhcDoxMHB4OyBmbGV4LXdyYXA6d3JhcDsgYWxpZ24taXRlbXM6Y2VudGVyO1wiPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImhrLWJ0biBhbWJlclwiIGlkPVwidC1zdGFnZXMtYnRuXCIgc3R5bGU9XCJwYWRkaW5nOjEycHggMThweDsgZm9udC1zaXplOjE1cHg7XCI+PC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiaGstYnRuIHByaW1hcnkgdGl0bGUtY3RhXCIgaWQ9XCJ0LXN0YXJ0LWJ0blwiIGFyaWEtbGFiZWw9XCJTdGFydFwiIGRhdGEtc3RhcnQ9XCJ0cnVlXCI+PC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDwhLS0gSU4tR0FNRSBIVUQgLS0+XG4gICAgICA8ZGl2IGlkPVwiaHVkLWxheWVyXCIgY2xhc3M9XCJoaWRkZW5cIj5cbiAgICAgICAgPCEtLSBUb3AgQmFyIC0tPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaHVkLXRvcFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJodWQtbGVmdC1jbHVzdGVyXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiaGstYnRuIGRhcmtcIiBpZD1cImgtbWVudS1idG5cIj5cdTI2MzA8L2J1dHRvbj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJodWQtcGlsbFwiIGlkPVwiaC1zdGFnZS1waWxsXCI+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiaHVkLXBpbGxcIj48c3BhbiBpZD1cImgtaGl0cy1sYmxcIj5cdTc4QjBcdTY0RTY8L3NwYW4+IDxzdHJvbmcgY2xhc3M9XCJtb25vXCIgaWQ9XCJoLWhpdHMtdmFsXCI+MDwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJodWQtcmlnaHQtY2x1c3RlclwiPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImhrLWJ0biBkYXJrXCIgaWQ9XCJoLXRyYW5zLWJ0blwiPjwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImhrLWJ0biBkYXJrXCIgaWQ9XCJoLWNhbS1idG5cIj48L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJoay1idG4gZGFya1wiIGlkPVwiaC1yZXRyeS1idG5cIj48L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJoay1idG4gZGFya1wiIGlkPVwiaC1oZWxwLWJ0blwiPj88L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJoay1idG4gZGFya1wiIGlkPVwiaC1tdXRlLWJ0blwiPlx1RDgzRFx1REQwQTwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImhrLWJ0biBkYXJrXCIgaWQ9XCJoLWxhbmctYnRuXCI+RU48L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPCEtLSAzIExpdmUgTWlycm9yIEludGVyYWN0aXZlIEhpdGJveGVzIC0tPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibWlycm9yLWhpdFwiIGlkPVwibS1oaXQtbGVmdFwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwibWlycm9yLWxhYmVsXCIgaWQ9XCJtLWxibC1sZWZ0XCI+XHU1REU2XHU1MDc0XHU5M0UxPC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1pcnJvci1oaXRcIiBpZD1cIm0taGl0LWNlbnRlclwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwibWlycm9yLWxhYmVsXCIgaWQ9XCJtLWxibC1jZW50ZXJcIj5cdTUwMTJcdTVGOENcdTkzRTE8L3NwYW4+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJtaXJyb3ItYmFkZ2VcIiBpZD1cIm0tYmFkZ2UtY2VudGVyXCIgc3R5bGU9XCJkaXNwbGF5Om5vbmU7XCI+UkVBUiBDQU08L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibWlycm9yLWhpdFwiIGlkPVwibS1oaXQtcmlnaHRcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1pcnJvci1sYWJlbFwiIGlkPVwibS1sYmwtcmlnaHRcIj5cdTUzRjNcdTUwNzRcdTkzRTE8L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDwhLS0gQ2VudGVyIFN0YXR1cyBUb2FzdCAtLT5cbiAgICAgICAgPGRpdiBpZD1cInN0YXR1cy1iYW5uZXJcIj48L2Rpdj5cblxuICAgICAgICA8IS0tIEJvdHRvbSBDb250cm9scyAtLT5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2xzLWJvdHRvbVwiPlxuICAgICAgICAgIDwhLS0gTGVmdDogU2N1bHB0ZWQgU3RlZXJpbmcgV2hlZWwgKyBIb2xkYWJsZSBMZWZ0L1JpZ2h0IERpcmVjdGlvbmFsIFBhZHMgLS0+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN0ZWVyLWNsdXN0ZXJcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ3aGVlbC1wYWRcIiBpZD1cIndoZWVsLXBhZFwiPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwid2hlZWwtcm90b3JcIiBpZD1cIndoZWVsLXJvdG9yXCI+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIndoZWVsLXNwb2tlLWhcIj48L2Rpdj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwid2hlZWwtc3Bva2UtdlwiPjwvZGl2PlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ3aGVlbC1odWJcIj48L2Rpdj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGVlci1hcnJvdy1yb3dcIj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInN0ZWVyLWFycm93LWJ0blwiIGlkPVwic3RlZXItbC1idG5cIj5cdTI1QzA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInN0ZWVyLWFycm93LWJ0blwiIGlkPVwic3RlZXItci1idG5cIj5cdTI1QjY8L2J1dHRvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPCEtLSBDZW50ZXI6IENvbXBhY3QgVGVsZW1ldHJ5ICsgNC1Db3JuZXIgQmF5IEluZGljYXRvciArIFRlcnNlIEtleSBHdWlkZSAtLT5cbiAgICAgICAgICA8ZGl2IHN0eWxlPVwiZGlzcGxheTpmbGV4OyBmbGV4LWRpcmVjdGlvbjpjb2x1bW47IGFsaWduLWl0ZW1zOmNlbnRlcjsgZ2FwOjRweDsgcG9pbnRlci1ldmVudHM6bm9uZTtcIj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJodWQtcGlsbFwiIGlkPVwiaC1rZXlndWlkZS1waWxsXCIgc3R5bGU9XCJmb250LXNpemU6MTBweDsgb3BhY2l0eTowLjg4OyBwYWRkaW5nOjNweCA5cHg7IGN1cnNvcjpwb2ludGVyO1wiPlx1MjMyOCBBL0QgXHUwMEI3IFcvUyBcdTAwQjcgU2hpZnQgXHUwMEI3IFNwYWNlIFx1MDBCNyA/PC9idXR0b24+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2VudGVyLWRhc2gtcGlsbFwiIGlkPVwiY2VudGVyLWRhc2hcIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImRhc2gtc3RhdFwiPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidmFsXCIgaWQ9XCJkLWdlYXJcIj5EPC9zcGFuPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibGJsXCIgaWQ9XCJkLXRyYW5zLWxibFwiPlx1ODFFQVx1NTJENVx1NkNFMjwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJkYXNoLXN0YXRcIj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInZhbFwiIGlkPVwiZC1zcGVlZFwiPjA8L3NwYW4+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJsYmxcIj5rbS9oPC9zcGFuPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImRhc2gtc3RhdFwiPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidmFsXCIgaWQ9XCJkLXJwbVwiPjg1MDwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImxibFwiPlJQTTwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJkYXNoLXN0YXRcIj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYmF5LWRvdHNcIj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYmF5LWRvdFwiIGlkPVwiYmQtMFwiPjwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYmF5LWRvdFwiIGlkPVwiYmQtMVwiPjwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYmF5LWRvdFwiIGlkPVwiYmQtMlwiPjwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYmF5LWRvdFwiIGlkPVwiYmQtM1wiPjwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImxibFwiIGlkPVwiZC1iYXktbGJsXCI+XHU4RUNBXHU0RjREPC9zcGFuPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPCEtLSBSaWdodDogR2VhcmJveCArIEhhbmRicmFrZS9JZ25pdGlvbiArIE11bHRpLVRvdWNoIFBlZGFscyAtLT5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicmlnaHQtZHJpdmUtY2x1c3RlclwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImdlYXItYm94XCIgaWQ9XCJnZWFyLWJveFwiPjwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImF1eC1sZXZlci1jb2xcIj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImlnbi1idG5cIiBpZD1cImlnbi1idG5cIj5cdTY0QkJcdThFQ0E8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImhiLWJ0blwiIGlkPVwiaGItYnRuXCI+XG4gICAgICAgICAgICAgICAgPHNwYW4+UDwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8c3BhbiBpZD1cImhiLWxibFwiPlx1NjI0Qlx1NjNBMzwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwZWRhbHMtcm93XCI+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwZWRhbCBjbHV0Y2hcIiBpZD1cInBlZGFsLWNsdXRjaFwiIHN0eWxlPVwiZGlzcGxheTpub25lO1wiPlxuICAgICAgICAgICAgICAgIDxzcGFuIGlkPVwicC1jbHV0Y2gtbGJsXCI+XHU2OTc1XHU1MjlCXHU1QjUwPC9zcGFuPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwZWRhbC1iYXJcIj48ZGl2IGNsYXNzPVwicGVkYWwtYmFyLWZpbGxcIiBpZD1cInBiLWNsdXRjaFwiPjwvZGl2PjwvZGl2PlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBlZGFsIGJyYWtlXCIgaWQ9XCJwZWRhbC1icmFrZVwiPlxuICAgICAgICAgICAgICAgIDxzcGFuIGlkPVwicC1icmFrZS1sYmxcIj5cdTcxNUVcdThFQ0E8L3NwYW4+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBlZGFsLWJhclwiPjxkaXYgY2xhc3M9XCJwZWRhbC1iYXItZmlsbFwiIGlkPVwicGItYnJha2VcIj48L2Rpdj48L2Rpdj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwZWRhbCB0aHJvdHRsZVwiIGlkPVwicGVkYWwtdGhyb3R0bGVcIj5cbiAgICAgICAgICAgICAgICA8c3BhbiBpZD1cInAtZ2FzLWxibFwiPlx1NkNCOVx1OTU4MDwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGVkYWwtYmFyXCI+PGRpdiBjbGFzcz1cInBlZGFsLWJhci1maWxsXCIgaWQ9XCJwYi1nYXNcIj48L2Rpdj48L2Rpdj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPCEtLSBTVEFHRSAmIFZFSElDTEUgUElDS0VSIE1PREFMIC0tPlxuICAgICAgPGRpdiBjbGFzcz1cImhrLW1vZGFsIGhpZGRlblwiIGlkPVwicGlja2VyLW1vZGFsXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJoay1tb2RhbC1jYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImhrLW1vZGFsLWhlYWRlclwiPlxuICAgICAgICAgICAgPGgyIGlkPVwicG0tdGl0bGVcIj5cdTU4MzRcdTU3MzBcdTgyMDdcdThFQ0FcdThGMUI8L2gyPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImhrLWJ0blwiIGlkPVwicG0tY2xvc2VcIj5cdTI3MTU8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaGstbW9kYWwtYm9keVwiIGlkPVwicG0tYm9keVwiPjwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8IS0tIENPTlRST0xTIEhFTFAgTU9EQUwgLS0+XG4gICAgICA8ZGl2IGNsYXNzPVwiaGstbW9kYWwgaGlkZGVuXCIgaWQ9XCJoZWxwLW1vZGFsXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJoay1tb2RhbC1jYXJkXCIgc3R5bGU9XCJtYXgtd2lkdGg6NTYwcHg7XCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImhrLW1vZGFsLWhlYWRlclwiPlxuICAgICAgICAgICAgPGgyIGlkPVwiaG0tdGl0bGVcIj5cdTk5RDVcdTk5REJcdTY0Q0RcdTRGNUNcdTYzMDdcdTUzNTc8L2gyPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImhrLWJ0blwiIGlkPVwiaG0tY2xvc2VcIj5cdTI3MTU8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaGstbW9kYWwtYm9keVwiPlxuICAgICAgICAgICAgPGRpdiBpZD1cImhtLWJvZHlcIiBzdHlsZT1cIndoaXRlLXNwYWNlOnByZS1saW5lOyBsaW5lLWhlaWdodDoxLjY1OyBmb250LXNpemU6MTRweDtcIj48L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgc3R5bGU9XCJkaXNwbGF5OmZsZXg7IGp1c3RpZnktY29udGVudDpmbGV4LWVuZDtcIj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImhrLWJ0biBwcmltYXJ5XCIgaWQ9XCJobS1va1wiPk9LPC9idXR0b24+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPCEtLSBWSUNUT1JZIE1FREFMIE1PREFMIC0tPlxuICAgICAgPGRpdiBjbGFzcz1cImhrLW1vZGFsIGhpZGRlblwiIGlkPVwid2luLW1vZGFsXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJoay1tb2RhbC1jYXJkXCIgc3R5bGU9XCJtYXgtd2lkdGg6NDgwcHg7XCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImhrLW1vZGFsLWhlYWRlclwiPlxuICAgICAgICAgICAgPGgyIGlkPVwid20tdGl0bGVcIj5cdTZDQ0FcdThFQ0FcdTVCOENcdTYyMTBcdUZGMDE8L2gyPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJtZWRhbC1iYWRnZSBtZWRhbC1nb2xkXCIgaWQ9XCJ3bS1tZWRhbFwiPlx1OTFEMVx1NzI0Qzwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaGstbW9kYWwtYm9keVwiPlxuICAgICAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxNHB4OyBmb250LXdlaWdodDo3MDA7XCIgaWQ9XCJ3bS1zdGFnZVwiPjwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIndpbi1zdGF0c1wiPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwid2luLXN0YXQtYm94XCI+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImJpZ1wiIGlkPVwid20tYWNjXCI+OTYlPC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxMnB4O1wiIGlkPVwid20tYWNjLWxibFwiPlx1NkU5Nlx1NzhCQVx1NUVBNjwvZGl2PlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIndpbi1zdGF0LWJveFwiPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJiaWdcIiBpZD1cIndtLWhpdHNcIj4wPC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxMnB4O1wiIGlkPVwid20taGl0cy1sYmxcIj5cdTc4QjBcdTY0RTY8L2Rpdj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ3aW4tc3RhdC1ib3hcIj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYmlnXCIgaWQ9XCJ3bS1tb2RlXCI+XHU4MUVBXHU1MkQ1XHU2Q0UyPC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxMnB4O1wiIGlkPVwid20tdmVoLWxibFwiPlx1NzlDMVx1NUJCNlx1OEVDQTwvZGl2PlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBzdHlsZT1cImRpc3BsYXk6ZmxleDsgZ2FwOjEwcHg7IGp1c3RpZnktY29udGVudDpmbGV4LWVuZDsgbWFyZ2luLXRvcDo0cHg7XCI+XG4gICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJoay1idG5cIiBpZD1cIndtLXJlcGxheVwiPjwvYnV0dG9uPlxuICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiaGstYnRuIHByaW1hcnlcIiBpZD1cIndtLW5leHRcIj48L2J1dHRvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLnRpdGxlT3ZlcmxheSA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjdGl0bGUtb3ZlcmxheScpITtcbiAgICB0aGlzLmh1ZExheWVyID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNodWQtbGF5ZXInKSE7XG4gICAgdGhpcy5zdGF0dXNCYW5uZXIgPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI3N0YXR1cy1iYW5uZXInKSE7XG5cbiAgICB0aGlzLm1pcnJvckhpdHMgPSB7XG4gICAgICBsZWZ0OiB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI20taGl0LWxlZnQnKSEsXG4gICAgICBjZW50ZXI6IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjbS1oaXQtY2VudGVyJykhLFxuICAgICAgcmlnaHQ6IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjbS1oaXQtcmlnaHQnKSEsXG4gICAgfTtcbiAgICB0aGlzLm1pcnJvckxhYmVscyA9IHtcbiAgICAgIGxlZnQ6IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjbS1sYmwtbGVmdCcpISxcbiAgICAgIGNlbnRlcjogdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNtLWxibC1jZW50ZXInKSEsXG4gICAgICByaWdodDogdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNtLWxibC1yaWdodCcpISxcbiAgICB9O1xuICAgIHRoaXMuY2VudGVyQmFkZ2UgPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI20tYmFkZ2UtY2VudGVyJykhO1xuXG4gICAgdGhpcy5zdGFnZUxhYmVsRWwgPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2gtc3RhZ2UtcGlsbCcpITtcbiAgICB0aGlzLmNvbnRhY3RzRWwgPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2gtaGl0cy12YWwnKSE7XG4gICAgdGhpcy5zcGVlZEVsID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNkLXNwZWVkJykhO1xuICAgIHRoaXMucnBtRWwgPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2QtcnBtJykhO1xuICAgIHRoaXMuZ2VhclJlYWRvdXRFbCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjZC1nZWFyJykhO1xuICAgIHRoaXMuYmF5RG90cyA9IFswLCAxLCAyLCAzXS5tYXAoKGkpID0+IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKGAjYmQtJHtpfWApISk7XG5cbiAgICB0aGlzLndoZWVsUm90b3IgPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI3doZWVsLXJvdG9yJykhO1xuICAgIHRoaXMuY2x1dGNoUGVkYWwgPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI3BlZGFsLWNsdXRjaCcpITtcbiAgICB0aGlzLmJyYWtlUGVkYWwgPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI3BlZGFsLWJyYWtlJykhO1xuICAgIHRoaXMudGhyb3R0bGVQZWRhbCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjcGVkYWwtdGhyb3R0bGUnKSE7XG4gICAgdGhpcy5jbHV0Y2hCYXIgPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI3BiLWNsdXRjaCcpITtcbiAgICB0aGlzLmJyYWtlQmFyID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNwYi1icmFrZScpITtcbiAgICB0aGlzLnRocm90dGxlQmFyID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNwYi1nYXMnKSE7XG5cbiAgICB0aGlzLmdlYXJCb3hFbCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjZ2Vhci1ib3gnKSE7XG4gICAgdGhpcy5oYkJ0biA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjaGItYnRuJykhO1xuICAgIHRoaXMuaWduQnRuID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNpZ24tYnRuJykhO1xuICAgIHRoaXMuY2FtQnRuID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNoLWNhbS1idG4nKSE7XG4gICAgdGhpcy5tdXRlQnRuID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNoLW11dGUtYnRuJykhO1xuICAgIHRoaXMubGFuZ0J0biA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjaC1sYW5nLWJ0bicpITtcbiAgICB0aGlzLnRyYW5zSHVkQnRuID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNoLXRyYW5zLWJ0bicpITtcblxuICAgIHRoaXMucGlja2VyTW9kYWwgPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI3BpY2tlci1tb2RhbCcpITtcbiAgICB0aGlzLmhlbHBNb2RhbCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjaGVscC1tb2RhbCcpITtcbiAgICB0aGlzLndpbk1vZGFsID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyN3aW4tbW9kYWwnKSE7XG5cbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICBjb25zdCB0YXAgPSAoc2VsOiBzdHJpbmcsIGZuOiAoKSA9PiB2b2lkKSA9PiB7XG4gICAgICBjb25zdCBlbCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKHNlbCk7XG4gICAgICBpZiAoZWwpIHtcbiAgICAgICAgZWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5jYi5vbkZpcnN0R2VzdHVyZSgpO1xuICAgICAgICAgIGZuKCk7XG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH07XG5cbiAgICB0YXAoJyN0LXN0YXJ0LWJ0bicsICgpID0+IHRoaXMuY2Iub25TdGFydCgpKTtcbiAgICB0YXAoJyN0LXN0YWdlcy1idG4nLCAoKSA9PiB0aGlzLm9wZW5QaWNrZXIoKSk7XG4gICAgdGFwKCcjdC1sYW5nLWJ0bicsICgpID0+IHRoaXMuY2Iub25Ub2dnbGVMYW5nKCkpO1xuICAgIHRhcCgnI3QtbXV0ZS1idG4nLCAoKSA9PiB0aGlzLmNiLm9uVG9nZ2xlTXV0ZSgpKTtcbiAgICB0YXAoJyN0LXRyYW5zLWF1dG8nLCAoKSA9PiB0aGlzLmNiLm9uU2V0VHJhbnNtaXNzaW9uKCdhdXRvJykpO1xuICAgIHRhcCgnI3QtdHJhbnMtbWFudWFsJywgKCkgPT4gdGhpcy5jYi5vblNldFRyYW5zbWlzc2lvbignbWFudWFsJykpO1xuICAgIHRhcCgnI3QtZm9yZ2l2aW5nLWJ0bicsICgpID0+IHRoaXMuY2Iub25TZXRUcmFuc21pc3Npb24oJ21hbnVhbCcsIHVuZGVmaW5lZCkpO1xuXG4gICAgdGFwKCcjaC1tZW51LWJ0bicsICgpID0+IHRoaXMub3BlblBpY2tlcigpKTtcbiAgICB0YXAoJyNoLWNhbS1idG4nLCAoKSA9PiB0aGlzLmNiLm9uVG9nZ2xlQ2FtZXJhKCkpO1xuICAgIHRhcCgnI2gtcmV0cnktYnRuJywgKCkgPT4gdGhpcy5jYi5vblJldHJ5KCkpO1xuICAgIHRhcCgnI2gtbXV0ZS1idG4nLCAoKSA9PiB0aGlzLmNiLm9uVG9nZ2xlTXV0ZSgpKTtcbiAgICB0YXAoJyNoLWxhbmctYnRuJywgKCkgPT4gdGhpcy5jYi5vblRvZ2dsZUxhbmcoKSk7XG4gICAgdGFwKCcjaC1oZWxwLWJ0bicsICgpID0+IHRoaXMuaGVscE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpKTtcbiAgICB0YXAoJyNoLWtleWd1aWRlLXBpbGwnLCAoKSA9PiB0aGlzLmhlbHBNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKSk7XG4gICAgdGFwKCcjaC10cmFucy1idG4nLCAoKSA9PlxuICAgICAgdGhpcy5jYi5vblNldFRyYW5zbWlzc2lvbih0aGlzLmxhc3RUcmFucyA9PT0gJ2F1dG8nID8gJ21hbnVhbCcgOiAnYXV0bycpXG4gICAgKTtcblxuICAgIHRhcCgnI2hiLWJ0bicsICgpID0+IHRoaXMuY2Iub25Ub2dnbGVIYW5kYnJha2UoKSk7XG4gICAgdGFwKCcjaWduLWJ0bicsICgpID0+IHRoaXMuY2Iub25SZXN0YXJ0SWduaXRpb24oKSk7XG5cbiAgICB0YXAoJyNtLWhpdC1sZWZ0JywgKCkgPT4gdGhpcy5jYi5vblRhcE1pcnJvcignbGVmdCcpKTtcbiAgICB0YXAoJyNtLWhpdC1jZW50ZXInLCAoKSA9PiB0aGlzLmNiLm9uVGFwTWlycm9yKCdjZW50ZXInKSk7XG4gICAgdGFwKCcjbS1oaXQtcmlnaHQnLCAoKSA9PiB0aGlzLmNiLm9uVGFwTWlycm9yKCdyaWdodCcpKTtcblxuICAgIHRhcCgnI3BtLWNsb3NlJywgKCkgPT4gdGhpcy5waWNrZXJNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKSk7XG4gICAgdGFwKCcjaG0tY2xvc2UnLCAoKSA9PiB0aGlzLmhlbHBNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKSk7XG4gICAgdGFwKCcjaG0tb2snLCAoKSA9PiB0aGlzLmhlbHBNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKSk7XG4gICAgdGFwKCcjd20tcmVwbGF5JywgKCkgPT4ge1xuICAgICAgdGhpcy53aW5Nb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuY2Iub25SZXRyeSgpO1xuICAgIH0pO1xuICAgIHRhcCgnI3dtLW5leHQnLCAoKSA9PiB7XG4gICAgICB0aGlzLndpbk1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5jYi5vbk5leHRDaGFsbGVuZ2UoKTtcbiAgICB9KTtcblxuICAgIC8vIE11bHRpLXRvdWNoIFBlZGFscyAoaW5kZXBlbmRlbnQgcG9pbnRlcklkcyBzbyBzdGVlcmluZyArIHBlZGFsIGhvbGQgc2ltdWx0YW5lb3VzbHkhKVxuICAgIHRoaXMuYmluZEhvbGRQZWRhbCh0aGlzLnRocm90dGxlUGVkYWwsICh2KSA9PiAodGhpcy5pbnB1dC50b3VjaFN0YXRlLnRocm90dGxlID0gdikpO1xuICAgIHRoaXMuYmluZEhvbGRQZWRhbCh0aGlzLmJyYWtlUGVkYWwsICh2KSA9PiAodGhpcy5pbnB1dC50b3VjaFN0YXRlLmJyYWtlID0gdikpO1xuICAgIHRoaXMuYmluZEhvbGRQZWRhbCh0aGlzLmNsdXRjaFBlZGFsLCAodikgPT4gKHRoaXMuaW5wdXQudG91Y2hTdGF0ZS5jbHV0Y2ggPSB2KSk7XG5cbiAgICAvLyBIb2xkYWJsZSBMZWZ0L1JpZ2h0IERpcmVjdGlvbmFsIFN0ZWVyIEJ1dHRvbnMgKG11bHRpLXRvdWNoIHNhZmUpXG4gICAgY29uc3Qgc3RlZXJMID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNzdGVlci1sLWJ0bicpIGFzIEhUTUxFbGVtZW50O1xuICAgIGNvbnN0IHN0ZWVyUiA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjc3RlZXItci1idG4nKSBhcyBIVE1MRWxlbWVudDtcbiAgICB0aGlzLmJpbmRIb2xkU3RlZXJCdG4oc3RlZXJMLCAxKTtcbiAgICB0aGlzLmJpbmRIb2xkU3RlZXJCdG4oc3RlZXJSLCAtMSk7XG5cbiAgICAvLyBEcmFnZ2FibGUgU2N1bHB0ZWQgU3RlZXJpbmcgV2hlZWwgKHBvaW50ZXIgY2FwdHVyZSBwZXIgdG91Y2ggSUQpXG4gICAgY29uc3Qgd2hlZWxQYWQgPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI3doZWVsLXBhZCcpIGFzIEhUTUxFbGVtZW50O1xuICAgIHdoZWVsUGFkLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgKGUpID0+IHtcbiAgICAgIHRoaXMuY2Iub25GaXJzdEdlc3R1cmUoKTtcbiAgICAgIGlmICh0aGlzLndoZWVsUG9pbnRlcklkICE9PSBudWxsKSByZXR1cm47XG4gICAgICB0aGlzLndoZWVsUG9pbnRlcklkID0gZS5wb2ludGVySWQ7XG4gICAgICB3aGVlbFBhZC5zZXRQb2ludGVyQ2FwdHVyZShlLnBvaW50ZXJJZCk7XG4gICAgICBjb25zdCByID0gd2hlZWxQYWQuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgICB0aGlzLndoZWVsQ2VudGVyID0geyB4OiByLmxlZnQgKyByLndpZHRoICogMC41LCB5OiByLnRvcCArIHIuaGVpZ2h0ICogMC41IH07XG4gICAgICB0aGlzLndoZWVsU3RhcnRBbmdsZSA9IE1hdGguYXRhbjIoZS5jbGllbnRZIC0gdGhpcy53aGVlbENlbnRlci55LCBlLmNsaWVudFggLSB0aGlzLndoZWVsQ2VudGVyLngpO1xuICAgICAgdGhpcy53aGVlbEFjY3VtID0gMDtcbiAgICB9KTtcbiAgICB3aGVlbFBhZC5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVybW92ZScsIChlKSA9PiB7XG4gICAgICBpZiAoZS5wb2ludGVySWQgIT09IHRoaXMud2hlZWxQb2ludGVySWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGN1ciA9IE1hdGguYXRhbjIoZS5jbGllbnRZIC0gdGhpcy53aGVlbENlbnRlci55LCBlLmNsaWVudFggLSB0aGlzLndoZWVsQ2VudGVyLngpO1xuICAgICAgbGV0IGRlbHRhID0gY3VyIC0gdGhpcy53aGVlbFN0YXJ0QW5nbGU7XG4gICAgICB3aGlsZSAoZGVsdGEgPiBNYXRoLlBJKSBkZWx0YSAtPSBNYXRoLlBJICogMjtcbiAgICAgIHdoaWxlIChkZWx0YSA8IC1NYXRoLlBJKSBkZWx0YSArPSBNYXRoLlBJICogMjtcbiAgICAgIHRoaXMud2hlZWxTdGFydEFuZ2xlID0gY3VyO1xuICAgICAgLy8gU2NyZWVuIENDVyBpcyBuZWdhdGl2ZSBkZWx0YSAtPiBwb3NpdGl2ZSBsZWZ0IHN0ZWVyIVxuICAgICAgdGhpcy53aGVlbEFjY3VtID0gTWF0aC5tYXgoLTEsIE1hdGgubWluKDEsIHRoaXMud2hlZWxBY2N1bSAtIGRlbHRhIC8gMi4yKSk7XG4gICAgICB0aGlzLmlucHV0LnRvdWNoU3RhdGUud2hlZWxUYXJnZXQgPSB0aGlzLndoZWVsQWNjdW07XG4gICAgfSk7XG4gICAgY29uc3QgZW5kV2hlZWwgPSAoZTogUG9pbnRlckV2ZW50KSA9PiB7XG4gICAgICBpZiAoZS5wb2ludGVySWQgIT09IHRoaXMud2hlZWxQb2ludGVySWQpIHJldHVybjtcbiAgICAgIHRoaXMud2hlZWxQb2ludGVySWQgPSBudWxsO1xuICAgICAgdGhpcy5pbnB1dC50b3VjaFN0YXRlLndoZWVsVGFyZ2V0ID0gbnVsbDtcbiAgICB9O1xuICAgIHdoZWVsUGFkLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJ1cCcsIGVuZFdoZWVsKTtcbiAgICB3aGVlbFBhZC5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyY2FuY2VsJywgZW5kV2hlZWwpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kSG9sZFBlZGFsKGVsOiBIVE1MRWxlbWVudCwgc2V0dGVyOiAodjogbnVtYmVyKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgbGV0IGFjdGl2ZUlkOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIChlKSA9PiB7XG4gICAgICB0aGlzLmNiLm9uRmlyc3RHZXN0dXJlKCk7XG4gICAgICBhY3RpdmVJZCA9IGUucG9pbnRlcklkO1xuICAgICAgZWwuc2V0UG9pbnRlckNhcHR1cmUoZS5wb2ludGVySWQpO1xuICAgICAgZWwuY2xhc3NMaXN0LmFkZCgncHJlc3NlZCcpO1xuICAgICAgc2V0dGVyKDEpO1xuICAgIH0pO1xuICAgIGNvbnN0IHJlbGVhc2UgPSAoZTogUG9pbnRlckV2ZW50KSA9PiB7XG4gICAgICBpZiAoZS5wb2ludGVySWQgIT09IGFjdGl2ZUlkKSByZXR1cm47XG4gICAgICBhY3RpdmVJZCA9IG51bGw7XG4gICAgICBlbC5jbGFzc0xpc3QucmVtb3ZlKCdwcmVzc2VkJyk7XG4gICAgICBzZXR0ZXIoMCk7XG4gICAgfTtcbiAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVydXAnLCByZWxlYXNlKTtcbiAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyY2FuY2VsJywgcmVsZWFzZSk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRIb2xkU3RlZXJCdG4oZWw6IEhUTUxFbGVtZW50LCBkaXI6IDEgfCAtMSk6IHZvaWQge1xuICAgIGxldCBhY3RpdmVJZDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gICAgZWwuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCAoZSkgPT4ge1xuICAgICAgdGhpcy5jYi5vbkZpcnN0R2VzdHVyZSgpO1xuICAgICAgYWN0aXZlSWQgPSBlLnBvaW50ZXJJZDtcbiAgICAgIGVsLnNldFBvaW50ZXJDYXB0dXJlKGUucG9pbnRlcklkKTtcbiAgICAgIGVsLmNsYXNzTGlzdC5hZGQoJ3ByZXNzZWQnKTtcbiAgICAgIHRoaXMuaW5wdXQudG91Y2hTdGF0ZS53aGVlbFRhcmdldCA9IG51bGw7XG4gICAgICB0aGlzLmlucHV0LnRvdWNoU3RhdGUuc3RlZXJJbnB1dCA9IGRpcjtcbiAgICB9KTtcbiAgICBjb25zdCByZWxlYXNlID0gKGU6IFBvaW50ZXJFdmVudCkgPT4ge1xuICAgICAgaWYgKGUucG9pbnRlcklkICE9PSBhY3RpdmVJZCkgcmV0dXJuO1xuICAgICAgYWN0aXZlSWQgPSBudWxsO1xuICAgICAgZWwuY2xhc3NMaXN0LnJlbW92ZSgncHJlc3NlZCcpO1xuICAgICAgaWYgKHRoaXMuaW5wdXQudG91Y2hTdGF0ZS5zdGVlcklucHV0ID09PSBkaXIpIHtcbiAgICAgICAgdGhpcy5pbnB1dC50b3VjaFN0YXRlLnN0ZWVySW5wdXQgPSAwO1xuICAgICAgfVxuICAgIH07XG4gICAgZWwuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcnVwJywgcmVsZWFzZSk7XG4gICAgZWwuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmNhbmNlbCcsIHJlbGVhc2UpO1xuICB9XG5cbiAgcHJpdmF0ZSByZWJ1aWxkR2VhcmJveCh0cmFuczogVHJhbnNtaXNzaW9uTW9kZSwgYWN0aXZlR2VhcjogR2Vhcik6IHZvaWQge1xuICAgIHRoaXMuZ2VhckJveEVsLmlubmVySFRNTCA9ICcnO1xuICAgIGlmICh0cmFucyA9PT0gJ2F1dG8nKSB7XG4gICAgICBjb25zdCB3cmFwID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICB3cmFwLmNsYXNzTmFtZSA9ICdhdXRvLWdhdGVzJztcbiAgICAgIGNvbnN0IGdhdGVzOiBBdXRvR2VhcltdID0gWydQJywgJ1InLCAnTicsICdEJ107XG4gICAgICBmb3IgKGNvbnN0IGcgb2YgZ2F0ZXMpIHtcbiAgICAgICAgY29uc3QgYiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgICBiLmNsYXNzTmFtZSA9IGBnYXRlLWJ0biR7ZyA9PT0gJ1InID8gJyByZXYnIDogJyd9JHtnID09PSBhY3RpdmVHZWFyID8gJyBhY3RpdmUnIDogJyd9YDtcbiAgICAgICAgYi50ZXh0Q29udGVudCA9IGc7XG4gICAgICAgIGIuZGF0YXNldC5nZWFyID0gZztcbiAgICAgICAgYi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgICB0aGlzLmNiLm9uRmlyc3RHZXN0dXJlKCk7XG4gICAgICAgICAgdGhpcy5jYi5vblNoaWZ0R2VhcihnKTtcbiAgICAgICAgfSk7XG4gICAgICAgIHdyYXAuYXBwZW5kQ2hpbGQoYik7XG4gICAgICB9XG4gICAgICB0aGlzLmdlYXJCb3hFbC5hcHBlbmRDaGlsZCh3cmFwKTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gR2VudWluZSBILVBhdHRlcm4gZGlyZWN0IGdhdGUgc2VsZWN0b3IgKDEgMyA1IC8gTiAvIDIgNCBSKVxuICAgICAgY29uc3Qgd3JhcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgd3JhcC5jbGFzc05hbWUgPSAnaC1nYXRlcyc7XG4gICAgICBjb25zdCBsYXlvdXQ6IE1hbnVhbEdlYXJbXSA9IFsnMScsICczJywgJzUnLCAnTicsICcyJywgJzQnLCAnUiddO1xuICAgICAgZm9yIChjb25zdCBnIG9mIGxheW91dCkge1xuICAgICAgICBjb25zdCBiID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICAgIGIuY2xhc3NOYW1lID0gYGdhdGUtYnRuJHtnID09PSAnUicgPyAnIHJldicgOiAnJ30ke2cgPT09ICdOJyA/ICcgd2lkZScgOiAnJ30ke2cgPT09IGFjdGl2ZUdlYXIgPyAnIGFjdGl2ZScgOiAnJ31gO1xuICAgICAgICBiLnRleHRDb250ZW50ID0gZztcbiAgICAgICAgYi5kYXRhc2V0LmdlYXIgPSBnO1xuICAgICAgICBiLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuY2Iub25GaXJzdEdlc3R1cmUoKTtcbiAgICAgICAgICB0aGlzLmNiLm9uU2hpZnRHZWFyKGcpO1xuICAgICAgICB9KTtcbiAgICAgICAgd3JhcC5hcHBlbmRDaGlsZChiKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuZ2VhckJveEVsLmFwcGVuZENoaWxkKHdyYXApO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzaG93QmFubmVyKG1zZzogc3RyaW5nLCB2YXJpYW50OiAnaW5mbycgfCAnZGFuZ2VyJyB8ICdzdWNjZXNzJyA9ICdpbmZvJywgZHVyYXRpb24gPSAyLjIpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXR1c0Jhbm5lci50ZXh0Q29udGVudCA9IG1zZztcbiAgICB0aGlzLnN0YXR1c0Jhbm5lci5jbGFzc05hbWUgPSBgdmlzaWJsZSR7dmFyaWFudCA9PT0gJ2RhbmdlcicgPyAnIGRhbmdlcicgOiB2YXJpYW50ID09PSAnc3VjY2VzcycgPyAnIHN1Y2Nlc3MnIDogJyd9YDtcbiAgICB0aGlzLnN0YXR1c1RpbWVyID0gZHVyYXRpb247XG4gIH1cblxuICBwdWJsaWMgc3luY1N0YXRpY1RleHQoXG4gICAgbGFuZzogTGFuZyxcbiAgICBjaGFsbGVuZ2U6IENoYWxsZW5nZVNwZWMsXG4gICAgdmVoaWNsZTogVmVoaWNsZVNwZWMsXG4gICAgdHJhbnM6IFRyYW5zbWlzc2lvbk1vZGUsXG4gICAgZm9yZ2l2aW5nOiBib29sZWFuLFxuICAgIGNhbWVyYU1vZGU6IENhbWVyYU1vZGUsXG4gICAgbXV0ZWQ6IGJvb2xlYW4sXG4gICAgc2F2ZTogU2F2ZURhdGFcbiAgKTogdm9pZCB7XG4gICAgdGhpcy5sYXN0TGFuZyA9IGxhbmc7XG4gICAgdGhpcy5sYXN0VHJhbnMgPSB0cmFucztcbiAgICB0aGlzLmxhc3RWZWhpY2xlSWQgPSB2ZWhpY2xlLmlkO1xuICAgIHRoaXMubGFzdENoYWxsZW5nZUlkID0gY2hhbGxlbmdlLmlkO1xuXG4gICAgLy8gVGl0bGUgc2NyZWVuIGNvcHlcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI3QtdGl0bGUnKSEudGV4dENvbnRlbnQgPSB0KCd0aXRsZScsIGxhbmcpO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjdC1zdWInKSEudGV4dENvbnRlbnQgPVxuICAgICAgbGFuZyA9PT0gJ3poJyA/ICdIT05HIEtPTkcgUEFSS0lORyBESUFSWSBcdTAwQjcgXHU1M0YzXHU4RURBXHU1QkU2XHU2NjZGXHU0RTA5XHU5M0UxJyA6ICdIT05HIEtPTkcgUEFSS0lORyBESUFSWSBcdTAwQjcgUkhEIDMtTUlSUk9SJztcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI3Qtc3RhcnQtYnRuJykhLnRleHRDb250ZW50ID0gYFx1MjVCNiAke3QoJ3N0YXJ0JywgbGFuZyl9YDtcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI3Qtc3RhZ2VzLWJ0bicpIS50ZXh0Q29udGVudCA9IHQoJ3N0YWdlcycsIGxhbmcpO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjdC1sYW5nLWJ0bicpIS50ZXh0Q29udGVudCA9IGxhbmcgPT09ICd6aCcgPyAnRU4nIDogJ1x1N0U0MVx1NEUyRCc7XG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyN0LW11dGUtYnRuJykhLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjdC1pbnNwaXJlZCcpIS50ZXh0Q29udGVudCA9IHQoJ2luc3BpcmVkTm90ZScsIGxhbmcpO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjdC1jdXJyZW50LXN0YWdlJykhLnRleHRDb250ZW50ID1cbiAgICAgIGAke2NoYWxsZW5nZS5pbmRleH0vMTIgXHUwMEI3ICR7bGFuZyA9PT0gJ3poJyA/IGNoYWxsZW5nZS5sb2NhdGlvblpoIDogY2hhbGxlbmdlLmxvY2F0aW9uRW59IFx1MjAxNCAke2xhbmcgPT09ICd6aCcgPyBjaGFsbGVuZ2UudGl0bGVaaCA6IGNoYWxsZW5nZS50aXRsZUVufSAoJHtsYW5nID09PSAnemgnID8gdmVoaWNsZS5uYW1lWmggOiB2ZWhpY2xlLm5hbWVFbn0pYDtcblxuICAgIGNvbnN0IGF1dG9CdG4gPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI3QtdHJhbnMtYXV0bycpITtcbiAgICBjb25zdCBtYW5CdG4gPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI3QtdHJhbnMtbWFudWFsJykhO1xuICAgIGNvbnN0IGZvcmdCdG4gPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI3QtZm9yZ2l2aW5nLWJ0bicpITtcbiAgICBhdXRvQnRuLnRleHRDb250ZW50ID0gYCR7dCgnYXV0bycsIGxhbmcpfSAoRC9OL1IvUClgO1xuICAgIG1hbkJ0bi50ZXh0Q29udGVudCA9IGAke3QoJ21hbnVhbCcsIGxhbmcpfSAoSC1QYXR0ZXJuKWA7XG4gICAgZm9yZ0J0bi50ZXh0Q29udGVudCA9IGAke3QoJ2ZvcmdpdmluZycsIGxhbmcpfTogJHtmb3JnaXZpbmcgPyAnT04nIDogJ09GRid9YDtcbiAgICBhdXRvQnRuLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHRyYW5zID09PSAnYXV0bycpO1xuICAgIG1hbkJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCB0cmFucyA9PT0gJ21hbnVhbCcpO1xuICAgIGZvcmdCdG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgdHJhbnMgPT09ICdtYW51YWwnICYmIGZvcmdpdmluZyk7XG4gICAgKGZvcmdCdG4gYXMgSFRNTEVsZW1lbnQpLnN0eWxlLmRpc3BsYXkgPSB0cmFucyA9PT0gJ21hbnVhbCcgPyAnaW5saW5lLWZsZXgnIDogJ25vbmUnO1xuXG4gICAgLy8gSFVEIGxhYmVsc1xuICAgIHRoaXMuc3RhZ2VMYWJlbEVsLnRleHRDb250ZW50ID0gYCR7Y2hhbGxlbmdlLmluZGV4fS4gJHtsYW5nID09PSAnemgnID8gY2hhbGxlbmdlLnRpdGxlWmggOiBjaGFsbGVuZ2UudGl0bGVFbn1gO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjaC1oaXRzLWxibCcpIS50ZXh0Q29udGVudCA9IHQoJ2NvbnRhY3RzJywgbGFuZyk7XG4gICAgdGhpcy50cmFuc0h1ZEJ0bi50ZXh0Q29udGVudCA9IHRyYW5zID09PSAnYXV0bycgPyB0KCdhdXRvJywgbGFuZykgOiB0KCdtYW51YWwnLCBsYW5nKTtcbiAgICB0aGlzLmNhbUJ0bi50ZXh0Q29udGVudCA9IGNhbWVyYU1vZGUgPT09ICdjb2NrcGl0JyA/IHQoJ2NvY2twaXQnLCBsYW5nKSA6IHQoJ2NoYXNlJywgbGFuZyk7XG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNoLXJldHJ5LWJ0bicpIS50ZXh0Q29udGVudCA9IHQoJ3JldHJ5JywgbGFuZyk7XG4gICAgdGhpcy5tdXRlQnRuLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnO1xuICAgIHRoaXMubGFuZ0J0bi50ZXh0Q29udGVudCA9IGxhbmcgPT09ICd6aCcgPyAnRU4nIDogJ1x1N0U0MSc7XG5cbiAgICB0aGlzLm1pcnJvckxhYmVscy5sZWZ0LnRleHRDb250ZW50ID0gdCgnbGVmdE1pcnJvcicsIGxhbmcpO1xuICAgIHRoaXMubWlycm9yTGFiZWxzLnJpZ2h0LnRleHRDb250ZW50ID0gdCgncmlnaHRNaXJyb3InLCBsYW5nKTtcbiAgICB0aGlzLm1pcnJvckxhYmVscy5jZW50ZXIudGV4dENvbnRlbnQgPSB2ZWhpY2xlLmhhc1JlYXJDYW0gPyB0KCdyZWFyQ2FtJywgbGFuZykgOiB0KCdjZW50ZXJNaXJyb3InLCBsYW5nKTtcbiAgICB0aGlzLmNlbnRlckJhZGdlLnN0eWxlLmRpc3BsYXkgPSB2ZWhpY2xlLmhhc1JlYXJDYW0gPyAnaW5saW5lLWJsb2NrJyA6ICdub25lJztcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjZC10cmFucy1sYmwnKSEudGV4dENvbnRlbnQgPSB0cmFucyA9PT0gJ2F1dG8nID8gdCgnYXV0bycsIGxhbmcpIDogdCgnbWFudWFsJywgbGFuZyk7XG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNkLWJheS1sYmwnKSEudGV4dENvbnRlbnQgPSB0KCdiYXlTdGF0dXMnLCBsYW5nKTtcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2hiLWxibCcpIS50ZXh0Q29udGVudCA9IHQoJ2hhbmRicmFrZScsIGxhbmcpO1xuICAgIHRoaXMuaWduQnRuLnRleHRDb250ZW50ID0gdCgnaWduaXRpb24nLCBsYW5nKTtcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI3AtY2x1dGNoLWxibCcpIS50ZXh0Q29udGVudCA9IHQoJ2NsdXRjaCcsIGxhbmcpO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjcC1icmFrZS1sYmwnKSEudGV4dENvbnRlbnQgPSB0KCdicmFrZScsIGxhbmcpO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjcC1nYXMtbGJsJykhLnRleHRDb250ZW50ID0gdCgndGhyb3R0bGUnLCBsYW5nKTtcbiAgICB0aGlzLmNsdXRjaFBlZGFsLnN0eWxlLmRpc3BsYXkgPSB0cmFucyA9PT0gJ21hbnVhbCcgPyAnZmxleCcgOiAnbm9uZSc7XG5cbiAgICAvLyBIZWxwIG1vZGFsXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNobS10aXRsZScpIS50ZXh0Q29udGVudCA9IHQoJ2tleXNEZXRhaWxUaXRsZScsIGxhbmcpO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjaG0tYm9keScpIS50ZXh0Q29udGVudCA9IHQoJ2tleXNEZXRhaWxCb2R5JywgbGFuZyk7XG5cbiAgICAvLyBSZWZyZXNoIHBpY2tlciBpZiBjdXJyZW50bHkgb3BlblxuICAgIGlmICghdGhpcy5waWNrZXJNb2RhbC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpKSB7XG4gICAgICB0aGlzLnJlbmRlclBpY2tlckNvbnRlbnQobGFuZywgY2hhbGxlbmdlLCB2ZWhpY2xlLCBzYXZlKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2V0U2NyZWVuKHNjcmVlbjogU2NyZWVuTW9kZSk6IHZvaWQge1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNjcmVlbiAhPT0gJ3RpdGxlJyk7XG4gICAgdGhpcy5odWRMYXllci5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzY3JlZW4gPT09ICd0aXRsZScpO1xuICAgIGlmIChzY3JlZW4gIT09ICd3b24nKSB7XG4gICAgICB0aGlzLndpbk1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBvcGVuUGlja2VyKHNhdmU/OiBTYXZlRGF0YSwgY2hhbGxlbmdlPzogQ2hhbGxlbmdlU3BlYywgdmVoaWNsZT86IFZlaGljbGVTcGVjKTogdm9pZCB7XG4gICAgdGhpcy5waWNrZXJNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICBpZiAoc2F2ZSAmJiBjaGFsbGVuZ2UgJiYgdmVoaWNsZSkge1xuICAgICAgdGhpcy5yZW5kZXJQaWNrZXJDb250ZW50KHRoaXMubGFzdExhbmcsIGNoYWxsZW5nZSwgdmVoaWNsZSwgc2F2ZSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIFJlcXVlc3QgcmVmcmVzaCB2aWEgc3ludGhldGljIGV2ZW50IG9yIHN0b3JlZCByZWZlcmVuY2VzXG4gICAgICB0aGlzLnBpY2tlck1vZGFsLmRpc3BhdGNoRXZlbnQobmV3IEN1c3RvbUV2ZW50KCdyZXF1ZXN0LXJlbmRlcicpKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyUGlja2VyQ29udGVudChsYW5nOiBMYW5nLCBjdXJyZW50Q2hhbGxlbmdlOiBDaGFsbGVuZ2VTcGVjLCBjdXJyZW50VmVoaWNsZTogVmVoaWNsZVNwZWMsIHNhdmU6IFNhdmVEYXRhKTogdm9pZCB7XG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNwbS10aXRsZScpIS50ZXh0Q29udGVudCA9IHQoJ3N0YWdlcycsIGxhbmcpO1xuICAgIGNvbnN0IGJvZHkgPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI3BtLWJvZHknKSE7XG5cbiAgICBjb25zdCBtZWRhbEh0bWwgPSAobT86IE1lZGFsKSA9PiB7XG4gICAgICBpZiAoIW0gfHwgbSA9PT0gJ25vbmUnKSByZXR1cm4gJyc7XG4gICAgICBjb25zdCBjbHMgPSBtID09PSAnZ29sZCcgPyAnbWVkYWwtZ29sZCcgOiBtID09PSAnc2lsdmVyJyA/ICdtZWRhbC1zaWx2ZXInIDogJ21lZGFsLWJyb256ZSc7XG4gICAgICBjb25zdCB0eHQgPSBtID09PSAnZ29sZCcgPyB0KCdtZWRhbEdvbGQnLCBsYW5nKSA6IG0gPT09ICdzaWx2ZXInID8gdCgnbWVkYWxTaWx2ZXInLCBsYW5nKSA6IHQoJ21lZGFsQnJvbnplJywgbGFuZyk7XG4gICAgICByZXR1cm4gYDxzcGFuIGNsYXNzPVwibWVkYWwtYmFkZ2UgJHtjbHN9XCI+JHt0eHR9PC9zcGFuPmA7XG4gICAgfTtcblxuICAgIGNvbnN0IHZlaGljbGVDYXJkcyA9IFZFSElDTEVfT1JERVIubWFwKCh2aWQpID0+IHtcbiAgICAgIGNvbnN0IHYgPSBWRUhJQ0xFU1t2aWRdO1xuICAgICAgY29uc3QgYWxsb3dlZCA9IGN1cnJlbnRDaGFsbGVuZ2UuYWxsb3dlZFZlaGljbGVzLmluY2x1ZGVzKHZpZCk7XG4gICAgICBjb25zdCBzZWxlY3RlZCA9IGN1cnJlbnRWZWhpY2xlLmlkID09PSB2aWQ7XG4gICAgICBjb25zdCBiYWRnZSA9ICFhbGxvd2VkXG4gICAgICAgID8gYDxzcGFuIGNsYXNzPVwibWVkYWwtYmFkZ2VcIiBzdHlsZT1cImJhY2tncm91bmQ6I2Q5YTZhMDtjb2xvcjojNGExNTEwO1wiPiR7dCgnbG93Q2xlYXJhbmNlJywgbGFuZyl9PC9zcGFuPmBcbiAgICAgICAgOiBgPHNwYW4gc3R5bGU9XCJmb250LWZhbWlseTp2YXIoLS1mb250LW1vbm8pO2ZvbnQtc2l6ZToxMXB4O1wiPiR7di5sZW5ndGgudG9GaXhlZCgxKX1tPC9zcGFuPmA7XG4gICAgICByZXR1cm4gYFxuICAgICAgICA8YnV0dG9uIGNsYXNzPVwiY2hvaWNlLWNhcmQke3NlbGVjdGVkID8gJyBzZWxlY3RlZCcgOiAnJ30keyFhbGxvd2VkID8gJyBsb2NrZWQnIDogJyd9XCIgZGF0YS12ZWg9XCIke3ZpZH1cIiAkeyFhbGxvd2VkID8gJ2Rpc2FibGVkJyA6ICcnfT5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGFnLXJvd1wiPlxuICAgICAgICAgICAgPHN0cm9uZz4ke2xhbmcgPT09ICd6aCcgPyB2Lm5hbWVaaCA6IHYubmFtZUVufTwvc3Ryb25nPlxuICAgICAgICAgICAgJHtiYWRnZX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjExcHg7IGNvbG9yOiM0NTUwNWI7XCI+JHtsYW5nID09PSAnemgnID8gdi5kZXNjWmggOiB2LmRlc2NFbn08L2Rpdj5cbiAgICAgICAgPC9idXR0b24+XG4gICAgICBgO1xuICAgIH0pLmpvaW4oJycpO1xuXG4gICAgY29uc3Qgc3RhZ2VDYXJkcyA9IENIQUxMRU5HRVMubWFwKChjKSA9PiB7XG4gICAgICBjb25zdCBzZWxlY3RlZCA9IGN1cnJlbnRDaGFsbGVuZ2UuaWQgPT09IGMuaWQ7XG4gICAgICBjb25zdCBtID0gc2F2ZS5tZWRhbHNbYy5pZF07XG4gICAgICByZXR1cm4gYFxuICAgICAgICA8YnV0dG9uIGNsYXNzPVwiY2hvaWNlLWNhcmQke3NlbGVjdGVkID8gJyBzZWxlY3RlZCcgOiAnJ31cIiBkYXRhLXN0YWdlPVwiJHtjLmlkfVwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0YWctcm93XCI+XG4gICAgICAgICAgICA8c3Bhbj4jJHtjLmluZGV4fSBcdTAwQjcgJHtsYW5nID09PSAnemgnID8gYy5sb2NhdGlvblpoIDogYy5sb2NhdGlvbkVufTwvc3Bhbj5cbiAgICAgICAgICAgICR7bWVkYWxIdG1sKG0pfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxzdHJvbmcgc3R5bGU9XCJmb250LXNpemU6MTRweDtcIj4ke2xhbmcgPT09ICd6aCcgPyBjLnRpdGxlWmggOiBjLnRpdGxlRW59PC9zdHJvbmc+XG4gICAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxMXB4OyBjb2xvcjojNDU1MDViO1wiPiR7bGFuZyA9PT0gJ3poJyA/IGMuYnJpZWZaaCA6IGMuYnJpZWZFbn08L2Rpdj5cbiAgICAgICAgPC9idXR0b24+XG4gICAgICBgO1xuICAgIH0pLmpvaW4oJycpO1xuXG4gICAgYm9keS5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2PlxuICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC13ZWlnaHQ6NzAwOyBtYXJnaW4tYm90dG9tOjhweDsgZm9udC1zaXplOjE0cHg7XCI+JHt0KCdzZWxlY3RWZWhpY2xlJywgbGFuZyl9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJncmlkLWNhcmRzXCI+JHt2ZWhpY2xlQ2FyZHN9PC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXdlaWdodDo3MDA7IG1hcmdpbi1ib3R0b206OHB4OyBmb250LXNpemU6MTRweDtcIj4ke3QoJ3NlbGVjdFN0YWdlJywgbGFuZyl9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJncmlkLWNhcmRzXCI+JHtzdGFnZUNhcmRzfTwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIGJvZHkucXVlcnlTZWxlY3RvckFsbCgnW2RhdGEtdmVoXScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCB2aWQgPSAoYnRuIGFzIEhUTUxFbGVtZW50KS5kYXRhc2V0LnZlaCBhcyBWZWhpY2xlSWQ7XG4gICAgICAgIHRoaXMuY2Iub25TZWxlY3RWZWhpY2xlKHZpZCk7XG4gICAgICB9KTtcbiAgICB9KTtcbiAgICBib2R5LnF1ZXJ5U2VsZWN0b3JBbGwoJ1tkYXRhLXN0YWdlXScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBjaWQgPSAoYnRuIGFzIEhUTUxFbGVtZW50KS5kYXRhc2V0LnN0YWdlITtcbiAgICAgICAgdGhpcy5jYi5vblNlbGVjdENoYWxsZW5nZShjaWQpO1xuICAgICAgICB0aGlzLnBpY2tlck1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgc2hvd1dpbk1vZGFsKFxuICAgIGxhbmc6IExhbmcsXG4gICAgY2hhbGxlbmdlOiBDaGFsbGVuZ2VTcGVjLFxuICAgIHZlaGljbGU6IFZlaGljbGVTcGVjLFxuICAgIHN0YXRlOiBDYXJQaHlzaWNzU3RhdGUsXG4gICAgbWVkYWw6IE1lZGFsXG4gICk6IHZvaWQge1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjd20tdGl0bGUnKSEudGV4dENvbnRlbnQgPSB0KCdwYXJrU3VjY2Vzc1RpdGxlJywgbGFuZyk7XG4gICAgY29uc3QgbUVsID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyN3bS1tZWRhbCcpITtcbiAgICBtRWwuY2xhc3NOYW1lID0gYG1lZGFsLWJhZGdlIG1lZGFsLSR7bWVkYWx9YDtcbiAgICBtRWwudGV4dENvbnRlbnQgPVxuICAgICAgbWVkYWwgPT09ICdnb2xkJyA/IHQoJ21lZGFsR29sZCcsIGxhbmcpIDogbWVkYWwgPT09ICdzaWx2ZXInID8gdCgnbWVkYWxTaWx2ZXInLCBsYW5nKSA6IHQoJ21lZGFsQnJvbnplJywgbGFuZyk7XG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyN3bS1zdGFnZScpIS50ZXh0Q29udGVudCA9XG4gICAgICBgJHtjaGFsbGVuZ2UuaW5kZXh9LiAke2xhbmcgPT09ICd6aCcgPyBjaGFsbGVuZ2UubG9jYXRpb25aaCA6IGNoYWxsZW5nZS5sb2NhdGlvbkVufSBcdTIwMTQgJHtsYW5nID09PSAnemgnID8gY2hhbGxlbmdlLnRpdGxlWmggOiBjaGFsbGVuZ2UudGl0bGVFbn1gO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjd20tYWNjJykhLnRleHRDb250ZW50ID0gYCR7c3RhdGUuYWNjdXJhY3lQY3R9JWA7XG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyN3bS1hY2MtbGJsJykhLnRleHRDb250ZW50ID0gdCgnYWNjdXJhY3knLCBsYW5nKTtcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI3dtLWhpdHMnKSEudGV4dENvbnRlbnQgPSBTdHJpbmcoc3RhdGUuY29udGFjdHMpO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjd20taGl0cy1sYmwnKSEudGV4dENvbnRlbnQgPSB0KCdjb250YWN0cycsIGxhbmcpO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjd20tbW9kZScpIS50ZXh0Q29udGVudCA9XG4gICAgICBzdGF0ZS50cmFuc21pc3Npb24gPT09ICdhdXRvJyA/IHQoJ2F1dG8nLCBsYW5nKSA6IHQoJ21hbnVhbCcsIGxhbmcpO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjd20tdmVoLWxibCcpIS50ZXh0Q29udGVudCA9IGxhbmcgPT09ICd6aCcgPyB2ZWhpY2xlLm5hbWVaaCA6IHZlaGljbGUubmFtZUVuO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjd20tcmVwbGF5JykhLnRleHRDb250ZW50ID0gdCgncmVwbGF5JywgbGFuZyk7XG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyN3bS1uZXh0JykhLnRleHRDb250ZW50ID0gdCgnbmV4dFN0YWdlJywgbGFuZyk7XG4gICAgdGhpcy53aW5Nb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGVGcmFtZShcbiAgICBkdDogbnVtYmVyLFxuICAgIHN0YXRlOiBDYXJQaHlzaWNzU3RhdGUsXG4gICAgdmVoaWNsZTogVmVoaWNsZVNwZWMsXG4gICAgbWlycm9yUmVjdHM6IFJlY29yZDxNaXJyb3JTbG90LCBNaXJyb3JSZWN0UHg+LFxuICAgIGVubGFyZ2VkTWlycm9yOiBNaXJyb3JTbG90IHwgbnVsbFxuICApOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0dXNUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuc3RhdHVzVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5zdGF0dXNUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuc3RhdHVzQmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBTeW5jIG1pcnJvciBoaXRib3hlcyBjbGVhbmx5IHRvIGxpdmUgV2ViR0wgbWlycm9yIHF1YWRzXG4gICAgY29uc3Qgc2xvdHM6IE1pcnJvclNsb3RbXSA9IFsnbGVmdCcsICdjZW50ZXInLCAncmlnaHQnXTtcbiAgICBmb3IgKGNvbnN0IHMgb2Ygc2xvdHMpIHtcbiAgICAgIGNvbnN0IHIgPSBtaXJyb3JSZWN0c1tzXTtcbiAgICAgIGNvbnN0IGVsID0gdGhpcy5taXJyb3JIaXRzW3NdO1xuICAgICAgZWwuc3R5bGUubGVmdCA9IGAke3IueH1weGA7XG4gICAgICBlbC5zdHlsZS50b3AgPSBgJHtyLnl9cHhgO1xuICAgICAgZWwuc3R5bGUud2lkdGggPSBgJHtyLnd9cHhgO1xuICAgICAgZWwuc3R5bGUuaGVpZ2h0ID0gYCR7ci5ofXB4YDtcbiAgICAgIGVsLnN0eWxlLnpJbmRleCA9IGVubGFyZ2VkTWlycm9yID09PSBzID8gJzE3JyA6ICcxMic7XG4gICAgICBlbC5jbGFzc0xpc3QudG9nZ2xlKCdlbmxhcmdlZCcsIGVubGFyZ2VkTWlycm9yID09PSBzKTtcbiAgICB9XG5cbiAgICAvLyBSZWJ1aWxkIGdlYXJib3ggYnV0dG9ucyBvbmx5IGlmIG1vZGUgb3IgYWN0aXZlIGdlYXIgY2hhbmdlZFxuICAgIGlmIChzdGF0ZS50cmFuc21pc3Npb24gIT09IHRoaXMubGFzdFRyYW5zIHx8IHN0YXRlLmdlYXIgIT09IHRoaXMubGFzdEdlYXIgfHwgdGhpcy5nZWFyQm94RWwuY2hpbGRFbGVtZW50Q291bnQgPT09IDApIHtcbiAgICAgIHRoaXMubGFzdFRyYW5zID0gc3RhdGUudHJhbnNtaXNzaW9uO1xuICAgICAgdGhpcy5sYXN0R2VhciA9IHN0YXRlLmdlYXI7XG4gICAgICB0aGlzLnJlYnVpbGRHZWFyYm94KHN0YXRlLnRyYW5zbWlzc2lvbiwgc3RhdGUuZ2Vhcik7XG4gICAgfVxuXG4gICAgLy8gVGVsZW1ldHJ5XG4gICAgdGhpcy5jb250YWN0c0VsLnRleHRDb250ZW50ID0gU3RyaW5nKHN0YXRlLmNvbnRhY3RzKTtcbiAgICB0aGlzLnNwZWVkRWwudGV4dENvbnRlbnQgPSBTdHJpbmcoTWF0aC5yb3VuZChNYXRoLmFicyhzdGF0ZS5zcGVlZCkgKiAzLjYpKTtcbiAgICB0aGlzLnJwbUVsLnRleHRDb250ZW50ID0gU3RyaW5nKE1hdGgucm91bmQoc3RhdGUucnBtKSk7XG4gICAgdGhpcy5nZWFyUmVhZG91dEVsLnRleHRDb250ZW50ID0gc3RhdGUuZ2VhcjtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNDsgaSsrKSB7XG4gICAgICB0aGlzLmJheURvdHNbaV0uY2xhc3NMaXN0LnRvZ2dsZSgnaW4nLCBzdGF0ZS5jb3JuZXJzSW5CYXlbaV0pO1xuICAgIH1cblxuICAgIC8vIFN0ZWVyaW5nIHdoZWVsIHZpc3VhbCBhbmdsZSAoMS41IHR1cm5zIGxvY2stdG8tbG9jayB2aXN1YWxseSlcbiAgICBjb25zdCB3aGVlbERlZyA9IC0oc3RhdGUuc3RlZXJBbmdsZSAvIHZlaGljbGUubWF4U3RlZXJSYWQpICogMjQwO1xuICAgIHRoaXMud2hlZWxSb3Rvci5zdHlsZS50cmFuc2Zvcm0gPSBgcm90YXRlKCR7d2hlZWxEZWcudG9GaXhlZCgxKX1kZWcpYDtcblxuICAgIC8vIFBlZGFsIGZpbGwgYmFyc1xuICAgIHRoaXMudGhyb3R0bGVCYXIuc3R5bGUud2lkdGggPSBgJHtNYXRoLnJvdW5kKHN0YXRlLnRocm90dGxlICogMTAwKX0lYDtcbiAgICB0aGlzLmJyYWtlQmFyLnN0eWxlLndpZHRoID0gYCR7TWF0aC5yb3VuZChzdGF0ZS5icmFrZSAqIDEwMCl9JWA7XG4gICAgdGhpcy5jbHV0Y2hCYXIuc3R5bGUud2lkdGggPSBgJHtNYXRoLnJvdW5kKHN0YXRlLmNsdXRjaCAqIDEwMCl9JWA7XG5cbiAgICB0aGlzLmhiQnRuLmNsYXNzTGlzdC50b2dnbGUoJ2VuZ2FnZWQnLCBzdGF0ZS5oYW5kYnJha2UpO1xuICAgIHRoaXMuaWduQnRuLmNsYXNzTGlzdC50b2dnbGUoJ3N0YWxsZWQnLCBzdGF0ZS5zdGFsbGVkKTtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFBLFlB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LEdBQUcsTUFBTSxPQUFPLE1BQU0sUUFBUSxNQUFNLFFBQVEsS0FBSyxLQUFLLEVBQUU7QUFBQTtBQUFBLE1BRW5HLEVBQUUsSUFBSSxXQUFXLE1BQU0sV0FBVyxHQUFHLE1BQU0sR0FBRyxNQUFNLE9BQU8sTUFBTSxRQUFRLE1BQU0sUUFBUSxNQUFNLEtBQUssQ0FBQyxLQUFLLEtBQUssR0FBRyxVQUFVLFNBQVMsT0FBTyxRQUFTO0FBQUEsTUFDbkosRUFBRSxJQUFJLFlBQVksTUFBTSxXQUFXLEdBQUcsS0FBSyxHQUFHLE1BQU0sT0FBTyxNQUFNLFFBQVEsTUFBTSxRQUFRLE1BQU0sS0FBSyxLQUFLLEtBQUssR0FBRyxVQUFVLFNBQVMsT0FBTyxTQUFTO0FBQUEsTUFDbEosRUFBRSxJQUFJLFlBQVksTUFBTSxXQUFXLEdBQUcsS0FBSyxHQUFHLEtBQUssT0FBTyxNQUFNLFFBQVEsTUFBTSxRQUFRLE1BQU0sS0FBSyxLQUFLLEtBQUssR0FBRyxVQUFVLE9BQU8sT0FBTyxRQUFTO0FBQUEsTUFDL0ksRUFBRSxJQUFJLGNBQWMsTUFBTSxRQUFRLEdBQUcsS0FBSyxHQUFHLEdBQUcsT0FBTyxLQUFLLFFBQVEsSUFBSSxRQUFRLEtBQUssS0FBSyxFQUFFO0FBQUEsTUFDNUYsRUFBRSxJQUFJLGNBQWMsTUFBTSxRQUFRLEdBQUcsSUFBTSxHQUFHLEdBQUcsT0FBTyxLQUFLLFFBQVEsSUFBSSxRQUFRLEtBQUssS0FBSyxFQUFFO0FBQUEsTUFDN0YsRUFBRSxJQUFJLGNBQWMsTUFBTSxRQUFRLEdBQUcsR0FBRyxHQUFHLE9BQU8sT0FBTyxJQUFJLFFBQVEsS0FBSyxRQUFRLEtBQUssS0FBSyxFQUFFO0FBQUEsTUFDOUYsRUFBRSxJQUFJLGNBQWMsTUFBTSxRQUFRLEdBQUcsR0FBRyxHQUFHLE1BQU0sT0FBTyxJQUFJLFFBQVEsS0FBSyxRQUFRLEtBQUssS0FBSyxFQUFFO0FBQUEsSUFDL0Y7QUFBQSxJQUNBLE9BQU87QUFBQSxNQUNMLEVBQUUsR0FBRyxLQUFLLEdBQUcsR0FBSyxHQUFHLEtBQUssS0FBSyxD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QTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBcU10QixTQUFLLGVBQWUsS0FBSyxLQUFLLGNBQWMsZ0JBQWdCO0FBQzVELFNBQUssV0FBVyxLQUFLLEtBQUssY0FBYyxZQUFZO0FBQ3BELFNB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
