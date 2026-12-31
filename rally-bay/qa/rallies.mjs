// A reproducible one-swing-per-return player. Use an independent random
// stream for player input so AI changes don't affect the serve or reaction.
import { seed } from "../benchmark.mjs";
import { Match } from "../match.mjs";
const count = Number(process.argv[2] || 120);
const dt = 1 / 160;
const tactics = {
  gentle: {
    reaction: 0.23,
    jitter: 0.11,
    power: 0.07,
    direction: "auto",
    type: "drive",
  },
  steady: {
    reaction: 0.17,
    jitter: 0.065,
    power: 0.45,
    direction: "auto",
    type: "drive",
  },
  same: {
    reaction: 0.14,
    jitter: 0.05,
    power: 0.84,
    direction: "right",
    type: "drive",
  },
  angle: {
    reaction: 0.11,
    jitter: 0.04,
    power: 0.91,
    direction: "wide",
    type: "smash",
  },
  mixed: {
    reaction: 0.15,
    jitter: 0.08,
    power: 0.72,
    direction: "varied",
    type: "mix",
  },
};
console.log(
  "level player win% serve-return% miss% ai-fault% block% smashes cpu-smash% avg p90 timed-out",
);
for (let level = 0; level < 3; level++)
  for (const [name, ops] of Object.entries(tactics)) {
    const stats = {
      points: 0,
      total: 0,
      serves: 0,
      smash: 0,
      blocks: 0,
      fault: 0,
      misses: 0,
      counters: 0,
      returns: 0,
      hand: 0,
      stalled: 0,
    };
    const shots = [];
    for (let i = 0; i < count; i++) {
      let elapsed = 0,
        press = null,
        overhead = false,
        received = -1;
      const user = seed((i + 1) * 127);
      const m = new Match(seed((i + 1) * 11003), (e, m) => {
        if (e === "hit" && m.receiving) {
          stats.returns++;
          if (overhead) stats.blocks++;
          if (m.shots === 2) stats.serves++;
          if (m.type === "smash") stats.counters++;
        } else if (e === "hit" && !m.receiving) {
          overhead = m.type === "smash";
          if (overhead) stats.smash++;
          if (!m.serve) stats.hand++;
        }
      });
      m.start("quick", level);
      m.auto = true;
      m.score[0] = i % 2;
      m.ready();
      if (process.env.PROFILE !== undefined)
        m.profile = Number(process.env.PROFILE);
      m.input(
        i % 3 === 1 ? "spin" : "drive",
        ops.power * (0.7 + 0.3 * user()),
        i % 5 === 0 ? 0.82 : i % 5 === 1 ? -0.82 : 0,
      );
      for (let t = 0; t < 16000 && m.live; t++) {
        if (
          m.receiving &&
          received !== m.shots &&
          m.legal &&
          m.close &&
          press === null
        )
          press = elapsed + ops.reaction + (user() - 0.5) * ops.jitter * 2;
        if (press !== null && elapsed >= press) {
          const aim =
            ops.direction === "wide"
              ? -Math.sign(m.cpu.pos.x || 1)
              : ops.direction === "varied"
                ? (user() - 0.5) * 2
                : ops.direction === "right"
                  ? 1
                  : 0;
          const type =
            ops.type === "mix"
              ? ["slice", "top", "drop", "spin", "lob", "drive"][
                  Math.floor(user() * 6)
                ]
              : "drive";
          m.input(
            m.canSmash && ["smash", "mix"].includes(ops.type) ? "smash" : type,
            ops.power,
            aim,
          );
          press = null;
          received = m.shots;
        }
        m.step(dt);
        elapsed += dt / m.tempo;
      }
      if (m.live) {
        stats.stalled++;
        continue;
      }
      if (m.label === "未接到") stats.misses++;
      if (m.lastWon) {
        stats.points++;
        if (m.label !== "對手未接到") stats.fault++;
      }
      stats.total++;
      shots.push(m.shots);
    }
    shots.sort((a, b) => a - b);
    const pc = (x, total = stats.total) =>
      Math.round((100 * x) / Math.max(total, 1));
    console.log(
      [
        level,
        name,
        pc(stats.points),
        pc(stats.serves, count),
        pc(stats.misses, count),
        pc(stats.fault),
        pc(stats.blocks, stats.smash),
        stats.smash,
        pc(stats.counters, stats.returns),
        (shots.reduce((a, b) => a + b, 0) / shots.length).toFixed(1),
        shots[Math.floor(0.9 * shots.length)],
        stats.stalled,
      ].join("\t"),
    );
  }
