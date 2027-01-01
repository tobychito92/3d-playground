import { swingTime } from "./stroke.mjs";
import { challenge, dailyGain, hkDay } from "./daily.mjs";
import { academy, grade } from "./training.mjs";
import { assign, pairs } from "./pairs.mjs";
import { MathUtils, Vector3 } from "three";
import { court, fly, solve } from "./physics.mjs";
import { Opponent } from "./opponent.mjs";
import { player, PlayerControl } from "./player-control.mjs";
import { FarCourt } from "./far-court.mjs";
const { clamp } = MathUtils;
export const modes = {
  local: {
    name: "同機雙人",
    note: "每球得分，贏波一方發下一球。兩邊使用標準裝備。",
    extra: true,
  },
  daily: {
    name: "每日挑戰",
    note: "8 球有 4 球成功就過關。每球 100 分，連中同精準各加 5 分。",
    extra: true,
  },
  academy: {
    name: "球技學堂",
    note: "每課 5 球，成功 3 球過關。每次開波前都可以重播上一球。",
    extra: true,
  },
  quick: { name: "快速對戰", note: "每球得分，先取 5 分。", icon: "bolt" },
  friends: {
    name: "好友對戰",
    note: "雙方使用標準球拍，每球得分，贏波一方發球。",
    icon: "friends",
  },
  doubles: {
    name: "雙打",
    note: "兩人一組，每球得分，搶 5 分。你負責發球同接發，隊友會補位。",
    icon: "runner",
  },
  career: {
    name: "生涯巡迴賽",
    note: "每場搶 5 分，勝出晉級。",
    icon: "trophy",
  },
  singles: {
    name: "經典單打",
    note: "發球方得分，先到 11 分兼領先 2 分。",
    icon: "court",
  },
  cup: { name: "海灣盃", note: "連闖三場，每場搶 5 分。", icon: "trophy" },
  target: {
    name: "落點挑戰",
    note: "10 次回球，瞄準對面嘅彩色靶心。",
    icon: "target",
  },
  rush: {
    name: "極限救波",
    note: "3 次機會，連續接住愈來愈快嘅來球。",
    icon: "heart",
  },
};
const targets = [
  [0, 4.87, "平擊"],
  [-2.25, 5.25, "向左平擊"],
  [2.25, 4.61, "向右旋轉"],
  [0, 1.55, "吊球"],
  [2.25, 1.72, "向右吊球"],
  [-2.25, 4.37, "向左扣殺"],
  [0, 5.98, "高吊"],
  [-2.25, 1.68, "向左吊球"],
  [2.25, 5.96, "向右高吊"],
  [0, 4.2, "扣殺"],
];
export class Match extends PlayerControl {
  constructor(random = Math.random, onEvent = () => {}) {
    super();
    this.random = random;
    this.emit = onEvent;
    this.you = player(1);
    this.cpu = player(-1);
    this.cover = new Vector3();
    this.mate = player(1);
    this.wing = player(-1);
    this.bot = new Opponent(this);
    this.auto = false;
    this.runTo = new Vector3();
    this.ball = new Vector3();
    this.v = new Vector3();
    this.a = new Vector3();
    this.target = new Vector3();
    this.landing = new Vector3();
    this.start();
  }
  start(
    mode = "quick",
    level = 1,
    stage = 0,
    rallyScoring = false,
    options = {},
  ) {
    this.rallyScoring = rallyScoring;
    this.serviceOnly = false;
    this.mode = mode;
    this.online = mode === "friends";
    this.local = mode === "local";
    this.limit =
      this.local && [5, 7, 11].includes(options.limit) ? options.limit : 5;
    this.roomSky = null;
    this.reward = null;
    this.venue = null;
    this.doubles = mode === "doubles";
    this.focusSkill = false;
    this.gear = 0;
    this.training = 0;
    this.actors = this.doubles
      ? [this.you, this.cpu, this.mate, this.wing]
      : [this.you, this.cpu];
    this.mate.energy = this.wing.energy = 1;
    this.landings = [];
    this.trend = 0;
    this.guard = null;
    this.perfect = false;
    this.you.energy = this.cpu.energy = 1;
    this.lastHand = "";
    this.daily = mode === "daily";
    this.session = this.daily
      ? challenge(stage || hkDay())
      : mode === "academy"
        ? academy(stage)
        : null;
    if (this.daily) {
      this.venue = this.session.venue;
      this.roomSky = this.session.sky;
    }
    this.outcomes = [];
    this.drill = !!this.session || mode === "target" || mode === "rush";
    this.level = this.daily ? 1 : mode === "cup" ? stage : level;
    this.profile = this.level;
    this.stage = stage;
    this.score = [0, 0];
    this.server = this.drill || (this.local && options.first === 1) ? 1 : 0;
    this.round = 0;
    this.points = 0;
    this.combo = 0;
    this.lives = 3;
    this.manual = 0;
    this.stats = {
      faults: 0,
      perfects: 0,
      cpuVolleys: 0,
      blocks: 0,
      longest: 0,
      returns: 0,
      smashes: 0,
      volleys: 0,
      clean: 0,
      speed: 0,
      cpuReturns: 0,
      hits: 0,
    };
    this.over = false;
    this.label = "";
    this.won = false;
    this.clock = 0;
    this.other = this.local ? new FarCourt(this) : null;
    this.ready();
  }
  ready() {
    this.lineCall = null;
    this.around = this.postHit = false;
    this.phase = "ready";
    this.awaitReply = false;
    this.guard = null;
    this.pending = null;
    this.shots = 0;
    this.manual = 0;
    this.task = this.session?.rounds[this.round];
    this.attempt = null;
    if (this.task) this.server = this.task.serve ? 0 : 1;
    const x = (this.score[this.server] % 2 ? -1 : 1) * (this.server ? -1 : 1);
    this.you.pos.set(
      this.drill ? 0 : x * (this.server ? -1.25 : 1.24),
      0,
      this.drill ? 5.55 : this.server ? 6.24 : 7.05,
    );
    this.cpu.pos.set(
      this.drill ? 0 : x * (this.server ? 1.24 : -1.25),
      0,
      this.drill ? -5.75 : this.server ? -7.05 : -6.24,
    );
    this.bot.recover.copy(this.cpu.pos);
    this.helping = false;
    this.partnerHit = false;
    for (const [p, leader] of [
      [this.mate, this.you],
      [this.wing, this.cpu],
    ]) {
      p.lane = -Math.sign(leader.pos.x);
      p.pos.set(p.lane * 1.52, 0, 5.76 * p.side);
    }
    for (const p of this.actors) {
      p.velocity.set(0, 0, 0);
      p.swing = 0;
      p.stride = 0;
      p.volley = false;
      p.pace = 0;
      p.energy = Math.min(1, p.energy + 0.24);
      p.celebrate = 0;
    }
    this.goal =
      this.mode === "target"
        ? targets[this.round % targets.length]
        : this.task?.goal;
    if (this.task) {
      const { serve, receive, side, net } = this.task;
      if (serve) this.you.pos.set(side * 1.24, 0, 7.05);
      if (receive) {
        this.cpu.pos.set(-side * 1.24, 0, -7.05);
        this.you.pos.set(side * 1.24, 0, 6.24);
      }
      if (net) this.you.pos.set(0, 0, 2.85);
      if (this.task.atp) {
        this.you.pos.set(side * 1.38, 0, 2.76);
        this.cpu.pos.set(-side * 1.79, 0, -2.92);
      }
    }
    this.setBall();
    this.other?.ready();
  }
  setBall() {
    const p = this.server ? this.cpu : this.you;
    this.ball
      .copy(p.pos)
      .add(new Vector3(-p.side * 0.495, 0.98, -p.side * 0.26));
    this.v.set(0, 0, 0);
    this.serve = false;
    this.type = "drive";
    this.power = 0;
    this.receiving = false;
    this.bounced = false;
    this.cord = false;
  }
  get pressure() {
    if (this.drill || this.over) return "";
    const [a, b] = this.score;
    if (this.mode !== "singles")
      return Math.max(a, b) === this.limit - 1 ? "決勝分" : "";
    if (a === b && a >= 10) return "刁時";
    if (Math.max(a, b) >= 10 && (!this.sideout || this.server === +(b > a)))
      return "決勝分";
    return "";
  }
  get sideout() {
    return this.mode === "singles" && !this.rallyScoring;
  }
  get goalSize() {
    return this.task?.radius ?? [1.34, 1.06, 0.83][this.level];
  }
  get tempo() {
    if (this.local) return 0.94;
    if (this.daily) return 0.9;
    if (this.session)
      return this.receiving && this.legal && this.close
        ? this.round < 3
          ? 0.44
          : 0.62
        : 0.84;
    return this.mode === "target"
      ? 0.89
      : this.mode === "rush"
        ? Math.min(1.15, 0.82 + this.level * 0.076 + this.points * 0.017)
        : [0.84, 0.94, 1][this.level];
  }
  feed() {
    this.phase = "playing";
    this.label = "";
    if (this.task) {
      const { feed, x, z, pace, receive } = this.task;
      if (this.task.atp) this.ball.set(-this.task.side * 2.12, 1.02, -2.52);
      else if (!receive)
        this.ball.set(this.cpu.pos.x + 0.34, 1.09, this.cpu.pos.z + 0.36);
      this.launch(this.cpu, feed, x, z, pace, 1, !!receive);
      return;
    }
    const rush = this.mode === "rush";
    const high = !rush || this.points % 5 === 3;
    const type = high
      ? "lob"
      : this.points >= 5 && this.points % 4 === 1
        ? "smash"
        : this.points % 3 === 2
          ? "spin"
          : "drive";
    const x = rush
      ? (this.random() - 0.5) * Math.min(4.95, 2.5 + this.points * 0.24)
      : 0;
    this.ball.set(
      this.cpu.pos.x + 0.34,
      type === "smash" ? 2.08 : 1.09,
      this.cpu.pos.z + 0.36,
    );
    this.launch(
      this.cpu,
      type,
      x,
      rush ? 3.62 + this.random() * 1.53 : 4.42,
      rush ? Math.min(0.97, 0.18 + this.points * 0.059) : 0.14,
      1,
    );
  }
  launch(hitter, type, x, z, power, quality, serve = false) {
    const b = this.ball;
    if (this.task && hitter === this.you)
      this.attempt = { type, power, volley: !serve && !this.bounced };
    const inX = this.v.x,
      inY = this.v.y,
      inZ = this.v.z;
    hitter.volley = !serve && this.shots > 0 && !this.bounced;
    hitter.swing = swingTime;
    hitter.type = type;
    hitter.reach.subVectors(b, hitter.pos);
    this.receiving = hitter.side < 0;
    this.partnerHit = hitter === this.mate || hitter === this.wing;
    if (hitter === this.you && !serve) {
      if (this.gear === 1) power *= 1.1;
      if (this.gear === 3 && ["top", "spin", "slice"].includes(type))
        power *= 1.15;
    }
    const playerView =
      hitter === this.you ? this : hitter === this.cpu ? this.other : null;
    this.perfect =
      !!playerView &&
      !serve &&
      quality >= 0.92 &&
      playerView.pending?.left > 0.215;
    if (this.perfect) {
      power = Math.min(1.14, power + 0.14);
      playerView.stats.perfects++;
      if (this.focusSkill) hitter.energy = Math.min(1, hitter.energy + 0.065);
    }
    if (!serve) {
      const stretch = Math.abs(hitter.reach.x) > 1.05;
      hitter.energy = Math.max(
        0,
        hitter.energy - (type === "smash" ? 0.105 : stretch ? 0.09 : 0.018),
      );
      this.lastHand = stretch
        ? "飛撲"
        : hitter.side * hitter.reach.x < -0.07
          ? "反手"
          : "正手";
      if (!this.receiving) this.trend = 0.68 * this.trend + 0.32 * Math.sign(x);
      if (
        !this.bounced &&
        !this.drill &&
        (!this.online || hitter === this.you) &&
        hitter.velocity.z * hitter.side < -0.3
      )
        this.guard = { hitter, left: 0.23 };
    }
    this.shots++;
    this.lineCall = null;
    this.serve = serve;
    this.serverX = hitter.pos.x;
    this.bounced = false;
    this.around = this.postHit = false;
    this.crossed = false;
    this.cord = false;
    this.pending = null;
    this.type = type;
    this.power = power;
    this.qualityAtHit = quality;
    this.hitTime = this.clock;
    this.highCue = false;
    this.target.set(x, court.radius, z);
    this.duration = solve(
      b,
      this.target,
      this.v,
      this.a,
      type,
      power,
      quality,
      serve,
      Math.sign(x - b.x * 0.33) || hitter.side,
    );
    // The change in velocity gives the paddle's contact normal. Store it
    // on this player so follow-through and replay use the same wrist angle.
    const impulse = Math.max(2, Math.abs(inZ - this.v.z));
    hitter.faceX = clamp((hitter.side * (inX - this.v.x)) / impulse, -0.5, 0.5);
    hitter.faceY = clamp((inY - this.v.y) / impulse, -0.69, 0.55);
    hitter.pace = power;
    this.speed = Math.round(this.v.length() * 3.6);
    const s = this.stats;
    s.longest = Math.max(s.longest, this.shots);
    if (!this.receiving) {
      if (!serve) {
        s.returns++;
        if (quality > 0.92) s.clean++;
      }
      if (type === "smash") s.smashes++;
      s.speed = Math.max(s.speed, this.speed);
      if (!this.drill && !this.online && !this.local) this.bot.see();
    } else if (!this.drill) {
      if (!serve) s.cpuReturns++;
      if (this.other) {
        const away = this.other.stats;
        if (!serve) away.returns++;
        if (type === "smash") away.smashes++;
        away.speed = Math.max(away.speed, this.speed);
      } else if (!this.online) this.bot.recoverTo();
    }
    this.planRun();
    this.other?.afterHit();
    if (this.doubles) assign(this);
    this.emit("hit", this);
  }
  finish(success, reason) {
    this.phase = "break";
    if (!this.drill) {
      (success ? this.you : this.cpu).celebrate = 1;
      if (!success && reason !== "未接到") this.stats.faults++;
    }
    this.pending = null;
    this.round++;
    this.lastWon = success;
    this.label = reason;
    const old = this.server;
    this.pointServer = old;
    if (this.drill) {
      if (this.session) {
        if (this.attempt) this.attempt.around = this.around;
        const feedback = grade(
          this.task,
          this.attempt,
          this.landing,
          success ? "" : reason,
        );
        this.lastWon = !feedback;
        if (this.lastWon) {
          this.points++;
          this.stats.hits++;
        }
        const gain = this.daily ? dailyGain(this) : Number(this.lastWon);
        if (this.daily) this.session.score += gain;
        this.label = feedback || "做得好！ +" + gain;
        this.outcomes.push({
          id: this.task.id,
          ok: this.lastWon,
          feedback,
          gain,
        });
        this.over = this.round >= this.session.rounds.length;
        this.won = this.over && this.points >= (this.daily ? 4 : 3);
      } else if (this.mode === "target") {
        const [x, z] = this.goal;
        const d =
          Math.hypot(this.landing.x - x, this.landing.z + z) / this.goalSize;
        this.lastWon = success && d <= 1;
        if (this.lastWon) {
          const center = d < 0.45;
          const gain = (center ? 100 : 60) + 10 * Math.min(5, this.combo++);
          this.points += gain;
          this.stats.hits++;
          this.label = (center ? "靶心" : "命中") + "  +" + gain;
        } else {
          this.combo = 0;
          if (success) this.label = "偏離目標";
        }
        this.over = this.round === targets.length;
      } else {
        if (success) {
          this.points++;
          this.label = "救波成功";
        } else this.lives--;
        this.over = this.lives === 0;
      }
    } else {
      const winner = success ? 0 : 1;
      this.serviceOnly = this.sideout && old !== winner;
      if (!this.serviceOnly) this.score[winner]++;
      if (this.mode !== "quick") this.server = winner;
      const [a, b] = this.score;
      this.over =
        this.mode === "singles"
          ? Math.max(a, b) >= 11 && Math.abs(a - b) >= 2
          : Math.max(a, b) >= this.limit;
      this.won = this.over && success;
      this.label = reason;
    }
    this.hold = this.session
      ? 1.55
      : this.mode === "rush" && success
        ? 0.43
        : this.drill
          ? 0.94
          : 0.96;
    this.other?.sync();
    this.emit("point", this);
  }
  step(dt, dx = 0, dz = 0, dx2 = 0, dz2 = 0) {
    this.clock += dt;
    for (const p of this.actors) p.celebrate = Math.max(0, p.celebrate - dt);
    for (const p of this.actors) p.swing = Math.max(0, p.swing - dt);
    if (this.phase === "break") {
      this.hold -= dt;
      if (this.hold <= 0) {
        if (this.over) {
          this.phase = "done";
          this.other?.sync();
          this.emit("done", this);
        } else if (this.drill && !this.session) {
          const old = this.you.pos.clone();
          this.ready();
          if (this.mode === "rush" && this.lastWon) this.you.pos.copy(old);
          this.feed();
        } else this.ready();
      }
      return;
    }
    if (!this.live) return;
    for (const p of this.actors)
      p.energy = clamp(
        p.energy +
          dt *
            (p.velocity.length() > 3.85 ? -0.093 : 0.045) *
            (p === this.you
              ? p.velocity.length() > 3.85
                ? 1 - this.training * 0.08
                : 1 + this.training * 0.18
              : 1),
        0,
        1,
      );
    this.assist(dt, dx, dz);
    this.other?.move(dt, dx2, dz2);
    const cord = this.cord,
      event = fly(this, dt);
    if (!cord && this.cord) this.emit("cord", this);
    if (event === "out" && !this.receiving)
      this.landings.push([this.ball.x, this.ball.z, false]);
    if (this.online && !this.receiving && event && event !== "bounce") {
      this.guard = null;
      this.awaitReply = true;
      return;
    }
    if (event === "net" || event === "out")
      return this.finish(
        this.receiving,
        event === "net"
          ? this.postHit && !this.online
            ? "撞柱"
            : "落網"
          : "出界",
      );
    if (event === "second")
      return this.finish(
        !this.receiving,
        this.receiving ? "未接到" : "對手未接到",
      );
    if (event === "bounce") {
      if (!this.receiving)
        this.landings.push([this.landing.x, this.landing.z, true]);
      this.emit("bounce", this);
      if (this.drill && !this.receiving) return this.finish(true, "");
    }
    if (this.doubles) pairs(this, dt);
    else if (!this.drill && !this.online && !this.local) this.bot.update(dt);
    if (this.guard) {
      const g = this.guard,
        p = g.hitter;
      if (Math.abs(p.pos.z) <= court.kitchen + 0.06)
        return this.finish(p.side < 0, "截擊後踩入禁區");
      if ((g.left -= dt) <= 0 || p.velocity.z * p.side >= 0) this.guard = null;
    }
    this.consumePending(dt);
    if (this.other) {
      this.other.sync();
      this.other.consumePending(dt);
    }
  }
}
