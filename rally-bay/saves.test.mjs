import { test } from "node:test";
import assert from "node:assert/strict";
import {
  restoreProfile,
  makeBackup,
  readBackup,
  candidate,
  SaveStore,
  storageKey,
  undoKey,
  maxSaveBytes,
} from "./saves.mjs";
function memory() {
  const values = new Map();
  return {
    values,
    getItem: (k) => values.get(k) ?? null,
    setItem: (k, v) => values.set(k, v),
    removeItem: (k) => values.delete(k),
  };
}
function sample() {
  const p = restoreProfile();
  p.career = {
    rank: 4,
    xp: 840,
    coins: 115,
    titles: 1,
    owned: [true, false, true, true],
    bat: 2,
    training: 3,
  };
  p.players[1].number = 97;
  p.school = [2, 5, 4, 1, 3, 0, 5, 2, 4];
  p.daily = Array.from({ length: 366 }, (_, i) => [21100 - i, 850, 3]);
  p.venue = 3;
  p.champion = true;
  p.kit = 3;
  p.kit2 = 4;
  p.history = [
    [6, 11, 1, 12],
    [5, 1, 0, 9],
  ];
  p.friends = [
    ["小泉", "Moon", 7, 3],
    ["小泉", "Emma", 5, 11],
  ];
  p.alias = "小泉";
  p.bindings.reverse();
  p.rumble = true;
  p.bests = { "target-2": 1040, "rush-1": 21, cups: 4 };
  return p;
}
test("Portable saves exclude nicknames and friend matches by default; explicit full backup round-trips", () => {
  const original = sample();
  const safe = makeBackup(original);
  assert.ok(!safe.includes("小泉") && !safe.includes("Moon"));
  const current = restoreProfile();
  current.alias = "Kai";
  current.friends = [["Kai", "Sol", 5, 0]];
  for (const include of [true, false]) {
    const file = readBackup(makeBackup(original, include));
    const preserved = candidate(file, current);
    assert.deepEqual(preserved, {
      ...original,
      alias: "Kai",
      friends: current.friends,
    });
    const loaded = candidate(file, current, true);
    assert.deepEqual(loaded, include ? original : preserved);
    assert.notEqual(loaded.friends, current.friends);
  }
});
test("Malformed, unrecognised, oversize, partially valid or altered profile structures are refused", () => {
  const valid = makeBackup(sample(), true);
  for (const broken of ["{", null, "[]", "null", "x".repeat(maxSaveBytes + 1)])
    assert.throws(() => readBackup(broken));
  for (const change of [
    (s) => (s.version = 78),
    (s) => delete s.data.players,
    (s) => (s.created = -1),
    (s) => (s.privateRecords = "false"),
    (s) => (s.data.players[0].hair = 7),
    (s) => (s.data.career.bat = 1),
    (s) => (s.data.history[0] = ["x", 0, 1, 14]),
    (s) => (s.data.friends[0][0] = "<b>"),
    (s) => (s.data.alias = "<img src=x>"),
    (s) => (s.data.career.rank = 12),
    (s) => s.data.daily.push([2, 1024, 12]),
    (s) => (s.data.bindings[1] = s.data.bindings[0]),
    (s) => (s.data.bests["abc"] = 0),
    (s) => (s.data.rumble = 1),
    (s) => (s.data.champion = false),
    (s) => (s.data.players.length = 1),
    (s) => (s.data.password = "unused"),
    (s) => (s.data.bests = JSON.parse('{"__proto__":{"flag":true}}')),
  ]) {
    const f = JSON.parse(valid);
    change(f);
    assert.throws(() => readBackup(JSON.stringify(f)));
  }
  assert.equal({}.flag, undefined);
});
test("Legacy saves keep supported progress and initialise settings without mutating the source", () => {
  const legacy = {
    career: { rank: 2, xp: 450 },
    auto: false,
    kit: 1,
    level: 2,
  };
  const profile = restoreProfile(legacy, false);
  assert.equal(profile.players[0].number, 7);
  assert.equal(profile.motion, false);
  assert.equal(profile.career.rank, 2);
  assert.equal(profile.auto, false);
  assert.equal(legacy.players, undefined);
});
test("An explicit replace retains one reloadable rollback point with the original profile identity", () => {
  const disk = memory(),
    s = new SaveStore(() => disk),
    original = restoreProfile();
  const ref = s.profile;
  s.save();
  assert.ok(s.replace(sample(), s.raw));
  assert.equal(ref, s.profile);
  assert.deepEqual(ref, sample());
  const again = new SaveStore(() => disk);
  assert.deepEqual(again.profile, sample());
  assert.ok(again.replace(again.undo.data, again.raw));
  assert.deepEqual(again.profile, original);
  assert.deepEqual(again.undo.data, sample());
});
test("Denied storage, damaged legacy text or write failure never erase the current save", () => {
  const blocked = new SaveStore(() => {
    throw Error();
  });
  assert.equal(blocked.status, "memory");
  assert.equal(blocked.save(), false);
  assert.ok(readBackup(makeBackup(blocked.profile)));
  const disk = memory();
  disk.setItem(storageKey, "{oops");
  const s = new SaveStore(() => disk);
  assert.equal(s.status, "damaged");
  assert.equal(s.save(), false);
  assert.equal(disk.getItem(storageKey), "{oops");
  assert.ok(s.replace(sample(), s.raw));
  assert.equal(disk.getItem(storageKey + ".damaged"), "{oops");
  const undo = disk.getItem(undoKey);
  const write = disk.setItem;
  disk.setItem = (k, v) => {
    if (k === storageKey) throw Error("full");
    write(k, v);
  };
  assert.equal(s.replace(restoreProfile(), s.raw), false);
  assert.deepEqual(s.profile, sample());
  assert.equal(disk.getItem(undoKey), undo);
  assert.deepEqual(JSON.parse(disk.getItem(storageKey)), sample());
});
test("An idle tab follows a newer save, an active match keeps both versions until comparison", () => {
  const disk = memory(),
    access = () => disk,
    a = new SaveStore(access);
  a.save();
  const b = new SaveStore(access);
  a.profile.level = 2;
  a.save();
  assert.ok(b.refresh(true));
  assert.equal(b.profile.level, 2);
  a.profile.career.xp = 225;
  a.save();
  b.profile.career.xp = 120;
  assert.equal(b.refresh(false), false);
  assert.equal(b.status, "conflict");
  assert.equal(b.save(), false);
  const observed = b.read();
  assert.equal(observed.profile.career.xp, 225);
  a.profile.career.xp = 300;
  a.save();
  assert.equal(b.replace(b.profile, observed.raw, observed.profile), false);
  assert.equal(b.read().profile.career.xp, 300);
  const current = b.read();
  assert.ok(b.replace(b.profile, current.raw, current.profile));
  assert.equal(b.undo.data.career.xp, 300);
  assert.equal(b.read().profile.career.xp, 120);
});
test("Backups from the eight-course release restore with no credit for new lessons", () => {
  const old = JSON.parse(makeBackup(sample(), true));
  old.version = 1;
  old.data.school.pop();
  const imported = readBackup(JSON.stringify(old));
  assert.deepEqual(imported.data.school, [...old.data.school, 0]);
  old.data.school.pop();
  assert.throws(() => readBackup(JSON.stringify(old)));
});
