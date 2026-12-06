// src/main.ts
import * as THREE3 from "three";

// src/i18n.ts
var LANG_KEY = "cloud_post_lang_v2";
var memLang = /* @__PURE__ */ new Map();
function loadStoredLocale() {
  try {
    const raw = window.localStorage.getItem(LANG_KEY);
    if (raw === "en" || raw === "zh-TW") return raw;
  } catch {
    const m = memLang.get(LANG_KEY);
    if (m === "en" || m === "zh-TW") return m;
  }
  return "zh-TW";
}
function saveStoredLocale(lang) {
  memLang.set(LANG_KEY, lang);
  try {
    window.localStorage.setItem(LANG_KEY, lang);
  } catch {
  }
}
var ZH_TW = {
  pageTitle: "\u96F2\u4E0A\u90F5\u5DEE",
  gameTitle: "\u96F2\u4E0A\u90F5\u5DEE",
  gameSubtitle: "\u5929\u7A7A\u5CF6\u5DBC\u5FEB\u905E",
  bestLabel: "\u6700\u4F73",
  helpBtn: "\u8AAA\u660E",
  helpAria: "\u98DB\u884C\u64CD\u4F5C\u8AAA\u660E",
  muteAria: "\u5207\u63DB\u97F3\u6548",
  langAria: "\u5207\u63DB\u8A9E\u8A00 \u4E2D\u6587\u6216\u82F1\u6587",
  pauseAria: "\u66AB\u505C\u9078\u55AE",
  startBtn: "\u8D77\u98DB\u6D3E\u9001",
  modes: {
    free: "\u81EA\u7531\u822A\u7DDA",
    daily: "\u6BCF\u65E5\u822A\u7DDA",
    timetrial: "\u9650\u6642\u6311\u6230",
    practice: "\u65B0\u5CF6\u7DF4\u7FD2"
  },
  routes: {
    classic: "\u7D93\u5178\u7FA4\u5CF6",
    icemist: "\u51B0\u9727\u5CFD\u8C37",
    thunderbuoy: "\u96F7\u6D6E\u6A19\u6E2F",
    sunsetbell: "\u65E5\u843D\u9418\u5712"
  },
  routePracticeTag: "\u7DF4\u7FD2",
  routeUnlockedTag: "\u5DF2\u89E3\u9396",
  islands: {
    windmill: "\u98A8\u8ECA\u68AF\u7530",
    greenhouse: "\u6EAB\u5BA4\u679C\u5712",
    harbor: "\u85CD\u71C8\u6E2F\u7063",
    icemist: "\u51B0\u9727\u5CFD\u8C37",
    thunderbuoy: "\u96F7\u6D6E\u6A19\u6E2F",
    sunsetbell: "\u65E5\u843D\u9418\u5712"
  },
  contracts: {
    c_teacup: "\u9676\u91C9\u8336\u5177\u7D44",
    c_bento: "\u871C\u67D1\u71B1\u6E6F\u7C43",
    c_letter: "\u85CD\u71C8\u6D77\u6E2F\u4FE1\u7B8B",
    c_jam: "\u679C\u5712\u7409\u7483\u679C\u91AC",
    c_ice_fruit: "\u96EA\u8C37\u51B7\u85CF\u9BAE\u679C",
    c_ice_crate: "\u51B0\u539F\u8D85\u5927\u6728\u7BB1",
    c_buoy_glass: "\u6E2F\u7063\u5439\u88FD\u73BB\u7483",
    c_buoy_express: "\u96F7\u6E2F\u6025\u4EF6\u90F5\u888B",
    c_bell_glass: "\u9418\u5712\u5F69\u7E6A\u7409\u7483",
    c_bell_express: "\u65E5\u843D\u52A0\u6025\u4FE1\u888B"
  },
  rules: {
    fragile: "\u6613\u788E\u5E73\u7A69",
    warm: "\u9650\u6642\u4FDD\u6EAB",
    rain: "\u9632\u96E8\u5305\u88F9",
    oversize: "\u8D85\u5927\u5305\u88F9",
    fragile_glass: "\u6613\u788E\u73BB\u7483",
    chilled_fruit: "\u51B7\u85CF\u9BAE\u679C",
    express_satchel: "\u6025\u4EF6\u90F5\u888B"
  },
  ruleShortHelp: {
    fragile: "\u6613\u788E\u5E73\u7A69\uFF1A\u907F\u514D\u78B0\u649E\u5854\u53F0",
    warm: "\u9650\u6642\u4FDD\u6EAB\uFF1A\u9806\u98A8\u52A0\u901F\u76E1\u5FEB\u9001\u9054",
    rain: "\u9632\u96E8\u5305\u88F9\uFF1A\u7E5E\u958B\u70CF\u96F2\u96E8\u5340",
    oversize: "\u8D85\u5927\u5305\u88F9\uFF1A\u8F49\u5411\u6163\u6027\u8F03\u91CD\uFF0C\u63D0\u65E9\u8F49\u5F4E",
    fragile_glass: "\u6613\u788E\u73BB\u7483\uFF1A\u6E1B\u901F\u7DE9\u964D\u6CCA\u6E2F\u624D\u4E0D\u53D7\u640D",
    chilled_fruit: "\u51B7\u85CF\u9BAE\u679C\uFF1A\u9644\u5012\u6578\u8A08\u6642\uFF0C\u51B0\u971C\u8B77\u7B26\u53EF\u6E1B\u7DE9",
    express_satchel: "\u6025\u4EF6\u90F5\u888B\uFF1A\u5584\u7528\u9806\u98A8\u8207\u4E0A\u5347\u74B0\u4EAB\u6377\u5F91\u52A0\u5206"
  },
  loadouts: {
    cushion: { name: "\u7F8A\u6BDB\u907F\u9707", desc: "\u78B0\u649E\u6E1B\u534A\u30FB\u67D4\u9806\u6CCA\u6E2F" },
    turbo: { name: "\u96D9\u8449\u6E26\u8F2A", desc: "\u52A0\u901F\u66F4\u5FEB\u30FB\u5145\u80FD\u63D0\u5347" },
    canopy: { name: "\u9632\u96E8\u5929\u5E55", desc: "\u96E8\u96F2\u6E1B\u50B7\u30FB\u4FDD\u6EAB\u5EF6\u9577" }
  },
  pickups: {
    wind_token: { name: "\u98A8\u4E4B\u5FBD\u7AE0", desc: "\u88DC\u6EFF\u52A0\u901F\u4E26\u7372\u5F97\u9806\u98A8\u52A0\u901F" },
    repair_patch: { name: "\u4FEE\u88DC\u8CBC\u7247", desc: "\u56DE\u5FA9\u5305\u88F9\u5B8C\u597D\u5EA6 +30%" },
    frost_charm: { name: "\u51B0\u971C\u8B77\u7B26", desc: "\u62B5\u79A6\u5BD2\u98A8\u9663\u98A8\u4E26\u6E1B\u7DE9\u51B7\u85CF\u5012\u6578" }
  },
  boardTitle: "\u6D3E\u9001\u59D4\u8A17\u677F",
  routeSelectLabel: "\u9078\u64C7\u822A\u7DDA\uFF08\u65B0\u5CF6\u672A\u89E3\u9396\u4EA6\u53EF\u76F4\u63A5\u7DF4\u7FD2\uFF09",
  contractSelectPrompt: "\u9078\u64C7 2\u20133 \u4EF6\u5305\u88F9",
  selectedCount: (n, max) => `\u5DF2\u9078 ${n} / ${max}`,
  loadoutSelectLabel: "\u98DB\u8247\u88DD\u5099\uFF08\u9078 1 \u9805\uFF09",
  backBtn: "\u8FD4\u56DE",
  launchBtn: "\u51FA\u767C\u8D77\u98DB",
  hudPickupPrefix: "\u53D6\u4EF6\uFF1A",
  hudPickupTarget: (isl) => `${isl} \u53D6\u4EF6`,
  hudDeliveryTarget: (isl) => `${isl} \u6D3E\u9001`,
  hudDone: "\u5B8C\u6210",
  hudAltUp: (m) => `\u25B2 \u4E0A\u5347 ${m}m`,
  hudAltDown: (m) => `\u25BC \u4E0B\u964D ${m}m`,
  hudAltLevel: "\u25CF \u6C34\u5E73",
  hudScoreAria: "\u76EE\u524D\u5206\u6578",
  hudBoostAria: "\u5674\u5C04\u80FD\u91CF",
  pauseTitle: "\u822A\u7A0B\u66AB\u505C",
  resumeBtn: "\u7E7C\u7E8C\u98DB\u884C",
  recoverBtn: "\u5B89\u5168\u56DE\u6B63 (R)",
  soundOnLabel: "\u97F3\u6548\uFF1A\u958B\u555F",
  soundOffLabel: "\u97F3\u6548\uFF1A\u975C\u97F3",
  backTitleBtn: "\u8FD4\u56DE\u4E3B\u756B\u9762",
  helpTitle: "\u98DB\u884C\u64CD\u4F5C\u8AAA\u660E",
  closeAria: "\u95DC\u9589\u8996\u7A97",
  helpKeyboardTitle: "\u9375\u76E4\u64CD\u4F5C",
  helpSteer: "\u8F49\u5411\u8207\u63A8\u9032",
  helpSteerKey: "WASD / \u65B9\u5411\u9375",
  helpClimb: "\u722C\u5347\u9AD8\u5EA6",
  helpDescend: "\u4E0B\u964D\u9AD8\u5EA6",
  helpBoost: "\u5674\u5C04\u52A0\u901F",
  helpRecover: "\u5B89\u5168\u56DE\u6B63",
  helpPause: "\u66AB\u505C\u9078\u55AE",
  helpTouchTitle: "\u89F8\u63A7\u64CD\u4F5C",
  helpTouchDesc: "\u5DE6\u4E0B\u65B9\u5411\u9375\u8F49\u5411\u63A8\u9032\uFF0C\u53F3\u4E0B\u6309\u9375\u722C\u5347\u3001\u4E0B\u964D\u8207\u52A0\u901F\uFF1B\u53F3\u4E0A\u89D2\u53EF\u66AB\u505C\u3001\u5207\u63DB\u8A9E\u8A00\u8207\u97F3\u6548\u3002",
  helpCargoTitle: "\u5305\u88F9\u7A2E\u985E",
  helpPickupTitle: "\u7A7A\u4E2D\u9053\u5177",
  helpHazardTitle: "\u5929\u7A7A\u751F\u614B\u8207\u969C\u7919",
  helpHazardDesc: "\u53CB\u5584\u96F2\u9DD7\u6703\u5F15\u5C0E\u822A\u9053\uFF1B\u907F\u958B\u64FA\u76EA\u7684\u9663\u98A8\u98A8\u7B8F\u3001\u5DE1\u908F\u5931\u63A7\u90F5\u653F\u7121\u4EBA\u6A5F\u3001\u79FB\u52D5\u5BD2\u98A8\u8207\u96F7\u96F2\u9663\u98A8\u3002",
  helpOkBtn: "\u77E5\u9053\u4E86",
  resultsTitles: ["\u9806\u5229\u9001\u9054\u5305\u88F9\uFF01", "\u6D3E\u9001\u5713\u6EFF\u5B8C\u6210\uFF01", "\u738B\u724C\u96F2\u4E0A\u90F5\u5DEE\uFF01"],
  resScoreLbl: "\u672C\u6B21\u5F97\u5206",
  resCondLbl: "\u5305\u88F9\u5B8C\u597D",
  resAccLbl: "\u8457\u9678\u8207\u6377\u5F91",
  resBestFmt: (score) => `\u6700\u9AD8\u7D00\u9304\uFF1A${score} \u5206`,
  resUnlockTimeTrial: "\u5DF2\u89E3\u9396\u300C\u9650\u6642\u6311\u6230\u300D\u6A21\u5F0F\uFF01",
  resUnlockRoute: (routeName) => `\u5DF2\u89E3\u9396\u6B63\u5F0F\u822A\u7DDA\u300C${routeName}\u300D\uFF01`,
  resPracticeNote: "\u7DF4\u7FD2\u822A\u7A0B\u5B8C\u6210\uFF01\u5B8C\u6210\u6B63\u5F0F\u822A\u7DDA\u53EF\u89E3\u9396\u6240\u6709\u65B0\u5CF6\u9032\u5EA6\u3002",
  replayBtn: "\u518D\u98DB\u4E00\u8D9F",
  homeBtn: "\u4E3B\u756B\u9762",
  touchLabels: { up: "\u4E0A\u5347", down: "\u4E0B\u964D", boost: "\u52A0\u901F", reset: "\u56DE\u6B63" },
  toasts: {
    startPickup: "\u98DB\u5F80\u91D1\u8272\u53D6\u4EF6\u74B0\u9818\u53D6\u5305\u88F9\uFF01",
    recovered: "\u5DF2\u5B89\u5168\u56DE\u6B63\u822A\u5411",
    shortcutWind: "\u9806\u98A8\u6377\u5F91\u52A0\u901F\uFF01",
    updraftBoost: "\u4E0A\u5347\u6C23\u6D41\u74B0\u63A8\u9032\uFF01",
    frostGustHit: "\u906D\u9047\u51B0\u9727\u9663\u98A8\uFF01",
    frostShielded: "\u51B0\u971C\u8B77\u7B26\u64CB\u4E0B\u5BD2\u98A8\uFF01",
    stormPush: "\u96F7\u96F2\u6C23\u6D41\u63A8\u64E0\uFF0C\u7A69\u4F4F\u822A\u5411\uFF01",
    kiteBump: "\u649E\u5230\u9663\u98A8\u98A8\u7B8F\uFF01",
    droneBump: "\u649E\u5230\u5931\u63A7\u7121\u4EBA\u6A5F\uFF01",
    fragileBump: "\u6613\u788E\u5305\u88F9\u78B0\u649E\uFF01\u8ACB\u5E73\u7A69\u98DB\u884C",
    glassFastApproach: "\u6613\u788E\u73BB\u7483\u9032\u5834\u592A\u5FEB\uFF01\u8ACB\u6E1B\u901F\u7DE9\u964D",
    rainWet: "\u9632\u96E8\u5305\u88F9\u6DCB\u6FD5\u4E2D\uFF01\u5FEB\u7E5E\u958B\u96E8\u96F2",
    chilledLow: "\u51B7\u85CF\u9BAE\u679C\u5FEB\u9000\u51B0\u4E86\uFF01",
    pickedUp: (dest) => `\u5DF2\u53D6\u4EF6\uFF01\u98DB\u5F80 ${dest}`,
    perfectLand: (pts) => `\u5B8C\u7F8E\u8457\u9678 +${pts}`,
    delivered: (pts) => `\u6210\u529F\u6D3E\u9001 +${pts}`,
    expressBonus: (bonus) => `\u6025\u4EF6\u6377\u5F91\u52A0\u5206 +${bonus}`,
    windTokenGot: "\u98A8\u4E4B\u5FBD\u7AE0\uFF1A\u9806\u98A8\u52A0\u901F\uFF01",
    repairPatchGot: "\u4FEE\u88DC\u8CBC\u7247\uFF1A\u5B8C\u597D\u5EA6 +30%",
    frostCharmGot: "\u51B0\u971C\u8B77\u7B26\uFF1A\u6297\u5BD2\u8207\u4FDD\u9BAE\uFF01"
  }
};
var EN = {
  pageTitle: "Cloud Post",
  gameTitle: "Cloud Post",
  gameSubtitle: "Sky Island Courier",
  bestLabel: "Best",
  helpBtn: "Help",
  helpAria: "Flight Controls & Help",
  muteAria: "Toggle Audio",
  langAria: "Switch Language Chinese or English",
  pauseAria: "Pause Menu",
  startBtn: "Take Off",
  modes: {
    free: "Free Flight",
    daily: "Daily Route",
    timetrial: "Time Trial",
    practice: "Practice"
  },
  routes: {
    classic: "Classic Isles",
    icemist: "Ice-Mist Gorge",
    thunderbuoy: "Thunder Buoy Harbor",
    sunsetbell: "Sunset Bell Gardens"
  },
  routePracticeTag: "Practice",
  routeUnlockedTag: "Unlocked",
  islands: {
    windmill: "Windmill Terraces",
    greenhouse: "Greenhouse Orchards",
    harbor: "Blue Lantern Harbor",
    icemist: "Ice-Mist Gorge",
    thunderbuoy: "Thunder Buoy Harbor",
    sunsetbell: "Sunset Bell Gardens"
  },
  contracts: {
    c_teacup: "Glazed Tea Set",
    c_bento: "Citrus Warm Bento",
    c_letter: "Harbor Post Letters",
    c_jam: "Orchard Glass Jam",
    c_ice_fruit: "Gorge Chilled Fruit",
    c_ice_crate: "Glacier Oversize Crate",
    c_buoy_glass: "Harbor Blown Glass",
    c_buoy_express: "Storm Express Satchel",
    c_bell_glass: "Bell Painted Glass",
    c_bell_express: "Sunset Express Mail"
  },
  rules: {
    fragile: "Fragile",
    warm: "Keep Warm",
    rain: "Rainproof",
    oversize: "Oversize",
    fragile_glass: "Fragile Glass",
    chilled_fruit: "Chilled Fruit",
    express_satchel: "Express Satchel"
  },
  ruleShortHelp: {
    fragile: "Fragile: Avoid bumping towers",
    warm: "Keep Warm: Ride tailwinds to deliver hot",
    rain: "Rainproof: Steer clear of rain clouds",
    oversize: "Oversize: Heavier turn inertia \u2014 bank early",
    fragile_glass: "Fragile Glass: Slow gentle landing approach",
    chilled_fruit: "Chilled Fruit: Countdown timer; Frost Charm slows it",
    express_satchel: "Express Satchel: Shortcut & updraft bonus"
  },
  loadouts: {
    cushion: { name: "Wool Bumper", desc: "Half bump dmg \xB7 Smooth dock" },
    turbo: { name: "Twin Turbo", desc: "Faster boost \xB7 Quick recharge" },
    canopy: { name: "Rain Canopy", desc: "Rain shield \xB7 Longer warmth" }
  },
  pickups: {
    wind_token: { name: "Wind Token", desc: "Full boost + temporary tailwind speed" },
    repair_patch: { name: "Repair Patch", desc: "Restores +30% cargo integrity" },
    frost_charm: { name: "Frost Charm", desc: "Blocks frost gusts & slows chill timer" }
  },
  boardTitle: "Dispatch Board",
  routeSelectLabel: "Select Route (Practice new islands anytime)",
  contractSelectPrompt: "Pick 2\u20133 Parcels",
  selectedCount: (n, max) => `Picked ${n} / ${max}`,
  loadoutSelectLabel: "Airship Gear (Pick 1)",
  backBtn: "Back",
  launchBtn: "Launch",
  hudPickupPrefix: "Pick up: ",
  hudPickupTarget: (isl) => `${isl} Pickup`,
  hudDeliveryTarget: (isl) => `${isl} Drop`,
  hudDone: "Done",
  hudAltUp: (m) => `\u25B2 Up ${m}m`,
  hudAltDown: (m) => `\u25BC Down ${m}m`,
  hudAltLevel: "\u25CF Level",
  hudScoreAria: "Current Score",
  hudBoostAria: "Boost Energy",
  pauseTitle: "Flight Paused",
  resumeBtn: "Resume",
  recoverBtn: "Recover (R)",
  soundOnLabel: "Audio: On",
  soundOffLabel: "Audio: Muted",
  backTitleBtn: "Title Screen",
  helpTitle: "Flight Guide",
  closeAria: "Close",
  helpKeyboardTitle: "Keyboard",
  helpSteer: "Steer & Throttle",
  helpSteerKey: "WASD / Arrows",
  helpClimb: "Climb",
  helpDescend: "Descend",
  helpBoost: "Boost",
  helpRecover: "Recover",
  helpPause: "Pause",
  helpTouchTitle: "Touch Controls",
  helpTouchDesc: "Left pad steers & thrusts, right buttons climb, descend & boost. Top-right opens Pause, Language & Audio.",
  helpCargoTitle: "Cargo Types",
  helpPickupTitle: "Sky Pickups",
  helpHazardTitle: "Sky Life & Hazards",
  helpHazardDesc: "Friendly Cloud Gulls guide routes. Dodge sweeping Gust Kites, Rogue Postal Drones, frost gusts & storm clouds.",
  helpOkBtn: "Got It",
  resultsTitles: ["Parcel Delivered!", "Great Delivery Run!", "Ace Sky Courier!"],
  resScoreLbl: "Score",
  resCondLbl: "Condition",
  resAccLbl: "Dock & Shortcut",
  resBestFmt: (score) => `Best: ${score}`,
  resUnlockTimeTrial: "Time Trial Mode Unlocked!",
  resUnlockRoute: (routeName) => `Route Unlocked: ${routeName}!`,
  resPracticeNote: "Practice complete! Finish regular runs to unlock progression routes.",
  replayBtn: "Fly Again",
  homeBtn: "Title",
  touchLabels: { up: "Up", down: "Down", boost: "Boost", reset: "Reset" },
  toasts: {
    startPickup: "Fly to the gold ring to pick up cargo!",
    recovered: "Recovered to safe heading",
    shortcutWind: "Shortcut tailwind boost!",
    updraftBoost: "Updraft ring lift!",
    frostGustHit: "Frost gust crosswind!",
    frostShielded: "Frost Charm blocked the gust!",
    stormPush: "Storm squall \u2014 steady the helm!",
    kiteBump: "Bumped a Gust Kite!",
    droneBump: "Bumped a Rogue Postal Drone!",
    fragileBump: "Fragile bump! Fly gently",
    glassFastApproach: "Too fast for Fragile Glass! Slow down",
    rainWet: "Rain soaking parcel! Steer around clouds",
    chilledLow: "Chilled Fruit warming up!",
    pickedUp: (dest) => `Loaded! Fly to ${dest}`,
    perfectLand: (pts) => `Perfect Dock +${pts}`,
    delivered: (pts) => `Delivered +${pts}`,
    expressBonus: (bonus) => `Express Shortcut +${bonus}`,
    windTokenGot: "Wind Token: Tailwind Boost!",
    repairPatchGot: "Repair Patch: Condition +30%",
    frostCharmGot: "Frost Charm: Gust Shield & Chill Slow!"
  }
};
var STRINGS = {
  "zh-TW": ZH_TW,
  en: EN
};
function getStrings(lang) {
  return STRINGS[lang] ?? ZH_TW;
}

// src/platform.ts
var STORAGE_KEY = "cloud_post_save_v1";
var memoryFallback = /* @__PURE__ */ new Map();
var VALID_ROUTES = ["classic", "icemist", "thunderbuoy", "sunsetbell"];
var DEFAULT_SAVE = {
  schemaVersion: 2,
  bestScore: 0,
  bestStars: 0,
  dailyBestScore: 0,
  dailyDateKey: "",
  runsCompleted: 0,
  timeTrialUnlocked: false,
  muted: false,
  lang: loadStoredLocale(),
  unlockedRoutes: ["classic"],
  pickupsCollected: 0
};
function getTodayDateKey() {
  const d = /* @__PURE__ */ new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}${m}${day}`;
}
function safeLocalGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return memoryFallback.get(key) ?? null;
  }
}
function safeLocalSet(key, val) {
  memoryFallback.set(key, val);
  try {
    window.localStorage.setItem(key, val);
  } catch {
  }
}
function hydrateSave(raw) {
  if (!raw || typeof raw !== "object") {
    return { ...DEFAULT_SAVE, unlockedRoutes: ["classic"] };
  }
  const r = raw;
  const today = getTodayDateKey();
  const sameDay = r.dailyDateKey === today;
  const runsCompleted = Number.isFinite(r.runsCompleted) ? Math.max(0, Number(r.runsCompleted)) : 0;
  const unlockedSet = /* @__PURE__ */ new Set(["classic"]);
  if (Array.isArray(r.unlockedRoutes)) {
    for (const id of r.unlockedRoutes) {
      if (VALID_ROUTES.includes(id)) {
        unlockedSet.add(id);
      }
    }
  }
  if (runsCompleted >= 1) unlockedSet.add("icemist");
  if (runsCompleted >= 2) unlockedSet.add("thunderbuoy");
  if (runsCompleted >= 3) unlockedSet.add("sunsetbell");
  const storedLang = loadStoredLocale();
  const lang = r.lang === "en" || r.lang === "zh-TW" ? r.lang : storedLang;
  return {
    schemaVersion: 2,
    bestScore: Number.isFinite(r.bestScore) ? Math.max(0, Number(r.bestScore)) : 0,
    bestStars: Number.isFinite(r.bestStars) ? Math.max(0, Math.min(3, Number(r.bestStars))) : 0,
    dailyBestScore: sameDay && Number.isFinite(r.dailyBestScore) ? Math.max(0, Number(r.dailyBestScore)) : 0,
    dailyDateKey: sameDay ? today : "",
    runsCompleted,
    timeTrialUnlocked: Boolean(r.timeTrialUnlocked),
    muted: Boolean(r.muted),
    lang,
    unlockedRoutes: Array.from(unlockedSet),
    pickupsCollected: Number.isFinite(r.pickupsCollected) ? Math.max(0, Number(r.pickupsCollected)) : 0
  };
}
async function loadSaveData() {
  const pfStorage = window.pillowfort?.storage;
  if (pfStorage) {
    try {
      const result = await Promise.race([
        pfStorage.get(STORAGE_KEY, DEFAULT_SAVE),
        new Promise((resolve) => setTimeout(() => resolve(null), 500))
      ]);
      if (result) {
        return hydrateSave(result);
      }
    } catch {
    }
  }
  const localRaw = safeLocalGet(STORAGE_KEY);
  if (localRaw) {
    try {
      return hydrateSave(JSON.parse(localRaw));
    } catch {
      return { ...DEFAULT_SAVE, unlockedRoutes: ["classic"] };
    }
  }
  return { ...DEFAULT_SAVE, unlockedRoutes: ["classic"] };
}
async function persistSaveData(data) {
  const clean = hydrateSave(data);
  const pfStorage = window.pillowfort?.storage;
  if (pfStorage) {
    try {
      await pfStorage.set(STORAGE_KEY, clean);
      return;
    } catch {
    }
  }
  safeLocalSet(STORAGE_KEY, JSON.stringify(clean));
}
function registerAutoSave(getSnapshot) {
  const pfStorage = window.pillowfort?.storage;
  if (pfStorage?.onAutoSave) {
    return pfStorage.onAutoSave(() => ({ [STORAGE_KEY]: getSnapshot() }), { intervalMs: 12e3 });
  }
  return () => {
  };
}
function setTouchFlightControls(active, lang = "zh-TW") {
  if (!active) {
    window.pillowfort?.gamepad?.setControls(null);
    return;
  }
  const labels = getStrings(lang).touchLabels;
  window.pillowfort?.gamepad?.setControls({
    dpad: "wasd",
    y: { label: labels.up, key: "Space" },
    b: { label: labels.down, key: "KeyC" },
    a: { label: labels.boost, key: "Shift" },
    x: { label: labels.reset, key: "KeyR" }
  });
}

// src/contracts.ts
var ISLANDS = {
  // === V1 CLASSIC ISLANDS (preserved at exact coordinates) ===
  windmill: {
    id: "windmill",
    center: [0, 0, 0],
    radius: 34,
    pickupPos: [0, 7.5, 16],
    dockPos: [-12, 9.5, -14],
    spawnPos: [0, 11.5, 34],
    spawnYaw: 0
  },
  greenhouse: {
    id: "greenhouse",
    center: [-92, 16, -78],
    radius: 31,
    pickupPos: [-78, 22.5, -66],
    dockPos: [-98, 24.5, -88],
    spawnPos: [-62, 26, -46],
    spawnYaw: 0.55
  },
  harbor: {
    id: "harbor",
    center: [92, -8, -84],
    radius: 33,
    pickupPos: [76, -1.5, -72],
    dockPos: [104, -0.5, -94],
    spawnPos: [58, 4, -52],
    spawnYaw: -0.65
  },
  // === V2 NEW PLAYABLE ISLANDS ===
  icemist: {
    id: "icemist",
    center: [-168, 24, -12],
    radius: 32,
    pickupPos: [-152, 30.5, 4],
    dockPos: [-180, 32.5, -24],
    spawnPos: [-130, 34, 20],
    spawnYaw: 0.78
  },
  thunderbuoy: {
    id: "thunderbuoy",
    center: [168, 2, -14],
    radius: 33,
    pickupPos: [152, 8.5, 2],
    dockPos: [182, 10.5, -26],
    spawnPos: [130, 12.5, 20],
    spawnYaw: -0.78
  },
  sunsetbell: {
    id: "sunsetbell",
    center: [0, 30, -168],
    radius: 34,
    pickupPos: [12, 36.5, -150],
    dockPos: [-14, 38.5, -182],
    spawnPos: [22, 38, -124],
    spawnYaw: 0.32
  }
};
var ROUTE_GROUPS = ["classic", "icemist", "thunderbuoy", "sunsetbell"];
var LOADOUTS = [
  { id: "cushion", icon: "wool" },
  { id: "turbo", icon: "wind" },
  { id: "canopy", icon: "umbrella" }
];
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
var ALL_CONTRACTS = [
  // === V1 CLASSIC CONTRACTS ===
  {
    id: "c_teacup",
    rule: "fragile",
    stickerPath: "assets/ui/sticker_fragile.png",
    pickupIsland: "windmill",
    deliveryIsland: "greenhouse",
    routeGroup: "classic",
    basePoints: 450,
    warmDurationSec: 0,
    chilledDurationSec: 0
  },
  {
    id: "c_bento",
    rule: "warm",
    stickerPath: "assets/ui/sticker_warm.png",
    pickupIsland: "greenhouse",
    deliveryIsland: "harbor",
    routeGroup: "classic",
    basePoints: 520,
    warmDurationSec: 65,
    chilledDurationSec: 0
  },
  {
    id: "c_letter",
    rule: "rain",
    stickerPath: "assets/ui/sticker_rain.png",
    pickupIsland: "windmill",
    deliveryIsland: "harbor",
    routeGroup: "classic",
    basePoints: 480,
    warmDurationSec: 0,
    chilledDurationSec: 0
  },
  {
    id: "c_jam",
    rule: "fragile",
    stickerPath: "assets/ui/sticker_fragile.png",
    pickupIsland: "harbor",
    deliveryIsland: "windmill",
    routeGroup: "classic",
    basePoints: 500,
    warmDurationSec: 0,
    chilledDurationSec: 0
  },
  // === V2 ROUTE 1: ICE-MIST GORGE ===
  {
    id: "c_ice_fruit",
    rule: "chilled_fruit",
    stickerPath: "svg:chilled_fruit",
    pickupIsland: "icemist",
    deliveryIsland: "greenhouse",
    routeGroup: "icemist",
    basePoints: 580,
    warmDurationSec: 0,
    chilledDurationSec: 58
  },
  {
    id: "c_ice_crate",
    rule: "oversize",
    stickerPath: "svg:oversize",
    pickupIsland: "greenhouse",
    deliveryIsland: "icemist",
    routeGroup: "icemist",
    basePoints: 560,
    warmDurationSec: 0,
    chilledDurationSec: 0
  },
  // === V2 ROUTE 2: THUNDER BUOY HARBOR ===
  {
    id: "c_buoy_glass",
    rule: "fragile_glass",
    stickerPath: "svg:fragile_glass",
    pickupIsland: "thunderbuoy",
    deliveryIsland: "harbor",
    routeGroup: "thunderbuoy",
    basePoints: 600,
    warmDurationSec: 0,
    chilledDurationSec: 0
  },
  {
    id: "c_buoy_express",
    rule: "express_satchel",
    stickerPath: "svg:express_satchel",
    pickupIsland: "harbor",
    deliveryIsland: "thunderbuoy",
    routeGroup: "thunderbuoy",
    basePoints: 590,
    warmDurationSec: 0,
    chilledDurationSec: 0
  },
  // === V2 ROUTE 3: SUNSET BELL GARDENS ===
  {
    id: "c_bell_express",
    rule: "express_satchel",
    stickerPath: "svg:express_satchel",
    pickupIsland: "sunsetbell",
    deliveryIsland: "greenhouse",
    routeGroup: "sunsetbell",
    basePoints: 620,
    warmDurationSec: 0,
    chilledDurationSec: 0
  },
  {
    id: "c_bell_glass",
    rule: "fragile_glass",
    stickerPath: "svg:fragile_glass",
    pickupIsland: "windmill",
    deliveryIsland: "sunsetbell",
    routeGroup: "sunsetbell",
    basePoints: 640,
    warmDurationSec: 0,
    chilledDurationSec: 0
  }
];
function generateContractsForRoute(mode, routeGroup, unlockedRoutes) {
  if (routeGroup !== "classic") {
    const routeContracts = ALL_CONTRACTS.filter((c) => c.routeGroup === routeGroup).map((c) => ({ ...c }));
    const extra = routeGroup === "icemist" ? ALL_CONTRACTS.find((c) => c.id === "c_teacup") : routeGroup === "thunderbuoy" ? ALL_CONTRACTS.find((c) => c.id === "c_letter") : ALL_CONTRACTS.find((c) => c.id === "c_bento");
    if (extra) routeContracts.push({ ...extra });
    return routeContracts;
  }
  const unlockedSet = /* @__PURE__ */ new Set(["classic", ...unlockedRoutes]);
  const pool = ALL_CONTRACTS.filter((c) => unlockedSet.has(c.routeGroup)).map((c) => ({ ...c }));
  if (mode === "daily") {
    const seed = parseInt(getTodayDateKey(), 10) || 20261205;
    const rng = mulberry32(seed);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const firstWindmillIdx = pool.findIndex((c) => c.pickupIsland === "windmill");
    if (firstWindmillIdx > 0) {
      [pool[0], pool[firstWindmillIdx]] = [pool[firstWindmillIdx], pool[0]];
    }
    return pool.slice(0, 4);
  }
  if (mode === "timetrial") {
    return pool.slice(0, 4).map((c) => ({
      ...c,
      basePoints: Math.round(c.basePoints * 1.25),
      warmDurationSec: c.warmDurationSec > 0 ? Math.round(c.warmDurationSec * 0.85) : 0,
      chilledDurationSec: c.chilledDurationSec > 0 ? Math.round(c.chilledDurationSec * 0.85) : 0
    }));
  }
  const classicList = pool.filter((c) => c.routeGroup === "classic");
  const v2List = pool.filter((c) => c.routeGroup !== "classic").slice(0, 2);
  return [...classicList, ...v2List];
}
function getSpawnForRoute(routeGroup) {
  if (routeGroup === "icemist") {
    return { pos: ISLANDS.icemist.spawnPos, yaw: ISLANDS.icemist.spawnYaw };
  }
  if (routeGroup === "thunderbuoy") {
    return { pos: ISLANDS.thunderbuoy.spawnPos, yaw: ISLANDS.thunderbuoy.spawnYaw };
  }
  if (routeGroup === "sunsetbell") {
    return { pos: ISLANDS.sunsetbell.spawnPos, yaw: ISLANDS.sunsetbell.spawnYaw };
  }
  return { pos: ISLANDS.windmill.spawnPos, yaw: ISLANDS.windmill.spawnYaw };
}

// src/systems/audio.ts
var AudioSystem = class {
  ctx = null;
  masterGain = null;
  bgmEl = null;
  bgmSource = null;
  bgmGain = null;
  propOsc = null;
  propGain = null;
  rainNoise = null;
  rainGain = null;
  sfxBuffers = /* @__PURE__ */ new Map();
  unlocked = false;
  muted = false;
  loadingPromise = null;
  constructor(initialMuted = false) {
    this.muted = initialMuted;
  }
  isMuted() {
    return this.muted;
  }
  setMuted(mute) {
    this.muted = mute;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(mute ? 0 : 1, this.ctx.currentTime, 0.04);
    }
    if (this.bgmEl) {
      this.bgmEl.muted = mute;
    }
  }
  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }
  unlock() {
    if (this.unlocked) {
      if (this.ctx && this.ctx.state === "suspended") {
        void this.ctx.resume();
      }
      if (this.bgmEl && this.bgmEl.paused && !this.muted) {
        void this.bgmEl.play().catch(() => {
        });
      }
      return;
    }
    this.unlocked = true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.muted ? 0 : 1;
    this.masterGain.connect(this.ctx.destination);
    this.bgmEl = new Audio("assets/audio/bgm_sky_post.mp3");
    this.bgmEl.loop = true;
    this.bgmEl.volume = 0.34;
    this.bgmEl.muted = this.muted;
    try {
      this.bgmSource = this.ctx.createMediaElementSource(this.bgmEl);
      this.bgmGain = this.ctx.createGain();
      this.bgmGain.gain.value = 0.42;
      this.bgmSource.connect(this.bgmGain);
      this.bgmGain.connect(this.masterGain);
    } catch {
    }
    void this.bgmEl.play().catch(() => {
    });
    this.propOsc = this.ctx.createOscillator();
    this.propOsc.type = "triangle";
    this.propOsc.frequency.value = 54;
    const propFilter = this.ctx.createBiquadFilter();
    propFilter.type = "lowpass";
    propFilter.frequency.value = 175;
    this.propGain = this.ctx.createGain();
    this.propGain.gain.value = 0;
    this.propOsc.connect(propFilter);
    propFilter.connect(this.propGain);
    this.propGain.connect(this.masterGain);
    this.propOsc.start();
    const noiseLen = this.ctx.sampleRate * 2;
    const noiseBuf = this.ctx.createBuffer(1, noiseLen, this.ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < noiseLen; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.5;
    }
    this.rainNoise = this.ctx.createBufferSource();
    this.rainNoise.buffer = noiseBuf;
    this.rainNoise.loop = true;
    const rainFilter = this.ctx.createBiquadFilter();
    rainFilter.type = "bandpass";
    rainFilter.frequency.value = 950;
    rainFilter.Q.value = 0.8;
    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0;
    this.rainNoise.connect(rainFilter);
    rainFilter.connect(this.rainGain);
    this.rainGain.connect(this.masterGain);
    this.rainNoise.start();
    this.loadingPromise = this.preloadSfx();
  }
  async preloadSfx() {
    if (!this.ctx) return;
    const files = {
      click: "assets/audio/sfx_click.wav",
      pickup: "assets/audio/sfx_pickup.wav",
      deliver: "assets/audio/sfx_deliver.wav",
      boost: "assets/audio/sfx_boost.wav",
      bump: "assets/audio/sfx_bump.wav",
      dock: "assets/audio/sfx_dock.wav"
    };
    await Promise.all(
      Object.keys(files).map(async (name) => {
        try {
          const resp = await fetch(files[name]);
          if (!resp.ok) return;
          const arr = await resp.arrayBuffer();
          if (this.ctx) {
            const buf = await this.ctx.decodeAudioData(arr);
            this.sfxBuffers.set(name, buf);
          }
        } catch {
        }
      })
    );
  }
  playSfx(name, volume = 0.65) {
    if (this.muted || !this.ctx || !this.masterGain) return;
    const buf = this.sfxBuffers.get(name);
    if (!buf) {
      void this.loadingPromise;
      return;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const g = this.ctx.createGain();
    g.gain.value = volume;
    src.connect(g);
    g.connect(this.masterGain);
    src.start();
  }
  updateAmbience(isFlying, speedRatio, isBoosting, inRain, inWind) {
    if (!this.ctx || !this.propOsc || !this.propGain || !this.rainGain) return;
    const now = this.ctx.currentTime;
    const targetPropGain = isFlying ? 0.035 + speedRatio * 0.045 + (isBoosting ? 0.03 : 0) : 0;
    const targetPropFreq = 48 + speedRatio * 34 + (isBoosting ? 24 : 0);
    this.propGain.gain.setTargetAtTime(targetPropGain, now, 0.08);
    this.propOsc.frequency.setTargetAtTime(targetPropFreq, now, 0.08);
    const targetAmb = isFlying ? (inRain ? 0.09 : 0) + (inWind ? 0.05 : 0) : 0;
    this.rainGain.gain.setTargetAtTime(targetAmb, now, 0.12);
  }
};

// src/systems/flight.ts
import * as THREE from "three";
var FlightController = class {
  root = new THREE.Group();
  visualTilt = new THREE.Group();
  propeller = null;
  scarfTail = null;
  pos = new THREE.Vector3(0, 12.5, 34);
  vel = new THREE.Vector3(0, 0, 0);
  yaw = 0;
  // 0 faces -Z
  speed = 0;
  boostEnergy = 100;
  // 0..100
  isBoosting = false;
  yawVel = 0;
  lastSafePos = new THREE.Vector3(0, 12.5, 34);
  lastSafeYaw = 0;
  bumpCooldown = 0;
  updraftCooldown = 0;
  wasBoosting = false;
  bankAngle = 0;
  pitchAngle = 0;
  propBouncePhase = 0;
  // Camera easing state
  camPos = new THREE.Vector3(0, 18, 48);
  camLook = new THREE.Vector3(0, 12, 24);
  constructor(airshipModel) {
    this.visualTilt.add(airshipModel);
    this.root.add(this.visualTilt);
    this.propeller = airshipModel.getObjectByName("Propeller") ?? null;
    this.scarfTail = airshipModel.getObjectByName("ScarfTail") ?? null;
    this.syncTransform();
  }
  resetToStart() {
    this.resetToSpawn([0, 11.5, 34], 0);
  }
  resetToSpawn(spawnPos, spawnYaw) {
    this.pos.set(spawnPos[0], spawnPos[1], spawnPos[2]);
    this.vel.set(0, 0, 0);
    this.yaw = spawnYaw;
    this.yawVel = 0;
    this.speed = 6;
    this.boostEnergy = 100;
    this.isBoosting = false;
    this.wasBoosting = false;
    this.bankAngle = 0;
    this.pitchAngle = 0;
    this.lastSafePos.copy(this.pos);
    this.lastSafeYaw = this.yaw;
    const backX = Math.sin(spawnYaw) * 16;
    const backZ = Math.cos(spawnYaw) * 16;
    this.camPos.set(this.pos.x + backX, this.pos.y + 5.5, this.pos.z + backZ);
    this.camLook.set(this.pos.x - backX * 0.6, this.pos.y + 0.5, this.pos.z - backZ * 0.6);
    this.syncTransform();
  }
  setSafePoint(p, yaw) {
    this.lastSafePos.copy(p);
    this.lastSafePos.y += 4.5;
    this.lastSafeYaw = yaw;
  }
  recoverToSafePoint() {
    this.pos.copy(this.lastSafePos);
    this.vel.set(0, 0, 0);
    this.yaw = this.lastSafeYaw;
    this.yawVel = 0;
    this.speed = 4;
    this.syncTransform();
  }
  snapNear(targetPos) {
    this.pos.set(targetPos.x, targetPos.y + 1.5, targetPos.z + 1.2);
    this.vel.set(0, 0, 0);
    this.speed = 2;
    this.syncTransform();
  }
  step(dt, input, loadout, env, activeDockPos, carryingRule, windBoostActive, frostShieldActive) {
    this.bumpCooldown = Math.max(0, this.bumpCooldown - dt);
    this.updraftCooldown = Math.max(0, this.updraftCooldown - dt);
    let recovered = false;
    if (input.recoverPressed) {
      this.recoverToSafePoint();
      recovered = true;
    }
    const turboBonus = loadout === "turbo" ? 1.3 : 1;
    const cushionBonus = loadout === "cushion" ? 1.25 : 1;
    const windTokenMult = windBoostActive ? 1.25 : 1;
    const wantsBoost = input.boost && this.boostEnergy > 6;
    this.isBoosting = wantsBoost;
    const boostStarted = this.isBoosting && !this.wasBoosting;
    this.wasBoosting = this.isBoosting;
    if (this.isBoosting) {
      this.boostEnergy = Math.max(0, this.boostEnergy - dt * (windBoostActive ? 18 : 32));
    } else {
      this.boostEnergy = Math.min(100, this.boostEnergy + dt * (loadout === "turbo" ? 24 : 16));
    }
    const isOversize = carryingRule === "oversize";
    const turnRate = isOversize ? 1.48 : 1.95;
    const targetYawVel = -input.turn * turnRate;
    const yawResponsiveness = isOversize ? 2.6 : 12;
    this.yawVel += (targetYawVel - this.yawVel) * Math.min(1, dt * yawResponsiveness);
    this.yaw += this.yawVel * dt;
    const maxSpeed = (this.isBoosting ? 34 * turboBonus : 22) * windTokenMult;
    const minSpeed = -5;
    let targetSpeed = 8.5 * windTokenMult;
    if (input.forward > 0.05) {
      targetSpeed = 22 * input.forward * windTokenMult;
    } else if (input.forward < -0.05) {
      targetSpeed = 5 * input.forward;
    }
    if (this.isBoosting) {
      targetSpeed = maxSpeed;
    }
    this.speed += (targetSpeed - this.speed) * Math.min(1, dt * 3.6);
    this.speed = Math.max(minSpeed, Math.min(maxSpeed, this.speed));
    const fwdX = -Math.sin(this.yaw);
    const fwdZ = -Math.cos(this.yaw);
    const desiredVx = fwdX * this.speed;
    const desiredVz = fwdZ * this.speed;
    const desiredVy = input.ascend * (isOversize ? 10.5 : 12.5);
    const horizResponse = isOversize ? 2.8 : 4.2;
    this.vel.x += (desiredVx - this.vel.x) * Math.min(1, dt * horizResponse);
    this.vel.z += (desiredVz - this.vel.z) * Math.min(1, dt * horizResponse);
    this.vel.y += (desiredVy - this.vel.y) * Math.min(1, dt * 4.8);
    let inWind = false;
    let inShortcutWind = false;
    for (const wz of env.windZones) {
      const seg = wz.end.clone().sub(wz.start);
      const lenSq = seg.lengthSq();
      const t = Math.max(0, Math.min(1, this.pos.clone().sub(wz.start).dot(seg) / Math.max(lenSq, 1e-3)));
      const closest = wz.start.clone().addScaledVector(seg, t);
      if (this.pos.distanceTo(closest) <= wz.radius) {
        inWind = true;
        if (wz.isShortcut) inShortcutWind = true;
        this.vel.addScaledVector(wz.dir, wz.strength * dt * 1.45);
      }
    }
    let inFrostGust = false;
    let frostBlockedByCharm = false;
    for (const fg of env.frostGusts) {
      if (this.pos.distanceTo(fg.center) <= fg.radius) {
        if (frostShieldActive) {
          frostBlockedByCharm = true;
        } else {
          inFrostGust = true;
          this.vel.addScaledVector(fg.pushDir, fg.strength * dt * 1.5);
        }
      }
    }
    let inStormCloud = false;
    for (const sc of env.stormClouds) {
      const horiz = Math.hypot(this.pos.x - sc.center.x, this.pos.z - sc.center.z);
      if (horiz < sc.radius && Math.abs(this.pos.y - sc.center.y) < 11) {
        inStormCloud = true;
        inWind = true;
        this.vel.x += Math.sin(sc.phase + this.pos.z * 0.1) * 9.5 * dt;
        this.vel.z += Math.cos(sc.phase + this.pos.x * 0.1) * 9.5 * dt;
        this.vel.y += Math.sin(this.pos.x * 0.25) * 4 * dt;
      }
    }
    let hitUpdraftRing = false;
    for (const ur of env.updraftRings) {
      if (!ur.active) continue;
      if (this.pos.distanceTo(ur.center) <= ur.radius && this.updraftCooldown <= 0) {
        hitUpdraftRing = true;
        inWind = true;
        inShortcutWind = true;
        this.vel.addScaledVector(ur.dir, 22);
        this.boostEnergy = Math.min(100, this.boostEnergy + 30);
        this.updraftCooldown = 1.4;
      }
    }
    let inRain = false;
    for (const rc of env.rainClouds) {
      const horiz = Math.hypot(this.pos.x - rc.center.x, this.pos.z - rc.center.z);
      if (horiz < rc.radius && this.pos.y < rc.center.y + 7 && this.pos.y > rc.center.y - 16) {
        inRain = true;
      }
    }
    let autoStabilizing = false;
    if (activeDockPos) {
      const toDock = activeDockPos.clone().sub(this.pos);
      const dist = toDock.length();
      const isFragileGlass = carryingRule === "fragile_glass";
      if (dist < 13.5 && !this.isBoosting && (!isFragileGlass || this.vel.length() < 15)) {
        autoStabilizing = true;
        const pull = (1 - dist / 13.5) * (isFragileGlass ? 3.2 : 4.2) * cushionBonus;
        this.vel.x += (toDock.x * 1.6 - this.vel.x) * Math.min(1, dt * pull);
        this.vel.y += ((toDock.y + 0.8) * 1.8 - this.vel.y) * Math.min(1, dt * pull);
        this.vel.z += (toDock.z * 1.6 - this.vel.z) * Math.min(1, dt * pull);
      }
    }
    this.pos.addScaledVector(this.vel, dt);
    if (this.pos.y < -28) {
      this.recoverToSafePoint();
      recovered = true;
    }
    this.pos.y = Math.min(72, this.pos.y);
    this.pos.x = Math.max(-255, Math.min(255, this.pos.x));
    this.pos.z = Math.max(-255, Math.min(130, this.pos.z));
    let collided = false;
    let hitHazardKind = null;
    const shipRadius = 1.8;
    for (const fl of env.islandFloors) {
      const horiz = Math.hypot(this.pos.x - fl.centerX, this.pos.z - fl.centerZ);
      if (horiz < fl.radius && this.pos.y < fl.topY + shipRadius && this.pos.y > fl.bottomY) {
        this.pos.y = fl.topY + shipRadius + 0.25;
        if (this.vel.y < -4.5 && this.bumpCooldown <= 0) {
          collided = true;
          this.bumpCooldown = 0.75;
        }
        this.vel.y = Math.max(this.vel.y, 4.5);
      }
    }
    for (const col of env.colliders) {
      const diff = this.pos.clone().sub(col.center);
      const d = diff.length();
      const minD = col.radius + shipRadius;
      if (d < minD && d > 1e-3) {
        diff.divideScalar(d);
        this.pos.copy(col.center).addScaledVector(diff, minD + 0.35);
        this.vel.addScaledVector(diff, 9.5);
        this.vel.y = Math.max(this.vel.y, 3.5);
        if (this.bumpCooldown <= 0) {
          collided = true;
          this.bumpCooldown = 0.75;
        }
      }
    }
    for (const hz of env.hazards) {
      const diff = this.pos.clone().sub(hz.pos);
      const d = diff.length();
      const minD = hz.radius + shipRadius;
      if (d < minD && d > 1e-3) {
        diff.divideScalar(d);
        this.pos.copy(hz.pos).addScaledVector(diff, minD + 0.5);
        this.vel.addScaledVector(diff, hz.kind === "gust_kite" ? 12 : 10.5);
        this.vel.y = Math.max(this.vel.y, 3.2);
        if (this.bumpCooldown <= 0) {
          collided = true;
          hitHazardKind = hz.kind;
          this.bumpCooldown = 0.9;
        }
      }
    }
    const targetBank = -input.turn * (isOversize ? 0.28 : 0.36);
    const targetPitch = input.ascend * 0.24 + (this.isBoosting ? -0.08 : 0);
    this.bankAngle += (targetBank - this.bankAngle) * Math.min(1, dt * 6.5);
    this.pitchAngle += (targetPitch - this.pitchAngle) * Math.min(1, dt * 6.5);
    this.propBouncePhase += dt * (this.isBoosting ? 36 : 20 + Math.abs(this.speed) * 0.6);
    if (this.propeller) {
      this.propeller.rotation.z += dt * (this.isBoosting ? 34 : 18 + Math.abs(this.speed) * 0.55);
      const bounce = 1 + Math.sin(this.propBouncePhase) * 0.07;
      this.propeller.scale.set(bounce, 1 / Math.sqrt(bounce), 1);
    }
    if (this.scarfTail) {
      this.scarfTail.rotation.y = Math.sin(this.propBouncePhase * 0.45) * 0.28;
    }
    this.syncTransform();
    return {
      collided,
      inRain,
      inWind,
      inShortcutWind,
      inFrostGust,
      frostBlockedByCharm,
      inStormCloud,
      hitUpdraftRing,
      hitHazardKind,
      autoStabilizing,
      recovered,
      boostStarted,
      approachSpeed: this.vel.length(),
      verticalSpeed: this.vel.y
    };
  }
  updateIdleShowcase(dt, elapsed) {
    this.pos.set(Math.sin(elapsed * 0.26) * 24, 15.5 + Math.sin(elapsed * 1.1) * 1.2, 28 + Math.cos(elapsed * 0.26) * 14);
    this.yaw = -elapsed * 0.26 + Math.PI * 0.5;
    this.bankAngle = 0.14;
    this.pitchAngle = Math.cos(elapsed * 1.1) * 0.05;
    if (this.propeller) {
      this.propeller.rotation.z += dt * 16;
    }
    if (this.scarfTail) {
      this.scarfTail.rotation.y = Math.sin(elapsed * 7.5) * 0.24;
    }
    this.syncTransform();
  }
  updateCamera(camera, dt, isTitle, elapsed) {
    if (isTitle) {
      const desiredPos2 = new THREE.Vector3(this.pos.x + 12, this.pos.y + 6.5, this.pos.z + 18);
      const desiredLook2 = new THREE.Vector3(0, 6, -18 + Math.sin(elapsed * 0.3) * 4);
      this.camPos.lerp(desiredPos2, Math.min(1, dt * 3));
      this.camLook.lerp(desiredLook2, Math.min(1, dt * 3));
      camera.position.copy(this.camPos);
      camera.lookAt(this.camLook);
      return;
    }
    const distBack = this.isBoosting ? 18.5 : 15.5;
    const heightUp = this.isBoosting ? 6.2 : 5.6;
    const backX = Math.sin(this.yaw) * distBack;
    const backZ = Math.cos(this.yaw) * distBack;
    const desiredPos = new THREE.Vector3(this.pos.x + backX, this.pos.y + heightUp, this.pos.z + backZ);
    const desiredLook = new THREE.Vector3(
      this.pos.x - Math.sin(this.yaw) * 10,
      this.pos.y + 1.2,
      this.pos.z - Math.cos(this.yaw) * 10
    );
    const ease = Math.min(1, dt * 6.5);
    this.camPos.lerp(desiredPos, ease);
    this.camLook.lerp(desiredLook, Math.min(1, dt * 8));
    camera.position.copy(this.camPos);
    camera.lookAt(this.camLook);
  }
  syncTransform() {
    this.root.position.copy(this.pos);
    this.root.rotation.y = this.yaw;
    this.visualTilt.rotation.z = this.bankAngle;
    this.visualTilt.rotation.x = this.pitchAngle;
  }
};

// src/ui/icons.ts
function svgDataUri(svg) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;
}
var PARCEL_FALLBACK_DATA_URI = svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect x="8" y="12" width="48" height="42" rx="10" fill="#f3dcc0" stroke="#382419" stroke-width="3.5"/>
  <path d="M8 25h48M32 12v42" stroke="#8f5d38" stroke-width="4.5"/>
  <circle cx="32" cy="31" r="7.5" fill="#d94632" stroke="#382419" stroke-width="2.5"/>
  <path d="M25 26c-3-4-8-3-7 2s6 4 7 3M39 26c3-4 8-3 7 2s-6 4-7 3" fill="none" stroke="#8f5d38" stroke-width="2.5" stroke-linecap="round"/>
</svg>
`);
var STICKER_FALLBACK_URIS = {
  fragile: PARCEL_FALLBACK_DATA_URI,
  warm: svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <path d="M12 28h40l-5 24H17z" fill="#e2943a" stroke="#382419" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M18 28c0-9 6-13 6-6M46 28c0-9-6-13-6-6" fill="none" stroke="#d94632" stroke-width="4" stroke-linecap="round"/>
  <path d="M26 18c-2-4 2-7 0-11M34 19c-2-4 2-7 0-11M41 18c-2-4 2-7 0-11" fill="none" stroke="#f4b740" stroke-width="3" stroke-linecap="round"/>
  <circle cx="32" cy="40" r="6" fill="#fff6e4" stroke="#382419" stroke-width="2.5"/>
  <path d="M32 37v3.5l2.5 1.5" fill="none" stroke="#382419" stroke-width="2" stroke-linecap="round"/>
</svg>
`),
  rain: svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <path d="M12 28c0-11 9-19 20-19s20 8 20 19z" fill="#f4b740" stroke="#382419" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M32 9v38c0 4-4 5-5 2" fill="none" stroke="#382419" stroke-width="3" stroke-linecap="round"/>
  <rect x="13" y="38" width="38" height="14" rx="7" fill="#f3dcc0" stroke="#382419" stroke-width="3"/>
  <rect x="29" y="37" width="6" height="16" rx="2" fill="#1d8a8a" stroke="#382419" stroke-width="2"/>
  <path d="M16 14c-2 4-2 6 0 7s2-3 0-7zM50 15c-2 4-2 6 0 7s2-3 0-7z" fill="#63c7e6" stroke="#145e63" stroke-width="1.5"/>
</svg>
`),
  panda: svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <circle cx="16" cy="17" r="7" fill="#d94632" stroke="#382419" stroke-width="3"/>
  <circle cx="48" cy="17" r="7" fill="#d94632" stroke="#382419" stroke-width="3"/>
  <circle cx="32" cy="34" r="20" fill="#d95632" stroke="#382419" stroke-width="3.5"/>
  <ellipse cx="32" cy="39" rx="12" ry="9" fill="#fff6e4"/>
  <rect x="16" y="18" width="14" height="10" rx="5" fill="#1d8a8a" stroke="#382419" stroke-width="2.5"/>
  <rect x="34" y="18" width="14" height="10" rx="5" fill="#1d8a8a" stroke="#382419" stroke-width="2.5"/>
  <circle cx="25" cy="35" r="2.2" fill="#382419"/>
  <circle cx="39" cy="35" r="2.2" fill="#382419"/>
  <ellipse cx="32" cy="39" rx="3" ry="2" fill="#382419"/>
  <path d="M18 49h28v7H18z" fill="#d94632" stroke="#382419" stroke-width="2.5"/>
</svg>
`),
  oversize: svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect x="6" y="14" width="52" height="38" rx="8" fill="#c98e52" stroke="#382419" stroke-width="3.5"/>
  <path d="M6 26h52M6 40h52M22 14v38M42 14v38" stroke="#7d4f28" stroke-width="3"/>
  <rect x="24" y="25" width="16" height="14" rx="4" fill="#fff6e4" stroke="#382419" stroke-width="2.5"/>
  <path d="M28 32h8M32 28v8" stroke="#d94632" stroke-width="2.5" stroke-linecap="round"/>
</svg>
`),
  fragile_glass: svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect x="10" y="10" width="44" height="44" rx="12" fill="#d9f4fb" stroke="#382419" stroke-width="3.5"/>
  <path d="M22 18h20l-3 15a7 7 0 0 1-14 0z" fill="#7cd8f0" stroke="#382419" stroke-width="3" stroke-linejoin="round"/>
  <path d="M32 39v9M24 48h16" stroke="#382419" stroke-width="3" stroke-linecap="round"/>
  <path d="M27 22l4 5-2 4" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
</svg>
`),
  chilled_fruit: svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect x="9" y="14" width="46" height="40" rx="11" fill="#cfefff" stroke="#382419" stroke-width="3.5"/>
  <circle cx="26" cy="36" r="10" fill="#f49b36" stroke="#382419" stroke-width="2.8"/>
  <circle cx="39" cy="38" r="9" fill="#e65142" stroke="#382419" stroke-width="2.8"/>
  <path d="M32 10v12M26 14l12 4M38 14l-12 4" stroke="#1d8a8a" stroke-width="2.8" stroke-linecap="round"/>
</svg>
`),
  express_satchel: svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect x="8" y="16" width="48" height="36" rx="10" fill="#d94632" stroke="#382419" stroke-width="3.5"/>
  <path d="M8 24l24 14 24-14" fill="none" stroke="#fff6e4" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M35 10l-9 17h8l-2 15 11-18h-8z" fill="#ffd55a" stroke="#382419" stroke-width="2.2" stroke-linejoin="round"/>
</svg>
`)
};
function stickerKeyFromPath(path) {
  if (path.includes("oversize")) return "oversize";
  if (path.includes("fragile_glass")) return "fragile_glass";
  if (path.includes("chilled_fruit")) return "chilled_fruit";
  if (path.includes("express_satchel")) return "express_satchel";
  if (path.includes("warm")) return "warm";
  if (path.includes("rain")) return "rain";
  if (path.includes("panda")) return "panda";
  return "fragile";
}
var resolvedBlobUrls = /* @__PURE__ */ new Map();
var failedFetches = /* @__PURE__ */ new Set();
async function resolveViaFetch(srcPath) {
  if (resolvedBlobUrls.has(srcPath)) return resolvedBlobUrls.get(srcPath);
  if (failedFetches.has(srcPath)) return null;
  try {
    const resp = await fetch(srcPath);
    if (!resp.ok) {
      failedFetches.add(srcPath);
      return null;
    }
    const blob = await resp.blob();
    if (!blob.size || blob.type && !blob.type.startsWith("image/")) {
      failedFetches.add(srcPath);
      return null;
    }
    const objUrl = URL.createObjectURL(blob);
    resolvedBlobUrls.set(srcPath, objUrl);
    return objUrl;
  } catch {
    failedFetches.add(srcPath);
    return null;
  }
}
function bindStickerImage(img, srcPath, fallbackKey = stickerKeyFromPath(srcPath)) {
  if (srcPath.startsWith("svg:")) {
    const key = srcPath.slice(4);
    img.dataset.targetSrc = srcPath;
    img.dataset.fallbackApplied = "1";
    img.onerror = null;
    img.src = STICKER_FALLBACK_URIS[key] ?? PARCEL_FALLBACK_DATA_URI;
    return;
  }
  img.decoding = "sync";
  const cachedBlob = resolvedBlobUrls.get(srcPath);
  const desiredSrc = cachedBlob ?? srcPath;
  if (img.dataset.targetSrc === srcPath && (img.dataset.fallbackApplied === "1" || img.complete && img.naturalWidth > 0)) {
    return;
  }
  img.dataset.targetSrc = srcPath;
  img.dataset.fallbackApplied = "0";
  const applyFallback = () => {
    if (img.dataset.targetSrc !== srcPath || img.dataset.fallbackApplied === "1") return;
    img.dataset.fallbackApplied = "1";
    img.src = STICKER_FALLBACK_URIS[fallbackKey] ?? PARCEL_FALLBACK_DATA_URI;
    void resolveViaFetch(srcPath).then((blobUrl) => {
      if (blobUrl && img.dataset.targetSrc === srcPath) {
        img.onerror = null;
        img.src = blobUrl;
      }
    });
  };
  img.onerror = applyFallback;
  img.src = desiredSrc;
}
var preloadedImages = [];
function preloadUiStickers() {
  if (preloadedImages.length > 0) return;
  const entries = [
    "assets/ui/sticker_fragile.png",
    "assets/ui/sticker_warm.png",
    "assets/ui/sticker_rain.png",
    "assets/ui/sticker_panda.png"
  ];
  for (const path of entries) {
    const pre = new Image();
    pre.decoding = "sync";
    pre.src = path;
    pre.decode?.().catch(() => {
    });
    preloadedImages.push(pre);
  }
}
var UI_SVG = {
  star: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4l2.8 5.7 6.3.9-4.5 4.4 1.1 6.3L12 16.7l-5.7 3 1.1-6.3L2.9 9l6.3-.9z" fill="#f4b740" stroke="#382419" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  starEmpty: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4l2.8 5.7 6.3.9-4.5 4.4 1.1 6.3L12 16.7l-5.7 3 1.1-6.3L2.9 9l6.3-.9z" fill="rgba(56,36,25,0.12)" stroke="#9e8269" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  trophy: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v5a5 5 0 0 1-10 0V4z" fill="#f4b740" stroke="#382419" stroke-width="1.8" stroke-linejoin="round"/><path d="M7 6H4.5a2 2 0 0 0 0 4H7M17 6h2.5a2 2 0 0 1 0 4H17M12 14v4M8.5 20h7" fill="none" stroke="#382419" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  stamp: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3" fill="#fff6e4" stroke="currentColor" stroke-width="2"/><path d="M6 8h12M6 12h7" stroke="#d94632" stroke-width="2" stroke-linecap="round"/><circle cx="15.5" cy="14.5" r="2.6" fill="#d94632"/></svg>`,
  parcel: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="3" fill="#f0d3aa" stroke="#382419" stroke-width="1.8"/><path d="M4 11h16M12 5v14" stroke="#8f5d38" stroke-width="1.8"/><circle cx="12" cy="11" r="2.3" fill="#d94632"/></svg>`,
  cloudArrow: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 18.5h10.8a3.8 3.8 0 0 0 .5-7.6A5.2 5.2 0 0 0 7.7 9.6a3.9 3.9 0 0 0-1.2 8.9z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 15V7.5m0 0l-3 3m3-3l3 3" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  cloudSun: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="16.2" cy="7.8" r="3.4" fill="#f4b740" stroke="currentColor" stroke-width="1.5"/><path d="M6.2 18.5h10.5a3.5 3.5 0 0 0 .4-7 4.9 4.9 0 0 0-9.5-1.2 3.7 3.7 0 0 0-1.4 8.2z" fill="#fff6e4" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  calendar: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="3" fill="#fff6e4" stroke="currentColor" stroke-width="1.8"/><path d="M4 10h16M8 3.5v3M16 3.5v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="15" r="2.2" fill="#d94632"/></svg>`,
  stopwatch: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13.5" r="7" fill="#fff6e4" fill-opacity="0.18" stroke="currentColor" stroke-width="1.8"/><path d="M9.5 3.5h5M12 3.5v3M12 13.5l2.8-2.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  lock: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  speakerOn: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 9.5h3.8l4.7-4v13l-4.7-4H4.5z" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M16.2 8.8a4.8 4.8 0 0 1 0 6.4M18.8 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  speakerOff: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 9.5h3.8l4.7-4v13l-4.7-4H4.5z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M16.2 9.5l4.5 5M20.7 9.5l-4.5 5" fill="none" stroke="#d94632" stroke-width="2" stroke-linecap="round"/></svg>`,
  help: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.8"/><path d="M9.6 9.3a2.6 2.6 0 0 1 4.9 1.1c0 1.6-2.5 2-2.5 3.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1.1" fill="currentColor"/></svg>`,
  menu: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  pause: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4.5" height="14" rx="1.5" fill="currentColor"/><rect x="13.5" y="5" width="4.5" height="14" rx="1.5" fill="currentColor"/></svg>`,
  play: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5.5l11 6.5-11 6.5z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
  globe: `<svg class="ui-svg globe-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#63d1cf" stroke="#382419" stroke-width="1.8"/><path d="M12 3c2.8 2.4 4.2 5.4 4.2 9s-1.4 6.6-4.2 9c-2.8-2.4-4.2-5.4-4.2-9S9.2 5.4 12 3z" fill="#fff6e4" fill-opacity="0.5" stroke="#382419" stroke-width="1.5"/><path d="M3.5 12h17M5 7.8c2.2 1 4.6 1.5 7 1.5s4.8-.5 7-1.5M5 16.2c2.2-1 4.6-1.5 7-1.5s4.8.5 7 1.5" fill="none" stroke="#382419" stroke-width="1.4"/></svg>`,
  recover: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 11a7.5 7.5 0 1 1 2.2 5.3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M4.5 6.5V11H9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  bolt: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 2.5L6.5 13h5l-1 8.5L17.5 11h-5z" fill="#ffd55a" stroke="#382419" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
  back: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 12H6m0 0l5-5m-5 5l5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  home: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5L12 4.5l8 7V20h-5.5v-5h-5v5H4z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  wool: `<svg class="ui-svg ui-svg-lg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="#f7c8b8" stroke="#382419" stroke-width="1.8"/><path d="M6 9.5c3.5-2.5 8.5-2.5 12 0M5.5 13.5c4.5-2 9.5 1 13-1M9 5.5c2 4.5 2 9 0 13" fill="none" stroke="#d94632" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  wind: `<svg class="ui-svg ui-svg-lg" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 9.5h11.5a2.5 2.5 0 1 0-2.5-2.5M3.5 14h14.5a2.5 2.5 0 1 1-2.5 2.5M3.5 18h7" fill="none" stroke="#1d8a8a" stroke-width="2" stroke-linecap="round"/></svg>`,
  umbrella: `<svg class="ui-svg ui-svg-lg" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 12.5a8.5 8.5 0 0 1 17 0z" fill="#f4b740" stroke="#382419" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 4v14.5a2 2 0 0 1-3.8.7" fill="none" stroke="#382419" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  sparkle: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.2 6.8L21 11.5l-6.8 2.2L12 20.5l-2.2-6.8L3 11.5l6.8-2.2z" fill="#f4b740" stroke="#382419" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
  rain: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 14.5h10.5a3.2 3.2 0 0 0 .4-6.4 4.6 4.6 0 0 0-8.9-1.1 3.4 3.4 0 0 0-2 7.5z" fill="#63879b" stroke="#382419" stroke-width="1.6"/><path d="M8.5 17.5l-1 3M12.5 17.5l-1 3M16.5 17.5l-1 3" stroke="#1d8a8a" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  warn: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5L21 19.5H3z" fill="#f4b740" stroke="#382419" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 9.5v4.5" stroke="#382419" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="16.7" r="1.1" fill="#382419"/></svg>`,
  close: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  snowflake: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" stroke="#2f9ec4" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="12" r="2.5" fill="#d8f5ff" stroke="#2f9ec4" stroke-width="1.5"/></svg>`,
  bell: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4a5 5 0 0 0-5 5v4l-2 2.5h14L17 13V9a5 5 0 0 0-5-5z" fill="#f4b740" stroke="#382419" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.8 18a2.2 2.2 0 0 0 4.4 0" fill="none" stroke="#382419" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  repair: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="6" width="16" height="12" rx="4" fill="#ffe4d6" stroke="#382419" stroke-width="1.8"/><path d="M12 9v6M9 12h6" stroke="#d94632" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  practice: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="#e1f6f5" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3.5 2" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>`
};

// src/systems/hud.ts
var HudSystem = class {
  constructor(cb, initialLang = "zh-TW") {
    this.cb = cb;
    this.lang = initialLang;
    preloadUiStickers();
    bindStickerImage(this.titleStickerImg, "assets/ui/sticker_panda.png", "panda");
    bindStickerImage(this.hudParcelImg, "assets/ui/sticker_fragile.png", "fragile");
    if (!this.hudParcelImg.getAttribute("src")) {
      this.hudParcelImg.src = PARCEL_FALLBACK_DATA_URI;
    }
    this.hudTimerIcon.innerHTML = UI_SVG.stopwatch;
    this.hudBoostIcon.innerHTML = UI_SVG.bolt;
    this.btnPause.innerHTML = UI_SVG.pause;
    this.btnCloseHelp.innerHTML = UI_SVG.close;
    this.btnStart.addEventListener("click", () => cb.onStartFromTitle());
    this.btnBackTitle.addEventListener("click", () => cb.onBackToTitle());
    this.btnLaunch.addEventListener("click", () => cb.onLaunchFlight());
    this.btnReplay.addEventListener("click", () => cb.onReplay());
    this.btnToTitle.addEventListener("click", () => cb.onBackToTitle());
    this.btnLangTitle.addEventListener("click", () => cb.onToggleLang());
    this.btnLangPause.addEventListener("click", () => cb.onToggleLang());
    this.btnMuteTitle.addEventListener("click", () => cb.onToggleMute());
    this.btnHelpTitle.addEventListener("click", () => this.setHelpOpen(true));
    this.btnCloseHelp.addEventListener("click", () => this.setHelpOpen(false));
    this.btnHelpOk.addEventListener("click", () => this.setHelpOpen(false));
    this.helpDrawer.addEventListener("click", (e) => {
      if (e.target === this.helpDrawer) this.setHelpOpen(false);
    });
    this.btnPause.addEventListener("click", () => this.setPauseOpen(true));
    this.btnResume.addEventListener("click", () => this.setPauseOpen(false));
    this.btnRecover.addEventListener("click", () => {
      this.setPauseOpen(false);
      cb.onRecover();
    });
    this.btnMutePause.addEventListener("click", () => cb.onToggleMute());
    this.btnPauseHelp.addEventListener("click", () => this.setHelpOpen(true));
    this.btnPauseTitle.addEventListener("click", () => {
      this.setPauseOpen(false);
      cb.onBackToTitle();
    });
    this.pauseOverlay.addEventListener("click", (e) => {
      if (e.target === this.pauseOverlay) this.setPauseOpen(false);
    });
    this.modeFree.addEventListener("click", () => cb.onSelectMode("free"));
    this.modeDaily.addEventListener("click", () => cb.onSelectMode("daily"));
    this.modeTimeTrial.addEventListener("click", () => {
      if (!this.modeTimeTrial.disabled) cb.onSelectMode("timetrial");
    });
    this.modePractice.addEventListener("click", () => cb.onSelectMode("practice"));
    this.applyStaticLocale();
    this.updateMuteIcon(false);
  }
  cb;
  screenTitle = document.getElementById("screen-title");
  screenContracts = document.getElementById("screen-contracts");
  screenHud = document.getElementById("screen-hud");
  screenResults = document.getElementById("screen-results");
  titleStickerImg = document.getElementById("title-sticker-img");
  titleMainHeading = document.getElementById("title-main-heading");
  titleSubHeading = document.getElementById("title-sub-heading");
  titleRecords = document.getElementById("title-records");
  btnLangTitle = document.getElementById("btn-lang-title");
  btnMuteTitle = document.getElementById("btn-mute-title");
  btnHelpTitle = document.getElementById("btn-help-title");
  btnStart = document.getElementById("btn-start");
  modeFree = document.getElementById("mode-free");
  modeDaily = document.getElementById("mode-daily");
  modeTimeTrial = document.getElementById("mode-timetrial");
  modePractice = document.getElementById("mode-practice");
  boardTitleHeading = document.getElementById("board-title-heading");
  contractModeBadge = document.getElementById("contract-mode-badge");
  routeSelectLbl = document.getElementById("route-select-lbl");
  routeRow = document.getElementById("route-row");
  contractPromptLbl = document.getElementById("contract-prompt-lbl");
  contractCountLbl = document.getElementById("contract-count-lbl");
  contractGrid = document.getElementById("contract-grid");
  loadoutSelectLbl = document.getElementById("loadout-select-lbl");
  loadoutRow = document.getElementById("loadout-row");
  btnBackTitle = document.getElementById("btn-back-title");
  btnLaunch = document.getElementById("btn-launch");
  hudParcelImg = document.getElementById("hud-parcel-img");
  hudParcelTitle = document.getElementById("hud-parcel-title");
  hudProgress = document.getElementById("hud-progress");
  hudCondFill = document.getElementById("hud-cond-fill");
  hudBuffs = document.getElementById("hud-buffs");
  hudArrow = document.getElementById("hud-arrow");
  hudTargetIcon = document.getElementById("hud-target-icon");
  hudTargetName = document.getElementById("hud-target-name");
  hudTargetDist = document.getElementById("hud-target-dist");
  hudAltBadge = document.getElementById("hud-alt-badge");
  hudTimerPill = document.getElementById("hud-timer-pill");
  hudTimerIcon = document.getElementById("hud-timer-icon");
  hudTimerText = document.getElementById("hud-timer-text");
  hudScore = document.getElementById("hud-score");
  hudBoostPill = document.getElementById("hud-boost-pill");
  hudBoostIcon = document.getElementById("hud-boost-icon");
  hudBoostFill = document.getElementById("hud-boost-fill");
  hudToast = document.getElementById("hud-toast");
  hudToastIcon = document.getElementById("hud-toast-icon");
  hudToastText = document.getElementById("hud-toast-text");
  btnPause = document.getElementById("btn-pause");
  pauseOverlay = document.getElementById("pause-overlay");
  pauseTitle = document.getElementById("pause-title");
  btnLangPause = document.getElementById("btn-lang-pause");
  btnResume = document.getElementById("btn-resume");
  btnRecover = document.getElementById("btn-recover");
  btnMutePause = document.getElementById("btn-mute-pause");
  btnPauseHelp = document.getElementById("btn-pause-help");
  btnPauseTitle = document.getElementById("btn-pause-title");
  helpDrawer = document.getElementById("help-drawer");
  helpTitle = document.getElementById("help-title");
  helpBody = document.getElementById("help-body");
  btnCloseHelp = document.getElementById("btn-close-help");
  btnHelpOk = document.getElementById("btn-help-ok");
  resStars = document.getElementById("res-stars");
  resTitle = document.getElementById("res-title");
  resScore = document.getElementById("res-score");
  resScoreLbl = document.getElementById("res-score-lbl");
  resCond = document.getElementById("res-cond");
  resCondLbl = document.getElementById("res-cond-lbl");
  resAcc = document.getElementById("res-acc");
  resAccLbl = document.getElementById("res-acc-lbl");
  resUnlock = document.getElementById("res-unlock");
  resBest = document.getElementById("res-best");
  btnReplay = document.getElementById("btn-replay");
  btnToTitle = document.getElementById("btn-to-title");
  lang = "zh-TW";
  muted = false;
  pauseOpen = false;
  toastTimer = 0;
  lastHudStickerPath = "";
  lastTargetKind = "";
  lastResultsParams = null;
  setLocale(lang) {
    this.lang = lang;
    this.applyStaticLocale();
    this.updateMuteIcon(this.muted);
    if (this.lastResultsParams) {
      this.showResults(this.lastResultsParams);
    }
  }
  renderGlobePillHtml() {
    const zhActive = this.lang === "zh-TW" ? " active" : "";
    const enActive = this.lang === "en" ? " active" : "";
    return `${UI_SVG.globe}<span class="lang-opt${zhActive}">\u4E2D\u6587</span><span class="lang-sep">/</span><span class="lang-opt${enActive}">EN</span>`;
  }
  applyStaticLocale() {
    const s = getStrings(this.lang);
    document.documentElement.lang = this.lang === "zh-TW" ? "zh-Hant" : "en";
    document.title = s.pageTitle;
    const globeHtml = this.renderGlobePillHtml();
    this.btnLangTitle.innerHTML = globeHtml;
    this.btnLangTitle.setAttribute("aria-label", s.langAria);
    this.btnLangTitle.title = s.langAria;
    this.btnLangPause.innerHTML = globeHtml;
    this.btnLangPause.setAttribute("aria-label", s.langAria);
    this.btnLangPause.title = s.langAria;
    this.titleStickerImg.alt = s.gameTitle;
    this.titleMainHeading.textContent = s.gameTitle;
    this.titleSubHeading.textContent = s.gameSubtitle;
    this.btnHelpTitle.innerHTML = `${UI_SVG.help}<span>${s.helpBtn}</span>`;
    this.btnHelpTitle.setAttribute("aria-label", s.helpAria);
    this.btnHelpTitle.title = s.helpAria;
    this.btnMuteTitle.setAttribute("aria-label", s.muteAria);
    this.btnMuteTitle.title = s.muteAria;
    this.btnStart.innerHTML = `${UI_SVG.cloudArrow}<span>${s.startBtn}</span>`;
    this.modeFree.innerHTML = `${UI_SVG.cloudSun}<span>${s.modes.free}</span>`;
    this.modeDaily.innerHTML = `${UI_SVG.calendar}<span>${s.modes.daily}</span>`;
    this.modePractice.innerHTML = `${UI_SVG.practice}<span>${s.modes.practice}</span>`;
    this.boardTitleHeading.innerHTML = `${UI_SVG.stamp}<span>${s.boardTitle}</span>`;
    this.routeSelectLbl.textContent = s.routeSelectLabel;
    this.contractPromptLbl.textContent = s.contractSelectPrompt;
    this.loadoutSelectLbl.textContent = s.loadoutSelectLabel;
    this.btnBackTitle.innerHTML = `${UI_SVG.back}<span>${s.backBtn}</span>`;
    this.btnLaunch.innerHTML = `${UI_SVG.cloudArrow}<span>${s.launchBtn}</span>`;
    this.btnPause.setAttribute("aria-label", s.pauseAria);
    this.btnPause.title = s.pauseAria;
    this.hudScore.setAttribute("aria-label", s.hudScoreAria);
    this.hudBoostPill.setAttribute("aria-label", s.hudBoostAria);
    this.pauseTitle.textContent = s.pauseTitle;
    this.btnResume.innerHTML = `${UI_SVG.play}<span>${s.resumeBtn}</span>`;
    this.btnRecover.innerHTML = `${UI_SVG.recover}<span>${s.recoverBtn}</span>`;
    this.btnPauseHelp.innerHTML = `${UI_SVG.help}<span>${s.helpBtn}</span>`;
    this.btnPauseTitle.innerHTML = `${UI_SVG.home}<span>${s.backTitleBtn}</span>`;
    this.resScoreLbl.textContent = s.resScoreLbl;
    this.resCondLbl.textContent = s.resCondLbl;
    this.resAccLbl.textContent = s.resAccLbl;
    this.btnReplay.innerHTML = `${UI_SVG.cloudArrow}<span>${s.replayBtn}</span>`;
    this.btnToTitle.innerHTML = `${UI_SVG.home}<span>${s.homeBtn}</span>`;
    this.helpTitle.innerHTML = `${UI_SVG.stamp}<span>${s.helpTitle}</span>`;
    this.btnCloseHelp.setAttribute("aria-label", s.closeAria);
    this.btnCloseHelp.title = s.closeAria;
    this.btnHelpOk.textContent = s.helpOkBtn;
    this.renderHelpBody();
  }
  renderHelpBody() {
    const s = getStrings(this.lang);
    const cargoKeys = ["oversize", "fragile_glass", "chilled_fruit", "express_satchel", "fragile", "warm", "rain"];
    const pickupKeys = ["wind_token", "repair_patch", "frost_charm"];
    this.helpBody.innerHTML = `
      <div class="help-section">
        <div class="help-section-title">${s.helpKeyboardTitle}</div>
        <div class="help-keys-grid">
          <div class="help-key-row"><span>${s.helpSteer}</span><span class="kbd-chip">${s.helpSteerKey}</span></div>
          <div class="help-key-row"><span>${s.helpClimb}</span><span class="kbd-chip">Space / E</span></div>
          <div class="help-key-row"><span>${s.helpDescend}</span><span class="kbd-chip">C / Q</span></div>
          <div class="help-key-row"><span>${s.helpBoost}</span><span class="kbd-chip">Shift</span></div>
          <div class="help-key-row"><span>${s.helpRecover}</span><span class="kbd-chip">R</span></div>
          <div class="help-key-row"><span>${s.helpPause}</span><span class="kbd-chip">Esc / P</span></div>
        </div>
      </div>
      <div class="help-section">
        <div class="help-section-title">${s.helpTouchTitle}</div>
        <div class="help-rules-row"><span>${s.helpTouchDesc}</span></div>
      </div>
      <div class="help-section">
        <div class="help-section-title">${s.helpCargoTitle}</div>
        <div class="help-rules-row">
          ${cargoKeys.map((k) => `<span class="help-rule-chip">${s.ruleShortHelp[k]}</span>`).join("")}
        </div>
      </div>
      <div class="help-section">
        <div class="help-section-title">${s.helpPickupTitle}</div>
        <div class="help-rules-row">
          ${pickupKeys.map((k) => `<span class="help-rule-chip">${s.pickups[k].name}\uFF1A${s.pickups[k].desc}</span>`).join("")}
        </div>
      </div>
      <div class="help-section">
        <div class="help-section-title">${s.helpHazardTitle}</div>
        <div class="help-rules-row"><span>${s.helpHazardDesc}</span></div>
      </div>
    `;
  }
  setScreen(screen) {
    this.screenTitle.classList.toggle("hidden", screen !== "title");
    this.screenContracts.classList.toggle("hidden", screen !== "contracts");
    this.screenHud.classList.toggle("hidden", screen !== "playing");
    this.screenResults.classList.toggle("hidden", screen !== "gameover");
    if (screen !== "playing") {
      this.setPauseOpen(false, false);
    }
    if (screen !== "title" && screen !== "playing") {
      this.setHelpOpen(false);
    }
  }
  isHelpOpen() {
    return !this.helpDrawer.classList.contains("hidden");
  }
  setHelpOpen(open) {
    this.helpDrawer.classList.toggle("hidden", !open);
    this.cb.onHelpToggle?.(open);
  }
  isPauseOpen() {
    return this.pauseOpen;
  }
  setPauseOpen(open, notify = true) {
    this.pauseOpen = open;
    this.pauseOverlay.classList.toggle("hidden", !open);
    if (notify) {
      this.cb.onPauseToggle(open);
    }
  }
  updateMuteIcon(muted) {
    this.muted = muted;
    const s = getStrings(this.lang);
    const svg = muted ? UI_SVG.speakerOff : UI_SVG.speakerOn;
    this.btnMuteTitle.innerHTML = svg;
    this.btnMutePause.innerHTML = `${svg}<span>${muted ? s.soundOffLabel : s.soundOnLabel}</span>`;
  }
  updateTitleSave(save, activeMode) {
    const s = getStrings(this.lang);
    this.titleRecords.innerHTML = `${UI_SVG.star}<span>${s.bestLabel} ${save.bestStars}</span><span class="rec-sep">\uFF5C</span>${UI_SVG.trophy}<span>${save.bestScore}</span>`;
    this.modeTimeTrial.disabled = !save.timeTrialUnlocked;
    const ttIcon = save.timeTrialUnlocked ? UI_SVG.stopwatch : UI_SVG.lock;
    this.modeTimeTrial.innerHTML = `${ttIcon}<span>${s.modes.timetrial}</span>`;
    this.modeFree.classList.toggle("active", activeMode === "free");
    this.modeDaily.classList.toggle("active", activeMode === "daily");
    this.modeTimeTrial.classList.toggle("active", activeMode === "timetrial");
    this.modePractice.classList.toggle("active", activeMode === "practice");
  }
  renderContractBoard(mode, routeGroup, unlockedRoutes, pool, selectedIds, selectedLoadout) {
    const s = getStrings(this.lang);
    const modeIcon = mode === "daily" ? UI_SVG.calendar : mode === "timetrial" ? UI_SVG.stopwatch : mode === "practice" ? UI_SVG.practice : UI_SVG.cloudSun;
    this.contractModeBadge.innerHTML = `${modeIcon}<span>${s.modes[mode]}</span>`;
    this.contractCountLbl.textContent = s.selectedCount(selectedIds.size, Math.min(3, pool.length));
    this.routeRow.innerHTML = "";
    const unlockedSet = /* @__PURE__ */ new Set(["classic", ...unlockedRoutes]);
    for (const rg of ROUTE_GROUPS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `route-pill${routeGroup === rg ? " selected" : ""}`;
      const icon = rg === "icemist" ? UI_SVG.snowflake : rg === "thunderbuoy" ? UI_SVG.bolt : rg === "sunsetbell" ? UI_SVG.bell : UI_SVG.cloudSun;
      const isUnlocked = unlockedSet.has(rg);
      const tagHtml = rg === "classic" ? "" : isUnlocked ? `<span class="route-tag unlocked">${s.routeUnlockedTag}</span>` : `<span class="route-tag">${s.routePracticeTag}</span>`;
      btn.innerHTML = `${icon}<span>${s.routes[rg]}</span>${tagHtml}`;
      btn.addEventListener("click", () => this.cb.onSelectRoute(rg));
      this.routeRow.appendChild(btn);
    }
    this.contractGrid.innerHTML = "";
    for (const c of pool) {
      const card = document.createElement("div");
      card.className = `contract-card${selectedIds.has(c.id) ? " selected" : ""}`;
      const fromName = s.islands[c.pickupIsland];
      const toName = s.islands[c.deliveryIsland];
      const title = s.contracts[c.id] ?? c.id;
      const img = document.createElement("img");
      img.alt = title;
      bindStickerImage(img, c.stickerPath, c.rule);
      const info = document.createElement("div");
      info.className = "contract-info";
      info.innerHTML = `
        <div class="contract-title">${title}</div>
        <div class="contract-route">${fromName} \u2192 ${toName}</div>
        <span class="rule-tag rule-${c.rule}">${s.rules[c.rule]}</span>
      `;
      card.appendChild(img);
      card.appendChild(info);
      card.addEventListener("click", () => this.cb.onToggleContract(c.id));
      this.contractGrid.appendChild(card);
    }
    this.loadoutRow.innerHTML = "";
    for (const lo of LOADOUTS) {
      const card = document.createElement("div");
      card.className = `loadout-card${selectedLoadout === lo.id ? " selected" : ""}`;
      const svgIcon = UI_SVG[lo.icon in UI_SVG ? lo.icon : "wool"];
      const loc = s.loadouts[lo.id];
      card.innerHTML = `
        <div class="loadout-icon">${svgIcon}</div>
        <div>
          <div class="loadout-name">${loc.name}</div>
          <div class="loadout-desc">${loc.desc}</div>
        </div>
      `;
      card.addEventListener("click", () => this.cb.onSelectLoadout(lo.id));
      this.loadoutRow.appendChild(card);
    }
  }
  showToast(msg, duration = 2, icon = "parcel") {
    this.hudToastIcon.innerHTML = UI_SVG[icon] ?? UI_SVG.parcel;
    this.hudToastText.textContent = msg;
    this.hudToast.classList.add("show");
    this.toastTimer = duration;
  }
  updateFlightHud(params) {
    const s = getStrings(this.lang);
    if (this.toastTimer > 0) {
      this.toastTimer -= params.dt;
      if (this.toastTimer <= 0) {
        this.hudToast.classList.remove("show");
      }
    }
    this.hudScore.textContent = `${Math.round(params.score)}`;
    this.hudBoostFill.style.width = `${Math.max(0, Math.min(100, params.boostEnergy))}%`;
    this.hudProgress.textContent = `${params.deliveredCount}/${params.totalContracts}`;
    if (params.activeContract) {
      const c = params.activeContract;
      if (this.lastHudStickerPath !== c.def.stickerPath) {
        this.lastHudStickerPath = c.def.stickerPath;
        bindStickerImage(this.hudParcelImg, c.def.stickerPath, stickerKeyFromPath(c.def.stickerPath));
      }
      const cTitle = s.contracts[c.def.id] ?? c.def.id;
      let labelText = c.pickedUp ? cTitle : `${s.hudPickupPrefix}${cTitle}`;
      if (c.pickedUp && c.def.rule === "chilled_fruit") {
        labelText = `${cTitle} ${Math.ceil(c.chilledRemaining)}s`;
      } else if (c.pickedUp && c.def.rule === "warm") {
        labelText = `${cTitle} ${Math.ceil(c.warmRemaining)}s`;
      }
      this.hudParcelTitle.textContent = labelText;
      let pct = Math.max(0, Math.min(100, c.condition));
      let isChillBar = false;
      if (c.def.rule === "warm" && c.pickedUp) {
        pct = Math.max(0, Math.min(100, c.warmRemaining / Math.max(1, c.def.warmDurationSec) * 100));
      } else if (c.def.rule === "chilled_fruit" && c.pickedUp) {
        pct = Math.max(0, Math.min(100, c.chilledRemaining / Math.max(1, c.def.chilledDurationSec) * 100));
        isChillBar = true;
      }
      this.hudCondFill.style.width = `${pct}%`;
      this.hudCondFill.classList.toggle("chill", isChillBar && pct >= 30);
      this.hudCondFill.classList.toggle("warn", !isChillBar && pct < 60 && pct >= 30);
      this.hudCondFill.classList.toggle("danger", pct < 30);
    }
    const buffChips = [];
    if (params.activeBuffs.windBoostSec > 0.1) {
      buffChips.push(`<span class="buff-chip">${UI_SVG.wind}${Math.ceil(params.activeBuffs.windBoostSec)}s</span>`);
    }
    if (params.activeBuffs.frostCharmSec > 0.1) {
      buffChips.push(`<span class="buff-chip frost">${UI_SVG.snowflake}${Math.ceil(params.activeBuffs.frostCharmSec)}s</span>`);
    }
    this.hudBuffs.innerHTML = buffChips.join("");
    const deg = params.relAngleRad * 180 / Math.PI;
    this.hudArrow.style.transform = `rotate(${deg.toFixed(1)}deg)`;
    if (this.lastTargetKind !== params.targetKind) {
      this.lastTargetKind = params.targetKind;
      this.hudTargetIcon.innerHTML = params.targetKind === "delivery" ? UI_SVG.stamp : UI_SVG.parcel;
    }
    this.hudTargetName.textContent = params.targetLabel;
    this.hudTargetDist.textContent = `${Math.round(params.distMeters)}m`;
    if (params.deltaY > 3) {
      this.hudAltBadge.textContent = s.hudAltUp(Math.round(params.deltaY));
      this.hudAltBadge.className = "alt-badge up";
    } else if (params.deltaY < -3) {
      this.hudAltBadge.textContent = s.hudAltDown(Math.round(-params.deltaY));
      this.hudAltBadge.className = "alt-badge down";
    } else {
      this.hudAltBadge.textContent = s.hudAltLevel;
      this.hudAltBadge.className = "alt-badge";
    }
    this.hudTimerPill.classList.toggle("hidden", !params.showTimer);
    if (params.showTimer) {
      const mins = Math.floor(params.runElapsedSec / 60);
      const secs = Math.floor(params.runElapsedSec % 60);
      this.hudTimerText.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }
  }
  showResults(params) {
    this.lastResultsParams = params;
    const s = getStrings(this.lang);
    const count = Math.max(1, Math.min(3, params.stars));
    const starsHtml = [];
    for (let i = 0; i < 3; i++) {
      starsHtml.push(`<span class="res-star-item">${i < count ? UI_SVG.star : UI_SVG.starEmpty}</span>`);
    }
    this.resStars.innerHTML = starsHtml.join("");
    this.resTitle.textContent = s.resultsTitles[count - 1];
    this.resScore.textContent = `${Math.round(params.score)}`;
    this.resCond.textContent = `${Math.round(params.avgCondition)}%`;
    this.resAcc.textContent = `+${Math.round(params.totalBonus)}`;
    if (params.unlockBannerText) {
      this.resUnlock.innerHTML = `${UI_SVG.sparkle}<span>${params.unlockBannerText}</span>`;
      this.resUnlock.classList.remove("hidden");
    } else {
      this.resUnlock.classList.add("hidden");
    }
    this.resBest.innerHTML = `${UI_SVG.trophy}<span>${s.resBestFmt(params.save.bestScore)}</span><span class="rec-sep">\uFF5C</span>${UI_SVG.star}<span>${params.save.bestStars}</span>`;
  }
};

// src/systems/world.ts
import * as THREE2 from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
function normalizeModel(scene, targetHeight) {
  const wrap = new THREE2.Group();
  wrap.add(scene);
  scene.traverse((child) => {
    if (child.isMesh) {
      const m = child;
      m.castShadow = true;
      m.receiveShadow = true;
    }
  });
  const box = new THREE2.Box3().setFromObject(scene);
  const size = new THREE2.Vector3();
  const center = new THREE2.Vector3();
  box.getSize(size);
  box.getCenter(center);
  const scale = size.y > 1e-3 ? targetHeight / size.y : 1;
  scene.scale.setScalar(scale);
  scene.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
  return wrap;
}
async function loadAllModels() {
  const loader = new GLTFLoader();
  const [
    airship,
    windmill,
    greenhouse,
    harborBoat,
    cottage,
    parcelCrate,
    iceArch,
    iceSpire,
    thunderBuoy,
    harborLighthouse,
    bellTower,
    gardenLantern,
    cloudGull,
    gustKite,
    postalDrone
  ] = await Promise.all([
    loader.loadAsync("assets/models/airship_panda.glb"),
    loader.loadAsync("assets/models/windmill.glb"),
    loader.loadAsync("assets/models/greenhouse.glb"),
    loader.loadAsync("assets/models/harbor_boat.glb"),
    loader.loadAsync("assets/models/cottage.glb"),
    loader.loadAsync("assets/models/parcel_crate.glb"),
    loader.loadAsync("assets/models/ice_arch.glb"),
    loader.loadAsync("assets/models/ice_spire.glb"),
    loader.loadAsync("assets/models/thunder_buoy.glb"),
    loader.loadAsync("assets/models/harbor_lighthouse.glb"),
    loader.loadAsync("assets/models/bell_tower.glb"),
    loader.loadAsync("assets/models/garden_lantern.glb"),
    loader.loadAsync("assets/models/cloud_gull.glb"),
    loader.loadAsync("assets/models/gust_kite.glb"),
    loader.loadAsync("assets/models/postal_drone.glb")
  ]);
  return {
    airship: normalizeModel(airship.scene, 3.6),
    windmill: normalizeModel(windmill.scene, 14.5),
    greenhouse: normalizeModel(greenhouse.scene, 11.2),
    harborBoat: normalizeModel(harborBoat.scene, 6.2),
    cottage: normalizeModel(cottage.scene, 6.4),
    parcelCrate: normalizeModel(parcelCrate.scene, 2.2),
    iceArch: normalizeModel(iceArch.scene, 14),
    iceSpire: normalizeModel(iceSpire.scene, 11.5),
    thunderBuoy: normalizeModel(thunderBuoy.scene, 6.8),
    harborLighthouse: normalizeModel(harborLighthouse.scene, 18.5),
    bellTower: normalizeModel(bellTower.scene, 16.5),
    gardenLantern: normalizeModel(gardenLantern.scene, 4.4),
    cloudGull: normalizeModel(cloudGull.scene, 1.4),
    gustKite: normalizeModel(gustKite.scene, 4.6),
    postalDrone: normalizeModel(postalDrone.scene, 3.4)
  };
}
function createSunsetSkyDome() {
  const geo = new THREE2.SphereGeometry(560, 36, 24);
  const mat = new THREE2.ShaderMaterial({
    side: THREE2.BackSide,
    depthWrite: false,
    uniforms: {
      topColor: { value: new THREE2.Color("#1a6f86") },
      midColor: { value: new THREE2.Color("#4db6b8") },
      horizonColor: { value: new THREE2.Color("#f9bb6c") },
      bottomColor: { value: new THREE2.Color("#df8b5c") },
      sunDir: { value: new THREE2.Vector3(0.52, 0.24, -0.82).normalize() }
    },
    vertexShader: `
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 horizonColor;
      uniform vec3 bottomColor;
      uniform vec3 sunDir;
      varying vec3 vWorldDir;
      void main() {
        vec3 d = normalize(vWorldDir);
        float h = d.y;
        vec3 col = mix(horizonColor, midColor, smoothstep(-0.02, 0.27, h));
        col = mix(col, topColor, smoothstep(0.24, 0.72, h));
        col = mix(bottomColor, col, smoothstep(-0.35, -0.02, h));

        // Soft painterly cirrus cloud wisps in upper sky
        float az = atan(d.z, d.x);
        float band = smoothstep(0.06, 0.34, h) * (1.0 - smoothstep(0.36, 0.68, h));
        float wisp = sin(az * 7.0 + h * 18.0) * 0.5 + 0.5;
        wisp *= sin(az * 13.0 - h * 11.0) * 0.5 + 0.5;
        col = mix(col, vec3(1.0, 0.94, 0.84), band * smoothstep(0.52, 0.88, wisp) * 0.22);

        // Warm atmospheric horizon rim & golden sun disk
        float sunAmt = max(dot(d, sunDir), 0.0);
        col += vec3(1.0, 0.84, 0.48) * pow(sunAmt, 16.0) * 0.55;
        col += vec3(1.0, 0.96, 0.82) * smoothstep(0.996, 0.999, sunAmt) * 0.95;
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  return new THREE2.Mesh(geo, mat);
}
function createSculptedIslandMesh(radius, height, grassMat, cliffMat, terraceSteps) {
  const island = new THREE2.Group();
  const cliffPts = [
    new THREE2.Vector2(0.01, -height),
    new THREE2.Vector2(radius * 0.28, -height * 0.72),
    new THREE2.Vector2(radius * 0.56, -height * 0.44),
    new THREE2.Vector2(radius * 0.84, -height * 0.18),
    new THREE2.Vector2(radius * 1.02, 0),
    new THREE2.Vector2(radius * 0.95, 1.6)
  ];
  const cliffGeo = new THREE2.LatheGeometry(cliffPts, 24);
  const pos = cliffGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const ang = Math.atan2(z, x);
    const r = Math.hypot(x, z);
    if (r > 0.5) {
      const wobble = 1 + 0.06 * Math.sin(ang * 5 + y * 0.25) + 0.04 * Math.cos(ang * 3 - y * 0.18);
      pos.setX(i, x * wobble);
      pos.setZ(i, z * wobble);
    }
  }
  cliffGeo.computeVertexNormals();
  const cliffMesh = new THREE2.Mesh(cliffGeo, cliffMat);
  cliffMesh.castShadow = true;
  cliffMesh.receiveShadow = true;
  island.add(cliffMesh);
  for (let step = 0; step < terraceSteps; step++) {
    const tRad = radius * (0.98 - step * 0.22);
    const tY = 1.4 + step * 2.2;
    const capGeo = new THREE2.CylinderGeometry(tRad * 0.94, tRad, 2.3, 24, 1);
    const cap = new THREE2.Mesh(capGeo, grassMat);
    cap.position.set(step * -2.2, tY, step * -1.8);
    cap.castShadow = true;
    cap.receiveShadow = true;
    island.add(cap);
  }
  return island;
}
function createDockPad(colorHex) {
  const g = new THREE2.Group();
  const woodMat = new THREE2.MeshStandardMaterial({ color: 9132596, roughness: 0.72 });
  const trimMat = new THREE2.MeshStandardMaterial({ color: 16248020, roughness: 0.45 });
  const ringMat = new THREE2.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.65,
    roughness: 0.25
  });
  const deck = new THREE2.Mesh(new THREE2.CylinderGeometry(6.4, 6.9, 0.75, 22), woodMat);
  deck.receiveShadow = true;
  deck.castShadow = true;
  g.add(deck);
  const innerPaint = new THREE2.Mesh(new THREE2.RingGeometry(2.6, 3.35, 24), trimMat);
  innerPaint.rotation.x = -Math.PI / 2;
  innerPaint.position.y = 0.41;
  g.add(innerPaint);
  const outerRim = new THREE2.Mesh(new THREE2.TorusGeometry(6.3, 0.28, 10, 28), trimMat);
  outerRim.rotation.x = Math.PI / 2;
  outerRim.position.y = 0.36;
  g.add(outerRim);
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI / 2 + Math.PI / 4;
    const bx = Math.cos(ang) * 5.9;
    const bz = Math.sin(ang) * 5.9;
    const post = new THREE2.Mesh(new THREE2.CylinderGeometry(0.18, 0.22, 1.15, 8), woodMat);
    post.position.set(bx, 0.85, bz);
    g.add(post);
    const bulb = new THREE2.Mesh(new THREE2.SphereGeometry(0.32, 10, 8), ringMat);
    bulb.position.set(bx, 1.5, bz);
    g.add(bulb);
  }
  const ring = new THREE2.Mesh(new THREE2.TorusGeometry(5.2, 0.32, 12, 32), ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 1.8;
  ring.name = "LandingRing";
  g.add(ring);
  const bull = new THREE2.Mesh(new THREE2.CylinderGeometry(1.5, 1.5, 0.14, 18), ringMat);
  bull.position.y = 0.42;
  g.add(bull);
  return g;
}
function createBeaconMarker(colorHex, crateModel) {
  const g = new THREE2.Group();
  const beamMat = new THREE2.MeshBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity: 0.26,
    side: THREE2.DoubleSide,
    depthWrite: false
  });
  const beam = new THREE2.Mesh(new THREE2.CylinderGeometry(2.2, 5, 44, 18, 1, true), beamMat);
  beam.position.y = 22;
  g.add(beam);
  const haloMat = new THREE2.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.9,
    roughness: 0.2
  });
  const halo = new THREE2.Mesh(new THREE2.TorusGeometry(5.6, 0.38, 12, 32), haloMat);
  halo.rotation.x = Math.PI / 2;
  halo.position.y = 4.2;
  halo.name = "BeaconHalo";
  g.add(halo);
  if (crateModel) {
    const crate = crateModel.clone(true);
    crate.position.y = 1.6;
    crate.name = "FloatingCrate";
    g.add(crate);
  }
  return g;
}
var sharedCloudSphere = new THREE2.SphereGeometry(1, 18, 12);
function createCloudCluster(scale, tint = 16774110) {
  const g = new THREE2.Group();
  const mat = new THREE2.MeshStandardMaterial({
    color: tint,
    roughness: 0.94,
    metalness: 0
  });
  const puffs = [
    [0, 0, 0, 5.4, 3.2, 4.5],
    [-3.7, -0.35, 0.7, 4.1, 2.45, 3.5],
    [3.9, -0.25, -0.5, 4.3, 2.55, 3.6],
    [1.3, 1.35, 0.45, 3.7, 2.35, 3.1],
    [-1.9, 0.95, -0.6, 3.4, 2.15, 2.9],
    [-5.6, -0.7, 0.1, 2.6, 1.65, 2.3],
    [5.8, -0.65, 0.2, 2.7, 1.7, 2.3]
  ];
  for (const [x, y, z, sx, sy, sz] of puffs) {
    const m = new THREE2.Mesh(sharedCloudSphere, mat);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    g.add(m);
  }
  g.scale.setScalar(scale);
  return g;
}
function createRainCloudGroup() {
  const g = new THREE2.Group();
  const darkMat = new THREE2.MeshStandardMaterial({
    color: 5203064,
    roughness: 0.92,
    metalness: 0
  });
  const puffs = [
    [0, 4, 0, 6.2, 3.9, 5.4],
    [-4.3, 3.2, 1.1, 4.7, 3, 4.1],
    [4.5, 3.5, -0.9, 4.9, 3.1, 4.3],
    [0.5, 5.7, -0.5, 4.3, 2.8, 3.8],
    [-6.2, 2.8, 0.2, 3.1, 2, 2.8],
    [6.4, 2.9, -0.1, 3.2, 2.05, 2.9]
  ];
  for (const [x, y, z, sx, sy, sz] of puffs) {
    const m = new THREE2.Mesh(sharedCloudSphere, darkMat);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    g.add(m);
  }
  const dropMat = new THREE2.MeshBasicMaterial({
    color: 8246512,
    transparent: true,
    opacity: 0.55
  });
  for (let i = 0; i < 16; i++) {
    const ang = i / 16 * Math.PI * 2;
    const rad = 1.8 + i % 4 * 1.45;
    const drop = new THREE2.Mesh(new THREE2.CylinderGeometry(0.08, 0.08, 3.6, 5), dropMat);
    drop.position.set(Math.cos(ang) * rad, -2.5 - i % 3 * 2.5, Math.sin(ang) * rad);
    g.add(drop);
  }
  return g;
}
function createStormCloudGroup() {
  const g = new THREE2.Group();
  const stormMat = new THREE2.MeshStandardMaterial({
    color: 3885153,
    roughness: 0.9,
    metalness: 0.05
  });
  const puffs = [
    [0, 3.6, 0, 7.2, 4.1, 6.2],
    [-5.1, 2.8, 1.1, 5.2, 3.1, 4.4],
    [5.3, 3, -1, 5.4, 3.2, 4.6],
    [0.8, 5.8, -0.4, 4.8, 3, 4.1]
  ];
  for (const [x, y, z, sx, sy, sz] of puffs) {
    const m = new THREE2.Mesh(sharedCloudSphere, stormMat);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    g.add(m);
  }
  const flashMat = new THREE2.MeshBasicMaterial({
    color: 9368575,
    transparent: true,
    opacity: 0
  });
  const flashGeo = new THREE2.ConeGeometry(1.1, 6.8, 5);
  const flashMesh = new THREE2.Mesh(flashGeo, flashMat);
  flashMesh.rotation.x = Math.PI;
  flashMesh.position.set(0, -2.2, 0);
  g.add(flashMesh);
  return { group: g, flashMesh };
}
function createFrostGustGroup() {
  const g = new THREE2.Group();
  const ribbonMat = new THREE2.MeshBasicMaterial({
    color: 12055551,
    transparent: true,
    opacity: 0.55
  });
  for (let i = 0; i < 3; i++) {
    const torus = new THREE2.Mesh(new THREE2.TorusGeometry(4.2 + i * 1.1, 0.18, 8, 22, Math.PI * 1.35), ribbonMat);
    torus.position.y = (i - 1) * 1.9;
    torus.rotation.x = Math.PI / 2;
    torus.rotation.z = i * 1.2;
    g.add(torus);
  }
  const crystalMat = new THREE2.MeshStandardMaterial({
    color: 8185087,
    emissive: 4113904,
    emissiveIntensity: 0.75,
    roughness: 0.2
  });
  for (let i = 0; i < 5; i++) {
    const ang = i / 5 * Math.PI * 2;
    const shard = new THREE2.Mesh(new THREE2.OctahedronGeometry(0.42, 0), crystalMat);
    shard.position.set(Math.cos(ang) * 4.5, (i % 3 - 1) * 1.6, Math.sin(ang) * 4.5);
    g.add(shard);
  }
  return g;
}
function createUpdraftRingGroup() {
  const g = new THREE2.Group();
  const ringMat = new THREE2.MeshStandardMaterial({
    color: 16766826,
    emissive: 3530964,
    emissiveIntensity: 0.9,
    roughness: 0.25
  });
  const outer = new THREE2.Mesh(new THREE2.TorusGeometry(6.4, 0.42, 12, 32), ringMat);
  outer.rotation.x = Math.PI / 2;
  g.add(outer);
  const finMat = new THREE2.MeshStandardMaterial({
    color: 16774088,
    emissive: 16037696,
    emissiveIntensity: 0.4,
    roughness: 0.35
  });
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI / 2;
    const fin = new THREE2.Mesh(new THREE2.ConeGeometry(0.55, 1.6, 4), finMat);
    fin.position.set(Math.cos(ang) * 6.4, 0.8, Math.sin(ang) * 6.4);
    g.add(fin);
  }
  return { group: g, ringMat };
}
function createPickupMesh(kind) {
  const g = new THREE2.Group();
  const haloColor = kind === "wind_token" ? 3925720 : kind === "repair_patch" ? 16740434 : 8055039;
  const haloMat = new THREE2.MeshStandardMaterial({
    color: haloColor,
    emissive: haloColor,
    emissiveIntensity: 0.85,
    roughness: 0.22
  });
  const ring = new THREE2.Mesh(new THREE2.TorusGeometry(1.75, 0.18, 10, 24), haloMat);
  g.add(ring);
  if (kind === "wind_token") {
    const core = new THREE2.Mesh(
      new THREE2.OctahedronGeometry(0.95, 0),
      new THREE2.MeshStandardMaterial({ color: 16768875, emissive: 16037696, emissiveIntensity: 0.5, roughness: 0.25 })
    );
    g.add(core);
  } else if (kind === "repair_patch") {
    const barMat = new THREE2.MeshStandardMaterial({ color: 16774884, emissive: 16736839, emissiveIntensity: 0.45, roughness: 0.35 });
    const h = new THREE2.Mesh(new THREE2.BoxGeometry(1.5, 0.45, 0.45), barMat);
    const v = new THREE2.Mesh(new THREE2.BoxGeometry(0.45, 1.5, 0.45), barMat);
    g.add(h, v);
  } else {
    const iceMat = new THREE2.MeshStandardMaterial({ color: 14678527, emissive: 5428991, emissiveIntensity: 0.7, roughness: 0.18 });
    for (let i = 0; i < 3; i++) {
      const bar = new THREE2.Mesh(new THREE2.BoxGeometry(1.7, 0.26, 0.26), iceMat);
      bar.rotation.z = i * Math.PI / 3;
      g.add(bar);
    }
  }
  return g;
}
function createRoofShortcutArch(pos, rotY) {
  const g = new THREE2.Group();
  const archMat = new THREE2.MeshStandardMaterial({
    color: 16171594,
    emissive: 14256666,
    emissiveIntensity: 0.35,
    roughness: 0.35
  });
  const arch = new THREE2.Mesh(new THREE2.TorusGeometry(4.4, 0.26, 10, 24, Math.PI), archMat);
  g.add(arch);
  g.position.set(pos[0], pos[1], pos[2]);
  g.rotation.y = rotY;
  return g;
}
function createBlossomTree() {
  const g = new THREE2.Group();
  const trunk = new THREE2.Mesh(
    new THREE2.CylinderGeometry(0.28, 0.42, 3.2, 8),
    new THREE2.MeshStandardMaterial({ color: 7291688, roughness: 0.8 })
  );
  trunk.position.y = 1.6;
  trunk.castShadow = true;
  g.add(trunk);
  const foliageMat = new THREE2.MeshStandardMaterial({ color: 16230556, roughness: 0.78 });
  for (const [x, y, z, r] of [
    [0, 3.6, 0, 1.85],
    [1.1, 3.1, 0.5, 1.35],
    [-1, 3.2, -0.5, 1.4]
  ]) {
    const puff = new THREE2.Mesh(sharedCloudSphere, foliageMat);
    puff.position.set(x, y, z);
    puff.scale.setScalar(r);
    puff.castShadow = true;
    g.add(puff);
  }
  return g;
}
function buildWorld(scene, models) {
  const group = new THREE2.Group();
  scene.add(group);
  group.add(createSunsetSkyDome());
  const texLoader = new THREE2.TextureLoader();
  const grassTex = texLoader.load("assets/textures/felt_grass.png");
  grassTex.colorSpace = THREE2.SRGBColorSpace;
  grassTex.wrapS = THREE2.RepeatWrapping;
  grassTex.wrapT = THREE2.RepeatWrapping;
  grassTex.repeat.set(4, 4);
  const cliffTex = texLoader.load("assets/textures/clay_cliff.png");
  cliffTex.colorSpace = THREE2.SRGBColorSpace;
  cliffTex.wrapS = THREE2.RepeatWrapping;
  cliffTex.wrapT = THREE2.RepeatWrapping;
  cliffTex.repeat.set(5, 3);
  const grassMat = new THREE2.MeshStandardMaterial({ map: grassTex, roughness: 0.88, metalness: 0 });
  const orchardGrassMat = new THREE2.MeshStandardMaterial({ map: grassTex, color: 13628868, roughness: 0.86 });
  const harborStoneMat = new THREE2.MeshStandardMaterial({ map: cliffTex, color: 10139069, roughness: 0.78 });
  const cliffMat = new THREE2.MeshStandardMaterial({ map: cliffTex, roughness: 0.84, metalness: 0 });
  const snowCapMat = new THREE2.MeshStandardMaterial({ color: 15135996, roughness: 0.78, metalness: 0.04 });
  const frostCliffMat = new THREE2.MeshStandardMaterial({ map: cliffTex, color: 7312568, roughness: 0.8 });
  const thunderStoneMat = new THREE2.MeshStandardMaterial({ map: cliffTex, color: 7770022, roughness: 0.74 });
  const gardenGoldMat = new THREE2.MeshStandardMaterial({ map: grassTex, color: 16767382, roughness: 0.84 });
  const colliders = [];
  const islandFloors = [];
  const windmillSails = [];
  const boats = [];
  const dockRings = /* @__PURE__ */ new Map();
  const wmMeta = ISLANDS.windmill;
  const wmIsland = createSculptedIslandMesh(wmMeta.radius, 22, grassMat, cliffMat, 3);
  wmIsland.position.set(...wmMeta.center);
  group.add(wmIsland);
  islandFloors.push({ centerX: 0, centerZ: 0, radius: 31, topY: 4.4, bottomY: -22 });
  for (const [x, y, z, ry] of [
    [-10, 6.2, -2, 0.35],
    [13, 4, -10, -0.5]
  ]) {
    const mill = models.windmill.clone(true);
    mill.position.set(x, y, z);
    mill.rotation.y = ry;
    group.add(mill);
    const sails = mill.getObjectByName("Sails");
    if (sails) windmillSails.push(sails);
    colliders.push({ center: new THREE2.Vector3(x, y + 6, z), radius: 3.6 });
  }
  for (const [x, y, z, ry] of [
    [12, 2.5, 8, -0.7],
    [-16, 4.6, 7, 0.6],
    [3, 4.6, -18, 0.1]
  ]) {
    const cot = models.cottage.clone(true);
    cot.position.set(x, y, z);
    cot.rotation.y = ry;
    group.add(cot);
  }
  group.add(createRoofShortcutArch([12, 8.8, 8], -0.7));
  const ghMeta = ISLANDS.greenhouse;
  const ghIsland = createSculptedIslandMesh(ghMeta.radius, 20, orchardGrassMat, cliffMat, 2);
  ghIsland.position.set(...ghMeta.center);
  group.add(ghIsland);
  islandFloors.push({
    centerX: ghMeta.center[0],
    centerZ: ghMeta.center[2],
    radius: 29,
    topY: ghMeta.center[1] + 4.2,
    bottomY: ghMeta.center[1] - 20
  });
  for (const [dx, dy, dz, s] of [
    [-4, 4.6, -3, 1.05],
    [12, 2.6, 6, 0.82]
  ]) {
    const gh = models.greenhouse.clone(true);
    gh.position.set(ghMeta.center[0] + dx, ghMeta.center[1] + dy, ghMeta.center[2] + dz);
    gh.scale.setScalar(s);
    group.add(gh);
    colliders.push({ center: new THREE2.Vector3(gh.position.x, gh.position.y + 4.5, gh.position.z), radius: 4.8 * s });
  }
  const ghCot = models.cottage.clone(true);
  ghCot.position.set(ghMeta.center[0] - 14, ghMeta.center[1] + 2.6, ghMeta.center[2] + 9);
  ghCot.rotation.y = 0.9;
  group.add(ghCot);
  group.add(createRoofShortcutArch([ghMeta.center[0] - 14, ghMeta.center[1] + 8.8, ghMeta.center[2] + 9], 0.9));
  const hbMeta = ISLANDS.harbor;
  const hbIsland = createSculptedIslandMesh(hbMeta.radius, 19, harborStoneMat, cliffMat, 2);
  hbIsland.position.set(...hbMeta.center);
  group.add(hbIsland);
  islandFloors.push({
    centerX: hbMeta.center[0],
    centerZ: hbMeta.center[2],
    radius: 30,
    topY: hbMeta.center[1] + 4,
    bottomY: hbMeta.center[1] - 19
  });
  const pierMat = new THREE2.MeshStandardMaterial({ color: 7292715, roughness: 0.72 });
  for (let i = 0; i < 2; i++) {
    const pier = new THREE2.Mesh(new THREE2.BoxGeometry(4.5, 0.8, 16), pierMat);
    pier.position.set(hbMeta.center[0] - 12 + i * 24, hbMeta.center[1] + 2.4, hbMeta.center[2] + 15);
    pier.receiveShadow = true;
    pier.castShadow = true;
    group.add(pier);
  }
  const boatOffsets = [
    [-22, 3.2, 22, 0.4],
    [24, 2.8, 20, -0.5],
    [4, 4.5, -24, 2.7]
  ];
  boatOffsets.forEach(([dx, dy, dz, ry], idx) => {
    const b = models.harborBoat.clone(true);
    b.position.set(hbMeta.center[0] + dx, hbMeta.center[1] + dy, hbMeta.center[2] + dz);
    b.rotation.y = ry;
    group.add(b);
    boats.push({ obj: b, baseY: b.position.y, phase: idx * 2.1 });
  });
  const lanternGlowMat = new THREE2.MeshStandardMaterial({
    color: 5431551,
    emissive: 2541301,
    emissiveIntensity: 1.8,
    roughness: 0.2
  });
  for (const [dx, dy, dz, ry] of [
    [-8, 4.6, -6, 0.3],
    [10, 4.6, -2, -0.8]
  ]) {
    const cot = models.cottage.clone(true);
    cot.position.set(hbMeta.center[0] + dx, hbMeta.center[1] + dy, hbMeta.center[2] + dz);
    cot.rotation.y = ry;
    group.add(cot);
  }
  for (let i = 0; i < 6; i++) {
    const ang = i / 6 * Math.PI * 2;
    const lx = hbMeta.center[0] + Math.cos(ang) * 20;
    const lz = hbMeta.center[2] + Math.sin(ang) * 20;
    const post = new THREE2.Mesh(new THREE2.CylinderGeometry(0.16, 0.22, 5.2, 8), pierMat);
    post.position.set(lx, hbMeta.center[1] + 5, lz);
    group.add(post);
    const orb = new THREE2.Mesh(new THREE2.SphereGeometry(0.65, 12, 10), lanternGlowMat);
    orb.position.set(lx, hbMeta.center[1] + 7.7, lz);
    group.add(orb);
  }
  const harborLight = new THREE2.PointLight(4577535, 30, 62, 1.5);
  harborLight.position.set(hbMeta.center[0], hbMeta.center[1] + 10, hbMeta.center[2]);
  group.add(harborLight);
  const imMeta = ISLANDS.icemist;
  const imIsland = createSculptedIslandMesh(imMeta.radius, 22, snowCapMat, frostCliffMat, 3);
  imIsland.position.set(...imMeta.center);
  group.add(imIsland);
  islandFloors.push({
    centerX: imMeta.center[0],
    centerZ: imMeta.center[2],
    radius: 30,
    topY: imMeta.center[1] + 4.4,
    bottomY: imMeta.center[1] - 22
  });
  const arch = models.iceArch.clone(true);
  arch.position.set(imMeta.center[0] - 2, imMeta.center[1] + 4.2, imMeta.center[2] - 2);
  arch.rotation.y = 0.7;
  group.add(arch);
  for (const [dx, dy, dz, sc, ry] of [
    [-16, 5, 8, 1.15, 0.4],
    [14, 3.6, -12, 1, -0.6],
    [-6, 4.2, -18, 0.88, 1.2]
  ]) {
    const spire = models.iceSpire.clone(true);
    spire.position.set(imMeta.center[0] + dx, imMeta.center[1] + dy, imMeta.center[2] + dz);
    spire.scale.setScalar(sc);
    spire.rotation.y = ry;
    group.add(spire);
    colliders.push({ center: new THREE2.Vector3(spire.position.x, spire.position.y + 4.5, spire.position.z), radius: 3 * sc });
  }
  const iceLight = new THREE2.PointLight(8120063, 26, 60, 1.5);
  iceLight.position.set(imMeta.center[0], imMeta.center[1] + 12, imMeta.center[2]);
  group.add(iceLight);
  const tbMeta = ISLANDS.thunderbuoy;
  const tbIsland = createSculptedIslandMesh(tbMeta.radius, 20, thunderStoneMat, cliffMat, 2);
  tbIsland.position.set(...tbMeta.center);
  group.add(tbIsland);
  islandFloors.push({
    centerX: tbMeta.center[0],
    centerZ: tbMeta.center[2],
    radius: 31,
    topY: tbMeta.center[1] + 4.2,
    bottomY: tbMeta.center[1] - 20
  });
  const lighthouse = models.harborLighthouse.clone(true);
  lighthouse.position.set(tbMeta.center[0] - 6, tbMeta.center[1] + 4.2, tbMeta.center[2] - 4);
  group.add(lighthouse);
  colliders.push({
    center: new THREE2.Vector3(tbMeta.center[0] - 6, tbMeta.center[1] + 12, tbMeta.center[2] - 4),
    radius: 3.6
  });
  const buoySpots = [
    [-25, 3.8, 18],
    [25, 4.2, 16],
    [24, 5.2, -20],
    [-22, 4.8, -22]
  ];
  buoySpots.forEach(([dx, dy, dz], idx) => {
    const buoy = models.thunderBuoy.clone(true);
    buoy.position.set(tbMeta.center[0] + dx, tbMeta.center[1] + dy, tbMeta.center[2] + dz);
    group.add(buoy);
    boats.push({ obj: buoy, baseY: buoy.position.y, phase: idx * 1.6 + 0.7 });
  });
  const tbCot = models.cottage.clone(true);
  tbCot.position.set(tbMeta.center[0] + 11, tbMeta.center[1] + 3.8, tbMeta.center[2] + 8);
  tbCot.rotation.y = -0.6;
  group.add(tbCot);
  const sbMeta = ISLANDS.sunsetbell;
  const sbIsland = createSculptedIslandMesh(sbMeta.radius, 22, gardenGoldMat, cliffMat, 3);
  sbIsland.position.set(...sbMeta.center);
  group.add(sbIsland);
  islandFloors.push({
    centerX: sbMeta.center[0],
    centerZ: sbMeta.center[2],
    radius: 32,
    topY: sbMeta.center[1] + 4.6,
    bottomY: sbMeta.center[1] - 22
  });
  const bellTower = models.bellTower.clone(true);
  bellTower.position.set(sbMeta.center[0] - 2, sbMeta.center[1] + 5.8, sbMeta.center[2] - 2);
  group.add(bellTower);
  colliders.push({
    center: new THREE2.Vector3(sbMeta.center[0] - 2, sbMeta.center[1] + 13, sbMeta.center[2] - 2),
    radius: 4
  });
  for (let i = 0; i < 6; i++) {
    const ang = i / 6 * Math.PI * 2 + 0.3;
    const lantern = models.gardenLantern.clone(true);
    lantern.position.set(sbMeta.center[0] + Math.cos(ang) * 19, sbMeta.center[1] + 3.4, sbMeta.center[2] + Math.sin(ang) * 19);
    group.add(lantern);
  }
  for (const [dx, dy, dz] of [
    [15, 3.4, -10],
    [-17, 3.6, 10],
    [11, 3.6, 15],
    [-15, 4, -14]
  ]) {
    const tree = createBlossomTree();
    tree.position.set(sbMeta.center[0] + dx, sbMeta.center[1] + dy, sbMeta.center[2] + dz);
    group.add(tree);
  }
  const bellLight = new THREE2.PointLight(16764784, 32, 65, 1.5);
  bellLight.position.set(sbMeta.center[0], sbMeta.center[1] + 15, sbMeta.center[2]);
  group.add(bellLight);
  Object.keys(ISLANDS).forEach((id) => {
    const m = ISLANDS[id];
    const pDock = createDockPad(16037696);
    pDock.position.set(m.pickupPos[0], m.pickupPos[1] - 2, m.pickupPos[2]);
    group.add(pDock);
    const pr = pDock.getObjectByName("LandingRing");
    if (pr) dockRings.set(`${id}_pickup`, pr);
    const dDock = createDockPad(2938056);
    dDock.position.set(m.dockPos[0], m.dockPos[1] - 2, m.dockPos[2]);
    group.add(dDock);
    const dr = dDock.getObjectByName("LandingRing");
    if (dr) dockRings.set(`${id}_delivery`, dr);
  });
  const pickupMarker = createBeaconMarker(16763207, models.parcelCrate);
  const deliveryMarker = createBeaconMarker(3598036);
  pickupMarker.visible = false;
  deliveryMarker.visible = false;
  group.add(pickupMarker);
  group.add(deliveryMarker);
  const windZones = [];
  const streamlines = [];
  const corridorDefs = [
    // V1 corridors
    { start: [-18, 12, -16], end: [-74, 24, -62], strength: 13.5, isShortcut: false },
    { start: [-62, 20, -82], end: [66, 6, -84], strength: 16.5, isShortcut: true },
    { start: [20, 9, -18], end: [70, 3, -64], strength: 14.5, isShortcut: true },
    { start: [68, 4, -52], end: [16, 13, 4], strength: 13, isShortcut: false },
    // V2 Ice-Mist Gorge <-> Greenhouse corridor
    { start: [-144, 30, -24], end: [-106, 25, -62], strength: 15, isShortcut: true },
    // V2 Thunder Buoy Harbor <-> Blue Lantern Harbor corridor
    { start: [148, 8, -28], end: [110, 3, -68], strength: 15.5, isShortcut: true },
    // V2 Sunset Bell Gardens -> Greenhouse high glide shortcut
    { start: [-22, 36, -152], end: [-72, 26, -98], strength: 16, isShortcut: true }
  ];
  corridorDefs.forEach((def, idx) => {
    const start = new THREE2.Vector3(...def.start);
    const end = new THREE2.Vector3(...def.end);
    const dir = end.clone().sub(start).normalize();
    windZones.push({ start, end, dir, radius: 13.5, strength: def.strength, isShortcut: def.isShortcut });
    for (let r = 0; r < 3; r++) {
      const mid = start.clone().lerp(end, 0.5);
      mid.y += (r - 1) * 2.6 + (def.isShortcut ? 3 : 1.4);
      mid.x += (r - 1) * 2.8;
      const curve = new THREE2.CatmullRomCurve3([
        start.clone().add(new THREE2.Vector3(0, (r - 1) * 1.5, 0)),
        mid,
        end.clone().add(new THREE2.Vector3(0, (r - 1) * 1.5, 0))
      ]);
      const tubeGeo = new THREE2.TubeGeometry(curve, 22, def.isShortcut ? 0.28 : 0.2, 6, false);
      const mat = new THREE2.MeshBasicMaterial({
        color: def.isShortcut ? 16769658 : 11466480,
        transparent: true,
        opacity: 0.42
      });
      const mesh = new THREE2.Mesh(tubeGeo, mat);
      group.add(mesh);
      streamlines.push({ mesh, mat, phase: idx * 1.7 + r * 0.9 });
    }
  });
  const rainClouds = [];
  const rainPositions = [
    [46, 6, -42],
    [-4, 16, -84],
    [-46, 20, -40]
  ];
  rainPositions.forEach((rp, idx) => {
    const rc = createRainCloudGroup();
    rc.position.set(...rp);
    group.add(rc);
    rainClouds.push({ center: new THREE2.Vector3(...rp), radius: 13.5, mesh: rc, phase: idx * 1.9 });
  });
  const frostGusts = [];
  const frostDefs = [
    { center: [-136, 31, -38], axis: [0.6, 0, 0.8], amp: 16, push: [0.8, 0.1, -0.6], speed: 0.75 },
    { center: [-168, 34, -10], axis: [0.8, 0, -0.6], amp: 14, push: [-0.6, 0.15, -0.8], speed: 0.9 },
    { center: [-120, 28, -54], axis: [0.5, 0, -0.85], amp: 15, push: [0.7, 0.1, 0.7], speed: 0.65 }
  ];
  frostDefs.forEach((fd, idx) => {
    const fgMesh = createFrostGustGroup();
    fgMesh.position.set(...fd.center);
    group.add(fgMesh);
    frostGusts.push({
      baseCenter: new THREE2.Vector3(...fd.center),
      center: new THREE2.Vector3(...fd.center),
      sweepAxis: new THREE2.Vector3(...fd.axis).normalize(),
      sweepAmp: fd.amp,
      sweepSpeed: fd.speed,
      phase: idx * 2.1,
      pushDir: new THREE2.Vector3(...fd.push).normalize(),
      radius: 11.5,
      strength: 14.5,
      mesh: fgMesh
    });
  });
  const stormClouds = [];
  const stormDefs = [
    { center: [134, 11, -36], axis: [0.7, 0, 0.7], amp: 18, speed: 0.55 },
    { center: [176, 14, 14], axis: [0.9, 0, -0.4], amp: 16, speed: 0.65 },
    { center: [136, 8, -72], axis: [0.4, 0, 0.9], amp: 17, speed: 0.5 }
  ];
  stormDefs.forEach((sd, idx) => {
    const { group: scMesh, flashMesh } = createStormCloudGroup();
    scMesh.position.set(...sd.center);
    group.add(scMesh);
    stormClouds.push({
      baseCenter: new THREE2.Vector3(...sd.center),
      center: new THREE2.Vector3(...sd.center),
      sweepAxis: new THREE2.Vector3(...sd.axis).normalize(),
      sweepAmp: sd.amp,
      sweepSpeed: sd.speed,
      phase: idx * 2.3,
      radius: 13.5,
      mesh: scMesh,
      flashMesh
    });
  });
  const updraftRings = [];
  const ringDefs = [
    { center: [4, 16, -68], dir: [0, 0.65, -0.76], period: 5.5, phase: 0 },
    { center: [8, 26, -110], dir: [0, 0.6, -0.8], period: 5.5, phase: 1.4 },
    { center: [-18, 36, -138], dir: [-0.55, 0.5, -0.66], period: 5.5, phase: 2.6 },
    { center: [-44, 34, -122], dir: [-0.7, 0.35, 0.62], period: 5.5, phase: 0.8 }
  ];
  ringDefs.forEach((rd) => {
    const { group: rMesh, ringMat } = createUpdraftRingGroup();
    rMesh.position.set(...rd.center);
    group.add(rMesh);
    updraftRings.push({
      center: new THREE2.Vector3(...rd.center),
      dir: new THREE2.Vector3(...rd.dir).normalize(),
      radius: 8.5,
      period: rd.period,
      phase: rd.phase,
      active: true,
      mesh: rMesh,
      ringMat
    });
  });
  const pickups = [];
  const pickupSpecs = [
    // Classic & near-spawn accessible pickups
    { id: "pk_wind_1", kind: "wind_token", pos: [-26, 15, -24] },
    { id: "pk_repair_1", kind: "repair_patch", pos: [28, 12, -26] },
    { id: "pk_frost_1", kind: "frost_charm", pos: [-56, 22, -52] },
    // Ice-Mist Gorge pickups
    { id: "pk_frost_ice", kind: "frost_charm", pos: [-142, 33, -12] },
    { id: "pk_wind_ice", kind: "wind_token", pos: [-118, 28, -42] },
    { id: "pk_repair_ice", kind: "repair_patch", pos: [-176, 35, 6] },
    // Thunder Buoy Harbor pickups
    { id: "pk_wind_buoy", kind: "wind_token", pos: [140, 12, -14] },
    { id: "pk_repair_buoy", kind: "repair_patch", pos: [122, 7, -48] },
    // Sunset Bell Gardens pickups
    { id: "pk_wind_bell", kind: "wind_token", pos: [14, 38, -134] },
    { id: "pk_repair_bell", kind: "repair_patch", pos: [-26, 38, -156] }
  ];
  pickupSpecs.forEach((ps, idx) => {
    const mesh = createPickupMesh(ps.kind);
    mesh.position.set(...ps.pos);
    group.add(mesh);
    pickups.push({
      id: ps.id,
      kind: ps.kind,
      pos: new THREE2.Vector3(...ps.pos),
      baseY: ps.pos[1],
      phase: idx * 1.3,
      collected: false,
      mesh
    });
  });
  const hazards = [];
  const hazardSpecs = [
    // Gust Kites
    { id: "hz_kite_1", kind: "gust_kite", center: [-46, 19, -32], rx: 14, rz: 10, ry: 2.5, speed: 0.72 },
    { id: "hz_kite_2", kind: "gust_kite", center: [-132, 32, -26], rx: 15, rz: 12, ry: 3, speed: 0.68 },
    { id: "hz_kite_3", kind: "gust_kite", center: [8, 30, -124], rx: 16, rz: 11, ry: 2.8, speed: 0.7 },
    // Rogue Postal Drones
    { id: "hz_drone_1", kind: "postal_drone", center: [52, 8, -50], rx: 16, rz: 12, ry: 2, speed: 0.85 },
    { id: "hz_drone_2", kind: "postal_drone", center: [138, 12, -32], rx: 18, rz: 14, ry: 2.4, speed: 0.9 },
    { id: "hz_drone_3", kind: "postal_drone", center: [-36, 32, -130], rx: 15, rz: 15, ry: 2.2, speed: 0.82 }
  ];
  hazardSpecs.forEach((hs, idx) => {
    const mesh = (hs.kind === "gust_kite" ? models.gustKite : models.postalDrone).clone(true);
    mesh.position.set(...hs.center);
    group.add(mesh);
    const rotors = [];
    if (hs.kind === "postal_drone") {
      const rl = mesh.getObjectByName("RotorL");
      const rr = mesh.getObjectByName("RotorR");
      if (rl) rotors.push(rl);
      if (rr) rotors.push(rr);
    }
    hazards.push({
      id: hs.id,
      kind: hs.kind,
      baseCenter: new THREE2.Vector3(...hs.center),
      pos: new THREE2.Vector3(...hs.center),
      orbitRx: hs.rx,
      orbitRz: hs.rz,
      orbitRy: hs.ry,
      speed: hs.speed,
      phase: idx * 1.8,
      radius: hs.kind === "gust_kite" ? 3.8 : 3.4,
      mesh,
      rotors
    });
  });
  const gulls = [];
  const gullCenters = [
    [0, 18, 2, 24],
    [-92, 32, -78, 22],
    [92, 10, -84, 24],
    [-168, 40, -12, 22],
    [168, 20, -14, 25],
    [0, 48, -168, 24]
  ];
  gullCenters.forEach(([cx, cy, cz, rad], idx) => {
    for (let k = 0; k < 2; k++) {
      const gMesh = models.cloudGull.clone(true);
      group.add(gMesh);
      gulls.push({
        baseCenter: new THREE2.Vector3(cx, cy + k * 2.8, cz),
        orbitRadius: rad + k * 5,
        heightAmp: 1.6,
        speed: 0.42 + idx % 3 * 0.08,
        phase: idx * 1.4 + k * Math.PI,
        mesh: gMesh,
        wingL: gMesh.getObjectByName("WingL") ?? null,
        wingR: gMesh.getObjectByName("WingR") ?? null
      });
    }
  });
  const clouds = [];
  const cloudSpots = [
    [-55, -24, 30, 2.2, 16771010],
    [58, -22, 24, 2.4, 16768954],
    [0, -28, -48, 2.8, 16439218],
    [-130, -14, -40, 2.6, 16771270],
    [135, -22, -45, 2.5, 16770238],
    [0, -26, -145, 3.2, 16767406],
    [-55, 42, -130, 1.9, 16774110],
    [68, 38, -135, 2.1, 16774110],
    [-125, 34, -125, 2, 16773332],
    [125, 28, -128, 2, 16773332],
    // V2 outer sky deck clouds for Ice-Mist, Thunder Buoy & Sunset Bell
    [-215, 10, -25, 2.9, 15267583],
    [220, -14, -20, 2.8, 14476525],
    [0, 12, -230, 3.4, 16769717],
    [-95, 52, -195, 2.3, 16774110],
    [95, 50, -195, 2.3, 16774110]
  ];
  cloudSpots.forEach(([x, y, z, sc, tint], i) => {
    const c = createCloudCluster(sc, tint);
    c.position.set(x, y, z);
    group.add(c);
    clouds.push({ obj: c, basePos: new THREE2.Vector3(x, y, z), speed: 0.4 + i % 3 * 0.25, phase: i * 1.1 });
  });
  return {
    group,
    colliders,
    islandFloors,
    windZones,
    rainClouds,
    frostGusts,
    stormClouds,
    updraftRings,
    pickups,
    hazards,
    gulls,
    windmillSails,
    boats,
    streamlines,
    clouds,
    pickupMarker,
    deliveryMarker,
    dockRings
  };
}
function resetWorldPickups(world) {
  for (const pk of world.pickups) {
    pk.collected = false;
    pk.mesh.visible = true;
  }
}
function updateWorldVisuals(world, elapsed, dt) {
  for (const sails of world.windmillSails) {
    sails.rotation.z += dt * 1.15;
  }
  for (const b of world.boats) {
    b.obj.position.y = b.baseY + Math.sin(elapsed * 1.6 + b.phase) * 0.45;
    b.obj.rotation.z = Math.sin(elapsed * 1.1 + b.phase) * 0.05;
  }
  for (const s of world.streamlines) {
    s.mat.opacity = 0.25 + 0.25 * (0.5 + 0.5 * Math.sin(elapsed * 3.2 + s.phase));
  }
  for (const c of world.clouds) {
    c.obj.position.x = c.basePos.x + Math.sin(elapsed * 0.12 * c.speed + c.phase) * 4.5;
    c.obj.position.y = c.basePos.y + Math.cos(elapsed * 0.22 + c.phase) * 0.9;
  }
  for (const rc of world.rainClouds) {
    rc.mesh.position.y = rc.center.y + Math.sin(elapsed * 1.2 + rc.phase) * 0.55;
  }
  for (const fg of world.frostGusts) {
    const off = Math.sin(elapsed * fg.sweepSpeed + fg.phase) * fg.sweepAmp;
    fg.center.copy(fg.baseCenter).addScaledVector(fg.sweepAxis, off);
    fg.mesh.position.copy(fg.center);
    fg.mesh.rotation.y += dt * 1.9;
  }
  for (const sc of world.stormClouds) {
    const off = Math.sin(elapsed * sc.sweepSpeed + sc.phase) * sc.sweepAmp;
    sc.center.copy(sc.baseCenter).addScaledVector(sc.sweepAxis, off);
    sc.mesh.position.copy(sc.center);
    sc.mesh.position.y += Math.sin(elapsed * 1.3 + sc.phase) * 0.5;
    const pulse = Math.sin(elapsed * 4.2 + sc.phase * 3);
    const flashMat = sc.flashMesh.material;
    flashMat.opacity = pulse > 0.86 ? 0.78 : 0;
  }
  for (const ur of world.updraftRings) {
    const cycle = (elapsed + ur.phase) % ur.period / ur.period;
    ur.active = cycle < 0.68;
    ur.mesh.rotation.y += dt * (ur.active ? 1.8 : 0.4);
    ur.ringMat.emissiveIntensity = ur.active ? 0.95 + Math.sin(elapsed * 6) * 0.2 : 0.12;
    ur.ringMat.opacity = ur.active ? 1 : 0.45;
    ur.ringMat.transparent = !ur.active;
    const s = ur.active ? 1 + Math.sin(elapsed * 5 + ur.phase) * 0.06 : 0.88;
    ur.mesh.scale.setScalar(s);
  }
  for (const pk of world.pickups) {
    if (pk.collected) continue;
    pk.mesh.rotation.y += dt * 2.1;
    pk.mesh.position.y = pk.baseY + Math.sin(elapsed * 2.8 + pk.phase) * 0.55;
    pk.pos.y = pk.mesh.position.y;
  }
  for (const hz of world.hazards) {
    const a = elapsed * hz.speed + hz.phase;
    const x = hz.baseCenter.x + Math.sin(a) * hz.orbitRx;
    const z = hz.kind === "gust_kite" ? hz.baseCenter.z + Math.sin(a * 2) * hz.orbitRz * 0.65 : hz.baseCenter.z + Math.cos(a) * hz.orbitRz;
    const y = hz.baseCenter.y + Math.sin(a * 1.5) * hz.orbitRy;
    const dx = x - hz.pos.x;
    const dz = z - hz.pos.z;
    hz.pos.set(x, y, z);
    hz.mesh.position.copy(hz.pos);
    if (Math.hypot(dx, dz) > 1e-3) {
      hz.mesh.rotation.y = Math.atan2(dx, dz);
    }
    if (hz.kind === "gust_kite") {
      hz.mesh.rotation.z = Math.sin(elapsed * 3.5 + hz.phase) * 0.24;
    } else {
      for (const r of hz.rotors) {
        r.rotation.y += dt * 22;
      }
    }
  }
  for (const g of world.gulls) {
    const a = elapsed * g.speed + g.phase;
    const x = g.baseCenter.x + Math.cos(a) * g.orbitRadius;
    const z = g.baseCenter.z + Math.sin(a) * g.orbitRadius;
    const y = g.baseCenter.y + Math.sin(a * 2.2) * g.heightAmp;
    g.mesh.position.set(x, y, z);
    g.mesh.rotation.y = -a;
    const flap = Math.sin(elapsed * 7.5 + g.phase) * 0.42;
    if (g.wingL) g.wingL.rotation.z = flap;
    if (g.wingR) g.wingR.rotation.z = -flap;
  }
  if (world.pickupMarker.visible) {
    const crate = world.pickupMarker.getObjectByName("FloatingCrate");
    if (crate) {
      crate.rotation.y += dt * 1.8;
      crate.position.y = 1.8 + Math.sin(elapsed * 3) * 0.45;
    }
    const halo = world.pickupMarker.getObjectByName("BeaconHalo");
    if (halo) {
      const sc = 1 + Math.sin(elapsed * 4) * 0.08;
      halo.scale.set(sc, sc, 1);
    }
  }
  if (world.deliveryMarker.visible) {
    const halo = world.deliveryMarker.getObjectByName("BeaconHalo");
    if (halo) {
      const sc = 1 + Math.sin(elapsed * 4.2) * 0.1;
      halo.scale.set(sc, sc, 1);
    }
  }
}

// src/main.ts
var CloudPostGame = class {
  canvas = document.getElementById("game-canvas");
  renderer;
  scene = new THREE3.Scene();
  camera;
  sunLight;
  timer = new THREE3.Timer();
  audio = new AudioSystem(false);
  hud;
  world = null;
  flight = null;
  save = { ...DEFAULT_SAVE, unlockedRoutes: [...DEFAULT_SAVE.unlockedRoutes] };
  lang = loadStoredLocale();
  screen = "title";
  mode = "free";
  routeGroup = "classic";
  isPracticeRun = false;
  paused = false;
  elapsed = 0;
  contractPool = [];
  selectedContractIds = /* @__PURE__ */ new Set();
  selectedLoadout = "cushion";
  activeContracts = [];
  currentContractIndex = 0;
  score = 0;
  totalBonus = 0;
  earnedStars = 0;
  runElapsedSec = 0;
  runPickupsCollected = 0;
  activeBuffs = { windBoostSec: 0, frostCharmSec: 0 };
  windToastCooldown = 0;
  rainToastCooldown = 0;
  frostToastCooldown = 0;
  stormToastCooldown = 0;
  chillWarnCooldown = 0;
  dockHumPlayed = false;
  // Input state
  keys = /* @__PURE__ */ new Set();
  recoverQueued = false;
  constructor() {
    const isMobileLike = Math.min(window.innerWidth, window.innerHeight) <= 520;
    this.renderer = new THREE3.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: "high-performance"
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileLike ? 1.6 : 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.outputColorSpace = THREE3.SRGBColorSpace;
    this.renderer.toneMapping = THREE3.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE3.PCFShadowMap;
    this.camera = new THREE3.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.5, 760);
    this.scene.fog = new THREE3.FogExp2(7653056, 21e-4);
    const hemi = new THREE3.HemisphereLight(16770236, 3116696, 1.9);
    this.scene.add(hemi);
    this.sunLight = new THREE3.DirectionalLight(16765578, 2.8);
    this.sunLight.position.set(55, 48, 35);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 5;
    this.sunLight.shadow.camera.far = 185;
    const d = 44;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -8e-4;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);
    const rimFill = new THREE3.DirectionalLight(8968424, 0.65);
    rimFill.position.set(-60, 26, -50);
    this.scene.add(rimFill);
    this.hud = new HudSystem(
      {
        onSelectMode: (m) => {
          this.audio.unlock();
          this.audio.playSfx("click");
          this.mode = m;
          if (m === "practice" && this.routeGroup === "classic") {
            this.routeGroup = "icemist";
          }
          this.hud.updateTitleSave(this.save, this.mode);
        },
        onStartFromTitle: () => {
          this.audio.unlock();
          this.audio.playSfx("click");
          this.openContractBoard();
        },
        onBackToTitle: () => {
          this.audio.unlock();
          this.audio.playSfx("click");
          this.paused = false;
          this.setScreen("title");
        },
        onSelectRoute: (route) => {
          this.audio.unlock();
          this.audio.playSfx("click");
          this.routeGroup = route;
          this.refreshContractPoolForRoute();
        },
        onToggleContract: (id) => {
          this.audio.unlock();
          this.audio.playSfx("click");
          if (this.selectedContractIds.has(id)) {
            if (this.selectedContractIds.size > 2) {
              this.selectedContractIds.delete(id);
            }
          } else if (this.selectedContractIds.size < 3) {
            this.selectedContractIds.add(id);
          }
          this.renderCurrentContractBoard();
        },
        onSelectLoadout: (lo) => {
          this.audio.unlock();
          this.audio.playSfx("click");
          this.selectedLoadout = lo;
          this.renderCurrentContractBoard();
        },
        onLaunchFlight: () => {
          this.audio.unlock();
          this.audio.playSfx("pickup", 0.55);
          this.startFlightRun();
        },
        onReplay: () => {
          this.audio.unlock();
          this.audio.playSfx("click");
          this.openContractBoard();
        },
        onToggleMute: () => {
          this.audio.unlock();
          const muted = this.audio.toggleMute();
          this.save.muted = muted;
          this.hud.updateMuteIcon(muted);
          void persistSaveData(this.save);
        },
        onToggleLang: () => {
          this.audio.unlock();
          this.audio.playSfx("click");
          this.setLang(this.lang === "zh-TW" ? "en" : "zh-TW");
        },
        onRecover: () => {
          this.audio.unlock();
          this.recoverQueued = true;
        },
        onPauseToggle: (open) => {
          if (this.screen === "playing") {
            this.paused = open || this.hud.isHelpOpen();
            this.syncHandleState();
          }
        },
        onHelpToggle: (open) => {
          if (this.screen === "playing") {
            this.paused = open || this.hud.isPauseOpen();
            this.syncHandleState();
          }
        }
      },
      this.lang
    );
    this.bindEvents();
    this.registerGameHandle();
    void this.boot();
  }
  setLang(next) {
    this.lang = next;
    saveStoredLocale(next);
    this.save.lang = next;
    void persistSaveData(this.save);
    this.hud.setLocale(next);
    this.hud.updateTitleSave(this.save, this.mode);
    if (this.screen === "contracts") {
      this.renderCurrentContractBoard();
    }
    if (this.screen === "playing") {
      setTouchFlightControls(true, next);
      this.pushHudSnapshot(0);
    }
    this.syncHandleState();
  }
  async boot() {
    void loadSaveData().then((loaded) => {
      this.save = loaded;
      this.audio.setMuted(loaded.muted);
      this.hud.updateMuteIcon(loaded.muted);
      if (loaded.lang && loaded.lang !== this.lang) {
        this.lang = loaded.lang;
        saveStoredLocale(loaded.lang);
        this.hud.setLocale(loaded.lang);
      }
      this.hud.updateTitleSave(this.save, this.mode);
    });
    registerAutoSave(() => this.save);
    const models = await loadAllModels();
    this.world = buildWorld(this.scene, models);
    this.flight = new FlightController(models.airship);
    this.scene.add(this.flight.root);
    this.setScreen("title");
    this.timer.reset();
    requestAnimationFrame(this.loop);
  }
  bindEvents() {
    window.addEventListener("resize", () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
    this.canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.addEventListener("keydown", (e) => {
      this.audio.unlock();
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) {
        e.preventDefault();
      }
      if (e.code === "Escape" || e.code === "KeyP" && this.screen === "playing") {
        if (this.hud.isHelpOpen()) {
          this.hud.setHelpOpen(false);
          return;
        }
        if (this.screen === "playing") {
          this.hud.setPauseOpen(!this.hud.isPauseOpen());
          return;
        }
      }
      this.keys.add(e.code);
      if (e.code === "KeyR" && this.screen === "playing" && !this.paused) {
        this.recoverQueued = true;
      }
      if ((e.code === "Enter" || e.code === "Space") && this.screen === "contracts") {
        this.startFlightRun();
      }
    });
    window.addEventListener("keyup", (e) => {
      this.keys.delete(e.code);
    });
  }
  setScreen(next) {
    this.screen = next;
    this.hud.setScreen(next);
    setTouchFlightControls(next === "playing", this.lang);
    if (next === "title") {
      this.hud.updateTitleSave(this.save, this.mode);
      if (this.world) {
        this.world.pickupMarker.visible = false;
        this.world.deliveryMarker.visible = false;
      }
    }
    this.syncHandleState();
  }
  openContractBoard() {
    if (this.mode === "practice" && this.routeGroup === "classic") {
      this.routeGroup = "icemist";
    }
    this.refreshContractPoolForRoute();
    this.setScreen("contracts");
  }
  refreshContractPoolForRoute() {
    this.contractPool = generateContractsForRoute(this.mode, this.routeGroup, this.save.unlockedRoutes);
    this.selectedContractIds = new Set(this.contractPool.slice(0, 2).map((c) => c.id));
    this.renderCurrentContractBoard();
  }
  renderCurrentContractBoard() {
    this.hud.renderContractBoard(
      this.mode,
      this.routeGroup,
      this.save.unlockedRoutes,
      this.contractPool,
      this.selectedContractIds,
      this.selectedLoadout
    );
  }
  startFlightRun() {
    const chosen = this.contractPool.filter((c) => this.selectedContractIds.has(c.id));
    const list = chosen.length >= 2 ? chosen : this.contractPool.slice(0, 2);
    const canopyBonus = this.selectedLoadout === "canopy" ? 1.25 : 1;
    const unlockedSet = new Set(this.save.unlockedRoutes);
    this.isPracticeRun = this.mode === "practice" || this.routeGroup !== "classic" && !unlockedSet.has(this.routeGroup);
    this.activeContracts = list.map((def) => ({
      def,
      pickedUp: false,
      delivered: false,
      condition: 100,
      warmRemaining: def.warmDurationSec > 0 ? def.warmDurationSec * canopyBonus : 0,
      chilledRemaining: def.chilledDurationSec > 0 ? def.chilledDurationSec : 0,
      landingBonus: 0,
      shortcutBonus: 0,
      usedShortcut: false,
      pickupElapsedSec: 0
    }));
    this.currentContractIndex = 0;
    this.score = 0;
    this.totalBonus = 0;
    this.earnedStars = 0;
    this.runElapsedSec = 0;
    this.runPickupsCollected = 0;
    this.activeBuffs = { windBoostSec: 0, frostCharmSec: 0 };
    this.dockHumPlayed = false;
    this.paused = false;
    if (this.world) {
      resetWorldPickups(this.world);
    }
    if (this.flight) {
      const sp = getSpawnForRoute(this.routeGroup);
      this.flight.resetToSpawn(sp.pos, sp.yaw);
    }
    this.updateActiveMarkers();
    this.setScreen("playing");
    this.hud.showToast(getStrings(this.lang).toasts.startPickup, 2.4, "parcel");
    this.pushHudSnapshot(0);
  }
  getCurrentContract() {
    return this.activeContracts[this.currentContractIndex] ?? null;
  }
  getCurrentTarget() {
    const s = getStrings(this.lang);
    const cur = this.getCurrentContract();
    if (!cur) {
      return { pos: new THREE3.Vector3(0, 10, 0), label: s.hudDone, kind: "none" };
    }
    if (!cur.pickedUp) {
      const isl2 = ISLANDS[cur.def.pickupIsland];
      return {
        pos: new THREE3.Vector3(...isl2.pickupPos),
        label: s.hudPickupTarget(s.islands[isl2.id]),
        kind: "pickup"
      };
    }
    const isl = ISLANDS[cur.def.deliveryIsland];
    return {
      pos: new THREE3.Vector3(...isl.dockPos),
      label: s.hudDeliveryTarget(s.islands[isl.id]),
      kind: "delivery"
    };
  }
  updateActiveMarkers() {
    if (!this.world) return;
    const cur = this.getCurrentContract();
    if (!cur || this.screen !== "playing") {
      this.world.pickupMarker.visible = false;
      this.world.deliveryMarker.visible = false;
      return;
    }
    if (!cur.pickedUp) {
      const p = ISLANDS[cur.def.pickupIsland].pickupPos;
      this.world.pickupMarker.position.set(p[0], p[1] - 2, p[2]);
      this.world.pickupMarker.visible = true;
      this.world.deliveryMarker.visible = false;
    } else {
      const d = ISLANDS[cur.def.deliveryIsland].dockPos;
      this.world.deliveryMarker.position.set(d[0], d[1] - 2, d[2]);
      this.world.pickupMarker.visible = false;
      this.world.deliveryMarker.visible = true;
    }
  }
  pollInput() {
    let forward = 0;
    let turn = 0;
    let ascend = 0;
    let boost = false;
    if (this.keys.has("KeyW") || this.keys.has("ArrowUp")) forward += 1;
    if (this.keys.has("KeyS") || this.keys.has("ArrowDown")) forward -= 1;
    if (this.keys.has("KeyA") || this.keys.has("ArrowLeft")) turn -= 1;
    if (this.keys.has("KeyD") || this.keys.has("ArrowRight")) turn += 1;
    if (this.keys.has("Space") || this.keys.has("KeyE")) ascend += 1;
    if (this.keys.has("KeyC") || this.keys.has("KeyQ") || this.keys.has("ControlLeft") || this.keys.has("ControlRight")) ascend -= 1;
    if (this.keys.has("ShiftLeft") || this.keys.has("ShiftRight")) boost = true;
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const pad of pads) {
      if (!pad) continue;
      if (Math.abs(pad.axes[0] ?? 0) > 0.18) turn = pad.axes[0];
      if (Math.abs(pad.axes[1] ?? 0) > 0.18) forward = -pad.axes[1];
      if (pad.buttons[0]?.pressed) ascend = 1;
      if (pad.buttons[1]?.pressed) ascend = -1;
      if (pad.buttons[5]?.pressed || pad.buttons[7]?.pressed || pad.buttons[2]?.pressed) boost = true;
      if (pad.buttons[3]?.pressed) this.recoverQueued = true;
      break;
    }
    const recoverPressed = this.recoverQueued;
    this.recoverQueued = false;
    return {
      forward: Math.max(-1, Math.min(1, forward)),
      turn: Math.max(-1, Math.min(1, turn)),
      ascend: Math.max(-1, Math.min(1, ascend)),
      boost,
      recoverPressed
    };
  }
  stepSimulation(dt) {
    this.elapsed += dt;
    if (this.world) {
      updateWorldVisuals(this.world, this.elapsed, dt);
    }
    if (!this.flight || !this.world) return;
    if (this.screen !== "playing") {
      this.flight.updateIdleShowcase(dt, this.elapsed);
      this.flight.updateCamera(this.camera, dt, true, this.elapsed);
      this.audio.updateAmbience(false, 0, false, false, false);
      this.updateShadowCenter();
      return;
    }
    const s = getStrings(this.lang);
    this.runElapsedSec += dt;
    this.windToastCooldown = Math.max(0, this.windToastCooldown - dt);
    this.rainToastCooldown = Math.max(0, this.rainToastCooldown - dt);
    this.frostToastCooldown = Math.max(0, this.frostToastCooldown - dt);
    this.stormToastCooldown = Math.max(0, this.stormToastCooldown - dt);
    this.chillWarnCooldown = Math.max(0, this.chillWarnCooldown - dt);
    this.activeBuffs.windBoostSec = Math.max(0, this.activeBuffs.windBoostSec - dt);
    this.activeBuffs.frostCharmSec = Math.max(0, this.activeBuffs.frostCharmSec - dt);
    const cur = this.getCurrentContract();
    const target = this.getCurrentTarget();
    const input = this.pollInput();
    const carryingRule = cur?.pickedUp ? cur.def.rule : null;
    const res = this.flight.step(
      dt,
      input,
      this.selectedLoadout,
      {
        colliders: this.world.colliders,
        islandFloors: this.world.islandFloors,
        windZones: this.world.windZones,
        rainClouds: this.world.rainClouds,
        frostGusts: this.world.frostGusts,
        stormClouds: this.world.stormClouds,
        updraftRings: this.world.updraftRings,
        hazards: this.world.hazards
      },
      target.kind !== "none" ? target.pos : null,
      carryingRule,
      this.activeBuffs.windBoostSec > 0,
      this.activeBuffs.frostCharmSec > 0
    );
    if (res.boostStarted) this.audio.playSfx("boost", 0.65);
    if (res.recovered) {
      this.audio.playSfx("dock", 0.55);
      this.hud.showToast(s.toasts.recovered, 1.6, "recover");
    }
    if (res.hitUpdraftRing) {
      this.audio.playSfx("boost", 0.72);
      this.hud.showToast(s.toasts.updraftBoost, 1.8, "wind");
    } else if (res.inShortcutWind && this.windToastCooldown <= 0) {
      this.hud.showToast(s.toasts.shortcutWind, 1.5, "wind");
      this.windToastCooldown = 5.5;
    }
    if (res.frostBlockedByCharm && this.frostToastCooldown <= 0) {
      this.hud.showToast(s.toasts.frostShielded, 1.8, "snowflake");
      this.frostToastCooldown = 4.5;
    } else if (res.inFrostGust && this.frostToastCooldown <= 0) {
      this.hud.showToast(s.toasts.frostGustHit, 1.8, "snowflake");
      this.frostToastCooldown = 4;
    }
    if (res.inStormCloud && this.stormToastCooldown <= 0) {
      this.hud.showToast(s.toasts.stormPush, 1.8, "bolt");
      this.stormToastCooldown = 4.5;
    }
    if (res.autoStabilizing && !this.dockHumPlayed) {
      this.audio.playSfx("dock", 0.45);
      this.dockHumPlayed = true;
    } else if (!res.autoStabilizing) {
      this.dockHumPlayed = false;
    }
    for (const pk of this.world.pickups) {
      if (pk.collected) continue;
      if (this.flight.pos.distanceTo(pk.pos) < 5.6) {
        pk.collected = true;
        pk.mesh.visible = false;
        this.runPickupsCollected += 1;
        this.save.pickupsCollected += 1;
        this.audio.playSfx("pickup", 0.75);
        if (pk.kind === "wind_token") {
          this.flight.boostEnergy = 100;
          this.activeBuffs.windBoostSec = Math.max(this.activeBuffs.windBoostSec, 8.5);
          this.score += 50;
          this.hud.showToast(s.toasts.windTokenGot, 2, "wind");
        } else if (pk.kind === "repair_patch") {
          if (cur) cur.condition = Math.min(100, cur.condition + 30);
          this.score += 40;
          this.hud.showToast(s.toasts.repairPatchGot, 2, "repair");
        } else {
          this.activeBuffs.frostCharmSec = Math.max(this.activeBuffs.frostCharmSec, 14);
          if (cur && cur.def.rule === "chilled_fruit") {
            cur.chilledRemaining = Math.min(cur.def.chilledDurationSec, cur.chilledRemaining + 12);
          }
          this.score += 45;
          this.hud.showToast(s.toasts.frostCharmGot, 2, "snowflake");
        }
      }
    }
    if (cur) {
      if (cur.pickedUp) {
        cur.pickupElapsedSec += dt;
        if (res.inShortcutWind || res.hitUpdraftRing) {
          cur.usedShortcut = true;
        }
        if (res.collided) {
          this.audio.playSfx("bump", 0.7);
          const cushionScale = this.selectedLoadout === "cushion" ? 0.5 : 1;
          if (res.hitHazardKind === "gust_kite") {
            cur.condition = Math.max(25, cur.condition - 12 * cushionScale);
            this.hud.showToast(s.toasts.kiteBump, 1.8, "warn");
          } else if (res.hitHazardKind === "postal_drone") {
            cur.condition = Math.max(25, cur.condition - 14 * cushionScale);
            this.hud.showToast(s.toasts.droneBump, 1.8, "warn");
          } else if (cur.def.rule === "fragile" || cur.def.rule === "fragile_glass") {
            cur.condition = Math.max(20, cur.condition - 20 * cushionScale);
            this.hud.showToast(s.toasts.fragileBump, 1.8, "warn");
          } else {
            cur.condition = Math.max(40, cur.condition - 6 * cushionScale);
          }
        }
        if (cur.def.rule === "warm") {
          cur.warmRemaining = Math.max(0, cur.warmRemaining - dt);
          if (cur.warmRemaining <= 0) {
            cur.condition = Math.max(30, cur.condition - dt * 5);
          }
        }
        if (cur.def.rule === "chilled_fruit") {
          const chillRate = this.activeBuffs.frostCharmSec > 0 ? 0.45 : 1;
          cur.chilledRemaining = Math.max(0, cur.chilledRemaining - dt * chillRate);
          if (cur.chilledRemaining < 12 && cur.chilledRemaining > 0 && this.chillWarnCooldown <= 0) {
            this.hud.showToast(s.toasts.chilledLow, 1.8, "snowflake");
            this.chillWarnCooldown = 6;
          }
          if (cur.chilledRemaining <= 0) {
            cur.condition = Math.max(30, cur.condition - dt * 5.5);
          }
        }
        if (cur.def.rule === "rain" && res.inRain) {
          const rainDmgRate = this.selectedLoadout === "canopy" ? 6.5 : 18;
          cur.condition = Math.max(25, cur.condition - rainDmgRate * dt);
          if (this.rainToastCooldown <= 0) {
            this.hud.showToast(s.toasts.rainWet, 1.8, "rain");
            this.rainToastCooldown = 2.8;
          }
        }
      } else if (res.collided) {
        this.audio.playSfx("bump", 0.55);
        if (res.hitHazardKind === "gust_kite") {
          this.hud.showToast(s.toasts.kiteBump, 1.6, "warn");
        } else if (res.hitHazardKind === "postal_drone") {
          this.hud.showToast(s.toasts.droneBump, 1.6, "warn");
        }
      }
      const dist = this.flight.pos.distanceTo(target.pos);
      if (dist < 7.4) {
        if (!cur.pickedUp) {
          cur.pickedUp = true;
          this.flight.setSafePoint(target.pos, this.flight.yaw);
          this.audio.playSfx("pickup", 0.75);
          this.updateActiveMarkers();
          const destName = s.islands[cur.def.deliveryIsland];
          this.hud.showToast(s.toasts.pickedUp(destName), 2.2, "parcel");
        } else {
          if (cur.def.rule === "fragile_glass" && (res.approachSpeed > 14.5 || res.verticalSpeed < -5.5)) {
            const glassPenalty = this.selectedLoadout === "cushion" ? 10 : 18;
            cur.condition = Math.max(25, cur.condition - glassPenalty);
            this.hud.showToast(s.toasts.glassFastApproach, 1.8, "warn");
          }
          cur.delivered = true;
          this.flight.setSafePoint(target.pos, this.flight.yaw);
          const horizErr = Math.hypot(this.flight.pos.x - target.pos.x, this.flight.pos.z - target.pos.z);
          const accBonus = horizErr < 2.6 ? 150 : horizErr < 4.8 ? 90 : 40;
          cur.landingBonus = accBonus;
          let shortcutBonus = 0;
          if (cur.def.rule === "express_satchel" && (cur.usedShortcut || cur.pickupElapsedSec < 26)) {
            shortcutBonus = cur.usedShortcut ? 220 : 150;
            cur.shortcutBonus = shortcutBonus;
          }
          const condFactor = 0.5 + 0.5 * (cur.condition / 100);
          const earned = Math.round(cur.def.basePoints * condFactor + accBonus + shortcutBonus);
          this.score += earned;
          this.totalBonus += accBonus + shortcutBonus;
          this.audio.playSfx("deliver", 0.8);
          if (shortcutBonus > 0) {
            this.hud.showToast(s.toasts.expressBonus(shortcutBonus), 2.2, "bolt");
          } else {
            const msg = accBonus >= 150 ? s.toasts.perfectLand(earned) : s.toasts.delivered(earned);
            this.hud.showToast(msg, 2.1, accBonus >= 150 ? "sparkle" : "stamp");
          }
          this.currentContractIndex++;
          if (this.currentContractIndex >= this.activeContracts.length) {
            this.finishRun();
          } else {
            this.updateActiveMarkers();
          }
        }
      }
    }
    this.flight.updateCamera(this.camera, dt, false, this.elapsed);
    this.audio.updateAmbience(
      true,
      Math.min(1, Math.abs(this.flight.speed) / 22),
      this.flight.isBoosting,
      res.inRain || res.inStormCloud,
      res.inWind || res.inFrostGust
    );
    this.updateShadowCenter();
    this.pushHudSnapshot(dt);
    this.syncHandleState();
  }
  pushHudSnapshot(dt) {
    if (!this.flight) return;
    const nextTarget = this.getCurrentTarget();
    const dx = nextTarget.pos.x - this.flight.pos.x;
    const dz = nextTarget.pos.z - this.flight.pos.z;
    const fwdX = -Math.sin(this.flight.yaw);
    const fwdZ = -Math.cos(this.flight.yaw);
    const rightX = Math.cos(this.flight.yaw);
    const rightZ = -Math.sin(this.flight.yaw);
    const forwardComp = dx * fwdX + dz * fwdZ;
    const rightComp = dx * rightX + dz * rightZ;
    const relAngle = Math.atan2(rightComp, forwardComp);
    const deliveredCount = this.activeContracts.filter((c) => c.delivered).length;
    this.hud.updateFlightHud({
      dt,
      score: this.score,
      boostEnergy: this.flight.boostEnergy,
      activeContract: this.getCurrentContract(),
      activeBuffs: this.activeBuffs,
      deliveredCount,
      totalContracts: this.activeContracts.length,
      relAngleRad: relAngle,
      distMeters: this.flight.pos.distanceTo(nextTarget.pos),
      deltaY: nextTarget.pos.y - this.flight.pos.y,
      targetLabel: nextTarget.label,
      targetKind: nextTarget.kind,
      runElapsedSec: this.runElapsedSec,
      showTimer: this.mode === "timetrial" || this.mode === "daily"
    });
  }
  finishRun() {
    const s = getStrings(this.lang);
    const avgCond = this.activeContracts.reduce((sum, c) => sum + c.condition, 0) / Math.max(1, this.activeContracts.length);
    const stars = avgCond >= 85 && this.totalBonus >= 140 ? 3 : avgCond >= 65 ? 2 : 1;
    this.earnedStars = stars;
    let unlockBannerText = null;
    if (this.isPracticeRun) {
      unlockBannerText = s.resPracticeNote;
    } else {
      const wasTtUnlocked = this.save.timeTrialUnlocked;
      const prevRoutes = new Set(this.save.unlockedRoutes);
      this.save.runsCompleted += 1;
      this.save.bestScore = Math.max(this.save.bestScore, Math.round(this.score));
      this.save.bestStars = Math.max(this.save.bestStars, stars);
      if (this.mode === "daily") {
        this.save.dailyDateKey = getTodayDateKey();
        this.save.dailyBestScore = Math.max(this.save.dailyBestScore, Math.round(this.score));
      }
      if (stars >= 2 || this.save.runsCompleted >= 1) {
        this.save.timeTrialUnlocked = true;
      }
      let newlyUnlockedRoute = null;
      const unlockOrder = ["icemist", "thunderbuoy", "sunsetbell"];
      for (let i = 0; i < unlockOrder.length; i++) {
        if (this.save.runsCompleted >= i + 1 && !prevRoutes.has(unlockOrder[i])) {
          this.save.unlockedRoutes.push(unlockOrder[i]);
          newlyUnlockedRoute = unlockOrder[i];
          break;
        }
      }
      if (newlyUnlockedRoute) {
        unlockBannerText = s.resUnlockRoute(s.routes[newlyUnlockedRoute]);
      } else if (!wasTtUnlocked && this.save.timeTrialUnlocked) {
        unlockBannerText = s.resUnlockTimeTrial;
      }
      void persistSaveData(this.save);
    }
    this.hud.showResults({
      stars,
      score: this.score,
      avgCondition: avgCond,
      totalBonus: this.totalBonus,
      unlockBannerText,
      save: this.save
    });
    this.setScreen("gameover");
  }
  updateShadowCenter() {
    if (!this.flight) return;
    const p = this.flight.pos;
    this.sunLight.target.position.set(p.x, p.y - 4, p.z);
    this.sunLight.position.set(p.x + 48, p.y + 42, p.z + 32);
  }
  loop = (timeMs) => {
    requestAnimationFrame(this.loop);
    this.timer.update(timeMs);
    const dt = Math.min(0.05, Math.max(1e-3, this.timer.getDelta()));
    if (!this.paused) {
      this.stepSimulation(dt);
    }
    this.renderer.render(this.scene, this.camera);
  };
  registerGameHandle() {
    const handle = {
      state: {
        screen: this.screen,
        mode: this.mode,
        routeGroup: this.routeGroup,
        isPractice: this.isPracticeRun,
        lang: this.lang,
        paused: this.paused,
        score: 0,
        lives: 3,
        stars: 0,
        deliveredCount: 0,
        totalContracts: 0,
        carrying: false,
        condition: 100,
        pickupsCollected: 0,
        activeBuffs: { windBoostSec: 0, frostCharmSec: 0 },
        player: { x: 0, y: 12, z: 34, yaw: 0, speed: 0 },
        target: { x: 0, y: 7.5, z: 16, label: "", kind: "none" }
      },
      sim: (seconds) => {
        const steps = Math.max(1, Math.round(seconds / (1 / 60)));
        const stepDt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          this.stepSimulation(stepDt);
        }
      },
      pause: () => {
        this.paused = true;
        if (this.screen === "playing") this.hud.setPauseOpen(true, false);
        this.syncHandleState();
      },
      resume: () => {
        this.paused = false;
        this.hud.setPauseOpen(false, false);
        this.syncHandleState();
      },
      setLang: (lang) => {
        this.setLang(lang);
      },
      startQuickRun: () => {
        this.routeGroup = "classic";
        this.mode = "free";
        this.openContractBoard();
        this.startFlightRun();
      },
      startRoutePractice: (route) => {
        this.mode = "practice";
        this.routeGroup = route;
        this.openContractBoard();
        this.startFlightRun();
      },
      snapToCurrentTarget: () => {
        if (!this.flight || this.screen !== "playing") return;
        const target = this.getCurrentTarget();
        if (target.kind !== "none") {
          this.flight.snapNear(target.pos);
          this.stepSimulation(1 / 60);
        }
      },
      snapToNearestPickup: () => {
        if (!this.flight || !this.world || this.screen !== "playing") return;
        let best = null;
        let bestD = Infinity;
        for (const pk of this.world.pickups) {
          if (pk.collected) continue;
          const d = this.flight.pos.distanceTo(pk.pos);
          if (d < bestD) {
            bestD = d;
            best = pk;
          }
        }
        if (best) {
          this.flight.snapNear(best.pos);
          this.stepSimulation(1 / 60);
        }
      },
      restartRun: () => {
        this.openContractBoard();
        this.startFlightRun();
      }
    };
    window.game = handle;
  }
  syncHandleState() {
    if (!window.game) return;
    const cur = this.getCurrentContract();
    const target = this.getCurrentTarget();
    window.game.state.screen = this.screen;
    window.game.state.mode = this.mode;
    window.game.state.routeGroup = this.routeGroup;
    window.game.state.isPractice = this.isPracticeRun;
    window.game.state.lang = this.lang;
    window.game.state.paused = this.paused;
    window.game.state.score = Math.round(this.score);
    window.game.state.stars = this.earnedStars;
    window.game.state.deliveredCount = this.activeContracts.filter((c) => c.delivered).length;
    window.game.state.totalContracts = this.activeContracts.length;
    window.game.state.carrying = Boolean(cur?.pickedUp);
    window.game.state.condition = cur ? Math.round(cur.condition) : 100;
    window.game.state.pickupsCollected = this.runPickupsCollected;
    window.game.state.activeBuffs = {
      windBoostSec: Math.round(this.activeBuffs.windBoostSec * 10) / 10,
      frostCharmSec: Math.round(this.activeBuffs.frostCharmSec * 10) / 10
    };
    if (this.flight) {
      window.game.state.player = {
        x: Math.round(this.flight.pos.x * 100) / 100,
        y: Math.round(this.flight.pos.y * 100) / 100,
        z: Math.round(this.flight.pos.z * 100) / 100,
        yaw: Math.round(this.flight.yaw * 100) / 100,
        speed: Math.round(this.flight.speed * 100) / 100
      };
    }
    window.game.state.target = {
      x: target.pos.x,
      y: target.pos.y,
      z: target.pos.z,
      label: target.label,
      kind: target.kind
    };
  }
};
new CloudPostGame();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vc3JjL21haW4udHMiLCAiLi4vc3JjL2kxOG4udHMiLCAiLi4vc3JjL3BsYXRmb3JtLnRzIiwgIi4uL3NyYy9jb250cmFjdHMudHMiLCAiLi4vc3JjL3N5c3RlbXMvYXVkaW8udHMiLCAiLi4vc3JjL3N5c3RlbXMvZmxpZ2h0LnRzIiwgIi4uL3NyYy91aS9pY29ucy50cyIsICIuLi9zcmMvc3lzdGVtcy9odWQudHMiLCAiLi4vc3JjL3N5c3RlbXMvd29ybGQudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImltcG9ydCAqIGFzIFRIUkVFIGZyb20gJ3RocmVlJztcbmltcG9ydCB7IGdlbmVyYXRlQ29udHJhY3RzRm9yUm91dGUsIGdldFNwYXduRm9yUm91dGUsIElTTEFORFMgfSBmcm9tICcuL2NvbnRyYWN0cyc7XG5pbXBvcnQgeyBnZXRTdHJpbmdzLCBsb2FkU3RvcmVkTG9jYWxlLCBzYXZlU3RvcmVkTG9jYWxlIH0gZnJvbSAnLi9pMThuJztcbmltcG9ydCB7XG4gIERFRkFVTFRfU0FWRSxcbiAgZ2V0VG9kYXlEYXRlS2V5LFxuICBsb2FkU2F2ZURhdGEsXG4gIHBlcnNpc3RTYXZlRGF0YSxcbiAgcmVnaXN0ZXJBdXRvU2F2ZSxcbiAgc2V0VG91Y2hGbGlnaHRDb250cm9scyxcbn0gZnJvbSAnLi9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBBdWRpb1N5c3RlbSB9IGZyb20gJy4vc3lzdGVtcy9hdWRpbyc7XG5pbXBvcnQgeyBGbGlnaHRDb250cm9sbGVyLCB0eXBlIEZsaWdodElucHV0IH0gZnJvbSAnLi9zeXN0ZW1zL2ZsaWdodCc7XG5pbXBvcnQgeyBIdWRTeXN0ZW0gfSBmcm9tICcuL3N5c3RlbXMvaHVkJztcbmltcG9ydCB7XG4gIGJ1aWxkV29ybGQsXG4gIGxvYWRBbGxNb2RlbHMsXG4gIHJlc2V0V29ybGRQaWNrdXBzLFxuICB1cGRhdGVXb3JsZFZpc3VhbHMsXG4gIHR5cGUgV29ybGRSZWZzLFxufSBmcm9tICcuL3N5c3RlbXMvd29ybGQnO1xuaW1wb3J0IHR5cGUge1xuICBBY3RpdmVCdWZmcyxcbiAgQWN0aXZlQ29udHJhY3RTdGF0ZSxcbiAgQ29udHJhY3REZWYsXG4gIEdhbWVIYW5kbGUsXG4gIExvYWRvdXRJZCxcbiAgTG9jYWxlLFxuICBSb3V0ZUdyb3VwSWQsXG4gIFJ1bk1vZGUsXG4gIFNhdmVEYXRhLFxuICBTY3JlZW5TdGF0ZSxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmNsYXNzIENsb3VkUG9zdEdhbWUge1xuICBwcml2YXRlIGNhbnZhcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lLWNhbnZhcycpIGFzIEhUTUxDYW52YXNFbGVtZW50O1xuICBwcml2YXRlIHJlbmRlcmVyOiBUSFJFRS5XZWJHTFJlbmRlcmVyO1xuICBwcml2YXRlIHNjZW5lID0gbmV3IFRIUkVFLlNjZW5lKCk7XG4gIHByaXZhdGUgY2FtZXJhOiBUSFJFRS5QZXJzcGVjdGl2ZUNhbWVyYTtcbiAgcHJpdmF0ZSBzdW5MaWdodDogVEhSRUUuRGlyZWN0aW9uYWxMaWdodDtcbiAgcHJpdmF0ZSB0aW1lciA9IG5ldyBUSFJFRS5UaW1lcigpO1xuXG4gIHByaXZhdGUgYXVkaW8gPSBuZXcgQXVkaW9TeXN0ZW0oZmFsc2UpO1xuICBwcml2YXRlIGh1ZDogSHVkU3lzdGVtO1xuICBwcml2YXRlIHdvcmxkOiBXb3JsZFJlZnMgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBmbGlnaHQ6IEZsaWdodENvbnRyb2xsZXIgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIHNhdmU6IFNhdmVEYXRhID0geyAuLi5ERUZBVUxUX1NBVkUsIHVubG9ja2VkUm91dGVzOiBbLi4uREVGQVVMVF9TQVZFLnVubG9ja2VkUm91dGVzXSB9O1xuICBwcml2YXRlIGxhbmc6IExvY2FsZSA9IGxvYWRTdG9yZWRMb2NhbGUoKTtcbiAgcHJpdmF0ZSBzY3JlZW46IFNjcmVlblN0YXRlID0gJ3RpdGxlJztcbiAgcHJpdmF0ZSBtb2RlOiBSdW5Nb2RlID0gJ2ZyZWUnO1xuICBwcml2YXRlIHJvdXRlR3JvdXA6IFJvdXRlR3JvdXBJZCA9ICdjbGFzc2ljJztcbiAgcHJpdmF0ZSBpc1ByYWN0aWNlUnVuID0gZmFsc2U7XG4gIHByaXZhdGUgcGF1c2VkID0gZmFsc2U7XG4gIHByaXZhdGUgZWxhcHNlZCA9IDA7XG5cbiAgcHJpdmF0ZSBjb250cmFjdFBvb2w6IENvbnRyYWN0RGVmW10gPSBbXTtcbiAgcHJpdmF0ZSBzZWxlY3RlZENvbnRyYWN0SWRzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIHByaXZhdGUgc2VsZWN0ZWRMb2Fkb3V0OiBMb2Fkb3V0SWQgPSAnY3VzaGlvbic7XG5cbiAgcHJpdmF0ZSBhY3RpdmVDb250cmFjdHM6IEFjdGl2ZUNvbnRyYWN0U3RhdGVbXSA9IFtdO1xuICBwcml2YXRlIGN1cnJlbnRDb250cmFjdEluZGV4ID0gMDtcbiAgcHJpdmF0ZSBzY29yZSA9IDA7XG4gIHByaXZhdGUgdG90YWxCb251cyA9IDA7XG4gIHByaXZhdGUgZWFybmVkU3RhcnMgPSAwO1xuICBwcml2YXRlIHJ1bkVsYXBzZWRTZWMgPSAwO1xuICBwcml2YXRlIHJ1blBpY2t1cHNDb2xsZWN0ZWQgPSAwO1xuICBwcml2YXRlIGFjdGl2ZUJ1ZmZzOiBBY3RpdmVCdWZmcyA9IHsgd2luZEJvb3N0U2VjOiAwLCBmcm9zdENoYXJtU2VjOiAwIH07XG5cbiAgcHJpdmF0ZSB3aW5kVG9hc3RDb29sZG93biA9IDA7XG4gIHByaXZhdGUgcmFpblRvYXN0Q29vbGRvd24gPSAwO1xuICBwcml2YXRlIGZyb3N0VG9hc3RDb29sZG93biA9IDA7XG4gIHByaXZhdGUgc3Rvcm1Ub2FzdENvb2xkb3duID0gMDtcbiAgcHJpdmF0ZSBjaGlsbFdhcm5Db29sZG93biA9IDA7XG4gIHByaXZhdGUgZG9ja0h1bVBsYXllZCA9IGZhbHNlO1xuXG4gIC8vIElucHV0IHN0YXRlXG4gIHByaXZhdGUga2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBwcml2YXRlIHJlY292ZXJRdWV1ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBjb25zdCBpc01vYmlsZUxpa2UgPSBNYXRoLm1pbih3aW5kb3cuaW5uZXJXaWR0aCwgd2luZG93LmlubmVySGVpZ2h0KSA8PSA1MjA7XG4gICAgdGhpcy5yZW5kZXJlciA9IG5ldyBUSFJFRS5XZWJHTFJlbmRlcmVyKHtcbiAgICAgIGNhbnZhczogdGhpcy5jYW52YXMsXG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBwb3dlclByZWZlcmVuY2U6ICdoaWdoLXBlcmZvcm1hbmNlJyxcbiAgICB9KTtcbiAgICB0aGlzLnJlbmRlcmVyLnNldFBpeGVsUmF0aW8oTWF0aC5taW4od2luZG93LmRldmljZVBpeGVsUmF0aW8gfHwgMSwgaXNNb2JpbGVMaWtlID8gMS42IDogMikpO1xuICAgIHRoaXMucmVuZGVyZXIuc2V0U2l6ZSh3aW5kb3cuaW5uZXJXaWR0aCwgd2luZG93LmlubmVySGVpZ2h0KTtcbiAgICB0aGlzLnJlbmRlcmVyLm91dHB1dENvbG9yU3BhY2UgPSBUSFJFRS5TUkdCQ29sb3JTcGFjZTtcbiAgICB0aGlzLnJlbmRlcmVyLnRvbmVNYXBwaW5nID0gVEhSRUUuQUNFU0ZpbG1pY1RvbmVNYXBwaW5nO1xuICAgIHRoaXMucmVuZGVyZXIudG9uZU1hcHBpbmdFeHBvc3VyZSA9IDEuMTI7XG4gICAgdGhpcy5yZW5kZXJlci5zaGFkb3dNYXAuZW5hYmxlZCA9IHRydWU7XG4gICAgdGhpcy5yZW5kZXJlci5zaGFkb3dNYXAudHlwZSA9IFRIUkVFLlBDRlNoYWRvd01hcDtcblxuICAgIHRoaXMuY2FtZXJhID0gbmV3IFRIUkVFLlBlcnNwZWN0aXZlQ2FtZXJhKDU2LCB3aW5kb3cuaW5uZXJXaWR0aCAvIHdpbmRvdy5pbm5lckhlaWdodCwgMC41LCA3NjApO1xuICAgIHRoaXMuc2NlbmUuZm9nID0gbmV3IFRIUkVFLkZvZ0V4cDIoMHg3NGM2YzAsIDAuMDAyMSk7XG5cbiAgICAvLyBDb2hlc2l2ZSBzb2Z0IGdvbGRlbi1ob3VyICsgY29vbCBza3kgYm91bmNlIGxpZ2h0aW5nIChsb3ctZGV2aWNlIGZyaWVuZGx5KVxuICAgIGNvbnN0IGhlbWkgPSBuZXcgVEhSRUUuSGVtaXNwaGVyZUxpZ2h0KDB4ZmZlNGJjLCAweDJmOGU5OCwgMS45KTtcbiAgICB0aGlzLnNjZW5lLmFkZChoZW1pKTtcblxuICAgIHRoaXMuc3VuTGlnaHQgPSBuZXcgVEhSRUUuRGlyZWN0aW9uYWxMaWdodCgweGZmZDI4YSwgMi44KTtcbiAgICB0aGlzLnN1bkxpZ2h0LnBvc2l0aW9uLnNldCg1NSwgNDgsIDM1KTtcbiAgICB0aGlzLnN1bkxpZ2h0LmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgIHRoaXMuc3VuTGlnaHQuc2hhZG93Lm1hcFNpemUuc2V0KDEwMjQsIDEwMjQpO1xuICAgIHRoaXMuc3VuTGlnaHQuc2hhZG93LmNhbWVyYS5uZWFyID0gNTtcbiAgICB0aGlzLnN1bkxpZ2h0LnNoYWRvdy5jYW1lcmEuZmFyID0gMTg1O1xuICAgIGNvbnN0IGQgPSA0NDtcbiAgICB0aGlzLnN1bkxpZ2h0LnNoYWRvdy5jYW1lcmEubGVmdCA9IC1kO1xuICAgIHRoaXMuc3VuTGlnaHQuc2hhZG93LmNhbWVyYS5yaWdodCA9IGQ7XG4gICAgdGhpcy5zdW5MaWdodC5zaGFkb3cuY2FtZXJhLnRvcCA9IGQ7XG4gICAgdGhpcy5zdW5MaWdodC5zaGFkb3cuY2FtZXJhLmJvdHRvbSA9IC1kO1xuICAgIHRoaXMuc3VuTGlnaHQuc2hhZG93LmJpYXMgPSAtMC4wMDA4O1xuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMuc3VuTGlnaHQpO1xuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMuc3VuTGlnaHQudGFyZ2V0KTtcblxuICAgIC8vIFN1YnRsZSBjb29sIHJpbSBmaWxsIChubyBzaGFkb3cgbWFwIGZvciBwZXJmb3JtYW5jZSlcbiAgICBjb25zdCByaW1GaWxsID0gbmV3IFRIUkVFLkRpcmVjdGlvbmFsTGlnaHQoMHg4OGQ4ZTgsIDAuNjUpO1xuICAgIHJpbUZpbGwucG9zaXRpb24uc2V0KC02MCwgMjYsIC01MCk7XG4gICAgdGhpcy5zY2VuZS5hZGQocmltRmlsbCk7XG5cbiAgICB0aGlzLmh1ZCA9IG5ldyBIdWRTeXN0ZW0oXG4gICAgICB7XG4gICAgICAgIG9uU2VsZWN0TW9kZTogKG0pID0+IHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgICAgICB0aGlzLm1vZGUgPSBtO1xuICAgICAgICAgIGlmIChtID09PSAncHJhY3RpY2UnICYmIHRoaXMucm91dGVHcm91cCA9PT0gJ2NsYXNzaWMnKSB7XG4gICAgICAgICAgICB0aGlzLnJvdXRlR3JvdXAgPSAnaWNlbWlzdCc7XG4gICAgICAgICAgfVxuICAgICAgICAgIHRoaXMuaHVkLnVwZGF0ZVRpdGxlU2F2ZSh0aGlzLnNhdmUsIHRoaXMubW9kZSk7XG4gICAgICAgIH0sXG4gICAgICAgIG9uU3RhcnRGcm9tVGl0bGU6ICgpID0+IHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgICAgICB0aGlzLm9wZW5Db250cmFjdEJvYXJkKCk7XG4gICAgICAgIH0sXG4gICAgICAgIG9uQmFja1RvVGl0bGU6ICgpID0+IHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgICAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgICAgIHRoaXMuc2V0U2NyZWVuKCd0aXRsZScpO1xuICAgICAgICB9LFxuICAgICAgICBvblNlbGVjdFJvdXRlOiAocm91dGUpID0+IHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgICAgICB0aGlzLnJvdXRlR3JvdXAgPSByb3V0ZTtcbiAgICAgICAgICB0aGlzLnJlZnJlc2hDb250cmFjdFBvb2xGb3JSb3V0ZSgpO1xuICAgICAgICB9LFxuICAgICAgICBvblRvZ2dsZUNvbnRyYWN0OiAoaWQpID0+IHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgICAgICBpZiAodGhpcy5zZWxlY3RlZENvbnRyYWN0SWRzLmhhcyhpZCkpIHtcbiAgICAgICAgICAgIGlmICh0aGlzLnNlbGVjdGVkQ29udHJhY3RJZHMuc2l6ZSA+IDIpIHtcbiAgICAgICAgICAgICAgdGhpcy5zZWxlY3RlZENvbnRyYWN0SWRzLmRlbGV0ZShpZCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSBlbHNlIGlmICh0aGlzLnNlbGVjdGVkQ29udHJhY3RJZHMuc2l6ZSA8IDMpIHtcbiAgICAgICAgICAgIHRoaXMuc2VsZWN0ZWRDb250cmFjdElkcy5hZGQoaWQpO1xuICAgICAgICAgIH1cbiAgICAgICAgICB0aGlzLnJlbmRlckN1cnJlbnRDb250cmFjdEJvYXJkKCk7XG4gICAgICAgIH0sXG4gICAgICAgIG9uU2VsZWN0TG9hZG91dDogKGxvKSA9PiB7XG4gICAgICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICAgICAgdGhpcy5zZWxlY3RlZExvYWRvdXQgPSBsbztcbiAgICAgICAgICB0aGlzLnJlbmRlckN1cnJlbnRDb250cmFjdEJvYXJkKCk7XG4gICAgICAgIH0sXG4gICAgICAgIG9uTGF1bmNoRmxpZ2h0OiAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3BpY2t1cCcsIDAuNTUpO1xuICAgICAgICAgIHRoaXMuc3RhcnRGbGlnaHRSdW4oKTtcbiAgICAgICAgfSxcbiAgICAgICAgb25SZXBsYXk6ICgpID0+IHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgICAgICB0aGlzLm9wZW5Db250cmFjdEJvYXJkKCk7XG4gICAgICAgIH0sXG4gICAgICAgIG9uVG9nZ2xlTXV0ZTogKCkgPT4ge1xuICAgICAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgICAgICB0aGlzLnNhdmUubXV0ZWQgPSBtdXRlZDtcbiAgICAgICAgICB0aGlzLmh1ZC51cGRhdGVNdXRlSWNvbihtdXRlZCk7XG4gICAgICAgICAgdm9pZCBwZXJzaXN0U2F2ZURhdGEodGhpcy5zYXZlKTtcbiAgICAgICAgfSxcbiAgICAgICAgb25Ub2dnbGVMYW5nOiAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICAgICAgdGhpcy5zZXRMYW5nKHRoaXMubGFuZyA9PT0gJ3poLVRXJyA/ICdlbicgOiAnemgtVFcnKTtcbiAgICAgICAgfSxcbiAgICAgICAgb25SZWNvdmVyOiAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgICAgICB0aGlzLnJlY292ZXJRdWV1ZWQgPSB0cnVlO1xuICAgICAgICB9LFxuICAgICAgICBvblBhdXNlVG9nZ2xlOiAob3BlbikgPT4ge1xuICAgICAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgICAgICB0aGlzLnBhdXNlZCA9IG9wZW4gfHwgdGhpcy5odWQuaXNIZWxwT3BlbigpO1xuICAgICAgICAgICAgdGhpcy5zeW5jSGFuZGxlU3RhdGUoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIG9uSGVscFRvZ2dsZTogKG9wZW4pID0+IHtcbiAgICAgICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICAgICAgdGhpcy5wYXVzZWQgPSBvcGVuIHx8IHRoaXMuaHVkLmlzUGF1c2VPcGVuKCk7XG4gICAgICAgICAgICB0aGlzLnN5bmNIYW5kbGVTdGF0ZSgpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB0aGlzLmxhbmdcbiAgICApO1xuXG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy5yZWdpc3RlckdhbWVIYW5kbGUoKTtcbiAgICB2b2lkIHRoaXMuYm9vdCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzZXRMYW5nKG5leHQ6IExvY2FsZSk6IHZvaWQge1xuICAgIHRoaXMubGFuZyA9IG5leHQ7XG4gICAgc2F2ZVN0b3JlZExvY2FsZShuZXh0KTtcbiAgICB0aGlzLnNhdmUubGFuZyA9IG5leHQ7XG4gICAgdm9pZCBwZXJzaXN0U2F2ZURhdGEodGhpcy5zYXZlKTtcblxuICAgIHRoaXMuaHVkLnNldExvY2FsZShuZXh0KTtcbiAgICB0aGlzLmh1ZC51cGRhdGVUaXRsZVNhdmUodGhpcy5zYXZlLCB0aGlzLm1vZGUpO1xuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ2NvbnRyYWN0cycpIHtcbiAgICAgIHRoaXMucmVuZGVyQ3VycmVudENvbnRyYWN0Qm9hcmQoKTtcbiAgICB9XG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHNldFRvdWNoRmxpZ2h0Q29udHJvbHModHJ1ZSwgbmV4dCk7XG4gICAgICB0aGlzLnB1c2hIdWRTbmFwc2hvdCgwKTtcbiAgICB9XG4gICAgdGhpcy5zeW5jSGFuZGxlU3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB2b2lkIGxvYWRTYXZlRGF0YSgpLnRoZW4oKGxvYWRlZCkgPT4ge1xuICAgICAgdGhpcy5zYXZlID0gbG9hZGVkO1xuICAgICAgdGhpcy5hdWRpby5zZXRNdXRlZChsb2FkZWQubXV0ZWQpO1xuICAgICAgdGhpcy5odWQudXBkYXRlTXV0ZUljb24obG9hZGVkLm11dGVkKTtcbiAgICAgIGlmIChsb2FkZWQubGFuZyAmJiBsb2FkZWQubGFuZyAhPT0gdGhpcy5sYW5nKSB7XG4gICAgICAgIHRoaXMubGFuZyA9IGxvYWRlZC5sYW5nO1xuICAgICAgICBzYXZlU3RvcmVkTG9jYWxlKGxvYWRlZC5sYW5nKTtcbiAgICAgICAgdGhpcy5odWQuc2V0TG9jYWxlKGxvYWRlZC5sYW5nKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuaHVkLnVwZGF0ZVRpdGxlU2F2ZSh0aGlzLnNhdmUsIHRoaXMubW9kZSk7XG4gICAgfSk7XG4gICAgcmVnaXN0ZXJBdXRvU2F2ZSgoKSA9PiB0aGlzLnNhdmUpO1xuXG4gICAgY29uc3QgbW9kZWxzID0gYXdhaXQgbG9hZEFsbE1vZGVscygpO1xuICAgIHRoaXMud29ybGQgPSBidWlsZFdvcmxkKHRoaXMuc2NlbmUsIG1vZGVscyk7XG4gICAgdGhpcy5mbGlnaHQgPSBuZXcgRmxpZ2h0Q29udHJvbGxlcihtb2RlbHMuYWlyc2hpcCk7XG4gICAgdGhpcy5zY2VuZS5hZGQodGhpcy5mbGlnaHQucm9vdCk7XG5cbiAgICB0aGlzLnNldFNjcmVlbigndGl0bGUnKTtcbiAgICB0aGlzLnRpbWVyLnJlc2V0KCk7XG4gICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRoaXMubG9vcCk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3Jlc2l6ZScsICgpID0+IHtcbiAgICAgIHRoaXMuY2FtZXJhLmFzcGVjdCA9IHdpbmRvdy5pbm5lcldpZHRoIC8gd2luZG93LmlubmVySGVpZ2h0O1xuICAgICAgdGhpcy5jYW1lcmEudXBkYXRlUHJvamVjdGlvbk1hdHJpeCgpO1xuICAgICAgdGhpcy5yZW5kZXJlci5zZXRTaXplKHdpbmRvdy5pbm5lcldpZHRoLCB3aW5kb3cuaW5uZXJIZWlnaHQpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5jYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgfSk7XG5cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgaWYgKFsnQXJyb3dVcCcsICdBcnJvd0Rvd24nLCAnQXJyb3dMZWZ0JywgJ0Fycm93UmlnaHQnLCAnU3BhY2UnXS5pbmNsdWRlcyhlLmNvZGUpKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIH1cbiAgICAgIGlmIChlLmNvZGUgPT09ICdFc2NhcGUnIHx8IChlLmNvZGUgPT09ICdLZXlQJyAmJiB0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSkge1xuICAgICAgICBpZiAodGhpcy5odWQuaXNIZWxwT3BlbigpKSB7XG4gICAgICAgICAgdGhpcy5odWQuc2V0SGVscE9wZW4oZmFsc2UpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICAgIHRoaXMuaHVkLnNldFBhdXNlT3BlbighdGhpcy5odWQuaXNQYXVzZU9wZW4oKSk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICB0aGlzLmtleXMuYWRkKGUuY29kZSk7XG4gICAgICBpZiAoZS5jb2RlID09PSAnS2V5UicgJiYgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5wYXVzZWQpIHtcbiAgICAgICAgdGhpcy5yZWNvdmVyUXVldWVkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICAgIGlmICgoZS5jb2RlID09PSAnRW50ZXInIHx8IGUuY29kZSA9PT0gJ1NwYWNlJykgJiYgdGhpcy5zY3JlZW4gPT09ICdjb250cmFjdHMnKSB7XG4gICAgICAgIHRoaXMuc3RhcnRGbGlnaHRSdW4oKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXl1cCcsIChlKSA9PiB7XG4gICAgICB0aGlzLmtleXMuZGVsZXRlKGUuY29kZSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNldFNjcmVlbihuZXh0OiBTY3JlZW5TdGF0ZSk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gbmV4dDtcbiAgICB0aGlzLmh1ZC5zZXRTY3JlZW4obmV4dCk7XG4gICAgc2V0VG91Y2hGbGlnaHRDb250cm9scyhuZXh0ID09PSAncGxheWluZycsIHRoaXMubGFuZyk7XG4gICAgaWYgKG5leHQgPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMuaHVkLnVwZGF0ZVRpdGxlU2F2ZSh0aGlzLnNhdmUsIHRoaXMubW9kZSk7XG4gICAgICBpZiAodGhpcy53b3JsZCkge1xuICAgICAgICB0aGlzLndvcmxkLnBpY2t1cE1hcmtlci52aXNpYmxlID0gZmFsc2U7XG4gICAgICAgIHRoaXMud29ybGQuZGVsaXZlcnlNYXJrZXIudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLnN5bmNIYW5kbGVTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBvcGVuQ29udHJhY3RCb2FyZCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5tb2RlID09PSAncHJhY3RpY2UnICYmIHRoaXMucm91dGVHcm91cCA9PT0gJ2NsYXNzaWMnKSB7XG4gICAgICB0aGlzLnJvdXRlR3JvdXAgPSAnaWNlbWlzdCc7XG4gICAgfVxuICAgIHRoaXMucmVmcmVzaENvbnRyYWN0UG9vbEZvclJvdXRlKCk7XG4gICAgdGhpcy5zZXRTY3JlZW4oJ2NvbnRyYWN0cycpO1xuICB9XG5cbiAgcHJpdmF0ZSByZWZyZXNoQ29udHJhY3RQb29sRm9yUm91dGUoKTogdm9pZCB7XG4gICAgdGhpcy5jb250cmFjdFBvb2wgPSBnZW5lcmF0ZUNvbnRyYWN0c0ZvclJvdXRlKHRoaXMubW9kZSwgdGhpcy5yb3V0ZUdyb3VwLCB0aGlzLnNhdmUudW5sb2NrZWRSb3V0ZXMpO1xuICAgIHRoaXMuc2VsZWN0ZWRDb250cmFjdElkcyA9IG5ldyBTZXQodGhpcy5jb250cmFjdFBvb2wuc2xpY2UoMCwgMikubWFwKChjKSA9PiBjLmlkKSk7XG4gICAgdGhpcy5yZW5kZXJDdXJyZW50Q29udHJhY3RCb2FyZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJDdXJyZW50Q29udHJhY3RCb2FyZCgpOiB2b2lkIHtcbiAgICB0aGlzLmh1ZC5yZW5kZXJDb250cmFjdEJvYXJkKFxuICAgICAgdGhpcy5tb2RlLFxuICAgICAgdGhpcy5yb3V0ZUdyb3VwLFxuICAgICAgdGhpcy5zYXZlLnVubG9ja2VkUm91dGVzLFxuICAgICAgdGhpcy5jb250cmFjdFBvb2wsXG4gICAgICB0aGlzLnNlbGVjdGVkQ29udHJhY3RJZHMsXG4gICAgICB0aGlzLnNlbGVjdGVkTG9hZG91dFxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0RmxpZ2h0UnVuKCk6IHZvaWQge1xuICAgIGNvbnN0IGNob3NlbiA9IHRoaXMuY29udHJhY3RQb29sLmZpbHRlcigoYykgPT4gdGhpcy5zZWxlY3RlZENvbnRyYWN0SWRzLmhhcyhjLmlkKSk7XG4gICAgY29uc3QgbGlzdCA9IGNob3Nlbi5sZW5ndGggPj0gMiA/IGNob3NlbiA6IHRoaXMuY29udHJhY3RQb29sLnNsaWNlKDAsIDIpO1xuICAgIGNvbnN0IGNhbm9weUJvbnVzID0gdGhpcy5zZWxlY3RlZExvYWRvdXQgPT09ICdjYW5vcHknID8gMS4yNSA6IDEuMDtcblxuICAgIGNvbnN0IHVubG9ja2VkU2V0ID0gbmV3IFNldCh0aGlzLnNhdmUudW5sb2NrZWRSb3V0ZXMpO1xuICAgIHRoaXMuaXNQcmFjdGljZVJ1biA9IHRoaXMubW9kZSA9PT0gJ3ByYWN0aWNlJyB8fCAodGhpcy5yb3V0ZUdyb3VwICE9PSAnY2xhc3NpYycgJiYgIXVubG9ja2VkU2V0Lmhhcyh0aGlzLnJvdXRlR3JvdXApKTtcblxuICAgIHRoaXMuYWN0aXZlQ29udHJhY3RzID0gbGlzdC5tYXAoKGRlZikgPT4gKHtcbiAgICAgIGRlZixcbiAgICAgIHBpY2tlZFVwOiBmYWxzZSxcbiAgICAgIGRlbGl2ZXJlZDogZmFsc2UsXG4gICAgICBjb25kaXRpb246IDEwMCxcbiAgICAgIHdhcm1SZW1haW5pbmc6IGRlZi53YXJtRHVyYXRpb25TZWMgPiAwID8gZGVmLndhcm1EdXJhdGlvblNlYyAqIGNhbm9weUJvbnVzIDogMCxcbiAgICAgIGNoaWxsZWRSZW1haW5pbmc6IGRlZi5jaGlsbGVkRHVyYXRpb25TZWMgPiAwID8gZGVmLmNoaWxsZWREdXJhdGlvblNlYyA6IDAsXG4gICAgICBsYW5kaW5nQm9udXM6IDAsXG4gICAgICBzaG9ydGN1dEJvbnVzOiAwLFxuICAgICAgdXNlZFNob3J0Y3V0OiBmYWxzZSxcbiAgICAgIHBpY2t1cEVsYXBzZWRTZWM6IDAsXG4gICAgfSkpO1xuICAgIHRoaXMuY3VycmVudENvbnRyYWN0SW5kZXggPSAwO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMudG90YWxCb251cyA9IDA7XG4gICAgdGhpcy5lYXJuZWRTdGFycyA9IDA7XG4gICAgdGhpcy5ydW5FbGFwc2VkU2VjID0gMDtcbiAgICB0aGlzLnJ1blBpY2t1cHNDb2xsZWN0ZWQgPSAwO1xuICAgIHRoaXMuYWN0aXZlQnVmZnMgPSB7IHdpbmRCb29zdFNlYzogMCwgZnJvc3RDaGFybVNlYzogMCB9O1xuICAgIHRoaXMuZG9ja0h1bVBsYXllZCA9IGZhbHNlO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG5cbiAgICBpZiAodGhpcy53b3JsZCkge1xuICAgICAgcmVzZXRXb3JsZFBpY2t1cHModGhpcy53b3JsZCk7XG4gICAgfVxuICAgIGlmICh0aGlzLmZsaWdodCkge1xuICAgICAgY29uc3Qgc3AgPSBnZXRTcGF3bkZvclJvdXRlKHRoaXMucm91dGVHcm91cCk7XG4gICAgICB0aGlzLmZsaWdodC5yZXNldFRvU3Bhd24oc3AucG9zLCBzcC55YXcpO1xuICAgIH1cbiAgICB0aGlzLnVwZGF0ZUFjdGl2ZU1hcmtlcnMoKTtcbiAgICB0aGlzLnNldFNjcmVlbigncGxheWluZycpO1xuICAgIHRoaXMuaHVkLnNob3dUb2FzdChnZXRTdHJpbmdzKHRoaXMubGFuZykudG9hc3RzLnN0YXJ0UGlja3VwLCAyLjQsICdwYXJjZWwnKTtcbiAgICB0aGlzLnB1c2hIdWRTbmFwc2hvdCgwKTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0Q3VycmVudENvbnRyYWN0KCk6IEFjdGl2ZUNvbnRyYWN0U3RhdGUgfCBudWxsIHtcbiAgICByZXR1cm4gdGhpcy5hY3RpdmVDb250cmFjdHNbdGhpcy5jdXJyZW50Q29udHJhY3RJbmRleF0gPz8gbnVsbDtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0Q3VycmVudFRhcmdldCgpOiB7IHBvczogVEhSRUUuVmVjdG9yMzsgbGFiZWw6IHN0cmluZzsga2luZDogJ3BpY2t1cCcgfCAnZGVsaXZlcnknIHwgJ25vbmUnIH0ge1xuICAgIGNvbnN0IHMgPSBnZXRTdHJpbmdzKHRoaXMubGFuZyk7XG4gICAgY29uc3QgY3VyID0gdGhpcy5nZXRDdXJyZW50Q29udHJhY3QoKTtcbiAgICBpZiAoIWN1cikge1xuICAgICAgcmV0dXJuIHsgcG9zOiBuZXcgVEhSRUUuVmVjdG9yMygwLCAxMCwgMCksIGxhYmVsOiBzLmh1ZERvbmUsIGtpbmQ6ICdub25lJyB9O1xuICAgIH1cbiAgICBpZiAoIWN1ci5waWNrZWRVcCkge1xuICAgICAgY29uc3QgaXNsID0gSVNMQU5EU1tjdXIuZGVmLnBpY2t1cElzbGFuZF07XG4gICAgICByZXR1cm4ge1xuICAgICAgICBwb3M6IG5ldyBUSFJFRS5WZWN0b3IzKC4uLmlzbC5waWNrdXBQb3MpLFxuICAgICAgICBsYWJlbDogcy5odWRQaWNrdXBUYXJnZXQocy5pc2xhbmRzW2lzbC5pZF0pLFxuICAgICAgICBraW5kOiAncGlja3VwJyxcbiAgICAgIH07XG4gICAgfVxuICAgIGNvbnN0IGlzbCA9IElTTEFORFNbY3VyLmRlZi5kZWxpdmVyeUlzbGFuZF07XG4gICAgcmV0dXJuIHtcbiAgICAgIHBvczogbmV3IFRIUkVFLlZlY3RvcjMoLi4uaXNsLmRvY2tQb3MpLFxuICAgICAgbGFiZWw6IHMuaHVkRGVsaXZlcnlUYXJnZXQocy5pc2xhbmRzW2lzbC5pZF0pLFxuICAgICAga2luZDogJ2RlbGl2ZXJ5JyxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVBY3RpdmVNYXJrZXJzKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy53b3JsZCkgcmV0dXJuO1xuICAgIGNvbnN0IGN1ciA9IHRoaXMuZ2V0Q3VycmVudENvbnRyYWN0KCk7XG4gICAgaWYgKCFjdXIgfHwgdGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy53b3JsZC5waWNrdXBNYXJrZXIudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgdGhpcy53b3JsZC5kZWxpdmVyeU1hcmtlci52aXNpYmxlID0gZmFsc2U7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICghY3VyLnBpY2tlZFVwKSB7XG4gICAgICBjb25zdCBwID0gSVNMQU5EU1tjdXIuZGVmLnBpY2t1cElzbGFuZF0ucGlja3VwUG9zO1xuICAgICAgdGhpcy53b3JsZC5waWNrdXBNYXJrZXIucG9zaXRpb24uc2V0KHBbMF0sIHBbMV0gLSAyLjAsIHBbMl0pO1xuICAgICAgdGhpcy53b3JsZC5waWNrdXBNYXJrZXIudmlzaWJsZSA9IHRydWU7XG4gICAgICB0aGlzLndvcmxkLmRlbGl2ZXJ5TWFya2VyLnZpc2libGUgPSBmYWxzZTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgZCA9IElTTEFORFNbY3VyLmRlZi5kZWxpdmVyeUlzbGFuZF0uZG9ja1BvcztcbiAgICAgIHRoaXMud29ybGQuZGVsaXZlcnlNYXJrZXIucG9zaXRpb24uc2V0KGRbMF0sIGRbMV0gLSAyLjAsIGRbMl0pO1xuICAgICAgdGhpcy53b3JsZC5waWNrdXBNYXJrZXIudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgdGhpcy53b3JsZC5kZWxpdmVyeU1hcmtlci52aXNpYmxlID0gdHJ1ZTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHBvbGxJbnB1dCgpOiBGbGlnaHRJbnB1dCB7XG4gICAgbGV0IGZvcndhcmQgPSAwO1xuICAgIGxldCB0dXJuID0gMDtcbiAgICBsZXQgYXNjZW5kID0gMDtcbiAgICBsZXQgYm9vc3QgPSBmYWxzZTtcblxuICAgIGlmICh0aGlzLmtleXMuaGFzKCdLZXlXJykgfHwgdGhpcy5rZXlzLmhhcygnQXJyb3dVcCcpKSBmb3J3YXJkICs9IDE7XG4gICAgaWYgKHRoaXMua2V5cy5oYXMoJ0tleVMnKSB8fCB0aGlzLmtleXMuaGFzKCdBcnJvd0Rvd24nKSkgZm9yd2FyZCAtPSAxO1xuICAgIGlmICh0aGlzLmtleXMuaGFzKCdLZXlBJykgfHwgdGhpcy5rZXlzLmhhcygnQXJyb3dMZWZ0JykpIHR1cm4gLT0gMTtcbiAgICBpZiAodGhpcy5rZXlzLmhhcygnS2V5RCcpIHx8IHRoaXMua2V5cy5oYXMoJ0Fycm93UmlnaHQnKSkgdHVybiArPSAxO1xuICAgIGlmICh0aGlzLmtleXMuaGFzKCdTcGFjZScpIHx8IHRoaXMua2V5cy5oYXMoJ0tleUUnKSkgYXNjZW5kICs9IDE7XG4gICAgaWYgKHRoaXMua2V5cy5oYXMoJ0tleUMnKSB8fCB0aGlzLmtleXMuaGFzKCdLZXlRJykgfHwgdGhpcy5rZXlzLmhhcygnQ29udHJvbExlZnQnKSB8fCB0aGlzLmtleXMuaGFzKCdDb250cm9sUmlnaHQnKSkgYXNjZW5kIC09IDE7XG4gICAgaWYgKHRoaXMua2V5cy5oYXMoJ1NoaWZ0TGVmdCcpIHx8IHRoaXMua2V5cy5oYXMoJ1NoaWZ0UmlnaHQnKSkgYm9vc3QgPSB0cnVlO1xuXG4gICAgY29uc3QgcGFkcyA9IG5hdmlnYXRvci5nZXRHYW1lcGFkcyA/IG5hdmlnYXRvci5nZXRHYW1lcGFkcygpIDogW107XG4gICAgZm9yIChjb25zdCBwYWQgb2YgcGFkcykge1xuICAgICAgaWYgKCFwYWQpIGNvbnRpbnVlO1xuICAgICAgaWYgKE1hdGguYWJzKHBhZC5heGVzWzBdID8/IDApID4gMC4xOCkgdHVybiA9IHBhZC5heGVzWzBdO1xuICAgICAgaWYgKE1hdGguYWJzKHBhZC5heGVzWzFdID8/IDApID4gMC4xOCkgZm9yd2FyZCA9IC1wYWQuYXhlc1sxXTtcbiAgICAgIGlmIChwYWQuYnV0dG9uc1swXT8ucHJlc3NlZCkgYXNjZW5kID0gMTtcbiAgICAgIGlmIChwYWQuYnV0dG9uc1sxXT8ucHJlc3NlZCkgYXNjZW5kID0gLTE7XG4gICAgICBpZiAocGFkLmJ1dHRvbnNbNV0/LnByZXNzZWQgfHwgcGFkLmJ1dHRvbnNbN10/LnByZXNzZWQgfHwgcGFkLmJ1dHRvbnNbMl0/LnByZXNzZWQpIGJvb3N0ID0gdHJ1ZTtcbiAgICAgIGlmIChwYWQuYnV0dG9uc1szXT8ucHJlc3NlZCkgdGhpcy5yZWNvdmVyUXVldWVkID0gdHJ1ZTtcbiAgICAgIGJyZWFrO1xuICAgIH1cblxuICAgIGNvbnN0IHJlY292ZXJQcmVzc2VkID0gdGhpcy5yZWNvdmVyUXVldWVkO1xuICAgIHRoaXMucmVjb3ZlclF1ZXVlZCA9IGZhbHNlO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIGZvcndhcmQ6IE1hdGgubWF4KC0xLCBNYXRoLm1pbigxLCBmb3J3YXJkKSksXG4gICAgICB0dXJuOiBNYXRoLm1heCgtMSwgTWF0aC5taW4oMSwgdHVybikpLFxuICAgICAgYXNjZW5kOiBNYXRoLm1heCgtMSwgTWF0aC5taW4oMSwgYXNjZW5kKSksXG4gICAgICBib29zdCxcbiAgICAgIHJlY292ZXJQcmVzc2VkLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHN0ZXBTaW11bGF0aW9uKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmVsYXBzZWQgKz0gZHQ7XG4gICAgaWYgKHRoaXMud29ybGQpIHtcbiAgICAgIHVwZGF0ZVdvcmxkVmlzdWFscyh0aGlzLndvcmxkLCB0aGlzLmVsYXBzZWQsIGR0KTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLmZsaWdodCB8fCAhdGhpcy53b3JsZCkgcmV0dXJuO1xuXG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuZmxpZ2h0LnVwZGF0ZUlkbGVTaG93Y2FzZShkdCwgdGhpcy5lbGFwc2VkKTtcbiAgICAgIHRoaXMuZmxpZ2h0LnVwZGF0ZUNhbWVyYSh0aGlzLmNhbWVyYSwgZHQsIHRydWUsIHRoaXMuZWxhcHNlZCk7XG4gICAgICB0aGlzLmF1ZGlvLnVwZGF0ZUFtYmllbmNlKGZhbHNlLCAwLCBmYWxzZSwgZmFsc2UsIGZhbHNlKTtcbiAgICAgIHRoaXMudXBkYXRlU2hhZG93Q2VudGVyKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgcyA9IGdldFN0cmluZ3ModGhpcy5sYW5nKTtcbiAgICB0aGlzLnJ1bkVsYXBzZWRTZWMgKz0gZHQ7XG4gICAgdGhpcy53aW5kVG9hc3RDb29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMud2luZFRvYXN0Q29vbGRvd24gLSBkdCk7XG4gICAgdGhpcy5yYWluVG9hc3RDb29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMucmFpblRvYXN0Q29vbGRvd24gLSBkdCk7XG4gICAgdGhpcy5mcm9zdFRvYXN0Q29vbGRvd24gPSBNYXRoLm1heCgwLCB0aGlzLmZyb3N0VG9hc3RDb29sZG93biAtIGR0KTtcbiAgICB0aGlzLnN0b3JtVG9hc3RDb29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMuc3Rvcm1Ub2FzdENvb2xkb3duIC0gZHQpO1xuICAgIHRoaXMuY2hpbGxXYXJuQ29vbGRvd24gPSBNYXRoLm1heCgwLCB0aGlzLmNoaWxsV2FybkNvb2xkb3duIC0gZHQpO1xuXG4gICAgdGhpcy5hY3RpdmVCdWZmcy53aW5kQm9vc3RTZWMgPSBNYXRoLm1heCgwLCB0aGlzLmFjdGl2ZUJ1ZmZzLndpbmRCb29zdFNlYyAtIGR0KTtcbiAgICB0aGlzLmFjdGl2ZUJ1ZmZzLmZyb3N0Q2hhcm1TZWMgPSBNYXRoLm1heCgwLCB0aGlzLmFjdGl2ZUJ1ZmZzLmZyb3N0Q2hhcm1TZWMgLSBkdCk7XG5cbiAgICBjb25zdCBjdXIgPSB0aGlzLmdldEN1cnJlbnRDb250cmFjdCgpO1xuICAgIGNvbnN0IHRhcmdldCA9IHRoaXMuZ2V0Q3VycmVudFRhcmdldCgpO1xuICAgIGNvbnN0IGlucHV0ID0gdGhpcy5wb2xsSW5wdXQoKTtcbiAgICBjb25zdCBjYXJyeWluZ1J1bGUgPSBjdXI/LnBpY2tlZFVwID8gY3VyLmRlZi5ydWxlIDogbnVsbDtcblxuICAgIGNvbnN0IHJlcyA9IHRoaXMuZmxpZ2h0LnN0ZXAoXG4gICAgICBkdCxcbiAgICAgIGlucHV0LFxuICAgICAgdGhpcy5zZWxlY3RlZExvYWRvdXQsXG4gICAgICB7XG4gICAgICAgIGNvbGxpZGVyczogdGhpcy53b3JsZC5jb2xsaWRlcnMsXG4gICAgICAgIGlzbGFuZEZsb29yczogdGhpcy53b3JsZC5pc2xhbmRGbG9vcnMsXG4gICAgICAgIHdpbmRab25lczogdGhpcy53b3JsZC53aW5kWm9uZXMsXG4gICAgICAgIHJhaW5DbG91ZHM6IHRoaXMud29ybGQucmFpbkNsb3VkcyxcbiAgICAgICAgZnJvc3RHdXN0czogdGhpcy53b3JsZC5mcm9zdEd1c3RzLFxuICAgICAgICBzdG9ybUNsb3VkczogdGhpcy53b3JsZC5zdG9ybUNsb3VkcyxcbiAgICAgICAgdXBkcmFmdFJpbmdzOiB0aGlzLndvcmxkLnVwZHJhZnRSaW5ncyxcbiAgICAgICAgaGF6YXJkczogdGhpcy53b3JsZC5oYXphcmRzLFxuICAgICAgfSxcbiAgICAgIHRhcmdldC5raW5kICE9PSAnbm9uZScgPyB0YXJnZXQucG9zIDogbnVsbCxcbiAgICAgIGNhcnJ5aW5nUnVsZSxcbiAgICAgIHRoaXMuYWN0aXZlQnVmZnMud2luZEJvb3N0U2VjID4gMCxcbiAgICAgIHRoaXMuYWN0aXZlQnVmZnMuZnJvc3RDaGFybVNlYyA+IDBcbiAgICApO1xuXG4gICAgLy8gRmVlZGJhY2sgZm9yIGZsaWdodCBldmVudHNcbiAgICBpZiAocmVzLmJvb3N0U3RhcnRlZCkgdGhpcy5hdWRpby5wbGF5U2Z4KCdib29zdCcsIDAuNjUpO1xuICAgIGlmIChyZXMucmVjb3ZlcmVkKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2RvY2snLCAwLjU1KTtcbiAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChzLnRvYXN0cy5yZWNvdmVyZWQsIDEuNiwgJ3JlY292ZXInKTtcbiAgICB9XG4gICAgaWYgKHJlcy5oaXRVcGRyYWZ0UmluZykge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdib29zdCcsIDAuNzIpO1xuICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KHMudG9hc3RzLnVwZHJhZnRCb29zdCwgMS44LCAnd2luZCcpO1xuICAgIH0gZWxzZSBpZiAocmVzLmluU2hvcnRjdXRXaW5kICYmIHRoaXMud2luZFRvYXN0Q29vbGRvd24gPD0gMCkge1xuICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KHMudG9hc3RzLnNob3J0Y3V0V2luZCwgMS41LCAnd2luZCcpO1xuICAgICAgdGhpcy53aW5kVG9hc3RDb29sZG93biA9IDUuNTtcbiAgICB9XG4gICAgaWYgKHJlcy5mcm9zdEJsb2NrZWRCeUNoYXJtICYmIHRoaXMuZnJvc3RUb2FzdENvb2xkb3duIDw9IDApIHtcbiAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChzLnRvYXN0cy5mcm9zdFNoaWVsZGVkLCAxLjgsICdzbm93Zmxha2UnKTtcbiAgICAgIHRoaXMuZnJvc3RUb2FzdENvb2xkb3duID0gNC41O1xuICAgIH0gZWxzZSBpZiAocmVzLmluRnJvc3RHdXN0ICYmIHRoaXMuZnJvc3RUb2FzdENvb2xkb3duIDw9IDApIHtcbiAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChzLnRvYXN0cy5mcm9zdEd1c3RIaXQsIDEuOCwgJ3Nub3dmbGFrZScpO1xuICAgICAgdGhpcy5mcm9zdFRvYXN0Q29vbGRvd24gPSA0LjA7XG4gICAgfVxuICAgIGlmIChyZXMuaW5TdG9ybUNsb3VkICYmIHRoaXMuc3Rvcm1Ub2FzdENvb2xkb3duIDw9IDApIHtcbiAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChzLnRvYXN0cy5zdG9ybVB1c2gsIDEuOCwgJ2JvbHQnKTtcbiAgICAgIHRoaXMuc3Rvcm1Ub2FzdENvb2xkb3duID0gNC41O1xuICAgIH1cbiAgICBpZiAocmVzLmF1dG9TdGFiaWxpemluZyAmJiAhdGhpcy5kb2NrSHVtUGxheWVkKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2RvY2snLCAwLjQ1KTtcbiAgICAgIHRoaXMuZG9ja0h1bVBsYXllZCA9IHRydWU7XG4gICAgfSBlbHNlIGlmICghcmVzLmF1dG9TdGFiaWxpemluZykge1xuICAgICAgdGhpcy5kb2NrSHVtUGxheWVkID0gZmFsc2U7XG4gICAgfVxuXG4gICAgLy8gQ29sbGVjdGlibGUgVXRpbGl0eSBQaWNrdXBzIChXaW5kIFRva2VuLCBSZXBhaXIgUGF0Y2gsIEZyb3N0IENoYXJtKVxuICAgIGZvciAoY29uc3QgcGsgb2YgdGhpcy53b3JsZC5waWNrdXBzKSB7XG4gICAgICBpZiAocGsuY29sbGVjdGVkKSBjb250aW51ZTtcbiAgICAgIGlmICh0aGlzLmZsaWdodC5wb3MuZGlzdGFuY2VUbyhway5wb3MpIDwgNS42KSB7XG4gICAgICAgIHBrLmNvbGxlY3RlZCA9IHRydWU7XG4gICAgICAgIHBrLm1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgICB0aGlzLnJ1blBpY2t1cHNDb2xsZWN0ZWQgKz0gMTtcbiAgICAgICAgdGhpcy5zYXZlLnBpY2t1cHNDb2xsZWN0ZWQgKz0gMTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwaWNrdXAnLCAwLjc1KTtcblxuICAgICAgICBpZiAocGsua2luZCA9PT0gJ3dpbmRfdG9rZW4nKSB7XG4gICAgICAgICAgdGhpcy5mbGlnaHQuYm9vc3RFbmVyZ3kgPSAxMDA7XG4gICAgICAgICAgdGhpcy5hY3RpdmVCdWZmcy53aW5kQm9vc3RTZWMgPSBNYXRoLm1heCh0aGlzLmFjdGl2ZUJ1ZmZzLndpbmRCb29zdFNlYywgOC41KTtcbiAgICAgICAgICB0aGlzLnNjb3JlICs9IDUwO1xuICAgICAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChzLnRvYXN0cy53aW5kVG9rZW5Hb3QsIDIuMCwgJ3dpbmQnKTtcbiAgICAgICAgfSBlbHNlIGlmIChway5raW5kID09PSAncmVwYWlyX3BhdGNoJykge1xuICAgICAgICAgIGlmIChjdXIpIGN1ci5jb25kaXRpb24gPSBNYXRoLm1pbigxMDAsIGN1ci5jb25kaXRpb24gKyAzMCk7XG4gICAgICAgICAgdGhpcy5zY29yZSArPSA0MDtcbiAgICAgICAgICB0aGlzLmh1ZC5zaG93VG9hc3Qocy50b2FzdHMucmVwYWlyUGF0Y2hHb3QsIDIuMCwgJ3JlcGFpcicpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuYWN0aXZlQnVmZnMuZnJvc3RDaGFybVNlYyA9IE1hdGgubWF4KHRoaXMuYWN0aXZlQnVmZnMuZnJvc3RDaGFybVNlYywgMTQuMCk7XG4gICAgICAgICAgaWYgKGN1ciAmJiBjdXIuZGVmLnJ1bGUgPT09ICdjaGlsbGVkX2ZydWl0Jykge1xuICAgICAgICAgICAgY3VyLmNoaWxsZWRSZW1haW5pbmcgPSBNYXRoLm1pbihjdXIuZGVmLmNoaWxsZWREdXJhdGlvblNlYywgY3VyLmNoaWxsZWRSZW1haW5pbmcgKyAxMik7XG4gICAgICAgICAgfVxuICAgICAgICAgIHRoaXMuc2NvcmUgKz0gNDU7XG4gICAgICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KHMudG9hc3RzLmZyb3N0Q2hhcm1Hb3QsIDIuMCwgJ3Nub3dmbGFrZScpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ29udHJhY3QgcnVsZXMgJiBwaWNrdXAvZGVsaXZlcnkgY2hlY2tzXG4gICAgaWYgKGN1cikge1xuICAgICAgaWYgKGN1ci5waWNrZWRVcCkge1xuICAgICAgICBjdXIucGlja3VwRWxhcHNlZFNlYyArPSBkdDtcbiAgICAgICAgaWYgKHJlcy5pblNob3J0Y3V0V2luZCB8fCByZXMuaGl0VXBkcmFmdFJpbmcpIHtcbiAgICAgICAgICBjdXIudXNlZFNob3J0Y3V0ID0gdHJ1ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChyZXMuY29sbGlkZWQpIHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2J1bXAnLCAwLjcpO1xuICAgICAgICAgIGNvbnN0IGN1c2hpb25TY2FsZSA9IHRoaXMuc2VsZWN0ZWRMb2Fkb3V0ID09PSAnY3VzaGlvbicgPyAwLjUgOiAxLjA7XG4gICAgICAgICAgaWYgKHJlcy5oaXRIYXphcmRLaW5kID09PSAnZ3VzdF9raXRlJykge1xuICAgICAgICAgICAgY3VyLmNvbmRpdGlvbiA9IE1hdGgubWF4KDI1LCBjdXIuY29uZGl0aW9uIC0gMTIgKiBjdXNoaW9uU2NhbGUpO1xuICAgICAgICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KHMudG9hc3RzLmtpdGVCdW1wLCAxLjgsICd3YXJuJyk7XG4gICAgICAgICAgfSBlbHNlIGlmIChyZXMuaGl0SGF6YXJkS2luZCA9PT0gJ3Bvc3RhbF9kcm9uZScpIHtcbiAgICAgICAgICAgIGN1ci5jb25kaXRpb24gPSBNYXRoLm1heCgyNSwgY3VyLmNvbmRpdGlvbiAtIDE0ICogY3VzaGlvblNjYWxlKTtcbiAgICAgICAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChzLnRvYXN0cy5kcm9uZUJ1bXAsIDEuOCwgJ3dhcm4nKTtcbiAgICAgICAgICB9IGVsc2UgaWYgKGN1ci5kZWYucnVsZSA9PT0gJ2ZyYWdpbGUnIHx8IGN1ci5kZWYucnVsZSA9PT0gJ2ZyYWdpbGVfZ2xhc3MnKSB7XG4gICAgICAgICAgICBjdXIuY29uZGl0aW9uID0gTWF0aC5tYXgoMjAsIGN1ci5jb25kaXRpb24gLSAyMCAqIGN1c2hpb25TY2FsZSk7XG4gICAgICAgICAgICB0aGlzLmh1ZC5zaG93VG9hc3Qocy50b2FzdHMuZnJhZ2lsZUJ1bXAsIDEuOCwgJ3dhcm4nKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY3VyLmNvbmRpdGlvbiA9IE1hdGgubWF4KDQwLCBjdXIuY29uZGl0aW9uIC0gNiAqIGN1c2hpb25TY2FsZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGN1ci5kZWYucnVsZSA9PT0gJ3dhcm0nKSB7XG4gICAgICAgICAgY3VyLndhcm1SZW1haW5pbmcgPSBNYXRoLm1heCgwLCBjdXIud2FybVJlbWFpbmluZyAtIGR0KTtcbiAgICAgICAgICBpZiAoY3VyLndhcm1SZW1haW5pbmcgPD0gMCkge1xuICAgICAgICAgICAgY3VyLmNvbmRpdGlvbiA9IE1hdGgubWF4KDMwLCBjdXIuY29uZGl0aW9uIC0gZHQgKiA1KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoY3VyLmRlZi5ydWxlID09PSAnY2hpbGxlZF9mcnVpdCcpIHtcbiAgICAgICAgICBjb25zdCBjaGlsbFJhdGUgPSB0aGlzLmFjdGl2ZUJ1ZmZzLmZyb3N0Q2hhcm1TZWMgPiAwID8gMC40NSA6IDEuMDtcbiAgICAgICAgICBjdXIuY2hpbGxlZFJlbWFpbmluZyA9IE1hdGgubWF4KDAsIGN1ci5jaGlsbGVkUmVtYWluaW5nIC0gZHQgKiBjaGlsbFJhdGUpO1xuICAgICAgICAgIGlmIChjdXIuY2hpbGxlZFJlbWFpbmluZyA8IDEyICYmIGN1ci5jaGlsbGVkUmVtYWluaW5nID4gMCAmJiB0aGlzLmNoaWxsV2FybkNvb2xkb3duIDw9IDApIHtcbiAgICAgICAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChzLnRvYXN0cy5jaGlsbGVkTG93LCAxLjgsICdzbm93Zmxha2UnKTtcbiAgICAgICAgICAgIHRoaXMuY2hpbGxXYXJuQ29vbGRvd24gPSA2LjA7XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChjdXIuY2hpbGxlZFJlbWFpbmluZyA8PSAwKSB7XG4gICAgICAgICAgICBjdXIuY29uZGl0aW9uID0gTWF0aC5tYXgoMzAsIGN1ci5jb25kaXRpb24gLSBkdCAqIDUuNSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGN1ci5kZWYucnVsZSA9PT0gJ3JhaW4nICYmIHJlcy5pblJhaW4pIHtcbiAgICAgICAgICBjb25zdCByYWluRG1nUmF0ZSA9IHRoaXMuc2VsZWN0ZWRMb2Fkb3V0ID09PSAnY2Fub3B5JyA/IDYuNSA6IDE4LjA7XG4gICAgICAgICAgY3VyLmNvbmRpdGlvbiA9IE1hdGgubWF4KDI1LCBjdXIuY29uZGl0aW9uIC0gcmFpbkRtZ1JhdGUgKiBkdCk7XG4gICAgICAgICAgaWYgKHRoaXMucmFpblRvYXN0Q29vbGRvd24gPD0gMCkge1xuICAgICAgICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KHMudG9hc3RzLnJhaW5XZXQsIDEuOCwgJ3JhaW4nKTtcbiAgICAgICAgICAgIHRoaXMucmFpblRvYXN0Q29vbGRvd24gPSAyLjg7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKHJlcy5jb2xsaWRlZCkge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2J1bXAnLCAwLjU1KTtcbiAgICAgICAgaWYgKHJlcy5oaXRIYXphcmRLaW5kID09PSAnZ3VzdF9raXRlJykge1xuICAgICAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChzLnRvYXN0cy5raXRlQnVtcCwgMS42LCAnd2FybicpO1xuICAgICAgICB9IGVsc2UgaWYgKHJlcy5oaXRIYXphcmRLaW5kID09PSAncG9zdGFsX2Ryb25lJykge1xuICAgICAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChzLnRvYXN0cy5kcm9uZUJ1bXAsIDEuNiwgJ3dhcm4nKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBDaGVjayBkb2NrIHpvbmUgZW50cnlcbiAgICAgIGNvbnN0IGRpc3QgPSB0aGlzLmZsaWdodC5wb3MuZGlzdGFuY2VUbyh0YXJnZXQucG9zKTtcbiAgICAgIGlmIChkaXN0IDwgNy40KSB7XG4gICAgICAgIGlmICghY3VyLnBpY2tlZFVwKSB7XG4gICAgICAgICAgY3VyLnBpY2tlZFVwID0gdHJ1ZTtcbiAgICAgICAgICB0aGlzLmZsaWdodC5zZXRTYWZlUG9pbnQodGFyZ2V0LnBvcywgdGhpcy5mbGlnaHQueWF3KTtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3BpY2t1cCcsIDAuNzUpO1xuICAgICAgICAgIHRoaXMudXBkYXRlQWN0aXZlTWFya2VycygpO1xuICAgICAgICAgIGNvbnN0IGRlc3ROYW1lID0gcy5pc2xhbmRzW2N1ci5kZWYuZGVsaXZlcnlJc2xhbmRdO1xuICAgICAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChzLnRvYXN0cy5waWNrZWRVcChkZXN0TmFtZSksIDIuMiwgJ3BhcmNlbCcpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIC8vIEZyYWdpbGUgR2xhc3MgY2hlY2tzIHNhZmUgbGFuZGluZyBhcHByb2FjaCBzcGVlZCFcbiAgICAgICAgICBpZiAoY3VyLmRlZi5ydWxlID09PSAnZnJhZ2lsZV9nbGFzcycgJiYgKHJlcy5hcHByb2FjaFNwZWVkID4gMTQuNSB8fCByZXMudmVydGljYWxTcGVlZCA8IC01LjUpKSB7XG4gICAgICAgICAgICBjb25zdCBnbGFzc1BlbmFsdHkgPSB0aGlzLnNlbGVjdGVkTG9hZG91dCA9PT0gJ2N1c2hpb24nID8gMTAgOiAxODtcbiAgICAgICAgICAgIGN1ci5jb25kaXRpb24gPSBNYXRoLm1heCgyNSwgY3VyLmNvbmRpdGlvbiAtIGdsYXNzUGVuYWx0eSk7XG4gICAgICAgICAgICB0aGlzLmh1ZC5zaG93VG9hc3Qocy50b2FzdHMuZ2xhc3NGYXN0QXBwcm9hY2gsIDEuOCwgJ3dhcm4nKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBjdXIuZGVsaXZlcmVkID0gdHJ1ZTtcbiAgICAgICAgICB0aGlzLmZsaWdodC5zZXRTYWZlUG9pbnQodGFyZ2V0LnBvcywgdGhpcy5mbGlnaHQueWF3KTtcbiAgICAgICAgICBjb25zdCBob3JpekVyciA9IE1hdGguaHlwb3QodGhpcy5mbGlnaHQucG9zLnggLSB0YXJnZXQucG9zLngsIHRoaXMuZmxpZ2h0LnBvcy56IC0gdGFyZ2V0LnBvcy56KTtcbiAgICAgICAgICBjb25zdCBhY2NCb251cyA9IGhvcml6RXJyIDwgMi42ID8gMTUwIDogaG9yaXpFcnIgPCA0LjggPyA5MCA6IDQwO1xuICAgICAgICAgIGN1ci5sYW5kaW5nQm9udXMgPSBhY2NCb251cztcblxuICAgICAgICAgIC8vIEV4cHJlc3MgU2F0Y2hlbCByZXdhcmRzIHNob3J0Y3V0cyBvciBicmlzayBkZWxpdmVyeSFcbiAgICAgICAgICBsZXQgc2hvcnRjdXRCb251cyA9IDA7XG4gICAgICAgICAgaWYgKGN1ci5kZWYucnVsZSA9PT0gJ2V4cHJlc3Nfc2F0Y2hlbCcgJiYgKGN1ci51c2VkU2hvcnRjdXQgfHwgY3VyLnBpY2t1cEVsYXBzZWRTZWMgPCAyNikpIHtcbiAgICAgICAgICAgIHNob3J0Y3V0Qm9udXMgPSBjdXIudXNlZFNob3J0Y3V0ID8gMjIwIDogMTUwO1xuICAgICAgICAgICAgY3VyLnNob3J0Y3V0Qm9udXMgPSBzaG9ydGN1dEJvbnVzO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGNvbnN0IGNvbmRGYWN0b3IgPSAwLjUgKyAwLjUgKiAoY3VyLmNvbmRpdGlvbiAvIDEwMCk7XG4gICAgICAgICAgY29uc3QgZWFybmVkID0gTWF0aC5yb3VuZChjdXIuZGVmLmJhc2VQb2ludHMgKiBjb25kRmFjdG9yICsgYWNjQm9udXMgKyBzaG9ydGN1dEJvbnVzKTtcbiAgICAgICAgICB0aGlzLnNjb3JlICs9IGVhcm5lZDtcbiAgICAgICAgICB0aGlzLnRvdGFsQm9udXMgKz0gYWNjQm9udXMgKyBzaG9ydGN1dEJvbnVzO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnZGVsaXZlcicsIDAuOCk7XG5cbiAgICAgICAgICBpZiAoc2hvcnRjdXRCb251cyA+IDApIHtcbiAgICAgICAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChzLnRvYXN0cy5leHByZXNzQm9udXMoc2hvcnRjdXRCb251cyksIDIuMiwgJ2JvbHQnKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY29uc3QgbXNnID0gYWNjQm9udXMgPj0gMTUwID8gcy50b2FzdHMucGVyZmVjdExhbmQoZWFybmVkKSA6IHMudG9hc3RzLmRlbGl2ZXJlZChlYXJuZWQpO1xuICAgICAgICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KG1zZywgMi4xLCBhY2NCb251cyA+PSAxNTAgPyAnc3BhcmtsZScgOiAnc3RhbXAnKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICB0aGlzLmN1cnJlbnRDb250cmFjdEluZGV4Kys7XG4gICAgICAgICAgaWYgKHRoaXMuY3VycmVudENvbnRyYWN0SW5kZXggPj0gdGhpcy5hY3RpdmVDb250cmFjdHMubGVuZ3RoKSB7XG4gICAgICAgICAgICB0aGlzLmZpbmlzaFJ1bigpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLnVwZGF0ZUFjdGl2ZU1hcmtlcnMoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmZsaWdodC51cGRhdGVDYW1lcmEodGhpcy5jYW1lcmEsIGR0LCBmYWxzZSwgdGhpcy5lbGFwc2VkKTtcbiAgICB0aGlzLmF1ZGlvLnVwZGF0ZUFtYmllbmNlKFxuICAgICAgdHJ1ZSxcbiAgICAgIE1hdGgubWluKDEsIE1hdGguYWJzKHRoaXMuZmxpZ2h0LnNwZWVkKSAvIDIyKSxcbiAgICAgIHRoaXMuZmxpZ2h0LmlzQm9vc3RpbmcsXG4gICAgICByZXMuaW5SYWluIHx8IHJlcy5pblN0b3JtQ2xvdWQsXG4gICAgICByZXMuaW5XaW5kIHx8IHJlcy5pbkZyb3N0R3VzdFxuICAgICk7XG4gICAgdGhpcy51cGRhdGVTaGFkb3dDZW50ZXIoKTtcbiAgICB0aGlzLnB1c2hIdWRTbmFwc2hvdChkdCk7XG4gICAgdGhpcy5zeW5jSGFuZGxlU3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgcHVzaEh1ZFNuYXBzaG90KGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuZmxpZ2h0KSByZXR1cm47XG4gICAgY29uc3QgbmV4dFRhcmdldCA9IHRoaXMuZ2V0Q3VycmVudFRhcmdldCgpO1xuICAgIGNvbnN0IGR4ID0gbmV4dFRhcmdldC5wb3MueCAtIHRoaXMuZmxpZ2h0LnBvcy54O1xuICAgIGNvbnN0IGR6ID0gbmV4dFRhcmdldC5wb3MueiAtIHRoaXMuZmxpZ2h0LnBvcy56O1xuICAgIGNvbnN0IGZ3ZFggPSAtTWF0aC5zaW4odGhpcy5mbGlnaHQueWF3KTtcbiAgICBjb25zdCBmd2RaID0gLU1hdGguY29zKHRoaXMuZmxpZ2h0Lnlhdyk7XG4gICAgY29uc3QgcmlnaHRYID0gTWF0aC5jb3ModGhpcy5mbGlnaHQueWF3KTtcbiAgICBjb25zdCByaWdodFogPSAtTWF0aC5zaW4odGhpcy5mbGlnaHQueWF3KTtcbiAgICBjb25zdCBmb3J3YXJkQ29tcCA9IGR4ICogZndkWCArIGR6ICogZndkWjtcbiAgICBjb25zdCByaWdodENvbXAgPSBkeCAqIHJpZ2h0WCArIGR6ICogcmlnaHRaO1xuICAgIGNvbnN0IHJlbEFuZ2xlID0gTWF0aC5hdGFuMihyaWdodENvbXAsIGZvcndhcmRDb21wKTtcblxuICAgIGNvbnN0IGRlbGl2ZXJlZENvdW50ID0gdGhpcy5hY3RpdmVDb250cmFjdHMuZmlsdGVyKChjKSA9PiBjLmRlbGl2ZXJlZCkubGVuZ3RoO1xuICAgIHRoaXMuaHVkLnVwZGF0ZUZsaWdodEh1ZCh7XG4gICAgICBkdCxcbiAgICAgIHNjb3JlOiB0aGlzLnNjb3JlLFxuICAgICAgYm9vc3RFbmVyZ3k6IHRoaXMuZmxpZ2h0LmJvb3N0RW5lcmd5LFxuICAgICAgYWN0aXZlQ29udHJhY3Q6IHRoaXMuZ2V0Q3VycmVudENvbnRyYWN0KCksXG4gICAgICBhY3RpdmVCdWZmczogdGhpcy5hY3RpdmVCdWZmcyxcbiAgICAgIGRlbGl2ZXJlZENvdW50LFxuICAgICAgdG90YWxDb250cmFjdHM6IHRoaXMuYWN0aXZlQ29udHJhY3RzLmxlbmd0aCxcbiAgICAgIHJlbEFuZ2xlUmFkOiByZWxBbmdsZSxcbiAgICAgIGRpc3RNZXRlcnM6IHRoaXMuZmxpZ2h0LnBvcy5kaXN0YW5jZVRvKG5leHRUYXJnZXQucG9zKSxcbiAgICAgIGRlbHRhWTogbmV4dFRhcmdldC5wb3MueSAtIHRoaXMuZmxpZ2h0LnBvcy55LFxuICAgICAgdGFyZ2V0TGFiZWw6IG5leHRUYXJnZXQubGFiZWwsXG4gICAgICB0YXJnZXRLaW5kOiBuZXh0VGFyZ2V0LmtpbmQsXG4gICAgICBydW5FbGFwc2VkU2VjOiB0aGlzLnJ1bkVsYXBzZWRTZWMsXG4gICAgICBzaG93VGltZXI6IHRoaXMubW9kZSA9PT0gJ3RpbWV0cmlhbCcgfHwgdGhpcy5tb2RlID09PSAnZGFpbHknLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5pc2hSdW4oKTogdm9pZCB7XG4gICAgY29uc3QgcyA9IGdldFN0cmluZ3ModGhpcy5sYW5nKTtcbiAgICBjb25zdCBhdmdDb25kID1cbiAgICAgIHRoaXMuYWN0aXZlQ29udHJhY3RzLnJlZHVjZSgoc3VtLCBjKSA9PiBzdW0gKyBjLmNvbmRpdGlvbiwgMCkgLyBNYXRoLm1heCgxLCB0aGlzLmFjdGl2ZUNvbnRyYWN0cy5sZW5ndGgpO1xuICAgIGNvbnN0IHN0YXJzID0gYXZnQ29uZCA+PSA4NSAmJiB0aGlzLnRvdGFsQm9udXMgPj0gMTQwID8gMyA6IGF2Z0NvbmQgPj0gNjUgPyAyIDogMTtcbiAgICB0aGlzLmVhcm5lZFN0YXJzID0gc3RhcnM7XG5cbiAgICBsZXQgdW5sb2NrQmFubmVyVGV4dDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gICAgaWYgKHRoaXMuaXNQcmFjdGljZVJ1bikge1xuICAgICAgdW5sb2NrQmFubmVyVGV4dCA9IHMucmVzUHJhY3RpY2VOb3RlO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCB3YXNUdFVubG9ja2VkID0gdGhpcy5zYXZlLnRpbWVUcmlhbFVubG9ja2VkO1xuICAgICAgY29uc3QgcHJldlJvdXRlcyA9IG5ldyBTZXQodGhpcy5zYXZlLnVubG9ja2VkUm91dGVzKTtcbiAgICAgIHRoaXMuc2F2ZS5ydW5zQ29tcGxldGVkICs9IDE7XG4gICAgICB0aGlzLnNhdmUuYmVzdFNjb3JlID0gTWF0aC5tYXgodGhpcy5zYXZlLmJlc3RTY29yZSwgTWF0aC5yb3VuZCh0aGlzLnNjb3JlKSk7XG4gICAgICB0aGlzLnNhdmUuYmVzdFN0YXJzID0gTWF0aC5tYXgodGhpcy5zYXZlLmJlc3RTdGFycywgc3RhcnMpO1xuICAgICAgaWYgKHRoaXMubW9kZSA9PT0gJ2RhaWx5Jykge1xuICAgICAgICB0aGlzLnNhdmUuZGFpbHlEYXRlS2V5ID0gZ2V0VG9kYXlEYXRlS2V5KCk7XG4gICAgICAgIHRoaXMuc2F2ZS5kYWlseUJlc3RTY29yZSA9IE1hdGgubWF4KHRoaXMuc2F2ZS5kYWlseUJlc3RTY29yZSwgTWF0aC5yb3VuZCh0aGlzLnNjb3JlKSk7XG4gICAgICB9XG4gICAgICBpZiAoc3RhcnMgPj0gMiB8fCB0aGlzLnNhdmUucnVuc0NvbXBsZXRlZCA+PSAxKSB7XG4gICAgICAgIHRoaXMuc2F2ZS50aW1lVHJpYWxVbmxvY2tlZCA9IHRydWU7XG4gICAgICB9XG5cbiAgICAgIC8vIFByb2dyZXNzaXZlIFYyIHJvdXRlIHVubG9ja3NcbiAgICAgIGxldCBuZXdseVVubG9ja2VkUm91dGU6IFJvdXRlR3JvdXBJZCB8IG51bGwgPSBudWxsO1xuICAgICAgY29uc3QgdW5sb2NrT3JkZXI6IFJvdXRlR3JvdXBJZFtdID0gWydpY2VtaXN0JywgJ3RodW5kZXJidW95JywgJ3N1bnNldGJlbGwnXTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdW5sb2NrT3JkZXIubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgaWYgKHRoaXMuc2F2ZS5ydW5zQ29tcGxldGVkID49IGkgKyAxICYmICFwcmV2Um91dGVzLmhhcyh1bmxvY2tPcmRlcltpXSkpIHtcbiAgICAgICAgICB0aGlzLnNhdmUudW5sb2NrZWRSb3V0ZXMucHVzaCh1bmxvY2tPcmRlcltpXSk7XG4gICAgICAgICAgbmV3bHlVbmxvY2tlZFJvdXRlID0gdW5sb2NrT3JkZXJbaV07XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKG5ld2x5VW5sb2NrZWRSb3V0ZSkge1xuICAgICAgICB1bmxvY2tCYW5uZXJUZXh0ID0gcy5yZXNVbmxvY2tSb3V0ZShzLnJvdXRlc1tuZXdseVVubG9ja2VkUm91dGVdKTtcbiAgICAgIH0gZWxzZSBpZiAoIXdhc1R0VW5sb2NrZWQgJiYgdGhpcy5zYXZlLnRpbWVUcmlhbFVubG9ja2VkKSB7XG4gICAgICAgIHVubG9ja0Jhbm5lclRleHQgPSBzLnJlc1VubG9ja1RpbWVUcmlhbDtcbiAgICAgIH1cbiAgICAgIHZvaWQgcGVyc2lzdFNhdmVEYXRhKHRoaXMuc2F2ZSk7XG4gICAgfVxuXG4gICAgdGhpcy5odWQuc2hvd1Jlc3VsdHMoe1xuICAgICAgc3RhcnMsXG4gICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgIGF2Z0NvbmRpdGlvbjogYXZnQ29uZCxcbiAgICAgIHRvdGFsQm9udXM6IHRoaXMudG90YWxCb251cyxcbiAgICAgIHVubG9ja0Jhbm5lclRleHQsXG4gICAgICBzYXZlOiB0aGlzLnNhdmUsXG4gICAgfSk7XG4gICAgdGhpcy5zZXRTY3JlZW4oJ2dhbWVvdmVyJyk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVNoYWRvd0NlbnRlcigpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuZmxpZ2h0KSByZXR1cm47XG4gICAgY29uc3QgcCA9IHRoaXMuZmxpZ2h0LnBvcztcbiAgICB0aGlzLnN1bkxpZ2h0LnRhcmdldC5wb3NpdGlvbi5zZXQocC54LCBwLnkgLSA0LCBwLnopO1xuICAgIHRoaXMuc3VuTGlnaHQucG9zaXRpb24uc2V0KHAueCArIDQ4LCBwLnkgKyA0MiwgcC56ICsgMzIpO1xuICB9XG5cbiAgcHJpdmF0ZSBsb29wID0gKHRpbWVNczogbnVtYmVyKTogdm9pZCA9PiB7XG4gICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRoaXMubG9vcCk7XG4gICAgdGhpcy50aW1lci51cGRhdGUodGltZU1zKTtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKDAuMDUsIE1hdGgubWF4KDAuMDAxLCB0aGlzLnRpbWVyLmdldERlbHRhKCkpKTtcbiAgICBpZiAoIXRoaXMucGF1c2VkKSB7XG4gICAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgICB9XG4gICAgdGhpcy5yZW5kZXJlci5yZW5kZXIodGhpcy5zY2VuZSwgdGhpcy5jYW1lcmEpO1xuICB9O1xuXG4gIHByaXZhdGUgcmVnaXN0ZXJHYW1lSGFuZGxlKCk6IHZvaWQge1xuICAgIGNvbnN0IGhhbmRsZTogR2FtZUhhbmRsZSA9IHtcbiAgICAgIHN0YXRlOiB7XG4gICAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICAgIG1vZGU6IHRoaXMubW9kZSxcbiAgICAgICAgcm91dGVHcm91cDogdGhpcy5yb3V0ZUdyb3VwLFxuICAgICAgICBpc1ByYWN0aWNlOiB0aGlzLmlzUHJhY3RpY2VSdW4sXG4gICAgICAgIGxhbmc6IHRoaXMubGFuZyxcbiAgICAgICAgcGF1c2VkOiB0aGlzLnBhdXNlZCxcbiAgICAgICAgc2NvcmU6IDAsXG4gICAgICAgIGxpdmVzOiAzLFxuICAgICAgICBzdGFyczogMCxcbiAgICAgICAgZGVsaXZlcmVkQ291bnQ6IDAsXG4gICAgICAgIHRvdGFsQ29udHJhY3RzOiAwLFxuICAgICAgICBjYXJyeWluZzogZmFsc2UsXG4gICAgICAgIGNvbmRpdGlvbjogMTAwLFxuICAgICAgICBwaWNrdXBzQ29sbGVjdGVkOiAwLFxuICAgICAgICBhY3RpdmVCdWZmczogeyB3aW5kQm9vc3RTZWM6IDAsIGZyb3N0Q2hhcm1TZWM6IDAgfSxcbiAgICAgICAgcGxheWVyOiB7IHg6IDAsIHk6IDEyLCB6OiAzNCwgeWF3OiAwLCBzcGVlZDogMCB9LFxuICAgICAgICB0YXJnZXQ6IHsgeDogMCwgeTogNy41LCB6OiAxNiwgbGFiZWw6ICcnLCBraW5kOiAnbm9uZScgfSxcbiAgICAgIH0sXG4gICAgICBzaW06IChzZWNvbmRzOiBudW1iZXIpID0+IHtcbiAgICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgLyAoMSAvIDYwKSkpO1xuICAgICAgICBjb25zdCBzdGVwRHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oc3RlcER0KTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIHBhdXNlOiAoKSA9PiB7XG4gICAgICAgIHRoaXMucGF1c2VkID0gdHJ1ZTtcbiAgICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHRoaXMuaHVkLnNldFBhdXNlT3Blbih0cnVlLCBmYWxzZSk7XG4gICAgICAgIHRoaXMuc3luY0hhbmRsZVN0YXRlKCk7XG4gICAgICB9LFxuICAgICAgcmVzdW1lOiAoKSA9PiB7XG4gICAgICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgICAgIHRoaXMuaHVkLnNldFBhdXNlT3BlbihmYWxzZSwgZmFsc2UpO1xuICAgICAgICB0aGlzLnN5bmNIYW5kbGVTdGF0ZSgpO1xuICAgICAgfSxcbiAgICAgIHNldExhbmc6IChsYW5nOiBMb2NhbGUpID0+IHtcbiAgICAgICAgdGhpcy5zZXRMYW5nKGxhbmcpO1xuICAgICAgfSxcbiAgICAgIHN0YXJ0UXVpY2tSdW46ICgpID0+IHtcbiAgICAgICAgdGhpcy5yb3V0ZUdyb3VwID0gJ2NsYXNzaWMnO1xuICAgICAgICB0aGlzLm1vZGUgPSAnZnJlZSc7XG4gICAgICAgIHRoaXMub3BlbkNvbnRyYWN0Qm9hcmQoKTtcbiAgICAgICAgdGhpcy5zdGFydEZsaWdodFJ1bigpO1xuICAgICAgfSxcbiAgICAgIHN0YXJ0Um91dGVQcmFjdGljZTogKHJvdXRlOiBSb3V0ZUdyb3VwSWQpID0+IHtcbiAgICAgICAgdGhpcy5tb2RlID0gJ3ByYWN0aWNlJztcbiAgICAgICAgdGhpcy5yb3V0ZUdyb3VwID0gcm91dGU7XG4gICAgICAgIHRoaXMub3BlbkNvbnRyYWN0Qm9hcmQoKTtcbiAgICAgICAgdGhpcy5zdGFydEZsaWdodFJ1bigpO1xuICAgICAgfSxcbiAgICAgIHNuYXBUb0N1cnJlbnRUYXJnZXQ6ICgpID0+IHtcbiAgICAgICAgaWYgKCF0aGlzLmZsaWdodCB8fCB0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHRhcmdldCA9IHRoaXMuZ2V0Q3VycmVudFRhcmdldCgpO1xuICAgICAgICBpZiAodGFyZ2V0LmtpbmQgIT09ICdub25lJykge1xuICAgICAgICAgIHRoaXMuZmxpZ2h0LnNuYXBOZWFyKHRhcmdldC5wb3MpO1xuICAgICAgICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oMSAvIDYwKTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIHNuYXBUb05lYXJlc3RQaWNrdXA6ICgpID0+IHtcbiAgICAgICAgaWYgKCF0aGlzLmZsaWdodCB8fCAhdGhpcy53b3JsZCB8fCB0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICAgIGxldCBiZXN0OiAodHlwZW9mIHRoaXMud29ybGQucGlja3VwcylbbnVtYmVyXSB8IG51bGwgPSBudWxsO1xuICAgICAgICBsZXQgYmVzdEQgPSBJbmZpbml0eTtcbiAgICAgICAgZm9yIChjb25zdCBwayBvZiB0aGlzLndvcmxkLnBpY2t1cHMpIHtcbiAgICAgICAgICBpZiAocGsuY29sbGVjdGVkKSBjb250aW51ZTtcbiAgICAgICAgICBjb25zdCBkID0gdGhpcy5mbGlnaHQucG9zLmRpc3RhbmNlVG8ocGsucG9zKTtcbiAgICAgICAgICBpZiAoZCA8IGJlc3REKSB7XG4gICAgICAgICAgICBiZXN0RCA9IGQ7XG4gICAgICAgICAgICBiZXN0ID0gcGs7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGlmIChiZXN0KSB7XG4gICAgICAgICAgdGhpcy5mbGlnaHQuc25hcE5lYXIoYmVzdC5wb3MpO1xuICAgICAgICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oMSAvIDYwKTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIHJlc3RhcnRSdW46ICgpID0+IHtcbiAgICAgICAgdGhpcy5vcGVuQ29udHJhY3RCb2FyZCgpO1xuICAgICAgICB0aGlzLnN0YXJ0RmxpZ2h0UnVuKCk7XG4gICAgICB9LFxuICAgIH07XG4gICAgd2luZG93LmdhbWUgPSBoYW5kbGU7XG4gIH1cblxuICBwcml2YXRlIHN5bmNIYW5kbGVTdGF0ZSgpOiB2b2lkIHtcbiAgICBpZiAoIXdpbmRvdy5nYW1lKSByZXR1cm47XG4gICAgY29uc3QgY3VyID0gdGhpcy5nZXRDdXJyZW50Q29udHJhY3QoKTtcbiAgICBjb25zdCB0YXJnZXQgPSB0aGlzLmdldEN1cnJlbnRUYXJnZXQoKTtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5zY3JlZW4gPSB0aGlzLnNjcmVlbjtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5tb2RlID0gdGhpcy5tb2RlO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLnJvdXRlR3JvdXAgPSB0aGlzLnJvdXRlR3JvdXA7XG4gICAgd2luZG93LmdhbWUuc3RhdGUuaXNQcmFjdGljZSA9IHRoaXMuaXNQcmFjdGljZVJ1bjtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5sYW5nID0gdGhpcy5sYW5nO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLnBhdXNlZCA9IHRoaXMucGF1c2VkO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLnNjb3JlID0gTWF0aC5yb3VuZCh0aGlzLnNjb3JlKTtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5zdGFycyA9IHRoaXMuZWFybmVkU3RhcnM7XG4gICAgd2luZG93LmdhbWUuc3RhdGUuZGVsaXZlcmVkQ291bnQgPSB0aGlzLmFjdGl2ZUNvbnRyYWN0cy5maWx0ZXIoKGMpID0+IGMuZGVsaXZlcmVkKS5sZW5ndGg7XG4gICAgd2luZG93LmdhbWUuc3RhdGUudG90YWxDb250cmFjdHMgPSB0aGlzLmFjdGl2ZUNvbnRyYWN0cy5sZW5ndGg7XG4gICAgd2luZG93LmdhbWUuc3RhdGUuY2FycnlpbmcgPSBCb29sZWFuKGN1cj8ucGlja2VkVXApO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLmNvbmRpdGlvbiA9IGN1ciA/IE1hdGgucm91bmQoY3VyLmNvbmRpdGlvbikgOiAxMDA7XG4gICAgd2luZG93LmdhbWUuc3RhdGUucGlja3Vwc0NvbGxlY3RlZCA9IHRoaXMucnVuUGlja3Vwc0NvbGxlY3RlZDtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5hY3RpdmVCdWZmcyA9IHtcbiAgICAgIHdpbmRCb29zdFNlYzogTWF0aC5yb3VuZCh0aGlzLmFjdGl2ZUJ1ZmZzLndpbmRCb29zdFNlYyAqIDEwKSAvIDEwLFxuICAgICAgZnJvc3RDaGFybVNlYzogTWF0aC5yb3VuZCh0aGlzLmFjdGl2ZUJ1ZmZzLmZyb3N0Q2hhcm1TZWMgKiAxMCkgLyAxMCxcbiAgICB9O1xuICAgIGlmICh0aGlzLmZsaWdodCkge1xuICAgICAgd2luZG93LmdhbWUuc3RhdGUucGxheWVyID0ge1xuICAgICAgICB4OiBNYXRoLnJvdW5kKHRoaXMuZmxpZ2h0LnBvcy54ICogMTAwKSAvIDEwMCxcbiAgICAgICAgeTogTWF0aC5yb3VuZCh0aGlzLmZsaWdodC5wb3MueSAqIDEwMCkgLyAxMDAsXG4gICAgICAgIHo6IE1hdGgucm91bmQodGhpcy5mbGlnaHQucG9zLnogKiAxMDApIC8gMTAwLFxuICAgICAgICB5YXc6IE1hdGgucm91bmQodGhpcy5mbGlnaHQueWF3ICogMTAwKSAvIDEwMCxcbiAgICAgICAgc3BlZWQ6IE1hdGgucm91bmQodGhpcy5mbGlnaHQuc3BlZWQgKiAxMDApIC8gMTAwLFxuICAgICAgfTtcbiAgICB9XG4gICAgd2luZG93LmdhbWUuc3RhdGUudGFyZ2V0ID0ge1xuICAgICAgeDogdGFyZ2V0LnBvcy54LFxuICAgICAgeTogdGFyZ2V0LnBvcy55LFxuICAgICAgejogdGFyZ2V0LnBvcy56LFxuICAgICAgbGFiZWw6IHRhcmdldC5sYWJlbCxcbiAgICAgIGtpbmQ6IHRhcmdldC5raW5kLFxuICAgIH07XG4gIH1cbn1cblxubmV3IENsb3VkUG9zdEdhbWUoKTtcbiIsICJpbXBvcnQgdHlwZSB7IElzbGFuZElkLCBMb2Fkb3V0SWQsIExvY2FsZSwgUGFyY2VsUnVsZSwgUGlja3VwS2luZCwgUm91dGVHcm91cElkLCBSdW5Nb2RlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IExBTkdfS0VZID0gJ2Nsb3VkX3Bvc3RfbGFuZ192Mic7XG5jb25zdCBtZW1MYW5nID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcblxuZXhwb3J0IGZ1bmN0aW9uIGxvYWRTdG9yZWRMb2NhbGUoKTogTG9jYWxlIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSB3aW5kb3cubG9jYWxTdG9yYWdlLmdldEl0ZW0oTEFOR19LRVkpO1xuICAgIGlmIChyYXcgPT09ICdlbicgfHwgcmF3ID09PSAnemgtVFcnKSByZXR1cm4gcmF3O1xuICB9IGNhdGNoIHtcbiAgICBjb25zdCBtID0gbWVtTGFuZy5nZXQoTEFOR19LRVkpO1xuICAgIGlmIChtID09PSAnZW4nIHx8IG0gPT09ICd6aC1UVycpIHJldHVybiBtO1xuICB9XG4gIHJldHVybiAnemgtVFcnO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2F2ZVN0b3JlZExvY2FsZShsYW5nOiBMb2NhbGUpOiB2b2lkIHtcbiAgbWVtTGFuZy5zZXQoTEFOR19LRVksIGxhbmcpO1xuICB0cnkge1xuICAgIHdpbmRvdy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbShMQU5HX0tFWSwgbGFuZyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIGlnbm9yZSBpbiByZXN0cmljdGVkIHNhbmRib3hcbiAgfVxufVxuXG5leHBvcnQgaW50ZXJmYWNlIFN0cmluZ3Mge1xuICBwYWdlVGl0bGU6IHN0cmluZztcbiAgZ2FtZVRpdGxlOiBzdHJpbmc7XG4gIGdhbWVTdWJ0aXRsZTogc3RyaW5nO1xuICBiZXN0TGFiZWw6IHN0cmluZztcbiAgaGVscEJ0bjogc3RyaW5nO1xuICBoZWxwQXJpYTogc3RyaW5nO1xuICBtdXRlQXJpYTogc3RyaW5nO1xuICBsYW5nQXJpYTogc3RyaW5nO1xuICBwYXVzZUFyaWE6IHN0cmluZztcbiAgc3RhcnRCdG46IHN0cmluZztcbiAgbW9kZXM6IFJlY29yZDxSdW5Nb2RlLCBzdHJpbmc+O1xuICByb3V0ZXM6IFJlY29yZDxSb3V0ZUdyb3VwSWQsIHN0cmluZz47XG4gIHJvdXRlUHJhY3RpY2VUYWc6IHN0cmluZztcbiAgcm91dGVVbmxvY2tlZFRhZzogc3RyaW5nO1xuICBpc2xhbmRzOiBSZWNvcmQ8SXNsYW5kSWQsIHN0cmluZz47XG4gIGNvbnRyYWN0czogUmVjb3JkPHN0cmluZywgc3RyaW5nPjtcbiAgcnVsZXM6IFJlY29yZDxQYXJjZWxSdWxlLCBzdHJpbmc+O1xuICBydWxlU2hvcnRIZWxwOiBSZWNvcmQ8UGFyY2VsUnVsZSwgc3RyaW5nPjtcbiAgbG9hZG91dHM6IFJlY29yZDxMb2Fkb3V0SWQsIHsgbmFtZTogc3RyaW5nOyBkZXNjOiBzdHJpbmcgfT47XG4gIHBpY2t1cHM6IFJlY29yZDxQaWNrdXBLaW5kLCB7IG5hbWU6IHN0cmluZzsgZGVzYzogc3RyaW5nIH0+O1xuICBib2FyZFRpdGxlOiBzdHJpbmc7XG4gIHJvdXRlU2VsZWN0TGFiZWw6IHN0cmluZztcbiAgY29udHJhY3RTZWxlY3RQcm9tcHQ6IHN0cmluZztcbiAgc2VsZWN0ZWRDb3VudDogKG46IG51bWJlciwgbWF4OiBudW1iZXIpID0+IHN0cmluZztcbiAgbG9hZG91dFNlbGVjdExhYmVsOiBzdHJpbmc7XG4gIGJhY2tCdG46IHN0cmluZztcbiAgbGF1bmNoQnRuOiBzdHJpbmc7XG4gIGh1ZFBpY2t1cFByZWZpeDogc3RyaW5nO1xuICBodWRQaWNrdXBUYXJnZXQ6IChpc2xhbmQ6IHN0cmluZykgPT4gc3RyaW5nO1xuICBodWREZWxpdmVyeVRhcmdldDogKGlzbGFuZDogc3RyaW5nKSA9PiBzdHJpbmc7XG4gIGh1ZERvbmU6IHN0cmluZztcbiAgaHVkQWx0VXA6IChtOiBudW1iZXIpID0+IHN0cmluZztcbiAgaHVkQWx0RG93bjogKG06IG51bWJlcikgPT4gc3RyaW5nO1xuICBodWRBbHRMZXZlbDogc3RyaW5nO1xuICBodWRTY29yZUFyaWE6IHN0cmluZztcbiAgaHVkQm9vc3RBcmlhOiBzdHJpbmc7XG4gIHBhdXNlVGl0bGU6IHN0cmluZztcbiAgcmVzdW1lQnRuOiBzdHJpbmc7XG4gIHJlY292ZXJCdG46IHN0cmluZztcbiAgc291bmRPbkxhYmVsOiBzdHJpbmc7XG4gIHNvdW5kT2ZmTGFiZWw6IHN0cmluZztcbiAgYmFja1RpdGxlQnRuOiBzdHJpbmc7XG4gIGhlbHBUaXRsZTogc3RyaW5nO1xuICBjbG9zZUFyaWE6IHN0cmluZztcbiAgaGVscEtleWJvYXJkVGl0bGU6IHN0cmluZztcbiAgaGVscFN0ZWVyOiBzdHJpbmc7XG4gIGhlbHBTdGVlcktleTogc3RyaW5nO1xuICBoZWxwQ2xpbWI6IHN0cmluZztcbiAgaGVscERlc2NlbmQ6IHN0cmluZztcbiAgaGVscEJvb3N0OiBzdHJpbmc7XG4gIGhlbHBSZWNvdmVyOiBzdHJpbmc7XG4gIGhlbHBQYXVzZTogc3RyaW5nO1xuICBoZWxwVG91Y2hUaXRsZTogc3RyaW5nO1xuICBoZWxwVG91Y2hEZXNjOiBzdHJpbmc7XG4gIGhlbHBDYXJnb1RpdGxlOiBzdHJpbmc7XG4gIGhlbHBQaWNrdXBUaXRsZTogc3RyaW5nO1xuICBoZWxwSGF6YXJkVGl0bGU6IHN0cmluZztcbiAgaGVscEhhemFyZERlc2M6IHN0cmluZztcbiAgaGVscE9rQnRuOiBzdHJpbmc7XG4gIHJlc3VsdHNUaXRsZXM6IFtzdHJpbmcsIHN0cmluZywgc3RyaW5nXTtcbiAgcmVzU2NvcmVMYmw6IHN0cmluZztcbiAgcmVzQ29uZExibDogc3RyaW5nO1xuICByZXNBY2NMYmw6IHN0cmluZztcbiAgcmVzQmVzdEZtdDogKHNjb3JlOiBudW1iZXIpID0+IHN0cmluZztcbiAgcmVzVW5sb2NrVGltZVRyaWFsOiBzdHJpbmc7XG4gIHJlc1VubG9ja1JvdXRlOiAocm91dGVOYW1lOiBzdHJpbmcpID0+IHN0cmluZztcbiAgcmVzUHJhY3RpY2VOb3RlOiBzdHJpbmc7XG4gIHJlcGxheUJ0bjogc3RyaW5nO1xuICBob21lQnRuOiBzdHJpbmc7XG4gIHRvdWNoTGFiZWxzOiB7IHVwOiBzdHJpbmc7IGRvd246IHN0cmluZzsgYm9vc3Q6IHN0cmluZzsgcmVzZXQ6IHN0cmluZyB9O1xuICB0b2FzdHM6IHtcbiAgICBzdGFydFBpY2t1cDogc3RyaW5nO1xuICAgIHJlY292ZXJlZDogc3RyaW5nO1xuICAgIHNob3J0Y3V0V2luZDogc3RyaW5nO1xuICAgIHVwZHJhZnRCb29zdDogc3RyaW5nO1xuICAgIGZyb3N0R3VzdEhpdDogc3RyaW5nO1xuICAgIGZyb3N0U2hpZWxkZWQ6IHN0cmluZztcbiAgICBzdG9ybVB1c2g6IHN0cmluZztcbiAgICBraXRlQnVtcDogc3RyaW5nO1xuICAgIGRyb25lQnVtcDogc3RyaW5nO1xuICAgIGZyYWdpbGVCdW1wOiBzdHJpbmc7XG4gICAgZ2xhc3NGYXN0QXBwcm9hY2g6IHN0cmluZztcbiAgICByYWluV2V0OiBzdHJpbmc7XG4gICAgY2hpbGxlZExvdzogc3RyaW5nO1xuICAgIHBpY2tlZFVwOiAoZGVzdDogc3RyaW5nKSA9PiBzdHJpbmc7XG4gICAgcGVyZmVjdExhbmQ6IChwdHM6IG51bWJlcikgPT4gc3RyaW5nO1xuICAgIGRlbGl2ZXJlZDogKHB0czogbnVtYmVyKSA9PiBzdHJpbmc7XG4gICAgZXhwcmVzc0JvbnVzOiAoYm9udXM6IG51bWJlcikgPT4gc3RyaW5nO1xuICAgIHdpbmRUb2tlbkdvdDogc3RyaW5nO1xuICAgIHJlcGFpclBhdGNoR290OiBzdHJpbmc7XG4gICAgZnJvc3RDaGFybUdvdDogc3RyaW5nO1xuICB9O1xufVxuXG5jb25zdCBaSF9UVzogU3RyaW5ncyA9IHtcbiAgcGFnZVRpdGxlOiAnXHU5NkYyXHU0RTBBXHU5MEY1XHU1REVFJyxcbiAgZ2FtZVRpdGxlOiAnXHU5NkYyXHU0RTBBXHU5MEY1XHU1REVFJyxcbiAgZ2FtZVN1YnRpdGxlOiAnXHU1OTI5XHU3QTdBXHU1Q0Y2XHU1REJDXHU1RkVCXHU5MDVFJyxcbiAgYmVzdExhYmVsOiAnXHU2NzAwXHU0RjczJyxcbiAgaGVscEJ0bjogJ1x1OEFBQVx1NjYwRScsXG4gIGhlbHBBcmlhOiAnXHU5OERCXHU4ODRDXHU2NENEXHU0RjVDXHU4QUFBXHU2NjBFJyxcbiAgbXV0ZUFyaWE6ICdcdTUyMDdcdTYzREJcdTk3RjNcdTY1NDgnLFxuICBsYW5nQXJpYTogJ1x1NTIwN1x1NjNEQlx1OEE5RVx1OEEwMCBcdTRFMkRcdTY1ODdcdTYyMTZcdTgyRjFcdTY1ODcnLFxuICBwYXVzZUFyaWE6ICdcdTY2QUJcdTUwNUNcdTkwNzhcdTU1QUUnLFxuICBzdGFydEJ0bjogJ1x1OEQ3N1x1OThEQlx1NkQzRVx1OTAwMScsXG4gIG1vZGVzOiB7XG4gICAgZnJlZTogJ1x1ODFFQVx1NzUzMVx1ODIyQVx1N0REQScsXG4gICAgZGFpbHk6ICdcdTZCQ0ZcdTY1RTVcdTgyMkFcdTdEREEnLFxuICAgIHRpbWV0cmlhbDogJ1x1OTY1MFx1NjY0Mlx1NjMxMVx1NjIzMCcsXG4gICAgcHJhY3RpY2U6ICdcdTY1QjBcdTVDRjZcdTdERjRcdTdGRDInLFxuICB9LFxuICByb3V0ZXM6IHtcbiAgICBjbGFzc2ljOiAnXHU3RDkzXHU1MTc4XHU3RkE0XHU1Q0Y2JyxcbiAgICBpY2VtaXN0OiAnXHU1MUIwXHU5NzI3XHU1Q0ZEXHU4QzM3JyxcbiAgICB0aHVuZGVyYnVveTogJ1x1OTZGN1x1NkQ2RVx1NkExOVx1NkUyRicsXG4gICAgc3Vuc2V0YmVsbDogJ1x1NjVFNVx1ODQzRFx1OTQxOFx1NTcxMicsXG4gIH0sXG4gIHJvdXRlUHJhY3RpY2VUYWc6ICdcdTdERjRcdTdGRDInLFxuICByb3V0ZVVubG9ja2VkVGFnOiAnXHU1REYyXHU4OUUzXHU5Mzk2JyxcbiAgaXNsYW5kczoge1xuICAgIHdpbmRtaWxsOiAnXHU5OEE4XHU4RUNBXHU2OEFGXHU3NTMwJyxcbiAgICBncmVlbmhvdXNlOiAnXHU2RUFCXHU1QkE0XHU2NzlDXHU1NzEyJyxcbiAgICBoYXJib3I6ICdcdTg1Q0RcdTcxQzhcdTZFMkZcdTcwNjMnLFxuICAgIGljZW1pc3Q6ICdcdTUxQjBcdTk3MjdcdTVDRkRcdThDMzcnLFxuICAgIHRodW5kZXJidW95OiAnXHU5NkY3XHU2RDZFXHU2QTE5XHU2RTJGJyxcbiAgICBzdW5zZXRiZWxsOiAnXHU2NUU1XHU4NDNEXHU5NDE4XHU1NzEyJyxcbiAgfSxcbiAgY29udHJhY3RzOiB7XG4gICAgY190ZWFjdXA6ICdcdTk2NzZcdTkxQzlcdTgzMzZcdTUxNzdcdTdENDQnLFxuICAgIGNfYmVudG86ICdcdTg3MUNcdTY3RDFcdTcxQjFcdTZFNkZcdTdDNDMnLFxuICAgIGNfbGV0dGVyOiAnXHU4NUNEXHU3MUM4XHU2RDc3XHU2RTJGXHU0RkUxXHU3QjhCJyxcbiAgICBjX2phbTogJ1x1Njc5Q1x1NTcxMlx1NzQwOVx1NzQ4M1x1Njc5Q1x1OTFBQycsXG4gICAgY19pY2VfZnJ1aXQ6ICdcdTk2RUFcdThDMzdcdTUxQjdcdTg1Q0ZcdTlCQUVcdTY3OUMnLFxuICAgIGNfaWNlX2NyYXRlOiAnXHU1MUIwXHU1MzlGXHU4RDg1XHU1OTI3XHU2NzI4XHU3QkIxJyxcbiAgICBjX2J1b3lfZ2xhc3M6ICdcdTZFMkZcdTcwNjNcdTU0MzlcdTg4RkRcdTczQkJcdTc0ODMnLFxuICAgIGNfYnVveV9leHByZXNzOiAnXHU5NkY3XHU2RTJGXHU2MDI1XHU0RUY2XHU5MEY1XHU4ODhCJyxcbiAgICBjX2JlbGxfZ2xhc3M6ICdcdTk0MThcdTU3MTJcdTVGNjlcdTdFNkFcdTc0MDlcdTc0ODMnLFxuICAgIGNfYmVsbF9leHByZXNzOiAnXHU2NUU1XHU4NDNEXHU1MkEwXHU2MDI1XHU0RkUxXHU4ODhCJyxcbiAgfSxcbiAgcnVsZXM6IHtcbiAgICBmcmFnaWxlOiAnXHU2NjEzXHU3ODhFXHU1RTczXHU3QTY5JyxcbiAgICB3YXJtOiAnXHU5NjUwXHU2NjQyXHU0RkREXHU2RUFCJyxcbiAgICByYWluOiAnXHU5NjMyXHU5NkU4XHU1MzA1XHU4OEY5JyxcbiAgICBvdmVyc2l6ZTogJ1x1OEQ4NVx1NTkyN1x1NTMwNVx1ODhGOScsXG4gICAgZnJhZ2lsZV9nbGFzczogJ1x1NjYxM1x1Nzg4RVx1NzNCQlx1NzQ4MycsXG4gICAgY2hpbGxlZF9mcnVpdDogJ1x1NTFCN1x1ODVDRlx1OUJBRVx1Njc5QycsXG4gICAgZXhwcmVzc19zYXRjaGVsOiAnXHU2MDI1XHU0RUY2XHU5MEY1XHU4ODhCJyxcbiAgfSxcbiAgcnVsZVNob3J0SGVscDoge1xuICAgIGZyYWdpbGU6ICdcdTY2MTNcdTc4OEVcdTVFNzNcdTdBNjlcdUZGMUFcdTkwN0ZcdTUxNERcdTc4QjBcdTY0OUVcdTU4NTRcdTUzRjAnLFxuICAgIHdhcm06ICdcdTk2NTBcdTY2NDJcdTRGRERcdTZFQUJcdUZGMUFcdTk4MDZcdTk4QThcdTUyQTBcdTkwMUZcdTc2RTFcdTVGRUJcdTkwMDFcdTkwNTQnLFxuICAgIHJhaW46ICdcdTk2MzJcdTk2RThcdTUzMDVcdTg4RjlcdUZGMUFcdTdFNUVcdTk1OEJcdTcwQ0ZcdTk2RjJcdTk2RThcdTUzNDAnLFxuICAgIG92ZXJzaXplOiAnXHU4RDg1XHU1OTI3XHU1MzA1XHU4OEY5XHVGRjFBXHU4RjQ5XHU1NDExXHU2MTYzXHU2MDI3XHU4RjAzXHU5MUNEXHVGRjBDXHU2M0QwXHU2NUU5XHU4RjQ5XHU1RjRFJyxcbiAgICBmcmFnaWxlX2dsYXNzOiAnXHU2NjEzXHU3ODhFXHU3M0JCXHU3NDgzXHVGRjFBXHU2RTFCXHU5MDFGXHU3REU5XHU5NjREXHU2Q0NBXHU2RTJGXHU2MjREXHU0RTBEXHU1M0Q3XHU2NDBEJyxcbiAgICBjaGlsbGVkX2ZydWl0OiAnXHU1MUI3XHU4NUNGXHU5QkFFXHU2NzlDXHVGRjFBXHU5NjQ0XHU1MDEyXHU2NTc4XHU4QTA4XHU2NjQyXHVGRjBDXHU1MUIwXHU5NzFDXHU4Qjc3XHU3QjI2XHU1M0VGXHU2RTFCXHU3REU5JyxcbiAgICBleHByZXNzX3NhdGNoZWw6ICdcdTYwMjVcdTRFRjZcdTkwRjVcdTg4OEJcdUZGMUFcdTU1ODRcdTc1MjhcdTk4MDZcdTk4QThcdTgyMDdcdTRFMEFcdTUzNDdcdTc0QjBcdTRFQUJcdTYzNzdcdTVGOTFcdTUyQTBcdTUyMDYnLFxuICB9LFxuICBsb2Fkb3V0czoge1xuICAgIGN1c2hpb246IHsgbmFtZTogJ1x1N0Y4QVx1NkJEQlx1OTA3Rlx1OTcwNycsIGRlc2M6ICdcdTc4QjBcdTY0OUVcdTZFMUJcdTUzNEFcdTMwRkJcdTY3RDRcdTk4MDZcdTZDQ0FcdTZFMkYnIH0sXG4gICAgdHVyYm86IHsgbmFtZTogJ1x1OTZEOVx1ODQ0OVx1NkUyNlx1OEYyQScsIGRlc2M6ICdcdTUyQTBcdTkwMUZcdTY2RjRcdTVGRUJcdTMwRkJcdTUxNDVcdTgwRkRcdTYzRDBcdTUzNDcnIH0sXG4gICAgY2Fub3B5OiB7IG5hbWU6ICdcdTk2MzJcdTk2RThcdTU5MjlcdTVFNTUnLCBkZXNjOiAnXHU5NkU4XHU5NkYyXHU2RTFCXHU1MEI3XHUzMEZCXHU0RkREXHU2RUFCXHU1RUY2XHU5NTc3JyB9LFxuICB9LFxuICBwaWNrdXBzOiB7XG4gICAgd2luZF90b2tlbjogeyBuYW1lOiAnXHU5OEE4XHU0RTRCXHU1RkJEXHU3QUUwJywgZGVzYzogJ1x1ODhEQ1x1NkVGRlx1NTJBMFx1OTAxRlx1NEUyNlx1NzM3Mlx1NUY5N1x1OTgwNlx1OThBOFx1NTJBMFx1OTAxRicgfSxcbiAgICByZXBhaXJfcGF0Y2g6IHsgbmFtZTogJ1x1NEZFRVx1ODhEQ1x1OENCQ1x1NzI0NycsIGRlc2M6ICdcdTU2REVcdTVGQTlcdTUzMDVcdTg4RjlcdTVCOENcdTU5N0RcdTVFQTYgKzMwJScgfSxcbiAgICBmcm9zdF9jaGFybTogeyBuYW1lOiAnXHU1MUIwXHU5NzFDXHU4Qjc3XHU3QjI2JywgZGVzYzogJ1x1NjJCNVx1NzlBNlx1NUJEMlx1OThBOFx1OTY2M1x1OThBOFx1NEUyNlx1NkUxQlx1N0RFOVx1NTFCN1x1ODVDRlx1NTAxMlx1NjU3OCcgfSxcbiAgfSxcbiAgYm9hcmRUaXRsZTogJ1x1NkQzRVx1OTAwMVx1NTlENFx1OEExN1x1Njc3RicsXG4gIHJvdXRlU2VsZWN0TGFiZWw6ICdcdTkwNzhcdTY0QzdcdTgyMkFcdTdEREFcdUZGMDhcdTY1QjBcdTVDRjZcdTY3MkFcdTg5RTNcdTkzOTZcdTRFQTZcdTUzRUZcdTc2RjRcdTYzQTVcdTdERjRcdTdGRDJcdUZGMDknLFxuICBjb250cmFjdFNlbGVjdFByb21wdDogJ1x1OTA3OFx1NjRDNyAyXHUyMDEzMyBcdTRFRjZcdTUzMDVcdTg4RjknLFxuICBzZWxlY3RlZENvdW50OiAobiwgbWF4KSA9PiBgXHU1REYyXHU5MDc4ICR7bn0gLyAke21heH1gLFxuICBsb2Fkb3V0U2VsZWN0TGFiZWw6ICdcdTk4REJcdTgyNDdcdTg4RERcdTUwOTlcdUZGMDhcdTkwNzggMSBcdTk4MDVcdUZGMDknLFxuICBiYWNrQnRuOiAnXHU4RkQ0XHU1NkRFJyxcbiAgbGF1bmNoQnRuOiAnXHU1MUZBXHU3NjdDXHU4RDc3XHU5OERCJyxcbiAgaHVkUGlja3VwUHJlZml4OiAnXHU1M0Q2XHU0RUY2XHVGRjFBJyxcbiAgaHVkUGlja3VwVGFyZ2V0OiAoaXNsKSA9PiBgJHtpc2x9IFx1NTNENlx1NEVGNmAsXG4gIGh1ZERlbGl2ZXJ5VGFyZ2V0OiAoaXNsKSA9PiBgJHtpc2x9IFx1NkQzRVx1OTAwMWAsXG4gIGh1ZERvbmU6ICdcdTVCOENcdTYyMTAnLFxuICBodWRBbHRVcDogKG0pID0+IGBcdTI1QjIgXHU0RTBBXHU1MzQ3ICR7bX1tYCxcbiAgaHVkQWx0RG93bjogKG0pID0+IGBcdTI1QkMgXHU0RTBCXHU5NjREICR7bX1tYCxcbiAgaHVkQWx0TGV2ZWw6ICdcdTI1Q0YgXHU2QzM0XHU1RTczJyxcbiAgaHVkU2NvcmVBcmlhOiAnXHU3NkVFXHU1MjREXHU1MjA2XHU2NTc4JyxcbiAgaHVkQm9vc3RBcmlhOiAnXHU1Njc0XHU1QzA0XHU4MEZEXHU5MUNGJyxcbiAgcGF1c2VUaXRsZTogJ1x1ODIyQVx1N0EwQlx1NjZBQlx1NTA1QycsXG4gIHJlc3VtZUJ0bjogJ1x1N0U3Q1x1N0U4Q1x1OThEQlx1ODg0QycsXG4gIHJlY292ZXJCdG46ICdcdTVCODlcdTUxNjhcdTU2REVcdTZCNjMgKFIpJyxcbiAgc291bmRPbkxhYmVsOiAnXHU5N0YzXHU2NTQ4XHVGRjFBXHU5NThCXHU1NTVGJyxcbiAgc291bmRPZmZMYWJlbDogJ1x1OTdGM1x1NjU0OFx1RkYxQVx1OTc1Q1x1OTdGMycsXG4gIGJhY2tUaXRsZUJ0bjogJ1x1OEZENFx1NTZERVx1NEUzQlx1NzU2Qlx1OTc2MicsXG4gIGhlbHBUaXRsZTogJ1x1OThEQlx1ODg0Q1x1NjRDRFx1NEY1Q1x1OEFBQVx1NjYwRScsXG4gIGNsb3NlQXJpYTogJ1x1OTVEQ1x1OTU4OVx1ODk5Nlx1N0E5NycsXG4gIGhlbHBLZXlib2FyZFRpdGxlOiAnXHU5Mzc1XHU3NkU0XHU2NENEXHU0RjVDJyxcbiAgaGVscFN0ZWVyOiAnXHU4RjQ5XHU1NDExXHU4MjA3XHU2M0E4XHU5MDMyJyxcbiAgaGVscFN0ZWVyS2V5OiAnV0FTRCAvIFx1NjVCOVx1NTQxMVx1OTM3NScsXG4gIGhlbHBDbGltYjogJ1x1NzIyQ1x1NTM0N1x1OUFEOFx1NUVBNicsXG4gIGhlbHBEZXNjZW5kOiAnXHU0RTBCXHU5NjREXHU5QUQ4XHU1RUE2JyxcbiAgaGVscEJvb3N0OiAnXHU1Njc0XHU1QzA0XHU1MkEwXHU5MDFGJyxcbiAgaGVscFJlY292ZXI6ICdcdTVCODlcdTUxNjhcdTU2REVcdTZCNjMnLFxuICBoZWxwUGF1c2U6ICdcdTY2QUJcdTUwNUNcdTkwNzhcdTU1QUUnLFxuICBoZWxwVG91Y2hUaXRsZTogJ1x1ODlGOFx1NjNBN1x1NjRDRFx1NEY1QycsXG4gIGhlbHBUb3VjaERlc2M6ICdcdTVERTZcdTRFMEJcdTY1QjlcdTU0MTFcdTkzNzVcdThGNDlcdTU0MTFcdTYzQThcdTkwMzJcdUZGMENcdTUzRjNcdTRFMEJcdTYzMDlcdTkzNzVcdTcyMkNcdTUzNDdcdTMwMDFcdTRFMEJcdTk2NERcdTgyMDdcdTUyQTBcdTkwMUZcdUZGMUJcdTUzRjNcdTRFMEFcdTg5RDJcdTUzRUZcdTY2QUJcdTUwNUNcdTMwMDFcdTUyMDdcdTYzREJcdThBOUVcdThBMDBcdTgyMDdcdTk3RjNcdTY1NDhcdTMwMDInLFxuICBoZWxwQ2FyZ29UaXRsZTogJ1x1NTMwNVx1ODhGOVx1N0EyRVx1OTg1RScsXG4gIGhlbHBQaWNrdXBUaXRsZTogJ1x1N0E3QVx1NEUyRFx1OTA1M1x1NTE3NycsXG4gIGhlbHBIYXphcmRUaXRsZTogJ1x1NTkyOVx1N0E3QVx1NzUxRlx1NjE0Qlx1ODIwN1x1OTY5Q1x1NzkxOScsXG4gIGhlbHBIYXphcmREZXNjOiAnXHU1M0NCXHU1NTg0XHU5NkYyXHU5REQ3XHU2NzAzXHU1RjE1XHU1QzBFXHU4MjJBXHU5MDUzXHVGRjFCXHU5MDdGXHU5NThCXHU2NEZBXHU3NkVBXHU3Njg0XHU5NjYzXHU5OEE4XHU5OEE4XHU3QjhGXHUzMDAxXHU1REUxXHU5MDhGXHU1OTMxXHU2M0E3XHU5MEY1XHU2NTNGXHU3MTIxXHU0RUJBXHU2QTVGXHUzMDAxXHU3OUZCXHU1MkQ1XHU1QkQyXHU5OEE4XHU4MjA3XHU5NkY3XHU5NkYyXHU5NjYzXHU5OEE4XHUzMDAyJyxcbiAgaGVscE9rQnRuOiAnXHU3N0U1XHU5MDUzXHU0RTg2JyxcbiAgcmVzdWx0c1RpdGxlczogWydcdTk4MDZcdTUyMjlcdTkwMDFcdTkwNTRcdTUzMDVcdTg4RjlcdUZGMDEnLCAnXHU2RDNFXHU5MDAxXHU1NzEzXHU2RUZGXHU1QjhDXHU2MjEwXHVGRjAxJywgJ1x1NzM4Qlx1NzI0Q1x1OTZGMlx1NEUwQVx1OTBGNVx1NURFRVx1RkYwMSddLFxuICByZXNTY29yZUxibDogJ1x1NjcyQ1x1NkIyMVx1NUY5N1x1NTIwNicsXG4gIHJlc0NvbmRMYmw6ICdcdTUzMDVcdTg4RjlcdTVCOENcdTU5N0QnLFxuICByZXNBY2NMYmw6ICdcdTg0NTdcdTk2NzhcdTgyMDdcdTYzNzdcdTVGOTEnLFxuICByZXNCZXN0Rm10OiAoc2NvcmUpID0+IGBcdTY3MDBcdTlBRDhcdTdEMDBcdTkzMDRcdUZGMUEke3Njb3JlfSBcdTUyMDZgLFxuICByZXNVbmxvY2tUaW1lVHJpYWw6ICdcdTVERjJcdTg5RTNcdTkzOTZcdTMwMENcdTk2NTBcdTY2NDJcdTYzMTFcdTYyMzBcdTMwMERcdTZBMjFcdTVGMEZcdUZGMDEnLFxuICByZXNVbmxvY2tSb3V0ZTogKHJvdXRlTmFtZSkgPT4gYFx1NURGMlx1ODlFM1x1OTM5Nlx1NkI2M1x1NUYwRlx1ODIyQVx1N0REQVx1MzAwQyR7cm91dGVOYW1lfVx1MzAwRFx1RkYwMWAsXG4gIHJlc1ByYWN0aWNlTm90ZTogJ1x1N0RGNFx1N0ZEMlx1ODIyQVx1N0EwQlx1NUI4Q1x1NjIxMFx1RkYwMVx1NUI4Q1x1NjIxMFx1NkI2M1x1NUYwRlx1ODIyQVx1N0REQVx1NTNFRlx1ODlFM1x1OTM5Nlx1NjI0MFx1NjcwOVx1NjVCMFx1NUNGNlx1OTAzMlx1NUVBNlx1MzAwMicsXG4gIHJlcGxheUJ0bjogJ1x1NTE4RFx1OThEQlx1NEUwMFx1OEQ5RicsXG4gIGhvbWVCdG46ICdcdTRFM0JcdTc1NkJcdTk3NjInLFxuICB0b3VjaExhYmVsczogeyB1cDogJ1x1NEUwQVx1NTM0NycsIGRvd246ICdcdTRFMEJcdTk2NEQnLCBib29zdDogJ1x1NTJBMFx1OTAxRicsIHJlc2V0OiAnXHU1NkRFXHU2QjYzJyB9LFxuICB0b2FzdHM6IHtcbiAgICBzdGFydFBpY2t1cDogJ1x1OThEQlx1NUY4MFx1OTFEMVx1ODI3Mlx1NTNENlx1NEVGNlx1NzRCMFx1OTgxOFx1NTNENlx1NTMwNVx1ODhGOVx1RkYwMScsXG4gICAgcmVjb3ZlcmVkOiAnXHU1REYyXHU1Qjg5XHU1MTY4XHU1NkRFXHU2QjYzXHU4MjJBXHU1NDExJyxcbiAgICBzaG9ydGN1dFdpbmQ6ICdcdTk4MDZcdTk4QThcdTYzNzdcdTVGOTFcdTUyQTBcdTkwMUZcdUZGMDEnLFxuICAgIHVwZHJhZnRCb29zdDogJ1x1NEUwQVx1NTM0N1x1NkMyM1x1NkQ0MVx1NzRCMFx1NjNBOFx1OTAzMlx1RkYwMScsXG4gICAgZnJvc3RHdXN0SGl0OiAnXHU5MDZEXHU5MDQ3XHU1MUIwXHU5NzI3XHU5NjYzXHU5OEE4XHVGRjAxJyxcbiAgICBmcm9zdFNoaWVsZGVkOiAnXHU1MUIwXHU5NzFDXHU4Qjc3XHU3QjI2XHU2NENCXHU0RTBCXHU1QkQyXHU5OEE4XHVGRjAxJyxcbiAgICBzdG9ybVB1c2g6ICdcdTk2RjdcdTk2RjJcdTZDMjNcdTZENDFcdTYzQThcdTY0RTBcdUZGMENcdTdBNjlcdTRGNEZcdTgyMkFcdTU0MTFcdUZGMDEnLFxuICAgIGtpdGVCdW1wOiAnXHU2NDlFXHU1MjMwXHU5NjYzXHU5OEE4XHU5OEE4XHU3QjhGXHVGRjAxJyxcbiAgICBkcm9uZUJ1bXA6ICdcdTY0OUVcdTUyMzBcdTU5MzFcdTYzQTdcdTcxMjFcdTRFQkFcdTZBNUZcdUZGMDEnLFxuICAgIGZyYWdpbGVCdW1wOiAnXHU2NjEzXHU3ODhFXHU1MzA1XHU4OEY5XHU3OEIwXHU2NDlFXHVGRjAxXHU4QUNCXHU1RTczXHU3QTY5XHU5OERCXHU4ODRDJyxcbiAgICBnbGFzc0Zhc3RBcHByb2FjaDogJ1x1NjYxM1x1Nzg4RVx1NzNCQlx1NzQ4M1x1OTAzMlx1NTgzNFx1NTkyQVx1NUZFQlx1RkYwMVx1OEFDQlx1NkUxQlx1OTAxRlx1N0RFOVx1OTY0RCcsXG4gICAgcmFpbldldDogJ1x1OTYzMlx1OTZFOFx1NTMwNVx1ODhGOVx1NkRDQlx1NkZENVx1NEUyRFx1RkYwMVx1NUZFQlx1N0U1RVx1OTU4Qlx1OTZFOFx1OTZGMicsXG4gICAgY2hpbGxlZExvdzogJ1x1NTFCN1x1ODVDRlx1OUJBRVx1Njc5Q1x1NUZFQlx1OTAwMFx1NTFCMFx1NEU4Nlx1RkYwMScsXG4gICAgcGlja2VkVXA6IChkZXN0KSA9PiBgXHU1REYyXHU1M0Q2XHU0RUY2XHVGRjAxXHU5OERCXHU1RjgwICR7ZGVzdH1gLFxuICAgIHBlcmZlY3RMYW5kOiAocHRzKSA9PiBgXHU1QjhDXHU3RjhFXHU4NDU3XHU5Njc4ICske3B0c31gLFxuICAgIGRlbGl2ZXJlZDogKHB0cykgPT4gYFx1NjIxMFx1NTI5Rlx1NkQzRVx1OTAwMSArJHtwdHN9YCxcbiAgICBleHByZXNzQm9udXM6IChib251cykgPT4gYFx1NjAyNVx1NEVGNlx1NjM3N1x1NUY5MVx1NTJBMFx1NTIwNiArJHtib251c31gLFxuICAgIHdpbmRUb2tlbkdvdDogJ1x1OThBOFx1NEU0Qlx1NUZCRFx1N0FFMFx1RkYxQVx1OTgwNlx1OThBOFx1NTJBMFx1OTAxRlx1RkYwMScsXG4gICAgcmVwYWlyUGF0Y2hHb3Q6ICdcdTRGRUVcdTg4RENcdThDQkNcdTcyNDdcdUZGMUFcdTVCOENcdTU5N0RcdTVFQTYgKzMwJScsXG4gICAgZnJvc3RDaGFybUdvdDogJ1x1NTFCMFx1OTcxQ1x1OEI3N1x1N0IyNlx1RkYxQVx1NjI5N1x1NUJEMlx1ODIwN1x1NEZERFx1OUJBRVx1RkYwMScsXG4gIH0sXG59O1xuXG5jb25zdCBFTjogU3RyaW5ncyA9IHtcbiAgcGFnZVRpdGxlOiAnQ2xvdWQgUG9zdCcsXG4gIGdhbWVUaXRsZTogJ0Nsb3VkIFBvc3QnLFxuICBnYW1lU3VidGl0bGU6ICdTa3kgSXNsYW5kIENvdXJpZXInLFxuICBiZXN0TGFiZWw6ICdCZXN0JyxcbiAgaGVscEJ0bjogJ0hlbHAnLFxuICBoZWxwQXJpYTogJ0ZsaWdodCBDb250cm9scyAmIEhlbHAnLFxuICBtdXRlQXJpYTogJ1RvZ2dsZSBBdWRpbycsXG4gIGxhbmdBcmlhOiAnU3dpdGNoIExhbmd1YWdlIENoaW5lc2Ugb3IgRW5nbGlzaCcsXG4gIHBhdXNlQXJpYTogJ1BhdXNlIE1lbnUnLFxuICBzdGFydEJ0bjogJ1Rha2UgT2ZmJyxcbiAgbW9kZXM6IHtcbiAgICBmcmVlOiAnRnJlZSBGbGlnaHQnLFxuICAgIGRhaWx5OiAnRGFpbHkgUm91dGUnLFxuICAgIHRpbWV0cmlhbDogJ1RpbWUgVHJpYWwnLFxuICAgIHByYWN0aWNlOiAnUHJhY3RpY2UnLFxuICB9LFxuICByb3V0ZXM6IHtcbiAgICBjbGFzc2ljOiAnQ2xhc3NpYyBJc2xlcycsXG4gICAgaWNlbWlzdDogJ0ljZS1NaXN0IEdvcmdlJyxcbiAgICB0aHVuZGVyYnVveTogJ1RodW5kZXIgQnVveSBIYXJib3InLFxuICAgIHN1bnNldGJlbGw6ICdTdW5zZXQgQmVsbCBHYXJkZW5zJyxcbiAgfSxcbiAgcm91dGVQcmFjdGljZVRhZzogJ1ByYWN0aWNlJyxcbiAgcm91dGVVbmxvY2tlZFRhZzogJ1VubG9ja2VkJyxcbiAgaXNsYW5kczoge1xuICAgIHdpbmRtaWxsOiAnV2luZG1pbGwgVGVycmFjZXMnLFxuICAgIGdyZWVuaG91c2U6ICdHcmVlbmhvdXNlIE9yY2hhcmRzJyxcbiAgICBoYXJib3I6ICdCbHVlIExhbnRlcm4gSGFyYm9yJyxcbiAgICBpY2VtaXN0OiAnSWNlLU1pc3QgR29yZ2UnLFxuICAgIHRodW5kZXJidW95OiAnVGh1bmRlciBCdW95IEhhcmJvcicsXG4gICAgc3Vuc2V0YmVsbDogJ1N1bnNldCBCZWxsIEdhcmRlbnMnLFxuICB9LFxuICBjb250cmFjdHM6IHtcbiAgICBjX3RlYWN1cDogJ0dsYXplZCBUZWEgU2V0JyxcbiAgICBjX2JlbnRvOiAnQ2l0cnVzIFdhcm0gQmVudG8nLFxuICAgIGNfbGV0dGVyOiAnSGFyYm9yIFBvc3QgTGV0dGVycycsXG4gICAgY19qYW06ICdPcmNoYXJkIEdsYXNzIEphbScsXG4gICAgY19pY2VfZnJ1aXQ6ICdHb3JnZSBDaGlsbGVkIEZydWl0JyxcbiAgICBjX2ljZV9jcmF0ZTogJ0dsYWNpZXIgT3ZlcnNpemUgQ3JhdGUnLFxuICAgIGNfYnVveV9nbGFzczogJ0hhcmJvciBCbG93biBHbGFzcycsXG4gICAgY19idW95X2V4cHJlc3M6ICdTdG9ybSBFeHByZXNzIFNhdGNoZWwnLFxuICAgIGNfYmVsbF9nbGFzczogJ0JlbGwgUGFpbnRlZCBHbGFzcycsXG4gICAgY19iZWxsX2V4cHJlc3M6ICdTdW5zZXQgRXhwcmVzcyBNYWlsJyxcbiAgfSxcbiAgcnVsZXM6IHtcbiAgICBmcmFnaWxlOiAnRnJhZ2lsZScsXG4gICAgd2FybTogJ0tlZXAgV2FybScsXG4gICAgcmFpbjogJ1JhaW5wcm9vZicsXG4gICAgb3ZlcnNpemU6ICdPdmVyc2l6ZScsXG4gICAgZnJhZ2lsZV9nbGFzczogJ0ZyYWdpbGUgR2xhc3MnLFxuICAgIGNoaWxsZWRfZnJ1aXQ6ICdDaGlsbGVkIEZydWl0JyxcbiAgICBleHByZXNzX3NhdGNoZWw6ICdFeHByZXNzIFNhdGNoZWwnLFxuICB9LFxuICBydWxlU2hvcnRIZWxwOiB7XG4gICAgZnJhZ2lsZTogJ0ZyYWdpbGU6IEF2b2lkIGJ1bXBpbmcgdG93ZXJzJyxcbiAgICB3YXJtOiAnS2VlcCBXYXJtOiBSaWRlIHRhaWx3aW5kcyB0byBkZWxpdmVyIGhvdCcsXG4gICAgcmFpbjogJ1JhaW5wcm9vZjogU3RlZXIgY2xlYXIgb2YgcmFpbiBjbG91ZHMnLFxuICAgIG92ZXJzaXplOiAnT3ZlcnNpemU6IEhlYXZpZXIgdHVybiBpbmVydGlhIFx1MjAxNCBiYW5rIGVhcmx5JyxcbiAgICBmcmFnaWxlX2dsYXNzOiAnRnJhZ2lsZSBHbGFzczogU2xvdyBnZW50bGUgbGFuZGluZyBhcHByb2FjaCcsXG4gICAgY2hpbGxlZF9mcnVpdDogJ0NoaWxsZWQgRnJ1aXQ6IENvdW50ZG93biB0aW1lcjsgRnJvc3QgQ2hhcm0gc2xvd3MgaXQnLFxuICAgIGV4cHJlc3Nfc2F0Y2hlbDogJ0V4cHJlc3MgU2F0Y2hlbDogU2hvcnRjdXQgJiB1cGRyYWZ0IGJvbnVzJyxcbiAgfSxcbiAgbG9hZG91dHM6IHtcbiAgICBjdXNoaW9uOiB7IG5hbWU6ICdXb29sIEJ1bXBlcicsIGRlc2M6ICdIYWxmIGJ1bXAgZG1nIFx1MDBCNyBTbW9vdGggZG9jaycgfSxcbiAgICB0dXJibzogeyBuYW1lOiAnVHdpbiBUdXJibycsIGRlc2M6ICdGYXN0ZXIgYm9vc3QgXHUwMEI3IFF1aWNrIHJlY2hhcmdlJyB9LFxuICAgIGNhbm9weTogeyBuYW1lOiAnUmFpbiBDYW5vcHknLCBkZXNjOiAnUmFpbiBzaGllbGQgXHUwMEI3IExvbmdlciB3YXJtdGgnIH0sXG4gIH0sXG4gIHBpY2t1cHM6IHtcbiAgICB3aW5kX3Rva2VuOiB7IG5hbWU6ICdXaW5kIFRva2VuJywgZGVzYzogJ0Z1bGwgYm9vc3QgKyB0ZW1wb3JhcnkgdGFpbHdpbmQgc3BlZWQnIH0sXG4gICAgcmVwYWlyX3BhdGNoOiB7IG5hbWU6ICdSZXBhaXIgUGF0Y2gnLCBkZXNjOiAnUmVzdG9yZXMgKzMwJSBjYXJnbyBpbnRlZ3JpdHknIH0sXG4gICAgZnJvc3RfY2hhcm06IHsgbmFtZTogJ0Zyb3N0IENoYXJtJywgZGVzYzogJ0Jsb2NrcyBmcm9zdCBndXN0cyAmIHNsb3dzIGNoaWxsIHRpbWVyJyB9LFxuICB9LFxuICBib2FyZFRpdGxlOiAnRGlzcGF0Y2ggQm9hcmQnLFxuICByb3V0ZVNlbGVjdExhYmVsOiAnU2VsZWN0IFJvdXRlIChQcmFjdGljZSBuZXcgaXNsYW5kcyBhbnl0aW1lKScsXG4gIGNvbnRyYWN0U2VsZWN0UHJvbXB0OiAnUGljayAyXHUyMDEzMyBQYXJjZWxzJyxcbiAgc2VsZWN0ZWRDb3VudDogKG4sIG1heCkgPT4gYFBpY2tlZCAke259IC8gJHttYXh9YCxcbiAgbG9hZG91dFNlbGVjdExhYmVsOiAnQWlyc2hpcCBHZWFyIChQaWNrIDEpJyxcbiAgYmFja0J0bjogJ0JhY2snLFxuICBsYXVuY2hCdG46ICdMYXVuY2gnLFxuICBodWRQaWNrdXBQcmVmaXg6ICdQaWNrIHVwOiAnLFxuICBodWRQaWNrdXBUYXJnZXQ6IChpc2wpID0+IGAke2lzbH0gUGlja3VwYCxcbiAgaHVkRGVsaXZlcnlUYXJnZXQ6IChpc2wpID0+IGAke2lzbH0gRHJvcGAsXG4gIGh1ZERvbmU6ICdEb25lJyxcbiAgaHVkQWx0VXA6IChtKSA9PiBgXHUyNUIyIFVwICR7bX1tYCxcbiAgaHVkQWx0RG93bjogKG0pID0+IGBcdTI1QkMgRG93biAke219bWAsXG4gIGh1ZEFsdExldmVsOiAnXHUyNUNGIExldmVsJyxcbiAgaHVkU2NvcmVBcmlhOiAnQ3VycmVudCBTY29yZScsXG4gIGh1ZEJvb3N0QXJpYTogJ0Jvb3N0IEVuZXJneScsXG4gIHBhdXNlVGl0bGU6ICdGbGlnaHQgUGF1c2VkJyxcbiAgcmVzdW1lQnRuOiAnUmVzdW1lJyxcbiAgcmVjb3ZlckJ0bjogJ1JlY292ZXIgKFIpJyxcbiAgc291bmRPbkxhYmVsOiAnQXVkaW86IE9uJyxcbiAgc291bmRPZmZMYWJlbDogJ0F1ZGlvOiBNdXRlZCcsXG4gIGJhY2tUaXRsZUJ0bjogJ1RpdGxlIFNjcmVlbicsXG4gIGhlbHBUaXRsZTogJ0ZsaWdodCBHdWlkZScsXG4gIGNsb3NlQXJpYTogJ0Nsb3NlJyxcbiAgaGVscEtleWJvYXJkVGl0bGU6ICdLZXlib2FyZCcsXG4gIGhlbHBTdGVlcjogJ1N0ZWVyICYgVGhyb3R0bGUnLFxuICBoZWxwU3RlZXJLZXk6ICdXQVNEIC8gQXJyb3dzJyxcbiAgaGVscENsaW1iOiAnQ2xpbWInLFxuICBoZWxwRGVzY2VuZDogJ0Rlc2NlbmQnLFxuICBoZWxwQm9vc3Q6ICdCb29zdCcsXG4gIGhlbHBSZWNvdmVyOiAnUmVjb3ZlcicsXG4gIGhlbHBQYXVzZTogJ1BhdXNlJyxcbiAgaGVscFRvdWNoVGl0bGU6ICdUb3VjaCBDb250cm9scycsXG4gIGhlbHBUb3VjaERlc2M6ICdMZWZ0IHBhZCBzdGVlcnMgJiB0aHJ1c3RzLCByaWdodCBidXR0b25zIGNsaW1iLCBkZXNjZW5kICYgYm9vc3QuIFRvcC1yaWdodCBvcGVucyBQYXVzZSwgTGFuZ3VhZ2UgJiBBdWRpby4nLFxuICBoZWxwQ2FyZ29UaXRsZTogJ0NhcmdvIFR5cGVzJyxcbiAgaGVscFBpY2t1cFRpdGxlOiAnU2t5IFBpY2t1cHMnLFxuICBoZWxwSGF6YXJkVGl0bGU6ICdTa3kgTGlmZSAmIEhhemFyZHMnLFxuICBoZWxwSGF6YXJkRGVzYzogJ0ZyaWVuZGx5IENsb3VkIEd1bGxzIGd1aWRlIHJvdXRlcy4gRG9kZ2Ugc3dlZXBpbmcgR3VzdCBLaXRlcywgUm9ndWUgUG9zdGFsIERyb25lcywgZnJvc3QgZ3VzdHMgJiBzdG9ybSBjbG91ZHMuJyxcbiAgaGVscE9rQnRuOiAnR290IEl0JyxcbiAgcmVzdWx0c1RpdGxlczogWydQYXJjZWwgRGVsaXZlcmVkIScsICdHcmVhdCBEZWxpdmVyeSBSdW4hJywgJ0FjZSBTa3kgQ291cmllciEnXSxcbiAgcmVzU2NvcmVMYmw6ICdTY29yZScsXG4gIHJlc0NvbmRMYmw6ICdDb25kaXRpb24nLFxuICByZXNBY2NMYmw6ICdEb2NrICYgU2hvcnRjdXQnLFxuICByZXNCZXN0Rm10OiAoc2NvcmUpID0+IGBCZXN0OiAke3Njb3JlfWAsXG4gIHJlc1VubG9ja1RpbWVUcmlhbDogJ1RpbWUgVHJpYWwgTW9kZSBVbmxvY2tlZCEnLFxuICByZXNVbmxvY2tSb3V0ZTogKHJvdXRlTmFtZSkgPT4gYFJvdXRlIFVubG9ja2VkOiAke3JvdXRlTmFtZX0hYCxcbiAgcmVzUHJhY3RpY2VOb3RlOiAnUHJhY3RpY2UgY29tcGxldGUhIEZpbmlzaCByZWd1bGFyIHJ1bnMgdG8gdW5sb2NrIHByb2dyZXNzaW9uIHJvdXRlcy4nLFxuICByZXBsYXlCdG46ICdGbHkgQWdhaW4nLFxuICBob21lQnRuOiAnVGl0bGUnLFxuICB0b3VjaExhYmVsczogeyB1cDogJ1VwJywgZG93bjogJ0Rvd24nLCBib29zdDogJ0Jvb3N0JywgcmVzZXQ6ICdSZXNldCcgfSxcbiAgdG9hc3RzOiB7XG4gICAgc3RhcnRQaWNrdXA6ICdGbHkgdG8gdGhlIGdvbGQgcmluZyB0byBwaWNrIHVwIGNhcmdvIScsXG4gICAgcmVjb3ZlcmVkOiAnUmVjb3ZlcmVkIHRvIHNhZmUgaGVhZGluZycsXG4gICAgc2hvcnRjdXRXaW5kOiAnU2hvcnRjdXQgdGFpbHdpbmQgYm9vc3QhJyxcbiAgICB1cGRyYWZ0Qm9vc3Q6ICdVcGRyYWZ0IHJpbmcgbGlmdCEnLFxuICAgIGZyb3N0R3VzdEhpdDogJ0Zyb3N0IGd1c3QgY3Jvc3N3aW5kIScsXG4gICAgZnJvc3RTaGllbGRlZDogJ0Zyb3N0IENoYXJtIGJsb2NrZWQgdGhlIGd1c3QhJyxcbiAgICBzdG9ybVB1c2g6ICdTdG9ybSBzcXVhbGwgXHUyMDE0IHN0ZWFkeSB0aGUgaGVsbSEnLFxuICAgIGtpdGVCdW1wOiAnQnVtcGVkIGEgR3VzdCBLaXRlIScsXG4gICAgZHJvbmVCdW1wOiAnQnVtcGVkIGEgUm9ndWUgUG9zdGFsIERyb25lIScsXG4gICAgZnJhZ2lsZUJ1bXA6ICdGcmFnaWxlIGJ1bXAhIEZseSBnZW50bHknLFxuICAgIGdsYXNzRmFzdEFwcHJvYWNoOiAnVG9vIGZhc3QgZm9yIEZyYWdpbGUgR2xhc3MhIFNsb3cgZG93bicsXG4gICAgcmFpbldldDogJ1JhaW4gc29ha2luZyBwYXJjZWwhIFN0ZWVyIGFyb3VuZCBjbG91ZHMnLFxuICAgIGNoaWxsZWRMb3c6ICdDaGlsbGVkIEZydWl0IHdhcm1pbmcgdXAhJyxcbiAgICBwaWNrZWRVcDogKGRlc3QpID0+IGBMb2FkZWQhIEZseSB0byAke2Rlc3R9YCxcbiAgICBwZXJmZWN0TGFuZDogKHB0cykgPT4gYFBlcmZlY3QgRG9jayArJHtwdHN9YCxcbiAgICBkZWxpdmVyZWQ6IChwdHMpID0+IGBEZWxpdmVyZWQgKyR7cHRzfWAsXG4gICAgZXhwcmVzc0JvbnVzOiAoYm9udXMpID0+IGBFeHByZXNzIFNob3J0Y3V0ICske2JvbnVzfWAsXG4gICAgd2luZFRva2VuR290OiAnV2luZCBUb2tlbjogVGFpbHdpbmQgQm9vc3QhJyxcbiAgICByZXBhaXJQYXRjaEdvdDogJ1JlcGFpciBQYXRjaDogQ29uZGl0aW9uICszMCUnLFxuICAgIGZyb3N0Q2hhcm1Hb3Q6ICdGcm9zdCBDaGFybTogR3VzdCBTaGllbGQgJiBDaGlsbCBTbG93IScsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgU1RSSU5HUzogUmVjb3JkPExvY2FsZSwgU3RyaW5ncz4gPSB7XG4gICd6aC1UVyc6IFpIX1RXLFxuICBlbjogRU4sXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gZ2V0U3RyaW5ncyhsYW5nOiBMb2NhbGUpOiBTdHJpbmdzIHtcbiAgcmV0dXJuIFNUUklOR1NbbGFuZ10gPz8gWkhfVFc7XG59XG4iLCAiaW1wb3J0IHsgZ2V0U3RyaW5ncywgbG9hZFN0b3JlZExvY2FsZSB9IGZyb20gJy4vaTE4bic7XG5pbXBvcnQgdHlwZSB7IExvY2FsZSwgUm91dGVHcm91cElkLCBTYXZlRGF0YSB9IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBTVE9SQUdFX0tFWSA9ICdjbG91ZF9wb3N0X3NhdmVfdjEnO1xuY29uc3QgbWVtb3J5RmFsbGJhY2sgPSBuZXcgTWFwPHN0cmluZywgc3RyaW5nPigpO1xuY29uc3QgVkFMSURfUk9VVEVTOiBSb3V0ZUdyb3VwSWRbXSA9IFsnY2xhc3NpYycsICdpY2VtaXN0JywgJ3RodW5kZXJidW95JywgJ3N1bnNldGJlbGwnXTtcblxuZXhwb3J0IGNvbnN0IERFRkFVTFRfU0FWRTogU2F2ZURhdGEgPSB7XG4gIHNjaGVtYVZlcnNpb246IDIsXG4gIGJlc3RTY29yZTogMCxcbiAgYmVzdFN0YXJzOiAwLFxuICBkYWlseUJlc3RTY29yZTogMCxcbiAgZGFpbHlEYXRlS2V5OiAnJyxcbiAgcnVuc0NvbXBsZXRlZDogMCxcbiAgdGltZVRyaWFsVW5sb2NrZWQ6IGZhbHNlLFxuICBtdXRlZDogZmFsc2UsXG4gIGxhbmc6IGxvYWRTdG9yZWRMb2NhbGUoKSxcbiAgdW5sb2NrZWRSb3V0ZXM6IFsnY2xhc3NpYyddLFxuICBwaWNrdXBzQ29sbGVjdGVkOiAwLFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldFRvZGF5RGF0ZUtleSgpOiBzdHJpbmcge1xuICBjb25zdCBkID0gbmV3IERhdGUoKTtcbiAgY29uc3QgeSA9IGQuZ2V0RnVsbFllYXIoKTtcbiAgY29uc3QgbSA9IFN0cmluZyhkLmdldE1vbnRoKCkgKyAxKS5wYWRTdGFydCgyLCAnMCcpO1xuICBjb25zdCBkYXkgPSBTdHJpbmcoZC5nZXREYXRlKCkpLnBhZFN0YXJ0KDIsICcwJyk7XG4gIHJldHVybiBgJHt5fSR7bX0ke2RheX1gO1xufVxuXG5mdW5jdGlvbiBzYWZlTG9jYWxHZXQoa2V5OiBzdHJpbmcpOiBzdHJpbmcgfCBudWxsIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gd2luZG93LmxvY2FsU3RvcmFnZS5nZXRJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBtZW1vcnlGYWxsYmFjay5nZXQoa2V5KSA/PyBudWxsO1xuICB9XG59XG5cbmZ1bmN0aW9uIHNhZmVMb2NhbFNldChrZXk6IHN0cmluZywgdmFsOiBzdHJpbmcpOiB2b2lkIHtcbiAgbWVtb3J5RmFsbGJhY2suc2V0KGtleSwgdmFsKTtcbiAgdHJ5IHtcbiAgICB3aW5kb3cubG9jYWxTdG9yYWdlLnNldEl0ZW0oa2V5LCB2YWwpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBTYW5kYm94ZWQgaWZyYW1lIHdpdGhvdXQgbG9jYWxTdG9yYWdlOyBtZW1vcnkgZmFsbGJhY2sgaG9sZHMgc3RhdGUuXG4gIH1cbn1cblxuZnVuY3Rpb24gaHlkcmF0ZVNhdmUocmF3OiB1bmtub3duKTogU2F2ZURhdGEge1xuICBpZiAoIXJhdyB8fCB0eXBlb2YgcmF3ICE9PSAnb2JqZWN0Jykge1xuICAgIHJldHVybiB7IC4uLkRFRkFVTFRfU0FWRSwgdW5sb2NrZWRSb3V0ZXM6IFsnY2xhc3NpYyddIH07XG4gIH1cbiAgY29uc3QgciA9IHJhdyBhcyBQYXJ0aWFsPFNhdmVEYXRhPjtcbiAgY29uc3QgdG9kYXkgPSBnZXRUb2RheURhdGVLZXkoKTtcbiAgY29uc3Qgc2FtZURheSA9IHIuZGFpbHlEYXRlS2V5ID09PSB0b2RheTtcbiAgY29uc3QgcnVuc0NvbXBsZXRlZCA9IE51bWJlci5pc0Zpbml0ZShyLnJ1bnNDb21wbGV0ZWQpID8gTWF0aC5tYXgoMCwgTnVtYmVyKHIucnVuc0NvbXBsZXRlZCkpIDogMDtcblxuICBjb25zdCB1bmxvY2tlZFNldCA9IG5ldyBTZXQ8Um91dGVHcm91cElkPihbJ2NsYXNzaWMnXSk7XG4gIGlmIChBcnJheS5pc0FycmF5KHIudW5sb2NrZWRSb3V0ZXMpKSB7XG4gICAgZm9yIChjb25zdCBpZCBvZiByLnVubG9ja2VkUm91dGVzKSB7XG4gICAgICBpZiAoVkFMSURfUk9VVEVTLmluY2x1ZGVzKGlkIGFzIFJvdXRlR3JvdXBJZCkpIHtcbiAgICAgICAgdW5sb2NrZWRTZXQuYWRkKGlkIGFzIFJvdXRlR3JvdXBJZCk7XG4gICAgICB9XG4gICAgfVxuICB9XG4gIC8vIFJldHJvYWN0aXZlbHkgaG9ub3IgZXhpc3RpbmcgVjEgcHJvZ3Jlc3Npb24gcnVucyFcbiAgaWYgKHJ1bnNDb21wbGV0ZWQgPj0gMSkgdW5sb2NrZWRTZXQuYWRkKCdpY2VtaXN0Jyk7XG4gIGlmIChydW5zQ29tcGxldGVkID49IDIpIHVubG9ja2VkU2V0LmFkZCgndGh1bmRlcmJ1b3knKTtcbiAgaWYgKHJ1bnNDb21wbGV0ZWQgPj0gMykgdW5sb2NrZWRTZXQuYWRkKCdzdW5zZXRiZWxsJyk7XG5cbiAgY29uc3Qgc3RvcmVkTGFuZyA9IGxvYWRTdG9yZWRMb2NhbGUoKTtcbiAgY29uc3QgbGFuZzogTG9jYWxlID0gci5sYW5nID09PSAnZW4nIHx8IHIubGFuZyA9PT0gJ3poLVRXJyA/IHIubGFuZyA6IHN0b3JlZExhbmc7XG5cbiAgcmV0dXJuIHtcbiAgICBzY2hlbWFWZXJzaW9uOiAyLFxuICAgIGJlc3RTY29yZTogTnVtYmVyLmlzRmluaXRlKHIuYmVzdFNjb3JlKSA/IE1hdGgubWF4KDAsIE51bWJlcihyLmJlc3RTY29yZSkpIDogMCxcbiAgICBiZXN0U3RhcnM6IE51bWJlci5pc0Zpbml0ZShyLmJlc3RTdGFycykgPyBNYXRoLm1heCgwLCBNYXRoLm1pbigzLCBOdW1iZXIoci5iZXN0U3RhcnMpKSkgOiAwLFxuICAgIGRhaWx5QmVzdFNjb3JlOiBzYW1lRGF5ICYmIE51bWJlci5pc0Zpbml0ZShyLmRhaWx5QmVzdFNjb3JlKSA/IE1hdGgubWF4KDAsIE51bWJlcihyLmRhaWx5QmVzdFNjb3JlKSkgOiAwLFxuICAgIGRhaWx5RGF0ZUtleTogc2FtZURheSA/IHRvZGF5IDogJycsXG4gICAgcnVuc0NvbXBsZXRlZCxcbiAgICB0aW1lVHJpYWxVbmxvY2tlZDogQm9vbGVhbihyLnRpbWVUcmlhbFVubG9ja2VkKSxcbiAgICBtdXRlZDogQm9vbGVhbihyLm11dGVkKSxcbiAgICBsYW5nLFxuICAgIHVubG9ja2VkUm91dGVzOiBBcnJheS5mcm9tKHVubG9ja2VkU2V0KSxcbiAgICBwaWNrdXBzQ29sbGVjdGVkOiBOdW1iZXIuaXNGaW5pdGUoci5waWNrdXBzQ29sbGVjdGVkKSA/IE1hdGgubWF4KDAsIE51bWJlcihyLnBpY2t1cHNDb2xsZWN0ZWQpKSA6IDAsXG4gIH07XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU2F2ZURhdGEoKTogUHJvbWlzZTxTYXZlRGF0YT4ge1xuICBjb25zdCBwZlN0b3JhZ2UgPSB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZTtcbiAgaWYgKHBmU3RvcmFnZSkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByZXN1bHQgPSBhd2FpdCBQcm9taXNlLnJhY2UoW1xuICAgICAgICBwZlN0b3JhZ2UuZ2V0PFNhdmVEYXRhPihTVE9SQUdFX0tFWSwgREVGQVVMVF9TQVZFKSxcbiAgICAgICAgbmV3IFByb21pc2U8bnVsbD4oKHJlc29sdmUpID0+IHNldFRpbWVvdXQoKCkgPT4gcmVzb2x2ZShudWxsKSwgNTAwKSksXG4gICAgICBdKTtcbiAgICAgIGlmIChyZXN1bHQpIHtcbiAgICAgICAgcmV0dXJuIGh5ZHJhdGVTYXZlKHJlc3VsdCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBmYWxsIHRocm91Z2hcbiAgICB9XG4gIH1cbiAgY29uc3QgbG9jYWxSYXcgPSBzYWZlTG9jYWxHZXQoU1RPUkFHRV9LRVkpO1xuICBpZiAobG9jYWxSYXcpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGh5ZHJhdGVTYXZlKEpTT04ucGFyc2UobG9jYWxSYXcpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiB7IC4uLkRFRkFVTFRfU0FWRSwgdW5sb2NrZWRSb3V0ZXM6IFsnY2xhc3NpYyddIH07XG4gICAgfVxuICB9XG4gIHJldHVybiB7IC4uLkRFRkFVTFRfU0FWRSwgdW5sb2NrZWRSb3V0ZXM6IFsnY2xhc3NpYyddIH07XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBwZXJzaXN0U2F2ZURhdGEoZGF0YTogU2F2ZURhdGEpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3QgY2xlYW4gPSBoeWRyYXRlU2F2ZShkYXRhKTtcbiAgY29uc3QgcGZTdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChwZlN0b3JhZ2UpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgcGZTdG9yYWdlLnNldChTVE9SQUdFX0tFWSwgY2xlYW4pO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gZmFsbGJhY2tcbiAgICB9XG4gIH1cbiAgc2FmZUxvY2FsU2V0KFNUT1JBR0VfS0VZLCBKU09OLnN0cmluZ2lmeShjbGVhbikpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShnZXRTbmFwc2hvdDogKCkgPT4gU2F2ZURhdGEpOiAoKSA9PiB2b2lkIHtcbiAgY29uc3QgcGZTdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChwZlN0b3JhZ2U/Lm9uQXV0b1NhdmUpIHtcbiAgICByZXR1cm4gcGZTdG9yYWdlLm9uQXV0b1NhdmUoKCkgPT4gKHsgW1NUT1JBR0VfS0VZXTogZ2V0U25hcHNob3QoKSB9KSwgeyBpbnRlcnZhbE1zOiAxMjAwMCB9KTtcbiAgfVxuICByZXR1cm4gKCkgPT4ge307XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaEZsaWdodENvbnRyb2xzKGFjdGl2ZTogYm9vbGVhbiwgbGFuZzogTG9jYWxlID0gJ3poLVRXJyk6IHZvaWQge1xuICBpZiAoIWFjdGl2ZSkge1xuICAgIHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhudWxsKTtcbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3QgbGFiZWxzID0gZ2V0U3RyaW5ncyhsYW5nKS50b3VjaExhYmVscztcbiAgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKHtcbiAgICBkcGFkOiAnd2FzZCcsXG4gICAgeTogeyBsYWJlbDogbGFiZWxzLnVwLCBrZXk6ICdTcGFjZScgfSxcbiAgICBiOiB7IGxhYmVsOiBsYWJlbHMuZG93biwga2V5OiAnS2V5QycgfSxcbiAgICBhOiB7IGxhYmVsOiBsYWJlbHMuYm9vc3QsIGtleTogJ1NoaWZ0JyB9LFxuICAgIHg6IHsgbGFiZWw6IGxhYmVscy5yZXNldCwga2V5OiAnS2V5UicgfSxcbiAgfSk7XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBDb250cmFjdERlZiwgSXNsYW5kSWQsIElzbGFuZE1ldGEsIExvYWRvdXREZWYsIFJvdXRlR3JvdXBJZCwgUnVuTW9kZSB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgZ2V0VG9kYXlEYXRlS2V5IH0gZnJvbSAnLi9wbGF0Zm9ybSc7XG5cbmV4cG9ydCBjb25zdCBJU0xBTkRTOiBSZWNvcmQ8SXNsYW5kSWQsIElzbGFuZE1ldGE+ID0ge1xuICAvLyA9PT0gVjEgQ0xBU1NJQyBJU0xBTkRTIChwcmVzZXJ2ZWQgYXQgZXhhY3QgY29vcmRpbmF0ZXMpID09PVxuICB3aW5kbWlsbDoge1xuICAgIGlkOiAnd2luZG1pbGwnLFxuICAgIGNlbnRlcjogWzAsIDAsIDBdLFxuICAgIHJhZGl1czogMzQsXG4gICAgcGlja3VwUG9zOiBbMCwgNy41LCAxNl0sXG4gICAgZG9ja1BvczogWy0xMiwgOS41LCAtMTRdLFxuICAgIHNwYXduUG9zOiBbMCwgMTEuNSwgMzRdLFxuICAgIHNwYXduWWF3OiAwLFxuICB9LFxuICBncmVlbmhvdXNlOiB7XG4gICAgaWQ6ICdncmVlbmhvdXNlJyxcbiAgICBjZW50ZXI6IFstOTIsIDE2LCAtNzhdLFxuICAgIHJhZGl1czogMzEsXG4gICAgcGlja3VwUG9zOiBbLTc4LCAyMi41LCAtNjZdLFxuICAgIGRvY2tQb3M6IFstOTgsIDI0LjUsIC04OF0sXG4gICAgc3Bhd25Qb3M6IFstNjIsIDI2LCAtNDZdLFxuICAgIHNwYXduWWF3OiAwLjU1LFxuICB9LFxuICBoYXJib3I6IHtcbiAgICBpZDogJ2hhcmJvcicsXG4gICAgY2VudGVyOiBbOTIsIC04LCAtODRdLFxuICAgIHJhZGl1czogMzMsXG4gICAgcGlja3VwUG9zOiBbNzYsIC0xLjUsIC03Ml0sXG4gICAgZG9ja1BvczogWzEwNCwgLTAuNSwgLTk0XSxcbiAgICBzcGF3blBvczogWzU4LCA0LCAtNTJdLFxuICAgIHNwYXduWWF3OiAtMC42NSxcbiAgfSxcblxuICAvLyA9PT0gVjIgTkVXIFBMQVlBQkxFIElTTEFORFMgPT09XG4gIGljZW1pc3Q6IHtcbiAgICBpZDogJ2ljZW1pc3QnLFxuICAgIGNlbnRlcjogWy0xNjgsIDI0LCAtMTJdLFxuICAgIHJhZGl1czogMzIsXG4gICAgcGlja3VwUG9zOiBbLTE1MiwgMzAuNSwgNF0sXG4gICAgZG9ja1BvczogWy0xODAsIDMyLjUsIC0yNF0sXG4gICAgc3Bhd25Qb3M6IFstMTMwLCAzNCwgMjBdLFxuICAgIHNwYXduWWF3OiAwLjc4LFxuICB9LFxuICB0aHVuZGVyYnVveToge1xuICAgIGlkOiAndGh1bmRlcmJ1b3knLFxuICAgIGNlbnRlcjogWzE2OCwgMiwgLTE0XSxcbiAgICByYWRpdXM6IDMzLFxuICAgIHBpY2t1cFBvczogWzE1MiwgOC41LCAyXSxcbiAgICBkb2NrUG9zOiBbMTgyLCAxMC41LCAtMjZdLFxuICAgIHNwYXduUG9zOiBbMTMwLCAxMi41LCAyMF0sXG4gICAgc3Bhd25ZYXc6IC0wLjc4LFxuICB9LFxuICBzdW5zZXRiZWxsOiB7XG4gICAgaWQ6ICdzdW5zZXRiZWxsJyxcbiAgICBjZW50ZXI6IFswLCAzMCwgLTE2OF0sXG4gICAgcmFkaXVzOiAzNCxcbiAgICBwaWNrdXBQb3M6IFsxMiwgMzYuNSwgLTE1MF0sXG4gICAgZG9ja1BvczogWy0xNCwgMzguNSwgLTE4Ml0sXG4gICAgc3Bhd25Qb3M6IFsyMiwgMzgsIC0xMjRdLFxuICAgIHNwYXduWWF3OiAwLjMyLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IFJPVVRFX0dST1VQUzogUm91dGVHcm91cElkW10gPSBbJ2NsYXNzaWMnLCAnaWNlbWlzdCcsICd0aHVuZGVyYnVveScsICdzdW5zZXRiZWxsJ107XG5cbmV4cG9ydCBjb25zdCBMT0FET1VUUzogTG9hZG91dERlZltdID0gW1xuICB7IGlkOiAnY3VzaGlvbicsIGljb246ICd3b29sJyB9LFxuICB7IGlkOiAndHVyYm8nLCBpY29uOiAnd2luZCcgfSxcbiAgeyBpZDogJ2Nhbm9weScsIGljb246ICd1bWJyZWxsYScgfSxcbl07XG5cbmZ1bmN0aW9uIG11bGJlcnJ5MzIoc2VlZDogbnVtYmVyKTogKCkgPT4gbnVtYmVyIHtcbiAgbGV0IGEgPSBzZWVkID4+PiAwO1xuICByZXR1cm4gKCkgPT4ge1xuICAgIGEgfD0gMDtcbiAgICBhID0gKGEgKyAweDZkMmI3OWY1KSB8IDA7XG4gICAgbGV0IHQgPSBNYXRoLmltdWwoYSBeIChhID4+PiAxNSksIDEgfCBhKTtcbiAgICB0ID0gKHQgKyBNYXRoLmltdWwodCBeICh0ID4+PiA3KSwgNjEgfCB0KSkgXiB0O1xuICAgIHJldHVybiAoKHQgXiAodCA+Pj4gMTQpKSA+Pj4gMCkgLyA0Mjk0OTY3Mjk2O1xuICB9O1xufVxuXG5leHBvcnQgY29uc3QgQUxMX0NPTlRSQUNUUzogQ29udHJhY3REZWZbXSA9IFtcbiAgLy8gPT09IFYxIENMQVNTSUMgQ09OVFJBQ1RTID09PVxuICB7XG4gICAgaWQ6ICdjX3RlYWN1cCcsXG4gICAgcnVsZTogJ2ZyYWdpbGUnLFxuICAgIHN0aWNrZXJQYXRoOiAnYXNzZXRzL3VpL3N0aWNrZXJfZnJhZ2lsZS5wbmcnLFxuICAgIHBpY2t1cElzbGFuZDogJ3dpbmRtaWxsJyxcbiAgICBkZWxpdmVyeUlzbGFuZDogJ2dyZWVuaG91c2UnLFxuICAgIHJvdXRlR3JvdXA6ICdjbGFzc2ljJyxcbiAgICBiYXNlUG9pbnRzOiA0NTAsXG4gICAgd2FybUR1cmF0aW9uU2VjOiAwLFxuICAgIGNoaWxsZWREdXJhdGlvblNlYzogMCxcbiAgfSxcbiAge1xuICAgIGlkOiAnY19iZW50bycsXG4gICAgcnVsZTogJ3dhcm0nLFxuICAgIHN0aWNrZXJQYXRoOiAnYXNzZXRzL3VpL3N0aWNrZXJfd2FybS5wbmcnLFxuICAgIHBpY2t1cElzbGFuZDogJ2dyZWVuaG91c2UnLFxuICAgIGRlbGl2ZXJ5SXNsYW5kOiAnaGFyYm9yJyxcbiAgICByb3V0ZUdyb3VwOiAnY2xhc3NpYycsXG4gICAgYmFzZVBvaW50czogNTIwLFxuICAgIHdhcm1EdXJhdGlvblNlYzogNjUsXG4gICAgY2hpbGxlZER1cmF0aW9uU2VjOiAwLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjX2xldHRlcicsXG4gICAgcnVsZTogJ3JhaW4nLFxuICAgIHN0aWNrZXJQYXRoOiAnYXNzZXRzL3VpL3N0aWNrZXJfcmFpbi5wbmcnLFxuICAgIHBpY2t1cElzbGFuZDogJ3dpbmRtaWxsJyxcbiAgICBkZWxpdmVyeUlzbGFuZDogJ2hhcmJvcicsXG4gICAgcm91dGVHcm91cDogJ2NsYXNzaWMnLFxuICAgIGJhc2VQb2ludHM6IDQ4MCxcbiAgICB3YXJtRHVyYXRpb25TZWM6IDAsXG4gICAgY2hpbGxlZER1cmF0aW9uU2VjOiAwLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjX2phbScsXG4gICAgcnVsZTogJ2ZyYWdpbGUnLFxuICAgIHN0aWNrZXJQYXRoOiAnYXNzZXRzL3VpL3N0aWNrZXJfZnJhZ2lsZS5wbmcnLFxuICAgIHBpY2t1cElzbGFuZDogJ2hhcmJvcicsXG4gICAgZGVsaXZlcnlJc2xhbmQ6ICd3aW5kbWlsbCcsXG4gICAgcm91dGVHcm91cDogJ2NsYXNzaWMnLFxuICAgIGJhc2VQb2ludHM6IDUwMCxcbiAgICB3YXJtRHVyYXRpb25TZWM6IDAsXG4gICAgY2hpbGxlZER1cmF0aW9uU2VjOiAwLFxuICB9LFxuXG4gIC8vID09PSBWMiBST1VURSAxOiBJQ0UtTUlTVCBHT1JHRSA9PT1cbiAge1xuICAgIGlkOiAnY19pY2VfZnJ1aXQnLFxuICAgIHJ1bGU6ICdjaGlsbGVkX2ZydWl0JyxcbiAgICBzdGlja2VyUGF0aDogJ3N2ZzpjaGlsbGVkX2ZydWl0JyxcbiAgICBwaWNrdXBJc2xhbmQ6ICdpY2VtaXN0JyxcbiAgICBkZWxpdmVyeUlzbGFuZDogJ2dyZWVuaG91c2UnLFxuICAgIHJvdXRlR3JvdXA6ICdpY2VtaXN0JyxcbiAgICBiYXNlUG9pbnRzOiA1ODAsXG4gICAgd2FybUR1cmF0aW9uU2VjOiAwLFxuICAgIGNoaWxsZWREdXJhdGlvblNlYzogNTgsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NfaWNlX2NyYXRlJyxcbiAgICBydWxlOiAnb3ZlcnNpemUnLFxuICAgIHN0aWNrZXJQYXRoOiAnc3ZnOm92ZXJzaXplJyxcbiAgICBwaWNrdXBJc2xhbmQ6ICdncmVlbmhvdXNlJyxcbiAgICBkZWxpdmVyeUlzbGFuZDogJ2ljZW1pc3QnLFxuICAgIHJvdXRlR3JvdXA6ICdpY2VtaXN0JyxcbiAgICBiYXNlUG9pbnRzOiA1NjAsXG4gICAgd2FybUR1cmF0aW9uU2VjOiAwLFxuICAgIGNoaWxsZWREdXJhdGlvblNlYzogMCxcbiAgfSxcblxuICAvLyA9PT0gVjIgUk9VVEUgMjogVEhVTkRFUiBCVU9ZIEhBUkJPUiA9PT1cbiAge1xuICAgIGlkOiAnY19idW95X2dsYXNzJyxcbiAgICBydWxlOiAnZnJhZ2lsZV9nbGFzcycsXG4gICAgc3RpY2tlclBhdGg6ICdzdmc6ZnJhZ2lsZV9nbGFzcycsXG4gICAgcGlja3VwSXNsYW5kOiAndGh1bmRlcmJ1b3knLFxuICAgIGRlbGl2ZXJ5SXNsYW5kOiAnaGFyYm9yJyxcbiAgICByb3V0ZUdyb3VwOiAndGh1bmRlcmJ1b3knLFxuICAgIGJhc2VQb2ludHM6IDYwMCxcbiAgICB3YXJtRHVyYXRpb25TZWM6IDAsXG4gICAgY2hpbGxlZER1cmF0aW9uU2VjOiAwLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjX2J1b3lfZXhwcmVzcycsXG4gICAgcnVsZTogJ2V4cHJlc3Nfc2F0Y2hlbCcsXG4gICAgc3RpY2tlclBhdGg6ICdzdmc6ZXhwcmVzc19zYXRjaGVsJyxcbiAgICBwaWNrdXBJc2xhbmQ6ICdoYXJib3InLFxuICAgIGRlbGl2ZXJ5SXNsYW5kOiAndGh1bmRlcmJ1b3knLFxuICAgIHJvdXRlR3JvdXA6ICd0aHVuZGVyYnVveScsXG4gICAgYmFzZVBvaW50czogNTkwLFxuICAgIHdhcm1EdXJhdGlvblNlYzogMCxcbiAgICBjaGlsbGVkRHVyYXRpb25TZWM6IDAsXG4gIH0sXG5cbiAgLy8gPT09IFYyIFJPVVRFIDM6IFNVTlNFVCBCRUxMIEdBUkRFTlMgPT09XG4gIHtcbiAgICBpZDogJ2NfYmVsbF9leHByZXNzJyxcbiAgICBydWxlOiAnZXhwcmVzc19zYXRjaGVsJyxcbiAgICBzdGlja2VyUGF0aDogJ3N2ZzpleHByZXNzX3NhdGNoZWwnLFxuICAgIHBpY2t1cElzbGFuZDogJ3N1bnNldGJlbGwnLFxuICAgIGRlbGl2ZXJ5SXNsYW5kOiAnZ3JlZW5ob3VzZScsXG4gICAgcm91dGVHcm91cDogJ3N1bnNldGJlbGwnLFxuICAgIGJhc2VQb2ludHM6IDYyMCxcbiAgICB3YXJtRHVyYXRpb25TZWM6IDAsXG4gICAgY2hpbGxlZER1cmF0aW9uU2VjOiAwLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjX2JlbGxfZ2xhc3MnLFxuICAgIHJ1bGU6ICdmcmFnaWxlX2dsYXNzJyxcbiAgICBzdGlja2VyUGF0aDogJ3N2ZzpmcmFnaWxlX2dsYXNzJyxcbiAgICBwaWNrdXBJc2xhbmQ6ICd3aW5kbWlsbCcsXG4gICAgZGVsaXZlcnlJc2xhbmQ6ICdzdW5zZXRiZWxsJyxcbiAgICByb3V0ZUdyb3VwOiAnc3Vuc2V0YmVsbCcsXG4gICAgYmFzZVBvaW50czogNjQwLFxuICAgIHdhcm1EdXJhdGlvblNlYzogMCxcbiAgICBjaGlsbGVkRHVyYXRpb25TZWM6IDAsXG4gIH0sXG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gZ2VuZXJhdGVDb250cmFjdHNGb3JSb3V0ZShcbiAgbW9kZTogUnVuTW9kZSxcbiAgcm91dGVHcm91cDogUm91dGVHcm91cElkLFxuICB1bmxvY2tlZFJvdXRlczogUm91dGVHcm91cElkW11cbik6IENvbnRyYWN0RGVmW10ge1xuICAvLyBTcGVjaWZpYyBWMiByb3V0ZSBzZWxlY3RlZCAoZWl0aGVyIHVubG9ja2VkIG9yIFByYWN0aWNlISlcbiAgaWYgKHJvdXRlR3JvdXAgIT09ICdjbGFzc2ljJykge1xuICAgIGNvbnN0IHJvdXRlQ29udHJhY3RzID0gQUxMX0NPTlRSQUNUUy5maWx0ZXIoKGMpID0+IGMucm91dGVHcm91cCA9PT0gcm91dGVHcm91cCkubWFwKChjKSA9PiAoeyAuLi5jIH0pKTtcbiAgICAvLyBBZGQgb25lIHNjZW5pYyByZXR1cm4gY29udHJhY3QgdG8ga2VlcCAzIHNlbGVjdGFibGUgY2hvaWNlc1xuICAgIGNvbnN0IGV4dHJhID1cbiAgICAgIHJvdXRlR3JvdXAgPT09ICdpY2VtaXN0J1xuICAgICAgICA/IEFMTF9DT05UUkFDVFMuZmluZCgoYykgPT4gYy5pZCA9PT0gJ2NfdGVhY3VwJylcbiAgICAgICAgOiByb3V0ZUdyb3VwID09PSAndGh1bmRlcmJ1b3knXG4gICAgICAgICAgPyBBTExfQ09OVFJBQ1RTLmZpbmQoKGMpID0+IGMuaWQgPT09ICdjX2xldHRlcicpXG4gICAgICAgICAgOiBBTExfQ09OVFJBQ1RTLmZpbmQoKGMpID0+IGMuaWQgPT09ICdjX2JlbnRvJyk7XG4gICAgaWYgKGV4dHJhKSByb3V0ZUNvbnRyYWN0cy5wdXNoKHsgLi4uZXh0cmEgfSk7XG4gICAgcmV0dXJuIHJvdXRlQ29udHJhY3RzO1xuICB9XG5cbiAgLy8gQ2xhc3NpYyBvciBtaXhlZCBwcm9ncmVzc2lvbiBwb29sXG4gIGNvbnN0IHVubG9ja2VkU2V0ID0gbmV3IFNldDxSb3V0ZUdyb3VwSWQ+KFsnY2xhc3NpYycsIC4uLnVubG9ja2VkUm91dGVzXSk7XG4gIGNvbnN0IHBvb2wgPSBBTExfQ09OVFJBQ1RTLmZpbHRlcigoYykgPT4gdW5sb2NrZWRTZXQuaGFzKGMucm91dGVHcm91cCkpLm1hcCgoYykgPT4gKHsgLi4uYyB9KSk7XG5cbiAgaWYgKG1vZGUgPT09ICdkYWlseScpIHtcbiAgICBjb25zdCBzZWVkID0gcGFyc2VJbnQoZ2V0VG9kYXlEYXRlS2V5KCksIDEwKSB8fCAyMDI2MTIwNTtcbiAgICBjb25zdCBybmcgPSBtdWxiZXJyeTMyKHNlZWQpO1xuICAgIGZvciAobGV0IGkgPSBwb29sLmxlbmd0aCAtIDE7IGkgPiAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGogPSBNYXRoLmZsb29yKHJuZygpICogKGkgKyAxKSk7XG4gICAgICBbcG9vbFtpXSwgcG9vbFtqXV0gPSBbcG9vbFtqXSwgcG9vbFtpXV07XG4gICAgfVxuICAgIGNvbnN0IGZpcnN0V2luZG1pbGxJZHggPSBwb29sLmZpbmRJbmRleCgoYykgPT4gYy5waWNrdXBJc2xhbmQgPT09ICd3aW5kbWlsbCcpO1xuICAgIGlmIChmaXJzdFdpbmRtaWxsSWR4ID4gMCkge1xuICAgICAgW3Bvb2xbMF0sIHBvb2xbZmlyc3RXaW5kbWlsbElkeF1dID0gW3Bvb2xbZmlyc3RXaW5kbWlsbElkeF0sIHBvb2xbMF1dO1xuICAgIH1cbiAgICByZXR1cm4gcG9vbC5zbGljZSgwLCA0KTtcbiAgfVxuXG4gIGlmIChtb2RlID09PSAndGltZXRyaWFsJykge1xuICAgIHJldHVybiBwb29sLnNsaWNlKDAsIDQpLm1hcCgoYykgPT4gKHtcbiAgICAgIC4uLmMsXG4gICAgICBiYXNlUG9pbnRzOiBNYXRoLnJvdW5kKGMuYmFzZVBvaW50cyAqIDEuMjUpLFxuICAgICAgd2FybUR1cmF0aW9uU2VjOiBjLndhcm1EdXJhdGlvblNlYyA+IDAgPyBNYXRoLnJvdW5kKGMud2FybUR1cmF0aW9uU2VjICogMC44NSkgOiAwLFxuICAgICAgY2hpbGxlZER1cmF0aW9uU2VjOiBjLmNoaWxsZWREdXJhdGlvblNlYyA+IDAgPyBNYXRoLnJvdW5kKGMuY2hpbGxlZER1cmF0aW9uU2VjICogMC44NSkgOiAwLFxuICAgIH0pKTtcbiAgfVxuXG4gIC8vIEZyZWUgbW9kZTogc2hvdyA0IGNsYXNzaWMgKyB1cCB0byAyIHVubG9ja2VkIFYyIGNvbnRyYWN0c1xuICBjb25zdCBjbGFzc2ljTGlzdCA9IHBvb2wuZmlsdGVyKChjKSA9PiBjLnJvdXRlR3JvdXAgPT09ICdjbGFzc2ljJyk7XG4gIGNvbnN0IHYyTGlzdCA9IHBvb2wuZmlsdGVyKChjKSA9PiBjLnJvdXRlR3JvdXAgIT09ICdjbGFzc2ljJykuc2xpY2UoMCwgMik7XG4gIHJldHVybiBbLi4uY2xhc3NpY0xpc3QsIC4uLnYyTGlzdF07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRTcGF3bkZvclJvdXRlKHJvdXRlR3JvdXA6IFJvdXRlR3JvdXBJZCk6IHsgcG9zOiBbbnVtYmVyLCBudW1iZXIsIG51bWJlcl07IHlhdzogbnVtYmVyIH0ge1xuICBpZiAocm91dGVHcm91cCA9PT0gJ2ljZW1pc3QnKSB7XG4gICAgcmV0dXJuIHsgcG9zOiBJU0xBTkRTLmljZW1pc3Quc3Bhd25Qb3MsIHlhdzogSVNMQU5EUy5pY2VtaXN0LnNwYXduWWF3IH07XG4gIH1cbiAgaWYgKHJvdXRlR3JvdXAgPT09ICd0aHVuZGVyYnVveScpIHtcbiAgICByZXR1cm4geyBwb3M6IElTTEFORFMudGh1bmRlcmJ1b3kuc3Bhd25Qb3MsIHlhdzogSVNMQU5EUy50aHVuZGVyYnVveS5zcGF3bllhdyB9O1xuICB9XG4gIGlmIChyb3V0ZUdyb3VwID09PSAnc3Vuc2V0YmVsbCcpIHtcbiAgICByZXR1cm4geyBwb3M6IElTTEFORFMuc3Vuc2V0YmVsbC5zcGF3blBvcywgeWF3OiBJU0xBTkRTLnN1bnNldGJlbGwuc3Bhd25ZYXcgfTtcbiAgfVxuICByZXR1cm4geyBwb3M6IElTTEFORFMud2luZG1pbGwuc3Bhd25Qb3MsIHlhdzogSVNMQU5EUy53aW5kbWlsbC5zcGF3bllhdyB9O1xufVxuIiwgImV4cG9ydCB0eXBlIFNmeE5hbWUgPSAnY2xpY2snIHwgJ3BpY2t1cCcgfCAnZGVsaXZlcicgfCAnYm9vc3QnIHwgJ2J1bXAnIHwgJ2RvY2snO1xuXG5leHBvcnQgY2xhc3MgQXVkaW9TeXN0ZW0ge1xuICBwcml2YXRlIGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBiZ21FbDogSFRNTEF1ZGlvRWxlbWVudCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGJnbVNvdXJjZTogTWVkaWFFbGVtZW50QXVkaW9Tb3VyY2VOb2RlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBwcm9wT3NjOiBPc2NpbGxhdG9yTm9kZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHByb3BHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHJhaW5Ob2lzZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcmFpbkdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgc2Z4QnVmZmVycyA9IG5ldyBNYXA8U2Z4TmFtZSwgQXVkaW9CdWZmZXI+KCk7XG4gIHByaXZhdGUgdW5sb2NrZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBtdXRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGxvYWRpbmdQcm9taXNlOiBQcm9taXNlPHZvaWQ+IHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3IoaW5pdGlhbE11dGVkID0gZmFsc2UpIHtcbiAgICB0aGlzLm11dGVkID0gaW5pdGlhbE11dGVkO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubXV0ZWQ7XG4gIH1cblxuICBwdWJsaWMgc2V0TXV0ZWQobXV0ZTogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMubXV0ZWQgPSBtdXRlO1xuICAgIGlmICh0aGlzLm1hc3RlckdhaW4gJiYgdGhpcy5jdHgpIHtcbiAgICAgIHRoaXMubWFzdGVyR2Fpbi5nYWluLnNldFRhcmdldEF0VGltZShtdXRlID8gMCA6IDEsIHRoaXMuY3R4LmN1cnJlbnRUaW1lLCAwLjA0KTtcbiAgICB9XG4gICAgaWYgKHRoaXMuYmdtRWwpIHtcbiAgICAgIHRoaXMuYmdtRWwubXV0ZWQgPSBtdXRlO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMuc2V0TXV0ZWQoIXRoaXMubXV0ZWQpO1xuICAgIHJldHVybiB0aGlzLm11dGVkO1xuICB9XG5cbiAgcHVibGljIHVubG9jaygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy51bmxvY2tlZCkge1xuICAgICAgaWYgKHRoaXMuY3R4ICYmIHRoaXMuY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICB2b2lkIHRoaXMuY3R4LnJlc3VtZSgpO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuYmdtRWwgJiYgdGhpcy5iZ21FbC5wYXVzZWQgJiYgIXRoaXMubXV0ZWQpIHtcbiAgICAgICAgdm9pZCB0aGlzLmJnbUVsLnBsYXkoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMudW5sb2NrZWQgPSB0cnVlO1xuXG4gICAgY29uc3QgQXVkaW9DdHggPSB3aW5kb3cuQXVkaW9Db250ZXh0IHx8ICh3aW5kb3cgYXMgdW5rbm93biBhcyB7IHdlYmtpdEF1ZGlvQ29udGV4dDogdHlwZW9mIEF1ZGlvQ29udGV4dCB9KS53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgaWYgKCFBdWRpb0N0eCkgcmV0dXJuO1xuXG4gICAgdGhpcy5jdHggPSBuZXcgQXVkaW9DdHgoKTtcbiAgICB0aGlzLm1hc3RlckdhaW4gPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgdGhpcy5tYXN0ZXJHYWluLmdhaW4udmFsdWUgPSB0aGlzLm11dGVkID8gMCA6IDE7XG4gICAgdGhpcy5tYXN0ZXJHYWluLmNvbm5lY3QodGhpcy5jdHguZGVzdGluYXRpb24pO1xuXG4gICAgLy8gTG9vcGluZyBCR01cbiAgICB0aGlzLmJnbUVsID0gbmV3IEF1ZGlvKCdhc3NldHMvYXVkaW8vYmdtX3NreV9wb3N0Lm1wMycpO1xuICAgIHRoaXMuYmdtRWwubG9vcCA9IHRydWU7XG4gICAgdGhpcy5iZ21FbC52b2x1bWUgPSAwLjM0O1xuICAgIHRoaXMuYmdtRWwubXV0ZWQgPSB0aGlzLm11dGVkO1xuICAgIHRyeSB7XG4gICAgICB0aGlzLmJnbVNvdXJjZSA9IHRoaXMuY3R4LmNyZWF0ZU1lZGlhRWxlbWVudFNvdXJjZSh0aGlzLmJnbUVsKTtcbiAgICAgIHRoaXMuYmdtR2FpbiA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHRoaXMuYmdtR2Fpbi5nYWluLnZhbHVlID0gMC40MjtcbiAgICAgIHRoaXMuYmdtU291cmNlLmNvbm5lY3QodGhpcy5iZ21HYWluKTtcbiAgICAgIHRoaXMuYmdtR2Fpbi5jb25uZWN0KHRoaXMubWFzdGVyR2Fpbik7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsYmFjayBpZiBtZWRpYSBlbGVtZW50IHJvdXRpbmcgaXNuJ3QgcGVybWl0dGVkXG4gICAgfVxuICAgIHZvaWQgdGhpcy5iZ21FbC5wbGF5KCkuY2F0Y2goKCkgPT4ge30pO1xuXG4gICAgLy8gU3VidGxlIHNvZnQgcHJvcGVsbGVyIGh1bVxuICAgIHRoaXMucHJvcE9zYyA9IHRoaXMuY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICB0aGlzLnByb3BPc2MudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgdGhpcy5wcm9wT3NjLmZyZXF1ZW5jeS52YWx1ZSA9IDU0O1xuICAgIGNvbnN0IHByb3BGaWx0ZXIgPSB0aGlzLmN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICBwcm9wRmlsdGVyLnR5cGUgPSAnbG93cGFzcyc7XG4gICAgcHJvcEZpbHRlci5mcmVxdWVuY3kudmFsdWUgPSAxNzU7XG4gICAgdGhpcy5wcm9wR2FpbiA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICB0aGlzLnByb3BHYWluLmdhaW4udmFsdWUgPSAwO1xuICAgIHRoaXMucHJvcE9zYy5jb25uZWN0KHByb3BGaWx0ZXIpO1xuICAgIHByb3BGaWx0ZXIuY29ubmVjdCh0aGlzLnByb3BHYWluKTtcbiAgICB0aGlzLnByb3BHYWluLmNvbm5lY3QodGhpcy5tYXN0ZXJHYWluKTtcbiAgICB0aGlzLnByb3BPc2Muc3RhcnQoKTtcblxuICAgIC8vIFNvZnQgZmlsdGVyZWQgbm9pc2UgZm9yIHJhaW4vd2luZCBhbWJpZW5jZVxuICAgIGNvbnN0IG5vaXNlTGVuID0gdGhpcy5jdHguc2FtcGxlUmF0ZSAqIDI7XG4gICAgY29uc3Qgbm9pc2VCdWYgPSB0aGlzLmN0eC5jcmVhdGVCdWZmZXIoMSwgbm9pc2VMZW4sIHRoaXMuY3R4LnNhbXBsZVJhdGUpO1xuICAgIGNvbnN0IGRhdGEgPSBub2lzZUJ1Zi5nZXRDaGFubmVsRGF0YSgwKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IG5vaXNlTGVuOyBpKyspIHtcbiAgICAgIGRhdGFbaV0gPSAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIDAuNTtcbiAgICB9XG4gICAgdGhpcy5yYWluTm9pc2UgPSB0aGlzLmN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICB0aGlzLnJhaW5Ob2lzZS5idWZmZXIgPSBub2lzZUJ1ZjtcbiAgICB0aGlzLnJhaW5Ob2lzZS5sb29wID0gdHJ1ZTtcbiAgICBjb25zdCByYWluRmlsdGVyID0gdGhpcy5jdHguY3JlYXRlQmlxdWFkRmlsdGVyKCk7XG4gICAgcmFpbkZpbHRlci50eXBlID0gJ2JhbmRwYXNzJztcbiAgICByYWluRmlsdGVyLmZyZXF1ZW5jeS52YWx1ZSA9IDk1MDtcbiAgICByYWluRmlsdGVyLlEudmFsdWUgPSAwLjg7XG4gICAgdGhpcy5yYWluR2FpbiA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICB0aGlzLnJhaW5HYWluLmdhaW4udmFsdWUgPSAwO1xuICAgIHRoaXMucmFpbk5vaXNlLmNvbm5lY3QocmFpbkZpbHRlcik7XG4gICAgcmFpbkZpbHRlci5jb25uZWN0KHRoaXMucmFpbkdhaW4pO1xuICAgIHRoaXMucmFpbkdhaW4uY29ubmVjdCh0aGlzLm1hc3RlckdhaW4pO1xuICAgIHRoaXMucmFpbk5vaXNlLnN0YXJ0KCk7XG5cbiAgICB0aGlzLmxvYWRpbmdQcm9taXNlID0gdGhpcy5wcmVsb2FkU2Z4KCk7XG4gIH1cblxuICBwcml2YXRlIGFzeW5jIHByZWxvYWRTZngoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKCF0aGlzLmN0eCkgcmV0dXJuO1xuICAgIGNvbnN0IGZpbGVzOiBSZWNvcmQ8U2Z4TmFtZSwgc3RyaW5nPiA9IHtcbiAgICAgIGNsaWNrOiAnYXNzZXRzL2F1ZGlvL3NmeF9jbGljay53YXYnLFxuICAgICAgcGlja3VwOiAnYXNzZXRzL2F1ZGlvL3NmeF9waWNrdXAud2F2JyxcbiAgICAgIGRlbGl2ZXI6ICdhc3NldHMvYXVkaW8vc2Z4X2RlbGl2ZXIud2F2JyxcbiAgICAgIGJvb3N0OiAnYXNzZXRzL2F1ZGlvL3NmeF9ib29zdC53YXYnLFxuICAgICAgYnVtcDogJ2Fzc2V0cy9hdWRpby9zZnhfYnVtcC53YXYnLFxuICAgICAgZG9jazogJ2Fzc2V0cy9hdWRpby9zZnhfZG9jay53YXYnLFxuICAgIH07XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAoT2JqZWN0LmtleXMoZmlsZXMpIGFzIFNmeE5hbWVbXSkubWFwKGFzeW5jIChuYW1lKSA9PiB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgcmVzcCA9IGF3YWl0IGZldGNoKGZpbGVzW25hbWVdKTtcbiAgICAgICAgICBpZiAoIXJlc3Aub2spIHJldHVybjtcbiAgICAgICAgICBjb25zdCBhcnIgPSBhd2FpdCByZXNwLmFycmF5QnVmZmVyKCk7XG4gICAgICAgICAgaWYgKHRoaXMuY3R4KSB7XG4gICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCB0aGlzLmN0eC5kZWNvZGVBdWRpb0RhdGEoYXJyKTtcbiAgICAgICAgICAgIHRoaXMuc2Z4QnVmZmVycy5zZXQobmFtZSwgYnVmKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZSBkZWNvZGUvZmV0Y2ggZmFpbHVyZSBpbiBoZWFkbGVzcyBtb2RlXG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgKTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5U2Z4KG5hbWU6IFNmeE5hbWUsIHZvbHVtZSA9IDAuNjUpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5tdXRlZCB8fCAhdGhpcy5jdHggfHwgIXRoaXMubWFzdGVyR2FpbikgcmV0dXJuO1xuICAgIGNvbnN0IGJ1ZiA9IHRoaXMuc2Z4QnVmZmVycy5nZXQobmFtZSk7XG4gICAgaWYgKCFidWYpIHtcbiAgICAgIHZvaWQgdGhpcy5sb2FkaW5nUHJvbWlzZTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc3JjID0gdGhpcy5jdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgc3JjLmJ1ZmZlciA9IGJ1ZjtcbiAgICBjb25zdCBnID0gdGhpcy5jdHguY3JlYXRlR2FpbigpO1xuICAgIGcuZ2Fpbi52YWx1ZSA9IHZvbHVtZTtcbiAgICBzcmMuY29ubmVjdChnKTtcbiAgICBnLmNvbm5lY3QodGhpcy5tYXN0ZXJHYWluKTtcbiAgICBzcmMuc3RhcnQoKTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGVBbWJpZW5jZShpc0ZseWluZzogYm9vbGVhbiwgc3BlZWRSYXRpbzogbnVtYmVyLCBpc0Jvb3N0aW5nOiBib29sZWFuLCBpblJhaW46IGJvb2xlYW4sIGluV2luZDogYm9vbGVhbik6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHggfHwgIXRoaXMucHJvcE9zYyB8fCAhdGhpcy5wcm9wR2FpbiB8fCAhdGhpcy5yYWluR2FpbikgcmV0dXJuO1xuICAgIGNvbnN0IG5vdyA9IHRoaXMuY3R4LmN1cnJlbnRUaW1lO1xuICAgIGNvbnN0IHRhcmdldFByb3BHYWluID0gaXNGbHlpbmcgPyAoMC4wMzUgKyBzcGVlZFJhdGlvICogMC4wNDUgKyAoaXNCb29zdGluZyA/IDAuMDMgOiAwKSkgOiAwO1xuICAgIGNvbnN0IHRhcmdldFByb3BGcmVxID0gNDggKyBzcGVlZFJhdGlvICogMzQgKyAoaXNCb29zdGluZyA/IDI0IDogMCk7XG4gICAgdGhpcy5wcm9wR2Fpbi5nYWluLnNldFRhcmdldEF0VGltZSh0YXJnZXRQcm9wR2Fpbiwgbm93LCAwLjA4KTtcbiAgICB0aGlzLnByb3BPc2MuZnJlcXVlbmN5LnNldFRhcmdldEF0VGltZSh0YXJnZXRQcm9wRnJlcSwgbm93LCAwLjA4KTtcblxuICAgIGNvbnN0IHRhcmdldEFtYiA9IGlzRmx5aW5nID8gKChpblJhaW4gPyAwLjA5IDogMCkgKyAoaW5XaW5kID8gMC4wNSA6IDApKSA6IDA7XG4gICAgdGhpcy5yYWluR2Fpbi5nYWluLnNldFRhcmdldEF0VGltZSh0YXJnZXRBbWIsIG5vdywgMC4xMik7XG4gIH1cbn1cbiIsICJpbXBvcnQgKiBhcyBUSFJFRSBmcm9tICd0aHJlZSc7XG5pbXBvcnQgdHlwZSB7XG4gIENvbGxpZGVyU3BoZXJlLFxuICBGcm9zdEd1c3Rab25lLFxuICBJc2xhbmRGbG9vckNvbGxpZGVyLFxuICBMb2Fkb3V0SWQsXG4gIFBhcmNlbFJ1bGUsXG4gIFJhaW5DbG91ZCxcbiAgU2t5SGF6YXJkLFxuICBTdG9ybUNsb3VkLFxuICBVcGRyYWZ0UmluZyxcbiAgV2luZFpvbmUsXG59IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBGbGlnaHRJbnB1dCB7XG4gIGZvcndhcmQ6IG51bWJlcjsgLy8gLTEuLjFcbiAgdHVybjogbnVtYmVyOyAvLyAtMSAobGVmdCkgLi4gMSAocmlnaHQpXG4gIGFzY2VuZDogbnVtYmVyOyAvLyAtMS4uMVxuICBib29zdDogYm9vbGVhbjtcbiAgcmVjb3ZlclByZXNzZWQ6IGJvb2xlYW47XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgRmxpZ2h0U3RlcFJlc3VsdCB7XG4gIGNvbGxpZGVkOiBib29sZWFuO1xuICBpblJhaW46IGJvb2xlYW47XG4gIGluV2luZDogYm9vbGVhbjtcbiAgaW5TaG9ydGN1dFdpbmQ6IGJvb2xlYW47XG4gIGluRnJvc3RHdXN0OiBib29sZWFuO1xuICBmcm9zdEJsb2NrZWRCeUNoYXJtOiBib29sZWFuO1xuICBpblN0b3JtQ2xvdWQ6IGJvb2xlYW47XG4gIGhpdFVwZHJhZnRSaW5nOiBib29sZWFuO1xuICBoaXRIYXphcmRLaW5kOiAnZ3VzdF9raXRlJyB8ICdwb3N0YWxfZHJvbmUnIHwgbnVsbDtcbiAgYXV0b1N0YWJpbGl6aW5nOiBib29sZWFuO1xuICByZWNvdmVyZWQ6IGJvb2xlYW47XG4gIGJvb3N0U3RhcnRlZDogYm9vbGVhbjtcbiAgYXBwcm9hY2hTcGVlZDogbnVtYmVyO1xuICB2ZXJ0aWNhbFNwZWVkOiBudW1iZXI7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgRmxpZ2h0RW52IHtcbiAgY29sbGlkZXJzOiBDb2xsaWRlclNwaGVyZVtdO1xuICBpc2xhbmRGbG9vcnM6IElzbGFuZEZsb29yQ29sbGlkZXJbXTtcbiAgd2luZFpvbmVzOiBXaW5kWm9uZVtdO1xuICByYWluQ2xvdWRzOiBSYWluQ2xvdWRbXTtcbiAgZnJvc3RHdXN0czogRnJvc3RHdXN0Wm9uZVtdO1xuICBzdG9ybUNsb3VkczogU3Rvcm1DbG91ZFtdO1xuICB1cGRyYWZ0UmluZ3M6IFVwZHJhZnRSaW5nW107XG4gIGhhemFyZHM6IFNreUhhemFyZFtdO1xufVxuXG5leHBvcnQgY2xhc3MgRmxpZ2h0Q29udHJvbGxlciB7XG4gIHB1YmxpYyByZWFkb25seSByb290ID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIHByaXZhdGUgcmVhZG9ubHkgdmlzdWFsVGlsdCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBwcml2YXRlIHByb3BlbGxlcjogVEhSRUUuT2JqZWN0M0QgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzY2FyZlRhaWw6IFRIUkVFLk9iamVjdDNEIHwgbnVsbCA9IG51bGw7XG5cbiAgcHVibGljIHBvcyA9IG5ldyBUSFJFRS5WZWN0b3IzKDAsIDEyLjUsIDM0KTtcbiAgcHVibGljIHZlbCA9IG5ldyBUSFJFRS5WZWN0b3IzKDAsIDAsIDApO1xuICBwdWJsaWMgeWF3ID0gMDsgLy8gMCBmYWNlcyAtWlxuICBwdWJsaWMgc3BlZWQgPSAwO1xuICBwdWJsaWMgYm9vc3RFbmVyZ3kgPSAxMDA7IC8vIDAuLjEwMFxuICBwdWJsaWMgaXNCb29zdGluZyA9IGZhbHNlO1xuXG4gIHByaXZhdGUgeWF3VmVsID0gMDtcbiAgcHJpdmF0ZSBsYXN0U2FmZVBvcyA9IG5ldyBUSFJFRS5WZWN0b3IzKDAsIDEyLjUsIDM0KTtcbiAgcHJpdmF0ZSBsYXN0U2FmZVlhdyA9IDA7XG4gIHByaXZhdGUgYnVtcENvb2xkb3duID0gMDtcbiAgcHJpdmF0ZSB1cGRyYWZ0Q29vbGRvd24gPSAwO1xuICBwcml2YXRlIHdhc0Jvb3N0aW5nID0gZmFsc2U7XG4gIHByaXZhdGUgYmFua0FuZ2xlID0gMDtcbiAgcHJpdmF0ZSBwaXRjaEFuZ2xlID0gMDtcbiAgcHJpdmF0ZSBwcm9wQm91bmNlUGhhc2UgPSAwO1xuXG4gIC8vIENhbWVyYSBlYXNpbmcgc3RhdGVcbiAgcHJpdmF0ZSBjYW1Qb3MgPSBuZXcgVEhSRUUuVmVjdG9yMygwLCAxOCwgNDgpO1xuICBwcml2YXRlIGNhbUxvb2sgPSBuZXcgVEhSRUUuVmVjdG9yMygwLCAxMiwgMjQpO1xuXG4gIGNvbnN0cnVjdG9yKGFpcnNoaXBNb2RlbDogVEhSRUUuR3JvdXApIHtcbiAgICB0aGlzLnZpc3VhbFRpbHQuYWRkKGFpcnNoaXBNb2RlbCk7XG4gICAgdGhpcy5yb290LmFkZCh0aGlzLnZpc3VhbFRpbHQpO1xuICAgIHRoaXMucHJvcGVsbGVyID0gYWlyc2hpcE1vZGVsLmdldE9iamVjdEJ5TmFtZSgnUHJvcGVsbGVyJykgPz8gbnVsbDtcbiAgICB0aGlzLnNjYXJmVGFpbCA9IGFpcnNoaXBNb2RlbC5nZXRPYmplY3RCeU5hbWUoJ1NjYXJmVGFpbCcpID8/IG51bGw7XG4gICAgdGhpcy5zeW5jVHJhbnNmb3JtKCk7XG4gIH1cblxuICBwdWJsaWMgcmVzZXRUb1N0YXJ0KCk6IHZvaWQge1xuICAgIHRoaXMucmVzZXRUb1NwYXduKFswLCAxMS41LCAzNF0sIDApO1xuICB9XG5cbiAgcHVibGljIHJlc2V0VG9TcGF3bihzcGF3blBvczogW251bWJlciwgbnVtYmVyLCBudW1iZXJdLCBzcGF3bllhdzogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5wb3Muc2V0KHNwYXduUG9zWzBdLCBzcGF3blBvc1sxXSwgc3Bhd25Qb3NbMl0pO1xuICAgIHRoaXMudmVsLnNldCgwLCAwLCAwKTtcbiAgICB0aGlzLnlhdyA9IHNwYXduWWF3O1xuICAgIHRoaXMueWF3VmVsID0gMDtcbiAgICB0aGlzLnNwZWVkID0gNjtcbiAgICB0aGlzLmJvb3N0RW5lcmd5ID0gMTAwO1xuICAgIHRoaXMuaXNCb29zdGluZyA9IGZhbHNlO1xuICAgIHRoaXMud2FzQm9vc3RpbmcgPSBmYWxzZTtcbiAgICB0aGlzLmJhbmtBbmdsZSA9IDA7XG4gICAgdGhpcy5waXRjaEFuZ2xlID0gMDtcbiAgICB0aGlzLmxhc3RTYWZlUG9zLmNvcHkodGhpcy5wb3MpO1xuICAgIHRoaXMubGFzdFNhZmVZYXcgPSB0aGlzLnlhdztcblxuICAgIGNvbnN0IGJhY2tYID0gTWF0aC5zaW4oc3Bhd25ZYXcpICogMTY7XG4gICAgY29uc3QgYmFja1ogPSBNYXRoLmNvcyhzcGF3bllhdykgKiAxNjtcbiAgICB0aGlzLmNhbVBvcy5zZXQodGhpcy5wb3MueCArIGJhY2tYLCB0aGlzLnBvcy55ICsgNS41LCB0aGlzLnBvcy56ICsgYmFja1opO1xuICAgIHRoaXMuY2FtTG9vay5zZXQodGhpcy5wb3MueCAtIGJhY2tYICogMC42LCB0aGlzLnBvcy55ICsgMC41LCB0aGlzLnBvcy56IC0gYmFja1ogKiAwLjYpO1xuICAgIHRoaXMuc3luY1RyYW5zZm9ybSgpO1xuICB9XG5cbiAgcHVibGljIHNldFNhZmVQb2ludChwOiBUSFJFRS5WZWN0b3IzLCB5YXc6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMubGFzdFNhZmVQb3MuY29weShwKTtcbiAgICB0aGlzLmxhc3RTYWZlUG9zLnkgKz0gNC41O1xuICAgIHRoaXMubGFzdFNhZmVZYXcgPSB5YXc7XG4gIH1cblxuICBwdWJsaWMgcmVjb3ZlclRvU2FmZVBvaW50KCk6IHZvaWQge1xuICAgIHRoaXMucG9zLmNvcHkodGhpcy5sYXN0U2FmZVBvcyk7XG4gICAgdGhpcy52ZWwuc2V0KDAsIDAsIDApO1xuICAgIHRoaXMueWF3ID0gdGhpcy5sYXN0U2FmZVlhdztcbiAgICB0aGlzLnlhd1ZlbCA9IDA7XG4gICAgdGhpcy5zcGVlZCA9IDQ7XG4gICAgdGhpcy5zeW5jVHJhbnNmb3JtKCk7XG4gIH1cblxuICBwdWJsaWMgc25hcE5lYXIodGFyZ2V0UG9zOiBUSFJFRS5WZWN0b3IzKTogdm9pZCB7XG4gICAgdGhpcy5wb3Muc2V0KHRhcmdldFBvcy54LCB0YXJnZXRQb3MueSArIDEuNSwgdGFyZ2V0UG9zLnogKyAxLjIpO1xuICAgIHRoaXMudmVsLnNldCgwLCAwLCAwKTtcbiAgICB0aGlzLnNwZWVkID0gMjtcbiAgICB0aGlzLnN5bmNUcmFuc2Zvcm0oKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwKFxuICAgIGR0OiBudW1iZXIsXG4gICAgaW5wdXQ6IEZsaWdodElucHV0LFxuICAgIGxvYWRvdXQ6IExvYWRvdXRJZCxcbiAgICBlbnY6IEZsaWdodEVudixcbiAgICBhY3RpdmVEb2NrUG9zOiBUSFJFRS5WZWN0b3IzIHwgbnVsbCxcbiAgICBjYXJyeWluZ1J1bGU6IFBhcmNlbFJ1bGUgfCBudWxsLFxuICAgIHdpbmRCb29zdEFjdGl2ZTogYm9vbGVhbixcbiAgICBmcm9zdFNoaWVsZEFjdGl2ZTogYm9vbGVhblxuICApOiBGbGlnaHRTdGVwUmVzdWx0IHtcbiAgICB0aGlzLmJ1bXBDb29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMuYnVtcENvb2xkb3duIC0gZHQpO1xuICAgIHRoaXMudXBkcmFmdENvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy51cGRyYWZ0Q29vbGRvd24gLSBkdCk7XG5cbiAgICBsZXQgcmVjb3ZlcmVkID0gZmFsc2U7XG4gICAgaWYgKGlucHV0LnJlY292ZXJQcmVzc2VkKSB7XG4gICAgICB0aGlzLnJlY292ZXJUb1NhZmVQb2ludCgpO1xuICAgICAgcmVjb3ZlcmVkID0gdHJ1ZTtcbiAgICB9XG5cbiAgICBjb25zdCB0dXJib0JvbnVzID0gbG9hZG91dCA9PT0gJ3R1cmJvJyA/IDEuMyA6IDEuMDtcbiAgICBjb25zdCBjdXNoaW9uQm9udXMgPSBsb2Fkb3V0ID09PSAnY3VzaGlvbicgPyAxLjI1IDogMS4wO1xuICAgIGNvbnN0IHdpbmRUb2tlbk11bHQgPSB3aW5kQm9vc3RBY3RpdmUgPyAxLjI1IDogMS4wO1xuXG4gICAgLy8gQm9vc3QgZW5lcmd5IG1hbmFnZW1lbnRcbiAgICBjb25zdCB3YW50c0Jvb3N0ID0gaW5wdXQuYm9vc3QgJiYgdGhpcy5ib29zdEVuZXJneSA+IDY7XG4gICAgdGhpcy5pc0Jvb3N0aW5nID0gd2FudHNCb29zdDtcbiAgICBjb25zdCBib29zdFN0YXJ0ZWQgPSB0aGlzLmlzQm9vc3RpbmcgJiYgIXRoaXMud2FzQm9vc3Rpbmc7XG4gICAgdGhpcy53YXNCb29zdGluZyA9IHRoaXMuaXNCb29zdGluZztcbiAgICBpZiAodGhpcy5pc0Jvb3N0aW5nKSB7XG4gICAgICB0aGlzLmJvb3N0RW5lcmd5ID0gTWF0aC5tYXgoMCwgdGhpcy5ib29zdEVuZXJneSAtIGR0ICogKHdpbmRCb29zdEFjdGl2ZSA/IDE4IDogMzIpKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5ib29zdEVuZXJneSA9IE1hdGgubWluKDEwMCwgdGhpcy5ib29zdEVuZXJneSArIGR0ICogKGxvYWRvdXQgPT09ICd0dXJibycgPyAyNCA6IDE2KSk7XG4gICAgfVxuXG4gICAgLy8gWWF3IHR1cm5pbmc6IE92ZXJzaXplIFBhcmNlbCBpbmNyZWFzZXMgdHVybiBpbmVydGlhIGNsZWFubHkhXG4gICAgY29uc3QgaXNPdmVyc2l6ZSA9IGNhcnJ5aW5nUnVsZSA9PT0gJ292ZXJzaXplJztcbiAgICBjb25zdCB0dXJuUmF0ZSA9IGlzT3ZlcnNpemUgPyAxLjQ4IDogMS45NTtcbiAgICBjb25zdCB0YXJnZXRZYXdWZWwgPSAtaW5wdXQudHVybiAqIHR1cm5SYXRlO1xuICAgIGNvbnN0IHlhd1Jlc3BvbnNpdmVuZXNzID0gaXNPdmVyc2l6ZSA/IDIuNiA6IDEyLjA7XG4gICAgdGhpcy55YXdWZWwgKz0gKHRhcmdldFlhd1ZlbCAtIHRoaXMueWF3VmVsKSAqIE1hdGgubWluKDEsIGR0ICogeWF3UmVzcG9uc2l2ZW5lc3MpO1xuICAgIHRoaXMueWF3ICs9IHRoaXMueWF3VmVsICogZHQ7XG5cbiAgICAvLyBGb3J3YXJkIHNwZWVkICYgdGhyb3R0bGVcbiAgICBjb25zdCBtYXhTcGVlZCA9ICh0aGlzLmlzQm9vc3RpbmcgPyAzNCAqIHR1cmJvQm9udXMgOiAyMikgKiB3aW5kVG9rZW5NdWx0O1xuICAgIGNvbnN0IG1pblNwZWVkID0gLTU7XG4gICAgbGV0IHRhcmdldFNwZWVkID0gOC41ICogd2luZFRva2VuTXVsdDtcbiAgICBpZiAoaW5wdXQuZm9yd2FyZCA+IDAuMDUpIHtcbiAgICAgIHRhcmdldFNwZWVkID0gMjIgKiBpbnB1dC5mb3J3YXJkICogd2luZFRva2VuTXVsdDtcbiAgICB9IGVsc2UgaWYgKGlucHV0LmZvcndhcmQgPCAtMC4wNSkge1xuICAgICAgdGFyZ2V0U3BlZWQgPSA1ICogaW5wdXQuZm9yd2FyZDtcbiAgICB9XG4gICAgaWYgKHRoaXMuaXNCb29zdGluZykge1xuICAgICAgdGFyZ2V0U3BlZWQgPSBtYXhTcGVlZDtcbiAgICB9XG4gICAgdGhpcy5zcGVlZCArPSAodGFyZ2V0U3BlZWQgLSB0aGlzLnNwZWVkKSAqIE1hdGgubWluKDEsIGR0ICogMy42KTtcbiAgICB0aGlzLnNwZWVkID0gTWF0aC5tYXgobWluU3BlZWQsIE1hdGgubWluKG1heFNwZWVkLCB0aGlzLnNwZWVkKSk7XG5cbiAgICBjb25zdCBmd2RYID0gLU1hdGguc2luKHRoaXMueWF3KTtcbiAgICBjb25zdCBmd2RaID0gLU1hdGguY29zKHRoaXMueWF3KTtcblxuICAgIGNvbnN0IGRlc2lyZWRWeCA9IGZ3ZFggKiB0aGlzLnNwZWVkO1xuICAgIGNvbnN0IGRlc2lyZWRWeiA9IGZ3ZFogKiB0aGlzLnNwZWVkO1xuICAgIGNvbnN0IGRlc2lyZWRWeSA9IGlucHV0LmFzY2VuZCAqIChpc092ZXJzaXplID8gMTAuNSA6IDEyLjUpO1xuXG4gICAgY29uc3QgaG9yaXpSZXNwb25zZSA9IGlzT3ZlcnNpemUgPyAyLjggOiA0LjI7XG4gICAgdGhpcy52ZWwueCArPSAoZGVzaXJlZFZ4IC0gdGhpcy52ZWwueCkgKiBNYXRoLm1pbigxLCBkdCAqIGhvcml6UmVzcG9uc2UpO1xuICAgIHRoaXMudmVsLnogKz0gKGRlc2lyZWRWeiAtIHRoaXMudmVsLnopICogTWF0aC5taW4oMSwgZHQgKiBob3JpelJlc3BvbnNlKTtcbiAgICB0aGlzLnZlbC55ICs9IChkZXNpcmVkVnkgLSB0aGlzLnZlbC55KSAqIE1hdGgubWluKDEsIGR0ICogNC44KTtcblxuICAgIC8vIFdpbmQgc3RyZWFtbGluZSBmb3JjZXNcbiAgICBsZXQgaW5XaW5kID0gZmFsc2U7XG4gICAgbGV0IGluU2hvcnRjdXRXaW5kID0gZmFsc2U7XG4gICAgZm9yIChjb25zdCB3eiBvZiBlbnYud2luZFpvbmVzKSB7XG4gICAgICBjb25zdCBzZWcgPSB3ei5lbmQuY2xvbmUoKS5zdWIod3ouc3RhcnQpO1xuICAgICAgY29uc3QgbGVuU3EgPSBzZWcubGVuZ3RoU3EoKTtcbiAgICAgIGNvbnN0IHQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCB0aGlzLnBvcy5jbG9uZSgpLnN1Yih3ei5zdGFydCkuZG90KHNlZykgLyBNYXRoLm1heChsZW5TcSwgMC4wMDEpKSk7XG4gICAgICBjb25zdCBjbG9zZXN0ID0gd3ouc3RhcnQuY2xvbmUoKS5hZGRTY2FsZWRWZWN0b3Ioc2VnLCB0KTtcbiAgICAgIGlmICh0aGlzLnBvcy5kaXN0YW5jZVRvKGNsb3Nlc3QpIDw9IHd6LnJhZGl1cykge1xuICAgICAgICBpbldpbmQgPSB0cnVlO1xuICAgICAgICBpZiAod3ouaXNTaG9ydGN1dCkgaW5TaG9ydGN1dFdpbmQgPSB0cnVlO1xuICAgICAgICB0aGlzLnZlbC5hZGRTY2FsZWRWZWN0b3Iod3ouZGlyLCB3ei5zdHJlbmd0aCAqIGR0ICogMS40NSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVjIgTW92aW5nIEZyb3N0IEd1c3RzIChJY2UtTWlzdCBHb3JnZSlcbiAgICBsZXQgaW5Gcm9zdEd1c3QgPSBmYWxzZTtcbiAgICBsZXQgZnJvc3RCbG9ja2VkQnlDaGFybSA9IGZhbHNlO1xuICAgIGZvciAoY29uc3QgZmcgb2YgZW52LmZyb3N0R3VzdHMpIHtcbiAgICAgIGlmICh0aGlzLnBvcy5kaXN0YW5jZVRvKGZnLmNlbnRlcikgPD0gZmcucmFkaXVzKSB7XG4gICAgICAgIGlmIChmcm9zdFNoaWVsZEFjdGl2ZSkge1xuICAgICAgICAgIGZyb3N0QmxvY2tlZEJ5Q2hhcm0gPSB0cnVlO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGluRnJvc3RHdXN0ID0gdHJ1ZTtcbiAgICAgICAgICB0aGlzLnZlbC5hZGRTY2FsZWRWZWN0b3IoZmcucHVzaERpciwgZmcuc3RyZW5ndGggKiBkdCAqIDEuNSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBWMiBTd2VlcGluZyBIYXJtbGVzcyBTdG9ybSBDbG91ZHMgKFRodW5kZXIgQnVveSBIYXJib3IpIFx1MjAxNCB3aW5kIHR1cmJ1bGVuY2UgcHVzaCwgbmV2ZXIgaW5zdGFudC1mYWlsXG4gICAgbGV0IGluU3Rvcm1DbG91ZCA9IGZhbHNlO1xuICAgIGZvciAoY29uc3Qgc2Mgb2YgZW52LnN0b3JtQ2xvdWRzKSB7XG4gICAgICBjb25zdCBob3JpeiA9IE1hdGguaHlwb3QodGhpcy5wb3MueCAtIHNjLmNlbnRlci54LCB0aGlzLnBvcy56IC0gc2MuY2VudGVyLnopO1xuICAgICAgaWYgKGhvcml6IDwgc2MucmFkaXVzICYmIE1hdGguYWJzKHRoaXMucG9zLnkgLSBzYy5jZW50ZXIueSkgPCAxMSkge1xuICAgICAgICBpblN0b3JtQ2xvdWQgPSB0cnVlO1xuICAgICAgICBpbldpbmQgPSB0cnVlO1xuICAgICAgICB0aGlzLnZlbC54ICs9IE1hdGguc2luKHNjLnBoYXNlICsgdGhpcy5wb3MueiAqIDAuMSkgKiA5LjUgKiBkdDtcbiAgICAgICAgdGhpcy52ZWwueiArPSBNYXRoLmNvcyhzYy5waGFzZSArIHRoaXMucG9zLnggKiAwLjEpICogOS41ICogZHQ7XG4gICAgICAgIHRoaXMudmVsLnkgKz0gTWF0aC5zaW4odGhpcy5wb3MueCAqIDAuMjUpICogNC4wICogZHQ7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVjIgVGltZWQgVXBkcmFmdCBSaW5ncyAoU3Vuc2V0IEJlbGwgR2FyZGVucylcbiAgICBsZXQgaGl0VXBkcmFmdFJpbmcgPSBmYWxzZTtcbiAgICBmb3IgKGNvbnN0IHVyIG9mIGVudi51cGRyYWZ0UmluZ3MpIHtcbiAgICAgIGlmICghdXIuYWN0aXZlKSBjb250aW51ZTtcbiAgICAgIGlmICh0aGlzLnBvcy5kaXN0YW5jZVRvKHVyLmNlbnRlcikgPD0gdXIucmFkaXVzICYmIHRoaXMudXBkcmFmdENvb2xkb3duIDw9IDApIHtcbiAgICAgICAgaGl0VXBkcmFmdFJpbmcgPSB0cnVlO1xuICAgICAgICBpbldpbmQgPSB0cnVlO1xuICAgICAgICBpblNob3J0Y3V0V2luZCA9IHRydWU7XG4gICAgICAgIHRoaXMudmVsLmFkZFNjYWxlZFZlY3Rvcih1ci5kaXIsIDIyKTtcbiAgICAgICAgdGhpcy5ib29zdEVuZXJneSA9IE1hdGgubWluKDEwMCwgdGhpcy5ib29zdEVuZXJneSArIDMwKTtcbiAgICAgICAgdGhpcy51cGRyYWZ0Q29vbGRvd24gPSAxLjQ7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVjEgUmFpbiBjbG91ZCBkZXRlY3Rpb25cbiAgICBsZXQgaW5SYWluID0gZmFsc2U7XG4gICAgZm9yIChjb25zdCByYyBvZiBlbnYucmFpbkNsb3Vkcykge1xuICAgICAgY29uc3QgaG9yaXogPSBNYXRoLmh5cG90KHRoaXMucG9zLnggLSByYy5jZW50ZXIueCwgdGhpcy5wb3MueiAtIHJjLmNlbnRlci56KTtcbiAgICAgIGlmIChob3JpeiA8IHJjLnJhZGl1cyAmJiB0aGlzLnBvcy55IDwgcmMuY2VudGVyLnkgKyA3ICYmIHRoaXMucG9zLnkgPiByYy5jZW50ZXIueSAtIDE2KSB7XG4gICAgICAgIGluUmFpbiA9IHRydWU7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQXV0by1zdGFiaWxpemUgd2hlbiBhcHByb2FjaGluZyBhY3RpdmUgZG9jayBsYW5kaW5nIHJpbmdcbiAgICBsZXQgYXV0b1N0YWJpbGl6aW5nID0gZmFsc2U7XG4gICAgaWYgKGFjdGl2ZURvY2tQb3MpIHtcbiAgICAgIGNvbnN0IHRvRG9jayA9IGFjdGl2ZURvY2tQb3MuY2xvbmUoKS5zdWIodGhpcy5wb3MpO1xuICAgICAgY29uc3QgZGlzdCA9IHRvRG9jay5sZW5ndGgoKTtcbiAgICAgIC8vIEZyYWdpbGUgR2xhc3MgcmVxdWlyZXMgc2xvd2VyIG1hbnVhbCBhcHByb2FjaCAoc29mdGVyIGF1dG8tcHVsbCB3aGVuIG1vdmluZyBmYXN0KVxuICAgICAgY29uc3QgaXNGcmFnaWxlR2xhc3MgPSBjYXJyeWluZ1J1bGUgPT09ICdmcmFnaWxlX2dsYXNzJztcbiAgICAgIGlmIChkaXN0IDwgMTMuNSAmJiAhdGhpcy5pc0Jvb3N0aW5nICYmICghaXNGcmFnaWxlR2xhc3MgfHwgdGhpcy52ZWwubGVuZ3RoKCkgPCAxNSkpIHtcbiAgICAgICAgYXV0b1N0YWJpbGl6aW5nID0gdHJ1ZTtcbiAgICAgICAgY29uc3QgcHVsbCA9ICgxIC0gZGlzdCAvIDEzLjUpICogKGlzRnJhZ2lsZUdsYXNzID8gMy4yIDogNC4yKSAqIGN1c2hpb25Cb251cztcbiAgICAgICAgdGhpcy52ZWwueCArPSAodG9Eb2NrLnggKiAxLjYgLSB0aGlzLnZlbC54KSAqIE1hdGgubWluKDEsIGR0ICogcHVsbCk7XG4gICAgICAgIHRoaXMudmVsLnkgKz0gKCh0b0RvY2sueSArIDAuOCkgKiAxLjggLSB0aGlzLnZlbC55KSAqIE1hdGgubWluKDEsIGR0ICogcHVsbCk7XG4gICAgICAgIHRoaXMudmVsLnogKz0gKHRvRG9jay56ICogMS42IC0gdGhpcy52ZWwueikgKiBNYXRoLm1pbigxLCBkdCAqIHB1bGwpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEludGVncmF0ZSBwb3NpdGlvblxuICAgIHRoaXMucG9zLmFkZFNjYWxlZFZlY3Rvcih0aGlzLnZlbCwgZHQpO1xuXG4gICAgLy8gU29mdCB3b3JsZCBib3VuZHMgJiBsb3ctYWx0aXR1ZGUgY2xvdWQgY3VzaGlvbiByZWNvdmVyeSAoZXhwYW5kZWQgZm9yIGFsbCA2IGlzbGFuZHMpXG4gICAgaWYgKHRoaXMucG9zLnkgPCAtMjgpIHtcbiAgICAgIHRoaXMucmVjb3ZlclRvU2FmZVBvaW50KCk7XG4gICAgICByZWNvdmVyZWQgPSB0cnVlO1xuICAgIH1cbiAgICB0aGlzLnBvcy55ID0gTWF0aC5taW4oNzIsIHRoaXMucG9zLnkpO1xuICAgIHRoaXMucG9zLnggPSBNYXRoLm1heCgtMjU1LCBNYXRoLm1pbigyNTUsIHRoaXMucG9zLngpKTtcbiAgICB0aGlzLnBvcy56ID0gTWF0aC5tYXgoLTI1NSwgTWF0aC5taW4oMTMwLCB0aGlzLnBvcy56KSk7XG5cbiAgICAvLyBHZW50bGUgYm91bmNlIGNvbGxpc2lvbiBhZ2FpbnN0IGlzbGFuZCBmbG9vciBzbGFicywgbGFuZG1hcmsgdG93ZXJzICYgbW92aW5nIHNreSBoYXphcmRzXG4gICAgbGV0IGNvbGxpZGVkID0gZmFsc2U7XG4gICAgbGV0IGhpdEhhemFyZEtpbmQ6ICdndXN0X2tpdGUnIHwgJ3Bvc3RhbF9kcm9uZScgfCBudWxsID0gbnVsbDtcbiAgICBjb25zdCBzaGlwUmFkaXVzID0gMS44O1xuXG4gICAgZm9yIChjb25zdCBmbCBvZiBlbnYuaXNsYW5kRmxvb3JzKSB7XG4gICAgICBjb25zdCBob3JpeiA9IE1hdGguaHlwb3QodGhpcy5wb3MueCAtIGZsLmNlbnRlclgsIHRoaXMucG9zLnogLSBmbC5jZW50ZXJaKTtcbiAgICAgIGlmIChob3JpeiA8IGZsLnJhZGl1cyAmJiB0aGlzLnBvcy55IDwgZmwudG9wWSArIHNoaXBSYWRpdXMgJiYgdGhpcy5wb3MueSA+IGZsLmJvdHRvbVkpIHtcbiAgICAgICAgdGhpcy5wb3MueSA9IGZsLnRvcFkgKyBzaGlwUmFkaXVzICsgMC4yNTtcbiAgICAgICAgaWYgKHRoaXMudmVsLnkgPCAtNC41ICYmIHRoaXMuYnVtcENvb2xkb3duIDw9IDApIHtcbiAgICAgICAgICBjb2xsaWRlZCA9IHRydWU7XG4gICAgICAgICAgdGhpcy5idW1wQ29vbGRvd24gPSAwLjc1O1xuICAgICAgICB9XG4gICAgICAgIHRoaXMudmVsLnkgPSBNYXRoLm1heCh0aGlzLnZlbC55LCA0LjUpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAoY29uc3QgY29sIG9mIGVudi5jb2xsaWRlcnMpIHtcbiAgICAgIGNvbnN0IGRpZmYgPSB0aGlzLnBvcy5jbG9uZSgpLnN1Yihjb2wuY2VudGVyKTtcbiAgICAgIGNvbnN0IGQgPSBkaWZmLmxlbmd0aCgpO1xuICAgICAgY29uc3QgbWluRCA9IGNvbC5yYWRpdXMgKyBzaGlwUmFkaXVzO1xuICAgICAgaWYgKGQgPCBtaW5EICYmIGQgPiAwLjAwMSkge1xuICAgICAgICBkaWZmLmRpdmlkZVNjYWxhcihkKTtcbiAgICAgICAgdGhpcy5wb3MuY29weShjb2wuY2VudGVyKS5hZGRTY2FsZWRWZWN0b3IoZGlmZiwgbWluRCArIDAuMzUpO1xuICAgICAgICB0aGlzLnZlbC5hZGRTY2FsZWRWZWN0b3IoZGlmZiwgOS41KTtcbiAgICAgICAgdGhpcy52ZWwueSA9IE1hdGgubWF4KHRoaXMudmVsLnksIDMuNSk7XG4gICAgICAgIGlmICh0aGlzLmJ1bXBDb29sZG93biA8PSAwKSB7XG4gICAgICAgICAgY29sbGlkZWQgPSB0cnVlO1xuICAgICAgICAgIHRoaXMuYnVtcENvb2xkb3duID0gMC43NTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFYyIE1vdmluZyBTa3kgSGF6YXJkcyAoR3VzdCBLaXRlcyAmIFJvZ3VlIFBvc3RhbCBEcm9uZXMpXG4gICAgZm9yIChjb25zdCBoeiBvZiBlbnYuaGF6YXJkcykge1xuICAgICAgY29uc3QgZGlmZiA9IHRoaXMucG9zLmNsb25lKCkuc3ViKGh6LnBvcyk7XG4gICAgICBjb25zdCBkID0gZGlmZi5sZW5ndGgoKTtcbiAgICAgIGNvbnN0IG1pbkQgPSBoei5yYWRpdXMgKyBzaGlwUmFkaXVzO1xuICAgICAgaWYgKGQgPCBtaW5EICYmIGQgPiAwLjAwMSkge1xuICAgICAgICBkaWZmLmRpdmlkZVNjYWxhcihkKTtcbiAgICAgICAgdGhpcy5wb3MuY29weShoei5wb3MpLmFkZFNjYWxlZFZlY3RvcihkaWZmLCBtaW5EICsgMC41KTtcbiAgICAgICAgdGhpcy52ZWwuYWRkU2NhbGVkVmVjdG9yKGRpZmYsIGh6LmtpbmQgPT09ICdndXN0X2tpdGUnID8gMTIuMCA6IDEwLjUpO1xuICAgICAgICB0aGlzLnZlbC55ID0gTWF0aC5tYXgodGhpcy52ZWwueSwgMy4yKTtcbiAgICAgICAgaWYgKHRoaXMuYnVtcENvb2xkb3duIDw9IDApIHtcbiAgICAgICAgICBjb2xsaWRlZCA9IHRydWU7XG4gICAgICAgICAgaGl0SGF6YXJkS2luZCA9IGh6LmtpbmQ7XG4gICAgICAgICAgdGhpcy5idW1wQ29vbGRvd24gPSAwLjk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBWaXN1YWwgYW5pbWF0aW9uczogYmFua2luZywgcGl0Y2gsIHByb3BlbGxlciwgd2F2aW5nIHNjYXJmXG4gICAgY29uc3QgdGFyZ2V0QmFuayA9IC1pbnB1dC50dXJuICogKGlzT3ZlcnNpemUgPyAwLjI4IDogMC4zNik7XG4gICAgY29uc3QgdGFyZ2V0UGl0Y2ggPSBpbnB1dC5hc2NlbmQgKiAwLjI0ICsgKHRoaXMuaXNCb29zdGluZyA/IC0wLjA4IDogMCk7XG4gICAgdGhpcy5iYW5rQW5nbGUgKz0gKHRhcmdldEJhbmsgLSB0aGlzLmJhbmtBbmdsZSkgKiBNYXRoLm1pbigxLCBkdCAqIDYuNSk7XG4gICAgdGhpcy5waXRjaEFuZ2xlICs9ICh0YXJnZXRQaXRjaCAtIHRoaXMucGl0Y2hBbmdsZSkgKiBNYXRoLm1pbigxLCBkdCAqIDYuNSk7XG5cbiAgICB0aGlzLnByb3BCb3VuY2VQaGFzZSArPSBkdCAqICh0aGlzLmlzQm9vc3RpbmcgPyAzNiA6IDIwICsgTWF0aC5hYnModGhpcy5zcGVlZCkgKiAwLjYpO1xuICAgIGlmICh0aGlzLnByb3BlbGxlcikge1xuICAgICAgdGhpcy5wcm9wZWxsZXIucm90YXRpb24ueiArPSBkdCAqICh0aGlzLmlzQm9vc3RpbmcgPyAzNCA6IDE4ICsgTWF0aC5hYnModGhpcy5zcGVlZCkgKiAwLjU1KTtcbiAgICAgIGNvbnN0IGJvdW5jZSA9IDEgKyBNYXRoLnNpbih0aGlzLnByb3BCb3VuY2VQaGFzZSkgKiAwLjA3O1xuICAgICAgdGhpcy5wcm9wZWxsZXIuc2NhbGUuc2V0KGJvdW5jZSwgMSAvIE1hdGguc3FydChib3VuY2UpLCAxKTtcbiAgICB9XG4gICAgaWYgKHRoaXMuc2NhcmZUYWlsKSB7XG4gICAgICB0aGlzLnNjYXJmVGFpbC5yb3RhdGlvbi55ID0gTWF0aC5zaW4odGhpcy5wcm9wQm91bmNlUGhhc2UgKiAwLjQ1KSAqIDAuMjg7XG4gICAgfVxuXG4gICAgdGhpcy5zeW5jVHJhbnNmb3JtKCk7XG5cbiAgICByZXR1cm4ge1xuICAgICAgY29sbGlkZWQsXG4gICAgICBpblJhaW4sXG4gICAgICBpbldpbmQsXG4gICAgICBpblNob3J0Y3V0V2luZCxcbiAgICAgIGluRnJvc3RHdXN0LFxuICAgICAgZnJvc3RCbG9ja2VkQnlDaGFybSxcbiAgICAgIGluU3Rvcm1DbG91ZCxcbiAgICAgIGhpdFVwZHJhZnRSaW5nLFxuICAgICAgaGl0SGF6YXJkS2luZCxcbiAgICAgIGF1dG9TdGFiaWxpemluZyxcbiAgICAgIHJlY292ZXJlZCxcbiAgICAgIGJvb3N0U3RhcnRlZCxcbiAgICAgIGFwcHJvYWNoU3BlZWQ6IHRoaXMudmVsLmxlbmd0aCgpLFxuICAgICAgdmVydGljYWxTcGVlZDogdGhpcy52ZWwueSxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZUlkbGVTaG93Y2FzZShkdDogbnVtYmVyLCBlbGFwc2VkOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnBvcy5zZXQoTWF0aC5zaW4oZWxhcHNlZCAqIDAuMjYpICogMjQsIDE1LjUgKyBNYXRoLnNpbihlbGFwc2VkICogMS4xKSAqIDEuMiwgMjggKyBNYXRoLmNvcyhlbGFwc2VkICogMC4yNikgKiAxNCk7XG4gICAgdGhpcy55YXcgPSAtZWxhcHNlZCAqIDAuMjYgKyBNYXRoLlBJICogMC41O1xuICAgIHRoaXMuYmFua0FuZ2xlID0gMC4xNDtcbiAgICB0aGlzLnBpdGNoQW5nbGUgPSBNYXRoLmNvcyhlbGFwc2VkICogMS4xKSAqIDAuMDU7XG4gICAgaWYgKHRoaXMucHJvcGVsbGVyKSB7XG4gICAgICB0aGlzLnByb3BlbGxlci5yb3RhdGlvbi56ICs9IGR0ICogMTY7XG4gICAgfVxuICAgIGlmICh0aGlzLnNjYXJmVGFpbCkge1xuICAgICAgdGhpcy5zY2FyZlRhaWwucm90YXRpb24ueSA9IE1hdGguc2luKGVsYXBzZWQgKiA3LjUpICogMC4yNDtcbiAgICB9XG4gICAgdGhpcy5zeW5jVHJhbnNmb3JtKCk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlQ2FtZXJhKGNhbWVyYTogVEhSRUUuUGVyc3BlY3RpdmVDYW1lcmEsIGR0OiBudW1iZXIsIGlzVGl0bGU6IGJvb2xlYW4sIGVsYXBzZWQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmIChpc1RpdGxlKSB7XG4gICAgICBjb25zdCBkZXNpcmVkUG9zID0gbmV3IFRIUkVFLlZlY3RvcjModGhpcy5wb3MueCArIDEyLCB0aGlzLnBvcy55ICsgNi41LCB0aGlzLnBvcy56ICsgMTgpO1xuICAgICAgY29uc3QgZGVzaXJlZExvb2sgPSBuZXcgVEhSRUUuVmVjdG9yMygwLCA2LCAtMTggKyBNYXRoLnNpbihlbGFwc2VkICogMC4zKSAqIDQpO1xuICAgICAgdGhpcy5jYW1Qb3MubGVycChkZXNpcmVkUG9zLCBNYXRoLm1pbigxLCBkdCAqIDMuMCkpO1xuICAgICAgdGhpcy5jYW1Mb29rLmxlcnAoZGVzaXJlZExvb2ssIE1hdGgubWluKDEsIGR0ICogMy4wKSk7XG4gICAgICBjYW1lcmEucG9zaXRpb24uY29weSh0aGlzLmNhbVBvcyk7XG4gICAgICBjYW1lcmEubG9va0F0KHRoaXMuY2FtTG9vayk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgZGlzdEJhY2sgPSB0aGlzLmlzQm9vc3RpbmcgPyAxOC41IDogMTUuNTtcbiAgICBjb25zdCBoZWlnaHRVcCA9IHRoaXMuaXNCb29zdGluZyA/IDYuMiA6IDUuNjtcbiAgICBjb25zdCBiYWNrWCA9IE1hdGguc2luKHRoaXMueWF3KSAqIGRpc3RCYWNrO1xuICAgIGNvbnN0IGJhY2taID0gTWF0aC5jb3ModGhpcy55YXcpICogZGlzdEJhY2s7XG5cbiAgICBjb25zdCBkZXNpcmVkUG9zID0gbmV3IFRIUkVFLlZlY3RvcjModGhpcy5wb3MueCArIGJhY2tYLCB0aGlzLnBvcy55ICsgaGVpZ2h0VXAsIHRoaXMucG9zLnogKyBiYWNrWik7XG4gICAgY29uc3QgZGVzaXJlZExvb2sgPSBuZXcgVEhSRUUuVmVjdG9yMyhcbiAgICAgIHRoaXMucG9zLnggLSBNYXRoLnNpbih0aGlzLnlhdykgKiAxMCxcbiAgICAgIHRoaXMucG9zLnkgKyAxLjIsXG4gICAgICB0aGlzLnBvcy56IC0gTWF0aC5jb3ModGhpcy55YXcpICogMTBcbiAgICApO1xuXG4gICAgY29uc3QgZWFzZSA9IE1hdGgubWluKDEsIGR0ICogNi41KTtcbiAgICB0aGlzLmNhbVBvcy5sZXJwKGRlc2lyZWRQb3MsIGVhc2UpO1xuICAgIHRoaXMuY2FtTG9vay5sZXJwKGRlc2lyZWRMb29rLCBNYXRoLm1pbigxLCBkdCAqIDguMCkpO1xuICAgIGNhbWVyYS5wb3NpdGlvbi5jb3B5KHRoaXMuY2FtUG9zKTtcbiAgICBjYW1lcmEubG9va0F0KHRoaXMuY2FtTG9vayk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNUcmFuc2Zvcm0oKTogdm9pZCB7XG4gICAgdGhpcy5yb290LnBvc2l0aW9uLmNvcHkodGhpcy5wb3MpO1xuICAgIHRoaXMucm9vdC5yb3RhdGlvbi55ID0gdGhpcy55YXc7XG4gICAgdGhpcy52aXN1YWxUaWx0LnJvdGF0aW9uLnogPSB0aGlzLmJhbmtBbmdsZTtcbiAgICB0aGlzLnZpc3VhbFRpbHQucm90YXRpb24ueCA9IHRoaXMucGl0Y2hBbmdsZTtcbiAgfVxufVxuIiwgImV4cG9ydCB0eXBlIFN0aWNrZXJGYWxsYmFja0tleSA9XG4gIHwgJ2ZyYWdpbGUnXG4gIHwgJ3dhcm0nXG4gIHwgJ3JhaW4nXG4gIHwgJ3BhbmRhJ1xuICB8ICdvdmVyc2l6ZSdcbiAgfCAnZnJhZ2lsZV9nbGFzcydcbiAgfCAnY2hpbGxlZF9mcnVpdCdcbiAgfCAnZXhwcmVzc19zYXRjaGVsJztcblxuZnVuY3Rpb24gc3ZnRGF0YVVyaShzdmc6IHN0cmluZyk6IHN0cmluZyB7XG4gIHJldHVybiBgZGF0YTppbWFnZS9zdmcreG1sO2NoYXJzZXQ9dXRmLTgsJHtlbmNvZGVVUklDb21wb25lbnQoc3ZnLnRyaW0oKSl9YDtcbn1cblxuZXhwb3J0IGNvbnN0IFBBUkNFTF9GQUxMQkFDS19EQVRBX1VSSSA9IHN2Z0RhdGFVcmkoYFxuPHN2ZyB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCIgdmlld0JveD1cIjAgMCA2NCA2NFwiPlxuICA8cmVjdCB4PVwiOFwiIHk9XCIxMlwiIHdpZHRoPVwiNDhcIiBoZWlnaHQ9XCI0MlwiIHJ4PVwiMTBcIiBmaWxsPVwiI2YzZGNjMFwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIzLjVcIi8+XG4gIDxwYXRoIGQ9XCJNOCAyNWg0OE0zMiAxMnY0MlwiIHN0cm9rZT1cIiM4ZjVkMzhcIiBzdHJva2Utd2lkdGg9XCI0LjVcIi8+XG4gIDxjaXJjbGUgY3g9XCIzMlwiIGN5PVwiMzFcIiByPVwiNy41XCIgZmlsbD1cIiNkOTQ2MzJcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMi41XCIvPlxuICA8cGF0aCBkPVwiTTI1IDI2Yy0zLTQtOC0zLTcgMnM2IDQgNyAzTTM5IDI2YzMtNCA4LTMgNyAycy02IDQtNyAzXCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjOGY1ZDM4XCIgc3Ryb2tlLXdpZHRoPVwiMi41XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz5cbjwvc3ZnPlxuYCk7XG5cbmV4cG9ydCBjb25zdCBTVElDS0VSX0ZBTExCQUNLX1VSSVM6IFJlY29yZDxTdGlja2VyRmFsbGJhY2tLZXksIHN0cmluZz4gPSB7XG4gIGZyYWdpbGU6IFBBUkNFTF9GQUxMQkFDS19EQVRBX1VSSSxcbiAgd2FybTogc3ZnRGF0YVVyaShgXG48c3ZnIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIiB2aWV3Qm94PVwiMCAwIDY0IDY0XCI+XG4gIDxwYXRoIGQ9XCJNMTIgMjhoNDBsLTUgMjRIMTd6XCIgZmlsbD1cIiNlMjk0M2FcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMy41XCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+XG4gIDxwYXRoIGQ9XCJNMTggMjhjMC05IDYtMTMgNi02TTQ2IDI4YzAtOS02LTEzLTYtNlwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiI2Q5NDYzMlwiIHN0cm9rZS13aWR0aD1cIjRcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPlxuICA8cGF0aCBkPVwiTTI2IDE4Yy0yLTQgMi03IDAtMTFNMzQgMTljLTItNCAyLTcgMC0xMU00MSAxOGMtMi00IDItNyAwLTExXCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjZjRiNzQwXCIgc3Ryb2tlLXdpZHRoPVwiM1wiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+XG4gIDxjaXJjbGUgY3g9XCIzMlwiIGN5PVwiNDBcIiByPVwiNlwiIGZpbGw9XCIjZmZmNmU0XCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjIuNVwiLz5cbiAgPHBhdGggZD1cIk0zMiAzN3YzLjVsMi41IDEuNVwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjJcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPlxuPC9zdmc+XG5gKSxcbiAgcmFpbjogc3ZnRGF0YVVyaShgXG48c3ZnIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIiB2aWV3Qm94PVwiMCAwIDY0IDY0XCI+XG4gIDxwYXRoIGQ9XCJNMTIgMjhjMC0xMSA5LTE5IDIwLTE5czIwIDggMjAgMTl6XCIgZmlsbD1cIiNmNGI3NDBcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMy41XCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+XG4gIDxwYXRoIGQ9XCJNMzIgOXYzOGMwIDQtNCA1LTUgMlwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjNcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPlxuICA8cmVjdCB4PVwiMTNcIiB5PVwiMzhcIiB3aWR0aD1cIjM4XCIgaGVpZ2h0PVwiMTRcIiByeD1cIjdcIiBmaWxsPVwiI2YzZGNjMFwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIzXCIvPlxuICA8cmVjdCB4PVwiMjlcIiB5PVwiMzdcIiB3aWR0aD1cIjZcIiBoZWlnaHQ9XCIxNlwiIHJ4PVwiMlwiIGZpbGw9XCIjMWQ4YThhXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjJcIi8+XG4gIDxwYXRoIGQ9XCJNMTYgMTRjLTIgNC0yIDYgMCA3czItMyAwLTd6TTUwIDE1Yy0yIDQtMiA2IDAgN3MyLTMgMC03elwiIGZpbGw9XCIjNjNjN2U2XCIgc3Ryb2tlPVwiIzE0NWU2M1wiIHN0cm9rZS13aWR0aD1cIjEuNVwiLz5cbjwvc3ZnPlxuYCksXG4gIHBhbmRhOiBzdmdEYXRhVXJpKGBcbjxzdmcgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiIHZpZXdCb3g9XCIwIDAgNjQgNjRcIj5cbiAgPGNpcmNsZSBjeD1cIjE2XCIgY3k9XCIxN1wiIHI9XCI3XCIgZmlsbD1cIiNkOTQ2MzJcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiM1wiLz5cbiAgPGNpcmNsZSBjeD1cIjQ4XCIgY3k9XCIxN1wiIHI9XCI3XCIgZmlsbD1cIiNkOTQ2MzJcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiM1wiLz5cbiAgPGNpcmNsZSBjeD1cIjMyXCIgY3k9XCIzNFwiIHI9XCIyMFwiIGZpbGw9XCIjZDk1NjMyXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjMuNVwiLz5cbiAgPGVsbGlwc2UgY3g9XCIzMlwiIGN5PVwiMzlcIiByeD1cIjEyXCIgcnk9XCI5XCIgZmlsbD1cIiNmZmY2ZTRcIi8+XG4gIDxyZWN0IHg9XCIxNlwiIHk9XCIxOFwiIHdpZHRoPVwiMTRcIiBoZWlnaHQ9XCIxMFwiIHJ4PVwiNVwiIGZpbGw9XCIjMWQ4YThhXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjIuNVwiLz5cbiAgPHJlY3QgeD1cIjM0XCIgeT1cIjE4XCIgd2lkdGg9XCIxNFwiIGhlaWdodD1cIjEwXCIgcng9XCI1XCIgZmlsbD1cIiMxZDhhOGFcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMi41XCIvPlxuICA8Y2lyY2xlIGN4PVwiMjVcIiBjeT1cIjM1XCIgcj1cIjIuMlwiIGZpbGw9XCIjMzgyNDE5XCIvPlxuICA8Y2lyY2xlIGN4PVwiMzlcIiBjeT1cIjM1XCIgcj1cIjIuMlwiIGZpbGw9XCIjMzgyNDE5XCIvPlxuICA8ZWxsaXBzZSBjeD1cIjMyXCIgY3k9XCIzOVwiIHJ4PVwiM1wiIHJ5PVwiMlwiIGZpbGw9XCIjMzgyNDE5XCIvPlxuICA8cGF0aCBkPVwiTTE4IDQ5aDI4djdIMTh6XCIgZmlsbD1cIiNkOTQ2MzJcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMi41XCIvPlxuPC9zdmc+XG5gKSxcbiAgb3ZlcnNpemU6IHN2Z0RhdGFVcmkoYFxuPHN2ZyB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCIgdmlld0JveD1cIjAgMCA2NCA2NFwiPlxuICA8cmVjdCB4PVwiNlwiIHk9XCIxNFwiIHdpZHRoPVwiNTJcIiBoZWlnaHQ9XCIzOFwiIHJ4PVwiOFwiIGZpbGw9XCIjYzk4ZTUyXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjMuNVwiLz5cbiAgPHBhdGggZD1cIk02IDI2aDUyTTYgNDBoNTJNMjIgMTR2MzhNNDIgMTR2MzhcIiBzdHJva2U9XCIjN2Q0ZjI4XCIgc3Ryb2tlLXdpZHRoPVwiM1wiLz5cbiAgPHJlY3QgeD1cIjI0XCIgeT1cIjI1XCIgd2lkdGg9XCIxNlwiIGhlaWdodD1cIjE0XCIgcng9XCI0XCIgZmlsbD1cIiNmZmY2ZTRcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMi41XCIvPlxuICA8cGF0aCBkPVwiTTI4IDMyaDhNMzIgMjh2OFwiIHN0cm9rZT1cIiNkOTQ2MzJcIiBzdHJva2Utd2lkdGg9XCIyLjVcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPlxuPC9zdmc+XG5gKSxcbiAgZnJhZ2lsZV9nbGFzczogc3ZnRGF0YVVyaShgXG48c3ZnIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIiB2aWV3Qm94PVwiMCAwIDY0IDY0XCI+XG4gIDxyZWN0IHg9XCIxMFwiIHk9XCIxMFwiIHdpZHRoPVwiNDRcIiBoZWlnaHQ9XCI0NFwiIHJ4PVwiMTJcIiBmaWxsPVwiI2Q5ZjRmYlwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIzLjVcIi8+XG4gIDxwYXRoIGQ9XCJNMjIgMThoMjBsLTMgMTVhNyA3IDAgMCAxLTE0IDB6XCIgZmlsbD1cIiM3Y2Q4ZjBcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiM1wiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPlxuICA8cGF0aCBkPVwiTTMyIDM5djlNMjQgNDhoMTZcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiM1wiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+XG4gIDxwYXRoIGQ9XCJNMjcgMjJsNCA1LTIgNFwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiI2ZmZlwiIHN0cm9rZS13aWR0aD1cIjIuMlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+XG48L3N2Zz5cbmApLFxuICBjaGlsbGVkX2ZydWl0OiBzdmdEYXRhVXJpKGBcbjxzdmcgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiIHZpZXdCb3g9XCIwIDAgNjQgNjRcIj5cbiAgPHJlY3QgeD1cIjlcIiB5PVwiMTRcIiB3aWR0aD1cIjQ2XCIgaGVpZ2h0PVwiNDBcIiByeD1cIjExXCIgZmlsbD1cIiNjZmVmZmZcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMy41XCIvPlxuICA8Y2lyY2xlIGN4PVwiMjZcIiBjeT1cIjM2XCIgcj1cIjEwXCIgZmlsbD1cIiNmNDliMzZcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMi44XCIvPlxuICA8Y2lyY2xlIGN4PVwiMzlcIiBjeT1cIjM4XCIgcj1cIjlcIiBmaWxsPVwiI2U2NTE0MlwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIyLjhcIi8+XG4gIDxwYXRoIGQ9XCJNMzIgMTB2MTJNMjYgMTRsMTIgNE0zOCAxNGwtMTIgNFwiIHN0cm9rZT1cIiMxZDhhOGFcIiBzdHJva2Utd2lkdGg9XCIyLjhcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPlxuPC9zdmc+XG5gKSxcbiAgZXhwcmVzc19zYXRjaGVsOiBzdmdEYXRhVXJpKGBcbjxzdmcgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiIHZpZXdCb3g9XCIwIDAgNjQgNjRcIj5cbiAgPHJlY3QgeD1cIjhcIiB5PVwiMTZcIiB3aWR0aD1cIjQ4XCIgaGVpZ2h0PVwiMzZcIiByeD1cIjEwXCIgZmlsbD1cIiNkOTQ2MzJcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMy41XCIvPlxuICA8cGF0aCBkPVwiTTggMjRsMjQgMTQgMjQtMTRcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiNmZmY2ZTRcIiBzdHJva2Utd2lkdGg9XCIzLjJcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz5cbiAgPHBhdGggZD1cIk0zNSAxMGwtOSAxN2g4bC0yIDE1IDExLTE4aC04elwiIGZpbGw9XCIjZmZkNTVhXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjIuMlwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPlxuPC9zdmc+XG5gKSxcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBzdGlja2VyS2V5RnJvbVBhdGgocGF0aDogc3RyaW5nKTogU3RpY2tlckZhbGxiYWNrS2V5IHtcbiAgaWYgKHBhdGguaW5jbHVkZXMoJ292ZXJzaXplJykpIHJldHVybiAnb3ZlcnNpemUnO1xuICBpZiAocGF0aC5pbmNsdWRlcygnZnJhZ2lsZV9nbGFzcycpKSByZXR1cm4gJ2ZyYWdpbGVfZ2xhc3MnO1xuICBpZiAocGF0aC5pbmNsdWRlcygnY2hpbGxlZF9mcnVpdCcpKSByZXR1cm4gJ2NoaWxsZWRfZnJ1aXQnO1xuICBpZiAocGF0aC5pbmNsdWRlcygnZXhwcmVzc19zYXRjaGVsJykpIHJldHVybiAnZXhwcmVzc19zYXRjaGVsJztcbiAgaWYgKHBhdGguaW5jbHVkZXMoJ3dhcm0nKSkgcmV0dXJuICd3YXJtJztcbiAgaWYgKHBhdGguaW5jbHVkZXMoJ3JhaW4nKSkgcmV0dXJuICdyYWluJztcbiAgaWYgKHBhdGguaW5jbHVkZXMoJ3BhbmRhJykpIHJldHVybiAncGFuZGEnO1xuICByZXR1cm4gJ2ZyYWdpbGUnO1xufVxuXG5jb25zdCByZXNvbHZlZEJsb2JVcmxzID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcbmNvbnN0IGZhaWxlZEZldGNoZXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcblxuYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZVZpYUZldGNoKHNyY1BhdGg6IHN0cmluZyk6IFByb21pc2U8c3RyaW5nIHwgbnVsbD4ge1xuICBpZiAocmVzb2x2ZWRCbG9iVXJscy5oYXMoc3JjUGF0aCkpIHJldHVybiByZXNvbHZlZEJsb2JVcmxzLmdldChzcmNQYXRoKSE7XG4gIGlmIChmYWlsZWRGZXRjaGVzLmhhcyhzcmNQYXRoKSkgcmV0dXJuIG51bGw7XG4gIHRyeSB7XG4gICAgY29uc3QgcmVzcCA9IGF3YWl0IGZldGNoKHNyY1BhdGgpO1xuICAgIGlmICghcmVzcC5vaykge1xuICAgICAgZmFpbGVkRmV0Y2hlcy5hZGQoc3JjUGF0aCk7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gICAgY29uc3QgYmxvYiA9IGF3YWl0IHJlc3AuYmxvYigpO1xuICAgIGlmICghYmxvYi5zaXplIHx8IChibG9iLnR5cGUgJiYgIWJsb2IudHlwZS5zdGFydHNXaXRoKCdpbWFnZS8nKSkpIHtcbiAgICAgIGZhaWxlZEZldGNoZXMuYWRkKHNyY1BhdGgpO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICAgIGNvbnN0IG9ialVybCA9IFVSTC5jcmVhdGVPYmplY3RVUkwoYmxvYik7XG4gICAgcmVzb2x2ZWRCbG9iVXJscy5zZXQoc3JjUGF0aCwgb2JqVXJsKTtcbiAgICByZXR1cm4gb2JqVXJsO1xuICB9IGNhdGNoIHtcbiAgICBmYWlsZWRGZXRjaGVzLmFkZChzcmNQYXRoKTtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gYmluZFN0aWNrZXJJbWFnZShcbiAgaW1nOiBIVE1MSW1hZ2VFbGVtZW50LFxuICBzcmNQYXRoOiBzdHJpbmcsXG4gIGZhbGxiYWNrS2V5OiBTdGlja2VyRmFsbGJhY2tLZXkgPSBzdGlja2VyS2V5RnJvbVBhdGgoc3JjUGF0aClcbik6IHZvaWQge1xuICBpZiAoc3JjUGF0aC5zdGFydHNXaXRoKCdzdmc6JykpIHtcbiAgICBjb25zdCBrZXkgPSBzcmNQYXRoLnNsaWNlKDQpIGFzIFN0aWNrZXJGYWxsYmFja0tleTtcbiAgICBpbWcuZGF0YXNldC50YXJnZXRTcmMgPSBzcmNQYXRoO1xuICAgIGltZy5kYXRhc2V0LmZhbGxiYWNrQXBwbGllZCA9ICcxJztcbiAgICBpbWcub25lcnJvciA9IG51bGw7XG4gICAgaW1nLnNyYyA9IFNUSUNLRVJfRkFMTEJBQ0tfVVJJU1trZXldID8/IFBBUkNFTF9GQUxMQkFDS19EQVRBX1VSSTtcbiAgICByZXR1cm47XG4gIH1cblxuICBpbWcuZGVjb2RpbmcgPSAnc3luYyc7XG4gIGNvbnN0IGNhY2hlZEJsb2IgPSByZXNvbHZlZEJsb2JVcmxzLmdldChzcmNQYXRoKTtcbiAgY29uc3QgZGVzaXJlZFNyYyA9IGNhY2hlZEJsb2IgPz8gc3JjUGF0aDtcblxuICBpZiAoXG4gICAgaW1nLmRhdGFzZXQudGFyZ2V0U3JjID09PSBzcmNQYXRoICYmXG4gICAgKGltZy5kYXRhc2V0LmZhbGxiYWNrQXBwbGllZCA9PT0gJzEnIHx8IChpbWcuY29tcGxldGUgJiYgaW1nLm5hdHVyYWxXaWR0aCA+IDApKVxuICApIHtcbiAgICByZXR1cm47XG4gIH1cbiAgaW1nLmRhdGFzZXQudGFyZ2V0U3JjID0gc3JjUGF0aDtcbiAgaW1nLmRhdGFzZXQuZmFsbGJhY2tBcHBsaWVkID0gJzAnO1xuXG4gIGNvbnN0IGFwcGx5RmFsbGJhY2sgPSAoKTogdm9pZCA9PiB7XG4gICAgaWYgKGltZy5kYXRhc2V0LnRhcmdldFNyYyAhPT0gc3JjUGF0aCB8fCBpbWcuZGF0YXNldC5mYWxsYmFja0FwcGxpZWQgPT09ICcxJykgcmV0dXJuO1xuICAgIGltZy5kYXRhc2V0LmZhbGxiYWNrQXBwbGllZCA9ICcxJztcbiAgICBpbWcuc3JjID0gU1RJQ0tFUl9GQUxMQkFDS19VUklTW2ZhbGxiYWNrS2V5XSA/PyBQQVJDRUxfRkFMTEJBQ0tfREFUQV9VUkk7XG5cbiAgICB2b2lkIHJlc29sdmVWaWFGZXRjaChzcmNQYXRoKS50aGVuKChibG9iVXJsKSA9PiB7XG4gICAgICBpZiAoYmxvYlVybCAmJiBpbWcuZGF0YXNldC50YXJnZXRTcmMgPT09IHNyY1BhdGgpIHtcbiAgICAgICAgaW1nLm9uZXJyb3IgPSBudWxsO1xuICAgICAgICBpbWcuc3JjID0gYmxvYlVybDtcbiAgICAgIH1cbiAgICB9KTtcbiAgfTtcblxuICBpbWcub25lcnJvciA9IGFwcGx5RmFsbGJhY2s7XG4gIGltZy5zcmMgPSBkZXNpcmVkU3JjO1xufVxuXG5jb25zdCBwcmVsb2FkZWRJbWFnZXM6IEhUTUxJbWFnZUVsZW1lbnRbXSA9IFtdO1xuXG5leHBvcnQgZnVuY3Rpb24gcHJlbG9hZFVpU3RpY2tlcnMoKTogdm9pZCB7XG4gIGlmIChwcmVsb2FkZWRJbWFnZXMubGVuZ3RoID4gMCkgcmV0dXJuO1xuICBjb25zdCBlbnRyaWVzOiBzdHJpbmdbXSA9IFtcbiAgICAnYXNzZXRzL3VpL3N0aWNrZXJfZnJhZ2lsZS5wbmcnLFxuICAgICdhc3NldHMvdWkvc3RpY2tlcl93YXJtLnBuZycsXG4gICAgJ2Fzc2V0cy91aS9zdGlja2VyX3JhaW4ucG5nJyxcbiAgICAnYXNzZXRzL3VpL3N0aWNrZXJfcGFuZGEucG5nJyxcbiAgXTtcbiAgZm9yIChjb25zdCBwYXRoIG9mIGVudHJpZXMpIHtcbiAgICBjb25zdCBwcmUgPSBuZXcgSW1hZ2UoKTtcbiAgICBwcmUuZGVjb2RpbmcgPSAnc3luYyc7XG4gICAgcHJlLnNyYyA9IHBhdGg7XG4gICAgcHJlLmRlY29kZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIHByZWxvYWRlZEltYWdlcy5wdXNoKHByZSk7XG4gIH1cbn1cblxuZXhwb3J0IHR5cGUgVWlTdmdOYW1lID1cbiAgfCAnc3RhcidcbiAgfCAnc3RhckVtcHR5J1xuICB8ICd0cm9waHknXG4gIHwgJ3N0YW1wJ1xuICB8ICdwYXJjZWwnXG4gIHwgJ2Nsb3VkQXJyb3cnXG4gIHwgJ2Nsb3VkU3VuJ1xuICB8ICdjYWxlbmRhcidcbiAgfCAnc3RvcHdhdGNoJ1xuICB8ICdsb2NrJ1xuICB8ICdzcGVha2VyT24nXG4gIHwgJ3NwZWFrZXJPZmYnXG4gIHwgJ2hlbHAnXG4gIHwgJ21lbnUnXG4gIHwgJ3BhdXNlJ1xuICB8ICdwbGF5J1xuICB8ICdnbG9iZSdcbiAgfCAncmVjb3ZlcidcbiAgfCAnYm9sdCdcbiAgfCAnYmFjaydcbiAgfCAnaG9tZSdcbiAgfCAnd29vbCdcbiAgfCAnd2luZCdcbiAgfCAndW1icmVsbGEnXG4gIHwgJ3NwYXJrbGUnXG4gIHwgJ3JhaW4nXG4gIHwgJ3dhcm4nXG4gIHwgJ2Nsb3NlJ1xuICB8ICdzbm93Zmxha2UnXG4gIHwgJ2JlbGwnXG4gIHwgJ3JlcGFpcidcbiAgfCAncHJhY3RpY2UnO1xuXG5leHBvcnQgY29uc3QgVUlfU1ZHOiBSZWNvcmQ8VWlTdmdOYW1lLCBzdHJpbmc+ID0ge1xuICBzdGFyOiBgPHN2ZyBjbGFzcz1cInVpLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cGF0aCBkPVwiTTEyIDIuNGwyLjggNS43IDYuMy45LTQuNSA0LjQgMS4xIDYuM0wxMiAxNi43bC01LjcgMyAxLjEtNi4zTDIuOSA5bDYuMy0uOXpcIiBmaWxsPVwiI2Y0Yjc0MFwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIxLjhcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBzdGFyRW1wdHk6IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNMTIgMi40bDIuOCA1LjcgNi4zLjktNC41IDQuNCAxLjEgNi4zTDEyIDE2LjdsLTUuNyAzIDEuMS02LjNMMi45IDlsNi4zLS45elwiIGZpbGw9XCJyZ2JhKDU2LDM2LDI1LDAuMTIpXCIgc3Ryb2tlPVwiIzllODI2OVwiIHN0cm9rZS13aWR0aD1cIjEuOFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPjwvc3ZnPmAsXG4gIHRyb3BoeTogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBhdGggZD1cIk03IDRoMTB2NWE1IDUgMCAwIDEtMTAgMFY0elwiIGZpbGw9XCIjZjRiNzQwXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjEuOFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPjxwYXRoIGQ9XCJNNyA2SDQuNWEyIDIgMCAwIDAgMCA0SDdNMTcgNmgyLjVhMiAyIDAgMCAxIDAgNEgxN00xMiAxNHY0TTguNSAyMGg3XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBzdGFtcDogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHJlY3QgeD1cIjNcIiB5PVwiNFwiIHdpZHRoPVwiMThcIiBoZWlnaHQ9XCIxNlwiIHJ4PVwiM1wiIGZpbGw9XCIjZmZmNmU0XCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMlwiLz48cGF0aCBkPVwiTTYgOGgxMk02IDEyaDdcIiBzdHJva2U9XCIjZDk0NjMyXCIgc3Ryb2tlLXdpZHRoPVwiMlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PGNpcmNsZSBjeD1cIjE1LjVcIiBjeT1cIjE0LjVcIiByPVwiMi42XCIgZmlsbD1cIiNkOTQ2MzJcIi8+PC9zdmc+YCxcbiAgcGFyY2VsOiBgPHN2ZyBjbGFzcz1cInVpLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cmVjdCB4PVwiNFwiIHk9XCI1XCIgd2lkdGg9XCIxNlwiIGhlaWdodD1cIjE0XCIgcng9XCIzXCIgZmlsbD1cIiNmMGQzYWFcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIvPjxwYXRoIGQ9XCJNNCAxMWgxNk0xMiA1djE0XCIgc3Ryb2tlPVwiIzhmNWQzOFwiIHN0cm9rZS13aWR0aD1cIjEuOFwiLz48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjExXCIgcj1cIjIuM1wiIGZpbGw9XCIjZDk0NjMyXCIvPjwvc3ZnPmAsXG4gIGNsb3VkQXJyb3c6IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNNi41IDE4LjVoMTAuOGEzLjggMy44IDAgMCAwIC41LTcuNkE1LjIgNS4yIDAgMCAwIDcuNyA5LjZhMy45IDMuOSAwIDAgMC0xLjIgOC45elwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIiBmaWxsLW9wYWNpdHk9XCIwLjIyXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PHBhdGggZD1cIk0xMiAxNVY3LjVtMCAwbC0zIDNtMy0zbDMgM1wiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMi4xXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPjwvc3ZnPmAsXG4gIGNsb3VkU3VuOiBgPHN2ZyBjbGFzcz1cInVpLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48Y2lyY2xlIGN4PVwiMTYuMlwiIGN5PVwiNy44XCIgcj1cIjMuNFwiIGZpbGw9XCIjZjRiNzQwXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMS41XCIvPjxwYXRoIGQ9XCJNNi4yIDE4LjVoMTAuNWEzLjUgMy41IDAgMCAwIC40LTcgNC45IDQuOSAwIDAgMC05LjUtMS4yIDMuNyAzLjcgMCAwIDAtMS40IDguMnpcIiBmaWxsPVwiI2ZmZjZlNFwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjEuOFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPjwvc3ZnPmAsXG4gIGNhbGVuZGFyOiBgPHN2ZyBjbGFzcz1cInVpLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cmVjdCB4PVwiNFwiIHk9XCI1XCIgd2lkdGg9XCIxNlwiIGhlaWdodD1cIjE1XCIgcng9XCIzXCIgZmlsbD1cIiNmZmY2ZTRcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIxLjhcIi8+PHBhdGggZD1cIk00IDEwaDE2TTggMy41djNNMTYgMy41djNcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIxLjhcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTVcIiByPVwiMi4yXCIgZmlsbD1cIiNkOTQ2MzJcIi8+PC9zdmc+YCxcbiAgc3RvcHdhdGNoOiBgPHN2ZyBjbGFzcz1cInVpLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEzLjVcIiByPVwiN1wiIGZpbGw9XCIjZmZmNmU0XCIgZmlsbC1vcGFjaXR5PVwiMC4xOFwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjEuOFwiLz48cGF0aCBkPVwiTTkuNSAzLjVoNU0xMiAzLjV2M00xMiAxMy41bDIuOC0yLjRcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjEuOFwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgbG9jazogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHJlY3QgeD1cIjVcIiB5PVwiMTAuNVwiIHdpZHRoPVwiMTRcIiBoZWlnaHQ9XCIxMFwiIHJ4PVwiMi41XCIgZmlsbD1cImN1cnJlbnRDb2xvclwiIGZpbGwtb3BhY2l0eT1cIjAuMTZcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIxLjhcIi8+PHBhdGggZD1cIk04LjUgMTAuNVY3LjhhMy41IDMuNSAwIDAgMSA3IDB2Mi43XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIxLjhcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjwvc3ZnPmAsXG4gIHNwZWFrZXJPbjogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBhdGggZD1cIk00LjUgOS41aDMuOGw0LjctNHYxM2wtNC43LTRINC41elwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIiBmaWxsLW9wYWNpdHk9XCIwLjJcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIxLjhcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48cGF0aCBkPVwiTTE2LjIgOC44YTQuOCA0LjggMCAwIDEgMCA2LjRNMTguOCA2LjVhOCA4IDAgMCAxIDAgMTFcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjEuOFwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgc3BlYWtlck9mZjogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBhdGggZD1cIk00LjUgOS41aDMuOGw0LjctNHYxM2wtNC43LTRINC41elwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIiBmaWxsLW9wYWNpdHk9XCIwLjE0XCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PHBhdGggZD1cIk0xNi4yIDkuNWw0LjUgNU0yMC43IDkuNWwtNC41IDVcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiNkOTQ2MzJcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBoZWxwOiBgPHN2ZyBjbGFzcz1cInVpLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEyXCIgcj1cIjlcIiBmaWxsPVwiY3VycmVudENvbG9yXCIgZmlsbC1vcGFjaXR5PVwiMC4xXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIvPjxwYXRoIGQ9XCJNOS42IDkuM2EyLjYgMi42IDAgMCAxIDQuOSAxLjFjMCAxLjYtMi41IDItMi41IDMuNlwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMS45XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjE3LjJcIiByPVwiMS4xXCIgZmlsbD1cImN1cnJlbnRDb2xvclwiLz48L3N2Zz5gLFxuICBtZW51OiBgPHN2ZyBjbGFzcz1cInVpLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cGF0aCBkPVwiTTUgN2gxNE01IDEyaDE0TTUgMTdoMTRcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjIuMlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgcGF1c2U6IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxyZWN0IHg9XCI2XCIgeT1cIjVcIiB3aWR0aD1cIjQuNVwiIGhlaWdodD1cIjE0XCIgcng9XCIxLjVcIiBmaWxsPVwiY3VycmVudENvbG9yXCIvPjxyZWN0IHg9XCIxMy41XCIgeT1cIjVcIiB3aWR0aD1cIjQuNVwiIGhlaWdodD1cIjE0XCIgcng9XCIxLjVcIiBmaWxsPVwiY3VycmVudENvbG9yXCIvPjwvc3ZnPmAsXG4gIHBsYXk6IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNNyA1LjVsMTEgNi41LTExIDYuNXpcIiBmaWxsPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMS41XCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgZ2xvYmU6IGA8c3ZnIGNsYXNzPVwidWktc3ZnIGdsb2JlLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEyXCIgcj1cIjlcIiBmaWxsPVwiIzYzZDFjZlwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIxLjhcIi8+PHBhdGggZD1cIk0xMiAzYzIuOCAyLjQgNC4yIDUuNCA0LjIgOXMtMS40IDYuNi00LjIgOWMtMi44LTIuNC00LjItNS40LTQuMi05UzkuMiA1LjQgMTIgM3pcIiBmaWxsPVwiI2ZmZjZlNFwiIGZpbGwtb3BhY2l0eT1cIjAuNVwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIxLjVcIi8+PHBhdGggZD1cIk0zLjUgMTJoMTdNNSA3LjhjMi4yIDEgNC42IDEuNSA3IDEuNXM0LjgtLjUgNy0xLjVNNSAxNi4yYzIuMi0xIDQuNi0xLjUgNy0xLjVzNC44LjUgNyAxLjVcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIxLjRcIi8+PC9zdmc+YCxcbiAgcmVjb3ZlcjogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBhdGggZD1cIk00LjUgMTFhNy41IDcuNSAwIDEgMSAyLjIgNS4zXCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48cGF0aCBkPVwiTTQuNSA2LjVWMTFIOVwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBib2x0OiBgPHN2ZyBjbGFzcz1cInVpLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cGF0aCBkPVwiTTEzLjUgMi41TDYuNSAxM2g1bC0xIDguNUwxNy41IDExaC01elwiIGZpbGw9XCIjZmZkNTVhXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjEuNVwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPjwvc3ZnPmAsXG4gIGJhY2s6IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNMTggMTJINm0wIDBsNS01bS01IDVsNSA1XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyLjJcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgaG9tZTogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBhdGggZD1cIk00IDExLjVMMTIgNC41bDggN1YyMGgtNS41di01aC01djVINHpcIiBmaWxsPVwiY3VycmVudENvbG9yXCIgZmlsbC1vcGFjaXR5PVwiMC4xNFwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjEuOFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPjwvc3ZnPmAsXG4gIHdvb2w6IGA8c3ZnIGNsYXNzPVwidWktc3ZnIHVpLXN2Zy1sZ1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEyXCIgcj1cIjguNVwiIGZpbGw9XCIjZjdjOGI4XCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjEuOFwiLz48cGF0aCBkPVwiTTYgOS41YzMuNS0yLjUgOC41LTIuNSAxMiAwTTUuNSAxMy41YzQuNS0yIDkuNSAxIDEzLTFNOSA1LjVjMiA0LjUgMiA5IDAgMTNcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiNkOTQ2MzJcIiBzdHJva2Utd2lkdGg9XCIxLjZcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjwvc3ZnPmAsXG4gIHdpbmQ6IGA8c3ZnIGNsYXNzPVwidWktc3ZnIHVpLXN2Zy1sZ1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cGF0aCBkPVwiTTMuNSA5LjVoMTEuNWEyLjUgMi41IDAgMSAwLTIuNS0yLjVNMy41IDE0aDE0LjVhMi41IDIuNSAwIDEgMS0yLjUgMi41TTMuNSAxOGg3XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjMWQ4YThhXCIgc3Ryb2tlLXdpZHRoPVwiMlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgdW1icmVsbGE6IGA8c3ZnIGNsYXNzPVwidWktc3ZnIHVpLXN2Zy1sZ1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cGF0aCBkPVwiTTMuNSAxMi41YTguNSA4LjUgMCAwIDEgMTcgMHpcIiBmaWxsPVwiI2Y0Yjc0MFwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIxLjhcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48cGF0aCBkPVwiTTEyIDR2MTQuNWEyIDIgMCAwIDEtMy44LjdcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIxLjhcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjwvc3ZnPmAsXG4gIHNwYXJrbGU6IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNMTIgMi41bDIuMiA2LjhMMjEgMTEuNWwtNi44IDIuMkwxMiAyMC41bC0yLjItNi44TDMgMTEuNWw2LjgtMi4yelwiIGZpbGw9XCIjZjRiNzQwXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjEuNVwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPjwvc3ZnPmAsXG4gIHJhaW46IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNNi41IDE0LjVoMTAuNWEzLjIgMy4yIDAgMCAwIC40LTYuNCA0LjYgNC42IDAgMCAwLTguOS0xLjEgMy40IDMuNCAwIDAgMC0yIDcuNXpcIiBmaWxsPVwiIzYzODc5YlwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIxLjZcIi8+PHBhdGggZD1cIk04LjUgMTcuNWwtMSAzTTEyLjUgMTcuNWwtMSAzTTE2LjUgMTcuNWwtMSAzXCIgc3Ryb2tlPVwiIzFkOGE4YVwiIHN0cm9rZS13aWR0aD1cIjEuOFwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgd2FybjogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBhdGggZD1cIk0xMiAzLjVMMjEgMTkuNUgzelwiIGZpbGw9XCIjZjRiNzQwXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjEuOFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPjxwYXRoIGQ9XCJNMTIgOS41djQuNVwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjE2LjdcIiByPVwiMS4xXCIgZmlsbD1cIiMzODI0MTlcIi8+PC9zdmc+YCxcbiAgY2xvc2U6IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNNiA2bDEyIDEyTTE4IDZMNiAxOFwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMi4yXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBzbm93Zmxha2U6IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNMTIgM3YxOE00LjIgNy41bDE1LjYgOU0xOS44IDcuNWwtMTUuNiA5XCIgc3Ryb2tlPVwiIzJmOWVjNFwiIHN0cm9rZS13aWR0aD1cIjJcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTJcIiByPVwiMi41XCIgZmlsbD1cIiNkOGY1ZmZcIiBzdHJva2U9XCIjMmY5ZWM0XCIgc3Ryb2tlLXdpZHRoPVwiMS41XCIvPjwvc3ZnPmAsXG4gIGJlbGw6IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNMTIgNGE1IDUgMCAwIDAtNSA1djRsLTIgMi41aDE0TDE3IDEzVjlhNSA1IDAgMCAwLTUtNXpcIiBmaWxsPVwiI2Y0Yjc0MFwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIxLjhcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48cGF0aCBkPVwiTTkuOCAxOGEyLjIgMi4yIDAgMCAwIDQuNCAwXCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48L3N2Zz5gLFxuICByZXBhaXI6IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxyZWN0IHg9XCI0XCIgeT1cIjZcIiB3aWR0aD1cIjE2XCIgaGVpZ2h0PVwiMTJcIiByeD1cIjRcIiBmaWxsPVwiI2ZmZTRkNlwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIxLjhcIi8+PHBhdGggZD1cIk0xMiA5djZNOSAxMmg2XCIgc3Ryb2tlPVwiI2Q5NDYzMlwiIHN0cm9rZS13aWR0aD1cIjIuMlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgcHJhY3RpY2U6IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTJcIiByPVwiOC41XCIgZmlsbD1cIiNlMWY2ZjVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIxLjhcIi8+PHBhdGggZD1cIk0xMiA3djVsMy41IDJcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjEuOVwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PC9zdmc+YCxcbn07XG4iLCAiaW1wb3J0IHsgTE9BRE9VVFMsIFJPVVRFX0dST1VQUyB9IGZyb20gJy4uL2NvbnRyYWN0cyc7XG5pbXBvcnQgeyBnZXRTdHJpbmdzIH0gZnJvbSAnLi4vaTE4bic7XG5pbXBvcnQgdHlwZSB7XG4gIEFjdGl2ZUJ1ZmZzLFxuICBBY3RpdmVDb250cmFjdFN0YXRlLFxuICBDb250cmFjdERlZixcbiAgTG9hZG91dElkLFxuICBMb2NhbGUsXG4gIFBhcmNlbFJ1bGUsXG4gIFBpY2t1cEtpbmQsXG4gIFJvdXRlR3JvdXBJZCxcbiAgUnVuTW9kZSxcbiAgU2F2ZURhdGEsXG4gIFNjcmVlblN0YXRlLFxufSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQge1xuICBQQVJDRUxfRkFMTEJBQ0tfREFUQV9VUkksXG4gIFVJX1NWRyxcbiAgYmluZFN0aWNrZXJJbWFnZSxcbiAgcHJlbG9hZFVpU3RpY2tlcnMsXG4gIHN0aWNrZXJLZXlGcm9tUGF0aCxcbiAgdHlwZSBVaVN2Z05hbWUsXG59IGZyb20gJy4uL3VpL2ljb25zJztcblxuZXhwb3J0IGludGVyZmFjZSBIdWRDYWxsYmFja3Mge1xuICBvblNlbGVjdE1vZGU6IChtb2RlOiBSdW5Nb2RlKSA9PiB2b2lkO1xuICBvblN0YXJ0RnJvbVRpdGxlOiAoKSA9PiB2b2lkO1xuICBvbkJhY2tUb1RpdGxlOiAoKSA9PiB2b2lkO1xuICBvblNlbGVjdFJvdXRlOiAocm91dGU6IFJvdXRlR3JvdXBJZCkgPT4gdm9pZDtcbiAgb25Ub2dnbGVDb250cmFjdDogKGlkOiBzdHJpbmcpID0+IHZvaWQ7XG4gIG9uU2VsZWN0TG9hZG91dDogKGlkOiBMb2Fkb3V0SWQpID0+IHZvaWQ7XG4gIG9uTGF1bmNoRmxpZ2h0OiAoKSA9PiB2b2lkO1xuICBvblJlcGxheTogKCkgPT4gdm9pZDtcbiAgb25Ub2dnbGVNdXRlOiAoKSA9PiB2b2lkO1xuICBvblRvZ2dsZUxhbmc6ICgpID0+IHZvaWQ7XG4gIG9uUmVjb3ZlcjogKCkgPT4gdm9pZDtcbiAgb25QYXVzZVRvZ2dsZTogKHBhdXNlZDogYm9vbGVhbikgPT4gdm9pZDtcbiAgb25IZWxwVG9nZ2xlPzogKG9wZW46IGJvb2xlYW4pID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgUmVzdWx0c1BhcmFtcyB7XG4gIHN0YXJzOiBudW1iZXI7XG4gIHNjb3JlOiBudW1iZXI7XG4gIGF2Z0NvbmRpdGlvbjogbnVtYmVyO1xuICB0b3RhbEJvbnVzOiBudW1iZXI7XG4gIHVubG9ja0Jhbm5lclRleHQ6IHN0cmluZyB8IG51bGw7XG4gIHNhdmU6IFNhdmVEYXRhO1xufVxuXG5leHBvcnQgY2xhc3MgSHVkU3lzdGVtIHtcbiAgcHJpdmF0ZSBzY3JlZW5UaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzY3JlZW4tdGl0bGUnKSE7XG4gIHByaXZhdGUgc2NyZWVuQ29udHJhY3RzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NjcmVlbi1jb250cmFjdHMnKSE7XG4gIHByaXZhdGUgc2NyZWVuSHVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NjcmVlbi1odWQnKSE7XG4gIHByaXZhdGUgc2NyZWVuUmVzdWx0cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzY3JlZW4tcmVzdWx0cycpITtcblxuICBwcml2YXRlIHRpdGxlU3RpY2tlckltZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1zdGlja2VyLWltZycpIGFzIEhUTUxJbWFnZUVsZW1lbnQ7XG4gIHByaXZhdGUgdGl0bGVNYWluSGVhZGluZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1tYWluLWhlYWRpbmcnKSE7XG4gIHByaXZhdGUgdGl0bGVTdWJIZWFkaW5nID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLXN1Yi1oZWFkaW5nJykhO1xuICBwcml2YXRlIHRpdGxlUmVjb3JkcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1yZWNvcmRzJykhO1xuICBwcml2YXRlIGJ0bkxhbmdUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbGFuZy10aXRsZScpITtcbiAgcHJpdmF0ZSBidG5NdXRlVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUtdGl0bGUnKSE7XG4gIHByaXZhdGUgYnRuSGVscFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1oZWxwLXRpdGxlJykhO1xuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpITtcbiAgcHJpdmF0ZSBtb2RlRnJlZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RlLWZyZWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBtb2RlRGFpbHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kZS1kYWlseScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIG1vZGVUaW1lVHJpYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kZS10aW1ldHJpYWwnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBtb2RlUHJhY3RpY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kZS1wcmFjdGljZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgYm9hcmRUaXRsZUhlYWRpbmcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm9hcmQtdGl0bGUtaGVhZGluZycpITtcbiAgcHJpdmF0ZSBjb250cmFjdE1vZGVCYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb250cmFjdC1tb2RlLWJhZGdlJykhO1xuICBwcml2YXRlIHJvdXRlU2VsZWN0TGJsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JvdXRlLXNlbGVjdC1sYmwnKSE7XG4gIHByaXZhdGUgcm91dGVSb3cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncm91dGUtcm93JykhO1xuICBwcml2YXRlIGNvbnRyYWN0UHJvbXB0TGJsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbnRyYWN0LXByb21wdC1sYmwnKSE7XG4gIHByaXZhdGUgY29udHJhY3RDb3VudExibCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb250cmFjdC1jb3VudC1sYmwnKSE7XG4gIHByaXZhdGUgY29udHJhY3RHcmlkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbnRyYWN0LWdyaWQnKSE7XG4gIHByaXZhdGUgbG9hZG91dFNlbGVjdExibCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsb2Fkb3V0LXNlbGVjdC1sYmwnKSE7XG4gIHByaXZhdGUgbG9hZG91dFJvdyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsb2Fkb3V0LXJvdycpITtcbiAgcHJpdmF0ZSBidG5CYWNrVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWJhY2stdGl0bGUnKSE7XG4gIHByaXZhdGUgYnRuTGF1bmNoID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1sYXVuY2gnKSE7XG5cbiAgcHJpdmF0ZSBodWRQYXJjZWxJbWcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXBhcmNlbC1pbWcnKSBhcyBIVE1MSW1hZ2VFbGVtZW50O1xuICBwcml2YXRlIGh1ZFBhcmNlbFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1wYXJjZWwtdGl0bGUnKSE7XG4gIHByaXZhdGUgaHVkUHJvZ3Jlc3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXByb2dyZXNzJykhO1xuICBwcml2YXRlIGh1ZENvbmRGaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1jb25kLWZpbGwnKSE7XG4gIHByaXZhdGUgaHVkQnVmZnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJ1ZmZzJykhO1xuICBwcml2YXRlIGh1ZEFycm93ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1hcnJvdycpITtcbiAgcHJpdmF0ZSBodWRUYXJnZXRJY29uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10YXJnZXQtaWNvbicpITtcbiAgcHJpdmF0ZSBodWRUYXJnZXROYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10YXJnZXQtbmFtZScpITtcbiAgcHJpdmF0ZSBodWRUYXJnZXREaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10YXJnZXQtZGlzdCcpITtcbiAgcHJpdmF0ZSBodWRBbHRCYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYWx0LWJhZGdlJykhO1xuICBwcml2YXRlIGh1ZFRpbWVyUGlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdGltZXItcGlsbCcpITtcbiAgcHJpdmF0ZSBodWRUaW1lckljb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRpbWVyLWljb24nKSE7XG4gIHByaXZhdGUgaHVkVGltZXJUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10aW1lci10ZXh0JykhO1xuICBwcml2YXRlIGh1ZFNjb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zY29yZScpITtcbiAgcHJpdmF0ZSBodWRCb29zdFBpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJvb3N0LXBpbGwnKSE7XG4gIHByaXZhdGUgaHVkQm9vc3RJY29uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1ib29zdC1pY29uJykhO1xuICBwcml2YXRlIGh1ZEJvb3N0RmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYm9vc3QtZmlsbCcpITtcbiAgcHJpdmF0ZSBodWRUb2FzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdG9hc3QnKSE7XG4gIHByaXZhdGUgaHVkVG9hc3RJY29uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10b2FzdC1pY29uJykhO1xuICBwcml2YXRlIGh1ZFRvYXN0VGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdG9hc3QtdGV4dCcpITtcbiAgcHJpdmF0ZSBidG5QYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UnKSE7XG5cbiAgcHJpdmF0ZSBwYXVzZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncGF1c2Utb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBwYXVzZVRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BhdXNlLXRpdGxlJykhO1xuICBwcml2YXRlIGJ0bkxhbmdQYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbGFuZy1wYXVzZScpITtcbiAgcHJpdmF0ZSBidG5SZXN1bWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3VtZScpITtcbiAgcHJpdmF0ZSBidG5SZWNvdmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZWNvdmVyJykhO1xuICBwcml2YXRlIGJ0bk11dGVQYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZS1wYXVzZScpITtcbiAgcHJpdmF0ZSBidG5QYXVzZUhlbHAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBhdXNlLWhlbHAnKSE7XG4gIHByaXZhdGUgYnRuUGF1c2VUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UtdGl0bGUnKSE7XG5cbiAgcHJpdmF0ZSBoZWxwRHJhd2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hlbHAtZHJhd2VyJykhO1xuICBwcml2YXRlIGhlbHBUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdoZWxwLXRpdGxlJykhO1xuICBwcml2YXRlIGhlbHBCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hlbHAtYm9keScpITtcbiAgcHJpdmF0ZSBidG5DbG9zZUhlbHAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLWhlbHAnKSE7XG4gIHByaXZhdGUgYnRuSGVscE9rID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1oZWxwLW9rJykhO1xuXG4gIHByaXZhdGUgcmVzU3RhcnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzLXN0YXJzJykhO1xuICBwcml2YXRlIHJlc1RpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy10aXRsZScpITtcbiAgcHJpdmF0ZSByZXNTY29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXMtc2NvcmUnKSE7XG4gIHByaXZhdGUgcmVzU2NvcmVMYmwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzLXNjb3JlLWxibCcpITtcbiAgcHJpdmF0ZSByZXNDb25kID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy1jb25kJykhO1xuICBwcml2YXRlIHJlc0NvbmRMYmwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzLWNvbmQtbGJsJykhO1xuICBwcml2YXRlIHJlc0FjYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXMtYWNjJykhO1xuICBwcml2YXRlIHJlc0FjY0xibCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXMtYWNjLWxibCcpITtcbiAgcHJpdmF0ZSByZXNVbmxvY2sgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzLXVubG9jaycpITtcbiAgcHJpdmF0ZSByZXNCZXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy1iZXN0JykhO1xuICBwcml2YXRlIGJ0blJlcGxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVwbGF5JykhO1xuICBwcml2YXRlIGJ0blRvVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRvLXRpdGxlJykhO1xuXG4gIHByaXZhdGUgbGFuZzogTG9jYWxlID0gJ3poLVRXJztcbiAgcHJpdmF0ZSBtdXRlZCA9IGZhbHNlO1xuICBwcml2YXRlIHBhdXNlT3BlbiA9IGZhbHNlO1xuICBwcml2YXRlIHRvYXN0VGltZXIgPSAwO1xuICBwcml2YXRlIGxhc3RIdWRTdGlja2VyUGF0aCA9ICcnO1xuICBwcml2YXRlIGxhc3RUYXJnZXRLaW5kOiAncGlja3VwJyB8ICdkZWxpdmVyeScgfCAnbm9uZScgfCAnJyA9ICcnO1xuICBwcml2YXRlIGxhc3RSZXN1bHRzUGFyYW1zOiBSZXN1bHRzUGFyYW1zIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3IocHJpdmF0ZSBjYjogSHVkQ2FsbGJhY2tzLCBpbml0aWFsTGFuZzogTG9jYWxlID0gJ3poLVRXJykge1xuICAgIHRoaXMubGFuZyA9IGluaXRpYWxMYW5nO1xuICAgIHByZWxvYWRVaVN0aWNrZXJzKCk7XG4gICAgYmluZFN0aWNrZXJJbWFnZSh0aGlzLnRpdGxlU3RpY2tlckltZywgJ2Fzc2V0cy91aS9zdGlja2VyX3BhbmRhLnBuZycsICdwYW5kYScpO1xuICAgIGJpbmRTdGlja2VySW1hZ2UodGhpcy5odWRQYXJjZWxJbWcsICdhc3NldHMvdWkvc3RpY2tlcl9mcmFnaWxlLnBuZycsICdmcmFnaWxlJyk7XG4gICAgaWYgKCF0aGlzLmh1ZFBhcmNlbEltZy5nZXRBdHRyaWJ1dGUoJ3NyYycpKSB7XG4gICAgICB0aGlzLmh1ZFBhcmNlbEltZy5zcmMgPSBQQVJDRUxfRkFMTEJBQ0tfREFUQV9VUkk7XG4gICAgfVxuXG4gICAgdGhpcy5odWRUaW1lckljb24uaW5uZXJIVE1MID0gVUlfU1ZHLnN0b3B3YXRjaDtcbiAgICB0aGlzLmh1ZEJvb3N0SWNvbi5pbm5lckhUTUwgPSBVSV9TVkcuYm9sdDtcbiAgICB0aGlzLmJ0blBhdXNlLmlubmVySFRNTCA9IFVJX1NWRy5wYXVzZTtcbiAgICB0aGlzLmJ0bkNsb3NlSGVscC5pbm5lckhUTUwgPSBVSV9TVkcuY2xvc2U7XG5cbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gY2Iub25TdGFydEZyb21UaXRsZSgpKTtcbiAgICB0aGlzLmJ0bkJhY2tUaXRsZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGNiLm9uQmFja1RvVGl0bGUoKSk7XG4gICAgdGhpcy5idG5MYXVuY2guYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiBjYi5vbkxhdW5jaEZsaWdodCgpKTtcbiAgICB0aGlzLmJ0blJlcGxheS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGNiLm9uUmVwbGF5KCkpO1xuICAgIHRoaXMuYnRuVG9UaXRsZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGNiLm9uQmFja1RvVGl0bGUoKSk7XG5cbiAgICB0aGlzLmJ0bkxhbmdUaXRsZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGNiLm9uVG9nZ2xlTGFuZygpKTtcbiAgICB0aGlzLmJ0bkxhbmdQYXVzZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGNiLm9uVG9nZ2xlTGFuZygpKTtcbiAgICB0aGlzLmJ0bk11dGVUaXRsZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGNiLm9uVG9nZ2xlTXV0ZSgpKTtcbiAgICB0aGlzLmJ0bkhlbHBUaXRsZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2V0SGVscE9wZW4odHJ1ZSkpO1xuICAgIHRoaXMuYnRuQ2xvc2VIZWxwLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zZXRIZWxwT3BlbihmYWxzZSkpO1xuICAgIHRoaXMuYnRuSGVscE9rLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zZXRIZWxwT3BlbihmYWxzZSkpO1xuICAgIHRoaXMuaGVscERyYXdlci5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBpZiAoZS50YXJnZXQgPT09IHRoaXMuaGVscERyYXdlcikgdGhpcy5zZXRIZWxwT3BlbihmYWxzZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blBhdXNlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zZXRQYXVzZU9wZW4odHJ1ZSkpO1xuICAgIHRoaXMuYnRuUmVzdW1lLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zZXRQYXVzZU9wZW4oZmFsc2UpKTtcbiAgICB0aGlzLmJ0blJlY292ZXIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNldFBhdXNlT3BlbihmYWxzZSk7XG4gICAgICBjYi5vblJlY292ZXIoKTtcbiAgICB9KTtcbiAgICB0aGlzLmJ0bk11dGVQYXVzZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGNiLm9uVG9nZ2xlTXV0ZSgpKTtcbiAgICB0aGlzLmJ0blBhdXNlSGVscC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2V0SGVscE9wZW4odHJ1ZSkpO1xuICAgIHRoaXMuYnRuUGF1c2VUaXRsZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2V0UGF1c2VPcGVuKGZhbHNlKTtcbiAgICAgIGNiLm9uQmFja1RvVGl0bGUoKTtcbiAgICB9KTtcbiAgICB0aGlzLnBhdXNlT3ZlcmxheS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBpZiAoZS50YXJnZXQgPT09IHRoaXMucGF1c2VPdmVybGF5KSB0aGlzLnNldFBhdXNlT3BlbihmYWxzZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLm1vZGVGcmVlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gY2Iub25TZWxlY3RNb2RlKCdmcmVlJykpO1xuICAgIHRoaXMubW9kZURhaWx5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gY2Iub25TZWxlY3RNb2RlKCdkYWlseScpKTtcbiAgICB0aGlzLm1vZGVUaW1lVHJpYWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAoIXRoaXMubW9kZVRpbWVUcmlhbC5kaXNhYmxlZCkgY2Iub25TZWxlY3RNb2RlKCd0aW1ldHJpYWwnKTtcbiAgICB9KTtcbiAgICB0aGlzLm1vZGVQcmFjdGljZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGNiLm9uU2VsZWN0TW9kZSgncHJhY3RpY2UnKSk7XG5cbiAgICB0aGlzLmFwcGx5U3RhdGljTG9jYWxlKCk7XG4gICAgdGhpcy51cGRhdGVNdXRlSWNvbihmYWxzZSk7XG4gIH1cblxuICBwdWJsaWMgc2V0TG9jYWxlKGxhbmc6IExvY2FsZSk6IHZvaWQge1xuICAgIHRoaXMubGFuZyA9IGxhbmc7XG4gICAgdGhpcy5hcHBseVN0YXRpY0xvY2FsZSgpO1xuICAgIHRoaXMudXBkYXRlTXV0ZUljb24odGhpcy5tdXRlZCk7XG4gICAgaWYgKHRoaXMubGFzdFJlc3VsdHNQYXJhbXMpIHtcbiAgICAgIHRoaXMuc2hvd1Jlc3VsdHModGhpcy5sYXN0UmVzdWx0c1BhcmFtcyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJHbG9iZVBpbGxIdG1sKCk6IHN0cmluZyB7XG4gICAgY29uc3QgemhBY3RpdmUgPSB0aGlzLmxhbmcgPT09ICd6aC1UVycgPyAnIGFjdGl2ZScgOiAnJztcbiAgICBjb25zdCBlbkFjdGl2ZSA9IHRoaXMubGFuZyA9PT0gJ2VuJyA/ICcgYWN0aXZlJyA6ICcnO1xuICAgIHJldHVybiBgJHtVSV9TVkcuZ2xvYmV9PHNwYW4gY2xhc3M9XCJsYW5nLW9wdCR7emhBY3RpdmV9XCI+XHU0RTJEXHU2NTg3PC9zcGFuPjxzcGFuIGNsYXNzPVwibGFuZy1zZXBcIj4vPC9zcGFuPjxzcGFuIGNsYXNzPVwibGFuZy1vcHQke2VuQWN0aXZlfVwiPkVOPC9zcGFuPmA7XG4gIH1cblxuICBwcml2YXRlIGFwcGx5U3RhdGljTG9jYWxlKCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSBnZXRTdHJpbmdzKHRoaXMubGFuZyk7XG4gICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LmxhbmcgPSB0aGlzLmxhbmcgPT09ICd6aC1UVycgPyAnemgtSGFudCcgOiAnZW4nO1xuICAgIGRvY3VtZW50LnRpdGxlID0gcy5wYWdlVGl0bGU7XG5cbiAgICAvLyBHbG9iZSBwaWxscyAoVGl0bGUgJiBQYXVzZSlcbiAgICBjb25zdCBnbG9iZUh0bWwgPSB0aGlzLnJlbmRlckdsb2JlUGlsbEh0bWwoKTtcbiAgICB0aGlzLmJ0bkxhbmdUaXRsZS5pbm5lckhUTUwgPSBnbG9iZUh0bWw7XG4gICAgdGhpcy5idG5MYW5nVGl0bGUuc2V0QXR0cmlidXRlKCdhcmlhLWxhYmVsJywgcy5sYW5nQXJpYSk7XG4gICAgdGhpcy5idG5MYW5nVGl0bGUudGl0bGUgPSBzLmxhbmdBcmlhO1xuICAgIHRoaXMuYnRuTGFuZ1BhdXNlLmlubmVySFRNTCA9IGdsb2JlSHRtbDtcbiAgICB0aGlzLmJ0bkxhbmdQYXVzZS5zZXRBdHRyaWJ1dGUoJ2FyaWEtbGFiZWwnLCBzLmxhbmdBcmlhKTtcbiAgICB0aGlzLmJ0bkxhbmdQYXVzZS50aXRsZSA9IHMubGFuZ0FyaWE7XG5cbiAgICAvLyBUaXRsZVxuICAgIHRoaXMudGl0bGVTdGlja2VySW1nLmFsdCA9IHMuZ2FtZVRpdGxlO1xuICAgIHRoaXMudGl0bGVNYWluSGVhZGluZy50ZXh0Q29udGVudCA9IHMuZ2FtZVRpdGxlO1xuICAgIHRoaXMudGl0bGVTdWJIZWFkaW5nLnRleHRDb250ZW50ID0gcy5nYW1lU3VidGl0bGU7XG4gICAgdGhpcy5idG5IZWxwVGl0bGUuaW5uZXJIVE1MID0gYCR7VUlfU1ZHLmhlbHB9PHNwYW4+JHtzLmhlbHBCdG59PC9zcGFuPmA7XG4gICAgdGhpcy5idG5IZWxwVGl0bGUuc2V0QXR0cmlidXRlKCdhcmlhLWxhYmVsJywgcy5oZWxwQXJpYSk7XG4gICAgdGhpcy5idG5IZWxwVGl0bGUudGl0bGUgPSBzLmhlbHBBcmlhO1xuICAgIHRoaXMuYnRuTXV0ZVRpdGxlLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsIHMubXV0ZUFyaWEpO1xuICAgIHRoaXMuYnRuTXV0ZVRpdGxlLnRpdGxlID0gcy5tdXRlQXJpYTtcbiAgICB0aGlzLmJ0blN0YXJ0LmlubmVySFRNTCA9IGAke1VJX1NWRy5jbG91ZEFycm93fTxzcGFuPiR7cy5zdGFydEJ0bn08L3NwYW4+YDtcblxuICAgIHRoaXMubW9kZUZyZWUuaW5uZXJIVE1MID0gYCR7VUlfU1ZHLmNsb3VkU3VufTxzcGFuPiR7cy5tb2Rlcy5mcmVlfTwvc3Bhbj5gO1xuICAgIHRoaXMubW9kZURhaWx5LmlubmVySFRNTCA9IGAke1VJX1NWRy5jYWxlbmRhcn08c3Bhbj4ke3MubW9kZXMuZGFpbHl9PC9zcGFuPmA7XG4gICAgdGhpcy5tb2RlUHJhY3RpY2UuaW5uZXJIVE1MID0gYCR7VUlfU1ZHLnByYWN0aWNlfTxzcGFuPiR7cy5tb2Rlcy5wcmFjdGljZX08L3NwYW4+YDtcblxuICAgIC8vIENvbnRyYWN0IGJvYXJkXG4gICAgdGhpcy5ib2FyZFRpdGxlSGVhZGluZy5pbm5lckhUTUwgPSBgJHtVSV9TVkcuc3RhbXB9PHNwYW4+JHtzLmJvYXJkVGl0bGV9PC9zcGFuPmA7XG4gICAgdGhpcy5yb3V0ZVNlbGVjdExibC50ZXh0Q29udGVudCA9IHMucm91dGVTZWxlY3RMYWJlbDtcbiAgICB0aGlzLmNvbnRyYWN0UHJvbXB0TGJsLnRleHRDb250ZW50ID0gcy5jb250cmFjdFNlbGVjdFByb21wdDtcbiAgICB0aGlzLmxvYWRvdXRTZWxlY3RMYmwudGV4dENvbnRlbnQgPSBzLmxvYWRvdXRTZWxlY3RMYWJlbDtcbiAgICB0aGlzLmJ0bkJhY2tUaXRsZS5pbm5lckhUTUwgPSBgJHtVSV9TVkcuYmFja308c3Bhbj4ke3MuYmFja0J0bn08L3NwYW4+YDtcbiAgICB0aGlzLmJ0bkxhdW5jaC5pbm5lckhUTUwgPSBgJHtVSV9TVkcuY2xvdWRBcnJvd308c3Bhbj4ke3MubGF1bmNoQnRufTwvc3Bhbj5gO1xuXG4gICAgLy8gRmxpZ2h0IEhVRCBsYWJlbHMgLyBhcmlhXG4gICAgdGhpcy5idG5QYXVzZS5zZXRBdHRyaWJ1dGUoJ2FyaWEtbGFiZWwnLCBzLnBhdXNlQXJpYSk7XG4gICAgdGhpcy5idG5QYXVzZS50aXRsZSA9IHMucGF1c2VBcmlhO1xuICAgIHRoaXMuaHVkU2NvcmUuc2V0QXR0cmlidXRlKCdhcmlhLWxhYmVsJywgcy5odWRTY29yZUFyaWEpO1xuICAgIHRoaXMuaHVkQm9vc3RQaWxsLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsIHMuaHVkQm9vc3RBcmlhKTtcblxuICAgIC8vIFBhdXNlIHNjcmVlblxuICAgIHRoaXMucGF1c2VUaXRsZS50ZXh0Q29udGVudCA9IHMucGF1c2VUaXRsZTtcbiAgICB0aGlzLmJ0blJlc3VtZS5pbm5lckhUTUwgPSBgJHtVSV9TVkcucGxheX08c3Bhbj4ke3MucmVzdW1lQnRufTwvc3Bhbj5gO1xuICAgIHRoaXMuYnRuUmVjb3Zlci5pbm5lckhUTUwgPSBgJHtVSV9TVkcucmVjb3Zlcn08c3Bhbj4ke3MucmVjb3ZlckJ0bn08L3NwYW4+YDtcbiAgICB0aGlzLmJ0blBhdXNlSGVscC5pbm5lckhUTUwgPSBgJHtVSV9TVkcuaGVscH08c3Bhbj4ke3MuaGVscEJ0bn08L3NwYW4+YDtcbiAgICB0aGlzLmJ0blBhdXNlVGl0bGUuaW5uZXJIVE1MID0gYCR7VUlfU1ZHLmhvbWV9PHNwYW4+JHtzLmJhY2tUaXRsZUJ0bn08L3NwYW4+YDtcblxuICAgIC8vIFJlc3VsdHMgc3RhdGljIGxhYmVsc1xuICAgIHRoaXMucmVzU2NvcmVMYmwudGV4dENvbnRlbnQgPSBzLnJlc1Njb3JlTGJsO1xuICAgIHRoaXMucmVzQ29uZExibC50ZXh0Q29udGVudCA9IHMucmVzQ29uZExibDtcbiAgICB0aGlzLnJlc0FjY0xibC50ZXh0Q29udGVudCA9IHMucmVzQWNjTGJsO1xuICAgIHRoaXMuYnRuUmVwbGF5LmlubmVySFRNTCA9IGAke1VJX1NWRy5jbG91ZEFycm93fTxzcGFuPiR7cy5yZXBsYXlCdG59PC9zcGFuPmA7XG4gICAgdGhpcy5idG5Ub1RpdGxlLmlubmVySFRNTCA9IGAke1VJX1NWRy5ob21lfTxzcGFuPiR7cy5ob21lQnRufTwvc3Bhbj5gO1xuXG4gICAgLy8gSGVscCBkcmF3ZXJcbiAgICB0aGlzLmhlbHBUaXRsZS5pbm5lckhUTUwgPSBgJHtVSV9TVkcuc3RhbXB9PHNwYW4+JHtzLmhlbHBUaXRsZX08L3NwYW4+YDtcbiAgICB0aGlzLmJ0bkNsb3NlSGVscC5zZXRBdHRyaWJ1dGUoJ2FyaWEtbGFiZWwnLCBzLmNsb3NlQXJpYSk7XG4gICAgdGhpcy5idG5DbG9zZUhlbHAudGl0bGUgPSBzLmNsb3NlQXJpYTtcbiAgICB0aGlzLmJ0bkhlbHBPay50ZXh0Q29udGVudCA9IHMuaGVscE9rQnRuO1xuICAgIHRoaXMucmVuZGVySGVscEJvZHkoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVySGVscEJvZHkoKTogdm9pZCB7XG4gICAgY29uc3QgcyA9IGdldFN0cmluZ3ModGhpcy5sYW5nKTtcbiAgICBjb25zdCBjYXJnb0tleXM6IFBhcmNlbFJ1bGVbXSA9IFsnb3ZlcnNpemUnLCAnZnJhZ2lsZV9nbGFzcycsICdjaGlsbGVkX2ZydWl0JywgJ2V4cHJlc3Nfc2F0Y2hlbCcsICdmcmFnaWxlJywgJ3dhcm0nLCAncmFpbiddO1xuICAgIGNvbnN0IHBpY2t1cEtleXM6IFBpY2t1cEtpbmRbXSA9IFsnd2luZF90b2tlbicsICdyZXBhaXJfcGF0Y2gnLCAnZnJvc3RfY2hhcm0nXTtcbiAgICB0aGlzLmhlbHBCb2R5LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJoZWxwLXNlY3Rpb25cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImhlbHAtc2VjdGlvbi10aXRsZVwiPiR7cy5oZWxwS2V5Ym9hcmRUaXRsZX08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImhlbHAta2V5cy1ncmlkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImhlbHAta2V5LXJvd1wiPjxzcGFuPiR7cy5oZWxwU3RlZXJ9PC9zcGFuPjxzcGFuIGNsYXNzPVwia2JkLWNoaXBcIj4ke3MuaGVscFN0ZWVyS2V5fTwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaGVscC1rZXktcm93XCI+PHNwYW4+JHtzLmhlbHBDbGltYn08L3NwYW4+PHNwYW4gY2xhc3M9XCJrYmQtY2hpcFwiPlNwYWNlIC8gRTwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaGVscC1rZXktcm93XCI+PHNwYW4+JHtzLmhlbHBEZXNjZW5kfTwvc3Bhbj48c3BhbiBjbGFzcz1cImtiZC1jaGlwXCI+QyAvIFE8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImhlbHAta2V5LXJvd1wiPjxzcGFuPiR7cy5oZWxwQm9vc3R9PC9zcGFuPjxzcGFuIGNsYXNzPVwia2JkLWNoaXBcIj5TaGlmdDwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaGVscC1rZXktcm93XCI+PHNwYW4+JHtzLmhlbHBSZWNvdmVyfTwvc3Bhbj48c3BhbiBjbGFzcz1cImtiZC1jaGlwXCI+Ujwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaGVscC1rZXktcm93XCI+PHNwYW4+JHtzLmhlbHBQYXVzZX08L3NwYW4+PHNwYW4gY2xhc3M9XCJrYmQtY2hpcFwiPkVzYyAvIFA8L3NwYW4+PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiaGVscC1zZWN0aW9uXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJoZWxwLXNlY3Rpb24tdGl0bGVcIj4ke3MuaGVscFRvdWNoVGl0bGV9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJoZWxwLXJ1bGVzLXJvd1wiPjxzcGFuPiR7cy5oZWxwVG91Y2hEZXNjfTwvc3Bhbj48L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImhlbHAtc2VjdGlvblwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaGVscC1zZWN0aW9uLXRpdGxlXCI+JHtzLmhlbHBDYXJnb1RpdGxlfTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaGVscC1ydWxlcy1yb3dcIj5cbiAgICAgICAgICAke2NhcmdvS2V5cy5tYXAoKGspID0+IGA8c3BhbiBjbGFzcz1cImhlbHAtcnVsZS1jaGlwXCI+JHtzLnJ1bGVTaG9ydEhlbHBba119PC9zcGFuPmApLmpvaW4oJycpfVxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImhlbHAtc2VjdGlvblwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaGVscC1zZWN0aW9uLXRpdGxlXCI+JHtzLmhlbHBQaWNrdXBUaXRsZX08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImhlbHAtcnVsZXMtcm93XCI+XG4gICAgICAgICAgJHtwaWNrdXBLZXlzLm1hcCgoaykgPT4gYDxzcGFuIGNsYXNzPVwiaGVscC1ydWxlLWNoaXBcIj4ke3MucGlja3Vwc1trXS5uYW1lfVx1RkYxQSR7cy5waWNrdXBzW2tdLmRlc2N9PC9zcGFuPmApLmpvaW4oJycpfVxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImhlbHAtc2VjdGlvblwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaGVscC1zZWN0aW9uLXRpdGxlXCI+JHtzLmhlbHBIYXphcmRUaXRsZX08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImhlbHAtcnVsZXMtcm93XCI+PHNwYW4+JHtzLmhlbHBIYXphcmREZXNjfTwvc3Bhbj48L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwdWJsaWMgc2V0U2NyZWVuKHNjcmVlbjogU2NyZWVuU3RhdGUpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlblRpdGxlLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNjcmVlbiAhPT0gJ3RpdGxlJyk7XG4gICAgdGhpcy5zY3JlZW5Db250cmFjdHMuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc2NyZWVuICE9PSAnY29udHJhY3RzJyk7XG4gICAgdGhpcy5zY3JlZW5IdWQuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc2NyZWVuICE9PSAncGxheWluZycpO1xuICAgIHRoaXMuc2NyZWVuUmVzdWx0cy5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzY3JlZW4gIT09ICdnYW1lb3ZlcicpO1xuICAgIGlmIChzY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zZXRQYXVzZU9wZW4oZmFsc2UsIGZhbHNlKTtcbiAgICB9XG4gICAgaWYgKHNjcmVlbiAhPT0gJ3RpdGxlJyAmJiBzY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zZXRIZWxwT3BlbihmYWxzZSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGlzSGVscE9wZW4oKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuICF0aGlzLmhlbHBEcmF3ZXIuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRIZWxwT3BlbihvcGVuOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5oZWxwRHJhd2VyLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFvcGVuKTtcbiAgICB0aGlzLmNiLm9uSGVscFRvZ2dsZT8uKG9wZW4pO1xuICB9XG5cbiAgcHVibGljIGlzUGF1c2VPcGVuKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLnBhdXNlT3BlbjtcbiAgfVxuXG4gIHB1YmxpYyBzZXRQYXVzZU9wZW4ob3BlbjogYm9vbGVhbiwgbm90aWZ5ID0gdHJ1ZSk6IHZvaWQge1xuICAgIHRoaXMucGF1c2VPcGVuID0gb3BlbjtcbiAgICB0aGlzLnBhdXNlT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhb3Blbik7XG4gICAgaWYgKG5vdGlmeSkge1xuICAgICAgdGhpcy5jYi5vblBhdXNlVG9nZ2xlKG9wZW4pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGVNdXRlSWNvbihtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMubXV0ZWQgPSBtdXRlZDtcbiAgICBjb25zdCBzID0gZ2V0U3RyaW5ncyh0aGlzLmxhbmcpO1xuICAgIGNvbnN0IHN2ZyA9IG11dGVkID8gVUlfU1ZHLnNwZWFrZXJPZmYgOiBVSV9TVkcuc3BlYWtlck9uO1xuICAgIHRoaXMuYnRuTXV0ZVRpdGxlLmlubmVySFRNTCA9IHN2ZztcbiAgICB0aGlzLmJ0bk11dGVQYXVzZS5pbm5lckhUTUwgPSBgJHtzdmd9PHNwYW4+JHttdXRlZCA/IHMuc291bmRPZmZMYWJlbCA6IHMuc291bmRPbkxhYmVsfTwvc3Bhbj5gO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZVRpdGxlU2F2ZShzYXZlOiBTYXZlRGF0YSwgYWN0aXZlTW9kZTogUnVuTW9kZSk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSBnZXRTdHJpbmdzKHRoaXMubGFuZyk7XG4gICAgdGhpcy50aXRsZVJlY29yZHMuaW5uZXJIVE1MID0gYCR7VUlfU1ZHLnN0YXJ9PHNwYW4+JHtzLmJlc3RMYWJlbH0gJHtzYXZlLmJlc3RTdGFyc308L3NwYW4+PHNwYW4gY2xhc3M9XCJyZWMtc2VwXCI+XHVGRjVDPC9zcGFuPiR7VUlfU1ZHLnRyb3BoeX08c3Bhbj4ke3NhdmUuYmVzdFNjb3JlfTwvc3Bhbj5gO1xuICAgIHRoaXMubW9kZVRpbWVUcmlhbC5kaXNhYmxlZCA9ICFzYXZlLnRpbWVUcmlhbFVubG9ja2VkO1xuICAgIGNvbnN0IHR0SWNvbiA9IHNhdmUudGltZVRyaWFsVW5sb2NrZWQgPyBVSV9TVkcuc3RvcHdhdGNoIDogVUlfU1ZHLmxvY2s7XG4gICAgdGhpcy5tb2RlVGltZVRyaWFsLmlubmVySFRNTCA9IGAke3R0SWNvbn08c3Bhbj4ke3MubW9kZXMudGltZXRyaWFsfTwvc3Bhbj5gO1xuICAgIHRoaXMubW9kZUZyZWUuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgYWN0aXZlTW9kZSA9PT0gJ2ZyZWUnKTtcbiAgICB0aGlzLm1vZGVEYWlseS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBhY3RpdmVNb2RlID09PSAnZGFpbHknKTtcbiAgICB0aGlzLm1vZGVUaW1lVHJpYWwuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgYWN0aXZlTW9kZSA9PT0gJ3RpbWV0cmlhbCcpO1xuICAgIHRoaXMubW9kZVByYWN0aWNlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIGFjdGl2ZU1vZGUgPT09ICdwcmFjdGljZScpO1xuICB9XG5cbiAgcHVibGljIHJlbmRlckNvbnRyYWN0Qm9hcmQoXG4gICAgbW9kZTogUnVuTW9kZSxcbiAgICByb3V0ZUdyb3VwOiBSb3V0ZUdyb3VwSWQsXG4gICAgdW5sb2NrZWRSb3V0ZXM6IFJvdXRlR3JvdXBJZFtdLFxuICAgIHBvb2w6IENvbnRyYWN0RGVmW10sXG4gICAgc2VsZWN0ZWRJZHM6IFNldDxzdHJpbmc+LFxuICAgIHNlbGVjdGVkTG9hZG91dDogTG9hZG91dElkXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSBnZXRTdHJpbmdzKHRoaXMubGFuZyk7XG4gICAgY29uc3QgbW9kZUljb24gPVxuICAgICAgbW9kZSA9PT0gJ2RhaWx5J1xuICAgICAgICA/IFVJX1NWRy5jYWxlbmRhclxuICAgICAgICA6IG1vZGUgPT09ICd0aW1ldHJpYWwnXG4gICAgICAgICAgPyBVSV9TVkcuc3RvcHdhdGNoXG4gICAgICAgICAgOiBtb2RlID09PSAncHJhY3RpY2UnXG4gICAgICAgICAgICA/IFVJX1NWRy5wcmFjdGljZVxuICAgICAgICAgICAgOiBVSV9TVkcuY2xvdWRTdW47XG4gICAgdGhpcy5jb250cmFjdE1vZGVCYWRnZS5pbm5lckhUTUwgPSBgJHttb2RlSWNvbn08c3Bhbj4ke3MubW9kZXNbbW9kZV19PC9zcGFuPmA7XG4gICAgdGhpcy5jb250cmFjdENvdW50TGJsLnRleHRDb250ZW50ID0gcy5zZWxlY3RlZENvdW50KHNlbGVjdGVkSWRzLnNpemUsIE1hdGgubWluKDMsIHBvb2wubGVuZ3RoKSk7XG5cbiAgICAvLyBSb3V0ZSBzZWxlY3RvciBiYXIgKGFsbCAzIG5ldyBWMiByb3V0ZXMgc2VsZWN0YWJsZSBmb3IgUHJhY3RpY2UgYmVmb3JlIHVubG9ja2luZyEpXG4gICAgdGhpcy5yb3V0ZVJvdy5pbm5lckhUTUwgPSAnJztcbiAgICBjb25zdCB1bmxvY2tlZFNldCA9IG5ldyBTZXQ8Um91dGVHcm91cElkPihbJ2NsYXNzaWMnLCAuLi51bmxvY2tlZFJvdXRlc10pO1xuICAgIGZvciAoY29uc3Qgcmcgb2YgUk9VVEVfR1JPVVBTKSB7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBidG4uY2xhc3NOYW1lID0gYHJvdXRlLXBpbGwke3JvdXRlR3JvdXAgPT09IHJnID8gJyBzZWxlY3RlZCcgOiAnJ31gO1xuICAgICAgY29uc3QgaWNvbiA9XG4gICAgICAgIHJnID09PSAnaWNlbWlzdCdcbiAgICAgICAgICA/IFVJX1NWRy5zbm93Zmxha2VcbiAgICAgICAgICA6IHJnID09PSAndGh1bmRlcmJ1b3knXG4gICAgICAgICAgICA/IFVJX1NWRy5ib2x0XG4gICAgICAgICAgICA6IHJnID09PSAnc3Vuc2V0YmVsbCdcbiAgICAgICAgICAgICAgPyBVSV9TVkcuYmVsbFxuICAgICAgICAgICAgICA6IFVJX1NWRy5jbG91ZFN1bjtcbiAgICAgIGNvbnN0IGlzVW5sb2NrZWQgPSB1bmxvY2tlZFNldC5oYXMocmcpO1xuICAgICAgY29uc3QgdGFnSHRtbCA9XG4gICAgICAgIHJnID09PSAnY2xhc3NpYydcbiAgICAgICAgICA/ICcnXG4gICAgICAgICAgOiBpc1VubG9ja2VkXG4gICAgICAgICAgICA/IGA8c3BhbiBjbGFzcz1cInJvdXRlLXRhZyB1bmxvY2tlZFwiPiR7cy5yb3V0ZVVubG9ja2VkVGFnfTwvc3Bhbj5gXG4gICAgICAgICAgICA6IGA8c3BhbiBjbGFzcz1cInJvdXRlLXRhZ1wiPiR7cy5yb3V0ZVByYWN0aWNlVGFnfTwvc3Bhbj5gO1xuICAgICAgYnRuLmlubmVySFRNTCA9IGAke2ljb259PHNwYW4+JHtzLnJvdXRlc1tyZ119PC9zcGFuPiR7dGFnSHRtbH1gO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYi5vblNlbGVjdFJvdXRlKHJnKSk7XG4gICAgICB0aGlzLnJvdXRlUm93LmFwcGVuZENoaWxkKGJ0bik7XG4gICAgfVxuXG4gICAgLy8gQ29udHJhY3QgY2FyZHNcbiAgICB0aGlzLmNvbnRyYWN0R3JpZC5pbm5lckhUTUwgPSAnJztcbiAgICBmb3IgKGNvbnN0IGMgb2YgcG9vbCkge1xuICAgICAgY29uc3QgY2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY2FyZC5jbGFzc05hbWUgPSBgY29udHJhY3QtY2FyZCR7c2VsZWN0ZWRJZHMuaGFzKGMuaWQpID8gJyBzZWxlY3RlZCcgOiAnJ31gO1xuICAgICAgY29uc3QgZnJvbU5hbWUgPSBzLmlzbGFuZHNbYy5waWNrdXBJc2xhbmRdO1xuICAgICAgY29uc3QgdG9OYW1lID0gcy5pc2xhbmRzW2MuZGVsaXZlcnlJc2xhbmRdO1xuICAgICAgY29uc3QgdGl0bGUgPSBzLmNvbnRyYWN0c1tjLmlkXSA/PyBjLmlkO1xuXG4gICAgICBjb25zdCBpbWcgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdpbWcnKTtcbiAgICAgIGltZy5hbHQgPSB0aXRsZTtcbiAgICAgIGJpbmRTdGlja2VySW1hZ2UoaW1nLCBjLnN0aWNrZXJQYXRoLCBjLnJ1bGUpO1xuXG4gICAgICBjb25zdCBpbmZvID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBpbmZvLmNsYXNzTmFtZSA9ICdjb250cmFjdC1pbmZvJztcbiAgICAgIGluZm8uaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29udHJhY3QtdGl0bGVcIj4ke3RpdGxlfTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29udHJhY3Qtcm91dGVcIj4ke2Zyb21OYW1lfSBcdTIxOTIgJHt0b05hbWV9PC9kaXY+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwicnVsZS10YWcgcnVsZS0ke2MucnVsZX1cIj4ke3MucnVsZXNbYy5ydWxlXX08L3NwYW4+XG4gICAgICBgO1xuXG4gICAgICBjYXJkLmFwcGVuZENoaWxkKGltZyk7XG4gICAgICBjYXJkLmFwcGVuZENoaWxkKGluZm8pO1xuICAgICAgY2FyZC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25Ub2dnbGVDb250cmFjdChjLmlkKSk7XG4gICAgICB0aGlzLmNvbnRyYWN0R3JpZC5hcHBlbmRDaGlsZChjYXJkKTtcbiAgICB9XG5cbiAgICAvLyBMb2Fkb3V0IGNhcmRzXG4gICAgdGhpcy5sb2Fkb3V0Um93LmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgbG8gb2YgTE9BRE9VVFMpIHtcbiAgICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGNhcmQuY2xhc3NOYW1lID0gYGxvYWRvdXQtY2FyZCR7c2VsZWN0ZWRMb2Fkb3V0ID09PSBsby5pZCA/ICcgc2VsZWN0ZWQnIDogJyd9YDtcbiAgICAgIGNvbnN0IHN2Z0ljb24gPSBVSV9TVkdbKGxvLmljb24gYXMgVWlTdmdOYW1lKSBpbiBVSV9TVkcgPyAobG8uaWNvbiBhcyBVaVN2Z05hbWUpIDogJ3dvb2wnXTtcbiAgICAgIGNvbnN0IGxvYyA9IHMubG9hZG91dHNbbG8uaWRdO1xuICAgICAgY2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJsb2Fkb3V0LWljb25cIj4ke3N2Z0ljb259PC9kaXY+XG4gICAgICAgIDxkaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImxvYWRvdXQtbmFtZVwiPiR7bG9jLm5hbWV9PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImxvYWRvdXQtZGVzY1wiPiR7bG9jLmRlc2N9PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIGNhcmQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uU2VsZWN0TG9hZG91dChsby5pZCkpO1xuICAgICAgdGhpcy5sb2Fkb3V0Um93LmFwcGVuZENoaWxkKGNhcmQpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzaG93VG9hc3QobXNnOiBzdHJpbmcsIGR1cmF0aW9uID0gMi4wLCBpY29uOiBVaVN2Z05hbWUgPSAncGFyY2VsJyk6IHZvaWQge1xuICAgIHRoaXMuaHVkVG9hc3RJY29uLmlubmVySFRNTCA9IFVJX1NWR1tpY29uXSA/PyBVSV9TVkcucGFyY2VsO1xuICAgIHRoaXMuaHVkVG9hc3RUZXh0LnRleHRDb250ZW50ID0gbXNnO1xuICAgIHRoaXMuaHVkVG9hc3QuY2xhc3NMaXN0LmFkZCgnc2hvdycpO1xuICAgIHRoaXMudG9hc3RUaW1lciA9IGR1cmF0aW9uO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZUZsaWdodEh1ZChwYXJhbXM6IHtcbiAgICBkdDogbnVtYmVyO1xuICAgIHNjb3JlOiBudW1iZXI7XG4gICAgYm9vc3RFbmVyZ3k6IG51bWJlcjtcbiAgICBhY3RpdmVDb250cmFjdDogQWN0aXZlQ29udHJhY3RTdGF0ZSB8IG51bGw7XG4gICAgYWN0aXZlQnVmZnM6IEFjdGl2ZUJ1ZmZzO1xuICAgIGRlbGl2ZXJlZENvdW50OiBudW1iZXI7XG4gICAgdG90YWxDb250cmFjdHM6IG51bWJlcjtcbiAgICByZWxBbmdsZVJhZDogbnVtYmVyO1xuICAgIGRpc3RNZXRlcnM6IG51bWJlcjtcbiAgICBkZWx0YVk6IG51bWJlcjtcbiAgICB0YXJnZXRMYWJlbDogc3RyaW5nO1xuICAgIHRhcmdldEtpbmQ6ICdwaWNrdXAnIHwgJ2RlbGl2ZXJ5JyB8ICdub25lJztcbiAgICBydW5FbGFwc2VkU2VjOiBudW1iZXI7XG4gICAgc2hvd1RpbWVyOiBib29sZWFuO1xuICB9KTogdm9pZCB7XG4gICAgY29uc3QgcyA9IGdldFN0cmluZ3ModGhpcy5sYW5nKTtcbiAgICBpZiAodGhpcy50b2FzdFRpbWVyID4gMCkge1xuICAgICAgdGhpcy50b2FzdFRpbWVyIC09IHBhcmFtcy5kdDtcbiAgICAgIGlmICh0aGlzLnRvYXN0VGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLmh1ZFRvYXN0LmNsYXNzTGlzdC5yZW1vdmUoJ3Nob3cnKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmh1ZFNjb3JlLnRleHRDb250ZW50ID0gYCR7TWF0aC5yb3VuZChwYXJhbXMuc2NvcmUpfWA7XG4gICAgdGhpcy5odWRCb29zdEZpbGwuc3R5bGUud2lkdGggPSBgJHtNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHBhcmFtcy5ib29zdEVuZXJneSkpfSVgO1xuICAgIHRoaXMuaHVkUHJvZ3Jlc3MudGV4dENvbnRlbnQgPSBgJHtwYXJhbXMuZGVsaXZlcmVkQ291bnR9LyR7cGFyYW1zLnRvdGFsQ29udHJhY3RzfWA7XG5cbiAgICBpZiAocGFyYW1zLmFjdGl2ZUNvbnRyYWN0KSB7XG4gICAgICBjb25zdCBjID0gcGFyYW1zLmFjdGl2ZUNvbnRyYWN0O1xuICAgICAgaWYgKHRoaXMubGFzdEh1ZFN0aWNrZXJQYXRoICE9PSBjLmRlZi5zdGlja2VyUGF0aCkge1xuICAgICAgICB0aGlzLmxhc3RIdWRTdGlja2VyUGF0aCA9IGMuZGVmLnN0aWNrZXJQYXRoO1xuICAgICAgICBiaW5kU3RpY2tlckltYWdlKHRoaXMuaHVkUGFyY2VsSW1nLCBjLmRlZi5zdGlja2VyUGF0aCwgc3RpY2tlcktleUZyb21QYXRoKGMuZGVmLnN0aWNrZXJQYXRoKSk7XG4gICAgICB9XG4gICAgICBjb25zdCBjVGl0bGUgPSBzLmNvbnRyYWN0c1tjLmRlZi5pZF0gPz8gYy5kZWYuaWQ7XG4gICAgICBsZXQgbGFiZWxUZXh0ID0gYy5waWNrZWRVcCA/IGNUaXRsZSA6IGAke3MuaHVkUGlja3VwUHJlZml4fSR7Y1RpdGxlfWA7XG4gICAgICBpZiAoYy5waWNrZWRVcCAmJiBjLmRlZi5ydWxlID09PSAnY2hpbGxlZF9mcnVpdCcpIHtcbiAgICAgICAgbGFiZWxUZXh0ID0gYCR7Y1RpdGxlfSAke01hdGguY2VpbChjLmNoaWxsZWRSZW1haW5pbmcpfXNgO1xuICAgICAgfSBlbHNlIGlmIChjLnBpY2tlZFVwICYmIGMuZGVmLnJ1bGUgPT09ICd3YXJtJykge1xuICAgICAgICBsYWJlbFRleHQgPSBgJHtjVGl0bGV9ICR7TWF0aC5jZWlsKGMud2FybVJlbWFpbmluZyl9c2A7XG4gICAgICB9XG4gICAgICB0aGlzLmh1ZFBhcmNlbFRpdGxlLnRleHRDb250ZW50ID0gbGFiZWxUZXh0O1xuXG4gICAgICBsZXQgcGN0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBjLmNvbmRpdGlvbikpO1xuICAgICAgbGV0IGlzQ2hpbGxCYXIgPSBmYWxzZTtcbiAgICAgIGlmIChjLmRlZi5ydWxlID09PSAnd2FybScgJiYgYy5waWNrZWRVcCkge1xuICAgICAgICBwY3QgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIChjLndhcm1SZW1haW5pbmcgLyBNYXRoLm1heCgxLCBjLmRlZi53YXJtRHVyYXRpb25TZWMpKSAqIDEwMCkpO1xuICAgICAgfSBlbHNlIGlmIChjLmRlZi5ydWxlID09PSAnY2hpbGxlZF9mcnVpdCcgJiYgYy5waWNrZWRVcCkge1xuICAgICAgICBwY3QgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIChjLmNoaWxsZWRSZW1haW5pbmcgLyBNYXRoLm1heCgxLCBjLmRlZi5jaGlsbGVkRHVyYXRpb25TZWMpKSAqIDEwMCkpO1xuICAgICAgICBpc0NoaWxsQmFyID0gdHJ1ZTtcbiAgICAgIH1cbiAgICAgIHRoaXMuaHVkQ29uZEZpbGwuc3R5bGUud2lkdGggPSBgJHtwY3R9JWA7XG4gICAgICB0aGlzLmh1ZENvbmRGaWxsLmNsYXNzTGlzdC50b2dnbGUoJ2NoaWxsJywgaXNDaGlsbEJhciAmJiBwY3QgPj0gMzApO1xuICAgICAgdGhpcy5odWRDb25kRmlsbC5jbGFzc0xpc3QudG9nZ2xlKCd3YXJuJywgIWlzQ2hpbGxCYXIgJiYgcGN0IDwgNjAgJiYgcGN0ID49IDMwKTtcbiAgICAgIHRoaXMuaHVkQ29uZEZpbGwuY2xhc3NMaXN0LnRvZ2dsZSgnZGFuZ2VyJywgcGN0IDwgMzApO1xuICAgIH1cblxuICAgIC8vIEFjdGl2ZSBwaWNrdXAgYnVmZnNcbiAgICBjb25zdCBidWZmQ2hpcHM6IHN0cmluZ1tdID0gW107XG4gICAgaWYgKHBhcmFtcy5hY3RpdmVCdWZmcy53aW5kQm9vc3RTZWMgPiAwLjEpIHtcbiAgICAgIGJ1ZmZDaGlwcy5wdXNoKGA8c3BhbiBjbGFzcz1cImJ1ZmYtY2hpcFwiPiR7VUlfU1ZHLndpbmR9JHtNYXRoLmNlaWwocGFyYW1zLmFjdGl2ZUJ1ZmZzLndpbmRCb29zdFNlYyl9czwvc3Bhbj5gKTtcbiAgICB9XG4gICAgaWYgKHBhcmFtcy5hY3RpdmVCdWZmcy5mcm9zdENoYXJtU2VjID4gMC4xKSB7XG4gICAgICBidWZmQ2hpcHMucHVzaChgPHNwYW4gY2xhc3M9XCJidWZmLWNoaXAgZnJvc3RcIj4ke1VJX1NWRy5zbm93Zmxha2V9JHtNYXRoLmNlaWwocGFyYW1zLmFjdGl2ZUJ1ZmZzLmZyb3N0Q2hhcm1TZWMpfXM8L3NwYW4+YCk7XG4gICAgfVxuICAgIHRoaXMuaHVkQnVmZnMuaW5uZXJIVE1MID0gYnVmZkNoaXBzLmpvaW4oJycpO1xuXG4gICAgY29uc3QgZGVnID0gKHBhcmFtcy5yZWxBbmdsZVJhZCAqIDE4MCkgLyBNYXRoLlBJO1xuICAgIHRoaXMuaHVkQXJyb3cuc3R5bGUudHJhbnNmb3JtID0gYHJvdGF0ZSgke2RlZy50b0ZpeGVkKDEpfWRlZylgO1xuICAgIGlmICh0aGlzLmxhc3RUYXJnZXRLaW5kICE9PSBwYXJhbXMudGFyZ2V0S2luZCkge1xuICAgICAgdGhpcy5sYXN0VGFyZ2V0S2luZCA9IHBhcmFtcy50YXJnZXRLaW5kO1xuICAgICAgdGhpcy5odWRUYXJnZXRJY29uLmlubmVySFRNTCA9IHBhcmFtcy50YXJnZXRLaW5kID09PSAnZGVsaXZlcnknID8gVUlfU1ZHLnN0YW1wIDogVUlfU1ZHLnBhcmNlbDtcbiAgICB9XG4gICAgdGhpcy5odWRUYXJnZXROYW1lLnRleHRDb250ZW50ID0gcGFyYW1zLnRhcmdldExhYmVsO1xuICAgIHRoaXMuaHVkVGFyZ2V0RGlzdC50ZXh0Q29udGVudCA9IGAke01hdGgucm91bmQocGFyYW1zLmRpc3RNZXRlcnMpfW1gO1xuXG4gICAgaWYgKHBhcmFtcy5kZWx0YVkgPiAzLjApIHtcbiAgICAgIHRoaXMuaHVkQWx0QmFkZ2UudGV4dENvbnRlbnQgPSBzLmh1ZEFsdFVwKE1hdGgucm91bmQocGFyYW1zLmRlbHRhWSkpO1xuICAgICAgdGhpcy5odWRBbHRCYWRnZS5jbGFzc05hbWUgPSAnYWx0LWJhZGdlIHVwJztcbiAgICB9IGVsc2UgaWYgKHBhcmFtcy5kZWx0YVkgPCAtMy4wKSB7XG4gICAgICB0aGlzLmh1ZEFsdEJhZGdlLnRleHRDb250ZW50ID0gcy5odWRBbHREb3duKE1hdGgucm91bmQoLXBhcmFtcy5kZWx0YVkpKTtcbiAgICAgIHRoaXMuaHVkQWx0QmFkZ2UuY2xhc3NOYW1lID0gJ2FsdC1iYWRnZSBkb3duJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5odWRBbHRCYWRnZS50ZXh0Q29udGVudCA9IHMuaHVkQWx0TGV2ZWw7XG4gICAgICB0aGlzLmh1ZEFsdEJhZGdlLmNsYXNzTmFtZSA9ICdhbHQtYmFkZ2UnO1xuICAgIH1cblxuICAgIHRoaXMuaHVkVGltZXJQaWxsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFwYXJhbXMuc2hvd1RpbWVyKTtcbiAgICBpZiAocGFyYW1zLnNob3dUaW1lcikge1xuICAgICAgY29uc3QgbWlucyA9IE1hdGguZmxvb3IocGFyYW1zLnJ1bkVsYXBzZWRTZWMgLyA2MCk7XG4gICAgICBjb25zdCBzZWNzID0gTWF0aC5mbG9vcihwYXJhbXMucnVuRWxhcHNlZFNlYyAlIDYwKTtcbiAgICAgIHRoaXMuaHVkVGltZXJUZXh0LnRleHRDb250ZW50ID0gYCR7U3RyaW5nKG1pbnMpLnBhZFN0YXJ0KDIsICcwJyl9OiR7U3RyaW5nKHNlY3MpLnBhZFN0YXJ0KDIsICcwJyl9YDtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2hvd1Jlc3VsdHMocGFyYW1zOiBSZXN1bHRzUGFyYW1zKTogdm9pZCB7XG4gICAgdGhpcy5sYXN0UmVzdWx0c1BhcmFtcyA9IHBhcmFtcztcbiAgICBjb25zdCBzID0gZ2V0U3RyaW5ncyh0aGlzLmxhbmcpO1xuICAgIGNvbnN0IGNvdW50ID0gTWF0aC5tYXgoMSwgTWF0aC5taW4oMywgcGFyYW1zLnN0YXJzKSk7XG4gICAgY29uc3Qgc3RhcnNIdG1sOiBzdHJpbmdbXSA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICBzdGFyc0h0bWwucHVzaChgPHNwYW4gY2xhc3M9XCJyZXMtc3Rhci1pdGVtXCI+JHtpIDwgY291bnQgPyBVSV9TVkcuc3RhciA6IFVJX1NWRy5zdGFyRW1wdHl9PC9zcGFuPmApO1xuICAgIH1cbiAgICB0aGlzLnJlc1N0YXJzLmlubmVySFRNTCA9IHN0YXJzSHRtbC5qb2luKCcnKTtcbiAgICB0aGlzLnJlc1RpdGxlLnRleHRDb250ZW50ID0gcy5yZXN1bHRzVGl0bGVzW2NvdW50IC0gMV07XG4gICAgdGhpcy5yZXNTY29yZS50ZXh0Q29udGVudCA9IGAke01hdGgucm91bmQocGFyYW1zLnNjb3JlKX1gO1xuICAgIHRoaXMucmVzQ29uZC50ZXh0Q29udGVudCA9IGAke01hdGgucm91bmQocGFyYW1zLmF2Z0NvbmRpdGlvbil9JWA7XG4gICAgdGhpcy5yZXNBY2MudGV4dENvbnRlbnQgPSBgKyR7TWF0aC5yb3VuZChwYXJhbXMudG90YWxCb251cyl9YDtcblxuICAgIGlmIChwYXJhbXMudW5sb2NrQmFubmVyVGV4dCkge1xuICAgICAgdGhpcy5yZXNVbmxvY2suaW5uZXJIVE1MID0gYCR7VUlfU1ZHLnNwYXJrbGV9PHNwYW4+JHtwYXJhbXMudW5sb2NrQmFubmVyVGV4dH08L3NwYW4+YDtcbiAgICAgIHRoaXMucmVzVW5sb2NrLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnJlc1VubG9jay5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG4gICAgdGhpcy5yZXNCZXN0LmlubmVySFRNTCA9IGAke1VJX1NWRy50cm9waHl9PHNwYW4+JHtzLnJlc0Jlc3RGbXQocGFyYW1zLnNhdmUuYmVzdFNjb3JlKX08L3NwYW4+PHNwYW4gY2xhc3M9XCJyZWMtc2VwXCI+XHVGRjVDPC9zcGFuPiR7VUlfU1ZHLnN0YXJ9PHNwYW4+JHtwYXJhbXMuc2F2ZS5iZXN0U3RhcnN9PC9zcGFuPmA7XG4gIH1cbn1cbiIsICJpbXBvcnQgKiBhcyBUSFJFRSBmcm9tICd0aHJlZSc7XG5pbXBvcnQgeyBHTFRGTG9hZGVyIH0gZnJvbSAndGhyZWUvYWRkb25zL2xvYWRlcnMvR0xURkxvYWRlci5qcyc7XG5pbXBvcnQgeyBJU0xBTkRTIH0gZnJvbSAnLi4vY29udHJhY3RzJztcbmltcG9ydCB0eXBlIHtcbiAgQ2xvdWRHdWxsLFxuICBDb2xsaWRlclNwaGVyZSxcbiAgRnJvc3RHdXN0Wm9uZSxcbiAgSXNsYW5kRmxvb3JDb2xsaWRlcixcbiAgSXNsYW5kSWQsXG4gIFBpY2t1cEtpbmQsXG4gIFJhaW5DbG91ZCxcbiAgU2t5SGF6YXJkLFxuICBTdG9ybUNsb3VkLFxuICBVcGRyYWZ0UmluZyxcbiAgV2luZFpvbmUsXG4gIFdvcmxkUGlja3VwLFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgTG9hZGVkTW9kZWxzIHtcbiAgYWlyc2hpcDogVEhSRUUuR3JvdXA7XG4gIHdpbmRtaWxsOiBUSFJFRS5Hcm91cDtcbiAgZ3JlZW5ob3VzZTogVEhSRUUuR3JvdXA7XG4gIGhhcmJvckJvYXQ6IFRIUkVFLkdyb3VwO1xuICBjb3R0YWdlOiBUSFJFRS5Hcm91cDtcbiAgcGFyY2VsQ3JhdGU6IFRIUkVFLkdyb3VwO1xuICAvLyBWMiBtb2RlbHNcbiAgaWNlQXJjaDogVEhSRUUuR3JvdXA7XG4gIGljZVNwaXJlOiBUSFJFRS5Hcm91cDtcbiAgdGh1bmRlckJ1b3k6IFRIUkVFLkdyb3VwO1xuICBoYXJib3JMaWdodGhvdXNlOiBUSFJFRS5Hcm91cDtcbiAgYmVsbFRvd2VyOiBUSFJFRS5Hcm91cDtcbiAgZ2FyZGVuTGFudGVybjogVEhSRUUuR3JvdXA7XG4gIGNsb3VkR3VsbDogVEhSRUUuR3JvdXA7XG4gIGd1c3RLaXRlOiBUSFJFRS5Hcm91cDtcbiAgcG9zdGFsRHJvbmU6IFRIUkVFLkdyb3VwO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFdvcmxkUmVmcyB7XG4gIGdyb3VwOiBUSFJFRS5Hcm91cDtcbiAgY29sbGlkZXJzOiBDb2xsaWRlclNwaGVyZVtdO1xuICBpc2xhbmRGbG9vcnM6IElzbGFuZEZsb29yQ29sbGlkZXJbXTtcbiAgd2luZFpvbmVzOiBXaW5kWm9uZVtdO1xuICByYWluQ2xvdWRzOiBSYWluQ2xvdWRbXTtcbiAgZnJvc3RHdXN0czogRnJvc3RHdXN0Wm9uZVtdO1xuICBzdG9ybUNsb3VkczogU3Rvcm1DbG91ZFtdO1xuICB1cGRyYWZ0UmluZ3M6IFVwZHJhZnRSaW5nW107XG4gIHBpY2t1cHM6IFdvcmxkUGlja3VwW107XG4gIGhhemFyZHM6IFNreUhhemFyZFtdO1xuICBndWxsczogQ2xvdWRHdWxsW107XG4gIHdpbmRtaWxsU2FpbHM6IFRIUkVFLk9iamVjdDNEW107XG4gIGJvYXRzOiB7IG9iajogVEhSRUUuT2JqZWN0M0Q7IGJhc2VZOiBudW1iZXI7IHBoYXNlOiBudW1iZXIgfVtdO1xuICBzdHJlYW1saW5lczogeyBtZXNoOiBUSFJFRS5NZXNoOyBtYXQ6IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsOyBwaGFzZTogbnVtYmVyIH1bXTtcbiAgY2xvdWRzOiB7IG9iajogVEhSRUUuR3JvdXA7IGJhc2VQb3M6IFRIUkVFLlZlY3RvcjM7IHNwZWVkOiBudW1iZXI7IHBoYXNlOiBudW1iZXIgfVtdO1xuICBwaWNrdXBNYXJrZXI6IFRIUkVFLkdyb3VwO1xuICBkZWxpdmVyeU1hcmtlcjogVEhSRUUuR3JvdXA7XG4gIGRvY2tSaW5nczogTWFwPHN0cmluZywgVEhSRUUuTWVzaD47XG59XG5cbmZ1bmN0aW9uIG5vcm1hbGl6ZU1vZGVsKHNjZW5lOiBUSFJFRS5Hcm91cCwgdGFyZ2V0SGVpZ2h0OiBudW1iZXIpOiBUSFJFRS5Hcm91cCB7XG4gIGNvbnN0IHdyYXAgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgd3JhcC5hZGQoc2NlbmUpO1xuICBzY2VuZS50cmF2ZXJzZSgoY2hpbGQpID0+IHtcbiAgICBpZiAoKGNoaWxkIGFzIFRIUkVFLk1lc2gpLmlzTWVzaCkge1xuICAgICAgY29uc3QgbSA9IGNoaWxkIGFzIFRIUkVFLk1lc2g7XG4gICAgICBtLmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgICAgbS5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgICB9XG4gIH0pO1xuICBjb25zdCBib3ggPSBuZXcgVEhSRUUuQm94MygpLnNldEZyb21PYmplY3Qoc2NlbmUpO1xuICBjb25zdCBzaXplID0gbmV3IFRIUkVFLlZlY3RvcjMoKTtcbiAgY29uc3QgY2VudGVyID0gbmV3IFRIUkVFLlZlY3RvcjMoKTtcbiAgYm94LmdldFNpemUoc2l6ZSk7XG4gIGJveC5nZXRDZW50ZXIoY2VudGVyKTtcbiAgY29uc3Qgc2NhbGUgPSBzaXplLnkgPiAwLjAwMSA/IHRhcmdldEhlaWdodCAvIHNpemUueSA6IDE7XG4gIHNjZW5lLnNjYWxlLnNldFNjYWxhcihzY2FsZSk7XG4gIHNjZW5lLnBvc2l0aW9uLnNldCgtY2VudGVyLnggKiBzY2FsZSwgLWJveC5taW4ueSAqIHNjYWxlLCAtY2VudGVyLnogKiBzY2FsZSk7XG4gIHJldHVybiB3cmFwO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZEFsbE1vZGVscygpOiBQcm9taXNlPExvYWRlZE1vZGVscz4ge1xuICBjb25zdCBsb2FkZXIgPSBuZXcgR0xURkxvYWRlcigpO1xuICBjb25zdCBbXG4gICAgYWlyc2hpcCxcbiAgICB3aW5kbWlsbCxcbiAgICBncmVlbmhvdXNlLFxuICAgIGhhcmJvckJvYXQsXG4gICAgY290dGFnZSxcbiAgICBwYXJjZWxDcmF0ZSxcbiAgICBpY2VBcmNoLFxuICAgIGljZVNwaXJlLFxuICAgIHRodW5kZXJCdW95LFxuICAgIGhhcmJvckxpZ2h0aG91c2UsXG4gICAgYmVsbFRvd2VyLFxuICAgIGdhcmRlbkxhbnRlcm4sXG4gICAgY2xvdWRHdWxsLFxuICAgIGd1c3RLaXRlLFxuICAgIHBvc3RhbERyb25lLFxuICBdID0gYXdhaXQgUHJvbWlzZS5hbGwoW1xuICAgIGxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy9tb2RlbHMvYWlyc2hpcF9wYW5kYS5nbGInKSxcbiAgICBsb2FkZXIubG9hZEFzeW5jKCdhc3NldHMvbW9kZWxzL3dpbmRtaWxsLmdsYicpLFxuICAgIGxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy9tb2RlbHMvZ3JlZW5ob3VzZS5nbGInKSxcbiAgICBsb2FkZXIubG9hZEFzeW5jKCdhc3NldHMvbW9kZWxzL2hhcmJvcl9ib2F0LmdsYicpLFxuICAgIGxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy9tb2RlbHMvY290dGFnZS5nbGInKSxcbiAgICBsb2FkZXIubG9hZEFzeW5jKCdhc3NldHMvbW9kZWxzL3BhcmNlbF9jcmF0ZS5nbGInKSxcbiAgICBsb2FkZXIubG9hZEFzeW5jKCdhc3NldHMvbW9kZWxzL2ljZV9hcmNoLmdsYicpLFxuICAgIGxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy9tb2RlbHMvaWNlX3NwaXJlLmdsYicpLFxuICAgIGxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy9tb2RlbHMvdGh1bmRlcl9idW95LmdsYicpLFxuICAgIGxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy9tb2RlbHMvaGFyYm9yX2xpZ2h0aG91c2UuZ2xiJyksXG4gICAgbG9hZGVyLmxvYWRBc3luYygnYXNzZXRzL21vZGVscy9iZWxsX3Rvd2VyLmdsYicpLFxuICAgIGxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy9tb2RlbHMvZ2FyZGVuX2xhbnRlcm4uZ2xiJyksXG4gICAgbG9hZGVyLmxvYWRBc3luYygnYXNzZXRzL21vZGVscy9jbG91ZF9ndWxsLmdsYicpLFxuICAgIGxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy9tb2RlbHMvZ3VzdF9raXRlLmdsYicpLFxuICAgIGxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy9tb2RlbHMvcG9zdGFsX2Ryb25lLmdsYicpLFxuICBdKTtcblxuICByZXR1cm4ge1xuICAgIGFpcnNoaXA6IG5vcm1hbGl6ZU1vZGVsKGFpcnNoaXAuc2NlbmUsIDMuNiksXG4gICAgd2luZG1pbGw6IG5vcm1hbGl6ZU1vZGVsKHdpbmRtaWxsLnNjZW5lLCAxNC41KSxcbiAgICBncmVlbmhvdXNlOiBub3JtYWxpemVNb2RlbChncmVlbmhvdXNlLnNjZW5lLCAxMS4yKSxcbiAgICBoYXJib3JCb2F0OiBub3JtYWxpemVNb2RlbChoYXJib3JCb2F0LnNjZW5lLCA2LjIpLFxuICAgIGNvdHRhZ2U6IG5vcm1hbGl6ZU1vZGVsKGNvdHRhZ2Uuc2NlbmUsIDYuNCksXG4gICAgcGFyY2VsQ3JhdGU6IG5vcm1hbGl6ZU1vZGVsKHBhcmNlbENyYXRlLnNjZW5lLCAyLjIpLFxuICAgIGljZUFyY2g6IG5vcm1hbGl6ZU1vZGVsKGljZUFyY2guc2NlbmUsIDE0LjApLFxuICAgIGljZVNwaXJlOiBub3JtYWxpemVNb2RlbChpY2VTcGlyZS5zY2VuZSwgMTEuNSksXG4gICAgdGh1bmRlckJ1b3k6IG5vcm1hbGl6ZU1vZGVsKHRodW5kZXJCdW95LnNjZW5lLCA2LjgpLFxuICAgIGhhcmJvckxpZ2h0aG91c2U6IG5vcm1hbGl6ZU1vZGVsKGhhcmJvckxpZ2h0aG91c2Uuc2NlbmUsIDE4LjUpLFxuICAgIGJlbGxUb3dlcjogbm9ybWFsaXplTW9kZWwoYmVsbFRvd2VyLnNjZW5lLCAxNi41KSxcbiAgICBnYXJkZW5MYW50ZXJuOiBub3JtYWxpemVNb2RlbChnYXJkZW5MYW50ZXJuLnNjZW5lLCA0LjQpLFxuICAgIGNsb3VkR3VsbDogbm9ybWFsaXplTW9kZWwoY2xvdWRHdWxsLnNjZW5lLCAxLjQpLFxuICAgIGd1c3RLaXRlOiBub3JtYWxpemVNb2RlbChndXN0S2l0ZS5zY2VuZSwgNC42KSxcbiAgICBwb3N0YWxEcm9uZTogbm9ybWFsaXplTW9kZWwocG9zdGFsRHJvbmUuc2NlbmUsIDMuNCksXG4gIH07XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZVN1bnNldFNreURvbWUoKTogVEhSRUUuTWVzaCB7XG4gIGNvbnN0IGdlbyA9IG5ldyBUSFJFRS5TcGhlcmVHZW9tZXRyeSg1NjAsIDM2LCAyNCk7XG4gIGNvbnN0IG1hdCA9IG5ldyBUSFJFRS5TaGFkZXJNYXRlcmlhbCh7XG4gICAgc2lkZTogVEhSRUUuQmFja1NpZGUsXG4gICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gICAgdW5pZm9ybXM6IHtcbiAgICAgIHRvcENvbG9yOiB7IHZhbHVlOiBuZXcgVEhSRUUuQ29sb3IoJyMxYTZmODYnKSB9LFxuICAgICAgbWlkQ29sb3I6IHsgdmFsdWU6IG5ldyBUSFJFRS5Db2xvcignIzRkYjZiOCcpIH0sXG4gICAgICBob3Jpem9uQ29sb3I6IHsgdmFsdWU6IG5ldyBUSFJFRS5Db2xvcignI2Y5YmI2YycpIH0sXG4gICAgICBib3R0b21Db2xvcjogeyB2YWx1ZTogbmV3IFRIUkVFLkNvbG9yKCcjZGY4YjVjJykgfSxcbiAgICAgIHN1bkRpcjogeyB2YWx1ZTogbmV3IFRIUkVFLlZlY3RvcjMoMC41MiwgMC4yNCwgLTAuODIpLm5vcm1hbGl6ZSgpIH0sXG4gICAgfSxcbiAgICB2ZXJ0ZXhTaGFkZXI6IGBcbiAgICAgIHZhcnlpbmcgdmVjMyB2V29ybGREaXI7XG4gICAgICB2b2lkIG1haW4oKSB7XG4gICAgICAgIHZlYzQgd3AgPSBtb2RlbE1hdHJpeCAqIHZlYzQocG9zaXRpb24sIDEuMCk7XG4gICAgICAgIHZXb3JsZERpciA9IG5vcm1hbGl6ZShwb3NpdGlvbik7XG4gICAgICAgIGdsX1Bvc2l0aW9uID0gcHJvamVjdGlvbk1hdHJpeCAqIHZpZXdNYXRyaXggKiB3cDtcbiAgICAgIH1cbiAgICBgLFxuICAgIGZyYWdtZW50U2hhZGVyOiBgXG4gICAgICB1bmlmb3JtIHZlYzMgdG9wQ29sb3I7XG4gICAgICB1bmlmb3JtIHZlYzMgbWlkQ29sb3I7XG4gICAgICB1bmlmb3JtIHZlYzMgaG9yaXpvbkNvbG9yO1xuICAgICAgdW5pZm9ybSB2ZWMzIGJvdHRvbUNvbG9yO1xuICAgICAgdW5pZm9ybSB2ZWMzIHN1bkRpcjtcbiAgICAgIHZhcnlpbmcgdmVjMyB2V29ybGREaXI7XG4gICAgICB2b2lkIG1haW4oKSB7XG4gICAgICAgIHZlYzMgZCA9IG5vcm1hbGl6ZSh2V29ybGREaXIpO1xuICAgICAgICBmbG9hdCBoID0gZC55O1xuICAgICAgICB2ZWMzIGNvbCA9IG1peChob3Jpem9uQ29sb3IsIG1pZENvbG9yLCBzbW9vdGhzdGVwKC0wLjAyLCAwLjI3LCBoKSk7XG4gICAgICAgIGNvbCA9IG1peChjb2wsIHRvcENvbG9yLCBzbW9vdGhzdGVwKDAuMjQsIDAuNzIsIGgpKTtcbiAgICAgICAgY29sID0gbWl4KGJvdHRvbUNvbG9yLCBjb2wsIHNtb290aHN0ZXAoLTAuMzUsIC0wLjAyLCBoKSk7XG5cbiAgICAgICAgLy8gU29mdCBwYWludGVybHkgY2lycnVzIGNsb3VkIHdpc3BzIGluIHVwcGVyIHNreVxuICAgICAgICBmbG9hdCBheiA9IGF0YW4oZC56LCBkLngpO1xuICAgICAgICBmbG9hdCBiYW5kID0gc21vb3Roc3RlcCgwLjA2LCAwLjM0LCBoKSAqICgxLjAgLSBzbW9vdGhzdGVwKDAuMzYsIDAuNjgsIGgpKTtcbiAgICAgICAgZmxvYXQgd2lzcCA9IHNpbihheiAqIDcuMCArIGggKiAxOC4wKSAqIDAuNSArIDAuNTtcbiAgICAgICAgd2lzcCAqPSBzaW4oYXogKiAxMy4wIC0gaCAqIDExLjApICogMC41ICsgMC41O1xuICAgICAgICBjb2wgPSBtaXgoY29sLCB2ZWMzKDEuMCwgMC45NCwgMC44NCksIGJhbmQgKiBzbW9vdGhzdGVwKDAuNTIsIDAuODgsIHdpc3ApICogMC4yMik7XG5cbiAgICAgICAgLy8gV2FybSBhdG1vc3BoZXJpYyBob3Jpem9uIHJpbSAmIGdvbGRlbiBzdW4gZGlza1xuICAgICAgICBmbG9hdCBzdW5BbXQgPSBtYXgoZG90KGQsIHN1bkRpciksIDAuMCk7XG4gICAgICAgIGNvbCArPSB2ZWMzKDEuMCwgMC44NCwgMC40OCkgKiBwb3coc3VuQW10LCAxNi4wKSAqIDAuNTU7XG4gICAgICAgIGNvbCArPSB2ZWMzKDEuMCwgMC45NiwgMC44MikgKiBzbW9vdGhzdGVwKDAuOTk2LCAwLjk5OSwgc3VuQW10KSAqIDAuOTU7XG4gICAgICAgIGdsX0ZyYWdDb2xvciA9IHZlYzQoY29sLCAxLjApO1xuICAgICAgfVxuICAgIGAsXG4gIH0pO1xuICByZXR1cm4gbmV3IFRIUkVFLk1lc2goZ2VvLCBtYXQpO1xufVxuXG5mdW5jdGlvbiBjcmVhdGVTY3VscHRlZElzbGFuZE1lc2goXG4gIHJhZGl1czogbnVtYmVyLFxuICBoZWlnaHQ6IG51bWJlcixcbiAgZ3Jhc3NNYXQ6IFRIUkVFLk1hdGVyaWFsLFxuICBjbGlmZk1hdDogVEhSRUUuTWF0ZXJpYWwsXG4gIHRlcnJhY2VTdGVwczogbnVtYmVyXG4pOiBUSFJFRS5Hcm91cCB7XG4gIGNvbnN0IGlzbGFuZCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuXG4gIGNvbnN0IGNsaWZmUHRzOiBUSFJFRS5WZWN0b3IyW10gPSBbXG4gICAgbmV3IFRIUkVFLlZlY3RvcjIoMC4wMSwgLWhlaWdodCksXG4gICAgbmV3IFRIUkVFLlZlY3RvcjIocmFkaXVzICogMC4yOCwgLWhlaWdodCAqIDAuNzIpLFxuICAgIG5ldyBUSFJFRS5WZWN0b3IyKHJhZGl1cyAqIDAuNTYsIC1oZWlnaHQgKiAwLjQ0KSxcbiAgICBuZXcgVEhSRUUuVmVjdG9yMihyYWRpdXMgKiAwLjg0LCAtaGVpZ2h0ICogMC4xOCksXG4gICAgbmV3IFRIUkVFLlZlY3RvcjIocmFkaXVzICogMS4wMiwgMC4wKSxcbiAgICBuZXcgVEhSRUUuVmVjdG9yMihyYWRpdXMgKiAwLjk1LCAxLjYpLFxuICBdO1xuICBjb25zdCBjbGlmZkdlbyA9IG5ldyBUSFJFRS5MYXRoZUdlb21ldHJ5KGNsaWZmUHRzLCAyNCk7XG4gIGNvbnN0IHBvcyA9IGNsaWZmR2VvLmF0dHJpYnV0ZXMucG9zaXRpb247XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgcG9zLmNvdW50OyBpKyspIHtcbiAgICBjb25zdCB4ID0gcG9zLmdldFgoaSk7XG4gICAgY29uc3QgeSA9IHBvcy5nZXRZKGkpO1xuICAgIGNvbnN0IHogPSBwb3MuZ2V0WihpKTtcbiAgICBjb25zdCBhbmcgPSBNYXRoLmF0YW4yKHosIHgpO1xuICAgIGNvbnN0IHIgPSBNYXRoLmh5cG90KHgsIHopO1xuICAgIGlmIChyID4gMC41KSB7XG4gICAgICBjb25zdCB3b2JibGUgPSAxICsgMC4wNiAqIE1hdGguc2luKGFuZyAqIDUgKyB5ICogMC4yNSkgKyAwLjA0ICogTWF0aC5jb3MoYW5nICogMyAtIHkgKiAwLjE4KTtcbiAgICAgIHBvcy5zZXRYKGksIHggKiB3b2JibGUpO1xuICAgICAgcG9zLnNldFooaSwgeiAqIHdvYmJsZSk7XG4gICAgfVxuICB9XG4gIGNsaWZmR2VvLmNvbXB1dGVWZXJ0ZXhOb3JtYWxzKCk7XG4gIGNvbnN0IGNsaWZmTWVzaCA9IG5ldyBUSFJFRS5NZXNoKGNsaWZmR2VvLCBjbGlmZk1hdCk7XG4gIGNsaWZmTWVzaC5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgY2xpZmZNZXNoLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICBpc2xhbmQuYWRkKGNsaWZmTWVzaCk7XG5cbiAgZm9yIChsZXQgc3RlcCA9IDA7IHN0ZXAgPCB0ZXJyYWNlU3RlcHM7IHN0ZXArKykge1xuICAgIGNvbnN0IHRSYWQgPSByYWRpdXMgKiAoMC45OCAtIHN0ZXAgKiAwLjIyKTtcbiAgICBjb25zdCB0WSA9IDEuNCArIHN0ZXAgKiAyLjI7XG4gICAgY29uc3QgY2FwR2VvID0gbmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkodFJhZCAqIDAuOTQsIHRSYWQsIDIuMywgMjQsIDEpO1xuICAgIGNvbnN0IGNhcCA9IG5ldyBUSFJFRS5NZXNoKGNhcEdlbywgZ3Jhc3NNYXQpO1xuICAgIGNhcC5wb3NpdGlvbi5zZXQoc3RlcCAqIC0yLjIsIHRZLCBzdGVwICogLTEuOCk7XG4gICAgY2FwLmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgIGNhcC5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgICBpc2xhbmQuYWRkKGNhcCk7XG4gIH1cblxuICByZXR1cm4gaXNsYW5kO1xufVxuXG5mdW5jdGlvbiBjcmVhdGVEb2NrUGFkKGNvbG9ySGV4OiBudW1iZXIpOiBUSFJFRS5Hcm91cCB7XG4gIGNvbnN0IGcgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgY29uc3Qgd29vZE1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweDhiNWEzNCwgcm91Z2huZXNzOiAwLjcyIH0pO1xuICBjb25zdCB0cmltTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4ZjdlY2Q0LCByb3VnaG5lc3M6IDAuNDUgfSk7XG4gIGNvbnN0IHJpbmdNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiBjb2xvckhleCxcbiAgICBlbWlzc2l2ZTogY29sb3JIZXgsXG4gICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNjUsXG4gICAgcm91Z2huZXNzOiAwLjI1LFxuICB9KTtcblxuICBjb25zdCBkZWNrID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoNi40LCA2LjksIDAuNzUsIDIyKSwgd29vZE1hdCk7XG4gIGRlY2sucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gIGRlY2suY2FzdFNoYWRvdyA9IHRydWU7XG4gIGcuYWRkKGRlY2spO1xuXG4gIC8vIElubmVyIHBhaW50ZWQgZ3JvdW5kIG1hcmtlciByaW5nICsgY3Jvc3MtaGFpcnMgZm9yIGNyaXNwIGxhbmRpbmcgcmVhZGFiaWxpdHlcbiAgY29uc3QgaW5uZXJQYWludCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5SaW5nR2VvbWV0cnkoMi42LCAzLjM1LCAyNCksIHRyaW1NYXQpO1xuICBpbm5lclBhaW50LnJvdGF0aW9uLnggPSAtTWF0aC5QSSAvIDI7XG4gIGlubmVyUGFpbnQucG9zaXRpb24ueSA9IDAuNDE7XG4gIGcuYWRkKGlubmVyUGFpbnQpO1xuXG4gIGNvbnN0IG91dGVyUmltID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLlRvcnVzR2VvbWV0cnkoNi4zLCAwLjI4LCAxMCwgMjgpLCB0cmltTWF0KTtcbiAgb3V0ZXJSaW0ucm90YXRpb24ueCA9IE1hdGguUEkgLyAyO1xuICBvdXRlclJpbS5wb3NpdGlvbi55ID0gMC4zNjtcbiAgZy5hZGQob3V0ZXJSaW0pO1xuXG4gIC8vIDQgZ2xvd2luZyBjb3JuZXIgYm9sbGFyZHMgc28gbGFuZGluZyBwYWRzIGFyZSByZWFkYWJsZSBmcm9tIGFmYXJcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCA0OyBpKyspIHtcbiAgICBjb25zdCBhbmcgPSAoaSAqIE1hdGguUEkpIC8gMiArIE1hdGguUEkgLyA0O1xuICAgIGNvbnN0IGJ4ID0gTWF0aC5jb3MoYW5nKSAqIDUuOTtcbiAgICBjb25zdCBieiA9IE1hdGguc2luKGFuZykgKiA1Ljk7XG4gICAgY29uc3QgcG9zdCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5DeWxpbmRlckdlb21ldHJ5KDAuMTgsIDAuMjIsIDEuMTUsIDgpLCB3b29kTWF0KTtcbiAgICBwb3N0LnBvc2l0aW9uLnNldChieCwgMC44NSwgYnopO1xuICAgIGcuYWRkKHBvc3QpO1xuICAgIGNvbnN0IGJ1bGIgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuU3BoZXJlR2VvbWV0cnkoMC4zMiwgMTAsIDgpLCByaW5nTWF0KTtcbiAgICBidWxiLnBvc2l0aW9uLnNldChieCwgMS41LCBieik7XG4gICAgZy5hZGQoYnVsYik7XG4gIH1cblxuICAvLyBHbG93aW5nIGxhbmRpbmcgcmluZyBob3ZlcmluZyBzbGlnaHRseSBhYm92ZSBkb2NrXG4gIGNvbnN0IHJpbmcgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuVG9ydXNHZW9tZXRyeSg1LjIsIDAuMzIsIDEyLCAzMiksIHJpbmdNYXQpO1xuICByaW5nLnJvdGF0aW9uLnggPSBNYXRoLlBJIC8gMjtcbiAgcmluZy5wb3NpdGlvbi55ID0gMS44O1xuICByaW5nLm5hbWUgPSAnTGFuZGluZ1JpbmcnO1xuICBnLmFkZChyaW5nKTtcblxuICAvLyBTb2Z0IGJ1bGxzZXllIGNlbnRlciBkb3RcbiAgY29uc3QgYnVsbCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5DeWxpbmRlckdlb21ldHJ5KDEuNSwgMS41LCAwLjE0LCAxOCksIHJpbmdNYXQpO1xuICBidWxsLnBvc2l0aW9uLnkgPSAwLjQyO1xuICBnLmFkZChidWxsKTtcblxuICByZXR1cm4gZztcbn1cblxuZnVuY3Rpb24gY3JlYXRlQmVhY29uTWFya2VyKGNvbG9ySGV4OiBudW1iZXIsIGNyYXRlTW9kZWw/OiBUSFJFRS5Hcm91cCk6IFRIUkVFLkdyb3VwIHtcbiAgY29uc3QgZyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBjb25zdCBiZWFtTWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICBjb2xvcjogY29sb3JIZXgsXG4gICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgb3BhY2l0eTogMC4yNixcbiAgICBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlLFxuICAgIGRlcHRoV3JpdGU6IGZhbHNlLFxuICB9KTtcbiAgY29uc3QgYmVhbSA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5DeWxpbmRlckdlb21ldHJ5KDIuMiwgNS4wLCA0NCwgMTgsIDEsIHRydWUpLCBiZWFtTWF0KTtcbiAgYmVhbS5wb3NpdGlvbi55ID0gMjI7XG4gIGcuYWRkKGJlYW0pO1xuXG4gIGNvbnN0IGhhbG9NYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiBjb2xvckhleCxcbiAgICBlbWlzc2l2ZTogY29sb3JIZXgsXG4gICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuOSxcbiAgICByb3VnaG5lc3M6IDAuMixcbiAgfSk7XG4gIGNvbnN0IGhhbG8gPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuVG9ydXNHZW9tZXRyeSg1LjYsIDAuMzgsIDEyLCAzMiksIGhhbG9NYXQpO1xuICBoYWxvLnJvdGF0aW9uLnggPSBNYXRoLlBJIC8gMjtcbiAgaGFsby5wb3NpdGlvbi55ID0gNC4yO1xuICBoYWxvLm5hbWUgPSAnQmVhY29uSGFsbyc7XG4gIGcuYWRkKGhhbG8pO1xuXG4gIGlmIChjcmF0ZU1vZGVsKSB7XG4gICAgY29uc3QgY3JhdGUgPSBjcmF0ZU1vZGVsLmNsb25lKHRydWUpO1xuICAgIGNyYXRlLnBvc2l0aW9uLnkgPSAxLjY7XG4gICAgY3JhdGUubmFtZSA9ICdGbG9hdGluZ0NyYXRlJztcbiAgICBnLmFkZChjcmF0ZSk7XG4gIH1cbiAgcmV0dXJuIGc7XG59XG5cbmNvbnN0IHNoYXJlZENsb3VkU3BoZXJlID0gbmV3IFRIUkVFLlNwaGVyZUdlb21ldHJ5KDEsIDE4LCAxMik7XG5cbmZ1bmN0aW9uIGNyZWF0ZUNsb3VkQ2x1c3RlcihzY2FsZTogbnVtYmVyLCB0aW50ID0gMHhmZmYzZGUpOiBUSFJFRS5Hcm91cCB7XG4gIGNvbnN0IGcgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgY29uc3QgbWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICBjb2xvcjogdGludCxcbiAgICByb3VnaG5lc3M6IDAuOTQsXG4gICAgbWV0YWxuZXNzOiAwLjAsXG4gIH0pO1xuICBjb25zdCBwdWZmczogW251bWJlciwgbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyLCBudW1iZXJdW10gPSBbXG4gICAgWzAsIDAsIDAsIDUuNCwgMy4yLCA0LjVdLFxuICAgIFstMy43LCAtMC4zNSwgMC43LCA0LjEsIDIuNDUsIDMuNV0sXG4gICAgWzMuOSwgLTAuMjUsIC0wLjUsIDQuMywgMi41NSwgMy42XSxcbiAgICBbMS4zLCAxLjM1LCAwLjQ1LCAzLjcsIDIuMzUsIDMuMV0sXG4gICAgWy0xLjksIDAuOTUsIC0wLjYsIDMuNCwgMi4xNSwgMi45XSxcbiAgICBbLTUuNiwgLTAuNywgMC4xLCAyLjYsIDEuNjUsIDIuM10sXG4gICAgWzUuOCwgLTAuNjUsIDAuMiwgMi43LCAxLjcsIDIuM10sXG4gIF07XG4gIGZvciAoY29uc3QgW3gsIHksIHosIHN4LCBzeSwgc3pdIG9mIHB1ZmZzKSB7XG4gICAgY29uc3QgbSA9IG5ldyBUSFJFRS5NZXNoKHNoYXJlZENsb3VkU3BoZXJlLCBtYXQpO1xuICAgIG0ucG9zaXRpb24uc2V0KHgsIHksIHopO1xuICAgIG0uc2NhbGUuc2V0KHN4LCBzeSwgc3opO1xuICAgIGcuYWRkKG0pO1xuICB9XG4gIGcuc2NhbGUuc2V0U2NhbGFyKHNjYWxlKTtcbiAgcmV0dXJuIGc7XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZVJhaW5DbG91ZEdyb3VwKCk6IFRIUkVFLkdyb3VwIHtcbiAgY29uc3QgZyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBjb25zdCBkYXJrTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICBjb2xvcjogMHg0ZjY0NzgsXG4gICAgcm91Z2huZXNzOiAwLjkyLFxuICAgIG1ldGFsbmVzczogMC4wLFxuICB9KTtcbiAgY29uc3QgcHVmZnM6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyXVtdID0gW1xuICAgIFswLCA0LCAwLCA2LjIsIDMuOSwgNS40XSxcbiAgICBbLTQuMywgMy4yLCAxLjEsIDQuNywgMy4wLCA0LjFdLFxuICAgIFs0LjUsIDMuNSwgLTAuOSwgNC45LCAzLjEsIDQuM10sXG4gICAgWzAuNSwgNS43LCAtMC41LCA0LjMsIDIuOCwgMy44XSxcbiAgICBbLTYuMiwgMi44LCAwLjIsIDMuMSwgMi4wLCAyLjhdLFxuICAgIFs2LjQsIDIuOSwgLTAuMSwgMy4yLCAyLjA1LCAyLjldLFxuICBdO1xuICBmb3IgKGNvbnN0IFt4LCB5LCB6LCBzeCwgc3ksIHN6XSBvZiBwdWZmcykge1xuICAgIGNvbnN0IG0gPSBuZXcgVEhSRUUuTWVzaChzaGFyZWRDbG91ZFNwaGVyZSwgZGFya01hdCk7XG4gICAgbS5wb3NpdGlvbi5zZXQoeCwgeSwgeik7XG4gICAgbS5zY2FsZS5zZXQoc3gsIHN5LCBzeik7XG4gICAgZy5hZGQobSk7XG4gIH1cbiAgY29uc3QgZHJvcE1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7XG4gICAgY29sb3I6IDB4N2RkNGYwLFxuICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgIG9wYWNpdHk6IDAuNTUsXG4gIH0pO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IDE2OyBpKyspIHtcbiAgICBjb25zdCBhbmcgPSAoaSAvIDE2KSAqIE1hdGguUEkgKiAyO1xuICAgIGNvbnN0IHJhZCA9IDEuOCArIChpICUgNCkgKiAxLjQ1O1xuICAgIGNvbnN0IGRyb3AgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQ3lsaW5kZXJHZW9tZXRyeSgwLjA4LCAwLjA4LCAzLjYsIDUpLCBkcm9wTWF0KTtcbiAgICBkcm9wLnBvc2l0aW9uLnNldChNYXRoLmNvcyhhbmcpICogcmFkLCAtMi41IC0gKGkgJSAzKSAqIDIuNSwgTWF0aC5zaW4oYW5nKSAqIHJhZCk7XG4gICAgZy5hZGQoZHJvcCk7XG4gIH1cbiAgcmV0dXJuIGc7XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZVN0b3JtQ2xvdWRHcm91cCgpOiB7IGdyb3VwOiBUSFJFRS5Hcm91cDsgZmxhc2hNZXNoOiBUSFJFRS5NZXNoIH0ge1xuICBjb25zdCBnID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIGNvbnN0IHN0b3JtTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICBjb2xvcjogMHgzYjQ4NjEsXG4gICAgcm91Z2huZXNzOiAwLjksXG4gICAgbWV0YWxuZXNzOiAwLjA1LFxuICB9KTtcbiAgY29uc3QgcHVmZnM6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyXVtdID0gW1xuICAgIFswLCAzLjYsIDAsIDcuMiwgNC4xLCA2LjJdLFxuICAgIFstNS4xLCAyLjgsIDEuMSwgNS4yLCAzLjEsIDQuNF0sXG4gICAgWzUuMywgMy4wLCAtMS4wLCA1LjQsIDMuMiwgNC42XSxcbiAgICBbMC44LCA1LjgsIC0wLjQsIDQuOCwgMy4wLCA0LjFdLFxuICBdO1xuICBmb3IgKGNvbnN0IFt4LCB5LCB6LCBzeCwgc3ksIHN6XSBvZiBwdWZmcykge1xuICAgIGNvbnN0IG0gPSBuZXcgVEhSRUUuTWVzaChzaGFyZWRDbG91ZFNwaGVyZSwgc3Rvcm1NYXQpO1xuICAgIG0ucG9zaXRpb24uc2V0KHgsIHksIHopO1xuICAgIG0uc2NhbGUuc2V0KHN4LCBzeSwgc3opO1xuICAgIGcuYWRkKG0pO1xuICB9XG4gIC8vIENyYWNrbGluZyBoYXJtbGVzcyBnb2xkZW4tY3lhbiBsaWdodG5pbmcgYm9sdCBpbmRpY2F0b3IgYmVsb3cgY2xvdWRcbiAgY29uc3QgZmxhc2hNYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiAweDhlZjNmZixcbiAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICBvcGFjaXR5OiAwLjAsXG4gIH0pO1xuICBjb25zdCBmbGFzaEdlbyA9IG5ldyBUSFJFRS5Db25lR2VvbWV0cnkoMS4xLCA2LjgsIDUpO1xuICBjb25zdCBmbGFzaE1lc2ggPSBuZXcgVEhSRUUuTWVzaChmbGFzaEdlbywgZmxhc2hNYXQpO1xuICBmbGFzaE1lc2gucm90YXRpb24ueCA9IE1hdGguUEk7XG4gIGZsYXNoTWVzaC5wb3NpdGlvbi5zZXQoMCwgLTIuMiwgMCk7XG4gIGcuYWRkKGZsYXNoTWVzaCk7XG4gIHJldHVybiB7IGdyb3VwOiBnLCBmbGFzaE1lc2ggfTtcbn1cblxuZnVuY3Rpb24gY3JlYXRlRnJvc3RHdXN0R3JvdXAoKTogVEhSRUUuR3JvdXAge1xuICBjb25zdCBnID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIGNvbnN0IHJpYmJvbk1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7XG4gICAgY29sb3I6IDB4YjdmM2ZmLFxuICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgIG9wYWNpdHk6IDAuNTUsXG4gIH0pO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IDM7IGkrKykge1xuICAgIGNvbnN0IHRvcnVzID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLlRvcnVzR2VvbWV0cnkoNC4yICsgaSAqIDEuMSwgMC4xOCwgOCwgMjIsIE1hdGguUEkgKiAxLjM1KSwgcmliYm9uTWF0KTtcbiAgICB0b3J1cy5wb3NpdGlvbi55ID0gKGkgLSAxKSAqIDEuOTtcbiAgICB0b3J1cy5yb3RhdGlvbi54ID0gTWF0aC5QSSAvIDI7XG4gICAgdG9ydXMucm90YXRpb24ueiA9IGkgKiAxLjI7XG4gICAgZy5hZGQodG9ydXMpO1xuICB9XG4gIGNvbnN0IGNyeXN0YWxNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiAweDdjZTRmZixcbiAgICBlbWlzc2l2ZTogMHgzZWM1ZjAsXG4gICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNzUsXG4gICAgcm91Z2huZXNzOiAwLjIsXG4gIH0pO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IDU7IGkrKykge1xuICAgIGNvbnN0IGFuZyA9IChpIC8gNSkgKiBNYXRoLlBJICogMjtcbiAgICBjb25zdCBzaGFyZCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5PY3RhaGVkcm9uR2VvbWV0cnkoMC40MiwgMCksIGNyeXN0YWxNYXQpO1xuICAgIHNoYXJkLnBvc2l0aW9uLnNldChNYXRoLmNvcyhhbmcpICogNC41LCAoaSAlIDMgLSAxKSAqIDEuNiwgTWF0aC5zaW4oYW5nKSAqIDQuNSk7XG4gICAgZy5hZGQoc2hhcmQpO1xuICB9XG4gIHJldHVybiBnO1xufVxuXG5mdW5jdGlvbiBjcmVhdGVVcGRyYWZ0UmluZ0dyb3VwKCk6IHsgZ3JvdXA6IFRIUkVFLkdyb3VwOyByaW5nTWF0OiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCB9IHtcbiAgY29uc3QgZyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBjb25zdCByaW5nTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICBjb2xvcjogMHhmZmQ3NmEsXG4gICAgZW1pc3NpdmU6IDB4MzVlMGQ0LFxuICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAwLjksXG4gICAgcm91Z2huZXNzOiAwLjI1LFxuICB9KTtcbiAgY29uc3Qgb3V0ZXIgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuVG9ydXNHZW9tZXRyeSg2LjQsIDAuNDIsIDEyLCAzMiksIHJpbmdNYXQpO1xuICBvdXRlci5yb3RhdGlvbi54ID0gTWF0aC5QSSAvIDI7XG4gIGcuYWRkKG91dGVyKTtcblxuICAvLyBTdWJ0bGUgdXB3YXJkIGFycm93IGZpbnMgYXJvdW5kIHRoZSByaW5nXG4gIGNvbnN0IGZpbk1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgY29sb3I6IDB4ZmZmM2M4LFxuICAgIGVtaXNzaXZlOiAweGY0Yjc0MCxcbiAgICBlbWlzc2l2ZUludGVuc2l0eTogMC40LFxuICAgIHJvdWdobmVzczogMC4zNSxcbiAgfSk7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgNDsgaSsrKSB7XG4gICAgY29uc3QgYW5nID0gKGkgKiBNYXRoLlBJKSAvIDI7XG4gICAgY29uc3QgZmluID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkNvbmVHZW9tZXRyeSgwLjU1LCAxLjYsIDQpLCBmaW5NYXQpO1xuICAgIGZpbi5wb3NpdGlvbi5zZXQoTWF0aC5jb3MoYW5nKSAqIDYuNCwgMC44LCBNYXRoLnNpbihhbmcpICogNi40KTtcbiAgICBnLmFkZChmaW4pO1xuICB9XG4gIHJldHVybiB7IGdyb3VwOiBnLCByaW5nTWF0IH07XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZVBpY2t1cE1lc2goa2luZDogUGlja3VwS2luZCk6IFRIUkVFLkdyb3VwIHtcbiAgY29uc3QgZyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBjb25zdCBoYWxvQ29sb3IgPSBraW5kID09PSAnd2luZF90b2tlbicgPyAweDNiZTZkOCA6IGtpbmQgPT09ICdyZXBhaXJfcGF0Y2gnID8gMHhmZjcwNTIgOiAweDdhZThmZjtcbiAgY29uc3QgaGFsb01hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgY29sb3I6IGhhbG9Db2xvcixcbiAgICBlbWlzc2l2ZTogaGFsb0NvbG9yLFxuICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAwLjg1LFxuICAgIHJvdWdobmVzczogMC4yMixcbiAgfSk7XG4gIGNvbnN0IHJpbmcgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuVG9ydXNHZW9tZXRyeSgxLjc1LCAwLjE4LCAxMCwgMjQpLCBoYWxvTWF0KTtcbiAgZy5hZGQocmluZyk7XG5cbiAgaWYgKGtpbmQgPT09ICd3aW5kX3Rva2VuJykge1xuICAgIGNvbnN0IGNvcmUgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5PY3RhaGVkcm9uR2VvbWV0cnkoMC45NSwgMCksXG4gICAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHhmZmRmNmIsIGVtaXNzaXZlOiAweGY0Yjc0MCwgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNSwgcm91Z2huZXNzOiAwLjI1IH0pXG4gICAgKTtcbiAgICBnLmFkZChjb3JlKTtcbiAgfSBlbHNlIGlmIChraW5kID09PSAncmVwYWlyX3BhdGNoJykge1xuICAgIGNvbnN0IGJhck1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweGZmZjZlNCwgZW1pc3NpdmU6IDB4ZmY2MjQ3LCBlbWlzc2l2ZUludGVuc2l0eTogMC40NSwgcm91Z2huZXNzOiAwLjM1IH0pO1xuICAgIGNvbnN0IGggPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkoMS41LCAwLjQ1LCAwLjQ1KSwgYmFyTWF0KTtcbiAgICBjb25zdCB2ID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDAuNDUsIDEuNSwgMC40NSksIGJhck1hdCk7XG4gICAgZy5hZGQoaCwgdik7XG4gIH0gZWxzZSB7XG4gICAgLy8gZnJvc3RfY2hhcm0gc25vd2ZsYWtlIGNyeXN0YWxcbiAgICBjb25zdCBpY2VNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHhkZmY5ZmYsIGVtaXNzaXZlOiAweDUyZDZmZiwgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNywgcm91Z2huZXNzOiAwLjE4IH0pO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICBjb25zdCBiYXIgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkoMS43LCAwLjI2LCAwLjI2KSwgaWNlTWF0KTtcbiAgICAgIGJhci5yb3RhdGlvbi56ID0gKGkgKiBNYXRoLlBJKSAvIDM7XG4gICAgICBnLmFkZChiYXIpO1xuICAgIH1cbiAgfVxuICByZXR1cm4gZztcbn1cblxuZnVuY3Rpb24gY3JlYXRlUm9vZlNob3J0Y3V0QXJjaChwb3M6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyXSwgcm90WTogbnVtYmVyKTogVEhSRUUuR3JvdXAge1xuICBjb25zdCBnID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIGNvbnN0IGFyY2hNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiAweGY2YzI0YSxcbiAgICBlbWlzc2l2ZTogMHhkOThhMWEsXG4gICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuMzUsXG4gICAgcm91Z2huZXNzOiAwLjM1LFxuICB9KTtcbiAgY29uc3QgYXJjaCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Ub3J1c0dlb21ldHJ5KDQuNCwgMC4yNiwgMTAsIDI0LCBNYXRoLlBJKSwgYXJjaE1hdCk7XG4gIGcuYWRkKGFyY2gpO1xuICBnLnBvc2l0aW9uLnNldChwb3NbMF0sIHBvc1sxXSwgcG9zWzJdKTtcbiAgZy5yb3RhdGlvbi55ID0gcm90WTtcbiAgcmV0dXJuIGc7XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZUJsb3Nzb21UcmVlKCk6IFRIUkVFLkdyb3VwIHtcbiAgY29uc3QgZyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBjb25zdCB0cnVuayA9IG5ldyBUSFJFRS5NZXNoKFxuICAgIG5ldyBUSFJFRS5DeWxpbmRlckdlb21ldHJ5KDAuMjgsIDAuNDIsIDMuMiwgOCksXG4gICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4NmY0MzI4LCByb3VnaG5lc3M6IDAuOCB9KVxuICApO1xuICB0cnVuay5wb3NpdGlvbi55ID0gMS42O1xuICB0cnVuay5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgZy5hZGQodHJ1bmspO1xuICBjb25zdCBmb2xpYWdlTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4ZjdhODljLCByb3VnaG5lc3M6IDAuNzggfSk7XG4gIGZvciAoY29uc3QgW3gsIHksIHosIHJdIG9mIFtcbiAgICBbMCwgMy42LCAwLCAxLjg1XSxcbiAgICBbMS4xLCAzLjEsIDAuNSwgMS4zNV0sXG4gICAgWy0xLjAsIDMuMiwgLTAuNSwgMS40XSxcbiAgXSkge1xuICAgIGNvbnN0IHB1ZmYgPSBuZXcgVEhSRUUuTWVzaChzaGFyZWRDbG91ZFNwaGVyZSwgZm9saWFnZU1hdCk7XG4gICAgcHVmZi5wb3NpdGlvbi5zZXQoeCwgeSwgeik7XG4gICAgcHVmZi5zY2FsZS5zZXRTY2FsYXIocik7XG4gICAgcHVmZi5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICBnLmFkZChwdWZmKTtcbiAgfVxuICByZXR1cm4gZztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkV29ybGQoc2NlbmU6IFRIUkVFLlNjZW5lLCBtb2RlbHM6IExvYWRlZE1vZGVscyk6IFdvcmxkUmVmcyB7XG4gIGNvbnN0IGdyb3VwID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIHNjZW5lLmFkZChncm91cCk7XG5cbiAgLy8gVXBncmFkZWQgYXRtb3NwaGVyaWMgc3Vuc2V0IHNreSBkb21lXG4gIGdyb3VwLmFkZChjcmVhdGVTdW5zZXRTa3lEb21lKCkpO1xuXG4gIC8vIFRpbGVhYmxlIGhhbmRjcmFmdGVkIHRleHR1cmVzXG4gIGNvbnN0IHRleExvYWRlciA9IG5ldyBUSFJFRS5UZXh0dXJlTG9hZGVyKCk7XG4gIGNvbnN0IGdyYXNzVGV4ID0gdGV4TG9hZGVyLmxvYWQoJ2Fzc2V0cy90ZXh0dXJlcy9mZWx0X2dyYXNzLnBuZycpO1xuICBncmFzc1RleC5jb2xvclNwYWNlID0gVEhSRUUuU1JHQkNvbG9yU3BhY2U7XG4gIGdyYXNzVGV4LndyYXBTID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gIGdyYXNzVGV4LndyYXBUID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gIGdyYXNzVGV4LnJlcGVhdC5zZXQoNCwgNCk7XG5cbiAgY29uc3QgY2xpZmZUZXggPSB0ZXhMb2FkZXIubG9hZCgnYXNzZXRzL3RleHR1cmVzL2NsYXlfY2xpZmYucG5nJyk7XG4gIGNsaWZmVGV4LmNvbG9yU3BhY2UgPSBUSFJFRS5TUkdCQ29sb3JTcGFjZTtcbiAgY2xpZmZUZXgud3JhcFMgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgY2xpZmZUZXgud3JhcFQgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgY2xpZmZUZXgucmVwZWF0LnNldCg1LCAzKTtcblxuICBjb25zdCBncmFzc01hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IG1hcDogZ3Jhc3NUZXgsIHJvdWdobmVzczogMC44OCwgbWV0YWxuZXNzOiAwLjAgfSk7XG4gIGNvbnN0IG9yY2hhcmRHcmFzc01hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IG1hcDogZ3Jhc3NUZXgsIGNvbG9yOiAweGNmZjVjNCwgcm91Z2huZXNzOiAwLjg2IH0pO1xuICBjb25zdCBoYXJib3JTdG9uZU1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IG1hcDogY2xpZmZUZXgsIGNvbG9yOiAweDlhYjViZCwgcm91Z2huZXNzOiAwLjc4IH0pO1xuICBjb25zdCBjbGlmZk1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IG1hcDogY2xpZmZUZXgsIHJvdWdobmVzczogMC44NCwgbWV0YWxuZXNzOiAwLjAgfSk7XG4gIC8vIFYyIHRoZW1lZCBjb2hlc2l2ZSBpc2xhbmQgbWF0ZXJpYWxzXG4gIGNvbnN0IHNub3dDYXBNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHhlNmY0ZmMsIHJvdWdobmVzczogMC43OCwgbWV0YWxuZXNzOiAwLjA0IH0pO1xuICBjb25zdCBmcm9zdENsaWZmTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgbWFwOiBjbGlmZlRleCwgY29sb3I6IDB4NmY5NGI4LCByb3VnaG5lc3M6IDAuOCB9KTtcbiAgY29uc3QgdGh1bmRlclN0b25lTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgbWFwOiBjbGlmZlRleCwgY29sb3I6IDB4NzY4ZmE2LCByb3VnaG5lc3M6IDAuNzQgfSk7XG4gIGNvbnN0IGdhcmRlbkdvbGRNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBtYXA6IGdyYXNzVGV4LCBjb2xvcjogMHhmZmQ5OTYsIHJvdWdobmVzczogMC44NCB9KTtcblxuICBjb25zdCBjb2xsaWRlcnM6IENvbGxpZGVyU3BoZXJlW10gPSBbXTtcbiAgY29uc3QgaXNsYW5kRmxvb3JzOiBJc2xhbmRGbG9vckNvbGxpZGVyW10gPSBbXTtcbiAgY29uc3Qgd2luZG1pbGxTYWlsczogVEhSRUUuT2JqZWN0M0RbXSA9IFtdO1xuICBjb25zdCBib2F0czogeyBvYmo6IFRIUkVFLk9iamVjdDNEOyBiYXNlWTogbnVtYmVyOyBwaGFzZTogbnVtYmVyIH1bXSA9IFtdO1xuICBjb25zdCBkb2NrUmluZ3MgPSBuZXcgTWFwPHN0cmluZywgVEhSRUUuTWVzaD4oKTtcblxuICAvLyA9PT0gMS4gV0lORE1JTEwgVEVSUkFDRVMgKFYxKSA9PT1cbiAgY29uc3Qgd21NZXRhID0gSVNMQU5EUy53aW5kbWlsbDtcbiAgY29uc3Qgd21Jc2xhbmQgPSBjcmVhdGVTY3VscHRlZElzbGFuZE1lc2god21NZXRhLnJhZGl1cywgMjIsIGdyYXNzTWF0LCBjbGlmZk1hdCwgMyk7XG4gIHdtSXNsYW5kLnBvc2l0aW9uLnNldCguLi53bU1ldGEuY2VudGVyKTtcbiAgZ3JvdXAuYWRkKHdtSXNsYW5kKTtcbiAgaXNsYW5kRmxvb3JzLnB1c2goeyBjZW50ZXJYOiAwLCBjZW50ZXJaOiAwLCByYWRpdXM6IDMxLCB0b3BZOiA0LjQsIGJvdHRvbVk6IC0yMiB9KTtcblxuICBmb3IgKGNvbnN0IFt4LCB5LCB6LCByeV0gb2YgW1xuICAgIFstMTAsIDYuMiwgLTIsIDAuMzVdLFxuICAgIFsxMywgNC4wLCAtMTAsIC0wLjVdLFxuICBdIGFzIFtudW1iZXIsIG51bWJlciwgbnVtYmVyLCBudW1iZXJdW10pIHtcbiAgICBjb25zdCBtaWxsID0gbW9kZWxzLndpbmRtaWxsLmNsb25lKHRydWUpO1xuICAgIG1pbGwucG9zaXRpb24uc2V0KHgsIHksIHopO1xuICAgIG1pbGwucm90YXRpb24ueSA9IHJ5O1xuICAgIGdyb3VwLmFkZChtaWxsKTtcbiAgICBjb25zdCBzYWlscyA9IG1pbGwuZ2V0T2JqZWN0QnlOYW1lKCdTYWlscycpO1xuICAgIGlmIChzYWlscykgd2luZG1pbGxTYWlscy5wdXNoKHNhaWxzKTtcbiAgICBjb2xsaWRlcnMucHVzaCh7IGNlbnRlcjogbmV3IFRIUkVFLlZlY3RvcjMoeCwgeSArIDYsIHopLCByYWRpdXM6IDMuNiB9KTtcbiAgfVxuICBmb3IgKGNvbnN0IFt4LCB5LCB6LCByeV0gb2YgW1xuICAgIFsxMiwgMi41LCA4LCAtMC43XSxcbiAgICBbLTE2LCA0LjYsIDcsIDAuNl0sXG4gICAgWzMsIDQuNiwgLTE4LCAwLjFdLFxuICBdIGFzIFtudW1iZXIsIG51bWJlciwgbnVtYmVyLCBudW1iZXJdW10pIHtcbiAgICBjb25zdCBjb3QgPSBtb2RlbHMuY290dGFnZS5jbG9uZSh0cnVlKTtcbiAgICBjb3QucG9zaXRpb24uc2V0KHgsIHksIHopO1xuICAgIGNvdC5yb3RhdGlvbi55ID0gcnk7XG4gICAgZ3JvdXAuYWRkKGNvdCk7XG4gIH1cbiAgZ3JvdXAuYWRkKGNyZWF0ZVJvb2ZTaG9ydGN1dEFyY2goWzEyLCA4LjgsIDhdLCAtMC43KSk7XG5cbiAgLy8gPT09IDIuIEdSRUVOSE9VU0UgT1JDSEFSRFMgKFYxKSA9PT1cbiAgY29uc3QgZ2hNZXRhID0gSVNMQU5EUy5ncmVlbmhvdXNlO1xuICBjb25zdCBnaElzbGFuZCA9IGNyZWF0ZVNjdWxwdGVkSXNsYW5kTWVzaChnaE1ldGEucmFkaXVzLCAyMCwgb3JjaGFyZEdyYXNzTWF0LCBjbGlmZk1hdCwgMik7XG4gIGdoSXNsYW5kLnBvc2l0aW9uLnNldCguLi5naE1ldGEuY2VudGVyKTtcbiAgZ3JvdXAuYWRkKGdoSXNsYW5kKTtcbiAgaXNsYW5kRmxvb3JzLnB1c2goe1xuICAgIGNlbnRlclg6IGdoTWV0YS5jZW50ZXJbMF0sXG4gICAgY2VudGVyWjogZ2hNZXRhLmNlbnRlclsyXSxcbiAgICByYWRpdXM6IDI5LFxuICAgIHRvcFk6IGdoTWV0YS5jZW50ZXJbMV0gKyA0LjIsXG4gICAgYm90dG9tWTogZ2hNZXRhLmNlbnRlclsxXSAtIDIwLFxuICB9KTtcblxuICBmb3IgKGNvbnN0IFtkeCwgZHksIGR6LCBzXSBvZiBbXG4gICAgWy00LCA0LjYsIC0zLCAxLjA1XSxcbiAgICBbMTIsIDIuNiwgNiwgMC44Ml0sXG4gIF0pIHtcbiAgICBjb25zdCBnaCA9IG1vZGVscy5ncmVlbmhvdXNlLmNsb25lKHRydWUpO1xuICAgIGdoLnBvc2l0aW9uLnNldChnaE1ldGEuY2VudGVyWzBdICsgZHgsIGdoTWV0YS5jZW50ZXJbMV0gKyBkeSwgZ2hNZXRhLmNlbnRlclsyXSArIGR6KTtcbiAgICBnaC5zY2FsZS5zZXRTY2FsYXIocyk7XG4gICAgZ3JvdXAuYWRkKGdoKTtcbiAgICBjb2xsaWRlcnMucHVzaCh7IGNlbnRlcjogbmV3IFRIUkVFLlZlY3RvcjMoZ2gucG9zaXRpb24ueCwgZ2gucG9zaXRpb24ueSArIDQuNSwgZ2gucG9zaXRpb24ueiksIHJhZGl1czogNC44ICogcyB9KTtcbiAgfVxuICBjb25zdCBnaENvdCA9IG1vZGVscy5jb3R0YWdlLmNsb25lKHRydWUpO1xuICBnaENvdC5wb3NpdGlvbi5zZXQoZ2hNZXRhLmNlbnRlclswXSAtIDE0LCBnaE1ldGEuY2VudGVyWzFdICsgMi42LCBnaE1ldGEuY2VudGVyWzJdICsgOSk7XG4gIGdoQ290LnJvdGF0aW9uLnkgPSAwLjk7XG4gIGdyb3VwLmFkZChnaENvdCk7XG4gIGdyb3VwLmFkZChjcmVhdGVSb29mU2hvcnRjdXRBcmNoKFtnaE1ldGEuY2VudGVyWzBdIC0gMTQsIGdoTWV0YS5jZW50ZXJbMV0gKyA4LjgsIGdoTWV0YS5jZW50ZXJbMl0gKyA5XSwgMC45KSk7XG5cbiAgLy8gPT09IDMuIEJMVUUgTEFOVEVSTiBIQVJCT1IgKFYxKSA9PT1cbiAgY29uc3QgaGJNZXRhID0gSVNMQU5EUy5oYXJib3I7XG4gIGNvbnN0IGhiSXNsYW5kID0gY3JlYXRlU2N1bHB0ZWRJc2xhbmRNZXNoKGhiTWV0YS5yYWRpdXMsIDE5LCBoYXJib3JTdG9uZU1hdCwgY2xpZmZNYXQsIDIpO1xuICBoYklzbGFuZC5wb3NpdGlvbi5zZXQoLi4uaGJNZXRhLmNlbnRlcik7XG4gIGdyb3VwLmFkZChoYklzbGFuZCk7XG4gIGlzbGFuZEZsb29ycy5wdXNoKHtcbiAgICBjZW50ZXJYOiBoYk1ldGEuY2VudGVyWzBdLFxuICAgIGNlbnRlclo6IGhiTWV0YS5jZW50ZXJbMl0sXG4gICAgcmFkaXVzOiAzMCxcbiAgICB0b3BZOiBoYk1ldGEuY2VudGVyWzFdICsgNC4wLFxuICAgIGJvdHRvbVk6IGhiTWV0YS5jZW50ZXJbMV0gLSAxOSxcbiAgfSk7XG5cbiAgY29uc3QgcGllck1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweDZmNDcyYiwgcm91Z2huZXNzOiAwLjcyIH0pO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IDI7IGkrKykge1xuICAgIGNvbnN0IHBpZXIgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkoNC41LCAwLjgsIDE2KSwgcGllck1hdCk7XG4gICAgcGllci5wb3NpdGlvbi5zZXQoaGJNZXRhLmNlbnRlclswXSAtIDEyICsgaSAqIDI0LCBoYk1ldGEuY2VudGVyWzFdICsgMi40LCBoYk1ldGEuY2VudGVyWzJdICsgMTUpO1xuICAgIHBpZXIucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgcGllci5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICBncm91cC5hZGQocGllcik7XG4gIH1cbiAgY29uc3QgYm9hdE9mZnNldHM6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyLCBudW1iZXJdW10gPSBbXG4gICAgWy0yMiwgMy4yLCAyMiwgMC40XSxcbiAgICBbMjQsIDIuOCwgMjAsIC0wLjVdLFxuICAgIFs0LCA0LjUsIC0yNCwgMi43XSxcbiAgXTtcbiAgYm9hdE9mZnNldHMuZm9yRWFjaCgoW2R4LCBkeSwgZHosIHJ5XSwgaWR4KSA9PiB7XG4gICAgY29uc3QgYiA9IG1vZGVscy5oYXJib3JCb2F0LmNsb25lKHRydWUpO1xuICAgIGIucG9zaXRpb24uc2V0KGhiTWV0YS5jZW50ZXJbMF0gKyBkeCwgaGJNZXRhLmNlbnRlclsxXSArIGR5LCBoYk1ldGEuY2VudGVyWzJdICsgZHopO1xuICAgIGIucm90YXRpb24ueSA9IHJ5O1xuICAgIGdyb3VwLmFkZChiKTtcbiAgICBib2F0cy5wdXNoKHsgb2JqOiBiLCBiYXNlWTogYi5wb3NpdGlvbi55LCBwaGFzZTogaWR4ICogMi4xIH0pO1xuICB9KTtcblxuICBjb25zdCBsYW50ZXJuR2xvd01hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgY29sb3I6IDB4NTJlMGZmLFxuICAgIGVtaXNzaXZlOiAweDI2YzZmNSxcbiAgICBlbWlzc2l2ZUludGVuc2l0eTogMS44LFxuICAgIHJvdWdobmVzczogMC4yLFxuICB9KTtcbiAgZm9yIChjb25zdCBbZHgsIGR5LCBkeiwgcnldIG9mIFtcbiAgICBbLTgsIDQuNiwgLTYsIDAuM10sXG4gICAgWzEwLCA0LjYsIC0yLCAtMC44XSxcbiAgXSBhcyBbbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyXVtdKSB7XG4gICAgY29uc3QgY290ID0gbW9kZWxzLmNvdHRhZ2UuY2xvbmUodHJ1ZSk7XG4gICAgY290LnBvc2l0aW9uLnNldChoYk1ldGEuY2VudGVyWzBdICsgZHgsIGhiTWV0YS5jZW50ZXJbMV0gKyBkeSwgaGJNZXRhLmNlbnRlclsyXSArIGR6KTtcbiAgICBjb3Qucm90YXRpb24ueSA9IHJ5O1xuICAgIGdyb3VwLmFkZChjb3QpO1xuICB9XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgNjsgaSsrKSB7XG4gICAgY29uc3QgYW5nID0gKGkgLyA2KSAqIE1hdGguUEkgKiAyO1xuICAgIGNvbnN0IGx4ID0gaGJNZXRhLmNlbnRlclswXSArIE1hdGguY29zKGFuZykgKiAyMDtcbiAgICBjb25zdCBseiA9IGhiTWV0YS5jZW50ZXJbMl0gKyBNYXRoLnNpbihhbmcpICogMjA7XG4gICAgY29uc3QgcG9zdCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5DeWxpbmRlckdlb21ldHJ5KDAuMTYsIDAuMjIsIDUuMiwgOCksIHBpZXJNYXQpO1xuICAgIHBvc3QucG9zaXRpb24uc2V0KGx4LCBoYk1ldGEuY2VudGVyWzFdICsgNS4wLCBseik7XG4gICAgZ3JvdXAuYWRkKHBvc3QpO1xuICAgIGNvbnN0IG9yYiA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5TcGhlcmVHZW9tZXRyeSgwLjY1LCAxMiwgMTApLCBsYW50ZXJuR2xvd01hdCk7XG4gICAgb3JiLnBvc2l0aW9uLnNldChseCwgaGJNZXRhLmNlbnRlclsxXSArIDcuNywgbHopO1xuICAgIGdyb3VwLmFkZChvcmIpO1xuICB9XG4gIGNvbnN0IGhhcmJvckxpZ2h0ID0gbmV3IFRIUkVFLlBvaW50TGlnaHQoMHg0NWQ4ZmYsIDMwLCA2MiwgMS41KTtcbiAgaGFyYm9yTGlnaHQucG9zaXRpb24uc2V0KGhiTWV0YS5jZW50ZXJbMF0sIGhiTWV0YS5jZW50ZXJbMV0gKyAxMCwgaGJNZXRhLmNlbnRlclsyXSk7XG4gIGdyb3VwLmFkZChoYXJib3JMaWdodCk7XG5cbiAgLy8gPT09IDQuIElDRS1NSVNUIEdPUkdFIChWMiBORVcgSVNMQU5EKSA9PT1cbiAgY29uc3QgaW1NZXRhID0gSVNMQU5EUy5pY2VtaXN0O1xuICBjb25zdCBpbUlzbGFuZCA9IGNyZWF0ZVNjdWxwdGVkSXNsYW5kTWVzaChpbU1ldGEucmFkaXVzLCAyMiwgc25vd0NhcE1hdCwgZnJvc3RDbGlmZk1hdCwgMyk7XG4gIGltSXNsYW5kLnBvc2l0aW9uLnNldCguLi5pbU1ldGEuY2VudGVyKTtcbiAgZ3JvdXAuYWRkKGltSXNsYW5kKTtcbiAgaXNsYW5kRmxvb3JzLnB1c2goe1xuICAgIGNlbnRlclg6IGltTWV0YS5jZW50ZXJbMF0sXG4gICAgY2VudGVyWjogaW1NZXRhLmNlbnRlclsyXSxcbiAgICByYWRpdXM6IDMwLFxuICAgIHRvcFk6IGltTWV0YS5jZW50ZXJbMV0gKyA0LjQsXG4gICAgYm90dG9tWTogaW1NZXRhLmNlbnRlclsxXSAtIDIyLFxuICB9KTtcblxuICAvLyBTY3VscHRlZCBpY2UgYXJjaCBmcmFtaW5nIHRoZSBnb3JnZSArIGZyb3N0IGNyeXN0YWwgc3BpcmVzXG4gIGNvbnN0IGFyY2ggPSBtb2RlbHMuaWNlQXJjaC5jbG9uZSh0cnVlKTtcbiAgYXJjaC5wb3NpdGlvbi5zZXQoaW1NZXRhLmNlbnRlclswXSAtIDIsIGltTWV0YS5jZW50ZXJbMV0gKyA0LjIsIGltTWV0YS5jZW50ZXJbMl0gLSAyKTtcbiAgYXJjaC5yb3RhdGlvbi55ID0gMC43O1xuICBncm91cC5hZGQoYXJjaCk7XG5cbiAgZm9yIChjb25zdCBbZHgsIGR5LCBkeiwgc2MsIHJ5XSBvZiBbXG4gICAgWy0xNiwgNS4wLCA4LCAxLjE1LCAwLjRdLFxuICAgIFsxNCwgMy42LCAtMTIsIDEuMCwgLTAuNl0sXG4gICAgWy02LCA0LjIsIC0xOCwgMC44OCwgMS4yXSxcbiAgXSBhcyBbbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyLCBudW1iZXJdW10pIHtcbiAgICBjb25zdCBzcGlyZSA9IG1vZGVscy5pY2VTcGlyZS5jbG9uZSh0cnVlKTtcbiAgICBzcGlyZS5wb3NpdGlvbi5zZXQoaW1NZXRhLmNlbnRlclswXSArIGR4LCBpbU1ldGEuY2VudGVyWzFdICsgZHksIGltTWV0YS5jZW50ZXJbMl0gKyBkeik7XG4gICAgc3BpcmUuc2NhbGUuc2V0U2NhbGFyKHNjKTtcbiAgICBzcGlyZS5yb3RhdGlvbi55ID0gcnk7XG4gICAgZ3JvdXAuYWRkKHNwaXJlKTtcbiAgICBjb2xsaWRlcnMucHVzaCh7IGNlbnRlcjogbmV3IFRIUkVFLlZlY3RvcjMoc3BpcmUucG9zaXRpb24ueCwgc3BpcmUucG9zaXRpb24ueSArIDQuNSwgc3BpcmUucG9zaXRpb24ueiksIHJhZGl1czogMy4wICogc2MgfSk7XG4gIH1cbiAgY29uc3QgaWNlTGlnaHQgPSBuZXcgVEhSRUUuUG9pbnRMaWdodCgweDdiZTZmZiwgMjYsIDYwLCAxLjUpO1xuICBpY2VMaWdodC5wb3NpdGlvbi5zZXQoaW1NZXRhLmNlbnRlclswXSwgaW1NZXRhLmNlbnRlclsxXSArIDEyLCBpbU1ldGEuY2VudGVyWzJdKTtcbiAgZ3JvdXAuYWRkKGljZUxpZ2h0KTtcblxuICAvLyA9PT0gNS4gVEhVTkRFUiBCVU9ZIEhBUkJPUiAoVjIgTkVXIElTTEFORCkgPT09XG4gIGNvbnN0IHRiTWV0YSA9IElTTEFORFMudGh1bmRlcmJ1b3k7XG4gIGNvbnN0IHRiSXNsYW5kID0gY3JlYXRlU2N1bHB0ZWRJc2xhbmRNZXNoKHRiTWV0YS5yYWRpdXMsIDIwLCB0aHVuZGVyU3RvbmVNYXQsIGNsaWZmTWF0LCAyKTtcbiAgdGJJc2xhbmQucG9zaXRpb24uc2V0KC4uLnRiTWV0YS5jZW50ZXIpO1xuICBncm91cC5hZGQodGJJc2xhbmQpO1xuICBpc2xhbmRGbG9vcnMucHVzaCh7XG4gICAgY2VudGVyWDogdGJNZXRhLmNlbnRlclswXSxcbiAgICBjZW50ZXJaOiB0Yk1ldGEuY2VudGVyWzJdLFxuICAgIHJhZGl1czogMzEsXG4gICAgdG9wWTogdGJNZXRhLmNlbnRlclsxXSArIDQuMixcbiAgICBib3R0b21ZOiB0Yk1ldGEuY2VudGVyWzFdIC0gMjAsXG4gIH0pO1xuXG4gIC8vIE1vZGVsZWQgSGFyYm9yIExpZ2h0aG91c2UgY2VudGVycGllY2VcbiAgY29uc3QgbGlnaHRob3VzZSA9IG1vZGVscy5oYXJib3JMaWdodGhvdXNlLmNsb25lKHRydWUpO1xuICBsaWdodGhvdXNlLnBvc2l0aW9uLnNldCh0Yk1ldGEuY2VudGVyWzBdIC0gNiwgdGJNZXRhLmNlbnRlclsxXSArIDQuMiwgdGJNZXRhLmNlbnRlclsyXSAtIDQpO1xuICBncm91cC5hZGQobGlnaHRob3VzZSk7XG4gIGNvbGxpZGVycy5wdXNoKHtcbiAgICBjZW50ZXI6IG5ldyBUSFJFRS5WZWN0b3IzKHRiTWV0YS5jZW50ZXJbMF0gLSA2LCB0Yk1ldGEuY2VudGVyWzFdICsgMTIsIHRiTWV0YS5jZW50ZXJbMl0gLSA0KSxcbiAgICByYWRpdXM6IDMuNixcbiAgfSk7XG5cbiAgLy8gRmxvYXRpbmcgVGh1bmRlciBCdW95cyBib2JiaW5nIGFyb3VuZCB0aGUgcGVyaW1ldGVyXG4gIGNvbnN0IGJ1b3lTcG90czogW251bWJlciwgbnVtYmVyLCBudW1iZXJdW10gPSBbXG4gICAgWy0yNSwgMy44LCAxOF0sXG4gICAgWzI1LCA0LjIsIDE2XSxcbiAgICBbMjQsIDUuMiwgLTIwXSxcbiAgICBbLTIyLCA0LjgsIC0yMl0sXG4gIF07XG4gIGJ1b3lTcG90cy5mb3JFYWNoKChbZHgsIGR5LCBkel0sIGlkeCkgPT4ge1xuICAgIGNvbnN0IGJ1b3kgPSBtb2RlbHMudGh1bmRlckJ1b3kuY2xvbmUodHJ1ZSk7XG4gICAgYnVveS5wb3NpdGlvbi5zZXQodGJNZXRhLmNlbnRlclswXSArIGR4LCB0Yk1ldGEuY2VudGVyWzFdICsgZHksIHRiTWV0YS5jZW50ZXJbMl0gKyBkeik7XG4gICAgZ3JvdXAuYWRkKGJ1b3kpO1xuICAgIGJvYXRzLnB1c2goeyBvYmo6IGJ1b3ksIGJhc2VZOiBidW95LnBvc2l0aW9uLnksIHBoYXNlOiBpZHggKiAxLjYgKyAwLjcgfSk7XG4gIH0pO1xuICBjb25zdCB0YkNvdCA9IG1vZGVscy5jb3R0YWdlLmNsb25lKHRydWUpO1xuICB0YkNvdC5wb3NpdGlvbi5zZXQodGJNZXRhLmNlbnRlclswXSArIDExLCB0Yk1ldGEuY2VudGVyWzFdICsgMy44LCB0Yk1ldGEuY2VudGVyWzJdICsgOCk7XG4gIHRiQ290LnJvdGF0aW9uLnkgPSAtMC42O1xuICBncm91cC5hZGQodGJDb3QpO1xuXG4gIC8vID09PSA2LiBTVU5TRVQgQkVMTCBHQVJERU5TIChWMiBORVcgSVNMQU5EKSA9PT1cbiAgY29uc3Qgc2JNZXRhID0gSVNMQU5EUy5zdW5zZXRiZWxsO1xuICBjb25zdCBzYklzbGFuZCA9IGNyZWF0ZVNjdWxwdGVkSXNsYW5kTWVzaChzYk1ldGEucmFkaXVzLCAyMiwgZ2FyZGVuR29sZE1hdCwgY2xpZmZNYXQsIDMpO1xuICBzYklzbGFuZC5wb3NpdGlvbi5zZXQoLi4uc2JNZXRhLmNlbnRlcik7XG4gIGdyb3VwLmFkZChzYklzbGFuZCk7XG4gIGlzbGFuZEZsb29ycy5wdXNoKHtcbiAgICBjZW50ZXJYOiBzYk1ldGEuY2VudGVyWzBdLFxuICAgIGNlbnRlclo6IHNiTWV0YS5jZW50ZXJbMl0sXG4gICAgcmFkaXVzOiAzMixcbiAgICB0b3BZOiBzYk1ldGEuY2VudGVyWzFdICsgNC42LFxuICAgIGJvdHRvbVk6IHNiTWV0YS5jZW50ZXJbMV0gLSAyMixcbiAgfSk7XG5cbiAgLy8gT3JuYXRlIEJlbGwgVG93ZXIgbGFuZG1hcmsgKyBnbG93aW5nIGdhcmRlbiBsYW50ZXJucyArIGJsb3Nzb20gdHJlZXNcbiAgY29uc3QgYmVsbFRvd2VyID0gbW9kZWxzLmJlbGxUb3dlci5jbG9uZSh0cnVlKTtcbiAgYmVsbFRvd2VyLnBvc2l0aW9uLnNldChzYk1ldGEuY2VudGVyWzBdIC0gMiwgc2JNZXRhLmNlbnRlclsxXSArIDUuOCwgc2JNZXRhLmNlbnRlclsyXSAtIDIpO1xuICBncm91cC5hZGQoYmVsbFRvd2VyKTtcbiAgY29sbGlkZXJzLnB1c2goe1xuICAgIGNlbnRlcjogbmV3IFRIUkVFLlZlY3RvcjMoc2JNZXRhLmNlbnRlclswXSAtIDIsIHNiTWV0YS5jZW50ZXJbMV0gKyAxMywgc2JNZXRhLmNlbnRlclsyXSAtIDIpLFxuICAgIHJhZGl1czogNC4wLFxuICB9KTtcblxuICBmb3IgKGxldCBpID0gMDsgaSA8IDY7IGkrKykge1xuICAgIGNvbnN0IGFuZyA9IChpIC8gNikgKiBNYXRoLlBJICogMiArIDAuMztcbiAgICBjb25zdCBsYW50ZXJuID0gbW9kZWxzLmdhcmRlbkxhbnRlcm4uY2xvbmUodHJ1ZSk7XG4gICAgbGFudGVybi5wb3NpdGlvbi5zZXQoc2JNZXRhLmNlbnRlclswXSArIE1hdGguY29zKGFuZykgKiAxOSwgc2JNZXRhLmNlbnRlclsxXSArIDMuNCwgc2JNZXRhLmNlbnRlclsyXSArIE1hdGguc2luKGFuZykgKiAxOSk7XG4gICAgZ3JvdXAuYWRkKGxhbnRlcm4pO1xuICB9XG4gIGZvciAoY29uc3QgW2R4LCBkeSwgZHpdIG9mIFtcbiAgICBbMTUsIDMuNCwgLTEwXSxcbiAgICBbLTE3LCAzLjYsIDEwXSxcbiAgICBbMTEsIDMuNiwgMTVdLFxuICAgIFstMTUsIDQuMCwgLTE0XSxcbiAgXSkge1xuICAgIGNvbnN0IHRyZWUgPSBjcmVhdGVCbG9zc29tVHJlZSgpO1xuICAgIHRyZWUucG9zaXRpb24uc2V0KHNiTWV0YS5jZW50ZXJbMF0gKyBkeCwgc2JNZXRhLmNlbnRlclsxXSArIGR5LCBzYk1ldGEuY2VudGVyWzJdICsgZHopO1xuICAgIGdyb3VwLmFkZCh0cmVlKTtcbiAgfVxuICBjb25zdCBiZWxsTGlnaHQgPSBuZXcgVEhSRUUuUG9pbnRMaWdodCgweGZmY2Y3MCwgMzIsIDY1LCAxLjUpO1xuICBiZWxsTGlnaHQucG9zaXRpb24uc2V0KHNiTWV0YS5jZW50ZXJbMF0sIHNiTWV0YS5jZW50ZXJbMV0gKyAxNSwgc2JNZXRhLmNlbnRlclsyXSk7XG4gIGdyb3VwLmFkZChiZWxsTGlnaHQpO1xuXG4gIC8vID09PSBET0NLIFBBRFMgKFBpY2t1cCAmIERlbGl2ZXJ5IGZvciBhbGwgNiBpc2xhbmRzKSA9PT1cbiAgKE9iamVjdC5rZXlzKElTTEFORFMpIGFzIElzbGFuZElkW10pLmZvckVhY2goKGlkKSA9PiB7XG4gICAgY29uc3QgbSA9IElTTEFORFNbaWRdO1xuICAgIGNvbnN0IHBEb2NrID0gY3JlYXRlRG9ja1BhZCgweGY0Yjc0MCk7XG4gICAgcERvY2sucG9zaXRpb24uc2V0KG0ucGlja3VwUG9zWzBdLCBtLnBpY2t1cFBvc1sxXSAtIDIuMCwgbS5waWNrdXBQb3NbMl0pO1xuICAgIGdyb3VwLmFkZChwRG9jayk7XG4gICAgY29uc3QgcHIgPSBwRG9jay5nZXRPYmplY3RCeU5hbWUoJ0xhbmRpbmdSaW5nJykgYXMgVEhSRUUuTWVzaDtcbiAgICBpZiAocHIpIGRvY2tSaW5ncy5zZXQoYCR7aWR9X3BpY2t1cGAsIHByKTtcblxuICAgIGNvbnN0IGREb2NrID0gY3JlYXRlRG9ja1BhZCgweDJjZDRjOCk7XG4gICAgZERvY2sucG9zaXRpb24uc2V0KG0uZG9ja1Bvc1swXSwgbS5kb2NrUG9zWzFdIC0gMi4wLCBtLmRvY2tQb3NbMl0pO1xuICAgIGdyb3VwLmFkZChkRG9jayk7XG4gICAgY29uc3QgZHIgPSBkRG9jay5nZXRPYmplY3RCeU5hbWUoJ0xhbmRpbmdSaW5nJykgYXMgVEhSRUUuTWVzaDtcbiAgICBpZiAoZHIpIGRvY2tSaW5ncy5zZXQoYCR7aWR9X2RlbGl2ZXJ5YCwgZHIpO1xuICB9KTtcblxuICAvLyBBY3RpdmUgdGFyZ2V0IG1hcmtlcnNcbiAgY29uc3QgcGlja3VwTWFya2VyID0gY3JlYXRlQmVhY29uTWFya2VyKDB4ZmZjOTQ3LCBtb2RlbHMucGFyY2VsQ3JhdGUpO1xuICBjb25zdCBkZWxpdmVyeU1hcmtlciA9IGNyZWF0ZUJlYWNvbk1hcmtlcigweDM2ZTZkNCk7XG4gIHBpY2t1cE1hcmtlci52aXNpYmxlID0gZmFsc2U7XG4gIGRlbGl2ZXJ5TWFya2VyLnZpc2libGUgPSBmYWxzZTtcbiAgZ3JvdXAuYWRkKHBpY2t1cE1hcmtlcik7XG4gIGdyb3VwLmFkZChkZWxpdmVyeU1hcmtlcik7XG5cbiAgLy8gPT09IFdJTkQgU1RSRUFNTElORSBDT1JSSURPUlMgKFYxICsgVjIgcm91dGVzKSA9PT1cbiAgY29uc3Qgd2luZFpvbmVzOiBXaW5kWm9uZVtdID0gW107XG4gIGNvbnN0IHN0cmVhbWxpbmVzOiB7IG1lc2g6IFRIUkVFLk1lc2g7IG1hdDogVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWw7IHBoYXNlOiBudW1iZXIgfVtdID0gW107XG5cbiAgY29uc3QgY29ycmlkb3JEZWZzOiB7IHN0YXJ0OiBbbnVtYmVyLCBudW1iZXIsIG51bWJlcl07IGVuZDogW251bWJlciwgbnVtYmVyLCBudW1iZXJdOyBzdHJlbmd0aDogbnVtYmVyOyBpc1Nob3J0Y3V0OiBib29sZWFuIH1bXSA9IFtcbiAgICAvLyBWMSBjb3JyaWRvcnNcbiAgICB7IHN0YXJ0OiBbLTE4LCAxMiwgLTE2XSwgZW5kOiBbLTc0LCAyNCwgLTYyXSwgc3RyZW5ndGg6IDEzLjUsIGlzU2hvcnRjdXQ6IGZhbHNlIH0sXG4gICAgeyBzdGFydDogWy02MiwgMjAsIC04Ml0sIGVuZDogWzY2LCA2LCAtODRdLCBzdHJlbmd0aDogMTYuNSwgaXNTaG9ydGN1dDogdHJ1ZSB9LFxuICAgIHsgc3RhcnQ6IFsyMCwgOSwgLTE4XSwgZW5kOiBbNzAsIDMsIC02NF0sIHN0cmVuZ3RoOiAxNC41LCBpc1Nob3J0Y3V0OiB0cnVlIH0sXG4gICAgeyBzdGFydDogWzY4LCA0LCAtNTJdLCBlbmQ6IFsxNiwgMTMsIDRdLCBzdHJlbmd0aDogMTMuMCwgaXNTaG9ydGN1dDogZmFsc2UgfSxcbiAgICAvLyBWMiBJY2UtTWlzdCBHb3JnZSA8LT4gR3JlZW5ob3VzZSBjb3JyaWRvclxuICAgIHsgc3RhcnQ6IFstMTQ0LCAzMCwgLTI0XSwgZW5kOiBbLTEwNiwgMjUsIC02Ml0sIHN0cmVuZ3RoOiAxNS4wLCBpc1Nob3J0Y3V0OiB0cnVlIH0sXG4gICAgLy8gVjIgVGh1bmRlciBCdW95IEhhcmJvciA8LT4gQmx1ZSBMYW50ZXJuIEhhcmJvciBjb3JyaWRvclxuICAgIHsgc3RhcnQ6IFsxNDgsIDgsIC0yOF0sIGVuZDogWzExMCwgMywgLTY4XSwgc3RyZW5ndGg6IDE1LjUsIGlzU2hvcnRjdXQ6IHRydWUgfSxcbiAgICAvLyBWMiBTdW5zZXQgQmVsbCBHYXJkZW5zIC0+IEdyZWVuaG91c2UgaGlnaCBnbGlkZSBzaG9ydGN1dFxuICAgIHsgc3RhcnQ6IFstMjIsIDM2LCAtMTUyXSwgZW5kOiBbLTcyLCAyNiwgLTk4XSwgc3RyZW5ndGg6IDE2LjAsIGlzU2hvcnRjdXQ6IHRydWUgfSxcbiAgXTtcblxuICBjb3JyaWRvckRlZnMuZm9yRWFjaCgoZGVmLCBpZHgpID0+IHtcbiAgICBjb25zdCBzdGFydCA9IG5ldyBUSFJFRS5WZWN0b3IzKC4uLmRlZi5zdGFydCk7XG4gICAgY29uc3QgZW5kID0gbmV3IFRIUkVFLlZlY3RvcjMoLi4uZGVmLmVuZCk7XG4gICAgY29uc3QgZGlyID0gZW5kLmNsb25lKCkuc3ViKHN0YXJ0KS5ub3JtYWxpemUoKTtcbiAgICB3aW5kWm9uZXMucHVzaCh7IHN0YXJ0LCBlbmQsIGRpciwgcmFkaXVzOiAxMy41LCBzdHJlbmd0aDogZGVmLnN0cmVuZ3RoLCBpc1Nob3J0Y3V0OiBkZWYuaXNTaG9ydGN1dCB9KTtcblxuICAgIGZvciAobGV0IHIgPSAwOyByIDwgMzsgcisrKSB7XG4gICAgICBjb25zdCBtaWQgPSBzdGFydC5jbG9uZSgpLmxlcnAoZW5kLCAwLjUpO1xuICAgICAgbWlkLnkgKz0gKHIgLSAxKSAqIDIuNiArIChkZWYuaXNTaG9ydGN1dCA/IDMuMCA6IDEuNCk7XG4gICAgICBtaWQueCArPSAociAtIDEpICogMi44O1xuICAgICAgY29uc3QgY3VydmUgPSBuZXcgVEhSRUUuQ2F0bXVsbFJvbUN1cnZlMyhbXG4gICAgICAgIHN0YXJ0LmNsb25lKCkuYWRkKG5ldyBUSFJFRS5WZWN0b3IzKDAsIChyIC0gMSkgKiAxLjUsIDApKSxcbiAgICAgICAgbWlkLFxuICAgICAgICBlbmQuY2xvbmUoKS5hZGQobmV3IFRIUkVFLlZlY3RvcjMoMCwgKHIgLSAxKSAqIDEuNSwgMCkpLFxuICAgICAgXSk7XG4gICAgICBjb25zdCB0dWJlR2VvID0gbmV3IFRIUkVFLlR1YmVHZW9tZXRyeShjdXJ2ZSwgMjIsIGRlZi5pc1Nob3J0Y3V0ID8gMC4yOCA6IDAuMiwgNiwgZmFsc2UpO1xuICAgICAgY29uc3QgbWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICAgICAgY29sb3I6IGRlZi5pc1Nob3J0Y3V0ID8gMHhmZmUyN2EgOiAweGFlZjZmMCxcbiAgICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICAgIG9wYWNpdHk6IDAuNDIsXG4gICAgICB9KTtcbiAgICAgIGNvbnN0IG1lc2ggPSBuZXcgVEhSRUUuTWVzaCh0dWJlR2VvLCBtYXQpO1xuICAgICAgZ3JvdXAuYWRkKG1lc2gpO1xuICAgICAgc3RyZWFtbGluZXMucHVzaCh7IG1lc2gsIG1hdCwgcGhhc2U6IGlkeCAqIDEuNyArIHIgKiAwLjkgfSk7XG4gICAgfVxuICB9KTtcblxuICAvLyA9PT0gVjEgUkFJTiBDTE9VRFMgPT09XG4gIGNvbnN0IHJhaW5DbG91ZHM6IFJhaW5DbG91ZFtdID0gW107XG4gIGNvbnN0IHJhaW5Qb3NpdGlvbnM6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyXVtdID0gW1xuICAgIFs0NiwgNiwgLTQyXSxcbiAgICBbLTQsIDE2LCAtODRdLFxuICAgIFstNDYsIDIwLCAtNDBdLFxuICBdO1xuICByYWluUG9zaXRpb25zLmZvckVhY2goKHJwLCBpZHgpID0+IHtcbiAgICBjb25zdCByYyA9IGNyZWF0ZVJhaW5DbG91ZEdyb3VwKCk7XG4gICAgcmMucG9zaXRpb24uc2V0KC4uLnJwKTtcbiAgICBncm91cC5hZGQocmMpO1xuICAgIHJhaW5DbG91ZHMucHVzaCh7IGNlbnRlcjogbmV3IFRIUkVFLlZlY3RvcjMoLi4ucnApLCByYWRpdXM6IDEzLjUsIG1lc2g6IHJjLCBwaGFzZTogaWR4ICogMS45IH0pO1xuICB9KTtcblxuICAvLyA9PT0gVjIgTU9WSU5HIEZST1NUIEdVU1RTIChJY2UtTWlzdCBHb3JnZSkgPT09XG4gIGNvbnN0IGZyb3N0R3VzdHM6IEZyb3N0R3VzdFpvbmVbXSA9IFtdO1xuICBjb25zdCBmcm9zdERlZnM6IHsgY2VudGVyOiBbbnVtYmVyLCBudW1iZXIsIG51bWJlcl07IGF4aXM6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyXTsgYW1wOiBudW1iZXI7IHB1c2g6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyXTsgc3BlZWQ6IG51bWJlciB9W10gPSBbXG4gICAgeyBjZW50ZXI6IFstMTM2LCAzMSwgLTM4XSwgYXhpczogWzAuNiwgMCwgMC44XSwgYW1wOiAxNiwgcHVzaDogWzAuOCwgMC4xLCAtMC42XSwgc3BlZWQ6IDAuNzUgfSxcbiAgICB7IGNlbnRlcjogWy0xNjgsIDM0LCAtMTBdLCBheGlzOiBbMC44LCAwLCAtMC42XSwgYW1wOiAxNCwgcHVzaDogWy0wLjYsIDAuMTUsIC0wLjhdLCBzcGVlZDogMC45IH0sXG4gICAgeyBjZW50ZXI6IFstMTIwLCAyOCwgLTU0XSwgYXhpczogWzAuNSwgMCwgLTAuODVdLCBhbXA6IDE1LCBwdXNoOiBbMC43LCAwLjEsIDAuN10sIHNwZWVkOiAwLjY1IH0sXG4gIF07XG4gIGZyb3N0RGVmcy5mb3JFYWNoKChmZCwgaWR4KSA9PiB7XG4gICAgY29uc3QgZmdNZXNoID0gY3JlYXRlRnJvc3RHdXN0R3JvdXAoKTtcbiAgICBmZ01lc2gucG9zaXRpb24uc2V0KC4uLmZkLmNlbnRlcik7XG4gICAgZ3JvdXAuYWRkKGZnTWVzaCk7XG4gICAgZnJvc3RHdXN0cy5wdXNoKHtcbiAgICAgIGJhc2VDZW50ZXI6IG5ldyBUSFJFRS5WZWN0b3IzKC4uLmZkLmNlbnRlciksXG4gICAgICBjZW50ZXI6IG5ldyBUSFJFRS5WZWN0b3IzKC4uLmZkLmNlbnRlciksXG4gICAgICBzd2VlcEF4aXM6IG5ldyBUSFJFRS5WZWN0b3IzKC4uLmZkLmF4aXMpLm5vcm1hbGl6ZSgpLFxuICAgICAgc3dlZXBBbXA6IGZkLmFtcCxcbiAgICAgIHN3ZWVwU3BlZWQ6IGZkLnNwZWVkLFxuICAgICAgcGhhc2U6IGlkeCAqIDIuMSxcbiAgICAgIHB1c2hEaXI6IG5ldyBUSFJFRS5WZWN0b3IzKC4uLmZkLnB1c2gpLm5vcm1hbGl6ZSgpLFxuICAgICAgcmFkaXVzOiAxMS41LFxuICAgICAgc3RyZW5ndGg6IDE0LjUsXG4gICAgICBtZXNoOiBmZ01lc2gsXG4gICAgfSk7XG4gIH0pO1xuXG4gIC8vID09PSBWMiBTV0VFUElORyBIQVJNTEVTUyBTVE9STSBDTE9VRFMgKFRodW5kZXIgQnVveSBIYXJib3IpID09PVxuICBjb25zdCBzdG9ybUNsb3VkczogU3Rvcm1DbG91ZFtdID0gW107XG4gIGNvbnN0IHN0b3JtRGVmczogeyBjZW50ZXI6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyXTsgYXhpczogW251bWJlciwgbnVtYmVyLCBudW1iZXJdOyBhbXA6IG51bWJlcjsgc3BlZWQ6IG51bWJlciB9W10gPSBbXG4gICAgeyBjZW50ZXI6IFsxMzQsIDExLCAtMzZdLCBheGlzOiBbMC43LCAwLCAwLjddLCBhbXA6IDE4LCBzcGVlZDogMC41NSB9LFxuICAgIHsgY2VudGVyOiBbMTc2LCAxNCwgMTRdLCBheGlzOiBbMC45LCAwLCAtMC40XSwgYW1wOiAxNiwgc3BlZWQ6IDAuNjUgfSxcbiAgICB7IGNlbnRlcjogWzEzNiwgOCwgLTcyXSwgYXhpczogWzAuNCwgMCwgMC45XSwgYW1wOiAxNywgc3BlZWQ6IDAuNSB9LFxuICBdO1xuICBzdG9ybURlZnMuZm9yRWFjaCgoc2QsIGlkeCkgPT4ge1xuICAgIGNvbnN0IHsgZ3JvdXA6IHNjTWVzaCwgZmxhc2hNZXNoIH0gPSBjcmVhdGVTdG9ybUNsb3VkR3JvdXAoKTtcbiAgICBzY01lc2gucG9zaXRpb24uc2V0KC4uLnNkLmNlbnRlcik7XG4gICAgZ3JvdXAuYWRkKHNjTWVzaCk7XG4gICAgc3Rvcm1DbG91ZHMucHVzaCh7XG4gICAgICBiYXNlQ2VudGVyOiBuZXcgVEhSRUUuVmVjdG9yMyguLi5zZC5jZW50ZXIpLFxuICAgICAgY2VudGVyOiBuZXcgVEhSRUUuVmVjdG9yMyguLi5zZC5jZW50ZXIpLFxuICAgICAgc3dlZXBBeGlzOiBuZXcgVEhSRUUuVmVjdG9yMyguLi5zZC5heGlzKS5ub3JtYWxpemUoKSxcbiAgICAgIHN3ZWVwQW1wOiBzZC5hbXAsXG4gICAgICBzd2VlcFNwZWVkOiBzZC5zcGVlZCxcbiAgICAgIHBoYXNlOiBpZHggKiAyLjMsXG4gICAgICByYWRpdXM6IDEzLjUsXG4gICAgICBtZXNoOiBzY01lc2gsXG4gICAgICBmbGFzaE1lc2gsXG4gICAgfSk7XG4gIH0pO1xuXG4gIC8vID09PSBWMiBUSU1FRCBVUERSQUZUIFJJTkdTIChTdW5zZXQgQmVsbCBHYXJkZW5zIGFzY2VudCAmIGdsaWRlKSA9PT1cbiAgY29uc3QgdXBkcmFmdFJpbmdzOiBVcGRyYWZ0UmluZ1tdID0gW107XG4gIGNvbnN0IHJpbmdEZWZzOiB7IGNlbnRlcjogW251bWJlciwgbnVtYmVyLCBudW1iZXJdOyBkaXI6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyXTsgcGVyaW9kOiBudW1iZXI7IHBoYXNlOiBudW1iZXIgfVtdID0gW1xuICAgIHsgY2VudGVyOiBbNCwgMTYsIC02OF0sIGRpcjogWzAsIDAuNjUsIC0wLjc2XSwgcGVyaW9kOiA1LjUsIHBoYXNlOiAwLjAgfSxcbiAgICB7IGNlbnRlcjogWzgsIDI2LCAtMTEwXSwgZGlyOiBbMCwgMC42LCAtMC44XSwgcGVyaW9kOiA1LjUsIHBoYXNlOiAxLjQgfSxcbiAgICB7IGNlbnRlcjogWy0xOCwgMzYsIC0xMzhdLCBkaXI6IFstMC41NSwgMC41LCAtMC42Nl0sIHBlcmlvZDogNS41LCBwaGFzZTogMi42IH0sXG4gICAgeyBjZW50ZXI6IFstNDQsIDM0LCAtMTIyXSwgZGlyOiBbLTAuNywgMC4zNSwgMC42Ml0sIHBlcmlvZDogNS41LCBwaGFzZTogMC44IH0sXG4gIF07XG4gIHJpbmdEZWZzLmZvckVhY2goKHJkKSA9PiB7XG4gICAgY29uc3QgeyBncm91cDogck1lc2gsIHJpbmdNYXQgfSA9IGNyZWF0ZVVwZHJhZnRSaW5nR3JvdXAoKTtcbiAgICByTWVzaC5wb3NpdGlvbi5zZXQoLi4ucmQuY2VudGVyKTtcbiAgICBncm91cC5hZGQock1lc2gpO1xuICAgIHVwZHJhZnRSaW5ncy5wdXNoKHtcbiAgICAgIGNlbnRlcjogbmV3IFRIUkVFLlZlY3RvcjMoLi4ucmQuY2VudGVyKSxcbiAgICAgIGRpcjogbmV3IFRIUkVFLlZlY3RvcjMoLi4ucmQuZGlyKS5ub3JtYWxpemUoKSxcbiAgICAgIHJhZGl1czogOC41LFxuICAgICAgcGVyaW9kOiByZC5wZXJpb2QsXG4gICAgICBwaGFzZTogcmQucGhhc2UsXG4gICAgICBhY3RpdmU6IHRydWUsXG4gICAgICBtZXNoOiByTWVzaCxcbiAgICAgIHJpbmdNYXQsXG4gICAgfSk7XG4gIH0pO1xuXG4gIC8vID09PSBWMiBDT0xMRUNUSUJMRSBVVElMSVRZIFBJQ0tVUFMgKFdpbmQgVG9rZW4sIFJlcGFpciBQYXRjaCwgRnJvc3QgQ2hhcm0pID09PVxuICBjb25zdCBwaWNrdXBzOiBXb3JsZFBpY2t1cFtdID0gW107XG4gIGNvbnN0IHBpY2t1cFNwZWNzOiB7IGlkOiBzdHJpbmc7IGtpbmQ6IFBpY2t1cEtpbmQ7IHBvczogW251bWJlciwgbnVtYmVyLCBudW1iZXJdIH1bXSA9IFtcbiAgICAvLyBDbGFzc2ljICYgbmVhci1zcGF3biBhY2Nlc3NpYmxlIHBpY2t1cHNcbiAgICB7IGlkOiAncGtfd2luZF8xJywga2luZDogJ3dpbmRfdG9rZW4nLCBwb3M6IFstMjYsIDE1LCAtMjRdIH0sXG4gICAgeyBpZDogJ3BrX3JlcGFpcl8xJywga2luZDogJ3JlcGFpcl9wYXRjaCcsIHBvczogWzI4LCAxMiwgLTI2XSB9LFxuICAgIHsgaWQ6ICdwa19mcm9zdF8xJywga2luZDogJ2Zyb3N0X2NoYXJtJywgcG9zOiBbLTU2LCAyMiwgLTUyXSB9LFxuICAgIC8vIEljZS1NaXN0IEdvcmdlIHBpY2t1cHNcbiAgICB7IGlkOiAncGtfZnJvc3RfaWNlJywga2luZDogJ2Zyb3N0X2NoYXJtJywgcG9zOiBbLTE0MiwgMzMsIC0xMl0gfSxcbiAgICB7IGlkOiAncGtfd2luZF9pY2UnLCBraW5kOiAnd2luZF90b2tlbicsIHBvczogWy0xMTgsIDI4LCAtNDJdIH0sXG4gICAgeyBpZDogJ3BrX3JlcGFpcl9pY2UnLCBraW5kOiAncmVwYWlyX3BhdGNoJywgcG9zOiBbLTE3NiwgMzUsIDZdIH0sXG4gICAgLy8gVGh1bmRlciBCdW95IEhhcmJvciBwaWNrdXBzXG4gICAgeyBpZDogJ3BrX3dpbmRfYnVveScsIGtpbmQ6ICd3aW5kX3Rva2VuJywgcG9zOiBbMTQwLCAxMiwgLTE0XSB9LFxuICAgIHsgaWQ6ICdwa19yZXBhaXJfYnVveScsIGtpbmQ6ICdyZXBhaXJfcGF0Y2gnLCBwb3M6IFsxMjIsIDcsIC00OF0gfSxcbiAgICAvLyBTdW5zZXQgQmVsbCBHYXJkZW5zIHBpY2t1cHNcbiAgICB7IGlkOiAncGtfd2luZF9iZWxsJywga2luZDogJ3dpbmRfdG9rZW4nLCBwb3M6IFsxNCwgMzgsIC0xMzRdIH0sXG4gICAgeyBpZDogJ3BrX3JlcGFpcl9iZWxsJywga2luZDogJ3JlcGFpcl9wYXRjaCcsIHBvczogWy0yNiwgMzgsIC0xNTZdIH0sXG4gIF07XG4gIHBpY2t1cFNwZWNzLmZvckVhY2goKHBzLCBpZHgpID0+IHtcbiAgICBjb25zdCBtZXNoID0gY3JlYXRlUGlja3VwTWVzaChwcy5raW5kKTtcbiAgICBtZXNoLnBvc2l0aW9uLnNldCguLi5wcy5wb3MpO1xuICAgIGdyb3VwLmFkZChtZXNoKTtcbiAgICBwaWNrdXBzLnB1c2goe1xuICAgICAgaWQ6IHBzLmlkLFxuICAgICAga2luZDogcHMua2luZCxcbiAgICAgIHBvczogbmV3IFRIUkVFLlZlY3RvcjMoLi4ucHMucG9zKSxcbiAgICAgIGJhc2VZOiBwcy5wb3NbMV0sXG4gICAgICBwaGFzZTogaWR4ICogMS4zLFxuICAgICAgY29sbGVjdGVkOiBmYWxzZSxcbiAgICAgIG1lc2gsXG4gICAgfSk7XG4gIH0pO1xuXG4gIC8vID09PSBWMiBSRUFEQUJMRSBNT1ZJTkcgU0tZIEhBWkFSRFMgKEd1c3QgS2l0ZXMgJiBSb2d1ZSBQb3N0YWwgRHJvbmVzKSA9PT1cbiAgY29uc3QgaGF6YXJkczogU2t5SGF6YXJkW10gPSBbXTtcbiAgY29uc3QgaGF6YXJkU3BlY3M6IHtcbiAgICBpZDogc3RyaW5nO1xuICAgIGtpbmQ6ICdndXN0X2tpdGUnIHwgJ3Bvc3RhbF9kcm9uZSc7XG4gICAgY2VudGVyOiBbbnVtYmVyLCBudW1iZXIsIG51bWJlcl07XG4gICAgcng6IG51bWJlcjtcbiAgICByejogbnVtYmVyO1xuICAgIHJ5OiBudW1iZXI7XG4gICAgc3BlZWQ6IG51bWJlcjtcbiAgfVtdID0gW1xuICAgIC8vIEd1c3QgS2l0ZXNcbiAgICB7IGlkOiAnaHpfa2l0ZV8xJywga2luZDogJ2d1c3Rfa2l0ZScsIGNlbnRlcjogWy00NiwgMTksIC0zMl0sIHJ4OiAxNCwgcno6IDEwLCByeTogMi41LCBzcGVlZDogMC43MiB9LFxuICAgIHsgaWQ6ICdoel9raXRlXzInLCBraW5kOiAnZ3VzdF9raXRlJywgY2VudGVyOiBbLTEzMiwgMzIsIC0yNl0sIHJ4OiAxNSwgcno6IDEyLCByeTogMy4wLCBzcGVlZDogMC42OCB9LFxuICAgIHsgaWQ6ICdoel9raXRlXzMnLCBraW5kOiAnZ3VzdF9raXRlJywgY2VudGVyOiBbOCwgMzAsIC0xMjRdLCByeDogMTYsIHJ6OiAxMSwgcnk6IDIuOCwgc3BlZWQ6IDAuNyB9LFxuICAgIC8vIFJvZ3VlIFBvc3RhbCBEcm9uZXNcbiAgICB7IGlkOiAnaHpfZHJvbmVfMScsIGtpbmQ6ICdwb3N0YWxfZHJvbmUnLCBjZW50ZXI6IFs1MiwgOCwgLTUwXSwgcng6IDE2LCByejogMTIsIHJ5OiAyLjAsIHNwZWVkOiAwLjg1IH0sXG4gICAgeyBpZDogJ2h6X2Ryb25lXzInLCBraW5kOiAncG9zdGFsX2Ryb25lJywgY2VudGVyOiBbMTM4LCAxMiwgLTMyXSwgcng6IDE4LCByejogMTQsIHJ5OiAyLjQsIHNwZWVkOiAwLjkgfSxcbiAgICB7IGlkOiAnaHpfZHJvbmVfMycsIGtpbmQ6ICdwb3N0YWxfZHJvbmUnLCBjZW50ZXI6IFstMzYsIDMyLCAtMTMwXSwgcng6IDE1LCByejogMTUsIHJ5OiAyLjIsIHNwZWVkOiAwLjgyIH0sXG4gIF07XG4gIGhhemFyZFNwZWNzLmZvckVhY2goKGhzLCBpZHgpID0+IHtcbiAgICBjb25zdCBtZXNoID0gKGhzLmtpbmQgPT09ICdndXN0X2tpdGUnID8gbW9kZWxzLmd1c3RLaXRlIDogbW9kZWxzLnBvc3RhbERyb25lKS5jbG9uZSh0cnVlKTtcbiAgICBtZXNoLnBvc2l0aW9uLnNldCguLi5ocy5jZW50ZXIpO1xuICAgIGdyb3VwLmFkZChtZXNoKTtcbiAgICBjb25zdCByb3RvcnM6IFRIUkVFLk9iamVjdDNEW10gPSBbXTtcbiAgICBpZiAoaHMua2luZCA9PT0gJ3Bvc3RhbF9kcm9uZScpIHtcbiAgICAgIGNvbnN0IHJsID0gbWVzaC5nZXRPYmplY3RCeU5hbWUoJ1JvdG9yTCcpO1xuICAgICAgY29uc3QgcnIgPSBtZXNoLmdldE9iamVjdEJ5TmFtZSgnUm90b3JSJyk7XG4gICAgICBpZiAocmwpIHJvdG9ycy5wdXNoKHJsKTtcbiAgICAgIGlmIChycikgcm90b3JzLnB1c2gocnIpO1xuICAgIH1cbiAgICBoYXphcmRzLnB1c2goe1xuICAgICAgaWQ6IGhzLmlkLFxuICAgICAga2luZDogaHMua2luZCxcbiAgICAgIGJhc2VDZW50ZXI6IG5ldyBUSFJFRS5WZWN0b3IzKC4uLmhzLmNlbnRlciksXG4gICAgICBwb3M6IG5ldyBUSFJFRS5WZWN0b3IzKC4uLmhzLmNlbnRlciksXG4gICAgICBvcmJpdFJ4OiBocy5yeCxcbiAgICAgIG9yYml0Uno6IGhzLnJ6LFxuICAgICAgb3JiaXRSeTogaHMucnksXG4gICAgICBzcGVlZDogaHMuc3BlZWQsXG4gICAgICBwaGFzZTogaWR4ICogMS44LFxuICAgICAgcmFkaXVzOiBocy5raW5kID09PSAnZ3VzdF9raXRlJyA/IDMuOCA6IDMuNCxcbiAgICAgIG1lc2gsXG4gICAgICByb3RvcnMsXG4gICAgfSk7XG4gIH0pO1xuXG4gIC8vID09PSBWMiBGUklFTkRMWSBDTE9VRCBHVUxMUyA9PT1cbiAgY29uc3QgZ3VsbHM6IENsb3VkR3VsbFtdID0gW107XG4gIGNvbnN0IGd1bGxDZW50ZXJzOiBbbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyXVtdID0gW1xuICAgIFswLCAxOCwgMiwgMjRdLFxuICAgIFstOTIsIDMyLCAtNzgsIDIyXSxcbiAgICBbOTIsIDEwLCAtODQsIDI0XSxcbiAgICBbLTE2OCwgNDAsIC0xMiwgMjJdLFxuICAgIFsxNjgsIDIwLCAtMTQsIDI1XSxcbiAgICBbMCwgNDgsIC0xNjgsIDI0XSxcbiAgXTtcbiAgZ3VsbENlbnRlcnMuZm9yRWFjaCgoW2N4LCBjeSwgY3osIHJhZF0sIGlkeCkgPT4ge1xuICAgIGZvciAobGV0IGsgPSAwOyBrIDwgMjsgaysrKSB7XG4gICAgICBjb25zdCBnTWVzaCA9IG1vZGVscy5jbG91ZEd1bGwuY2xvbmUodHJ1ZSk7XG4gICAgICBncm91cC5hZGQoZ01lc2gpO1xuICAgICAgZ3VsbHMucHVzaCh7XG4gICAgICAgIGJhc2VDZW50ZXI6IG5ldyBUSFJFRS5WZWN0b3IzKGN4LCBjeSArIGsgKiAyLjgsIGN6KSxcbiAgICAgICAgb3JiaXRSYWRpdXM6IHJhZCArIGsgKiA1LFxuICAgICAgICBoZWlnaHRBbXA6IDEuNixcbiAgICAgICAgc3BlZWQ6IDAuNDIgKyAoaWR4ICUgMykgKiAwLjA4LFxuICAgICAgICBwaGFzZTogaWR4ICogMS40ICsgayAqIE1hdGguUEksXG4gICAgICAgIG1lc2g6IGdNZXNoLFxuICAgICAgICB3aW5nTDogZ01lc2guZ2V0T2JqZWN0QnlOYW1lKCdXaW5nTCcpID8/IG51bGwsXG4gICAgICAgIHdpbmdSOiBnTWVzaC5nZXRPYmplY3RCeU5hbWUoJ1dpbmdSJykgPz8gbnVsbCxcbiAgICAgIH0pO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gPT09IE1VTFRJLUxBWUVSRUQgQ1VNVUxVUyBDTE9VRFMgKERlcHRoICYgYXRtb3NwaGVyZSBhY3Jvc3MgZXhwYW5kZWQgc2t5KSA9PT1cbiAgY29uc3QgY2xvdWRzOiB7IG9iajogVEhSRUUuR3JvdXA7IGJhc2VQb3M6IFRIUkVFLlZlY3RvcjM7IHNwZWVkOiBudW1iZXI7IHBoYXNlOiBudW1iZXIgfVtdID0gW107XG4gIGNvbnN0IGNsb3VkU3BvdHM6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyLCBudW1iZXIsIG51bWJlcl1bXSA9IFtcbiAgICBbLTU1LCAtMjQsIDMwLCAyLjIsIDB4ZmZlN2MyXSxcbiAgICBbNTgsIC0yMiwgMjQsIDIuNCwgMHhmZmRmYmFdLFxuICAgIFswLCAtMjgsIC00OCwgMi44LCAweGZhZDdiMl0sXG4gICAgWy0xMzAsIC0xNCwgLTQwLCAyLjYsIDB4ZmZlOGM2XSxcbiAgICBbMTM1LCAtMjIsIC00NSwgMi41LCAweGZmZTRiZV0sXG4gICAgWzAsIC0yNiwgLTE0NSwgMy4yLCAweGZmZDlhZV0sXG4gICAgWy01NSwgNDIsIC0xMzAsIDEuOSwgMHhmZmYzZGVdLFxuICAgIFs2OCwgMzgsIC0xMzUsIDIuMSwgMHhmZmYzZGVdLFxuICAgIFstMTI1LCAzNCwgLTEyNSwgMi4wLCAweGZmZjBkNF0sXG4gICAgWzEyNSwgMjgsIC0xMjgsIDIuMCwgMHhmZmYwZDRdLFxuICAgIC8vIFYyIG91dGVyIHNreSBkZWNrIGNsb3VkcyBmb3IgSWNlLU1pc3QsIFRodW5kZXIgQnVveSAmIFN1bnNldCBCZWxsXG4gICAgWy0yMTUsIDEwLCAtMjUsIDIuOSwgMHhlOGY2ZmZdLFxuICAgIFsyMjAsIC0xNCwgLTIwLCAyLjgsIDB4ZGNlNGVkXSxcbiAgICBbMCwgMTIsIC0yMzAsIDMuNCwgMHhmZmUyYjVdLFxuICAgIFstOTUsIDUyLCAtMTk1LCAyLjMsIDB4ZmZmM2RlXSxcbiAgICBbOTUsIDUwLCAtMTk1LCAyLjMsIDB4ZmZmM2RlXSxcbiAgXTtcbiAgY2xvdWRTcG90cy5mb3JFYWNoKChbeCwgeSwgeiwgc2MsIHRpbnRdLCBpKSA9PiB7XG4gICAgY29uc3QgYyA9IGNyZWF0ZUNsb3VkQ2x1c3RlcihzYywgdGludCk7XG4gICAgYy5wb3NpdGlvbi5zZXQoeCwgeSwgeik7XG4gICAgZ3JvdXAuYWRkKGMpO1xuICAgIGNsb3Vkcy5wdXNoKHsgb2JqOiBjLCBiYXNlUG9zOiBuZXcgVEhSRUUuVmVjdG9yMyh4LCB5LCB6KSwgc3BlZWQ6IDAuNCArIChpICUgMykgKiAwLjI1LCBwaGFzZTogaSAqIDEuMSB9KTtcbiAgfSk7XG5cbiAgcmV0dXJuIHtcbiAgICBncm91cCxcbiAgICBjb2xsaWRlcnMsXG4gICAgaXNsYW5kRmxvb3JzLFxuICAgIHdpbmRab25lcyxcbiAgICByYWluQ2xvdWRzLFxuICAgIGZyb3N0R3VzdHMsXG4gICAgc3Rvcm1DbG91ZHMsXG4gICAgdXBkcmFmdFJpbmdzLFxuICAgIHBpY2t1cHMsXG4gICAgaGF6YXJkcyxcbiAgICBndWxscyxcbiAgICB3aW5kbWlsbFNhaWxzLFxuICAgIGJvYXRzLFxuICAgIHN0cmVhbWxpbmVzLFxuICAgIGNsb3VkcyxcbiAgICBwaWNrdXBNYXJrZXIsXG4gICAgZGVsaXZlcnlNYXJrZXIsXG4gICAgZG9ja1JpbmdzLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVzZXRXb3JsZFBpY2t1cHMod29ybGQ6IFdvcmxkUmVmcyk6IHZvaWQge1xuICBmb3IgKGNvbnN0IHBrIG9mIHdvcmxkLnBpY2t1cHMpIHtcbiAgICBway5jb2xsZWN0ZWQgPSBmYWxzZTtcbiAgICBway5tZXNoLnZpc2libGUgPSB0cnVlO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB1cGRhdGVXb3JsZFZpc3VhbHMod29ybGQ6IFdvcmxkUmVmcywgZWxhcHNlZDogbnVtYmVyLCBkdDogbnVtYmVyKTogdm9pZCB7XG4gIGZvciAoY29uc3Qgc2FpbHMgb2Ygd29ybGQud2luZG1pbGxTYWlscykge1xuICAgIHNhaWxzLnJvdGF0aW9uLnogKz0gZHQgKiAxLjE1O1xuICB9XG5cbiAgZm9yIChjb25zdCBiIG9mIHdvcmxkLmJvYXRzKSB7XG4gICAgYi5vYmoucG9zaXRpb24ueSA9IGIuYmFzZVkgKyBNYXRoLnNpbihlbGFwc2VkICogMS42ICsgYi5waGFzZSkgKiAwLjQ1O1xuICAgIGIub2JqLnJvdGF0aW9uLnogPSBNYXRoLnNpbihlbGFwc2VkICogMS4xICsgYi5waGFzZSkgKiAwLjA1O1xuICB9XG5cbiAgZm9yIChjb25zdCBzIG9mIHdvcmxkLnN0cmVhbWxpbmVzKSB7XG4gICAgcy5tYXQub3BhY2l0eSA9IDAuMjUgKyAwLjI1ICogKDAuNSArIDAuNSAqIE1hdGguc2luKGVsYXBzZWQgKiAzLjIgKyBzLnBoYXNlKSk7XG4gIH1cblxuICBmb3IgKGNvbnN0IGMgb2Ygd29ybGQuY2xvdWRzKSB7XG4gICAgYy5vYmoucG9zaXRpb24ueCA9IGMuYmFzZVBvcy54ICsgTWF0aC5zaW4oZWxhcHNlZCAqIDAuMTIgKiBjLnNwZWVkICsgYy5waGFzZSkgKiA0LjU7XG4gICAgYy5vYmoucG9zaXRpb24ueSA9IGMuYmFzZVBvcy55ICsgTWF0aC5jb3MoZWxhcHNlZCAqIDAuMjIgKyBjLnBoYXNlKSAqIDAuOTtcbiAgfVxuXG4gIGZvciAoY29uc3QgcmMgb2Ygd29ybGQucmFpbkNsb3Vkcykge1xuICAgIHJjLm1lc2gucG9zaXRpb24ueSA9IHJjLmNlbnRlci55ICsgTWF0aC5zaW4oZWxhcHNlZCAqIDEuMiArIHJjLnBoYXNlKSAqIDAuNTU7XG4gIH1cblxuICAvLyBNb3ZpbmcgZnJvc3QgZ3VzdHNcbiAgZm9yIChjb25zdCBmZyBvZiB3b3JsZC5mcm9zdEd1c3RzKSB7XG4gICAgY29uc3Qgb2ZmID0gTWF0aC5zaW4oZWxhcHNlZCAqIGZnLnN3ZWVwU3BlZWQgKyBmZy5waGFzZSkgKiBmZy5zd2VlcEFtcDtcbiAgICBmZy5jZW50ZXIuY29weShmZy5iYXNlQ2VudGVyKS5hZGRTY2FsZWRWZWN0b3IoZmcuc3dlZXBBeGlzLCBvZmYpO1xuICAgIGZnLm1lc2gucG9zaXRpb24uY29weShmZy5jZW50ZXIpO1xuICAgIGZnLm1lc2gucm90YXRpb24ueSArPSBkdCAqIDEuOTtcbiAgfVxuXG4gIC8vIFN3ZWVwaW5nIGhhcm1sZXNzIHN0b3JtIGNsb3VkcyB3aXRoIGNyYWNrbGluZyBmbGlja2VyXG4gIGZvciAoY29uc3Qgc2Mgb2Ygd29ybGQuc3Rvcm1DbG91ZHMpIHtcbiAgICBjb25zdCBvZmYgPSBNYXRoLnNpbihlbGFwc2VkICogc2Muc3dlZXBTcGVlZCArIHNjLnBoYXNlKSAqIHNjLnN3ZWVwQW1wO1xuICAgIHNjLmNlbnRlci5jb3B5KHNjLmJhc2VDZW50ZXIpLmFkZFNjYWxlZFZlY3RvcihzYy5zd2VlcEF4aXMsIG9mZik7XG4gICAgc2MubWVzaC5wb3NpdGlvbi5jb3B5KHNjLmNlbnRlcik7XG4gICAgc2MubWVzaC5wb3NpdGlvbi55ICs9IE1hdGguc2luKGVsYXBzZWQgKiAxLjMgKyBzYy5waGFzZSkgKiAwLjU7XG4gICAgY29uc3QgcHVsc2UgPSBNYXRoLnNpbihlbGFwc2VkICogNC4yICsgc2MucGhhc2UgKiAzLjApO1xuICAgIGNvbnN0IGZsYXNoTWF0ID0gc2MuZmxhc2hNZXNoLm1hdGVyaWFsIGFzIFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsO1xuICAgIGZsYXNoTWF0Lm9wYWNpdHkgPSBwdWxzZSA+IDAuODYgPyAwLjc4IDogMC4wO1xuICB9XG5cbiAgLy8gVGltZWQgdXBkcmFmdCByaW5ncyAoYWN0aXZlIGZvciA2NSUgb2YgY3ljbGUsIGNoYXJnaW5nIGZvciAzNSUpXG4gIGZvciAoY29uc3QgdXIgb2Ygd29ybGQudXBkcmFmdFJpbmdzKSB7XG4gICAgY29uc3QgY3ljbGUgPSAoKGVsYXBzZWQgKyB1ci5waGFzZSkgJSB1ci5wZXJpb2QpIC8gdXIucGVyaW9kO1xuICAgIHVyLmFjdGl2ZSA9IGN5Y2xlIDwgMC42ODtcbiAgICB1ci5tZXNoLnJvdGF0aW9uLnkgKz0gZHQgKiAodXIuYWN0aXZlID8gMS44IDogMC40KTtcbiAgICB1ci5yaW5nTWF0LmVtaXNzaXZlSW50ZW5zaXR5ID0gdXIuYWN0aXZlID8gMC45NSArIE1hdGguc2luKGVsYXBzZWQgKiA2KSAqIDAuMiA6IDAuMTI7XG4gICAgdXIucmluZ01hdC5vcGFjaXR5ID0gdXIuYWN0aXZlID8gMS4wIDogMC40NTtcbiAgICB1ci5yaW5nTWF0LnRyYW5zcGFyZW50ID0gIXVyLmFjdGl2ZTtcbiAgICBjb25zdCBzID0gdXIuYWN0aXZlID8gMS4wICsgTWF0aC5zaW4oZWxhcHNlZCAqIDUgKyB1ci5waGFzZSkgKiAwLjA2IDogMC44ODtcbiAgICB1ci5tZXNoLnNjYWxlLnNldFNjYWxhcihzKTtcbiAgfVxuXG4gIC8vIENvbGxlY3RpYmxlIHV0aWxpdHkgcGlja3Vwc1xuICBmb3IgKGNvbnN0IHBrIG9mIHdvcmxkLnBpY2t1cHMpIHtcbiAgICBpZiAocGsuY29sbGVjdGVkKSBjb250aW51ZTtcbiAgICBway5tZXNoLnJvdGF0aW9uLnkgKz0gZHQgKiAyLjE7XG4gICAgcGsubWVzaC5wb3NpdGlvbi55ID0gcGsuYmFzZVkgKyBNYXRoLnNpbihlbGFwc2VkICogMi44ICsgcGsucGhhc2UpICogMC41NTtcbiAgICBway5wb3MueSA9IHBrLm1lc2gucG9zaXRpb24ueTtcbiAgfVxuXG4gIC8vIE1vdmluZyBza3kgaGF6YXJkcyAoR3VzdCBLaXRlcyAmIFJvZ3VlIFBvc3RhbCBEcm9uZXMpXG4gIGZvciAoY29uc3QgaHogb2Ygd29ybGQuaGF6YXJkcykge1xuICAgIGNvbnN0IGEgPSBlbGFwc2VkICogaHouc3BlZWQgKyBoei5waGFzZTtcbiAgICBjb25zdCB4ID0gaHouYmFzZUNlbnRlci54ICsgTWF0aC5zaW4oYSkgKiBoei5vcmJpdFJ4O1xuICAgIGNvbnN0IHogPVxuICAgICAgaHoua2luZCA9PT0gJ2d1c3Rfa2l0ZSdcbiAgICAgICAgPyBoei5iYXNlQ2VudGVyLnogKyBNYXRoLnNpbihhICogMikgKiBoei5vcmJpdFJ6ICogMC42NVxuICAgICAgICA6IGh6LmJhc2VDZW50ZXIueiArIE1hdGguY29zKGEpICogaHoub3JiaXRSejtcbiAgICBjb25zdCB5ID0gaHouYmFzZUNlbnRlci55ICsgTWF0aC5zaW4oYSAqIDEuNSkgKiBoei5vcmJpdFJ5O1xuICAgIGNvbnN0IGR4ID0geCAtIGh6LnBvcy54O1xuICAgIGNvbnN0IGR6ID0geiAtIGh6LnBvcy56O1xuICAgIGh6LnBvcy5zZXQoeCwgeSwgeik7XG4gICAgaHoubWVzaC5wb3NpdGlvbi5jb3B5KGh6LnBvcyk7XG4gICAgaWYgKE1hdGguaHlwb3QoZHgsIGR6KSA+IDAuMDAxKSB7XG4gICAgICBoei5tZXNoLnJvdGF0aW9uLnkgPSBNYXRoLmF0YW4yKGR4LCBkeik7XG4gICAgfVxuICAgIGlmIChoei5raW5kID09PSAnZ3VzdF9raXRlJykge1xuICAgICAgaHoubWVzaC5yb3RhdGlvbi56ID0gTWF0aC5zaW4oZWxhcHNlZCAqIDMuNSArIGh6LnBoYXNlKSAqIDAuMjQ7XG4gICAgfSBlbHNlIHtcbiAgICAgIGZvciAoY29uc3QgciBvZiBoei5yb3RvcnMpIHtcbiAgICAgICAgci5yb3RhdGlvbi55ICs9IGR0ICogMjI7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLy8gRnJpZW5kbHkgQ2xvdWQgR3VsbHMgZ2xpZGluZyAmIGZsYXBwaW5nXG4gIGZvciAoY29uc3QgZyBvZiB3b3JsZC5ndWxscykge1xuICAgIGNvbnN0IGEgPSBlbGFwc2VkICogZy5zcGVlZCArIGcucGhhc2U7XG4gICAgY29uc3QgeCA9IGcuYmFzZUNlbnRlci54ICsgTWF0aC5jb3MoYSkgKiBnLm9yYml0UmFkaXVzO1xuICAgIGNvbnN0IHogPSBnLmJhc2VDZW50ZXIueiArIE1hdGguc2luKGEpICogZy5vcmJpdFJhZGl1cztcbiAgICBjb25zdCB5ID0gZy5iYXNlQ2VudGVyLnkgKyBNYXRoLnNpbihhICogMi4yKSAqIGcuaGVpZ2h0QW1wO1xuICAgIGcubWVzaC5wb3NpdGlvbi5zZXQoeCwgeSwgeik7XG4gICAgZy5tZXNoLnJvdGF0aW9uLnkgPSAtYTtcbiAgICBjb25zdCBmbGFwID0gTWF0aC5zaW4oZWxhcHNlZCAqIDcuNSArIGcucGhhc2UpICogMC40MjtcbiAgICBpZiAoZy53aW5nTCkgZy53aW5nTC5yb3RhdGlvbi56ID0gZmxhcDtcbiAgICBpZiAoZy53aW5nUikgZy53aW5nUi5yb3RhdGlvbi56ID0gLWZsYXA7XG4gIH1cblxuICAvLyBBY3RpdmUgcGlja3VwIC8gZGVsaXZlcnkgbWFya2Vyc1xuICBpZiAod29ybGQucGlja3VwTWFya2VyLnZpc2libGUpIHtcbiAgICBjb25zdCBjcmF0ZSA9IHdvcmxkLnBpY2t1cE1hcmtlci5nZXRPYmplY3RCeU5hbWUoJ0Zsb2F0aW5nQ3JhdGUnKTtcbiAgICBpZiAoY3JhdGUpIHtcbiAgICAgIGNyYXRlLnJvdGF0aW9uLnkgKz0gZHQgKiAxLjg7XG4gICAgICBjcmF0ZS5wb3NpdGlvbi55ID0gMS44ICsgTWF0aC5zaW4oZWxhcHNlZCAqIDMuMCkgKiAwLjQ1O1xuICAgIH1cbiAgICBjb25zdCBoYWxvID0gd29ybGQucGlja3VwTWFya2VyLmdldE9iamVjdEJ5TmFtZSgnQmVhY29uSGFsbycpO1xuICAgIGlmIChoYWxvKSB7XG4gICAgICBjb25zdCBzYyA9IDEgKyBNYXRoLnNpbihlbGFwc2VkICogNC4wKSAqIDAuMDg7XG4gICAgICBoYWxvLnNjYWxlLnNldChzYywgc2MsIDEpO1xuICAgIH1cbiAgfVxuICBpZiAod29ybGQuZGVsaXZlcnlNYXJrZXIudmlzaWJsZSkge1xuICAgIGNvbnN0IGhhbG8gPSB3b3JsZC5kZWxpdmVyeU1hcmtlci5nZXRPYmplY3RCeU5hbWUoJ0JlYWNvbkhhbG8nKTtcbiAgICBpZiAoaGFsbykge1xuICAgICAgY29uc3Qgc2MgPSAxICsgTWF0aC5zaW4oZWxhcHNlZCAqIDQuMikgKiAwLjE7XG4gICAgICBoYWxvLnNjYWxlLnNldChzYywgc2MsIDEpO1xuICAgIH1cbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFBLFlBQVlBLFlBQVc7OztBQ0V2QixJQUFNLFdBQVc7QUFDakIsSUFBTSxVQUFVLG9CQUFJLElBQW9CO0FBRWpDLFNBQVMsbUJBQTJCO0FBQ3pDLE1BQUk7QUFDRixVQUFNLE1BQU0sT0FBTyxhQUFhLFFBQVEsUUFBUTtBQUNoRCxRQUFJLFFBQVEsUUFBUSxRQUFRLFFBQVMsUUFBTztBQUFBLEVBQzlDLFFBQVE7QUFDTixVQUFNLElBQUksUUFBUSxJQUFJLFFBQVE7QUFDOUIsUUFBSSxNQUFNLFFBQVEsTUFBTSxRQUFTLFFBQU87QUFBQSxFQUMxQztBQUNBLFNBQU87QUFDVDtBQUVPLFNBQVMsaUJBQWlCLE1BQW9CO0FBQ25ELFVBQVEsSUFBSSxVQUFVLElBQUk7QUFDMUIsTUFBSTtBQUNGLFdBQU8sYUFBYSxRQUFRLFVBQVUsSUFBSTtBQUFBLEVBQzVDLFFBQVE7QUFBQSxFQUVSO0FBQ0Y7QUFpR0EsSUFBTSxRQUFpQjtBQUFBLEVBQ3JCLFdBQVc7QUFBQSxFQUNYLFdBQVc7QUFBQSxFQUNYLGNBQWM7QUFBQSxFQUNkLFdBQVc7QUFBQSxFQUNYLFNBQVM7QUFBQSxFQUNULFVBQVU7QUFBQSxFQUNWLFVBQVU7QUFBQSxFQUNWLFVBQVU7QUFBQSxFQUNWLFdBQVc7QUFBQSxFQUNYLFVBQVU7QUFBQSxFQUNWLE9BQU87QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLE9BQU87QUFBQSxJQUNQLFdBQVc7QUFBQSxJQUNYLFVBQVU7QUFBQSxFQUNaO0FBQUEsRUFDQSxRQUFRO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxTQUFTO0FBQUEsSUFDVCxhQUFhO0FBQUEsSUFDYixZQUFZO0FBQUEsRUFDZDtBQUFBLEVBQ0Esa0JBQWtCO0FBQUEsRUFDbEIsa0JBQWtCO0FBQUEsRUFDbEIsU0FBUztBQUFBLElBQ1AsVUFBVTtBQUFBLElBQ1YsWUFBWTtBQUFBLElBQ1osUUFBUTtBQUFBLElBQ1IsU0FBUztBQUFBLElBQ1QsYUFBYTtBQUFBLElBQ2IsWUFBWTtBQUFBLEVBQ2Q7QUFBQSxFQUNBLFdBQVc7QUFBQSxJQUNULFVBQVU7QUFBQSxJQUNWLFNBQVM7QUFBQSxJQUNULFVBQVU7QUFBQSxJQUNWLE9BQU87QUFBQSxJQUNQLGFBQWE7QUFBQSxJQUNiLGFBQWE7QUFBQSxJQUNiLGNBQWM7QUFBQSxJQUNkLGdCQUFnQjtBQUFBLElBQ2hCLGNBQWM7QUFBQSxJQUNkLGdCQUFnQjtBQUFBLEVBQ2xCO0FBQUEsRUFDQSxPQUFPO0FBQUEsSUFDTCxTQUFTO0FBQUEsSUFDVCxNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixlQUFlO0FBQUEsSUFDZixlQUFlO0FBQUEsSUFDZixpQkFBaUI7QUFBQSxFQUNuQjtBQUFBLEVBQ0EsZUFBZTtBQUFBLElBQ2IsU0FBUztBQUFBLElBQ1QsTUFBTTtBQUFBLElBQ04sTUFBTTtBQUFBLElBQ04sVUFBVTtBQUFBLElBQ1YsZUFBZTtBQUFBLElBQ2YsZUFBZTtBQUFBLElBQ2YsaUJBQWlCO0FBQUEsRUFDbkI7QUFBQSxFQUNBLFVBQVU7QUFBQSxJQUNSLFNBQVMsRUFBRSxNQUFNLDRCQUFRLE1BQU0seURBQVk7QUFBQSxJQUMzQyxPQUFPLEVBQUUsTUFBTSw0QkFBUSxNQUFNLHlEQUFZO0FBQUEsSUFDekMsUUFBUSxFQUFFLE1BQU0sNEJBQVEsTUFBTSx5REFBWTtBQUFBLEVBQzVDO0FBQUEsRUFDQSxTQUFTO0FBQUEsSUFDUCxZQUFZLEVBQUUsTUFBTSw0QkFBUSxNQUFNLHFFQUFjO0FBQUEsSUFDaEQsY0FBYyxFQUFFLE1BQU0sNEJBQVEsTUFBTSxrREFBZTtBQUFBLElBQ25ELGFBQWEsRUFBRSxNQUFNLDRCQUFRLE1BQU0saUZBQWdCO0FBQUEsRUFDckQ7QUFBQSxFQUNBLFlBQVk7QUFBQSxFQUNaLGtCQUFrQjtBQUFBLEVBQ2xCLHNCQUFzQjtBQUFBLEVBQ3RCLGVBQWUsQ0FBQyxHQUFHLFFBQVEsZ0JBQU0sQ0FBQyxNQUFNLEdBQUc7QUFBQSxFQUMzQyxvQkFBb0I7QUFBQSxFQUNwQixTQUFTO0FBQUEsRUFDVCxXQUFXO0FBQUEsRUFDWCxpQkFBaUI7QUFBQSxFQUNqQixpQkFBaUIsQ0FBQyxRQUFRLEdBQUcsR0FBRztBQUFBLEVBQ2hDLG1CQUFtQixDQUFDLFFBQVEsR0FBRyxHQUFHO0FBQUEsRUFDbEMsU0FBUztBQUFBLEVBQ1QsVUFBVSxDQUFDLE1BQU0sdUJBQVEsQ0FBQztBQUFBLEVBQzFCLFlBQVksQ0FBQyxNQUFNLHVCQUFRLENBQUM7QUFBQSxFQUM1QixhQUFhO0FBQUEsRUFDYixjQUFjO0FBQUEsRUFDZCxjQUFjO0FBQUEsRUFDZCxZQUFZO0FBQUEsRUFDWixXQUFXO0FBQUEsRUFDWCxZQUFZO0FBQUEsRUFDWixjQUFjO0FBQUEsRUFDZCxlQUFlO0FBQUEsRUFDZixjQUFjO0FBQUEsRUFDZCxXQUFXO0FBQUEsRUFDWCxXQUFXO0FBQUEsRUFDWCxtQkFBbUI7QUFBQSxFQUNuQixXQUFXO0FBQUEsRUFDWCxjQUFjO0FBQUEsRUFDZCxXQUFXO0FBQUEsRUFDWCxhQUFhO0FBQUEsRUFDYixXQUFXO0FBQUEsRUFDWCxhQUFhO0FBQUEsRUFDYixXQUFXO0FBQUEsRUFDWCxnQkFBZ0I7QUFBQSxFQUNoQixlQUFlO0FBQUEsRUFDZixnQkFBZ0I7QUFBQSxFQUNoQixpQkFBaUI7QUFBQSxFQUNqQixpQkFBaUI7QUFBQSxFQUNqQixnQkFBZ0I7QUFBQSxFQUNoQixXQUFXO0FBQUEsRUFDWCxlQUFlLENBQUMsOENBQVcsOENBQVcsNENBQVM7QUFBQSxFQUMvQyxhQUFhO0FBQUEsRUFDYixZQUFZO0FBQUEsRUFDWixXQUFXO0FBQUEsRUFDWCxZQUFZLENBQUMsVUFBVSxpQ0FBUSxLQUFLO0FBQUEsRUFDcEMsb0JBQW9CO0FBQUEsRUFDcEIsZ0JBQWdCLENBQUMsY0FBYyxtREFBVyxTQUFTO0FBQUEsRUFDbkQsaUJBQWlCO0FBQUEsRUFDakIsV0FBVztBQUFBLEVBQ1gsU0FBUztBQUFBLEVBQ1QsYUFBYSxFQUFFLElBQUksZ0JBQU0sTUFBTSxnQkFBTSxPQUFPLGdCQUFNLE9BQU8sZUFBSztBQUFBLEVBQzlELFFBQVE7QUFBQSxJQUNOLGFBQWE7QUFBQSxJQUNiLFdBQVc7QUFBQSxJQUNYLGNBQWM7QUFBQSxJQUNkLGNBQWM7QUFBQSxJQUNkLGNBQWM7QUFBQSxJQUNkLGVBQWU7QUFBQSxJQUNmLFdBQVc7QUFBQSxJQUNYLFVBQVU7QUFBQSxJQUNWLFdBQVc7QUFBQSxJQUNYLGFBQWE7QUFBQSxJQUNiLG1CQUFtQjtBQUFBLElBQ25CLFNBQVM7QUFBQSxJQUNULFlBQVk7QUFBQSxJQUNaLFVBQVUsQ0FBQyxTQUFTLHdDQUFVLElBQUk7QUFBQSxJQUNsQyxhQUFhLENBQUMsUUFBUSw2QkFBUyxHQUFHO0FBQUEsSUFDbEMsV0FBVyxDQUFDLFFBQVEsNkJBQVMsR0FBRztBQUFBLElBQ2hDLGNBQWMsQ0FBQyxVQUFVLHlDQUFXLEtBQUs7QUFBQSxJQUN6QyxjQUFjO0FBQUEsSUFDZCxnQkFBZ0I7QUFBQSxJQUNoQixlQUFlO0FBQUEsRUFDakI7QUFDRjtBQUVBLElBQU0sS0FBYztBQUFBLEVBQ2xCLFdBQVc7QUFBQSxFQUNYLFdBQVc7QUFBQSxFQUNYLGNBQWM7QUFBQSxFQUNkLFdBQVc7QUFBQSxFQUNYLFNBQVM7QUFBQSxFQUNULFVBQVU7QUFBQSxFQUNWLFVBQVU7QUFBQSxFQUNWLFVBQVU7QUFBQSxFQUNWLFdBQVc7QUFBQSxFQUNYLFVBQVU7QUFBQSxFQUNWLE9BQU87QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLE9BQU87QUFBQSxJQUNQLFdBQVc7QUFBQSxJQUNYLFVBQVU7QUFBQSxFQUNaO0FBQUEsRUFDQSxRQUFRO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxTQUFTO0FBQUEsSUFDVCxhQUFhO0FBQUEsSUFDYixZQUFZO0FBQUEsRUFDZDtBQUFBLEVBQ0Esa0JBQWtCO0FBQUEsRUFDbEIsa0JBQWtCO0FBQUEsRUFDbEIsU0FBUztBQUFBLElBQ1AsVUFBVTtBQUFBLElBQ1YsWUFBWTtBQUFBLElBQ1osUUFBUTtBQUFBLElBQ1IsU0FBUztBQUFBLElBQ1QsYUFBYTtBQUFBLElBQ2IsWUFBWTtBQUFBLEVBQ2Q7QUFBQSxFQUNBLFdBQVc7QUFBQSxJQUNULFVBQVU7QUFBQSxJQUNWLFNBQVM7QUFBQSxJQUNULFVBQVU7QUFBQSxJQUNWLE9BQU87QUFBQSxJQUNQLGFBQWE7QUFBQSxJQUNiLGFBQWE7QUFBQSxJQUNiLGNBQWM7QUFBQSxJQUNkLGdCQUFnQjtBQUFBLElBQ2hCLGNBQWM7QUFBQSxJQUNkLGdCQUFnQjtBQUFBLEVBQ2xCO0FBQUEsRUFDQSxPQUFPO0FBQUEsSUFDTCxTQUFTO0FBQUEsSUFDVCxNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixlQUFlO0FBQUEsSUFDZixlQUFlO0FBQUEsSUFDZixpQkFBaUI7QUFBQSxFQUNuQjtBQUFBLEVBQ0EsZUFBZTtBQUFBLElBQ2IsU0FBUztBQUFBLElBQ1QsTUFBTTtBQUFBLElBQ04sTUFBTTtBQUFBLElBQ04sVUFBVTtBQUFBLElBQ1YsZUFBZTtBQUFBLElBQ2YsZUFBZTtBQUFBLElBQ2YsaUJBQWlCO0FBQUEsRUFDbkI7QUFBQSxFQUNBLFVBQVU7QUFBQSxJQUNSLFNBQVMsRUFBRSxNQUFNLGVBQWUsTUFBTSxpQ0FBOEI7QUFBQSxJQUNwRSxPQUFPLEVBQUUsTUFBTSxjQUFjLE1BQU0sbUNBQWdDO0FBQUEsSUFDbkUsUUFBUSxFQUFFLE1BQU0sZUFBZSxNQUFNLGlDQUE4QjtBQUFBLEVBQ3JFO0FBQUEsRUFDQSxTQUFTO0FBQUEsSUFDUCxZQUFZLEVBQUUsTUFBTSxjQUFjLE1BQU0sd0NBQXdDO0FBQUEsSUFDaEYsY0FBYyxFQUFFLE1BQU0sZ0JBQWdCLE1BQU0sZ0NBQWdDO0FBQUEsSUFDNUUsYUFBYSxFQUFFLE1BQU0sZUFBZSxNQUFNLHlDQUF5QztBQUFBLEVBQ3JGO0FBQUEsRUFDQSxZQUFZO0FBQUEsRUFDWixrQkFBa0I7QUFBQSxFQUNsQixzQkFBc0I7QUFBQSxFQUN0QixlQUFlLENBQUMsR0FBRyxRQUFRLFVBQVUsQ0FBQyxNQUFNLEdBQUc7QUFBQSxFQUMvQyxvQkFBb0I7QUFBQSxFQUNwQixTQUFTO0FBQUEsRUFDVCxXQUFXO0FBQUEsRUFDWCxpQkFBaUI7QUFBQSxFQUNqQixpQkFBaUIsQ0FBQyxRQUFRLEdBQUcsR0FBRztBQUFBLEVBQ2hDLG1CQUFtQixDQUFDLFFBQVEsR0FBRyxHQUFHO0FBQUEsRUFDbEMsU0FBUztBQUFBLEVBQ1QsVUFBVSxDQUFDLE1BQU0sYUFBUSxDQUFDO0FBQUEsRUFDMUIsWUFBWSxDQUFDLE1BQU0sZUFBVSxDQUFDO0FBQUEsRUFDOUIsYUFBYTtBQUFBLEVBQ2IsY0FBYztBQUFBLEVBQ2QsY0FBYztBQUFBLEVBQ2QsWUFBWTtBQUFBLEVBQ1osV0FBVztBQUFBLEVBQ1gsWUFBWTtBQUFBLEVBQ1osY0FBYztBQUFBLEVBQ2QsZUFBZTtBQUFBLEVBQ2YsY0FBYztBQUFBLEVBQ2QsV0FBVztBQUFBLEVBQ1gsV0FBVztBQUFBLEVBQ1gsbUJBQW1CO0FBQUEsRUFDbkIsV0FBVztBQUFBLEVBQ1gsY0FBYztBQUFBLEVBQ2QsV0FBVztBQUFBLEVBQ1gsYUFBYTtBQUFBLEVBQ2IsV0FBVztBQUFBLEVBQ1gsYUFBYTtBQUFBLEVBQ2IsV0FBVztBQUFBLEVBQ1gsZ0JBQWdCO0FBQUEsRUFDaEIsZUFBZTtBQUFBLEVBQ2YsZ0JBQWdCO0FBQUEsRUFDaEIsaUJBQWlCO0FBQUEsRUFDakIsaUJBQWlCO0FBQUEsRUFDakIsZ0JBQWdCO0FBQUEsRUFDaEIsV0FBVztBQUFBLEVBQ1gsZUFBZSxDQUFDLHFCQUFxQix1QkFBdUIsa0JBQWtCO0FBQUEsRUFDOUUsYUFBYTtBQUFBLEVBQ2IsWUFBWTtBQUFBLEVBQ1osV0FBVztBQUFBLEVBQ1gsWUFBWSxDQUFDLFVBQVUsU0FBUyxLQUFLO0FBQUEsRUFDckMsb0JBQW9CO0FBQUEsRUFDcEIsZ0JBQWdCLENBQUMsY0FBYyxtQkFBbUIsU0FBUztBQUFBLEVBQzNELGlCQUFpQjtBQUFBLEVBQ2pCLFdBQVc7QUFBQSxFQUNYLFNBQVM7QUFBQSxFQUNULGFBQWEsRUFBRSxJQUFJLE1BQU0sTUFBTSxRQUFRLE9BQU8sU0FBUyxPQUFPLFFBQVE7QUFBQSxFQUN0RSxRQUFRO0FBQUEsSUFDTixhQUFhO0FBQUEsSUFDYixXQUFXO0FBQUEsSUFDWCxjQUFjO0FBQUEsSUFDZCxjQUFjO0FBQUEsSUFDZCxjQUFjO0FBQUEsSUFDZCxlQUFlO0FBQUEsSUFDZixXQUFXO0FBQUEsSUFDWCxVQUFVO0FBQUEsSUFDVixXQUFXO0FBQUEsSUFDWCxhQUFhO0FBQUEsSUFDYixtQkFBbUI7QUFBQSxJQUNuQixTQUFTO0FBQUEsSUFDVCxZQUFZO0FBQUEsSUFDWixVQUFVLENBQUMsU0FBUyxrQkFBa0IsSUFBSTtBQUFBLElBQzFDLGFBQWEsQ0FBQyxRQUFRLGlCQUFpQixHQUFHO0FBQUEsSUFDMUMsV0FBVyxDQUFDLFFBQVEsY0FBYyxHQUFHO0FBQUEsSUFDckMsY0FBYyxDQUFDLFVBQVUscUJBQXFCLEtBQUs7QUFBQSxJQUNuRCxjQUFjO0FBQUEsSUFDZCxnQkFBZ0I7QUFBQSxJQUNoQixlQUFlO0FBQUEsRUFDakI7QUFDRjtBQUVPLElBQU0sVUFBbUM7QUFBQSxFQUM5QyxTQUFTO0FBQUEsRUFDVCxJQUFJO0FBQ047QUFFTyxTQUFTLFdBQVcsTUFBdUI7QUFDaEQsU0FBTyxRQUFRLElBQUksS0FBSztBQUMxQjs7O0FDbGFBLElBQU0sY0FBYztBQUNwQixJQUFNLGlCQUFpQixvQkFBSSxJQUFvQjtBQUMvQyxJQUFNLGVBQStCLENBQUMsV0FBVyxXQUFXLGVBQWUsWUFBWTtBQUVoRixJQUFNLGVBQXlCO0FBQUEsRUFDcEMsZUFBZTtBQUFBLEVBQ2YsV0FBVztBQUFBLEVBQ1gsV0FBVztBQUFBLEVBQ1gsZ0JBQWdCO0FBQUEsRUFDaEIsY0FBYztBQUFBLEVBQ2QsZUFBZTtBQUFBLEVBQ2YsbUJBQW1CO0FBQUEsRUFDbkIsT0FBTztBQUFBLEVBQ1AsTUFBTSxpQkFBaUI7QUFBQSxFQUN2QixnQkFBZ0IsQ0FBQyxTQUFTO0FBQUEsRUFDMUIsa0JBQWtCO0FBQ3BCO0FBRU8sU0FBUyxrQkFBMEI7QUFDeEMsUUFBTSxJQUFJLG9CQUFJLEtBQUs7QUFDbkIsUUFBTSxJQUFJLEVBQUUsWUFBWTtBQUN4QixRQUFNLElBQUksT0FBTyxFQUFFLFNBQVMsSUFBSSxDQUFDLEVBQUUsU0FBUyxHQUFHLEdBQUc7QUFDbEQsUUFBTSxNQUFNLE9BQU8sRUFBRSxRQUFRLENBQUMsRUFBRSxTQUFTLEdBQUcsR0FBRztBQUMvQyxTQUFPLEdBQUcsQ0FBQyxHQUFHLENBQUMsR0FBRyxHQUFHO0FBQ3ZCO0FBRUEsU0FBUyxhQUFhLEtBQTRCO0FBQ2hELE1BQUk7QUFDRixXQUFPLE9BQU8sYUFBYSxRQUFRLEdBQUc7QUFBQSxFQUN4QyxRQUFRO0FBQ04sV0FBTyxlQUFlLElBQUksR0FBRyxLQUFLO0FBQUEsRUFDcEM7QUFDRjtBQUVBLFNBQVMsYUFBYSxLQUFhLEtBQW1CO0FBQ3BELGlCQUFlLElBQUksS0FBSyxHQUFHO0FBQzNCLE1BQUk7QUFDRixXQUFPLGFBQWEsUUFBUSxLQUFLLEdBQUc7QUFBQSxFQUN0QyxRQUFRO0FBQUEsRUFFUjtBQUNGO0FBRUEsU0FBUyxZQUFZLEtBQXdCO0FBQzNDLE1BQUksQ0FBQyxPQUFPLE9BQU8sUUFBUSxVQUFVO0FBQ25DLFdBQU8sRUFBRSxHQUFHLGNBQWMsZ0JBQWdCLENBQUMsU0FBUyxFQUFFO0FBQUEsRUFDeEQ7QUFDQSxRQUFNLElBQUk7QUFDVixRQUFNLFFBQVEsZ0JBQWdCO0FBQzlCLFFBQU0sVUFBVSxFQUFFLGlCQUFpQjtBQUNuQyxRQUFNLGdCQUFnQixPQUFPLFNBQVMsRUFBRSxhQUFhLElBQUksS0FBSyxJQUFJLEdBQUcsT0FBTyxFQUFFLGFBQWEsQ0FBQyxJQUFJO0FBRWhHLFFBQU0sY0FBYyxvQkFBSSxJQUFrQixDQUFDLFNBQVMsQ0FBQztBQUNyRCxNQUFJLE1BQU0sUUFBUSxFQUFFLGNBQWMsR0FBRztBQUNuQyxlQUFXLE1BQU0sRUFBRSxnQkFBZ0I7QUFDakMsVUFBSSxhQUFhLFNBQVMsRUFBa0IsR0FBRztBQUM3QyxvQkFBWSxJQUFJLEVBQWtCO0FBQUEsTUFDcEM7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE1BQUksaUJBQWlCLEVBQUcsYUFBWSxJQUFJLFNBQVM7QUFDakQsTUFBSSxpQkFBaUIsRUFBRyxhQUFZLElBQUksYUFBYTtBQUNyRCxNQUFJLGlCQUFpQixFQUFHLGFBQVksSUFBSSxZQUFZO0FBRXBELFFBQU0sYUFBYSxpQkFBaUI7QUFDcEMsUUFBTSxPQUFlLEVBQUUsU0FBUyxRQUFRLEVBQUUsU0FBUyxVQUFVLEVBQUUsT0FBTztBQUV0RSxTQUFPO0FBQUEsSUFDTCxlQUFlO0FBQUEsSUFDZixXQUFXLE9BQU8sU0FBUyxFQUFFLFNBQVMsSUFBSSxLQUFLLElBQUksR0FBRyxPQUFPLEVBQUUsU0FBUyxDQUFDLElBQUk7QUFBQSxJQUM3RSxXQUFXLE9BQU8sU0FBUyxFQUFFLFNBQVMsSUFBSSxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksR0FBRyxPQUFPLEVBQUUsU0FBUyxDQUFDLENBQUMsSUFBSTtBQUFBLElBQzFGLGdCQUFnQixXQUFXLE9BQU8sU0FBUyxFQUFFLGNBQWMsSUFBSSxLQUFLLElBQUksR0FBRyxPQUFPLEVBQUUsY0FBYyxDQUFDLElBQUk7QUFBQSxJQUN2RyxjQUFjLFVBQVUsUUFBUTtBQUFBLElBQ2hDO0FBQUEsSUFDQSxtQkFBbUIsUUFBUSxFQUFFLGlCQUFpQjtBQUFBLElBQzlDLE9BQU8sUUFBUSxFQUFFLEtBQUs7QUFBQSxJQUN0QjtBQUFBLElBQ0EsZ0JBQWdCLE1BQU0sS0FBSyxXQUFXO0FBQUEsSUFDdEMsa0JBQWtCLE9BQU8sU0FBUyxFQUFFLGdCQUFnQixJQUFJLEtBQUssSUFBSSxHQUFHLE9BQU8sRUFBRSxnQkFBZ0IsQ0FBQyxJQUFJO0FBQUEsRUFDcEc7QUFDRjtBQUVBLGVBQXNCLGVBQWtDO0FBQ3RELFFBQU0sWUFBWSxPQUFPLFlBQVk7QUFDckMsTUFBSSxXQUFXO0FBQ2IsUUFBSTtBQUNGLFlBQU0sU0FBUyxNQUFNLFFBQVEsS0FBSztBQUFBLFFBQ2hDLFVBQVUsSUFBYyxhQUFhLFlBQVk7QUFBQSxRQUNqRCxJQUFJLFFBQWMsQ0FBQyxZQUFZLFdBQVcsTUFBTSxRQUFRLElBQUksR0FBRyxHQUFHLENBQUM7QUFBQSxNQUNyRSxDQUFDO0FBQ0QsVUFBSSxRQUFRO0FBQ1YsZUFBTyxZQUFZLE1BQU07QUFBQSxNQUMzQjtBQUFBLElBQ0YsUUFBUTtBQUFBLElBRVI7QUFBQSxFQUNGO0FBQ0EsUUFBTSxXQUFXLGFBQWEsV0FBVztBQUN6QyxNQUFJLFVBQVU7QUFDWixRQUFJO0FBQ0YsYUFBTyxZQUFZLEtBQUssTUFBTSxRQUFRLENBQUM7QUFBQSxJQUN6QyxRQUFRO0FBQ04sYUFBTyxFQUFFLEdBQUcsY0FBYyxnQkFBZ0IsQ0FBQyxTQUFTLEVBQUU7QUFBQSxJQUN4RDtBQUFBLEVBQ0Y7QUFDQSxTQUFPLEVBQUUsR0FBRyxjQUFjLGdCQUFnQixDQUFDLFNBQVMsRUFBRTtBQUN4RDtBQUVBLGVBQXNCLGdCQUFnQixNQUErQjtBQUNuRSxRQUFNLFFBQVEsWUFBWSxJQUFJO0FBQzlCLFFBQU0sWUFBWSxPQUFPLFlBQVk7QUFDckMsTUFBSSxXQUFXO0FBQ2IsUUFBSTtBQUNGLFlBQU0sVUFBVSxJQUFJLGFBQWEsS0FBSztBQUN0QztBQUFBLElBQ0YsUUFBUTtBQUFBLElBRVI7QUFBQSxFQUNGO0FBQ0EsZUFBYSxhQUFhLEtBQUssVUFBVSxLQUFLLENBQUM7QUFDakQ7QUFFTyxTQUFTLGlCQUFpQixhQUF5QztBQUN4RSxRQUFNLFlBQVksT0FBTyxZQUFZO0FBQ3JDLE1BQUksV0FBVyxZQUFZO0FBQ3pCLFdBQU8sVUFBVSxXQUFXLE9BQU8sRUFBRSxDQUFDLFdBQVcsR0FBRyxZQUFZLEVBQUUsSUFBSSxFQUFFLFlBQVksS0FBTSxDQUFDO0FBQUEsRUFDN0Y7QUFDQSxTQUFPLE1BQU07QUFBQSxFQUFDO0FBQ2hCO0FBRU8sU0FBUyx1QkFBdUIsUUFBaUIsT0FBZSxTQUFlO0FBQ3BGLE1BQUksQ0FBQyxRQUFRO0FBQ1gsV0FBTyxZQUFZLFNBQVMsWUFBWSxJQUFJO0FBQzVDO0FBQUEsRUFDRjtBQUNBLFFBQU0sU0FBUyxXQUFXLElBQUksRUFBRTtBQUNoQyxTQUFPLFlBQVksU0FBUyxZQUFZO0FBQUEsSUFDdEMsTUFBTTtBQUFBLElBQ04sR0FBRyxFQUFFLE9BQU8sT0FBTyxJQUFJLEtBQUssUUFBUTtBQUFBLElBQ3BDLEdBQUcsRUFBRSxPQUFPLE9BQU8sTUFBTSxLQUFLLE9BQU87QUFBQSxJQUNyQyxHQUFHLEVBQUUsT0FBTyxPQUFPLE9BQU8sS0FBSyxRQUFRO0FBQUEsSUFDdkMsR0FBRyxFQUFFLE9BQU8sT0FBTyxPQUFPLEtBQUssT0FBTztBQUFBLEVBQ3hDLENBQUM7QUFDSDs7O0FDaEpPLElBQU0sVUFBd0M7QUFBQTtBQUFBLEVBRW5ELFVBQVU7QUFBQSxJQUNSLElBQUk7QUFBQSxJQUNKLFFBQVEsQ0FBQyxHQUFHLEdBQUcsQ0FBQztBQUFBLElBQ2hCLFFBQVE7QUFBQSxJQUNSLFdBQVcsQ0FBQyxHQUFHLEtBQUssRUFBRTtBQUFBLElBQ3RCLFNBQVMsQ0FBQyxLQUFLLEtBQUssR0FBRztBQUFBLElBQ3ZCLFVBQVUsQ0FBQyxHQUFHLE1BQU0sRUFBRTtBQUFBLElBQ3RCLFVBQVU7QUFBQSxFQUNaO0FBQUEsRUFDQSxZQUFZO0FBQUEsSUFDVixJQUFJO0FBQUEsSUFDSixRQUFRLENBQUMsS0FBSyxJQUFJLEdBQUc7QUFBQSxJQUNyQixRQUFRO0FBQUEsSUFDUixXQUFXLENBQUMsS0FBSyxNQUFNLEdBQUc7QUFBQSxJQUMxQixTQUFTLENBQUMsS0FBSyxNQUFNLEdBQUc7QUFBQSxJQUN4QixVQUFVLENBQUMsS0FBSyxJQUFJLEdBQUc7QUFBQSxJQUN2QixVQUFVO0FBQUEsRUFDWjtBQUFBLEVBQ0EsUUFBUTtBQUFBLElBQ04sSUFBSTtBQUFBLElBQ0osUUFBUSxDQUFDLElBQUksSUFBSSxHQUFHO0FBQUEsSUFDcEIsUUFBUTtBQUFBLElBQ1IsV0FBVyxDQUFDLElBQUksTUFBTSxHQUFHO0FBQUEsSUFDekIsU0FBUyxDQUFDLEtBQUssTUFBTSxHQUFHO0FBQUEsSUFDeEIsVUFBVSxDQUFDLElBQUksR0FBRyxHQUFHO0FBQUEsSUFDckIsVUFBVTtBQUFBLEVBQ1o7QUFBQTtBQUFBLEVBR0EsU0FBUztBQUFBLElBQ1AsSUFBSTtBQUFBLElBQ0osUUFBUSxDQUFDLE1BQU0sSUFBSSxHQUFHO0FBQUEsSUFDdEIsUUFBUTtBQUFBLElBQ1IsV0FBVyxDQUFDLE1BQU0sTUFBTSxDQUFDO0FBQUEsSUFDekIsU0FBUyxDQUFDLE1BQU0sTUFBTSxHQUFHO0FBQUEsSUFDekIsVUFBVSxDQUFDLE1BQU0sSUFBSSxFQUFFO0FBQUEsSUFDdkIsVUFBVTtBQUFBLEVBQ1o7QUFBQSxFQUNBLGFBQWE7QUFBQSxJQUNYLElBQUk7QUFBQSxJQUNKLFFBQVEsQ0FBQyxLQUFLLEdBQUcsR0FBRztBQUFBLElBQ3BCLFFBQVE7QUFBQSxJQUNSLFdBQVcsQ0FBQyxLQUFLLEtBQUssQ0FBQztBQUFBLElBQ3ZCLFNBQVMsQ0FBQyxLQUFLLE1BQU0sR0FBRztBQUFBLElBQ3hCLFVBQVUsQ0FBQyxLQUFLLE1BQU0sRUFBRTtBQUFBLElBQ3hCLFVBQVU7QUFBQSxFQUNaO0FBQUEsRUFDQSxZQUFZO0FBQUEsSUFDVixJQUFJO0FBQUEsSUFDSixRQUFRLENBQUMsR0FBRyxJQUFJLElBQUk7QUFBQSxJQUNwQixRQUFRO0FBQUEsSUFDUixXQUFXLENBQUMsSUFBSSxNQUFNLElBQUk7QUFBQSxJQUMxQixTQUFTLENBQUMsS0FBSyxNQUFNLElBQUk7QUFBQSxJQUN6QixVQUFVLENBQUMsSUFBSSxJQUFJLElBQUk7QUFBQSxJQUN2QixVQUFVO0FBQUEsRUFDWjtBQUNGO0FBRU8sSUFBTSxlQUErQixDQUFDLFdBQVcsV0FBVyxlQUFlLFlBQVk7QUFFdkYsSUFBTSxXQUF5QjtBQUFBLEVBQ3BDLEVBQUUsSUFBSSxXQUFXLE1BQU0sT0FBTztBQUFBLEVBQzlCLEVBQUUsSUFBSSxTQUFTLE1BQU0sT0FBTztBQUFBLEVBQzVCLEVBQUUsSUFBSSxVQUFVLE1BQU0sV0FBVztBQUNuQztBQUVBLFNBQVMsV0FBVyxNQUE0QjtBQUM5QyxNQUFJLElBQUksU0FBUztBQUNqQixTQUFPLE1BQU07QUFDWCxTQUFLO0FBQ0wsUUFBSyxJQUFJLGFBQWM7QUFDdkIsUUFBSSxJQUFJLEtBQUssS0FBSyxJQUFLLE1BQU0sSUFBSyxJQUFJLENBQUM7QUFDdkMsUUFBSyxJQUFJLEtBQUssS0FBSyxJQUFLLE1BQU0sR0FBSSxLQUFLLENBQUMsSUFBSztBQUM3QyxhQUFTLElBQUssTUFBTSxRQUFTLEtBQUs7QUFBQSxFQUNwQztBQUNGO0FBRU8sSUFBTSxnQkFBK0I7QUFBQTtBQUFBLEVBRTFDO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixhQUFhO0FBQUEsSUFDYixjQUFjO0FBQUEsSUFDZCxnQkFBZ0I7QUFBQSxJQUNoQixZQUFZO0FBQUEsSUFDWixZQUFZO0FBQUEsSUFDWixpQkFBaUI7QUFBQSxJQUNqQixvQkFBb0I7QUFBQSxFQUN0QjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLGFBQWE7QUFBQSxJQUNiLGNBQWM7QUFBQSxJQUNkLGdCQUFnQjtBQUFBLElBQ2hCLFlBQVk7QUFBQSxJQUNaLFlBQVk7QUFBQSxJQUNaLGlCQUFpQjtBQUFBLElBQ2pCLG9CQUFvQjtBQUFBLEVBQ3RCO0FBQUEsRUFDQTtBQUFBLElBQ0UsSUFBSTtBQUFBLElBQ0osTUFBTTtBQUFBLElBQ04sYUFBYTtBQUFBLElBQ2IsY0FBYztBQUFBLElBQ2QsZ0JBQWdCO0FBQUEsSUFDaEIsWUFBWTtBQUFBLElBQ1osWUFBWTtBQUFBLElBQ1osaUJBQWlCO0FBQUEsSUFDakIsb0JBQW9CO0FBQUEsRUFDdEI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixhQUFhO0FBQUEsSUFDYixjQUFjO0FBQUEsSUFDZCxnQkFBZ0I7QUFBQSxJQUNoQixZQUFZO0FBQUEsSUFDWixZQUFZO0FBQUEsSUFDWixpQkFBaUI7QUFBQSxJQUNqQixvQkFBb0I7QUFBQSxFQUN0QjtBQUFBO0FBQUEsRUFHQTtBQUFBLElBQ0UsSUFBSTtBQUFBLElBQ0osTUFBTTtBQUFBLElBQ04sYUFBYTtBQUFBLElBQ2IsY0FBYztBQUFBLElBQ2QsZ0JBQWdCO0FBQUEsSUFDaEIsWUFBWTtBQUFBLElBQ1osWUFBWTtBQUFBLElBQ1osaUJBQWlCO0FBQUEsSUFDakIsb0JBQW9CO0FBQUEsRUFDdEI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixhQUFhO0FBQUEsSUFDYixjQUFjO0FBQUEsSUFDZCxnQkFBZ0I7QUFBQSxJQUNoQixZQUFZO0FBQUEsSUFDWixZQUFZO0FBQUEsSUFDWixpQkFBaUI7QUFBQSxJQUNqQixvQkFBb0I7QUFBQSxFQUN0QjtBQUFBO0FBQUEsRUFHQTtBQUFBLElBQ0UsSUFBSTtBQUFBLElBQ0osTUFBTTtBQUFBLElBQ04sYUFBYTtBQUFBLElBQ2IsY0FBYztBQUFBLElBQ2QsZ0JBQWdCO0FBQUEsSUFDaEIsWUFBWTtBQUFBLElBQ1osWUFBWTtBQUFBLElBQ1osaUJBQWlCO0FBQUEsSUFDakIsb0JBQW9CO0FBQUEsRUFDdEI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixhQUFhO0FBQUEsSUFDYixjQUFjO0FBQUEsSUFDZCxnQkFBZ0I7QUFBQSxJQUNoQixZQUFZO0FBQUEsSUFDWixZQUFZO0FBQUEsSUFDWixpQkFBaUI7QUFBQSxJQUNqQixvQkFBb0I7QUFBQSxFQUN0QjtBQUFBO0FBQUEsRUFHQTtBQUFBLElBQ0UsSUFBSTtBQUFBLElBQ0osTUFBTTtBQUFBLElBQ04sYUFBYTtBQUFBLElBQ2IsY0FBYztBQUFBLElBQ2QsZ0JBQWdCO0FBQUEsSUFDaEIsWUFBWTtBQUFBLElBQ1osWUFBWTtBQUFBLElBQ1osaUJBQWlCO0FBQUEsSUFDakIsb0JBQW9CO0FBQUEsRUFDdEI7QUFBQSxFQUNBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixhQUFhO0FBQUEsSUFDYixjQUFjO0FBQUEsSUFDZCxnQkFBZ0I7QUFBQSxJQUNoQixZQUFZO0FBQUEsSUFDWixZQUFZO0FBQUEsSUFDWixpQkFBaUI7QUFBQSxJQUNqQixvQkFBb0I7QUFBQSxFQUN0QjtBQUNGO0FBRU8sU0FBUywwQkFDZCxNQUNBLFlBQ0EsZ0JBQ2U7QUFFZixNQUFJLGVBQWUsV0FBVztBQUM1QixVQUFNLGlCQUFpQixjQUFjLE9BQU8sQ0FBQyxNQUFNLEVBQUUsZUFBZSxVQUFVLEVBQUUsSUFBSSxDQUFDLE9BQU8sRUFBRSxHQUFHLEVBQUUsRUFBRTtBQUVyRyxVQUFNLFFBQ0osZUFBZSxZQUNYLGNBQWMsS0FBSyxDQUFDLE1BQU0sRUFBRSxPQUFPLFVBQVUsSUFDN0MsZUFBZSxnQkFDYixjQUFjLEtBQUssQ0FBQyxNQUFNLEVBQUUsT0FBTyxVQUFVLElBQzdDLGNBQWMsS0FBSyxDQUFDLE1BQU0sRUFBRSxPQUFPLFNBQVM7QUFDcEQsUUFBSSxNQUFPLGdCQUFlLEtBQUssRUFBRSxHQUFHLE1BQU0sQ0FBQztBQUMzQyxXQUFPO0FBQUEsRUFDVDtBQUdBLFFBQU0sY0FBYyxvQkFBSSxJQUFrQixDQUFDLFdBQVcsR0FBRyxjQUFjLENBQUM7QUFDeEUsUUFBTSxPQUFPLGNBQWMsT0FBTyxDQUFDLE1BQU0sWUFBWSxJQUFJLEVBQUUsVUFBVSxDQUFDLEVBQUUsSUFBSSxDQUFDLE9BQU8sRUFBRSxHQUFHLEVBQUUsRUFBRTtBQUU3RixNQUFJLFNBQVMsU0FBUztBQUNwQixVQUFNLE9BQU8sU0FBUyxnQkFBZ0IsR0FBRyxFQUFFLEtBQUs7QUFDaEQsVUFBTSxNQUFNLFdBQVcsSUFBSTtBQUMzQixhQUFTLElBQUksS0FBSyxTQUFTLEdBQUcsSUFBSSxHQUFHLEtBQUs7QUFDeEMsWUFBTSxJQUFJLEtBQUssTUFBTSxJQUFJLEtBQUssSUFBSSxFQUFFO0FBQ3BDLE9BQUMsS0FBSyxDQUFDLEdBQUcsS0FBSyxDQUFDLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxHQUFHLEtBQUssQ0FBQyxDQUFDO0FBQUEsSUFDeEM7QUFDQSxVQUFNLG1CQUFtQixLQUFLLFVBQVUsQ0FBQyxNQUFNLEVBQUUsaUJBQWlCLFVBQVU7QUFDNUUsUUFBSSxtQkFBbUIsR0FBRztBQUN4QixPQUFDLEtBQUssQ0FBQyxHQUFHLEtBQUssZ0JBQWdCLENBQUMsSUFBSSxDQUFDLEtBQUssZ0JBQWdCLEdBQUcsS0FBSyxDQUFDLENBQUM7QUFBQSxJQUN0RTtBQUNBLFdBQU8sS0FBSyxNQUFNLEdBQUcsQ0FBQztBQUFBLEVBQ3hCO0FBRUEsTUFBSSxTQUFTLGFBQWE7QUFDeEIsV0FBTyxLQUFLLE1BQU0sR0FBRyxDQUFDLEVBQUUsSUFBSSxDQUFDLE9BQU87QUFBQSxNQUNsQyxHQUFHO0FBQUEsTUFDSCxZQUFZLEtBQUssTUFBTSxFQUFFLGFBQWEsSUFBSTtBQUFBLE1BQzFDLGlCQUFpQixFQUFFLGtCQUFrQixJQUFJLEtBQUssTUFBTSxFQUFFLGtCQUFrQixJQUFJLElBQUk7QUFBQSxNQUNoRixvQkFBb0IsRUFBRSxxQkFBcUIsSUFBSSxLQUFLLE1BQU0sRUFBRSxxQkFBcUIsSUFBSSxJQUFJO0FBQUEsSUFDM0YsRUFBRTtBQUFBLEVBQ0o7QUFHQSxRQUFNLGNBQWMsS0FBSyxPQUFPLENBQUMsTUFBTSxFQUFFLGVBQWUsU0FBUztBQUNqRSxRQUFNLFNBQVMsS0FBSyxPQUFPLENBQUMsTUFBTSxFQUFFLGVBQWUsU0FBUyxFQUFFLE1BQU0sR0FBRyxDQUFDO0FBQ3hFLFNBQU8sQ0FBQyxHQUFHLGFBQWEsR0FBRyxNQUFNO0FBQ25DO0FBRU8sU0FBUyxpQkFBaUIsWUFBMEU7QUFDekcsTUFBSSxlQUFlLFdBQVc7QUFDNUIsV0FBTyxFQUFFLEtBQUssUUFBUSxRQUFRLFVBQVUsS0FBSyxRQUFRLFFBQVEsU0FBUztBQUFBLEVBQ3hFO0FBQ0EsTUFBSSxlQUFlLGVBQWU7QUFDaEMsV0FBTyxFQUFFLEtBQUssUUFBUSxZQUFZLFVBQVUsS0FBSyxRQUFRLFlBQVksU0FBUztBQUFBLEVBQ2hGO0FBQ0EsTUFBSSxlQUFlLGNBQWM7QUFDL0IsV0FBTyxFQUFFLEtBQUssUUFBUSxXQUFXLFVBQVUsS0FBSyxRQUFRLFdBQVcsU0FBUztBQUFBLEVBQzlFO0FBQ0EsU0FBTyxFQUFFLEtBQUssUUFBUSxTQUFTLFVBQVUsS0FBSyxRQUFRLFNBQVMsU0FBUztBQUMxRTs7O0FDdlFPLElBQU0sY0FBTixNQUFrQjtBQUFBLEVBQ2YsTUFBMkI7QUFBQSxFQUMzQixhQUE4QjtBQUFBLEVBQzlCLFFBQWlDO0FBQUEsRUFDakMsWUFBZ0Q7QUFBQSxFQUNoRCxVQUEyQjtBQUFBLEVBQzNCLFVBQWlDO0FBQUEsRUFDakMsV0FBNEI7QUFBQSxFQUM1QixZQUEwQztBQUFBLEVBQzFDLFdBQTRCO0FBQUEsRUFDNUIsYUFBYSxvQkFBSSxJQUEwQjtBQUFBLEVBQzNDLFdBQVc7QUFBQSxFQUNYLFFBQVE7QUFBQSxFQUNSLGlCQUF1QztBQUFBLEVBRS9DLFlBQVksZUFBZSxPQUFPO0FBQ2hDLFNBQUssUUFBUTtBQUFBLEVBQ2Y7QUFBQSxFQUVPLFVBQW1CO0FBQ3hCLFdBQU8sS0FBSztBQUFBLEVBQ2Q7QUFBQSxFQUVPLFNBQVMsTUFBcUI7QUFDbkMsU0FBSyxRQUFRO0FBQ2IsUUFBSSxLQUFLLGNBQWMsS0FBSyxLQUFLO0FBQy9CLFdBQUssV0FBVyxLQUFLLGdCQUFnQixPQUFPLElBQUksR0FBRyxLQUFLLElBQUksYUFBYSxJQUFJO0FBQUEsSUFDL0U7QUFDQSxRQUFJLEtBQUssT0FBTztBQUNkLFdBQUssTUFBTSxRQUFRO0FBQUEsSUFDckI7QUFBQSxFQUNGO0FBQUEsRUFFTyxhQUFzQjtBQUMzQixTQUFLLFNBQVMsQ0FBQyxLQUFLLEtBQUs7QUFDekIsV0FBTyxLQUFLO0FBQUEsRUFDZDtBQUFBLEVBRU8sU0FBZTtBQUNwQixRQUFJLEtBQUssVUFBVTtBQUNqQixVQUFJLEtBQUssT0FBTyxLQUFLLElBQUksVUFBVSxhQUFhO0FBQzlDLGFBQUssS0FBSyxJQUFJLE9BQU87QUFBQSxNQUN2QjtBQUNBLFVBQUksS0FBSyxTQUFTLEtBQUssTUFBTSxVQUFVLENBQUMsS0FBSyxPQUFPO0FBQ2xELGFBQUssS0FBSyxNQUFNLEtBQUssRUFBRSxNQUFNLE1BQU07QUFBQSxRQUFDLENBQUM7QUFBQSxNQUN2QztBQUNBO0FBQUEsSUFDRjtBQUNBLFNBQUssV0FBVztBQUVoQixVQUFNLFdBQVcsT0FBTyxnQkFBaUIsT0FBa0U7QUFDM0csUUFBSSxDQUFDLFNBQVU7QUFFZixTQUFLLE1BQU0sSUFBSSxTQUFTO0FBQ3hCLFNBQUssYUFBYSxLQUFLLElBQUksV0FBVztBQUN0QyxTQUFLLFdBQVcsS0FBSyxRQUFRLEtBQUssUUFBUSxJQUFJO0FBQzlDLFNBQUssV0FBVyxRQUFRLEtBQUssSUFBSSxXQUFXO0FBRzVDLFNBQUssUUFBUSxJQUFJLE1BQU0sK0JBQStCO0FBQ3RELFNBQUssTUFBTSxPQUFPO0FBQ2xCLFNBQUssTUFBTSxTQUFTO0FBQ3BCLFNBQUssTUFBTSxRQUFRLEtBQUs7QUFDeEIsUUFBSTtBQUNGLFdBQUssWUFBWSxLQUFLLElBQUkseUJBQXlCLEtBQUssS0FBSztBQUM3RCxXQUFLLFVBQVUsS0FBSyxJQUFJLFdBQVc7QUFDbkMsV0FBSyxRQUFRLEtBQUssUUFBUTtBQUMxQixXQUFLLFVBQVUsUUFBUSxLQUFLLE9BQU87QUFDbkMsV0FBSyxRQUFRLFFBQVEsS0FBSyxVQUFVO0FBQUEsSUFDdEMsUUFBUTtBQUFBLElBRVI7QUFDQSxTQUFLLEtBQUssTUFBTSxLQUFLLEVBQUUsTUFBTSxNQUFNO0FBQUEsSUFBQyxDQUFDO0FBR3JDLFNBQUssVUFBVSxLQUFLLElBQUksaUJBQWlCO0FBQ3pDLFNBQUssUUFBUSxPQUFPO0FBQ3BCLFNBQUssUUFBUSxVQUFVLFFBQVE7QUFDL0IsVUFBTSxhQUFhLEtBQUssSUFBSSxtQkFBbUI7QUFDL0MsZUFBVyxPQUFPO0FBQ2xCLGVBQVcsVUFBVSxRQUFRO0FBQzdCLFNBQUssV0FBVyxLQUFLLElBQUksV0FBVztBQUNwQyxTQUFLLFNBQVMsS0FBSyxRQUFRO0FBQzNCLFNBQUssUUFBUSxRQUFRLFVBQVU7QUFDL0IsZUFBVyxRQUFRLEtBQUssUUFBUTtBQUNoQyxTQUFLLFNBQVMsUUFBUSxLQUFLLFVBQVU7QUFDckMsU0FBSyxRQUFRLE1BQU07QUFHbkIsVUFBTSxXQUFXLEtBQUssSUFBSSxhQUFhO0FBQ3ZDLFVBQU0sV0FBVyxLQUFLLElBQUksYUFBYSxHQUFHLFVBQVUsS0FBSyxJQUFJLFVBQVU7QUFDdkUsVUFBTSxPQUFPLFNBQVMsZUFBZSxDQUFDO0FBQ3RDLGFBQVMsSUFBSSxHQUFHLElBQUksVUFBVSxLQUFLO0FBQ2pDLFdBQUssQ0FBQyxLQUFLLEtBQUssT0FBTyxJQUFJLElBQUksS0FBSztBQUFBLElBQ3RDO0FBQ0EsU0FBSyxZQUFZLEtBQUssSUFBSSxtQkFBbUI7QUFDN0MsU0FBSyxVQUFVLFNBQVM7QUFDeEIsU0FBSyxVQUFVLE9BQU87QUFDdEIsVUFBTSxhQUFhLEtBQUssSUFBSSxtQkFBbUI7QUFDL0MsZUFBVyxPQUFPO0FBQ2xCLGVBQVcsVUFBVSxRQUFRO0FBQzdCLGVBQVcsRUFBRSxRQUFRO0FBQ3JCLFNBQUssV0FBVyxLQUFLLElBQUksV0FBVztBQUNwQyxTQUFLLFNBQVMsS0FBSyxRQUFRO0FBQzNCLFNBQUssVUFBVSxRQUFRLFVBQVU7QUFDakMsZUFBVyxRQUFRLEtBQUssUUFBUTtBQUNoQyxTQUFLLFNBQVMsUUFBUSxLQUFLLFVBQVU7QUFDckMsU0FBSyxVQUFVLE1BQU07QUFFckIsU0FBSyxpQkFBaUIsS0FBSyxXQUFXO0FBQUEsRUFDeEM7QUFBQSxFQUVBLE1BQWMsYUFBNEI7QUFDeEMsUUFBSSxDQUFDLEtBQUssSUFBSztBQUNmLFVBQU0sUUFBaUM7QUFBQSxNQUNyQyxPQUFPO0FBQUEsTUFDUCxRQUFRO0FBQUEsTUFDUixTQUFTO0FBQUEsTUFDVCxPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixNQUFNO0FBQUEsSUFDUjtBQUNBLFVBQU0sUUFBUTtBQUFBLE1BQ1gsT0FBTyxLQUFLLEtBQUssRUFBZ0IsSUFBSSxPQUFPLFNBQVM7QUFDcEQsWUFBSTtBQUNGLGdCQUFNLE9BQU8sTUFBTSxNQUFNLE1BQU0sSUFBSSxDQUFDO0FBQ3BDLGNBQUksQ0FBQyxLQUFLLEdBQUk7QUFDZCxnQkFBTSxNQUFNLE1BQU0sS0FBSyxZQUFZO0FBQ25DLGNBQUksS0FBSyxLQUFLO0FBQ1osa0JBQU0sTUFBTSxNQUFNLEtBQUssSUFBSSxnQkFBZ0IsR0FBRztBQUM5QyxpQkFBSyxXQUFXLElBQUksTUFBTSxHQUFHO0FBQUEsVUFDL0I7QUFBQSxRQUNGLFFBQVE7QUFBQSxRQUVSO0FBQUEsTUFDRixDQUFDO0FBQUEsSUFDSDtBQUFBLEVBQ0Y7QUFBQSxFQUVPLFFBQVEsTUFBZSxTQUFTLE1BQVk7QUFDakQsUUFBSSxLQUFLLFNBQVMsQ0FBQyxLQUFLLE9BQU8sQ0FBQyxLQUFLLFdBQVk7QUFDakQsVUFBTSxNQUFNLEtBQUssV0FBVyxJQUFJLElBQUk7QUFDcEMsUUFBSSxDQUFDLEtBQUs7QUFDUixXQUFLLEtBQUs7QUFDVjtBQUFBLElBQ0Y7QUFDQSxVQUFNLE1BQU0sS0FBSyxJQUFJLG1CQUFtQjtBQUN4QyxRQUFJLFNBQVM7QUFDYixVQUFNLElBQUksS0FBSyxJQUFJLFdBQVc7QUFDOUIsTUFBRSxLQUFLLFFBQVE7QUFDZixRQUFJLFFBQVEsQ0FBQztBQUNiLE1BQUUsUUFBUSxLQUFLLFVBQVU7QUFDekIsUUFBSSxNQUFNO0FBQUEsRUFDWjtBQUFBLEVBRU8sZUFBZSxVQUFtQixZQUFvQixZQUFxQixRQUFpQixRQUF1QjtBQUN4SCxRQUFJLENBQUMsS0FBSyxPQUFPLENBQUMsS0FBSyxXQUFXLENBQUMsS0FBSyxZQUFZLENBQUMsS0FBSyxTQUFVO0FBQ3BFLFVBQU0sTUFBTSxLQUFLLElBQUk7QUFDckIsVUFBTSxpQkFBaUIsV0FBWSxRQUFRLGFBQWEsU0FBUyxhQUFhLE9BQU8sS0FBTTtBQUMzRixVQUFNLGlCQUFpQixLQUFLLGFBQWEsTUFBTSxhQUFhLEtBQUs7QUFDakUsU0FBSyxTQUFTLEtBQUssZ0JBQWdCLGdCQUFnQixLQUFLLElBQUk7QUFDNUQsU0FBSyxRQUFRLFVBQVUsZ0JBQWdCLGdCQUFnQixLQUFLLElBQUk7QUFFaEUsVUFBTSxZQUFZLFlBQWEsU0FBUyxPQUFPLE1BQU0sU0FBUyxPQUFPLEtBQU07QUFDM0UsU0FBSyxTQUFTLEtBQUssZ0JBQWdCLFdBQVcsS0FBSyxJQUFJO0FBQUEsRUFDekQ7QUFDRjs7O0FDeEtBLFlBQVksV0FBVztBQWtEaEIsSUFBTSxtQkFBTixNQUF1QjtBQUFBLEVBQ1osT0FBTyxJQUFVLFlBQU07QUFBQSxFQUN0QixhQUFhLElBQVUsWUFBTTtBQUFBLEVBQ3RDLFlBQW1DO0FBQUEsRUFDbkMsWUFBbUM7QUFBQSxFQUVwQyxNQUFNLElBQVUsY0FBUSxHQUFHLE1BQU0sRUFBRTtBQUFBLEVBQ25DLE1BQU0sSUFBVSxjQUFRLEdBQUcsR0FBRyxDQUFDO0FBQUEsRUFDL0IsTUFBTTtBQUFBO0FBQUEsRUFDTixRQUFRO0FBQUEsRUFDUixjQUFjO0FBQUE7QUFBQSxFQUNkLGFBQWE7QUFBQSxFQUVaLFNBQVM7QUFBQSxFQUNULGNBQWMsSUFBVSxjQUFRLEdBQUcsTUFBTSxFQUFFO0FBQUEsRUFDM0MsY0FBYztBQUFBLEVBQ2QsZUFBZTtBQUFBLEVBQ2Ysa0JBQWtCO0FBQUEsRUFDbEIsY0FBYztBQUFBLEVBQ2QsWUFBWTtBQUFBLEVBQ1osYUFBYTtBQUFBLEVBQ2Isa0JBQWtCO0FBQUE7QUFBQSxFQUdsQixTQUFTLElBQVUsY0FBUSxHQUFHLElBQUksRUFBRTtBQUFBLEVBQ3BDLFVBQVUsSUFBVSxjQUFRLEdBQUcsSUFBSSxFQUFFO0FBQUEsRUFFN0MsWUFBWSxjQUEyQjtBQUNyQyxTQUFLLFdBQVcsSUFBSSxZQUFZO0FBQ2hDLFNBQUssS0FBSyxJQUFJLEtBQUssVUFBVTtBQUM3QixTQUFLLFlBQVksYUFBYSxnQkFBZ0IsV0FBVyxLQUFLO0FBQzlELFNBQUssWUFBWSxhQUFhLGdCQUFnQixXQUFXLEtBQUs7QUFDOUQsU0FBSyxjQUFjO0FBQUEsRUFDckI7QUFBQSxFQUVPLGVBQXFCO0FBQzFCLFNBQUssYUFBYSxDQUFDLEdBQUcsTUFBTSxFQUFFLEdBQUcsQ0FBQztBQUFBLEVBQ3BDO0FBQUEsRUFFTyxhQUFhLFVBQW9DLFVBQXdCO0FBQzlFLFNBQUssSUFBSSxJQUFJLFNBQVMsQ0FBQyxHQUFHLFNBQVMsQ0FBQyxHQUFHLFNBQVMsQ0FBQyxDQUFDO0FBQ2xELFNBQUssSUFBSSxJQUFJLEdBQUcsR0FBRyxDQUFDO0FBQ3BCLFNBQUssTUFBTTtBQUNYLFNBQUssU0FBUztBQUNkLFNBQUssUUFBUTtBQUNiLFNBQUssY0FBYztBQUNuQixTQUFLLGFBQWE7QUFDbEIsU0FBSyxjQUFjO0FBQ25CLFNBQUssWUFBWTtBQUNqQixTQUFLLGFBQWE7QUFDbEIsU0FBSyxZQUFZLEtBQUssS0FBSyxHQUFHO0FBQzlCLFNBQUssY0FBYyxLQUFLO0FBRXhCLFVBQU0sUUFBUSxLQUFLLElBQUksUUFBUSxJQUFJO0FBQ25DLFVBQU0sUUFBUSxLQUFLLElBQUksUUFBUSxJQUFJO0FBQ25DLFNBQUssT0FBTyxJQUFJLEtBQUssSUFBSSxJQUFJLE9BQU8sS0FBSyxJQUFJLElBQUksS0FBSyxLQUFLLElBQUksSUFBSSxLQUFLO0FBQ3hFLFNBQUssUUFBUSxJQUFJLEtBQUssSUFBSSxJQUFJLFFBQVEsS0FBSyxLQUFLLElBQUksSUFBSSxLQUFLLEtBQUssSUFBSSxJQUFJLFFBQVEsR0FBRztBQUNyRixTQUFLLGNBQWM7QUFBQSxFQUNyQjtBQUFBLEVBRU8sYUFBYSxHQUFrQixLQUFtQjtBQUN2RCxTQUFLLFlBQVksS0FBSyxDQUFDO0FBQ3ZCLFNBQUssWUFBWSxLQUFLO0FBQ3RCLFNBQUssY0FBYztBQUFBLEVBQ3JCO0FBQUEsRUFFTyxxQkFBMkI7QUFDaEMsU0FBSyxJQUFJLEtBQUssS0FBSyxXQUFXO0FBQzlCLFNBQUssSUFBSSxJQUFJLEdBQUcsR0FBRyxDQUFDO0FBQ3BCLFNBQUssTUFBTSxLQUFLO0FBQ2hCLFNBQUssU0FBUztBQUNkLFNBQUssUUFBUTtBQUNiLFNBQUssY0FBYztBQUFBLEVBQ3JCO0FBQUEsRUFFTyxTQUFTLFdBQWdDO0FBQzlDLFNBQUssSUFBSSxJQUFJLFVBQVUsR0FBRyxVQUFVLElBQUksS0FBSyxVQUFVLElBQUksR0FBRztBQUM5RCxTQUFLLElBQUksSUFBSSxHQUFHLEdBQUcsQ0FBQztBQUNwQixTQUFLLFFBQVE7QUFDYixTQUFLLGNBQWM7QUFBQSxFQUNyQjtBQUFBLEVBRU8sS0FDTCxJQUNBLE9BQ0EsU0FDQSxLQUNBLGVBQ0EsY0FDQSxpQkFDQSxtQkFDa0I7QUFDbEIsU0FBSyxlQUFlLEtBQUssSUFBSSxHQUFHLEtBQUssZUFBZSxFQUFFO0FBQ3RELFNBQUssa0JBQWtCLEtBQUssSUFBSSxHQUFHLEtBQUssa0JBQWtCLEVBQUU7QUFFNUQsUUFBSSxZQUFZO0FBQ2hCLFFBQUksTUFBTSxnQkFBZ0I7QUFDeEIsV0FBSyxtQkFBbUI7QUFDeEIsa0JBQVk7QUFBQSxJQUNkO0FBRUEsVUFBTSxhQUFhLFlBQVksVUFBVSxNQUFNO0FBQy9DLFVBQU0sZUFBZSxZQUFZLFlBQVksT0FBTztBQUNwRCxVQUFNLGdCQUFnQixrQkFBa0IsT0FBTztBQUcvQyxVQUFNLGFBQWEsTUFBTSxTQUFTLEtBQUssY0FBYztBQUNyRCxTQUFLLGFBQWE7QUFDbEIsVUFBTSxlQUFlLEtBQUssY0FBYyxDQUFDLEtBQUs7QUFDOUMsU0FBSyxjQUFjLEtBQUs7QUFDeEIsUUFBSSxLQUFLLFlBQVk7QUFDbkIsV0FBSyxjQUFjLEtBQUssSUFBSSxHQUFHLEtBQUssY0FBYyxNQUFNLGtCQUFrQixLQUFLLEdBQUc7QUFBQSxJQUNwRixPQUFPO0FBQ0wsV0FBSyxjQUFjLEtBQUssSUFBSSxLQUFLLEtBQUssY0FBYyxNQUFNLFlBQVksVUFBVSxLQUFLLEdBQUc7QUFBQSxJQUMxRjtBQUdBLFVBQU0sYUFBYSxpQkFBaUI7QUFDcEMsVUFBTSxXQUFXLGFBQWEsT0FBTztBQUNyQyxVQUFNLGVBQWUsQ0FBQyxNQUFNLE9BQU87QUFDbkMsVUFBTSxvQkFBb0IsYUFBYSxNQUFNO0FBQzdDLFNBQUssV0FBVyxlQUFlLEtBQUssVUFBVSxLQUFLLElBQUksR0FBRyxLQUFLLGlCQUFpQjtBQUNoRixTQUFLLE9BQU8sS0FBSyxTQUFTO0FBRzFCLFVBQU0sWUFBWSxLQUFLLGFBQWEsS0FBSyxhQUFhLE1BQU07QUFDNUQsVUFBTSxXQUFXO0FBQ2pCLFFBQUksY0FBYyxNQUFNO0FBQ3hCLFFBQUksTUFBTSxVQUFVLE1BQU07QUFDeEIsb0JBQWMsS0FBSyxNQUFNLFVBQVU7QUFBQSxJQUNyQyxXQUFXLE1BQU0sVUFBVSxPQUFPO0FBQ2hDLG9CQUFjLElBQUksTUFBTTtBQUFBLElBQzFCO0FBQ0EsUUFBSSxLQUFLLFlBQVk7QUFDbkIsb0JBQWM7QUFBQSxJQUNoQjtBQUNBLFNBQUssVUFBVSxjQUFjLEtBQUssU0FBUyxLQUFLLElBQUksR0FBRyxLQUFLLEdBQUc7QUFDL0QsU0FBSyxRQUFRLEtBQUssSUFBSSxVQUFVLEtBQUssSUFBSSxVQUFVLEtBQUssS0FBSyxDQUFDO0FBRTlELFVBQU0sT0FBTyxDQUFDLEtBQUssSUFBSSxLQUFLLEdBQUc7QUFDL0IsVUFBTSxPQUFPLENBQUMsS0FBSyxJQUFJLEtBQUssR0FBRztBQUUvQixVQUFNLFlBQVksT0FBTyxLQUFLO0FBQzlCLFVBQU0sWUFBWSxPQUFPLEtBQUs7QUFDOUIsVUFBTSxZQUFZLE1BQU0sVUFBVSxhQUFhLE9BQU87QUFFdEQsVUFBTSxnQkFBZ0IsYUFBYSxNQUFNO0FBQ3pDLFNBQUssSUFBSSxNQUFNLFlBQVksS0FBSyxJQUFJLEtBQUssS0FBSyxJQUFJLEdBQUcsS0FBSyxhQUFhO0FBQ3ZFLFNBQUssSUFBSSxNQUFNLFlBQVksS0FBSyxJQUFJLEtBQUssS0FBSyxJQUFJLEdBQUcsS0FBSyxhQUFhO0FBQ3ZFLFNBQUssSUFBSSxNQUFNLFlBQVksS0FBSyxJQUFJLEtBQUssS0FBSyxJQUFJLEdBQUcsS0FBSyxHQUFHO0FBRzdELFFBQUksU0FBUztBQUNiLFFBQUksaUJBQWlCO0FBQ3JCLGVBQVcsTUFBTSxJQUFJLFdBQVc7QUFDOUIsWUFBTSxNQUFNLEdBQUcsSUFBSSxNQUFNLEVBQUUsSUFBSSxHQUFHLEtBQUs7QUFDdkMsWUFBTSxRQUFRLElBQUksU0FBUztBQUMzQixZQUFNLElBQUksS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLE1BQU0sRUFBRSxJQUFJLEdBQUcsS0FBSyxFQUFFLElBQUksR0FBRyxJQUFJLEtBQUssSUFBSSxPQUFPLElBQUssQ0FBQyxDQUFDO0FBQ25HLFlBQU0sVUFBVSxHQUFHLE1BQU0sTUFBTSxFQUFFLGdCQUFnQixLQUFLLENBQUM7QUFDdkQsVUFBSSxLQUFLLElBQUksV0FBVyxPQUFPLEtBQUssR0FBRyxRQUFRO0FBQzdDLGlCQUFTO0FBQ1QsWUFBSSxHQUFHLFdBQVksa0JBQWlCO0FBQ3BDLGFBQUssSUFBSSxnQkFBZ0IsR0FBRyxLQUFLLEdBQUcsV0FBVyxLQUFLLElBQUk7QUFBQSxNQUMxRDtBQUFBLElBQ0Y7QUFHQSxRQUFJLGNBQWM7QUFDbEIsUUFBSSxzQkFBc0I7QUFDMUIsZUFBVyxNQUFNLElBQUksWUFBWTtBQUMvQixVQUFJLEtBQUssSUFBSSxXQUFXLEdBQUcsTUFBTSxLQUFLLEdBQUcsUUFBUTtBQUMvQyxZQUFJLG1CQUFtQjtBQUNyQixnQ0FBc0I7QUFBQSxRQUN4QixPQUFPO0FBQ0wsd0JBQWM7QUFDZCxlQUFLLElBQUksZ0JBQWdCLEdBQUcsU0FBUyxHQUFHLFdBQVcsS0FBSyxHQUFHO0FBQUEsUUFDN0Q7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUdBLFFBQUksZUFBZTtBQUNuQixlQUFXLE1BQU0sSUFBSSxhQUFhO0FBQ2hDLFlBQU0sUUFBUSxLQUFLLE1BQU0sS0FBSyxJQUFJLElBQUksR0FBRyxPQUFPLEdBQUcsS0FBSyxJQUFJLElBQUksR0FBRyxPQUFPLENBQUM7QUFDM0UsVUFBSSxRQUFRLEdBQUcsVUFBVSxLQUFLLElBQUksS0FBSyxJQUFJLElBQUksR0FBRyxPQUFPLENBQUMsSUFBSSxJQUFJO0FBQ2hFLHVCQUFlO0FBQ2YsaUJBQVM7QUFDVCxhQUFLLElBQUksS0FBSyxLQUFLLElBQUksR0FBRyxRQUFRLEtBQUssSUFBSSxJQUFJLEdBQUcsSUFBSSxNQUFNO0FBQzVELGFBQUssSUFBSSxLQUFLLEtBQUssSUFBSSxHQUFHLFFBQVEsS0FBSyxJQUFJLElBQUksR0FBRyxJQUFJLE1BQU07QUFDNUQsYUFBSyxJQUFJLEtBQUssS0FBSyxJQUFJLEtBQUssSUFBSSxJQUFJLElBQUksSUFBSSxJQUFNO0FBQUEsTUFDcEQ7QUFBQSxJQUNGO0FBR0EsUUFBSSxpQkFBaUI7QUFDckIsZUFBVyxNQUFNLElBQUksY0FBYztBQUNqQyxVQUFJLENBQUMsR0FBRyxPQUFRO0FBQ2hCLFVBQUksS0FBSyxJQUFJLFdBQVcsR0FBRyxNQUFNLEtBQUssR0FBRyxVQUFVLEtBQUssbUJBQW1CLEdBQUc7QUFDNUUseUJBQWlCO0FBQ2pCLGlCQUFTO0FBQ1QseUJBQWlCO0FBQ2pCLGFBQUssSUFBSSxnQkFBZ0IsR0FBRyxLQUFLLEVBQUU7QUFDbkMsYUFBSyxjQUFjLEtBQUssSUFBSSxLQUFLLEtBQUssY0FBYyxFQUFFO0FBQ3RELGFBQUssa0JBQWtCO0FBQUEsTUFDekI7QUFBQSxJQUNGO0FBR0EsUUFBSSxTQUFTO0FBQ2IsZUFBVyxNQUFNLElBQUksWUFBWTtBQUMvQixZQUFNLFFBQVEsS0FBSyxNQUFNLEtBQUssSUFBSSxJQUFJLEdBQUcsT0FBTyxHQUFHLEtBQUssSUFBSSxJQUFJLEdBQUcsT0FBTyxDQUFDO0FBQzNFLFVBQUksUUFBUSxHQUFHLFVBQVUsS0FBSyxJQUFJLElBQUksR0FBRyxPQUFPLElBQUksS0FBSyxLQUFLLElBQUksSUFBSSxHQUFHLE9BQU8sSUFBSSxJQUFJO0FBQ3RGLGlCQUFTO0FBQUEsTUFDWDtBQUFBLElBQ0Y7QUFHQSxRQUFJLGtCQUFrQjtBQUN0QixRQUFJLGVBQWU7QUFDakIsWUFBTSxTQUFTLGNBQWMsTUFBTSxFQUFFLElBQUksS0FBSyxHQUFHO0FBQ2pELFlBQU0sT0FBTyxPQUFPLE9BQU87QUFFM0IsWUFBTSxpQkFBaUIsaUJBQWlCO0FBQ3hDLFVBQUksT0FBTyxRQUFRLENBQUMsS0FBSyxlQUFlLENBQUMsa0JBQWtCLEtBQUssSUFBSSxPQUFPLElBQUksS0FBSztBQUNsRiwwQkFBa0I7QUFDbEIsY0FBTSxRQUFRLElBQUksT0FBTyxTQUFTLGlCQUFpQixNQUFNLE9BQU87QUFDaEUsYUFBSyxJQUFJLE1BQU0sT0FBTyxJQUFJLE1BQU0sS0FBSyxJQUFJLEtBQUssS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJO0FBQ25FLGFBQUssSUFBSSxPQUFPLE9BQU8sSUFBSSxPQUFPLE1BQU0sS0FBSyxJQUFJLEtBQUssS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJO0FBQzNFLGFBQUssSUFBSSxNQUFNLE9BQU8sSUFBSSxNQUFNLEtBQUssSUFBSSxLQUFLLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSTtBQUFBLE1BQ3JFO0FBQUEsSUFDRjtBQUdBLFNBQUssSUFBSSxnQkFBZ0IsS0FBSyxLQUFLLEVBQUU7QUFHckMsUUFBSSxLQUFLLElBQUksSUFBSSxLQUFLO0FBQ3BCLFdBQUssbUJBQW1CO0FBQ3hCLGtCQUFZO0FBQUEsSUFDZDtBQUNBLFNBQUssSUFBSSxJQUFJLEtBQUssSUFBSSxJQUFJLEtBQUssSUFBSSxDQUFDO0FBQ3BDLFNBQUssSUFBSSxJQUFJLEtBQUssSUFBSSxNQUFNLEtBQUssSUFBSSxLQUFLLEtBQUssSUFBSSxDQUFDLENBQUM7QUFDckQsU0FBSyxJQUFJLElBQUksS0FBSyxJQUFJLE1BQU0sS0FBSyxJQUFJLEtBQUssS0FBSyxJQUFJLENBQUMsQ0FBQztBQUdyRCxRQUFJLFdBQVc7QUFDZixRQUFJLGdCQUFxRDtBQUN6RCxVQUFNLGFBQWE7QUFFbkIsZUFBVyxNQUFNLElBQUksY0FBYztBQUNqQyxZQUFNLFFBQVEsS0FBSyxNQUFNLEtBQUssSUFBSSxJQUFJLEdBQUcsU0FBUyxLQUFLLElBQUksSUFBSSxHQUFHLE9BQU87QUFDekUsVUFBSSxRQUFRLEdBQUcsVUFBVSxLQUFLLElBQUksSUFBSSxHQUFHLE9BQU8sY0FBYyxLQUFLLElBQUksSUFBSSxHQUFHLFNBQVM7QUFDckYsYUFBSyxJQUFJLElBQUksR0FBRyxPQUFPLGFBQWE7QUFDcEMsWUFBSSxLQUFLLElBQUksSUFBSSxRQUFRLEtBQUssZ0JBQWdCLEdBQUc7QUFDL0MscUJBQVc7QUFDWCxlQUFLLGVBQWU7QUFBQSxRQUN0QjtBQUNBLGFBQUssSUFBSSxJQUFJLEtBQUssSUFBSSxLQUFLLElBQUksR0FBRyxHQUFHO0FBQUEsTUFDdkM7QUFBQSxJQUNGO0FBRUEsZUFBVyxPQUFPLElBQUksV0FBVztBQUMvQixZQUFNLE9BQU8sS0FBSyxJQUFJLE1BQU0sRUFBRSxJQUFJLElBQUksTUFBTTtBQUM1QyxZQUFNLElBQUksS0FBSyxPQUFPO0FBQ3RCLFlBQU0sT0FBTyxJQUFJLFNBQVM7QUFDMUIsVUFBSSxJQUFJLFFBQVEsSUFBSSxNQUFPO0FBQ3pCLGFBQUssYUFBYSxDQUFDO0FBQ25CLGFBQUssSUFBSSxLQUFLLElBQUksTUFBTSxFQUFFLGdCQUFnQixNQUFNLE9BQU8sSUFBSTtBQUMzRCxhQUFLLElBQUksZ0JBQWdCLE1BQU0sR0FBRztBQUNsQyxhQUFLLElBQUksSUFBSSxLQUFLLElBQUksS0FBSyxJQUFJLEdBQUcsR0FBRztBQUNyQyxZQUFJLEtBQUssZ0JBQWdCLEdBQUc7QUFDMUIscUJBQVc7QUFDWCxlQUFLLGVBQWU7QUFBQSxRQUN0QjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBR0EsZUFBVyxNQUFNLElBQUksU0FBUztBQUM1QixZQUFNLE9BQU8sS0FBSyxJQUFJLE1BQU0sRUFBRSxJQUFJLEdBQUcsR0FBRztBQUN4QyxZQUFNLElBQUksS0FBSyxPQUFPO0FBQ3RCLFlBQU0sT0FBTyxHQUFHLFNBQVM7QUFDekIsVUFBSSxJQUFJLFFBQVEsSUFBSSxNQUFPO0FBQ3pCLGFBQUssYUFBYSxDQUFDO0FBQ25CLGFBQUssSUFBSSxLQUFLLEdBQUcsR0FBRyxFQUFFLGdCQUFnQixNQUFNLE9BQU8sR0FBRztBQUN0RCxhQUFLLElBQUksZ0JBQWdCLE1BQU0sR0FBRyxTQUFTLGNBQWMsS0FBTyxJQUFJO0FBQ3BFLGFBQUssSUFBSSxJQUFJLEtBQUssSUFBSSxLQUFLLElBQUksR0FBRyxHQUFHO0FBQ3JDLFlBQUksS0FBSyxnQkFBZ0IsR0FBRztBQUMxQixxQkFBVztBQUNYLDBCQUFnQixHQUFHO0FBQ25CLGVBQUssZUFBZTtBQUFBLFFBQ3RCO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFHQSxVQUFNLGFBQWEsQ0FBQyxNQUFNLFFBQVEsYUFBYSxPQUFPO0FBQ3RELFVBQU0sY0FBYyxNQUFNLFNBQVMsUUFBUSxLQUFLLGFBQWEsUUFBUTtBQUNyRSxTQUFLLGNBQWMsYUFBYSxLQUFLLGFBQWEsS0FBSyxJQUFJLEdBQUcsS0FBSyxHQUFHO0FBQ3RFLFNBQUssZUFBZSxjQUFjLEtBQUssY0FBYyxLQUFLLElBQUksR0FBRyxLQUFLLEdBQUc7QUFFekUsU0FBSyxtQkFBbUIsTUFBTSxLQUFLLGFBQWEsS0FBSyxLQUFLLEtBQUssSUFBSSxLQUFLLEtBQUssSUFBSTtBQUNqRixRQUFJLEtBQUssV0FBVztBQUNsQixXQUFLLFVBQVUsU0FBUyxLQUFLLE1BQU0sS0FBSyxhQUFhLEtBQUssS0FBSyxLQUFLLElBQUksS0FBSyxLQUFLLElBQUk7QUFDdEYsWUFBTSxTQUFTLElBQUksS0FBSyxJQUFJLEtBQUssZUFBZSxJQUFJO0FBQ3BELFdBQUssVUFBVSxNQUFNLElBQUksUUFBUSxJQUFJLEtBQUssS0FBSyxNQUFNLEdBQUcsQ0FBQztBQUFBLElBQzNEO0FBQ0EsUUFBSSxLQUFLLFdBQVc7QUFDbEIsV0FBSyxVQUFVLFNBQVMsSUFBSSxLQUFLLElBQUksS0FBSyxrQkFBa0IsSUFBSSxJQUFJO0FBQUEsSUFDdEU7QUFFQSxTQUFLLGNBQWM7QUFFbkIsV0FBTztBQUFBLE1BQ0w7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0EsZUFBZSxLQUFLLElBQUksT0FBTztBQUFBLE1BQy9CLGVBQWUsS0FBSyxJQUFJO0FBQUEsSUFDMUI7QUFBQSxFQUNGO0FBQUEsRUFFTyxtQkFBbUIsSUFBWSxTQUF1QjtBQUMzRCxTQUFLLElBQUksSUFBSSxLQUFLLElBQUksVUFBVSxJQUFJLElBQUksSUFBSSxPQUFPLEtBQUssSUFBSSxVQUFVLEdBQUcsSUFBSSxLQUFLLEtBQUssS0FBSyxJQUFJLFVBQVUsSUFBSSxJQUFJLEVBQUU7QUFDcEgsU0FBSyxNQUFNLENBQUMsVUFBVSxPQUFPLEtBQUssS0FBSztBQUN2QyxTQUFLLFlBQVk7QUFDakIsU0FBSyxhQUFhLEtBQUssSUFBSSxVQUFVLEdBQUcsSUFBSTtBQUM1QyxRQUFJLEtBQUssV0FBVztBQUNsQixXQUFLLFVBQVUsU0FBUyxLQUFLLEtBQUs7QUFBQSxJQUNwQztBQUNBLFFBQUksS0FBSyxXQUFXO0FBQ2xCLFdBQUssVUFBVSxTQUFTLElBQUksS0FBSyxJQUFJLFVBQVUsR0FBRyxJQUFJO0FBQUEsSUFDeEQ7QUFDQSxTQUFLLGNBQWM7QUFBQSxFQUNyQjtBQUFBLEVBRU8sYUFBYSxRQUFpQyxJQUFZLFNBQWtCLFNBQXVCO0FBQ3hHLFFBQUksU0FBUztBQUNYLFlBQU1DLGNBQWEsSUFBVSxjQUFRLEtBQUssSUFBSSxJQUFJLElBQUksS0FBSyxJQUFJLElBQUksS0FBSyxLQUFLLElBQUksSUFBSSxFQUFFO0FBQ3ZGLFlBQU1DLGVBQWMsSUFBVSxjQUFRLEdBQUcsR0FBRyxNQUFNLEtBQUssSUFBSSxVQUFVLEdBQUcsSUFBSSxDQUFDO0FBQzdFLFdBQUssT0FBTyxLQUFLRCxhQUFZLEtBQUssSUFBSSxHQUFHLEtBQUssQ0FBRyxDQUFDO0FBQ2xELFdBQUssUUFBUSxLQUFLQyxjQUFhLEtBQUssSUFBSSxHQUFHLEtBQUssQ0FBRyxDQUFDO0FBQ3BELGFBQU8sU0FBUyxLQUFLLEtBQUssTUFBTTtBQUNoQyxhQUFPLE9BQU8sS0FBSyxPQUFPO0FBQzFCO0FBQUEsSUFDRjtBQUVBLFVBQU0sV0FBVyxLQUFLLGFBQWEsT0FBTztBQUMxQyxVQUFNLFdBQVcsS0FBSyxhQUFhLE1BQU07QUFDekMsVUFBTSxRQUFRLEtBQUssSUFBSSxLQUFLLEdBQUcsSUFBSTtBQUNuQyxVQUFNLFFBQVEsS0FBSyxJQUFJLEtBQUssR0FBRyxJQUFJO0FBRW5DLFVBQU0sYUFBYSxJQUFVLGNBQVEsS0FBSyxJQUFJLElBQUksT0FBTyxLQUFLLElBQUksSUFBSSxVQUFVLEtBQUssSUFBSSxJQUFJLEtBQUs7QUFDbEcsVUFBTSxjQUFjLElBQVU7QUFBQSxNQUM1QixLQUFLLElBQUksSUFBSSxLQUFLLElBQUksS0FBSyxHQUFHLElBQUk7QUFBQSxNQUNsQyxLQUFLLElBQUksSUFBSTtBQUFBLE1BQ2IsS0FBSyxJQUFJLElBQUksS0FBSyxJQUFJLEtBQUssR0FBRyxJQUFJO0FBQUEsSUFDcEM7QUFFQSxVQUFNLE9BQU8sS0FBSyxJQUFJLEdBQUcsS0FBSyxHQUFHO0FBQ2pDLFNBQUssT0FBTyxLQUFLLFlBQVksSUFBSTtBQUNqQyxTQUFLLFFBQVEsS0FBSyxhQUFhLEtBQUssSUFBSSxHQUFHLEtBQUssQ0FBRyxDQUFDO0FBQ3BELFdBQU8sU0FBUyxLQUFLLEtBQUssTUFBTTtBQUNoQyxXQUFPLE9BQU8sS0FBSyxPQUFPO0FBQUEsRUFDNUI7QUFBQSxFQUVRLGdCQUFzQjtBQUM1QixTQUFLLEtBQUssU0FBUyxLQUFLLEtBQUssR0FBRztBQUNoQyxTQUFLLEtBQUssU0FBUyxJQUFJLEtBQUs7QUFDNUIsU0FBSyxXQUFXLFNBQVMsSUFBSSxLQUFLO0FBQ2xDLFNBQUssV0FBVyxTQUFTLElBQUksS0FBSztBQUFBLEVBQ3BDO0FBQ0Y7OztBQ3JhQSxTQUFTLFdBQVcsS0FBcUI7QUFDdkMsU0FBTyxvQ0FBb0MsbUJBQW1CLElBQUksS0FBSyxDQUFDLENBQUM7QUFDM0U7QUFFTyxJQUFNLDJCQUEyQixXQUFXO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsQ0FPbEQ7QUFFTSxJQUFNLHdCQUE0RDtBQUFBLEVBQ3ZFLFNBQVM7QUFBQSxFQUNULE1BQU0sV0FBVztBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsQ0FRbEI7QUFBQSxFQUNDLE1BQU0sV0FBVztBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsQ0FRbEI7QUFBQSxFQUNDLE9BQU8sV0FBVztBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLENBYW5CO0FBQUEsRUFDQyxVQUFVLFdBQVc7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxDQU90QjtBQUFBLEVBQ0MsZUFBZSxXQUFXO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsQ0FPM0I7QUFBQSxFQUNDLGVBQWUsV0FBVztBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLENBTzNCO0FBQUEsRUFDQyxpQkFBaUIsV0FBVztBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxDQU03QjtBQUNEO0FBRU8sU0FBUyxtQkFBbUIsTUFBa0M7QUFDbkUsTUFBSSxLQUFLLFNBQVMsVUFBVSxFQUFHLFFBQU87QUFDdEMsTUFBSSxLQUFLLFNBQVMsZUFBZSxFQUFHLFFBQU87QUFDM0MsTUFBSSxLQUFLLFNBQVMsZUFBZSxFQUFHLFFBQU87QUFDM0MsTUFBSSxLQUFLLFNBQVMsaUJBQWlCLEVBQUcsUUFBTztBQUM3QyxNQUFJLEtBQUssU0FBUyxNQUFNLEVBQUcsUUFBTztBQUNsQyxNQUFJLEtBQUssU0FBUyxNQUFNLEVBQUcsUUFBTztBQUNsQyxNQUFJLEtBQUssU0FBUyxPQUFPLEVBQUcsUUFBTztBQUNuQyxTQUFPO0FBQ1Q7QUFFQSxJQUFNLG1CQUFtQixvQkFBSSxJQUFvQjtBQUNqRCxJQUFNLGdCQUFnQixvQkFBSSxJQUFZO0FBRXRDLGVBQWUsZ0JBQWdCLFNBQXlDO0FBQ3RFLE1BQUksaUJBQWlCLElBQUksT0FBTyxFQUFHLFFBQU8saUJBQWlCLElBQUksT0FBTztBQUN0RSxNQUFJLGNBQWMsSUFBSSxPQUFPLEVBQUcsUUFBTztBQUN2QyxNQUFJO0FBQ0YsVUFBTSxPQUFPLE1BQU0sTUFBTSxPQUFPO0FBQ2hDLFFBQUksQ0FBQyxLQUFLLElBQUk7QUFDWixvQkFBYyxJQUFJLE9BQU87QUFDekIsYUFBTztBQUFBLElBQ1Q7QUFDQSxVQUFNLE9BQU8sTUFBTSxLQUFLLEtBQUs7QUFDN0IsUUFBSSxDQUFDLEtBQUssUUFBUyxLQUFLLFFBQVEsQ0FBQyxLQUFLLEtBQUssV0FBVyxRQUFRLEdBQUk7QUFDaEUsb0JBQWMsSUFBSSxPQUFPO0FBQ3pCLGFBQU87QUFBQSxJQUNUO0FBQ0EsVUFBTSxTQUFTLElBQUksZ0JBQWdCLElBQUk7QUFDdkMscUJBQWlCLElBQUksU0FBUyxNQUFNO0FBQ3BDLFdBQU87QUFBQSxFQUNULFFBQVE7QUFDTixrQkFBYyxJQUFJLE9BQU87QUFDekIsV0FBTztBQUFBLEVBQ1Q7QUFDRjtBQUVPLFNBQVMsaUJBQ2QsS0FDQSxTQUNBLGNBQWtDLG1CQUFtQixPQUFPLEdBQ3REO0FBQ04sTUFBSSxRQUFRLFdBQVcsTUFBTSxHQUFHO0FBQzlCLFVBQU0sTUFBTSxRQUFRLE1BQU0sQ0FBQztBQUMzQixRQUFJLFFBQVEsWUFBWTtBQUN4QixRQUFJLFFBQVEsa0JBQWtCO0FBQzlCLFFBQUksVUFBVTtBQUNkLFFBQUksTUFBTSxzQkFBc0IsR0FBRyxLQUFLO0FBQ3hDO0FBQUEsRUFDRjtBQUVBLE1BQUksV0FBVztBQUNmLFFBQU0sYUFBYSxpQkFBaUIsSUFBSSxPQUFPO0FBQy9DLFFBQU0sYUFBYSxjQUFjO0FBRWpDLE1BQ0UsSUFBSSxRQUFRLGNBQWMsWUFDekIsSUFBSSxRQUFRLG9CQUFvQixPQUFRLElBQUksWUFBWSxJQUFJLGVBQWUsSUFDNUU7QUFDQTtBQUFBLEVBQ0Y7QUFDQSxNQUFJLFFBQVEsWUFBWTtBQUN4QixNQUFJLFFBQVEsa0JBQWtCO0FBRTlCLFFBQU0sZ0JBQWdCLE1BQVk7QUFDaEMsUUFBSSxJQUFJLFFBQVEsY0FBYyxXQUFXLElBQUksUUFBUSxvQkFBb0IsSUFBSztBQUM5RSxRQUFJLFFBQVEsa0JBQWtCO0FBQzlCLFFBQUksTUFBTSxzQkFBc0IsV0FBVyxLQUFLO0FBRWhELFNBQUssZ0JBQWdCLE9BQU8sRUFBRSxLQUFLLENBQUMsWUFBWTtBQUM5QyxVQUFJLFdBQVcsSUFBSSxRQUFRLGNBQWMsU0FBUztBQUNoRCxZQUFJLFVBQVU7QUFDZCxZQUFJLE1BQU07QUFBQSxNQUNaO0FBQUEsSUFDRixDQUFDO0FBQUEsRUFDSDtBQUVBLE1BQUksVUFBVTtBQUNkLE1BQUksTUFBTTtBQUNaO0FBRUEsSUFBTSxrQkFBc0MsQ0FBQztBQUV0QyxTQUFTLG9CQUEwQjtBQUN4QyxNQUFJLGdCQUFnQixTQUFTLEVBQUc7QUFDaEMsUUFBTSxVQUFvQjtBQUFBLElBQ3hCO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsRUFDRjtBQUNBLGFBQVcsUUFBUSxTQUFTO0FBQzFCLFVBQU0sTUFBTSxJQUFJLE1BQU07QUFDdEIsUUFBSSxXQUFXO0FBQ2YsUUFBSSxNQUFNO0FBQ1YsUUFBSSxTQUFTLEVBQUUsTUFBTSxNQUFNO0FBQUEsSUFBQyxDQUFDO0FBQzdCLG9CQUFnQixLQUFLLEdBQUc7QUFBQSxFQUMxQjtBQUNGO0FBb0NPLElBQU0sU0FBb0M7QUFBQSxFQUMvQyxNQUFNO0FBQUEsRUFDTixXQUFXO0FBQUEsRUFDWCxRQUFRO0FBQUEsRUFDUixPQUFPO0FBQUEsRUFDUCxRQUFRO0FBQUEsRUFDUixZQUFZO0FBQUEsRUFDWixVQUFVO0FBQUEsRUFDVixVQUFVO0FBQUEsRUFDVixXQUFXO0FBQUEsRUFDWCxNQUFNO0FBQUEsRUFDTixXQUFXO0FBQUEsRUFDWCxZQUFZO0FBQUEsRUFDWixNQUFNO0FBQUEsRUFDTixNQUFNO0FBQUEsRUFDTixPQUFPO0FBQUEsRUFDUCxNQUFNO0FBQUEsRUFDTixPQUFPO0FBQUEsRUFDUCxTQUFTO0FBQUEsRUFDVCxNQUFNO0FBQUEsRUFDTixNQUFNO0FBQUEsRUFDTixNQUFNO0FBQUEsRUFDTixNQUFNO0FBQUEsRUFDTixNQUFNO0FBQUEsRUFDTixVQUFVO0FBQUEsRUFDVixTQUFTO0FBQUEsRUFDVCxNQUFNO0FBQUEsRUFDTixNQUFNO0FBQUEsRUFDTixPQUFPO0FBQUEsRUFDUCxXQUFXO0FBQUEsRUFDWCxNQUFNO0FBQUEsRUFDTixRQUFRO0FBQUEsRUFDUixVQUFVO0FBQ1o7OztBQ2hOTyxJQUFNLFlBQU4sTUFBZ0I7QUFBQSxFQXlGckIsWUFBb0IsSUFBa0IsY0FBc0IsU0FBUztBQUFqRDtBQUNsQixTQUFLLE9BQU87QUFDWixzQkFBa0I7QUFDbEIscUJBQWlCLEtBQUssaUJBQWlCLCtCQUErQixPQUFPO0FBQzdFLHFCQUFpQixLQUFLLGNBQWMsaUNBQWlDLFNBQVM7QUFDOUUsUUFBSSxDQUFDLEtBQUssYUFBYSxhQUFhLEtBQUssR0FBRztBQUMxQyxXQUFLLGFBQWEsTUFBTTtBQUFBLElBQzFCO0FBRUEsU0FBSyxhQUFhLFlBQVksT0FBTztBQUNyQyxTQUFLLGFBQWEsWUFBWSxPQUFPO0FBQ3JDLFNBQUssU0FBUyxZQUFZLE9BQU87QUFDakMsU0FBSyxhQUFhLFlBQVksT0FBTztBQUVyQyxTQUFLLFNBQVMsaUJBQWlCLFNBQVMsTUFBTSxHQUFHLGlCQUFpQixDQUFDO0FBQ25FLFNBQUssYUFBYSxpQkFBaUIsU0FBUyxNQUFNLEdBQUcsY0FBYyxDQUFDO0FBQ3BFLFNBQUssVUFBVSxpQkFBaUIsU0FBUyxNQUFNLEdBQUcsZUFBZSxDQUFDO0FBQ2xFLFNBQUssVUFBVSxpQkFBaUIsU0FBUyxNQUFNLEdBQUcsU0FBUyxDQUFDO0FBQzVELFNBQUssV0FBVyxpQkFBaUIsU0FBUyxNQUFNLEdBQUcsY0FBYyxDQUFDO0FBRWxFLFNBQUssYUFBYSxpQkFBaUIsU0FBUyxNQUFNLEdBQUcsYUFBYSxDQUFDO0FBQ25FLFNBQUssYUFBYSxpQkFBaUIsU0FBUyxNQUFNLEdBQUcsYUFBYSxDQUFDO0FBQ25FLFNBQUssYUFBYSxpQkFBaUIsU0FBUyxNQUFNLEdBQUcsYUFBYSxDQUFDO0FBQ25FLFNBQUssYUFBYSxpQkFBaUIsU0FBUyxNQUFNLEtBQUssWUFBWSxJQUFJLENBQUM7QUFDeEUsU0FBSyxhQUFhLGlCQUFpQixTQUFTLE1BQU0sS0FBSyxZQUFZLEtBQUssQ0FBQztBQUN6RSxTQUFLLFVBQVUsaUJBQWlCLFNBQVMsTUFBTSxLQUFLLFlBQVksS0FBSyxDQUFDO0FBQ3RFLFNBQUssV0FBVyxpQkFBaUIsU0FBUyxDQUFDLE1BQU07QUFDL0MsVUFBSSxFQUFFLFdBQVcsS0FBSyxXQUFZLE1BQUssWUFBWSxLQUFLO0FBQUEsSUFDMUQsQ0FBQztBQUVELFNBQUssU0FBUyxpQkFBaUIsU0FBUyxNQUFNLEtBQUssYUFBYSxJQUFJLENBQUM7QUFDckUsU0FBSyxVQUFVLGlCQUFpQixTQUFTLE1BQU0sS0FBSyxhQUFhLEtBQUssQ0FBQztBQUN2RSxTQUFLLFdBQVcsaUJBQWlCLFNBQVMsTUFBTTtBQUM5QyxXQUFLLGFBQWEsS0FBSztBQUN2QixTQUFHLFVBQVU7QUFBQSxJQUNmLENBQUM7QUFDRCxTQUFLLGFBQWEsaUJBQWlCLFNBQVMsTUFBTSxHQUFHLGFBQWEsQ0FBQztBQUNuRSxTQUFLLGFBQWEsaUJBQWlCLFNBQVMsTUFBTSxLQUFLLFlBQVksSUFBSSxDQUFDO0FBQ3hFLFNBQUssY0FBYyxpQkFBaUIsU0FBUyxNQUFNO0FBQ2pELFdBQUssYUFBYSxLQUFLO0FBQ3ZCLFNBQUcsY0FBYztBQUFBLElBQ25CLENBQUM7QUFDRCxTQUFLLGFBQWEsaUJBQWlCLFNBQVMsQ0FBQyxNQUFNO0FBQ2pELFVBQUksRUFBRSxXQUFXLEtBQUssYUFBYyxNQUFLLGFBQWEsS0FBSztBQUFBLElBQzdELENBQUM7QUFFRCxTQUFLLFNBQVMsaUJBQWlCLFNBQVMsTUFBTSxHQUFHLGFBQWEsTUFBTSxDQUFDO0FBQ3JFLFNBQUssVUFBVSxpQkFBaUIsU0FBUyxNQUFNLEdBQUcsYUFBYSxPQUFPLENBQUM7QUFDdkUsU0FBSyxjQUFjLGlCQUFpQixTQUFTLE1BQU07QUFDakQsVUFBSSxDQUFDLEtBQUssY0FBYyxTQUFVLElBQUcsYUFBYSxXQUFXO0FBQUEsSUFDL0QsQ0FBQztBQUNELFNBQUssYUFBYSxpQkFBaUIsU0FBUyxNQUFNLEdBQUcsYUFBYSxVQUFVLENBQUM7QUFFN0UsU0FBSyxrQkFBa0I7QUFDdkIsU0FBSyxlQUFlLEtBQUs7QUFBQSxFQUMzQjtBQUFBLEVBdkRvQjtBQUFBLEVBeEZaLGNBQWMsU0FBUyxlQUFlLGNBQWM7QUFBQSxFQUNwRCxrQkFBa0IsU0FBUyxlQUFlLGtCQUFrQjtBQUFBLEVBQzVELFlBQVksU0FBUyxlQUFlLFlBQVk7QUFBQSxFQUNoRCxnQkFBZ0IsU0FBUyxlQUFlLGdCQUFnQjtBQUFBLEVBRXhELGtCQUFrQixTQUFTLGVBQWUsbUJBQW1CO0FBQUEsRUFDN0QsbUJBQW1CLFNBQVMsZUFBZSxvQkFBb0I7QUFBQSxFQUMvRCxrQkFBa0IsU0FBUyxlQUFlLG1CQUFtQjtBQUFBLEVBQzdELGVBQWUsU0FBUyxlQUFlLGVBQWU7QUFBQSxFQUN0RCxlQUFlLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxFQUN2RCxlQUFlLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxFQUN2RCxlQUFlLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxFQUN2RCxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsRUFDOUMsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLEVBQzlDLFlBQVksU0FBUyxlQUFlLFlBQVk7QUFBQSxFQUNoRCxnQkFBZ0IsU0FBUyxlQUFlLGdCQUFnQjtBQUFBLEVBQ3hELGVBQWUsU0FBUyxlQUFlLGVBQWU7QUFBQSxFQUV0RCxvQkFBb0IsU0FBUyxlQUFlLHFCQUFxQjtBQUFBLEVBQ2pFLG9CQUFvQixTQUFTLGVBQWUscUJBQXFCO0FBQUEsRUFDakUsaUJBQWlCLFNBQVMsZUFBZSxrQkFBa0I7QUFBQSxFQUMzRCxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsRUFDOUMsb0JBQW9CLFNBQVMsZUFBZSxxQkFBcUI7QUFBQSxFQUNqRSxtQkFBbUIsU0FBUyxlQUFlLG9CQUFvQjtBQUFBLEVBQy9ELGVBQWUsU0FBUyxlQUFlLGVBQWU7QUFBQSxFQUN0RCxtQkFBbUIsU0FBUyxlQUFlLG9CQUFvQjtBQUFBLEVBQy9ELGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxFQUNsRCxlQUFlLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxFQUN2RCxZQUFZLFNBQVMsZUFBZSxZQUFZO0FBQUEsRUFFaEQsZUFBZSxTQUFTLGVBQWUsZ0JBQWdCO0FBQUEsRUFDdkQsaUJBQWlCLFNBQVMsZUFBZSxrQkFBa0I7QUFBQSxFQUMzRCxjQUFjLFNBQVMsZUFBZSxjQUFjO0FBQUEsRUFDcEQsY0FBYyxTQUFTLGVBQWUsZUFBZTtBQUFBLEVBQ3JELFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxFQUM5QyxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsRUFDOUMsZ0JBQWdCLFNBQVMsZUFBZSxpQkFBaUI7QUFBQSxFQUN6RCxnQkFBZ0IsU0FBUyxlQUFlLGlCQUFpQjtBQUFBLEVBQ3pELGdCQUFnQixTQUFTLGVBQWUsaUJBQWlCO0FBQUEsRUFDekQsY0FBYyxTQUFTLGVBQWUsZUFBZTtBQUFBLEVBQ3JELGVBQWUsU0FBUyxlQUFlLGdCQUFnQjtBQUFBLEVBQ3ZELGVBQWUsU0FBUyxlQUFlLGdCQUFnQjtBQUFBLEVBQ3ZELGVBQWUsU0FBUyxlQUFlLGdCQUFnQjtBQUFBLEVBQ3ZELFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxFQUM5QyxlQUFlLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxFQUN2RCxlQUFlLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxFQUN2RCxlQUFlLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxFQUN2RCxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsRUFDOUMsZUFBZSxTQUFTLGVBQWUsZ0JBQWdCO0FBQUEsRUFDdkQsZUFBZSxTQUFTLGVBQWUsZ0JBQWdCO0FBQUEsRUFDdkQsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLEVBRTlDLGVBQWUsU0FBUyxlQUFlLGVBQWU7QUFBQSxFQUN0RCxhQUFhLFNBQVMsZUFBZSxhQUFhO0FBQUEsRUFDbEQsZUFBZSxTQUFTLGVBQWUsZ0JBQWdCO0FBQUEsRUFDdkQsWUFBWSxTQUFTLGVBQWUsWUFBWTtBQUFBLEVBQ2hELGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxFQUNsRCxlQUFlLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxFQUN2RCxlQUFlLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxFQUN2RCxnQkFBZ0IsU0FBUyxlQUFlLGlCQUFpQjtBQUFBLEVBRXpELGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxFQUNsRCxZQUFZLFNBQVMsZUFBZSxZQUFZO0FBQUEsRUFDaEQsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLEVBQzlDLGVBQWUsU0FBUyxlQUFlLGdCQUFnQjtBQUFBLEVBQ3ZELFlBQVksU0FBUyxlQUFlLGFBQWE7QUFBQSxFQUVqRCxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsRUFDOUMsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLEVBQzlDLFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxFQUM5QyxjQUFjLFNBQVMsZUFBZSxlQUFlO0FBQUEsRUFDckQsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBLEVBQzVDLGFBQWEsU0FBUyxlQUFlLGNBQWM7QUFBQSxFQUNuRCxTQUFTLFNBQVMsZUFBZSxTQUFTO0FBQUEsRUFDMUMsWUFBWSxTQUFTLGVBQWUsYUFBYTtBQUFBLEVBQ2pELFlBQVksU0FBUyxlQUFlLFlBQVk7QUFBQSxFQUNoRCxVQUFVLFNBQVMsZUFBZSxVQUFVO0FBQUEsRUFDNUMsWUFBWSxTQUFTLGVBQWUsWUFBWTtBQUFBLEVBQ2hELGFBQWEsU0FBUyxlQUFlLGNBQWM7QUFBQSxFQUVuRCxPQUFlO0FBQUEsRUFDZixRQUFRO0FBQUEsRUFDUixZQUFZO0FBQUEsRUFDWixhQUFhO0FBQUEsRUFDYixxQkFBcUI7QUFBQSxFQUNyQixpQkFBc0Q7QUFBQSxFQUN0RCxvQkFBMEM7QUFBQSxFQTJEM0MsVUFBVSxNQUFvQjtBQUNuQyxTQUFLLE9BQU87QUFDWixTQUFLLGtCQUFrQjtBQUN2QixTQUFLLGVBQWUsS0FBSyxLQUFLO0FBQzlCLFFBQUksS0FBSyxtQkFBbUI7QUFDMUIsV0FBSyxZQUFZLEtBQUssaUJBQWlCO0FBQUEsSUFDekM7QUFBQSxFQUNGO0FBQUEsRUFFUSxzQkFBOEI7QUFDcEMsVUFBTSxXQUFXLEtBQUssU0FBUyxVQUFVLFlBQVk7QUFDckQsVUFBTSxXQUFXLEtBQUssU0FBUyxPQUFPLFlBQVk7QUFDbEQsV0FBTyxHQUFHLE9BQU8sS0FBSyx3QkFBd0IsUUFBUSw0RUFBa0UsUUFBUTtBQUFBLEVBQ2xJO0FBQUEsRUFFUSxvQkFBMEI7QUFDaEMsVUFBTSxJQUFJLFdBQVcsS0FBSyxJQUFJO0FBQzlCLGFBQVMsZ0JBQWdCLE9BQU8sS0FBSyxTQUFTLFVBQVUsWUFBWTtBQUNwRSxhQUFTLFFBQVEsRUFBRTtBQUduQixVQUFNLFlBQVksS0FBSyxvQkFBb0I7QUFDM0MsU0FBSyxhQUFhLFlBQVk7QUFDOUIsU0FBSyxhQUFhLGFBQWEsY0FBYyxFQUFFLFFBQVE7QUFDdkQsU0FBSyxhQUFhLFFBQVEsRUFBRTtBQUM1QixTQUFLLGFBQWEsWUFBWTtBQUM5QixTQUFLLGFBQWEsYUFBYSxjQUFjLEVBQUUsUUFBUTtBQUN2RCxTQUFLLGFBQWEsUUFBUSxFQUFFO0FBRzVCLFNBQUssZ0JBQWdCLE1BQU0sRUFBRTtBQUM3QixTQUFLLGlCQUFpQixjQUFjLEVBQUU7QUFDdEMsU0FBSyxnQkFBZ0IsY0FBYyxFQUFFO0FBQ3JDLFNBQUssYUFBYSxZQUFZLEdBQUcsT0FBTyxJQUFJLFNBQVMsRUFBRSxPQUFPO0FBQzlELFNBQUssYUFBYSxhQUFhLGNBQWMsRUFBRSxRQUFRO0FBQ3ZELFNBQUssYUFBYSxRQUFRLEVBQUU7QUFDNUIsU0FBSyxhQUFhLGFBQWEsY0FBYyxFQUFFLFFBQVE7QUFDdkQsU0FBSyxhQUFhLFFBQVEsRUFBRTtBQUM1QixTQUFLLFNBQVMsWUFBWSxHQUFHLE9BQU8sVUFBVSxTQUFTLEVBQUUsUUFBUTtBQUVqRSxTQUFLLFNBQVMsWUFBWSxHQUFHLE9BQU8sUUFBUSxTQUFTLEVBQUUsTUFBTSxJQUFJO0FBQ2pFLFNBQUssVUFBVSxZQUFZLEdBQUcsT0FBTyxRQUFRLFNBQVMsRUFBRSxNQUFNLEtBQUs7QUFDbkUsU0FBSyxhQUFhLFlBQVksR0FBRyxPQUFPLFFBQVEsU0FBUyxFQUFFLE1BQU0sUUFBUTtBQUd6RSxTQUFLLGtCQUFrQixZQUFZLEdBQUcsT0FBTyxLQUFLLFNBQVMsRUFBRSxVQUFVO0FBQ3ZFLFNBQUssZUFBZSxjQUFjLEVBQUU7QUFDcEMsU0FBSyxrQkFBa0IsY0FBYyxFQUFFO0FBQ3ZDLFNBQUssaUJBQWlCLGNBQWMsRUFBRTtBQUN0QyxTQUFLLGFBQWEsWUFBWSxHQUFHLE9BQU8sSUFBSSxTQUFTLEVBQUUsT0FBTztBQUM5RCxTQUFLLFVBQVUsWUFBWSxHQUFHLE9BQU8sVUFBVSxTQUFTLEVBQUUsU0FBUztBQUduRSxTQUFLLFNBQVMsYUFBYSxjQUFjLEVBQUUsU0FBUztBQUNwRCxTQUFLLFNBQVMsUUFBUSxFQUFFO0FBQ3hCLFNBQUssU0FBUyxhQUFhLGNBQWMsRUFBRSxZQUFZO0FBQ3ZELFNBQUssYUFBYSxhQUFhLGNBQWMsRUFBRSxZQUFZO0FBRzNELFNBQUssV0FBVyxjQUFjLEVBQUU7QUFDaEMsU0FBSyxVQUFVLFlBQVksR0FBRyxPQUFPLElBQUksU0FBUyxFQUFFLFNBQVM7QUFDN0QsU0FBSyxXQUFXLFlBQVksR0FBRyxPQUFPLE9BQU8sU0FBUyxFQUFFLFVBQVU7QUFDbEUsU0FBSyxhQUFhLFlBQVksR0FBRyxPQUFPLElBQUksU0FBUyxFQUFFLE9BQU87QUFDOUQsU0FBSyxjQUFjLFlBQVksR0FBRyxPQUFPLElBQUksU0FBUyxFQUFFLFlBQVk7QUFHcEUsU0FBSyxZQUFZLGNBQWMsRUFBRTtBQUNqQyxTQUFLLFdBQVcsY0FBYyxFQUFFO0FBQ2hDLFNBQUssVUFBVSxjQUFjLEVBQUU7QUFDL0IsU0FBSyxVQUFVLFlBQVksR0FBRyxPQUFPLFVBQVUsU0FBUyxFQUFFLFNBQVM7QUFDbkUsU0FBSyxXQUFXLFlBQVksR0FBRyxPQUFPLElBQUksU0FBUyxFQUFFLE9BQU87QUFHNUQsU0FBSyxVQUFVLFlBQVksR0FBRyxPQUFPLEtBQUssU0FBUyxFQUFFLFNBQVM7QUFDOUQsU0FBSyxhQUFhLGFBQWEsY0FBYyxFQUFFLFNBQVM7QUFDeEQsU0FBSyxhQUFhLFFBQVEsRUFBRTtBQUM1QixTQUFLLFVBQVUsY0FBYyxFQUFFO0FBQy9CLFNBQUssZUFBZTtBQUFBLEVBQ3RCO0FBQUEsRUFFUSxpQkFBdUI7QUFDN0IsVUFBTSxJQUFJLFdBQVcsS0FBSyxJQUFJO0FBQzlCLFVBQU0sWUFBMEIsQ0FBQyxZQUFZLGlCQUFpQixpQkFBaUIsbUJBQW1CLFdBQVcsUUFBUSxNQUFNO0FBQzNILFVBQU0sYUFBMkIsQ0FBQyxjQUFjLGdCQUFnQixhQUFhO0FBQzdFLFNBQUssU0FBUyxZQUFZO0FBQUE7QUFBQSwwQ0FFWSxFQUFFLGlCQUFpQjtBQUFBO0FBQUEsNENBRWpCLEVBQUUsU0FBUyxpQ0FBaUMsRUFBRSxZQUFZO0FBQUEsNENBQzFELEVBQUUsU0FBUztBQUFBLDRDQUNYLEVBQUUsV0FBVztBQUFBLDRDQUNiLEVBQUUsU0FBUztBQUFBLDRDQUNYLEVBQUUsV0FBVztBQUFBLDRDQUNiLEVBQUUsU0FBUztBQUFBO0FBQUE7QUFBQTtBQUFBLDBDQUliLEVBQUUsY0FBYztBQUFBLDRDQUNkLEVBQUUsYUFBYTtBQUFBO0FBQUE7QUFBQSwwQ0FHakIsRUFBRSxjQUFjO0FBQUE7QUFBQSxZQUU5QyxVQUFVLElBQUksQ0FBQyxNQUFNLGdDQUFnQyxFQUFFLGNBQWMsQ0FBQyxDQUFDLFNBQVMsRUFBRSxLQUFLLEVBQUUsQ0FBQztBQUFBO0FBQUE7QUFBQTtBQUFBLDBDQUk1RCxFQUFFLGVBQWU7QUFBQTtBQUFBLFlBRS9DLFdBQVcsSUFBSSxDQUFDLE1BQU0sZ0NBQWdDLEVBQUUsUUFBUSxDQUFDLEVBQUUsSUFBSSxTQUFJLEVBQUUsUUFBUSxDQUFDLEVBQUUsSUFBSSxTQUFTLEVBQUUsS0FBSyxFQUFFLENBQUM7QUFBQTtBQUFBO0FBQUE7QUFBQSwwQ0FJakYsRUFBRSxlQUFlO0FBQUEsNENBQ2YsRUFBRSxjQUFjO0FBQUE7QUFBQTtBQUFBLEVBRzFEO0FBQUEsRUFFTyxVQUFVLFFBQTJCO0FBQzFDLFNBQUssWUFBWSxVQUFVLE9BQU8sVUFBVSxXQUFXLE9BQU87QUFDOUQsU0FBSyxnQkFBZ0IsVUFBVSxPQUFPLFVBQVUsV0FBVyxXQUFXO0FBQ3RFLFNBQUssVUFBVSxVQUFVLE9BQU8sVUFBVSxXQUFXLFNBQVM7QUFDOUQsU0FBSyxjQUFjLFVBQVUsT0FBTyxVQUFVLFdBQVcsVUFBVTtBQUNuRSxRQUFJLFdBQVcsV0FBVztBQUN4QixXQUFLLGFBQWEsT0FBTyxLQUFLO0FBQUEsSUFDaEM7QUFDQSxRQUFJLFdBQVcsV0FBVyxXQUFXLFdBQVc7QUFDOUMsV0FBSyxZQUFZLEtBQUs7QUFBQSxJQUN4QjtBQUFBLEVBQ0Y7QUFBQSxFQUVPLGFBQXNCO0FBQzNCLFdBQU8sQ0FBQyxLQUFLLFdBQVcsVUFBVSxTQUFTLFFBQVE7QUFBQSxFQUNyRDtBQUFBLEVBRU8sWUFBWSxNQUFxQjtBQUN0QyxTQUFLLFdBQVcsVUFBVSxPQUFPLFVBQVUsQ0FBQyxJQUFJO0FBQ2hELFNBQUssR0FBRyxlQUFlLElBQUk7QUFBQSxFQUM3QjtBQUFBLEVBRU8sY0FBdUI7QUFDNUIsV0FBTyxLQUFLO0FBQUEsRUFDZDtBQUFBLEVBRU8sYUFBYSxNQUFlLFNBQVMsTUFBWTtBQUN0RCxTQUFLLFlBQVk7QUFDakIsU0FBSyxhQUFhLFVBQVUsT0FBTyxVQUFVLENBQUMsSUFBSTtBQUNsRCxRQUFJLFFBQVE7QUFDVixXQUFLLEdBQUcsY0FBYyxJQUFJO0FBQUEsSUFDNUI7QUFBQSxFQUNGO0FBQUEsRUFFTyxlQUFlLE9BQXNCO0FBQzFDLFNBQUssUUFBUTtBQUNiLFVBQU0sSUFBSSxXQUFXLEtBQUssSUFBSTtBQUM5QixVQUFNLE1BQU0sUUFBUSxPQUFPLGFBQWEsT0FBTztBQUMvQyxTQUFLLGFBQWEsWUFBWTtBQUM5QixTQUFLLGFBQWEsWUFBWSxHQUFHLEdBQUcsU0FBUyxRQUFRLEVBQUUsZ0JBQWdCLEVBQUUsWUFBWTtBQUFBLEVBQ3ZGO0FBQUEsRUFFTyxnQkFBZ0IsTUFBZ0IsWUFBMkI7QUFDaEUsVUFBTSxJQUFJLFdBQVcsS0FBSyxJQUFJO0FBQzlCLFNBQUssYUFBYSxZQUFZLEdBQUcsT0FBTyxJQUFJLFNBQVMsRUFBRSxTQUFTLElBQUksS0FBSyxTQUFTLDZDQUF3QyxPQUFPLE1BQU0sU0FBUyxLQUFLLFNBQVM7QUFDOUosU0FBSyxjQUFjLFdBQVcsQ0FBQyxLQUFLO0FBQ3BDLFVBQU0sU0FBUyxLQUFLLG9CQUFvQixPQUFPLFlBQVksT0FBTztBQUNsRSxTQUFLLGNBQWMsWUFBWSxHQUFHLE1BQU0sU0FBUyxFQUFFLE1BQU0sU0FBUztBQUNsRSxTQUFLLFNBQVMsVUFBVSxPQUFPLFVBQVUsZUFBZSxNQUFNO0FBQzlELFNBQUssVUFBVSxVQUFVLE9BQU8sVUFBVSxlQUFlLE9BQU87QUFDaEUsU0FBSyxjQUFjLFVBQVUsT0FBTyxVQUFVLGVBQWUsV0FBVztBQUN4RSxTQUFLLGFBQWEsVUFBVSxPQUFPLFVBQVUsZUFBZSxVQUFVO0FBQUEsRUFDeEU7QUFBQSxFQUVPLG9CQUNMLE1BQ0EsWUFDQSxnQkFDQSxNQUNBLGFBQ0EsaUJBQ007QUFDTixVQUFNLElBQUksV0FBVyxLQUFLLElBQUk7QUFDOUIsVUFBTSxXQUNKLFNBQVMsVUFDTCxPQUFPLFdBQ1AsU0FBUyxjQUNQLE9BQU8sWUFDUCxTQUFTLGFBQ1AsT0FBTyxXQUNQLE9BQU87QUFDakIsU0FBSyxrQkFBa0IsWUFBWSxHQUFHLFFBQVEsU0FBUyxFQUFFLE1BQU0sSUFBSSxDQUFDO0FBQ3BFLFNBQUssaUJBQWlCLGNBQWMsRUFBRSxjQUFjLFlBQVksTUFBTSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sQ0FBQztBQUc5RixTQUFLLFNBQVMsWUFBWTtBQUMxQixVQUFNLGNBQWMsb0JBQUksSUFBa0IsQ0FBQyxXQUFXLEdBQUcsY0FBYyxDQUFDO0FBQ3hFLGVBQVcsTUFBTSxjQUFjO0FBQzdCLFlBQU0sTUFBTSxTQUFTLGNBQWMsUUFBUTtBQUMzQyxVQUFJLE9BQU87QUFDWCxVQUFJLFlBQVksYUFBYSxlQUFlLEtBQUssY0FBYyxFQUFFO0FBQ2pFLFlBQU0sT0FDSixPQUFPLFlBQ0gsT0FBTyxZQUNQLE9BQU8sZ0JBQ0wsT0FBTyxPQUNQLE9BQU8sZUFDTCxPQUFPLE9BQ1AsT0FBTztBQUNqQixZQUFNLGFBQWEsWUFBWSxJQUFJLEVBQUU7QUFDckMsWUFBTSxVQUNKLE9BQU8sWUFDSCxLQUNBLGFBQ0Usb0NBQW9DLEVBQUUsZ0JBQWdCLFlBQ3RELDJCQUEyQixFQUFFLGdCQUFnQjtBQUNyRCxVQUFJLFlBQVksR0FBRyxJQUFJLFNBQVMsRUFBRSxPQUFPLEVBQUUsQ0FBQyxVQUFVLE9BQU87QUFDN0QsVUFBSSxpQkFBaUIsU0FBUyxNQUFNLEtBQUssR0FBRyxjQUFjLEVBQUUsQ0FBQztBQUM3RCxXQUFLLFNBQVMsWUFBWSxHQUFHO0FBQUEsSUFDL0I7QUFHQSxTQUFLLGFBQWEsWUFBWTtBQUM5QixlQUFXLEtBQUssTUFBTTtBQUNwQixZQUFNLE9BQU8sU0FBUyxjQUFjLEtBQUs7QUFDekMsV0FBSyxZQUFZLGdCQUFnQixZQUFZLElBQUksRUFBRSxFQUFFLElBQUksY0FBYyxFQUFFO0FBQ3pFLFlBQU0sV0FBVyxFQUFFLFFBQVEsRUFBRSxZQUFZO0FBQ3pDLFlBQU0sU0FBUyxFQUFFLFFBQVEsRUFBRSxjQUFjO0FBQ3pDLFlBQU0sUUFBUSxFQUFFLFVBQVUsRUFBRSxFQUFFLEtBQUssRUFBRTtBQUVyQyxZQUFNLE1BQU0sU0FBUyxjQUFjLEtBQUs7QUFDeEMsVUFBSSxNQUFNO0FBQ1YsdUJBQWlCLEtBQUssRUFBRSxhQUFhLEVBQUUsSUFBSTtBQUUzQyxZQUFNLE9BQU8sU0FBUyxjQUFjLEtBQUs7QUFDekMsV0FBSyxZQUFZO0FBQ2pCLFdBQUssWUFBWTtBQUFBLHNDQUNlLEtBQUs7QUFBQSxzQ0FDTCxRQUFRLFdBQU0sTUFBTTtBQUFBLHFDQUNyQixFQUFFLElBQUksS0FBSyxFQUFFLE1BQU0sRUFBRSxJQUFJLENBQUM7QUFBQTtBQUd6RCxXQUFLLFlBQVksR0FBRztBQUNwQixXQUFLLFlBQVksSUFBSTtBQUNyQixXQUFLLGlCQUFpQixTQUFTLE1BQU0sS0FBSyxHQUFHLGlCQUFpQixFQUFFLEVBQUUsQ0FBQztBQUNuRSxXQUFLLGFBQWEsWUFBWSxJQUFJO0FBQUEsSUFDcEM7QUFHQSxTQUFLLFdBQVcsWUFBWTtBQUM1QixlQUFXLE1BQU0sVUFBVTtBQUN6QixZQUFNLE9BQU8sU0FBUyxjQUFjLEtBQUs7QUFDekMsV0FBSyxZQUFZLGVBQWUsb0JBQW9CLEdBQUcsS0FBSyxjQUFjLEVBQUU7QUFDNUUsWUFBTSxVQUFVLE9BQVEsR0FBRyxRQUFzQixTQUFVLEdBQUcsT0FBcUIsTUFBTTtBQUN6RixZQUFNLE1BQU0sRUFBRSxTQUFTLEdBQUcsRUFBRTtBQUM1QixXQUFLLFlBQVk7QUFBQSxvQ0FDYSxPQUFPO0FBQUE7QUFBQSxzQ0FFTCxJQUFJLElBQUk7QUFBQSxzQ0FDUixJQUFJLElBQUk7QUFBQTtBQUFBO0FBR3hDLFdBQUssaUJBQWlCLFNBQVMsTUFBTSxLQUFLLEdBQUcsZ0JBQWdCLEdBQUcsRUFBRSxDQUFDO0FBQ25FLFdBQUssV0FBVyxZQUFZLElBQUk7QUFBQSxJQUNsQztBQUFBLEVBQ0Y7QUFBQSxFQUVPLFVBQVUsS0FBYSxXQUFXLEdBQUssT0FBa0IsVUFBZ0I7QUFDOUUsU0FBSyxhQUFhLFlBQVksT0FBTyxJQUFJLEtBQUssT0FBTztBQUNyRCxTQUFLLGFBQWEsY0FBYztBQUNoQyxTQUFLLFNBQVMsVUFBVSxJQUFJLE1BQU07QUFDbEMsU0FBSyxhQUFhO0FBQUEsRUFDcEI7QUFBQSxFQUVPLGdCQUFnQixRQWVkO0FBQ1AsVUFBTSxJQUFJLFdBQVcsS0FBSyxJQUFJO0FBQzlCLFFBQUksS0FBSyxhQUFhLEdBQUc7QUFDdkIsV0FBSyxjQUFjLE9BQU87QUFDMUIsVUFBSSxLQUFLLGNBQWMsR0FBRztBQUN4QixhQUFLLFNBQVMsVUFBVSxPQUFPLE1BQU07QUFBQSxNQUN2QztBQUFBLElBQ0Y7QUFFQSxTQUFLLFNBQVMsY0FBYyxHQUFHLEtBQUssTUFBTSxPQUFPLEtBQUssQ0FBQztBQUN2RCxTQUFLLGFBQWEsTUFBTSxRQUFRLEdBQUcsS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEtBQUssT0FBTyxXQUFXLENBQUMsQ0FBQztBQUNqRixTQUFLLFlBQVksY0FBYyxHQUFHLE9BQU8sY0FBYyxJQUFJLE9BQU8sY0FBYztBQUVoRixRQUFJLE9BQU8sZ0JBQWdCO0FBQ3pCLFlBQU0sSUFBSSxPQUFPO0FBQ2pCLFVBQUksS0FBSyx1QkFBdUIsRUFBRSxJQUFJLGFBQWE7QUFDakQsYUFBSyxxQkFBcUIsRUFBRSxJQUFJO0FBQ2hDLHlCQUFpQixLQUFLLGNBQWMsRUFBRSxJQUFJLGFBQWEsbUJBQW1CLEVBQUUsSUFBSSxXQUFXLENBQUM7QUFBQSxNQUM5RjtBQUNBLFlBQU0sU0FBUyxFQUFFLFVBQVUsRUFBRSxJQUFJLEVBQUUsS0FBSyxFQUFFLElBQUk7QUFDOUMsVUFBSSxZQUFZLEVBQUUsV0FBVyxTQUFTLEdBQUcsRUFBRSxlQUFlLEdBQUcsTUFBTTtBQUNuRSxVQUFJLEVBQUUsWUFBWSxFQUFFLElBQUksU0FBUyxpQkFBaUI7QUFDaEQsb0JBQVksR0FBRyxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsZ0JBQWdCLENBQUM7QUFBQSxNQUN4RCxXQUFXLEVBQUUsWUFBWSxFQUFFLElBQUksU0FBUyxRQUFRO0FBQzlDLG9CQUFZLEdBQUcsTUFBTSxJQUFJLEtBQUssS0FBSyxFQUFFLGFBQWEsQ0FBQztBQUFBLE1BQ3JEO0FBQ0EsV0FBSyxlQUFlLGNBQWM7QUFFbEMsVUFBSSxNQUFNLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxLQUFLLEVBQUUsU0FBUyxDQUFDO0FBQ2hELFVBQUksYUFBYTtBQUNqQixVQUFJLEVBQUUsSUFBSSxTQUFTLFVBQVUsRUFBRSxVQUFVO0FBQ3ZDLGNBQU0sS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEtBQU0sRUFBRSxnQkFBZ0IsS0FBSyxJQUFJLEdBQUcsRUFBRSxJQUFJLGVBQWUsSUFBSyxHQUFHLENBQUM7QUFBQSxNQUMvRixXQUFXLEVBQUUsSUFBSSxTQUFTLG1CQUFtQixFQUFFLFVBQVU7QUFDdkQsY0FBTSxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksS0FBTSxFQUFFLG1CQUFtQixLQUFLLElBQUksR0FBRyxFQUFFLElBQUksa0JBQWtCLElBQUssR0FBRyxDQUFDO0FBQ25HLHFCQUFhO0FBQUEsTUFDZjtBQUNBLFdBQUssWUFBWSxNQUFNLFFBQVEsR0FBRyxHQUFHO0FBQ3JDLFdBQUssWUFBWSxVQUFVLE9BQU8sU0FBUyxjQUFjLE9BQU8sRUFBRTtBQUNsRSxXQUFLLFlBQVksVUFBVSxPQUFPLFFBQVEsQ0FBQyxjQUFjLE1BQU0sTUFBTSxPQUFPLEVBQUU7QUFDOUUsV0FBSyxZQUFZLFVBQVUsT0FBTyxVQUFVLE1BQU0sRUFBRTtBQUFBLElBQ3REO0FBR0EsVUFBTSxZQUFzQixDQUFDO0FBQzdCLFFBQUksT0FBTyxZQUFZLGVBQWUsS0FBSztBQUN6QyxnQkFBVSxLQUFLLDJCQUEyQixPQUFPLElBQUksR0FBRyxLQUFLLEtBQUssT0FBTyxZQUFZLFlBQVksQ0FBQyxVQUFVO0FBQUEsSUFDOUc7QUFDQSxRQUFJLE9BQU8sWUFBWSxnQkFBZ0IsS0FBSztBQUMxQyxnQkFBVSxLQUFLLGlDQUFpQyxPQUFPLFNBQVMsR0FBRyxLQUFLLEtBQUssT0FBTyxZQUFZLGFBQWEsQ0FBQyxVQUFVO0FBQUEsSUFDMUg7QUFDQSxTQUFLLFNBQVMsWUFBWSxVQUFVLEtBQUssRUFBRTtBQUUzQyxVQUFNLE1BQU8sT0FBTyxjQUFjLE1BQU8sS0FBSztBQUM5QyxTQUFLLFNBQVMsTUFBTSxZQUFZLFVBQVUsSUFBSSxRQUFRLENBQUMsQ0FBQztBQUN4RCxRQUFJLEtBQUssbUJBQW1CLE9BQU8sWUFBWTtBQUM3QyxXQUFLLGlCQUFpQixPQUFPO0FBQzdCLFdBQUssY0FBYyxZQUFZLE9BQU8sZUFBZSxhQUFhLE9BQU8sUUFBUSxPQUFPO0FBQUEsSUFDMUY7QUFDQSxTQUFLLGNBQWMsY0FBYyxPQUFPO0FBQ3hDLFNBQUssY0FBYyxjQUFjLEdBQUcsS0FBSyxNQUFNLE9BQU8sVUFBVSxDQUFDO0FBRWpFLFFBQUksT0FBTyxTQUFTLEdBQUs7QUFDdkIsV0FBSyxZQUFZLGNBQWMsRUFBRSxTQUFTLEtBQUssTUFBTSxPQUFPLE1BQU0sQ0FBQztBQUNuRSxXQUFLLFlBQVksWUFBWTtBQUFBLElBQy9CLFdBQVcsT0FBTyxTQUFTLElBQU07QUFDL0IsV0FBSyxZQUFZLGNBQWMsRUFBRSxXQUFXLEtBQUssTUFBTSxDQUFDLE9BQU8sTUFBTSxDQUFDO0FBQ3RFLFdBQUssWUFBWSxZQUFZO0FBQUEsSUFDL0IsT0FBTztBQUNMLFdBQUssWUFBWSxjQUFjLEVBQUU7QUFDakMsV0FBSyxZQUFZLFlBQVk7QUFBQSxJQUMvQjtBQUVBLFNBQUssYUFBYSxVQUFVLE9BQU8sVUFBVSxDQUFDLE9BQU8sU0FBUztBQUM5RCxRQUFJLE9BQU8sV0FBVztBQUNwQixZQUFNLE9BQU8sS0FBSyxNQUFNLE9BQU8sZ0JBQWdCLEVBQUU7QUFDakQsWUFBTSxPQUFPLEtBQUssTUFBTSxPQUFPLGdCQUFnQixFQUFFO0FBQ2pELFdBQUssYUFBYSxjQUFjLEdBQUcsT0FBTyxJQUFJLEVBQUUsU0FBUyxHQUFHLEdBQUcsQ0FBQyxJQUFJLE9BQU8sSUFBSSxFQUFFLFNBQVMsR0FBRyxHQUFHLENBQUM7QUFBQSxJQUNuRztBQUFBLEVBQ0Y7QUFBQSxFQUVPLFlBQVksUUFBNkI7QUFDOUMsU0FBSyxvQkFBb0I7QUFDekIsVUFBTSxJQUFJLFdBQVcsS0FBSyxJQUFJO0FBQzlCLFVBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksR0FBRyxPQUFPLEtBQUssQ0FBQztBQUNuRCxVQUFNLFlBQXNCLENBQUM7QUFDN0IsYUFBUyxJQUFJLEdBQUcsSUFBSSxHQUFHLEtBQUs7QUFDMUIsZ0JBQVUsS0FBSywrQkFBK0IsSUFBSSxRQUFRLE9BQU8sT0FBTyxPQUFPLFNBQVMsU0FBUztBQUFBLElBQ25HO0FBQ0EsU0FBSyxTQUFTLFlBQVksVUFBVSxLQUFLLEVBQUU7QUFDM0MsU0FBSyxTQUFTLGNBQWMsRUFBRSxjQUFjLFFBQVEsQ0FBQztBQUNyRCxTQUFLLFNBQVMsY0FBYyxHQUFHLEtBQUssTUFBTSxPQUFPLEtBQUssQ0FBQztBQUN2RCxTQUFLLFFBQVEsY0FBYyxHQUFHLEtBQUssTUFBTSxPQUFPLFlBQVksQ0FBQztBQUM3RCxTQUFLLE9BQU8sY0FBYyxJQUFJLEtBQUssTUFBTSxPQUFPLFVBQVUsQ0FBQztBQUUzRCxRQUFJLE9BQU8sa0JBQWtCO0FBQzNCLFdBQUssVUFBVSxZQUFZLEdBQUcsT0FBTyxPQUFPLFNBQVMsT0FBTyxnQkFBZ0I7QUFDNUUsV0FBSyxVQUFVLFVBQVUsT0FBTyxRQUFRO0FBQUEsSUFDMUMsT0FBTztBQUNMLFdBQUssVUFBVSxVQUFVLElBQUksUUFBUTtBQUFBLElBQ3ZDO0FBQ0EsU0FBSyxRQUFRLFlBQVksR0FBRyxPQUFPLE1BQU0sU0FBUyxFQUFFLFdBQVcsT0FBTyxLQUFLLFNBQVMsQ0FBQyw2Q0FBd0MsT0FBTyxJQUFJLFNBQVMsT0FBTyxLQUFLLFNBQVM7QUFBQSxFQUN4SztBQUNGOzs7QUN6a0JBLFlBQVlDLFlBQVc7QUFDdkIsU0FBUyxrQkFBa0I7QUF5RDNCLFNBQVMsZUFBZSxPQUFvQixjQUFtQztBQUM3RSxRQUFNLE9BQU8sSUFBVSxhQUFNO0FBQzdCLE9BQUssSUFBSSxLQUFLO0FBQ2QsUUFBTSxTQUFTLENBQUMsVUFBVTtBQUN4QixRQUFLLE1BQXFCLFFBQVE7QUFDaEMsWUFBTSxJQUFJO0FBQ1YsUUFBRSxhQUFhO0FBQ2YsUUFBRSxnQkFBZ0I7QUFBQSxJQUNwQjtBQUFBLEVBQ0YsQ0FBQztBQUNELFFBQU0sTUFBTSxJQUFVLFlBQUssRUFBRSxjQUFjLEtBQUs7QUFDaEQsUUFBTSxPQUFPLElBQVUsZUFBUTtBQUMvQixRQUFNLFNBQVMsSUFBVSxlQUFRO0FBQ2pDLE1BQUksUUFBUSxJQUFJO0FBQ2hCLE1BQUksVUFBVSxNQUFNO0FBQ3BCLFFBQU0sUUFBUSxLQUFLLElBQUksT0FBUSxlQUFlLEtBQUssSUFBSTtBQUN2RCxRQUFNLE1BQU0sVUFBVSxLQUFLO0FBQzNCLFFBQU0sU0FBUyxJQUFJLENBQUMsT0FBTyxJQUFJLE9BQU8sQ0FBQyxJQUFJLElBQUksSUFBSSxPQUFPLENBQUMsT0FBTyxJQUFJLEtBQUs7QUFDM0UsU0FBTztBQUNUO0FBRUEsZUFBc0IsZ0JBQXVDO0FBQzNELFFBQU0sU0FBUyxJQUFJLFdBQVc7QUFDOUIsUUFBTTtBQUFBLElBQ0o7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLEVBQ0YsSUFBSSxNQUFNLFFBQVEsSUFBSTtBQUFBLElBQ3BCLE9BQU8sVUFBVSxpQ0FBaUM7QUFBQSxJQUNsRCxPQUFPLFVBQVUsNEJBQTRCO0FBQUEsSUFDN0MsT0FBTyxVQUFVLDhCQUE4QjtBQUFBLElBQy9DLE9BQU8sVUFBVSwrQkFBK0I7QUFBQSxJQUNoRCxPQUFPLFVBQVUsMkJBQTJCO0FBQUEsSUFDNUMsT0FBTyxVQUFVLGdDQUFnQztBQUFBLElBQ2pELE9BQU8sVUFBVSw0QkFBNEI7QUFBQSxJQUM3QyxPQUFPLFVBQVUsNkJBQTZCO0FBQUEsSUFDOUMsT0FBTyxVQUFVLGdDQUFnQztBQUFBLElBQ2pELE9BQU8sVUFBVSxxQ0FBcUM7QUFBQSxJQUN0RCxPQUFPLFVBQVUsOEJBQThCO0FBQUEsSUFDL0MsT0FBTyxVQUFVLGtDQUFrQztBQUFBLElBQ25ELE9BQU8sVUFBVSw4QkFBOEI7QUFBQSxJQUMvQyxPQUFPLFVBQVUsNkJBQTZCO0FBQUEsSUFDOUMsT0FBTyxVQUFVLGdDQUFnQztBQUFBLEVBQ25ELENBQUM7QUFFRCxTQUFPO0FBQUEsSUFDTCxTQUFTLGVBQWUsUUFBUSxPQUFPLEdBQUc7QUFBQSxJQUMxQyxVQUFVLGVBQWUsU0FBUyxPQUFPLElBQUk7QUFBQSxJQUM3QyxZQUFZLGVBQWUsV0FBVyxPQUFPLElBQUk7QUFBQSxJQUNqRCxZQUFZLGVBQWUsV0FBVyxPQUFPLEdBQUc7QUFBQSxJQUNoRCxTQUFTLGVBQWUsUUFBUSxPQUFPLEdBQUc7QUFBQSxJQUMxQyxhQUFhLGVBQWUsWUFBWSxPQUFPLEdBQUc7QUFBQSxJQUNsRCxTQUFTLGVBQWUsUUFBUSxPQUFPLEVBQUk7QUFBQSxJQUMzQyxVQUFVLGVBQWUsU0FBUyxPQUFPLElBQUk7QUFBQSxJQUM3QyxhQUFhLGVBQWUsWUFBWSxPQUFPLEdBQUc7QUFBQSxJQUNsRCxrQkFBa0IsZUFBZSxpQkFBaUIsT0FBTyxJQUFJO0FBQUEsSUFDN0QsV0FBVyxlQUFlLFVBQVUsT0FBTyxJQUFJO0FBQUEsSUFDL0MsZUFBZSxlQUFlLGNBQWMsT0FBTyxHQUFHO0FBQUEsSUFDdEQsV0FBVyxlQUFlLFVBQVUsT0FBTyxHQUFHO0FBQUEsSUFDOUMsVUFBVSxlQUFlLFNBQVMsT0FBTyxHQUFHO0FBQUEsSUFDNUMsYUFBYSxlQUFlLFlBQVksT0FBTyxHQUFHO0FBQUEsRUFDcEQ7QUFDRjtBQUVBLFNBQVMsc0JBQWtDO0FBQ3pDLFFBQU0sTUFBTSxJQUFVLHNCQUFlLEtBQUssSUFBSSxFQUFFO0FBQ2hELFFBQU0sTUFBTSxJQUFVLHNCQUFlO0FBQUEsSUFDbkMsTUFBWTtBQUFBLElBQ1osWUFBWTtBQUFBLElBQ1osVUFBVTtBQUFBLE1BQ1IsVUFBVSxFQUFFLE9BQU8sSUFBVSxhQUFNLFNBQVMsRUFBRTtBQUFBLE1BQzlDLFVBQVUsRUFBRSxPQUFPLElBQVUsYUFBTSxTQUFTLEVBQUU7QUFBQSxNQUM5QyxjQUFjLEVBQUUsT0FBTyxJQUFVLGFBQU0sU0FBUyxFQUFFO0FBQUEsTUFDbEQsYUFBYSxFQUFFLE9BQU8sSUFBVSxhQUFNLFNBQVMsRUFBRTtBQUFBLE1BQ2pELFFBQVEsRUFBRSxPQUFPLElBQVUsZUFBUSxNQUFNLE1BQU0sS0FBSyxFQUFFLFVBQVUsRUFBRTtBQUFBLElBQ3BFO0FBQUEsSUFDQSxjQUFjO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxJQVFkLGdCQUFnQjtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLEVBNEJsQixDQUFDO0FBQ0QsU0FBTyxJQUFVLFlBQUssS0FBSyxHQUFHO0FBQ2hDO0FBRUEsU0FBUyx5QkFDUCxRQUNBLFFBQ0EsVUFDQSxVQUNBLGNBQ2E7QUFDYixRQUFNLFNBQVMsSUFBVSxhQUFNO0FBRS9CLFFBQU0sV0FBNEI7QUFBQSxJQUNoQyxJQUFVLGVBQVEsTUFBTSxDQUFDLE1BQU07QUFBQSxJQUMvQixJQUFVLGVBQVEsU0FBUyxNQUFNLENBQUMsU0FBUyxJQUFJO0FBQUEsSUFDL0MsSUFBVSxlQUFRLFNBQVMsTUFBTSxDQUFDLFNBQVMsSUFBSTtBQUFBLElBQy9DLElBQVUsZUFBUSxTQUFTLE1BQU0sQ0FBQyxTQUFTLElBQUk7QUFBQSxJQUMvQyxJQUFVLGVBQVEsU0FBUyxNQUFNLENBQUc7QUFBQSxJQUNwQyxJQUFVLGVBQVEsU0FBUyxNQUFNLEdBQUc7QUFBQSxFQUN0QztBQUNBLFFBQU0sV0FBVyxJQUFVLHFCQUFjLFVBQVUsRUFBRTtBQUNyRCxRQUFNLE1BQU0sU0FBUyxXQUFXO0FBQ2hDLFdBQVMsSUFBSSxHQUFHLElBQUksSUFBSSxPQUFPLEtBQUs7QUFDbEMsVUFBTSxJQUFJLElBQUksS0FBSyxDQUFDO0FBQ3BCLFVBQU0sSUFBSSxJQUFJLEtBQUssQ0FBQztBQUNwQixVQUFNLElBQUksSUFBSSxLQUFLLENBQUM7QUFDcEIsVUFBTSxNQUFNLEtBQUssTUFBTSxHQUFHLENBQUM7QUFDM0IsVUFBTSxJQUFJLEtBQUssTUFBTSxHQUFHLENBQUM7QUFDekIsUUFBSSxJQUFJLEtBQUs7QUFDWCxZQUFNLFNBQVMsSUFBSSxPQUFPLEtBQUssSUFBSSxNQUFNLElBQUksSUFBSSxJQUFJLElBQUksT0FBTyxLQUFLLElBQUksTUFBTSxJQUFJLElBQUksSUFBSTtBQUMzRixVQUFJLEtBQUssR0FBRyxJQUFJLE1BQU07QUFDdEIsVUFBSSxLQUFLLEdBQUcsSUFBSSxNQUFNO0FBQUEsSUFDeEI7QUFBQSxFQUNGO0FBQ0EsV0FBUyxxQkFBcUI7QUFDOUIsUUFBTSxZQUFZLElBQVUsWUFBSyxVQUFVLFFBQVE7QUFDbkQsWUFBVSxhQUFhO0FBQ3ZCLFlBQVUsZ0JBQWdCO0FBQzFCLFNBQU8sSUFBSSxTQUFTO0FBRXBCLFdBQVMsT0FBTyxHQUFHLE9BQU8sY0FBYyxRQUFRO0FBQzlDLFVBQU0sT0FBTyxVQUFVLE9BQU8sT0FBTztBQUNyQyxVQUFNLEtBQUssTUFBTSxPQUFPO0FBQ3hCLFVBQU0sU0FBUyxJQUFVLHdCQUFpQixPQUFPLE1BQU0sTUFBTSxLQUFLLElBQUksQ0FBQztBQUN2RSxVQUFNLE1BQU0sSUFBVSxZQUFLLFFBQVEsUUFBUTtBQUMzQyxRQUFJLFNBQVMsSUFBSSxPQUFPLE1BQU0sSUFBSSxPQUFPLElBQUk7QUFDN0MsUUFBSSxhQUFhO0FBQ2pCLFFBQUksZ0JBQWdCO0FBQ3BCLFdBQU8sSUFBSSxHQUFHO0FBQUEsRUFDaEI7QUFFQSxTQUFPO0FBQ1Q7QUFFQSxTQUFTLGNBQWMsVUFBK0I7QUFDcEQsUUFBTSxJQUFJLElBQVUsYUFBTTtBQUMxQixRQUFNLFVBQVUsSUFBVSw0QkFBcUIsRUFBRSxPQUFPLFNBQVUsV0FBVyxLQUFLLENBQUM7QUFDbkYsUUFBTSxVQUFVLElBQVUsNEJBQXFCLEVBQUUsT0FBTyxVQUFVLFdBQVcsS0FBSyxDQUFDO0FBQ25GLFFBQU0sVUFBVSxJQUFVLDRCQUFxQjtBQUFBLElBQzdDLE9BQU87QUFBQSxJQUNQLFVBQVU7QUFBQSxJQUNWLG1CQUFtQjtBQUFBLElBQ25CLFdBQVc7QUFBQSxFQUNiLENBQUM7QUFFRCxRQUFNLE9BQU8sSUFBVSxZQUFLLElBQVUsd0JBQWlCLEtBQUssS0FBSyxNQUFNLEVBQUUsR0FBRyxPQUFPO0FBQ25GLE9BQUssZ0JBQWdCO0FBQ3JCLE9BQUssYUFBYTtBQUNsQixJQUFFLElBQUksSUFBSTtBQUdWLFFBQU0sYUFBYSxJQUFVLFlBQUssSUFBVSxvQkFBYSxLQUFLLE1BQU0sRUFBRSxHQUFHLE9BQU87QUFDaEYsYUFBVyxTQUFTLElBQUksQ0FBQyxLQUFLLEtBQUs7QUFDbkMsYUFBVyxTQUFTLElBQUk7QUFDeEIsSUFBRSxJQUFJLFVBQVU7QUFFaEIsUUFBTSxXQUFXLElBQVUsWUFBSyxJQUFVLHFCQUFjLEtBQUssTUFBTSxJQUFJLEVBQUUsR0FBRyxPQUFPO0FBQ25GLFdBQVMsU0FBUyxJQUFJLEtBQUssS0FBSztBQUNoQyxXQUFTLFNBQVMsSUFBSTtBQUN0QixJQUFFLElBQUksUUFBUTtBQUdkLFdBQVMsSUFBSSxHQUFHLElBQUksR0FBRyxLQUFLO0FBQzFCLFVBQU0sTUFBTyxJQUFJLEtBQUssS0FBTSxJQUFJLEtBQUssS0FBSztBQUMxQyxVQUFNLEtBQUssS0FBSyxJQUFJLEdBQUcsSUFBSTtBQUMzQixVQUFNLEtBQUssS0FBSyxJQUFJLEdBQUcsSUFBSTtBQUMzQixVQUFNLE9BQU8sSUFBVSxZQUFLLElBQVUsd0JBQWlCLE1BQU0sTUFBTSxNQUFNLENBQUMsR0FBRyxPQUFPO0FBQ3BGLFNBQUssU0FBUyxJQUFJLElBQUksTUFBTSxFQUFFO0FBQzlCLE1BQUUsSUFBSSxJQUFJO0FBQ1YsVUFBTSxPQUFPLElBQVUsWUFBSyxJQUFVLHNCQUFlLE1BQU0sSUFBSSxDQUFDLEdBQUcsT0FBTztBQUMxRSxTQUFLLFNBQVMsSUFBSSxJQUFJLEtBQUssRUFBRTtBQUM3QixNQUFFLElBQUksSUFBSTtBQUFBLEVBQ1o7QUFHQSxRQUFNLE9BQU8sSUFBVSxZQUFLLElBQVUscUJBQWMsS0FBSyxNQUFNLElBQUksRUFBRSxHQUFHLE9BQU87QUFDL0UsT0FBSyxTQUFTLElBQUksS0FBSyxLQUFLO0FBQzVCLE9BQUssU0FBUyxJQUFJO0FBQ2xCLE9BQUssT0FBTztBQUNaLElBQUUsSUFBSSxJQUFJO0FBR1YsUUFBTSxPQUFPLElBQVUsWUFBSyxJQUFVLHdCQUFpQixLQUFLLEtBQUssTUFBTSxFQUFFLEdBQUcsT0FBTztBQUNuRixPQUFLLFNBQVMsSUFBSTtBQUNsQixJQUFFLElBQUksSUFBSTtBQUVWLFNBQU87QUFDVDtBQUVBLFNBQVMsbUJBQW1CLFVBQWtCLFlBQXVDO0FBQ25GLFFBQU0sSUFBSSxJQUFVLGFBQU07QUFDMUIsUUFBTSxVQUFVLElBQVUseUJBQWtCO0FBQUEsSUFDMUMsT0FBTztBQUFBLElBQ1AsYUFBYTtBQUFBLElBQ2IsU0FBUztBQUFBLElBQ1QsTUFBWTtBQUFBLElBQ1osWUFBWTtBQUFBLEVBQ2QsQ0FBQztBQUNELFFBQU0sT0FBTyxJQUFVLFlBQUssSUFBVSx3QkFBaUIsS0FBSyxHQUFLLElBQUksSUFBSSxHQUFHLElBQUksR0FBRyxPQUFPO0FBQzFGLE9BQUssU0FBUyxJQUFJO0FBQ2xCLElBQUUsSUFBSSxJQUFJO0FBRVYsUUFBTSxVQUFVLElBQVUsNEJBQXFCO0FBQUEsSUFDN0MsT0FBTztBQUFBLElBQ1AsVUFBVTtBQUFBLElBQ1YsbUJBQW1CO0FBQUEsSUFDbkIsV0FBVztBQUFBLEVBQ2IsQ0FBQztBQUNELFFBQU0sT0FBTyxJQUFVLFlBQUssSUFBVSxxQkFBYyxLQUFLLE1BQU0sSUFBSSxFQUFFLEdBQUcsT0FBTztBQUMvRSxPQUFLLFNBQVMsSUFBSSxLQUFLLEtBQUs7QUFDNUIsT0FBSyxTQUFTLElBQUk7QUFDbEIsT0FBSyxPQUFPO0FBQ1osSUFBRSxJQUFJLElBQUk7QUFFVixNQUFJLFlBQVk7QUFDZCxVQUFNLFFBQVEsV0FBVyxNQUFNLElBQUk7QUFDbkMsVUFBTSxTQUFTLElBQUk7QUFDbkIsVUFBTSxPQUFPO0FBQ2IsTUFBRSxJQUFJLEtBQUs7QUFBQSxFQUNiO0FBQ0EsU0FBTztBQUNUO0FBRUEsSUFBTSxvQkFBb0IsSUFBVSxzQkFBZSxHQUFHLElBQUksRUFBRTtBQUU1RCxTQUFTLG1CQUFtQixPQUFlLE9BQU8sVUFBdUI7QUFDdkUsUUFBTSxJQUFJLElBQVUsYUFBTTtBQUMxQixRQUFNLE1BQU0sSUFBVSw0QkFBcUI7QUFBQSxJQUN6QyxPQUFPO0FBQUEsSUFDUCxXQUFXO0FBQUEsSUFDWCxXQUFXO0FBQUEsRUFDYixDQUFDO0FBQ0QsUUFBTSxRQUE0RDtBQUFBLElBQ2hFLENBQUMsR0FBRyxHQUFHLEdBQUcsS0FBSyxLQUFLLEdBQUc7QUFBQSxJQUN2QixDQUFDLE1BQU0sT0FBTyxLQUFLLEtBQUssTUFBTSxHQUFHO0FBQUEsSUFDakMsQ0FBQyxLQUFLLE9BQU8sTUFBTSxLQUFLLE1BQU0sR0FBRztBQUFBLElBQ2pDLENBQUMsS0FBSyxNQUFNLE1BQU0sS0FBSyxNQUFNLEdBQUc7QUFBQSxJQUNoQyxDQUFDLE1BQU0sTUFBTSxNQUFNLEtBQUssTUFBTSxHQUFHO0FBQUEsSUFDakMsQ0FBQyxNQUFNLE1BQU0sS0FBSyxLQUFLLE1BQU0sR0FBRztBQUFBLElBQ2hDLENBQUMsS0FBSyxPQUFPLEtBQUssS0FBSyxLQUFLLEdBQUc7QUFBQSxFQUNqQztBQUNBLGFBQVcsQ0FBQyxHQUFHLEdBQUcsR0FBRyxJQUFJLElBQUksRUFBRSxLQUFLLE9BQU87QUFDekMsVUFBTSxJQUFJLElBQVUsWUFBSyxtQkFBbUIsR0FBRztBQUMvQyxNQUFFLFNBQVMsSUFBSSxHQUFHLEdBQUcsQ0FBQztBQUN0QixNQUFFLE1BQU0sSUFBSSxJQUFJLElBQUksRUFBRTtBQUN0QixNQUFFLElBQUksQ0FBQztBQUFBLEVBQ1Q7QUFDQSxJQUFFLE1BQU0sVUFBVSxLQUFLO0FBQ3ZCLFNBQU87QUFDVDtBQUVBLFNBQVMsdUJBQW9DO0FBQzNDLFFBQU0sSUFBSSxJQUFVLGFBQU07QUFDMUIsUUFBTSxVQUFVLElBQVUsNEJBQXFCO0FBQUEsSUFDN0MsT0FBTztBQUFBLElBQ1AsV0FBVztBQUFBLElBQ1gsV0FBVztBQUFBLEVBQ2IsQ0FBQztBQUNELFFBQU0sUUFBNEQ7QUFBQSxJQUNoRSxDQUFDLEdBQUcsR0FBRyxHQUFHLEtBQUssS0FBSyxHQUFHO0FBQUEsSUFDdkIsQ0FBQyxNQUFNLEtBQUssS0FBSyxLQUFLLEdBQUssR0FBRztBQUFBLElBQzlCLENBQUMsS0FBSyxLQUFLLE1BQU0sS0FBSyxLQUFLLEdBQUc7QUFBQSxJQUM5QixDQUFDLEtBQUssS0FBSyxNQUFNLEtBQUssS0FBSyxHQUFHO0FBQUEsSUFDOUIsQ0FBQyxNQUFNLEtBQUssS0FBSyxLQUFLLEdBQUssR0FBRztBQUFBLElBQzlCLENBQUMsS0FBSyxLQUFLLE1BQU0sS0FBSyxNQUFNLEdBQUc7QUFBQSxFQUNqQztBQUNBLGFBQVcsQ0FBQyxHQUFHLEdBQUcsR0FBRyxJQUFJLElBQUksRUFBRSxLQUFLLE9BQU87QUFDekMsVUFBTSxJQUFJLElBQVUsWUFBSyxtQkFBbUIsT0FBTztBQUNuRCxNQUFFLFNBQVMsSUFBSSxHQUFHLEdBQUcsQ0FBQztBQUN0QixNQUFFLE1BQU0sSUFBSSxJQUFJLElBQUksRUFBRTtBQUN0QixNQUFFLElBQUksQ0FBQztBQUFBLEVBQ1Q7QUFDQSxRQUFNLFVBQVUsSUFBVSx5QkFBa0I7QUFBQSxJQUMxQyxPQUFPO0FBQUEsSUFDUCxhQUFhO0FBQUEsSUFDYixTQUFTO0FBQUEsRUFDWCxDQUFDO0FBQ0QsV0FBUyxJQUFJLEdBQUcsSUFBSSxJQUFJLEtBQUs7QUFDM0IsVUFBTSxNQUFPLElBQUksS0FBTSxLQUFLLEtBQUs7QUFDakMsVUFBTSxNQUFNLE1BQU8sSUFBSSxJQUFLO0FBQzVCLFVBQU0sT0FBTyxJQUFVLFlBQUssSUFBVSx3QkFBaUIsTUFBTSxNQUFNLEtBQUssQ0FBQyxHQUFHLE9BQU87QUFDbkYsU0FBSyxTQUFTLElBQUksS0FBSyxJQUFJLEdBQUcsSUFBSSxLQUFLLE9BQVEsSUFBSSxJQUFLLEtBQUssS0FBSyxJQUFJLEdBQUcsSUFBSSxHQUFHO0FBQ2hGLE1BQUUsSUFBSSxJQUFJO0FBQUEsRUFDWjtBQUNBLFNBQU87QUFDVDtBQUVBLFNBQVMsd0JBQXVFO0FBQzlFLFFBQU0sSUFBSSxJQUFVLGFBQU07QUFDMUIsUUFBTSxXQUFXLElBQVUsNEJBQXFCO0FBQUEsSUFDOUMsT0FBTztBQUFBLElBQ1AsV0FBVztBQUFBLElBQ1gsV0FBVztBQUFBLEVBQ2IsQ0FBQztBQUNELFFBQU0sUUFBNEQ7QUFBQSxJQUNoRSxDQUFDLEdBQUcsS0FBSyxHQUFHLEtBQUssS0FBSyxHQUFHO0FBQUEsSUFDekIsQ0FBQyxNQUFNLEtBQUssS0FBSyxLQUFLLEtBQUssR0FBRztBQUFBLElBQzlCLENBQUMsS0FBSyxHQUFLLElBQU0sS0FBSyxLQUFLLEdBQUc7QUFBQSxJQUM5QixDQUFDLEtBQUssS0FBSyxNQUFNLEtBQUssR0FBSyxHQUFHO0FBQUEsRUFDaEM7QUFDQSxhQUFXLENBQUMsR0FBRyxHQUFHLEdBQUcsSUFBSSxJQUFJLEVBQUUsS0FBSyxPQUFPO0FBQ3pDLFVBQU0sSUFBSSxJQUFVLFlBQUssbUJBQW1CLFFBQVE7QUFDcEQsTUFBRSxTQUFTLElBQUksR0FBRyxHQUFHLENBQUM7QUFDdEIsTUFBRSxNQUFNLElBQUksSUFBSSxJQUFJLEVBQUU7QUFDdEIsTUFBRSxJQUFJLENBQUM7QUFBQSxFQUNUO0FBRUEsUUFBTSxXQUFXLElBQVUseUJBQWtCO0FBQUEsSUFDM0MsT0FBTztBQUFBLElBQ1AsYUFBYTtBQUFBLElBQ2IsU0FBUztBQUFBLEVBQ1gsQ0FBQztBQUNELFFBQU0sV0FBVyxJQUFVLG9CQUFhLEtBQUssS0FBSyxDQUFDO0FBQ25ELFFBQU0sWUFBWSxJQUFVLFlBQUssVUFBVSxRQUFRO0FBQ25ELFlBQVUsU0FBUyxJQUFJLEtBQUs7QUFDNUIsWUFBVSxTQUFTLElBQUksR0FBRyxNQUFNLENBQUM7QUFDakMsSUFBRSxJQUFJLFNBQVM7QUFDZixTQUFPLEVBQUUsT0FBTyxHQUFHLFVBQVU7QUFDL0I7QUFFQSxTQUFTLHVCQUFvQztBQUMzQyxRQUFNLElBQUksSUFBVSxhQUFNO0FBQzFCLFFBQU0sWUFBWSxJQUFVLHlCQUFrQjtBQUFBLElBQzVDLE9BQU87QUFBQSxJQUNQLGFBQWE7QUFBQSxJQUNiLFNBQVM7QUFBQSxFQUNYLENBQUM7QUFDRCxXQUFTLElBQUksR0FBRyxJQUFJLEdBQUcsS0FBSztBQUMxQixVQUFNLFFBQVEsSUFBVSxZQUFLLElBQVUscUJBQWMsTUFBTSxJQUFJLEtBQUssTUFBTSxHQUFHLElBQUksS0FBSyxLQUFLLElBQUksR0FBRyxTQUFTO0FBQzNHLFVBQU0sU0FBUyxLQUFLLElBQUksS0FBSztBQUM3QixVQUFNLFNBQVMsSUFBSSxLQUFLLEtBQUs7QUFDN0IsVUFBTSxTQUFTLElBQUksSUFBSTtBQUN2QixNQUFFLElBQUksS0FBSztBQUFBLEVBQ2I7QUFDQSxRQUFNLGFBQWEsSUFBVSw0QkFBcUI7QUFBQSxJQUNoRCxPQUFPO0FBQUEsSUFDUCxVQUFVO0FBQUEsSUFDVixtQkFBbUI7QUFBQSxJQUNuQixXQUFXO0FBQUEsRUFDYixDQUFDO0FBQ0QsV0FBUyxJQUFJLEdBQUcsSUFBSSxHQUFHLEtBQUs7QUFDMUIsVUFBTSxNQUFPLElBQUksSUFBSyxLQUFLLEtBQUs7QUFDaEMsVUFBTSxRQUFRLElBQVUsWUFBSyxJQUFVLDBCQUFtQixNQUFNLENBQUMsR0FBRyxVQUFVO0FBQzlFLFVBQU0sU0FBUyxJQUFJLEtBQUssSUFBSSxHQUFHLElBQUksTUFBTSxJQUFJLElBQUksS0FBSyxLQUFLLEtBQUssSUFBSSxHQUFHLElBQUksR0FBRztBQUM5RSxNQUFFLElBQUksS0FBSztBQUFBLEVBQ2I7QUFDQSxTQUFPO0FBQ1Q7QUFFQSxTQUFTLHlCQUFzRjtBQUM3RixRQUFNLElBQUksSUFBVSxhQUFNO0FBQzFCLFFBQU0sVUFBVSxJQUFVLDRCQUFxQjtBQUFBLElBQzdDLE9BQU87QUFBQSxJQUNQLFVBQVU7QUFBQSxJQUNWLG1CQUFtQjtBQUFBLElBQ25CLFdBQVc7QUFBQSxFQUNiLENBQUM7QUFDRCxRQUFNLFFBQVEsSUFBVSxZQUFLLElBQVUscUJBQWMsS0FBSyxNQUFNLElBQUksRUFBRSxHQUFHLE9BQU87QUFDaEYsUUFBTSxTQUFTLElBQUksS0FBSyxLQUFLO0FBQzdCLElBQUUsSUFBSSxLQUFLO0FBR1gsUUFBTSxTQUFTLElBQVUsNEJBQXFCO0FBQUEsSUFDNUMsT0FBTztBQUFBLElBQ1AsVUFBVTtBQUFBLElBQ1YsbUJBQW1CO0FBQUEsSUFDbkIsV0FBVztBQUFBLEVBQ2IsQ0FBQztBQUNELFdBQVMsSUFBSSxHQUFHLElBQUksR0FBRyxLQUFLO0FBQzFCLFVBQU0sTUFBTyxJQUFJLEtBQUssS0FBTTtBQUM1QixVQUFNLE1BQU0sSUFBVSxZQUFLLElBQVUsb0JBQWEsTUFBTSxLQUFLLENBQUMsR0FBRyxNQUFNO0FBQ3ZFLFFBQUksU0FBUyxJQUFJLEtBQUssSUFBSSxHQUFHLElBQUksS0FBSyxLQUFLLEtBQUssSUFBSSxHQUFHLElBQUksR0FBRztBQUM5RCxNQUFFLElBQUksR0FBRztBQUFBLEVBQ1g7QUFDQSxTQUFPLEVBQUUsT0FBTyxHQUFHLFFBQVE7QUFDN0I7QUFFQSxTQUFTLGlCQUFpQixNQUErQjtBQUN2RCxRQUFNLElBQUksSUFBVSxhQUFNO0FBQzFCLFFBQU0sWUFBWSxTQUFTLGVBQWUsVUFBVyxTQUFTLGlCQUFpQixXQUFXO0FBQzFGLFFBQU0sVUFBVSxJQUFVLDRCQUFxQjtBQUFBLElBQzdDLE9BQU87QUFBQSxJQUNQLFVBQVU7QUFBQSxJQUNWLG1CQUFtQjtBQUFBLElBQ25CLFdBQVc7QUFBQSxFQUNiLENBQUM7QUFDRCxRQUFNLE9BQU8sSUFBVSxZQUFLLElBQVUscUJBQWMsTUFBTSxNQUFNLElBQUksRUFBRSxHQUFHLE9BQU87QUFDaEYsSUFBRSxJQUFJLElBQUk7QUFFVixNQUFJLFNBQVMsY0FBYztBQUN6QixVQUFNLE9BQU8sSUFBVTtBQUFBLE1BQ3JCLElBQVUsMEJBQW1CLE1BQU0sQ0FBQztBQUFBLE1BQ3BDLElBQVUsNEJBQXFCLEVBQUUsT0FBTyxVQUFVLFVBQVUsVUFBVSxtQkFBbUIsS0FBSyxXQUFXLEtBQUssQ0FBQztBQUFBLElBQ2pIO0FBQ0EsTUFBRSxJQUFJLElBQUk7QUFBQSxFQUNaLFdBQVcsU0FBUyxnQkFBZ0I7QUFDbEMsVUFBTSxTQUFTLElBQVUsNEJBQXFCLEVBQUUsT0FBTyxVQUFVLFVBQVUsVUFBVSxtQkFBbUIsTUFBTSxXQUFXLEtBQUssQ0FBQztBQUMvSCxVQUFNLElBQUksSUFBVSxZQUFLLElBQVUsbUJBQVksS0FBSyxNQUFNLElBQUksR0FBRyxNQUFNO0FBQ3ZFLFVBQU0sSUFBSSxJQUFVLFlBQUssSUFBVSxtQkFBWSxNQUFNLEtBQUssSUFBSSxHQUFHLE1BQU07QUFDdkUsTUFBRSxJQUFJLEdBQUcsQ0FBQztBQUFBLEVBQ1osT0FBTztBQUVMLFVBQU0sU0FBUyxJQUFVLDRCQUFxQixFQUFFLE9BQU8sVUFBVSxVQUFVLFNBQVUsbUJBQW1CLEtBQUssV0FBVyxLQUFLLENBQUM7QUFDOUgsYUFBUyxJQUFJLEdBQUcsSUFBSSxHQUFHLEtBQUs7QUFDMUIsWUFBTSxNQUFNLElBQVUsWUFBSyxJQUFVLG1CQUFZLEtBQUssTUFBTSxJQUFJLEdBQUcsTUFBTTtBQUN6RSxVQUFJLFNBQVMsSUFBSyxJQUFJLEtBQUssS0FBTTtBQUNqQyxRQUFFLElBQUksR0FBRztBQUFBLElBQ1g7QUFBQSxFQUNGO0FBQ0EsU0FBTztBQUNUO0FBRUEsU0FBUyx1QkFBdUIsS0FBK0IsTUFBMkI7QUFDeEYsUUFBTSxJQUFJLElBQVUsYUFBTTtBQUMxQixRQUFNLFVBQVUsSUFBVSw0QkFBcUI7QUFBQSxJQUM3QyxPQUFPO0FBQUEsSUFDUCxVQUFVO0FBQUEsSUFDVixtQkFBbUI7QUFBQSxJQUNuQixXQUFXO0FBQUEsRUFDYixDQUFDO0FBQ0QsUUFBTSxPQUFPLElBQVUsWUFBSyxJQUFVLHFCQUFjLEtBQUssTUFBTSxJQUFJLElBQUksS0FBSyxFQUFFLEdBQUcsT0FBTztBQUN4RixJQUFFLElBQUksSUFBSTtBQUNWLElBQUUsU0FBUyxJQUFJLElBQUksQ0FBQyxHQUFHLElBQUksQ0FBQyxHQUFHLElBQUksQ0FBQyxDQUFDO0FBQ3JDLElBQUUsU0FBUyxJQUFJO0FBQ2YsU0FBTztBQUNUO0FBRUEsU0FBUyxvQkFBaUM7QUFDeEMsUUFBTSxJQUFJLElBQVUsYUFBTTtBQUMxQixRQUFNLFFBQVEsSUFBVTtBQUFBLElBQ3RCLElBQVUsd0JBQWlCLE1BQU0sTUFBTSxLQUFLLENBQUM7QUFBQSxJQUM3QyxJQUFVLDRCQUFxQixFQUFFLE9BQU8sU0FBVSxXQUFXLElBQUksQ0FBQztBQUFBLEVBQ3BFO0FBQ0EsUUFBTSxTQUFTLElBQUk7QUFDbkIsUUFBTSxhQUFhO0FBQ25CLElBQUUsSUFBSSxLQUFLO0FBQ1gsUUFBTSxhQUFhLElBQVUsNEJBQXFCLEVBQUUsT0FBTyxVQUFVLFdBQVcsS0FBSyxDQUFDO0FBQ3RGLGFBQVcsQ0FBQyxHQUFHLEdBQUcsR0FBRyxDQUFDLEtBQUs7QUFBQSxJQUN6QixDQUFDLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxJQUNoQixDQUFDLEtBQUssS0FBSyxLQUFLLElBQUk7QUFBQSxJQUNwQixDQUFDLElBQU0sS0FBSyxNQUFNLEdBQUc7QUFBQSxFQUN2QixHQUFHO0FBQ0QsVUFBTSxPQUFPLElBQVUsWUFBSyxtQkFBbUIsVUFBVTtBQUN6RCxTQUFLLFNBQVMsSUFBSSxHQUFHLEdBQUcsQ0FBQztBQUN6QixTQUFLLE1BQU0sVUFBVSxDQUFDO0FBQ3RCLFNBQUssYUFBYTtBQUNsQixNQUFFLElBQUksSUFBSTtBQUFBLEVBQ1o7QUFDQSxTQUFPO0FBQ1Q7QUFFTyxTQUFTLFdBQVcsT0FBb0IsUUFBaUM7QUFDOUUsUUFBTSxRQUFRLElBQVUsYUFBTTtBQUM5QixRQUFNLElBQUksS0FBSztBQUdmLFFBQU0sSUFBSSxvQkFBb0IsQ0FBQztBQUcvQixRQUFNLFlBQVksSUFBVSxxQkFBYztBQUMxQyxRQUFNLFdBQVcsVUFBVSxLQUFLLGdDQUFnQztBQUNoRSxXQUFTLGFBQW1CO0FBQzVCLFdBQVMsUUFBYztBQUN2QixXQUFTLFFBQWM7QUFDdkIsV0FBUyxPQUFPLElBQUksR0FBRyxDQUFDO0FBRXhCLFFBQU0sV0FBVyxVQUFVLEtBQUssZ0NBQWdDO0FBQ2hFLFdBQVMsYUFBbUI7QUFDNUIsV0FBUyxRQUFjO0FBQ3ZCLFdBQVMsUUFBYztBQUN2QixXQUFTLE9BQU8sSUFBSSxHQUFHLENBQUM7QUFFeEIsUUFBTSxXQUFXLElBQVUsNEJBQXFCLEVBQUUsS0FBSyxVQUFVLFdBQVcsTUFBTSxXQUFXLEVBQUksQ0FBQztBQUNsRyxRQUFNLGtCQUFrQixJQUFVLDRCQUFxQixFQUFFLEtBQUssVUFBVSxPQUFPLFVBQVUsV0FBVyxLQUFLLENBQUM7QUFDMUcsUUFBTSxpQkFBaUIsSUFBVSw0QkFBcUIsRUFBRSxLQUFLLFVBQVUsT0FBTyxVQUFVLFdBQVcsS0FBSyxDQUFDO0FBQ3pHLFFBQU0sV0FBVyxJQUFVLDRCQUFxQixFQUFFLEtBQUssVUFBVSxXQUFXLE1BQU0sV0FBVyxFQUFJLENBQUM7QUFFbEcsUUFBTSxhQUFhLElBQVUsNEJBQXFCLEVBQUUsT0FBTyxVQUFVLFdBQVcsTUFBTSxXQUFXLEtBQUssQ0FBQztBQUN2RyxRQUFNLGdCQUFnQixJQUFVLDRCQUFxQixFQUFFLEtBQUssVUFBVSxPQUFPLFNBQVUsV0FBVyxJQUFJLENBQUM7QUFDdkcsUUFBTSxrQkFBa0IsSUFBVSw0QkFBcUIsRUFBRSxLQUFLLFVBQVUsT0FBTyxTQUFVLFdBQVcsS0FBSyxDQUFDO0FBQzFHLFFBQU0sZ0JBQWdCLElBQVUsNEJBQXFCLEVBQUUsS0FBSyxVQUFVLE9BQU8sVUFBVSxXQUFXLEtBQUssQ0FBQztBQUV4RyxRQUFNLFlBQThCLENBQUM7QUFDckMsUUFBTSxlQUFzQyxDQUFDO0FBQzdDLFFBQU0sZ0JBQWtDLENBQUM7QUFDekMsUUFBTSxRQUFpRSxDQUFDO0FBQ3hFLFFBQU0sWUFBWSxvQkFBSSxJQUF3QjtBQUc5QyxRQUFNLFNBQVMsUUFBUTtBQUN2QixRQUFNLFdBQVcseUJBQXlCLE9BQU8sUUFBUSxJQUFJLFVBQVUsVUFBVSxDQUFDO0FBQ2xGLFdBQVMsU0FBUyxJQUFJLEdBQUcsT0FBTyxNQUFNO0FBQ3RDLFFBQU0sSUFBSSxRQUFRO0FBQ2xCLGVBQWEsS0FBSyxFQUFFLFNBQVMsR0FBRyxTQUFTLEdBQUcsUUFBUSxJQUFJLE1BQU0sS0FBSyxTQUFTLElBQUksQ0FBQztBQUVqRixhQUFXLENBQUMsR0FBRyxHQUFHLEdBQUcsRUFBRSxLQUFLO0FBQUEsSUFDMUIsQ0FBQyxLQUFLLEtBQUssSUFBSSxJQUFJO0FBQUEsSUFDbkIsQ0FBQyxJQUFJLEdBQUssS0FBSyxJQUFJO0FBQUEsRUFDckIsR0FBeUM7QUFDdkMsVUFBTSxPQUFPLE9BQU8sU0FBUyxNQUFNLElBQUk7QUFDdkMsU0FBSyxTQUFTLElBQUksR0FBRyxHQUFHLENBQUM7QUFDekIsU0FBSyxTQUFTLElBQUk7QUFDbEIsVUFBTSxJQUFJLElBQUk7QUFDZCxVQUFNLFFBQVEsS0FBSyxnQkFBZ0IsT0FBTztBQUMxQyxRQUFJLE1BQU8sZUFBYyxLQUFLLEtBQUs7QUFDbkMsY0FBVSxLQUFLLEVBQUUsUUFBUSxJQUFVLGVBQVEsR0FBRyxJQUFJLEdBQUcsQ0FBQyxHQUFHLFFBQVEsSUFBSSxDQUFDO0FBQUEsRUFDeEU7QUFDQSxhQUFXLENBQUMsR0FBRyxHQUFHLEdBQUcsRUFBRSxLQUFLO0FBQUEsSUFDMUIsQ0FBQyxJQUFJLEtBQUssR0FBRyxJQUFJO0FBQUEsSUFDakIsQ0FBQyxLQUFLLEtBQUssR0FBRyxHQUFHO0FBQUEsSUFDakIsQ0FBQyxHQUFHLEtBQUssS0FBSyxHQUFHO0FBQUEsRUFDbkIsR0FBeUM7QUFDdkMsVUFBTSxNQUFNLE9BQU8sUUFBUSxNQUFNLElBQUk7QUFDckMsUUFBSSxTQUFTLElBQUksR0FBRyxHQUFHLENBQUM7QUFDeEIsUUFBSSxTQUFTLElBQUk7QUFDakIsVUFBTSxJQUFJLEdBQUc7QUFBQSxFQUNmO0FBQ0EsUUFBTSxJQUFJLHVCQUF1QixDQUFDLElBQUksS0FBSyxDQUFDLEdBQUcsSUFBSSxDQUFDO0FBR3BELFFBQU0sU0FBUyxRQUFRO0FBQ3ZCLFFBQU0sV0FBVyx5QkFBeUIsT0FBTyxRQUFRLElBQUksaUJBQWlCLFVBQVUsQ0FBQztBQUN6RixXQUFTLFNBQVMsSUFBSSxHQUFHLE9BQU8sTUFBTTtBQUN0QyxRQUFNLElBQUksUUFBUTtBQUNsQixlQUFhLEtBQUs7QUFBQSxJQUNoQixTQUFTLE9BQU8sT0FBTyxDQUFDO0FBQUEsSUFDeEIsU0FBUyxPQUFPLE9BQU8sQ0FBQztBQUFBLElBQ3hCLFFBQVE7QUFBQSxJQUNSLE1BQU0sT0FBTyxPQUFPLENBQUMsSUFBSTtBQUFBLElBQ3pCLFNBQVMsT0FBTyxPQUFPLENBQUMsSUFBSTtBQUFBLEVBQzlCLENBQUM7QUFFRCxhQUFXLENBQUMsSUFBSSxJQUFJLElBQUksQ0FBQyxLQUFLO0FBQUEsSUFDNUIsQ0FBQyxJQUFJLEtBQUssSUFBSSxJQUFJO0FBQUEsSUFDbEIsQ0FBQyxJQUFJLEtBQUssR0FBRyxJQUFJO0FBQUEsRUFDbkIsR0FBRztBQUNELFVBQU0sS0FBSyxPQUFPLFdBQVcsTUFBTSxJQUFJO0FBQ3ZDLE9BQUcsU0FBUyxJQUFJLE9BQU8sT0FBTyxDQUFDLElBQUksSUFBSSxPQUFPLE9BQU8sQ0FBQyxJQUFJLElBQUksT0FBTyxPQUFPLENBQUMsSUFBSSxFQUFFO0FBQ25GLE9BQUcsTUFBTSxVQUFVLENBQUM7QUFDcEIsVUFBTSxJQUFJLEVBQUU7QUFDWixjQUFVLEtBQUssRUFBRSxRQUFRLElBQVUsZUFBUSxHQUFHLFNBQVMsR0FBRyxHQUFHLFNBQVMsSUFBSSxLQUFLLEdBQUcsU0FBUyxDQUFDLEdBQUcsUUFBUSxNQUFNLEVBQUUsQ0FBQztBQUFBLEVBQ2xIO0FBQ0EsUUFBTSxRQUFRLE9BQU8sUUFBUSxNQUFNLElBQUk7QUFDdkMsUUFBTSxTQUFTLElBQUksT0FBTyxPQUFPLENBQUMsSUFBSSxJQUFJLE9BQU8sT0FBTyxDQUFDLElBQUksS0FBSyxPQUFPLE9BQU8sQ0FBQyxJQUFJLENBQUM7QUFDdEYsUUFBTSxTQUFTLElBQUk7QUFDbkIsUUFBTSxJQUFJLEtBQUs7QUFDZixRQUFNLElBQUksdUJBQXVCLENBQUMsT0FBTyxPQUFPLENBQUMsSUFBSSxJQUFJLE9BQU8sT0FBTyxDQUFDLElBQUksS0FBSyxPQUFPLE9BQU8sQ0FBQyxJQUFJLENBQUMsR0FBRyxHQUFHLENBQUM7QUFHNUcsUUFBTSxTQUFTLFFBQVE7QUFDdkIsUUFBTSxXQUFXLHlCQUF5QixPQUFPLFFBQVEsSUFBSSxnQkFBZ0IsVUFBVSxDQUFDO0FBQ3hGLFdBQVMsU0FBUyxJQUFJLEdBQUcsT0FBTyxNQUFNO0FBQ3RDLFFBQU0sSUFBSSxRQUFRO0FBQ2xCLGVBQWEsS0FBSztBQUFBLElBQ2hCLFNBQVMsT0FBTyxPQUFPLENBQUM7QUFBQSxJQUN4QixTQUFTLE9BQU8sT0FBTyxDQUFDO0FBQUEsSUFDeEIsUUFBUTtBQUFBLElBQ1IsTUFBTSxPQUFPLE9BQU8sQ0FBQyxJQUFJO0FBQUEsSUFDekIsU0FBUyxPQUFPLE9BQU8sQ0FBQyxJQUFJO0FBQUEsRUFDOUIsQ0FBQztBQUVELFFBQU0sVUFBVSxJQUFVLDRCQUFxQixFQUFFLE9BQU8sU0FBVSxXQUFXLEtBQUssQ0FBQztBQUNuRixXQUFTLElBQUksR0FBRyxJQUFJLEdBQUcsS0FBSztBQUMxQixVQUFNLE9BQU8sSUFBVSxZQUFLLElBQVUsbUJBQVksS0FBSyxLQUFLLEVBQUUsR0FBRyxPQUFPO0FBQ3hFLFNBQUssU0FBUyxJQUFJLE9BQU8sT0FBTyxDQUFDLElBQUksS0FBSyxJQUFJLElBQUksT0FBTyxPQUFPLENBQUMsSUFBSSxLQUFLLE9BQU8sT0FBTyxDQUFDLElBQUksRUFBRTtBQUMvRixTQUFLLGdCQUFnQjtBQUNyQixTQUFLLGFBQWE7QUFDbEIsVUFBTSxJQUFJLElBQUk7QUFBQSxFQUNoQjtBQUNBLFFBQU0sY0FBa0Q7QUFBQSxJQUN0RCxDQUFDLEtBQUssS0FBSyxJQUFJLEdBQUc7QUFBQSxJQUNsQixDQUFDLElBQUksS0FBSyxJQUFJLElBQUk7QUFBQSxJQUNsQixDQUFDLEdBQUcsS0FBSyxLQUFLLEdBQUc7QUFBQSxFQUNuQjtBQUNBLGNBQVksUUFBUSxDQUFDLENBQUMsSUFBSSxJQUFJLElBQUksRUFBRSxHQUFHLFFBQVE7QUFDN0MsVUFBTSxJQUFJLE9BQU8sV0FBVyxNQUFNLElBQUk7QUFDdEMsTUFBRSxTQUFTLElBQUksT0FBTyxPQUFPLENBQUMsSUFBSSxJQUFJLE9BQU8sT0FBTyxDQUFDLElBQUksSUFBSSxPQUFPLE9BQU8sQ0FBQyxJQUFJLEVBQUU7QUFDbEYsTUFBRSxTQUFTLElBQUk7QUFDZixVQUFNLElBQUksQ0FBQztBQUNYLFVBQU0sS0FBSyxFQUFFLEtBQUssR0FBRyxPQUFPLEVBQUUsU0FBUyxHQUFHLE9BQU8sTUFBTSxJQUFJLENBQUM7QUFBQSxFQUM5RCxDQUFDO0FBRUQsUUFBTSxpQkFBaUIsSUFBVSw0QkFBcUI7QUFBQSxJQUNwRCxPQUFPO0FBQUEsSUFDUCxVQUFVO0FBQUEsSUFDVixtQkFBbUI7QUFBQSxJQUNuQixXQUFXO0FBQUEsRUFDYixDQUFDO0FBQ0QsYUFBVyxDQUFDLElBQUksSUFBSSxJQUFJLEVBQUUsS0FBSztBQUFBLElBQzdCLENBQUMsSUFBSSxLQUFLLElBQUksR0FBRztBQUFBLElBQ2pCLENBQUMsSUFBSSxLQUFLLElBQUksSUFBSTtBQUFBLEVBQ3BCLEdBQXlDO0FBQ3ZDLFVBQU0sTUFBTSxPQUFPLFFBQVEsTUFBTSxJQUFJO0FBQ3JDLFFBQUksU0FBUyxJQUFJLE9BQU8sT0FBTyxDQUFDLElBQUksSUFBSSxPQUFPLE9BQU8sQ0FBQyxJQUFJLElBQUksT0FBTyxPQUFPLENBQUMsSUFBSSxFQUFFO0FBQ3BGLFFBQUksU0FBUyxJQUFJO0FBQ2pCLFVBQU0sSUFBSSxHQUFHO0FBQUEsRUFDZjtBQUNBLFdBQVMsSUFBSSxHQUFHLElBQUksR0FBRyxLQUFLO0FBQzFCLFVBQU0sTUFBTyxJQUFJLElBQUssS0FBSyxLQUFLO0FBQ2hDLFVBQU0sS0FBSyxPQUFPLE9BQU8sQ0FBQyxJQUFJLEtBQUssSUFBSSxHQUFHLElBQUk7QUFDOUMsVUFBTSxLQUFLLE9BQU8sT0FBTyxDQUFDLElBQUksS0FBSyxJQUFJLEdBQUcsSUFBSTtBQUM5QyxVQUFNLE9BQU8sSUFBVSxZQUFLLElBQVUsd0JBQWlCLE1BQU0sTUFBTSxLQUFLLENBQUMsR0FBRyxPQUFPO0FBQ25GLFNBQUssU0FBUyxJQUFJLElBQUksT0FBTyxPQUFPLENBQUMsSUFBSSxHQUFLLEVBQUU7QUFDaEQsVUFBTSxJQUFJLElBQUk7QUFDZCxVQUFNLE1BQU0sSUFBVSxZQUFLLElBQVUsc0JBQWUsTUFBTSxJQUFJLEVBQUUsR0FBRyxjQUFjO0FBQ2pGLFFBQUksU0FBUyxJQUFJLElBQUksT0FBTyxPQUFPLENBQUMsSUFBSSxLQUFLLEVBQUU7QUFDL0MsVUFBTSxJQUFJLEdBQUc7QUFBQSxFQUNmO0FBQ0EsUUFBTSxjQUFjLElBQVUsa0JBQVcsU0FBVSxJQUFJLElBQUksR0FBRztBQUM5RCxjQUFZLFNBQVMsSUFBSSxPQUFPLE9BQU8sQ0FBQyxHQUFHLE9BQU8sT0FBTyxDQUFDLElBQUksSUFBSSxPQUFPLE9BQU8sQ0FBQyxDQUFDO0FBQ2xGLFFBQU0sSUFBSSxXQUFXO0FBR3JCLFFBQU0sU0FBUyxRQUFRO0FBQ3ZCLFFBQU0sV0FBVyx5QkFBeUIsT0FBTyxRQUFRLElBQUksWUFBWSxlQUFlLENBQUM7QUFDekYsV0FBUyxTQUFTLElBQUksR0FBRyxPQUFPLE1BQU07QUFDdEMsUUFBTSxJQUFJLFFBQVE7QUFDbEIsZUFBYSxLQUFLO0FBQUEsSUFDaEIsU0FBUyxPQUFPLE9BQU8sQ0FBQztBQUFBLElBQ3hCLFNBQVMsT0FBTyxPQUFPLENBQUM7QUFBQSxJQUN4QixRQUFRO0FBQUEsSUFDUixNQUFNLE9BQU8sT0FBTyxDQUFDLElBQUk7QUFBQSxJQUN6QixTQUFTLE9BQU8sT0FBTyxDQUFDLElBQUk7QUFBQSxFQUM5QixDQUFDO0FBR0QsUUFBTSxPQUFPLE9BQU8sUUFBUSxNQUFNLElBQUk7QUFDdEMsT0FBSyxTQUFTLElBQUksT0FBTyxPQUFPLENBQUMsSUFBSSxHQUFHLE9BQU8sT0FBTyxDQUFDLElBQUksS0FBSyxPQUFPLE9BQU8sQ0FBQyxJQUFJLENBQUM7QUFDcEYsT0FBSyxTQUFTLElBQUk7QUFDbEIsUUFBTSxJQUFJLElBQUk7QUFFZCxhQUFXLENBQUMsSUFBSSxJQUFJLElBQUksSUFBSSxFQUFFLEtBQUs7QUFBQSxJQUNqQyxDQUFDLEtBQUssR0FBSyxHQUFHLE1BQU0sR0FBRztBQUFBLElBQ3ZCLENBQUMsSUFBSSxLQUFLLEtBQUssR0FBSyxJQUFJO0FBQUEsSUFDeEIsQ0FBQyxJQUFJLEtBQUssS0FBSyxNQUFNLEdBQUc7QUFBQSxFQUMxQixHQUFpRDtBQUMvQyxVQUFNLFFBQVEsT0FBTyxTQUFTLE1BQU0sSUFBSTtBQUN4QyxVQUFNLFNBQVMsSUFBSSxPQUFPLE9BQU8sQ0FBQyxJQUFJLElBQUksT0FBTyxPQUFPLENBQUMsSUFBSSxJQUFJLE9BQU8sT0FBTyxDQUFDLElBQUksRUFBRTtBQUN0RixVQUFNLE1BQU0sVUFBVSxFQUFFO0FBQ3hCLFVBQU0sU0FBUyxJQUFJO0FBQ25CLFVBQU0sSUFBSSxLQUFLO0FBQ2YsY0FBVSxLQUFLLEVBQUUsUUFBUSxJQUFVLGVBQVEsTUFBTSxTQUFTLEdBQUcsTUFBTSxTQUFTLElBQUksS0FBSyxNQUFNLFNBQVMsQ0FBQyxHQUFHLFFBQVEsSUFBTSxHQUFHLENBQUM7QUFBQSxFQUM1SDtBQUNBLFFBQU0sV0FBVyxJQUFVLGtCQUFXLFNBQVUsSUFBSSxJQUFJLEdBQUc7QUFDM0QsV0FBUyxTQUFTLElBQUksT0FBTyxPQUFPLENBQUMsR0FBRyxPQUFPLE9BQU8sQ0FBQyxJQUFJLElBQUksT0FBTyxPQUFPLENBQUMsQ0FBQztBQUMvRSxRQUFNLElBQUksUUFBUTtBQUdsQixRQUFNLFNBQVMsUUFBUTtBQUN2QixRQUFNLFdBQVcseUJBQXlCLE9BQU8sUUFBUSxJQUFJLGlCQUFpQixVQUFVLENBQUM7QUFDekYsV0FBUyxTQUFTLElBQUksR0FBRyxPQUFPLE1BQU07QUFDdEMsUUFBTSxJQUFJLFFBQVE7QUFDbEIsZUFBYSxLQUFLO0FBQUEsSUFDaEIsU0FBUyxPQUFPLE9BQU8sQ0FBQztBQUFBLElBQ3hCLFNBQVMsT0FBTyxPQUFPLENBQUM7QUFBQSxJQUN4QixRQUFRO0FBQUEsSUFDUixNQUFNLE9BQU8sT0FBTyxDQUFDLElBQUk7QUFBQSxJQUN6QixTQUFTLE9BQU8sT0FBTyxDQUFDLElBQUk7QUFBQSxFQUM5QixDQUFDO0FBR0QsUUFBTSxhQUFhLE9BQU8saUJBQWlCLE1BQU0sSUFBSTtBQUNyRCxhQUFXLFNBQVMsSUFBSSxPQUFPLE9BQU8sQ0FBQyxJQUFJLEdBQUcsT0FBTyxPQUFPLENBQUMsSUFBSSxLQUFLLE9BQU8sT0FBTyxDQUFDLElBQUksQ0FBQztBQUMxRixRQUFNLElBQUksVUFBVTtBQUNwQixZQUFVLEtBQUs7QUFBQSxJQUNiLFFBQVEsSUFBVSxlQUFRLE9BQU8sT0FBTyxDQUFDLElBQUksR0FBRyxPQUFPLE9BQU8sQ0FBQyxJQUFJLElBQUksT0FBTyxPQUFPLENBQUMsSUFBSSxDQUFDO0FBQUEsSUFDM0YsUUFBUTtBQUFBLEVBQ1YsQ0FBQztBQUdELFFBQU0sWUFBd0M7QUFBQSxJQUM1QyxDQUFDLEtBQUssS0FBSyxFQUFFO0FBQUEsSUFDYixDQUFDLElBQUksS0FBSyxFQUFFO0FBQUEsSUFDWixDQUFDLElBQUksS0FBSyxHQUFHO0FBQUEsSUFDYixDQUFDLEtBQUssS0FBSyxHQUFHO0FBQUEsRUFDaEI7QUFDQSxZQUFVLFFBQVEsQ0FBQyxDQUFDLElBQUksSUFBSSxFQUFFLEdBQUcsUUFBUTtBQUN2QyxVQUFNLE9BQU8sT0FBTyxZQUFZLE1BQU0sSUFBSTtBQUMxQyxTQUFLLFNBQVMsSUFBSSxPQUFPLE9BQU8sQ0FBQyxJQUFJLElBQUksT0FBTyxPQUFPLENBQUMsSUFBSSxJQUFJLE9BQU8sT0FBTyxDQUFDLElBQUksRUFBRTtBQUNyRixVQUFNLElBQUksSUFBSTtBQUNkLFVBQU0sS0FBSyxFQUFFLEtBQUssTUFBTSxPQUFPLEtBQUssU0FBUyxHQUFHLE9BQU8sTUFBTSxNQUFNLElBQUksQ0FBQztBQUFBLEVBQzFFLENBQUM7QUFDRCxRQUFNLFFBQVEsT0FBTyxRQUFRLE1BQU0sSUFBSTtBQUN2QyxRQUFNLFNBQVMsSUFBSSxPQUFPLE9BQU8sQ0FBQyxJQUFJLElBQUksT0FBTyxPQUFPLENBQUMsSUFBSSxLQUFLLE9BQU8sT0FBTyxDQUFDLElBQUksQ0FBQztBQUN0RixRQUFNLFNBQVMsSUFBSTtBQUNuQixRQUFNLElBQUksS0FBSztBQUdmLFFBQU0sU0FBUyxRQUFRO0FBQ3ZCLFFBQU0sV0FBVyx5QkFBeUIsT0FBTyxRQUFRLElBQUksZUFBZSxVQUFVLENBQUM7QUFDdkYsV0FBUyxTQUFTLElBQUksR0FBRyxPQUFPLE1BQU07QUFDdEMsUUFBTSxJQUFJLFFBQVE7QUFDbEIsZUFBYSxLQUFLO0FBQUEsSUFDaEIsU0FBUyxPQUFPLE9BQU8sQ0FBQztBQUFBLElBQ3hCLFNBQVMsT0FBTyxPQUFPLENBQUM7QUFBQSxJQUN4QixRQUFRO0FBQUEsSUFDUixNQUFNLE9BQU8sT0FBTyxDQUFDLElBQUk7QUFBQSxJQUN6QixTQUFTLE9BQU8sT0FBTyxDQUFDLElBQUk7QUFBQSxFQUM5QixDQUFDO0FBR0QsUUFBTSxZQUFZLE9BQU8sVUFBVSxNQUFNLElBQUk7QUFDN0MsWUFBVSxTQUFTLElBQUksT0FBTyxPQUFPLENBQUMsSUFBSSxHQUFHLE9BQU8sT0FBTyxDQUFDLElBQUksS0FBSyxPQUFPLE9BQU8sQ0FBQyxJQUFJLENBQUM7QUFDekYsUUFBTSxJQUFJLFNBQVM7QUFDbkIsWUFBVSxLQUFLO0FBQUEsSUFDYixRQUFRLElBQVUsZUFBUSxPQUFPLE9BQU8sQ0FBQyxJQUFJLEdBQUcsT0FBTyxPQUFPLENBQUMsSUFBSSxJQUFJLE9BQU8sT0FBTyxDQUFDLElBQUksQ0FBQztBQUFBLElBQzNGLFFBQVE7QUFBQSxFQUNWLENBQUM7QUFFRCxXQUFTLElBQUksR0FBRyxJQUFJLEdBQUcsS0FBSztBQUMxQixVQUFNLE1BQU8sSUFBSSxJQUFLLEtBQUssS0FBSyxJQUFJO0FBQ3BDLFVBQU0sVUFBVSxPQUFPLGNBQWMsTUFBTSxJQUFJO0FBQy9DLFlBQVEsU0FBUyxJQUFJLE9BQU8sT0FBTyxDQUFDLElBQUksS0FBSyxJQUFJLEdBQUcsSUFBSSxJQUFJLE9BQU8sT0FBTyxDQUFDLElBQUksS0FBSyxPQUFPLE9BQU8sQ0FBQyxJQUFJLEtBQUssSUFBSSxHQUFHLElBQUksRUFBRTtBQUN6SCxVQUFNLElBQUksT0FBTztBQUFBLEVBQ25CO0FBQ0EsYUFBVyxDQUFDLElBQUksSUFBSSxFQUFFLEtBQUs7QUFBQSxJQUN6QixDQUFDLElBQUksS0FBSyxHQUFHO0FBQUEsSUFDYixDQUFDLEtBQUssS0FBSyxFQUFFO0FBQUEsSUFDYixDQUFDLElBQUksS0FBSyxFQUFFO0FBQUEsSUFDWixDQUFDLEtBQUssR0FBSyxHQUFHO0FBQUEsRUFDaEIsR0FBRztBQUNELFVBQU0sT0FBTyxrQkFBa0I7QUFDL0IsU0FBSyxTQUFTLElBQUksT0FBTyxPQUFPLENBQUMsSUFBSSxJQUFJLE9BQU8sT0FBTyxDQUFDLElBQUksSUFBSSxPQUFPLE9BQU8sQ0FBQyxJQUFJLEVBQUU7QUFDckYsVUFBTSxJQUFJLElBQUk7QUFBQSxFQUNoQjtBQUNBLFFBQU0sWUFBWSxJQUFVLGtCQUFXLFVBQVUsSUFBSSxJQUFJLEdBQUc7QUFDNUQsWUFBVSxTQUFTLElBQUksT0FBTyxPQUFPLENBQUMsR0FBRyxPQUFPLE9BQU8sQ0FBQyxJQUFJLElBQUksT0FBTyxPQUFPLENBQUMsQ0FBQztBQUNoRixRQUFNLElBQUksU0FBUztBQUduQixFQUFDLE9BQU8sS0FBSyxPQUFPLEVBQWlCLFFBQVEsQ0FBQyxPQUFPO0FBQ25ELFVBQU0sSUFBSSxRQUFRLEVBQUU7QUFDcEIsVUFBTSxRQUFRLGNBQWMsUUFBUTtBQUNwQyxVQUFNLFNBQVMsSUFBSSxFQUFFLFVBQVUsQ0FBQyxHQUFHLEVBQUUsVUFBVSxDQUFDLElBQUksR0FBSyxFQUFFLFVBQVUsQ0FBQyxDQUFDO0FBQ3ZFLFVBQU0sSUFBSSxLQUFLO0FBQ2YsVUFBTSxLQUFLLE1BQU0sZ0JBQWdCLGFBQWE7QUFDOUMsUUFBSSxHQUFJLFdBQVUsSUFBSSxHQUFHLEVBQUUsV0FBVyxFQUFFO0FBRXhDLFVBQU0sUUFBUSxjQUFjLE9BQVE7QUFDcEMsVUFBTSxTQUFTLElBQUksRUFBRSxRQUFRLENBQUMsR0FBRyxFQUFFLFFBQVEsQ0FBQyxJQUFJLEdBQUssRUFBRSxRQUFRLENBQUMsQ0FBQztBQUNqRSxVQUFNLElBQUksS0FBSztBQUNmLFVBQU0sS0FBSyxNQUFNLGdCQUFnQixhQUFhO0FBQzlDLFFBQUksR0FBSSxXQUFVLElBQUksR0FBRyxFQUFFLGFBQWEsRUFBRTtBQUFBLEVBQzVDLENBQUM7QUFHRCxRQUFNLGVBQWUsbUJBQW1CLFVBQVUsT0FBTyxXQUFXO0FBQ3BFLFFBQU0saUJBQWlCLG1CQUFtQixPQUFRO0FBQ2xELGVBQWEsVUFBVTtBQUN2QixpQkFBZSxVQUFVO0FBQ3pCLFFBQU0sSUFBSSxZQUFZO0FBQ3RCLFFBQU0sSUFBSSxjQUFjO0FBR3hCLFFBQU0sWUFBd0IsQ0FBQztBQUMvQixRQUFNLGNBQW1GLENBQUM7QUFFMUYsUUFBTSxlQUE0SDtBQUFBO0FBQUEsSUFFaEksRUFBRSxPQUFPLENBQUMsS0FBSyxJQUFJLEdBQUcsR0FBRyxLQUFLLENBQUMsS0FBSyxJQUFJLEdBQUcsR0FBRyxVQUFVLE1BQU0sWUFBWSxNQUFNO0FBQUEsSUFDaEYsRUFBRSxPQUFPLENBQUMsS0FBSyxJQUFJLEdBQUcsR0FBRyxLQUFLLENBQUMsSUFBSSxHQUFHLEdBQUcsR0FBRyxVQUFVLE1BQU0sWUFBWSxLQUFLO0FBQUEsSUFDN0UsRUFBRSxPQUFPLENBQUMsSUFBSSxHQUFHLEdBQUcsR0FBRyxLQUFLLENBQUMsSUFBSSxHQUFHLEdBQUcsR0FBRyxVQUFVLE1BQU0sWUFBWSxLQUFLO0FBQUEsSUFDM0UsRUFBRSxPQUFPLENBQUMsSUFBSSxHQUFHLEdBQUcsR0FBRyxLQUFLLENBQUMsSUFBSSxJQUFJLENBQUMsR0FBRyxVQUFVLElBQU0sWUFBWSxNQUFNO0FBQUE7QUFBQSxJQUUzRSxFQUFFLE9BQU8sQ0FBQyxNQUFNLElBQUksR0FBRyxHQUFHLEtBQUssQ0FBQyxNQUFNLElBQUksR0FBRyxHQUFHLFVBQVUsSUFBTSxZQUFZLEtBQUs7QUFBQTtBQUFBLElBRWpGLEVBQUUsT0FBTyxDQUFDLEtBQUssR0FBRyxHQUFHLEdBQUcsS0FBSyxDQUFDLEtBQUssR0FBRyxHQUFHLEdBQUcsVUFBVSxNQUFNLFlBQVksS0FBSztBQUFBO0FBQUEsSUFFN0UsRUFBRSxPQUFPLENBQUMsS0FBSyxJQUFJLElBQUksR0FBRyxLQUFLLENBQUMsS0FBSyxJQUFJLEdBQUcsR0FBRyxVQUFVLElBQU0sWUFBWSxLQUFLO0FBQUEsRUFDbEY7QUFFQSxlQUFhLFFBQVEsQ0FBQyxLQUFLLFFBQVE7QUFDakMsVUFBTSxRQUFRLElBQVUsZUFBUSxHQUFHLElBQUksS0FBSztBQUM1QyxVQUFNLE1BQU0sSUFBVSxlQUFRLEdBQUcsSUFBSSxHQUFHO0FBQ3hDLFVBQU0sTUFBTSxJQUFJLE1BQU0sRUFBRSxJQUFJLEtBQUssRUFBRSxVQUFVO0FBQzdDLGNBQVUsS0FBSyxFQUFFLE9BQU8sS0FBSyxLQUFLLFFBQVEsTUFBTSxVQUFVLElBQUksVUFBVSxZQUFZLElBQUksV0FBVyxDQUFDO0FBRXBHLGFBQVMsSUFBSSxHQUFHLElBQUksR0FBRyxLQUFLO0FBQzFCLFlBQU0sTUFBTSxNQUFNLE1BQU0sRUFBRSxLQUFLLEtBQUssR0FBRztBQUN2QyxVQUFJLE1BQU0sSUFBSSxLQUFLLE9BQU8sSUFBSSxhQUFhLElBQU07QUFDakQsVUFBSSxNQUFNLElBQUksS0FBSztBQUNuQixZQUFNLFFBQVEsSUFBVSx3QkFBaUI7QUFBQSxRQUN2QyxNQUFNLE1BQU0sRUFBRSxJQUFJLElBQVUsZUFBUSxJQUFJLElBQUksS0FBSyxLQUFLLENBQUMsQ0FBQztBQUFBLFFBQ3hEO0FBQUEsUUFDQSxJQUFJLE1BQU0sRUFBRSxJQUFJLElBQVUsZUFBUSxJQUFJLElBQUksS0FBSyxLQUFLLENBQUMsQ0FBQztBQUFBLE1BQ3hELENBQUM7QUFDRCxZQUFNLFVBQVUsSUFBVSxvQkFBYSxPQUFPLElBQUksSUFBSSxhQUFhLE9BQU8sS0FBSyxHQUFHLEtBQUs7QUFDdkYsWUFBTSxNQUFNLElBQVUseUJBQWtCO0FBQUEsUUFDdEMsT0FBTyxJQUFJLGFBQWEsV0FBVztBQUFBLFFBQ25DLGFBQWE7QUFBQSxRQUNiLFNBQVM7QUFBQSxNQUNYLENBQUM7QUFDRCxZQUFNLE9BQU8sSUFBVSxZQUFLLFNBQVMsR0FBRztBQUN4QyxZQUFNLElBQUksSUFBSTtBQUNkLGtCQUFZLEtBQUssRUFBRSxNQUFNLEtBQUssT0FBTyxNQUFNLE1BQU0sSUFBSSxJQUFJLENBQUM7QUFBQSxJQUM1RDtBQUFBLEVBQ0YsQ0FBQztBQUdELFFBQU0sYUFBMEIsQ0FBQztBQUNqQyxRQUFNLGdCQUE0QztBQUFBLElBQ2hELENBQUMsSUFBSSxHQUFHLEdBQUc7QUFBQSxJQUNYLENBQUMsSUFBSSxJQUFJLEdBQUc7QUFBQSxJQUNaLENBQUMsS0FBSyxJQUFJLEdBQUc7QUFBQSxFQUNmO0FBQ0EsZ0JBQWMsUUFBUSxDQUFDLElBQUksUUFBUTtBQUNqQyxVQUFNLEtBQUsscUJBQXFCO0FBQ2hDLE9BQUcsU0FBUyxJQUFJLEdBQUcsRUFBRTtBQUNyQixVQUFNLElBQUksRUFBRTtBQUNaLGVBQVcsS0FBSyxFQUFFLFFBQVEsSUFBVSxlQUFRLEdBQUcsRUFBRSxHQUFHLFFBQVEsTUFBTSxNQUFNLElBQUksT0FBTyxNQUFNLElBQUksQ0FBQztBQUFBLEVBQ2hHLENBQUM7QUFHRCxRQUFNLGFBQThCLENBQUM7QUFDckMsUUFBTSxZQUFnSjtBQUFBLElBQ3BKLEVBQUUsUUFBUSxDQUFDLE1BQU0sSUFBSSxHQUFHLEdBQUcsTUFBTSxDQUFDLEtBQUssR0FBRyxHQUFHLEdBQUcsS0FBSyxJQUFJLE1BQU0sQ0FBQyxLQUFLLEtBQUssSUFBSSxHQUFHLE9BQU8sS0FBSztBQUFBLElBQzdGLEVBQUUsUUFBUSxDQUFDLE1BQU0sSUFBSSxHQUFHLEdBQUcsTUFBTSxDQUFDLEtBQUssR0FBRyxJQUFJLEdBQUcsS0FBSyxJQUFJLE1BQU0sQ0FBQyxNQUFNLE1BQU0sSUFBSSxHQUFHLE9BQU8sSUFBSTtBQUFBLElBQy9GLEVBQUUsUUFBUSxDQUFDLE1BQU0sSUFBSSxHQUFHLEdBQUcsTUFBTSxDQUFDLEtBQUssR0FBRyxLQUFLLEdBQUcsS0FBSyxJQUFJLE1BQU0sQ0FBQyxLQUFLLEtBQUssR0FBRyxHQUFHLE9BQU8sS0FBSztBQUFBLEVBQ2hHO0FBQ0EsWUFBVSxRQUFRLENBQUMsSUFBSSxRQUFRO0FBQzdCLFVBQU0sU0FBUyxxQkFBcUI7QUFDcEMsV0FBTyxTQUFTLElBQUksR0FBRyxHQUFHLE1BQU07QUFDaEMsVUFBTSxJQUFJLE1BQU07QUFDaEIsZUFBVyxLQUFLO0FBQUEsTUFDZCxZQUFZLElBQVUsZUFBUSxHQUFHLEdBQUcsTUFBTTtBQUFBLE1BQzFDLFFBQVEsSUFBVSxlQUFRLEdBQUcsR0FBRyxNQUFNO0FBQUEsTUFDdEMsV0FBVyxJQUFVLGVBQVEsR0FBRyxHQUFHLElBQUksRUFBRSxVQUFVO0FBQUEsTUFDbkQsVUFBVSxHQUFHO0FBQUEsTUFDYixZQUFZLEdBQUc7QUFBQSxNQUNmLE9BQU8sTUFBTTtBQUFBLE1BQ2IsU0FBUyxJQUFVLGVBQVEsR0FBRyxHQUFHLElBQUksRUFBRSxVQUFVO0FBQUEsTUFDakQsUUFBUTtBQUFBLE1BQ1IsVUFBVTtBQUFBLE1BQ1YsTUFBTTtBQUFBLElBQ1IsQ0FBQztBQUFBLEVBQ0gsQ0FBQztBQUdELFFBQU0sY0FBNEIsQ0FBQztBQUNuQyxRQUFNLFlBQWdIO0FBQUEsSUFDcEgsRUFBRSxRQUFRLENBQUMsS0FBSyxJQUFJLEdBQUcsR0FBRyxNQUFNLENBQUMsS0FBSyxHQUFHLEdBQUcsR0FBRyxLQUFLLElBQUksT0FBTyxLQUFLO0FBQUEsSUFDcEUsRUFBRSxRQUFRLENBQUMsS0FBSyxJQUFJLEVBQUUsR0FBRyxNQUFNLENBQUMsS0FBSyxHQUFHLElBQUksR0FBRyxLQUFLLElBQUksT0FBTyxLQUFLO0FBQUEsSUFDcEUsRUFBRSxRQUFRLENBQUMsS0FBSyxHQUFHLEdBQUcsR0FBRyxNQUFNLENBQUMsS0FBSyxHQUFHLEdBQUcsR0FBRyxLQUFLLElBQUksT0FBTyxJQUFJO0FBQUEsRUFDcEU7QUFDQSxZQUFVLFFBQVEsQ0FBQyxJQUFJLFFBQVE7QUFDN0IsVUFBTSxFQUFFLE9BQU8sUUFBUSxVQUFVLElBQUksc0JBQXNCO0FBQzNELFdBQU8sU0FBUyxJQUFJLEdBQUcsR0FBRyxNQUFNO0FBQ2hDLFVBQU0sSUFBSSxNQUFNO0FBQ2hCLGdCQUFZLEtBQUs7QUFBQSxNQUNmLFlBQVksSUFBVSxlQUFRLEdBQUcsR0FBRyxNQUFNO0FBQUEsTUFDMUMsUUFBUSxJQUFVLGVBQVEsR0FBRyxHQUFHLE1BQU07QUFBQSxNQUN0QyxXQUFXLElBQVUsZUFBUSxHQUFHLEdBQUcsSUFBSSxFQUFFLFVBQVU7QUFBQSxNQUNuRCxVQUFVLEdBQUc7QUFBQSxNQUNiLFlBQVksR0FBRztBQUFBLE1BQ2YsT0FBTyxNQUFNO0FBQUEsTUFDYixRQUFRO0FBQUEsTUFDUixNQUFNO0FBQUEsTUFDTjtBQUFBLElBQ0YsQ0FBQztBQUFBLEVBQ0gsQ0FBQztBQUdELFFBQU0sZUFBOEIsQ0FBQztBQUNyQyxRQUFNLFdBQWlIO0FBQUEsSUFDckgsRUFBRSxRQUFRLENBQUMsR0FBRyxJQUFJLEdBQUcsR0FBRyxLQUFLLENBQUMsR0FBRyxNQUFNLEtBQUssR0FBRyxRQUFRLEtBQUssT0FBTyxFQUFJO0FBQUEsSUFDdkUsRUFBRSxRQUFRLENBQUMsR0FBRyxJQUFJLElBQUksR0FBRyxLQUFLLENBQUMsR0FBRyxLQUFLLElBQUksR0FBRyxRQUFRLEtBQUssT0FBTyxJQUFJO0FBQUEsSUFDdEUsRUFBRSxRQUFRLENBQUMsS0FBSyxJQUFJLElBQUksR0FBRyxLQUFLLENBQUMsT0FBTyxLQUFLLEtBQUssR0FBRyxRQUFRLEtBQUssT0FBTyxJQUFJO0FBQUEsSUFDN0UsRUFBRSxRQUFRLENBQUMsS0FBSyxJQUFJLElBQUksR0FBRyxLQUFLLENBQUMsTUFBTSxNQUFNLElBQUksR0FBRyxRQUFRLEtBQUssT0FBTyxJQUFJO0FBQUEsRUFDOUU7QUFDQSxXQUFTLFFBQVEsQ0FBQyxPQUFPO0FBQ3ZCLFVBQU0sRUFBRSxPQUFPLE9BQU8sUUFBUSxJQUFJLHVCQUF1QjtBQUN6RCxVQUFNLFNBQVMsSUFBSSxHQUFHLEdBQUcsTUFBTTtBQUMvQixVQUFNLElBQUksS0FBSztBQUNmLGlCQUFhLEtBQUs7QUFBQSxNQUNoQixRQUFRLElBQVUsZUFBUSxHQUFHLEdBQUcsTUFBTTtBQUFBLE1BQ3RDLEtBQUssSUFBVSxlQUFRLEdBQUcsR0FBRyxHQUFHLEVBQUUsVUFBVTtBQUFBLE1BQzVDLFFBQVE7QUFBQSxNQUNSLFFBQVEsR0FBRztBQUFBLE1BQ1gsT0FBTyxHQUFHO0FBQUEsTUFDVixRQUFRO0FBQUEsTUFDUixNQUFNO0FBQUEsTUFDTjtBQUFBLElBQ0YsQ0FBQztBQUFBLEVBQ0gsQ0FBQztBQUdELFFBQU0sVUFBeUIsQ0FBQztBQUNoQyxRQUFNLGNBQWlGO0FBQUE7QUFBQSxJQUVyRixFQUFFLElBQUksYUFBYSxNQUFNLGNBQWMsS0FBSyxDQUFDLEtBQUssSUFBSSxHQUFHLEVBQUU7QUFBQSxJQUMzRCxFQUFFLElBQUksZUFBZSxNQUFNLGdCQUFnQixLQUFLLENBQUMsSUFBSSxJQUFJLEdBQUcsRUFBRTtBQUFBLElBQzlELEVBQUUsSUFBSSxjQUFjLE1BQU0sZUFBZSxLQUFLLENBQUMsS0FBSyxJQUFJLEdBQUcsRUFBRTtBQUFBO0FBQUEsSUFFN0QsRUFBRSxJQUFJLGdCQUFnQixNQUFNLGVBQWUsS0FBSyxDQUFDLE1BQU0sSUFBSSxHQUFHLEVBQUU7QUFBQSxJQUNoRSxFQUFFLElBQUksZUFBZSxNQUFNLGNBQWMsS0FBSyxDQUFDLE1BQU0sSUFBSSxHQUFHLEVBQUU7QUFBQSxJQUM5RCxFQUFFLElBQUksaUJBQWlCLE1BQU0sZ0JBQWdCLEtBQUssQ0FBQyxNQUFNLElBQUksQ0FBQyxFQUFFO0FBQUE7QUFBQSxJQUVoRSxFQUFFLElBQUksZ0JBQWdCLE1BQU0sY0FBYyxLQUFLLENBQUMsS0FBSyxJQUFJLEdBQUcsRUFBRTtBQUFBLElBQzlELEVBQUUsSUFBSSxrQkFBa0IsTUFBTSxnQkFBZ0IsS0FBSyxDQUFDLEtBQUssR0FBRyxHQUFHLEVBQUU7QUFBQTtBQUFBLElBRWpFLEVBQUUsSUFBSSxnQkFBZ0IsTUFBTSxjQUFjLEtBQUssQ0FBQyxJQUFJLElBQUksSUFBSSxFQUFFO0FBQUEsSUFDOUQsRUFBRSxJQUFJLGtCQUFrQixNQUFNLGdCQUFnQixLQUFLLENBQUMsS0FBSyxJQUFJLElBQUksRUFBRTtBQUFBLEVBQ3JFO0FBQ0EsY0FBWSxRQUFRLENBQUMsSUFBSSxRQUFRO0FBQy9CLFVBQU0sT0FBTyxpQkFBaUIsR0FBRyxJQUFJO0FBQ3JDLFNBQUssU0FBUyxJQUFJLEdBQUcsR0FBRyxHQUFHO0FBQzNCLFVBQU0sSUFBSSxJQUFJO0FBQ2QsWUFBUSxLQUFLO0FBQUEsTUFDWCxJQUFJLEdBQUc7QUFBQSxNQUNQLE1BQU0sR0FBRztBQUFBLE1BQ1QsS0FBSyxJQUFVLGVBQVEsR0FBRyxHQUFHLEdBQUc7QUFBQSxNQUNoQyxPQUFPLEdBQUcsSUFBSSxDQUFDO0FBQUEsTUFDZixPQUFPLE1BQU07QUFBQSxNQUNiLFdBQVc7QUFBQSxNQUNYO0FBQUEsSUFDRixDQUFDO0FBQUEsRUFDSCxDQUFDO0FBR0QsUUFBTSxVQUF1QixDQUFDO0FBQzlCLFFBQU0sY0FRQTtBQUFBO0FBQUEsSUFFSixFQUFFLElBQUksYUFBYSxNQUFNLGFBQWEsUUFBUSxDQUFDLEtBQUssSUFBSSxHQUFHLEdBQUcsSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLEtBQUssT0FBTyxLQUFLO0FBQUEsSUFDbkcsRUFBRSxJQUFJLGFBQWEsTUFBTSxhQUFhLFFBQVEsQ0FBQyxNQUFNLElBQUksR0FBRyxHQUFHLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxHQUFLLE9BQU8sS0FBSztBQUFBLElBQ3BHLEVBQUUsSUFBSSxhQUFhLE1BQU0sYUFBYSxRQUFRLENBQUMsR0FBRyxJQUFJLElBQUksR0FBRyxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksS0FBSyxPQUFPLElBQUk7QUFBQTtBQUFBLElBRWpHLEVBQUUsSUFBSSxjQUFjLE1BQU0sZ0JBQWdCLFFBQVEsQ0FBQyxJQUFJLEdBQUcsR0FBRyxHQUFHLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxHQUFLLE9BQU8sS0FBSztBQUFBLElBQ3JHLEVBQUUsSUFBSSxjQUFjLE1BQU0sZ0JBQWdCLFFBQVEsQ0FBQyxLQUFLLElBQUksR0FBRyxHQUFHLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxLQUFLLE9BQU8sSUFBSTtBQUFBLElBQ3RHLEVBQUUsSUFBSSxjQUFjLE1BQU0sZ0JBQWdCLFFBQVEsQ0FBQyxLQUFLLElBQUksSUFBSSxHQUFHLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxLQUFLLE9BQU8sS0FBSztBQUFBLEVBQzFHO0FBQ0EsY0FBWSxRQUFRLENBQUMsSUFBSSxRQUFRO0FBQy9CLFVBQU0sUUFBUSxHQUFHLFNBQVMsY0FBYyxPQUFPLFdBQVcsT0FBTyxhQUFhLE1BQU0sSUFBSTtBQUN4RixTQUFLLFNBQVMsSUFBSSxHQUFHLEdBQUcsTUFBTTtBQUM5QixVQUFNLElBQUksSUFBSTtBQUNkLFVBQU0sU0FBMkIsQ0FBQztBQUNsQyxRQUFJLEdBQUcsU0FBUyxnQkFBZ0I7QUFDOUIsWUFBTSxLQUFLLEtBQUssZ0JBQWdCLFFBQVE7QUFDeEMsWUFBTSxLQUFLLEtBQUssZ0JBQWdCLFFBQVE7QUFDeEMsVUFBSSxHQUFJLFFBQU8sS0FBSyxFQUFFO0FBQ3RCLFVBQUksR0FBSSxRQUFPLEtBQUssRUFBRTtBQUFBLElBQ3hCO0FBQ0EsWUFBUSxLQUFLO0FBQUEsTUFDWCxJQUFJLEdBQUc7QUFBQSxNQUNQLE1BQU0sR0FBRztBQUFBLE1BQ1QsWUFBWSxJQUFVLGVBQVEsR0FBRyxHQUFHLE1BQU07QUFBQSxNQUMxQyxLQUFLLElBQVUsZUFBUSxHQUFHLEdBQUcsTUFBTTtBQUFBLE1BQ25DLFNBQVMsR0FBRztBQUFBLE1BQ1osU0FBUyxHQUFHO0FBQUEsTUFDWixTQUFTLEdBQUc7QUFBQSxNQUNaLE9BQU8sR0FBRztBQUFBLE1BQ1YsT0FBTyxNQUFNO0FBQUEsTUFDYixRQUFRLEdBQUcsU0FBUyxjQUFjLE1BQU07QUFBQSxNQUN4QztBQUFBLE1BQ0E7QUFBQSxJQUNGLENBQUM7QUFBQSxFQUNILENBQUM7QUFHRCxRQUFNLFFBQXFCLENBQUM7QUFDNUIsUUFBTSxjQUFrRDtBQUFBLElBQ3RELENBQUMsR0FBRyxJQUFJLEdBQUcsRUFBRTtBQUFBLElBQ2IsQ0FBQyxLQUFLLElBQUksS0FBSyxFQUFFO0FBQUEsSUFDakIsQ0FBQyxJQUFJLElBQUksS0FBSyxFQUFFO0FBQUEsSUFDaEIsQ0FBQyxNQUFNLElBQUksS0FBSyxFQUFFO0FBQUEsSUFDbEIsQ0FBQyxLQUFLLElBQUksS0FBSyxFQUFFO0FBQUEsSUFDakIsQ0FBQyxHQUFHLElBQUksTUFBTSxFQUFFO0FBQUEsRUFDbEI7QUFDQSxjQUFZLFFBQVEsQ0FBQyxDQUFDLElBQUksSUFBSSxJQUFJLEdBQUcsR0FBRyxRQUFRO0FBQzlDLGFBQVMsSUFBSSxHQUFHLElBQUksR0FBRyxLQUFLO0FBQzFCLFlBQU0sUUFBUSxPQUFPLFVBQVUsTUFBTSxJQUFJO0FBQ3pDLFlBQU0sSUFBSSxLQUFLO0FBQ2YsWUFBTSxLQUFLO0FBQUEsUUFDVCxZQUFZLElBQVUsZUFBUSxJQUFJLEtBQUssSUFBSSxLQUFLLEVBQUU7QUFBQSxRQUNsRCxhQUFhLE1BQU0sSUFBSTtBQUFBLFFBQ3ZCLFdBQVc7QUFBQSxRQUNYLE9BQU8sT0FBUSxNQUFNLElBQUs7QUFBQSxRQUMxQixPQUFPLE1BQU0sTUFBTSxJQUFJLEtBQUs7QUFBQSxRQUM1QixNQUFNO0FBQUEsUUFDTixPQUFPLE1BQU0sZ0JBQWdCLE9BQU8sS0FBSztBQUFBLFFBQ3pDLE9BQU8sTUFBTSxnQkFBZ0IsT0FBTyxLQUFLO0FBQUEsTUFDM0MsQ0FBQztBQUFBLElBQ0g7QUFBQSxFQUNGLENBQUM7QUFHRCxRQUFNLFNBQXVGLENBQUM7QUFDOUYsUUFBTSxhQUF5RDtBQUFBLElBQzdELENBQUMsS0FBSyxLQUFLLElBQUksS0FBSyxRQUFRO0FBQUEsSUFDNUIsQ0FBQyxJQUFJLEtBQUssSUFBSSxLQUFLLFFBQVE7QUFBQSxJQUMzQixDQUFDLEdBQUcsS0FBSyxLQUFLLEtBQUssUUFBUTtBQUFBLElBQzNCLENBQUMsTUFBTSxLQUFLLEtBQUssS0FBSyxRQUFRO0FBQUEsSUFDOUIsQ0FBQyxLQUFLLEtBQUssS0FBSyxLQUFLLFFBQVE7QUFBQSxJQUM3QixDQUFDLEdBQUcsS0FBSyxNQUFNLEtBQUssUUFBUTtBQUFBLElBQzVCLENBQUMsS0FBSyxJQUFJLE1BQU0sS0FBSyxRQUFRO0FBQUEsSUFDN0IsQ0FBQyxJQUFJLElBQUksTUFBTSxLQUFLLFFBQVE7QUFBQSxJQUM1QixDQUFDLE1BQU0sSUFBSSxNQUFNLEdBQUssUUFBUTtBQUFBLElBQzlCLENBQUMsS0FBSyxJQUFJLE1BQU0sR0FBSyxRQUFRO0FBQUE7QUFBQSxJQUU3QixDQUFDLE1BQU0sSUFBSSxLQUFLLEtBQUssUUFBUTtBQUFBLElBQzdCLENBQUMsS0FBSyxLQUFLLEtBQUssS0FBSyxRQUFRO0FBQUEsSUFDN0IsQ0FBQyxHQUFHLElBQUksTUFBTSxLQUFLLFFBQVE7QUFBQSxJQUMzQixDQUFDLEtBQUssSUFBSSxNQUFNLEtBQUssUUFBUTtBQUFBLElBQzdCLENBQUMsSUFBSSxJQUFJLE1BQU0sS0FBSyxRQUFRO0FBQUEsRUFDOUI7QUFDQSxhQUFXLFFBQVEsQ0FBQyxDQUFDLEdBQUcsR0FBRyxHQUFHLElBQUksSUFBSSxHQUFHLE1BQU07QUFDN0MsVUFBTSxJQUFJLG1CQUFtQixJQUFJLElBQUk7QUFDckMsTUFBRSxTQUFTLElBQUksR0FBRyxHQUFHLENBQUM7QUFDdEIsVUFBTSxJQUFJLENBQUM7QUFDWCxXQUFPLEtBQUssRUFBRSxLQUFLLEdBQUcsU0FBUyxJQUFVLGVBQVEsR0FBRyxHQUFHLENBQUMsR0FBRyxPQUFPLE1BQU8sSUFBSSxJQUFLLE1BQU0sT0FBTyxJQUFJLElBQUksQ0FBQztBQUFBLEVBQzFHLENBQUM7QUFFRCxTQUFPO0FBQUEsSUFDTDtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEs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LElBQ25FO0FBQ0EsUUFBSSxLQUFLLFFBQVE7QUFDZixhQUFPLEtBQUssTUFBTSxTQUFTO0FBQUEsUUFDekIsR0FBRyxLQUFLLE1BQU0sS0FBSyxPQUFPLElBQUksSUFBSSxHQUFHLElBQUk7QUFBQSxRQUN6QyxHQUFHLEtBQUssTUFBTSxLQUFLLE9BQU8sSUFBSSxJQUFJLEdBQUcsSUFBSTtBQUFBLFFBQ3pDLEdBQUcsS0FBSyxNQUFNLEtBQUssT0FBTyxJQUFJLElBQUksR0FBRyxJQUFJO0FBQUEsUUFDekMsS0FBSyxLQUFLLE1BQU0sS0FBSyxPQUFPLE1BQU0sR0FBRyxJQUFJO0FBQUEsUUFDekMsT0FBTyxLQUFLLE1BQU0sS0FBSyxPQUFPLFFBQVEsR0FBRyxJQUFJO0FBQUEsTUFDL0M7QUFBQSxJQUNGO0FBQ0EsV0FBTyxLQUFLLE1BQU0sU0FBUztBQUFBLE1BQ3pCLEdBQUcsT0FBTyxJQUFJO0FBQUEsTUFDZCxHQUFHLE9BQU8sSUFBSTtBQUFBLE1BQ2QsR0FBRyxPQUFPLElBQUk7QUFBQSxNQUNkLE9BQU8sT0FBTztBQUFBLE1BQ2QsTUFBTSxPQUFPO0FBQUEsSUFDZjtBQUFBLEVBQ0Y7QUFDRjtBQUVBLElBQUksY0FBYzsiLAogICJuYW1lcyI6IFsiVEhSRUUiLCAiZGVzaXJlZFBvcyIsICJkZXNpcmVkTG9vayIsICJUSFJFRSIsICJpc2wiXQp9Cg==
