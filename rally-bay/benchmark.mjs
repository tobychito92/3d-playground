import { Match } from "./match.mjs";
import { forecast, fly } from "./physics.mjs";
export function seed(n) {
  return () => {
    n = (n * 16807) % 2147483647;
    return n / 2147483647;
  };
}
// Fixed test matrix. The CPU starts at rest, 4.9 m behind the net. We
// count a successful return if the reply clears the net and would land in
// bounds without interference. Do not confuse these trials with win rates.
export function trial(type, power, aim, level = 1, rand = seed(973)) {
  let dinks = 0,
    got = 0,
    total = 0,
    volley = 0,
    inBounds = 0;
  for (let x of [-2, -1, 0, 1, 2])
    for (let z of [2.8, 4, 5.5, 6.7])
      for (let y of [1.2, 1.6, 1.9]) {
        const m = new Match(rand);
        m.start("quick", level);
        m.phase = "playing";
        m.shots = 2;
        m.receiving = true;
        m.bounced = true;
        m.cpu.pos.set(0, 0, -4.9);
        m.bot.recover.copy(m.cpu.pos);
        m.you.pos.set(x, 0, z + 0.35);
        m.ball.set(x, y, z);
        m.pending = { type, power, aim, left: 0.35 };
        m.returnShot();
        if (type === "drop" && m.type === "dink" && m.you.pos.z < 3.45) dinks++;
        else if (m.type !== type) throw Error("Unexpected shot substitution");
        for (let i = 0; i < 1000 && m.live && !m.receiving; i++)
          m.step(0.005, 0, 0);
        total++;
        if (m.receiving) {
          got++;
          volley += m.stats.cpuVolleys;
          const copy = forecast(m);
          for (let i = 0; i < 300; i++) {
            const event = fly(copy, 0.01);
            if (event) {
              if (event === "bounce") inBounds++;
              break;
            }
          }
        }
      }
  return { got, total, volley, inBounds, dinks };
}
if (import.meta.url.endsWith(process.argv[1]))
  for (let level = 0; level <= 2; level++) {
    for (const type of [
      "drive",
      "spin",
      "smash",
      "drop",
      "lob",
      "slice",
      "top",
    ]) {
      const row = [0, 0.55, 1].map((aim) => trial(type, 1, aim, level));
      console.log(
        level,
        type,
        type === "drop"
          ? "incl. " + row[0].dinks + " dinks per angle"
          : "in bounds by angle",
        row.map((r) => r.inBounds).join(" / "),
        "of 60 each, contacts",
        row.reduce((s, r) => s + r.got, 0),
        "volleys",
        row.reduce((s, r) => s + r.volley, 0),
      );
    }
  }
