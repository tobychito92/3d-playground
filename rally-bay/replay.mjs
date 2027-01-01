import { Vector3, MathUtils } from "three";

const actor = () => ({
  pos: new Vector3(),
  velocity: new Vector3(),
  reach: new Vector3(),
});
const frame = () => ({
  you: actor(),
  cpu: actor(),
  ball: new Vector3(),
  target: new Vector3(),
  landing: new Vector3(),
});

function pose(out, a, b, t) {
  out.pos.lerpVectors(a.pos, b.pos, t);
  out.velocity.lerpVectors(a.velocity, b.velocity, t);
  out.side = a.side;
  out.type = a.type;
  out.stride = MathUtils.lerp(a.stride, b.stride, t);
  out.volley = a.volley;
  out.pace = a.pace;
  out.faceX = a.faceX;
  out.faceY = a.faceY;
  out.reach.copy(a.reach);
  out.swing = b.swing > a.swing ? a.swing : MathUtils.lerp(a.swing, b.swing, t);
}
const fields = [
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
  "serve",
  "perfect",
  "lastHand",
  "cord",
  "around",
  "postHit",
  "label",
  "lastWon",
  "serviceOnly",
];
function blend(out, a, b, t = 0) {
  for (const key of fields) out[key] = a[key];
  out.ball.lerpVectors(a.ball, b.ball, t);
  out.target.copy(a.target);
  out.landing.copy(a.landing);
  if (a.doubles) {
    pose((out.mate ??= actor()), a.mate, b.mate, t);
    pose((out.wing ??= actor()), a.wing, b.wing, t);
  }
  pose(out.you, a.you, b.you, t);
  pose(out.cpu, a.cpu, b.cpu, t);
  return out;
}

