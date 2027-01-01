import { dayLabel, streak, challenge, shareScore } from "./daily.mjs";
import { lessons } from "./training.mjs";
import { venues } from "./career.mjs";
import { skies } from "./coast.js";

export function dailyInfo(list, day, button, expired) {
  const today = list.find((r) => r[0] === day),
    session = challenge(day);
  const week = Array.from({ length: 7 }, (_, index) => {
    const date = day + index - 6;
    const record = list.find((r) => r[0] === date);
    const cls = record ? (record[1] >= 400 ? "pass" : "tried") : "";
    const title =
      dayLabel(date) + " · " + (record ? record[1] + " 分" : "未挑戰");
    return (
      '<span class="' +
      cls +
      '" aria-label="' +
      title +
      '" title="' +
      title +
      '"><small>' +
      dayLabel(date).slice(8) +
      "</small><b>" +
      (record ? record[1] : "·") +
      "</b></span>"
    );
  }).join("");
  const names = session.rounds.map(
    (t) => lessons.find((l) => l.id === t.id).name,
  );
  return (
    '<div class="today"><span>' +
    dayLabel(day) +
    "　香港</span><strong>" +
    venues[session.venue] +
    " · " +
    skies[session.sky] +
    "</strong>" +
    '<div class="lesson-summary"><span>' +
    (today ? "最佳 " + today[1] + " 分" : "今日 8 球") +
    "</span><b>連續過關 " +
    streak(list, day) +
    " 日</b></div></div>" +
    (expired ? "<p>呢條連結嘅日期已經過咗。以下係今日嘅新一組球。</p>" : "") +
    '<div class="week" aria-label="最近七日分數">' +
    week +
    "</div>" +
    "<p>跟提示打 8 球，成功 4 球過關。香港時間每日零點換題，所有人用相同球路同標準裝備，可以無限重試。" +
    (today ? "今日已完成 " + today[2] + " 次。" : "") +
    "</p>" +
    button("startDaily", today ? "再挑戰一次" : "開始今日挑戰", true) +
    '<div class="order">' +
    names
      .map((s, i) => "<span><b>0" + (i + 1) + "</b>" + s + "</span>")
      .join("") +
    "</div>" +
    "<p>每球成功 100 分。連中額外 +5，打中靶心或非靶心題打出 Perfect 再 +5。個人最佳會儲喺呢個瀏覽器。</p>" +
    button("academy", "先去球技學堂練習")
  );
}
export function dailyResult(m, list, record, button) {
  const { session: s, outcomes } = m;
  const best = list.find((r) => r[0] === s.day);
  const missed = outcomes.find((t) => !t.ok);
  const task = missed && lessons.findIndex((l) => l.id === missed.id);
  const html =
    '<div class="today"><span>' +
    dayLabel(s.day) +
    " · " +
    m.points +
    " / 8 球成功</span><strong>" +
    s.score +
    " 分</strong>" +
    '<div class="lesson-summary"><span>' +
    (record ? "刷新紀錄" : "最佳 " + (best?.[1] ?? s.score) + " 分") +
    "</span><b>連續過關 " +
    streak(list, s.day) +
    " 日</b></div></div>" +
    '<div class="order">' +
    outcomes
      .map(
        (o, i) =>
          '<span class="' +
          (o.ok ? "pass" : "") +
          '" title="' +
          o.feedback +
          '">' +
          lessons.find((l) => l.id === o.id).name +
          "<b>" +
          (o.ok ? "+" + o.gain : "×") +
          "</b></span>",
      )
      .join("") +
    "</div>" +
    (missed
      ? "<p>" + lessons[task].name + " · " + missed.feedback + "</p>"
      : "<strong>八球全中！</strong>") +
    button("retry", "再挑戰一次", true) +
    '<div class="row">' +
    button("copyDaily", "複製成績") +
    button("replay", "重播尾球") +
    "</div>" +
    '<p id="shareStatus" role="status" hidden></p><textarea aria-label="挑戰成績" readonly id="shareText" hidden></textarea>' +
    (missed ? button("learn-" + task, "去練 " + lessons[task].name) : "") +
    button("lobby", "返主選單");
  return [m.won ? "每日挑戰過關！" : "每日挑戰", html];
}
export async function copyScore(game) {
  const content = shareScore(game.session, game.outcomes);
  const box = document.querySelector("#shareText"),
    status = document.querySelector("#shareStatus");
  if (!box || !status) return;
  status.hidden = false;
  try {
    await navigator.clipboard.writeText(content);
    status.textContent = "已複製成績同挑戰連結";
  } catch {
    status.textContent = "長按下面文字就可以複製";
    box.value = content;
    box.hidden = false;
    box.focus();
    box.select();
  }
}
