import { names } from "./physics.mjs";
import { nickname } from "./friend-room.mjs";

const inRange = (v, lo, hi) => Number.isFinite(v) && v >= lo && v <= hi;
const index = (v, lo, hi) => Number.isInteger(v) && inRange(v, lo, hi);
const rulings = ["未接到", "落網", "出界", "截擊後踩入禁區"];
// A stroke crosses the network exactly once (ordered/acked by FriendRoom).
// Both clients draw themselves on the near side. Rotate world coordinates by
// 180 degrees, never reflect just x or z, so serves and sidespin agree.
export function validShot(p) {
  if (!Array.isArray(p) || p.length !== 14 || p[0] !== "shot") return false;
  const [, session, round, n, type, power, quality, x, y, z, tx, tz, px, pz] =
    p;
  if (
    !index(session, 1, 100000) ||
    !index(round, 0, 10000) ||
    !index(n, 1, 100000) ||
    !Object.hasOwn(names, type) ||
    typeof type !== "string"
  )
    return false;
  if (
    !inRange(power, 0, 1.141) ||
    !inRange(quality, 0.3, 1) ||
    !inRange(x, -6, 6) ||
    !inRange(y, 0.139, 2.4) ||
    !inRange(z, 0.05, 10) ||
    !inRange(tx, -5.2, 5.2) ||
    !inRange(tz, -8.2, 0.7) ||
    !inRange(px, -4.27, 4.27) ||
    !inRange(pz, 0.47, 8.73)
  )
    return false;
  if (
    n === 1 &&
    (!["drive", "spin"].includes(type) ||
      z < 6.7 ||
      tz >= -2.13 ||
      px * tx >= 0)
  )
    return false;
  return Math.abs(x - px) < 1.7 && Math.abs(z - pz) < 1.9;
}

export function friendBoard(history) {
  const stats = new Map();
  for (const row of history) {
    if (!Array.isArray(row) || row.length !== 4) continue;
    const [a, b, l, r] = row;
    if (
      !index(l, 0, 11) ||
      !index(r, 0, 11) ||
      l === r ||
      ![5, 7, 11].includes(Math.max(l, r))
    )
      continue;
    for (const [n, w, pts] of [
      [a, l > r, l],
      [b, r > l, r],
    ]) {
      const name = nickname(n);
      if (!name) continue;
      const entry = stats.get(name) || { name, wins: 0, matches: 0, points: 0 };
      entry.matches++;
      entry.wins += Number(w);
      entry.points += pts;
      stats.set(name, entry);
    }
  }
  return [...stats.values()].sort(
    (a, b) =>
      b.wins - a.wins || b.points - a.points || a.name.localeCompare(b.name),
  );
}

