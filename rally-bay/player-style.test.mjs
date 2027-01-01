import { test } from "node:test";
import assert from "node:assert/strict";
import {
  restorePlayer,
  shirtNumber,
  canWear,
  appearanceFor,
  haircuts,
  hairColors,
  skinTones,
} from "./player-style.mjs";

test("Existing players keep prior colours and numbers. Legacy or corrupt values fall back per field", () => {
  const a = restorePlayer(),
    b = restorePlayer(null, 1);
  assert.equal(shirtNumber(a.number), "07");
  assert.equal(shirtNumber(b.number), "01");
  const look = appearanceFor(false, 0, false, a);
  assert.equal(look.skin, 0xf69d6b);
  assert.equal(look.hair, 0x421b32);
  assert.deepEqual(
    restorePlayer({ number: 100, skin: -1, cut: 5, hair: "0" }),
    a,
  );
  assert.deepEqual(
    restorePlayer({ number: 99, skin: 1.3, hair: {}, cut: 3 }, 1),
    { ...b, number: 99, cut: 3 },
  );
  assert.equal(shirtNumber(0), "00");
  for (let i = 0; i < 100; i++) assert.match(shirtNumber(i), /^\d\d$/);
  assert.deepEqual(
    [false, true].map((cpu) => appearanceFor(cpu, 0, true, null).number),
    [12, 2],
  );
});
test("Both players can choose any haircut, skin or hair colour without changing unlocks", () => {
  const prefs = { champion: false, career: { titles: 0 } };
  for (const id of [-1, 3, 4, 5, "1"]) assert.equal(canWear(prefs, id), false);
  prefs.champion = true;
  assert.ok(canWear(prefs, 3));
  assert.equal(canWear(prefs, 4), false);
  prefs.career.titles = 1;
  for (let i = 0; i < 5; i++) assert.ok(canWear(prefs, i));
  for (const seat of [0, 1])
    for (const [cut] of haircuts.entries())
      for (const [skin] of skinTones.entries())
        for (const [hair] of hairColors.entries()) {
          const choice = { cut, skin, hair, number: seat ? 83 : 94 };
          assert.deepEqual(restorePlayer(choice, seat), choice);
          const data = appearanceFor(!!seat, 0, false, choice);
          assert.equal(data.skin, skinTones[skin][1]);
          assert.equal(data.hair, hairColors[hair][1]);
          assert.equal(data.number, choice.number);
        }
});
