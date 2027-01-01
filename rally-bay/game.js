import { locker } from "./locker.js";
import { restorePlayer, canWear } from "./player-style.mjs";
import { localPlay } from "./local-play.js";
import { restoreBindings } from "./pads.mjs";
import { gameControllers } from "./controller.js";
import { hkDay, dayLabel, recordDaily, restoreDaily } from "./daily.mjs";
import { dailyInfo, dailyResult, copyScore } from "./daily-panel.js";
import { lessons, progress, spinType } from "./training.mjs";
import { courseList, briefing, learned, guidance } from "./school.js";
import { club } from "./club.js";
import { nickname } from "./friend-room.mjs";
import { restore, award, equip, train, venues, gear, tour } from "./career.mjs";
import { Review } from "./review.mjs";
import { replayPanel } from "./replay-panel.js";
import { Replay } from "./replay.mjs";
import { Match, modes } from "./match.mjs";
import { levels, rivals } from "./opponent.mjs";
import { names, colors } from "./physics.mjs";
import { skies } from "./coast.js";
import { kits } from "./athlete.js";
import { View } from "./view.js";
import { CanvasCourt } from "./canvas-court.js";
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
let lessonIndex = 0;
const spins = ["spin", "top", "slice"];
const styles = ["底線防守", "旋轉控球", "上網進攻", "戰術調動", "適應型"];
const storageKey = "rallybay.v3";
const prefs = {
  friends: [],
  school: progress(),
  daily: [],
  alias: "",
  career: restore(),
  venue: 0,
  profile: -1,
  history: [],
  kit: 0,
  kit2: 1,
  players: [restorePlayer(), restorePlayer(null, 1)],
  stage: 0,
  sky: 0,
  level: 1,
  quality: 1,
  auto: true,
  leftHand: false,
  motion: !matchMedia("(prefers-reduced-motion: reduce)").matches,
  sound: true,
  bindings: restoreBindings(),
  rumble: false,
  champion: false,
  bests: {},
};
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved) {
    prefs.alias = nickname(saved.alias);
    prefs.players = [0, 1].map((i) => restorePlayer(saved.players?.[i], i));
    prefs.bindings = restoreBindings(saved.bindings);
    prefs.rumble = saved.rumble === true;
    prefs.school = progress(saved.school);
    prefs.daily = restoreDaily(saved.daily);
    if (Array.isArray(saved.friends))
      prefs.friends = saved.friends
        .filter((a) => Array.isArray(a) && a.length === 4)
        .slice(0, 50);
    prefs.career = restore(saved.career);
    if (Number.isInteger(saved.venue) && venues[saved.venue])
      prefs.venue = saved.venue;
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
        saved[key] <= (key === "kit" ? 4 : 2)
      )
        prefs[key] = saved[key];
    for (const key of ["auto", "sound", "champion", "leftHand", "motion"])
      if (typeof saved[key] === "boolean") prefs[key] = saved[key];
    if (!canWear(prefs, prefs.kit)) prefs.kit = 0;
    if (canWear(prefs, saved.kit2)) prefs.kit2 = saved.kit2;
    for (const [key, val] of Object.entries(saved.bests || {}))
      if (Number.isFinite(val) && val >= 0) prefs.bests[key] = val;
  }
} catch {}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(prefs));
  } catch {}
}
const wardrobe = locker({ prefs, save });
const playback = replayPanel($, put);
const rolling = new Replay();
const review = new Review();
let replay = rolling,
  reviewScroll = 0;
function clearClips() {
  review.clear();
  replay = rolling;
  replay.clear();
}
const fx = courtSound(),
  game = new Match(Math.random, event);
