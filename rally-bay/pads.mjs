import { names } from "./physics.mjs";

export const shotButtons = [0, 1, 2, 3, 5];
export const padLabels = ["A", "B", "X", "Y", "RB"];
const defaults = ["drive", "drop", "spin", "smash", "lob"];
export function restoreBindings(value) {
  return Array.isArray(value) &&
    value.length === defaults.length &&
    defaults.every((type) => value.includes(type))
    ? value.slice()
    : defaults.slice();
}
export function padLayout(bindings) {
  return padLabels.map((key, i) => ({
    key,
    type: bindings[i],
    label: names[bindings[i]],
    button: shotButtons[i],
  }));
}
export function stick(x, y, zone = 0.19) {
  if (!Number.isFinite(x) || !Number.isFinite(y)) return [0, 0];
  const length = Math.hypot(x, y);
  if (length <= zone) return [0, 0];
  const ratio = Math.min(1, (length - zone) / (1 - zone)) / length;
  return [x * ratio, y * ratio];
}
function mask(pad) {
  let bits = 0;
  for (let i = 0; i < 16; i++) {
    const key = pad.buttons[i];
    if (key?.pressed || key?.value > 0.54) bits |= 1 << i;
  }
  return bits;
}
const direction = (x, z) =>
  Math.max(Math.abs(x), Math.abs(z)) < 0.55
    ? 0
    : Math.abs(x) > Math.abs(z)
      ? x < 0
        ? 14
        : 15
      : z < 0
        ? 12
        : 13;
const down = (bits, i) => !!(bits & (1 << i));

// Standard mapping follows physical button positions across brands. Store
// only slot numbers, not device names or serials. Replugging a held button
// must not fire a shot or dismiss the automatic pause.
export class PadBank {
  constructor() {
    this.slots = new Map();
    this.removed = [];
  }
  read(list, now) {
    const seen = new Set();
    for (const p of list ?? []) {
      if (
        !p ||
        p.connected === false ||
        p.mapping !== "standard" ||
        !p.buttons ||
        !p.axes
      )
        continue;
      const index = p.index;
      seen.add(index);
      let pad = this.slots.get(index);
      const buttons = mask(p);
      const [lx, lz] = stick(p.axes[0], p.axes[1]);
      const [rx] = stick(p.axes[2], p.axes[3], 0.21);
      const hx = +down(buttons, 15) - down(buttons, 14),
        hz = +down(buttons, 13) - down(buttons, 12);
      const [x, z] = hx || hz ? stick(hx, hz, 0) : [lx, lz];
      if (!pad) {
        pad = {
          index,
          buttons,
          armed: false,
          direction: 0,
          repeat: 0,
          pressed: 0,
          released: 0,
          nav: 0,
          x: 0,
          z: 0,
          aim: 0,
        };
        this.slots.set(index, pad);
      }
      pad.nav = pad.pressed = pad.released = 0;
      pad.actuator = p.vibrationActuator;
      if (!pad.armed) {
        pad.buttons = buttons;
        if (!buttons && Math.max(Math.abs(x), Math.abs(z), Math.abs(rx)) < 0.22)
          pad.armed = true;
        continue;
      }
      pad.pressed = buttons & ~pad.buttons;
      pad.released = pad.buttons & ~buttons;
      pad.buttons = buttons;
      pad.x = x;
      pad.z = z;
      pad.aim = rx;
      const dir = direction(x, z);
      if (dir && (dir !== pad.direction || now >= pad.repeat)) {
        pad.nav = dir;
        pad.repeat = now + (dir === pad.direction ? 128 : 360);
      }
      pad.direction = dir;
    }
    this.removed.length = 0;
    for (const index of this.slots.keys())
      if (!seen.has(index)) {
        this.slots.delete(index);
        this.removed.push(index);
      }
    return [...this.slots.values()];
  }
  suspend() {
    for (const state of this.slots.values())
      Object.assign(state, {
        armed: false,
        x: 0,
        z: 0,
        aim: 0,
        direction: 0,
        pressed: 0,
        released: 0,
        nav: 0,
      });
  }
}
export function pulse(pad, enabled, power) {
  if (!enabled || !pad?.actuator?.playEffect) return;
  try {
    const result = pad.actuator.playEffect("dual-rumble", {
      startDelay: 0,
      duration: power > 0.76 ? 90 : 46,
      weakMagnitude: Math.min(1, power + 0.09),
      strongMagnitude: power * 0.78,
    });
    result?.catch?.(() => {});
  } catch {}
}
export const pushed = (pad, i) => down(pad.pressed, i);
export const lifted = (pad, i) => down(pad.released, i);