export class Duel {
  constructor(game, room, callbacks) {
    this.game = game;
    this.room = room;
    this.cb = callbacks;
    this.number = 0;
    this.inbox = [];
    this.results = [];
    this.next = false;
    this.theirNext = false;
    this.pose = null;
    this.remote = null;
    this.sincePose = 0;
  }
  get active() {
    return this.number > 0;
  }
  get localName() {
    return this.playerName(this.room.name, this.room.host);
  }
  get rivalName() {
    return this.playerName(this.room.otherName, !this.room.host);
  }
  playerName(name, host) {
    return this.room.name === this.room.otherName
      ? Array.from(name).slice(0, 8).join("") + (host ? "-主" : "-客")
      : name;
  }
  request(venue, sky, limit = 5) {
    if (!this.room.paired) return;
    if (!this.active) {
      if (this.room.host) this.launch(venue, sky, limit);
      return;
    }
    if (this.game.phase !== "done" || this.next) return;
    this.next = true;
    this.room.queue(["again", this.number]);
    this.checkAgain();
  }
  checkAgain() {
    if (this.next && this.theirNext && this.room.host)
      this.launch(this.game.venue, this.game.roomSky, this.game.limit);
    else this.cb.refresh?.();
  }
  launch(venue, sky, limit) {
    const p = ["start", this.number + 1, venue, sky, limit];
    this.room.queue(p);
    this.start(p);
  }
  start([, id, venue, sky, limit]) {
    this.number = id;
    this.next = this.theirNext = false;
    this.inbox = [];
    this.remote = null;
    this.guarded = null;
    this.pose = null;
    this.sincePose = 0;
    const m = this.game;
    m.start("friends", 1);
    m.limit = limit;
    m.venue = venue;
    m.roomSky = sky;
    m.server = Number(this.room.host === (id % 2 === 0));
    m.ready();
    this.cb.begin?.(this);
  }
  receive(p) {
    if (!Array.isArray(p) || this.room.closed) return;
    const m = this.game;
    if (p[0] === "start") {
      if (
        !this.room.host &&
        p[1] === this.number + 1 &&
        index(p[2], 0, 4) &&
        index(p[3], 0, 2) &&
        [5, 7, 11].includes(p[4]) &&
        (!this.active || (this.next && m.phase === "done"))
      )
        this.start(p);
      return;
    }
    if (!this.active || p[1] !== this.number) return;
    if (p[0] === "again") {
      if (m.over || this.inbox.some((p) => p[0] === "point")) {
        this.theirNext = true;
        this.checkAgain();
      }
      return;
    }
    if (this.inbox.length >= 8 || m.over) return;
    if (
      !validShot(p) &&
      !(p[0] === "point" && p.length === 5 && index(p[4], 0, 3))
    )
      return;
    this.inbox.push(p);
  }
  sample(p) {
    if (
      !Array.isArray(p) ||
      p.length !== 5 ||
      p[0] !== this.number ||
      p[1] !== this.game.round ||
      p[2] !== this.game.shots ||
      !inRange(p[3], -4.27, 4.27) ||
      !inRange(p[4], 0.47, 8.73)
    )
      return;
    this.remote = [-p[3], -p[4]];
  }
  event(what, m) {
    if (this.applying || !this.active) return;
    if (what === "hit") {
      this.remote = null;
      if (m.receiving) return;
      const p = [
        "shot",
        this.number,
        m.round,
        m.shots,
        m.type,
        m.power,
        m.qualityAtHit,
        m.ball.x,
        m.ball.y,
        m.ball.z,
        m.target.x,
        m.target.z,
        m.you.pos.x,
        m.you.pos.z,
      ];
      // A momentum fault is resolved locally before the other side can return.
      if (m.guard) this.guarded = p;
      else this.room.queue(p);
    }
    if (what === "point") {
      const i = rulings.indexOf(m.label);
      if (i < 0) return;
      this.room.queue([
        "point",
        this.number,
        m.round - 1,
        m.shots - Number(!!this.guarded),
        i,
      ]);
      this.guarded = null;
    }
    if (what === "done") {
      this.results.push([this.localName, this.rivalName, ...m.score]);
      if (this.results.length > 50) this.results.shift();
    }
  }
  apply(p) {
    const m = this.game;
    if (
      p[2] !== m.round ||
      m.over ||
      !(m.phase === "ready" ? m.server === 1 : m.live && !m.receiving)
    )
      return;
    if (p[0] === "point") {
      if (!m.live || p[3] !== m.shots) return;
      const reason = p[4];
      m.finish(
        reason === 0 || reason === 3,
        reason === 0
          ? "對手未接到"
          : reason === 3
            ? "對方截擊踩線"
            : rulings[reason],
      );
    } else if (p[3] === m.shots + 1) {
      const [, , , , type, power, q, x, y, z, tx, tz, px, pz] = p;
      m.phase = "playing";
      m.awaitReply = false;
      m.ball.set(-x, y, -z);
      m.cpu.pos.set(-px, 0, -pz);
      m.cpu.velocity.set(0, 0, 0);
      this.remote = null;
      m.launch(m.cpu, type, -tx, -tz, power, q, p[3] === 1);
    }
  }
  advance(dt, dx = 0, dz = 0) {
    const m = this.game;
    if (!this.room.ready || !this.active || m.phase === "done") return;
    if (m.phase !== "break" && this.inbox.length) {
      this.applying = true;
      try {
        this.apply(this.inbox.shift());
      } finally {
        this.applying = false;
      }
    }
    if (m.live) {
      const p = m.cpu;
      if (this.remote) {
        const [x, z] = this.remote;
        p.velocity
          .set((x - p.pos.x) * 12, 0, (z - p.pos.z) * 12)
          .clampLength(0, 7);
        p.pos.addScaledVector(p.velocity, dt);
        p.stride += p.velocity.length() * dt;
      } else p.velocity.set(0, 0, 0);
      this.sincePose += dt;
      if (this.sincePose > 0.15) {
        const x = Math.round(m.you.pos.x * 100) / 100,
          z = Math.round(m.you.pos.z * 100) / 100;
        if (
          !this.pose ||
          Math.hypot(x - this.pose[0], z - this.pose[1]) > 0.025
        ) {
          this.pose = [x, z];
          void this.room.send("pose", [this.number, m.round, m.shots, x, z]);
        }
        this.sincePose = 0;
      }
    }
    // Mask relay latency on the outbound arc only. The receiver always gets
    // a complete flight and uses their own clock and local contact window.
    if (!m.awaitReply || !m.live) {
      const ratio =
        m.live && !m.receiving
          ? 1 /
            (1 +
              Math.min(0.42, this.room.rtt / 1000 / Math.max(0.4, m.duration)))
          : 1;
      m.step(dt * ratio, dx, dz);
    }
    if (this.guarded && !m.guard) {
      this.room.queue(this.guarded);
      this.guarded = null;
    }
  }
}