function makeView() {
  if (new URLSearchParams(location.search).get("renderer") !== "lite") {
    const canvas = document.createElement("canvas");
    let context;
    try {
      context = canvas.getContext("webgl2", {
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {}
    if (context) {
      const glView = new View(game, prefs, canvas, context);
      canvas.addEventListener("webglcontextlost", () => {
        // Three.js will restore its resources if the browser brings the GPU
        // back promptly. Otherwise preserve the ongoing match in Canvas.
        if (view !== glView) return;
        away();
        setTimeout(() => {
          if (view !== glView || !context.isContextLost()) return;
          const next = new CanvasCourt(game, prefs);
          next.angle = view.angle;
          view = next;
          if (menu.open && menu.dataset.view === "kit") wardrobe.install(true);
          canvas.remove();
          needsDraw = true;
        }, 1200);
      });
      return glView;
    }
  }
  return new CanvasCourt(game, prefs);
}
let view = makeView();
const menu = $("#modal"),
  panel = $("#panel");
let message = "";
const online = club({
  game,
  prefs,
  save,
  button,
  row,
  modal,
  lobby,
  begin,
  viewName: () => (menu.open ? menu.dataset.view : null),
  notice: (text) => {
    message = text;
    modal("notice");
  },
});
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
  padPointer = null,
  flashUntil = -1,
  flash = "",
  newBest = false,
  prev = 0;
const local = localPlay({
  game,
  prefs,
  button,
  fx,
  ready: () => game.local && !menu.open && !replay.active && !home,
});
const controllers = gameControllers({
  prefs,
  local: () => (game.local ? local : null),
  changed() {
    if (!menu.open && !game.over) {
      modal("pause");
      put("#title", "手掣配對更新 · 已暫停");
    }
  },
  save,
  press,
  release,
  dismiss,
  screen: () =>
    menu.open ? "menu" : home ? "home" : replay.active ? "replay" : "court",
  pause: () => {
    if (!game.over) modal("pause");
  },
  replay: () => {
    if (!game.online && game.phase === "ready" && rolling.n > 1) playReplay();
  },
  disconnected(index, inUse) {
    if (inUse || String(held?.id).startsWith("pad/" + index + "/")) {
      if (!home && !menu.open && !game.over && !replay.active) {
        modal("pause");
        put("#title", "手掣斷線 · 已暫停");
      } else if (replay.active) {
        replay.playing = false;
        needsDraw = true;
      } else reset();
    }
  },
});
const pressed = (a, b) => +(keys.has(a) || keys.has(b));
const horizontal = () =>
  Math.max(
    -1,
    Math.min(
      1,
      joy[0] +
        (controllers.pad?.x || 0) +
        pressed("KeyD", "ArrowRight") -
        pressed("KeyA", "ArrowLeft"),
    ),
  );
const aim = () =>
  keys.has("KeyQ")
    ? -1
    : keys.has("KeyE")
      ? 1
      : controllers.pad?.aim || horizontal();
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
  needsDraw = true;
  document.body.classList.toggle("lefty", prefs.leftHand);
  selected("#difficulty button", prefs.level);
  selected("#lighting button", prefs.sky);
  $("#assist").setAttribute("aria-pressed", prefs.auto);
  game.auto = game.local ? local.settings.auto : prefs.auto;
  game.other?.sync();
  document.documentElement.style.setProperty(
    "--kit",
    hex(kits[prefs.kit].trim),
  );
  document.documentElement.style.setProperty(
    "--rival",
    hex(game.local ? kits[prefs.kit2].color : rivals[game.level].color),
  );
  put("#ground", "球場 · " + venues[prefs.venue]);
  toggleSound();
  save();
}
let displayDay;
const dailyLink = new URLSearchParams(location.search).get("daily");
function showDaily() {
  displayDay = hkDay();
  const record = prefs.daily.find((r) => r[0] === displayDay);
  put("#daily small", record ? "最佳 " + record[1] + " 分" : "挑戰 8 球");
  $("#daily").classList.toggle("done", !!record && record[1] >= 400);
}
function lobby() {
  showDaily();
  online.disconnect();
  $("#linkState").hidden = true;
  $("#replay").hidden = true;
  if (menu.open) menu.close();
  home = true;
  clearClips();
  reset();
  game.venue = null;
  game.start("quick", prefs.level);
  local.enter();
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
    friends: "私人房間 · 1v1",
    doubles: "2 對 2",
    career: tour[prefs.career.rank][0],
    quick: "每球得分 · 搶 5 分",
    singles: "11 分制 · 揀計分方式",
    cup: "第 " + (prefs.stage + 1) + " 關 / 3  ·  " + rivals[prefs.stage].name,
    target: "10 球瞄準靶心",
    rush: "3 次機會 · 連續回擊",
  };
  $("#modes").innerHTML = Object.entries(modes)
    .filter(([, m]) => !m.extra)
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
  clearClips();
  $("#replay").hidden = true;
  $("#linkState").hidden = true;
  reset();
  flashUntil = -1;
  newBest = false;
  const stage = tour[prefs.career.rank];
  if (mode !== "friends") {
    game.start(
      mode,
      mode === "local"
        ? 1
        : mode === "academy"
          ? 0
          : mode === "career"
            ? stage[2]
            : prefs.level,
      mode === "daily"
        ? hkDay()
        : mode === "academy"
          ? lessonIndex
          : prefs.stage,
      rallyScoring,
      mode === "local" ? local.settings : undefined,
    );
    if (!game.daily && !game.local) {
      game.venue = mode === "career" ? stage[1] : null;
      game.focusSkill = prefs.career.xp >= 300;
      game.gear = prefs.career.bat;
      game.training = prefs.career.training;
    }
    game.reward = null;
    if (mode === "career") game.profile = stage[3];

    if (
      prefs.profile >= 0 &&
      !game.drill &&
      !game.local &&
      mode !== "cup" &&
      mode !== "career"
    )
      game.profile = prefs.profile;
  }
  local.enter();
  document.body.dataset.screen = "play";
  $("#play").hidden = false;
  $("#home").hidden = true;
  $("#flash").hidden = true;
  $("#score").classList.toggle("drill", game.drill);
  put(
    "#matchName",
    game.session
      ? game.session.name
      : mode === "cup"
        ? "海灣盃  " + (game.stage + 1) + "/3"
        : mode === "friends"
          ? "好友 · " + online.rival
          : mode === "career"
            ? stage[0]
            : modes[mode].name + " · " + levels[game.level].name,
  );
  put("#movement span", prefs.auto ? "輔助跑位" : "手動走位");
  controls();
  if (game.local) local.show(false, controllers);
  else hud();
}
function reset() {
  local.reset();
  keys.clear();
  held = null;
  padPointer = null;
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
  return (game.local ? local.settings.auto : prefs.auto)
    ? "輔助跑位開啟，放開方向鍵自動追波。"
    : "手動走位，企喺黃圈後面半步接波。";
}
function recordKey() {
  return game.mode + "-" + game.level;
}
function result() {
  if (game.local) return local.result(row);
  if (game.daily) return dailyResult(game, prefs.daily, newBest, button);
  if (game.session) return learned(game, prefs.school, button);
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
  if (m.reward) {
    const { coins, xp, final } = m.reward;
    if (final) {
      title = "世界冠軍！";
      html += "<p>已解鎖翡翠球衣</p>";
    } else if (m.won) title = "晉級！";
    html +=
      row("巡迴賽獎勵", "+" + coins + " 金幣　+" + xp + " XP") +
      row("下一場", tour[prefs.career.rank][0]);
  }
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
      row(
        modes[m.mode].name,
        m.online ? online.rival : rival.name + " · " + levels[m.level].name,
      ) +
      row("完美擊球 / 失誤", s.perfects + " / " + s.faults) +
      row("最長來回", s.longest + " 拍") +
      row("扣殺 / 截擊次數", s.smashes + " / " + s.volleys) +
      row("最快球速", s.speed + " km/h") +
      "</div>";
    if (review.log.length)
      html += button("review", "逐球分析 · " + review.log.length + " 球");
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
    (m.online
      ? online.result()
      : button(
          "retry",
          m.reward
            ? "繼續巡迴賽"
            : next
              ? "下一關"
              : cup && !m.won
                ? "重試呢關"
                : "再玩一局",
          true,
        )) +
    (replay.n > 1 ? button("replay", "重播上一球") : "") +
    button("lobby", "返主選單");
  return [title, html];
}
function modal(viewName) {
  reset();
  let title = "",
    html = "";
  const m = game;
  const c = prefs.career;
  const link = online.panel(viewName);
  if (link) [title, html] = link;
  else
    switch (viewName) {
      case "notice":
        title = "好友房間";
        html =
          "<p>" +
          message +
          "</p>" +
          button("friends", "再試一次", true) +
          button("close", "返回");
        break;
      case "localSetup":
        title = "同機雙人 · 分屏對戰";
        html = local.setup();
        break;
      case "daily":
        showDaily();
        title = "每日挑戰";
        html = dailyInfo(
          prefs.daily,
          displayDay,
          button,
          dailyLink && dailyLink !== dayLabel(displayDay),
        );
        break;
      case "academy":
        title = "球技學堂";
        html = courseList(prefs.school);
        break;
      case "lesson":
        title = lessons[lessonIndex].name;
        html = briefing(lessonIndex, prefs.school, button);
        break;
      case "venues":
        title = "揀球場";
        html =
          venues
            .map((v, i) => button("venue" + i, v, i === prefs.venue))
            .join("") +
          "<p>巡迴賽會按賽程轉換球場。主選單右上角可以揀時段。</p>";
        break;
      case "shop":
        title = "裝備 · " + c.coins + " 金幣";
        html =
          "<p>打生涯巡迴賽賺金幣。揀已擁有嘅球拍就可以換裝。</p>" +
          gear
            .map(([name, ability, cost], i) =>
              button(
                "gear" + i,
                name +
                  " · " +
                  ability +
                  "　" +
                  (i === c.bat
                    ? "已裝備"
                    : c.owned[i]
                      ? "裝備"
                      : cost + " 金幣"),
                i === c.bat,
              ),
            )
            .join("") +
          button(
            "train",
            "體能訓練 " +
              c.training +
              "/5" +
              (c.training === 5 ? " · 已滿" : " · 80 金幣"),
          ) +
          "<p>每級降低衝刺消耗，提升體力恢復速度。</p>" +
          button("kit", "換球衣") +
          button("career", "生涯巡迴賽");
        break;
      case "career":
        title = "生涯巡迴賽";
        html =
          row(
            "Lv. " + (1 + Math.floor(c.xp / 150)) + " · " + c.xp + " XP",
            c.coins + " 金幣",
          ) +
          row("世界冠軍 × " + c.titles, gear[c.bat][0]) +
          '<div class="record">' +
          tour
            .map(([name, v], i) =>
              row(
                (i < c.rank ? "✓ " : i === c.rank ? "▶ " : "") + name,
                venues[v],
              ),
            )
            .join("") +
          "</div>" +
          "<p>搶 5 分。300 XP 解鎖完美擊球體力回復，奪冠解鎖翡翠球衣。每場結束自動儲存喺呢個瀏覽器。</p>" +
          button("tour", "開賽 · " + tour[c.rank][0], true) +
          button("shop", "裝備同訓練");
        break;

      case "scoring":
        title = "經典單打 · 11 分制";
        html =
          "<p>先取 11 分兼領先兩分勝出。贏咗嗰球嘅一方發下一球。</p>" +
          button("rally11", "每球得分 · 贏一球加一分", true) +
          button("side11", "傳統制 · 只計發球方得分") +
          "<p>傳統制下，接發方贏波只會攞到發球權，比分維持不變。</p>";
        break;
      case "review":
        title = "逐球分析";
        html = review.panel(m, button, row);
        break;
      case "pause":
        title = "暫停";
        html =
          "<p>" +
          (m.daily
            ? modes.daily.note +
              " " +
              lessons.find((t) => t.id === m.task.id).tip
            : m.session
              ? lessons[m.session.index].tip
              : m.mode === "singles" && !m.sideout
                ? "每球得分，先到 11 分兼領先 2 分。"
                : modes[m.mode].note) +
          " " +
          assistLabel() +
          "</p>" +
          button("close", "繼續", true) +
          (review.log.length && !m.online ? button("review", "逐球分析") : "") +
          '<div class="row">' +
          button("help", "玩法") +
          button("settings", "設定") +
          "</div>" +
          '<div class="row">' +
          (m.online ? "" : button("restart", "重新開始")) +
          button("lobby", "返主選單") +
          "</div>";
        break;
      case "kit":
        title = "球員造型";
        html = wardrobe.panel();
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
              row(
                (rivals[l]?.name || "對手") + " · " + n + " 拍",
                a + " – " + b,
              ),
            )
            .join("") +
          button("settings", "返回");
        break;
      case "controller":
        title = "手掣設定";
        html = controllers.panel(button, toggle);
        break;
      case "settings":
        title = "設定";
        html =
          toggle(
            "assist",
            "輔助跑位",
            m.local ? local.settings.auto : prefs.auto,
          ) +
          toggle("sound", "音效", prefs.sound) +
          (m.local
            ? ""
            : toggle("leftHand", "左手擊球 · 對調觸控", prefs.leftHand)) +
          toggle("motion", "鏡頭飄移及震動", prefs.motion) +
          button("controller", "手掣設定") +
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
          (view instanceof CanvasCourt
            ? "<p>輕量畫面啟用中。畫質只調節解像度，玩法一樣。</p>"
            : "<p>「自動」會按流暢度調節解像度同陰影。</p>");
        if (home)
          html +=
            button("records", "比賽紀錄") +
            "<p>對手打法 · 快速對戰及單打</p>" +
            ["跟隨難度", ...styles]
              .map((s, i) => button("profile" + i, s, prefs.profile === i - 1))
              .join("");
        if (!home && m.mode !== "cup" && !m.online && !m.daily)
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
        if (m.local) {
          html =
            local.help +
            button("controller", "手掣設定") +
            button("pause", "知道了", true);
          break;
        }
        html =
          (home ? button("academy", "去球技學堂試打", true) : "") +
          button("controller", "手掣操作同設定") +
          "<strong>走位同擊球</strong><p>用 WASD、方向鍵或搖桿走位。" +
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
  if (viewName === "kit") wardrobe.install(view instanceof CanvasCourt);
  menu.scrollTop = 0;
  controllers.focus();
  online.sync();
}
function dismiss() {
  if (menu.dataset.view === "kit" && wardrobe.state.fromLocal) {
    wardrobe.state.fromLocal = false;
    modal("localSetup");
    return;
  }
  if (menu.dataset.view === "controller") {
    modal("settings");
    return;
  }
  if (menu.dataset.view === "review") {
    modal(game.phase === "done" ? "result" : "pause");
    return;
  }
  if (menu.dataset.view === "link") {
    online.disconnect();
    lobby();
    return;
  }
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
  online.sync();
}
menu.oncancel = (e) => {
  e.preventDefault();
  dismiss();
};
$("#close").onclick = dismiss;
function event(what, m) {
  if (m.local) local.event(what, m);
  if (m.online) online.duel?.event(what, m);
  view.event(what, m);
  fx.play(what, m);
  if (what === "hit") {
    if (!m.local && !m.receiving && !m.partnerHit)
      controllers.vibrate(m.type === "smash" ? 0.93 : m.perfect ? 0.74 : 0.33);
    if (m.shots === 1) rolling.clear();
    rolling.add(m, true);
  }
  if (what === "bounce" || what === "cord") rolling.add(m, true);
  if (what === "point") {
    rolling.add(m, true);
    review.point(m, rolling);
    held = null;
    if (m.local) return;
    const left = $("#flash");
    left.hidden = false;
    left.classList.toggle("lost", !m.lastWon);
    const winner = m.doubles
      ? m.lastWon
        ? "我方"
        : "對方"
      : m.lastWon
        ? "你"
        : m.online
          ? online.rival
          : rivals[m.level].name;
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
      m.session
        ? "成功 " +
            m.points +
            " / " +
            m.round +
            (m.daily ? "　" + m.session.score + " 分" : "")
        : m.drill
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
    if (m.mode === "career") m.reward = award(prefs.career, m.won);
    if (m.daily) {
      newBest = recordDaily(prefs.daily, m.session);
    } else if (m.session) {
      const i = m.session.index;
      prefs.school[i] = Math.max(prefs.school[i], m.points);
    } else if (m.drill) {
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
    if (m.online) online.played();
    else if (!m.drill && !m.local) {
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
  if (
    !btn ||
    btn.disabled ||
    btn.dataset.shot ||
    btn.dataset.localshot ||
    btn.classList.contains("turnSpin")
  )
    return;
  const d = btn.dataset,
    cmd = d.cmd || d.open;
  if (replay.active && ["angle", "route", "run"].includes(cmd))
    playback.lines.close();
  if (menu.open && menu.dataset.view === "kit" && wardrobe.click(btn)) {
    controls();
    fx.play("tap");
    return;
  }
  if (controllers.click(cmd)) {
    fx.play("tap");
    return;
  }
  if (online.click(cmd)) {
    fx.play("tap");
    return;
  }
  if (cmd === "localLooks" || cmd === "kit") {
    wardrobe.state.fromLocal = cmd === "localLooks";
    wardrobe.state.index = cmd === "localLooks" ? 1 : 0;
    modal("kit");
  } else if (cmd === "localSetup") {
    if (!home) lobby();
    modal(cmd);
  } else if (cmd === "localStart" || cmd === "localRematch") {
    if (cmd === "localRematch") local.settings.first = 1 - local.settings.first;
    begin("local", true);
  } else if (/^local(Limit|First|Run)\d+$/.test(cmd)) {
    const n = Number(cmd.match(/\d+$/)[0]);
    if (cmd.startsWith("localLimit")) local.settings.limit = n;
    if (cmd.startsWith("localFirst")) local.settings.first = n;
    if (cmd.startsWith("localRun")) local.settings.auto = !!n;
    for (const opt of btn.parentNode.children)
      opt.setAttribute("aria-pressed", opt === btn);
  } else if (cmd === "assist" && game.local) {
    local.settings.auto = !local.settings.auto;
    btn.setAttribute("aria-pressed", local.settings.auto);
  } else if (btn.classList.contains("sound") || cmd === "sound") {
    prefs.sound = !prefs.sound;
    fx.set(prefs.sound);
    fx.unlock();
    if (menu.open) btn.setAttribute("aria-pressed", prefs.sound);
  } else if (cmd === "leftHand" || cmd === "motion") {
    prefs[cmd] = !prefs[cmd];
    btn.setAttribute("aria-pressed", prefs[cmd]);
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
  } else if (btn.id === "assist" || cmd === "assist") {
    prefs.auto = !prefs.auto;
    btn.setAttribute("aria-pressed", prefs.auto);
    put("#movement span", prefs.auto ? "輔助跑位" : "手動走位");
  } else if (cmd?.startsWith("venue") && cmd !== "venues") {
    prefs.venue = Number(cmd.slice(5));
    prefs.sky = [0, 2, 0, 2, 1][prefs.venue];
    dismiss();
  } else if (cmd?.startsWith("gear") || cmd === "train") {
    const ok =
      cmd === "train"
        ? train(prefs.career)
        : equip(prefs.career, Number(cmd.slice(4)));
    modal("shop");
    if (!ok)
      put(
        "#title",
        cmd === "train" && prefs.career.training === 5
          ? "體能已滿級"
          : "金幣不足 · 去打巡迴賽",
      );
  } else if (cmd === "academy" || cmd?.startsWith("learn-")) {
    if (!home) lobby();
    if (cmd === "academy") modal("academy");
    else {
      lessonIndex = Number(cmd.slice(6));
      modal("lesson");
    }
  } else if (cmd === "startDaily") {
    if (displayDay !== hkDay()) modal("daily");
    else begin("daily");
  } else if (cmd === "copyDaily") copyScore(game);
  else if (cmd === "takeLesson") begin("academy");
  else if (d.mode === "friends") modal("friends");
  else if (d.mode === "career") modal("career");
  else if (cmd === "tour") begin("career");
  else if (d.mode === "singles") modal("scoring");
  else if (cmd === "rally11" || cmd === "side11")
    begin("singles", cmd === "rally11");
  else if (d.mode) begin(d.mode);
  else if (cmd === "replay") playReplay();
  else if (cmd === "backReport") dismiss();
  else if (cmd?.startsWith("clip-")) {
    reviewScroll = menu.scrollTop;
    playReplay(review.log[Number(cmd.slice(5))]?.clip);
  } else if (cmd === "leave") stopReplay();
  else if (cmd === "angle") view.angle = ((view.angle || 0) + 1) % 3;
  else if (cmd === "lineToggle") {
    playback.lines.toggle();
    view.resetReplay();
  } else if (cmd === "route") playback.route();
  else if (cmd === "prevStroke" || cmd === "nextStroke") {
    const direction = cmd === "prevStroke" ? -1 : 1;
    if (!playback.lines.move(direction)) replay.jump(direction);
    view.resetReplay();
  } else if (cmd === "rotate") {
    rotation = (rotation + 1) % 3;
    put("#spinMode", ["側旋", "上旋", "下旋"][rotation] + " ↻");
  } else if (cmd?.startsWith("profile")) {
    prefs.profile = Number(cmd.slice(7)) - 1;
    modal("settings");
  } else if (cmd === "rate") {
    replay.speed = replay.speed === 0.5 ? 1 : replay.speed === 1 ? 0.25 : 0.5;
    put("#rate", replay.speed + "×");
  } else if (cmd === "run") {
    if (replay.elapsed >= replay.duration) {
      replay.elapsed = 0;
      view.resetReplay();
    }
    replay.playing = !replay.playing;
  } else if (cmd === "lobby") lobby();
  else if (cmd === "retry" || cmd === "restart")
    begin(game.mode, game.rallyScoring);
  else if (cmd === "close") dismiss();
  else if (cmd) modal(cmd);
  if (replay.active) needsDraw = true;
  else controls();
  fx.play("tap");
});
function press(type, id) {
  if (held || menu.open || replay.active) return;
  fx.unlock();
  if (home) {
    begin("quick");
    return;
  }
  if (
    game.phase === "break" ||
    game.over ||
    (game.online && (!online.room?.ready || (!game.live && game.server)))
  )
    return;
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
  if (!game.online || online.room?.ready) game.input(held.type, power(), aim());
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
  btn.onpointercancel = btn.onlostpointercapture = (e) => {
    if (held?.id === e.pointerId) held = null;
  };
  btn.oncontextmenu = (e) => e.preventDefault();
}
window.onkeydown = (e) => {
  if (menu.open) return;
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (replay.active) {
    if (e.code === "KeyC" || (e.code === "Escape" && playback.lines.active)) {
      if (!e.repeat && !$("#lineToggle").hidden) $("#lineToggle").click();
      e.preventDefault();
      return;
    }
    if (e.code === "Escape") {
      if (!e.repeat) stopReplay();
      e.preventDefault();
    } else if (
      e.target.id !== "seek" &&
      (e.code === "ArrowRight" ||
        e.code === "ArrowLeft" ||
        e.code === "Home" ||
        e.code === "End")
    ) {
      e.preventDefault();
      if (e.code === "Home" || e.code === "End") {
        playback.lines.close();
        replay.seek(e.code === "Home" ? 0 : replay.duration);
      } else {
        const direction = e.code === "ArrowLeft" ? -1 : 1;
        if (!playback.lines.move(direction)) replay.jump(direction);
      }
      needsDraw = true;
      view.resetReplay();
    } else if (e.code === "Space" && !e.target.closest("button")) {
      e.preventDefault();
      if (!e.repeat) $("#run").click();
    }
    return;
  }
  if (
    e.code === "KeyR" &&
    !game.online &&
    !home &&
    game.phase === "ready" &&
    replay.n > 1
  ) {
    playReplay();
    return;
  }
  if (e.code === "Escape" && !e.repeat && !home) {
    e.preventDefault();
    modal("pause");
    return;
  }
  if (game.local) {
    local.keyboard(e, true);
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
  if (game.local && !menu.open && !replay.active) {
    local.keyboard(e, false);
    return;
  }
  keys.delete(e.code);
  release(e.code);
};
function away() {
  reset();
  if (replay.active) {
    needsDraw = true;
    replay.playing = false;
    return;
  }
  if (!home && !menu.open && !game.over) modal("pause");
}
window.onblur = away;
document.onvisibilitychange = () => {
  if (document.hidden) away();
  else online.sync();
};
const pad = $("#pad");
pad.onpointerdown = (e) => {
  if (padPointer !== null || e.button !== 0) return;
  padPointer = e.pointerId;
  pad.setPointerCapture(e.pointerId);
  pad.onpointermove(e);
};
pad.onpointermove = (e) => {
  if (e.pointerId !== padPointer || !pad.hasPointerCapture(e.pointerId)) return;
  const a = pad.getBoundingClientRect(),
    d = a.width * 0.32;
  const x = (e.clientX - a.left - a.width / 2) / d,
    y = (e.clientY - a.top - a.height / 2) / d;
  const n = Math.max(1, Math.hypot(x, y));
  joy = [x / n, y / n];
  $("#stick").style.transform =
    "translate(" + joy[0] * d + "px," + joy[1] * d + "px)";
};
pad.onpointerup =
  pad.onpointercancel =
  pad.onlostpointercapture =
    (e) => {
      if (e.pointerId !== padPointer) return;
      padPointer = null;
      joy = [0, 0];
      $("#stick").style.transform = "";
    };
function hud() {
  const m = game,
    stage = m.mode === "cup",
    target = m.mode === "target",
    rush = m.mode === "rush",
    rival = m.online ? { name: online.rival } : rivals[m.level];
  const ready = m.phase === "ready",
    waiting = m.phase === "break" || m.over;
  $("#energy").value = m.you.energy;
  put(
    "#leftName",
    m.doubles ? "我方" : m.session ? "成功" : m.drill ? "得分" : "你",
  );
  put(
    "#rightName",
    m.doubles
      ? "對方"
      : target || m.session
        ? "球"
        : rush
          ? "命"
          : m.online
            ? "好友"
            : rival.name,
  );
  $("#leftName").classList.toggle("serve", !m.drill && !m.server);
  $("#rightName").classList.toggle("serve", !m.drill && !!m.server);
  put("#you", m.drill ? m.points : m.score[0]);
  put(
    "#cpu",
    m.session
      ? Math.min(m.session.rounds.length, m.round + (waiting ? 0 : 1)) +
          "/" +
          m.session.rounds.length
      : target
        ? Math.min(10, m.round + (waiting ? 0 : 1)) + "/10"
        : rush
          ? m.lives
          : m.score[1],
  );
  put(
    "#rule",
    m.pressure ||
      (m.daily
        ? "每日"
        : m.session
          ? "學堂"
          : target
            ? "落點"
            : rush
              ? "救波"
              : m.mode === "singles"
                ? m.sideout
                  ? "發球制"
                  : "每球得分"
                : stage
                  ? "第 " + (m.stage + 1) + " 關"
                  : "搶 " + m.limit + " 分"),
  );
  put(
    "#action",
    ready
      ? m.drill && !m.task?.serve
        ? "開波"
        : m.server
          ? m.online
            ? "等候"
            : "接發"
          : "發球"
      : "平擊",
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
      ? (m.doubles
          ? m.receiving
            ? "對方 "
            : "我方 "
          : m.receiving && !m.drill
            ? rival.name + " "
            : "") +
          names[m.type] +
          "  " +
          m.speed +
          " km/h"
      : "",
  );
  $("#flash").hidden = m.phase !== "break";
  $("#again").hidden = m.online || !(ready && replay.n > 1);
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
  if (m.doubles && ready)
    msg = m.server ? "接發 · 隊友幫你守另一邊" : "你發球 · 隊友幫你守另一邊";
  if (m.live && m.doubles) {
    if (m.receiving && m.helping) msg = "隊友補位";
    else if (!m.receiving && m.partnerHit) msg = "隊友 · " + names[m.type];
  }
  if (m.online) {
    if (ready) msg = m.server ? "等緊好友發球" : "你發球 · 長按儲力";
    if (m.awaitReply && m.live) msg = "等緊對方回應…";
    const room = online.room;
    const locked = room && !room.ready && !room.paused;
    $("#linkState").hidden = !locked;
    if (locked)
      put(
        "#linkState",
        room.paired && room.otherPaused ? "好友暫停中" : "連線中斷 · 重連緊…",
      );
  }
  $("#latency").hidden = !m.online;
  if (m.online)
    put("#latency", online.room?.rtt ? online.room.rtt + " ms" : "");
  if (m.session && !waiting) [msg, state] = guidance(m, spins[rotation]);
  $("#spinMode").classList.toggle("suggest", state === "rotate");
  $("#flash").classList.toggle("teaching", !!m.session);
  if (controllers.pad && !m.session && !m.helping) {
    if (ready && !(m.online && m.server))
      msg = controllers.key("drive") + " · " + msg;
    if (state === "smash") msg = controllers.key("smash") + " · " + msg;
  }
  if (held) {
    const percent = Math.floor(power() * 100);
    msg =
      (state || (m.receiving && !m.legal) ? msg + " · " : "") +
      names[held.type] +
      " " +
      percent +
      "%";
    $("#fill").style.width = percent + "%";
    $("#fill").style.background = hex(colors[held.type]);
    if (m.task?.serve && ready) {
      state = percent >= 45 ? "go" : "";
      msg = percent + "% · " + (percent >= 45 ? "放手發球" : "蓄力到 45%");
    }
  }
  if (flashUntil > m.clock && !state) msg = flash;
  $("#instructions").hidden = waiting;
  $("#meter").hidden = !held;
  put("#tip", msg);
  if ($("#tip").dataset.state !== state) $("#tip").dataset.state = state;
  for (const btn of shots) {
    const charging =
      held &&
      (btn.dataset.shot === held.type ||
        (btn.dataset.shot === "spin" && spins.includes(held.type)));
    btn.classList.toggle("active", !!charging);
    const show = m.task && (ready || m.receiving) && !waiting;
    btn.classList.toggle(
      "coach",
      !!show &&
        btn.dataset.shot ===
          (ready ? "drive" : spinType(m.task.shot) ? "spin" : m.task.shot),
    );
    btn.classList.toggle(
      "ready",
      (state === "smash" || state === "high") && btn.dataset.shot === "smash",
    );
  }
}
function playReplay(clip = rolling) {
  if (!clip?.start()) return;
  replay = clip;
  reset();
  if (menu.open) menu.close();
  $("#play").hidden = true;
  $("#replay").hidden = false;
  playback.start(replay);
  view.resetReplay();
}
function stopReplay() {
  replay.active = false;
  playback.clear();
  view.fx.endReplay();
  reset();
  $("#play").hidden = false;
  $("#replay").hidden = true;
  view.layout = "";
  if (replay !== rolling) {
    replay = rolling;
    modal("review");
    menu.scrollTop = reviewScroll;
  } else if (game.phase === "done") modal("result");
}
$("#seek").oninput = (e) => {
  playback.lines.close();
  replay.seek(replay.duration * (e.target.value / 1000));
  view.resetReplay();
};
function frameLoop(now) {
  controllers.poll(now);
  if (home && displayDay !== hkDay()) {
    if (menu.open && menu.dataset.view === "daily") modal("daily");
    else showDaily();
  }
  // Leave the input and simulation clocks uncapped in matches.
  if (home && !needsDraw && view.layout && now - prev < 32) {
    requestAnimationFrame(frameLoop);
    return;
  }
  const real = Math.min(0.12, Math.max(0, (now - prev) * 0.001));
  prev = now;
  if (replay.active) {
    if (!replay.playing && !needsDraw && view.layout === "replay") {
      requestAnimationFrame(frameLoop);
      return;
    }
    needsDraw = false;
    const previous = replay.elapsed;
    const frame = replay.tick(real);
    view.drawReplay(frame, replay.elapsed - previous);
    playback.show(frame, online.rival);
    requestAnimationFrame(frameLoop);
    return;
  }
  const editing = menu.open && menu.dataset.view === "kit";
  view.editor = editing ? wardrobe.state : null;
  if (menu.open && !editing && view.layout && !needsDraw) {
    requestAnimationFrame(frameLoop);
    return;
  }
  needsDraw = false;
  if (!home) {
    if (game.live) view.adjust(real);
    const aiming = game.auto && (held || game.pending) && game.receiving;
    const dx = aiming ? 0 : horizontal(),
      dz =
        joy[1] +
        (controllers.pad?.z || 0) +
        pressed("KeyS", "ArrowDown") -
        pressed("KeyW", "ArrowUp");
    const pair = game.local ? local.input() : null;
    const span = menu.open ? 0 : real * (game.live ? game.tempo : 1);
    for (let rem = span; rem > 0; rem -= 1 / 160) {
      if (game.online) online.duel?.advance(Math.min(rem, 1 / 160), dx, dz);
      else if (pair)
        game.step(
          Math.min(rem, 1 / 160),
          pair[0].dx,
          pair[0].dz,
          pair[1].dx,
          pair[1].dz,
        );
      else game.step(Math.min(rem, 1 / 160), dx, dz);
      if (game.live) {
        view.fx.sample(game);
        rolling.add(game);
      }
    }
    if (pair) {
      game.other.sync();
      local.show(rolling.n > 1, controllers);
      view.drawLocal(real, pair);
      requestAnimationFrame(frameLoop);
      return;
    }
    hud();
  }
  view.draw(real, home, editing, held?.type, power(), aim());
  requestAnimationFrame(frameLoop);
}
let needsDraw = true;
window.addEventListener("resize", () => {
  view.resize();
  needsDraw = true;
});
lobby();
if (online.invited) modal("friends");
else if (dailyLink) modal("daily");
$("#loading").hidden = true;
requestAnimationFrame(frameLoop);
