import { restore } from "./career.mjs";
import { progress } from "./training.mjs";
import { restoreDaily } from "./daily.mjs";
import { restoreBindings } from "./pads.mjs";
import { nickname } from "./friend-room.mjs";
import { restorePlayer, canWear } from "./player-style.mjs";

export const storageKey = "rallybay.v3";
export const undoKey = "rallybay.beforeRestore";
export const maxSaveBytes = 128 * 1024;
const format = "Rally Bay",
  version = 2;
const record = (a) => !!a && typeof a === "object" && !Array.isArray(a);
const integer = (n, max = 1e8) => Number.isSafeInteger(n) && n >= 0 && n <= max;
const bool = (value, original) =>
  typeof value === "boolean" ? value : original;
const recent = (list, n, test) =>
  Array.isArray(list)
    ? list
        .filter((a) => Array.isArray(a) && a.length === 4 && test(a))
        .slice(0, n)
        .map((a) => a.slice())
    : [];

// Existing saves can lack settings from newer releases. Always build a fresh
// allow-listed object, including nested arrays used by match and leaderboard UI.
export function restoreProfile(data, motion = true) {
  const p = record(data) ? data : {};
  const state = {
    friends: recent(
      p.friends,
      50,
      ([a, b, x, y]) =>
        !!a &&
        !!b &&
        nickname(a) === a &&
        nickname(b) === b &&
        integer(x, 11) &&
        integer(y, 11),
    ),
    school: progress(p.school),
    daily: restoreDaily(p.daily),
    alias: nickname(p.alias),
    career: restore(p.career),
    venue: integer(p.venue, 4) ? p.venue : 0,
    profile: integer(p.profile, 4) ? p.profile : -1,
    history: recent(
      p.history,
      30,
      ([a, b, l, n]) => integer(a) && integer(b) && integer(l, 2) && integer(n),
    ),
    kit: 0,
    kit2: 1,
    players: [0, 1].map((i) => restorePlayer(p.players?.[i], i)),
    stage: integer(p.stage, 2) ? p.stage : 0,
    sky: integer(p.sky, 2) ? p.sky : 0,
    level: integer(p.level, 2) ? p.level : 1,
    quality: integer(p.quality, 2) ? p.quality : 1,
    auto: bool(p.auto, true),
    leftHand: bool(p.leftHand, false),
    motion: bool(p.motion, motion),
    sound: bool(p.sound, true),
    bindings: restoreBindings(p.bindings),
    rumble: bool(p.rumble, false),
    champion: bool(p.champion, false),
    bests: {},
  };
  if (canWear(state, p.kit)) state.kit = p.kit;
  if (canWear(state, p.kit2)) state.kit2 = p.kit2;
  for (const [key, val] of Object.entries(p.bests || {})) {
    if (/^(cups|(target|rush)-[0-2])$/.test(key) && integer(val))
      state.bests[key] = val;
  }
  return state;
}

function same(actual, expected) {
  if (actual === expected) return true;
  if (
    !actual ||
    !expected ||
    typeof actual !== "object" ||
    typeof expected !== "object" ||
    Array.isArray(actual) !== Array.isArray(expected)
  )
    return false;
  const keys = Object.keys(expected);
  return (
    Object.keys(actual).length === keys.length &&
    keys.every((k) => Object.hasOwn(actual, k) && same(actual[k], expected[k]))
  );
}
function payload(data, privateRecords) {
  const clean = restoreProfile(data);
  if (!privateRecords) {
    delete clean.alias;
    delete clean.friends;
  }
  return clean;
}
export function makeBackup(data, privateRecords = false, created = Date.now()) {
  return JSON.stringify(
    {
      format,
      version,
      created,
      privateRecords,
      data: payload(data, privateRecords),
    },
    null,
    2,
  );
}
// Portable files are strict. A partial or unsupported file must never
// silently reset progress by filling missing fields from defaults.
export function readBackup(text) {
  if (typeof text !== "string" || text.length > maxSaveBytes)
    throw Error("size");
  const file = JSON.parse(text);
  if (
    !record(file) ||
    file.format !== format ||
    ![1, version].includes(file.version) ||
    typeof file.privateRecords !== "boolean" ||
    !integer(file.created, 253402271999999) ||
    !record(file.data)
  )
    throw Error("format");
  if (file.version === 1) {
    if (!Array.isArray(file.data.school) || file.data.school.length !== 8)
      throw Error("invalid progress");
    file.data.school.push(0);
    file.version = version;
  }
  const clean = payload(file.data, file.privateRecords);
  const result = {
    format,
    version,
    created: file.created,
    privateRecords: file.privateRecords,
    data: clean,
  };
  if (!same(file, result)) throw Error("invalid");
  return result;
}
export function candidate(file, current, loadFriends = false) {
  const next = restoreProfile(file.data);
  if (!file.privateRecords || !loadFriends) {
    next.alias = current.alias;
    next.friends = current.friends.map((row) => row.slice());
  }
  return next;
}

