import {
  FriendRoom,
  pretty,
  parseInvite,
  inviteCode,
  nickname,
} from "./friend-room.mjs";
import { Duel, friendBoard } from "./duel.mjs";
const states = {
  connecting: "連線中…",
  waiting: "等緊好友入房",
  searching: "搵緊房主…",
  paired: "雙方已到齊",
  reconnecting: "連線中斷 · 正在重連",
  full: "房間已滿",
  unsupported: "呢個瀏覽器未能安全連線，請用 HTTPS 網址開啟遊戲。",
  notFound: "搵唔到房主，請確認邀請碼同房主仍然在線。",
  service: "暫時連唔到房間服務，請稍後再試。",
  timeout: "等候逾時，房間已關閉。",
  invalid: "同步中斷，請重新開房。",
  ended: "好友已離開房間。",
  left: "已離開房間。",
};
const invite = (code) => location.href.split("#")[0] + "#rally=" + code;
const $ = (s) => document.querySelector(s);
const input = (id, label, placeholder, value = "", max = 10) =>
  '<label class="entry">' +
  label +
  '<input type="text" autocomplete="off" autocorrect="off" spellcheck="false" id="' +
  id +
  '" maxlength="' +
  max +
  '" placeholder="' +
  placeholder +
  '" value="' +
  value +
  '"></label>';
