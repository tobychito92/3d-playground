import { kits } from "./athlete.js";
import {
  haircuts,
  hairColors,
  skinTones,
  canWear,
  shirtNumber,
  restorePlayer,
} from "./player-style.mjs";

const $ = (sel) => document.querySelector(sel);
const hex = (color) => "#" + color.toString(16).padStart(6, "0");
const stepper = (id, label, content) =>
  '<div class="changeStyle"><button aria-label="' +
  label +
  '上一個" data-dress="' +
  id +
  '-" >‹</button>' +
  content +
  '<button aria-label="' +
  label +
  '下一個" data-dress="' +
  id +
  '+">›</button></div>';
function palette(name, group, colors, index) {
  return (
    '<div class="look-row"><b>' +
    name +
    '</b><div class="swatches" role="group" aria-label="' +
    name +
    '">' +
    colors
      .map(
        ([n, c], i) =>
          '<button data-look="' +
          group +
          '" data-swatch="' +
          i +
          '" aria-label="' +
          n +
          '" title="' +
          n +
          '" aria-pressed="' +
          (i === index) +
          '" style="--swatch:' +
          hex(c) +
          '"><i></i></button>',
      )
      .join("") +
    "</div></div>"
  );
}
const shirtHint = ["", "", "", "贏海灣盃解鎖", "贏世界巡迴賽解鎖"];

