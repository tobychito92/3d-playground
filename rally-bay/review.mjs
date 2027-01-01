import { lineWords } from "./boundaries.mjs";
import { names } from "./physics.mjs";

// Keep a small rolling set of pose clips. Text decisions are inexpensive and
// remain available throughout the current match, even in long side-out games.
export class Review {
  constructor() {
    this.clear();
  }
  clear() {
    this.log = [];
    this.longest = null;
    this.wins = [0, 0];
    this.serves = [0, 0];
  }
  point(m, rolling) {
    if (m.drill) return;
    const p = {
      a: m.score[0],
      b: m.score[1],
      server: m.pointServer,
      won: m.lastWon,
      sideout: m.serviceOnly,
      type: m.type,
      reason: m.label,
      around: m.around,
      line:
        m.lineCall && (!m.lineCall.valid || m.lineCall.margin <= 0.25)
          ? lineWords(m.lineCall)
          : null,
      n: m.shots,
      clip: rolling.snapshot(),
    };
    this.serves[p.server]++;
    if (p.won) this.wins[p.server]++;
    this.log.push(p);
    if (!this.longest || p.n > this.longest.n) {
      if (this.longest && this.log.length - this.log.indexOf(this.longest) > 6)
        this.longest.clip = null;
      this.longest = p;
    }
    const old = this.log[this.log.length - 7];
    if (old && old !== this.longest) old.clip = null;
  }
  summary(m, row) {
    const side = m.doubles ? "我方" : "你";
    const left = this.wins[0],
      right = this.wins[1];
    const rates = (n, all) => (all ? n + " / " + all : "—");
    if (m.local)
      return (
        '<div class="lesson-summary"><span>P1　／　P2</span><b>' +
        m.score.join(" – ") +
        '</b></div><div class="record">' +
        row("P1 發球贏波", rates(left, this.serves[0])) +
        row("P2 發球贏波", rates(this.serves[1] - right, this.serves[1])) +
        row("最長來回", this.longest.n + " 拍") +
        "</div>"
      );
    const lost = this.log.filter((p) => !p.won);
    const counts = new Map();
    for (const p of lost) {
      const key = p.reason === "未接到" ? names[p.type] : p.reason;
      counts.set(key, (counts.get(key) || 0) + 1);
    }
    const common = [...counts].sort((a, b) => b[1] - a[1])[0];
    const advice = {
      扣殺: "打出高波後先回中，準備用平擊擋返去。",
      平擊: "跟住黃圈移動，預早少少放開擊球鍵。",
      上旋: "上旋彈地後會加速，企後少少。",
      旋轉: "留意側彈，預留一步橫移。",
      下旋: "下旋彈地後會減速，行前多一步接。",
      吊球: "見到短波要提早上前，入咗禁區就要等彈地。",
      小球: "貼住禁區線等短波，入咗禁區要等彈地。",
      高吊: "高波過頂要及早後退，預備彈地後回擊。",
      撞柱: "提早打斜線，或者等球再出邊線先繞柱。",
      落網: "拉開同個波嘅距離，等擊球提示先出拍。",
      出界: "瞄入邊線少少，接快波時減少蓄力。",
      截擊後踩入禁區: "截擊前先收步，擊球後都要留喺禁區外。",
    };
    const missed = common && Object.values(names).includes(common[0]);
    const tip = common
      ? "<p><b>" +
        common[1] +
        " 球" +
        (missed ? "接唔到" : "") +
        common[0] +
        "</b>　" +
        (advice[common[0]] || "") +
        "</p>"
      : "<p>我方未輸過一球。</p>";
    const total = this.log.length;
    return (
      '<div class="lesson-summary"><span>' +
      side +
      "贏咗 " +
      (left + right) +
      " / " +
      total +
      " 球</span><b>" +
      m.score.join(" – ") +
      "</b></div>" +
      '<div class="record">' +
      row("發球贏波", rates(left, this.serves[0])) +
      row("接發贏波", rates(right, this.serves[1])) +
      row("最長來回", this.longest.n + " 拍") +
      (!m.online && !m.doubles
        ? row("對手掂到我方扣殺", rates(m.stats.blocks, m.stats.smashes))
        : "") +
      "</div>" +
      (m.sideout
        ? "<p>傳統發球制。接發贏波只換發球權，發球贏波先加分。</p>"
        : "") +
      tip
    );
  }
  panel(m, button, row) {
    const side = m.local ? "P1" : m.doubles ? "我方" : "你";
    const opponent = m.local ? "P2" : "對方";
    const list = this.log
      .map((p, i) => {
        const tag = p.clip ? "button" : "div";
        const label = p.sideout ? "換發球" : (p.won ? side : opponent) + " +1";
        const end =
          p.reason === "未接到" || p.reason === "對手未接到"
            ? "未接到"
            : p.reason;
        const by = p.won ? opponent : side;
        const serve = p.server === 0 ? side : opponent;
        const extra = p.clip ? ' data-cmd="clip-' + i + '"' : "";
        return (
          "<" +
          tag +
          extra +
          ' class="decision ' +
          (p.won ? "won" : "lost") +
          '"><b>' +
          (i + 1) +
          "</b><span>" +
          label +
          "　" +
          p.a +
          " – " +
          p.b +
          "<small>" +
          serve +
          "發球 · " +
          p.n +
          " 拍 · " +
          (p.around ? "繞柱球" : names[p.type]) +
          "</small><small>" +
          by +
          end.replace(/^對方/, "") +
          "</small>" +
          (p.line
            ? "<small>" + p.line.name + " · " + p.line.distance + "</small>"
            : "") +
          "</span>" +
          (p.clip ? "<i>重播</i>" : "") +
          "</" +
          tag +
          ">"
        );
      })
      .reverse()
      .join("");
    return (
      this.summary(m, row) +
      button(
        "backReport",
        m.phase === "done" ? "返回賽果" : "返回暫停選單",
        true,
      ) +
      '<p>最新一球排頭。可重播最近 6 球同最長來回，重播時可逐拍睇球路，撳「判線」睇觸地位置。</p><div class="decisions">' +
      list +
      "</div>"
    );
  }
}
