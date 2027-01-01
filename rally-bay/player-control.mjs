import { MathUtils, Vector3 } from "three";
import { court, fly, forecast, clearsOutside } from "./physics.mjs";
import { contact, move, permitted } from "./opponent.mjs";
const { clamp } = MathUtils;

export function player(side) {
  return {
    pos: new Vector3(),
    velocity: new Vector3(),
    side,
    swing: 0,
    type: "drive",
    reach: new Vector3(),
    stride: 0,
    volley: false,
    pace: 0,
    faceX: 0,
    faceY: 0,
  };
}

// Input, footwork, strike windows and aim are identical for both human
// players. The second player reads a rotated view of the same simulation.
export class PlayerControl {
  get live() {
    return this.phase === "playing";
  }
  get legal() {
    return (
      this.live &&
      this.receiving &&
      (this.drill
        ? this.bounced ||
          (!this.task?.receive &&
            !this.task?.atp &&
            this.you.pos.z > court.kitchen + 0.06)
        : permitted(this, this.you.pos))
    );
  }
  get quality() {
    return contact(
      this.you.pos,
      this.ball,
      1,
      (this.gear === 2 ? 0.1 : 0) +
        (this.pending &&
        this.you.energy > 0.32 &&
        this.you.velocity.length() > 3.6
          ? 0.42
          : 0.12),
    );
  }
  get close() {
    return this.quality > 0;
  }
  outsideTarget(power = 0) {
    return {
      x: Math.sign(this.ball.x) * (2.79 + 0.055 * power),
      z: -5.86 - 0.33 * power,
    };
  }
  get aroundReady() {
    return (
      this.receiving &&
      this.bounced &&
      this.ball.y < 1.07 &&
      this.legal &&
      this.close &&
      clearsOutside(this.ball, this.outsideTarget())
    );
  }
  get canSmash() {
    return this.legal && this.close && this.ball.y >= 1.18;
  }
  input(type = "drive", power = 0, aim = 0) {
    if (this.phase === "ready") {
      if ((this.online || this.local) && this.server) return;
      this.phase = "playing";
      this.label = "";
      if (this.drill && !this.task?.serve) {
        this.feed();
        return;
      }
      const cpu = this.server === 1;
      const hitter = cpu ? this.cpu : this.you;
      const side = -Math.sign(hitter.pos.x);
      const width = cpu
        ? 1.14 + this.random() * 1.32
        : clamp(1.65 + side * aim * 0.94, 0.57, 2.73);
      if (cpu) power = 0.28 + this.random() * 0.48;
      this.launch(
        hitter,
        cpu
          ? this.random() < 0.33
            ? "spin"
            : "drive"
          : type === "spin"
            ? "spin"
            : "drive",
        side * width,
        -hitter.side * (4.56 + power * 1.34),
        power,
        1,
        true,
      );
      return;
    }
    if (this.live && this.receiving)
      this.pending = { type, power, aim, left: 0.34 };
  }
  planRun() {
    const type = this.type;
    if (this.receiving) {
      this.contactTime = this.clock + this.duration;
      const future = forecast(this);
      // Follow the first playable bounce, or hold at the kitchen line for a volley.
      const stay =
        !this.task?.atp &&
        (this.you.pos.z < 3.95 || type === "lob") &&
        (this.shots > 2 || this.drill);
      this.runTo.set(this.target.x, 0, this.target.z + 0.89);
      for (let i = 0; i < 125; i++) {
        const event = fly(future, 0.024),
          b = future.ball;
        if (event && event !== "bounce") break;
        if (
          (stay && b.z >= 2.23 && b.y < 1.87 && !future.bounced) ||
          (future.bounced && b.y > 0.32)
        ) {
          this.contactTime = this.clock + (i + 1) * 0.024;
          this.highCue = b.y > 1.36;
          this.runTo.set(b.x, 0, b.z + (future.bounced ? 0.78 : 0.69));
          break;
        }
      }
      this.runTo.z = clamp(this.runTo.z, 1.26, 8.28);
      this.runTo.x = clamp(this.runTo.x, -3.72, 3.72);
    } else
      this.runTo.set(
        this.drill ? 0 : this.target.x * 0.15,
        0,
        this.drill
          ? 5.55
          : this.serve
            ? 6.26
            : this.you.pos.z < 3.98
              ? 2.75
              : 4.78,
      );
  }
  // Player aim is separate from e.g. AI aim and the assisted pre-serve.
  aim(type, power, direction) {
    if (
      type === "drive" &&
      (Math.abs(direction) <= 0.17 || direction * this.ball.x > 0) &&
      this.aroundReady
    )
      return this.outsideTarget(power);
    const p = this.you.pos;
    if (type === "drop" && !this.drill && p.z < 3.45) type = "dink";
    const neutral = this.drill
      ? 0
      : this.auto
        ? -Math.sign(this.cpu.pos.x || 1) * (0.9 + power * 1.26)
        : -p.x * 0.57;
    const x =
      Math.abs(direction) > 0.17
        ? direction * (this.mode === "target" ? 2.25 : 2.52 + 0.29 * power)
        : neutral;
    const z = {
      top: 4.83 + power * 1.24,
      slice: 3.4 + power * 1.24,
      dink: 1.05 + power * 0.56,
      drive: 4.72 + power * 1.33,
      smash: 4.24 + power * 1.14,
      drop: 1.42 + power * 0.64,
      spin: 4.5 + power * 1.06,
      lob: 5.63 + power * 0.65,
    }[type];
    return { x: clamp(x, -2.82, 2.82), z: -z };
  }
  returnShot() {
    let { type, power, aim } = this.pending;
    const q = this.quality;
    if (type === "drop" && !this.drill && this.you.pos.z < 3.45) type = "dink";
    power *= 0.82 + 0.18 * this.you.energy;
    if (type === "smash" && !this.canSmash) type = "drive";
    if (!this.bounced) this.stats.volleys++;
    let { x, z } = this.aim(type, power, aim);
    const error = Math.max(0, 0.87 - q) * (0.38 + power * 1.28);
    const noise = this.task?.noise;
    x += error * ((noise?.[0] ?? this.random()) * 2 - 1);
    z += error * ((noise?.[1] ?? this.random()) * 2 - 1);
    this.launch(this.you, type, x, z, power * (0.72 + 0.28 * q), q);
  }
  assist(dt, dx, dz) {
    // A short adjustment for a buffered swing. Directional movement remains
    // in the player's control; never warp a player to the predicted landing.
    const p = this.you.pos,
      b = this.ball;
    if (Math.hypot(dx, dz) > 0.12) this.manual = 0.16;
    else this.manual -= dt;
    if (this.auto && this.manual <= 0) {
      const tx = this.runTo.x - p.x,
        tz = this.runTo.z - p.z;
      const d = Math.hypot(tx, tz);
      const speed = Math.min(
        this.receiving ? 5.16 : 3.17,
        d * 10,
        Math.sqrt(2 * 32 * d),
      );
      move(
        this.you,
        tx / Math.max(0.001, d),
        tz / Math.max(0.001, d),
        speed,
        32,
        dt,
      );
      return;
    }
    if (
      this.pending &&
      !this.close &&
      Math.hypot(dx, dz) < 0.12 &&
      b.z > p.z - 2.05
    ) {
      dx = clamp((b.x - p.x) * 0.83, -0.87, 0.87);
      dz = clamp((b.z + 0.53 - p.z) * 0.78, -0.78, 0.78);
    }
    move(this.you, dx, dz, 6.08, 39, dt);
  }
  consumePending(dt) {
    if (this.pending) {
      this.pending.left -= dt;
      if (this.legal && this.close) {
        const rising = this.v.y > 0.18,
          front = this.you.pos.z - this.ball.z;
        const last = this.pending.left < 0.035 || front < 0.06;
        const low = rising && this.ball.y < 0.34 && front > 0.32;
        const waitHigh =
          this.pending.type === "smash" && !this.canSmash && rising;
        if (
          last ||
          (!low &&
            !waitHigh &&
            (this.quality > 0.87 ||
              front < 0.68 ||
              (this.ball.y < 0.38 && !rising)))
        )
          this.returnShot();
      }
      if (this.pending?.left <= 0) {
        this.pending = null;
        this.emit("miss", this);
      }
    }
  }
}
