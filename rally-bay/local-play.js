import { names, colors } from "./physics.mjs";
import { pushed, lifted, pulse } from "./pads.mjs";

const types = ["drive", "smash", "drop", "spin", "lob"];
const spins = ["spin", "top", "slice"];
const labels = ["側旋", "上旋", "下旋"];
const layouts = [
  {
    move: ["KeyA", "KeyD", "KeyW", "KeyS"],
    fire: ["Space", "KeyF", "KeyG", "KeyH", "KeyT"],
    spin: "KeyV",
  },
  {
    move: ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"],
    fire: ["Enter", "KeyJ", "KeyK", "KeyL", "KeyI"],
    spin: "KeyO",
  },
];
const short = (code) => code.replace(/^Key/, "");
const clamp = (x) => Math.max(-1, Math.min(1, x));
const $ = (s) => document.querySelector(s);
function write(el, s) {
  if (el.textContent !== s) el.textContent = s;
}
const intro =
  "<p>長按儲力，放手出拍。發球用平擊或旋轉。雙方都用標準球拍，每球得分，贏波發下一球。</p>";
const guide =
  '<div class="record local-guide"><div><b>走位</b><b>P1　WASD</b><b>P2　方向鍵</b></div>' +
  [...types, "cycle"]
    .map(
      (t, i) =>
        "<div><span>" +
        (i === 5 ? "轉旋向" : names[t]) +
        "</span>" +
        layouts
          .map((l) => "<kbd>" + short(l.fire[i] || l.spin) + "</kbd>")
          .join("") +
        "</div>",
    )
    .join("") +
  "</div>" +
  "<p>出拍時用左右鍵瞄準，P1 亦可用 Q / E。觸控可以喺球場拖動走位，按住擊球掣左右拉瞄準。按 R 重播，Esc 暫停。</p>" +
  "<p>一個手掣配 P2，兩個按連接編號配 P1、P2。右搖桿瞄準、LB 轉旋向、Start 暫停。可同時用鍵盤同手掣。</p>";

function seatHTML(i) {
  const keys = layouts[i];
  return (
    '<div class="seat" id="seat' +
    i +
    '">' +
    '<div class="courtMove"><i hidden></i></div><div class="seat-tag"><b>P' +
    (i + 1) +
    "</b><span></span><i></i></div>" +
    '<div class="seat-note"></div><div class="seat-shots">' +
    types
      .map(
        (type, k) =>
          '<button style="--tone:#' +
          colors[type].toString(16) +
          '" data-localshot="' +
          type +
          '" aria-label="P' +
          (i + 1) +
          " " +
          names[type] +
          '"><span>' +
          names[type] +
          "</span><kbd>" +
          short(keys.fire[k]) +
          "</kbd></button>",
      )
      .join("") +
    '<button class="turnSpin" aria-label="P' +
    (i + 1) +
    ' 切換旋轉方式"><span>側旋 ↻</span><kbd>' +
    short(keys.spin) +
    "</kbd></button></div></div>"
  );
}

