import { exercise, lessons } from "./training.mjs";

const dayMs = 86400000;
// The challenge is keyed to Hong Kong civil dates, independent of device locale.
export const hkDay = (ms = Date.now()) =>
  Math.floor((ms + 8 * 3600000) / dayMs);
export const dayLabel = (day) =>
  new Date(day * dayMs).toISOString().slice(0, 10);
export function challenge(day) {
  // Use a private generator to avoid consuming the match or room RNG.
  let state = (day + 1177) >>> 0;
  const rand = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  // Keep published daily challenges reproducible as advanced lessons are added.
  const rounds = lessons.slice(0, 8).map(({ id }) => {
    const task = exercise(id, Math.floor(rand() * 5));
    if (!task.serve && !task.receive) {
      task.x += (rand() - 0.5) * (task.net ? 0.26 : 0.87);
      task.z += rand() * 0.42 - 0.21;
      task.pace += rand() * 0.09;
    }
    // Repeating a miss with the same contact should produce the same error.
    task.noise = [rand(), rand()];
    return task;
  });
  for (let i = rounds.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [rounds[i], rounds[j]] = [rounds[j], rounds[i]];
  }
  return {
    name: "每日挑戰",
    day,
    rounds,
    score: 0,
    sky: Math.floor(rand() * 3),
    venue: Math.floor(rand() * 5),
  };
}
export function dailyGain(m) {
  if (!m.lastWon) return 0;
  const { goal, radius } = m.task;
  const precise = goal
    ? Math.hypot(m.landing.x - goal[0], m.landing.z + goal[1]) <= radius * 0.45
    : m.perfect;
  return 100 + (m.outcomes.at(-1)?.ok ? 5 : 0) + (precise ? 5 : 0);
}
export function restoreDaily(list) {
  if (!Array.isArray(list)) return [];
  const records = new Map();
  for (const entry of list) {
    if (
      !Array.isArray(entry) ||
      entry.length !== 3 ||
      !entry.every(Number.isInteger)
    )
      continue;
    const [day, score, tries] = entry;
    if (
      day < 0 ||
      day > 100000 ||
      score < 0 ||
      score > 875 ||
      score % 5 ||
      tries < 1 ||
      tries > 99999
    )
      continue;
    const hits = Math.floor(score / 100);
    if (score % 100 > Math.max(0, hits * 10 - 5)) continue;
    const previous = records.get(day);
    if (!previous || score > previous[1]) records.set(day, [day, score, tries]);
  }
  return [...records.values()].sort((a, b) => b[0] - a[0]).slice(0, 366);
}
export function recordDaily(list, session) {
  if (session.rounds.length !== 8) throw Error("Unexpected course size");
  const record = list.find((r) => r[0] === session.day);
  const previous = record?.[1] ?? -1;
  if (record) {
    record[1] = Math.max(previous, session.score);
    record[2] = Math.min(99999, record[2] + 1);
  } else {
    list.push([session.day, session.score, 1]);
    list.sort((a, b) => b[0] - a[0]);
    if (list.length > 366) list.pop();
  }
  return session.score > previous;
}
export function streak(list, day) {
  const passed = new Set(list.filter((a) => a[1] >= 400).map((a) => a[0]));
  const last = passed.has(day) ? day : day - 1;
  let days = 0;
  while (passed.has(last - days)) days++;
  return days;
}
export function shareScore(session, outcomes) {
  return [
    "Rally Bay · " + dayLabel(session.day) + " 香港每日挑戰",
    outcomes.map((o) => (o.ok ? "🟩" : "⬜")).join(""),
    outcomes.filter((o) => o.ok).length + "/8　" + session.score + " 分",
    "https://tobychito92.github.io/3d-playground/rally-bay/?daily=" +
      dayLabel(session.day),
  ].join("\n");
}