export function locker({ prefs, save }) {
  const state = {
    fromLocal: false,
    index: 0,
    yaw: Math.PI,
    zoom: false,
    bounds: null,
  };
  const current = () => prefs.players[state.index];
  const kit = () => (state.index ? prefs.kit2 : prefs.kit);
  const stage = $("#lockerStage"),
    drag = $("#lockerDrag");
  let hold = null;
  function panel() {
    const p = current();
    return (
      '<div class="switch" id="lockerSeat" aria-label="選擇球員" role="group">' +
      ["P1 · 你", "P2 · 同機"]
        .map(
          (text, i) =>
            '<button data-dress="seat' +
            i +
            '" aria-pressed="' +
            (state.index === i) +
            '">' +
            text +
            "</button>",
        )
        .join("") +
      "</div>" +
      '<div class="look-row"><b>髮型</b>' +
      stepper(
        "cut",
        "髮型",
        '<span id="cutName">' + haircuts[p.cut] + "</span>",
      ) +
      "</div>" +
      palette("髮色", "hair", hairColors, p.hair) +
      palette("膚色", "skin", skinTones, p.skin) +
      '<div class="look-row"><b>背號</b>' +
      stepper(
        "number",
        "背號",
        '<input id="jerseyNumber" inputmode="numeric" maxlength="2" pattern="[0-9]*" aria-label="球衣背號 00 至 99" value="' +
          shirtNumber(p.number) +
          '">',
      ) +
      "</div>" +
      '<div class="row shirt-title"><b>球衣</b><span id="shirtName" role="status">' +
      kits[kit()].name +
      "</span></div>" +
      '<div id="shirtPicker">' +
      kits
        .map((k, i) => {
          const locked = !canWear(prefs, i);
          const title = k.name + (locked ? " · " + shirtHint[i] : "");
          return (
            '<button data-kit="' +
            i +
            '" aria-label="' +
            title +
            '" title="' +
            title +
            '" aria-pressed="' +
            (kit() === i) +
            '" aria-disabled="' +
            locked +
            '" style="--shirt:' +
            hex(k.color) +
            ";--trim:" +
            hex(k.trim) +
            '">' +
            '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#shirt"/></svg>' +
            (locked
              ? '<svg class="lock icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10V7a5 5 0 0 1 10 0v3"/><rect x="5" y="10" width="14" height="11" rx="3"/></svg>'
              : "") +
            "</button>"
          );
        })
        .join("") +
      "</div>" +
      '<div class="locker-done"><button data-dress="original" class="minor">重設造型</button><button class="major" data-cmd="close">完成</button></div>'
    );
  }
  function locate() {
    if (!$("#modal").open || $("#modal").dataset.view !== "kit") return;
    const r = $("#modal").getBoundingClientRect();
    const portrait = innerHeight >= innerWidth;
    stage.style.left = portrait ? "0" : r.right + "px";
    stage.style.bottom = portrait ? innerHeight - r.top + "px" : "0";
    const b = drag.getBoundingClientRect();
    if (b.width > 0 && b.height > 0)
      state.bounds = {
        x: b.x + b.width / 2,
        y: b.y + b.height / 2,
        w: b.width,
        h: b.height,
      };
  }
  new ResizeObserver(locate).observe($("#modal"));
  window.addEventListener("resize", locate);
  function turn(angle) {
    state.yaw = angle;
    for (const b of stage.querySelectorAll("[data-facing]")) {
      const d = Math.abs(Math.cos(angle) - Number(b.dataset.facing));
      b.setAttribute("aria-pressed", d < 0.15);
    }
  }
  function install(lite) {
    stage.classList.toggle("flat", lite);
    hold = null;
    if (lite) turn(Math.cos(state.yaw) > 0 ? 0 : Math.PI);
    else turn(state.yaw);
    const input = $("#jerseyNumber");
    input.onfocus = () => input.select();
    input.oninput = () => {
      input.value = input.value.replace(/[^0-9]/g, "").slice(0, 2);
      if (input.value) {
        current().number = Number(input.value);
        turn(0);
        save();
      }
    };
    input.onchange = input.onblur = () => {
      input.value = shirtNumber(current().number);
    };
    input.onkeydown = (e) => {
      if (e.code === "Enter") {
        input.blur();
        e.preventDefault();
      }
    };
    locate();
  }
  function sync() {
    const p = current();
    $("#cutName").textContent = haircuts[p.cut];
    $("#jerseyNumber").value = shirtNumber(p.number);
    $("#shirtName").textContent = kits[kit()].name;
    for (const b of document.querySelectorAll("[data-look]"))
      b.setAttribute(
        "aria-pressed",
        Number(b.dataset.swatch) === p[b.dataset.look],
      );
    for (const b of document.querySelectorAll("[data-kit]"))
      b.setAttribute("aria-pressed", Number(b.dataset.kit) === kit());
    for (const b of $("#lockerSeat").children)
      b.setAttribute("aria-pressed", b.dataset.dress === "seat" + state.index);
  }
  function click(b) {
    const d = b.dataset,
      cmd = d.dress;
    if (d.facing) {
      turn(d.facing === "1" ? 0 : Math.PI);
      return true;
    }
    if (d.kit !== undefined) {
      const n = Number(d.kit);
      if (!canWear(prefs, n)) {
        $("#shirtName").textContent = kits[n].name + " · " + shirtHint[n];
        return true;
      }
      prefs[state.index ? "kit2" : "kit"] = n;
    } else if (d.look) current()[d.look] = Number(d.swatch);
    else if (!cmd) return false;
    else if (cmd === "zoom") {
      state.zoom = !state.zoom;
      b.setAttribute("aria-pressed", String(state.zoom));
      b.textContent = state.zoom ? "全身" : "近鏡";
    } else if (cmd.startsWith("seat")) state.index = Number(cmd.slice(-1));
    else if (cmd === "original") {
      prefs.players[state.index] = restorePlayer(null, state.index);
      prefs[state.index ? "kit2" : "kit"] = state.index;
      turn(Math.PI);
    } else {
      const key = cmd.slice(0, -1),
        n = key === "cut" ? haircuts.length : 100;
      current()[key] = (current()[key] + (cmd.endsWith("+") ? 1 : -1) + n) % n;
      if (key === "number") turn(0);
    }
    sync();
    return true;
  }
  drag.onpointerdown = (e) => {
    if (e.button !== 0 || hold || stage.classList.contains("flat")) return;
    drag.setPointerCapture(e.pointerId);
    hold = { id: e.pointerId, x: e.clientX, angle: state.yaw };
  };
  drag.onpointermove = (e) => {
    if (hold?.id !== e.pointerId) return;
    turn(
      hold.angle +
        ((e.clientX - hold.x) * Math.PI * 2) /
          Math.max(190, state.bounds.w * 0.68),
    );
  };
  drag.onpointerup =
    drag.onpointercancel =
    drag.onlostpointercapture =
      (e) => {
        if (hold?.id === e.pointerId) hold = null;
      };
  return { state, panel, install, click, locate };
}
