import {
  PadBank,
  pushed,
  lifted,
  restoreBindings,
  padLayout,
  pulse,
} from "./pads.mjs";

const homeButton = "[data-mode=quick]";
const keyHints = { drive: "Space", smash: "J", drop: "K", spin: "L", lob: "I" };
const directions = { 12: [0, -1], 13: [0, 1], 14: [-1, 0], 15: [1, 0] };
const $ = (s) => document.querySelector(s);

function showFocus(button) {
  if (!button) return;
  button.focus({ preventScroll: true });
  button.scrollIntoView({ block: "nearest", inline: "nearest" });
}
function navigate(root, dir, accept, step) {
  const all = Array.from(
    root.querySelectorAll("button:not(:disabled),input:not(:disabled)"),
  ).filter((b) => b.getClientRects().length);
  const current = all.includes(document.activeElement)
    ? document.activeElement
    : null;
  if (!current) {
    const first =
      root.querySelector(homeButton) ||
      all.find((b) => b.id !== "close") ||
      all[0];
    showFocus(first);
    return;
  }
  if (step) {
    showFocus(all[(all.indexOf(current) + step + all.length) % all.length]);
    return;
  }
  if (accept) {
    current.click();
    return;
  }
  if (!dir) return;
  const [dx, dy] = directions[dir];
  const r = current.getBoundingClientRect();
  let selected = null,
    best = Infinity;
  for (const button of all) {
    const b = button.getBoundingClientRect();
    const x = b.left + b.width * 0.5 - r.left - r.width * 0.5;
    const y = b.top + b.height * 0.5 - r.top - r.height * 0.5;
    const forward = x * dx + y * dy;
    if (forward < 4) continue;
    const cross = Math.abs(x * dy - y * dx);
    const score =
      forward + cross * 1.75 + ((cross * cross) / (forward + 30)) * 0.38;
    if (score < best) {
      best = score;
      selected = button;
    }
  }
  showFocus(selected);
}

