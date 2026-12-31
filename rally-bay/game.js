import { Replay } from "./replay.mjs";
import { Match, modes } from "./match.mjs";
import { levels, rivals } from "./opponent.mjs";
import { names, colors } from "./physics.mjs";
import { skies } from "./coast.js";
import { kits } from "./athlete.js";
import { View } from "./view.js";
import { courtSound } from "./sound.js";

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const put = (s, t) => {
  const o = $(s);
  if (o.textContent !== String(t)) o.textContent = t;
};
const icon = (name) =>
  '<svg aria-hidden="true" class="icon"><use href="#' + name + '"/></svg>';
const hex = (color) => "#" + color.toString(16).padStart(6, "0");
let rotation = 0;
const spins = ["spin", "top", "slice"];
const styles = ["底線防守", "旋轉控球", "上網進攻", "戰術調動", "適應型"];
const storageKey = "rallybay.v3";
const prefs = {
  profile: -1,
  history: [],
  kit: 0,
  stage: 0,
  sky: 0,
  level: 1,
  quality: 1,
  auto: true,
  sound: true,
  champion: false,
  bests: {},
};
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved) {
    if (Number.isInteger(saved.profile) && styles[saved.profile])
      prefs.profile = saved.profile;
    if (Array.isArray(saved.history))
      prefs.history = saved.history
        .filter(
          (h) => Array.isArray(h) && h.length === 4 && h.every(Number.isFinite),
        )
        .slice(0, 30);
    for (const key of ["kit", "stage", "sky", "level", "quality"])
      if (
        Number.isInteger(saved[key]) &&
        saved[key] >= 0 &&
        saved[key] <= (key === "kit" ? 3 : 2)
      )
        prefs[key] = saved[key];
    for (const key of ["auto", "sound", "champion"])
      if (typeof saved[key] === "boolean") prefs[key] = saved[key];
    for (const [key, val] of Object.entries(saved.bests || {}))
      if (Number.isFinite(val) && val >= 0) prefs.bests[key] = val;
  }
} catch {}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(prefs));
  } catch {}
}
const replay = new Replay();
const fx = courtSound(),
  game = new Match(Math.random, event);
const view = new View(game, prefs);
const menu = $("#modal"),
  panel = $("#panel");
const shots = $$("[data-shot]"),
  keys = new Set();
const bindings = {
  Space: "drive",
  KeyJ: "smash",
  KeyK: "drop",
  KeyL: "spin",
  KeyI: "lob",
};
let home = true,
  held = null,
  joy = [0, 0],
  flashUntil = -1,
  flash = "",
  newBest = false,
  prev = 0;
const pressed = (a, b) => +(keys.has(a) || keys.has(b));
const horizontal = () =>
  Math.max(
    -1,
    Math.min(
      1,
      joy[0] + pressed("KeyD", "ArrowRight") - pressed("KeyA", "ArrowLeft"),
    ),
  );
const aim = () => (keys.has("KeyQ") ? -1 : keys.has("KeyE") ? 1 : horizontal());
const power = () =>
  held ? Math.min(1, (performance.now() - held.since) / 800) : 0;