// Frames are immutable after capture. A completed clip shares its samples with
// the recording until the next serve. No second copy of every pose is needed.
export class Replay {
  constructor(capacity = 2048) {
    this.capacity = Math.max(3, Math.floor(capacity));
    this.view = frame();
    this.clear();
  }
  clear() {
    this.frames = [];
    this.contacts = new Map();
    this.last = -1;
    this.active = false;
    this.cursor = 0;
    this.marks = [];
    this.interval = 1 / 60;
    this.duration = 0;
    this.elapsed = 0;
  }
  get n() {
    return this.frames.length;
  }
  at(i) {
    return this.frames[i];
  }
  // On unusually long rallies, reduce the density of interpolated samples
  // rather than throwing away the serve. Preserve turns at hits, bounces,
  // and net contacts in preference to redundant positions in free flight.
  compact() {
    const candidates = [];
    for (let i = 1; i < this.n - 1; i++) {
      const a = this.at(i - 1),
        b = this.at(i);
      const rank =
        a.shots !== b.shots
          ? 3
          : a.bounced !== b.bounced || a.cord !== b.cord
            ? 2
            : i % 2
              ? 0
              : 1;
      candidates.push({ i, rank });
    }
    candidates.sort((a, b) => a.rank - b.rank);
    const omit = new Set(
      candidates.slice(0, Math.max(1, Math.floor(this.n / 3))).map((c) => c.i),
    );
    this.frames = this.frames.filter((_, i) => !omit.has(i));
    const kept = new Set(this.frames.map((f) => f.shots));
    kept.add(this.at(this.n - 1).shots + 1);
    for (const id of this.contacts.keys())
      if (!kept.has(id)) this.contacts.delete(id);
    this.interval = Math.min(0.125, this.interval * 1.67);
  }
  add(m, force = false) {
    if (m.clock < this.last || (!force && m.clock - this.last < this.interval))
      return;
    // A first bounce can share a tick with the next hit. Keep the
    // measured position even if that sample is replaced or decimated.
    if (m.lineCall && !this.contacts.has(m.shots)) {
      const c = m.lineCall;
      this.contacts.set(m.shots, {
        clock: m.clock - c.delay,
        call: { ...c },
        point: new Vector3(c.x, m.landing.y, c.z),
      });
    }
    // A bounce and point may occur in the same physics substep.
    if (m.clock === this.last && this.n) this.frames.pop();
    if (this.n === this.capacity) this.compact();
    const sample = blend(frame(), m, m);
    if (sample.goal) sample.goal = Array.from(sample.goal);
    this.frames.push(sample);
    this.last = m.clock;
  }
  snapshot() {
    if (this.n < 2 || this.last <= this.at(0).clock) return null;
    const copy = new Replay(this.capacity);
    copy.frames = this.frames.slice();
    copy.contacts = new Map(this.contacts);
    copy.last = this.last;
    copy.interval = this.interval;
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
    this.marks = [];
    let mark;
    for (let i = 0; i < this.n; i++) {
      const f = this.at(i),
        time = f.clock - this.at(0).clock;
      if (!mark || mark.shots !== f.shots) {
        mark = {
          time,
          shots: f.shots,
          receiving: f.receiving,
          start: i,
          end: i,
          bounce: null,
        };
        this.marks.push(mark);
      }
      if (f.bounced && mark.bounce == null)
        mark.bounce = { time, point: f.landing };
      if (f.around) mark.around = true;
      if (f.postHit) mark.postHit = true;
      mark.end = i;
    }
    for (const [i, mark] of this.marks.entries()) {
      const hit = this.contacts.get(mark.shots);
      if (!hit) continue;
      const last = this.marks[i + 1]?.time;
      const time = Math.max(
        mark.time,
        Math.min(
          last === undefined ? this.duration : last - 1e-6,
          hit.clock - this.at(0).clock,
        ),
      );
      mark.bounce = { time, point: hit.point };
      mark.call = hit.call;
    }
    return true;
  }
  get markIndex() {
    return this.markAt(this.elapsed);
  }
  markAt(time) {
    let lo = 0,
      hi = this.marks.length;
    while (lo + 1 < hi) {
      const mid = (lo + hi) >> 1;
      if (this.marks[mid].time <= time + 1e-8) lo = mid;
      else hi = mid;
    }
    return lo;
  }
  seek(time) {
    this.playing = false;
    this.elapsed = MathUtils.clamp(time, 0, this.duration);
  }
  jump(direction) {
    const i = this.markIndex;
    if (direction < 0) {
      const rewind = this.elapsed - this.marks[i].time > 0.22;
      this.seek(this.marks[rewind ? i : Math.max(i - 1, 0)].time);
    } else this.seek(this.marks[i + 1]?.time ?? this.duration);
  }
  read(t) {
    const clock = this.at(0).clock + MathUtils.clamp(t, 0, this.duration);
    // A small tolerance lets time offsets return precisely to their own hit.
    let lo = 0,
      hi = this.n;
    while (lo + 1 < hi) {
      const mid = (lo + hi) >> 1;
      if (this.at(mid).clock <= clock + 1e-8) lo = mid;
      else hi = mid;
    }
    this.cursor = lo;
    const a = this.at(lo),
      b = this.at(Math.min(lo + 1, this.n - 1));
    const f =
      a === b
        ? 0
        : MathUtils.clamp((clock - a.clock) / (b.clock - a.clock), 0, 1);
    const v = blend(this.view, a, b, f);
    v.clock = clock;
    // Rebuild the last fraction of this flight from the recording. A seek
    // must not draw a trail connecting two unrelated points in the rally.
    const mark = this.marks[this.markAt(t)];
    v.trail ??= [];
    v.trail.length = 0;
    if (mark) {
      v.strike = this.at(mark.start);
      v.impact = mark.bounce && mark.bounce.time <= t ? mark.bounce : null;
      v.bounceAge = v.impact ? t - v.impact.time : Infinity;
      if (v.impact && v.bounceAge < 1e-7 && mark.call)
        v.ball.copy(v.impact.point);
      for (let i = lo; i >= mark.start && clock - this.at(i).clock < 0.16; i--)
        v.trail.push(this.at(i));
      v.trail.reverse();
    }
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