export function gameControllers({
  prefs,
  local,
  changed,
  screen,
  press,
  release,
  pause,
  dismiss,
  replay,
  disconnected,
  save,
}) {
  const bank = new PadBank();
  let active = null,
    mode = false,
    selection = -1,
    blocked = false,
    retry = 0;
  let layout = padLayout(prefs.bindings);
  const menu = $("#modal");
  const padState = () =>
    blocked
      ? "瀏覽器未開放手掣功能"
      : bank.slots.size
        ? "已連接 " + bank.slots.size + " 個手掣"
        : "未連接 · 按一下手掣按鈕再放手";
  function updateHints() {
    document.body.classList.toggle("using-pad", mode);
    for (const { key, type } of layout) {
      const button = $('footer [data-shot="' + type + '"] kbd');
      button.textContent = mode ? key : keyHints[type];
    }
    $("#movement kbd").textContent = mode ? "左搖桿" : "WASD";
    $("#spinMode").title = mode ? "LB 切換旋轉方式" : "切換旋轉方式 (V)";
  }
  function leave() {
    if (mode) {
      mode = false;
      updateHints();
    }
  }
  window.addEventListener("keydown", leave, true);
  window.addEventListener("pointerdown", leave, true);
  window.addEventListener("blur", () => bank.suspend());
  function panel(button, toggle) {
    selection = -1;
    return (
      '<p id="padState" role="status">' +
      padState() +
      "</p>" +
      "<p>左搖桿或方向掣走位，右搖桿向左右瞄準。長按儲力，放手出拍。按鍵名稱以標準排列顯示，A 喺下面，B 喺右面。</p>" +
      '<strong id="padPrompt">揀兩個按鍵交換球種</strong>' +
      '<div id="padBindings">' +
      layout
        .map(
          ({ key, label }, i) =>
            '<button data-cmd="bind-' +
            i +
            '" aria-pressed="false"><kbd>' +
            key +
            "</kbd><span>" +
            label +
            "</span></button>",
        )
        .join("") +
      "</div>" +
      '<div class="record"><div class="row"><span>LB</span><b>切換旋轉</b></div><div class="row"><span>RT</span><b>平擊或發球</b></div><div class="row"><span>Start</span><b>暫停或繼續</b></div><div class="row"><span>Back</span><b>重播上一球</b></div></div>' +
      "<p>選單用方向掣或 LB、RB 揀項目，A 確定、B 返回。重播用 A 播放，左右跳拍、X 轉視角、Y 睇球路、LB 判線、RB 轉速度。好友房間輸入暱稱同邀請碼時仍可用鍵盤。</p>" +
      toggle("rumble", "擊球震動 · 視乎手掣支援", prefs.rumble) +
      button("resetPad", "還原擊球鍵") +
      button("settings", "返回設定", true)
    );
  }
  function click(cmd) {
    if (cmd !== "rumble" && cmd !== "resetPad" && !/^bind-[0-4]$/.test(cmd))
      return false;
    if (cmd === "rumble") {
      prefs.rumble = !prefs.rumble;
      $('[data-cmd="rumble"]').setAttribute(
        "aria-pressed",
        String(prefs.rumble),
      );
      pulse(
        bank.slots.get(active) ?? [...bank.slots.values()][0],
        prefs.rumble,
        0.5,
      );
    } else {
      if (cmd === "resetPad") {
        prefs.bindings = restoreBindings();
        selection = -1;
      } else {
        const i = Number(cmd.slice(-1));
        if (selection < 0) selection = i;
        else {
          const keys = prefs.bindings;
          [keys[i], keys[selection]] = [keys[selection], keys[i]];
          selection = -1;
        }
      }
      layout = padLayout(prefs.bindings);
      $("#padPrompt").textContent =
        selection < 0
          ? "揀兩個按鍵交換球種"
          : "再揀一個按鍵，同 " + layout[selection].key + " 交換";
      layout.forEach(({ label }, i) => {
        const el = $('[data-cmd="bind-' + i + '"]');
        el.setAttribute("aria-pressed", String(i === selection));
        el.querySelector("span").textContent = label;
      });
      updateHints();
    }
    save();
    return true;
  }
  function focus() {
    if (!mode) return;
    const state = screen();
    if (state === "menu")
      showFocus($("#panel button:not(:disabled)") || $("#close"));
    else if (state === "home" && !$("#home").contains(document.activeElement))
      showFocus($(homeButton));
  }
  function onMenu(pad, state) {
    if (pushed(pad, 1) && state === "menu") {
      dismiss();
      focus();
      return;
    }
    if (pushed(pad, 9)) {
      if (state === "home") $("[data-open=settings]").click();
      else if (menu.dataset.view === "pause") dismiss();
      return;
    }
    const step = Number(pushed(pad, 5)) - Number(pushed(pad, 4));
    if (pad.nav || pushed(pad, 0) || step)
      navigate(
        state === "home" ? $("#home") : menu,
        pad.nav,
        pushed(pad, 0),
        step,
      );
  }
  function onReplay(pad) {
    if (pushed(pad, 4) && !$("#lineToggle").hidden) {
      $("#lineToggle").click();
      return;
    }
    const key =
      pushed(pad, 1) || pushed(pad, 8)
        ? "leave"
        : pushed(pad, 0) || pushed(pad, 9)
          ? "run"
          : pushed(pad, 2)
            ? "angle"
            : pushed(pad, 3)
              ? "route"
              : pushed(pad, 5) || pad.nav === 12
                ? "rate"
                : pad.nav === 14
                  ? "prevStroke"
                  : pad.nav === 15
                    ? "nextStroke"
                    : null;
    if (key) $('[data-cmd="' + key + '"]').click();
  }
  function onCourt(pad) {
    if (pushed(pad, 9)) {
      pause();
      return;
    }
    if (pushed(pad, 8)) {
      replay();
      return;
    }
    if (pushed(pad, 4)) $("#spinMode").click();
    const trigger = (button, type) => {
      const id = "pad/" + pad.index + "/" + button;
      if (lifted(pad, button)) release(id);
      if (pushed(pad, button)) press(type, id);
    };
    for (const { button, type } of layout) trigger(button, type);
    trigger(7, "drive");
  }
  function poll(now) {
    if (document.hidden || (blocked && now < retry)) return;
    let devices;
    try {
      devices = navigator.getGamepads?.();
      blocked = !devices;
    } catch {
      blocked = true;
    }
    if (blocked) retry = now + 2000;
    const states = bank.read(devices, now);
    const hint = $("#controllerHint");
    if (hint.hidden !== !states.length) hint.hidden = !states.length;
    const label = $("#padState");
    if (label && label.textContent !== padState())
      label.textContent = padState();
    if (local() && screen() === "court") {
      if (active !== null && bank.removed.includes(active)) {
        leave();
        active = null;
      }
      local().pads(states, layout, {
        pause,
        replay,
        changed: () => {
          bank.suspend();
          changed();
        },
      });
      return;
    }
    if (active !== null && bank.removed.includes(active)) {
      const old = active;
      active = null;
      const inUse = mode;
      leave();
      disconnected(old, inUse);
      bank.suspend();
      return;
    }
    for (const pad of states) {
      if (!pad.armed) continue;
      const moved = pad.nav || pad.pressed || Math.abs(pad.aim) > 0.25;
      if (!moved && (active !== pad.index || !pad.released)) continue;
      // A second connected controller must not steal a charged hit.
      if (!local() && active !== null && pad.index !== active && mode) continue;
      if (!mode || active !== pad.index) {
        const switching = mode && local();
        active = pad.index;
        mode = true;
        updateHints();
        const state = screen();
        if (!switching && (state === "menu" || state === "home")) {
          focus();
          if (pushed(pad, 9)) onMenu(pad, state);
          continue;
        }
      }
      const state = screen();
      if (state === "menu" || state === "home") {
        onMenu(pad, state);
        if (screen() !== state) return;
      } else if (state === "replay") onReplay(pad);
      else onCourt(pad);
    }
  }
  return {
    poll,
    reload() {
      layout = padLayout(prefs.bindings);
      selection = -1;
      bank.suspend();
      updateHints();
    },
    panel,
    click,
    focus,
    get pad() {
      return mode ? bank.slots.get(active) : null;
    },
    key(type) {
      return layout.find((entry) => entry.type === type)?.key;
    },
    vibrate(value) {
      if (mode) pulse(bank.slots.get(active), prefs.rumble, value);
    },
  };
}