export function localPlay({ game, prefs, fx, button, ready }) {
  const hud = $("#localHud");
  hud.innerHTML =
    seatHTML(0) +
    seatHTML(1) +
    '<div id="pairScore" role="status"><b></b><strong></strong><span></span><strong></strong><b></b></div>' +
    '<button id="pairAgain" data-cmd="replay" hidden>↺ 重播</button>';
  const board = $("#pairScore").children;
  const keys = new Set();
  const seats = layouts.map((layout, i) => {
    const root = $("#seat" + i);
    return {
      layout,
      i,
      root,
      spin: 0,
      x: 0,
      z: 0,
      info: root.querySelector(".seat-tag span"),
      energy: root.querySelector(".seat-tag i"),
      note: root.querySelector(".seat-note"),
      spinLabel: root.querySelector(".turnSpin span"),
      buttons: [...root.querySelectorAll(".seat-shots button")],
      cursor: root.querySelector(".courtMove i"),
    };
  });
  const side = (i) => (i ? game.other : game);
  const settings = { first: 0, limit: 5, auto: true };
  function reset() {
    keys.clear();
    for (const s of seats) {
      s.held = s.move = null;
      s.x = s.z = 0;
      s.cursor.hidden = true;
      s.until = -1;
    }
  }
  function enter() {
    reset();
    for (const s of seats) {
      s.pad = null;
      s.padHints = false;
    }
    hud.hidden = !game.local;
    $("#play").classList.toggle("local", game.local);
  }
  function rotate(i) {
    const s = seats[i];
    s.spin = (s.spin + 1) % 3;
  }
  function alert(i, text, duration = 0.46) {
    const s = seats[i];
    s.until = game.clock + duration;
    s.message = text;
  }
  function press(i, type, id, origin) {
    if (!ready()) return;
    const s = seats[i],
      m = side(i);
    if (s.held || game.over || (!m.receiving && m.live)) return;
    if (!m.live) {
      if (m.phase !== "ready" || m.server) return;
      if (type !== "drive" && type !== "spin")
        return alert(i, "用平擊或旋轉發球", 1.1);
    }
    if (type === "spin" && m.live) type = spins[s.spin];
    fx.unlock();
    s.held = { type, id, since: performance.now(), origin, drag: 0 };
  }
  function charge(s) {
    return s.held ? Math.min(1, (performance.now() - s.held.since) / 800) : 0;
  }
  function movement(s, axis) {
    const offset = axis === "x" ? 0 : 2;
    const codes = s.layout.move;
    return clamp(
      s[axis] +
        (s.pad?.[axis] || 0) +
        Number(keys.has(codes[offset + 1])) -
        Number(keys.has(codes[offset])),
    );
  }
  function aim(s) {
    const q = s.i === 0 ? +keys.has("KeyE") - Number(keys.has("KeyQ")) : 0;
    return s.held?.drag || q || s.pad?.aim || movement(s, "x");
  }
  function release(i, id) {
    const s = seats[i];
    if (s.held?.id !== id) return;
    if (ready()) side(i).input(s.held.type, charge(s), aim(s));
    s.held = null;
  }
  function keyboard(e, down) {
    const code = e.code;
    const i = layouts.findIndex(
      (k, i) =>
        k.fire.includes(code) ||
        k.move.includes(code) ||
        k.spin === code ||
        (!i && ["KeyQ", "KeyE"].includes(code)),
    );
    if (i < 0) return;
    e.preventDefault();
    if (e.repeat) return;
    const s = seats[i];
    s.padHints = false;
    if (down) {
      keys.add(code);
      if (code === s.layout.spin) return rotate(i);
      const type = types[s.layout.fire.indexOf(code)];
      if (type) press(i, type, code);
    } else {
      keys.delete(code);
      release(i, code);
    }
  }
  for (const s of seats) {
    const { root, i } = s;
    root.querySelector(".turnSpin").onclick = () => rotate(i);
    for (const btn of root.querySelectorAll("[data-localshot]")) {
      btn.onpointerdown = (e) => {
        if (e.button !== 0) return;
        btn.setPointerCapture(e.pointerId);
        s.padHints = false;
        press(i, btn.dataset.localshot, e.pointerId, e.clientX);
      };
      btn.onpointermove = (e) => {
        if (s.held?.id !== e.pointerId) return;
        const distance = e.clientX - s.held.origin;
        s.held.drag = Math.abs(distance) > 7 ? clamp(distance / 55) : 0;
      };
      btn.onpointerup = (e) => release(i, e.pointerId);
      btn.onpointercancel = btn.onlostpointercapture = (e) => {
        if (s.held?.id === e.pointerId) s.held = null;
      };
      btn.onclick = (e) => {
        if (e.detail !== 0) return;
        press(i, btn.dataset.localshot, "accessible");
        release(i, "accessible");
      };
      btn.oncontextmenu = (e) => e.preventDefault();
    }
    const area = root.querySelector(".courtMove");
    area.onpointerdown = (e) => {
      if (s.move || e.button !== 0) return;
      s.move = { id: e.pointerId, x: e.clientX, y: e.clientY };
      area.setPointerCapture(e.pointerId);
      s.cursor.hidden = false;
      s.cursor.style.left = e.offsetX + "px";
      s.cursor.style.top = e.offsetY + "px";
      area.onpointermove(e);
    };
    area.onpointermove = (e) => {
      if (e.pointerId !== s.move?.id) return;
      const dx = e.clientX - s.move.x,
        dz = e.clientY - s.move.y;
      const length = Math.max(38, Math.hypot(dx, dz));
      s.x = dx / length;
      s.z = dz / length;
      s.cursor.style.setProperty(
        "--nudge",
        "translate(" + s.x * 27 + "px," + s.z * 27 + "px)",
      );
    };
    area.onlostpointercapture =
      area.onpointerup =
      area.onpointercancel =
        (e) => {
          if (e.pointerId !== s.move?.id) return;
          s.move = null;
          s.cursor.hidden = true;
          s.x = s.z = 0;
        };
  }
  function pads(states, layout, { pause, replay, changed }) {
    const list = states.slice().sort((a, b) => a.index - b.index);
    if (list.length < 2) list.unshift(null);
    let moved = false;
    for (const s of seats) {
      const next = list[s.i] ?? null;
      if (s.pad && next !== s.pad) moved = true;
      if (s.pad !== next) s.padHints = !!next;
      s.pad = next;
    }
    if (moved) {
      changed();
      return;
    }
    for (const s of seats) {
      const p = s.pad;
      if (!p?.armed) continue;
      if (p.pressed || p.nav || Math.abs(p.aim) > 0.25) s.padHints = true;
      if (pushed(p, 9)) {
        pause();
        return;
      }
      if (pushed(p, 8)) {
        replay();
        return;
      }
      if (pushed(p, 4)) rotate(s.i);
      const action = (key, type) => {
        const id = "pad/" + p.index + "/" + key;
        if (lifted(p, key)) release(s.i, id);
        if (pushed(p, key)) press(s.i, type, id);
      };
      for (const { button, type } of layout) action(button, type);
      action(7, "drive");
    }
  }
  function event(what, m) {
    if (what === "point") reset();
    if (what === "hit") {
      const i = m.receiving ? 1 : 0;
      const s = seats[i];
      pulse(
        s.pad,
        prefs.rumble,
        m.type === "smash" ? 0.93 : m.perfect ? 0.74 : 0.33,
      );
      s.until = -1;
    }
    if (what === "localMiss" || what === "miss") {
      const i = what === "miss" ? 0 : 1;
      alert(i, side(i).legal ? "未到擊球位置" : "等波彈地");
    }
  }
  function status(s, m) {
    if (game.phase === "break" || game.over)
      return "P" + (game.lastWon ? 1 : 2) + " +1";
    if (s.until > game.clock) return s.message;
    if (game.phase === "ready") return m.server ? "等對方發球" : "你發球";
    if (!m.receiving && m.around) return "繞柱球";
    if (!m.receiving)
      return (
        (m.perfect
          ? "完美" + (innerWidth < 620 ? "" : " · " + names[m.type])
          : names[m.type]) +
        " " +
        m.speed +
        " km/h"
      );
    if (!m.legal) return "等波彈地";
    if (m.aroundReady) return "繞柱 · 平擊";
    if (m.canSmash) return "扣殺！";
    if (m.close) return "出拍！";
    if (m.pending) return "準備出拍";
    return "接波";
  }
  function show(canReplay, controller) {
    const m = game;
    write(board[0], (m.server === 0 ? "● " : "") + "P1");
    write(board[1], String(m.score[0]));
    write(board[2], m.pressure || "搶 " + m.limit + " 分");
    write(board[3], String(m.score[1]));
    write(board[4], "P2" + (m.server === 1 ? " ●" : ""));
    const again = $("#pairAgain"),
      hide = !(canReplay && game.phase === "ready");
    if (again.hidden !== hide) again.hidden = hide;
    for (const s of seats) {
      const p = side(s.i);
      const input = s.held;
      const hit = p.canSmash || (p.close && p.legal);
      write(s.info, status(s, p));
      s.root.classList.toggle(
        "on-ball",
        hit || (game.phase === "ready" && !p.server),
      );
      s.energy.style.transform = "scaleX(" + p.you.energy + ")";
      write(s.spinLabel, labels[s.spin] + " ↻");
      const feedback = input
        ? names[input.type] + "　" + Math.round(100 * charge(s)) + "%"
        : m.phase === "break"
          ? m.label.replace("對手", "") + " · " + m.shots + " 拍"
          : "";
      write(s.note, feedback);
      s.note.style.setProperty("--power", charge(s) * 100 + "%");
      for (const [k, b] of s.buttons.entries()) {
        if (k < 5) {
          const type = types[k];
          b.classList.toggle(
            "charging",
            !!input &&
              (type === input.type ||
                (type === "spin" && spins.includes(input.type))),
          );
          b.classList.toggle(
            "recommended",
            hit &&
              (type === "smash" ? p.canSmash : type === "drive" && !p.canSmash),
          );
        }
        write(
          b.lastElementChild,
          s.padHints
            ? k === 5
              ? "LB"
              : controller.key(types[k])
            : short(s.layout.fire[k] || s.layout.spin),
        );
      }
    }
  }
  function input() {
    return seats.map((s) => {
      const p = side(s.i);
      return {
        held: s.held?.type,
        charge: charge(s),
        aim: aim(s),
        dx:
          game.auto && (s.held || p.pending) && p.receiving
            ? 0
            : movement(s, "x"),
        dz: movement(s, "z"),
      };
    });
  }
  function choices(cmd, opts, active, label) {
    return (
      '<div class="switch" role="group" aria-label="' +
      label +
      '">' +
      opts
        .map(
          ([value, text]) =>
            '<button data-cmd="' +
            cmd +
            value +
            '" aria-pressed="' +
            (active === value) +
            '">' +
            text +
            "</button>",
        )
        .join("") +
      "</div>"
    );
  }
  function setup() {
    return (
      "<p>每球得分 · 先到指定分數勝出</p>" +
      choices(
        "localLimit",
        [
          [5, "5 分"],
          [7, "7 分"],
          [11, "11 分"],
        ],
        settings.limit,
        "分數",
      ) +
      choices(
        "localFirst",
        [
          [0, "P1 先發"],
          [1, "P2 先發"],
        ],
        settings.first,
        "先發球",
      ) +
      choices(
        "localRun",
        [
          [1, "輔助跑位"],
          [0, "手動走位"],
        ],
        +settings.auto,
        "跑位方式",
      ) +
      button("localStart", "開始雙人對戰", true) +
      button("localLooks", "球員造型 · P1 同 P2") +
      guide
    );
  }
  function result(row) {
    const s = game.stats,
      t = game.other.stats;
    const html =
      '<div class="result">' +
      game.score.join(" – ") +
      '</div><div class="record">' +
      row("P1　／　P2", "兩邊數據") +
      [
        ["成功回擊", "returns"],
        ["完美擊球", "perfects"],
        ["扣殺", "smashes"],
        ["截擊", "volleys"],
        ["最快球速 km/h", "speed"],
      ]
        .map(([label, key]) => row(label, s[key] + "　／　" + t[key]))
        .join("") +
      row("最長來回", s.longest + " 拍") +
      "</div>" +
      button(
        "localRematch",
        "再打一次 · P" + (settings.first ? 1 : 2) + " 先發",
        true,
      ) +
      button("review", "逐球分析") +
      button("localSetup", "更改賽制") +
      button("lobby", "返主選單");
    return ["P" + (game.won ? 1 : 2) + " 贏咗！", html];
  }
  return {
    settings,
    enter,
    reset,
    keyboard,
    pads,
    event,
    show,
    input,
    setup,
    result,
    help: intro + guide,
  };
}
