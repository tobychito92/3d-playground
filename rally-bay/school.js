import { lessons, lessonStars, spinType } from "./training.mjs";
import { names } from "./physics.mjs";
const stars = (n) =>
  '<span class="stars" aria-label="' +
  n +
  ' 粒星">' +
  "★".repeat(n) +
  "<i>" +
  "★".repeat(3 - n) +
  "</i></span>";
export function courseList(best) {
  const passed = best.filter((n) => n >= 3).length;
  const award = best.reduce((n, x) => n + lessonStars(x), 0);
  return (
    '<div class="lesson-summary"><span>過關 ' +
    passed +
    " / " +
    lessons.length +
    "</span><b>★ " +
    award +
    " / " +
    3 * lessons.length +
    "</b></div>" +
    '<p>揀一課試打。每課 5 球，成功 3 球攞一星，5 球全中攞三星。</p><div class="courses">' +
    lessons
      .map(
        (v, i) =>
          '<button data-cmd="learn-' +
          i +
          '"><b>0' +
          (i + 1) +
          "</b><span>" +
          v.name +
          "</span>" +
          stars(lessonStars(best[i])) +
          "</button>",
      )
      .join("") +
    "</div>"
  );
}
export function briefing(i, best, button) {
  const l = lessons[i];
  return (
    '<div class="lesson-summary"><span>第 ' +
    (i + 1) +
    " 課 · " +
    l.key +
    "</span>" +
    stars(lessonStars(best[i])) +
    "</div>" +
    '<p class="brief">' +
    l.tip +
    "</p>" +
    "<p>接球練習頭三球會喺擊球時放慢，最後兩球就快返少少。每球開始前都可以睇上一球重播。</p>" +
    button("takeLesson", "開始練習", true) +
    button("academy", "揀另一課")
  );
}
export function learned(m, best, button) {
  const i = m.session.index;
  let html =
    '<div class="lesson-summary"><span>' +
    m.session.name +
    "　" +
    m.points +
    " / 5</span>" +
    stars(lessonStars(m.points)) +
    "</div>" +
    '<div class="checks">' +
    m.outcomes
      .map(
        (o, j) =>
          '<span class="' +
          (o.ok ? "in" : "out") +
          '" aria-label="第 ' +
          (j + 1) +
          " 球" +
          (o.ok ? "成功" : "失手") +
          '">' +
          (o.ok ? "✓" : "×") +
          "</span>",
      )
      .join("") +
    "</div>";
  const avoid = [...new Set(m.outcomes.map((o) => o.feedback).filter(Boolean))];
  if (avoid.length)
    html += "<p>下一次試吓　" + avoid.slice(0, 2).join("。") + "。</p>";
  else html += "<strong>全中！</strong>";
  html +=
    "<p>個人最佳 " +
    best[i] +
    " / 5　·　完成 " +
    best.filter((x) => x >= 3).length +
    " / " +
    lessons.length +
    " 課</p>";
  if (m.won && i + 1 < lessons.length)
    html += button("learn-" + (i + 1), "下一課 · " + lessons[i + 1].name, true);
  html +=
    button("retry", "再練呢課", !m.won) +
    '<div class="row">' +
    button("replay", "重播尾球") +
    button("academy", "課程表") +
    "</div>" +
    button("lobby", "返主選單");
  return [m.won ? "過關！" : "再試吓", html];
}
export function guidance(m, currentSpin) {
  const t = m.task;
  const spinMismatch = spinType(t.shot) && t.shot !== currentSpin;
  if (m.phase === "ready") {
    if (t.serve) return [t.cue + " · 放手發球", ""];
    if (spinMismatch) return ["撳 ↻ 轉去" + names[t.shot], "rotate"];
    return ["撳開波 · " + t.cue, ""];
  }
  if (m.receiving) {
    if (t.atp) {
      if (!m.bounced) return ["等彈地 · " + t.cue, ""];
      if (m.aroundReady) return ["繞柱！撳平擊", "go"];
      return [Math.abs(m.ball.x) < 3.53 ? "等波再出少少" : "追波去邊線外", ""];
    }
    if (spinMismatch) return ["撳 ↻ 轉去" + names[t.shot], "rotate"];
    if (!m.legal) return ["等彈地 · " + t.cue, ""];
    if (t.shot === "smash") {
      if (m.canSmash) return ["扣殺！", "smash"];
      return ["預備扣殺", "high"];
    }
    if (m.close) return ["出拍 · " + t.cue, "go"];
    return [t.cue, ""];
  }
  return [
    (m.around ? "繞柱球" : names[m.type]) + "  ·  " + m.speed + " km/h",
    "",
  ];
}
