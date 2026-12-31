import { Vector3, MathUtils } from "three";
const { clamp } = MathUtils;
const gravity = 9.8,
  floor = 0.105;
export const names = {
  drive: "平擊",
  smash: "扣殺",
  drop: "吊球",
  spin: "旋轉球",
};
export const colors = {
  drive: 0xdeff36,
  smash: 0xff6835,
  drop: 0x60efff,
  spin: 0xdf8bff,
};
const player = () => ({
  pos: new Vector3(),
  swing: 0,
  type: "drive",
  reach: new Vector3(),
});
export class Match {
  constructor(random = Math.random) {
    this.random = random;
    this.you = player();
    this.cpu = player();
    this.ball = new Vector3();
    this.v = new Vector3();
    this.target = new Vector3();
    this.score = [0, 0];
    this.ready("");
  }
  ready(label) {
    this.label = label;
    this.live = false;
    this.pending = null;
    this.shots = 0;
    this.you.pos.set(1.16, 0, 7.05);
    this.cpu.pos.set(-1.3, 0, -5.65);
    this.you.swing = this.cpu.swing = 0;
    this.ball.set(0.665, 0.98, 6.79);
    this.type = "drive";
    this.power = 0;
    this.receiving = false;
    this.bounced = false;
    this.notice = "";
  }
  point(won) {
    this.score[won ? 0 : 1]++;
    this.over = this.score.includes(5);
    this.ready(
      this.over
        ? won
          ? "你贏咗！"
          : "電腦勝出"
        : won
          ? "好波！  +1"
          : "電腦  +1",
    );
  }
  input(type, power, aim) {
    if (this.over) {
      this.score = [0, 0];
      this.over = false;
      this.ready("");
      return;
    }
    if (!this.live) {
      this.live = true;
      this.launch(
        this.you,
        type === "spin" ? "spin" : "drive",
        -1.6,
        -4.8,
        1.31 - 0.25 * power,
        power,
      );
    } else if (this.receiving) this.pending = { type, power, aim, left: 0.36 };
  }
  launch(hitter, type, x, z, t, power) {
    const b = this.ball;
    hitter.swing = 0.4;
    hitter.type = type;
    hitter.reach.subVectors(b, hitter.pos);
    this.receiving = hitter === this.cpu;
    this.shots++;
    this.bounced = false;
    this.type = type;
    this.pending = null;
    this.power = power;
    this.notice = "";
    this.target.set(x, floor, z);
    // Solve the arc for the chosen landing point and allow clearance for the ball.
    const f = b.z / (b.z - z);
    if (f > 0 && f < 1) {
      const clear = type === "smash" ? 1.07 : 1.14;
      t = Math.max(
        t,
        Math.sqrt(
          Math.max(0, clear - b.y * (1 - f) - floor * f) /
            (gravity * 0.5 * f * (1 - f)),
        ),
      );
    }
    this.curve = type === "spin" ? Math.sign(x || 1) * (5.7 + power * 2) : 0;
    this.v.subVectors(this.target, b).divideScalar(t);
    this.v.y += (gravity * t) / 2;
    this.v.x -= (this.curve * t) / 2;
    this.delay = type === "spin" ? 0.42 : type === "smash" ? 0.25 : 0.135;
  }
  get legal() {
    return (
      this.receiving &&
      (this.bounced || (this.shots > 2 && this.you.pos.z > 2.13))
    );
  }
  get close() {
    const b = this.ball,
      p = this.you.pos;
    return (
      b.z > 0 &&
      Math.abs(b.x - p.x) < 1.24 &&
      Math.abs(b.z - p.z + 0.36) < 1.2 &&
      b.y < 2.36
    );
  }
  get canSmash() {
    return this.legal && this.close && this.ball.y >= 1.04;
  }
  returnShot() {
    let { type, power, aim } = this.pending;
    const p = this.you.pos;
    const low = type === "smash" && !this.canSmash;
    if (low) type = "drive";
    let x = clamp(Math.abs(aim) > 0.2 ? aim * 2.78 : -p.x * 0.76, -2.8, 2.8);
    if (type === "spin" && Math.abs(x) < 0.8) x = x < 0 ? -1.65 : 1.65;
    const [z, t] = {
      drive: [-4.6 - power * 1.2, 1.21 - 0.34 * power],
      drop: [-1.32 - power * 0.72, 1.38 - 0.18 * power],
      spin: [-4.25 - power * 0.9, 1.17 - 0.24 * power],
      smash: [-4.05 - power, 0.76 - 0.2 * power],
    }[type];
    this.launch(this.you, type, x, z, t, power);
    if (low) this.notice = "低波 · 平擊";
  }
  step(dt, dx, dz) {
    if (!this.live) return;
    const p = this.you.pos,
      q = this.cpu.pos,
      b = this.ball,
      v = this.v;
    const speed = (5.9 * dt) / Math.max(1, Math.hypot(dx, dz));
    p.x = clamp(p.x + dx * speed, -4, 4);
    p.z = clamp(p.z + dz * speed, 0.65, 8.4);
    this.delay -= dt;
    const tx = this.receiving ? 0 : this.target.x,
      tz = this.receiving ? -4.9 : this.target.z - 0.48;
    let mx = tx - q.x,
      mz = tz - q.z;
    const rate = this.receiving
      ? 1.9
      : Math.max(1.65, 3.45 - this.shots * 0.21);
    const move =
      this.delay > 0
        ? 0
        : Math.min(1, (rate * dt) / Math.max(0.001, Math.hypot(mx, mz)));
    q.x += mx * move;
    q.z += mz * move;
    const last = b.z;
    b.addScaledVector(v, dt);
    b.y -= (gravity * dt * dt) / 2;
    b.x += (this.curve * dt * dt) / 2;
    v.y -= gravity * dt;
    v.x += this.curve * dt;
    if (last * b.z <= 0 && b.y < 1.01) return this.point(this.receiving);
    if (b.y <= floor) {
      if (this.bounced) return this.point(!this.receiving);
      if (Math.abs(b.x) > 3.06 || Math.abs(b.z) > 6.71)
        return this.point(this.receiving);
      this.bounced = true;
      b.y = floor;
      v.y *= -{ smash: 0.39, drop: 0.49, spin: 0.59, drive: 0.69 }[this.type];
      v.x = v.x * 0.58 + this.curve * 0.26;
      this.curve = 0;
      v.z *= this.type === "drop" ? 0.34 : 0.61;
    }
    if (
      !this.receiving &&
      this.bounced &&
      Math.abs(b.z - q.z) < 1.03 &&
      Math.abs(b.x - q.x) < 1.01 &&
      b.y > 0.38 &&
      b.y < 1.95
    ) {
      const high = this.shots % 4 === 1 || this.type === "drop";
      this.launch(
        this.cpu,
        "drive",
        (this.random() - 0.5) * 4.6,
        4.35 + this.random() * 1.05,
        high ? 1.54 : 1.22,
        0,
      );
    } else if (this.pending) {
      this.pending.left -= dt;
      if (this.pending.left <= 0) this.pending = null;
      else if (
        this.close &&
        this.legal &&
        (this.canSmash ||
          this.pending.type !== "smash" ||
          this.pending.left < 0.04 ||
          v.y < 0)
      )
        this.returnShot();
    }
  }
}