function selected(s, val) {
  $$(s).forEach((o, i) => o.setAttribute("aria-pressed", i === val));
}
function toggleSound() {
  fx.set(prefs.sound);
  for (const btn of $$(".sound")) {
    btn.innerHTML = icon(prefs.sound ? "sound" : "mute");
    btn.setAttribute("aria-pressed", prefs.sound);
    btn.ariaLabel = prefs.sound ? "關閉音效" : "開啟音效";
  }
}
function controls() {
  selected("#difficulty button", prefs.level);
  selected("#lighting button", prefs.sky);
  $("#assist").setAttribute("aria-pressed", prefs.auto);
  game.auto = prefs.auto;
  document.documentElement.style.setProperty(
    "--kit",
    hex(kits[prefs.kit].trim),
  );
  document.documentElement.style.setProperty(
    "--rival",
    hex(rivals[game.level].color),
  );
  toggleSound();
  save();
}
function lobby() {
  if (menu.open) menu.close();
  home = true;
  replay.clear();
  reset();
  game.start("quick", prefs.level);
  document.body.dataset.screen = "home";
  $("#home").hidden = false;
  $("#play").hidden = true;
  $("#home").classList.remove("kit");
  $("#difficulty").innerHTML = levels
    .map(
      ({ name }, i) => '<button data-level="' + i + '">' + name + "</button>",
    )
    .join("");
  $("#lighting").innerHTML = skies
    .map(
      (name, i) =>
        '<button title="' +
        name +
        '" aria-label="' +
        name +
        '" data-sky="' +
        i +
        '">' +
        icon(["sun", "dusk", "moon"][i]) +
        "</button>",
    )
    .join("");
  const hints = {
    quick: "每球得分 · 搶 5 分",
    singles: "11 分制 · 揀計分方式",
    cup: "第 " + (prefs.stage + 1) + " 關 / 3  ·  " + rivals[prefs.stage].name,
    target: "10 球瞄準靶心",
    rush: "3 次機會 · 連續回擊",
  };
  $("#modes").innerHTML = Object.entries(modes)
    .map(
      ([id, m]) =>
        '<button data-mode="' +
        id +
        '" class="mode ' +
        (id === "quick" ? "primary" : "") +
        '">' +
        icon(m.icon) +
        "<span><strong>" +
        m.name +
        "</strong><small>" +
        hints[id] +
        "</small></span>" +
        icon("chev") +
        "</button>",
    )
    .join("");
  controls();
}
function begin(mode, rallyScoring = false) {
  if (menu.open) menu.close();
  home = false;
  replay.clear();
  reset();
  flashUntil = -1;
  newBest = false;
  game.start(mode, prefs.level, prefs.stage, rallyScoring);
  if (prefs.profile >= 0 && !game.drill && mode !== "cup")
    game.profile = prefs.profile;
  document.body.dataset.screen = "play";
  $("#play").hidden = false;
  $("#home").hidden = true;
  $("#flash").hidden = true;
  $("#score").classList.toggle("drill", game.drill);
  put(
    "#matchName",
    mode === "cup"
      ? "海灣盃  " + (game.stage + 1) + "/3"
      : modes[mode].name + " · " + levels[game.level].name,
  );
  put("#movement span", prefs.auto ? "輔助跑位" : "手動走位");
  controls();
  hud();
}
function reset() {
  keys.clear();
  held = null;
  joy = [0, 0];
  $("#stick").style.transform = "";
}
function row(label, value) {
  return (
    '<div class="row"><span>' + label + "</span><b>" + value + "</b></div>"
  );
}
function button(cmd, label, primary = false) {
  return (
    '<button class="' +
    (primary ? "major" : "minor") +
    '" data-cmd="' +
    cmd +
    '">' +
    label +
    "</button>"
  );
}
function toggle(cmd, label, on) {
  return (
    '<button data-cmd="' +
    cmd +
    '" class="toggleRow" aria-pressed="' +
    on +
    '">' +
    label +
    '<span class="toggle"></span></button>'
  );
}
function assistLabel() {
  return prefs.auto
    ? "輔助跑位開啟，放開方向鍵自動追波。"
    : "手動走位，企喺黃圈後面半步接波。";
}
function recordKey() {
  return game.mode + "-" + game.level;
}
function result() {
  const m = game,
    cup = m.mode === "cup",
    next = cup && m.won && m.stage < 2;
  let title = m.drill
    ? modes[m.mode].name
    : m.won
      ? cup
        ? next
          ? "晉級！"
          : "海灣盃冠軍"
        : "你贏咗！"
      : "下次再戰";
  let html =
    '<div class="result">' +
    (m.drill ? m.points : m.score.join(" – ")) +
    "</div>";
  const s = m.stats;
  if (m.drill) {
    if (newBest) html += "<strong>刷新個人紀錄！</strong>";
    html +=
      '<div class="record">' +
      row(levels[m.level].name + "最佳", prefs.bests[recordKey()] || 0) +
      (m.mode === "target"
        ? row("命中", s.hits + " / 10")
        : row("成功救波", m.points)) +
      row("最快球速", s.speed + " km/h") +
      "</div>";
  } else {
    const rival = rivals[m.level];
    html +=
      '<div class="record">' +
      row(modes[m.mode].name, rival.name + " · " + levels[m.level].name) +
      row("完美擊球 / 失誤", s.perfects + " / " + s.faults) +
      row("最長來回", s.longest + " 拍") +
      row("成功扣殺 / 截擊", s.smashes + " / " + s.volleys) +
      row("最快球速", s.speed + " km/h") +
      "</div>";
    if (m.landings.length)
      html +=
        '<p>我方落點 · 紅色出界</p><svg viewBox="-4 -8 8 8.5" style="width:100%;height:118px"><rect x="-3.05" y="-6.7" width="6.1" height="6.7" fill="#194876" stroke="white" stroke-width=".06"/><path d="M-3 -2.13H3M0 -6.7V-2.13" stroke="#abc" stroke-width=".05"/>' +
        m.landings
          .map(
            ([x, z, inPlay]) =>
              '<circle cx="' +
              x +
              '" cy="' +
              z +
              '" r=".17" fill="' +
              (inPlay ? "#dcff35" : "#ff6640") +
              '" opacity=".76"/>',
          )
          .join("") +
        "</svg>";
    if (next)
      html +=
        "<p>下一關　" +
        rivals[m.stage + 1].name +
        " · " +
        rivals[m.stage + 1].style +
        "</p>";
    else if (cup && m.won) html += "<strong>已解鎖冠軍金球衣</strong>";
  }
  html +=
    button(
      "retry",
      next ? "下一關" : cup && !m.won ? "重試呢關" : "再玩一局",
      true,
    ) +
    (replay.n > 1 ? button("replay", "重播上一球") : "") +
    button("lobby", "返主選單");
  return [title, html];
}
function modal(viewName) {
  reset();
  let title = "",
    html = "";
  const m = game;
  switch (viewName) {
    case "scoring":
      title = "經典單打 · 11 分制";
      html =
        "<p>先取 11 分兼領先兩分勝出。贏咗嗰球嘅一方發下一球。</p>" +
        button("rally11", "每球得分 · 贏一球加一分", true) +
        button("side11", "傳統制 · 只計發球方得分") +
        "<p>傳統制下，接發方贏波只會攞到發球權，比分維持不變。</p>";
      break;
    case "pause":
      title = "暫停";
      html =
        "<p>" +
        (m.mode === "singles" && !m.sideout
          ? "每球得分，先到 11 分兼領先 2 分。"
          : modes[m.mode].note) +
        " " +
        assistLabel() +
        "</p>" +
        button("close", "繼續", true) +
        '<div class="row">' +
        button("help", "玩法") +
        button("settings", "設定") +
        "</div>" +
        '<div class="row">' +
        button("restart", "重新開始") +
        button("lobby", "返主選單") +
        "</div>";
      break;
    case "kit":
      title = "揀球衣";
      html =
        kits
          .map((kit, i) => {
            const locked = i === 3 && !prefs.champion;
            return (
              '<button data-kit="' +
              i +
              '" class="outfit" aria-pressed="' +
              (prefs.kit === i) +
              '" ' +
              (locked ? "disabled" : "") +
              '><i style="background:' +
              hex(kit.color) +
              '"></i>' +
              kit.name +
              (locked ? " · 贏海灣盃解鎖" : "") +
              icon("check") +
              "</button>"
            );
          })
          .join("") + button("close", "完成", true);
      break;
    case "records":
      title = "最近 30 場";
      html =
        "<p>勝率 " +
        Math.round(
          (100 * prefs.history.filter((h) => h[0] > h[1]).length) /
            Math.max(1, prefs.history.length),
        ) +
        "%</p>" +
        prefs.history
          .map(([a, b, l, n]) =>
            row((rivals[l]?.name || "對手") + " · " + n + " 拍", a + " – " + b),
          )
          .join("") +
        button("settings", "返回");
      break;
    case "settings":
      title = "設定";
      html =
        toggle("assist", "輔助跑位", prefs.auto) +
        toggle("sound", "音效", prefs.sound) +
        '<p>畫質</p><div class="switch">' +
        ["慳電", "自動", "高清"]
          .map(
            (s, i) =>
              '<button data-quality="' +
              i +
              '" aria-pressed="' +
              (i === prefs.quality) +
              '">' +
              s +
              "</button>",
          )
          .join("") +
        "</div>" +
        "<p>「自動」會按幀率調節解像度。</p>";
      if (home)
        html +=
          button("records", "比賽紀錄") +
          "<p>對手打法 · 快速對戰及單打</p>" +
          ["跟隨難度", ...styles]
            .map((s, i) => button("profile" + i, s, prefs.profile === i - 1))
            .join("");
      if (!home && m.mode !== "cup")
        html +=
          '<p>球場時段</p><div class="switch">' +
          skies
            .map(
              (s, i) =>
                '<button data-sky="' +
                i +
                '" aria-pressed="' +
                (i === prefs.sky) +
                '">' +
                s +
                "</button>",
            )
            .join("") +
          "</div>";
      if (home)
        html +=
          '<div class="record">' +
          row(
            "落點挑戰 · " + levels[prefs.level].name,
            prefs.bests["target-" + prefs.level] || 0,
          ) +
          row(
            "極限救波 · " + levels[prefs.level].name,
            prefs.bests["rush-" + prefs.level] || 0,
          ) +
          row("海灣盃冠軍", prefs.bests.cups || 0) +
          "</div>";
      html += button(home ? "close" : "pause", "完成", true);
      break;
    case "help":
      title = "點樣打？";
      html =
        "<strong>走位同擊球</strong><p>用 WASD、方向鍵或左邊搖桿走位。" +
        assistLabel() +
        "V 切換側旋、上旋、下旋，近網吊球會變小球。綠條係體力。輕按即打，長按儲力，放手擊球。出拍時向左或右瞄準，鍵盤亦可用 Q / E。細圈係預計落點。</p>" +
        '<div class="record">' +
        row("Space　平擊", "穩定回球") +
        row("J　扣殺", "高波強攻") +
        row("K　吊球", "輕落網前") +
        row("L　旋轉", "彎飛側彈") +
        row("I　高吊", "越過對手") +
        "</div>" +
        "<p>發球可揀平擊或旋轉。低波扣殺會轉平擊。發球同第一次回球要先彈地，企喺網前淺色區亦要等波彈地。Esc 可以暫停。</p>" +
        "<strong>玩法</strong><p>快速對戰每球由你發球。經典單打可揀每球得分或傳統發球得分制，先取 11 分兼領先兩分勝出。傳統制接發方贏波只換發球權。海灣盃由贏波嗰方發球，每場轉對手同時段。落點挑戰打中靶心 100 分、外圈 60 分，連中有獎勵。極限救波越打越快。</p>" +
        button(home ? "close" : "pause", "知道了", true);
      break;
    case "result":
      [title, html] = result();
      break;
  }
  menu.dataset.view = viewName;
  $("#home").classList.toggle("kit", viewName === "kit");
  put("#title", title);
  panel.innerHTML = html;
  panel.scrollTop = 0;
  $("#close").hidden = viewName === "result";
  if (!menu.open) menu.showModal();
  menu.scrollTop = 0;
}
function dismiss() {
  if (menu.dataset.view === "result") {
    lobby();
    return;
  }
  if (!home && menu.dataset.view !== "pause") {
    modal("pause");
    return;
  }
  $("#home").classList.remove("kit");
  menu.close();
  reset();
}
menu.oncancel = (e) => {
  e.preventDefault();
  dismiss();
};
$("#close").onclick = dismiss;
function event(what, m) {
  view.event(what, m);
  fx.play(what, m);
  if (what === "hit") {
    if (m.shots === 1) replay.clear();
    replay.add(m, true);
  }
  if (what === "point") {
    replay.add(m, true);
    held = null;
    const left = $("#flash");
    left.hidden = false;
    left.classList.toggle("lost", !m.lastWon);
    const winner = m.lastWon ? "你" : rivals[m.level].name;
    put(
      "#flash strong",
      m.drill
        ? m.label
        : m.serviceOnly
          ? winner + "攞到發球權"
          : winner + " +1",
    );
    put(
      "#flash span",
      m.drill
        ? m.mode === "target"
          ? m.stats.hits + " / " + m.round + " 命中"
          : m.lives + " 次機會"
        : (m.serviceOnly
            ? "接發贏波，比分不變"
            : m.label + " · " + m.shots + " 拍") +
            "　" +
            m.score.join(" – "),
    );
  } else if (what === "done") {
    if (m.drill) {
      const k = recordKey();
      newBest = m.points > (prefs.bests[k] || 0);
      if (newBest) prefs.bests[k] = m.points;
    } else if (m.mode === "cup" && m.won) {
      prefs.stage = (m.stage + 1) % 3;
      if (prefs.stage === 0) {
        prefs.champion = true;
        prefs.bests.cups = (prefs.bests.cups || 0) + 1;
      }
    }
    if (!m.drill) {
      prefs.history.unshift([...m.score, m.level, m.stats.longest]);
      prefs.history.length = Math.min(30, prefs.history.length);
    }
    save();
    modal("result");
  } else if (what === "miss" || what === "cord") {
    flash =
      what === "cord"
        ? "擦網！"
        : m.close && !m.legal
          ? "等波彈地"
          : "未到擊球位置";
    flashUntil = m.clock + 0.32;
  } else if (what === "hit") flashUntil = -1;
}
document.addEventListener("pointerdown", () => fx.unlock(), { passive: true });
document.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn || btn.disabled || btn.dataset.shot) return;
  const d = btn.dataset,
    cmd = d.cmd || d.open;
  if (btn.classList.contains("sound") || cmd === "sound") {
    prefs.sound = !prefs.sound;
    fx.set(prefs.sound);
    fx.unlock();
    if (menu.open) btn.setAttribute("aria-pressed", prefs.sound);
  } else if (d.level !== undefined) {
    prefs.level = +d.level;
    game.start("quick", prefs.level);
  } else if (d.sky !== undefined) {
    prefs.sky = +d.sky;
    selected("#panel [data-sky]", prefs.sky);
  } else if (d.quality !== undefined) {
    prefs.quality = +d.quality;
    selected("[data-quality]", prefs.quality);
    view.scale = 1;
    view.resize();
  } else if (d.kit !== undefined) {
    prefs.kit = +d.kit;
    selected("[data-kit]", prefs.kit);
  } else if (btn.id === "assist" || cmd === "assist") {
    prefs.auto = !prefs.auto;
    btn.setAttribute("aria-pressed", prefs.auto);
    put("#movement span", prefs.auto ? "輔助跑位" : "手動走位");
  } else if (d.mode === "singles") modal("scoring");
  else if (cmd === "rally11" || cmd === "side11")
    begin("singles", cmd === "rally11");
  else if (d.mode) begin(d.mode);
  else if (cmd === "replay") playReplay();
  else if (cmd === "leave") stopReplay();
  else if (cmd === "angle") view.angle = ((view.angle || 0) + 1) % 3;
  else if (cmd === "rotate") {
    rotation = (rotation + 1) % 3;
    put("#spinMode", ["側旋", "上旋", "下旋"][rotation] + " ↻");
  } else if (cmd?.startsWith("profile")) {
    prefs.profile = Number(cmd.slice(7)) - 1;
    modal("settings");
  } else if (cmd === "rate") {
    replay.speed = replay.speed === 0.5 ? 1 : 0.5;
    put("#rate", replay.speed + "×");
  } else if (cmd === "run") {
    if (replay.elapsed >= replay.duration) replay.elapsed = 0;
    replay.playing = !replay.playing;
  } else if (cmd === "lobby") lobby();
  else if (cmd === "retry" || cmd === "restart")
    begin(game.mode, game.rallyScoring);
  else if (cmd === "close") dismiss();
  else if (cmd) modal(cmd);
  controls();
  fx.play("tap");
});
function press(type, id) {
  if (held || menu.open || replay.active) return;
  fx.unlock();
  if (home) {
    begin("quick");
    return;
  }
  if (game.phase === "break" || game.over) return;
  if (!game.live && !game.server && !["drive", "spin"].includes(type)) {
    flash = "用平擊或旋轉發球";
    flashUntil = game.clock + 1.12;
    return;
  }
  if (type === "spin" && game.live) type = spins[rotation];
  held = { type, id, since: performance.now() };
}
function release(id) {
  if (!held || held.id !== id) return;
  game.input(held.type, power(), aim());
  held = null;
}
for (const btn of shots) {
  btn.style.setProperty("--tone", hex(colors[btn.dataset.shot]));
  btn.onclick = (e) => {
    if (e.detail === 0) {
      press(btn.dataset.shot, "click");
      release("click");
    }
  };
  btn.onpointerdown = (e) => {
    if (e.button !== 0) return;
    btn.setPointerCapture(e.pointerId);
    press(btn.dataset.shot, e.pointerId);
  };
  btn.onpointerup = (e) => release(e.pointerId);
  btn.onlostpointercapture = (e) => {
    if (held?.id === e.pointerId) held = null;
  };
  btn.oncontextmenu = (e) => e.preventDefault();
}
window.onkeydown = (e) => {
  if (menu.open) return;
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (replay.active) {
    if (e.code === "Escape") stopReplay();
    return;
  }
  if (e.code === "KeyR" && !home && game.phase === "ready" && replay.n > 1) {
    playReplay();
    return;
  }
  if (e.code === "Escape" && !e.repeat && !home) {
    e.preventDefault();
    modal("pause");
    return;
  }
  if (home && e.code !== "Space") return;
  if (home && e.target.closest("button")) return;
  if (e.code === "KeyV" && !e.repeat) $("#spinMode").click();
  keys.add(e.code);
  if (bindings[e.code]) {
    e.preventDefault();
    if (!e.repeat) press(bindings[e.code], e.code);
  }
};
window.onkeyup = (e) => {
  keys.delete(e.code);
  release(e.code);
};
function away() {
  reset();
  if (replay.active) {
    replay.playing = false;
    return;
  }
  if (!home && !menu.open && !game.over) modal("pause");
}
window.onblur = away;
document.onvisibilitychange = () => {
  if (document.hidden) away();
};
const pad = $("#pad");
pad.onpointerdown = (e) => {
  pad.setPointerCapture(e.pointerId);
  pad.onpointermove(e);
};
pad.onpointermove = (e) => {
  if (!pad.hasPointerCapture(e.pointerId)) return;
  const a = pad.getBoundingClientRect(),
    d = a.width * 0.32;
  const x = (e.clientX - a.left - a.width / 2) / d,
    y = (e.clientY - a.top - a.height / 2) / d;
  const n = Math.max(1, Math.hypot(x, y));
  joy = [x / n, y / n];
  $("#stick").style.transform =
    "translate(" + joy[0] * d + "px," + joy[1] * d + "px)";
};
pad.onlostpointercapture = () => {
  joy = [0, 0];
  $("#stick").style.transform = "";
};
function hud() {
  const m = game,
    stage = m.mode === "cup",
    target = m.mode === "target",
    rush = m.mode === "rush",
    rival = rivals[m.level];
  const ready = m.phase === "ready",
    waiting = m.phase === "break" || m.over;
  $("#energy").value = m.you.energy;
  put("#leftName", m.drill ? "得分" : "你");
  put("#rightName", target ? "球" : rush ? "命" : rival.name);
  $("#leftName").classList.toggle("serve", !m.drill && !m.server);
  $("#rightName").classList.toggle("serve", !m.drill && !!m.server);
  put("#you", m.drill ? m.points : m.score[0]);
  put(
    "#cpu",
    target
      ? Math.min(10, m.round + (waiting ? 0 : 1)) + "/10"
      : rush
        ? m.lives
        : m.score[1],
  );
  put(
    "#rule",
    m.pressure ||
      (target
        ? "落點"
        : rush
          ? "救波"
          : m.mode === "singles"
            ? m.sideout
              ? "發球制"
              : "每球得分"
            : stage
              ? "第 " + (m.stage + 1) + " 關"
              : "搶 5 分"),
  );
  put(
    "#action",
    ready ? (m.drill ? "開波" : m.server ? "接發" : "發球") : "平擊",
  );
  put(
    "#count",
    m.live
      ? target
        ? m.goal[2]
        : rush
          ? "連救 " + m.points
          : m.shots + " 拍"
      : "",
  );
  put(
    "#speed",
    m.live
      ? (m.receiving && !m.drill ? rival.name + " " : "") +
          names[m.type] +
          "  " +
          m.speed +
          " km/h"
      : "",
  );
  $("#flash").hidden = m.phase !== "break";
  $("#again").hidden = !(ready && replay.n > 1);
  let msg = "",
    state = "";
  if (ready) {
    msg = m.drill
      ? target
        ? "打中靶心 · 10 球挑戰"
        : "守住 3 條命 · 接連環球"
      : m.server
        ? "對手發球 · 撳「接發」準備"
        : stage
          ? rival.name + " · " + rival.style + " · 你發球"
          : "按住蓄力 · 放手發球";
  } else if (m.receiving) {
    if (m.canSmash) {
      msg = "高波！ 可以扣殺";
      state = "smash";
    } else if (m.legal && m.close) {
      msg = "出拍！";
      state = "go";
    } else if (
      m.highCue &&
      !m.bounced &&
      m.contactTime - m.clock > 0.035 &&
      m.contactTime - m.clock < 0.55
    ) {
      msg = "高波嚟緊 · 準備扣殺";
      state = "high";
    } else if (!m.bounced && !m.legal)
      msg = m.you.pos.z <= 2.19 ? "禁區 · 等球彈地" : "等球彈一次";
    else msg = m.auto ? "準備接波" : "追住黃圈";
  } else
    msg =
      m.qualityAtHit > 0.92 && !m.serve
        ? "靚擊！  " + names[m.type]
        : names[m.type] + "  ·  " + m.speed + " km/h";
  if (m.live && !m.receiving && !m.serve)
    msg =
      (m.perfect ? "PERFECT！ " : "") +
      m.lastHand +
      " · " +
      names[m.type] +
      " " +
      m.speed +
      " km/h";
  if (held) {
    const percent = Math.round(power() * 100);
    msg =
      (state || (m.receiving && !m.legal) ? msg + " · " : "") +
      names[held.type] +
      " " +
      percent +
      "%";
    $("#fill").style.width = percent + "%";
    $("#fill").style.background = hex(colors[held.type]);
  }
  if (flashUntil > m.clock && !state) msg = flash;
  $("#instructions").hidden = waiting;
  $("#meter").hidden = !held;
  put("#tip", msg);
  if ($("#tip").dataset.state !== state) $("#tip").dataset.state = state;
  for (const btn of shots) {
    btn.classList.toggle("active", btn.dataset.shot === held?.type);
    btn.classList.toggle(
      "ready",
      (state === "smash" || state === "high") && btn.dataset.shot === "smash",
    );
  }
}
function playReplay() {
  if (!replay.start()) return;
  reset();
  if (menu.open) menu.close();
  $("#play").hidden = true;
  $("#replay").hidden = false;
  put("#rate", "0.5×");
  view.resetReplay();
}
function stopReplay() {
  replay.active = false;
  reset();
  $("#play").hidden = false;
  $("#replay").hidden = true;
  view.layout = "";
  if (game.phase === "done") modal("result");
}
$("#seek").oninput = (e) => {
  replay.elapsed = replay.duration * (e.target.value / 1000);
  replay.playing = false;
  view.resetReplay();
};
function frameLoop(now) {
  const real = Math.min(0.12, Math.max(0, (now - prev) * 0.001));
  prev = now;
  if (replay.active) {
    const previous = replay.elapsed;
    const frame = replay.tick(real);
    view.drawReplay(frame, replay.elapsed - previous);
    put(
      "#shotType",
      (frame.receiving
        ? frame.drill
          ? "教練"
          : rivals[frame.level].name
        : "你") +
        " · " +
        names[frame.type] +
        "  " +
        frame.speed +
        " km/h",
    );
    put(
      "#run",
      replay.playing
        ? "暫停"
        : replay.elapsed >= replay.duration
          ? "再睇"
          : "播放",
    );
    $("#seek").value = (1000 * replay.elapsed) / replay.duration;
    requestAnimationFrame(frameLoop);
    return;
  }
  const editing = menu.open && menu.dataset.view === "kit";
  if (menu.open && !editing && view.layout && !needsDraw) {
    requestAnimationFrame(frameLoop);
    return;
  }
  needsDraw = false;
  if (!home) {
    if (game.live) view.adjust(real);
    const aiming = game.auto && (held || game.pending) && game.receiving;
    const dx = aiming ? 0 : horizontal(),
      dz = joy[1] + pressed("KeyS", "ArrowDown") - pressed("KeyW", "ArrowUp");
    const span = menu.open ? 0 : real * (game.live ? game.tempo : 1);
    for (let rem = span; rem > 0; rem -= 1 / 160) {
      game.step(Math.min(rem, 1 / 160), dx, dz);
      if (game.live) {
        view.fx.sample(game);
        replay.add(game);
      }
    }
    hud();
  }
  view.draw(real, home, editing, held?.type, power(), aim());
  requestAnimationFrame(frameLoop);
}
let needsDraw = true;
window.addEventListener("resize", () => {
  needsDraw = true;
});
lobby();
$("#loading").hidden = true;
requestAnimationFrame(frameLoop);
