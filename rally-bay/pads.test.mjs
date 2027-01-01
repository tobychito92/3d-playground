import { test } from "node:test";
import assert from "node:assert/strict";
import {
  PadBank,
  restoreBindings,
  padLayout,
  stick,
  pulse,
  pushed,
  lifted,
} from "./pads.mjs";
const device = (index = 0) => ({
  connected: true,
  index,
  mapping: "standard",
  axes: [0, 0, 0, 0],
  buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })),
});
test("Stick dead zone suppresses drift, diagonals are normalized and partial movement remains analog", () => {
  assert.deepEqual(stick(0.121, -0.081), [0, 0]);
  assert.deepEqual(stick(NaN, 0.5), [0, 0]);
  assert.ok(Math.abs(Math.hypot(...stick(1, 1)) - 1) < 1e-8);
  const [x, z] = stick(-0.546, 0);
  assert.ok(x < -0.25 && x > -0.6);
  assert.equal(z, 0);
});
test("Buttons only fire on an edge, even after a disconnect, blur, or a reconnect with A held", () => {
  const bank = new PadBank(),
    d = device(2);
  let t = 0;
  const frame = () => bank.read([null, null, d], (t += 16))[0];
  d.buttons[0].pressed = true;
  let state = frame();
  assert.equal(state.armed, false);
  d.buttons[0].pressed = false;
  frame();
  assert.equal(lifted(state, 0), false);
  d.buttons[0].pressed = true;
  frame();
  assert.ok(pushed(state, 0));
  frame();
  assert.equal(pushed(state, 0), false);
  d.buttons[0].pressed = false;
  frame();
  assert.ok(lifted(state, 0));
  d.buttons[0].pressed = true;
  frame();
  bank.suspend();
  frame();
  assert.equal(state.armed, false);
  d.connected = false;
  frame();
  assert.deepEqual(bank.removed, [2]);
  d.connected = true;
  state = frame();
  assert.equal(state.armed, false);
  d.buttons[0].pressed = false;
  frame();
  assert.equal(lifted(state, 0), false);
  assert.ok(state.armed);
});
test("Directional menu repeat is independent of movement, right-stick aim and the other controller", () => {
  const bank = new PadBank(),
    a = device(),
    b = device(1);
  const list = [a, b, { ...device(3), mapping: "" }];
  const [one, two] = bank.read(list, 0);
  assert.equal(bank.slots.size, 2);
  a.axes = [-0.87, 0.05, 0.71, 0];
  b.buttons[13].pressed = true;
  bank.read(list, 18);
  assert.equal(one.nav, 14);
  assert.ok(one.x < -0.76);
  assert.ok(one.aim > 0.5);
  assert.equal(two.nav, 13);
  assert.equal(two.z, 1);
  bank.read(list, 250);
  assert.equal(one.nav, 0);
  bank.read(list, 400);
  assert.equal(one.nav, 14);
  bank.read(list, 510);
  assert.equal(one.nav, 0);
  bank.read(list, 540);
  assert.equal(one.nav, 14);
  bank.read([b], 600);
  assert.equal(two.z, 1);
  assert.deepEqual(bank.removed, [0]);
});
test("Controls restore only a permutation of the five strokes, vibration errors stay local", async () => {
  const normal = restoreBindings();
  assert.deepEqual(
    restoreBindings(["drive", "drive", "spin", "smash", "lob"]),
    normal,
  );
  assert.deepEqual(
    restoreBindings(["drive", "drop", "spin", "smash", "<b>x"]),
    normal,
  );
  const swapped = normal.slice().reverse();
  assert.equal(padLayout(restoreBindings(swapped))[0].type, "lob");
  let count = 0;
  const actuator = {
    playEffect() {
      count++;
      throw new Error("unavailable");
    },
  };
  pulse({ actuator }, false, 0.9);
  assert.equal(count, 0);
  pulse({ actuator }, true, 0.8);
  assert.equal(count, 1);
  pulse(
    {
      actuator: {
        playEffect: async () => {
          throw new Error("disabled");
        },
      },
    },
    true,
    0.34,
  );
});
