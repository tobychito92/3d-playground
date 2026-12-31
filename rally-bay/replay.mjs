import { Vector3, MathUtils } from "three";
const actor = () => ({
  pos: new Vector3(),
  velocity: new Vector3(),
  reach: new Vector3(),
});
const frame = () => ({
  mate: actor(),
  wing: actor(),
  you: actor(),
  cpu: actor(),
  ball: new Vector3(),
  target: new Vector3(),
});
function pose(out, a, b, t) {
  out.pos.lerpVectors(a.pos, b.pos, t);
  out.velocity.lerpVectors(a.velocity, b.velocity, t);
  out.side = a.side;
  out.type = a.type;
  out.reach.copy(a.reach);
  out.swing = b.swing > a.swing ? a.swing : MathUtils.lerp(a.swing, b.swing, t);
}
function blend(out, a, b, t = 0) {
  for (const key of [
    "doubles",
    "partnerHit",
    "phase",
    "clock",
    "server",
    "mode",
    "level",
    "stage",
    "type",
    "receiving",
    "drill",
    "bounced",
    "live",
    "goal",
    "goalSize",
    "speed",
    "shots",
  ])
    out[key] = a[key];
  out.ball.lerpVectors(a.ball, b.ball, t);
  out.target.copy(a.target);
  if (a.doubles) {
    pose(out.mate, a.mate, b.mate, t);
    pose(out.wing, a.wing, b.wing, t);
  }
  pose(out.you, a.you, b.you, t);
  pose(out.cpu, a.cpu, b.cpu, t);
  return out;
}
// Record poses, not pixels or a second run of the AI. The fixed-size ring
// contains just this rally, ending at the actual point of contact or landing.
export class Replay {
  constructor(capacity = 324) {
    this.ring = Array.from({ length: capacity }, frame);
    this.view = frame();
    this.clear();
  }
  clear() {
    this.n = 0;
    this.first = 0;
    this.last = -1;
    this.active = false;
    this.cursor = 0;
  }
  at(i) {
    return this.ring[(this.first + i) % this.ring.length];
  }
  add(m, force = false) {
    if (!force && m.clock - this.last < 1 / 60) return;
    if (this.n === this.ring.length) {
      this.first = (this.first + 1) % this.ring.length;
      this.n--;
    }
    blend(this.at(this.n++), m, m);
    this.last = m.clock;
  }
  snapshot() {
    if (this.n < 2 || this.last <= this.at(0).clock) return null;
    const copy = new Replay(this.n);
    for (let i = 0; i < this.n; i++) copy.add(this.at(i), true);
    return copy;
  }
  start() {
    if (this.n < 2 || this.last <= this.at(0).clock) return false;
    this.active = true;
    this.speed = 0.5;
    this.duration = this.last - this.at(0).clock;
    this.elapsed = 0;
    this.cursor = 0;
    this.playing = true;
    return true;
  }
  read(t) {
    const clock = this.at(0).clock + MathUtils.clamp(t, 0, this.duration);
    while (this.cursor > 0 && this.at(this.cursor).clock > clock) this.cursor--;
    while (this.cursor + 1 < this.n && this.at(this.cursor + 1).clock <= clock)
      this.cursor++;
    const a = this.at(this.cursor),
      b = this.at(Math.min(this.cursor + 1, this.n - 1));
    const f = a === b ? 0 : (clock - a.clock) / (b.clock - a.clock);
    const v = blend(this.view, a, b, f);
    v.clock = clock;
    return v;
  }
  tick(dt) {
    if (this.playing) this.elapsed += dt * this.speed;
    if (this.elapsed >= this.duration) {
      this.elapsed = this.duration;
      this.playing = false;
    }
    return this.read(this.elapsed);
  }
}