function unpack(text, motion) {
  if (text === null) return restoreProfile(null, motion);
  if (typeof text !== "string" || text.length > maxSaveBytes)
    throw Error("invalid save");
  const parsed = JSON.parse(text);
  if (!record(parsed)) throw Error("invalid save");
  return restoreProfile(parsed, motion);
}
export class SaveStore {
  constructor(access, motion = true) {
    this.access = access;
    this.motion = motion;
    this.status = "ready";
    this.raw = null;
    let profile;
    try {
      this.raw = access().getItem(storageKey);
      try {
        profile = unpack(this.raw, motion);
      } catch {
        this.status = "damaged";
      }
    } catch {
      this.status = "memory";
    }
    this.profile = profile ?? restoreProfile(null, motion);
    this.original = JSON.stringify(this.profile);
  }
  read() {
    const raw = this.access().getItem(storageKey);
    let profile;
    try {
      profile = unpack(raw, this.motion);
    } catch {
      profile = null;
    }
    return { raw, profile };
  }
  get undo() {
    try {
      const text = this.access().getItem(undoKey);
      return text ? readBackup(text) : null;
    } catch {
      return null;
    }
  }
  adopt(next, raw) {
    Object.assign(this.profile, next);
    this.raw = raw;
    this.original = JSON.stringify(this.profile);
    this.status = "ready";
  }
  // Never overwrite a newer tab in the course of routine autosave.
  save() {
    if (this.status === "conflict" || this.status === "damaged") return false;
    try {
      const storage = this.access(),
        raw = storage.getItem(storageKey);
      const next = JSON.stringify(this.profile);
      if (raw !== this.raw && raw !== next) {
        this.status = "conflict";
        return false;
      }
      if (next !== raw) storage.setItem(storageKey, next);
      this.original = this.raw = next;
      this.status = "ready";
      return true;
    } catch {
      this.status = "memory";
      return false;
    }
  }
  refresh(idle) {
    try {
      const { raw, profile } = this.read();
      if (raw === this.raw) return false;
      if (
        idle &&
        profile &&
        raw !== null &&
        this.status === "ready" &&
        this.original === JSON.stringify(this.profile)
      ) {
        this.adopt(profile, raw);
        return true;
      }
      this.status = "conflict";
    } catch {
      this.status = "memory";
    }
    return false;
  }
  // Manual confirmation applies to exactly the version shown in the
  // comparison. Keep a local rollback point before replacing live data.
  replace(next, observed, previous = this.profile) {
    try {
      const storage = this.access(),
        raw = storage.getItem(storageKey);
      if (raw !== observed) {
        this.status = "conflict";
        return false;
      }
      const clean = restoreProfile(next),
        text = JSON.stringify(clean);
      if (!same(next, clean)) return false;
      const oldUndo = storage.getItem(undoKey);
      if (raw !== null) {
        try {
          unpack(raw, this.motion);
        } catch {
          storage.setItem(storageKey + ".damaged", raw);
        }
      }
      storage.setItem(undoKey, makeBackup(previous, true));
      try {
        if (storage.getItem(storageKey) !== observed) throw Error("changed");
        storage.setItem(storageKey, text);
      } catch (e) {
        if (oldUndo === null) storage.removeItem(undoKey);
        else storage.setItem(undoKey, oldUndo);
        if (storage.getItem(storageKey) !== observed) {
          this.status = "conflict";
          return false;
        }
        throw e;
      }
      this.adopt(clean, text);
      return true;
    } catch {
      this.status = "memory";
      return false;
    }
  }
}
