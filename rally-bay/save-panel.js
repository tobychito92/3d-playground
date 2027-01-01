import { dayLabel, hkDay } from "./daily.mjs";
import { tour } from "./career.mjs";
import { lessonStars } from "./training.mjs";
import { makeBackup, readBackup, maxSaveBytes, candidate } from "./saves.mjs";

const statusText = {
  ready: "進度會自動儲存喺呢個瀏覽器。清除網站資料前，記得先下載備份。",
  memory: "未能寫入瀏覽器。今次進度可能會喺關閉後消失，請先下載備份。",
  damaged: "讀唔到原本嘅存檔。已停用自動覆寫，你可以揀一份完整備份還原。",
  conflict:
    "另一個分頁改咗存檔。呢頁暫停自動儲存，請先下載備份，再比較兩邊進度。",
};
const $ = (s) => document.querySelector(s);
function details(p) {
  return [
    ["巡迴賽", tour[p.career.rank][0]],
    ["經驗值", p.career.xp + " XP"],
    ["金幣", p.career.coins],
    ["世界冠軍", p.career.titles + " 次"],
    [
      "球技學堂",
      p.school.reduce((n, x) => n + lessonStars(x), 0) +
        " / " +
        p.school.length * 3 +
        " 星",
    ],
    ["每日挑戰", p.daily.length + " 日"],
    ["比賽紀錄", p.history.length + " 場"],
  ];
}
function compare(a, b, other) {
  const right = details(b);
  return (
    '<div class="save-compare"><div><span>進度</span><b>呢頁</b><b>' +
    other +
    "</b></div>" +
    details(a)
      .map(
        ([name, v], i) =>
          "<div><span>" +
          name +
          "</span><b>" +
          v +
          '</b><b class="' +
          (right[i][1] !== v ? "different" : "") +
          '">' +
          right[i][1] +
          "</b></div>",
      )
      .join("") +
    "</div>"
  );
}
export function savePanel({ store, button, toggle, modal, sync, notify }) {
  const file = $("#saveFile");
  let include = false,
    preview = null,
    request = 0,
    feedback = "";
  function here() {
    const d = $("#modal");
    return d.open && d.dataset.view === "saveData";
  }
  function info(msg) {
    const o = $("#saveMessage");
    if (o) o.textContent = msg;
  }
  function clear() {
    request++;
    include = false;
    preview = null;
    feedback = "";
  }
  function panel() {
    const status = store.status;
    const message = feedback;
    feedback = "";
    if (preview) {
      const { next, type, source } = preview;
      const importing = type === "file";
      const name = importing ? "備份" : type === "undo" ? "之前" : "已儲存";
      const direction =
        type === "local"
          ? "用呢頁取代已儲存進度"
          : type === "remote"
            ? "載入已儲存進度"
            : type === "undo"
              ? "還原之前嘅進度"
              : "套用備份";
      const privateOption = importing && source.privateRecords;
      return [
        "比較進度",
        (importing
          ? "<p>備份日期　" + dayLabel(hkDay(source.created)) + "（香港）</p>"
          : "") +
          compare(store.profile, next, name) +
          (privateOption
            ? toggle(
                "takeFriends",
                "取代暱稱同好友賽果 · " + source.data.friends.length + " 場",
                preview.take,
              )
            : "") +
          "<p>" +
          (importing && !preview.take ? "會保留呢部機嘅暱稱同好友賽果。" : "") +
          "會一併更改球員造型、裝備、畫質同操作設定。替換前會保留一份舊進度喺本機，下一次還原會更新呢份記錄。</p>" +
          button("cancelSave", "取消，保留原狀") +
          button("applySave", direction, true),
      ];
    }
    const local = store.profile,
      stats = details(local);
    let html =
      '<div class="save-overview"><div><b>' +
      stats[0][1] +
      "</b><span>" +
      stats[1][1] +
      "</span></div><div><b>" +
      stats[4][1] +
      "</b><span>球技學堂</span></div></div>" +
      '<p id="persistence" class="' +
      (status === "ready" ? "" : "warning") +
      '">' +
      statusText[status] +
      "</p>" +
      toggle("shareFriends", "包括暱稱同好友賽果", include) +
      button("exportSave", "下載進度備份", true) +
      '<p id="saveMessage" role="status">' +
      message +
      "</p>";
    if (status === "conflict") {
      html +=
        button("loadOther", "比較並載入已儲存進度") +
        button("keepMine", "比較並保留呢頁進度");
    } else {
      if (status === "memory") html += button("trySave", "再試自動儲存");
      html += button("pickSave", "揀備份檔案還原");
      if (store.undo) html += button("undoSave", "還原上一次替換前嘅進度");
    }
    return [
      "進度備份",
      html +
        "<p>備份係本機 JSON 檔案，唔會上傳。包括生涯、裝備、造型、訓練、挑戰、比賽紀錄同設定。唔包括房間邀請碼、未完場比賽同重播。</p>" +
        button("settings", "返回設定"),
    ];
  }
  function openReview(type, source) {
    let disk;
    try {
      disk = store.read();
    } catch {
      info("目前無法讀取瀏覽器儲存空間。");
      return;
    }
    if (type !== "local" && type !== "remote" && disk.raw !== store.raw) {
      store.refresh(false);
      notify();
      modal("saveData");
      return;
    }
    if (
      (type === "local" || type === "remote") &&
      (!disk.profile || disk.raw === null)
    ) {
      if (type === "local") disk.profile = store.profile;
      else {
        info("其他分頁已清除或損壞存檔。請先下載呢頁進度。");
        return;
      }
    }
    const next = source
      ? candidate(source, store.profile, type === "undo")
      : disk.profile;
    preview = { type, source, next, take: false, observed: disk.raw };
    modal("saveData");
  }
  file.onchange = async () => {
    const selected = file.files?.[0],
      id = ++request;
    file.value = "";
    if (!selected || !here()) return;
    if (selected.size > maxSaveBytes) {
      info("檔案太大。請揀遊戲匯出嘅 JSON 備份。");
      return;
    }
    info("檢查備份中…");
    try {
      const text = await selected.text();
      if (id !== request || !here()) return;
      openReview("file", readBackup(text));
    } catch {
      if (id === request && here())
        info("備份格式或內容唔正確，原有進度保留不變。");
    }
  };
  function click(cmd) {
    if (!here()) return false;
    if (cmd === "shareFriends") {
      include = !include;
      $('[data-cmd="shareFriends"]').setAttribute("aria-pressed", include);
      info(
        include
          ? "備份會包含你同好友嘅暱稱。請妥善保管。"
          : "已剔除暱稱同好友賽果。",
      );
    } else if (cmd === "exportSave") {
      try {
        const blob = new Blob([makeBackup(store.profile, include)], {
          type: "application/json",
        });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "Rally-Bay-" + dayLabel(hkDay()) + ".json";
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 30000);
        info("已要求瀏覽器下載。換機後喺呢度揀同一份檔案。");
      } catch {
        info("瀏覽器未能下載檔案，請檢查下載設定。");
      }
    } else if (cmd === "pickSave") {
      file.value = "";
      file.click();
    } else if (cmd === "undoSave") {
      const data = store.undo;
      if (data) openReview("undo", data);
      else info("未能讀取上一次嘅進度。");
    } else if (cmd === "cancelSave") {
      preview = null;
      modal("saveData");
    } else if (cmd === "takeFriends" && preview?.source?.privateRecords) {
      preview.take = !preview.take;
      preview.next = candidate(preview.source, store.profile, preview.take);
      modal("saveData");
    } else if (cmd === "loadOther" || cmd === "keepMine") {
      openReview(cmd === "loadOther" ? "remote" : "local");
    } else if (cmd === "trySave") {
      store.save();
      notify();
      modal("saveData");
    } else if (cmd === "applySave" && preview) {
      const { type, next, observed } = preview;
      const keep = type === "local";
      const ok = store.replace(
        keep ? store.profile : next,
        observed,
        keep ? next : store.profile,
      );
      clear();
      notify();
      if (ok) sync();
      feedback = ok
        ? "進度已更新。可喺呢頁還原之前嘅進度。"
        : store.status === "conflict"
          ? "存檔又有更新，請重新比較。"
          : "寫入失敗，未有套用備份。";
      modal("saveData");
    } else return false;
    return true;
  }
  return {
    panel,
    click,
    clear,
    back() {
      if (preview) {
        preview = null;
        modal("saveData");
        return true;
      }
      return false;
    },
  };
}