export function club({
  game,
  prefs,
  save,
  button,
  row,
  modal,
  lobby,
  begin,
  viewName,
  notice,
}) {
  let room = null,
    duel = null,
    limit = 5,
    code = parseInvite(
      location.hash.startsWith("#rally=") ? location.hash : "",
    );
  if (location.hash.startsWith("#rally=")) {
    try {
      history.replaceState(null, "", location.pathname + location.search);
    } catch {}
  }
  const disconnect = () => {
    const last = room;
    room = null;
    duel = null;
    if (last) void last.leave();
  };
  function refresh() {
    if (viewName() === "link") modal("link");
    if (viewName() === "result" && game.online) modal("result");
  }
  function connect(host) {
    if (room) return;
    const name = nickname($("#playerAlias").value);
    if (!host) {
      code = parseInvite($("#inviteInput").value);
      if (!code) {
        $("#linkError").textContent = "請貼上完整邀請連結或 20 位房間碼。";
        $("#inviteInput").focus();
        return;
      }
    }
    prefs.alias = name;
    save();
    room = new FriendRoom(host ? inviteCode() : code, host, name, {
      change(r) {
        if (r !== room) return;
        if (r.closed) {
          const why = r.state;
          if (game.online && game.phase === "done") {
            if (viewName() === "result") refresh();
          } else {
            disconnect();
            lobby();
            notice(states[why] || "房間已關閉");
          }
        } else refresh();
      },
      packet: (data) => duel?.receive(data),
      pose: (data) => duel?.sample(data),
    });
    duel = new Duel(game, room, { begin: () => begin("friends"), refresh });
    modal("link");
    void room.open();
  }
  const board = (items) => {
    const rows = friendBoard(items);
    return (
      '<div class="record standings">' +
      (rows.length
        ? row("球手", "勝場 / 場數　得分") +
          rows
            .slice(0, 15)
            .map((r, i) =>
              row(
                i + 1 + "　" + r.name,
                r.wins + " / " + r.matches + "　" + r.points,
              ),
            )
            .join("")
        : "未有完場紀錄") +
      "</div>"
    );
  };
  function panel(name) {
    if (name === "friends") {
      const join =
        input(
          "inviteInput",
          "加入好友房間",
          "邀請連結或房間碼",
          code ? pretty(code) : "",
          1024,
        ) +
        '<p role="status" id="linkError"></p>' +
        button("netJoin", "加入房間", !!code);
      return [
        "好友對戰",
        input(
          "playerAlias",
          "球手名 · 最多 10 字",
          "輸入暱稱",
          nickname(prefs.alias),
        ) +
          (code ? join : "") +
          button("netCreate", "建立房間", !code) +
          (!code ? join : "") +
          button("netBoard", "好友排行榜") +
          "<p>雙人即時單打，兩邊都用標準裝備。只將邀請連結畀信任嘅朋友。開房或加入先會連線。</p>",
      ];
    }
    if (name === "netBoard")
      return [
        "好友排行榜",
        "<p>呢部裝置最近 50 場好友賽，按勝場再按得分排列。同名會合併。</p>" +
          board(prefs.friends) +
          button("friends", "返回"),
      ];
    if (name !== "link" || !room) return null;
    const r = room;
    const nameTag =
      '<div class="seats"><span>' +
      r.name +
      "</span><i>VS</i><span>" +
      (r.otherName || "等候中") +
      "</span></div>";
    let html =
      nameTag +
      '<p class="wire" role="status">' +
      (r.paired && !r.host ? "已加入 · 等房主開賽" : states[r.state]) +
      "</p>";
    if (r.host) {
      html +=
        '<div class="ticket"><small>私人邀請碼</small><input readonly aria-label="房間碼" id="inviteCode" value="' +
        pretty(r.code) +
        '"></div>' +
        '<div class="row">' +
        button("netCopy", "複製連結") +
        (navigator.share
          ? button("netShare", "分享邀請")
          : button("netCode", "複製房間碼")) +
        '</div><p id="inviteStatus" role="status"></p>';
      html +=
        '<div class="switch">' +
        [5, 7, 11]
          .map(
            (n) =>
              '<button aria-pressed="' +
              (limit === n) +
              '" data-cmd="netLimit' +
              n +
              '">搶 ' +
              n +
              " 分</button>",
          )
          .join("") +
        "</div>";
      if (r.paired) html += button("netStart", "開始對戰", true);
    }
    return [
      r.host ? "好友房間" : "已收到邀請",
      html + button("netExit", "離開房間"),
    ];
  }
  function click(cmd) {
    if (!cmd?.startsWith("net")) return false;
    if (cmd === "netCreate" || cmd === "netJoin") connect(cmd === "netCreate");
    else if (cmd === "netBoard") modal(cmd);
    else if (cmd === "netExit") {
      disconnect();
      lobby();
    } else if (cmd.startsWith("netLimit")) {
      limit = Number(cmd.slice(8));
      refresh();
    } else if (cmd === "netStart" || cmd === "netAgain")
      duel?.request(prefs.venue, prefs.sky, limit);
    else if (room) {
      const url = invite(room.code);
      const share = cmd === "netShare";
      const value = cmd === "netCode" ? pretty(room.code) : url;
      const label = $("#inviteStatus");
      const fallback = () => {
        const field = $("#inviteCode");
        if (!field) return;
        field.value = value;
        field.focus();
        field.select();
        label.textContent = "長按複製上面嘅邀請資料";
      };
      try {
        if (share)
          navigator.share({ title: "Rally Bay · 好友對戰", url }).catch((e) => {
            if (e.name !== "AbortError") fallback();
          });
        else
          navigator.clipboard.writeText(value).then(() => {
            label.textContent = "已複製，傳畀好友就可以入房。";
          }, fallback);
      } catch {
        fallback();
      }
    }
    return true;
  }
  function result() {
    if (!room || !duel) return "";
    const again = room.closed
      ? "<p>好友已離開</p>"
      : duel.next
        ? "<strong>等緊對方確認再戰</strong>"
        : button(
            "netAgain",
            duel.theirNext ? "好友邀請再戰" : "再戰一局",
            true,
          );
    return again + "<p>今間房 · 累計戰績</p>" + board(duel.results);
  }
  window.addEventListener("pagehide", disconnect);
  return {
    panel,
    click,
    result,
    disconnect,
    get duel() {
      return duel;
    },
    get room() {
      return room;
    },
    get rival() {
      return duel?.rivalName || "好友";
    },
    get invited() {
      return !!code;
    },
    played() {
      if (!duel) return;
      prefs.friends.unshift([duel.localName, duel.rivalName, ...game.score]);
      prefs.friends.length = Math.min(prefs.friends.length, 50);
    },
    sync() {
      if (!game.online || !room || game.phase === "done") return;
      room.pause(!!viewName() || document.hidden);
    },
  };
}
