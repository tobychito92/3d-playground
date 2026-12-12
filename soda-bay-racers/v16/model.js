import {settings,wall,suspension,buzz,pilot,clamp} from "./handling.js";
import {obstacles} from './events.js';
import {tyres,earn,laneAI,boostStart,techniques,unpack} from './drive.js';
export const season={mode:'race',reverse:false};
export const hooks={};
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// src/challenge.ts
function loadGhost(raw) {
  if (!raw || raw.length > 19e4) return null;
  try {
    const run = JSON.parse(raw);
    if (!run || !Number.isFinite(run.time) || run.time < 1 || run.time > CHALLENGE_TIMEOUT || !Array.isArray(run.frames) || run.frames.length < 2 || run.frames.length > MAX_FRAMES) return null;
    let t = -1, p = -1;
    for (const f of run.frames) {
      if (!Array.isArray(f) || f.length !== 6 || !f.every((v) => typeof v === "number" && Number.isFinite(v) && Math.abs(v) < 1e4) || f[0] <= t || f[1] < p || f[1] < 0 || f[1] > 1) return null;
      [t, p] = f;
    }
    if (run.frames[0][0] !== 0 || run.frames[0][1] !== 0 || t !== run.time || p !== 1) return null;
    return run;
  } catch {
    return null;
  }
}
function readGhost(storage, id, driver) {
  try {
    return loadGhost(storage?.getItem(storageKey(id, driver)));
  } catch {
    return null;
  }
}
function storeGhost(storage, id, driver, run) {
  if (!storage) return;
  const previous = readGhost(storage, id, driver);
  if (previous && previous.time <= run.time) return;
  try {
    storage.setItem(storageKey(id, driver), JSON.stringify(run));
  } catch {
  }
}
function frameIndex(run, col, value) {
  let lo = 0, hi = run.frames.length - 1;
  while (lo < hi) {
    const mid = lo + hi >>> 1;
    if (run.frames[mid][col] < value) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
function mixAngle(a, b, t) {
  return a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t;
}
function poseAtTime(run, t) {
  if (t < 0 || t > run.time) return null;
  const i = frameIndex(run, 0, t);
  const b = run.frames[i], a = run.frames[Math.max(0, i - 1)];
  const w = i ? (t - a[0]) / (b[0] - a[0]) : 0;
  return { x: mix(a[2], b[2], w), y: mix(a[3], b[3], w), z: mix(a[4], b[4], w), yaw: mixAngle(a[5], b[5], w) };
}
function timeAtProgress(run, progress) {
  const i = frameIndex(run, 1, Math.max(0, Math.min(1, progress)));
  const b = run.frames[i], a = run.frames[Math.max(0, i - 1)];
  return !i || b[1] === a[1] ? b[0] : mix(a[0], b[0], (progress - a[1]) / (b[1] - a[1]));
}
var CHALLENGES, CHALLENGE_IDS, CHALLENGE_TIMEOUT, GHOST_INTERVAL, GHOST_COLOR, MAX_FRAMES, storageKey, mix;
var init_challenge = __esm({
  "src/challenge.ts"() {
    CHALLENGES = {
      waterfront: { name: "\u6D77\u6FF1\u5927\u5F4E", en: "Waterfront", tip: "\u5167\u7DDA\u7701\u8DDD\u96E2 \xB7 \u5916\u7DDA\u5132\u6F02\u79FB", hint: "Short inside \xB7 charge outside", start: 0.106, end: 0.62, lane: 0, featured: 0.47, color: "#27c9ad", icon: "M4 24 V17 C4 7 12 3 22 3" },
      boardwalk: { name: "\u78BC\u982D\u6728\u6A4B", en: "Boardwalk", tip: "\u9760\u5DE6\u5165\u6728\u6A4B", hint: "Line up left for the bridge", start: 0.23, end: 0.75, lane: -1.6, featured: 0.638, color: "#ffb745", icon: "M4 25 L4 16 L10 7 H23 M4 16 L19 16 L23 7" },
      chicane: { name: "\u7D42\u9EDE S \u5F4E", en: "Last S", tip: "\u7B2C\u4E00\u5F4E\u65E9\u653E\u6F02\u79FB", hint: "Release early in the first bend", start: 0.489, end: 1.011, lane: 0, featured: 0.778, color: "#fb83b4", icon: "M6 26 C24 26 24 17 15 15 S6 4 24 4" }
    };
    CHALLENGE_IDS = Object.keys(CHALLENGES);
    CHALLENGE_TIMEOUT = 90;
    GHOST_INTERVAL = 1 / 15;
    GHOST_COLOR = "#76eaff";
    MAX_FRAMES = Math.ceil(CHALLENGE_TIMEOUT / GHOST_INTERVAL) + 4;
    storageKey = (id, driver) => `soda-corner-v16:${id}:${driver}`;
    mix = (a, b, t) => a + (b - a) * t;
  }
});

// src/drift.ts
function driftTier(charge) {
  return charge>=.995?3:charge>=SUPER_POP_CHARGE?2:charge>=MINI_POP_CHARGE?1:0;
}
var MINI_POP_CHARGE, SUPER_POP_CHARGE, DRIFT_COLORS, DRIFT_RELEASE;
var init_drift = __esm({
  "src/drift.ts"() {
    MINI_POP_CHARGE=.28;
    SUPER_POP_CHARGE=.61;
    DRIFT_COLORS=["#cbffff","#3ee5ff","#ffca34","#ff62ad"];
    DRIFT_RELEASE = [
      null,
      {duration:.7,impulse:3.2,fov:.4,text:"開瓶 POP"},
      {duration:1.3,impulse:6,fov:.7,text:"超級開瓶 SUPER"},
      {duration:2,impulse:9,fov:1,text:"彩虹爆汽！RAINBOW"}

    ];
  }
});

// src/track.ts
function getCourseMeta(id) {
  return COURSE_LIST.find((c) => c.id === id) ?? COURSE_LIST[0];
}
function getNextCourseId(id) {
  const idx = COURSE_LIST.findIndex((c) => c.id === id);
  return COURSE_LIST[(idx + 1) % COURSE_LIST.length].id;
}
function catmullRom(p0, p1, p2, p3, t) {
  const t2 = t * t;
  const t3 = t2 * t;
  return 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
}
function evalControlSpline(pts, u, defaultSurface) {
  const n = pts.length;
  const wrapped = (u % 1 + 1) % 1;
  const scaled = wrapped * n;
  const i1 = Math.floor(scaled) % n;
  const localT = scaled - Math.floor(scaled);
  const i0 = (i1 - 1 + n) % n;
  const i2 = (i1 + 1) % n;
  const i3 = (i1 + 2) % n;
  const p0 = pts[i0];
  const p1 = pts[i1];
  const p2 = pts[i2];
  const p3 = pts[i3];
  const hw1 = p1.halfWidth ?? 8.4;
  const hw2 = p2.halfWidth ?? 8.4;
  const c1 = p1.camber ?? 0;
  const c2 = p2.camber ?? 0;
  return {
    pos: {
      x: catmullRom(p0.x, p1.x, p2.x, p3.x, localT),
      y: catmullRom(p0.y, p1.y, p2.y, p3.y, localT),
      z: catmullRom(p0.z, p1.z, p2.z, p3.z, localT)
    },
    zone: localT < 0.5 ? p1.zone : p2.zone,
    halfWidth: hw1 + (hw2 - hw1) * localT,
    camber: c1 + (c2 - c1) * localT,
    surface: (localT < 0.5 ? p1.surface : p2.surface) ?? defaultSurface
  };
}
function normalize3(v) {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}
function cross3(a, b) {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x
  };
}
function getCourseMinimapPoints(courseId, count = 44) {
  const pts = COURSE_CONTROL_POINTS[courseId];
  const raw = [];
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  for (let i = 0; i < count; i++) {
    const res = evalControlSpline(pts, i / count, "asphalt");
    raw.push({ x: res.pos.x, z: res.pos.z });
    if (res.pos.x < minX) minX = res.pos.x;
    if (res.pos.x > maxX) maxX = res.pos.x;
    if (res.pos.z < minZ) minZ = res.pos.z;
    if (res.pos.z > maxZ) maxZ = res.pos.z;
  }
  const spanX = Math.max(1, maxX - minX);
  const spanZ = Math.max(1, maxZ - minZ);
  const scale = 1 / Math.max(spanX, spanZ);
  const ox = (1 - spanX * scale) * 0.5;
  const oy = (1 - spanZ * scale) * 0.5;
  return raw.map((p) => ({
    x: ox + (p.x - minX) * scale,
    y: oy + (p.z - minZ) * scale
  }));
}
function buildTrack(courseId = "soda_bay",reverse=false) {
  const meta = getCourseMeta(courseId);
  const pts=COURSE_CONTROL_POINTS[courseId], controlPoints=reverse?[pts[0],...pts.slice(1).reverse()]:pts;
  const denseCount = 1600;
  const densePos = [];
  const denseZone = [];
  const denseHW = [];
  const denseCamber = [];
  const denseSurface = [];
  const cumLen = [0];
  for (let i = 0; i <= denseCount; i++) {
    const res = evalControlSpline(controlPoints, i / denseCount, meta.defaultSurface);
    densePos.push(res.pos);
    denseZone.push(res.zone);
    denseHW.push(res.halfWidth);
    denseCamber.push(res.camber);
    denseSurface.push(res.surface);
    if (i > 0) {
      const prev = densePos[i - 1];
      cumLen.push(
        cumLen[i - 1] + Math.hypot(res.pos.x - prev.x, res.pos.y - prev.y, res.pos.z - prev.z)
      );
    }
  }
  const totalLength = cumLen[denseCount];
  const numSamples = 560;
  const sampleStep = totalLength / numSamples;
  const rawPos = [];
  const rawZone = [];
  const rawHW = [];
  const rawCamber = [];
  const rawSurface = [];
  let denseIdx = 0;
  for (let i = 0; i < numSamples; i++) {
    const targetS = i * sampleStep;
    while (denseIdx < denseCount - 1 && cumLen[denseIdx + 1] < targetS) {
      denseIdx++;
    }
    const segStart = cumLen[denseIdx];
    const segEnd = cumLen[denseIdx + 1];
    const alpha = segEnd > segStart ? (targetS - segStart) / (segEnd - segStart) : 0;
    const a = densePos[denseIdx];
    const b = densePos[denseIdx + 1];
    rawPos.push({
      x: a.x + (b.x - a.x) * alpha,
      y: a.y + (b.y - a.y) * alpha,
      z: a.z + (b.z - a.z) * alpha
    });
    rawZone.push(denseZone[denseIdx]);
    rawHW.push(denseHW[denseIdx] + (denseHW[denseIdx + 1] - denseHW[denseIdx]) * alpha);
    rawCamber.push(denseCamber[denseIdx] + (denseCamber[denseIdx + 1] - denseCamber[denseIdx]) * alpha);
    rawSurface.push(denseSurface[denseIdx]);
  }
  const samples = [];
  const worldUp = { x: 0, y: 1, z: 0 };
  for (let i = 0; i < numSamples; i++) {
    const prev = rawPos[(i - 1 + numSamples) % numSamples];
    const curr = rawPos[i];
    const next = rawPos[(i + 1) % numSamples];
    const tangent = normalize3({
      x: next.x - prev.x,
      y: next.y - prev.y,
      z: next.z - prev.z
    });
    const baseRight = normalize3(cross3(tangent, worldUp));
    const baseUp = normalize3(cross3(baseRight, tangent));
    const cam = rawCamber[i];
    const cosC = Math.cos(cam);
    const sinC = Math.sin(cam);
    const right = normalize3({
      x: baseRight.x * cosC + baseUp.x * sinC,
      y: baseRight.y * cosC + baseUp.y * sinC,
      z: baseRight.z * cosC + baseUp.z * sinC
    });
    const up = normalize3(cross3(right, tangent));
    const prev2 = rawPos[(i - 4 + numSamples) % numSamples];
    const next2 = rawPos[(i + 4) % numSamples];
    const tPrev = normalize3({ x: curr.x - prev2.x, y: 0, z: curr.z - prev2.z });
    const tNext = normalize3({ x: next2.x - curr.x, y: 0, z: next2.z - curr.z });
    const crossY = tPrev.x * tNext.z - tPrev.z * tNext.x;
    const curvature = crossY / (8 * sampleStep);
    samples.push({
      s: i * sampleStep,
      t: i / numSamples,
      pos: curr,
      tangent,
      right,
      up,
      curvature,
      halfWidth: rawHW[i],
      camber: cam,
      zone: rawZone[i],
      surface: rawSurface[i]
    });
  }
  const track = {
    id: courseId,
    meta,
    samples,
    length: totalLength,
    sampleStep,
    roadHalfWidth: 8.4,
    turnSigns: [],
    scenery: [],
    itemSpawns: [],
    surfacePatches: [],
    boostStrips: [],
    steamVents: [],
    dockCut: null,
    checkpointCount: 6,
    waterLevel: 0,
    islandSpecs: []
  };
  track.dockCut = !reverse && track.id==="soda_bay"?buildSodaDockCut(track):findInsideLink(track);
  track.links=[track.dockCut,findInsideLink(track,track.dockCut)].filter(Boolean);
  track.linkAt=s=>track.links.find(d=>s>=d.sStart&&s<=d.sEnd);
  track.nextLink=s=>track.linkAt(s)||track.links.filter(d=>d.sStart>s).sort((a,b)=>a.sStart-b.sStart)[0];
  track.dockCut=track.links[0];
  populateSurfacePatches(track);
  populateBoostStrips(track);
  populateSteamVents(track);
  populateTurnSigns(track);
  populateItemSpawns(track);
  populateCourseEnvironment(track);
  track.reverse=reverse;
  track.ramp=totalLength*(courseId==="fizz_skyway"?.42:.815);
  track.at=(s,l=0,y=0)=>trackToWorld(track,s,l,y);
  track.point=s=>sampleTrack(track,s);
  track.hazards=obstacles(track);
  return track;
}
function populateItemSpawns(track) {
  const L = track.length;
  const itemFractions = [0.11, 0.29, 0.49, 0.69, 0.85];
  const rowBiasMap = {
    soda_bay: [0, 0.24, -0.22, 0.18, 0],
    neon_pier: [0.18, -0.2, 0, 0.2, -0.15],
    lime_ridge: [0, -0.24, 0.24, -0.18, 0],
    slush_cavern: [0.22, -0.22, 0.2, 0, -0.18],
    sunset_orchard: [0, 0.22, -0.24, 0.2, 0],
    fizz_skyway: [-0.22, 0.24, -0.2, 0.22, 0],
    crystal_quarry: [0.22, -0.22, 0.22, -0.2, 0],
    rainspill_run: [-0.22, 0.22, -0.22, 0.22, 0],
    steamworks_sprint: [-0.24, 0.2, -0.24, 0.2, 0],
    windmill_causeway: [0.22, -0.22, 0.24, -0.2, 0]
  };
  const biases = rowBiasMap[track.id] ?? [0, 0, 0, 0, 0];
  itemFractions.forEach((frac, idx) => {
    const s = frac * L;
    const sp = sampleTrack(track, s);
    const spread = Math.min(3.4, sp.halfWidth * 0.4);
    const shift = (biases[idx] ?? 0) * sp.halfWidth;
    for (const latOff of [-spread, 0, spread]) {
      const lat = Math.max(-sp.halfWidth + 1.8, Math.min(sp.halfWidth - 1.8, latOff + shift));
      track.itemSpawns.push({ s, lateral: lat });
    }
  });
  if (track.dockCut && track.id==="soda_bay") {
    const s = track.dockCut.sStart + (track.dockCut.sEnd - track.dockCut.sStart) * 0.45;
    for (const lateral of [2.5, 5, 7.5]) track.itemSpawns.push({ s, lateral });
  }
}
function populateSurfacePatches(track) {
  const L = track.length;
  if (track.id === "soda_bay") {
    track.surfacePatches.push(
      { sStart: L * 0.695, sEnd: L * 0.73, latMin: 0.4, latMax: 0.96, surface: "wet" }
    );
  } else if (track.id === "neon_pier") {
    track.surfacePatches.push(
      { sStart: L * 0.08, sEnd: L * 0.16, latMin: -0.92, latMax: 0.18, surface: "wet" },
      { sStart: L * 0.24, sEnd: L * 0.34, latMin: -0.18, latMax: 0.92, surface: "wet" },
      { sStart: L * 0.56, sEnd: L * 0.68, latMin: -0.92, latMax: 0.22, surface: "wet" },
      { sStart: L * 0.8, sEnd: L * 0.88, latMin: -0.2, latMax: 0.88, surface: "wet" }
    );
  } else if (track.id === "lime_ridge") {
    track.surfacePatches.push(
      { sStart: L * 0.18, sEnd: L * 0.25, latMin: -0.96, latMax: -0.42, surface: "wet" },
      { sStart: L * 0.34, sEnd: L * 0.42, latMin: 0.52, latMax: 1, surface: "dirt" },
      { sStart: L * 0.66, sEnd: L * 0.74, latMin: -1, latMax: -0.52, surface: "dirt" }
    );
  } else if (track.id === "slush_cavern") {
    track.surfacePatches.push(
      { sStart: L * 0.12, sEnd: L * 0.26, latMin: -0.95, latMax: 0.25, surface: "ice" },
      { sStart: L * 0.36, sEnd: L * 0.48, latMin: -0.25, latMax: 0.95, surface: "ice" },
      { sStart: L * 0.55, sEnd: L * 0.72, latMin: -0.95, latMax: 0.3, surface: "ice" },
      { sStart: L * 0.79, sEnd: L * 0.88, latMin: -0.2, latMax: 0.88, surface: "ice" }
    );
  } else if (track.id === "sunset_orchard") {
    track.surfacePatches.push(
      { sStart: L * 0.14, sEnd: L * 0.24, latMin: 0.52, latMax: 1, surface: "dirt" },
      { sStart: L * 0.3, sEnd: L * 0.4, latMin: -1, latMax: -0.52, surface: "dirt" },
      { sStart: L * 0.82, sEnd: L * 0.92, latMin: 0.5, latMax: 1, surface: "dirt" }
    );
  } else if (track.id === "crystal_quarry") {
    track.surfacePatches.push(
      { sStart: L * 0.14, sEnd: L * 0.28, latMin: -0.98, latMax: 0.05, surface: "dirt" },
      { sStart: L * 0.32, sEnd: L * 0.46, latMin: -0.05, latMax: 0.98, surface: "dirt" },
      { sStart: L * 0.52, sEnd: L * 0.68, latMin: -0.98, latMax: 0.08, surface: "dirt" },
      { sStart: L * 0.74, sEnd: L * 0.86, latMin: 0.15, latMax: 0.98, surface: "dirt" }
    );
  } else if (track.id === "rainspill_run") {
    track.surfacePatches.push(
      { sStart: L * 0.07, sEnd: L * 0.18, latMin: -0.96, latMax: 0.24, surface: "wet" },
      { sStart: L * 0.22, sEnd: L * 0.34, latMin: -0.24, latMax: 0.96, surface: "wet" },
      { sStart: L * 0.39, sEnd: L * 0.52, latMin: -0.96, latMax: 0.28, surface: "wet" },
      { sStart: L * 0.57, sEnd: L * 0.7, latMin: -0.28, latMax: 0.96, surface: "wet" },
      { sStart: L * 0.75, sEnd: L * 0.88, latMin: -0.96, latMax: 0.22, surface: "wet" }
    );
  }
}
function populateBoostStrips(track) {
  const L = track.length;
  if (track.id === "soda_bay") {
    track.boostStrips.push(
      { sStart: L * 0.52, sEnd: L * 0.56, latMin: -0.68, latMax: -0.18, kind: "boost_pad" }
    );
  } else if (track.id === "neon_pier") {
    track.boostStrips.push(
      { sStart: L * 0.89, sEnd: L * 0.93, latMin: 0.18, latMax: 0.68, kind: "boost_pad" }
    );
  } else if (track.id === "lime_ridge") {
    track.boostStrips.push(
      { sStart: L * 0.45, sEnd: L * 0.49, latMin: 0.2, latMax: 0.7, kind: "boost_pad" }
    );
  } else if (track.id === "slush_cavern") {
    track.boostStrips.push(
      { sStart: L * 0.73, sEnd: L * 0.77, latMin: -0.72, latMax: -0.24, kind: "boost_pad" }
    );
  } else if (track.id === "sunset_orchard") {
    track.boostStrips.push(
      { sStart: L * 0.54, sEnd: L * 0.59, latMin: -0.75, latMax: -0.28, kind: "boost_pad" }
    );
  } else if (track.id === "fizz_skyway") {
    track.boostStrips.push(
      { sStart: L * 0.06, sEnd: L * 0.24, latMin: 0.2, latMax: 0.82, kind: "slipstream_lane" },
      { sStart: L * 0.26, sEnd: L * 0.3, latMin: 0.22, latMax: 0.78, kind: "boost_pad" },
      { sStart: L * 0.46, sEnd: L * 0.66, latMin: 0.2, latMax: 0.82, kind: "slipstream_lane" },
      { sStart: L * 0.68, sEnd: L * 0.72, latMin: 0.22, latMax: 0.78, kind: "boost_pad" },
      { sStart: L * 0.84, sEnd: L * 0.92, latMin: 0.2, latMax: 0.8, kind: "slipstream_lane" }
    );
  } else if (track.id === "crystal_quarry") {
    track.boostStrips.push(
      { sStart: L * 0.21, sEnd: L * 0.25, latMin: 0.25, latMax: 0.78, kind: "boost_pad" },
      { sStart: L * 0.59, sEnd: L * 0.63, latMin: 0.25, latMax: 0.78, kind: "boost_pad" }
    );
  } else if (track.id === "rainspill_run") {
    track.boostStrips.push(
      { sStart: L * 0.44, sEnd: L * 0.48, latMin: 0.42, latMax: 0.84, kind: "boost_pad" }
    );
  } else if (track.id === "steamworks_sprint") {
    track.boostStrips.push(
      { sStart: L * 0.31, sEnd: L * 0.35, latMin: 0.28, latMax: 0.76, kind: "boost_pad" },
      { sStart: L * 0.72, sEnd: L * 0.76, latMin: 0.28, latMax: 0.76, kind: "boost_pad" }
    );
  } else if (track.id === "windmill_causeway") {
    track.boostStrips.push(
      { sStart: L * 0.14, sEnd: L * 0.2, latMin: 0.32, latMax: 0.84, kind: "boost_pad" },
      { sStart: L * 0.24, sEnd: L * 0.34, latMin: 0.34, latMax: 0.86, kind: "slipstream_lane" },
      { sStart: L * 0.42, sEnd: L * 0.48, latMin: 0.32, latMax: 0.84, kind: "boost_pad" },
      { sStart: L * 0.56, sEnd: L * 0.66, latMin: 0.34, latMax: 0.86, kind: "slipstream_lane" },
      { sStart: L * 0.76, sEnd: L * 0.82, latMin: 0.32, latMax: 0.84, kind: "boost_pad" }
    );
  }
}
function populateSteamVents(track) {
  if (track.id !== "steamworks_sprint") return;
  const L = track.length;
  const specs = [
    [0.14, 0.48, 0],
    [0.24, 0.48, 1.4],
    [0.39, 0.48, 2.8],
    [0.5, 0.46, 0.7],
    [0.62, 0.48, 2.1],
    [0.8, 0.48, 3.5],
    [0.89, 0.46, 1]
  ];
  specs.forEach(([frac, latNorm, phase], idx) => {
    const s = frac * L;
    const sp = sampleTrack(track, s);
    const lat = latNorm * sp.halfWidth;
    const pos = trackToWorld(track, s, lat, 0.08);
    track.steamVents.push({
      id: idx + 1,
      s,
      lateralNorm: latNorm,
      lateral: lat,
      radius: 2.35,
      period: 4.4,
      phaseOffset: phase,
      telegraphDuration: 1,
      activeDuration: 1.35,
      pos
    });
  });
}
function getSteamVentPhase(vent, time) {
  const cyc = ((time + vent.phaseOffset) % vent.period + vent.period) % vent.period;
  if (cyc < vent.activeDuration) return "active";
  if (cyc >= vent.period - vent.telegraphDuration) return "telegraph";
  return "idle";
}
function sampleBoostStripAt(track, s, lateral) {
  if (track.boostStrips.length === 0) return null;
  const sp = sampleTrack(track, s);
  const normLat = lateral / Math.max(1, sp.halfWidth);
  const wrappedS = wrapS(track.length, s);
  for (const strip of track.boostStrips) {
    if (wrappedS >= strip.sStart && wrappedS <= strip.sEnd && normLat >= strip.latMin && normLat <= strip.latMax) {
      return strip.kind;
    }
  }
  return null;
}
function sampleSurfaceAt(track, s, lateral) {
  const sp = sampleTrack(track, s);
  const normLat = lateral / Math.max(1, sp.halfWidth);
  if (Math.abs(normLat) > 0.88) {
    return track.meta.vergeSurface;
  }
  const wrappedS = wrapS(track.length, s);
  for (const p of track.surfacePatches) {
    if (wrappedS >= p.sStart && wrappedS <= p.sEnd && normLat >= p.latMin && normLat <= p.latMax) {
      return p.surface;
    }
  }
  return sp.surface;
}
function populateTurnSigns(track) {
  const n = track.samples.length;
  let cooldown = 0;
  for (let i = 0; i < n; i++) {
    if (cooldown > 0) {
      cooldown--;
      continue;
    }
    const sample = track.samples[i];
    if (Math.abs(sample.curvature) > 0.014) {
      const turnDir = sample.curvature > 0 ? 1 : -1;
      const side = turnDir > 0 ? -1 : 1;
      for (const offset of [-14, -4, 6]) {
        const s = wrapS(track.length, sample.s + offset);
        const sp = sampleTrack(track, s);
        const distOut = sp.halfWidth + 2.4;
        const pos = {
          x: sp.pos.x + sp.right.x * side * distOut,
          y: sp.pos.y,
          z: sp.pos.z + sp.right.z * side * distOut
        };
        const yaw = Math.atan2(sp.tangent.x, sp.tangent.z);
        track.turnSigns.push({ s, side, dir: turnDir, pos, yaw });
      }
      cooldown = 28;
    }
  }
}
function populateCourseEnvironment(track) {
  const pushAt = (frac, side, dist, kind, scale, color, accent, extraYaw = 0, yOverride, animPhase) => {
    const sp = sampleTrack(track, frac * track.length);
    const pos = {
      x: sp.pos.x + sp.right.x * side * dist,
      y: yOverride !== void 0 ? yOverride : sp.pos.y,
      z: sp.pos.z + sp.right.z * side * dist
    };
    const yaw = Math.atan2(sp.tangent.x, sp.tangent.z) + extraYaw;
    track.scenery.push({ kind, pos, yaw, scale, color, accent, animPhase });
  };
  {
    const sp = sampleTrack(track, 0);
    track.scenery.push({
      kind: "gantry",
      pos: { ...sp.pos },
      yaw: Math.atan2(sp.tangent.x, sp.tangent.z),
      scale: 1,
      color: track.meta.badgeColor,
      accent: track.meta.accentColor
    });
  }
  if (track.id === "soda_bay") {
    track.islandSpecs = [
      { x: 6, y: 0, z: 5, rTop: 102, rBot: 118, h: 3.8, color: "#FCE3A6" },
      { x: 228, y: 0, z: -12, rTop: 86, rBot: 104, h: 4.2, color: "#FCE3A6" },
      { x: 105, y: 0, z: 82, rTop: 82, rBot: 98, h: 3.6, color: "#FCE3A6" }
    ];
    pushAt(0.02, -1, 18.5, "factory", 1.2, "#FF8C69", "#38D9C0", Math.PI * 0.5);
    pushAt(0.06, -1, 19.5, "soda_tank", 1.15, "#38D9C0", "#FFD93D", 0);
    pushAt(0.08, -1, 17.5, "soda_tank", 0.95, "#FF6B4A", "#FFF6E0", 0);
    pushAt(0.03, 1, 17.5, "factory", 1, "#4ECDC4", "#FFD93D", -Math.PI * 0.5);
    pushAt(0.96, -1, 16.5, "crate", 1.2, "#FFB347", "#14284B", 0.3);
    pushAt(0.98, 1, 16, "crate", 1.1, "#FF6B4A", "#14284B", -0.4);
    for (const f of [0.19, 0.24, 0.29, 0.34]) {
      pushAt(f, -1, 16, "buoy", 1.1, "#FF6B4A", "#FFFFFF", 0, track.waterLevel);
      pushAt(f + 0.02, 1, 17.5, "buoy", 1, "#FFD93D", "#FFFFFF", 0, track.waterLevel);
    }
    for (const f of [0.425, 0.447, 0.469, 0.491, 0.513, 0.535, 0.557, 0.579]) {
      pushAt(f, -1, sampleTrack(track, f * track.length).halfWidth + 1.4, "bay_flags", 1.04, "#FFD449", "#FF6AA7");
    }
    for (const [f, side] of [[0.777, 1], [0.827, -1], [0.875, 1]]) {
      pushAt(f, side, 9.7, "bay_flags", 0.86, side > 0 ? "#67F5DC" : "#FFD449", "#FFFDF7");
    }
    if (track.dockCut) {
      const { sStart, lane } = track.dockCut;
      const sp = sampleTrack(track, sStart);
      pushAt((sStart - 9) / track.length, -1, 17.5, "crane", 0.96, "#FF9C53", "#49EBCB", 0.15, void 0, 1);
      track.scenery.push({
        kind: "dock_portal",
        pos: trackToWorld(track, sStart, lane, 0),
        yaw: Math.atan2(sp.tangent.x, sp.tangent.z),
        scale: 1,
        color: "#1FE0BF",
        accent: "#FFE57B"
      });
    }
    const apex = sampleTrack(track, 0.51 * track.length);
    track.scenery.push({
      kind: "lighthouse",
      pos: {
        x: apex.pos.x + apex.right.x * 20,
        y: apex.pos.y - 0.5,
        z: apex.pos.z + apex.right.z * 20
      },
      yaw: 0,
      scale: 1.35,
      color: "#FF5E4D",
      accent: "#FFFDF7"
    });
    for (const [f, s, d, sc] of [
      [0.42, -1, 16, 1.3],
      [0.46, 1, 15, 1.1],
      [0.54, -1, 16, 1.4],
      [0.58, 1, 15, 1.2]
    ]) {
      pushAt(f, s, d, "rock", sc, "#8FA8B8", "#5D7B8E");
    }
    const palmSpecs = [
      [0.12, 1, 14],
      [0.4, -1, 14.5],
      [0.62, -1, 13.5],
      [0.66, 1, 14],
      [0.71, -1, 13.5],
      [0.75, 1, 13.5],
      [0.79, -1, 14],
      [0.84, 1, 13.5],
      [0.88, -1, 14],
      [0.92, 1, 14.5]
    ];
    for (const [f, side, dist] of palmSpecs) {
      pushAt(f, side, dist, "palm", 1 + f * 7 % 0.35, "#2ECC71", "#C68642", f * 12);
    }
    const umbrellaColors = ["#FF6B4A", "#FFD93D", "#38D9C0", "#FF85A1"];
    for (let i = 0; i < 6; i++) {
      const f = 0.64 + i * 0.045;
      const side = i % 2 === 0 ? 1 : -1;
      pushAt(f, side, 13, "umbrella", 1.1, umbrellaColors[i % umbrellaColors.length], "#FFFDF7");
    }
    pushAt(0.68, -1, 18.5, "hut", 1.15, "#FFD93D", "#38D9C0", Math.PI * 0.5);
    pushAt(0.77, 1, 18.5, "hut", 1.15, "#FF6B4A", "#FFFDF7", -Math.PI * 0.5);
    pushAt(0.86, -1, 18.5, "hut", 1.15, "#38D9C0", "#FFD93D", Math.PI * 0.5);
  } else if (track.id === "neon_pier") {
    track.islandSpecs = [
      { x: 105, y: 0, z: -20, rTop: 155, rBot: 165, h: 3.4, color: "#394661" }
    ];
    pushAt(0.14, -1, 16.5, "crane", 1.15, "#FF4FD8", "#00F0FF", Math.PI * 0.5, void 0, 0);
    pushAt(0.38, 1, 17, "crane", 1.25, "#FFD93D", "#00F0FF", -Math.PI * 0.5, void 0, 2.1);
    pushAt(0.66, -1, 16.5, "crane", 1.15, "#00F0FF", "#FF4FD8", Math.PI * 0.5, void 0, 4.2);
    pushAt(0.86, 1, 16.5, "crane", 1.1, "#FF6B4A", "#FFD93D", -Math.PI * 0.5, void 0, 1.1);
    for (const f of [0.22, 0.48, 0.76]) {
      const sp = sampleTrack(track, f * track.length);
      track.scenery.push({
        kind: "neon_arch",
        pos: { ...sp.pos },
        yaw: Math.atan2(sp.tangent.x, sp.tangent.z),
        scale: 1,
        color: f === 0.48 ? "#FF4FD8" : "#00F0FF",
        accent: "#FFD93D"
      });
    }
    const containerColors = ["#FF4FD8", "#00D2FF", "#FF9F43", "#38D9C0", "#FFD93D"];
    for (let i = 0; i < 14; i++) {
      const f = 0.05 + i * 0.065;
      const side = i % 2 === 0 ? -1 : 1;
      pushAt(f, side, 13.5 + i % 3 * 1.4, "container", 1.05, containerColors[i % containerColors.length], "#14284B", 0);
      pushAt(f + 0.025, -side, 10.2, "lamp_post", 1, "#14284B", i % 2 === 0 ? "#00F0FF" : "#FF4FD8");
    }
    for (const f of [0.18, 0.54, 0.9]) {
      pushAt(f, 1, 20, "buoy", 1.1, "#00F0FF", "#FF4FD8", 0, track.waterLevel);
    }
  } else if (track.id === "lime_ridge") {
    track.islandSpecs = [
      { x: 110, y: -2, z: 5, rTop: 220, rBot: 260, h: 6, color: "#69C259" },
      { x: 155, y: 6, z: 5, rTop: 95, rBot: 145, h: 14, color: "#7ED957" }
    ];
    pushAt(0.47, -1, 16.5, "lookout", 1.3, "#FFFDF7", "#9CE62E", Math.PI * 0.5);
    pushAt(0.06, -1, 16, "hut", 1.15, "#FFFDF7", "#9CE62E", Math.PI * 0.5);
    for (let i = 0; i < 12; i++) {
      const f = 0.08 + i * 0.072;
      const side = i % 2 === 0 ? 1 : -1;
      pushAt(f, side, 15.5 + i % 2 * 3.5, "cliff", 1.15 + i % 3 * 0.25, "#95A5A6", "#69C259", i * 0.9);
    }
    for (let i = 0; i < 20; i++) {
      const f = 0.04 + i * 0.046;
      const side = i % 2 === 0 ? -1 : 1;
      const kind = i % 3 === 0 ? "citrus_tree" : "pine";
      pushAt(
        f,
        side,
        12.5 + i % 3 * 2.2,
        kind,
        1 + i % 4 * 0.14,
        kind === "citrus_tree" ? "#38B000" : "#2D8A4E",
        kind === "citrus_tree" ? "#CCFF33" : "#70E000",
        i * 1.4
      );
    }
  } else if (track.id === "slush_cavern") {
    track.islandSpecs = [
      { x: -105, y: -1.5, z: -5, rTop: 205, rBot: 230, h: 4.5, color: "#9FE3FA" }
    ];
    for (const f of [0.16, 0.34, 0.56, 0.78]) {
      const sp = sampleTrack(track, f * track.length);
      track.scenery.push({
        kind: "cave_arch",
        pos: { ...sp.pos },
        yaw: Math.atan2(sp.tangent.x, sp.tangent.z),
        scale: 1.15,
        color: "#2B5B8C",
        accent: "#7DF9FF"
      });
    }
    const crystalColors = ["#7DF9FF", "#A8E6FF", "#60A5FA", "#C4F5FF"];
    for (let i = 0; i < 18; i++) {
      const f = 0.04 + i * 0.05;
      const side = i % 2 === 0 ? -1 : 1;
      const isPillar = i % 4 === 0;
      pushAt(
        f,
        side,
        13.2 + i % 3 * 2,
        isPillar ? "ice_pillar" : "crystal",
        1.05 + i % 3 * 0.25,
        crystalColors[i % crystalColors.length],
        "#FFFFFF",
        i * 1.1
      );
    }
  } else if (track.id === "sunset_orchard") {
    track.islandSpecs = [
      { x: 145, y: -1.5, z: -15, rTop: 245, rBot: 280, h: 5, color: "#A6B84F" }
    ];
    pushAt(0.05, -1, 18.5, "barn", 1.25, "#D94E3B", "#FFD275", Math.PI * 0.5);
    pushAt(0.44, 1, 20, "windmill", 1.3, "#FFF3D6", "#FF9F43", -Math.PI * 0.4, void 0, 0);
    pushAt(0.66, -1, 19, "barn", 1.1, "#E07A5F", "#FFF3D6", Math.PI * 0.5);
    for (let i = 0; i < 20; i++) {
      const f = 0.03 + i * 0.046;
      const side = i % 2 === 0 ? 1 : -1;
      pushAt(
        f,
        side,
        13 + i % 3 * 2.1,
        "citrus_tree",
        1.05 + i % 3 * 0.16,
        i % 3 === 0 ? "#5C9E31" : "#73A942",
        i % 2 === 0 ? "#FF9F1C" : "#FFD166",
        i * 1.7
      );
    }
    for (let i = 0; i < 10; i++) {
      const f = 0.46 + i * 0.026;
      pushAt(f, -1, 11.2, "fence_post", 1, "#A46438", "#FFD275");
      pushAt(f, 1, 11.2, "fence_post", 1, "#A46438", "#FFD275");
    }
  } else if (track.id === "fizz_skyway") {
    track.islandSpecs = [
      { x: 85, y: -2, z: -30, rTop: 220, rBot: 260, h: 3.5, color: "#7ED957" }
    ];
    for (let i = 1; i < 18; i++) {
      const f = i / 18;
      pushAt(f, 0, 0, "sky_pylon", 1, "#E2E8F0", "#00B4D8", 0);
    }
    for (const f of [0.18, 0.52, 0.8]) {
      const sp = sampleTrack(track, f * track.length);
      track.scenery.push({
        kind: "neon_arch",
        pos: { ...sp.pos },
        yaw: Math.atan2(sp.tangent.x, sp.tangent.z),
        scale: 1.08,
        color: "#FFD93D",
        accent: "#00E5FF"
      });
    }
    const balloonColors = ["#FF6B4A", "#FFD93D", "#38D9C0", "#FF70A6"];
    for (let i = 0; i < 10; i++) {
      const f = 0.06 + i * 0.095;
      const side = i % 2 === 0 ? -1 : 1;
      const sp = sampleTrack(track, f * track.length);
      pushAt(
        f,
        side,
        18.5 + i % 2 * 5,
        "balloon",
        1.15,
        balloonColors[i % balloonColors.length],
        "#FFFDF7",
        0,
        sp.pos.y + 8 + i % 3 * 3,
        i * 0.9
      );
    }
  } else if (track.id === "crystal_quarry") {
    track.islandSpecs = [
      { x: 95, y: -2, z: 35, rTop: 235, rBot: 270, h: 4.5, color: "#D49A7A" },
      { x: 15, y: 5, z: 15, rTop: 85, rBot: 130, h: 12, color: "#C9896B" }
    ];
    for (const f of [0.16, 0.44, 0.72]) {
      const sp = sampleTrack(track, f * track.length);
      track.scenery.push({
        kind: "quarry_arch",
        pos: { ...sp.pos },
        yaw: Math.atan2(sp.tangent.x, sp.tangent.z),
        scale: 1.1,
        color: "#9B5DE5",
        accent: "#FF70A6"
      });
    }
    const sugarColors = ["#FF70A6", "#FDE68A", "#C084FC", "#67E8F9"];
    for (let i = 0; i < 18; i++) {
      const f = 0.04 + i * 0.052;
      const side = i % 2 === 0 ? -1 : 1;
      const kind = i % 3 === 0 ? "cliff" : "crystal";
      pushAt(
        f,
        side,
        14.2 + i % 3 * 2.2,
        kind,
        1.1 + i % 3 * 0.2,
        kind === "cliff" ? "#B5765A" : sugarColors[i % sugarColors.length],
        kind === "cliff" ? "#FF70A6" : "#FFFDF7",
        i * 1.1
      );
    }
  } else if (track.id === "rainspill_run") {
    track.islandSpecs = [
      { x: -95, y: -1.5, z: 20, rTop: 215, rBot: 240, h: 3, color: "#486581" }
    ];
    for (const f of [0.14, 0.36, 0.58, 0.8]) {
      const sp = sampleTrack(track, f * track.length);
      track.scenery.push({
        kind: "drain_arch",
        pos: { ...sp.pos },
        yaw: Math.atan2(sp.tangent.x, sp.tangent.z),
        scale: 1.08,
        color: "#64748B",
        accent: "#F59E0B"
      });
    }
    for (let i = 0; i < 16; i++) {
      const f = 0.04 + i * 0.06;
      const side = i % 2 === 0 ? -1 : 1;
      pushAt(f, side, 11.4, "lamp_post", 1.05, "#334E68", i % 2 === 0 ? "#F59E0B" : "#38BDF8");
      if (i % 3 === 0) {
        pushAt(f + 0.02, -side, 15.5, "soda_tank", 1, "#64748B", "#38BDF8");
      }
    }
  } else if (track.id === "steamworks_sprint") {
    track.islandSpecs = [
      { x: 90, y: -1.5, z: 0, rTop: 190, rBot: 215, h: 4, color: "#6D4C41" }
    ];
    for (const f of [0.06, 0.34, 0.64, 0.9]) {
      pushAt(f, -1, 16.5, "boiler_tower", 1.15, "#D97706", "#FF922B", Math.PI * 0.5);
    }
    for (const f of [0.2, 0.48, 0.78]) {
      const sp = sampleTrack(track, f * track.length);
      track.scenery.push({
        kind: "steam_pipe",
        pos: { ...sp.pos },
        yaw: Math.atan2(sp.tangent.x, sp.tangent.z),
        scale: 1.05,
        color: "#B45309",
        accent: "#FFE066"
      });
    }
    for (let i = 0; i < 14; i++) {
      const f = 0.05 + i * 0.068;
      const side = i % 2 === 0 ? 1 : -1;
      pushAt(f, side, 14, i % 2 === 0 ? "crate" : "soda_tank", 0.95, "#D97706", "#FFE066", i * 0.5);
    }
  } else if (track.id === "windmill_causeway") {
    track.islandSpecs = [
      { x: 145, y: -1, z: -20, rTop: 90, rBot: 115, h: 3.8, color: "#F6E8B1" }
    ];
    for (let i = 0; i < 8; i++) {
      const f = 0.08 + i * 0.115;
      const side = i % 2 === 0 ? -1 : 1;
      pushAt(f, side, 18.5, "windmill", 1.25, "#FFFDF7", i % 2 === 0 ? "#FF595E" : "#2EC4B6", side * Math.PI * 0.35, void 0, i * 0.8);
    }
    pushAt(0.46, 1, 22, "lighthouse", 1.25, "#FF595E", "#FFFDF7");
    for (let i = 0; i < 10; i++) {
      const f = 0.05 + i * 0.092;
      const side = i % 2 === 0 ? 1 : -1;
      pushAt(f, side, 17, "buoy", 1.05, i % 2 === 0 ? "#FF595E" : "#FFD93D", "#FFFDF7", 0, track.waterLevel);
    }
  }
}
function wrapS(length, s) {
  const m = s % length;
  return m < 0 ? m + length : m;
}
function sampleTrack(track, s) {
  const wrapped = wrapS(track.length, s);
  const fIdx = wrapped / track.sampleStep;
  const n = track.samples.length;
  const i0 = Math.floor(fIdx) % n;
  const i1 = (i0 + 1) % n;
  const a = fIdx - Math.floor(fIdx);
  const s0 = track.samples[i0];
  const s1 = track.samples[i1];
  const pos = {
    x: s0.pos.x + (s1.pos.x - s0.pos.x) * a,
    y: s0.pos.y + (s1.pos.y - s0.pos.y) * a,
    z: s0.pos.z + (s1.pos.z - s0.pos.z) * a
  };
  const tangent = normalize3({
    x: s0.tangent.x + (s1.tangent.x - s0.tangent.x) * a,
    y: s0.tangent.y + (s1.tangent.y - s0.tangent.y) * a,
    z: s0.tangent.z + (s1.tangent.z - s0.tangent.z) * a
  });
  const right = normalize3({
    x: s0.right.x + (s1.right.x - s0.right.x) * a,
    y: s0.right.y + (s1.right.y - s0.right.y) * a,
    z: s0.right.z + (s1.right.z - s0.right.z) * a
  });
  const up = normalize3(cross3(right, tangent));
  return {
    s: wrapped,
    t: wrapped / track.length,
    pos,
    tangent,
    right,
    up,
    curvature: s0.curvature + (s1.curvature - s0.curvature) * a,
    halfWidth: s0.halfWidth + (s1.halfWidth - s0.halfWidth) * a,
    camber: s0.camber + (s1.camber - s0.camber) * a,
    zone: a < 0.5 ? s0.zone : s1.zone,
    surface: a < 0.5 ? s0.surface : s1.surface
  };
}
function trackToWorld(track, s, lateral, yOffset = 0) {
  const sp = sampleTrack(track, s);
  return {
    x: sp.pos.x + sp.right.x * lateral + sp.up.x * yOffset,
    y: sp.pos.y + sp.right.y * lateral + sp.up.y * yOffset,
    z: sp.pos.z + sp.right.z * lateral + sp.up.z * yOffset
  };
}
// Sample the inner arc and avoid the jump and start/finish grid.
function findInsideLink(track,avoid) {
  let best=null,gain=0;
  for(let i=6;i<=87;i+=2){
    const start=track.length*i/100,end=start+65;
    if(avoid&&start<avoid.sEnd+36&&end>avoid.sStart-36)continue;
    if(start<track.length*.84&&end>track.length*.78)continue;
    if(track.id==="fizz_skyway"&&start<.45*track.length&&end>.39*track.length)continue;
    const arc=sampleTrack(track,start+32);
    if(Math.abs(arc.curvature)<.003)continue;
    const lane=Math.sign(arc.curvature)*Math.min(4.7,arc.halfWidth-2.6);
    const link=buildSodaDockCut(track,start,end,lane);
    const saved=end-start-link.length;
    if(saved>gain && saved<(avoid?17:21) && link.samples.every(p=>Math.abs(p.tangent.y)<.32&&Math.abs(p.curvature)<.12)){
      best=link; gain=saved;
    }
  }
  return best;
}
function buildSodaDockCut(track,sStart=track.length*.638,sEnd=track.length*.696,lane=-5.05) {
  const halfWidth = 2.75;
  const a = trackToWorld(track, sStart, lane);
  const d = trackToWorld(track, sEnd, lane);
  const inT = sampleTrack(track, sStart).tangent;
  const outT = sampleTrack(track, sEnd).tangent;
  const from = { x: a.x + inT.x * 12, y: a.y + inT.y * 12, z: a.z + inT.z * 12 };
  const to = { x: d.x - outT.x * 11, y: d.y - outT.y * 11, z: d.z - outT.z * 11 };
  const get = (t) => {
    const k = 1 - t;
    return {
      x: k * k * k * a.x + 3 * k * k * t * from.x + 3 * k * t * t * to.x + t * t * t * d.x,
      y: k * k * k * a.y + 3 * k * k * t * from.y + 3 * k * t * t * to.y + t * t * t * d.y,
      z: k * k * k * a.z + 3 * k * k * t * from.z + 3 * k * t * t * to.z + t * t * t * d.z
    };
  };
  const dense = Array.from({ length: 161 }, (_, i) => get(i / 160));
  const dist = [0];
  for (let i = 1; i < dense.length; i++) {
    const a2 = dense[i - 1], b = dense[i];
    dist.push(dist[i - 1] + Math.hypot(b.x - a2.x, b.y - a2.y, b.z - a2.z));
  }
  const length = dist[dist.length - 1];
  let j = 1;
  const samples = [];
  for (let i = 0; i <= 64; i++) {
    const t = i / 64, l = t * length;
    while (j < dist.length - 1 && dist[j] < l) j++;
    const p0 = dense[j - 1], p1 = dense[j], f = (l - dist[j - 1]) / (dist[j] - dist[j - 1]);
    const pos = { x: p0.x + (p1.x - p0.x) * f, y: p0.y + (p1.y - p0.y) * f, z: p0.z + (p1.z - p0.z) * f };
    const tangent = i === 0 ? inT : i === 64 ? outT : normalize3({ x: p1.x - p0.x, y: p1.y - p0.y, z: p1.z - p0.z });
    const right = normalize3(cross3(tangent, { x: 0, y: 1, z: 0 }));
    const t0 = dense[Math.max(0, j - 5)], t1 = dense[Math.min(dense.length - 1, j + 5)];
    const v0 = normalize3({ x: pos.x - t0.x, y: 0, z: pos.z - t0.z });
    const v1 = normalize3({ x: t1.x - pos.x, y: 0, z: t1.z - pos.z });
    const curvature = (v0.x * v1.z - v0.z * v1.x) / Math.max(1, Math.hypot(pos.x - t0.x, pos.z - t0.z) + Math.hypot(t1.x - pos.x, t1.z - pos.z));
    samples.push({
      s: sStart + (sEnd - sStart) * t,
      t,
      pos,
      tangent,
      right,
      up: normalize3(cross3(right, tangent)),
      halfWidth,
      curvature,
      camber: 0,
      zone: "bridge",
      surface: "asphalt"
    });
  }
  for (const edge of [0, 64]) {
    const road = sampleTrack(track, samples[edge].s);
    samples[edge].right = road.right;
    samples[edge].up = road.up;
  }
  return { sStart, sEnd, lane, halfWidth, length, samples };
}
function sampleRacingTrack(track, s, onDockCut) {
  const d = track.linkAt(s);
  if (!onDockCut || !d || s < d.sStart || s > d.sEnd) return sampleTrack(track, s);
  const f = (s - d.sStart) / (d.sEnd - d.sStart) * (d.samples.length - 1);
  const a = d.samples[Math.floor(f)], b = d.samples[Math.min(d.samples.length - 1, Math.floor(f) + 1)];
  const k = f - Math.floor(f);
  const lerp = (u, v) => ({ x: u.x + (v.x - u.x) * k, y: u.y + (v.y - u.y) * k, z: u.z + (v.z - u.z) * k });
  const tangent = normalize3(lerp(a.tangent, b.tangent)), right = normalize3(lerp(a.right, b.right));
  return {
    ...a,
    s,
    t: s / track.length,
    pos: lerp(a.pos, b.pos),
    tangent,
    right,
    up: normalize3(cross3(right, tangent)),
    curvature: a.curvature + (b.curvature - a.curvature) * k
  };
}
function racingWorld(track, s, lateral, yOffset, onDockCut) {
  const cut = track.linkAt(s);
  if (!onDockCut || !cut || s < cut.sStart || s > cut.sEnd) return trackToWorld(track, s, lateral, yOffset);
  const sp = sampleRacingTrack(track, s, true);
  const lat = lateral - cut.lane;
  return {
    x: sp.pos.x + sp.right.x * lat + sp.up.x * yOffset,
    y: sp.pos.y + sp.right.y * lat + sp.up.y * yOffset,
    z: sp.pos.z + sp.right.z * lat + sp.up.z * yOffset
  };
}
var COURSE_LIST, SODA_BAY_POINTS, NEON_PIER_POINTS, LIME_RIDGE_POINTS, SLUSH_CAVERN_POINTS, SUNSET_ORCHARD_POINTS, FIZZ_SKYWAY_POINTS, CRYSTAL_QUARRY_POINTS, RAINSPILL_RUN_POINTS, STEAMWORKS_SPRINT_POINTS, WINDMILL_CAUSEWAY_POINTS, COURSE_CONTROL_POINTS, SODA_CHICANE_ENTRY;
var init_track = __esm({
  "src/track.ts"() {
    COURSE_LIST = [
      {
        id: "soda_bay",
        index: 1,
        numLabel: "01",
        nameZh: "\u6C7D\u6C34\u6D77\u7063",
        nameEn: "Soda Bay",
        accentColor: "#38D9C0",
        badgeColor: "#FF6B4A",
        defaultSurface: "asphalt",
        vergeSurface: "dirt",
        palette: {
          skyTop: "#5AD2F4",
          skyMid: "#9CEBF9",
          skyHorizon: "#DDF9FF",
          fogColor: "#A8ECFA",
          fogNear: 145,
          fogFar: 380,
          groundColor: "#FCE3A6",
          groundAccent: "#7ED957",
          waterColor: "#2EC4D6",
          waterWaveColor: "rgba(255, 255, 255, 0.30)",
          hasWater: true,
          roadColor: "#4B5D73",
          roadAltColor: "#435469",
          curbPrimary: "#FF6B4A",
          curbSecondary: "#FFFDF7",
          shoulderColor: "#A8E6F0",
          vergeColor: "#FDE4A6",
          railColor: "#FFFDF7",
          railAccent: "#FF6B4A",
          sunColor: "#FFF7DC",
          sunIntensity: 2.35,
          hemiSky: "#E6FBFF",
          hemiGround: "#3AAFA9",
          hemiIntensity: 1.65,
          sunDir: { x: 80, y: 120, z: 60 }
        }
      },
      {
        id: "neon_pier",
        index: 2,
        numLabel: "02",
        nameZh: "\u9713\u8679\u78BC\u982D",
        nameEn: "Neon Pier",
        accentColor: "#00F0FF",
        badgeColor: "#FF4FD8",
        defaultSurface: "asphalt",
        vergeSurface: "wet",
        palette: {
          skyTop: "#1A2454",
          skyMid: "#36357A",
          skyHorizon: "#704B96",
          fogColor: "#3D3A78",
          fogNear: 135,
          fogFar: 360,
          groundColor: "#394661",
          groundAccent: "#2B354D",
          waterColor: "#144B73",
          waterWaveColor: "rgba(0, 240, 255, 0.32)",
          hasWater: true,
          roadColor: "#384359",
          roadAltColor: "#313B4F",
          curbPrimary: "#00F0FF",
          curbSecondary: "#FF4FD8",
          shoulderColor: "#FFD93D",
          vergeColor: "#2B364D",
          railColor: "#26334D",
          railAccent: "#00F0FF",
          sunColor: "#FFB8F0",
          sunIntensity: 2,
          hemiSky: "#8FA8FF",
          hemiGround: "#24345C",
          hemiIntensity: 1.45,
          sunDir: { x: -70, y: 95, z: -80 }
        }
      },
      {
        id: "lime_ridge",
        index: 3,
        numLabel: "03",
        nameZh: "\u9752\u6AB8\u5C71\u9053",
        nameEn: "Lime Ridge",
        accentColor: "#9CE62E",
        badgeColor: "#2ECC71",
        defaultSurface: "asphalt",
        vergeSurface: "dirt",
        palette: {
          skyTop: "#4CB8F5",
          skyMid: "#8CE0FA",
          skyHorizon: "#E4FBE8",
          fogColor: "#C5F0DF",
          fogNear: 150,
          fogFar: 400,
          groundColor: "#69C259",
          groundAccent: "#8ED968",
          waterColor: "#48A9A6",
          waterWaveColor: "rgba(255, 255, 255, 0.2)",
          hasWater: false,
          roadColor: "#54616E",
          roadAltColor: "#4C5865",
          curbPrimary: "#9CE62E",
          curbSecondary: "#FFFDF7",
          shoulderColor: "#D9F99D",
          vergeColor: "#68C158",
          railColor: "#E8D5B7",
          railAccent: "#9CE62E",
          sunColor: "#FFFCE0",
          sunIntensity: 2.5,
          hemiSky: "#F0FFF4",
          hemiGround: "#4A8C4A",
          hemiIntensity: 1.55,
          sunDir: { x: 95, y: 130, z: -50 }
        }
      },
      {
        id: "slush_cavern",
        index: 4,
        numLabel: "04",
        nameZh: "\u51B0\u6C99\u96A7\u9053",
        nameEn: "Slush Cavern",
        accentColor: "#6CE8FF",
        badgeColor: "#4D96FF",
        defaultSurface: "asphalt",
        vergeSurface: "ice",
        palette: {
          skyTop: "#16386B",
          skyMid: "#245B9E",
          skyHorizon: "#63B8E8",
          fogColor: "#3A7EC2",
          fogNear: 130,
          fogFar: 340,
          groundColor: "#B8ECFF",
          groundAccent: "#7BD0F5",
          waterColor: "#2E8BC0",
          waterWaveColor: "rgba(210, 248, 255, 0.4)",
          hasWater: true,
          roadColor: "#476E96",
          roadAltColor: "#3F658C",
          curbPrimary: "#6CE8FF",
          curbSecondary: "#FFFFFF",
          shoulderColor: "#C4F5FF",
          vergeColor: "#9FE3FA",
          railColor: "#C9F3FF",
          railAccent: "#4D96FF",
          sunColor: "#D4F6FF",
          sunIntensity: 2.1,
          hemiSky: "#B8F2FF",
          hemiGround: "#3A6B9C",
          hemiIntensity: 1.65,
          sunDir: { x: 40, y: 110, z: 90 }
        }
      },
      {
        id: "sunset_orchard",
        index: 5,
        numLabel: "05",
        nameZh: "\u65E5\u843D\u679C\u5712",
        nameEn: "Sunset Orchard",
        accentColor: "#FF9F43",
        badgeColor: "#FF6B4A",
        defaultSurface: "asphalt",
        vergeSurface: "dirt",
        palette: {
          skyTop: "#6C3B7E",
          skyMid: "#E06D53",
          skyHorizon: "#FFD275",
          fogColor: "#F59E6C",
          fogNear: 145,
          fogFar: 390,
          groundColor: "#A6B84F",
          groundAccent: "#D98E4B",
          waterColor: "#E07A5F",
          waterWaveColor: "rgba(255, 224, 130, 0.35)",
          hasWater: false,
          roadColor: "#66545E",
          roadAltColor: "#5C4B54",
          curbPrimary: "#FF9F43",
          curbSecondary: "#FFF3D6",
          shoulderColor: "#FFD275",
          vergeColor: "#C98A4B",
          railColor: "#A46438",
          railAccent: "#FFD275",
          sunColor: "#FFD494",
          sunIntensity: 2.4,
          hemiSky: "#FFE0B5",
          hemiGround: "#8B5A3C",
          hemiIntensity: 1.5,
          sunDir: { x: -110, y: 65, z: -120 }
        }
      },
      // -------------------------------------------------------------------------
      // V4: FIVE NEW PLAYABLE CIRCUITS (06 - 10)
      // -------------------------------------------------------------------------
      {
        id: "fizz_skyway",
        index: 6,
        numLabel: "06",
        nameZh: "\u6C7D\u6CE1\u9AD8\u67B6",
        nameEn: "Fizz Skyway",
        accentColor: "#FFD93D",
        badgeColor: "#00B4D8",
        defaultSurface: "asphalt",
        vergeSurface: "asphalt",
        palette: {
          skyTop: "#2D9CDB",
          skyMid: "#74D3F7",
          skyHorizon: "#FFF3C4",
          fogColor: "#BEEBFF",
          fogNear: 160,
          fogFar: 420,
          groundColor: "#8EDCE6",
          groundAccent: "#5BC0EB",
          waterColor: "#3BAFDA",
          waterWaveColor: "rgba(255, 255, 255, 0.32)",
          hasWater: true,
          roadColor: "#485A74",
          roadAltColor: "#405168",
          curbPrimary: "#FFD93D",
          curbSecondary: "#00E5FF",
          shoulderColor: "#FFFDF7",
          vergeColor: "#9CEBF9",
          railColor: "#FFFDF7",
          railAccent: "#00B4D8",
          sunColor: "#FFFBE6",
          sunIntensity: 2.45,
          hemiSky: "#ECFBFF",
          hemiGround: "#4A90B8",
          hemiIntensity: 1.7,
          sunDir: { x: 90, y: 140, z: 50 }
        }
      },
      {
        id: "crystal_quarry",
        index: 7,
        numLabel: "07",
        nameZh: "\u7CD6\u6676\u7926\u8C37",
        nameEn: "Crystal Quarry",
        accentColor: "#FF70A6",
        badgeColor: "#9B5DE5",
        defaultSurface: "asphalt",
        vergeSurface: "dirt",
        palette: {
          skyTop: "#5E3A87",
          skyMid: "#B978C9",
          skyHorizon: "#FFD1B3",
          fogColor: "#DDA5D0",
          fogNear: 140,
          fogFar: 380,
          groundColor: "#D49A7A",
          groundAccent: "#B5765A",
          waterColor: "#8B5CF6",
          waterWaveColor: "rgba(255, 214, 240, 0.32)",
          hasWater: false,
          roadColor: "#564E6B",
          roadAltColor: "#4D4561",
          curbPrimary: "#FF70A6",
          curbSecondary: "#FFF3D6",
          shoulderColor: "#FDE68A",
          vergeColor: "#C9896B",
          railColor: "#E9D5FF",
          railAccent: "#FF70A6",
          sunColor: "#FFE5C4",
          sunIntensity: 2.35,
          hemiSky: "#FCE7F3",
          hemiGround: "#7C4D6B",
          hemiIntensity: 1.6,
          sunDir: { x: -85, y: 105, z: 75 }
        }
      },
      {
        id: "rainspill_run",
        index: 8,
        numLabel: "08",
        nameZh: "\u66B4\u96E8\u6C34\u6E20",
        nameEn: "Rainspill Run",
        accentColor: "#38BDF8",
        badgeColor: "#F59E0B",
        defaultSurface: "asphalt",
        vergeSurface: "wet",
        palette: {
          skyTop: "#334E68",
          skyMid: "#527391",
          skyHorizon: "#9FB3C8",
          fogColor: "#7B98B2",
          fogNear: 135,
          fogFar: 360,
          groundColor: "#486581",
          groundAccent: "#334E68",
          waterColor: "#1E6F9F",
          waterWaveColor: "rgba(186, 230, 253, 0.36)",
          hasWater: true,
          roadColor: "#4E5D6C",
          roadAltColor: "#465463",
          curbPrimary: "#F59E0B",
          curbSecondary: "#FFFDF7",
          shoulderColor: "#38BDF8",
          vergeColor: "#3B5166",
          railColor: "#CBD5E1",
          railAccent: "#F59E0B",
          sunColor: "#E0F2FE",
          sunIntensity: 2.05,
          hemiSky: "#BAE6FD",
          hemiGround: "#334E68",
          hemiIntensity: 1.65,
          sunDir: { x: 55, y: 120, z: -75 }
        }
      },
      {
        id: "steamworks_sprint",
        index: 9,
        numLabel: "09",
        nameZh: "\u84B8\u6C7D\u5DE5\u623F",
        nameEn: "Steamworks Sprint",
        accentColor: "#FF922B",
        badgeColor: "#D9480F",
        defaultSurface: "asphalt",
        vergeSurface: "asphalt",
        palette: {
          skyTop: "#4A2C2A",
          skyMid: "#8C4A32",
          skyHorizon: "#F4A261",
          fogColor: "#C4774D",
          fogNear: 135,
          fogFar: 350,
          groundColor: "#6D4C41",
          groundAccent: "#5D4037",
          waterColor: "#8D5524",
          waterWaveColor: "rgba(255, 224, 178, 0.25)",
          hasWater: false,
          roadColor: "#4B4449",
          roadAltColor: "#423C40",
          curbPrimary: "#FF922B",
          curbSecondary: "#FFE066",
          shoulderColor: "#FFD166",
          vergeColor: "#7F5539",
          railColor: "#D4A373",
          railAccent: "#FF6B4A",
          sunColor: "#FFE0B5",
          sunIntensity: 2.25,
          hemiSky: "#FFD8A8",
          hemiGround: "#5C3D2E",
          hemiIntensity: 1.55,
          sunDir: { x: 75, y: 100, z: 85 }
        }
      },
      {
        id: "windmill_causeway",
        index: 10,
        numLabel: "10",
        nameZh: "\u98A8\u8ECA\u6D77\u5824",
        nameEn: "Windmill Causeway",
        accentColor: "#2EC4B6",
        badgeColor: "#FF595E",
        defaultSurface: "asphalt",
        vergeSurface: "asphalt",
        palette: {
          skyTop: "#2694E8",
          skyMid: "#76C9F7",
          skyHorizon: "#E0F7FA",
          fogColor: "#B2EBF2",
          fogNear: 155,
          fogFar: 410,
          groundColor: "#F6E8B1",
          groundAccent: "#6BCB77",
          waterColor: "#00A8C6",
          waterWaveColor: "rgba(255, 255, 255, 0.36)",
          hasWater: true,
          roadColor: "#526275",
          roadAltColor: "#4A586B",
          curbPrimary: "#FF595E",
          curbSecondary: "#FFFDF7",
          shoulderColor: "#2EC4B6",
          vergeColor: "#E9ECEF",
          railColor: "#FFFDF7",
          railAccent: "#2EC4B6",
          sunColor: "#FFFDF0",
          sunIntensity: 2.45,
          hemiSky: "#E6FBFF",
          hemiGround: "#2A9D8F",
          hemiIntensity: 1.65,
          sunDir: { x: -65, y: 130, z: 80 }
        }
      }
    ];
    SODA_BAY_POINTS = [
      { x: 0, y: 2, z: 45, zone: "factory", halfWidth: 8.4 },
      { x: 0, y: 2, z: -25, zone: "factory", halfWidth: 8.4 },
      { x: 10, y: 2.2, z: -95, zone: "factory", halfWidth: 8.4 },
      { x: 58, y: 4.5, z: -148, zone: "bridge", halfWidth: 7.6, camber: 0.03 },
      { x: 132, y: 6.8, z: -158, zone: "bridge", halfWidth: 7.6 },
      { x: 205, y: 4.8, z: -145, zone: "bridge", halfWidth: 7.6 },
      { x: 264, y: 3.4, z: -102, zone: "lighthouse", halfWidth: 9.5, camber: 0.04 },
      { x: 295, y: 4.2, z: -38, zone: "lighthouse", halfWidth: 10.6, camber: 0.05 },
      { x: 274, y: 4.8, z: 22, zone: "lighthouse", halfWidth: 10.4, camber: 0.04 },
      { x: 222, y: 4.2, z: 32, zone: "lighthouse", halfWidth: 9.8 },
      { x: 192, y: 3.2, z: -12, zone: "dock", halfWidth: 9.8 },
      { x: 165, y: 2.4, z: 48, zone: "seaside", halfWidth: 8.4 },
      { x: 120, y: 2.1, z: 102, zone: "chicane", halfWidth: 7.3, camber: 0.045 },
      { x: 65, y: 2, z: 78, zone: "chicane", halfWidth: 7.1, camber: -0.035 },
      { x: 24, y: 2, z: 118, zone: "chicane", halfWidth: 7.7 },
      { x: -8, y: 2, z: 95, zone: "factory", halfWidth: 8.4 }
    ];
    NEON_PIER_POINTS = [
      { x: 0, y: 2.2, z: 50, zone: "dock", halfWidth: 7.8 },
      { x: 0, y: 2.2, z: -35, zone: "dock", halfWidth: 7.8 },
      { x: 0, y: 2.4, z: -115, zone: "dock", halfWidth: 7.4 },
      { x: 42, y: 2.6, z: -146, zone: "chicane", halfWidth: 6.5 },
      { x: 82, y: 2.6, z: -112, zone: "chicane", halfWidth: 6.4 },
      { x: 128, y: 3, z: -146, zone: "chicane", halfWidth: 6.5 },
      { x: 192, y: 5.8, z: -135, zone: "dock", halfWidth: 7.6 },
      { x: 228, y: 6.2, z: -72, zone: "dock", halfWidth: 7.6 },
      { x: 218, y: 3.4, z: 18, zone: "dock", halfWidth: 7.6 },
      { x: 175, y: 2.4, z: 68, zone: "chicane", halfWidth: 6.7 },
      { x: 132, y: 2.2, z: 32, zone: "chicane", halfWidth: 6.6 },
      { x: 88, y: 2.2, z: 72, zone: "chicane", halfWidth: 6.8 },
      { x: 44, y: 2.2, z: 115, zone: "dock", halfWidth: 7.6 },
      { x: 5, y: 2.2, z: 102, zone: "dock", halfWidth: 7.8 }
    ];
    LIME_RIDGE_POINTS = [
      { x: 0, y: 2, z: 45, zone: "ridge", halfWidth: 8.2 },
      { x: 0, y: 3.5, z: -35, zone: "ridge", halfWidth: 8.2 },
      { x: 35, y: 8.5, z: -108, zone: "switchback", halfWidth: 8, camber: 0.04 },
      { x: 108, y: 14, z: -125, zone: "switchback", halfWidth: 7.8, camber: -0.06 },
      { x: 158, y: 18.2, z: -82, zone: "switchback", halfWidth: 8.2, camber: -0.08 },
      { x: 112, y: 20.5, z: -35, zone: "switchback", halfWidth: 8, camber: -0.05 },
      { x: 155, y: 22, z: 22, zone: "ridge", halfWidth: 8.6, camber: 0.03 },
      { x: 225, y: 20.8, z: 48, zone: "ridge", halfWidth: 8.6 },
      { x: 235, y: 15.2, z: 108, zone: "switchback", halfWidth: 8.2, camber: -0.07 },
      { x: 162, y: 11.4, z: 125, zone: "switchback", halfWidth: 8 },
      { x: 108, y: 7.5, z: 78, zone: "ridge", halfWidth: 8.2 },
      { x: 58, y: 4.4, z: 112, zone: "ridge", halfWidth: 8.4 },
      { x: 10, y: 2.2, z: 98, zone: "ridge", halfWidth: 8.2 }
    ];
    SLUSH_CAVERN_POINTS = [
      { x: 0, y: 2, z: 48, zone: "cavern", halfWidth: 8.8 },
      { x: 0, y: 2, z: -38, zone: "cavern", halfWidth: 9 },
      { x: -42, y: 3.2, z: -115, zone: "glacier", halfWidth: 10.4, camber: 0.03 },
      { x: -125, y: 4.5, z: -135, zone: "glacier", halfWidth: 10.6 },
      { x: -195, y: 3.8, z: -82, zone: "glacier", halfWidth: 10.2 },
      { x: -165, y: 2.6, z: -8, zone: "cavern", halfWidth: 9.4 },
      { x: -215, y: 2.4, z: 62, zone: "glacier", halfWidth: 10.6 },
      { x: -158, y: 3, z: 128, zone: "glacier", halfWidth: 10.5 },
      { x: -78, y: 2.5, z: 112, zone: "cavern", halfWidth: 9.6 },
      { x: -28, y: 2.1, z: 132, zone: "cavern", halfWidth: 9.2 },
      { x: 8, y: 2, z: 98, zone: "cavern", halfWidth: 8.8 }
    ];
    SUNSET_ORCHARD_POINTS = [
      { x: 0, y: 2, z: 52, zone: "orchard", halfWidth: 8.6 },
      { x: 0, y: 2, z: -42, zone: "orchard", halfWidth: 8.6 },
      { x: 38, y: 3.4, z: -125, zone: "orchard", halfWidth: 8.8, camber: 0.06 },
      { x: 118, y: 5.2, z: -162, zone: "orchard", halfWidth: 9, camber: 0.05 },
      { x: 192, y: 4, z: -112, zone: "orchard", halfWidth: 8.8, camber: 0.05 },
      { x: 268, y: 3, z: -132, zone: "orchard", halfWidth: 8.8, camber: 0.06 },
      { x: 315, y: 4.5, z: -55, zone: "dirt_lane", halfWidth: 9.2, surface: "dirt" },
      { x: 282, y: 5.6, z: 36, zone: "dirt_lane", halfWidth: 9.4, surface: "dirt", camber: 0.04 },
      { x: 205, y: 4.2, z: 78, zone: "dirt_lane", halfWidth: 9.2, surface: "dirt" },
      { x: 135, y: 2.8, z: 42, zone: "orchard", halfWidth: 8.8, camber: 0.05 },
      { x: 82, y: 2.2, z: 105, zone: "orchard", halfWidth: 8.8, camber: 0.05 },
      { x: 18, y: 2, z: 115, zone: "orchard", halfWidth: 8.6 }
    ];
    FIZZ_SKYWAY_POINTS = [
      { x: 0, y: 9, z: 55, zone: "skyway", halfWidth: 9.2 },
      { x: 0, y: 11.5, z: -45, zone: "skyway", halfWidth: 9.2 },
      { x: 0, y: 14, z: -155, zone: "skyway", halfWidth: 9.2 },
      // Wide banked elevated sweeper
      { x: 52, y: 15.2, z: -215, zone: "skyway", halfWidth: 9.8, camber: 0.09 },
      { x: 135, y: 15.6, z: -208, zone: "skyway", halfWidth: 9.8, camber: 0.1 },
      { x: 182, y: 14.2, z: -140, zone: "skyway", halfWidth: 9.5, camber: 0.08 },
      // Long elevated return straight with high-speed chicane kink
      { x: 175, y: 12.2, z: -45, zone: "skyway", halfWidth: 9.2 },
      { x: 142, y: 11.2, z: 25, zone: "skyway", halfWidth: 9.2 },
      { x: 165, y: 10.6, z: 108, zone: "skyway", halfWidth: 9.6, camber: 0.07 },
      // Sweeping south viaduct back to start
      { x: 96, y: 9.8, z: 160, zone: "skyway", halfWidth: 9.6, camber: 0.08 },
      { x: 22, y: 9.2, z: 138, zone: "skyway", halfWidth: 9.2, camber: 0.05 }
    ];
    CRYSTAL_QUARRY_POINTS = [
      { x: 0, y: 16.5, z: 48, zone: "quarry", halfWidth: 8.8 },
      { x: 0, y: 16, z: -36, zone: "quarry", halfWidth: 8.8 },
      // Downhill banked switchback #1 (right)
      { x: 58, y: 13, z: -102, zone: "quarry", halfWidth: 9.4, camber: 0.08 },
      { x: 122, y: 9.8, z: -74, zone: "quarry", halfWidth: 9.4, camber: 0.09 },
      // Downhill banked switchback #2 (left)
      { x: 76, y: 6.5, z: -8, zone: "quarry", halfWidth: 9.5, camber: -0.08 },
      { x: 148, y: 4, z: 54, zone: "quarry", halfWidth: 9.6, camber: 0.08 },
      // Deep sugar-crystal canyon floor hairpin
      { x: 215, y: 3.2, z: 105, zone: "quarry", halfWidth: 9.4, camber: 0.08 },
      { x: 162, y: 4.2, z: 162, zone: "quarry", halfWidth: 9.2, camber: 0.06 },
      // Sweeping climb back up the quarry wall
      { x: 85, y: 8.5, z: 138, zone: "quarry", halfWidth: 8.8 },
      { x: 26, y: 13.2, z: 118, zone: "quarry", halfWidth: 8.8 }
    ];
    RAINSPILL_RUN_POINTS = [
      { x: 0, y: 2.4, z: 48, zone: "drain", halfWidth: 9.2 },
      { x: 0, y: 2.2, z: -42, zone: "drain", halfWidth: 9.4 },
      // Wide aqueduct left-right-left basin
      { x: -58, y: 1.8, z: -115, zone: "drain", halfWidth: 9.8, camber: -0.04 },
      { x: -135, y: 1.6, z: -98, zone: "drain", halfWidth: 9.8 },
      { x: -178, y: 1.8, z: -26, zone: "drain", halfWidth: 9.6, camber: -0.05 },
      { x: -128, y: 2, z: 42, zone: "drain", halfWidth: 9.6 },
      { x: -182, y: 1.8, z: 112, zone: "drain", halfWidth: 9.8, camber: -0.04 },
      { x: -112, y: 2, z: 165, zone: "drain", halfWidth: 9.6 },
      { x: -38, y: 2.2, z: 138, zone: "drain", halfWidth: 9.4 },
      { x: 6, y: 2.4, z: 102, zone: "drain", halfWidth: 9.2 }
    ];
    STEAMWORKS_SPRINT_POINTS = [
      { x: 0, y: 2.6, z: 46, zone: "steamworks", halfWidth: 9 },
      { x: 0, y: 2.6, z: -40, zone: "steamworks", halfWidth: 9 },
      { x: 18, y: 3.4, z: -112, zone: "steamworks", halfWidth: 9.2, camber: 0.04 },
      { x: 96, y: 4.4, z: -128, zone: "steamworks", halfWidth: 9.2 },
      { x: 165, y: 4.4, z: -96, zone: "steamworks", halfWidth: 9.2, camber: 0.05 },
      { x: 176, y: 3.6, z: -18, zone: "steamworks", halfWidth: 9.2 },
      { x: 122, y: 3, z: 24, zone: "steamworks", halfWidth: 9 },
      { x: 145, y: 2.8, z: 92, zone: "steamworks", halfWidth: 9.2, camber: 0.04 },
      { x: 76, y: 2.6, z: 125, zone: "steamworks", halfWidth: 9.2 },
      { x: 14, y: 2.6, z: 106, zone: "steamworks", halfWidth: 9 }
    ];
    WINDMILL_CAUSEWAY_POINTS = [
      { x: 0, y: 3.2, z: 54, zone: "causeway", halfWidth: 9.6 },
      { x: 0, y: 3.4, z: -46, zone: "causeway", halfWidth: 9.8 },
      // Sweeping north-east sea-wall arc
      { x: 48, y: 4, z: -135, zone: "causeway", halfWidth: 10.6, camber: 0.08 },
      { x: 145, y: 4.5, z: -178, zone: "causeway", halfWidth: 10.8, camber: 0.09 },
      { x: 246, y: 4.2, z: -132, zone: "causeway", halfWidth: 10.6, camber: 0.08 },
      // Grand outer lighthouse/windmill peninsula sweeper
      { x: 292, y: 3.8, z: -34, zone: "causeway", halfWidth: 10.8, camber: 0.08 },
      { x: 245, y: 3.6, z: 62, zone: "causeway", halfWidth: 10.6, camber: 0.07 },
      // Fast coastal S-causeway return
      { x: 158, y: 3.4, z: 98, zone: "causeway", halfWidth: 10.2, camber: 0.06 },
      { x: 78, y: 3.2, z: 132, zone: "causeway", halfWidth: 10, camber: 0.06 },
      { x: 12, y: 3.2, z: 112, zone: "causeway", halfWidth: 9.6 }
    ];
    COURSE_CONTROL_POINTS = {
      soda_bay: SODA_BAY_POINTS,
      neon_pier: NEON_PIER_POINTS,
      lime_ridge: LIME_RIDGE_POINTS,
      slush_cavern: SLUSH_CAVERN_POINTS,
      sunset_orchard: SUNSET_ORCHARD_POINTS,
      fizz_skyway: FIZZ_SKYWAY_POINTS,
      crystal_quarry: CRYSTAL_QUARRY_POINTS,
      rainspill_run: RAINSPILL_RUN_POINTS,
      steamworks_sprint: STEAMWORKS_SPRINT_POINTS,
      windmill_causeway: WINDMILL_CAUSEWAY_POINTS
    };
    SODA_CHICANE_ENTRY = 0.778;
  }
});

// src/sim.ts
function getDriverProfile(id) {
  return DRIVER_PROFILES.find((d) => d.id === id) ?? DRIVER_PROFILES[0];
}
function buildRacerConfigs(playerDriverId) {
  const playerProfile = getDriverProfile(playerDriverId);
  const rivals = DRIVER_PROFILES.filter((d) => d.id !== playerProfile.id);
  const ordered = [playerProfile, ...rivals];
  return ordered.map((prof, idx) => ({
    id: idx,
    driverId: prof.id,
    species: prof.species,
    nameZh: prof.nameZh,
    nameEn: prof.nameEn,
    isPlayer: idx === 0,
    primaryColor: prof.primaryColor,
    secondaryColor: prof.secondaryColor,
    accentColor: prof.accentColor,
    animalColor: prof.animalColor,
    animalBelly: prof.animalBelly,
    helmetColor: prof.helmetColor,
    aiSkill: idx === 0 ? 1 : AI_SKILLS[(idx - 1) % AI_SKILLS.length],
    aiPreferredLane: idx === 0 ? 0 : AI_LANES[(idx - 1) % AI_LANES.length],
    stats: { ...prof.stats }
  }));
}
var TOTAL_LAPS, BASE_TOP_SPEED, BOOST_TOP_SPEED, DRIFT_BOOST_SPEED, SURFACE_PHYSICS, DRIVER_PROFILES, ALL_USABLE_ITEMS, ITEM_LABELS, AI_SKILLS, AI_LANES, MAX_SKIDS, RaceSimulation;
var init_sim = __esm({
  "src/sim.ts"() {
    init_challenge();
    init_drift();
    init_track();
    TOTAL_LAPS = 3;
    BASE_TOP_SPEED = 42;
    BOOST_TOP_SPEED = 60;
    DRIFT_BOOST_SPEED = 54.5;
    SURFACE_PHYSICS = {
      asphalt: { grip: 1, accel: 1, brake: 1, drag: 1, topSpeed: 1 },
      wet: { grip: 0.64, accel: 0.88, brake: 0.7, drag: 1.08, topSpeed: 0.94 },
      ice: { grip: 0.4, accel: 0.72, brake: 0.48, drag: 0.92, topSpeed: 0.96 },
      dirt: { grip: 0.74, accel: 0.82, brake: 0.78, drag: 1.24, topSpeed: 0.86 }
    };
    DRIVER_PROFILES = [
      {
        id: "otter",
        species: "otter",
        nameZh: "\u963F\u6C7D",
        nameEn: "A-Qi",
        traitIcon: "\u2696",
        traitZh: "\u56DE\u6B63\u5FEB",
        tradeoffZh: "\u5747\u8861",
        primaryColor: "#FF6B4A",
        secondaryColor: "#38D9C0",
        accentColor: "#FFD93D",
        animalColor: "#8B5A2B",
        animalBelly: "#F4DFC8",
        helmetColor: "#38D9C0",
        stats: {
          topSpeedMult: 1,
          accelMult: 1,
          startBoostMult: 1,
          wetIceGripMult: 1,
          driftChargeMult: 1,
          stabilityMult: 1,
          massMult: 1,
          cornerControlMult: 1,
          steerRecoveryMult: 1.12
        }
      },
      {
        id: "puffer",
        species: "puffer",
        nameZh: "\u8C46\u8C46",
        nameEn: "Dou-Dou",
        traitIcon: "\u26A1",
        traitZh: "\u8D77\u6B65\u52A0\u901F",
        tradeoffZh: "\u6975\u901F\u7565\u4F4E",
        primaryColor: "#FFD93D",
        secondaryColor: "#00B4D8",
        accentColor: "#FF6B4A",
        animalColor: "#FFBE0B",
        animalBelly: "#FFF3B0",
        helmetColor: "#00B4D8",
        stats: {
          topSpeedMult: 0.96,
          accelMult: 1.1,
          startBoostMult: 1.12,
          wetIceGripMult: 1,
          driftChargeMult: 1,
          stabilityMult: 1,
          massMult: 0.96,
          cornerControlMult: 1.02,
          steerRecoveryMult: 1
        }
      },
      {
        id: "seal",
        species: "seal",
        nameZh: "\u96EA\u7403",
        nameEn: "Xue-Qiu",
        traitIcon: "\u2744",
        traitZh: "\u51B0\u6FD5\u6293\u5730",
        tradeoffZh: "\u4E7E\u5730\u6975\u901F\u4F4E",
        primaryColor: "#2EC4B6",
        secondaryColor: "#FF6B4A",
        accentColor: "#E0FBF7",
        animalColor: "#7C9EB2",
        animalBelly: "#D5E5EE",
        helmetColor: "#FF9F43",
        stats: {
          topSpeedMult: 0.95,
          accelMult: 1,
          startBoostMult: 1,
          wetIceGripMult: 1.12,
          driftChargeMult: 1,
          stabilityMult: 1.06,
          massMult: 1.02,
          cornerControlMult: 1,
          steerRecoveryMult: 1
        }
      },
      {
        id: "crab",
        species: "crab",
        nameZh: "\u706B\u82B1",
        nameEn: "Huo-Hua",
        traitIcon: "\u{1F525}",
        traitZh: "\u98C4\u79FB\u5145\u80FD",
        tradeoffZh: "\u7A69\u5B9A\u5EA6\u4F4E",
        primaryColor: "#E63946",
        secondaryColor: "#FFD93D",
        accentColor: "#FFFDF7",
        animalColor: "#FF5A36",
        animalBelly: "#FFD1B3",
        helmetColor: "#FFD93D",
        stats: {
          topSpeedMult: 1.01,
          accelMult: 1.02,
          startBoostMult: 1,
          wetIceGripMult: 0.98,
          driftChargeMult: 1.12,
          stabilityMult: 0.92,
          massMult: 0.98,
          cornerControlMult: 1.03,
          steerRecoveryMult: 1
        }
      },
      {
        id: "pelican",
        species: "pelican",
        nameZh: "\u77F3\u4ED4",
        nameEn: "Shi-Zai",
        traitIcon: "\u{1F6E1}",
        traitZh: "\u6297\u649E\u91CD\u7532",
        tradeoffZh: "\u52A0\u901F\u8F03\u6162",
        primaryColor: "#52D1A0",
        secondaryColor: "#FF8C42",
        accentColor: "#FFFDF7",
        animalColor: "#FFF1D0",
        animalBelly: "#FFD275",
        helmetColor: "#52D1A0",
        stats: {
          topSpeedMult: 1.02,
          accelMult: 0.93,
          startBoostMult: 0.94,
          wetIceGripMult: 1,
          driftChargeMult: 0.98,
          stabilityMult: 1.06,
          massMult: 1.12,
          cornerControlMult: 0.98,
          steerRecoveryMult: 0.98
        }
      },
      {
        id: "seagull",
        species: "seagull",
        nameZh: "\u98A8\u9234",
        nameEn: "Feng-Ling",
        traitIcon: "\u{1F4A8}",
        traitZh: "\u9AD8\u6975\u901F",
        tradeoffZh: "\u6025\u5F4E\u63A7\u5F31",
        primaryColor: "#38B6FF",
        secondaryColor: "#FFFDF7",
        accentColor: "#FFD93D",
        animalColor: "#F7FAFC",
        animalBelly: "#D9E8F5",
        helmetColor: "#FF6B4A",
        stats: {
          topSpeedMult: 1.06,
          accelMult: 0.98,
          startBoostMult: 0.98,
          wetIceGripMult: 0.98,
          driftChargeMult: 1,
          stabilityMult: 0.97,
          massMult: 0.95,
          cornerControlMult: 0.92,
          steerRecoveryMult: 0.98
        }
      }
    ];
    ALL_USABLE_ITEMS = [
      "boost",
      "shield",
      "trap",
      "fizz_burst",
      "lemon_grip",
      "straw_draft",
      "ginger_pulse",
      "sticky_soda",
      "bubble_gate",
      "recarb_bottle",
      "foam_bumper"
    ];
    ITEM_LABELS = {
      none: { zh: "", en: "" },
      boost: { zh: "\u6C7D\u6C34\u5674\u5C04", en: "Soda Boost" },
      shield: { zh: "\u6CE1\u6CE1\u7F69", en: "Bubble Shield" },
      trap: { zh: "\u6C23\u6CE1\u9677\u9631", en: "Fizz Trap" },
      fizz_burst: { zh: "\u78B3\u9178\u9023\u5674", en: "Fizz Burst" },
      lemon_grip: { zh: "\u6AB8\u6AAC\u9632\u6ED1", en: "Lemon Grip" },
      straw_draft: { zh: "\u5438\u7BA1\u5C3E\u6D41", en: "Straw Draft" },
      ginger_pulse: { zh: "\u8591\u6C7D\u8108\u885D", en: "Ginger Pulse" },
      sticky_soda: { zh: "\u9ECF\u6C7D\u6C34", en: "Sticky Soda" },
      bubble_gate: { zh: "\u6C23\u6CE1\u6A19\u8A18", en: "Bubble Gate" },
      recarb_bottle: { zh: "\u88DC\u6C23\u74F6", en: "Recarb" },
      foam_bumper: { zh: "\u6C23\u6CE1\u5F48\u7F69", en: "Foam Bumper" }
    };
    AI_SKILLS = [0.985, 0.965, 0.945, 0.925, 0.905];
    AI_LANES = [-2.4, 2.2, -1.1, 1.3, 0];
    MAX_SKIDS = 240;
    RaceSimulation = class {
      constructor(track, sound, rendererMode, bestTimes, muted, autoAccel, driverId = "otter", callbacks = {}) {
        __publicField(this, "track");
        __publicField(this, "state");
        __publicField(this, "sound");
        __publicField(this, "callbacks");
        __publicField(this, "ghostRecord", null);
        __publicField(this, "challengeFrames", []);
        __publicField(this, "chicaneEntry", null);
        __publicField(this, "lastChicaneSplit", null);
        __publicField(this, "nextTrapId", 1);
        __publicField(this, "nextGateId", 1);
        __publicField(this, "nextPulseId", 1);
        __publicField(this, "nextSkidId", 1);
        __publicField(this, "driftEmitAccum", 0);
        __publicField(this, "boostEmitAccum", 0);
        __publicField(this, "skidEmitAccum", 0);
        __publicField(this, "surfaceEmitAccum", 0);
        __publicField(this, "completedLapsMap", /* @__PURE__ */ new Map());
        __publicField(this, "hasCrossedStartMap", /* @__PURE__ */ new Map());
        this.track = track;
        this.sound = sound;
        this.callbacks = callbacks;
        this.state = {
          screen: "title",
          challenge: null,
          courseId: track.id,
          driverId,
          rendererMode,
          time: 0,
          raceTime: 0,
          countdownTimer: 0,
          countdownStage: 3,
          totalLaps: TOTAL_LAPS,
          racers: [],
          itemBoxes: [],
          traps: [],
          speedGates: [],
          pulseRings: [],
          particles: [],
          skids: [],
          playerRank: 4,
          playerLap: 1,
          playerFinished: false,
          playerFinishTime: 0,
          isNewBest: false,
          bestTimes: { ...bestTimes },
          muted,
          autoAccel,
          cameraShake: 0,
          fovKick: 0,
          keyHintTimer: 5.5,
          hudToastText: "",
          hudToastTimer: 0
        };
        this.resetEntities();
      }
      setTrack(track) {
        this.state.challenge = null;
        this.track = track;
        this.state.courseId = track.id;
        this.resetEntities();
      }
      setDriver(driverId) {
        this.state.challenge = null;
        this.state.driverId = driverId;
        this.resetEntities();
      }
      resetEntities() {
        this.chicaneEntry = null;
        this.lastChicaneSplit = null;
        const len = this.track.length;
        this.completedLapsMap.clear();
        this.hasCrossedStartMap.clear();
        const configs = buildRacerConfigs(this.state.driverId);
        const gridSlots = [
          { sOffset: -18, lateral: 2.2 },
          // Player (0)
          { sOffset: -8, lateral: -2.2 },
          // Rival 1
          { sOffset: -11, lateral: 2.2 },
          // Rival 2
          { sOffset: -14.5, lateral: -2.2 },
          // Rival 3
          { sOffset: -21.5, lateral: -2.2 },
          // Rival 4
          { sOffset: -25, lateral: 2.2 }
          // Rival 5
        ];
        this.state.racers = configs.map((cfg, idx) => {
          const slot = gridSlots[idx];
          const s = wrapS(len, slot.sOffset);
          const sp = sampleTrack(this.track, s);
          const lat = Math.max(-sp.halfWidth + 1.8, Math.min(sp.halfWidth - 1.8, slot.lateral));
          const pos = trackToWorld(this.track, s, lat, 0);
          const yaw = Math.atan2(sp.tangent.x, sp.tangent.z);
          this.completedLapsMap.set(cfg.id, 0);
          this.hasCrossedStartMap.set(cfg.id, false);
          const initPitch = Math.asin(Math.max(-0.5, Math.min(0.5, sp.tangent.y)));
          return {
            id: cfg.id,
            config: cfg,
            s,
            totalDist: slot.sOffset,
            lateral: lat,
            headingOffset: 0,
            yawRate: 0,
            pos,
            yaw,
            pitch: initPitch,
            roll: 0,
            bodyPitch: 0,
            prevPos: { x: pos.x, y: pos.y, z: pos.z },
            prevS: s,
            prevLateral: lat,
            prevYaw: yaw,
            prevPitch: initPitch,
            prevRoll: 0,
            prevBodyPitch: 0,
            speed: 0,
            lateralVel: 0,
            throttle: 0,
            brakeAmount: 0,
            steerFiltered: 0,
            steerVisual: 0,
            wheelSteerAngle: 0,
            wheelSpin: 0,
            bouncePhase: idx * 1.1,
            earSway: 0,
            blinkTimer: 1.5 + idx * 0.7,
            isBlinking: false,
            surface: sampleSurfaceAt(this.track, s, lat),
            inSlipstreamLane: false,
            drifting: false,
            driftDir: 0,
            driftSlip: 0,
            driftCharge: 0,
            driftBoostTimer: 0,
            driftCueTier: 0,
            item: "none",
            itemCharges: 0,
            itemRouletteTimer: 0,
            itemPending: "none",
            itemCooldown: 0,
            boostTimer: 0,
            shieldTimer: 0,
            lemonGripTimer: 0,
            draftTimer: 0,
            pulseTelegraphTimer: 0,
            stickyTimer: 0,
            foamBumperTimer: 0,
            recarbStableTimer: 0,
            disruptImmunityTimer: 0,
            padBoostCooldown: 0,
            gateBoostCooldown: 0,
            spinoutTimer: 0,
            spinoutAngle: 0,
            hitFlashTimer: 0,
            checkpointIndex: 0,
            onDockCut: false,
            maxLapS: 0,
            lap: 1,
            rank: idx + 1,
            finished: false,
            finishTime: 0,
            aiTargetLane: cfg.aiPreferredLane,
            aiLaneTimer: 1.2 + idx * 0.35,
            aiItemDelay: 1.2,
            aiStuckTimer: 0
          };
        });
        this.state.itemBoxes = this.track.itemSpawns.map((sp, i) => ({
          id: i,
          s: sp.s,
          lateral: sp.lateral,
          pos: trackToWorld(this.track, sp.s, sp.lateral, 1.05),
          active: true,
          respawnTimer: 0
        }));
        this.state.traps = [];
        this.state.speedGates = [];
        this.state.pulseRings = [];
        this.state.particles = [];
        this.state.skids = [];
        this.state.raceTime = 0;
        this.state.countdownTimer = 3.2;
        this.state.countdownStage = 3;
        this.state.playerRank = 4;
        this.state.playerLap = 1;
        this.state.playerFinished = false;
        this.state.playerFinishTime = 0;
        this.state.isNewBest = false;
        this.state.cameraShake = 0;
        this.state.fovKick = 0;
        this.state.keyHintTimer = 5.5;
        this.state.hudToastText = "";
        this.state.hudToastTimer = 0;
        this.updateRankings();
      }
      startRace() {
        season.preview=false;
        this.state.challenge = null;
        this.ghostRecord = null;
        this.challengeFrames = [];
        this.resetEntities();
        this.state.time=0;this.sound.course=this.track.meta.index-1;this.mode=this.host?"live":season.mode;
        this.state.fixedEvents=["time","daily","live"].includes(this.mode);
        this.state.double=this.mode==="double"||!!this.double;
        this.state.points=0;
        if(!this.host)hooks.begin?.(this);
        this.state.screen = "countdown";
        this.sound.playCountdown(false);
      }
      startChallenge(id) {
        if (this.track.id !== "soda_bay" || !Object.prototype.hasOwnProperty.call(CHALLENGES, id)) return false;
        season.mode="corner";
        this.resetEntities();
        const spec = CHALLENGES[id], kart = this.state.racers[0];
        const s = spec.start * this.track.length;
        const sp = sampleTrack(this.track, s);
        kart.s = kart.prevS = s;
        kart.lateral = kart.prevLateral = spec.lane;
        kart.pos = trackToWorld(this.track, s, spec.lane);
        kart.prevPos = { ...kart.pos };
        kart.yaw = kart.prevYaw = Math.atan2(sp.tangent.x, sp.tangent.z);
        kart.pitch = kart.prevPitch = Math.asin(sp.tangent.y);
        kart.surface = sampleSurfaceAt(this.track, s, spec.lane);
        kart.totalDist = 0;
        kart.speed = 13;
        this.state.racers = [kart];
        this.state.itemBoxes = [];
        this.state.countdownTimer = 2.2;
        this.state.countdownStage = 2;
        this.state.keyHintTimer = 3.8;
        this.ghostRecord = this.callbacks.getGhost?.(id, this.state.driverId) ?? null;
        this.challengeFrames = [[0, 0, kart.pos.x, kart.pos.y, kart.pos.z, kart.yaw]];
        this.state.challenge = { id, progress: 0, best: this.ghostRecord?.time ?? null, delta: null, ghostPose: null, expired: false };
        this.state.time=0;this.state.screen = "countdown";
        this.sound.playCountdown(false);
        return true;
      }
      restartRace() {
        if (this.state.challenge) this.startChallenge(this.state.challenge.id);
        else this.startRace();
      }
      goHome() {
        season.home?.();
        this.state.challenge = null;
        this.challengeFrames = [];
        this.ghostRecord = null;
        this.resetEntities();
        this.state.screen = "title";
        this.sound.updateEngine(0, false, false);
      }
      togglePause() {
        if(season.mode==="live")return;
        if (this.state.screen === "playing" || this.state.screen === "countdown") {
          this.state.screen = "paused";
          this.sound.updateEngine(0, false, false);
        } else if (this.state.screen === "paused") {
          this.state.screen = this.state.countdownTimer > 0 ? "countdown" : "playing";
        }
      }
      showToast(text, dur = 1.6) {
        this.state.hudToastText = text;
        this.state.hudToastTimer = dur;
      }
      step(dt, input) {
        if(this.state.screen==="gameover"){
          this.state.particles.length=0;this.state.time+=dt;
          return;
        }
        if(this.state.screen==="paused"){this.sound.updateEngine(0,false,false);return}
        this.state.time += dt;
        this.state.particles.length = 0;
        if (this.state.hudToastTimer > 0) {
          this.state.hudToastTimer = Math.max(0, this.state.hudToastTimer - dt);
          if (this.state.hudToastTimer === 0) {
            this.state.hudToastText = "";
          }
        }
        for (const r of this.state.racers) {
          r.prevPos.x = r.pos.x;
          r.prevPos.y = r.pos.y;
          r.prevPos.z = r.pos.z;
          r.prevS = r.s;
          r.prevLateral = r.lateral;
          r.prevYaw = r.yaw;
          r.prevPitch = r.pitch;
          r.prevRoll = r.roll;
          r.prevBodyPitch = r.bodyPitch;
        }
        this.state.cameraShake = Math.max(0, this.state.cameraShake - dt * 2.8);
        this.state.fovKick = Math.max(0, this.state.fovKick - dt * 1.4);
        for (const r of this.state.racers) {
          r.blinkTimer -= dt;
          if (r.blinkTimer <= 0) {
            if (r.isBlinking) {
              r.isBlinking = false;
              r.blinkTimer = 2.4 + (r.id * 1.37 + this.state.time) % 2.6;
            } else {
              r.isBlinking = true;
              r.blinkTimer = 0.13;
            }
          }
        }
        if (this.state.screen === "title") {
          for (const r of this.state.racers) {
            r.bouncePhase += dt * 7.5;
            r.earSway = Math.sin(this.state.time * 3.5 + r.id) * 0.25;
            r.wheelSteerAngle = Math.sin(this.state.time * 1.2 + r.id) * 0.18;
          }
          this.sound.updateEngine(0, false, false);
          return;
        }

        if (this.state.screen === "countdown") {
          const prevStage = this.state.countdownStage;
          for(const r of this.state.racers)boostStart(this,r,this.host?!!this.commands[r.id]?.throttle:r.config.isPlayer?!!input.throttle:r.id===2&&this.state.countdownTimer<.47,dt);
          this.state.countdownTimer -= dt;
          const newStage = Math.max(0, Math.ceil(this.state.countdownTimer - 0.2));
          if (newStage !== prevStage) {
            this.state.countdownStage = newStage;
            this.sound.playCountdown(newStage === 0);
          }
          for (const r of this.state.racers) {
            r.bouncePhase += dt * 14;
            r.earSway = Math.sin(this.state.time * 8 + r.id) * 0.2;
          }
          this.sound.updateEngine(0.28, false, true, 1, "asphalt", dt);
          if (this.state.countdownTimer <= 0.2) {
            this.state.screen = "playing";
            this.state.countdownTimer = 0;
            this.state.countdownStage = 0;
          }
          return;
        }
        if (this.state.screen === "playing") {
          this.state.raceTime += dt;
          if (this.state.keyHintTimer > 0) {
            this.state.keyHintTimer = Math.max(0, this.state.keyHintTimer - dt);
          }
        }
        if (this.state.challenge) {
          for (const skid of this.state.skids) skid.alpha = Math.max(0, skid.alpha - dt * 0.045);
          if (this.state.skids.length && this.state.skids[0].alpha <= 0.02) this.state.skids.shift();
          if (this.state.screen === "playing") {
            const player2 = this.state.racers[0];
            this.stepPlayerRacer(player2, dt, input);
            if (this.state.screen === "playing") {
              this.sound.updateEngine(player2.speed / BASE_TOP_SPEED, player2.drifting, true, player2.throttle, player2.surface, dt);
            }
          }
          return;
        }
        for (const box of this.state.itemBoxes) {
          if (!box.active) {
            box.respawnTimer -= dt;
            if (box.respawnTimer <= 0) {
              box.active = true;
              box.respawnTimer = 0;
            }
          }
        }
        for (let i = this.state.traps.length - 1; i >= 0; i--) {
          this.state.traps[i].life -= dt;
          if (this.state.traps[i].life <= 0) {
            this.state.traps.splice(i, 1);
          }
        }
        for (let i = this.state.speedGates.length - 1; i >= 0; i--) {
          this.state.speedGates[i].life -= dt;
          if (this.state.speedGates[i].life <= 0) {
            this.state.speedGates.splice(i, 1);
          }
        }
        for (let i = this.state.pulseRings.length - 1; i >= 0; i--) {
          const ring = this.state.pulseRings[i];
          ring.life -= dt;
          const owner = this.state.racers[ring.ownerId];
          if (owner && ring.phase === "telegraph") {
            ring.pos.x = owner.pos.x;
            ring.pos.y = owner.pos.y + 0.25;
            ring.pos.z = owner.pos.z;
          }
          const prog = 1 - Math.max(0, ring.life / Math.max(0.01, ring.maxLife));
          ring.radius = ring.phase === "telegraph" ? 2.2 + prog * (ring.maxRadius - 2.2) : 2.5 + prog * ring.maxRadius;
          if (ring.life <= 0) {
            this.state.pulseRings.splice(i, 1);
          }
        }
        for (let i = this.state.skids.length - 1; i >= 0; i--) {
          this.state.skids[i].alpha -= dt * 0.045;
          if (this.state.skids[i].alpha <= 0.02) {
            this.state.skids.splice(i, 1);
          }
        }
        const player = this.state.racers[0];
        for (const racer of this.state.racers) {
          if(racer.out)continue;
          if(racer.finished)continue;
          if(this.host){this.stepPlayerRacer(racer,dt,this.commands[racer.id]||unpack(100));continue}
          if (racer.config.isPlayer && !racer.finished && this.state.screen === "playing") {
            this.stepPlayerRacer(racer, dt, input);
          } else {
            this.stepAiRacer(racer, dt, player.totalDist);
          }
        }
        this.resolveRacerCollisions();
        this.resolveTrackInteractions();
        for(const r of this.state.racers){
          if(r.item==="none"&&r.reserve&&r.itemRouletteTimer<=0){
            r.item=r.reserve;r.itemCharges=r.item==="fizz_burst"?2:1;r.reserve=null;r.itemCooldown=.3;
          }
        }
        this.updateRankings();
        if(!this.host)hooks.tickRace?.(this,dt,poseAtTime,timeAtProgress);
        this.sound.slip=player.slip;
        this.sound.updateEngine(
          player.speed / BASE_TOP_SPEED,
          player.drifting && player.speed > 14 || Math.abs(player.lateralVel) > 5.5,
          this.state.screen === "playing",
          player.throttle,
          player.surface,
          dt
        );
      }
      getEffectiveSurfacePhysics(r, surface) {
        const base = SURFACE_PHYSICS[surface];
        const stats = r.config.stats;
        let grip = base.grip;
        let accel = base.accel;
        let brake = base.brake;
        let drag = base.drag;
        let topSpeed = base.topSpeed;
        if (surface === "wet" || surface === "ice") {
          grip = Math.min(1, grip * stats.wetIceGripMult);
          brake = Math.min(1, brake * (0.5 + 0.5 * stats.wetIceGripMult));
        }
        if (r.lemonGripTimer > 0) {
          grip = Math.max(0.96, grip) * 1.24;
          brake = Math.max(0.95, brake) * 1.12;
          drag = Math.min(drag, 1.02);
          topSpeed = Math.max(topSpeed, 0.98);
        }
        return { grip, accel, brake, drag, topSpeed };
      }
      applyBoostStrips(r) {
        if (r.onDockCut) {
          r.inSlipstreamLane = false;
          return;
        }
        const strip = sampleBoostStripAt(this.track, r.s, r.lateral);
        r.inSlipstreamLane = strip === "slipstream_lane";
        if (strip === "boost_pad" && r.padBoostCooldown <= 0 && r.spinoutTimer <= 0) {
          r.padBoostCooldown = 0.75;
          r.boostTimer = Math.max(r.boostTimer, 0.62);
          r.speed = Math.max(r.speed + 7.5, DRIFT_BOOST_SPEED * 0.94);
          this.emitParticle("boost", { ...r.pos, y: r.pos.y + 0.6 }, "#00E5FF", 8);
          if (r.config.isPlayer) {
            this.state.fovKick = Math.max(this.state.fovKick, 0.6);
            this.sound.playPadBoost();
          }
        }
      }
      stepPlayerRacer(r, dt, input) {
        this.tickRacerTimers(r, dt);
        const sp = sampleRacingTrack(this.track, r.s, r.onDockCut);
        techniques(this,r,input,dt);
        const surface = r.onDockCut ? "asphalt" : sampleSurfaceAt(this.track, r.s, r.lateral);
        r.surface = surface;
        const surfPhys = this.getEffectiveSurfacePhysics(r, surface);
        const stats = r.config.stats;
        this.applyBoostStrips(r);
        if (input.useItem && !r.itemHeld && r.item !== "none" && r.itemRouletteTimer <= 0 && r.itemCooldown <= 0) {
          this.activateItem(r);
        }
        const rawSteer = Math.max(-1, Math.min(1, input.steerAxis));
        r.itemHeld=!!input.useItem;
        const curSteer = r.steerFiltered;
        const damp = (cur, target, rate) => cur + (target - cur) * (1 - Math.exp(-rate * dt));
        if (input.thumbSteering) {
          const target = Math.abs(rawSteer) < 0.01 ? 0 : rawSteer;
          const reversing = target * curSteer < 0;
          const rate = target === 0 ? 24 * settings.recovery * stats.steerRecoveryMult : reversing ? 34 : 27;
          const next = damp(curSteer, target, rate);
          r.steerFiltered = Math.abs(next - target) < 8e-3 ? target : next;
        } else if (Math.abs(rawSteer) < 0.01) {
          const absCur = Math.abs(curSteer);

          const centerRate = 9.4 * settings.recovery * stats.steerRecoveryMult;
          const step = centerRate * dt;
          if (absCur <= step) {
            r.steerFiltered = 0;
          } else {
            r.steerFiltered -= Math.sign(curSteer) * step;
          }
        } else {
          const diff = rawSteer - curSteer;
          const reversing = curSteer !== 0 && Math.sign(rawSteer) !== Math.sign(curSteer);
          const counterSteering = Math.abs(r.lateralVel) > 0.6 && Math.sign(r.lateralVel) !== Math.sign(rawSteer);
          let rate;
          if (reversing) {
            rate = 12 * (0.5 + 0.5 * stats.steerRecoveryMult);
          } else if (Math.abs(rawSteer) > Math.abs(curSteer)) {
            const progress = Math.min(1, Math.abs(curSteer));
            rate=counterSteering?10:7.8+progress*2;
          } else {
            rate = 6.2;
          }
          const step = rate * dt;
          if (Math.abs(diff) <= step) {
            r.steerFiltered = rawSteer;
          } else {
            r.steerFiltered += Math.sign(diff) * step;
          }
        }
        const absSteer = Math.abs(r.steerFiltered);
        const shapedSteer = Math.sign(r.steerFiltered) * (0.72 * absSteer + 0.28 * absSteer * absSteer);
        const wantsThrottle = (r.config.isPlayer && this.state.autoAccel || input.throttle)&&!input.brake;
        r.throttle = damp(r.throttle, wantsThrottle ? 1 : 0, 10);
        r.brakeAmount = damp(r.brakeAmount, input.brake ? 1 : 0, 7.5);
        if(r.air && input.drift && !r.wasDrift)r.trick=true;
        r.wasDrift=input.drift;
        r.chainWindow=Math.max(0,(r.chainWindow||0)-dt);
        if (r.spinoutTimer > 0) {
          r.drifting = false;
          r.driftSlip = 0;
          r.driftCharge = 0;
          r.driftDir = 0;
          r.speed = Math.max(6, r.speed - 26 * dt);
          r.lateralVel *= Math.exp(-4 * dt);
          r.spinoutAngle += dt * 11;
          this.integrateKartMotion(r, dt);
          return;
        }
        r.spinoutAngle = 0;
        const isBoost = r.boostTimer > 0;
        const isDriftBoost = r.driftBoostTimer > 0;
        const isDraft = r.draftTimer > 0;
        const dryTopMult = surface === "asphalt" ? stats.topSpeedMult : 0.5 + 0.5 * stats.topSpeedMult;
        let topSpeed = BASE_TOP_SPEED * surfPhys.topSpeed * dryTopMult;
        if (r.inSlipstreamLane) topSpeed *= 1.1;
        if(r.config.isPlayer)topSpeed*=[1,.965,1.025][settings.tyre];
        if (isDraft) topSpeed = Math.max(topSpeed, BASE_TOP_SPEED * 1.17);
        if (r.stickyTimer > 0 && !isBoost) topSpeed *= 0.76;
        if (isBoost) topSpeed = BOOST_TOP_SPEED;
        else if (isDriftBoost) topSpeed = DRIFT_BOOST_SPEED;
        else if (r.drifting) topSpeed *= 0.95;
        const speedRatio = Math.max(0, Math.min(1.2, r.speed / Math.max(1, topSpeed)));
        const powerCurve = Math.max(0, 1 - Math.pow(speedRatio, 1.55));
        const launchBonus = r.speed < 18 ? stats.startBoostMult : 1;
        const slipAccelMult = (r.inSlipstreamLane ? 1.14 : 1) * (isDraft ? 1.24 : 1) * (r.stickyTimer > 0 ? 0.78 : 1);
        const baseAccel = isBoost ? 46 : isDriftBoost ? 38 : 29 * stats.accelMult * launchBonus * slipAccelMult;
        const accelForce = r.throttle * baseAccel * powerCurve * (isBoost ? 1 : surfPhys.accel);
        const rollDrag = (1.6 + (r.drifting ? 1.4 : 0)) * surfPhys.drag;
        const aeroDrag = 42e-4 * r.speed * r.speed;
        const gradeForce = -sp.tangent.y * 17;
        const brakeForce = r.brakeAmount * 38 * surfPhys.brake;
        let netAccel = accelForce + gradeForce - rollDrag - aeroDrag;
        if (r.speed > 0.2) {
          netAccel -= brakeForce;
        } else if (r.brakeAmount > 0.1 && !wantsThrottle) {
          netAccel = -6 * r.brakeAmount;
        }
        if (r.speed > topSpeed && !isBoost && !isDriftBoost) {
          netAccel -= (r.speed - topSpeed) * 2.2 * surfPhys.drag;
        }
        if(r.air)netAccel=-aeroDrag*.42; r.acceleration=netAccel;
        r.speed = Math.max(-6, Math.min(BOOST_TOP_SPEED + 2, r.speed + netAccel * dt));
        if (Math.abs(r.speed) < 0.08 && r.throttle < 0.05 && r.brakeAmount < 0.05) {
          r.speed = 0;
        }
        if (input.drift && r.speed>14 && !r.air) {
          if (!r.drifting) {
            if (absSteer > 0.16) {
              r.drifting = true;
              r.driftDir = r.steerFiltered > 0 ? 1 : -1;
              r.driftCharge = 0;
              r.driftCueTier = 0;
            }
          } else {
            r.driftSlip = Math.min(1, r.driftSlip + dt * 3.8);
            const activeTurn = Math.abs(sp.curvature)>.003 && sp.curvature*r.driftDir>0 && r.slip>.055 && !r.contact;
            const steeringIntoOrModulating = r.steerFiltered * r.driftDir > -0.65 && (absSteer > 0.1 || Math.abs(sp.curvature) > 6e-3);
            if (activeTurn && steeringIntoOrModulating) {
              const slipBonus = r.slip>.13 && r.slip<.4 ? .26 : .05;
              const chargeRate=(.48+slipBonus)*stats.driftChargeMult;
              r.driftCharge = Math.min(1, r.driftCharge + dt * chargeRate);
              const tier = driftTier(r.driftCharge);
              if (tier > r.driftCueTier) {
                r.driftCueTier = tier;
                if(r.config.isPlayer){this.sound.playDriftCharge(tier);buzz(tier*9)}
                this.emitParticle("drift_bubble", { ...r.pos, y: r.pos.y + 0.8 }, DRIFT_COLORS[tier], tier * 4);
              }
              this.driftEmitAccum += dt;
              if (this.driftEmitAccum > 0.065) {
                this.driftEmitAccum = 0;
                this.emitParticle(
                  "drift_bubble",
                  {
                    x: r.pos.x - sp.tangent.x * 1.4,
                    y: r.pos.y + 0.5,
                    z: r.pos.z - sp.tangent.z * 1.4
                  },
                  DRIFT_COLORS[driftTier(r.driftCharge)],
                  2
                );
              }
            } else {
              r.driftCharge = Math.max(0, r.driftCharge - dt * 0.35);
            }
          }
        } else if (r.drifting) {
          const tier = driftTier(r.driftCharge);
          const release = DRIFT_RELEASE[tier];
          if (tier !== 0 && release && !input.drift && !input.brake) {
            r.driftBoostTimer = Math.max(r.driftBoostTimer, release.duration);
            r.speed = Math.min(BOOST_TOP_SPEED, r.speed + release.impulse);
            const exit=Math.abs(r.lateralVel)<3.7 && Math.abs(r.headingOffset)<.32 && !r.contact;
            r.chain=r.chainWindow&&r.lastDir!==r.driftDir?Math.min(5,(r.chain||1)+1):1;
            r.lastDir=r.driftDir;r.chainWindow=1.4;
            r.driftBoostTimer+=(exit?.2:0)+.08*(r.chain-1);
            r.pops=(r.pops||0)+1;r.topTier=Math.max(tier,r.topTier||0);
            earn(this,r,8*tier+(exit?6:0));
            if(r.config.isPlayer){
              this.state.fovKick=Math.max(this.state.fovKick,release.fov);
              this.sound.playDriftBoost(tier);buzz(18);
              this.showToast((exit?"完美出彎 ":"")+release.text+(r.chain>1?" ×"+r.chain:""),1);
              this.state.points=(this.state.points||0)+tier*100*r.chain+(exit?80:0);
            }

            this.emitParticle("boost", { ...r.pos, y: r.pos.y + 0.7 }, DRIFT_COLORS[tier], 6 + 5 * tier);
          }
          r.drifting = false;
          r.driftDir = 0;
          r.driftCharge = 0;
        }
        if (!r.drifting && r.driftSlip > 0) {
          r.driftSlip = Math.max(0, r.driftSlip - dt * 3.4);
        }
        const absSpeed = Math.abs(r.speed);
        const lowSpeedEngage = Math.min(1, absSpeed / 5.5);
        const highSpeedT = Math.max(0, Math.min(1, (absSpeed - 18) / 30));
        const highSpeedSmooth = highSpeedT * highSpeedT * (3 - 2 * highSpeedT);
        const yawSpeedScale = 1 - highSpeedSmooth * 0.42;

        const tightCornerFactor = Math.min(1, Math.abs(sp.curvature) * 55 + absSteer * 0.35);
        const cornerAuth = 1 + (stats.cornerControlMult - 1) * tightCornerFactor;
        const effectiveSteer = shapedSteer * yawSpeedScale * cornerAuth;
        r.wheelSteerAngle = damp(r.wheelSteerAngle, effectiveSteer * 0.46, 24);
        let desiredHeading = effectiveSteer * 0.24 * lowSpeedEngage;
        if (r.drifting) {
          desiredHeading = (r.driftDir * 0.27 + shapedSteer * 0.26) * (0.45 + 0.55 * r.driftSlip);
        }
        const steerGripAuthority = 0.52 + 0.48 * surfPhys.grip;
        const headingFollowRate = r.drifting ? 7.5 : 15 * steerGripAuthority;
        const prevHeading = r.headingOffset;
        r.headingOffset = damp(r.headingOffset, desiredHeading, headingFollowRate);
        r.yawRate = (r.headingOffset - prevHeading) / Math.max(1e-3, dt);
        tyres(r,sp,surfPhys.grip,shapedSteer,cornerAuth,dt,this.track);

        r.lateralVel = Math.max(-18, Math.min(18, r.lateralVel));
        const targetRoll = Math.max(-0.22, Math.min(0.22, -r.lateralVel * 0.032 - shapedSteer * 0.055));
        const targetBodyPitch = Math.max(-0.14, Math.min(0.14, r.brakeAmount * 0.11 - accelForce / 42 * 0.08));
        r.roll = damp(r.roll, targetRoll, 11);
        r.bodyPitch = damp(r.bodyPitch, targetBodyPitch, 10);
        r.steerVisual = damp(r.steerVisual, r.steerFiltered, 20);
        this.emitSurfaceEffects(r, sp, dt);
        if (isBoost || isDriftBoost || isDraft || r.inSlipstreamLane) {
          this.boostEmitAccum += dt;
          if (this.boostEmitAccum > 0.05) {
            this.boostEmitAccum = 0;
            const pCol = (r.config.isPlayer&&[null,"#ff78bd","#8effbb"][settings.trail]) || (isBoost ? "#FFF6E0" : isDraft ? "#67E8F9" : "#FFD93D");
            this.emitParticle(
              "boost",
              {
                x: r.pos.x - sp.tangent.x * 1.6,
                y: r.pos.y + 0.65,
                z: r.pos.z - sp.tangent.z * 1.6
              },
              pCol,
              isBoost ? 3 : 1
            );
          }
        }
        this.integrateKartMotion(r, dt);
      }
      emitSurfaceEffects(r, sp, dt) {
        const absLat = Math.abs(r.lateralVel);
        const shouldSkid = r.speed > 10 && (r.drifting || r.brakeAmount > 0.55 || absLat > 4.2 || r.surface === "ice" && absLat > 2.2);
        if (shouldSkid) {
          this.skidEmitAccum += dt;
          if (this.skidEmitAccum >= 0.045) {
            this.skidEmitAccum = 0;
            const skidColor = r.surface === "wet" ? "#7DF9FF" : r.surface === "ice" ? "#E0FAFF" : r.surface === "dirt" ? "#7A4E2D" : "#1A2438";
            for (const wheelSide of [-0.95, 0.95]) {
              const wx = r.pos.x + sp.right.x * wheelSide - sp.tangent.x * 0.85;
              const wz = r.pos.z + sp.right.z * wheelSide - sp.tangent.z * 0.85;
              this.state.skids.push({
                id: this.nextSkidId++,
                x: wx,
                y: r.pos.y + 0.06,
                z: wz,
                yaw: r.yaw,
                color: skidColor,
                alpha: r.drifting ? 0.68 : 0.45,
                width: 0.34,
                length: Math.max(0.9, r.speed * 0.055)
              });
            }
            if (this.state.skids.length > MAX_SKIDS) {
              this.state.skids.splice(0, this.state.skids.length - MAX_SKIDS);
            }
          }
        }
        if (r.surface !== "asphalt" && r.speed > 12) {
          this.surfaceEmitAccum += dt;
          if (this.surfaceEmitAccum > 0.075) {
            this.surfaceEmitAccum = 0;
            const kind = r.surface === "wet" ? "spray" : r.surface === "ice" ? "frost" : "dust";
            const color = r.surface === "wet" ? "#A8F5FF" : r.surface === "ice" ? "#E8FCFF" : "#D9A066";
            this.emitParticle(
              kind,
              {
                x: r.pos.x - sp.tangent.x * 1.3,
                y: r.pos.y + 0.35,
                z: r.pos.z - sp.tangent.z * 1.3
              },
              color,
              2
            );
          }
        }
      }
      stepAiRacer(r, dt, playerTotalDist) {
        const sp=sampleTrack(this.track,r.s);
        const lookNear=sampleTrack(this.track,r.s+9),lookFar=sampleTrack(this.track,r.s+26);

        r.aiLaneTimer -= dt;
        if (r.aiLaneTimer <= 0) {
          r.aiLaneTimer = 0.42 + Math.random() * 0.48;
          let desired = r.config.aiPreferredLane + (Math.random() - 0.5) * 1.4;
          const curveMag = Math.abs(lookNear.curvature) > Math.abs(lookFar.curvature) ? lookNear.curvature : lookFar.curvature;
          if (Math.abs(curveMag) > 9e-3) {
            desired = (curveMag > 0 ? 1 : -1) * Math.max(1.5, sp.halfWidth - 2.6);
          }
          for (const strip of this.track.boostStrips) {
            const ds = this.forwardDeltaS(r.s, strip.sStart);
            if (ds > 2 && ds < 26) {
              const midLat = (strip.latMin + strip.latMax) * 0.5 * sp.halfWidth;
              if (Math.random() < 0.65) {
                desired = midLat;
              }
              break;
            }
          }
          const upcomingSurf = sampleSurfaceAt(this.track, r.s + 20, desired);
          if (upcomingSurf === "ice" || upcomingSurf === "wet" || upcomingSurf === "dirt") {
            const altLane = -Math.sign(desired || 1) * (sp.halfWidth - 2.8);
            if (sampleSurfaceAt(this.track, r.s + 20, altLane) === "asphalt") {
              desired = altLane;
            }
          }
          for (const vent of this.track.steamVents) {
            const ds = this.forwardDeltaS(r.s, vent.s);
            if (ds > 2 && ds < 34) {
              const phaseSoon = getSteamVentPhase(vent, this.state.time + 0.45);
              if (phaseSoon !== "idle" && Math.abs(vent.lateral - desired) < vent.radius + 1.8) {
                desired = vent.lateral > 0 ? -sp.halfWidth * 0.5 : sp.halfWidth * 0.5;
              }
            }
          }
          for (const trap of this.state.traps) {
            const ds = this.forwardDeltaS(r.s, trap.s);
            if (ds > 2 && ds < 28 && Math.abs(trap.lateral - desired) < 2.6) {
              desired = trap.lateral > 0 ? -3.2 : 3.2;
            }
          }
          for (const other of this.state.racers) {
            if (other.id === r.id) continue;
            const ds = this.forwardDeltaS(r.s, other.s);
            if (ds > 2 && ds < 15 && Math.abs(other.lateral - r.lateral) < 2.2) {
              desired = other.lateral > 0 ? Math.max(-sp.halfWidth + 2.2, other.lateral - 3.2) : Math.min(sp.halfWidth - 2.2, other.lateral + 3.2);
            }
          }
          r.aiTargetLane = Math.max(-sp.halfWidth + 2, Math.min(sp.halfWidth - 2, desired));
        }
        if (r.item !== "none" && r.itemRouletteTimer <= 0 && r.itemCooldown <= 0) {
          r.aiItemDelay -= dt;
          if (r.aiItemDelay <= 0) {
            if (this.aiHasItemOpening(r)) {
              this.activateItem(r);
              r.aiItemDelay = 1.15 + Math.random() * 1;
            } else {
              r.aiItemDelay = 0.14 + Math.random() * 0.12;
            }
          }
        }
        this.stepPlayerRacer(r,dt,laneAI(this,r,pilot(this,r,lookNear,lookFar,playerTotalDist)));
      }

      aiHasItemOpening(r) {
        if (r.item === "boost" || r.item === "fizz_burst") {
          if (r.boostTimer > 0.12 || r.speed < 19 || r.surface !== "asphalt") return false;
          const distance = Math.max(48, r.speed * 1.65);
          return [0, 12, 24, 36, distance].every((d) => {
            const ahead = sampleTrack(this.track, r.s + d);
            return Math.abs(ahead.curvature) < 75e-4 && sampleSurfaceAt(this.track, ahead.s, r.lateral) === "asphalt";
          });
        }
        if (r.item !== "sticky_soda" && r.item !== "ginger_pulse") return true;
        const sample = sampleTrack(this.track, r.s);
        const narrow = sample.halfWidth <= 7.9 || sample.zone === "chicane";
        return this.state.racers.some((other) => {
          if (other === r || other.finished || Math.abs(other.pos.y - r.pos.y) > 3) return false;
          const dx = other.pos.x - r.pos.x, dz = other.pos.z - r.pos.z;
          if (r.item === "sticky_soda") {
            const behind = this.forwardDeltaS(other.s, r.s);
            return narrow && behind >= 4.6 && behind <= 14 && Math.abs(other.lateral - r.lateral) < 2.05 && Math.hypot(dx, dz) < 15.5 && other.speed >= r.speed * 0.78;
          }
          const gap = this.forwardDeltaS(r.s, other.s);
          const signed = gap > this.track.length / 2 ? gap - this.track.length : gap;
          const lat = Math.abs(other.lateral - r.lateral);
          const futureGap = signed + (other.speed - r.speed) * 0.55;
          return Math.abs(signed) < 5.8 && Math.abs(futureGap) < 6.6 && lat > 1.35 && lat < 8.1 && Math.hypot(dx, dz) < 10.3;
        });
      }
      tickRacerTimers(r, dt) {
        if (r.boostTimer > 0) r.boostTimer = Math.max(0, r.boostTimer - dt);
        if (r.driftBoostTimer > 0) r.driftBoostTimer = Math.max(0, r.driftBoostTimer - dt);
        if (r.shieldTimer > 0) r.shieldTimer = Math.max(0, r.shieldTimer - dt);
        if (r.lemonGripTimer > 0) r.lemonGripTimer = Math.max(0, r.lemonGripTimer - dt);
        if (r.draftTimer > 0) r.draftTimer = Math.max(0, r.draftTimer - dt);
        if (r.stickyTimer > 0) r.stickyTimer = Math.max(0, r.stickyTimer - dt);
        if (r.foamBumperTimer > 0) r.foamBumperTimer = Math.max(0, r.foamBumperTimer - dt);
        if (r.recarbStableTimer > 0) r.recarbStableTimer = Math.max(0, r.recarbStableTimer - dt);
        if (r.disruptImmunityTimer > 0) r.disruptImmunityTimer = Math.max(0, r.disruptImmunityTimer - dt);
        if (r.padBoostCooldown > 0) r.padBoostCooldown = Math.max(0, r.padBoostCooldown - dt);
        if (r.gateBoostCooldown > 0) r.gateBoostCooldown = Math.max(0, r.gateBoostCooldown - dt);
        if (r.spinoutTimer > 0) r.spinoutTimer = Math.max(0, r.spinoutTimer - dt);
        if (r.itemCooldown > 0) r.itemCooldown = Math.max(0, r.itemCooldown - dt);
        if (r.hitFlashTimer > 0) r.hitFlashTimer = Math.max(0, r.hitFlashTimer - dt);
        if (r.pulseTelegraphTimer > 0) {
          r.pulseTelegraphTimer -= dt;
          if (r.pulseTelegraphTimer <= 0) {
            r.pulseTelegraphTimer = 0;
            this.detonateGingerPulse(r);
          }
        }
        if (r.itemRouletteTimer > 0) {
          r.itemRouletteTimer -= dt;
          if (r.itemRouletteTimer <= 0) {
            r.itemRouletteTimer = 0;
            r.item = r.itemPending;
            r.itemCharges = r.itemPending === "fizz_burst" ? 2 : r.itemPending === "none" ? 0 : 1;
            r.itemPending = "none";
          }
        }
      }
      detonateGingerPulse(owner) {
        const pulseRadius = 10.5;
        this.state.pulseRings.push({
          id: this.nextPulseId++,
          ownerId: owner.id,
          pos: { x: owner.pos.x, y: owner.pos.y + 0.35, z: owner.pos.z },
          radius: 2.5,
          maxRadius: pulseRadius,
          life: 0.35,
          maxLife: 0.35,
          phase: "burst"
        });
        this.emitParticle("pulse", { ...owner.pos, y: owner.pos.y + 0.8 }, "#FFB703", 14);
        if (owner.config.isPlayer) {
          this.state.cameraShake = Math.max(this.state.cameraShake, 0.3);
          this.sound.playGingerPulse();
        }
        for (const target of this.state.racers) {
          if (target.id === owner.id || target.finished || target.out) continue;
          const dx = target.pos.x - owner.pos.x;
          const dz = target.pos.z - owner.pos.z;
          const distSq = dx * dx + dz * dz;
          if (distSq <= pulseRadius * pulseRadius) {
            if (target.shieldTimer > 0) {
              target.shieldTimer = 0;
              this.emitParticle("shield_pop", { ...target.pos, y: target.pos.y + 1 }, "#38D9C0", 10);
              if (target.config.isPlayer) this.sound.playShieldPop();
            } else if (target.foamBumperTimer > 0) {
              target.foamBumperTimer = 0;
              this.emitParticle("shield_pop", { ...target.pos, y: target.pos.y + 1 }, "#FF70A6", 10);
              if (target.config.isPlayer) this.sound.playShieldPop();
            } else if (target.disruptImmunityTimer <= 0) {
              const latPush = target.lateral >= owner.lateral ? 1 : -1;
              target.lateralVel += latPush * (7.2 / target.config.stats.massMult);
              target.speed *= 0.72;
              target.hitFlashTimer = 0.55;
              target.disruptImmunityTimer = 2.6;
              this.emitParticle("pulse", { ...target.pos, y: target.pos.y + 0.8 }, "#FB8500", 8);
              if (target.config.isPlayer) {
                this.state.cameraShake = Math.max(this.state.cameraShake, 0.42);
                this.sound.playBonk();
                this.showToast("\u8591\u6C7D\u9707\u6CE2! PULSE HIT!", 1.2);
              }
            }
          }
        }
      }
      integrateKartMotion(r, dt) {
        const len = this.track.length;
        const spBefore = sampleRacingTrack(this.track, r.s, r.onDockCut);
        const dock = this.track.nextLink(r.s);
        const prevS = r.s;
        const offset = r.lateral - (r.onDockCut && dock ? dock.lane : 0);
        const radiusScale = Math.max(0.75, Math.min(1.25, 1 - spBefore.curvature * offset));
        let ds = r.speed * Math.cos(r.headingOffset * 0.72) * dt / radiusScale;
        r.lateral += r.lateralVel * dt;
        if (dock) {
          const factor = (dock.sEnd - dock.sStart) / dock.length;
          if (r.onDockCut) {
            const projected = prevS + ds * factor;
            if (projected < dock.sStart || projected >= dock.sEnd) {
              const edge = ds >= 0 ? dock.sEnd : dock.sStart;
              const remainder = ds - (edge - prevS) / factor;
              ds = edge - prevS + remainder;
              r.onDockCut = false;
            } else {
              ds *= factor;
            }
          } else if ((!this.state.challenge || this.state.challenge.id === "boardwalk") && r.intent===Math.sign(dock.lane) && this.state.raceTime-r.steerTime<.85 && !r.contact && ds > 0 && prevS < dock.sStart && prevS + ds >= dock.sStart && !r.finished && Math.abs(r.lateral - dock.lane) < dock.halfWidth - 0.98) {
            const first = dock.sStart - prevS;
            ds = first + (ds - first) * factor;
            r.onDockCut = true;r.linkId=dock.sStart;
            r.cuts=(r.cuts||0)+1;
            // Shorter detours use a clean exit bonus to keep the risk worthwhile.
            r.driftBoostTimer=Math.max(r.driftBoostTimer,clamp(1.05-(dock.sEnd-dock.sStart-dock.length)/20,0,.95));
            if(r.config.isPlayer)this.showToast("捷徑 SHORTCUT", 1.02);
          }
        }
        r.s = wrapS(len, prevS + ds);
        const sp = sampleRacingTrack(this.track, r.s, r.onDockCut);
        const roadCenter = r.onDockCut && dock ? dock.lane : 0;
        const maxLat = roadCenter + sp.halfWidth - 1.05;
        const minLat = roadCenter - sp.halfWidth + 1.05;
        wall(this,r,minLat,maxLat,dt);

        const worldPos = racingWorld(this.track, r.s, r.lateral, 0, r.onDockCut);
        r.pos.x = worldPos.x;
        r.pos.y = worldPos.y;
        r.pos.z = worldPos.z;
        suspension(this,r,sp,dt,prevS);
        if(!this.state.challenge)this.track.hazards.tick(r,prevS,this.state);
        const baseYaw = Math.atan2(sp.tangent.x, sp.tangent.z);
        r.yaw = baseYaw - r.headingOffset + r.spinoutAngle;
        r.pitch = Math.asin(Math.max(-0.45, Math.min(0.45, sp.tangent.y)));
        r.wheelSpin += r.speed / 0.42 * dt;
        r.bouncePhase += dt * (7 + Math.abs(r.speed) * 0.42);
        const targetSway = Math.sin(this.state.time * 9 + r.id) * 0.14 - r.steerVisual * 0.38;
        r.earSway += (targetSway - r.earSway) * Math.min(1, dt * 10);
        if (this.state.challenge) {
          this.advanceChallenge(r, ds, dt);
          return;
        }
        const cpCount = this.track.checkpointCount;
        const hasStarted = this.hasCrossedStartMap.get(r.id) ?? false;
        const completedLaps = this.completedLapsMap.get(r.id) ?? 0;
        const crossedStartForward = ds > 0 && prevS > len * 0.8 && r.s < len * 0.2;
        if (!hasStarted) {
          r.totalDist += ds;
          if (crossedStartForward) {
            this.hasCrossedStartMap.set(r.id, true);
            r.checkpointIndex = 0;
            r.maxLapS = r.s;
            r.totalDist = r.s;
          }
        } else {
          const currentSector = Math.min(cpCount - 1, Math.floor(r.s / len * cpCount));
          if (r.config.isPlayer && this.track.id === "soda_bay" && ds > 0 && prevS < len * SODA_CHICANE_ENTRY && r.s >= len * SODA_CHICANE_ENTRY && this.chicaneEntry === null) this.chicaneEntry = this.state.raceTime;
          if (ds > 0 && currentSector === r.checkpointIndex + 1) {
            r.checkpointIndex = currentSector;
          }
          if (crossedStartForward) {
            if (r.checkpointIndex >= cpCount - 1) {
              const nextCompleted = completedLaps + 1;
              if(r.config.isPlayer&&!this.host)hooks.finishLap?.(this,nextCompleted);
              this.completedLapsMap.set(r.id, nextCompleted);
              r.checkpointIndex = 0;
              r.maxLapS = r.s;
              if (r.config.isPlayer && this.chicaneEntry !== null) {
                const split = this.state.raceTime - this.chicaneEntry;
                if (this.lastChicaneSplit !== null) {
                  const change = split - this.lastChicaneSplit;
                  this.showToast(`S \u5F4E ${change < 0 ? "\u2212" : "+"}${Math.abs(change).toFixed(2)}s`, 2.45);
                }
                this.lastChicaneSplit = split;
                this.chicaneEntry = null;
              }
              if (!r.finished) {
                if (nextCompleted >= TOTAL_LAPS) {
                  r.finished = true;
                  r.finishTime = this.state.raceTime-dt*clamp(r.s/Math.max(.001,ds),0,1);
                  r.lap = TOTAL_LAPS;
                  if (r.config.isPlayer&&!this.host) {
                    this.state.playerFinished = true;
                    this.state.playerFinishTime = r.finishTime;
                    this.updateRankings();
                    this.state.screen = "gameover";
                    this.sound.playFinish(r.rank);
                    if(season.mode==="race"){const prevBest = this.state.bestTimes[this.track.id];
                    if (prevBest === void 0 || r.finishTime < prevBest) {
                      this.state.bestTimes[this.track.id] = r.finishTime;
                      this.state.isNewBest = true;
                      this.callbacks.onBestTime?.(this.track.id, r.finishTime);
                    }
                    }
                  }
                } else {
                  r.lap = nextCompleted + 1;
                  if (r.config.isPlayer) {
                    this.state.playerLap = r.lap;
                    this.sound.playLap();
                  }
                }
              }
            }
          }
          const latestCompleted = this.completedLapsMap.get(r.id) ?? 0;
          const sectorProgress = r.checkpointIndex === 0 && r.s > len * 0.8 ? r.s - len : r.s;
          r.totalDist = latestCompleted * len + Math.max(0, sectorProgress);
        }
      }
      advanceChallenge(kart, advance, dt) {
        const trial = this.state.challenge;
        const spec = CHALLENGES[trial.id];
        const length = (spec.end - spec.start) * this.track.length;
        const before = kart.totalDist;
        kart.totalDist = Math.max(0, before + advance);
        trial.progress = Math.min(1, Math.max(trial.progress, kart.totalDist / length));
        const finished = kart.totalDist >= length;
        const crossing = finished ? Math.min(1, Math.max(0, (length - before) / Math.max(1e-6, advance))) : 1;
        const t = this.state.raceTime - (1 - crossing) * dt;
        const expired = t >= CHALLENGE_TIMEOUT;
        if (!expired && (finished || t - this.challengeFrames[this.challengeFrames.length - 1][0] >= GHOST_INTERVAL - 1e-7)) {
          const q = (v) => Math.round(v * 1e3) / 1e3;
          this.challengeFrames.push([
            t,
            trial.progress,
            q(mix(kart.prevPos.x, kart.pos.x, crossing)),
            q(mix(kart.prevPos.y, kart.pos.y, crossing)),
            q(mix(kart.prevPos.z, kart.pos.z, crossing)),
            q(mixAngle(kart.prevYaw, kart.yaw, crossing))
          ]);
        }
        if (this.ghostRecord) {
          trial.ghostPose = poseAtTime(this.ghostRecord, t);
          trial.delta = t - timeAtProgress(this.ghostRecord, trial.progress);
        }
        if (!finished && !expired) return;
        const newBest = finished && !expired && (!this.ghostRecord || t < this.ghostRecord.time - 1e-6);
        trial.expired = expired;
        this.state.isNewBest = newBest;
        this.state.raceTime = this.state.playerFinishTime = Math.min(t, CHALLENGE_TIMEOUT);
        this.state.playerFinished = !expired;
        kart.finished = !expired;
        this.state.screen = "gameover";
        this.sound.updateEngine(0, false, false);
        if (!expired) this.sound.playFinish(1);
        if (newBest) {
          trial.best = t;
          this.callbacks.saveGhost?.(trial.id, this.state.driverId, { time: t, frames: this.challengeFrames });
        }
      }
      resolveRacerCollisions() {
        const racers = this.state.racers;
        const minDist = 2.08;
        for (let i = 0; i < racers.length; i++) {
          for (let j = i + 1; j < racers.length; j++) {
            const a = racers[i];
            const b = racers[j];
            if(a.out||b.out||a.finished||b.finished)continue;
            const dx = b.pos.x - a.pos.x;
            const dz = b.pos.z - a.pos.z;
            const distSq = dx * dx + dz * dz;
            if (Math.abs(a.pos.y - b.pos.y) < 2.2 && distSq > 1e-4 && distSq < minDist * minDist) {
              const dist = Math.sqrt(distSq);
              const overlap = (minDist - dist) * 0.54;
              const latDir = b.lateral >= a.lateral ? 1 : -1;
              const massA = a.config.stats.massMult * (a.foamBumperTimer > 0 ? 1.4 : 1);
              const massB = b.config.stats.massMult * (b.foamBumperTimer > 0 ? 1.4 : 1);
              const totalMass = massA + massB;
              const shareA = massB / totalMass;
              const shareB = massA / totalMass;
              a.lateral -= latDir * overlap * shareA * 2;
              b.lateral += latDir * overlap * shareB * 2;
              const closing=Math.max(0,(a.lateralVel-b.lateralVel)*latDir);
              const baseImpulse=Math.min(11,1+closing*.86+overlap*2);
              const aBounce = b.foamBumperTimer > 0 ? 1.45 : 1;
              const bBounce = a.foamBumperTimer > 0 ? 1.45 : 1;
              a.lateralVel -= latDir * baseImpulse * shareA * aBounce;
              b.lateralVel += latDir * baseImpulse * shareB * bBounce;
              const along=sampleTrack(this.track,a.s).tangent;
              const axis=clamp((dx*along.x+dz*along.z)/dist,-1,1);
              const transfer=Math.max(0,(a.speed-b.speed)*axis)*axis*.72;
              a.speed-=transfer*shareA;b.speed+=transfer*shareB;
              if(a.bump>this.state.raceTime||b.bump>this.state.raceTime)continue;
              a.bump=b.bump=this.state.raceTime+.26;
              if (a.foamBumperTimer > 0) {
                a.speed = Math.min(BOOST_TOP_SPEED * 0.9, a.speed + 3.5);
              }
              if (b.foamBumperTimer > 0) {
                b.speed = Math.min(BOOST_TOP_SPEED * 0.9, b.speed + 3.5);
              }
              if (a.shieldTimer > 0 && b.boostTimer > 0) {
                a.shieldTimer = 0;
                this.emitParticle("shield_pop", { ...a.pos, y: a.pos.y + 1 }, "#38D9C0", 10);
                if (a.config.isPlayer) this.sound.playShieldPop();
              } else if (b.shieldTimer > 0 && a.boostTimer > 0) {
                b.shieldTimer = 0;
                this.emitParticle("shield_pop", { ...b.pos, y: b.pos.y + 1 }, "#38D9C0", 10);
                if (b.config.isPlayer) this.sound.playShieldPop();
              } else {
                if (a.shieldTimer <= 0 && a.foamBumperTimer <= 0) {
                  const lossA = Math.min(.07,.004*baseImpulse) * (1 / Math.max(0.85, a.config.stats.massMult));
                  a.speed *= 1 - lossA;
                }
                if (b.shieldTimer <= 0 && b.foamBumperTimer <= 0) {
                  const lossB = Math.min(.07,.004*baseImpulse) * (1 / Math.max(0.85, b.config.stats.massMult));
                  b.speed *= 1 - lossB;
                }
              }
              if (a.config.isPlayer || b.config.isPlayer) {
                this.state.cameraShake = Math.max(this.state.cameraShake, 0.22);
                this.sound.playBonk();
                this.emitParticle(
                  "bonk",
                  { x: (a.pos.x + b.pos.x) * 0.5, y: a.pos.y + 0.8, z: (a.pos.z + b.pos.z) * 0.5 },
                  "#FFD93D",
                  5
                );
              }
            }
          }
        }
      }
      resolveTrackInteractions() {
        for (const r of this.state.racers) {
          if(r.out||r.finished)continue;
          for (const box of this.state.itemBoxes) {
            if (!box.active) continue;
            const dx = r.pos.x - box.pos.x;
            const dz = r.pos.z - box.pos.z;
            if (dx * dx + dz * dz < 2.25 * 2.25) {
              box.active = false;
              box.respawnTimer = 0.85;
              this.emitParticle("pickup", { ...box.pos }, "#FFD93D", 8);
              if (r.item === "none" && r.itemRouletteTimer <= 0) {
                r.itemRouletteTimer = 0.55;
                r.itemPending = this.balancedItem(r);
                if (r.config.isPlayer) {
                  this.sound.playPickup();
                }
              }
              else if(this.state.double && !r.reserve&&r.itemRouletteTimer<=0)r.reserve=this.balancedItem(r);
            }
          }
          for (let i = this.state.traps.length - 1; i >= 0; i--) {
            const trap = this.state.traps[i];
            if (trap.ownerId === r.id && trap.life > trap.maxLife - 1.1) continue;
            const dx = r.pos.x - trap.pos.x;
            const dz = r.pos.z - trap.pos.z;
            if (dx * dx + dz * dz < trap.radius * trap.radius) {
              if (trap.kind === "sticky_soda") {
                if (r.shieldTimer > 0) {
                  r.shieldTimer = 0;
                  this.emitParticle("shield_pop", { ...r.pos, y: r.pos.y + 1 }, "#38D9C0", 10);
                  if (r.config.isPlayer) this.sound.playShieldPop();
                } else if (r.foamBumperTimer > 0) {
                  r.foamBumperTimer = 0;
                  this.emitParticle("shield_pop", { ...r.pos, y: r.pos.y + 1 }, "#FF70A6", 10);
                  if (r.config.isPlayer) this.sound.playShieldPop();
                } else if (r.stickyTimer <= 0.3&&r.disruptImmunityTimer<=0) {
                  r.stickyTimer = 2.2;
                  r.disruptImmunityTimer=2.35;
                  r.speed *= 0.84;
                  this.emitParticle("sticky", { ...r.pos, y: r.pos.y + 0.5 }, "#9B5DE5", 10);
                  if (r.config.isPlayer) {
                    this.sound.playStickyDrop();
                    this.showToast("\u9ECF\u6C7D\u6C34\u6E1B\u901F! STICKY!", 1.2);
                  }
                }
              } else {
                this.state.traps.splice(i, 1);
                if (r.shieldTimer > 0) {
                  r.shieldTimer = 0;
                  this.emitParticle("shield_pop", { ...r.pos, y: r.pos.y + 1 }, "#38D9C0", 12);
                  if (r.config.isPlayer) this.sound.playShieldPop();
                } else if (r.foamBumperTimer > 0) {
                  r.foamBumperTimer = 0;
                  this.emitParticle("shield_pop", { ...r.pos, y: r.pos.y + 1 }, "#FF70A6", 12);
                  if (r.config.isPlayer) this.sound.playShieldPop();
                } else if (r.disruptImmunityTimer <= 0) {
                  r.spinoutTimer = 0.95;
                  r.disruptImmunityTimer = 2.6;
                  r.hitFlashTimer = 0.7;
                  r.speed *= 0.54;
                  this.emitParticle("trap_splash", { ...r.pos, y: r.pos.y + 0.8 }, "#38D9C0", 14);
                  if (r.config.isPlayer) {
                    this.state.cameraShake = 0.52;
                    this.sound.playSpinout();
                  }
                }
              }
            }
          }
          for (const gate of this.state.speedGates) {
            if (r.gateBoostCooldown > 0) continue;
            const dx = r.pos.x - gate.pos.x;
            const dz = r.pos.z - gate.pos.z;
            if (dx * dx + dz * dz < gate.radius * gate.radius) {
              r.gateBoostCooldown = 1.4;
              r.boostTimer = Math.max(r.boostTimer, 1.15);
              r.speed = Math.max(r.speed + 9, DRIFT_BOOST_SPEED * 0.96);
              this.emitParticle("boost", { ...r.pos, y: r.pos.y + 0.8 }, "#38D9C0", 12);
              if (r.config.isPlayer) {
                this.state.fovKick = Math.max(this.state.fovKick, 0.72);
                this.sound.playBubbleGate();
              }
            }
          }
          for (const vent of this.track.steamVents) {
            const phase = getSteamVentPhase(vent, this.state.time);
            if (phase !== "active") continue;
            const dx = r.pos.x - vent.pos.x;
            const dz = r.pos.z - vent.pos.z;
            if (dx * dx + dz * dz < vent.radius * vent.radius) {
              if (r.shieldTimer > 0) {
                r.shieldTimer = 0;
                this.emitParticle("shield_pop", { ...r.pos, y: r.pos.y + 1 }, "#38D9C0", 10);
                if (r.config.isPlayer) this.sound.playShieldPop();
              } else if (r.foamBumperTimer > 0) {
                r.foamBumperTimer = 0;
                this.emitParticle("shield_pop", { ...r.pos, y: r.pos.y + 1 }, "#FF70A6", 10);
                if (r.config.isPlayer) this.sound.playShieldPop();
              } else if (r.disruptImmunityTimer <= 0) {
                r.disruptImmunityTimer = 2;
                r.speed *= 0.68;
                r.lateralVel += (r.lateral >= vent.lateral ? 1 : -1) * 5.5;
                r.hitFlashTimer = 0.45;
                this.emitParticle("steam", { ...r.pos, y: r.pos.y + 1.1 }, "#FFFFFF", 10);
                if (r.config.isPlayer) {
                  this.state.cameraShake = Math.max(this.state.cameraShake, 0.36);
                  this.sound.playSteamHit();
                  this.showToast("\u84B8\u6C7D\u5674\u767C! STEAM!", 1.1);
                }
              }
            }
          }
        }
      }
      balancedItem(r){
        const gap=Math.max(...this.state.racers.map(o=>o.totalDist))-r.totalDist;
        const item=this.rollItemForRank(gap>55?5:gap<8?Math.min(3,r.rank):r.rank);
        if(r.lap===3&&r.s>this.track.length*.8&&["ginger_pulse","trap","sticky_soda"].includes(item))return "shield";
        return item;
      }
      rollItemForRank(rank) {
        const weighted = rank === 1 ? [
          ["shield", 13],
          ["foam_bumper", 12],
          ["trap", 13],
          ["sticky_soda", 13],
          ["lemon_grip", 12],
          ["bubble_gate", 12],
          ["recarb_bottle", 10],
          ["fizz_burst", 6],
          ["ginger_pulse", 5],
          ["boost", 4]
        ] : rank >= 4 ? [
          ["boost", 14],
          ["fizz_burst", 14],
          ["straw_draft", 13],
          ["ginger_pulse", 11],
          ["bubble_gate", 10],
          ["lemon_grip", 9],
          ["recarb_bottle", 9],
          ["foam_bumper", 7],
          ["shield", 6],
          ["sticky_soda", 4],
          ["trap", 3]
        ] : [
          ["fizz_burst", 11],
          ["lemon_grip", 10],
          ["straw_draft", 10],
          ["ginger_pulse", 10],
          ["sticky_soda", 9],
          ["bubble_gate", 10],
          ["recarb_bottle", 8],
          ["foam_bumper", 9],
          ["boost", 9],
          ["shield", 7],
          ["trap", 7]
        ];
        let total = 0;
        for (const [, w] of weighted) total += w;
        let roll = Math.random() * total;
        for (const [item, w] of weighted) {
          roll -= w;
          if (roll <= 0) return item;
        }
        return "fizz_burst";
      }
      activateItem(r) {
        const item = r.item;
        if (item === "straw_draft") {
          let bestTarget = null;
          let bestDs = 38;
          for (const other of this.state.racers) {
            if (other.id === r.id) continue;
            const ds = this.forwardDeltaS(r.s, other.s);
            if (ds >= 2 && ds <= bestDs) {
              bestDs = ds;
              bestTarget = other;
            }
          }
          if (!bestTarget) {
            r.itemCooldown = 0.45;
            if (r.config.isPlayer) {
              this.sound.playStrawDraft(false);
              this.showToast("\u7121\u524D\u8ECA\u53EF\u5438\u6D41 NO RIVAL", 1.2);
            }
            return;
          }
          r.item = "none";
          r.itemCharges = 0;
          r.itemCooldown = 0.4;
          r.draftTimer = 2.8;
          r.speed = Math.max(r.speed + 6, BASE_TOP_SPEED * 1.08);
          r.lateralVel += Math.max(-3.5, Math.min(3.5, (bestTarget.lateral - r.lateral) * 0.45));
          this.emitParticle("boost", { ...r.pos, y: r.pos.y + 0.7 }, "#67E8F9", 12);
          if (r.config.isPlayer) {
            this.state.fovKick = Math.max(this.state.fovKick, 0.55);
            this.sound.playStrawDraft(true);
            this.showToast("\u5438\u7BA1\u5C3E\u6D41! DRAFT!", 1.4);
          }
          return;
        }
        if (item === "fizz_burst") {
          const remaining = Math.max(1, r.itemCharges) - 1;
          r.itemCharges = remaining;
          if (remaining <= 0) {
            r.item = "none";
          }
          r.itemCooldown = 0.35;
          r.boostTimer = Math.max(r.boostTimer, 0.9);
          r.speed = Math.max(r.speed + 8.5, DRIFT_BOOST_SPEED * 0.96);
          this.emitParticle("boost", { ...r.pos, y: r.pos.y + 0.7 }, "#FFD93D", 10);
          if (r.config.isPlayer) {
            this.state.fovKick = Math.max(this.state.fovKick, 0.65);
            this.sound.playFizzBurst();
            this.showToast(remaining > 0 ? "\u78B3\u9178\u9023\u5674! (\u52691\u6B21)" : "\u78B3\u9178\u9023\u5674! BURST!", 1.2);
          }
          return;
        }
        r.item = "none";
        r.itemCharges = 0;
        r.itemCooldown = 0.4;
        if (item === "boost") {
          r.boostTimer = 2.2;
          r.speed = Math.max(r.speed + 12, BOOST_TOP_SPEED * 0.92);
          this.emitParticle("boost", { ...r.pos, y: r.pos.y + 0.7 }, "#FF6B4A", 14);
          if (r.config.isPlayer) {
            this.state.fovKick = 1;
            this.state.cameraShake = 0.25;
            this.sound.playBoost();
            this.showToast("\u6C7D\u6C34\u5674\u5C04! BOOST!", 1.3);
          }
        } else if (item === "shield") {
          r.shieldTimer = 8;
          this.emitParticle("drift_bubble", { ...r.pos, y: r.pos.y + 1 }, "#38D9C0", 10);
          if (r.config.isPlayer) {
            this.sound.playShieldOn();
            this.showToast("\u6CE1\u6CE1\u7F69! SHIELD!", 1.3);
          }
        } else if (item === "trap") {
          const sp = sampleTrack(this.track, r.s);
          for (const latOff of [-0.9, 0.9]) {
            const dropS = wrapS(this.track.length, r.s - 3.6);
            const dropLat = Math.max(-sp.halfWidth + 1.4, Math.min(sp.halfWidth - 1.4, r.lateral + latOff));
            const pos = racingWorld(this.track, dropS, dropLat, 0.55, r.onDockCut);
            this.state.traps.push({
              id: this.nextTrapId++,
              ownerId: r.id,
              kind: "trap",
              s: dropS,
              lateral: dropLat,
              pos,
              life: 18,
              maxLife: 18,
              radius: 1.75
            });
          }
          if (r.config.isPlayer) {
            this.sound.playTrapDrop();
            this.showToast("\u6C23\u6CE1\u9677\u9631! TRAP!", 1.2);
          }
        } else if (item === "lemon_grip") {
          r.lemonGripTimer = 4.6;
          this.emitParticle("lemon", { ...r.pos, y: r.pos.y + 0.8 }, "#CCFF33", 12);
          if (r.config.isPlayer) {
            this.sound.playLemonGrip();
            this.showToast("\u6AB8\u6AAC\u9632\u6ED1! GRIP UP!", 1.5);
          }
        } else if (item === "ginger_pulse") {
          r.pulseTelegraphTimer = 0.55;
          this.state.pulseRings.push({
            id: this.nextPulseId++,
            ownerId: r.id,
            pos: { x: r.pos.x, y: r.pos.y + 0.25, z: r.pos.z },
            radius: 2.2,
            maxRadius: 10.5,
            life: 0.55,
            maxLife: 0.55,
            phase: "telegraph"
          });
          if (r.config.isPlayer) {
            this.sound.playGingerTelegraph();
            this.showToast("\u8591\u6C7D\u8108\u885D\u84C4\u529B! PULSE!", 1.3);
          } else {
            const player = this.state.racers[0];
            if (Math.hypot(player.pos.x - r.pos.x, player.pos.z - r.pos.z) < 15) this.sound.playGingerTelegraph();
          }
        } else if (item === "sticky_soda") {
          const sp = sampleTrack(this.track, r.s);
          const dropS = wrapS(this.track.length, r.s - 3.8);
          const dropLat = Math.max(-sp.halfWidth + 1.8, Math.min(sp.halfWidth - 1.8, r.lateral));
          const pos = racingWorld(this.track, dropS, dropLat, 0.12, r.onDockCut);
          this.state.traps.push({
            id: this.nextTrapId++,
            ownerId: r.id,
            kind: "sticky_soda",
            s: dropS,
            lateral: dropLat,
            pos,
            life: 16,
            maxLife: 16,
            radius: 2.4
          });
          this.emitParticle("sticky", { ...pos, y: pos.y + 0.4 }, "#9B5DE5", 8);
          if (r.config.isPlayer) {
            this.sound.playStickyDrop();
            this.showToast("\u9ECF\u6C7D\u6C34! STICKY!", 1.3);
          }
        } else if (item === "bubble_gate") {
          const sp = sampleTrack(this.track, r.s);
          const gateS = wrapS(this.track.length, r.s + 4.5);
          const gateSp = sampleRacingTrack(this.track, gateS, r.onDockCut);
          const gateLat = Math.max(-sp.halfWidth + 2, Math.min(sp.halfWidth - 2, r.lateral));
          const pos = racingWorld(this.track, gateS, gateLat, 0.1, r.onDockCut);
          this.state.speedGates.push({
            id: this.nextGateId++,
            ownerId: r.id,
            s: gateS,
            lateral: gateLat,
            pos,
            yaw: Math.atan2(gateSp.tangent.x, gateSp.tangent.z),
            life: 12,
            radius: 2.8
          });
          this.emitParticle("drift_bubble", { ...pos, y: pos.y + 1.2 }, "#38D9C0", 10);
          if (r.config.isPlayer) {
            this.sound.playBubbleGate();
            this.showToast("\u6C23\u6CE1\u6A19\u8A18! SPEED GATE!", 1.4);
          }
        } else if (item === "recarb_bottle") {
          r.spinoutTimer = 0;
          r.spinoutAngle = 0;
          r.stickyTimer = 0;
          r.lateralVel *= 0.15;
          r.headingOffset *= 0.2;
          r.drifting = false;
          r.driftSlip = 0;
          r.recarbStableTimer = 2;
          r.disruptImmunityTimer = Math.max(r.disruptImmunityTimer, 1.8);
          if (r.speed < BASE_TOP_SPEED * 0.92) {
            r.speed = BASE_TOP_SPEED * 0.92;
          }
          this.emitParticle("drift_bubble", { ...r.pos, y: r.pos.y + 0.9 }, "#FFFFFF", 12);
          if (r.config.isPlayer) {
            this.sound.playRecarb();
            this.showToast("\u88DC\u6C23\u7A69\u8ECA! RECOVER!", 1.3);
          }
        } else if (item === "foam_bumper") {
          r.foamBumperTimer = 5.5;
          this.emitParticle("drift_bubble", { ...r.pos, y: r.pos.y + 0.9 }, "#FF70A6", 12);
          if (r.config.isPlayer) {
            this.sound.playFoamBumper();
            this.showToast("\u6C23\u6CE1\u5F48\u7F69! BUMPER!", 1.4);
          }
        }
      }
      updateRankings() {
        const sorted = [...this.state.racers].sort((a, b) => {
          if(a.out||b.out)return (a.out||0)-(b.out||0);
          if (a.finished && b.finished) return a.finishTime - b.finishTime;
          if (a.finished) return -1;
          if (b.finished) return 1;
          return b.totalDist - a.totalDist;
        });
        sorted.forEach((r, idx) => {
          r.rank = idx + 1;
        });
        for(const r of sorted){
          if(r.lastRank>r.rank&&this.state.raceTime>3&&!r.out){
            r.passes=(r.passes||0)+1;
            if(r.config.isPlayer&&!this.host)this.showToast("超車  #"+r.rank,.55);
          }
          r.lastRank=r.rank;
        }
        const player = this.state.racers[0];
        this.state.playerRank = player.rank;
        this.state.playerLap = player.lap;
      }
      forwardDeltaS(fromS, toS) {
        let d = toS - fromS;
        if (d < 0) d += this.track.length;
        return d;
      }
      emitParticle(kind, pos, color, count) {
        this.state.particles.push({ kind, pos, color, count });
      }
    };
  }
});


init_sim();
export { ALL_USABLE_ITEMS, CHALLENGES, CHALLENGE_IDS, COURSE_LIST, DRIFT_COLORS, DRIVER_PROFILES, GHOST_COLOR, ITEM_LABELS, MINI_POP_CHARGE, RaceSimulation, __commonJS, __esm, __publicField, buildRacerConfigs, buildTrack, driftTier, getCourseMeta, getCourseMinimapPoints, getDriverProfile, getNextCourseId, getSteamVentPhase, init_challenge, init_drift, init_sim, init_track, racingWorld, readGhost, sampleRacingTrack, sampleTrack, storeGhost, trackToWorld, wrapS };
