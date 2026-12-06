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
    practice: "\u822A\u7DDA\u7DF4\u7FD2"
  },
  routes: {
    classic: "\u7D93\u5178\u7FA4\u5CF6",
    icemist: "\u51B0\u9727\u5CFD\u8C37",
    thunderbuoy: "\u96F7\u6D6E\u6A19\u6E2F",
    sunsetbell: "\u65E5\u843D\u9418\u5712",
    outersquall: "\u5916\u6D77\u72C2\u98A8\u6E2F",
    nightlantern: "\u591C\u71C8\u822A\u9053",
    frozenridge: "\u51B0\u810A\u51B7\u93C8",
    cliffcity: "\u61F8\u5D16\u57CE\u540A\u639B"
  },
  routePracticeTag: "\u7DF4\u7FD2",
  routeUnlockedTag: "\u5DF2\u89E3\u9396",
  routeOpenTag: "\u958B\u653E",
  islands: {
    windmill: "\u98A8\u8ECA\u68AF\u7530",
    greenhouse: "\u6EAB\u5BA4\u679C\u5712",
    harbor: "\u85CD\u71C8\u6E2F\u7063",
    icemist: "\u51B0\u9727\u5CFD\u8C37",
    thunderbuoy: "\u96F7\u6D6E\u6A19\u6E2F",
    sunsetbell: "\u65E5\u843D\u9418\u5712",
    outersquall: "\u5916\u6D77\u72C2\u98A8\u6E2F",
    nightlantern: "\u591C\u71C8\u822A\u9053",
    frozenridge: "\u51B0\u810A\u51B7\u93C8",
    cliffcity: "\u61F8\u5D16\u57CE"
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
    c_bell_express: "\u65E5\u843D\u52A0\u6025\u4FE1\u888B",
    c_squall_clocks: "\u72C2\u98A8\u6E2F\u7CBE\u5BC6\u5EA7\u9418",
    c_squall_relay: "\u5916\u6D77\u71C8\u5854\u63A5\u529B\u888B",
    c_squall_plants: "\u6D77\u6E2F\u6EAB\u5BA4\u6D3B\u9AD4\u76C6\u683D",
    c_night_relay: "\u591C\u71C8\u96D9\u7AD9\u63A5\u529B\u90F5\u4EF6",
    c_night_clocks: "\u661F\u591C\u61F7\u9336\u6728\u76D2",
    c_night_plants: "\u591C\u5712\u862D\u82B1\u76C6\u683D",
    c_ridge_plants: "\u96EA\u5DBA\u6696\u68DA\u5E7C\u82D7\u76C6\u683D",
    c_ridge_chilled: "\u51B0\u810A\u6975\u9BAE\u51B7\u93C8\u679C\u7C43",
    c_ridge_relay: "\u5BD2\u5DBA\u4E09\u6BB5\u63A5\u529B\u5C08\u4EF6",
    c_cliff_sling_clocks: "\u61F8\u5D16\u540A\u639B\u5831\u6642\u9418\u7BB1",
    c_cliff_sling_heavy: "\u61F8\u5D16\u57CE\u540A\u639B\u91CD\u6728\u7BB1",
    c_cliff_sling_relay: "\u5D16\u57CE\u540A\u639B\u63A5\u529B\u5C08\u4EF6"
  },
  rules: {
    fragile: "\u6613\u788E\u5E73\u7A69",
    warm: "\u9650\u6642\u4FDD\u6EAB",
    rain: "\u9632\u96E8\u5305\u88F9",
    oversize: "\u8D85\u5927\u5305\u88F9",
    fragile_glass: "\u6613\u788E\u73BB\u7483",
    chilled_fruit: "\u51B7\u85CF\u9BAE\u679C",
    express_satchel: "\u6025\u4EF6\u90F5\u888B",
    living_plants: "\u6D3B\u9AD4\u76C6\u683D",
    fragile_clocks: "\u7CBE\u5BC6\u9418\u9336",
    relay_cargo: "\u63A5\u529B\u90F5\u4EF6"
  },
  ruleShortHelp: {
    fragile: "\u6613\u788E\u5E73\u7A69\uFF1A\u907F\u514D\u78B0\u649E\u5854\u53F0",
    warm: "\u9650\u6642\u4FDD\u6EAB\uFF1A\u9806\u98A8\u52A0\u901F\u76E1\u5FEB\u9001\u9054",
    rain: "\u9632\u96E8\u5305\u88F9\uFF1A\u7E5E\u958B\u70CF\u96F2\u96E8\u5340",
    oversize: "\u8D85\u5927\u5305\u88F9\uFF1A\u8F49\u5411\u6163\u6027\u8F03\u91CD\uFF0C\u63D0\u65E9\u8F49\u5F4E",
    fragile_glass: "\u6613\u788E\u73BB\u7483\uFF1A\u6E1B\u901F\u7DE9\u964D\u6CCA\u6E2F\u624D\u4E0D\u53D7\u640D",
    chilled_fruit: "\u51B7\u85CF\u9BAE\u679C\uFF1A\u9644\u5012\u6578\u8A08\u6642\uFF0C\u6025\u51CD\u51B7\u5291\u53EF\u88DC\u5145",
    express_satchel: "\u6025\u4EF6\u90F5\u888B\uFF1A\u5584\u7528\u9806\u98A8\u8207\u4E0A\u5347\u74B0\u4EAB\u6377\u5F91\u52A0\u5206",
    living_plants: "\u6D3B\u9AD4\u76C6\u683D\uFF1A\u9060\u96E2\u4F4E\u6EAB\u5BD2\u5340\uFF0C\u9760\u8FD1\u6696\u6D41\u706B\u76C6\u53EF\u8B77\u6EAB\u56DE\u8840",
    fragile_clocks: "\u7CBE\u5BC6\u9418\u9336\uFF1A\u91CD\u6454\u8457\u9678\u6216\u78B0\u649E\u7686\u6703\u53D7\u640D\uFF0C\u7DE9\u6162\u8F15\u843D\u52A0\u5206",
    relay_cargo: "\u63A5\u529B\u90F5\u4EF6\uFF1A\u9700\u4F9D\u5E8F\u5B8C\u6210\u5169\u8655\u4E2D\u7E7C\u63A5\u529B\u7AD9\u518D\u9001\u9054\u7D42\u9EDE"
  },
  goals: {
    mint: "\u5B8C\u597D \u226592%",
    swift: "\u75BE\u901F / \u6377\u5F91",
    bullseye: "\u7CBE\u6E96\u8457\u9678"
  },
  loadouts: {
    cushion: { name: "\u7F8A\u6BDB\u907F\u9707", desc: "\u78B0\u649E\u6E1B\u534A\u30FB\u67D4\u9806\u6CCA\u6E2F" },
    turbo: { name: "\u96D9\u8449\u6E26\u8F2A", desc: "\u52A0\u901F\u66F4\u5FEB\u30FB\u5145\u80FD\u63D0\u5347" },
    canopy: { name: "\u9632\u96E8\u5929\u5E55", desc: "\u96E8\u96F2\u6E1B\u50B7\u30FB\u4FDD\u6EAB\u5EF6\u9577" }
  },
  pickups: {
    wind_token: { name: "\u98A8\u4E4B\u5FBD\u7AE0", desc: "\u88DC\u6EFF\u52A0\u901F\u4E26\u7372\u5F97\u9806\u98A8\u52A0\u901F" },
    repair_patch: { name: "\u4FEE\u88DC\u8CBC\u7247", desc: "\u56DE\u5FA9\u5305\u88F9\u5B8C\u597D\u5EA6 +30%" },
    frost_charm: { name: "\u51B0\u971C\u8B77\u7B26", desc: "\u62B5\u79A6\u5BD2\u98A8\u9663\u98A8\u4E26\u6E1B\u7DE9\u51B7\u85CF\u5012\u6578" },
    cooling_pack: { name: "\u6025\u51CD\u51B7\u5291", desc: "\u88DC\u5145\u51B7\u93C8\u51B7\u85CF\u6642\u9593\u4E26\u9694\u7D55\u5BD2\u98A8" }
  },
  boardTitle: "\u6D3E\u9001\u59D4\u8A17\u677F",
  routeSelectLabel: "\u9078\u64C7\u822A\u7DDA\uFF08\u6240\u6709\u65B0\u822A\u7DDA\u7686\u53EF\u76F4\u63A5\u8D77\u98DB\u7DF4\u7FD2\uFF09",
  contractSelectPrompt: "\u9078\u64C7 1\u20133 \u4EF6\u5305\u88F9",
  selectedCount: (n, max) => `\u5DF2\u9078 ${n} / ${max}`,
  loadoutSelectLabel: "\u98DB\u8247\u88DD\u5099\uFF08\u9078 1 \u9805\uFF09",
  backBtn: "\u8FD4\u56DE",
  launchBtn: "\u51FA\u767C\u8D77\u98DB",
  hudPickupPrefix: "\u53D6\u4EF6\uFF1A",
  hudPickupTarget: (isl) => `${isl} \u53D6\u4EF6`,
  hudRelayTarget: (step, total, isl) => `\u63A5\u529B ${step}/${total}\uFF1A${isl}`,
  hudDeliveryTarget: (isl) => `${isl} \u6D3E\u9001`,
  hudDone: "\u5B8C\u6210",
  hudAltUp: (m) => `\u25B2 \u4E0A\u5347 ${m}m`,
  hudAltDown: (m) => `\u25BC \u4E0B\u964D ${m}m`,
  hudAltLevel: "\u25CF \u6C34\u5E73",
  hudScoreAria: "\u76EE\u524D\u5206\u6578",
  hudBoostAria: "\u5674\u5C04\u80FD\u91CF",
  weatherChips: {
    crosswind: "\u5074\u98A8",
    cold: "\u4F4E\u6EAB",
    warm: "\u6696\u6D41",
    rain: "\u96E8\u5340",
    storm: "\u96F7\u66B4",
    night: "\u591C\u71C8",
    sling: "\u540A\u639B",
    relay: (step, total) => `\u63A5\u529B ${step}/${total}`
  },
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
  helpHazardTitle: "\u5929\u7A7A\u751F\u614B\u8207\u822A\u9053\u6A5F\u95DC",
  helpHazardDesc: "\u7559\u610F\u72C2\u98A8\u6E2F\u5F37\u5074\u98A8\u98A8\u6A19\u3001\u591C\u71C8\u822A\u9053\u9023\u8CAB\u71C8\u9580\u3001\u51B0\u810A\u6696\u6D41\u706B\u76C6\u8207\u51B7\u5291\u3001\u4EE5\u53CA\u61F8\u5D16\u57CE\u540A\u639B\u8CA8\u7BB1\u64FA\u76EA\u3002",
  helpOkBtn: "\u77E5\u9053\u4E86",
  resultsTitles: ["\u9806\u5229\u9001\u9054\u5305\u88F9\uFF01", "\u6D3E\u9001\u5713\u6EFF\u5B8C\u6210\uFF01", "\u738B\u724C\u96F2\u4E0A\u90F5\u5DEE\uFF01"],
  resScoreLbl: "\u672C\u6B21\u5F97\u5206",
  resCondLbl: "\u5305\u88F9\u5B8C\u597D",
  resAccLbl: "\u8457\u9678\u8207\u76EE\u6A19",
  resBestFmt: (score) => `\u6700\u9AD8\u7D00\u9304\uFF1A${score} \u5206`,
  resUnlockTimeTrial: "\u5DF2\u89E3\u9396\u300C\u9650\u6642\u6311\u6230\u300D\u6A21\u5F0F\uFF01",
  resUnlockRoute: (routeName) => `\u5DF2\u89E3\u9396\u6B63\u5F0F\u822A\u7DDA\u300C${routeName}\u300D\uFF01`,
  resPracticeNote: "\u822A\u7DDA\u7DF4\u7FD2\u5B8C\u6210\uFF01\u53EF\u96A8\u6642\u5207\u63DB\u8CA8\u7269\u8207\u76EE\u6A19\u91CD\u98DB\u3002",
  replayBtn: "\u518D\u98DB\u4E00\u8D9F",
  homeBtn: "\u4E3B\u756B\u9762",
  touchLabels: { up: "\u4E0A\u5347", down: "\u4E0B\u964D", boost: "\u52A0\u901F", reset: "\u56DE\u6B63" },
  toasts: {
    startPickup: "\u98DB\u5F80\u91D1\u8272\u53D6\u4EF6\u74B0\u9818\u53D6\u5305\u88F9\uFF01",
    recovered: "\u5DF2\u5B89\u5168\u56DE\u6B63\u822A\u5411",
    shortcutWind: "\u9806\u98A8\u6377\u5F91\u52A0\u901F\uFF01",
    updraftBoost: "\u4E0A\u5347\u6C23\u6D41\u74B0\u63A8\u9032\uFF01",
    frostGustHit: "\u906D\u9047\u51B0\u9727\u9663\u98A8\uFF01",
    frostShielded: "\u8B77\u7B26\u64CB\u4E0B\u5BD2\u98A8\uFF01",
    stormPush: "\u96F7\u96F2\u6C23\u6D41\u63A8\u64E0\uFF0C\u7A69\u4F4F\u822A\u5411\uFF01",
    crosswindDock: "\u5F37\u5074\u98A8\u9032\u5834\uFF01\u8FCE\u98A8\u4FEE\u6B63\u4E26\u7A69\u5B9A\u5C0D\u6E96\u6CCA\u4F4D",
    beaconLit: (idx, total) => `\u591C\u71C8\u822A\u6A19 ${idx}/${total} \u9EDE\u4EAE\uFF01\u9806\u98A8\u63A8\u9032`,
    warmZoneRestoring: "\u9032\u5165\u6696\u6D41\u5340\uFF1A\u8B77\u6EAB\u56DE\u5FA9\u76C6\u683D\u72C0\u614B",
    coldPlantWarn: "\u4F4E\u6EAB\u5BD2\u5340\uFF01\u6D3B\u9AD4\u76C6\u683D\u6B63\u5728\u53D7\u5BD2",
    kiteBump: "\u649E\u5230\u9663\u98A8\u98A8\u7B8F\uFF01",
    droneBump: "\u649E\u5230\u5931\u63A7\u7121\u4EBA\u6A5F\uFF01",
    fragileBump: "\u5305\u88F9\u78B0\u649E\uFF01\u8ACB\u5E73\u7A69\u98DB\u884C",
    glassFastApproach: "\u6613\u788E\u73BB\u7483\u9032\u5834\u592A\u5FEB\uFF01\u8ACB\u6E1B\u901F\u7DE9\u964D",
    clockHardLanding: "\u8457\u9678\u904E\u731B\uFF01\u7CBE\u5BC6\u9418\u9336\u53D7\u640D",
    clockSmoothLanding: (pts) => `\u8F15\u67D4\u7CBE\u6E96\u6CCA\u6E2F\uFF01\u9418\u9336\u52A0\u5206 +${pts}`,
    rainWet: "\u9632\u96E8\u5305\u88F9\u6DCB\u6FD5\u4E2D\uFF01\u5FEB\u7E5E\u958B\u96E8\u96F2",
    chilledLow: "\u51B7\u85CF\u9BAE\u679C\u5FEB\u9000\u51B0\u4E86\uFF01",
    pickedUp: (dest) => `\u5DF2\u53D6\u4EF6\uFF01\u98DB\u5F80 ${dest}`,
    pickedUpSling: (dest) => `\u5DF2\u540A\u639B\u91CD\u7BB1\uFF01\u7A69\u4F4F\u64FA\u76EA\u98DB\u5F80 ${dest}`,
    pickedUpRelay: (step, total, dest) => `\u5DF2\u53D6\u63A5\u529B\u4EF6\uFF01\u7B2C ${step}/${total} \u7AD9\uFF1A${dest}`,
    relayHandoff: (done, total, nextDest) => `\u63A5\u529B\u7AD9 ${done}/${total} \u4EA4\u63A5\u5B8C\u6210\uFF01\u98DB\u5F80 ${nextDest}`,
    perfectLand: (pts) => `\u5B8C\u7F8E\u8457\u9678 +${pts}`,
    delivered: (pts) => `\u6210\u529F\u6D3E\u9001 +${pts}`,
    expressBonus: (bonus) => `\u75BE\u901F\u6377\u5F91\u52A0\u5206 +${bonus}`,
    goalComplete: (bonus) => `\u9054\u6210\u6D3E\u9001\u76EE\u6A19\uFF01\u984D\u5916 +${bonus}`,
    windTokenGot: "\u98A8\u4E4B\u5FBD\u7AE0\uFF1A\u9806\u98A8\u52A0\u901F\uFF01",
    repairPatchGot: "\u4FEE\u88DC\u8CBC\u7247\uFF1A\u5B8C\u597D\u5EA6 +30%",
    frostCharmGot: "\u51B0\u971C\u8B77\u7B26\uFF1A\u6297\u5BD2\u8207\u4FDD\u9BAE\uFF01",
    coolingPackGot: "\u6025\u51CD\u51B7\u5291\uFF1A\u51B7\u93C8\u7E8C\u51B7\uFF01"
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
    sunsetbell: "Sunset Bell Gardens",
    outersquall: "Outer Squall Harbor",
    nightlantern: "Night Lantern Route",
    frozenridge: "Frozen Ridge Cold Chain",
    cliffcity: "Cliffside City Sling Lift"
  },
  routePracticeTag: "Practice",
  routeUnlockedTag: "Unlocked",
  routeOpenTag: "Open",
  islands: {
    windmill: "Windmill Terraces",
    greenhouse: "Greenhouse Orchards",
    harbor: "Blue Lantern Harbor",
    icemist: "Ice-Mist Gorge",
    thunderbuoy: "Thunder Buoy Harbor",
    sunsetbell: "Sunset Bell Gardens",
    outersquall: "Outer Squall Harbor",
    nightlantern: "Night Lantern Route",
    frozenridge: "Frozen Ridge",
    cliffcity: "Cliffside City"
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
    c_bell_express: "Sunset Express Mail",
    c_squall_clocks: "Squall Harbor Mantel Clock",
    c_squall_relay: "Breakwater Relay Pouch",
    c_squall_plants: "Harbor Potted Citrus",
    c_night_relay: "Lantern Twin-Relay Post",
    c_night_clocks: "Twilight Pocket Chronometer",
    c_night_plants: "Night-Bloom Orchids",
    c_ridge_plants: "Alpine Warmhouse Sprouts",
    c_ridge_chilled: "Ridge Cryo-Chain Berries",
    c_ridge_relay: "Glacier Relay Dispatch",
    c_cliff_sling_clocks: "Sling-Lift Belfry Clock",
    c_cliff_sling_heavy: "Cliffside Crane Timber Crate",
    c_cliff_sling_relay: "Sling-Lift Relay Cargo"
  },
  rules: {
    fragile: "Fragile",
    warm: "Keep Warm",
    rain: "Rainproof",
    oversize: "Oversize",
    fragile_glass: "Fragile Glass",
    chilled_fruit: "Chilled Fruit",
    express_satchel: "Express Satchel",
    living_plants: "Living Plants",
    fragile_clocks: "Fragile Clocks",
    relay_cargo: "Relay Cargo"
  },
  ruleShortHelp: {
    fragile: "Fragile: Avoid bumping towers",
    warm: "Keep Warm: Ride tailwinds to deliver hot",
    rain: "Rainproof: Steer clear of rain clouds",
    oversize: "Oversize: Heavier turn inertia \u2014 bank early",
    fragile_glass: "Fragile Glass: Slow gentle landing approach",
    chilled_fruit: "Chilled Fruit: Countdown timer; Cooling/Frost slows it",
    express_satchel: "Express Satchel: Shortcut & updraft bonus",
    living_plants: "Living Plants: Avoid cold zones; warm braziers heal condition",
    fragile_clocks: "Fragile Clocks: Hard landings & bumps damage; soft dock rewards bonus",
    relay_cargo: "Relay Cargo: Complete 2 mandatory relay handoffs before final drop"
  },
  goals: {
    mint: "Cond \u226592%",
    swift: "Swift Run",
    bullseye: "Bullseye"
  },
  loadouts: {
    cushion: { name: "Wool Bumper", desc: "Half bump dmg \xB7 Smooth dock" },
    turbo: { name: "Twin Turbo", desc: "Faster boost \xB7 Quick recharge" },
    canopy: { name: "Rain Canopy", desc: "Rain shield \xB7 Longer warmth" }
  },
  pickups: {
    wind_token: { name: "Wind Token", desc: "Full boost + temporary tailwind speed" },
    repair_patch: { name: "Repair Patch", desc: "Restores +30% cargo integrity" },
    frost_charm: { name: "Frost Charm", desc: "Blocks frost gusts & slows chill timer" },
    cooling_pack: { name: "Cooling Pack", desc: "Refills cold-chain timer & blocks frost" }
  },
  boardTitle: "Dispatch Board",
  routeSelectLabel: "Select Route (All new routes open immediately)",
  contractSelectPrompt: "Pick 1\u20133 Parcels",
  selectedCount: (n, max) => `Picked ${n} / ${max}`,
  loadoutSelectLabel: "Airship Gear (Pick 1)",
  backBtn: "Back",
  launchBtn: "Launch",
  hudPickupPrefix: "Pick up: ",
  hudPickupTarget: (isl) => `${isl} Pickup`,
  hudRelayTarget: (step, total, isl) => `Relay ${step}/${total}: ${isl}`,
  hudDeliveryTarget: (isl) => `${isl} Drop`,
  hudDone: "Done",
  hudAltUp: (m) => `\u25B2 Up ${m}m`,
  hudAltDown: (m) => `\u25BC Down ${m}m`,
  hudAltLevel: "\u25CF Level",
  hudScoreAria: "Current Score",
  hudBoostAria: "Boost Energy",
  weatherChips: {
    crosswind: "Crosswind",
    cold: "Cold",
    warm: "Warm",
    rain: "Rain",
    storm: "Squall",
    night: "Lanterns",
    sling: "Sling",
    relay: (step, total) => `Relay ${step}/${total}`
  },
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
  helpHazardTitle: "Sky Life & Route Mechanics",
  helpHazardDesc: "Watch Outer Squall crosswind vanes, follow sequential Night Lantern beacons, warm Living Plants at Frozen Ridge braziers, and steady swinging Sling Loads over Cliffside drop pads.",
  helpOkBtn: "Got It",
  resultsTitles: ["Parcel Delivered!", "Great Delivery Run!", "Ace Sky Courier!"],
  resScoreLbl: "Score",
  resCondLbl: "Condition",
  resAccLbl: "Dock & Goals",
  resBestFmt: (score) => `Best: ${score}`,
  resUnlockTimeTrial: "Time Trial Mode Unlocked!",
  resUnlockRoute: (routeName) => `Route Unlocked: ${routeName}!`,
  resPracticeNote: "Route complete! Switch parcels or goals anytime to replay.",
  replayBtn: "Fly Again",
  homeBtn: "Title",
  touchLabels: { up: "Up", down: "Down", boost: "Boost", reset: "Reset" },
  toasts: {
    startPickup: "Fly to the gold ring to pick up cargo!",
    recovered: "Recovered to safe heading",
    shortcutWind: "Shortcut tailwind boost!",
    updraftBoost: "Updraft ring lift!",
    frostGustHit: "Frost gust crosswind!",
    frostShielded: "Shield blocked the frost!",
    stormPush: "Storm squall \u2014 steady the helm!",
    crosswindDock: "Strong crosswind! Crab into the wind to dock",
    beaconLit: (idx, total) => `Lantern Beacon ${idx}/${total} lit!`,
    warmZoneRestoring: "Warm thermal zone: protecting Living Plants",
    coldPlantWarn: "Cold zone! Living Plants losing condition",
    kiteBump: "Bumped a Gust Kite!",
    droneBump: "Bumped a Rogue Postal Drone!",
    fragileBump: "Cargo bump! Fly gently",
    glassFastApproach: "Too fast for Fragile Glass! Slow down",
    clockHardLanding: "Hard landing damaged Fragile Clocks!",
    clockSmoothLanding: (pts) => `Gentle clockwork dock! +${pts}`,
    rainWet: "Rain soaking parcel! Steer around clouds",
    chilledLow: "Chilled Fruit warming up!",
    pickedUp: (dest) => `Loaded! Fly to ${dest}`,
    pickedUpSling: (dest) => `Sling hooked! Steady the swing to ${dest}`,
    pickedUpRelay: (step, total, dest) => `Relay loaded! Handoff ${step}/${total}: ${dest}`,
    relayHandoff: (done, total, nextDest) => `Handoff ${done}/${total} done! Fly to ${nextDest}`,
    perfectLand: (pts) => `Perfect Dock +${pts}`,
    delivered: (pts) => `Delivered +${pts}`,
    expressBonus: (bonus) => `Express Shortcut +${bonus}`,
    goalComplete: (bonus) => `Goal achieved! Bonus +${bonus}`,
    windTokenGot: "Wind Token: Tailwind Boost!",
    repairPatchGot: "Repair Patch: Condition +30%",
    frostCharmGot: "Frost Charm: Gust Shield & Chill Slow!",
    coolingPackGot: "Cooling Pack: Cold-Chain Refilled!"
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
var VALID_ROUTES = [
  "classic",
  "icemist",
  "thunderbuoy",
  "sunsetbell",
  "outersquall",
  "nightlantern",
  "frozenridge",
  "cliffcity"
];
var DEFAULT_SAVE = {
  schemaVersion: 3,
  bestScore: 0,
  bestStars: 0,
  dailyBestScore: 0,
  dailyDateKey: "",
  runsCompleted: 0,
  timeTrialUnlocked: false,
  muted: false,
  lang: loadStoredLocale(),
  unlockedRoutes: ["classic", "outersquall", "nightlantern", "frozenridge", "cliffcity"],
  pickupsCollected: 0,
  completedGoals: []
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
    return {
      ...DEFAULT_SAVE,
      unlockedRoutes: [...DEFAULT_SAVE.unlockedRoutes],
      completedGoals: []
    };
  }
  const r = raw;
  const today = getTodayDateKey();
  const sameDay = r.dailyDateKey === today;
  const runsCompleted = Number.isFinite(r.runsCompleted) ? Math.max(0, Number(r.runsCompleted)) : 0;
  const unlockedSet = /* @__PURE__ */ new Set([
    "classic",
    "outersquall",
    "nightlantern",
    "frozenridge",
    "cliffcity"
  ]);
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
  const completedGoals = Array.isArray(r.completedGoals) ? Array.from(new Set(r.completedGoals.filter((x) => typeof x === "string"))) : [];
  const storedLang = loadStoredLocale();
  const lang = r.lang === "en" || r.lang === "zh-TW" ? r.lang : storedLang;
  return {
    schemaVersion: 3,
    bestScore: Number.isFinite(r.bestScore) ? Math.max(0, Number(r.bestScore)) : 0,
    bestStars: Number.isFinite(r.bestStars) ? Math.max(0, Math.min(3, Number(r.bestStars))) : 0,
    dailyBestScore: sameDay && Number.isFinite(r.dailyBestScore) ? Math.max(0, Number(r.dailyBestScore)) : 0,
    dailyDateKey: sameDay ? today : "",
    runsCompleted,
    timeTrialUnlocked: Boolean(r.timeTrialUnlocked),
    muted: Boolean(r.muted),
    lang,
    unlockedRoutes: Array.from(unlockedSet),
    pickupsCollected: Number.isFinite(r.pickupsCollected) ? Math.max(0, Number(r.pickupsCollected)) : 0,
    completedGoals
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
      return {
        ...DEFAULT_SAVE,
        unlockedRoutes: [...DEFAULT_SAVE.unlockedRoutes],
        completedGoals: []
      };
    }
  }
  return {
    ...DEFAULT_SAVE,
    unlockedRoutes: [...DEFAULT_SAVE.unlockedRoutes],
    completedGoals: []
  };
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
  // === V2 ISLANDS (preserved at exact coordinates) ===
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
  },
  // === V3 NEW PLAYABLE ISLANDS ===
  outersquall: {
    id: "outersquall",
    center: [210, -4, -135],
    radius: 34,
    pickupPos: [190, 2.5, -118],
    dockPos: [224, 3.5, -148],
    spawnPos: [172, 10, -96],
    spawnYaw: -0.68
  },
  nightlantern: {
    id: "nightlantern",
    center: [-118, 28, -188],
    radius: 32,
    pickupPos: [-100, 34.5, -172],
    dockPos: [-132, 36.5, -200],
    spawnPos: [-72, 36, -130],
    spawnYaw: 0.58
  },
  frozenridge: {
    id: "frozenridge",
    center: [-225, 36, -108],
    radius: 33,
    pickupPos: [-206, 42.5, -94],
    dockPos: [-238, 44.5, -120],
    spawnPos: [-186, 44, -64],
    spawnYaw: 0.66
  },
  cliffcity: {
    id: "cliffcity",
    center: [126, 22, -205],
    radius: 35,
    pickupPos: [142, 26.5, -186],
    dockPos: [112, 34.5, -220],
    spawnPos: [156, 32, -152],
    spawnYaw: 0.58
  }
};
var ROUTE_GROUPS = [
  "classic",
  "icemist",
  "thunderbuoy",
  "sunsetbell",
  "outersquall",
  "nightlantern",
  "frozenridge",
  "cliffcity"
];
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
    chilledDurationSec: 0,
    goalKind: "mint"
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
    chilledDurationSec: 0,
    goalKind: "swift"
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
    chilledDurationSec: 0,
    goalKind: "bullseye"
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
    chilledDurationSec: 0,
    goalKind: "mint"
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
    chilledDurationSec: 58,
    goalKind: "mint"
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
    chilledDurationSec: 0,
    goalKind: "bullseye"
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
    chilledDurationSec: 0,
    goalKind: "bullseye"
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
    chilledDurationSec: 0,
    goalKind: "swift"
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
    chilledDurationSec: 0,
    goalKind: "swift"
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
    chilledDurationSec: 0,
    goalKind: "mint"
  },
  // === V3 ROUTE 1: OUTER SQUALL HARBOR (Crosswind docking) ===
  {
    id: "c_squall_clocks",
    rule: "fragile_clocks",
    stickerPath: "svg:fragile_clocks",
    pickupIsland: "outersquall",
    deliveryIsland: "outersquall",
    routeGroup: "outersquall",
    basePoints: 660,
    warmDurationSec: 0,
    chilledDurationSec: 0,
    goalKind: "bullseye"
  },
  {
    id: "c_squall_relay",
    rule: "relay_cargo",
    stickerPath: "svg:relay_cargo",
    pickupIsland: "outersquall",
    relayIslands: ["thunderbuoy", "harbor"],
    deliveryIsland: "outersquall",
    routeGroup: "outersquall",
    basePoints: 760,
    warmDurationSec: 0,
    chilledDurationSec: 0,
    goalKind: "swift"
  },
  {
    id: "c_squall_plants",
    rule: "living_plants",
    stickerPath: "svg:living_plants",
    pickupIsland: "greenhouse",
    deliveryIsland: "outersquall",
    routeGroup: "outersquall",
    basePoints: 640,
    warmDurationSec: 0,
    chilledDurationSec: 0,
    goalKind: "mint"
  },
  // === V3 ROUTE 2: NIGHT LANTERN ROUTE (Illuminated sequential beacons) ===
  {
    id: "c_night_relay",
    rule: "relay_cargo",
    stickerPath: "svg:relay_cargo",
    pickupIsland: "nightlantern",
    relayIslands: ["greenhouse", "sunsetbell"],
    deliveryIsland: "nightlantern",
    routeGroup: "nightlantern",
    basePoints: 780,
    warmDurationSec: 0,
    chilledDurationSec: 0,
    goalKind: "swift"
  },
  {
    id: "c_night_clocks",
    rule: "fragile_clocks",
    stickerPath: "svg:fragile_clocks",
    pickupIsland: "sunsetbell",
    deliveryIsland: "nightlantern",
    routeGroup: "nightlantern",
    basePoints: 680,
    warmDurationSec: 0,
    chilledDurationSec: 0,
    goalKind: "bullseye"
  },
  {
    id: "c_night_plants",
    rule: "living_plants",
    stickerPath: "svg:living_plants",
    pickupIsland: "nightlantern",
    deliveryIsland: "greenhouse",
    routeGroup: "nightlantern",
    basePoints: 650,
    warmDurationSec: 0,
    chilledDurationSec: 0,
    goalKind: "mint"
  },
  // === V3 ROUTE 3: FROZEN RIDGE COLD CHAIN (Warm zones + cooling pickups) ===
  {
    id: "c_ridge_plants",
    rule: "living_plants",
    stickerPath: "svg:living_plants",
    pickupIsland: "frozenridge",
    deliveryIsland: "greenhouse",
    routeGroup: "frozenridge",
    basePoints: 700,
    warmDurationSec: 0,
    chilledDurationSec: 0,
    goalKind: "mint"
  },
  {
    id: "c_ridge_chilled",
    rule: "chilled_fruit",
    stickerPath: "svg:chilled_fruit",
    pickupIsland: "frozenridge",
    deliveryIsland: "icemist",
    routeGroup: "frozenridge",
    basePoints: 660,
    warmDurationSec: 0,
    chilledDurationSec: 54,
    goalKind: "swift"
  },
  {
    id: "c_ridge_relay",
    rule: "relay_cargo",
    stickerPath: "svg:relay_cargo",
    pickupIsland: "frozenridge",
    relayIslands: ["icemist", "greenhouse"],
    deliveryIsland: "frozenridge",
    routeGroup: "frozenridge",
    basePoints: 790,
    warmDurationSec: 0,
    chilledDurationSec: 0,
    goalKind: "bullseye"
  },
  // === V3 ROUTE 4: CLIFFSIDE CITY SLING LIFT (Suspended heavy load + drop zones) ===
  {
    id: "c_cliff_sling_clocks",
    rule: "fragile_clocks",
    stickerPath: "svg:fragile_clocks",
    pickupIsland: "cliffcity",
    deliveryIsland: "cliffcity",
    deliveryPosOverride: [112, 34.5, -220],
    routeGroup: "cliffcity",
    basePoints: 710,
    warmDurationSec: 0,
    chilledDurationSec: 0,
    slingLoad: true,
    goalKind: "bullseye"
  },
  {
    id: "c_cliff_sling_heavy",
    rule: "oversize",
    stickerPath: "svg:oversize",
    pickupIsland: "sunsetbell",
    deliveryIsland: "cliffcity",
    deliveryPosOverride: [134, 29.5, -214],
    routeGroup: "cliffcity",
    basePoints: 680,
    warmDurationSec: 0,
    chilledDurationSec: 0,
    slingLoad: true,
    goalKind: "mint"
  },
  {
    id: "c_cliff_sling_relay",
    rule: "relay_cargo",
    stickerPath: "svg:relay_cargo",
    pickupIsland: "cliffcity",
    relayIslands: ["sunsetbell", "harbor"],
    deliveryIsland: "cliffcity",
    deliveryPosOverride: [112, 34.5, -220],
    routeGroup: "cliffcity",
    basePoints: 820,
    warmDurationSec: 0,
    chilledDurationSec: 0,
    slingLoad: true,
    goalKind: "swift"
  }
];
function generateContractsForRoute(mode, routeGroup, unlockedRoutes) {
  if (routeGroup !== "classic") {
    const routeContracts = ALL_CONTRACTS.filter((c) => c.routeGroup === routeGroup).map((c) => ({ ...c }));
    if (routeContracts.length < 3) {
      const extra = routeGroup === "icemist" ? ALL_CONTRACTS.find((c) => c.id === "c_teacup") : routeGroup === "thunderbuoy" ? ALL_CONTRACTS.find((c) => c.id === "c_letter") : ALL_CONTRACTS.find((c) => c.id === "c_bento");
      if (extra) routeContracts.push({ ...extra });
    }
    return routeContracts;
  }
  const unlockedSet = /* @__PURE__ */ new Set([
    "classic",
    "outersquall",
    "nightlantern",
    "frozenridge",
    "cliffcity",
    ...unlockedRoutes
  ]);
  const pool = ALL_CONTRACTS.filter((c) => unlockedSet.has(c.routeGroup)).map((c) => ({ ...c }));
  if (mode === "daily") {
    const seed = parseInt(getTodayDateKey(), 10) || 20261206;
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
  const extraList = pool.filter((c) => c.routeGroup !== "classic").slice(0, 2);
  return [...classicList, ...extraList];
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
  if (routeGroup === "outersquall") {
    return { pos: ISLANDS.outersquall.spawnPos, yaw: ISLANDS.outersquall.spawnYaw };
  }
  if (routeGroup === "nightlantern") {
    return { pos: ISLANDS.nightlantern.spawnPos, yaw: ISLANDS.nightlantern.spawnYaw };
  }
  if (routeGroup === "frozenridge") {
    return { pos: ISLANDS.frozenridge.spawnPos, yaw: ISLANDS.frozenridge.spawnYaw };
  }
  if (routeGroup === "cliffcity") {
    return { pos: ISLANDS.cliffcity.spawnPos, yaw: ISLANDS.cliffcity.spawnYaw };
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
  slingPivot = new THREE.Group();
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
  // V3 Suspended Sling Load pendulum state
  prevVel = new THREE.Vector3();
  slingAngleX = 0;
  slingAngleZ = 0;
  slingVelX = 0;
  slingVelZ = 0;
  // Camera easing state
  camPos = new THREE.Vector3(0, 18, 48);
  camLook = new THREE.Vector3(0, 12, 24);
  constructor(airshipModel, slingCrateModel) {
    this.visualTilt.add(airshipModel);
    this.root.add(this.visualTilt);
    this.propeller = airshipModel.getObjectByName("Propeller") ?? null;
    this.scarfTail = airshipModel.getObjectByName("ScarfTail") ?? null;
    this.slingPivot.position.set(0, 0.2, 0);
    this.slingPivot.visible = false;
    const cableGeo = new THREE.CylinderGeometry(0.055, 0.055, 2.8, 8);
    const cableMat = new THREE.MeshStandardMaterial({ color: 3882306, roughness: 0.5, metalness: 0.45 });
    const cable = new THREE.Mesh(cableGeo, cableMat);
    cable.position.y = -1.4;
    this.slingPivot.add(cable);
    const hookRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.06, 8, 16),
      new THREE.MeshStandardMaterial({ color: 16037696, roughness: 0.3, metalness: 0.4 })
    );
    hookRing.position.y = -2.8;
    this.slingPivot.add(hookRing);
    if (slingCrateModel) {
      const crate = slingCrateModel.clone(true);
      crate.position.y = -4.65;
      this.slingPivot.add(crate);
    } else {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(1.6, 1.4, 1.6),
        new THREE.MeshStandardMaterial({ color: 13666378, roughness: 0.7 })
      );
      box.position.y = -3.7;
      this.slingPivot.add(box);
    }
    this.root.add(this.slingPivot);
    this.syncTransform();
  }
  resetToStart() {
    this.resetToSpawn([0, 11.5, 34], 0);
  }
  resetToSpawn(spawnPos, spawnYaw) {
    this.pos.set(spawnPos[0], spawnPos[1], spawnPos[2]);
    this.vel.set(0, 0, 0);
    this.prevVel.set(0, 0, 0);
    this.yaw = spawnYaw;
    this.yawVel = 0;
    this.speed = 6;
    this.boostEnergy = 100;
    this.isBoosting = false;
    this.wasBoosting = false;
    this.bankAngle = 0;
    this.pitchAngle = 0;
    this.slingAngleX = 0;
    this.slingAngleZ = 0;
    this.slingVelX = 0;
    this.slingVelZ = 0;
    this.slingPivot.visible = false;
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
    this.prevVel.set(0, 0, 0);
    this.yaw = this.lastSafeYaw;
    this.yawVel = 0;
    this.speed = 4;
    this.slingAngleX = 0;
    this.slingAngleZ = 0;
    this.slingVelX = 0;
    this.slingVelZ = 0;
    this.syncTransform();
  }
  snapNear(targetPos) {
    this.pos.set(targetPos.x, targetPos.y + 1.5, targetPos.z + 1.2);
    this.vel.set(0, 0, 0);
    this.prevVel.set(0, 0, 0);
    this.speed = 2;
    this.slingAngleX = 0;
    this.slingAngleZ = 0;
    this.slingVelX = 0;
    this.slingVelZ = 0;
    this.syncTransform();
  }
  step(dt, input, loadout, env, activeDockPos, carryingRule, windBoostActive, frostShieldActive, slingActive = false) {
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
    const heavyCarry = isOversize || slingActive;
    const turnRate = isOversize ? 1.48 : slingActive ? 1.65 : 1.95;
    const targetYawVel = -input.turn * turnRate;
    const yawResponsiveness = isOversize ? 2.6 : slingActive ? 4.8 : 12;
    this.yawVel += (targetYawVel - this.yawVel) * Math.min(1, dt * yawResponsiveness);
    this.yaw += this.yawVel * dt;
    const weightScale = slingActive ? 0.9 : 1;
    const maxSpeed = (this.isBoosting ? 34 * turboBonus : 22) * windTokenMult * weightScale;
    const minSpeed = -5;
    let targetSpeed = 8.5 * windTokenMult * weightScale;
    if (input.forward > 0.05) {
      targetSpeed = 22 * input.forward * windTokenMult * weightScale;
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
    const climbRate = isOversize ? 10.5 : slingActive ? 10.2 : 12.5;
    const weightSink = slingActive && Math.abs(input.ascend) < 0.05 ? -0.45 : 0;
    const desiredVy = input.ascend * climbRate + weightSink;
    const horizResponse = heavyCarry ? 2.8 : 4.2;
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
    let inCrosswind = false;
    for (const cw of env.crosswindZones) {
      const horiz = Math.hypot(this.pos.x - cw.center.x, this.pos.z - cw.center.z);
      if (horiz <= cw.radius && Math.abs(this.pos.y - cw.center.y) <= 18) {
        inCrosswind = true;
        inWind = true;
        const falloff = 1 - horiz / cw.radius * 0.35;
        this.vel.addScaledVector(cw.dir, cw.strength * falloff * dt * 1.85);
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
    let inWarmZone = false;
    let inColdZone = false;
    for (const tz of env.thermalZones) {
      if (this.pos.distanceTo(tz.center) <= tz.radius) {
        if (tz.kind === "warm") {
          inWarmZone = true;
          this.vel.y += 2.2 * dt;
        } else {
          inColdZone = true;
        }
      }
    }
    if (inWarmZone) {
      inColdZone = false;
    }
    let hitNightBeaconIndex = -1;
    for (const nb of env.nightBeacons) {
      if (nb.passed) continue;
      if (this.pos.distanceTo(nb.pos) <= nb.radius) {
        nb.passed = true;
        hitNightBeaconIndex = nb.index;
        inWind = true;
        inShortcutWind = true;
        this.boostEnergy = Math.min(100, this.boostEnergy + 24);
        break;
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
      const gentleRequired = carryingRule === "fragile_glass" || carryingRule === "fragile_clocks";
      const pullRadius = inCrosswind ? 9.5 : 13.5;
      if (dist < pullRadius && !this.isBoosting && (!gentleRequired || this.vel.length() < 15)) {
        autoStabilizing = true;
        const basePull = gentleRequired ? 3 : inCrosswind ? 2.4 : 4.2;
        const pull = (1 - dist / pullRadius) * basePull * cushionBonus;
        this.vel.x += (toDock.x * 1.6 - this.vel.x) * Math.min(1, dt * pull);
        this.vel.y += ((toDock.y + 0.8) * 1.8 - this.vel.y) * Math.min(1, dt * pull);
        this.vel.z += (toDock.z * 1.6 - this.vel.z) * Math.min(1, dt * pull);
      }
    }
    this.slingPivot.visible = slingActive;
    if (slingActive) {
      const ax = (this.vel.x - this.prevVel.x) / Math.max(dt, 5e-3);
      const az = (this.vel.z - this.prevVel.z) / Math.max(dt, 5e-3);
      const rightX = Math.cos(this.yaw);
      const rightZ = -Math.sin(this.yaw);
      const localRightAcc = ax * rightX + az * rightZ;
      const localFwdAcc = ax * fwdX + az * fwdZ;
      const springK = 15;
      const damping = 3.2;
      const accX = localFwdAcc * 0.025 - this.slingAngleX * springK - this.slingVelX * damping;
      const accZ = -localRightAcc * 0.025 - this.slingAngleZ * springK - this.slingVelZ * damping;
      this.slingVelX += accX * dt;
      this.slingVelZ += accZ * dt;
      this.slingAngleX = Math.max(-0.55, Math.min(0.55, this.slingAngleX + this.slingVelX * dt));
      this.slingAngleZ = Math.max(-0.55, Math.min(0.55, this.slingAngleZ + this.slingVelZ * dt));
      this.vel.x += (rightX * Math.sin(this.slingAngleZ) - fwdX * Math.sin(this.slingAngleX)) * 3.5 * dt;
      this.vel.z += (rightZ * Math.sin(this.slingAngleZ) - fwdZ * Math.sin(this.slingAngleX)) * 3.5 * dt;
    } else {
      this.slingAngleX *= 0.85;
      this.slingAngleZ *= 0.85;
      this.slingVelX = 0;
      this.slingVelZ = 0;
    }
    this.prevVel.copy(this.vel);
    this.pos.addScaledVector(this.vel, dt);
    if (this.pos.y < -32) {
      this.recoverToSafePoint();
      recovered = true;
    }
    this.pos.y = Math.min(85, this.pos.y);
    this.pos.x = Math.max(-295, Math.min(295, this.pos.x));
    this.pos.z = Math.max(-285, Math.min(130, this.pos.z));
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
    const targetBank = -input.turn * (heavyCarry ? 0.28 : 0.36);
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
      inCrosswind,
      inWarmZone,
      inColdZone,
      hitNightBeaconIndex,
      hitUpdraftRing,
      hitHazardKind,
      autoStabilizing,
      recovered,
      boostStarted,
      approachSpeed: this.vel.length(),
      verticalSpeed: this.vel.y,
      slingSwingMag: Math.hypot(this.slingAngleX, this.slingAngleZ)
    };
  }
  updateIdleShowcase(dt, elapsed) {
    this.slingPivot.visible = false;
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
    const distBack = this.isBoosting ? 18.5 : this.slingPivot.visible ? 17.5 : 15.5;
    const heightUp = this.isBoosting ? 6.2 : this.slingPivot.visible ? 6 : 5.6;
    const backX = Math.sin(this.yaw) * distBack;
    const backZ = Math.cos(this.yaw) * distBack;
    const desiredPos = new THREE.Vector3(this.pos.x + backX, this.pos.y + heightUp, this.pos.z + backZ);
    const desiredLook = new THREE.Vector3(
      this.pos.x - Math.sin(this.yaw) * 10,
      this.pos.y + (this.slingPivot.visible ? 0.2 : 1.2),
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
    this.slingPivot.rotation.x = this.slingAngleX;
    this.slingPivot.rotation.z = this.slingAngleZ;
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
`),
  living_plants: svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect x="10" y="10" width="44" height="44" rx="12" fill="#e4f7dc" stroke="#382419" stroke-width="3.5"/>
  <path d="M21 36h22l-3 14H24z" fill="#d86f42" stroke="#382419" stroke-width="3" stroke-linejoin="round"/>
  <rect x="19" y="32" width="26" height="5" rx="2.5" fill="#e88a5a" stroke="#382419" stroke-width="2.5"/>
  <path d="M32 32V19M32 25c-6-6-13-4-12 2s8 4 12-2M32 23c6-7 13-5 12 1s-8 5-12-1" fill="#52b864" stroke="#382419" stroke-width="2.4" stroke-linejoin="round"/>
  <circle cx="48" cy="18" r="5" fill="#f4b740" stroke="#382419" stroke-width="2"/>
</svg>
`),
  fragile_clocks: svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect x="10" y="10" width="44" height="44" rx="12" fill="#fff1d6" stroke="#382419" stroke-width="3.5"/>
  <circle cx="32" cy="34" r="15" fill="#f4b740" stroke="#382419" stroke-width="3"/>
  <circle cx="32" cy="34" r="10.5" fill="#fffaf0" stroke="#382419" stroke-width="2"/>
  <path d="M32 27v7l5 3M27 15h10M32 15v4" fill="none" stroke="#382419" stroke-width="2.6" stroke-linecap="round"/>
</svg>
`),
  relay_cargo: svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect x="8" y="12" width="48" height="40" rx="11" fill="#ffe6d6" stroke="#382419" stroke-width="3.5"/>
  <circle cx="19" cy="38" r="5.5" fill="#1d8a8a" stroke="#382419" stroke-width="2.4"/>
  <circle cx="32" cy="24" r="5.5" fill="#f4b740" stroke="#382419" stroke-width="2.4"/>
  <circle cx="45" cy="38" r="5.5" fill="#d94632" stroke="#382419" stroke-width="2.4"/>
  <path d="M22.5 34l6-6.5M35.5 27.5l6 6.5" stroke="#382419" stroke-width="3" stroke-linecap="round"/>
</svg>
`)
};
function stickerKeyFromPath(path) {
  if (path.includes("living_plants")) return "living_plants";
  if (path.includes("fragile_clocks")) return "fragile_clocks";
  if (path.includes("relay_cargo")) return "relay_cargo";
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
  practice: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="#e1f6f5" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3.5 2" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>`,
  crosswind: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h13l-2.5-2.5M3 13h16l-2.5 2.5M4 17.5h10" fill="none" stroke="#6be5ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  lantern: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v3M8 6.5h8l1.5 4.5-1.5 6.5H8L6.5 11z" fill="#ffbe55" stroke="#382419" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 17.5V21" stroke="#382419" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  flame: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.5 3.5c2.5 3.2 5 5.6 5 9.5a5.5 5.5 0 1 1-11 0c0-2.6 1.4-4.7 3-6.5.2 1.8 1.2 2.8 2 3 .4-2.2.2-4.1 1-6z" fill="#ff8e3c" stroke="#382419" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  plant: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 15h8l-1 5H9z" fill="#d86f42" stroke="#382419" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 15V9M12 12c-3-3-6-2-6 1s4 2 6-1M12 11c3-3 6-2 6 1s-4 2-6-1" fill="#52b864" stroke="#382419" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
  clock: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="#fff1d6" stroke="#382419" stroke-width="1.8"/><path d="M12 7.5v4.8l3.2 2" fill="none" stroke="#d94632" stroke-width="2" stroke-linecap="round"/></svg>`,
  relay: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="15" r="3" fill="#1d8a8a" stroke="#382419" stroke-width="1.5"/><circle cx="12" cy="8" r="3" fill="#f4b740" stroke="#382419" stroke-width="1.5"/><circle cx="18" cy="15" r="3" fill="#d94632" stroke="#382419" stroke-width="1.5"/><path d="M8.2 12.8l2-2.6M13.8 10.2l2 2.6" stroke="#382419" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  sling: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v7M9 10a3 3 0 0 0 6 0" fill="none" stroke="#ffd55a" stroke-width="1.8" stroke-linecap="round"/><rect x="7" y="13" width="10" height="8" rx="2" fill="#d8924e" stroke="#382419" stroke-width="1.7"/></svg>`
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
    const cargoKeys = [
      "living_plants",
      "fragile_clocks",
      "relay_cargo",
      "oversize",
      "fragile_glass",
      "chilled_fruit",
      "express_satchel",
      "fragile",
      "warm",
      "rain"
    ];
    const pickupKeys = ["wind_token", "repair_patch", "frost_charm", "cooling_pack"];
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
  renderContractBoard(mode, routeGroup, unlockedRoutes, pool, selectedIds, selectedLoadout, completedGoals = []) {
    const s = getStrings(this.lang);
    const modeIcon = mode === "daily" ? UI_SVG.calendar : mode === "timetrial" ? UI_SVG.stopwatch : mode === "practice" ? UI_SVG.practice : UI_SVG.cloudSun;
    this.contractModeBadge.innerHTML = `${modeIcon}<span>${s.modes[mode]}</span>`;
    this.contractCountLbl.textContent = s.selectedCount(selectedIds.size, Math.min(3, pool.length));
    this.routeRow.innerHTML = "";
    const unlockedSet = /* @__PURE__ */ new Set(["classic", ...unlockedRoutes]);
    const v3Routes = /* @__PURE__ */ new Set(["outersquall", "nightlantern", "frozenridge", "cliffcity"]);
    for (const rg of ROUTE_GROUPS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `route-pill${routeGroup === rg ? " selected" : ""}`;
      btn.dataset.route = rg;
      const icon = rg === "icemist" ? UI_SVG.snowflake : rg === "thunderbuoy" ? UI_SVG.bolt : rg === "sunsetbell" ? UI_SVG.bell : rg === "outersquall" ? UI_SVG.crosswind : rg === "nightlantern" ? UI_SVG.lantern : rg === "frozenridge" ? UI_SVG.flame : rg === "cliffcity" ? UI_SVG.sling : UI_SVG.cloudSun;
      const isUnlocked = unlockedSet.has(rg);
      const tagHtml = rg === "classic" ? "" : v3Routes.has(rg) ? `<span class="route-tag open">${s.routeOpenTag}</span>` : isUnlocked ? `<span class="route-tag unlocked">${s.routeUnlockedTag}</span>` : `<span class="route-tag">${s.routePracticeTag}</span>`;
      btn.innerHTML = `${icon}<span>${s.routes[rg]}</span>${tagHtml}`;
      btn.addEventListener("click", () => this.cb.onSelectRoute(rg));
      this.routeRow.appendChild(btn);
    }
    const goalSet = new Set(completedGoals);
    this.contractGrid.innerHTML = "";
    for (const c of pool) {
      const card = document.createElement("div");
      card.className = `contract-card${selectedIds.has(c.id) ? " selected" : ""}`;
      const fromName = s.islands[c.pickupIsland];
      const toName = s.islands[c.deliveryIsland];
      const title = s.contracts[c.id] ?? c.id;
      const routeArrowText = c.relayIslands && c.relayIslands.length === 2 ? `${fromName} \u2192 ${s.islands[c.relayIslands[0]]} \u2192 ${s.islands[c.relayIslands[1]]} \u2192 ${toName}` : `${fromName} \u2192 ${toName}`;
      const img = document.createElement("img");
      img.alt = title;
      bindStickerImage(img, c.stickerPath, c.rule);
      const goalDone = goalSet.has(c.id);
      const goalHtml = c.goalKind ? `<span class="goal-pill${goalDone ? " done" : ""}">${goalDone ? "\u2713 " : ""}${s.goals[c.goalKind]}</span>` : "";
      const info = document.createElement("div");
      info.className = "contract-info";
      info.innerHTML = `
        <div class="contract-title">${title}</div>
        <div class="contract-route">${routeArrowText}</div>
        <div class="contract-tags">
          <span class="rule-tag rule-${c.rule}">${s.rules[c.rule]}</span>
          ${goalHtml}
        </div>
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
      } else if (c.pickedUp) {
        labelText = `${cTitle} ${Math.round(c.condition)}%`;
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
    const chips = [];
    const w = params.weather;
    if (w.inCrosswind) {
      chips.push(`<span class="buff-chip crosswind">${UI_SVG.crosswind}${s.weatherChips.crosswind}</span>`);
    }
    if (w.inWarmZone) {
      chips.push(`<span class="buff-chip warm">${UI_SVG.flame}${s.weatherChips.warm}</span>`);
    } else if (w.inColdZone) {
      chips.push(`<span class="buff-chip frost">${UI_SVG.snowflake}${s.weatherChips.cold}</span>`);
    }
    if (w.inRain) {
      chips.push(`<span class="buff-chip frost">${UI_SVG.rain}${s.weatherChips.rain}</span>`);
    }
    if (w.inStorm) {
      chips.push(`<span class="buff-chip">${UI_SVG.bolt}${s.weatherChips.storm}</span>`);
    }
    if (w.isNightRoute) {
      chips.push(`<span class="buff-chip night">${UI_SVG.lantern}${w.beaconsLit}/${w.totalBeacons}</span>`);
    }
    if (w.slingActive) {
      chips.push(`<span class="buff-chip sling">${UI_SVG.sling}${s.weatherChips.sling}</span>`);
    }
    if (params.activeContract?.pickedUp && params.activeContract.def.rule === "relay_cargo") {
      chips.push(
        `<span class="buff-chip relay">${UI_SVG.relay}${s.weatherChips.relay(params.activeContract.relayStep, 3)}</span>`
      );
    }
    if (params.activeBuffs.windBoostSec > 0.1) {
      chips.push(`<span class="buff-chip">${UI_SVG.wind}${Math.ceil(params.activeBuffs.windBoostSec)}s</span>`);
    }
    if (params.activeBuffs.frostCharmSec > 0.1) {
      chips.push(`<span class="buff-chip frost">${UI_SVG.snowflake}${Math.ceil(params.activeBuffs.frostCharmSec)}s</span>`);
    }
    this.hudBuffs.innerHTML = chips.join("");
    const deg = params.relAngleRad * 180 / Math.PI;
    this.hudArrow.style.transform = `rotate(${deg.toFixed(1)}deg)`;
    if (this.lastTargetKind !== params.targetKind) {
      this.lastTargetKind = params.targetKind;
      this.hudTargetIcon.innerHTML = params.targetKind === "delivery" ? UI_SVG.stamp : params.targetKind === "relay" ? UI_SVG.relay : UI_SVG.parcel;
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
    postalDrone,
    breakwaterBeacon,
    lanternArchway,
    thermalBrazier,
    cliffCrane,
    slingCrate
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
    loader.loadAsync("assets/models/postal_drone.glb"),
    loader.loadAsync("assets/models/breakwater_beacon.glb"),
    loader.loadAsync("assets/models/lantern_archway.glb"),
    loader.loadAsync("assets/models/thermal_brazier.glb"),
    loader.loadAsync("assets/models/cliff_crane.glb"),
    loader.loadAsync("assets/models/sling_crate.glb")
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
    postalDrone: normalizeModel(postalDrone.scene, 3.4),
    breakwaterBeacon: normalizeModel(breakwaterBeacon.scene, 19),
    lanternArchway: normalizeModel(lanternArchway.scene, 12),
    thermalBrazier: normalizeModel(thermalBrazier.scene, 5.6),
    cliffCrane: normalizeModel(cliffCrane.scene, 12.5),
    slingCrate: normalizeModel(slingCrate.scene, 2)
  };
}
function createSunsetSkyDome() {
  const geo = new THREE2.SphereGeometry(720, 36, 24);
  const mat = new THREE2.ShaderMaterial({
    side: THREE2.BackSide,
    depthWrite: false,
    uniforms: {
      topColor: { value: new THREE2.Color("#1a6f86") },
      midColor: { value: new THREE2.Color("#4db6b8") },
      horizonColor: { value: new THREE2.Color("#f9bb6c") },
      bottomColor: { value: new THREE2.Color("#df8b5c") },
      nightTop: { value: new THREE2.Color("#111d42") },
      nightMid: { value: new THREE2.Color("#24386e") },
      nightHorizon: { value: new THREE2.Color("#694f82") },
      nightBottom: { value: new THREE2.Color("#2d294d") },
      nightMix: { value: 0 },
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
      uniform vec3 nightTop;
      uniform vec3 nightMid;
      uniform vec3 nightHorizon;
      uniform vec3 nightBottom;
      uniform float nightMix;
      uniform vec3 sunDir;
      varying vec3 vWorldDir;
      void main() {
        vec3 d = normalize(vWorldDir);
        float h = d.y;
        vec3 tCol = mix(topColor, nightTop, nightMix);
        vec3 mCol = mix(midColor, nightMid, nightMix);
        vec3 hCol = mix(horizonColor, nightHorizon, nightMix);
        vec3 bCol = mix(bottomColor, nightBottom, nightMix);

        vec3 col = mix(hCol, mCol, smoothstep(-0.02, 0.27, h));
        col = mix(col, tCol, smoothstep(0.24, 0.72, h));
        col = mix(bCol, col, smoothstep(-0.35, -0.02, h));

        // Soft painterly cirrus cloud wisps in upper sky
        float az = atan(d.z, d.x);
        float band = smoothstep(0.06, 0.34, h) * (1.0 - smoothstep(0.36, 0.68, h));
        float wisp = sin(az * 7.0 + h * 18.0) * 0.5 + 0.5;
        wisp *= sin(az * 13.0 - h * 11.0) * 0.5 + 0.5;
        vec3 wispTint = mix(vec3(1.0, 0.94, 0.84), vec3(0.65, 0.74, 0.98), nightMix);
        col = mix(col, wispTint, band * smoothstep(0.52, 0.88, wisp) * 0.22);

        // Twinkling stars in twilight/night mode
        if (nightMix > 0.02 && h > 0.08) {
          float starGrid = sin(d.x * 95.0) * sin(d.y * 95.0) * sin(d.z * 95.0);
          float stars = smoothstep(0.92, 0.99, starGrid) * smoothstep(0.08, 0.35, h);
          col += vec3(1.0, 0.95, 0.82) * stars * nightMix * 0.95;
        }

        // Warm atmospheric horizon rim & golden sun/moon disk
        float sunAmt = max(dot(d, sunDir), 0.0);
        vec3 sunGlow = mix(vec3(1.0, 0.84, 0.48), vec3(0.75, 0.82, 1.0), nightMix);
        col += sunGlow * pow(sunAmt, 16.0) * mix(0.55, 0.32, nightMix);
        col += vec3(1.0, 0.96, 0.86) * smoothstep(0.996, 0.999, sunAmt) * mix(0.95, 0.65, nightMix);
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  return { mesh: new THREE2.Mesh(geo, mat), mat };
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
  const haloColor = kind === "wind_token" ? 3925720 : kind === "repair_patch" ? 16740434 : kind === "cooling_pack" ? 4576255 : 8055039;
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
  } else if (kind === "cooling_pack") {
    const cryoMat = new THREE2.MeshStandardMaterial({ color: 10350847, emissive: 2275573, emissiveIntensity: 0.75, roughness: 0.2 });
    const canister = new THREE2.Mesh(new THREE2.CylinderGeometry(0.65, 0.65, 1.55, 10), cryoMat);
    const cap = new THREE2.Mesh(
      new THREE2.CylinderGeometry(0.75, 0.75, 0.28, 10),
      new THREE2.MeshStandardMaterial({ color: 16774884, roughness: 0.35 })
    );
    cap.position.y = 0.82;
    g.add(canister, cap);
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
function createWindVanePost(windDir) {
  const g = new THREE2.Group();
  const pole = new THREE2.Mesh(
    new THREE2.CylinderGeometry(0.12, 0.16, 4.4, 8),
    new THREE2.MeshStandardMaterial({ color: 5125929, roughness: 0.7 })
  );
  pole.position.y = 2.2;
  g.add(pole);
  const vane = new THREE2.Group();
  vane.position.y = 4.3;
  const sockMat = new THREE2.MeshStandardMaterial({
    color: 16734781,
    emissive: 14239282,
    emissiveIntensity: 0.35,
    roughness: 0.5
  });
  const stripeMat = new THREE2.MeshStandardMaterial({ color: 16774884, roughness: 0.45 });
  const cone1 = new THREE2.Mesh(new THREE2.ConeGeometry(0.42, 1.4, 8), sockMat);
  cone1.rotation.x = Math.PI / 2;
  cone1.position.z = 0.7;
  const cone2 = new THREE2.Mesh(new THREE2.CylinderGeometry(0.24, 0.34, 1.1, 8), stripeMat);
  cone2.rotation.x = Math.PI / 2;
  cone2.position.z = 1.6;
  vane.add(cone1, cone2);
  vane.rotation.y = Math.atan2(windDir.x, windDir.z);
  g.add(vane);
  return { group: g, vane };
}
function createThermalAuraMesh(kind) {
  const g = new THREE2.Group();
  const color = kind === "warm" ? 16751938 : 7790847;
  const mat = new THREE2.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: kind === "warm" ? 0.36 : 0.28,
    side: THREE2.DoubleSide,
    depthWrite: false
  });
  for (let i = 0; i < 3; i++) {
    const ring = new THREE2.Mesh(new THREE2.TorusGeometry(6.8 - i * 1.3, 0.16, 8, 28), mat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = i * 3;
    g.add(ring);
  }
  return g;
}
function buildWorld(scene, models) {
  const group = new THREE2.Group();
  scene.add(group);
  const { mesh: skyMesh, mat: skyMat } = createSunsetSkyDome();
  group.add(skyMesh);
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
  const squallStoneMat = new THREE2.MeshStandardMaterial({ map: cliffTex, color: 8033955, roughness: 0.76 });
  const nightPlumMat = new THREE2.MeshStandardMaterial({ map: grassTex, color: 6061948, roughness: 0.84 });
  const ridgeIceMat = new THREE2.MeshStandardMaterial({ color: 14676735, roughness: 0.72, metalness: 0.06 });
  const cliffCityMat = new THREE2.MeshStandardMaterial({ map: cliffTex, color: 13737844, roughness: 0.82 });
  const colliders = [];
  const islandFloors = [];
  const windmillSails = [];
  const boats = [];
  const dockRings = /* @__PURE__ */ new Map();
  const streamlines = [];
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
  const osMeta = ISLANDS.outersquall;
  const osIsland = createSculptedIslandMesh(osMeta.radius, 21, squallStoneMat, cliffMat, 2);
  osIsland.position.set(...osMeta.center);
  group.add(osIsland);
  islandFloors.push({
    centerX: osMeta.center[0],
    centerZ: osMeta.center[2],
    radius: 31,
    topY: osMeta.center[1] + 4.2,
    bottomY: osMeta.center[1] - 21
  });
  const bwWallMat = new THREE2.MeshStandardMaterial({ color: 6320252, roughness: 0.8 });
  const bwWall = new THREE2.Mesh(new THREE2.BoxGeometry(28, 3.4, 4.2), bwWallMat);
  bwWall.position.set(osMeta.center[0] + 4, osMeta.center[1] + 4.5, osMeta.center[2] - 24);
  bwWall.rotation.y = 0.45;
  bwWall.castShadow = true;
  bwWall.receiveShadow = true;
  group.add(bwWall);
  const bwBeacon = models.breakwaterBeacon.clone(true);
  bwBeacon.position.set(osMeta.center[0] - 8, osMeta.center[1] + 4.4, osMeta.center[2] - 12);
  group.add(bwBeacon);
  colliders.push({
    center: new THREE2.Vector3(osMeta.center[0] - 8, osMeta.center[1] + 12.5, osMeta.center[2] - 12),
    radius: 3.6
  });
  const osCot = models.cottage.clone(true);
  osCot.position.set(osMeta.center[0] - 12, osMeta.center[1] + 3.6, osMeta.center[2] + 8);
  osCot.rotation.y = 0.7;
  group.add(osCot);
  const osBoat = models.harborBoat.clone(true);
  osBoat.position.set(osMeta.center[0] + 24, osMeta.center[1] + 3, osMeta.center[2] + 14);
  osBoat.rotation.y = -0.6;
  group.add(osBoat);
  boats.push({ obj: osBoat, baseY: osBoat.position.y, phase: 1.1 });
  const crosswindZones = [];
  const squallWindDir = new THREE2.Vector3(0.76, 0, 0.65).normalize();
  const squallVanes = [];
  for (const [vx, vy, vz] of [
    [osMeta.dockPos[0] - 9, osMeta.dockPos[1] - 1.4, osMeta.dockPos[2] - 6],
    [osMeta.dockPos[0] + 8, osMeta.dockPos[1] - 1.4, osMeta.dockPos[2] + 6],
    [osMeta.dockPos[0] - 4, osMeta.dockPos[1] - 1.4, osMeta.dockPos[2] + 9]
  ]) {
    const { group: vGroup, vane } = createWindVanePost(squallWindDir);
    vGroup.position.set(vx, vy, vz);
    group.add(vGroup);
    squallVanes.push(vane);
  }
  crosswindZones.push({
    center: new THREE2.Vector3(osMeta.dockPos[0], osMeta.dockPos[1] + 2, osMeta.dockPos[2]),
    radius: 26,
    dir: squallWindDir,
    strength: 11.5,
    dockId: "outersquall",
    vanes: squallVanes
  });
  for (let r = -2; r <= 2; r++) {
    const p0 = new THREE2.Vector3(osMeta.dockPos[0] - 18, osMeta.dockPos[1] + 2.5 + r % 2 * 2.2, osMeta.dockPos[2] - 14 + r * 4.5);
    const p1 = p0.clone().addScaledVector(squallWindDir, 36);
    const mid = p0.clone().lerp(p1, 0.5);
    mid.y += 1.4;
    const curve = new THREE2.CatmullRomCurve3([p0, mid, p1]);
    const tubeGeo = new THREE2.TubeGeometry(curve, 18, 0.22, 6, false);
    const mat = new THREE2.MeshBasicMaterial({ color: 7662847, transparent: true, opacity: 0.48 });
    const mesh = new THREE2.Mesh(tubeGeo, mat);
    group.add(mesh);
    streamlines.push({ mesh, mat, phase: 4.2 + r * 0.7 });
  }
  const nlMeta = ISLANDS.nightlantern;
  const nlIsland = createSculptedIslandMesh(nlMeta.radius, 21, nightPlumMat, frostCliffMat, 3);
  nlIsland.position.set(...nlMeta.center);
  group.add(nlIsland);
  islandFloors.push({
    centerX: nlMeta.center[0],
    centerZ: nlMeta.center[2],
    radius: 30,
    topY: nlMeta.center[1] + 4.4,
    bottomY: nlMeta.center[1] - 21
  });
  const nlShrine = models.bellTower.clone(true);
  nlShrine.position.set(nlMeta.center[0] - 4, nlMeta.center[1] + 5.2, nlMeta.center[2] - 2);
  group.add(nlShrine);
  colliders.push({
    center: new THREE2.Vector3(nlMeta.center[0] - 4, nlMeta.center[1] + 12.5, nlMeta.center[2] - 2),
    radius: 3.8
  });
  for (let i = 0; i < 6; i++) {
    const ang = i / 6 * Math.PI * 2 + 0.2;
    const lantern = models.gardenLantern.clone(true);
    lantern.position.set(nlMeta.center[0] + Math.cos(ang) * 18, nlMeta.center[1] + 3.4, nlMeta.center[2] + Math.sin(ang) * 18);
    group.add(lantern);
  }
  const nlTree = createBlossomTree();
  nlTree.position.set(nlMeta.center[0] + 12, nlMeta.center[1] + 3.4, nlMeta.center[2] + 9);
  group.add(nlTree);
  const nlLight = new THREE2.PointLight(16758100, 38, 72, 1.4);
  nlLight.position.set(nlMeta.center[0], nlMeta.center[1] + 14, nlMeta.center[2]);
  group.add(nlLight);
  const nightBeacons = [];
  const beaconPositions = [
    [-64, 35, -124, 0.65],
    [-76, 36, -140, 0.62],
    [-88, 36.5, -156, 0.58],
    [-104, 36, -174, 0.65],
    [-118, 37, -190, 0.68]
  ];
  beaconPositions.forEach(([bx, by, bz, ry], idx) => {
    const archMesh = models.lanternArchway.clone(true);
    archMesh.position.set(bx, by - 5.2, bz);
    archMesh.rotation.y = ry;
    group.add(archMesh);
    const orbMats = [];
    const ringMat = new THREE2.MeshStandardMaterial({
      color: 16763218,
      emissive: 16754728,
      emissiveIntensity: 1.2,
      roughness: 0.2
    });
    orbMats.push(ringMat);
    const halo = new THREE2.Mesh(new THREE2.TorusGeometry(4.6, 0.28, 10, 28), ringMat);
    halo.position.set(bx, by, bz);
    halo.rotation.y = ry;
    group.add(halo);
    nightBeacons.push({
      index: idx,
      pos: new THREE2.Vector3(bx, by, bz),
      radius: 8.5,
      mesh: archMesh,
      orbMats,
      passed: false
    });
  });
  const frMeta = ISLANDS.frozenridge;
  const frIsland = createSculptedIslandMesh(frMeta.radius, 22, ridgeIceMat, frostCliffMat, 3);
  frIsland.position.set(...frMeta.center);
  group.add(frIsland);
  islandFloors.push({
    centerX: frMeta.center[0],
    centerZ: frMeta.center[2],
    radius: 31,
    topY: frMeta.center[1] + 4.4,
    bottomY: frMeta.center[1] - 22
  });
  const frArch = models.iceArch.clone(true);
  frArch.position.set(frMeta.center[0] + 4, frMeta.center[1] + 4.2, frMeta.center[2] + 2);
  frArch.rotation.y = -0.5;
  group.add(frArch);
  for (const [dx, dy, dz, sc, ry] of [
    [-16, 4.6, 10, 1.1, 0.3],
    [15, 3.8, -14, 0.95, -0.7]
  ]) {
    const sp = models.iceSpire.clone(true);
    sp.position.set(frMeta.center[0] + dx, frMeta.center[1] + dy, frMeta.center[2] + dz);
    sp.scale.setScalar(sc);
    sp.rotation.y = ry;
    group.add(sp);
    colliders.push({ center: new THREE2.Vector3(sp.position.x, sp.position.y + 4.5, sp.position.z), radius: 3 * sc });
  }
  const thermalZones = [];
  const warmBrazierSpots = [
    [frMeta.center[0] + 12, frMeta.center[1] + 4, frMeta.center[2] + 12],
    [frMeta.center[0] - 8, frMeta.center[1] + 4.6, frMeta.center[2] - 8],
    [-176, 36, -60]
    // Midway warm rest brazier platform
  ];
  warmBrazierSpots.forEach(([wx, wy, wz], idx) => {
    const brazier = models.thermalBrazier.clone(true);
    brazier.position.set(wx, wy, wz);
    group.add(brazier);
    const aura = createThermalAuraMesh("warm");
    aura.position.set(wx, wy + 2, wz);
    group.add(aura);
    thermalZones.push({
      center: new THREE2.Vector3(wx, wy + 4.5, wz),
      radius: 14.5,
      kind: "warm",
      mesh: aura,
      phase: idx * 1.3
    });
  });
  thermalZones.push({
    center: new THREE2.Vector3(ghMeta.center[0], ghMeta.center[1] + 6, ghMeta.center[2]),
    radius: 26,
    kind: "warm",
    phase: 0
  });
  thermalZones.push({
    center: new THREE2.Vector3(sbMeta.center[0], sbMeta.center[1] + 6, sbMeta.center[2]),
    radius: 24,
    kind: "warm",
    phase: 0.7
  });
  const coldZoneSpecs = [
    [frMeta.center[0] + 24, frMeta.center[1] + 6, frMeta.center[2] + 24, 17],
    [frMeta.center[0] - 18, frMeta.center[1] + 7, frMeta.center[2] - 4, 16],
    [-194, 38, -42, 18],
    [imMeta.center[0], imMeta.center[1] + 8, imMeta.center[2], 20]
  ];
  coldZoneSpecs.forEach(([cx, cy, cz, rad], idx) => {
    const aura = createThermalAuraMesh("cold");
    aura.position.set(cx, cy - 1.5, cz);
    aura.scale.setScalar(rad / 9);
    group.add(aura);
    thermalZones.push({
      center: new THREE2.Vector3(cx, cy, cz),
      radius: rad,
      kind: "cold",
      mesh: aura,
      phase: idx * 1.7
    });
  });
  const ccMeta = ISLANDS.cliffcity;
  const ccIsland = createSculptedIslandMesh(ccMeta.radius, 24, cliffCityMat, cliffMat, 3);
  ccIsland.position.set(...ccMeta.center);
  group.add(ccIsland);
  islandFloors.push({
    centerX: ccMeta.center[0],
    centerZ: ccMeta.center[2],
    radius: 32,
    topY: ccMeta.center[1] + 4.4,
    bottomY: ccMeta.center[1] - 24
  });
  const cliffTierMat = new THREE2.MeshStandardMaterial({ map: cliffTex, color: 14922888, roughness: 0.8 });
  const tier1 = new THREE2.Mesh(new THREE2.CylinderGeometry(13.5, 11.5, 9.5, 18), cliffTierMat);
  tier1.position.set(112, 28, -220);
  tier1.castShadow = true;
  tier1.receiveShadow = true;
  group.add(tier1);
  islandFloors.push({ centerX: 112, centerZ: -220, radius: 13.5, topY: 32.8, bottomY: 22 });
  const tier2 = new THREE2.Mesh(new THREE2.CylinderGeometry(11.5, 10, 6.5, 16), cliffTierMat);
  tier2.position.set(134, 24.8, -214);
  tier2.castShadow = true;
  tier2.receiveShadow = true;
  group.add(tier2);
  islandFloors.push({ centerX: 134, centerZ: -214, radius: 11.5, topY: 28, bottomY: 20 });
  const bridge = new THREE2.Mesh(new THREE2.BoxGeometry(18, 0.8, 4.2), pierMat);
  bridge.position.set(123, 30.2, -217);
  bridge.rotation.z = -0.22;
  bridge.rotation.y = -0.26;
  bridge.castShadow = true;
  bridge.receiveShadow = true;
  group.add(bridge);
  for (const [cx, cy, cz, ry] of [
    [144, 25, -196, 0.5],
    [104, 32.8, -224, -0.8],
    [138, 28, -222, -2.1]
  ]) {
    const crane = models.cliffCrane.clone(true);
    crane.position.set(cx, cy, cz);
    crane.rotation.y = ry;
    group.add(crane);
    colliders.push({ center: new THREE2.Vector3(cx, cy + 6.5, cz), radius: 2.8 });
  }
  for (const [cx, cy, cz, ry] of [
    [122, 26.2, -194, 0.4],
    [118, 32.8, -225, -0.4]
  ]) {
    const cot = models.cottage.clone(true);
    cot.position.set(cx, cy, cz);
    cot.rotation.y = ry;
    group.add(cot);
  }
  for (const [dx, dy, dz, key] of [
    [112, 34.5, -220, "cliff_high"],
    [134, 29.5, -214, "cliff_mid"]
  ]) {
    const dropPad = createDockPad(16748092);
    dropPad.position.set(dx, dy - 1.9, dz);
    group.add(dropPad);
    const dr = dropPad.getObjectByName("LandingRing");
    if (dr) dockRings.set(key, dr);
  }
  Object.keys(ISLANDS).forEach((id) => {
    const m = ISLANDS[id];
    const pDock = createDockPad(16037696);
    pDock.position.set(m.pickupPos[0], m.pickupPos[1] - 2, m.pickupPos[2]);
    group.add(pDock);
    const pr = pDock.getObjectByName("LandingRing");
    if (pr) dockRings.set(`${id}_pickup`, pr);
    if (id !== "cliffcity") {
      const dDock = createDockPad(2938056);
      dDock.position.set(m.dockPos[0], m.dockPos[1] - 2, m.dockPos[2]);
      group.add(dDock);
      const dr = dDock.getObjectByName("LandingRing");
      if (dr) dockRings.set(`${id}_delivery`, dr);
    }
  });
  const pickupMarker = createBeaconMarker(16763207, models.parcelCrate);
  const deliveryMarker = createBeaconMarker(3598036);
  pickupMarker.visible = false;
  deliveryMarker.visible = false;
  group.add(pickupMarker);
  group.add(deliveryMarker);
  const windZones = [];
  const corridorDefs = [
    // V1 corridors
    { start: [-18, 12, -16], end: [-74, 24, -62], strength: 13.5, isShortcut: false },
    { start: [-62, 20, -82], end: [66, 6, -84], strength: 16.5, isShortcut: true },
    { start: [20, 9, -18], end: [70, 3, -64], strength: 14.5, isShortcut: true },
    { start: [68, 4, -52], end: [16, 13, 4], strength: 13, isShortcut: false },
    // V2 corridors
    { start: [-144, 30, -24], end: [-106, 25, -62], strength: 15, isShortcut: true },
    { start: [148, 8, -28], end: [110, 3, -68], strength: 15.5, isShortcut: true },
    { start: [-22, 36, -152], end: [-72, 26, -98], strength: 16, isShortcut: true },
    // V3 Outer Squall <-> Harbor/Thunder Buoy corridor
    { start: [120, 2, -92], end: [182, 4, -120], strength: 15, isShortcut: true },
    // V3 Night Lantern <-> Sunset Bell corridor
    { start: [-24, 38, -172], end: [-92, 36, -184], strength: 15, isShortcut: true },
    // V3 Frozen Ridge <-> Ice-Mist & Greenhouse corridor
    { start: [-175, 34, -28], end: [-202, 42, -84], strength: 15.5, isShortcut: false },
    { start: [-198, 42, -98], end: [-110, 27, -84], strength: 16, isShortcut: true },
    // V3 Cliffside City <-> Sunset Bell corridor
    { start: [22, 38, -174], end: [116, 30, -196], strength: 15.5, isShortcut: true }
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
    { center: [-120, 28, -54], axis: [0.5, 0, -0.85], amp: 15, push: [0.7, 0.1, 0.7], speed: 0.65 },
    { center: [-216, 44, -108], axis: [0.7, 0, 0.7], amp: 14, push: [0.6, 0.1, -0.7], speed: 0.72 }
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
    { center: [136, 8, -72], axis: [0.4, 0, 0.9], amp: 17, speed: 0.5 },
    { center: [188, 6, -138], axis: [0.5, 0, 0.86], amp: 15, speed: 0.6 }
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
    { center: [-44, 34, -122], dir: [-0.7, 0.35, 0.62], period: 5.5, phase: 0.8 },
    // Cliffside City & Outer Squall updraft rings
    { center: [148, 29, -172], dir: [-0.6, 0.55, -0.58], period: 5.5, phase: 0.5 },
    { center: [174, 8, -104], dir: [0.65, 0.4, -0.64], period: 5.5, phase: 1.9 }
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
    // Classic & near-spawn
    { id: "pk_wind_1", kind: "wind_token", pos: [-26, 15, -24] },
    { id: "pk_repair_1", kind: "repair_patch", pos: [28, 12, -26] },
    { id: "pk_frost_1", kind: "frost_charm", pos: [-56, 22, -52] },
    // Ice-Mist Gorge
    { id: "pk_frost_ice", kind: "frost_charm", pos: [-142, 33, -12] },
    { id: "pk_wind_ice", kind: "wind_token", pos: [-118, 28, -42] },
    { id: "pk_repair_ice", kind: "repair_patch", pos: [-176, 35, 6] },
    // Thunder Buoy Harbor
    { id: "pk_wind_buoy", kind: "wind_token", pos: [140, 12, -14] },
    { id: "pk_repair_buoy", kind: "repair_patch", pos: [122, 7, -48] },
    // Sunset Bell Gardens
    { id: "pk_wind_bell", kind: "wind_token", pos: [14, 38, -134] },
    { id: "pk_repair_bell", kind: "repair_patch", pos: [-26, 38, -156] },
    // V3 Outer Squall Harbor
    { id: "pk_wind_squall", kind: "wind_token", pos: [182, 8, -106] },
    { id: "pk_repair_squall", kind: "repair_patch", pos: [204, 6, -134] },
    // V3 Night Lantern Route
    { id: "pk_wind_night", kind: "wind_token", pos: [-82, 37, -148] },
    { id: "pk_repair_night", kind: "repair_patch", pos: [-112, 37, -182] },
    // V3 Frozen Ridge Cold Chain (Cooling Pickups + Warmth/Repair)
    { id: "pk_cool_ridge_1", kind: "cooling_pack", pos: [-194, 44, -76] },
    { id: "pk_cool_ridge_2", kind: "cooling_pack", pos: [-222, 46, -104] },
    { id: "pk_repair_ridge", kind: "repair_patch", pos: [-210, 44, -120] },
    // V3 Cliffside City Sling Lift
    { id: "pk_wind_cliff", kind: "wind_token", pos: [148, 30, -170] },
    { id: "pk_repair_cliff", kind: "repair_patch", pos: [126, 34, -206] }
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
    { id: "hz_kite_1", kind: "gust_kite", center: [-46, 19, -32], rx: 14, rz: 10, ry: 2.5, speed: 0.72 },
    { id: "hz_kite_2", kind: "gust_kite", center: [-132, 32, -26], rx: 15, rz: 12, ry: 3, speed: 0.68 },
    { id: "hz_kite_3", kind: "gust_kite", center: [8, 30, -124], rx: 16, rz: 11, ry: 2.8, speed: 0.7 },
    { id: "hz_kite_4", kind: "gust_kite", center: [-196, 44, -84], rx: 13, rz: 10, ry: 2.4, speed: 0.66 },
    { id: "hz_drone_1", kind: "postal_drone", center: [52, 8, -50], rx: 16, rz: 12, ry: 2, speed: 0.85 },
    { id: "hz_drone_2", kind: "postal_drone", center: [138, 12, -32], rx: 18, rz: 14, ry: 2.4, speed: 0.9 },
    { id: "hz_drone_3", kind: "postal_drone", center: [-36, 32, -130], rx: 15, rz: 15, ry: 2.2, speed: 0.82 },
    { id: "hz_drone_4", kind: "postal_drone", center: [132, 33, -196], rx: 14, rz: 12, ry: 2.2, speed: 0.78 }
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
    [0, 48, -168, 24],
    [210, 12, -135, 24],
    [-118, 44, -188, 22],
    [-225, 52, -108, 22],
    [126, 40, -205, 25]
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
    [-215, 10, -25, 2.9, 15267583],
    [220, -14, -20, 2.8, 14476525],
    [0, 12, -230, 3.4, 16769717],
    [-95, 52, -195, 2.3, 16774110],
    [95, 50, -195, 2.3, 16774110],
    // V3 outer sky deck clouds
    [245, -18, -145, 2.7, 14477552],
    [-160, 18, -225, 2.6, 14147568],
    [-260, 22, -115, 2.8, 15267583],
    [150, 8, -245, 2.9, 16768952]
  ];
  cloudSpots.forEach(([x, y, z, sc, tint], i) => {
    const c = createCloudCluster(sc, tint);
    c.position.set(x, y, z);
    group.add(c);
    clouds.push({ obj: c, basePos: new THREE2.Vector3(x, y, z), speed: 0.4 + i % 3 * 0.25, phase: i * 1.1 });
  });
  return {
    group,
    skyMat,
    colliders,
    islandFloors,
    windZones,
    crosswindZones,
    nightBeacons,
    thermalZones,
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
function resetWorldBeacons(world) {
  for (const nb of world.nightBeacons) {
    nb.passed = false;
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
  for (const cw of world.crosswindZones) {
    const baseYaw = Math.atan2(cw.dir.x, cw.dir.z);
    cw.vanes.forEach((v, idx) => {
      v.rotation.y = baseYaw + Math.sin(elapsed * 7.5 + idx * 1.3) * 0.16;
    });
  }
  const nextBeaconIdx = world.nightBeacons.findIndex((nb) => !nb.passed);
  for (const nb of world.nightBeacons) {
    const isNext = nb.index === nextBeaconIdx;
    for (const mat of nb.orbMats) {
      if (nb.passed) {
        mat.color.setHex(5173944);
        mat.emissive.setHex(2675096);
        mat.emissiveIntensity = 1;
      } else if (isNext) {
        mat.color.setHex(16769400);
        mat.emissive.setHex(16757801);
        mat.emissiveIntensity = 1.5 + Math.sin(elapsed * 6) * 0.45;
      } else {
        mat.color.setHex(16756838);
        mat.emissive.setHex(14249510);
        mat.emissiveIntensity = 0.65;
      }
    }
  }
  for (const tz of world.thermalZones) {
    if (!tz.mesh) continue;
    tz.mesh.rotation.y += dt * (tz.kind === "warm" ? 1.1 : -1.4);
    tz.mesh.children.forEach((child, idx) => {
      if (tz.kind === "warm") {
        const yLoop = (elapsed * 1.6 + tz.phase + idx * 0.9) % 3 * 2.8;
        child.position.y = yLoop;
        const sc = 0.75 + yLoop / 8.4 * 0.45;
        child.scale.setScalar(sc);
      } else {
        child.position.y = idx * 2.6 + Math.sin(elapsed * 2 + idx) * 0.5;
      }
    });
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
  hemiLight;
  sunLight;
  timer = new THREE3.Timer();
  audio = new AudioSystem(false);
  hud;
  world = null;
  flight = null;
  save = {
    ...DEFAULT_SAVE,
    unlockedRoutes: [...DEFAULT_SAVE.unlockedRoutes],
    completedGoals: []
  };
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
  crosswindToastCooldown = 0;
  warmToastCooldown = 0;
  coldPlantToastCooldown = 0;
  dockHumPlayed = false;
  nightMix = 0;
  lastWeatherTags = [];
  lastSlingActive = false;
  lastSlingSwing = 0;
  dayFogColor = new THREE3.Color(7653056);
  nightFogColor = new THREE3.Color(2570600);
  daySunColor = new THREE3.Color(16765578);
  nightSunColor = new THREE3.Color(11980031);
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
    this.camera = new THREE3.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.5, 950);
    this.scene.fog = new THREE3.FogExp2(7653056, 18e-4);
    this.hemiLight = new THREE3.HemisphereLight(16770236, 3116696, 1.9);
    this.scene.add(this.hemiLight);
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
            this.routeGroup = "outersquall";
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
            if (this.selectedContractIds.size > 1) {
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
    this.flight = new FlightController(models.airship, models.slingCrate);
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
      this.routeGroup = "outersquall";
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
      this.selectedLoadout,
      this.save.completedGoals
    );
  }
  startFlightRun() {
    const chosen = this.contractPool.filter((c) => this.selectedContractIds.has(c.id));
    const list = chosen.length >= 1 ? chosen : this.contractPool.slice(0, 2);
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
      relayStep: 0,
      relayTotalHandoffs: def.relayIslands ? def.relayIslands.length : 0,
      landingBonus: 0,
      shortcutBonus: 0,
      goalBonus: 0,
      goalAchieved: false,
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
    this.lastWeatherTags = [];
    this.lastSlingActive = false;
    this.lastSlingSwing = 0;
    if (this.world) {
      resetWorldPickups(this.world);
      resetWorldBeacons(this.world);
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
    if (cur.def.relayIslands && cur.relayStep >= 1 && cur.relayStep <= cur.def.relayIslands.length) {
      const relayId = cur.def.relayIslands[cur.relayStep - 1];
      const isl2 = ISLANDS[relayId];
      return {
        pos: new THREE3.Vector3(...isl2.dockPos),
        label: s.hudRelayTarget(cur.relayStep, cur.def.relayIslands.length, s.islands[isl2.id]),
        kind: "relay"
      };
    }
    const isl = ISLANDS[cur.def.deliveryIsland];
    const dPos = cur.def.deliveryPosOverride ?? isl.dockPos;
    return {
      pos: new THREE3.Vector3(...dPos),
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
    const target = this.getCurrentTarget();
    if (target.kind === "pickup") {
      this.world.pickupMarker.position.set(target.pos.x, target.pos.y - 2, target.pos.z);
      this.world.pickupMarker.visible = true;
      this.world.deliveryMarker.visible = false;
    } else if (target.kind === "relay" || target.kind === "delivery") {
      this.world.deliveryMarker.position.set(target.pos.x, target.pos.y - 2, target.pos.z);
      this.world.pickupMarker.visible = false;
      this.world.deliveryMarker.visible = true;
    } else {
      this.world.pickupMarker.visible = false;
      this.world.deliveryMarker.visible = false;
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
  updateAtmosphere(dt) {
    if (!this.world || !this.flight) return;
    const inNightZone = this.screen === "playing" && (this.routeGroup === "nightlantern" || this.flight.pos.z < -135 && this.flight.pos.x > -170 && this.flight.pos.x < -55);
    const targetNight = inNightZone ? 1 : 0;
    this.nightMix += (targetNight - this.nightMix) * Math.min(1, dt * 2.2);
    this.world.skyMat.uniforms.nightMix.value = this.nightMix;
    this.hemiLight.intensity = 1.9 - this.nightMix * 0.55;
    this.sunLight.intensity = 2.8 - this.nightMix * 0.9;
    this.sunLight.color.copy(this.daySunColor).lerp(this.nightSunColor, this.nightMix);
    if (this.scene.fog instanceof THREE3.FogExp2) {
      this.scene.fog.color.copy(this.dayFogColor).lerp(this.nightFogColor, this.nightMix);
    }
  }
  stepSimulation(dt) {
    this.elapsed += dt;
    if (this.world) {
      updateWorldVisuals(this.world, this.elapsed, dt);
    }
    this.updateAtmosphere(dt);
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
    this.crosswindToastCooldown = Math.max(0, this.crosswindToastCooldown - dt);
    this.warmToastCooldown = Math.max(0, this.warmToastCooldown - dt);
    this.coldPlantToastCooldown = Math.max(0, this.coldPlantToastCooldown - dt);
    this.activeBuffs.windBoostSec = Math.max(0, this.activeBuffs.windBoostSec - dt);
    this.activeBuffs.frostCharmSec = Math.max(0, this.activeBuffs.frostCharmSec - dt);
    const cur = this.getCurrentContract();
    const target = this.getCurrentTarget();
    const input = this.pollInput();
    const carryingRule = cur?.pickedUp ? cur.def.rule : null;
    const slingActive = Boolean(cur?.pickedUp && (cur.def.slingLoad || this.routeGroup === "cliffcity"));
    const res = this.flight.step(
      dt,
      input,
      this.selectedLoadout,
      {
        colliders: this.world.colliders,
        islandFloors: this.world.islandFloors,
        windZones: this.world.windZones,
        crosswindZones: this.world.crosswindZones,
        nightBeacons: this.world.nightBeacons,
        thermalZones: this.world.thermalZones,
        rainClouds: this.world.rainClouds,
        frostGusts: this.world.frostGusts,
        stormClouds: this.world.stormClouds,
        updraftRings: this.world.updraftRings,
        hazards: this.world.hazards
      },
      target.kind !== "none" ? target.pos : null,
      carryingRule,
      this.activeBuffs.windBoostSec > 0,
      this.activeBuffs.frostCharmSec > 0,
      slingActive
    );
    this.lastSlingActive = slingActive;
    this.lastSlingSwing = res.slingSwingMag;
    this.lastWeatherTags = this.collectWeatherTags(res);
    if (res.boostStarted) this.audio.playSfx("boost", 0.65);
    if (res.recovered) {
      this.audio.playSfx("dock", 0.55);
      this.hud.showToast(s.toasts.recovered, 1.6, "recover");
    }
    if (res.hitNightBeaconIndex >= 0) {
      const litCount = this.world.nightBeacons.filter((b) => b.passed).length;
      this.score += 60;
      if (cur) cur.usedShortcut = true;
      this.audio.playSfx("pickup", 0.72);
      this.hud.showToast(s.toasts.beaconLit(litCount, this.world.nightBeacons.length), 1.8, "lantern");
    } else if (res.hitUpdraftRing) {
      this.audio.playSfx("boost", 0.72);
      this.hud.showToast(s.toasts.updraftBoost, 1.8, "wind");
    } else if (res.inShortcutWind && this.windToastCooldown <= 0) {
      this.hud.showToast(s.toasts.shortcutWind, 1.5, "wind");
      this.windToastCooldown = 5.5;
    }
    if (res.inCrosswind && this.crosswindToastCooldown <= 0) {
      this.hud.showToast(s.toasts.crosswindDock, 2, "crosswind");
      this.crosswindToastCooldown = 6;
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
        } else if (pk.kind === "cooling_pack") {
          this.activeBuffs.frostCharmSec = Math.max(this.activeBuffs.frostCharmSec, 16);
          if (cur && cur.def.rule === "chilled_fruit") {
            cur.chilledRemaining = cur.def.chilledDurationSec;
          }
          this.score += 50;
          this.hud.showToast(s.toasts.coolingPackGot, 2, "snowflake");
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
            cur.condition = Math.max(20, cur.condition - 12 * cushionScale);
            this.hud.showToast(s.toasts.kiteBump, 1.8, "warn");
          } else if (res.hitHazardKind === "postal_drone") {
            cur.condition = Math.max(20, cur.condition - 14 * cushionScale);
            this.hud.showToast(s.toasts.droneBump, 1.8, "warn");
          } else if (cur.def.rule === "fragile_clocks") {
            cur.condition = Math.max(15, cur.condition - 24 * cushionScale);
            this.hud.showToast(s.toasts.fragileBump, 1.8, "clock");
          } else if (cur.def.rule === "fragile" || cur.def.rule === "fragile_glass") {
            cur.condition = Math.max(20, cur.condition - 20 * cushionScale);
            this.hud.showToast(s.toasts.fragileBump, 1.8, "warn");
          } else {
            cur.condition = Math.max(35, cur.condition - 6 * cushionScale);
          }
        }
        if (cur.def.rule === "warm") {
          cur.warmRemaining = Math.max(0, cur.warmRemaining - dt);
          if (cur.warmRemaining <= 0) {
            cur.condition = Math.max(30, cur.condition - dt * 5);
          }
        }
        if (cur.def.rule === "chilled_fruit") {
          const chillRate = res.inColdZone || res.inFrostGust ? 0.2 : res.inWarmZone ? 1.45 : this.activeBuffs.frostCharmSec > 0 ? 0.45 : 1;
          cur.chilledRemaining = Math.max(0, cur.chilledRemaining - dt * chillRate);
          if (cur.chilledRemaining < 12 && cur.chilledRemaining > 0 && this.chillWarnCooldown <= 0) {
            this.hud.showToast(s.toasts.chilledLow, 1.8, "snowflake");
            this.chillWarnCooldown = 6;
          }
          if (cur.chilledRemaining <= 0) {
            cur.condition = Math.max(30, cur.condition - dt * 5.5);
          }
        }
        if (cur.def.rule === "living_plants") {
          if (res.inWarmZone) {
            if (cur.condition < 100) {
              cur.condition = Math.min(100, cur.condition + dt * 9);
            }
            if (this.warmToastCooldown <= 0) {
              this.hud.showToast(s.toasts.warmZoneRestoring, 1.8, "flame");
              this.warmToastCooldown = 5.5;
            }
          } else if ((res.inColdZone || res.inFrostGust) && this.activeBuffs.frostCharmSec <= 0) {
            const coldRate = this.selectedLoadout === "canopy" ? 6.5 : 11.5;
            cur.condition = Math.max(15, cur.condition - coldRate * dt);
            if (this.coldPlantToastCooldown <= 0) {
              this.hud.showToast(s.toasts.coldPlantWarn, 1.9, "snowflake");
              this.coldPlantToastCooldown = 3.2;
            }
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
          cur.relayStep = 1;
          this.flight.setSafePoint(target.pos, this.flight.yaw);
          this.audio.playSfx("pickup", 0.75);
          this.updateActiveMarkers();
          if (cur.def.rule === "relay_cargo" && cur.def.relayIslands && cur.def.relayIslands.length >= 2) {
            const firstRelay = s.islands[cur.def.relayIslands[0]];
            this.hud.showToast(s.toasts.pickedUpRelay(1, 2, firstRelay), 2.4, "relay");
          } else if (cur.def.slingLoad || this.routeGroup === "cliffcity") {
            const destName = s.islands[cur.def.deliveryIsland];
            this.hud.showToast(s.toasts.pickedUpSling(destName), 2.4, "sling");
          } else {
            const destName = s.islands[cur.def.deliveryIsland];
            this.hud.showToast(s.toasts.pickedUp(destName), 2.2, "parcel");
          }
        } else if (cur.def.relayIslands && cur.relayStep <= cur.def.relayIslands.length) {
          const doneStep = cur.relayStep;
          cur.relayStep += 1;
          this.flight.setSafePoint(target.pos, this.flight.yaw);
          this.audio.playSfx("pickup", 0.8);
          this.score += 140;
          this.totalBonus += 40;
          this.updateActiveMarkers();
          const nextName = cur.relayStep <= cur.def.relayIslands.length ? s.islands[cur.def.relayIslands[cur.relayStep - 1]] : s.islands[cur.def.deliveryIsland];
          this.hud.showToast(s.toasts.relayHandoff(doneStep, cur.def.relayIslands.length, nextName), 2.3, "relay");
        } else {
          const cushionScale = this.selectedLoadout === "cushion" ? 0.5 : 1;
          if (cur.def.rule === "fragile_glass" && (res.approachSpeed > 14.5 || res.verticalSpeed < -5.5)) {
            const glassPenalty = Math.round(18 * cushionScale);
            cur.condition = Math.max(25, cur.condition - glassPenalty);
            this.hud.showToast(s.toasts.glassFastApproach, 1.8, "warn");
          }
          let clockBonus = 0;
          if (cur.def.rule === "fragile_clocks") {
            const hardLanding = res.approachSpeed > 11.5 || res.verticalSpeed < -3.8 || res.slingSwingMag > 0.3;
            if (hardLanding) {
              const penalty = Math.round(22 * cushionScale);
              cur.condition = Math.max(15, cur.condition - penalty);
              this.hud.showToast(s.toasts.clockHardLanding, 1.9, "clock");
            } else {
              clockBonus = 140;
            }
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
          let goalBonus = 0;
          if (cur.def.goalKind === "mint" && cur.condition >= 92) {
            goalBonus = 160;
          } else if (cur.def.goalKind === "swift" && (cur.usedShortcut || cur.pickupElapsedSec < 32)) {
            goalBonus = 160;
          } else if (cur.def.goalKind === "bullseye" && horizErr < 3.2) {
            goalBonus = 160;
          }
          if (goalBonus > 0) {
            cur.goalBonus = goalBonus;
            cur.goalAchieved = true;
            if (!this.save.completedGoals.includes(cur.def.id)) {
              this.save.completedGoals.push(cur.def.id);
            }
          }
          const condFactor = 0.5 + 0.5 * (cur.condition / 100);
          const earned = Math.round(cur.def.basePoints * condFactor + accBonus + shortcutBonus + clockBonus + goalBonus);
          this.score += earned;
          this.totalBonus += accBonus + shortcutBonus + clockBonus + goalBonus;
          this.audio.playSfx("deliver", 0.8);
          if (clockBonus > 0) {
            this.hud.showToast(s.toasts.clockSmoothLanding(clockBonus), 2.2, "clock");
          } else if (goalBonus > 0) {
            this.hud.showToast(s.toasts.goalComplete(goalBonus), 2.2, "sparkle");
          } else if (shortcutBonus > 0) {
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
      res.inWind || res.inFrostGust || res.inCrosswind
    );
    this.updateShadowCenter();
    this.pushHudSnapshot(dt, res);
    this.syncHandleState();
  }
  collectWeatherTags(res) {
    const tags = [];
    if (res?.inCrosswind) tags.push("crosswind");
    if (res?.inWarmZone) tags.push("warm");
    else if (res?.inColdZone || res?.inFrostGust) tags.push("cold");
    if (res?.inRain) tags.push("rain");
    if (res?.inStormCloud) tags.push("storm");
    if (this.routeGroup === "nightlantern" || this.nightMix > 0.4) tags.push("night");
    if (this.lastSlingActive) tags.push("sling");
    return tags;
  }
  pushHudSnapshot(dt, res) {
    if (!this.flight || !this.world) return;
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
    const beaconsLit = this.world.nightBeacons.filter((b) => b.passed).length;
    this.hud.updateFlightHud({
      dt,
      score: this.score,
      boostEnergy: this.flight.boostEnergy,
      activeContract: this.getCurrentContract(),
      activeBuffs: this.activeBuffs,
      weather: {
        inCrosswind: Boolean(res?.inCrosswind),
        inColdZone: Boolean(res?.inColdZone || res?.inFrostGust),
        inWarmZone: Boolean(res?.inWarmZone),
        inRain: Boolean(res?.inRain),
        inStorm: Boolean(res?.inStormCloud),
        isNightRoute: this.routeGroup === "nightlantern" || this.nightMix > 0.4,
        beaconsLit,
        totalBeacons: this.world.nightBeacons.length,
        slingActive: this.lastSlingActive
      },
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
      void persistSaveData(this.save);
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
        relayStep: 0,
        relayTotalHandoffs: 0,
        slingActive: false,
        slingSwing: 0,
        beaconsLit: 0,
        weatherTags: [],
        completedGoalsCount: 0,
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
    window.game.state.relayStep = cur ? cur.relayStep : 0;
    window.game.state.relayTotalHandoffs = cur ? cur.relayTotalHandoffs : 0;
    window.game.state.slingActive = this.lastSlingActive;
    window.game.state.slingSwing = Math.round(this.lastSlingSwing * 1e3) / 1e3;
    window.game.state.beaconsLit = this.world ? this.world.nightBeacons.filter((b) => b.passed).length : 0;
    window.game.state.weatherTags = this.lastWeatherTags;
    window.game.state.completedGoalsCount = this.save.completedGoals.length;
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vc3JjL21haW4udHMiLCAiLi4vc3JjL2kxOG4udHMiLCAiLi4vc3JjL3BsYXRmb3JtLnRzIiwgIi4uL3NyYy9jb250cmFjdHMudHMiLCAiLi4vc3JjL3N5c3RlbXMvYXVkaW8udHMiLCAiLi4vc3JjL3N5c3RlbXMvZmxpZ2h0LnRzIiwgIi4uL3NyYy91aS9pY29ucy50cyIsICIuLi9zcmMvc3lzdGVtcy9odWQudHMiLCAiLi4vc3JjL3N5c3RlbXMvd29ybGQudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImltcG9ydCAqIGFzIFRIUkVFIGZyb20gJ3RocmVlJztcbmltcG9ydCB7IGdlbmVyYXRlQ29udHJhY3RzRm9yUm91dGUsIGdldFNwYXduRm9yUm91dGUsIElTTEFORFMgfSBmcm9tICcuL2NvbnRyYWN0cyc7XG5pbXBvcnQgeyBnZXRTdHJpbmdzLCBsb2FkU3RvcmVkTG9jYWxlLCBzYXZlU3RvcmVkTG9jYWxlIH0gZnJvbSAnLi9pMThuJztcbmltcG9ydCB7XG4gIERFRkFVTFRfU0FWRSxcbiAgZ2V0VG9kYXlEYXRlS2V5LFxuICBsb2FkU2F2ZURhdGEsXG4gIHBlcnNpc3RTYXZlRGF0YSxcbiAgcmVnaXN0ZXJBdXRvU2F2ZSxcbiAgc2V0VG91Y2hGbGlnaHRDb250cm9scyxcbn0gZnJvbSAnLi9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBBdWRpb1N5c3RlbSB9IGZyb20gJy4vc3lzdGVtcy9hdWRpbyc7XG5pbXBvcnQgeyBGbGlnaHRDb250cm9sbGVyLCB0eXBlIEZsaWdodElucHV0LCB0eXBlIEZsaWdodFN0ZXBSZXN1bHQgfSBmcm9tICcuL3N5c3RlbXMvZmxpZ2h0JztcbmltcG9ydCB7IEh1ZFN5c3RlbSB9IGZyb20gJy4vc3lzdGVtcy9odWQnO1xuaW1wb3J0IHtcbiAgYnVpbGRXb3JsZCxcbiAgbG9hZEFsbE1vZGVscyxcbiAgcmVzZXRXb3JsZEJlYWNvbnMsXG4gIHJlc2V0V29ybGRQaWNrdXBzLFxuICB1cGRhdGVXb3JsZFZpc3VhbHMsXG4gIHR5cGUgV29ybGRSZWZzLFxufSBmcm9tICcuL3N5c3RlbXMvd29ybGQnO1xuaW1wb3J0IHR5cGUge1xuICBBY3RpdmVCdWZmcyxcbiAgQWN0aXZlQ29udHJhY3RTdGF0ZSxcbiAgQ29udHJhY3REZWYsXG4gIEdhbWVIYW5kbGUsXG4gIExvYWRvdXRJZCxcbiAgTG9jYWxlLFxuICBSb3V0ZUdyb3VwSWQsXG4gIFJ1bk1vZGUsXG4gIFNhdmVEYXRhLFxuICBTY3JlZW5TdGF0ZSxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmNsYXNzIENsb3VkUG9zdEdhbWUge1xuICBwcml2YXRlIGNhbnZhcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lLWNhbnZhcycpIGFzIEhUTUxDYW52YXNFbGVtZW50O1xuICBwcml2YXRlIHJlbmRlcmVyOiBUSFJFRS5XZWJHTFJlbmRlcmVyO1xuICBwcml2YXRlIHNjZW5lID0gbmV3IFRIUkVFLlNjZW5lKCk7XG4gIHByaXZhdGUgY2FtZXJhOiBUSFJFRS5QZXJzcGVjdGl2ZUNhbWVyYTtcbiAgcHJpdmF0ZSBoZW1pTGlnaHQ6IFRIUkVFLkhlbWlzcGhlcmVMaWdodDtcbiAgcHJpdmF0ZSBzdW5MaWdodDogVEhSRUUuRGlyZWN0aW9uYWxMaWdodDtcbiAgcHJpdmF0ZSB0aW1lciA9IG5ldyBUSFJFRS5UaW1lcigpO1xuXG4gIHByaXZhdGUgYXVkaW8gPSBuZXcgQXVkaW9TeXN0ZW0oZmFsc2UpO1xuICBwcml2YXRlIGh1ZDogSHVkU3lzdGVtO1xuICBwcml2YXRlIHdvcmxkOiBXb3JsZFJlZnMgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBmbGlnaHQ6IEZsaWdodENvbnRyb2xsZXIgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIHNhdmU6IFNhdmVEYXRhID0ge1xuICAgIC4uLkRFRkFVTFRfU0FWRSxcbiAgICB1bmxvY2tlZFJvdXRlczogWy4uLkRFRkFVTFRfU0FWRS51bmxvY2tlZFJvdXRlc10sXG4gICAgY29tcGxldGVkR29hbHM6IFtdLFxuICB9O1xuICBwcml2YXRlIGxhbmc6IExvY2FsZSA9IGxvYWRTdG9yZWRMb2NhbGUoKTtcbiAgcHJpdmF0ZSBzY3JlZW46IFNjcmVlblN0YXRlID0gJ3RpdGxlJztcbiAgcHJpdmF0ZSBtb2RlOiBSdW5Nb2RlID0gJ2ZyZWUnO1xuICBwcml2YXRlIHJvdXRlR3JvdXA6IFJvdXRlR3JvdXBJZCA9ICdjbGFzc2ljJztcbiAgcHJpdmF0ZSBpc1ByYWN0aWNlUnVuID0gZmFsc2U7XG4gIHByaXZhdGUgcGF1c2VkID0gZmFsc2U7XG4gIHByaXZhdGUgZWxhcHNlZCA9IDA7XG5cbiAgcHJpdmF0ZSBjb250cmFjdFBvb2w6IENvbnRyYWN0RGVmW10gPSBbXTtcbiAgcHJpdmF0ZSBzZWxlY3RlZENvbnRyYWN0SWRzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIHByaXZhdGUgc2VsZWN0ZWRMb2Fkb3V0OiBMb2Fkb3V0SWQgPSAnY3VzaGlvbic7XG5cbiAgcHJpdmF0ZSBhY3RpdmVDb250cmFjdHM6IEFjdGl2ZUNvbnRyYWN0U3RhdGVbXSA9IFtdO1xuICBwcml2YXRlIGN1cnJlbnRDb250cmFjdEluZGV4ID0gMDtcbiAgcHJpdmF0ZSBzY29yZSA9IDA7XG4gIHByaXZhdGUgdG90YWxCb251cyA9IDA7XG4gIHByaXZhdGUgZWFybmVkU3RhcnMgPSAwO1xuICBwcml2YXRlIHJ1bkVsYXBzZWRTZWMgPSAwO1xuICBwcml2YXRlIHJ1blBpY2t1cHNDb2xsZWN0ZWQgPSAwO1xuICBwcml2YXRlIGFjdGl2ZUJ1ZmZzOiBBY3RpdmVCdWZmcyA9IHsgd2luZEJvb3N0U2VjOiAwLCBmcm9zdENoYXJtU2VjOiAwIH07XG5cbiAgcHJpdmF0ZSB3aW5kVG9hc3RDb29sZG93biA9IDA7XG4gIHByaXZhdGUgcmFpblRvYXN0Q29vbGRvd24gPSAwO1xuICBwcml2YXRlIGZyb3N0VG9hc3RDb29sZG93biA9IDA7XG4gIHByaXZhdGUgc3Rvcm1Ub2FzdENvb2xkb3duID0gMDtcbiAgcHJpdmF0ZSBjaGlsbFdhcm5Db29sZG93biA9IDA7XG4gIHByaXZhdGUgY3Jvc3N3aW5kVG9hc3RDb29sZG93biA9IDA7XG4gIHByaXZhdGUgd2FybVRvYXN0Q29vbGRvd24gPSAwO1xuICBwcml2YXRlIGNvbGRQbGFudFRvYXN0Q29vbGRvd24gPSAwO1xuICBwcml2YXRlIGRvY2tIdW1QbGF5ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBuaWdodE1peCA9IDA7XG4gIHByaXZhdGUgbGFzdFdlYXRoZXJUYWdzOiBzdHJpbmdbXSA9IFtdO1xuICBwcml2YXRlIGxhc3RTbGluZ0FjdGl2ZSA9IGZhbHNlO1xuICBwcml2YXRlIGxhc3RTbGluZ1N3aW5nID0gMDtcblxuICBwcml2YXRlIHJlYWRvbmx5IGRheUZvZ0NvbG9yID0gbmV3IFRIUkVFLkNvbG9yKDB4NzRjNmMwKTtcbiAgcHJpdmF0ZSByZWFkb25seSBuaWdodEZvZ0NvbG9yID0gbmV3IFRIUkVFLkNvbG9yKDB4MjczOTY4KTtcbiAgcHJpdmF0ZSByZWFkb25seSBkYXlTdW5Db2xvciA9IG5ldyBUSFJFRS5Db2xvcigweGZmZDI4YSk7XG4gIHByaXZhdGUgcmVhZG9ubHkgbmlnaHRTdW5Db2xvciA9IG5ldyBUSFJFRS5Db2xvcigweGI2Y2NmZik7XG5cbiAgLy8gSW5wdXQgc3RhdGVcbiAgcHJpdmF0ZSBrZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIHByaXZhdGUgcmVjb3ZlclF1ZXVlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIGNvbnN0IGlzTW9iaWxlTGlrZSA9IE1hdGgubWluKHdpbmRvdy5pbm5lcldpZHRoLCB3aW5kb3cuaW5uZXJIZWlnaHQpIDw9IDUyMDtcbiAgICB0aGlzLnJlbmRlcmVyID0gbmV3IFRIUkVFLldlYkdMUmVuZGVyZXIoe1xuICAgICAgY2FudmFzOiB0aGlzLmNhbnZhcyxcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIHBvd2VyUHJlZmVyZW5jZTogJ2hpZ2gtcGVyZm9ybWFuY2UnLFxuICAgIH0pO1xuICAgIHRoaXMucmVuZGVyZXIuc2V0UGl4ZWxSYXRpbyhNYXRoLm1pbih3aW5kb3cuZGV2aWNlUGl4ZWxSYXRpbyB8fCAxLCBpc01vYmlsZUxpa2UgPyAxLjYgOiAyKSk7XG4gICAgdGhpcy5yZW5kZXJlci5zZXRTaXplKHdpbmRvdy5pbm5lcldpZHRoLCB3aW5kb3cuaW5uZXJIZWlnaHQpO1xuICAgIHRoaXMucmVuZGVyZXIub3V0cHV0Q29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICAgIHRoaXMucmVuZGVyZXIudG9uZU1hcHBpbmcgPSBUSFJFRS5BQ0VTRmlsbWljVG9uZU1hcHBpbmc7XG4gICAgdGhpcy5yZW5kZXJlci50b25lTWFwcGluZ0V4cG9zdXJlID0gMS4xMjtcbiAgICB0aGlzLnJlbmRlcmVyLnNoYWRvd01hcC5lbmFibGVkID0gdHJ1ZTtcbiAgICB0aGlzLnJlbmRlcmVyLnNoYWRvd01hcC50eXBlID0gVEhSRUUuUENGU2hhZG93TWFwO1xuXG4gICAgdGhpcy5jYW1lcmEgPSBuZXcgVEhSRUUuUGVyc3BlY3RpdmVDYW1lcmEoNTYsIHdpbmRvdy5pbm5lcldpZHRoIC8gd2luZG93LmlubmVySGVpZ2h0LCAwLjUsIDk1MCk7XG4gICAgdGhpcy5zY2VuZS5mb2cgPSBuZXcgVEhSRUUuRm9nRXhwMigweDc0YzZjMCwgMC4wMDE4KTtcblxuICAgIHRoaXMuaGVtaUxpZ2h0ID0gbmV3IFRIUkVFLkhlbWlzcGhlcmVMaWdodCgweGZmZTRiYywgMHgyZjhlOTgsIDEuOSk7XG4gICAgdGhpcy5zY2VuZS5hZGQodGhpcy5oZW1pTGlnaHQpO1xuXG4gICAgdGhpcy5zdW5MaWdodCA9IG5ldyBUSFJFRS5EaXJlY3Rpb25hbExpZ2h0KDB4ZmZkMjhhLCAyLjgpO1xuICAgIHRoaXMuc3VuTGlnaHQucG9zaXRpb24uc2V0KDU1LCA0OCwgMzUpO1xuICAgIHRoaXMuc3VuTGlnaHQuY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgdGhpcy5zdW5MaWdodC5zaGFkb3cubWFwU2l6ZS5zZXQoMTAyNCwgMTAyNCk7XG4gICAgdGhpcy5zdW5MaWdodC5zaGFkb3cuY2FtZXJhLm5lYXIgPSA1O1xuICAgIHRoaXMuc3VuTGlnaHQuc2hhZG93LmNhbWVyYS5mYXIgPSAxODU7XG4gICAgY29uc3QgZCA9IDQ0O1xuICAgIHRoaXMuc3VuTGlnaHQuc2hhZG93LmNhbWVyYS5sZWZ0ID0gLWQ7XG4gICAgdGhpcy5zdW5MaWdodC5zaGFkb3cuY2FtZXJhLnJpZ2h0ID0gZDtcbiAgICB0aGlzLnN1bkxpZ2h0LnNoYWRvdy5jYW1lcmEudG9wID0gZDtcbiAgICB0aGlzLnN1bkxpZ2h0LnNoYWRvdy5jYW1lcmEuYm90dG9tID0gLWQ7XG4gICAgdGhpcy5zdW5MaWdodC5zaGFkb3cuYmlhcyA9IC0wLjAwMDg7XG4gICAgdGhpcy5zY2VuZS5hZGQodGhpcy5zdW5MaWdodCk7XG4gICAgdGhpcy5zY2VuZS5hZGQodGhpcy5zdW5MaWdodC50YXJnZXQpO1xuXG4gICAgY29uc3QgcmltRmlsbCA9IG5ldyBUSFJFRS5EaXJlY3Rpb25hbExpZ2h0KDB4ODhkOGU4LCAwLjY1KTtcbiAgICByaW1GaWxsLnBvc2l0aW9uLnNldCgtNjAsIDI2LCAtNTApO1xuICAgIHRoaXMuc2NlbmUuYWRkKHJpbUZpbGwpO1xuXG4gICAgdGhpcy5odWQgPSBuZXcgSHVkU3lzdGVtKFxuICAgICAge1xuICAgICAgICBvblNlbGVjdE1vZGU6IChtKSA9PiB7XG4gICAgICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICAgICAgdGhpcy5tb2RlID0gbTtcbiAgICAgICAgICBpZiAobSA9PT0gJ3ByYWN0aWNlJyAmJiB0aGlzLnJvdXRlR3JvdXAgPT09ICdjbGFzc2ljJykge1xuICAgICAgICAgICAgdGhpcy5yb3V0ZUdyb3VwID0gJ291dGVyc3F1YWxsJztcbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5odWQudXBkYXRlVGl0bGVTYXZlKHRoaXMuc2F2ZSwgdGhpcy5tb2RlKTtcbiAgICAgICAgfSxcbiAgICAgICAgb25TdGFydEZyb21UaXRsZTogKCkgPT4ge1xuICAgICAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgICAgIHRoaXMub3BlbkNvbnRyYWN0Qm9hcmQoKTtcbiAgICAgICAgfSxcbiAgICAgICAgb25CYWNrVG9UaXRsZTogKCkgPT4ge1xuICAgICAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgICAgICAgdGhpcy5zZXRTY3JlZW4oJ3RpdGxlJyk7XG4gICAgICAgIH0sXG4gICAgICAgIG9uU2VsZWN0Um91dGU6IChyb3V0ZSkgPT4ge1xuICAgICAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgICAgIHRoaXMucm91dGVHcm91cCA9IHJvdXRlO1xuICAgICAgICAgIHRoaXMucmVmcmVzaENvbnRyYWN0UG9vbEZvclJvdXRlKCk7XG4gICAgICAgIH0sXG4gICAgICAgIG9uVG9nZ2xlQ29udHJhY3Q6IChpZCkgPT4ge1xuICAgICAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgICAgIGlmICh0aGlzLnNlbGVjdGVkQ29udHJhY3RJZHMuaGFzKGlkKSkge1xuICAgICAgICAgICAgaWYgKHRoaXMuc2VsZWN0ZWRDb250cmFjdElkcy5zaXplID4gMSkge1xuICAgICAgICAgICAgICB0aGlzLnNlbGVjdGVkQ29udHJhY3RJZHMuZGVsZXRlKGlkKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGVsc2UgaWYgKHRoaXMuc2VsZWN0ZWRDb250cmFjdElkcy5zaXplIDwgMykge1xuICAgICAgICAgICAgdGhpcy5zZWxlY3RlZENvbnRyYWN0SWRzLmFkZChpZCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHRoaXMucmVuZGVyQ3VycmVudENvbnRyYWN0Qm9hcmQoKTtcbiAgICAgICAgfSxcbiAgICAgICAgb25TZWxlY3RMb2Fkb3V0OiAobG8pID0+IHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgICAgICB0aGlzLnNlbGVjdGVkTG9hZG91dCA9IGxvO1xuICAgICAgICAgIHRoaXMucmVuZGVyQ3VycmVudENvbnRyYWN0Qm9hcmQoKTtcbiAgICAgICAgfSxcbiAgICAgICAgb25MYXVuY2hGbGlnaHQ6ICgpID0+IHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncGlja3VwJywgMC41NSk7XG4gICAgICAgICAgdGhpcy5zdGFydEZsaWdodFJ1bigpO1xuICAgICAgICB9LFxuICAgICAgICBvblJlcGxheTogKCkgPT4ge1xuICAgICAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgICAgIHRoaXMub3BlbkNvbnRyYWN0Qm9hcmQoKTtcbiAgICAgICAgfSxcbiAgICAgICAgb25Ub2dnbGVNdXRlOiAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgICAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgICAgIHRoaXMuc2F2ZS5tdXRlZCA9IG11dGVkO1xuICAgICAgICAgIHRoaXMuaHVkLnVwZGF0ZU11dGVJY29uKG11dGVkKTtcbiAgICAgICAgICB2b2lkIHBlcnNpc3RTYXZlRGF0YSh0aGlzLnNhdmUpO1xuICAgICAgICB9LFxuICAgICAgICBvblRvZ2dsZUxhbmc6ICgpID0+IHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgICAgICB0aGlzLnNldExhbmcodGhpcy5sYW5nID09PSAnemgtVFcnID8gJ2VuJyA6ICd6aC1UVycpO1xuICAgICAgICB9LFxuICAgICAgICBvblJlY292ZXI6ICgpID0+IHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgICAgIHRoaXMucmVjb3ZlclF1ZXVlZCA9IHRydWU7XG4gICAgICAgIH0sXG4gICAgICAgIG9uUGF1c2VUb2dnbGU6IChvcGVuKSA9PiB7XG4gICAgICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgICAgIHRoaXMucGF1c2VkID0gb3BlbiB8fCB0aGlzLmh1ZC5pc0hlbHBPcGVuKCk7XG4gICAgICAgICAgICB0aGlzLnN5bmNIYW5kbGVTdGF0ZSgpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgb25IZWxwVG9nZ2xlOiAob3BlbikgPT4ge1xuICAgICAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgICAgICB0aGlzLnBhdXNlZCA9IG9wZW4gfHwgdGhpcy5odWQuaXNQYXVzZU9wZW4oKTtcbiAgICAgICAgICAgIHRoaXMuc3luY0hhbmRsZVN0YXRlKCk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHRoaXMubGFuZ1xuICAgICk7XG5cbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB0aGlzLnJlZ2lzdGVyR2FtZUhhbmRsZSgpO1xuICAgIHZvaWQgdGhpcy5ib290KCk7XG4gIH1cblxuICBwcml2YXRlIHNldExhbmcobmV4dDogTG9jYWxlKTogdm9pZCB7XG4gICAgdGhpcy5sYW5nID0gbmV4dDtcbiAgICBzYXZlU3RvcmVkTG9jYWxlKG5leHQpO1xuICAgIHRoaXMuc2F2ZS5sYW5nID0gbmV4dDtcbiAgICB2b2lkIHBlcnNpc3RTYXZlRGF0YSh0aGlzLnNhdmUpO1xuXG4gICAgdGhpcy5odWQuc2V0TG9jYWxlKG5leHQpO1xuICAgIHRoaXMuaHVkLnVwZGF0ZVRpdGxlU2F2ZSh0aGlzLnNhdmUsIHRoaXMubW9kZSk7XG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAnY29udHJhY3RzJykge1xuICAgICAgdGhpcy5yZW5kZXJDdXJyZW50Q29udHJhY3RCb2FyZCgpO1xuICAgIH1cbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgc2V0VG91Y2hGbGlnaHRDb250cm9scyh0cnVlLCBuZXh0KTtcbiAgICAgIHRoaXMucHVzaEh1ZFNuYXBzaG90KDApO1xuICAgIH1cbiAgICB0aGlzLnN5bmNIYW5kbGVTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIHZvaWQgbG9hZFNhdmVEYXRhKCkudGhlbigobG9hZGVkKSA9PiB7XG4gICAgICB0aGlzLnNhdmUgPSBsb2FkZWQ7XG4gICAgICB0aGlzLmF1ZGlvLnNldE11dGVkKGxvYWRlZC5tdXRlZCk7XG4gICAgICB0aGlzLmh1ZC51cGRhdGVNdXRlSWNvbihsb2FkZWQubXV0ZWQpO1xuICAgICAgaWYgKGxvYWRlZC5sYW5nICYmIGxvYWRlZC5sYW5nICE9PSB0aGlzLmxhbmcpIHtcbiAgICAgICAgdGhpcy5sYW5nID0gbG9hZGVkLmxhbmc7XG4gICAgICAgIHNhdmVTdG9yZWRMb2NhbGUobG9hZGVkLmxhbmcpO1xuICAgICAgICB0aGlzLmh1ZC5zZXRMb2NhbGUobG9hZGVkLmxhbmcpO1xuICAgICAgfVxuICAgICAgdGhpcy5odWQudXBkYXRlVGl0bGVTYXZlKHRoaXMuc2F2ZSwgdGhpcy5tb2RlKTtcbiAgICB9KTtcbiAgICByZWdpc3RlckF1dG9TYXZlKCgpID0+IHRoaXMuc2F2ZSk7XG5cbiAgICBjb25zdCBtb2RlbHMgPSBhd2FpdCBsb2FkQWxsTW9kZWxzKCk7XG4gICAgdGhpcy53b3JsZCA9IGJ1aWxkV29ybGQodGhpcy5zY2VuZSwgbW9kZWxzKTtcbiAgICB0aGlzLmZsaWdodCA9IG5ldyBGbGlnaHRDb250cm9sbGVyKG1vZGVscy5haXJzaGlwLCBtb2RlbHMuc2xpbmdDcmF0ZSk7XG4gICAgdGhpcy5zY2VuZS5hZGQodGhpcy5mbGlnaHQucm9vdCk7XG5cbiAgICB0aGlzLnNldFNjcmVlbigndGl0bGUnKTtcbiAgICB0aGlzLnRpbWVyLnJlc2V0KCk7XG4gICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRoaXMubG9vcCk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3Jlc2l6ZScsICgpID0+IHtcbiAgICAgIHRoaXMuY2FtZXJhLmFzcGVjdCA9IHdpbmRvdy5pbm5lcldpZHRoIC8gd2luZG93LmlubmVySGVpZ2h0O1xuICAgICAgdGhpcy5jYW1lcmEudXBkYXRlUHJvamVjdGlvbk1hdHJpeCgpO1xuICAgICAgdGhpcy5yZW5kZXJlci5zZXRTaXplKHdpbmRvdy5pbm5lcldpZHRoLCB3aW5kb3cuaW5uZXJIZWlnaHQpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5jYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgfSk7XG5cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgaWYgKFsnQXJyb3dVcCcsICdBcnJvd0Rvd24nLCAnQXJyb3dMZWZ0JywgJ0Fycm93UmlnaHQnLCAnU3BhY2UnXS5pbmNsdWRlcyhlLmNvZGUpKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIH1cbiAgICAgIGlmIChlLmNvZGUgPT09ICdFc2NhcGUnIHx8IChlLmNvZGUgPT09ICdLZXlQJyAmJiB0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSkge1xuICAgICAgICBpZiAodGhpcy5odWQuaXNIZWxwT3BlbigpKSB7XG4gICAgICAgICAgdGhpcy5odWQuc2V0SGVscE9wZW4oZmFsc2UpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICAgIHRoaXMuaHVkLnNldFBhdXNlT3BlbighdGhpcy5odWQuaXNQYXVzZU9wZW4oKSk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICB0aGlzLmtleXMuYWRkKGUuY29kZSk7XG4gICAgICBpZiAoZS5jb2RlID09PSAnS2V5UicgJiYgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5wYXVzZWQpIHtcbiAgICAgICAgdGhpcy5yZWNvdmVyUXVldWVkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICAgIGlmICgoZS5jb2RlID09PSAnRW50ZXInIHx8IGUuY29kZSA9PT0gJ1NwYWNlJykgJiYgdGhpcy5zY3JlZW4gPT09ICdjb250cmFjdHMnKSB7XG4gICAgICAgIHRoaXMuc3RhcnRGbGlnaHRSdW4oKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXl1cCcsIChlKSA9PiB7XG4gICAgICB0aGlzLmtleXMuZGVsZXRlKGUuY29kZSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNldFNjcmVlbihuZXh0OiBTY3JlZW5TdGF0ZSk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gbmV4dDtcbiAgICB0aGlzLmh1ZC5zZXRTY3JlZW4obmV4dCk7XG4gICAgc2V0VG91Y2hGbGlnaHRDb250cm9scyhuZXh0ID09PSAncGxheWluZycsIHRoaXMubGFuZyk7XG4gICAgaWYgKG5leHQgPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMuaHVkLnVwZGF0ZVRpdGxlU2F2ZSh0aGlzLnNhdmUsIHRoaXMubW9kZSk7XG4gICAgICBpZiAodGhpcy53b3JsZCkge1xuICAgICAgICB0aGlzLndvcmxkLnBpY2t1cE1hcmtlci52aXNpYmxlID0gZmFsc2U7XG4gICAgICAgIHRoaXMud29ybGQuZGVsaXZlcnlNYXJrZXIudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLnN5bmNIYW5kbGVTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBvcGVuQ29udHJhY3RCb2FyZCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5tb2RlID09PSAncHJhY3RpY2UnICYmIHRoaXMucm91dGVHcm91cCA9PT0gJ2NsYXNzaWMnKSB7XG4gICAgICB0aGlzLnJvdXRlR3JvdXAgPSAnb3V0ZXJzcXVhbGwnO1xuICAgIH1cbiAgICB0aGlzLnJlZnJlc2hDb250cmFjdFBvb2xGb3JSb3V0ZSgpO1xuICAgIHRoaXMuc2V0U2NyZWVuKCdjb250cmFjdHMnKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVmcmVzaENvbnRyYWN0UG9vbEZvclJvdXRlKCk6IHZvaWQge1xuICAgIHRoaXMuY29udHJhY3RQb29sID0gZ2VuZXJhdGVDb250cmFjdHNGb3JSb3V0ZSh0aGlzLm1vZGUsIHRoaXMucm91dGVHcm91cCwgdGhpcy5zYXZlLnVubG9ja2VkUm91dGVzKTtcbiAgICB0aGlzLnNlbGVjdGVkQ29udHJhY3RJZHMgPSBuZXcgU2V0KHRoaXMuY29udHJhY3RQb29sLnNsaWNlKDAsIDIpLm1hcCgoYykgPT4gYy5pZCkpO1xuICAgIHRoaXMucmVuZGVyQ3VycmVudENvbnRyYWN0Qm9hcmQoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQ3VycmVudENvbnRyYWN0Qm9hcmQoKTogdm9pZCB7XG4gICAgdGhpcy5odWQucmVuZGVyQ29udHJhY3RCb2FyZChcbiAgICAgIHRoaXMubW9kZSxcbiAgICAgIHRoaXMucm91dGVHcm91cCxcbiAgICAgIHRoaXMuc2F2ZS51bmxvY2tlZFJvdXRlcyxcbiAgICAgIHRoaXMuY29udHJhY3RQb29sLFxuICAgICAgdGhpcy5zZWxlY3RlZENvbnRyYWN0SWRzLFxuICAgICAgdGhpcy5zZWxlY3RlZExvYWRvdXQsXG4gICAgICB0aGlzLnNhdmUuY29tcGxldGVkR29hbHNcbiAgICApO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGFydEZsaWdodFJ1bigpOiB2b2lkIHtcbiAgICBjb25zdCBjaG9zZW4gPSB0aGlzLmNvbnRyYWN0UG9vbC5maWx0ZXIoKGMpID0+IHRoaXMuc2VsZWN0ZWRDb250cmFjdElkcy5oYXMoYy5pZCkpO1xuICAgIGNvbnN0IGxpc3QgPSBjaG9zZW4ubGVuZ3RoID49IDEgPyBjaG9zZW4gOiB0aGlzLmNvbnRyYWN0UG9vbC5zbGljZSgwLCAyKTtcbiAgICBjb25zdCBjYW5vcHlCb251cyA9IHRoaXMuc2VsZWN0ZWRMb2Fkb3V0ID09PSAnY2Fub3B5JyA/IDEuMjUgOiAxLjA7XG5cbiAgICBjb25zdCB1bmxvY2tlZFNldCA9IG5ldyBTZXQodGhpcy5zYXZlLnVubG9ja2VkUm91dGVzKTtcbiAgICB0aGlzLmlzUHJhY3RpY2VSdW4gPSB0aGlzLm1vZGUgPT09ICdwcmFjdGljZScgfHwgKHRoaXMucm91dGVHcm91cCAhPT0gJ2NsYXNzaWMnICYmICF1bmxvY2tlZFNldC5oYXModGhpcy5yb3V0ZUdyb3VwKSk7XG5cbiAgICB0aGlzLmFjdGl2ZUNvbnRyYWN0cyA9IGxpc3QubWFwKChkZWYpID0+ICh7XG4gICAgICBkZWYsXG4gICAgICBwaWNrZWRVcDogZmFsc2UsXG4gICAgICBkZWxpdmVyZWQ6IGZhbHNlLFxuICAgICAgY29uZGl0aW9uOiAxMDAsXG4gICAgICB3YXJtUmVtYWluaW5nOiBkZWYud2FybUR1cmF0aW9uU2VjID4gMCA/IGRlZi53YXJtRHVyYXRpb25TZWMgKiBjYW5vcHlCb251cyA6IDAsXG4gICAgICBjaGlsbGVkUmVtYWluaW5nOiBkZWYuY2hpbGxlZER1cmF0aW9uU2VjID4gMCA/IGRlZi5jaGlsbGVkRHVyYXRpb25TZWMgOiAwLFxuICAgICAgcmVsYXlTdGVwOiAwLFxuICAgICAgcmVsYXlUb3RhbEhhbmRvZmZzOiBkZWYucmVsYXlJc2xhbmRzID8gZGVmLnJlbGF5SXNsYW5kcy5sZW5ndGggOiAwLFxuICAgICAgbGFuZGluZ0JvbnVzOiAwLFxuICAgICAgc2hvcnRjdXRCb251czogMCxcbiAgICAgIGdvYWxCb251czogMCxcbiAgICAgIGdvYWxBY2hpZXZlZDogZmFsc2UsXG4gICAgICB1c2VkU2hvcnRjdXQ6IGZhbHNlLFxuICAgICAgcGlja3VwRWxhcHNlZFNlYzogMCxcbiAgICB9KSk7XG4gICAgdGhpcy5jdXJyZW50Q29udHJhY3RJbmRleCA9IDA7XG4gICAgdGhpcy5zY29yZSA9IDA7XG4gICAgdGhpcy50b3RhbEJvbnVzID0gMDtcbiAgICB0aGlzLmVhcm5lZFN0YXJzID0gMDtcbiAgICB0aGlzLnJ1bkVsYXBzZWRTZWMgPSAwO1xuICAgIHRoaXMucnVuUGlja3Vwc0NvbGxlY3RlZCA9IDA7XG4gICAgdGhpcy5hY3RpdmVCdWZmcyA9IHsgd2luZEJvb3N0U2VjOiAwLCBmcm9zdENoYXJtU2VjOiAwIH07XG4gICAgdGhpcy5kb2NrSHVtUGxheWVkID0gZmFsc2U7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLmxhc3RXZWF0aGVyVGFncyA9IFtdO1xuICAgIHRoaXMubGFzdFNsaW5nQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5sYXN0U2xpbmdTd2luZyA9IDA7XG5cbiAgICBpZiAodGhpcy53b3JsZCkge1xuICAgICAgcmVzZXRXb3JsZFBpY2t1cHModGhpcy53b3JsZCk7XG4gICAgICByZXNldFdvcmxkQmVhY29ucyh0aGlzLndvcmxkKTtcbiAgICB9XG4gICAgaWYgKHRoaXMuZmxpZ2h0KSB7XG4gICAgICBjb25zdCBzcCA9IGdldFNwYXduRm9yUm91dGUodGhpcy5yb3V0ZUdyb3VwKTtcbiAgICAgIHRoaXMuZmxpZ2h0LnJlc2V0VG9TcGF3bihzcC5wb3MsIHNwLnlhdyk7XG4gICAgfVxuICAgIHRoaXMudXBkYXRlQWN0aXZlTWFya2VycygpO1xuICAgIHRoaXMuc2V0U2NyZWVuKCdwbGF5aW5nJyk7XG4gICAgdGhpcy5odWQuc2hvd1RvYXN0KGdldFN0cmluZ3ModGhpcy5sYW5nKS50b2FzdHMuc3RhcnRQaWNrdXAsIDIuNCwgJ3BhcmNlbCcpO1xuICAgIHRoaXMucHVzaEh1ZFNuYXBzaG90KDApO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRDdXJyZW50Q29udHJhY3QoKTogQWN0aXZlQ29udHJhY3RTdGF0ZSB8IG51bGwge1xuICAgIHJldHVybiB0aGlzLmFjdGl2ZUNvbnRyYWN0c1t0aGlzLmN1cnJlbnRDb250cmFjdEluZGV4XSA/PyBudWxsO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRDdXJyZW50VGFyZ2V0KCk6IHsgcG9zOiBUSFJFRS5WZWN0b3IzOyBsYWJlbDogc3RyaW5nOyBraW5kOiAncGlja3VwJyB8ICdyZWxheScgfCAnZGVsaXZlcnknIHwgJ25vbmUnIH0ge1xuICAgIGNvbnN0IHMgPSBnZXRTdHJpbmdzKHRoaXMubGFuZyk7XG4gICAgY29uc3QgY3VyID0gdGhpcy5nZXRDdXJyZW50Q29udHJhY3QoKTtcbiAgICBpZiAoIWN1cikge1xuICAgICAgcmV0dXJuIHsgcG9zOiBuZXcgVEhSRUUuVmVjdG9yMygwLCAxMCwgMCksIGxhYmVsOiBzLmh1ZERvbmUsIGtpbmQ6ICdub25lJyB9O1xuICAgIH1cbiAgICBpZiAoIWN1ci5waWNrZWRVcCkge1xuICAgICAgY29uc3QgaXNsID0gSVNMQU5EU1tjdXIuZGVmLnBpY2t1cElzbGFuZF07XG4gICAgICByZXR1cm4ge1xuICAgICAgICBwb3M6IG5ldyBUSFJFRS5WZWN0b3IzKC4uLmlzbC5waWNrdXBQb3MpLFxuICAgICAgICBsYWJlbDogcy5odWRQaWNrdXBUYXJnZXQocy5pc2xhbmRzW2lzbC5pZF0pLFxuICAgICAgICBraW5kOiAncGlja3VwJyxcbiAgICAgIH07XG4gICAgfVxuICAgIGlmIChjdXIuZGVmLnJlbGF5SXNsYW5kcyAmJiBjdXIucmVsYXlTdGVwID49IDEgJiYgY3VyLnJlbGF5U3RlcCA8PSBjdXIuZGVmLnJlbGF5SXNsYW5kcy5sZW5ndGgpIHtcbiAgICAgIGNvbnN0IHJlbGF5SWQgPSBjdXIuZGVmLnJlbGF5SXNsYW5kc1tjdXIucmVsYXlTdGVwIC0gMV07XG4gICAgICBjb25zdCBpc2wgPSBJU0xBTkRTW3JlbGF5SWRdO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgcG9zOiBuZXcgVEhSRUUuVmVjdG9yMyguLi5pc2wuZG9ja1BvcyksXG4gICAgICAgIGxhYmVsOiBzLmh1ZFJlbGF5VGFyZ2V0KGN1ci5yZWxheVN0ZXAsIGN1ci5kZWYucmVsYXlJc2xhbmRzLmxlbmd0aCwgcy5pc2xhbmRzW2lzbC5pZF0pLFxuICAgICAgICBraW5kOiAncmVsYXknLFxuICAgICAgfTtcbiAgICB9XG4gICAgY29uc3QgaXNsID0gSVNMQU5EU1tjdXIuZGVmLmRlbGl2ZXJ5SXNsYW5kXTtcbiAgICBjb25zdCBkUG9zID0gY3VyLmRlZi5kZWxpdmVyeVBvc092ZXJyaWRlID8/IGlzbC5kb2NrUG9zO1xuICAgIHJldHVybiB7XG4gICAgICBwb3M6IG5ldyBUSFJFRS5WZWN0b3IzKC4uLmRQb3MpLFxuICAgICAgbGFiZWw6IHMuaHVkRGVsaXZlcnlUYXJnZXQocy5pc2xhbmRzW2lzbC5pZF0pLFxuICAgICAga2luZDogJ2RlbGl2ZXJ5JyxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVBY3RpdmVNYXJrZXJzKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy53b3JsZCkgcmV0dXJuO1xuICAgIGNvbnN0IGN1ciA9IHRoaXMuZ2V0Q3VycmVudENvbnRyYWN0KCk7XG4gICAgaWYgKCFjdXIgfHwgdGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy53b3JsZC5waWNrdXBNYXJrZXIudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgdGhpcy53b3JsZC5kZWxpdmVyeU1hcmtlci52aXNpYmxlID0gZmFsc2U7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHRhcmdldCA9IHRoaXMuZ2V0Q3VycmVudFRhcmdldCgpO1xuICAgIGlmICh0YXJnZXQua2luZCA9PT0gJ3BpY2t1cCcpIHtcbiAgICAgIHRoaXMud29ybGQucGlja3VwTWFya2VyLnBvc2l0aW9uLnNldCh0YXJnZXQucG9zLngsIHRhcmdldC5wb3MueSAtIDIuMCwgdGFyZ2V0LnBvcy56KTtcbiAgICAgIHRoaXMud29ybGQucGlja3VwTWFya2VyLnZpc2libGUgPSB0cnVlO1xuICAgICAgdGhpcy53b3JsZC5kZWxpdmVyeU1hcmtlci52aXNpYmxlID0gZmFsc2U7XG4gICAgfSBlbHNlIGlmICh0YXJnZXQua2luZCA9PT0gJ3JlbGF5JyB8fCB0YXJnZXQua2luZCA9PT0gJ2RlbGl2ZXJ5Jykge1xuICAgICAgdGhpcy53b3JsZC5kZWxpdmVyeU1hcmtlci5wb3NpdGlvbi5zZXQodGFyZ2V0LnBvcy54LCB0YXJnZXQucG9zLnkgLSAyLjAsIHRhcmdldC5wb3Mueik7XG4gICAgICB0aGlzLndvcmxkLnBpY2t1cE1hcmtlci52aXNpYmxlID0gZmFsc2U7XG4gICAgICB0aGlzLndvcmxkLmRlbGl2ZXJ5TWFya2VyLnZpc2libGUgPSB0cnVlO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLndvcmxkLnBpY2t1cE1hcmtlci52aXNpYmxlID0gZmFsc2U7XG4gICAgICB0aGlzLndvcmxkLmRlbGl2ZXJ5TWFya2VyLnZpc2libGUgPSBmYWxzZTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHBvbGxJbnB1dCgpOiBGbGlnaHRJbnB1dCB7XG4gICAgbGV0IGZvcndhcmQgPSAwO1xuICAgIGxldCB0dXJuID0gMDtcbiAgICBsZXQgYXNjZW5kID0gMDtcbiAgICBsZXQgYm9vc3QgPSBmYWxzZTtcblxuICAgIGlmICh0aGlzLmtleXMuaGFzKCdLZXlXJykgfHwgdGhpcy5rZXlzLmhhcygnQXJyb3dVcCcpKSBmb3J3YXJkICs9IDE7XG4gICAgaWYgKHRoaXMua2V5cy5oYXMoJ0tleVMnKSB8fCB0aGlzLmtleXMuaGFzKCdBcnJvd0Rvd24nKSkgZm9yd2FyZCAtPSAxO1xuICAgIGlmICh0aGlzLmtleXMuaGFzKCdLZXlBJykgfHwgdGhpcy5rZXlzLmhhcygnQXJyb3dMZWZ0JykpIHR1cm4gLT0gMTtcbiAgICBpZiAodGhpcy5rZXlzLmhhcygnS2V5RCcpIHx8IHRoaXMua2V5cy5oYXMoJ0Fycm93UmlnaHQnKSkgdHVybiArPSAxO1xuICAgIGlmICh0aGlzLmtleXMuaGFzKCdTcGFjZScpIHx8IHRoaXMua2V5cy5oYXMoJ0tleUUnKSkgYXNjZW5kICs9IDE7XG4gICAgaWYgKHRoaXMua2V5cy5oYXMoJ0tleUMnKSB8fCB0aGlzLmtleXMuaGFzKCdLZXlRJykgfHwgdGhpcy5rZXlzLmhhcygnQ29udHJvbExlZnQnKSB8fCB0aGlzLmtleXMuaGFzKCdDb250cm9sUmlnaHQnKSkgYXNjZW5kIC09IDE7XG4gICAgaWYgKHRoaXMua2V5cy5oYXMoJ1NoaWZ0TGVmdCcpIHx8IHRoaXMua2V5cy5oYXMoJ1NoaWZ0UmlnaHQnKSkgYm9vc3QgPSB0cnVlO1xuXG4gICAgY29uc3QgcGFkcyA9IG5hdmlnYXRvci5nZXRHYW1lcGFkcyA/IG5hdmlnYXRvci5nZXRHYW1lcGFkcygpIDogW107XG4gICAgZm9yIChjb25zdCBwYWQgb2YgcGFkcykge1xuICAgICAgaWYgKCFwYWQpIGNvbnRpbnVlO1xuICAgICAgaWYgKE1hdGguYWJzKHBhZC5heGVzWzBdID8/IDApID4gMC4xOCkgdHVybiA9IHBhZC5heGVzWzBdO1xuICAgICAgaWYgKE1hdGguYWJzKHBhZC5heGVzWzFdID8/IDApID4gMC4xOCkgZm9yd2FyZCA9IC1wYWQuYXhlc1sxXTtcbiAgICAgIGlmIChwYWQuYnV0dG9uc1swXT8ucHJlc3NlZCkgYXNjZW5kID0gMTtcbiAgICAgIGlmIChwYWQuYnV0dG9uc1sxXT8ucHJlc3NlZCkgYXNjZW5kID0gLTE7XG4gICAgICBpZiAocGFkLmJ1dHRvbnNbNV0/LnByZXNzZWQgfHwgcGFkLmJ1dHRvbnNbN10/LnByZXNzZWQgfHwgcGFkLmJ1dHRvbnNbMl0/LnByZXNzZWQpIGJvb3N0ID0gdHJ1ZTtcbiAgICAgIGlmIChwYWQuYnV0dG9uc1szXT8ucHJlc3NlZCkgdGhpcy5yZWNvdmVyUXVldWVkID0gdHJ1ZTtcbiAgICAgIGJyZWFrO1xuICAgIH1cblxuICAgIGNvbnN0IHJlY292ZXJQcmVzc2VkID0gdGhpcy5yZWNvdmVyUXVldWVkO1xuICAgIHRoaXMucmVjb3ZlclF1ZXVlZCA9IGZhbHNlO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIGZvcndhcmQ6IE1hdGgubWF4KC0xLCBNYXRoLm1pbigxLCBmb3J3YXJkKSksXG4gICAgICB0dXJuOiBNYXRoLm1heCgtMSwgTWF0aC5taW4oMSwgdHVybikpLFxuICAgICAgYXNjZW5kOiBNYXRoLm1heCgtMSwgTWF0aC5taW4oMSwgYXNjZW5kKSksXG4gICAgICBib29zdCxcbiAgICAgIHJlY292ZXJQcmVzc2VkLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUF0bW9zcGhlcmUoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy53b3JsZCB8fCAhdGhpcy5mbGlnaHQpIHJldHVybjtcbiAgICBjb25zdCBpbk5pZ2h0Wm9uZSA9XG4gICAgICB0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmXG4gICAgICAodGhpcy5yb3V0ZUdyb3VwID09PSAnbmlnaHRsYW50ZXJuJyB8fFxuICAgICAgICAodGhpcy5mbGlnaHQucG9zLnogPCAtMTM1ICYmIHRoaXMuZmxpZ2h0LnBvcy54ID4gLTE3MCAmJiB0aGlzLmZsaWdodC5wb3MueCA8IC01NSkpO1xuICAgIGNvbnN0IHRhcmdldE5pZ2h0ID0gaW5OaWdodFpvbmUgPyAxLjAgOiAwLjA7XG4gICAgdGhpcy5uaWdodE1peCArPSAodGFyZ2V0TmlnaHQgLSB0aGlzLm5pZ2h0TWl4KSAqIE1hdGgubWluKDEsIGR0ICogMi4yKTtcbiAgICB0aGlzLndvcmxkLnNreU1hdC51bmlmb3Jtcy5uaWdodE1peC52YWx1ZSA9IHRoaXMubmlnaHRNaXg7XG5cbiAgICAvLyBQcmVzZXJ2ZSA+PSAxLjI1IGhlbWlzcGhlcmUgZmlsbCBldmVuIGF0IG5pZ2h0IHNvIHRlcnJhaW4gYW5kIHNpbGhvdWV0dGVzIHN0YXkgY3Jpc3BcbiAgICB0aGlzLmhlbWlMaWdodC5pbnRlbnNpdHkgPSAxLjkgLSB0aGlzLm5pZ2h0TWl4ICogMC41NTtcbiAgICB0aGlzLnN1bkxpZ2h0LmludGVuc2l0eSA9IDIuOCAtIHRoaXMubmlnaHRNaXggKiAwLjk7XG4gICAgdGhpcy5zdW5MaWdodC5jb2xvci5jb3B5KHRoaXMuZGF5U3VuQ29sb3IpLmxlcnAodGhpcy5uaWdodFN1bkNvbG9yLCB0aGlzLm5pZ2h0TWl4KTtcbiAgICBpZiAodGhpcy5zY2VuZS5mb2cgaW5zdGFuY2VvZiBUSFJFRS5Gb2dFeHAyKSB7XG4gICAgICB0aGlzLnNjZW5lLmZvZy5jb2xvci5jb3B5KHRoaXMuZGF5Rm9nQ29sb3IpLmxlcnAodGhpcy5uaWdodEZvZ0NvbG9yLCB0aGlzLm5pZ2h0TWl4KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN0ZXBTaW11bGF0aW9uKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmVsYXBzZWQgKz0gZHQ7XG4gICAgaWYgKHRoaXMud29ybGQpIHtcbiAgICAgIHVwZGF0ZVdvcmxkVmlzdWFscyh0aGlzLndvcmxkLCB0aGlzLmVsYXBzZWQsIGR0KTtcbiAgICB9XG4gICAgdGhpcy51cGRhdGVBdG1vc3BoZXJlKGR0KTtcbiAgICBpZiAoIXRoaXMuZmxpZ2h0IHx8ICF0aGlzLndvcmxkKSByZXR1cm47XG5cbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5mbGlnaHQudXBkYXRlSWRsZVNob3djYXNlKGR0LCB0aGlzLmVsYXBzZWQpO1xuICAgICAgdGhpcy5mbGlnaHQudXBkYXRlQ2FtZXJhKHRoaXMuY2FtZXJhLCBkdCwgdHJ1ZSwgdGhpcy5lbGFwc2VkKTtcbiAgICAgIHRoaXMuYXVkaW8udXBkYXRlQW1iaWVuY2UoZmFsc2UsIDAsIGZhbHNlLCBmYWxzZSwgZmFsc2UpO1xuICAgICAgdGhpcy51cGRhdGVTaGFkb3dDZW50ZXIoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBzID0gZ2V0U3RyaW5ncyh0aGlzLmxhbmcpO1xuICAgIHRoaXMucnVuRWxhcHNlZFNlYyArPSBkdDtcbiAgICB0aGlzLndpbmRUb2FzdENvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy53aW5kVG9hc3RDb29sZG93biAtIGR0KTtcbiAgICB0aGlzLnJhaW5Ub2FzdENvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5yYWluVG9hc3RDb29sZG93biAtIGR0KTtcbiAgICB0aGlzLmZyb3N0VG9hc3RDb29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMuZnJvc3RUb2FzdENvb2xkb3duIC0gZHQpO1xuICAgIHRoaXMuc3Rvcm1Ub2FzdENvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5zdG9ybVRvYXN0Q29vbGRvd24gLSBkdCk7XG4gICAgdGhpcy5jaGlsbFdhcm5Db29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMuY2hpbGxXYXJuQ29vbGRvd24gLSBkdCk7XG4gICAgdGhpcy5jcm9zc3dpbmRUb2FzdENvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5jcm9zc3dpbmRUb2FzdENvb2xkb3duIC0gZHQpO1xuICAgIHRoaXMud2FybVRvYXN0Q29vbGRvd24gPSBNYXRoLm1heCgwLCB0aGlzLndhcm1Ub2FzdENvb2xkb3duIC0gZHQpO1xuICAgIHRoaXMuY29sZFBsYW50VG9hc3RDb29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMuY29sZFBsYW50VG9hc3RDb29sZG93biAtIGR0KTtcblxuICAgIHRoaXMuYWN0aXZlQnVmZnMud2luZEJvb3N0U2VjID0gTWF0aC5tYXgoMCwgdGhpcy5hY3RpdmVCdWZmcy53aW5kQm9vc3RTZWMgLSBkdCk7XG4gICAgdGhpcy5hY3RpdmVCdWZmcy5mcm9zdENoYXJtU2VjID0gTWF0aC5tYXgoMCwgdGhpcy5hY3RpdmVCdWZmcy5mcm9zdENoYXJtU2VjIC0gZHQpO1xuXG4gICAgY29uc3QgY3VyID0gdGhpcy5nZXRDdXJyZW50Q29udHJhY3QoKTtcbiAgICBjb25zdCB0YXJnZXQgPSB0aGlzLmdldEN1cnJlbnRUYXJnZXQoKTtcbiAgICBjb25zdCBpbnB1dCA9IHRoaXMucG9sbElucHV0KCk7XG4gICAgY29uc3QgY2FycnlpbmdSdWxlID0gY3VyPy5waWNrZWRVcCA/IGN1ci5kZWYucnVsZSA6IG51bGw7XG4gICAgY29uc3Qgc2xpbmdBY3RpdmUgPSBCb29sZWFuKGN1cj8ucGlja2VkVXAgJiYgKGN1ci5kZWYuc2xpbmdMb2FkIHx8IHRoaXMucm91dGVHcm91cCA9PT0gJ2NsaWZmY2l0eScpKTtcblxuICAgIGNvbnN0IHJlcyA9IHRoaXMuZmxpZ2h0LnN0ZXAoXG4gICAgICBkdCxcbiAgICAgIGlucHV0LFxuICAgICAgdGhpcy5zZWxlY3RlZExvYWRvdXQsXG4gICAgICB7XG4gICAgICAgIGNvbGxpZGVyczogdGhpcy53b3JsZC5jb2xsaWRlcnMsXG4gICAgICAgIGlzbGFuZEZsb29yczogdGhpcy53b3JsZC5pc2xhbmRGbG9vcnMsXG4gICAgICAgIHdpbmRab25lczogdGhpcy53b3JsZC53aW5kWm9uZXMsXG4gICAgICAgIGNyb3Nzd2luZFpvbmVzOiB0aGlzLndvcmxkLmNyb3Nzd2luZFpvbmVzLFxuICAgICAgICBuaWdodEJlYWNvbnM6IHRoaXMud29ybGQubmlnaHRCZWFjb25zLFxuICAgICAgICB0aGVybWFsWm9uZXM6IHRoaXMud29ybGQudGhlcm1hbFpvbmVzLFxuICAgICAgICByYWluQ2xvdWRzOiB0aGlzLndvcmxkLnJhaW5DbG91ZHMsXG4gICAgICAgIGZyb3N0R3VzdHM6IHRoaXMud29ybGQuZnJvc3RHdXN0cyxcbiAgICAgICAgc3Rvcm1DbG91ZHM6IHRoaXMud29ybGQuc3Rvcm1DbG91ZHMsXG4gICAgICAgIHVwZHJhZnRSaW5nczogdGhpcy53b3JsZC51cGRyYWZ0UmluZ3MsXG4gICAgICAgIGhhemFyZHM6IHRoaXMud29ybGQuaGF6YXJkcyxcbiAgICAgIH0sXG4gICAgICB0YXJnZXQua2luZCAhPT0gJ25vbmUnID8gdGFyZ2V0LnBvcyA6IG51bGwsXG4gICAgICBjYXJyeWluZ1J1bGUsXG4gICAgICB0aGlzLmFjdGl2ZUJ1ZmZzLndpbmRCb29zdFNlYyA+IDAsXG4gICAgICB0aGlzLmFjdGl2ZUJ1ZmZzLmZyb3N0Q2hhcm1TZWMgPiAwLFxuICAgICAgc2xpbmdBY3RpdmVcbiAgICApO1xuXG4gICAgdGhpcy5sYXN0U2xpbmdBY3RpdmUgPSBzbGluZ0FjdGl2ZTtcbiAgICB0aGlzLmxhc3RTbGluZ1N3aW5nID0gcmVzLnNsaW5nU3dpbmdNYWc7XG4gICAgdGhpcy5sYXN0V2VhdGhlclRhZ3MgPSB0aGlzLmNvbGxlY3RXZWF0aGVyVGFncyhyZXMpO1xuXG4gICAgLy8gRmVlZGJhY2sgZm9yIGZsaWdodCAmIHJvdXRlIGV2ZW50c1xuICAgIGlmIChyZXMuYm9vc3RTdGFydGVkKSB0aGlzLmF1ZGlvLnBsYXlTZngoJ2Jvb3N0JywgMC42NSk7XG4gICAgaWYgKHJlcy5yZWNvdmVyZWQpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnZG9jaycsIDAuNTUpO1xuICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KHMudG9hc3RzLnJlY292ZXJlZCwgMS42LCAncmVjb3ZlcicpO1xuICAgIH1cbiAgICBpZiAocmVzLmhpdE5pZ2h0QmVhY29uSW5kZXggPj0gMCkge1xuICAgICAgY29uc3QgbGl0Q291bnQgPSB0aGlzLndvcmxkLm5pZ2h0QmVhY29ucy5maWx0ZXIoKGIpID0+IGIucGFzc2VkKS5sZW5ndGg7XG4gICAgICB0aGlzLnNjb3JlICs9IDYwO1xuICAgICAgaWYgKGN1cikgY3VyLnVzZWRTaG9ydGN1dCA9IHRydWU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3BpY2t1cCcsIDAuNzIpO1xuICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KHMudG9hc3RzLmJlYWNvbkxpdChsaXRDb3VudCwgdGhpcy53b3JsZC5uaWdodEJlYWNvbnMubGVuZ3RoKSwgMS44LCAnbGFudGVybicpO1xuICAgIH0gZWxzZSBpZiAocmVzLmhpdFVwZHJhZnRSaW5nKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2Jvb3N0JywgMC43Mik7XG4gICAgICB0aGlzLmh1ZC5zaG93VG9hc3Qocy50b2FzdHMudXBkcmFmdEJvb3N0LCAxLjgsICd3aW5kJyk7XG4gICAgfSBlbHNlIGlmIChyZXMuaW5TaG9ydGN1dFdpbmQgJiYgdGhpcy53aW5kVG9hc3RDb29sZG93biA8PSAwKSB7XG4gICAgICB0aGlzLmh1ZC5zaG93VG9hc3Qocy50b2FzdHMuc2hvcnRjdXRXaW5kLCAxLjUsICd3aW5kJyk7XG4gICAgICB0aGlzLndpbmRUb2FzdENvb2xkb3duID0gNS41O1xuICAgIH1cbiAgICBpZiAocmVzLmluQ3Jvc3N3aW5kICYmIHRoaXMuY3Jvc3N3aW5kVG9hc3RDb29sZG93biA8PSAwKSB7XG4gICAgICB0aGlzLmh1ZC5zaG93VG9hc3Qocy50b2FzdHMuY3Jvc3N3aW5kRG9jaywgMi4wLCAnY3Jvc3N3aW5kJyk7XG4gICAgICB0aGlzLmNyb3Nzd2luZFRvYXN0Q29vbGRvd24gPSA2LjA7XG4gICAgfVxuICAgIGlmIChyZXMuZnJvc3RCbG9ja2VkQnlDaGFybSAmJiB0aGlzLmZyb3N0VG9hc3RDb29sZG93biA8PSAwKSB7XG4gICAgICB0aGlzLmh1ZC5zaG93VG9hc3Qocy50b2FzdHMuZnJvc3RTaGllbGRlZCwgMS44LCAnc25vd2ZsYWtlJyk7XG4gICAgICB0aGlzLmZyb3N0VG9hc3RDb29sZG93biA9IDQuNTtcbiAgICB9IGVsc2UgaWYgKHJlcy5pbkZyb3N0R3VzdCAmJiB0aGlzLmZyb3N0VG9hc3RDb29sZG93biA8PSAwKSB7XG4gICAgICB0aGlzLmh1ZC5zaG93VG9hc3Qocy50b2FzdHMuZnJvc3RHdXN0SGl0LCAxLjgsICdzbm93Zmxha2UnKTtcbiAgICAgIHRoaXMuZnJvc3RUb2FzdENvb2xkb3duID0gNC4wO1xuICAgIH1cbiAgICBpZiAocmVzLmluU3Rvcm1DbG91ZCAmJiB0aGlzLnN0b3JtVG9hc3RDb29sZG93biA8PSAwKSB7XG4gICAgICB0aGlzLmh1ZC5zaG93VG9hc3Qocy50b2FzdHMuc3Rvcm1QdXNoLCAxLjgsICdib2x0Jyk7XG4gICAgICB0aGlzLnN0b3JtVG9hc3RDb29sZG93biA9IDQuNTtcbiAgICB9XG4gICAgaWYgKHJlcy5hdXRvU3RhYmlsaXppbmcgJiYgIXRoaXMuZG9ja0h1bVBsYXllZCkge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdkb2NrJywgMC40NSk7XG4gICAgICB0aGlzLmRvY2tIdW1QbGF5ZWQgPSB0cnVlO1xuICAgIH0gZWxzZSBpZiAoIXJlcy5hdXRvU3RhYmlsaXppbmcpIHtcbiAgICAgIHRoaXMuZG9ja0h1bVBsYXllZCA9IGZhbHNlO1xuICAgIH1cblxuICAgIC8vIENvbGxlY3RpYmxlIFV0aWxpdHkgUGlja3VwcyAoV2luZCBUb2tlbiwgUmVwYWlyIFBhdGNoLCBGcm9zdCBDaGFybSwgQ29vbGluZyBQYWNrKVxuICAgIGZvciAoY29uc3QgcGsgb2YgdGhpcy53b3JsZC5waWNrdXBzKSB7XG4gICAgICBpZiAocGsuY29sbGVjdGVkKSBjb250aW51ZTtcbiAgICAgIGlmICh0aGlzLmZsaWdodC5wb3MuZGlzdGFuY2VUbyhway5wb3MpIDwgNS42KSB7XG4gICAgICAgIHBrLmNvbGxlY3RlZCA9IHRydWU7XG4gICAgICAgIHBrLm1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgICB0aGlzLnJ1blBpY2t1cHNDb2xsZWN0ZWQgKz0gMTtcbiAgICAgICAgdGhpcy5zYXZlLnBpY2t1cHNDb2xsZWN0ZWQgKz0gMTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwaWNrdXAnLCAwLjc1KTtcblxuICAgICAgICBpZiAocGsua2luZCA9PT0gJ3dpbmRfdG9rZW4nKSB7XG4gICAgICAgICAgdGhpcy5mbGlnaHQuYm9vc3RFbmVyZ3kgPSAxMDA7XG4gICAgICAgICAgdGhpcy5hY3RpdmVCdWZmcy53aW5kQm9vc3RTZWMgPSBNYXRoLm1heCh0aGlzLmFjdGl2ZUJ1ZmZzLndpbmRCb29zdFNlYywgOC41KTtcbiAgICAgICAgICB0aGlzLnNjb3JlICs9IDUwO1xuICAgICAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChzLnRvYXN0cy53aW5kVG9rZW5Hb3QsIDIuMCwgJ3dpbmQnKTtcbiAgICAgICAgfSBlbHNlIGlmIChway5raW5kID09PSAncmVwYWlyX3BhdGNoJykge1xuICAgICAgICAgIGlmIChjdXIpIGN1ci5jb25kaXRpb24gPSBNYXRoLm1pbigxMDAsIGN1ci5jb25kaXRpb24gKyAzMCk7XG4gICAgICAgICAgdGhpcy5zY29yZSArPSA0MDtcbiAgICAgICAgICB0aGlzLmh1ZC5zaG93VG9hc3Qocy50b2FzdHMucmVwYWlyUGF0Y2hHb3QsIDIuMCwgJ3JlcGFpcicpO1xuICAgICAgICB9IGVsc2UgaWYgKHBrLmtpbmQgPT09ICdjb29saW5nX3BhY2snKSB7XG4gICAgICAgICAgdGhpcy5hY3RpdmVCdWZmcy5mcm9zdENoYXJtU2VjID0gTWF0aC5tYXgodGhpcy5hY3RpdmVCdWZmcy5mcm9zdENoYXJtU2VjLCAxNi4wKTtcbiAgICAgICAgICBpZiAoY3VyICYmIGN1ci5kZWYucnVsZSA9PT0gJ2NoaWxsZWRfZnJ1aXQnKSB7XG4gICAgICAgICAgICBjdXIuY2hpbGxlZFJlbWFpbmluZyA9IGN1ci5kZWYuY2hpbGxlZER1cmF0aW9uU2VjO1xuICAgICAgICAgIH1cbiAgICAgICAgICB0aGlzLnNjb3JlICs9IDUwO1xuICAgICAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChzLnRvYXN0cy5jb29saW5nUGFja0dvdCwgMi4wLCAnc25vd2ZsYWtlJyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5hY3RpdmVCdWZmcy5mcm9zdENoYXJtU2VjID0gTWF0aC5tYXgodGhpcy5hY3RpdmVCdWZmcy5mcm9zdENoYXJtU2VjLCAxNC4wKTtcbiAgICAgICAgICBpZiAoY3VyICYmIGN1ci5kZWYucnVsZSA9PT0gJ2NoaWxsZWRfZnJ1aXQnKSB7XG4gICAgICAgICAgICBjdXIuY2hpbGxlZFJlbWFpbmluZyA9IE1hdGgubWluKGN1ci5kZWYuY2hpbGxlZER1cmF0aW9uU2VjLCBjdXIuY2hpbGxlZFJlbWFpbmluZyArIDEyKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5zY29yZSArPSA0NTtcbiAgICAgICAgICB0aGlzLmh1ZC5zaG93VG9hc3Qocy50b2FzdHMuZnJvc3RDaGFybUdvdCwgMi4wLCAnc25vd2ZsYWtlJyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDb250cmFjdCBydWxlcyAmIHBpY2t1cC9yZWxheS9kZWxpdmVyeSBjaGVja3NcbiAgICBpZiAoY3VyKSB7XG4gICAgICBpZiAoY3VyLnBpY2tlZFVwKSB7XG4gICAgICAgIGN1ci5waWNrdXBFbGFwc2VkU2VjICs9IGR0O1xuICAgICAgICBpZiAocmVzLmluU2hvcnRjdXRXaW5kIHx8IHJlcy5oaXRVcGRyYWZ0UmluZykge1xuICAgICAgICAgIGN1ci51c2VkU2hvcnRjdXQgPSB0cnVlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHJlcy5jb2xsaWRlZCkge1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnYnVtcCcsIDAuNyk7XG4gICAgICAgICAgY29uc3QgY3VzaGlvblNjYWxlID0gdGhpcy5zZWxlY3RlZExvYWRvdXQgPT09ICdjdXNoaW9uJyA/IDAuNSA6IDEuMDtcbiAgICAgICAgICBpZiAocmVzLmhpdEhhemFyZEtpbmQgPT09ICdndXN0X2tpdGUnKSB7XG4gICAgICAgICAgICBjdXIuY29uZGl0aW9uID0gTWF0aC5tYXgoMjAsIGN1ci5jb25kaXRpb24gLSAxMiAqIGN1c2hpb25TY2FsZSk7XG4gICAgICAgICAgICB0aGlzLmh1ZC5zaG93VG9hc3Qocy50b2FzdHMua2l0ZUJ1bXAsIDEuOCwgJ3dhcm4nKTtcbiAgICAgICAgICB9IGVsc2UgaWYgKHJlcy5oaXRIYXphcmRLaW5kID09PSAncG9zdGFsX2Ryb25lJykge1xuICAgICAgICAgICAgY3VyLmNvbmRpdGlvbiA9IE1hdGgubWF4KDIwLCBjdXIuY29uZGl0aW9uIC0gMTQgKiBjdXNoaW9uU2NhbGUpO1xuICAgICAgICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KHMudG9hc3RzLmRyb25lQnVtcCwgMS44LCAnd2FybicpO1xuICAgICAgICAgIH0gZWxzZSBpZiAoY3VyLmRlZi5ydWxlID09PSAnZnJhZ2lsZV9jbG9ja3MnKSB7XG4gICAgICAgICAgICBjdXIuY29uZGl0aW9uID0gTWF0aC5tYXgoMTUsIGN1ci5jb25kaXRpb24gLSAyNCAqIGN1c2hpb25TY2FsZSk7XG4gICAgICAgICAgICB0aGlzLmh1ZC5zaG93VG9hc3Qocy50b2FzdHMuZnJhZ2lsZUJ1bXAsIDEuOCwgJ2Nsb2NrJyk7XG4gICAgICAgICAgfSBlbHNlIGlmIChjdXIuZGVmLnJ1bGUgPT09ICdmcmFnaWxlJyB8fCBjdXIuZGVmLnJ1bGUgPT09ICdmcmFnaWxlX2dsYXNzJykge1xuICAgICAgICAgICAgY3VyLmNvbmRpdGlvbiA9IE1hdGgubWF4KDIwLCBjdXIuY29uZGl0aW9uIC0gMjAgKiBjdXNoaW9uU2NhbGUpO1xuICAgICAgICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KHMudG9hc3RzLmZyYWdpbGVCdW1wLCAxLjgsICd3YXJuJyk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGN1ci5jb25kaXRpb24gPSBNYXRoLm1heCgzNSwgY3VyLmNvbmRpdGlvbiAtIDYgKiBjdXNoaW9uU2NhbGUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChjdXIuZGVmLnJ1bGUgPT09ICd3YXJtJykge1xuICAgICAgICAgIGN1ci53YXJtUmVtYWluaW5nID0gTWF0aC5tYXgoMCwgY3VyLndhcm1SZW1haW5pbmcgLSBkdCk7XG4gICAgICAgICAgaWYgKGN1ci53YXJtUmVtYWluaW5nIDw9IDApIHtcbiAgICAgICAgICAgIGN1ci5jb25kaXRpb24gPSBNYXRoLm1heCgzMCwgY3VyLmNvbmRpdGlvbiAtIGR0ICogNSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGN1ci5kZWYucnVsZSA9PT0gJ2NoaWxsZWRfZnJ1aXQnKSB7XG4gICAgICAgICAgY29uc3QgY2hpbGxSYXRlID1cbiAgICAgICAgICAgIHJlcy5pbkNvbGRab25lIHx8IHJlcy5pbkZyb3N0R3VzdFxuICAgICAgICAgICAgICA/IDAuMlxuICAgICAgICAgICAgICA6IHJlcy5pbldhcm1ab25lXG4gICAgICAgICAgICAgICAgPyAxLjQ1XG4gICAgICAgICAgICAgICAgOiB0aGlzLmFjdGl2ZUJ1ZmZzLmZyb3N0Q2hhcm1TZWMgPiAwXG4gICAgICAgICAgICAgICAgICA/IDAuNDVcbiAgICAgICAgICAgICAgICAgIDogMS4wO1xuICAgICAgICAgIGN1ci5jaGlsbGVkUmVtYWluaW5nID0gTWF0aC5tYXgoMCwgY3VyLmNoaWxsZWRSZW1haW5pbmcgLSBkdCAqIGNoaWxsUmF0ZSk7XG4gICAgICAgICAgaWYgKGN1ci5jaGlsbGVkUmVtYWluaW5nIDwgMTIgJiYgY3VyLmNoaWxsZWRSZW1haW5pbmcgPiAwICYmIHRoaXMuY2hpbGxXYXJuQ29vbGRvd24gPD0gMCkge1xuICAgICAgICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KHMudG9hc3RzLmNoaWxsZWRMb3csIDEuOCwgJ3Nub3dmbGFrZScpO1xuICAgICAgICAgICAgdGhpcy5jaGlsbFdhcm5Db29sZG93biA9IDYuMDtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKGN1ci5jaGlsbGVkUmVtYWluaW5nIDw9IDApIHtcbiAgICAgICAgICAgIGN1ci5jb25kaXRpb24gPSBNYXRoLm1heCgzMCwgY3VyLmNvbmRpdGlvbiAtIGR0ICogNS41KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoY3VyLmRlZi5ydWxlID09PSAnbGl2aW5nX3BsYW50cycpIHtcbiAgICAgICAgICBpZiAocmVzLmluV2FybVpvbmUpIHtcbiAgICAgICAgICAgIGlmIChjdXIuY29uZGl0aW9uIDwgMTAwKSB7XG4gICAgICAgICAgICAgIGN1ci5jb25kaXRpb24gPSBNYXRoLm1pbigxMDAsIGN1ci5jb25kaXRpb24gKyBkdCAqIDkuMCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodGhpcy53YXJtVG9hc3RDb29sZG93biA8PSAwKSB7XG4gICAgICAgICAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChzLnRvYXN0cy53YXJtWm9uZVJlc3RvcmluZywgMS44LCAnZmxhbWUnKTtcbiAgICAgICAgICAgICAgdGhpcy53YXJtVG9hc3RDb29sZG93biA9IDUuNTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGVsc2UgaWYgKChyZXMuaW5Db2xkWm9uZSB8fCByZXMuaW5Gcm9zdEd1c3QpICYmIHRoaXMuYWN0aXZlQnVmZnMuZnJvc3RDaGFybVNlYyA8PSAwKSB7XG4gICAgICAgICAgICBjb25zdCBjb2xkUmF0ZSA9IHRoaXMuc2VsZWN0ZWRMb2Fkb3V0ID09PSAnY2Fub3B5JyA/IDYuNSA6IDExLjU7XG4gICAgICAgICAgICBjdXIuY29uZGl0aW9uID0gTWF0aC5tYXgoMTUsIGN1ci5jb25kaXRpb24gLSBjb2xkUmF0ZSAqIGR0KTtcbiAgICAgICAgICAgIGlmICh0aGlzLmNvbGRQbGFudFRvYXN0Q29vbGRvd24gPD0gMCkge1xuICAgICAgICAgICAgICB0aGlzLmh1ZC5zaG93VG9hc3Qocy50b2FzdHMuY29sZFBsYW50V2FybiwgMS45LCAnc25vd2ZsYWtlJyk7XG4gICAgICAgICAgICAgIHRoaXMuY29sZFBsYW50VG9hc3RDb29sZG93biA9IDMuMjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoY3VyLmRlZi5ydWxlID09PSAncmFpbicgJiYgcmVzLmluUmFpbikge1xuICAgICAgICAgIGNvbnN0IHJhaW5EbWdSYXRlID0gdGhpcy5zZWxlY3RlZExvYWRvdXQgPT09ICdjYW5vcHknID8gNi41IDogMTguMDtcbiAgICAgICAgICBjdXIuY29uZGl0aW9uID0gTWF0aC5tYXgoMjUsIGN1ci5jb25kaXRpb24gLSByYWluRG1nUmF0ZSAqIGR0KTtcbiAgICAgICAgICBpZiAodGhpcy5yYWluVG9hc3RDb29sZG93biA8PSAwKSB7XG4gICAgICAgICAgICB0aGlzLmh1ZC5zaG93VG9hc3Qocy50b2FzdHMucmFpbldldCwgMS44LCAncmFpbicpO1xuICAgICAgICAgICAgdGhpcy5yYWluVG9hc3RDb29sZG93biA9IDIuODtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAocmVzLmNvbGxpZGVkKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnYnVtcCcsIDAuNTUpO1xuICAgICAgICBpZiAocmVzLmhpdEhhemFyZEtpbmQgPT09ICdndXN0X2tpdGUnKSB7XG4gICAgICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KHMudG9hc3RzLmtpdGVCdW1wLCAxLjYsICd3YXJuJyk7XG4gICAgICAgIH0gZWxzZSBpZiAocmVzLmhpdEhhemFyZEtpbmQgPT09ICdwb3N0YWxfZHJvbmUnKSB7XG4gICAgICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KHMudG9hc3RzLmRyb25lQnVtcCwgMS42LCAnd2FybicpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIENoZWNrIGRvY2sgem9uZSBlbnRyeSAoUGlja3VwLCBSZWxheSBIYW5kb2ZmIDEvMiwgUmVsYXkgSGFuZG9mZiAyLzIsIG9yIEZpbmFsIERlbGl2ZXJ5KVxuICAgICAgY29uc3QgZGlzdCA9IHRoaXMuZmxpZ2h0LnBvcy5kaXN0YW5jZVRvKHRhcmdldC5wb3MpO1xuICAgICAgaWYgKGRpc3QgPCA3LjQpIHtcbiAgICAgICAgaWYgKCFjdXIucGlja2VkVXApIHtcbiAgICAgICAgICBjdXIucGlja2VkVXAgPSB0cnVlO1xuICAgICAgICAgIGN1ci5yZWxheVN0ZXAgPSAxO1xuICAgICAgICAgIHRoaXMuZmxpZ2h0LnNldFNhZmVQb2ludCh0YXJnZXQucG9zLCB0aGlzLmZsaWdodC55YXcpO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncGlja3VwJywgMC43NSk7XG4gICAgICAgICAgdGhpcy51cGRhdGVBY3RpdmVNYXJrZXJzKCk7XG5cbiAgICAgICAgICBpZiAoY3VyLmRlZi5ydWxlID09PSAncmVsYXlfY2FyZ28nICYmIGN1ci5kZWYucmVsYXlJc2xhbmRzICYmIGN1ci5kZWYucmVsYXlJc2xhbmRzLmxlbmd0aCA+PSAyKSB7XG4gICAgICAgICAgICBjb25zdCBmaXJzdFJlbGF5ID0gcy5pc2xhbmRzW2N1ci5kZWYucmVsYXlJc2xhbmRzWzBdXTtcbiAgICAgICAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChzLnRvYXN0cy5waWNrZWRVcFJlbGF5KDEsIDIsIGZpcnN0UmVsYXkpLCAyLjQsICdyZWxheScpO1xuICAgICAgICAgIH0gZWxzZSBpZiAoY3VyLmRlZi5zbGluZ0xvYWQgfHwgdGhpcy5yb3V0ZUdyb3VwID09PSAnY2xpZmZjaXR5Jykge1xuICAgICAgICAgICAgY29uc3QgZGVzdE5hbWUgPSBzLmlzbGFuZHNbY3VyLmRlZi5kZWxpdmVyeUlzbGFuZF07XG4gICAgICAgICAgICB0aGlzLmh1ZC5zaG93VG9hc3Qocy50b2FzdHMucGlja2VkVXBTbGluZyhkZXN0TmFtZSksIDIuNCwgJ3NsaW5nJyk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGNvbnN0IGRlc3ROYW1lID0gcy5pc2xhbmRzW2N1ci5kZWYuZGVsaXZlcnlJc2xhbmRdO1xuICAgICAgICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KHMudG9hc3RzLnBpY2tlZFVwKGRlc3ROYW1lKSwgMi4yLCAncGFyY2VsJyk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKGN1ci5kZWYucmVsYXlJc2xhbmRzICYmIGN1ci5yZWxheVN0ZXAgPD0gY3VyLmRlZi5yZWxheUlzbGFuZHMubGVuZ3RoKSB7XG4gICAgICAgICAgLy8gTWFuZGF0b3J5IGludGVybWVkaWF0ZSByZWxheSBoYW5kb2ZmIVxuICAgICAgICAgIGNvbnN0IGRvbmVTdGVwID0gY3VyLnJlbGF5U3RlcDtcbiAgICAgICAgICBjdXIucmVsYXlTdGVwICs9IDE7XG4gICAgICAgICAgdGhpcy5mbGlnaHQuc2V0U2FmZVBvaW50KHRhcmdldC5wb3MsIHRoaXMuZmxpZ2h0Lnlhdyk7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwaWNrdXAnLCAwLjgpO1xuICAgICAgICAgIHRoaXMuc2NvcmUgKz0gMTQwO1xuICAgICAgICAgIHRoaXMudG90YWxCb251cyArPSA0MDtcbiAgICAgICAgICB0aGlzLnVwZGF0ZUFjdGl2ZU1hcmtlcnMoKTtcblxuICAgICAgICAgIGNvbnN0IG5leHROYW1lID1cbiAgICAgICAgICAgIGN1ci5yZWxheVN0ZXAgPD0gY3VyLmRlZi5yZWxheUlzbGFuZHMubGVuZ3RoXG4gICAgICAgICAgICAgID8gcy5pc2xhbmRzW2N1ci5kZWYucmVsYXlJc2xhbmRzW2N1ci5yZWxheVN0ZXAgLSAxXV1cbiAgICAgICAgICAgICAgOiBzLmlzbGFuZHNbY3VyLmRlZi5kZWxpdmVyeUlzbGFuZF07XG4gICAgICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KHMudG9hc3RzLnJlbGF5SGFuZG9mZihkb25lU3RlcCwgY3VyLmRlZi5yZWxheUlzbGFuZHMubGVuZ3RoLCBuZXh0TmFtZSksIDIuMywgJ3JlbGF5Jyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgLy8gRmluYWwgZG9jayBjb21wbGV0aW9uIVxuICAgICAgICAgIGNvbnN0IGN1c2hpb25TY2FsZSA9IHRoaXMuc2VsZWN0ZWRMb2Fkb3V0ID09PSAnY3VzaGlvbicgPyAwLjUgOiAxLjA7XG5cbiAgICAgICAgICBpZiAoY3VyLmRlZi5ydWxlID09PSAnZnJhZ2lsZV9nbGFzcycgJiYgKHJlcy5hcHByb2FjaFNwZWVkID4gMTQuNSB8fCByZXMudmVydGljYWxTcGVlZCA8IC01LjUpKSB7XG4gICAgICAgICAgICBjb25zdCBnbGFzc1BlbmFsdHkgPSBNYXRoLnJvdW5kKDE4ICogY3VzaGlvblNjYWxlKTtcbiAgICAgICAgICAgIGN1ci5jb25kaXRpb24gPSBNYXRoLm1heCgyNSwgY3VyLmNvbmRpdGlvbiAtIGdsYXNzUGVuYWx0eSk7XG4gICAgICAgICAgICB0aGlzLmh1ZC5zaG93VG9hc3Qocy50b2FzdHMuZ2xhc3NGYXN0QXBwcm9hY2gsIDEuOCwgJ3dhcm4nKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsZXQgY2xvY2tCb251cyA9IDA7XG4gICAgICAgICAgaWYgKGN1ci5kZWYucnVsZSA9PT0gJ2ZyYWdpbGVfY2xvY2tzJykge1xuICAgICAgICAgICAgY29uc3QgaGFyZExhbmRpbmcgPSByZXMuYXBwcm9hY2hTcGVlZCA+IDExLjUgfHwgcmVzLnZlcnRpY2FsU3BlZWQgPCAtMy44IHx8IHJlcy5zbGluZ1N3aW5nTWFnID4gMC4zO1xuICAgICAgICAgICAgaWYgKGhhcmRMYW5kaW5nKSB7XG4gICAgICAgICAgICAgIGNvbnN0IHBlbmFsdHkgPSBNYXRoLnJvdW5kKDIyICogY3VzaGlvblNjYWxlKTtcbiAgICAgICAgICAgICAgY3VyLmNvbmRpdGlvbiA9IE1hdGgubWF4KDE1LCBjdXIuY29uZGl0aW9uIC0gcGVuYWx0eSk7XG4gICAgICAgICAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChzLnRvYXN0cy5jbG9ja0hhcmRMYW5kaW5nLCAxLjksICdjbG9jaycpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgY2xvY2tCb251cyA9IDE0MDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG5cbiAgICAgICAgICBjdXIuZGVsaXZlcmVkID0gdHJ1ZTtcbiAgICAgICAgICB0aGlzLmZsaWdodC5zZXRTYWZlUG9pbnQodGFyZ2V0LnBvcywgdGhpcy5mbGlnaHQueWF3KTtcbiAgICAgICAgICBjb25zdCBob3JpekVyciA9IE1hdGguaHlwb3QodGhpcy5mbGlnaHQucG9zLnggLSB0YXJnZXQucG9zLngsIHRoaXMuZmxpZ2h0LnBvcy56IC0gdGFyZ2V0LnBvcy56KTtcbiAgICAgICAgICBjb25zdCBhY2NCb251cyA9IGhvcml6RXJyIDwgMi42ID8gMTUwIDogaG9yaXpFcnIgPCA0LjggPyA5MCA6IDQwO1xuICAgICAgICAgIGN1ci5sYW5kaW5nQm9udXMgPSBhY2NCb251cztcblxuICAgICAgICAgIGxldCBzaG9ydGN1dEJvbnVzID0gMDtcbiAgICAgICAgICBpZiAoY3VyLmRlZi5ydWxlID09PSAnZXhwcmVzc19zYXRjaGVsJyAmJiAoY3VyLnVzZWRTaG9ydGN1dCB8fCBjdXIucGlja3VwRWxhcHNlZFNlYyA8IDI2KSkge1xuICAgICAgICAgICAgc2hvcnRjdXRCb251cyA9IGN1ci51c2VkU2hvcnRjdXQgPyAyMjAgOiAxNTA7XG4gICAgICAgICAgICBjdXIuc2hvcnRjdXRCb251cyA9IHNob3J0Y3V0Qm9udXM7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gQWx0ZXJuYXRlIGRlbGl2ZXJ5IGdvYWwgY2hlY2tcbiAgICAgICAgICBsZXQgZ29hbEJvbnVzID0gMDtcbiAgICAgICAgICBpZiAoY3VyLmRlZi5nb2FsS2luZCA9PT0gJ21pbnQnICYmIGN1ci5jb25kaXRpb24gPj0gOTIpIHtcbiAgICAgICAgICAgIGdvYWxCb251cyA9IDE2MDtcbiAgICAgICAgICB9IGVsc2UgaWYgKGN1ci5kZWYuZ29hbEtpbmQgPT09ICdzd2lmdCcgJiYgKGN1ci51c2VkU2hvcnRjdXQgfHwgY3VyLnBpY2t1cEVsYXBzZWRTZWMgPCAzMikpIHtcbiAgICAgICAgICAgIGdvYWxCb251cyA9IDE2MDtcbiAgICAgICAgICB9IGVsc2UgaWYgKGN1ci5kZWYuZ29hbEtpbmQgPT09ICdidWxsc2V5ZScgJiYgaG9yaXpFcnIgPCAzLjIpIHtcbiAgICAgICAgICAgIGdvYWxCb251cyA9IDE2MDtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKGdvYWxCb251cyA+IDApIHtcbiAgICAgICAgICAgIGN1ci5nb2FsQm9udXMgPSBnb2FsQm9udXM7XG4gICAgICAgICAgICBjdXIuZ29hbEFjaGlldmVkID0gdHJ1ZTtcbiAgICAgICAgICAgIGlmICghdGhpcy5zYXZlLmNvbXBsZXRlZEdvYWxzLmluY2x1ZGVzKGN1ci5kZWYuaWQpKSB7XG4gICAgICAgICAgICAgIHRoaXMuc2F2ZS5jb21wbGV0ZWRHb2Fscy5wdXNoKGN1ci5kZWYuaWQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cblxuICAgICAgICAgIGNvbnN0IGNvbmRGYWN0b3IgPSAwLjUgKyAwLjUgKiAoY3VyLmNvbmRpdGlvbiAvIDEwMCk7XG4gICAgICAgICAgY29uc3QgZWFybmVkID0gTWF0aC5yb3VuZChjdXIuZGVmLmJhc2VQb2ludHMgKiBjb25kRmFjdG9yICsgYWNjQm9udXMgKyBzaG9ydGN1dEJvbnVzICsgY2xvY2tCb251cyArIGdvYWxCb251cyk7XG4gICAgICAgICAgdGhpcy5zY29yZSArPSBlYXJuZWQ7XG4gICAgICAgICAgdGhpcy50b3RhbEJvbnVzICs9IGFjY0JvbnVzICsgc2hvcnRjdXRCb251cyArIGNsb2NrQm9udXMgKyBnb2FsQm9udXM7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdkZWxpdmVyJywgMC44KTtcblxuICAgICAgICAgIGlmIChjbG9ja0JvbnVzID4gMCkge1xuICAgICAgICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KHMudG9hc3RzLmNsb2NrU21vb3RoTGFuZGluZyhjbG9ja0JvbnVzKSwgMi4yLCAnY2xvY2snKTtcbiAgICAgICAgICB9IGVsc2UgaWYgKGdvYWxCb251cyA+IDApIHtcbiAgICAgICAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChzLnRvYXN0cy5nb2FsQ29tcGxldGUoZ29hbEJvbnVzKSwgMi4yLCAnc3BhcmtsZScpO1xuICAgICAgICAgIH0gZWxzZSBpZiAoc2hvcnRjdXRCb251cyA+IDApIHtcbiAgICAgICAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChzLnRvYXN0cy5leHByZXNzQm9udXMoc2hvcnRjdXRCb251cyksIDIuMiwgJ2JvbHQnKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY29uc3QgbXNnID0gYWNjQm9udXMgPj0gMTUwID8gcy50b2FzdHMucGVyZmVjdExhbmQoZWFybmVkKSA6IHMudG9hc3RzLmRlbGl2ZXJlZChlYXJuZWQpO1xuICAgICAgICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KG1zZywgMi4xLCBhY2NCb251cyA+PSAxNTAgPyAnc3BhcmtsZScgOiAnc3RhbXAnKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICB0aGlzLmN1cnJlbnRDb250cmFjdEluZGV4Kys7XG4gICAgICAgICAgaWYgKHRoaXMuY3VycmVudENvbnRyYWN0SW5kZXggPj0gdGhpcy5hY3RpdmVDb250cmFjdHMubGVuZ3RoKSB7XG4gICAgICAgICAgICB0aGlzLmZpbmlzaFJ1bigpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLnVwZGF0ZUFjdGl2ZU1hcmtlcnMoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmZsaWdodC51cGRhdGVDYW1lcmEodGhpcy5jYW1lcmEsIGR0LCBmYWxzZSwgdGhpcy5lbGFwc2VkKTtcbiAgICB0aGlzLmF1ZGlvLnVwZGF0ZUFtYmllbmNlKFxuICAgICAgdHJ1ZSxcbiAgICAgIE1hdGgubWluKDEsIE1hdGguYWJzKHRoaXMuZmxpZ2h0LnNwZWVkKSAvIDIyKSxcbiAgICAgIHRoaXMuZmxpZ2h0LmlzQm9vc3RpbmcsXG4gICAgICByZXMuaW5SYWluIHx8IHJlcy5pblN0b3JtQ2xvdWQsXG4gICAgICByZXMuaW5XaW5kIHx8IHJlcy5pbkZyb3N0R3VzdCB8fCByZXMuaW5Dcm9zc3dpbmRcbiAgICApO1xuICAgIHRoaXMudXBkYXRlU2hhZG93Q2VudGVyKCk7XG4gICAgdGhpcy5wdXNoSHVkU25hcHNob3QoZHQsIHJlcyk7XG4gICAgdGhpcy5zeW5jSGFuZGxlU3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgY29sbGVjdFdlYXRoZXJUYWdzKHJlcz86IEZsaWdodFN0ZXBSZXN1bHQpOiBzdHJpbmdbXSB7XG4gICAgY29uc3QgdGFnczogc3RyaW5nW10gPSBbXTtcbiAgICBpZiAocmVzPy5pbkNyb3Nzd2luZCkgdGFncy5wdXNoKCdjcm9zc3dpbmQnKTtcbiAgICBpZiAocmVzPy5pbldhcm1ab25lKSB0YWdzLnB1c2goJ3dhcm0nKTtcbiAgICBlbHNlIGlmIChyZXM/LmluQ29sZFpvbmUgfHwgcmVzPy5pbkZyb3N0R3VzdCkgdGFncy5wdXNoKCdjb2xkJyk7XG4gICAgaWYgKHJlcz8uaW5SYWluKSB0YWdzLnB1c2goJ3JhaW4nKTtcbiAgICBpZiAocmVzPy5pblN0b3JtQ2xvdWQpIHRhZ3MucHVzaCgnc3Rvcm0nKTtcbiAgICBpZiAodGhpcy5yb3V0ZUdyb3VwID09PSAnbmlnaHRsYW50ZXJuJyB8fCB0aGlzLm5pZ2h0TWl4ID4gMC40KSB0YWdzLnB1c2goJ25pZ2h0Jyk7XG4gICAgaWYgKHRoaXMubGFzdFNsaW5nQWN0aXZlKSB0YWdzLnB1c2goJ3NsaW5nJyk7XG4gICAgcmV0dXJuIHRhZ3M7XG4gIH1cblxuICBwcml2YXRlIHB1c2hIdWRTbmFwc2hvdChkdDogbnVtYmVyLCByZXM/OiBGbGlnaHRTdGVwUmVzdWx0KTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmZsaWdodCB8fCAhdGhpcy53b3JsZCkgcmV0dXJuO1xuICAgIGNvbnN0IG5leHRUYXJnZXQgPSB0aGlzLmdldEN1cnJlbnRUYXJnZXQoKTtcbiAgICBjb25zdCBkeCA9IG5leHRUYXJnZXQucG9zLnggLSB0aGlzLmZsaWdodC5wb3MueDtcbiAgICBjb25zdCBkeiA9IG5leHRUYXJnZXQucG9zLnogLSB0aGlzLmZsaWdodC5wb3MuejtcbiAgICBjb25zdCBmd2RYID0gLU1hdGguc2luKHRoaXMuZmxpZ2h0Lnlhdyk7XG4gICAgY29uc3QgZndkWiA9IC1NYXRoLmNvcyh0aGlzLmZsaWdodC55YXcpO1xuICAgIGNvbnN0IHJpZ2h0WCA9IE1hdGguY29zKHRoaXMuZmxpZ2h0Lnlhdyk7XG4gICAgY29uc3QgcmlnaHRaID0gLU1hdGguc2luKHRoaXMuZmxpZ2h0Lnlhdyk7XG4gICAgY29uc3QgZm9yd2FyZENvbXAgPSBkeCAqIGZ3ZFggKyBkeiAqIGZ3ZFo7XG4gICAgY29uc3QgcmlnaHRDb21wID0gZHggKiByaWdodFggKyBkeiAqIHJpZ2h0WjtcbiAgICBjb25zdCByZWxBbmdsZSA9IE1hdGguYXRhbjIocmlnaHRDb21wLCBmb3J3YXJkQ29tcCk7XG5cbiAgICBjb25zdCBkZWxpdmVyZWRDb3VudCA9IHRoaXMuYWN0aXZlQ29udHJhY3RzLmZpbHRlcigoYykgPT4gYy5kZWxpdmVyZWQpLmxlbmd0aDtcbiAgICBjb25zdCBiZWFjb25zTGl0ID0gdGhpcy53b3JsZC5uaWdodEJlYWNvbnMuZmlsdGVyKChiKSA9PiBiLnBhc3NlZCkubGVuZ3RoO1xuXG4gICAgdGhpcy5odWQudXBkYXRlRmxpZ2h0SHVkKHtcbiAgICAgIGR0LFxuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICBib29zdEVuZXJneTogdGhpcy5mbGlnaHQuYm9vc3RFbmVyZ3ksXG4gICAgICBhY3RpdmVDb250cmFjdDogdGhpcy5nZXRDdXJyZW50Q29udHJhY3QoKSxcbiAgICAgIGFjdGl2ZUJ1ZmZzOiB0aGlzLmFjdGl2ZUJ1ZmZzLFxuICAgICAgd2VhdGhlcjoge1xuICAgICAgICBpbkNyb3Nzd2luZDogQm9vbGVhbihyZXM/LmluQ3Jvc3N3aW5kKSxcbiAgICAgICAgaW5Db2xkWm9uZTogQm9vbGVhbihyZXM/LmluQ29sZFpvbmUgfHwgcmVzPy5pbkZyb3N0R3VzdCksXG4gICAgICAgIGluV2FybVpvbmU6IEJvb2xlYW4ocmVzPy5pbldhcm1ab25lKSxcbiAgICAgICAgaW5SYWluOiBCb29sZWFuKHJlcz8uaW5SYWluKSxcbiAgICAgICAgaW5TdG9ybTogQm9vbGVhbihyZXM/LmluU3Rvcm1DbG91ZCksXG4gICAgICAgIGlzTmlnaHRSb3V0ZTogdGhpcy5yb3V0ZUdyb3VwID09PSAnbmlnaHRsYW50ZXJuJyB8fCB0aGlzLm5pZ2h0TWl4ID4gMC40LFxuICAgICAgICBiZWFjb25zTGl0LFxuICAgICAgICB0b3RhbEJlYWNvbnM6IHRoaXMud29ybGQubmlnaHRCZWFjb25zLmxlbmd0aCxcbiAgICAgICAgc2xpbmdBY3RpdmU6IHRoaXMubGFzdFNsaW5nQWN0aXZlLFxuICAgICAgfSxcbiAgICAgIGRlbGl2ZXJlZENvdW50LFxuICAgICAgdG90YWxDb250cmFjdHM6IHRoaXMuYWN0aXZlQ29udHJhY3RzLmxlbmd0aCxcbiAgICAgIHJlbEFuZ2xlUmFkOiByZWxBbmdsZSxcbiAgICAgIGRpc3RNZXRlcnM6IHRoaXMuZmxpZ2h0LnBvcy5kaXN0YW5jZVRvKG5leHRUYXJnZXQucG9zKSxcbiAgICAgIGRlbHRhWTogbmV4dFRhcmdldC5wb3MueSAtIHRoaXMuZmxpZ2h0LnBvcy55LFxuICAgICAgdGFyZ2V0TGFiZWw6IG5leHRUYXJnZXQubGFiZWwsXG4gICAgICB0YXJnZXRLaW5kOiBuZXh0VGFyZ2V0LmtpbmQsXG4gICAgICBydW5FbGFwc2VkU2VjOiB0aGlzLnJ1bkVsYXBzZWRTZWMsXG4gICAgICBzaG93VGltZXI6IHRoaXMubW9kZSA9PT0gJ3RpbWV0cmlhbCcgfHwgdGhpcy5tb2RlID09PSAnZGFpbHknLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5pc2hSdW4oKTogdm9pZCB7XG4gICAgY29uc3QgcyA9IGdldFN0cmluZ3ModGhpcy5sYW5nKTtcbiAgICBjb25zdCBhdmdDb25kID1cbiAgICAgIHRoaXMuYWN0aXZlQ29udHJhY3RzLnJlZHVjZSgoc3VtLCBjKSA9PiBzdW0gKyBjLmNvbmRpdGlvbiwgMCkgLyBNYXRoLm1heCgxLCB0aGlzLmFjdGl2ZUNvbnRyYWN0cy5sZW5ndGgpO1xuICAgIGNvbnN0IHN0YXJzID0gYXZnQ29uZCA+PSA4NSAmJiB0aGlzLnRvdGFsQm9udXMgPj0gMTQwID8gMyA6IGF2Z0NvbmQgPj0gNjUgPyAyIDogMTtcbiAgICB0aGlzLmVhcm5lZFN0YXJzID0gc3RhcnM7XG5cbiAgICBsZXQgdW5sb2NrQmFubmVyVGV4dDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gICAgaWYgKHRoaXMuaXNQcmFjdGljZVJ1bikge1xuICAgICAgdW5sb2NrQmFubmVyVGV4dCA9IHMucmVzUHJhY3RpY2VOb3RlO1xuICAgICAgdm9pZCBwZXJzaXN0U2F2ZURhdGEodGhpcy5zYXZlKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3Qgd2FzVHRVbmxvY2tlZCA9IHRoaXMuc2F2ZS50aW1lVHJpYWxVbmxvY2tlZDtcbiAgICAgIGNvbnN0IHByZXZSb3V0ZXMgPSBuZXcgU2V0KHRoaXMuc2F2ZS51bmxvY2tlZFJvdXRlcyk7XG4gICAgICB0aGlzLnNhdmUucnVuc0NvbXBsZXRlZCArPSAxO1xuICAgICAgdGhpcy5zYXZlLmJlc3RTY29yZSA9IE1hdGgubWF4KHRoaXMuc2F2ZS5iZXN0U2NvcmUsIE1hdGgucm91bmQodGhpcy5zY29yZSkpO1xuICAgICAgdGhpcy5zYXZlLmJlc3RTdGFycyA9IE1hdGgubWF4KHRoaXMuc2F2ZS5iZXN0U3RhcnMsIHN0YXJzKTtcbiAgICAgIGlmICh0aGlzLm1vZGUgPT09ICdkYWlseScpIHtcbiAgICAgICAgdGhpcy5zYXZlLmRhaWx5RGF0ZUtleSA9IGdldFRvZGF5RGF0ZUtleSgpO1xuICAgICAgICB0aGlzLnNhdmUuZGFpbHlCZXN0U2NvcmUgPSBNYXRoLm1heCh0aGlzLnNhdmUuZGFpbHlCZXN0U2NvcmUsIE1hdGgucm91bmQodGhpcy5zY29yZSkpO1xuICAgICAgfVxuICAgICAgaWYgKHN0YXJzID49IDIgfHwgdGhpcy5zYXZlLnJ1bnNDb21wbGV0ZWQgPj0gMSkge1xuICAgICAgICB0aGlzLnNhdmUudGltZVRyaWFsVW5sb2NrZWQgPSB0cnVlO1xuICAgICAgfVxuXG4gICAgICAvLyBQcm9ncmVzc2l2ZSBWMiByb3V0ZSB1bmxvY2tzIHByZXNlcnZlZFxuICAgICAgbGV0IG5ld2x5VW5sb2NrZWRSb3V0ZTogUm91dGVHcm91cElkIHwgbnVsbCA9IG51bGw7XG4gICAgICBjb25zdCB1bmxvY2tPcmRlcjogUm91dGVHcm91cElkW10gPSBbJ2ljZW1pc3QnLCAndGh1bmRlcmJ1b3knLCAnc3Vuc2V0YmVsbCddO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB1bmxvY2tPcmRlci5sZW5ndGg7IGkrKykge1xuICAgICAgICBpZiAodGhpcy5zYXZlLnJ1bnNDb21wbGV0ZWQgPj0gaSArIDEgJiYgIXByZXZSb3V0ZXMuaGFzKHVubG9ja09yZGVyW2ldKSkge1xuICAgICAgICAgIHRoaXMuc2F2ZS51bmxvY2tlZFJvdXRlcy5wdXNoKHVubG9ja09yZGVyW2ldKTtcbiAgICAgICAgICBuZXdseVVubG9ja2VkUm91dGUgPSB1bmxvY2tPcmRlcltpXTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAobmV3bHlVbmxvY2tlZFJvdXRlKSB7XG4gICAgICAgIHVubG9ja0Jhbm5lclRleHQgPSBzLnJlc1VubG9ja1JvdXRlKHMucm91dGVzW25ld2x5VW5sb2NrZWRSb3V0ZV0pO1xuICAgICAgfSBlbHNlIGlmICghd2FzVHRVbmxvY2tlZCAmJiB0aGlzLnNhdmUudGltZVRyaWFsVW5sb2NrZWQpIHtcbiAgICAgICAgdW5sb2NrQmFubmVyVGV4dCA9IHMucmVzVW5sb2NrVGltZVRyaWFsO1xuICAgICAgfVxuICAgICAgdm9pZCBwZXJzaXN0U2F2ZURhdGEodGhpcy5zYXZlKTtcbiAgICB9XG5cbiAgICB0aGlzLmh1ZC5zaG93UmVzdWx0cyh7XG4gICAgICBzdGFycyxcbiAgICAgIHNjb3JlOiB0aGlzLnNjb3JlLFxuICAgICAgYXZnQ29uZGl0aW9uOiBhdmdDb25kLFxuICAgICAgdG90YWxCb251czogdGhpcy50b3RhbEJvbnVzLFxuICAgICAgdW5sb2NrQmFubmVyVGV4dCxcbiAgICAgIHNhdmU6IHRoaXMuc2F2ZSxcbiAgICB9KTtcbiAgICB0aGlzLnNldFNjcmVlbignZ2FtZW92ZXInKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlU2hhZG93Q2VudGVyKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5mbGlnaHQpIHJldHVybjtcbiAgICBjb25zdCBwID0gdGhpcy5mbGlnaHQucG9zO1xuICAgIHRoaXMuc3VuTGlnaHQudGFyZ2V0LnBvc2l0aW9uLnNldChwLngsIHAueSAtIDQsIHAueik7XG4gICAgdGhpcy5zdW5MaWdodC5wb3NpdGlvbi5zZXQocC54ICsgNDgsIHAueSArIDQyLCBwLnogKyAzMik7XG4gIH1cblxuICBwcml2YXRlIGxvb3AgPSAodGltZU1zOiBudW1iZXIpOiB2b2lkID0+IHtcbiAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGhpcy5sb29wKTtcbiAgICB0aGlzLnRpbWVyLnVwZGF0ZSh0aW1lTXMpO1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oMC4wNSwgTWF0aC5tYXgoMC4wMDEsIHRoaXMudGltZXIuZ2V0RGVsdGEoKSkpO1xuICAgIGlmICghdGhpcy5wYXVzZWQpIHtcbiAgICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgIH1cbiAgICB0aGlzLnJlbmRlcmVyLnJlbmRlcih0aGlzLnNjZW5lLCB0aGlzLmNhbWVyYSk7XG4gIH07XG5cbiAgcHJpdmF0ZSByZWdpc3RlckdhbWVIYW5kbGUoKTogdm9pZCB7XG4gICAgY29uc3QgaGFuZGxlOiBHYW1lSGFuZGxlID0ge1xuICAgICAgc3RhdGU6IHtcbiAgICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgICAgbW9kZTogdGhpcy5tb2RlLFxuICAgICAgICByb3V0ZUdyb3VwOiB0aGlzLnJvdXRlR3JvdXAsXG4gICAgICAgIGlzUHJhY3RpY2U6IHRoaXMuaXNQcmFjdGljZVJ1bixcbiAgICAgICAgbGFuZzogdGhpcy5sYW5nLFxuICAgICAgICBwYXVzZWQ6IHRoaXMucGF1c2VkLFxuICAgICAgICBzY29yZTogMCxcbiAgICAgICAgbGl2ZXM6IDMsXG4gICAgICAgIHN0YXJzOiAwLFxuICAgICAgICBkZWxpdmVyZWRDb3VudDogMCxcbiAgICAgICAgdG90YWxDb250cmFjdHM6IDAsXG4gICAgICAgIGNhcnJ5aW5nOiBmYWxzZSxcbiAgICAgICAgY29uZGl0aW9uOiAxMDAsXG4gICAgICAgIHJlbGF5U3RlcDogMCxcbiAgICAgICAgcmVsYXlUb3RhbEhhbmRvZmZzOiAwLFxuICAgICAgICBzbGluZ0FjdGl2ZTogZmFsc2UsXG4gICAgICAgIHNsaW5nU3dpbmc6IDAsXG4gICAgICAgIGJlYWNvbnNMaXQ6IDAsXG4gICAgICAgIHdlYXRoZXJUYWdzOiBbXSxcbiAgICAgICAgY29tcGxldGVkR29hbHNDb3VudDogMCxcbiAgICAgICAgcGlja3Vwc0NvbGxlY3RlZDogMCxcbiAgICAgICAgYWN0aXZlQnVmZnM6IHsgd2luZEJvb3N0U2VjOiAwLCBmcm9zdENoYXJtU2VjOiAwIH0sXG4gICAgICAgIHBsYXllcjogeyB4OiAwLCB5OiAxMiwgejogMzQsIHlhdzogMCwgc3BlZWQ6IDAgfSxcbiAgICAgICAgdGFyZ2V0OiB7IHg6IDAsIHk6IDcuNSwgejogMTYsIGxhYmVsOiAnJywga2luZDogJ25vbmUnIH0sXG4gICAgICB9LFxuICAgICAgc2ltOiAoc2Vjb25kczogbnVtYmVyKSA9PiB7XG4gICAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzIC8gKDEgLyA2MCkpKTtcbiAgICAgICAgY29uc3Qgc3RlcER0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKHN0ZXBEdCk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBwYXVzZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnBhdXNlZCA9IHRydWU7XG4gICAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB0aGlzLmh1ZC5zZXRQYXVzZU9wZW4odHJ1ZSwgZmFsc2UpO1xuICAgICAgICB0aGlzLnN5bmNIYW5kbGVTdGF0ZSgpO1xuICAgICAgfSxcbiAgICAgIHJlc3VtZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgICB0aGlzLmh1ZC5zZXRQYXVzZU9wZW4oZmFsc2UsIGZhbHNlKTtcbiAgICAgICAgdGhpcy5zeW5jSGFuZGxlU3RhdGUoKTtcbiAgICAgIH0sXG4gICAgICBzZXRMYW5nOiAobGFuZzogTG9jYWxlKSA9PiB7XG4gICAgICAgIHRoaXMuc2V0TGFuZyhsYW5nKTtcbiAgICAgIH0sXG4gICAgICBzdGFydFF1aWNrUnVuOiAoKSA9PiB7XG4gICAgICAgIHRoaXMucm91dGVHcm91cCA9ICdjbGFzc2ljJztcbiAgICAgICAgdGhpcy5tb2RlID0gJ2ZyZWUnO1xuICAgICAgICB0aGlzLm9wZW5Db250cmFjdEJvYXJkKCk7XG4gICAgICAgIHRoaXMuc3RhcnRGbGlnaHRSdW4oKTtcbiAgICAgIH0sXG4gICAgICBzdGFydFJvdXRlUHJhY3RpY2U6IChyb3V0ZTogUm91dGVHcm91cElkKSA9PiB7XG4gICAgICAgIHRoaXMubW9kZSA9ICdwcmFjdGljZSc7XG4gICAgICAgIHRoaXMucm91dGVHcm91cCA9IHJvdXRlO1xuICAgICAgICB0aGlzLm9wZW5Db250cmFjdEJvYXJkKCk7XG4gICAgICAgIHRoaXMuc3RhcnRGbGlnaHRSdW4oKTtcbiAgICAgIH0sXG4gICAgICBzbmFwVG9DdXJyZW50VGFyZ2V0OiAoKSA9PiB7XG4gICAgICAgIGlmICghdGhpcy5mbGlnaHQgfHwgdGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgICBjb25zdCB0YXJnZXQgPSB0aGlzLmdldEN1cnJlbnRUYXJnZXQoKTtcbiAgICAgICAgaWYgKHRhcmdldC5raW5kICE9PSAnbm9uZScpIHtcbiAgICAgICAgICB0aGlzLmZsaWdodC5zbmFwTmVhcih0YXJnZXQucG9zKTtcbiAgICAgICAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKDEgLyA2MCk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBzbmFwVG9OZWFyZXN0UGlja3VwOiAoKSA9PiB7XG4gICAgICAgIGlmICghdGhpcy5mbGlnaHQgfHwgIXRoaXMud29ybGQgfHwgdGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgICBsZXQgYmVzdDogKHR5cGVvZiB0aGlzLndvcmxkLnBpY2t1cHMpW251bWJlcl0gfCBudWxsID0gbnVsbDtcbiAgICAgICAgbGV0IGJlc3REID0gSW5maW5pdHk7XG4gICAgICAgIGZvciAoY29uc3QgcGsgb2YgdGhpcy53b3JsZC5waWNrdXBzKSB7XG4gICAgICAgICAgaWYgKHBrLmNvbGxlY3RlZCkgY29udGludWU7XG4gICAgICAgICAgY29uc3QgZCA9IHRoaXMuZmxpZ2h0LnBvcy5kaXN0YW5jZVRvKHBrLnBvcyk7XG4gICAgICAgICAgaWYgKGQgPCBiZXN0RCkge1xuICAgICAgICAgICAgYmVzdEQgPSBkO1xuICAgICAgICAgICAgYmVzdCA9IHBrO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBpZiAoYmVzdCkge1xuICAgICAgICAgIHRoaXMuZmxpZ2h0LnNuYXBOZWFyKGJlc3QucG9zKTtcbiAgICAgICAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKDEgLyA2MCk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICByZXN0YXJ0UnVuOiAoKSA9PiB7XG4gICAgICAgIHRoaXMub3BlbkNvbnRyYWN0Qm9hcmQoKTtcbiAgICAgICAgdGhpcy5zdGFydEZsaWdodFJ1bigpO1xuICAgICAgfSxcbiAgICB9O1xuICAgIHdpbmRvdy5nYW1lID0gaGFuZGxlO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jSGFuZGxlU3RhdGUoKTogdm9pZCB7XG4gICAgaWYgKCF3aW5kb3cuZ2FtZSkgcmV0dXJuO1xuICAgIGNvbnN0IGN1ciA9IHRoaXMuZ2V0Q3VycmVudENvbnRyYWN0KCk7XG4gICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5nZXRDdXJyZW50VGFyZ2V0KCk7XG4gICAgd2luZG93LmdhbWUuc3RhdGUuc2NyZWVuID0gdGhpcy5zY3JlZW47XG4gICAgd2luZG93LmdhbWUuc3RhdGUubW9kZSA9IHRoaXMubW9kZTtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5yb3V0ZUdyb3VwID0gdGhpcy5yb3V0ZUdyb3VwO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLmlzUHJhY3RpY2UgPSB0aGlzLmlzUHJhY3RpY2VSdW47XG4gICAgd2luZG93LmdhbWUuc3RhdGUubGFuZyA9IHRoaXMubGFuZztcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5wYXVzZWQgPSB0aGlzLnBhdXNlZDtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5zY29yZSA9IE1hdGgucm91bmQodGhpcy5zY29yZSk7XG4gICAgd2luZG93LmdhbWUuc3RhdGUuc3RhcnMgPSB0aGlzLmVhcm5lZFN0YXJzO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLmRlbGl2ZXJlZENvdW50ID0gdGhpcy5hY3RpdmVDb250cmFjdHMuZmlsdGVyKChjKSA9PiBjLmRlbGl2ZXJlZCkubGVuZ3RoO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLnRvdGFsQ29udHJhY3RzID0gdGhpcy5hY3RpdmVDb250cmFjdHMubGVuZ3RoO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLmNhcnJ5aW5nID0gQm9vbGVhbihjdXI/LnBpY2tlZFVwKTtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5jb25kaXRpb24gPSBjdXIgPyBNYXRoLnJvdW5kKGN1ci5jb25kaXRpb24pIDogMTAwO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLnJlbGF5U3RlcCA9IGN1ciA/IGN1ci5yZWxheVN0ZXAgOiAwO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLnJlbGF5VG90YWxIYW5kb2ZmcyA9IGN1ciA/IGN1ci5yZWxheVRvdGFsSGFuZG9mZnMgOiAwO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLnNsaW5nQWN0aXZlID0gdGhpcy5sYXN0U2xpbmdBY3RpdmU7XG4gICAgd2luZG93LmdhbWUuc3RhdGUuc2xpbmdTd2luZyA9IE1hdGgucm91bmQodGhpcy5sYXN0U2xpbmdTd2luZyAqIDEwMDApIC8gMTAwMDtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5iZWFjb25zTGl0ID0gdGhpcy53b3JsZCA/IHRoaXMud29ybGQubmlnaHRCZWFjb25zLmZpbHRlcigoYikgPT4gYi5wYXNzZWQpLmxlbmd0aCA6IDA7XG4gICAgd2luZG93LmdhbWUuc3RhdGUud2VhdGhlclRhZ3MgPSB0aGlzLmxhc3RXZWF0aGVyVGFncztcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5jb21wbGV0ZWRHb2Fsc0NvdW50ID0gdGhpcy5zYXZlLmNvbXBsZXRlZEdvYWxzLmxlbmd0aDtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5waWNrdXBzQ29sbGVjdGVkID0gdGhpcy5ydW5QaWNrdXBzQ29sbGVjdGVkO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLmFjdGl2ZUJ1ZmZzID0ge1xuICAgICAgd2luZEJvb3N0U2VjOiBNYXRoLnJvdW5kKHRoaXMuYWN0aXZlQnVmZnMud2luZEJvb3N0U2VjICogMTApIC8gMTAsXG4gICAgICBmcm9zdENoYXJtU2VjOiBNYXRoLnJvdW5kKHRoaXMuYWN0aXZlQnVmZnMuZnJvc3RDaGFybVNlYyAqIDEwKSAvIDEwLFxuICAgIH07XG4gICAgaWYgKHRoaXMuZmxpZ2h0KSB7XG4gICAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5wbGF5ZXIgPSB7XG4gICAgICAgIHg6IE1hdGgucm91bmQodGhpcy5mbGlnaHQucG9zLnggKiAxMDApIC8gMTAwLFxuICAgICAgICB5OiBNYXRoLnJvdW5kKHRoaXMuZmxpZ2h0LnBvcy55ICogMTAwKSAvIDEwMCxcbiAgICAgICAgejogTWF0aC5yb3VuZCh0aGlzLmZsaWdodC5wb3MueiAqIDEwMCkgLyAxMDAsXG4gICAgICAgIHlhdzogTWF0aC5yb3VuZCh0aGlzLmZsaWdodC55YXcgKiAxMDApIC8gMTAwLFxuICAgICAgICBzcGVlZDogTWF0aC5yb3VuZCh0aGlzLmZsaWdodC5zcGVlZCAqIDEwMCkgLyAxMDAsXG4gICAgICB9O1xuICAgIH1cbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS50YXJnZXQgPSB7XG4gICAgICB4OiB0YXJnZXQucG9zLngsXG4gICAgICB5OiB0YXJnZXQucG9zLnksXG4gICAgICB6OiB0YXJnZXQucG9zLnosXG4gICAgICBsYWJlbDogdGFyZ2V0LmxhYmVsLFxuICAgICAga2luZDogdGFyZ2V0LmtpbmQsXG4gICAgfTtcbiAgfVxufVxuXG5uZXcgQ2xvdWRQb3N0R2FtZSgpO1xuIiwgImltcG9ydCB0eXBlIHsgRGVsaXZlcnlHb2FsS2luZCwgSXNsYW5kSWQsIExvYWRvdXRJZCwgTG9jYWxlLCBQYXJjZWxSdWxlLCBQaWNrdXBLaW5kLCBSb3V0ZUdyb3VwSWQsIFJ1bk1vZGUgfSBmcm9tICcuL3R5cGVzJztcblxuY29uc3QgTEFOR19LRVkgPSAnY2xvdWRfcG9zdF9sYW5nX3YyJztcbmNvbnN0IG1lbUxhbmcgPSBuZXcgTWFwPHN0cmluZywgc3RyaW5nPigpO1xuXG5leHBvcnQgZnVuY3Rpb24gbG9hZFN0b3JlZExvY2FsZSgpOiBMb2NhbGUge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IHdpbmRvdy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbShMQU5HX0tFWSk7XG4gICAgaWYgKHJhdyA9PT0gJ2VuJyB8fCByYXcgPT09ICd6aC1UVycpIHJldHVybiByYXc7XG4gIH0gY2F0Y2gge1xuICAgIGNvbnN0IG0gPSBtZW1MYW5nLmdldChMQU5HX0tFWSk7XG4gICAgaWYgKG0gPT09ICdlbicgfHwgbSA9PT0gJ3poLVRXJykgcmV0dXJuIG07XG4gIH1cbiAgcmV0dXJuICd6aC1UVyc7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzYXZlU3RvcmVkTG9jYWxlKGxhbmc6IExvY2FsZSk6IHZvaWQge1xuICBtZW1MYW5nLnNldChMQU5HX0tFWSwgbGFuZyk7XG4gIHRyeSB7XG4gICAgd2luZG93LmxvY2FsU3RvcmFnZS5zZXRJdGVtKExBTkdfS0VZLCBsYW5nKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gaWdub3JlIGluIHJlc3RyaWN0ZWQgc2FuZGJveFxuICB9XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgU3RyaW5ncyB7XG4gIHBhZ2VUaXRsZTogc3RyaW5nO1xuICBnYW1lVGl0bGU6IHN0cmluZztcbiAgZ2FtZVN1YnRpdGxlOiBzdHJpbmc7XG4gIGJlc3RMYWJlbDogc3RyaW5nO1xuICBoZWxwQnRuOiBzdHJpbmc7XG4gIGhlbHBBcmlhOiBzdHJpbmc7XG4gIG11dGVBcmlhOiBzdHJpbmc7XG4gIGxhbmdBcmlhOiBzdHJpbmc7XG4gIHBhdXNlQXJpYTogc3RyaW5nO1xuICBzdGFydEJ0bjogc3RyaW5nO1xuICBtb2RlczogUmVjb3JkPFJ1bk1vZGUsIHN0cmluZz47XG4gIHJvdXRlczogUmVjb3JkPFJvdXRlR3JvdXBJZCwgc3RyaW5nPjtcbiAgcm91dGVQcmFjdGljZVRhZzogc3RyaW5nO1xuICByb3V0ZVVubG9ja2VkVGFnOiBzdHJpbmc7XG4gIHJvdXRlT3BlblRhZzogc3RyaW5nO1xuICBpc2xhbmRzOiBSZWNvcmQ8SXNsYW5kSWQsIHN0cmluZz47XG4gIGNvbnRyYWN0czogUmVjb3JkPHN0cmluZywgc3RyaW5nPjtcbiAgcnVsZXM6IFJlY29yZDxQYXJjZWxSdWxlLCBzdHJpbmc+O1xuICBydWxlU2hvcnRIZWxwOiBSZWNvcmQ8UGFyY2VsUnVsZSwgc3RyaW5nPjtcbiAgZ29hbHM6IFJlY29yZDxEZWxpdmVyeUdvYWxLaW5kLCBzdHJpbmc+O1xuICBsb2Fkb3V0czogUmVjb3JkPExvYWRvdXRJZCwgeyBuYW1lOiBzdHJpbmc7IGRlc2M6IHN0cmluZyB9PjtcbiAgcGlja3VwczogUmVjb3JkPFBpY2t1cEtpbmQsIHsgbmFtZTogc3RyaW5nOyBkZXNjOiBzdHJpbmcgfT47XG4gIGJvYXJkVGl0bGU6IHN0cmluZztcbiAgcm91dGVTZWxlY3RMYWJlbDogc3RyaW5nO1xuICBjb250cmFjdFNlbGVjdFByb21wdDogc3RyaW5nO1xuICBzZWxlY3RlZENvdW50OiAobjogbnVtYmVyLCBtYXg6IG51bWJlcikgPT4gc3RyaW5nO1xuICBsb2Fkb3V0U2VsZWN0TGFiZWw6IHN0cmluZztcbiAgYmFja0J0bjogc3RyaW5nO1xuICBsYXVuY2hCdG46IHN0cmluZztcbiAgaHVkUGlja3VwUHJlZml4OiBzdHJpbmc7XG4gIGh1ZFBpY2t1cFRhcmdldDogKGlzbGFuZDogc3RyaW5nKSA9PiBzdHJpbmc7XG4gIGh1ZFJlbGF5VGFyZ2V0OiAoc3RlcDogbnVtYmVyLCB0b3RhbDogbnVtYmVyLCBpc2xhbmQ6IHN0cmluZykgPT4gc3RyaW5nO1xuICBodWREZWxpdmVyeVRhcmdldDogKGlzbGFuZDogc3RyaW5nKSA9PiBzdHJpbmc7XG4gIGh1ZERvbmU6IHN0cmluZztcbiAgaHVkQWx0VXA6IChtOiBudW1iZXIpID0+IHN0cmluZztcbiAgaHVkQWx0RG93bjogKG06IG51bWJlcikgPT4gc3RyaW5nO1xuICBodWRBbHRMZXZlbDogc3RyaW5nO1xuICBodWRTY29yZUFyaWE6IHN0cmluZztcbiAgaHVkQm9vc3RBcmlhOiBzdHJpbmc7XG4gIHdlYXRoZXJDaGlwczoge1xuICAgIGNyb3Nzd2luZDogc3RyaW5nO1xuICAgIGNvbGQ6IHN0cmluZztcbiAgICB3YXJtOiBzdHJpbmc7XG4gICAgcmFpbjogc3RyaW5nO1xuICAgIHN0b3JtOiBzdHJpbmc7XG4gICAgbmlnaHQ6IHN0cmluZztcbiAgICBzbGluZzogc3RyaW5nO1xuICAgIHJlbGF5OiAoc3RlcDogbnVtYmVyLCB0b3RhbDogbnVtYmVyKSA9PiBzdHJpbmc7XG4gIH07XG4gIHBhdXNlVGl0bGU6IHN0cmluZztcbiAgcmVzdW1lQnRuOiBzdHJpbmc7XG4gIHJlY292ZXJCdG46IHN0cmluZztcbiAgc291bmRPbkxhYmVsOiBzdHJpbmc7XG4gIHNvdW5kT2ZmTGFiZWw6IHN0cmluZztcbiAgYmFja1RpdGxlQnRuOiBzdHJpbmc7XG4gIGhlbHBUaXRsZTogc3RyaW5nO1xuICBjbG9zZUFyaWE6IHN0cmluZztcbiAgaGVscEtleWJvYXJkVGl0bGU6IHN0cmluZztcbiAgaGVscFN0ZWVyOiBzdHJpbmc7XG4gIGhlbHBTdGVlcktleTogc3RyaW5nO1xuICBoZWxwQ2xpbWI6IHN0cmluZztcbiAgaGVscERlc2NlbmQ6IHN0cmluZztcbiAgaGVscEJvb3N0OiBzdHJpbmc7XG4gIGhlbHBSZWNvdmVyOiBzdHJpbmc7XG4gIGhlbHBQYXVzZTogc3RyaW5nO1xuICBoZWxwVG91Y2hUaXRsZTogc3RyaW5nO1xuICBoZWxwVG91Y2hEZXNjOiBzdHJpbmc7XG4gIGhlbHBDYXJnb1RpdGxlOiBzdHJpbmc7XG4gIGhlbHBQaWNrdXBUaXRsZTogc3RyaW5nO1xuICBoZWxwSGF6YXJkVGl0bGU6IHN0cmluZztcbiAgaGVscEhhemFyZERlc2M6IHN0cmluZztcbiAgaGVscE9rQnRuOiBzdHJpbmc7XG4gIHJlc3VsdHNUaXRsZXM6IFtzdHJpbmcsIHN0cmluZywgc3RyaW5nXTtcbiAgcmVzU2NvcmVMYmw6IHN0cmluZztcbiAgcmVzQ29uZExibDogc3RyaW5nO1xuICByZXNBY2NMYmw6IHN0cmluZztcbiAgcmVzQmVzdEZtdDogKHNjb3JlOiBudW1iZXIpID0+IHN0cmluZztcbiAgcmVzVW5sb2NrVGltZVRyaWFsOiBzdHJpbmc7XG4gIHJlc1VubG9ja1JvdXRlOiAocm91dGVOYW1lOiBzdHJpbmcpID0+IHN0cmluZztcbiAgcmVzUHJhY3RpY2VOb3RlOiBzdHJpbmc7XG4gIHJlcGxheUJ0bjogc3RyaW5nO1xuICBob21lQnRuOiBzdHJpbmc7XG4gIHRvdWNoTGFiZWxzOiB7IHVwOiBzdHJpbmc7IGRvd246IHN0cmluZzsgYm9vc3Q6IHN0cmluZzsgcmVzZXQ6IHN0cmluZyB9O1xuICB0b2FzdHM6IHtcbiAgICBzdGFydFBpY2t1cDogc3RyaW5nO1xuICAgIHJlY292ZXJlZDogc3RyaW5nO1xuICAgIHNob3J0Y3V0V2luZDogc3RyaW5nO1xuICAgIHVwZHJhZnRCb29zdDogc3RyaW5nO1xuICAgIGZyb3N0R3VzdEhpdDogc3RyaW5nO1xuICAgIGZyb3N0U2hpZWxkZWQ6IHN0cmluZztcbiAgICBzdG9ybVB1c2g6IHN0cmluZztcbiAgICBjcm9zc3dpbmREb2NrOiBzdHJpbmc7XG4gICAgYmVhY29uTGl0OiAoaWR4OiBudW1iZXIsIHRvdGFsOiBudW1iZXIpID0+IHN0cmluZztcbiAgICB3YXJtWm9uZVJlc3RvcmluZzogc3RyaW5nO1xuICAgIGNvbGRQbGFudFdhcm46IHN0cmluZztcbiAgICBraXRlQnVtcDogc3RyaW5nO1xuICAgIGRyb25lQnVtcDogc3RyaW5nO1xuICAgIGZyYWdpbGVCdW1wOiBzdHJpbmc7XG4gICAgZ2xhc3NGYXN0QXBwcm9hY2g6IHN0cmluZztcbiAgICBjbG9ja0hhcmRMYW5kaW5nOiBzdHJpbmc7XG4gICAgY2xvY2tTbW9vdGhMYW5kaW5nOiAocHRzOiBudW1iZXIpID0+IHN0cmluZztcbiAgICByYWluV2V0OiBzdHJpbmc7XG4gICAgY2hpbGxlZExvdzogc3RyaW5nO1xuICAgIHBpY2tlZFVwOiAoZGVzdDogc3RyaW5nKSA9PiBzdHJpbmc7XG4gICAgcGlja2VkVXBTbGluZzogKGRlc3Q6IHN0cmluZykgPT4gc3RyaW5nO1xuICAgIHBpY2tlZFVwUmVsYXk6IChzdGVwOiBudW1iZXIsIHRvdGFsOiBudW1iZXIsIGRlc3Q6IHN0cmluZykgPT4gc3RyaW5nO1xuICAgIHJlbGF5SGFuZG9mZjogKGRvbmU6IG51bWJlciwgdG90YWw6IG51bWJlciwgbmV4dERlc3Q6IHN0cmluZykgPT4gc3RyaW5nO1xuICAgIHBlcmZlY3RMYW5kOiAocHRzOiBudW1iZXIpID0+IHN0cmluZztcbiAgICBkZWxpdmVyZWQ6IChwdHM6IG51bWJlcikgPT4gc3RyaW5nO1xuICAgIGV4cHJlc3NCb251czogKGJvbnVzOiBudW1iZXIpID0+IHN0cmluZztcbiAgICBnb2FsQ29tcGxldGU6IChib251czogbnVtYmVyKSA9PiBzdHJpbmc7XG4gICAgd2luZFRva2VuR290OiBzdHJpbmc7XG4gICAgcmVwYWlyUGF0Y2hHb3Q6IHN0cmluZztcbiAgICBmcm9zdENoYXJtR290OiBzdHJpbmc7XG4gICAgY29vbGluZ1BhY2tHb3Q6IHN0cmluZztcbiAgfTtcbn1cblxuY29uc3QgWkhfVFc6IFN0cmluZ3MgPSB7XG4gIHBhZ2VUaXRsZTogJ1x1OTZGMlx1NEUwQVx1OTBGNVx1NURFRScsXG4gIGdhbWVUaXRsZTogJ1x1OTZGMlx1NEUwQVx1OTBGNVx1NURFRScsXG4gIGdhbWVTdWJ0aXRsZTogJ1x1NTkyOVx1N0E3QVx1NUNGNlx1NURCQ1x1NUZFQlx1OTA1RScsXG4gIGJlc3RMYWJlbDogJ1x1NjcwMFx1NEY3MycsXG4gIGhlbHBCdG46ICdcdThBQUFcdTY2MEUnLFxuICBoZWxwQXJpYTogJ1x1OThEQlx1ODg0Q1x1NjRDRFx1NEY1Q1x1OEFBQVx1NjYwRScsXG4gIG11dGVBcmlhOiAnXHU1MjA3XHU2M0RCXHU5N0YzXHU2NTQ4JyxcbiAgbGFuZ0FyaWE6ICdcdTUyMDdcdTYzREJcdThBOUVcdThBMDAgXHU0RTJEXHU2NTg3XHU2MjE2XHU4MkYxXHU2NTg3JyxcbiAgcGF1c2VBcmlhOiAnXHU2NkFCXHU1MDVDXHU5MDc4XHU1NUFFJyxcbiAgc3RhcnRCdG46ICdcdThENzdcdTk4REJcdTZEM0VcdTkwMDEnLFxuICBtb2Rlczoge1xuICAgIGZyZWU6ICdcdTgxRUFcdTc1MzFcdTgyMkFcdTdEREEnLFxuICAgIGRhaWx5OiAnXHU2QkNGXHU2NUU1XHU4MjJBXHU3RERBJyxcbiAgICB0aW1ldHJpYWw6ICdcdTk2NTBcdTY2NDJcdTYzMTFcdTYyMzAnLFxuICAgIHByYWN0aWNlOiAnXHU4MjJBXHU3RERBXHU3REY0XHU3RkQyJyxcbiAgfSxcbiAgcm91dGVzOiB7XG4gICAgY2xhc3NpYzogJ1x1N0Q5M1x1NTE3OFx1N0ZBNFx1NUNGNicsXG4gICAgaWNlbWlzdDogJ1x1NTFCMFx1OTcyN1x1NUNGRFx1OEMzNycsXG4gICAgdGh1bmRlcmJ1b3k6ICdcdTk2RjdcdTZENkVcdTZBMTlcdTZFMkYnLFxuICAgIHN1bnNldGJlbGw6ICdcdTY1RTVcdTg0M0RcdTk0MThcdTU3MTInLFxuICAgIG91dGVyc3F1YWxsOiAnXHU1OTE2XHU2RDc3XHU3MkMyXHU5OEE4XHU2RTJGJyxcbiAgICBuaWdodGxhbnRlcm46ICdcdTU5MUNcdTcxQzhcdTgyMkFcdTkwNTMnLFxuICAgIGZyb3plbnJpZGdlOiAnXHU1MUIwXHU4MTBBXHU1MUI3XHU5M0M4JyxcbiAgICBjbGlmZmNpdHk6ICdcdTYxRjhcdTVEMTZcdTU3Q0VcdTU0MEFcdTYzOUInLFxuICB9LFxuICByb3V0ZVByYWN0aWNlVGFnOiAnXHU3REY0XHU3RkQyJyxcbiAgcm91dGVVbmxvY2tlZFRhZzogJ1x1NURGMlx1ODlFM1x1OTM5NicsXG4gIHJvdXRlT3BlblRhZzogJ1x1OTU4Qlx1NjUzRScsXG4gIGlzbGFuZHM6IHtcbiAgICB3aW5kbWlsbDogJ1x1OThBOFx1OEVDQVx1NjhBRlx1NzUzMCcsXG4gICAgZ3JlZW5ob3VzZTogJ1x1NkVBQlx1NUJBNFx1Njc5Q1x1NTcxMicsXG4gICAgaGFyYm9yOiAnXHU4NUNEXHU3MUM4XHU2RTJGXHU3MDYzJyxcbiAgICBpY2VtaXN0OiAnXHU1MUIwXHU5NzI3XHU1Q0ZEXHU4QzM3JyxcbiAgICB0aHVuZGVyYnVveTogJ1x1OTZGN1x1NkQ2RVx1NkExOVx1NkUyRicsXG4gICAgc3Vuc2V0YmVsbDogJ1x1NjVFNVx1ODQzRFx1OTQxOFx1NTcxMicsXG4gICAgb3V0ZXJzcXVhbGw6ICdcdTU5MTZcdTZENzdcdTcyQzJcdTk4QThcdTZFMkYnLFxuICAgIG5pZ2h0bGFudGVybjogJ1x1NTkxQ1x1NzFDOFx1ODIyQVx1OTA1MycsXG4gICAgZnJvemVucmlkZ2U6ICdcdTUxQjBcdTgxMEFcdTUxQjdcdTkzQzgnLFxuICAgIGNsaWZmY2l0eTogJ1x1NjFGOFx1NUQxNlx1NTdDRScsXG4gIH0sXG4gIGNvbnRyYWN0czoge1xuICAgIGNfdGVhY3VwOiAnXHU5Njc2XHU5MUM5XHU4MzM2XHU1MTc3XHU3RDQ0JyxcbiAgICBjX2JlbnRvOiAnXHU4NzFDXHU2N0QxXHU3MUIxXHU2RTZGXHU3QzQzJyxcbiAgICBjX2xldHRlcjogJ1x1ODVDRFx1NzFDOFx1NkQ3N1x1NkUyRlx1NEZFMVx1N0I4QicsXG4gICAgY19qYW06ICdcdTY3OUNcdTU3MTJcdTc0MDlcdTc0ODNcdTY3OUNcdTkxQUMnLFxuICAgIGNfaWNlX2ZydWl0OiAnXHU5NkVBXHU4QzM3XHU1MUI3XHU4NUNGXHU5QkFFXHU2NzlDJyxcbiAgICBjX2ljZV9jcmF0ZTogJ1x1NTFCMFx1NTM5Rlx1OEQ4NVx1NTkyN1x1NjcyOFx1N0JCMScsXG4gICAgY19idW95X2dsYXNzOiAnXHU2RTJGXHU3MDYzXHU1NDM5XHU4OEZEXHU3M0JCXHU3NDgzJyxcbiAgICBjX2J1b3lfZXhwcmVzczogJ1x1OTZGN1x1NkUyRlx1NjAyNVx1NEVGNlx1OTBGNVx1ODg4QicsXG4gICAgY19iZWxsX2dsYXNzOiAnXHU5NDE4XHU1NzEyXHU1RjY5XHU3RTZBXHU3NDA5XHU3NDgzJyxcbiAgICBjX2JlbGxfZXhwcmVzczogJ1x1NjVFNVx1ODQzRFx1NTJBMFx1NjAyNVx1NEZFMVx1ODg4QicsXG4gICAgY19zcXVhbGxfY2xvY2tzOiAnXHU3MkMyXHU5OEE4XHU2RTJGXHU3Q0JFXHU1QkM2XHU1RUE3XHU5NDE4JyxcbiAgICBjX3NxdWFsbF9yZWxheTogJ1x1NTkxNlx1NkQ3N1x1NzFDOFx1NTg1NFx1NjNBNVx1NTI5Qlx1ODg4QicsXG4gICAgY19zcXVhbGxfcGxhbnRzOiAnXHU2RDc3XHU2RTJGXHU2RUFCXHU1QkE0XHU2RDNCXHU5QUQ0XHU3NkM2XHU2ODNEJyxcbiAgICBjX25pZ2h0X3JlbGF5OiAnXHU1OTFDXHU3MUM4XHU5NkQ5XHU3QUQ5XHU2M0E1XHU1MjlCXHU5MEY1XHU0RUY2JyxcbiAgICBjX25pZ2h0X2Nsb2NrczogJ1x1NjYxRlx1NTkxQ1x1NjFGN1x1OTMzNlx1NjcyOFx1NzZEMicsXG4gICAgY19uaWdodF9wbGFudHM6ICdcdTU5MUNcdTU3MTJcdTg2MkRcdTgyQjFcdTc2QzZcdTY4M0QnLFxuICAgIGNfcmlkZ2VfcGxhbnRzOiAnXHU5NkVBXHU1REJBXHU2Njk2XHU2OERBXHU1RTdDXHU4MkQ3XHU3NkM2XHU2ODNEJyxcbiAgICBjX3JpZGdlX2NoaWxsZWQ6ICdcdTUxQjBcdTgxMEFcdTY5NzVcdTlCQUVcdTUxQjdcdTkzQzhcdTY3OUNcdTdDNDMnLFxuICAgIGNfcmlkZ2VfcmVsYXk6ICdcdTVCRDJcdTVEQkFcdTRFMDlcdTZCQjVcdTYzQTVcdTUyOUJcdTVDMDhcdTRFRjYnLFxuICAgIGNfY2xpZmZfc2xpbmdfY2xvY2tzOiAnXHU2MUY4XHU1RDE2XHU1NDBBXHU2MzlCXHU1ODMxXHU2NjQyXHU5NDE4XHU3QkIxJyxcbiAgICBjX2NsaWZmX3NsaW5nX2hlYXZ5OiAnXHU2MUY4XHU1RDE2XHU1N0NFXHU1NDBBXHU2MzlCXHU5MUNEXHU2NzI4XHU3QkIxJyxcbiAgICBjX2NsaWZmX3NsaW5nX3JlbGF5OiAnXHU1RDE2XHU1N0NFXHU1NDBBXHU2MzlCXHU2M0E1XHU1MjlCXHU1QzA4XHU0RUY2JyxcbiAgfSxcbiAgcnVsZXM6IHtcbiAgICBmcmFnaWxlOiAnXHU2NjEzXHU3ODhFXHU1RTczXHU3QTY5JyxcbiAgICB3YXJtOiAnXHU5NjUwXHU2NjQyXHU0RkREXHU2RUFCJyxcbiAgICByYWluOiAnXHU5NjMyXHU5NkU4XHU1MzA1XHU4OEY5JyxcbiAgICBvdmVyc2l6ZTogJ1x1OEQ4NVx1NTkyN1x1NTMwNVx1ODhGOScsXG4gICAgZnJhZ2lsZV9nbGFzczogJ1x1NjYxM1x1Nzg4RVx1NzNCQlx1NzQ4MycsXG4gICAgY2hpbGxlZF9mcnVpdDogJ1x1NTFCN1x1ODVDRlx1OUJBRVx1Njc5QycsXG4gICAgZXhwcmVzc19zYXRjaGVsOiAnXHU2MDI1XHU0RUY2XHU5MEY1XHU4ODhCJyxcbiAgICBsaXZpbmdfcGxhbnRzOiAnXHU2RDNCXHU5QUQ0XHU3NkM2XHU2ODNEJyxcbiAgICBmcmFnaWxlX2Nsb2NrczogJ1x1N0NCRVx1NUJDNlx1OTQxOFx1OTMzNicsXG4gICAgcmVsYXlfY2FyZ286ICdcdTYzQTVcdTUyOUJcdTkwRjVcdTRFRjYnLFxuICB9LFxuICBydWxlU2hvcnRIZWxwOiB7XG4gICAgZnJhZ2lsZTogJ1x1NjYxM1x1Nzg4RVx1NUU3M1x1N0E2OVx1RkYxQVx1OTA3Rlx1NTE0RFx1NzhCMFx1NjQ5RVx1NTg1NFx1NTNGMCcsXG4gICAgd2FybTogJ1x1OTY1MFx1NjY0Mlx1NEZERFx1NkVBQlx1RkYxQVx1OTgwNlx1OThBOFx1NTJBMFx1OTAxRlx1NzZFMVx1NUZFQlx1OTAwMVx1OTA1NCcsXG4gICAgcmFpbjogJ1x1OTYzMlx1OTZFOFx1NTMwNVx1ODhGOVx1RkYxQVx1N0U1RVx1OTU4Qlx1NzBDRlx1OTZGMlx1OTZFOFx1NTM0MCcsXG4gICAgb3ZlcnNpemU6ICdcdThEODVcdTU5MjdcdTUzMDVcdTg4RjlcdUZGMUFcdThGNDlcdTU0MTFcdTYxNjNcdTYwMjdcdThGMDNcdTkxQ0RcdUZGMENcdTYzRDBcdTY1RTlcdThGNDlcdTVGNEUnLFxuICAgIGZyYWdpbGVfZ2xhc3M6ICdcdTY2MTNcdTc4OEVcdTczQkJcdTc0ODNcdUZGMUFcdTZFMUJcdTkwMUZcdTdERTlcdTk2NERcdTZDQ0FcdTZFMkZcdTYyNERcdTRFMERcdTUzRDdcdTY0MEQnLFxuICAgIGNoaWxsZWRfZnJ1aXQ6ICdcdTUxQjdcdTg1Q0ZcdTlCQUVcdTY3OUNcdUZGMUFcdTk2NDRcdTUwMTJcdTY1NzhcdThBMDhcdTY2NDJcdUZGMENcdTYwMjVcdTUxQ0RcdTUxQjdcdTUyOTFcdTUzRUZcdTg4RENcdTUxNDUnLFxuICAgIGV4cHJlc3Nfc2F0Y2hlbDogJ1x1NjAyNVx1NEVGNlx1OTBGNVx1ODg4Qlx1RkYxQVx1NTU4NFx1NzUyOFx1OTgwNlx1OThBOFx1ODIwN1x1NEUwQVx1NTM0N1x1NzRCMFx1NEVBQlx1NjM3N1x1NUY5MVx1NTJBMFx1NTIwNicsXG4gICAgbGl2aW5nX3BsYW50czogJ1x1NkQzQlx1OUFENFx1NzZDNlx1NjgzRFx1RkYxQVx1OTA2MFx1OTZFMlx1NEY0RVx1NkVBQlx1NUJEMlx1NTM0MFx1RkYwQ1x1OTc2MFx1OEZEMVx1NjY5Nlx1NkQ0MVx1NzA2Qlx1NzZDNlx1NTNFRlx1OEI3N1x1NkVBQlx1NTZERVx1ODg0MCcsXG4gICAgZnJhZ2lsZV9jbG9ja3M6ICdcdTdDQkVcdTVCQzZcdTk0MThcdTkzMzZcdUZGMUFcdTkxQ0RcdTY0NTRcdTg0NTdcdTk2NzhcdTYyMTZcdTc4QjBcdTY0OUVcdTc2ODZcdTY3MDNcdTUzRDdcdTY0MERcdUZGMENcdTdERTlcdTYxNjJcdThGMTVcdTg0M0RcdTUyQTBcdTUyMDYnLFxuICAgIHJlbGF5X2NhcmdvOiAnXHU2M0E1XHU1MjlCXHU5MEY1XHU0RUY2XHVGRjFBXHU5NzAwXHU0RjlEXHU1RThGXHU1QjhDXHU2MjEwXHU1MTY5XHU4NjU1XHU0RTJEXHU3RTdDXHU2M0E1XHU1MjlCXHU3QUQ5XHU1MThEXHU5MDAxXHU5MDU0XHU3RDQyXHU5RURFJyxcbiAgfSxcbiAgZ29hbHM6IHtcbiAgICBtaW50OiAnXHU1QjhDXHU1OTdEIFx1MjI2NTkyJScsXG4gICAgc3dpZnQ6ICdcdTc1QkVcdTkwMUYgLyBcdTYzNzdcdTVGOTEnLFxuICAgIGJ1bGxzZXllOiAnXHU3Q0JFXHU2RTk2XHU4NDU3XHU5Njc4JyxcbiAgfSxcbiAgbG9hZG91dHM6IHtcbiAgICBjdXNoaW9uOiB7IG5hbWU6ICdcdTdGOEFcdTZCREJcdTkwN0ZcdTk3MDcnLCBkZXNjOiAnXHU3OEIwXHU2NDlFXHU2RTFCXHU1MzRBXHUzMEZCXHU2N0Q0XHU5ODA2XHU2Q0NBXHU2RTJGJyB9LFxuICAgIHR1cmJvOiB7IG5hbWU6ICdcdTk2RDlcdTg0NDlcdTZFMjZcdThGMkEnLCBkZXNjOiAnXHU1MkEwXHU5MDFGXHU2NkY0XHU1RkVCXHUzMEZCXHU1MTQ1XHU4MEZEXHU2M0QwXHU1MzQ3JyB9LFxuICAgIGNhbm9weTogeyBuYW1lOiAnXHU5NjMyXHU5NkU4XHU1OTI5XHU1RTU1JywgZGVzYzogJ1x1OTZFOFx1OTZGMlx1NkUxQlx1NTBCN1x1MzBGQlx1NEZERFx1NkVBQlx1NUVGNlx1OTU3NycgfSxcbiAgfSxcbiAgcGlja3Vwczoge1xuICAgIHdpbmRfdG9rZW46IHsgbmFtZTogJ1x1OThBOFx1NEU0Qlx1NUZCRFx1N0FFMCcsIGRlc2M6ICdcdTg4RENcdTZFRkZcdTUyQTBcdTkwMUZcdTRFMjZcdTczNzJcdTVGOTdcdTk4MDZcdTk4QThcdTUyQTBcdTkwMUYnIH0sXG4gICAgcmVwYWlyX3BhdGNoOiB7IG5hbWU6ICdcdTRGRUVcdTg4RENcdThDQkNcdTcyNDcnLCBkZXNjOiAnXHU1NkRFXHU1RkE5XHU1MzA1XHU4OEY5XHU1QjhDXHU1OTdEXHU1RUE2ICszMCUnIH0sXG4gICAgZnJvc3RfY2hhcm06IHsgbmFtZTogJ1x1NTFCMFx1OTcxQ1x1OEI3N1x1N0IyNicsIGRlc2M6ICdcdTYyQjVcdTc5QTZcdTVCRDJcdTk4QThcdTk2NjNcdTk4QThcdTRFMjZcdTZFMUJcdTdERTlcdTUxQjdcdTg1Q0ZcdTUwMTJcdTY1NzgnIH0sXG4gICAgY29vbGluZ19wYWNrOiB7IG5hbWU6ICdcdTYwMjVcdTUxQ0RcdTUxQjdcdTUyOTEnLCBkZXNjOiAnXHU4OERDXHU1MTQ1XHU1MUI3XHU5M0M4XHU1MUI3XHU4NUNGXHU2NjQyXHU5NTkzXHU0RTI2XHU5Njk0XHU3RDU1XHU1QkQyXHU5OEE4JyB9LFxuICB9LFxuICBib2FyZFRpdGxlOiAnXHU2RDNFXHU5MDAxXHU1OUQ0XHU4QTE3XHU2NzdGJyxcbiAgcm91dGVTZWxlY3RMYWJlbDogJ1x1OTA3OFx1NjRDN1x1ODIyQVx1N0REQVx1RkYwOFx1NjI0MFx1NjcwOVx1NjVCMFx1ODIyQVx1N0REQVx1NzY4Nlx1NTNFRlx1NzZGNFx1NjNBNVx1OEQ3N1x1OThEQlx1N0RGNFx1N0ZEMlx1RkYwOScsXG4gIGNvbnRyYWN0U2VsZWN0UHJvbXB0OiAnXHU5MDc4XHU2NEM3IDFcdTIwMTMzIFx1NEVGNlx1NTMwNVx1ODhGOScsXG4gIHNlbGVjdGVkQ291bnQ6IChuLCBtYXgpID0+IGBcdTVERjJcdTkwNzggJHtufSAvICR7bWF4fWAsXG4gIGxvYWRvdXRTZWxlY3RMYWJlbDogJ1x1OThEQlx1ODI0N1x1ODhERFx1NTA5OVx1RkYwOFx1OTA3OCAxIFx1OTgwNVx1RkYwOScsXG4gIGJhY2tCdG46ICdcdThGRDRcdTU2REUnLFxuICBsYXVuY2hCdG46ICdcdTUxRkFcdTc2N0NcdThENzdcdTk4REInLFxuICBodWRQaWNrdXBQcmVmaXg6ICdcdTUzRDZcdTRFRjZcdUZGMUEnLFxuICBodWRQaWNrdXBUYXJnZXQ6IChpc2wpID0+IGAke2lzbH0gXHU1M0Q2XHU0RUY2YCxcbiAgaHVkUmVsYXlUYXJnZXQ6IChzdGVwLCB0b3RhbCwgaXNsKSA9PiBgXHU2M0E1XHU1MjlCICR7c3RlcH0vJHt0b3RhbH1cdUZGMUEke2lzbH1gLFxuICBodWREZWxpdmVyeVRhcmdldDogKGlzbCkgPT4gYCR7aXNsfSBcdTZEM0VcdTkwMDFgLFxuICBodWREb25lOiAnXHU1QjhDXHU2MjEwJyxcbiAgaHVkQWx0VXA6IChtKSA9PiBgXHUyNUIyIFx1NEUwQVx1NTM0NyAke219bWAsXG4gIGh1ZEFsdERvd246IChtKSA9PiBgXHUyNUJDIFx1NEUwQlx1OTY0RCAke219bWAsXG4gIGh1ZEFsdExldmVsOiAnXHUyNUNGIFx1NkMzNFx1NUU3MycsXG4gIGh1ZFNjb3JlQXJpYTogJ1x1NzZFRVx1NTI0RFx1NTIwNlx1NjU3OCcsXG4gIGh1ZEJvb3N0QXJpYTogJ1x1NTY3NFx1NUMwNFx1ODBGRFx1OTFDRicsXG4gIHdlYXRoZXJDaGlwczoge1xuICAgIGNyb3Nzd2luZDogJ1x1NTA3NFx1OThBOCcsXG4gICAgY29sZDogJ1x1NEY0RVx1NkVBQicsXG4gICAgd2FybTogJ1x1NjY5Nlx1NkQ0MScsXG4gICAgcmFpbjogJ1x1OTZFOFx1NTM0MCcsXG4gICAgc3Rvcm06ICdcdTk2RjdcdTY2QjQnLFxuICAgIG5pZ2h0OiAnXHU1OTFDXHU3MUM4JyxcbiAgICBzbGluZzogJ1x1NTQwQVx1NjM5QicsXG4gICAgcmVsYXk6IChzdGVwLCB0b3RhbCkgPT4gYFx1NjNBNVx1NTI5QiAke3N0ZXB9LyR7dG90YWx9YCxcbiAgfSxcbiAgcGF1c2VUaXRsZTogJ1x1ODIyQVx1N0EwQlx1NjZBQlx1NTA1QycsXG4gIHJlc3VtZUJ0bjogJ1x1N0U3Q1x1N0U4Q1x1OThEQlx1ODg0QycsXG4gIHJlY292ZXJCdG46ICdcdTVCODlcdTUxNjhcdTU2REVcdTZCNjMgKFIpJyxcbiAgc291bmRPbkxhYmVsOiAnXHU5N0YzXHU2NTQ4XHVGRjFBXHU5NThCXHU1NTVGJyxcbiAgc291bmRPZmZMYWJlbDogJ1x1OTdGM1x1NjU0OFx1RkYxQVx1OTc1Q1x1OTdGMycsXG4gIGJhY2tUaXRsZUJ0bjogJ1x1OEZENFx1NTZERVx1NEUzQlx1NzU2Qlx1OTc2MicsXG4gIGhlbHBUaXRsZTogJ1x1OThEQlx1ODg0Q1x1NjRDRFx1NEY1Q1x1OEFBQVx1NjYwRScsXG4gIGNsb3NlQXJpYTogJ1x1OTVEQ1x1OTU4OVx1ODk5Nlx1N0E5NycsXG4gIGhlbHBLZXlib2FyZFRpdGxlOiAnXHU5Mzc1XHU3NkU0XHU2NENEXHU0RjVDJyxcbiAgaGVscFN0ZWVyOiAnXHU4RjQ5XHU1NDExXHU4MjA3XHU2M0E4XHU5MDMyJyxcbiAgaGVscFN0ZWVyS2V5OiAnV0FTRCAvIFx1NjVCOVx1NTQxMVx1OTM3NScsXG4gIGhlbHBDbGltYjogJ1x1NzIyQ1x1NTM0N1x1OUFEOFx1NUVBNicsXG4gIGhlbHBEZXNjZW5kOiAnXHU0RTBCXHU5NjREXHU5QUQ4XHU1RUE2JyxcbiAgaGVscEJvb3N0OiAnXHU1Njc0XHU1QzA0XHU1MkEwXHU5MDFGJyxcbiAgaGVscFJlY292ZXI6ICdcdTVCODlcdTUxNjhcdTU2REVcdTZCNjMnLFxuICBoZWxwUGF1c2U6ICdcdTY2QUJcdTUwNUNcdTkwNzhcdTU1QUUnLFxuICBoZWxwVG91Y2hUaXRsZTogJ1x1ODlGOFx1NjNBN1x1NjRDRFx1NEY1QycsXG4gIGhlbHBUb3VjaERlc2M6ICdcdTVERTZcdTRFMEJcdTY1QjlcdTU0MTFcdTkzNzVcdThGNDlcdTU0MTFcdTYzQThcdTkwMzJcdUZGMENcdTUzRjNcdTRFMEJcdTYzMDlcdTkzNzVcdTcyMkNcdTUzNDdcdTMwMDFcdTRFMEJcdTk2NERcdTgyMDdcdTUyQTBcdTkwMUZcdUZGMUJcdTUzRjNcdTRFMEFcdTg5RDJcdTUzRUZcdTY2QUJcdTUwNUNcdTMwMDFcdTUyMDdcdTYzREJcdThBOUVcdThBMDBcdTgyMDdcdTk3RjNcdTY1NDhcdTMwMDInLFxuICBoZWxwQ2FyZ29UaXRsZTogJ1x1NTMwNVx1ODhGOVx1N0EyRVx1OTg1RScsXG4gIGhlbHBQaWNrdXBUaXRsZTogJ1x1N0E3QVx1NEUyRFx1OTA1M1x1NTE3NycsXG4gIGhlbHBIYXphcmRUaXRsZTogJ1x1NTkyOVx1N0E3QVx1NzUxRlx1NjE0Qlx1ODIwN1x1ODIyQVx1OTA1M1x1NkE1Rlx1OTVEQycsXG4gIGhlbHBIYXphcmREZXNjOiAnXHU3NTU5XHU2MTBGXHU3MkMyXHU5OEE4XHU2RTJGXHU1RjM3XHU1MDc0XHU5OEE4XHU5OEE4XHU2QTE5XHUzMDAxXHU1OTFDXHU3MUM4XHU4MjJBXHU5MDUzXHU5MDIzXHU4Q0FCXHU3MUM4XHU5NTgwXHUzMDAxXHU1MUIwXHU4MTBBXHU2Njk2XHU2RDQxXHU3MDZCXHU3NkM2XHU4MjA3XHU1MUI3XHU1MjkxXHUzMDAxXHU0RUU1XHU1M0NBXHU2MUY4XHU1RDE2XHU1N0NFXHU1NDBBXHU2MzlCXHU4Q0E4XHU3QkIxXHU2NEZBXHU3NkVBXHUzMDAyJyxcbiAgaGVscE9rQnRuOiAnXHU3N0U1XHU5MDUzXHU0RTg2JyxcbiAgcmVzdWx0c1RpdGxlczogWydcdTk4MDZcdTUyMjlcdTkwMDFcdTkwNTRcdTUzMDVcdTg4RjlcdUZGMDEnLCAnXHU2RDNFXHU5MDAxXHU1NzEzXHU2RUZGXHU1QjhDXHU2MjEwXHVGRjAxJywgJ1x1NzM4Qlx1NzI0Q1x1OTZGMlx1NEUwQVx1OTBGNVx1NURFRVx1RkYwMSddLFxuICByZXNTY29yZUxibDogJ1x1NjcyQ1x1NkIyMVx1NUY5N1x1NTIwNicsXG4gIHJlc0NvbmRMYmw6ICdcdTUzMDVcdTg4RjlcdTVCOENcdTU5N0QnLFxuICByZXNBY2NMYmw6ICdcdTg0NTdcdTk2NzhcdTgyMDdcdTc2RUVcdTZBMTknLFxuICByZXNCZXN0Rm10OiAoc2NvcmUpID0+IGBcdTY3MDBcdTlBRDhcdTdEMDBcdTkzMDRcdUZGMUEke3Njb3JlfSBcdTUyMDZgLFxuICByZXNVbmxvY2tUaW1lVHJpYWw6ICdcdTVERjJcdTg5RTNcdTkzOTZcdTMwMENcdTk2NTBcdTY2NDJcdTYzMTFcdTYyMzBcdTMwMERcdTZBMjFcdTVGMEZcdUZGMDEnLFxuICByZXNVbmxvY2tSb3V0ZTogKHJvdXRlTmFtZSkgPT4gYFx1NURGMlx1ODlFM1x1OTM5Nlx1NkI2M1x1NUYwRlx1ODIyQVx1N0REQVx1MzAwQyR7cm91dGVOYW1lfVx1MzAwRFx1RkYwMWAsXG4gIHJlc1ByYWN0aWNlTm90ZTogJ1x1ODIyQVx1N0REQVx1N0RGNFx1N0ZEMlx1NUI4Q1x1NjIxMFx1RkYwMVx1NTNFRlx1OTZBOFx1NjY0Mlx1NTIwN1x1NjNEQlx1OENBOFx1NzI2OVx1ODIwN1x1NzZFRVx1NkExOVx1OTFDRFx1OThEQlx1MzAwMicsXG4gIHJlcGxheUJ0bjogJ1x1NTE4RFx1OThEQlx1NEUwMFx1OEQ5RicsXG4gIGhvbWVCdG46ICdcdTRFM0JcdTc1NkJcdTk3NjInLFxuICB0b3VjaExhYmVsczogeyB1cDogJ1x1NEUwQVx1NTM0NycsIGRvd246ICdcdTRFMEJcdTk2NEQnLCBib29zdDogJ1x1NTJBMFx1OTAxRicsIHJlc2V0OiAnXHU1NkRFXHU2QjYzJyB9LFxuICB0b2FzdHM6IHtcbiAgICBzdGFydFBpY2t1cDogJ1x1OThEQlx1NUY4MFx1OTFEMVx1ODI3Mlx1NTNENlx1NEVGNlx1NzRCMFx1OTgxOFx1NTNENlx1NTMwNVx1ODhGOVx1RkYwMScsXG4gICAgcmVjb3ZlcmVkOiAnXHU1REYyXHU1Qjg5XHU1MTY4XHU1NkRFXHU2QjYzXHU4MjJBXHU1NDExJyxcbiAgICBzaG9ydGN1dFdpbmQ6ICdcdTk4MDZcdTk4QThcdTYzNzdcdTVGOTFcdTUyQTBcdTkwMUZcdUZGMDEnLFxuICAgIHVwZHJhZnRCb29zdDogJ1x1NEUwQVx1NTM0N1x1NkMyM1x1NkQ0MVx1NzRCMFx1NjNBOFx1OTAzMlx1RkYwMScsXG4gICAgZnJvc3RHdXN0SGl0OiAnXHU5MDZEXHU5MDQ3XHU1MUIwXHU5NzI3XHU5NjYzXHU5OEE4XHVGRjAxJyxcbiAgICBmcm9zdFNoaWVsZGVkOiAnXHU4Qjc3XHU3QjI2XHU2NENCXHU0RTBCXHU1QkQyXHU5OEE4XHVGRjAxJyxcbiAgICBzdG9ybVB1c2g6ICdcdTk2RjdcdTk2RjJcdTZDMjNcdTZENDFcdTYzQThcdTY0RTBcdUZGMENcdTdBNjlcdTRGNEZcdTgyMkFcdTU0MTFcdUZGMDEnLFxuICAgIGNyb3Nzd2luZERvY2s6ICdcdTVGMzdcdTUwNzRcdTk4QThcdTkwMzJcdTU4MzRcdUZGMDFcdThGQ0VcdTk4QThcdTRGRUVcdTZCNjNcdTRFMjZcdTdBNjlcdTVCOUFcdTVDMERcdTZFOTZcdTZDQ0FcdTRGNEQnLFxuICAgIGJlYWNvbkxpdDogKGlkeCwgdG90YWwpID0+IGBcdTU5MUNcdTcxQzhcdTgyMkFcdTZBMTkgJHtpZHh9LyR7dG90YWx9IFx1OUVERVx1NEVBRVx1RkYwMVx1OTgwNlx1OThBOFx1NjNBOFx1OTAzMmAsXG4gICAgd2FybVpvbmVSZXN0b3Jpbmc6ICdcdTkwMzJcdTUxNjVcdTY2OTZcdTZENDFcdTUzNDBcdUZGMUFcdThCNzdcdTZFQUJcdTU2REVcdTVGQTlcdTc2QzZcdTY4M0RcdTcyQzBcdTYxNEInLFxuICAgIGNvbGRQbGFudFdhcm46ICdcdTRGNEVcdTZFQUJcdTVCRDJcdTUzNDBcdUZGMDFcdTZEM0JcdTlBRDRcdTc2QzZcdTY4M0RcdTZCNjNcdTU3MjhcdTUzRDdcdTVCRDInLFxuICAgIGtpdGVCdW1wOiAnXHU2NDlFXHU1MjMwXHU5NjYzXHU5OEE4XHU5OEE4XHU3QjhGXHVGRjAxJyxcbiAgICBkcm9uZUJ1bXA6ICdcdTY0OUVcdTUyMzBcdTU5MzFcdTYzQTdcdTcxMjFcdTRFQkFcdTZBNUZcdUZGMDEnLFxuICAgIGZyYWdpbGVCdW1wOiAnXHU1MzA1XHU4OEY5XHU3OEIwXHU2NDlFXHVGRjAxXHU4QUNCXHU1RTczXHU3QTY5XHU5OERCXHU4ODRDJyxcbiAgICBnbGFzc0Zhc3RBcHByb2FjaDogJ1x1NjYxM1x1Nzg4RVx1NzNCQlx1NzQ4M1x1OTAzMlx1NTgzNFx1NTkyQVx1NUZFQlx1RkYwMVx1OEFDQlx1NkUxQlx1OTAxRlx1N0RFOVx1OTY0RCcsXG4gICAgY2xvY2tIYXJkTGFuZGluZzogJ1x1ODQ1N1x1OTY3OFx1OTA0RVx1NzMxQlx1RkYwMVx1N0NCRVx1NUJDNlx1OTQxOFx1OTMzNlx1NTNEN1x1NjQwRCcsXG4gICAgY2xvY2tTbW9vdGhMYW5kaW5nOiAocHRzKSA9PiBgXHU4RjE1XHU2N0Q0XHU3Q0JFXHU2RTk2XHU2Q0NBXHU2RTJGXHVGRjAxXHU5NDE4XHU5MzM2XHU1MkEwXHU1MjA2ICske3B0c31gLFxuICAgIHJhaW5XZXQ6ICdcdTk2MzJcdTk2RThcdTUzMDVcdTg4RjlcdTZEQ0JcdTZGRDVcdTRFMkRcdUZGMDFcdTVGRUJcdTdFNUVcdTk1OEJcdTk2RThcdTk2RjInLFxuICAgIGNoaWxsZWRMb3c6ICdcdTUxQjdcdTg1Q0ZcdTlCQUVcdTY3OUNcdTVGRUJcdTkwMDBcdTUxQjBcdTRFODZcdUZGMDEnLFxuICAgIHBpY2tlZFVwOiAoZGVzdCkgPT4gYFx1NURGMlx1NTNENlx1NEVGNlx1RkYwMVx1OThEQlx1NUY4MCAke2Rlc3R9YCxcbiAgICBwaWNrZWRVcFNsaW5nOiAoZGVzdCkgPT4gYFx1NURGMlx1NTQwQVx1NjM5Qlx1OTFDRFx1N0JCMVx1RkYwMVx1N0E2OVx1NEY0Rlx1NjRGQVx1NzZFQVx1OThEQlx1NUY4MCAke2Rlc3R9YCxcbiAgICBwaWNrZWRVcFJlbGF5OiAoc3RlcCwgdG90YWwsIGRlc3QpID0+IGBcdTVERjJcdTUzRDZcdTYzQTVcdTUyOUJcdTRFRjZcdUZGMDFcdTdCMkMgJHtzdGVwfS8ke3RvdGFsfSBcdTdBRDlcdUZGMUEke2Rlc3R9YCxcbiAgICByZWxheUhhbmRvZmY6IChkb25lLCB0b3RhbCwgbmV4dERlc3QpID0+IGBcdTYzQTVcdTUyOUJcdTdBRDkgJHtkb25lfS8ke3RvdGFsfSBcdTRFQTRcdTYzQTVcdTVCOENcdTYyMTBcdUZGMDFcdTk4REJcdTVGODAgJHtuZXh0RGVzdH1gLFxuICAgIHBlcmZlY3RMYW5kOiAocHRzKSA9PiBgXHU1QjhDXHU3RjhFXHU4NDU3XHU5Njc4ICske3B0c31gLFxuICAgIGRlbGl2ZXJlZDogKHB0cykgPT4gYFx1NjIxMFx1NTI5Rlx1NkQzRVx1OTAwMSArJHtwdHN9YCxcbiAgICBleHByZXNzQm9udXM6IChib251cykgPT4gYFx1NzVCRVx1OTAxRlx1NjM3N1x1NUY5MVx1NTJBMFx1NTIwNiArJHtib251c31gLFxuICAgIGdvYWxDb21wbGV0ZTogKGJvbnVzKSA9PiBgXHU5MDU0XHU2MjEwXHU2RDNFXHU5MDAxXHU3NkVFXHU2QTE5XHVGRjAxXHU5ODREXHU1OTE2ICske2JvbnVzfWAsXG4gICAgd2luZFRva2VuR290OiAnXHU5OEE4XHU0RTRCXHU1RkJEXHU3QUUwXHVGRjFBXHU5ODA2XHU5OEE4XHU1MkEwXHU5MDFGXHVGRjAxJyxcbiAgICByZXBhaXJQYXRjaEdvdDogJ1x1NEZFRVx1ODhEQ1x1OENCQ1x1NzI0N1x1RkYxQVx1NUI4Q1x1NTk3RFx1NUVBNiArMzAlJyxcbiAgICBmcm9zdENoYXJtR290OiAnXHU1MUIwXHU5NzFDXHU4Qjc3XHU3QjI2XHVGRjFBXHU2Mjk3XHU1QkQyXHU4MjA3XHU0RkREXHU5QkFFXHVGRjAxJyxcbiAgICBjb29saW5nUGFja0dvdDogJ1x1NjAyNVx1NTFDRFx1NTFCN1x1NTI5MVx1RkYxQVx1NTFCN1x1OTNDOFx1N0U4Q1x1NTFCN1x1RkYwMScsXG4gIH0sXG59O1xuXG5jb25zdCBFTjogU3RyaW5ncyA9IHtcbiAgcGFnZVRpdGxlOiAnQ2xvdWQgUG9zdCcsXG4gIGdhbWVUaXRsZTogJ0Nsb3VkIFBvc3QnLFxuICBnYW1lU3VidGl0bGU6ICdTa3kgSXNsYW5kIENvdXJpZXInLFxuICBiZXN0TGFiZWw6ICdCZXN0JyxcbiAgaGVscEJ0bjogJ0hlbHAnLFxuICBoZWxwQXJpYTogJ0ZsaWdodCBDb250cm9scyAmIEhlbHAnLFxuICBtdXRlQXJpYTogJ1RvZ2dsZSBBdWRpbycsXG4gIGxhbmdBcmlhOiAnU3dpdGNoIExhbmd1YWdlIENoaW5lc2Ugb3IgRW5nbGlzaCcsXG4gIHBhdXNlQXJpYTogJ1BhdXNlIE1lbnUnLFxuICBzdGFydEJ0bjogJ1Rha2UgT2ZmJyxcbiAgbW9kZXM6IHtcbiAgICBmcmVlOiAnRnJlZSBGbGlnaHQnLFxuICAgIGRhaWx5OiAnRGFpbHkgUm91dGUnLFxuICAgIHRpbWV0cmlhbDogJ1RpbWUgVHJpYWwnLFxuICAgIHByYWN0aWNlOiAnUHJhY3RpY2UnLFxuICB9LFxuICByb3V0ZXM6IHtcbiAgICBjbGFzc2ljOiAnQ2xhc3NpYyBJc2xlcycsXG4gICAgaWNlbWlzdDogJ0ljZS1NaXN0IEdvcmdlJyxcbiAgICB0aHVuZGVyYnVveTogJ1RodW5kZXIgQnVveSBIYXJib3InLFxuICAgIHN1bnNldGJlbGw6ICdTdW5zZXQgQmVsbCBHYXJkZW5zJyxcbiAgICBvdXRlcnNxdWFsbDogJ091dGVyIFNxdWFsbCBIYXJib3InLFxuICAgIG5pZ2h0bGFudGVybjogJ05pZ2h0IExhbnRlcm4gUm91dGUnLFxuICAgIGZyb3plbnJpZGdlOiAnRnJvemVuIFJpZGdlIENvbGQgQ2hhaW4nLFxuICAgIGNsaWZmY2l0eTogJ0NsaWZmc2lkZSBDaXR5IFNsaW5nIExpZnQnLFxuICB9LFxuICByb3V0ZVByYWN0aWNlVGFnOiAnUHJhY3RpY2UnLFxuICByb3V0ZVVubG9ja2VkVGFnOiAnVW5sb2NrZWQnLFxuICByb3V0ZU9wZW5UYWc6ICdPcGVuJyxcbiAgaXNsYW5kczoge1xuICAgIHdpbmRtaWxsOiAnV2luZG1pbGwgVGVycmFjZXMnLFxuICAgIGdyZWVuaG91c2U6ICdHcmVlbmhvdXNlIE9yY2hhcmRzJyxcbiAgICBoYXJib3I6ICdCbHVlIExhbnRlcm4gSGFyYm9yJyxcbiAgICBpY2VtaXN0OiAnSWNlLU1pc3QgR29yZ2UnLFxuICAgIHRodW5kZXJidW95OiAnVGh1bmRlciBCdW95IEhhcmJvcicsXG4gICAgc3Vuc2V0YmVsbDogJ1N1bnNldCBCZWxsIEdhcmRlbnMnLFxuICAgIG91dGVyc3F1YWxsOiAnT3V0ZXIgU3F1YWxsIEhhcmJvcicsXG4gICAgbmlnaHRsYW50ZXJuOiAnTmlnaHQgTGFudGVybiBSb3V0ZScsXG4gICAgZnJvemVucmlkZ2U6ICdGcm96ZW4gUmlkZ2UnLFxuICAgIGNsaWZmY2l0eTogJ0NsaWZmc2lkZSBDaXR5JyxcbiAgfSxcbiAgY29udHJhY3RzOiB7XG4gICAgY190ZWFjdXA6ICdHbGF6ZWQgVGVhIFNldCcsXG4gICAgY19iZW50bzogJ0NpdHJ1cyBXYXJtIEJlbnRvJyxcbiAgICBjX2xldHRlcjogJ0hhcmJvciBQb3N0IExldHRlcnMnLFxuICAgIGNfamFtOiAnT3JjaGFyZCBHbGFzcyBKYW0nLFxuICAgIGNfaWNlX2ZydWl0OiAnR29yZ2UgQ2hpbGxlZCBGcnVpdCcsXG4gICAgY19pY2VfY3JhdGU6ICdHbGFjaWVyIE92ZXJzaXplIENyYXRlJyxcbiAgICBjX2J1b3lfZ2xhc3M6ICdIYXJib3IgQmxvd24gR2xhc3MnLFxuICAgIGNfYnVveV9leHByZXNzOiAnU3Rvcm0gRXhwcmVzcyBTYXRjaGVsJyxcbiAgICBjX2JlbGxfZ2xhc3M6ICdCZWxsIFBhaW50ZWQgR2xhc3MnLFxuICAgIGNfYmVsbF9leHByZXNzOiAnU3Vuc2V0IEV4cHJlc3MgTWFpbCcsXG4gICAgY19zcXVhbGxfY2xvY2tzOiAnU3F1YWxsIEhhcmJvciBNYW50ZWwgQ2xvY2snLFxuICAgIGNfc3F1YWxsX3JlbGF5OiAnQnJlYWt3YXRlciBSZWxheSBQb3VjaCcsXG4gICAgY19zcXVhbGxfcGxhbnRzOiAnSGFyYm9yIFBvdHRlZCBDaXRydXMnLFxuICAgIGNfbmlnaHRfcmVsYXk6ICdMYW50ZXJuIFR3aW4tUmVsYXkgUG9zdCcsXG4gICAgY19uaWdodF9jbG9ja3M6ICdUd2lsaWdodCBQb2NrZXQgQ2hyb25vbWV0ZXInLFxuICAgIGNfbmlnaHRfcGxhbnRzOiAnTmlnaHQtQmxvb20gT3JjaGlkcycsXG4gICAgY19yaWRnZV9wbGFudHM6ICdBbHBpbmUgV2FybWhvdXNlIFNwcm91dHMnLFxuICAgIGNfcmlkZ2VfY2hpbGxlZDogJ1JpZGdlIENyeW8tQ2hhaW4gQmVycmllcycsXG4gICAgY19yaWRnZV9yZWxheTogJ0dsYWNpZXIgUmVsYXkgRGlzcGF0Y2gnLFxuICAgIGNfY2xpZmZfc2xpbmdfY2xvY2tzOiAnU2xpbmctTGlmdCBCZWxmcnkgQ2xvY2snLFxuICAgIGNfY2xpZmZfc2xpbmdfaGVhdnk6ICdDbGlmZnNpZGUgQ3JhbmUgVGltYmVyIENyYXRlJyxcbiAgICBjX2NsaWZmX3NsaW5nX3JlbGF5OiAnU2xpbmctTGlmdCBSZWxheSBDYXJnbycsXG4gIH0sXG4gIHJ1bGVzOiB7XG4gICAgZnJhZ2lsZTogJ0ZyYWdpbGUnLFxuICAgIHdhcm06ICdLZWVwIFdhcm0nLFxuICAgIHJhaW46ICdSYWlucHJvb2YnLFxuICAgIG92ZXJzaXplOiAnT3ZlcnNpemUnLFxuICAgIGZyYWdpbGVfZ2xhc3M6ICdGcmFnaWxlIEdsYXNzJyxcbiAgICBjaGlsbGVkX2ZydWl0OiAnQ2hpbGxlZCBGcnVpdCcsXG4gICAgZXhwcmVzc19zYXRjaGVsOiAnRXhwcmVzcyBTYXRjaGVsJyxcbiAgICBsaXZpbmdfcGxhbnRzOiAnTGl2aW5nIFBsYW50cycsXG4gICAgZnJhZ2lsZV9jbG9ja3M6ICdGcmFnaWxlIENsb2NrcycsXG4gICAgcmVsYXlfY2FyZ286ICdSZWxheSBDYXJnbycsXG4gIH0sXG4gIHJ1bGVTaG9ydEhlbHA6IHtcbiAgICBmcmFnaWxlOiAnRnJhZ2lsZTogQXZvaWQgYnVtcGluZyB0b3dlcnMnLFxuICAgIHdhcm06ICdLZWVwIFdhcm06IFJpZGUgdGFpbHdpbmRzIHRvIGRlbGl2ZXIgaG90JyxcbiAgICByYWluOiAnUmFpbnByb29mOiBTdGVlciBjbGVhciBvZiByYWluIGNsb3VkcycsXG4gICAgb3ZlcnNpemU6ICdPdmVyc2l6ZTogSGVhdmllciB0dXJuIGluZXJ0aWEgXHUyMDE0IGJhbmsgZWFybHknLFxuICAgIGZyYWdpbGVfZ2xhc3M6ICdGcmFnaWxlIEdsYXNzOiBTbG93IGdlbnRsZSBsYW5kaW5nIGFwcHJvYWNoJyxcbiAgICBjaGlsbGVkX2ZydWl0OiAnQ2hpbGxlZCBGcnVpdDogQ291bnRkb3duIHRpbWVyOyBDb29saW5nL0Zyb3N0IHNsb3dzIGl0JyxcbiAgICBleHByZXNzX3NhdGNoZWw6ICdFeHByZXNzIFNhdGNoZWw6IFNob3J0Y3V0ICYgdXBkcmFmdCBib251cycsXG4gICAgbGl2aW5nX3BsYW50czogJ0xpdmluZyBQbGFudHM6IEF2b2lkIGNvbGQgem9uZXM7IHdhcm0gYnJhemllcnMgaGVhbCBjb25kaXRpb24nLFxuICAgIGZyYWdpbGVfY2xvY2tzOiAnRnJhZ2lsZSBDbG9ja3M6IEhhcmQgbGFuZGluZ3MgJiBidW1wcyBkYW1hZ2U7IHNvZnQgZG9jayByZXdhcmRzIGJvbnVzJyxcbiAgICByZWxheV9jYXJnbzogJ1JlbGF5IENhcmdvOiBDb21wbGV0ZSAyIG1hbmRhdG9yeSByZWxheSBoYW5kb2ZmcyBiZWZvcmUgZmluYWwgZHJvcCcsXG4gIH0sXG4gIGdvYWxzOiB7XG4gICAgbWludDogJ0NvbmQgXHUyMjY1OTIlJyxcbiAgICBzd2lmdDogJ1N3aWZ0IFJ1bicsXG4gICAgYnVsbHNleWU6ICdCdWxsc2V5ZScsXG4gIH0sXG4gIGxvYWRvdXRzOiB7XG4gICAgY3VzaGlvbjogeyBuYW1lOiAnV29vbCBCdW1wZXInLCBkZXNjOiAnSGFsZiBidW1wIGRtZyBcdTAwQjcgU21vb3RoIGRvY2snIH0sXG4gICAgdHVyYm86IHsgbmFtZTogJ1R3aW4gVHVyYm8nLCBkZXNjOiAnRmFzdGVyIGJvb3N0IFx1MDBCNyBRdWljayByZWNoYXJnZScgfSxcbiAgICBjYW5vcHk6IHsgbmFtZTogJ1JhaW4gQ2Fub3B5JywgZGVzYzogJ1JhaW4gc2hpZWxkIFx1MDBCNyBMb25nZXIgd2FybXRoJyB9LFxuICB9LFxuICBwaWNrdXBzOiB7XG4gICAgd2luZF90b2tlbjogeyBuYW1lOiAnV2luZCBUb2tlbicsIGRlc2M6ICdGdWxsIGJvb3N0ICsgdGVtcG9yYXJ5IHRhaWx3aW5kIHNwZWVkJyB9LFxuICAgIHJlcGFpcl9wYXRjaDogeyBuYW1lOiAnUmVwYWlyIFBhdGNoJywgZGVzYzogJ1Jlc3RvcmVzICszMCUgY2FyZ28gaW50ZWdyaXR5JyB9LFxuICAgIGZyb3N0X2NoYXJtOiB7IG5hbWU6ICdGcm9zdCBDaGFybScsIGRlc2M6ICdCbG9ja3MgZnJvc3QgZ3VzdHMgJiBzbG93cyBjaGlsbCB0aW1lcicgfSxcbiAgICBjb29saW5nX3BhY2s6IHsgbmFtZTogJ0Nvb2xpbmcgUGFjaycsIGRlc2M6ICdSZWZpbGxzIGNvbGQtY2hhaW4gdGltZXIgJiBibG9ja3MgZnJvc3QnIH0sXG4gIH0sXG4gIGJvYXJkVGl0bGU6ICdEaXNwYXRjaCBCb2FyZCcsXG4gIHJvdXRlU2VsZWN0TGFiZWw6ICdTZWxlY3QgUm91dGUgKEFsbCBuZXcgcm91dGVzIG9wZW4gaW1tZWRpYXRlbHkpJyxcbiAgY29udHJhY3RTZWxlY3RQcm9tcHQ6ICdQaWNrIDFcdTIwMTMzIFBhcmNlbHMnLFxuICBzZWxlY3RlZENvdW50OiAobiwgbWF4KSA9PiBgUGlja2VkICR7bn0gLyAke21heH1gLFxuICBsb2Fkb3V0U2VsZWN0TGFiZWw6ICdBaXJzaGlwIEdlYXIgKFBpY2sgMSknLFxuICBiYWNrQnRuOiAnQmFjaycsXG4gIGxhdW5jaEJ0bjogJ0xhdW5jaCcsXG4gIGh1ZFBpY2t1cFByZWZpeDogJ1BpY2sgdXA6ICcsXG4gIGh1ZFBpY2t1cFRhcmdldDogKGlzbCkgPT4gYCR7aXNsfSBQaWNrdXBgLFxuICBodWRSZWxheVRhcmdldDogKHN0ZXAsIHRvdGFsLCBpc2wpID0+IGBSZWxheSAke3N0ZXB9LyR7dG90YWx9OiAke2lzbH1gLFxuICBodWREZWxpdmVyeVRhcmdldDogKGlzbCkgPT4gYCR7aXNsfSBEcm9wYCxcbiAgaHVkRG9uZTogJ0RvbmUnLFxuICBodWRBbHRVcDogKG0pID0+IGBcdTI1QjIgVXAgJHttfW1gLFxuICBodWRBbHREb3duOiAobSkgPT4gYFx1MjVCQyBEb3duICR7bX1tYCxcbiAgaHVkQWx0TGV2ZWw6ICdcdTI1Q0YgTGV2ZWwnLFxuICBodWRTY29yZUFyaWE6ICdDdXJyZW50IFNjb3JlJyxcbiAgaHVkQm9vc3RBcmlhOiAnQm9vc3QgRW5lcmd5JyxcbiAgd2VhdGhlckNoaXBzOiB7XG4gICAgY3Jvc3N3aW5kOiAnQ3Jvc3N3aW5kJyxcbiAgICBjb2xkOiAnQ29sZCcsXG4gICAgd2FybTogJ1dhcm0nLFxuICAgIHJhaW46ICdSYWluJyxcbiAgICBzdG9ybTogJ1NxdWFsbCcsXG4gICAgbmlnaHQ6ICdMYW50ZXJucycsXG4gICAgc2xpbmc6ICdTbGluZycsXG4gICAgcmVsYXk6IChzdGVwLCB0b3RhbCkgPT4gYFJlbGF5ICR7c3RlcH0vJHt0b3RhbH1gLFxuICB9LFxuICBwYXVzZVRpdGxlOiAnRmxpZ2h0IFBhdXNlZCcsXG4gIHJlc3VtZUJ0bjogJ1Jlc3VtZScsXG4gIHJlY292ZXJCdG46ICdSZWNvdmVyIChSKScsXG4gIHNvdW5kT25MYWJlbDogJ0F1ZGlvOiBPbicsXG4gIHNvdW5kT2ZmTGFiZWw6ICdBdWRpbzogTXV0ZWQnLFxuICBiYWNrVGl0bGVCdG46ICdUaXRsZSBTY3JlZW4nLFxuICBoZWxwVGl0bGU6ICdGbGlnaHQgR3VpZGUnLFxuICBjbG9zZUFyaWE6ICdDbG9zZScsXG4gIGhlbHBLZXlib2FyZFRpdGxlOiAnS2V5Ym9hcmQnLFxuICBoZWxwU3RlZXI6ICdTdGVlciAmIFRocm90dGxlJyxcbiAgaGVscFN0ZWVyS2V5OiAnV0FTRCAvIEFycm93cycsXG4gIGhlbHBDbGltYjogJ0NsaW1iJyxcbiAgaGVscERlc2NlbmQ6ICdEZXNjZW5kJyxcbiAgaGVscEJvb3N0OiAnQm9vc3QnLFxuICBoZWxwUmVjb3ZlcjogJ1JlY292ZXInLFxuICBoZWxwUGF1c2U6ICdQYXVzZScsXG4gIGhlbHBUb3VjaFRpdGxlOiAnVG91Y2ggQ29udHJvbHMnLFxuICBoZWxwVG91Y2hEZXNjOiAnTGVmdCBwYWQgc3RlZXJzICYgdGhydXN0cywgcmlnaHQgYnV0dG9ucyBjbGltYiwgZGVzY2VuZCAmIGJvb3N0LiBUb3AtcmlnaHQgb3BlbnMgUGF1c2UsIExhbmd1YWdlICYgQXVkaW8uJyxcbiAgaGVscENhcmdvVGl0bGU6ICdDYXJnbyBUeXBlcycsXG4gIGhlbHBQaWNrdXBUaXRsZTogJ1NreSBQaWNrdXBzJyxcbiAgaGVscEhhemFyZFRpdGxlOiAnU2t5IExpZmUgJiBSb3V0ZSBNZWNoYW5pY3MnLFxuICBoZWxwSGF6YXJkRGVzYzogJ1dhdGNoIE91dGVyIFNxdWFsbCBjcm9zc3dpbmQgdmFuZXMsIGZvbGxvdyBzZXF1ZW50aWFsIE5pZ2h0IExhbnRlcm4gYmVhY29ucywgd2FybSBMaXZpbmcgUGxhbnRzIGF0IEZyb3plbiBSaWRnZSBicmF6aWVycywgYW5kIHN0ZWFkeSBzd2luZ2luZyBTbGluZyBMb2FkcyBvdmVyIENsaWZmc2lkZSBkcm9wIHBhZHMuJyxcbiAgaGVscE9rQnRuOiAnR290IEl0JyxcbiAgcmVzdWx0c1RpdGxlczogWydQYXJjZWwgRGVsaXZlcmVkIScsICdHcmVhdCBEZWxpdmVyeSBSdW4hJywgJ0FjZSBTa3kgQ291cmllciEnXSxcbiAgcmVzU2NvcmVMYmw6ICdTY29yZScsXG4gIHJlc0NvbmRMYmw6ICdDb25kaXRpb24nLFxuICByZXNBY2NMYmw6ICdEb2NrICYgR29hbHMnLFxuICByZXNCZXN0Rm10OiAoc2NvcmUpID0+IGBCZXN0OiAke3Njb3JlfWAsXG4gIHJlc1VubG9ja1RpbWVUcmlhbDogJ1RpbWUgVHJpYWwgTW9kZSBVbmxvY2tlZCEnLFxuICByZXNVbmxvY2tSb3V0ZTogKHJvdXRlTmFtZSkgPT4gYFJvdXRlIFVubG9ja2VkOiAke3JvdXRlTmFtZX0hYCxcbiAgcmVzUHJhY3RpY2VOb3RlOiAnUm91dGUgY29tcGxldGUhIFN3aXRjaCBwYXJjZWxzIG9yIGdvYWxzIGFueXRpbWUgdG8gcmVwbGF5LicsXG4gIHJlcGxheUJ0bjogJ0ZseSBBZ2FpbicsXG4gIGhvbWVCdG46ICdUaXRsZScsXG4gIHRvdWNoTGFiZWxzOiB7IHVwOiAnVXAnLCBkb3duOiAnRG93bicsIGJvb3N0OiAnQm9vc3QnLCByZXNldDogJ1Jlc2V0JyB9LFxuICB0b2FzdHM6IHtcbiAgICBzdGFydFBpY2t1cDogJ0ZseSB0byB0aGUgZ29sZCByaW5nIHRvIHBpY2sgdXAgY2FyZ28hJyxcbiAgICByZWNvdmVyZWQ6ICdSZWNvdmVyZWQgdG8gc2FmZSBoZWFkaW5nJyxcbiAgICBzaG9ydGN1dFdpbmQ6ICdTaG9ydGN1dCB0YWlsd2luZCBib29zdCEnLFxuICAgIHVwZHJhZnRCb29zdDogJ1VwZHJhZnQgcmluZyBsaWZ0IScsXG4gICAgZnJvc3RHdXN0SGl0OiAnRnJvc3QgZ3VzdCBjcm9zc3dpbmQhJyxcbiAgICBmcm9zdFNoaWVsZGVkOiAnU2hpZWxkIGJsb2NrZWQgdGhlIGZyb3N0IScsXG4gICAgc3Rvcm1QdXNoOiAnU3Rvcm0gc3F1YWxsIFx1MjAxNCBzdGVhZHkgdGhlIGhlbG0hJyxcbiAgICBjcm9zc3dpbmREb2NrOiAnU3Ryb25nIGNyb3Nzd2luZCEgQ3JhYiBpbnRvIHRoZSB3aW5kIHRvIGRvY2snLFxuICAgIGJlYWNvbkxpdDogKGlkeCwgdG90YWwpID0+IGBMYW50ZXJuIEJlYWNvbiAke2lkeH0vJHt0b3RhbH0gbGl0IWAsXG4gICAgd2FybVpvbmVSZXN0b3Jpbmc6ICdXYXJtIHRoZXJtYWwgem9uZTogcHJvdGVjdGluZyBMaXZpbmcgUGxhbnRzJyxcbiAgICBjb2xkUGxhbnRXYXJuOiAnQ29sZCB6b25lISBMaXZpbmcgUGxhbnRzIGxvc2luZyBjb25kaXRpb24nLFxuICAgIGtpdGVCdW1wOiAnQnVtcGVkIGEgR3VzdCBLaXRlIScsXG4gICAgZHJvbmVCdW1wOiAnQnVtcGVkIGEgUm9ndWUgUG9zdGFsIERyb25lIScsXG4gICAgZnJhZ2lsZUJ1bXA6ICdDYXJnbyBidW1wISBGbHkgZ2VudGx5JyxcbiAgICBnbGFzc0Zhc3RBcHByb2FjaDogJ1RvbyBmYXN0IGZvciBGcmFnaWxlIEdsYXNzISBTbG93IGRvd24nLFxuICAgIGNsb2NrSGFyZExhbmRpbmc6ICdIYXJkIGxhbmRpbmcgZGFtYWdlZCBGcmFnaWxlIENsb2NrcyEnLFxuICAgIGNsb2NrU21vb3RoTGFuZGluZzogKHB0cykgPT4gYEdlbnRsZSBjbG9ja3dvcmsgZG9jayEgKyR7cHRzfWAsXG4gICAgcmFpbldldDogJ1JhaW4gc29ha2luZyBwYXJjZWwhIFN0ZWVyIGFyb3VuZCBjbG91ZHMnLFxuICAgIGNoaWxsZWRMb3c6ICdDaGlsbGVkIEZydWl0IHdhcm1pbmcgdXAhJyxcbiAgICBwaWNrZWRVcDogKGRlc3QpID0+IGBMb2FkZWQhIEZseSB0byAke2Rlc3R9YCxcbiAgICBwaWNrZWRVcFNsaW5nOiAoZGVzdCkgPT4gYFNsaW5nIGhvb2tlZCEgU3RlYWR5IHRoZSBzd2luZyB0byAke2Rlc3R9YCxcbiAgICBwaWNrZWRVcFJlbGF5OiAoc3RlcCwgdG90YWwsIGRlc3QpID0+IGBSZWxheSBsb2FkZWQhIEhhbmRvZmYgJHtzdGVwfS8ke3RvdGFsfTogJHtkZXN0fWAsXG4gICAgcmVsYXlIYW5kb2ZmOiAoZG9uZSwgdG90YWwsIG5leHREZXN0KSA9PiBgSGFuZG9mZiAke2RvbmV9LyR7dG90YWx9IGRvbmUhIEZseSB0byAke25leHREZXN0fWAsXG4gICAgcGVyZmVjdExhbmQ6IChwdHMpID0+IGBQZXJmZWN0IERvY2sgKyR7cHRzfWAsXG4gICAgZGVsaXZlcmVkOiAocHRzKSA9PiBgRGVsaXZlcmVkICske3B0c31gLFxuICAgIGV4cHJlc3NCb251czogKGJvbnVzKSA9PiBgRXhwcmVzcyBTaG9ydGN1dCArJHtib251c31gLFxuICAgIGdvYWxDb21wbGV0ZTogKGJvbnVzKSA9PiBgR29hbCBhY2hpZXZlZCEgQm9udXMgKyR7Ym9udXN9YCxcbiAgICB3aW5kVG9rZW5Hb3Q6ICdXaW5kIFRva2VuOiBUYWlsd2luZCBCb29zdCEnLFxuICAgIHJlcGFpclBhdGNoR290OiAnUmVwYWlyIFBhdGNoOiBDb25kaXRpb24gKzMwJScsXG4gICAgZnJvc3RDaGFybUdvdDogJ0Zyb3N0IENoYXJtOiBHdXN0IFNoaWVsZCAmIENoaWxsIFNsb3chJyxcbiAgICBjb29saW5nUGFja0dvdDogJ0Nvb2xpbmcgUGFjazogQ29sZC1DaGFpbiBSZWZpbGxlZCEnLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IFNUUklOR1M6IFJlY29yZDxMb2NhbGUsIFN0cmluZ3M+ID0ge1xuICAnemgtVFcnOiBaSF9UVyxcbiAgZW46IEVOLFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldFN0cmluZ3MobGFuZzogTG9jYWxlKTogU3RyaW5ncyB7XG4gIHJldHVybiBTVFJJTkdTW2xhbmddID8/IFpIX1RXO1xufVxuIiwgImltcG9ydCB7IGdldFN0cmluZ3MsIGxvYWRTdG9yZWRMb2NhbGUgfSBmcm9tICcuL2kxOG4nO1xuaW1wb3J0IHR5cGUgeyBMb2NhbGUsIFJvdXRlR3JvdXBJZCwgU2F2ZURhdGEgfSBmcm9tICcuL3R5cGVzJztcblxuY29uc3QgU1RPUkFHRV9LRVkgPSAnY2xvdWRfcG9zdF9zYXZlX3YxJztcbmNvbnN0IG1lbW9yeUZhbGxiYWNrID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcbmNvbnN0IFZBTElEX1JPVVRFUzogUm91dGVHcm91cElkW10gPSBbXG4gICdjbGFzc2ljJyxcbiAgJ2ljZW1pc3QnLFxuICAndGh1bmRlcmJ1b3knLFxuICAnc3Vuc2V0YmVsbCcsXG4gICdvdXRlcnNxdWFsbCcsXG4gICduaWdodGxhbnRlcm4nLFxuICAnZnJvemVucmlkZ2UnLFxuICAnY2xpZmZjaXR5Jyxcbl07XG5cbmV4cG9ydCBjb25zdCBERUZBVUxUX1NBVkU6IFNhdmVEYXRhID0ge1xuICBzY2hlbWFWZXJzaW9uOiAzLFxuICBiZXN0U2NvcmU6IDAsXG4gIGJlc3RTdGFyczogMCxcbiAgZGFpbHlCZXN0U2NvcmU6IDAsXG4gIGRhaWx5RGF0ZUtleTogJycsXG4gIHJ1bnNDb21wbGV0ZWQ6IDAsXG4gIHRpbWVUcmlhbFVubG9ja2VkOiBmYWxzZSxcbiAgbXV0ZWQ6IGZhbHNlLFxuICBsYW5nOiBsb2FkU3RvcmVkTG9jYWxlKCksXG4gIHVubG9ja2VkUm91dGVzOiBbJ2NsYXNzaWMnLCAnb3V0ZXJzcXVhbGwnLCAnbmlnaHRsYW50ZXJuJywgJ2Zyb3plbnJpZGdlJywgJ2NsaWZmY2l0eSddLFxuICBwaWNrdXBzQ29sbGVjdGVkOiAwLFxuICBjb21wbGV0ZWRHb2FsczogW10sXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gZ2V0VG9kYXlEYXRlS2V5KCk6IHN0cmluZyB7XG4gIGNvbnN0IGQgPSBuZXcgRGF0ZSgpO1xuICBjb25zdCB5ID0gZC5nZXRGdWxsWWVhcigpO1xuICBjb25zdCBtID0gU3RyaW5nKGQuZ2V0TW9udGgoKSArIDEpLnBhZFN0YXJ0KDIsICcwJyk7XG4gIGNvbnN0IGRheSA9IFN0cmluZyhkLmdldERhdGUoKSkucGFkU3RhcnQoMiwgJzAnKTtcbiAgcmV0dXJuIGAke3l9JHttfSR7ZGF5fWA7XG59XG5cbmZ1bmN0aW9uIHNhZmVMb2NhbEdldChrZXk6IHN0cmluZyk6IHN0cmluZyB8IG51bGwge1xuICB0cnkge1xuICAgIHJldHVybiB3aW5kb3cubG9jYWxTdG9yYWdlLmdldEl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIG1lbW9yeUZhbGxiYWNrLmdldChrZXkpID8/IG51bGw7XG4gIH1cbn1cblxuZnVuY3Rpb24gc2FmZUxvY2FsU2V0KGtleTogc3RyaW5nLCB2YWw6IHN0cmluZyk6IHZvaWQge1xuICBtZW1vcnlGYWxsYmFjay5zZXQoa2V5LCB2YWwpO1xuICB0cnkge1xuICAgIHdpbmRvdy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbShrZXksIHZhbCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIFNhbmRib3hlZCBpZnJhbWUgd2l0aG91dCBsb2NhbFN0b3JhZ2U7IG1lbW9yeSBmYWxsYmFjayBob2xkcyBzdGF0ZS5cbiAgfVxufVxuXG5mdW5jdGlvbiBoeWRyYXRlU2F2ZShyYXc6IHVua25vd24pOiBTYXZlRGF0YSB7XG4gIGlmICghcmF3IHx8IHR5cGVvZiByYXcgIT09ICdvYmplY3QnKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIC4uLkRFRkFVTFRfU0FWRSxcbiAgICAgIHVubG9ja2VkUm91dGVzOiBbLi4uREVGQVVMVF9TQVZFLnVubG9ja2VkUm91dGVzXSxcbiAgICAgIGNvbXBsZXRlZEdvYWxzOiBbXSxcbiAgICB9O1xuICB9XG4gIGNvbnN0IHIgPSByYXcgYXMgUGFydGlhbDxTYXZlRGF0YT47XG4gIGNvbnN0IHRvZGF5ID0gZ2V0VG9kYXlEYXRlS2V5KCk7XG4gIGNvbnN0IHNhbWVEYXkgPSByLmRhaWx5RGF0ZUtleSA9PT0gdG9kYXk7XG4gIGNvbnN0IHJ1bnNDb21wbGV0ZWQgPSBOdW1iZXIuaXNGaW5pdGUoci5ydW5zQ29tcGxldGVkKSA/IE1hdGgubWF4KDAsIE51bWJlcihyLnJ1bnNDb21wbGV0ZWQpKSA6IDA7XG5cbiAgY29uc3QgdW5sb2NrZWRTZXQgPSBuZXcgU2V0PFJvdXRlR3JvdXBJZD4oW1xuICAgICdjbGFzc2ljJyxcbiAgICAnb3V0ZXJzcXVhbGwnLFxuICAgICduaWdodGxhbnRlcm4nLFxuICAgICdmcm96ZW5yaWRnZScsXG4gICAgJ2NsaWZmY2l0eScsXG4gIF0pO1xuICBpZiAoQXJyYXkuaXNBcnJheShyLnVubG9ja2VkUm91dGVzKSkge1xuICAgIGZvciAoY29uc3QgaWQgb2Ygci51bmxvY2tlZFJvdXRlcykge1xuICAgICAgaWYgKFZBTElEX1JPVVRFUy5pbmNsdWRlcyhpZCBhcyBSb3V0ZUdyb3VwSWQpKSB7XG4gICAgICAgIHVubG9ja2VkU2V0LmFkZChpZCBhcyBSb3V0ZUdyb3VwSWQpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuICAvLyBSZXRyb2FjdGl2ZWx5IGhvbm9yIGV4aXN0aW5nIFYxL1YyIHByb2dyZXNzaW9uIHJ1bnMhXG4gIGlmIChydW5zQ29tcGxldGVkID49IDEpIHVubG9ja2VkU2V0LmFkZCgnaWNlbWlzdCcpO1xuICBpZiAocnVuc0NvbXBsZXRlZCA+PSAyKSB1bmxvY2tlZFNldC5hZGQoJ3RodW5kZXJidW95Jyk7XG4gIGlmIChydW5zQ29tcGxldGVkID49IDMpIHVubG9ja2VkU2V0LmFkZCgnc3Vuc2V0YmVsbCcpO1xuXG4gIGNvbnN0IGNvbXBsZXRlZEdvYWxzID0gQXJyYXkuaXNBcnJheShyLmNvbXBsZXRlZEdvYWxzKVxuICAgID8gQXJyYXkuZnJvbShuZXcgU2V0KHIuY29tcGxldGVkR29hbHMuZmlsdGVyKCh4KTogeCBpcyBzdHJpbmcgPT4gdHlwZW9mIHggPT09ICdzdHJpbmcnKSkpXG4gICAgOiBbXTtcblxuICBjb25zdCBzdG9yZWRMYW5nID0gbG9hZFN0b3JlZExvY2FsZSgpO1xuICBjb25zdCBsYW5nOiBMb2NhbGUgPSByLmxhbmcgPT09ICdlbicgfHwgci5sYW5nID09PSAnemgtVFcnID8gci5sYW5nIDogc3RvcmVkTGFuZztcblxuICByZXR1cm4ge1xuICAgIHNjaGVtYVZlcnNpb246IDMsXG4gICAgYmVzdFNjb3JlOiBOdW1iZXIuaXNGaW5pdGUoci5iZXN0U2NvcmUpID8gTWF0aC5tYXgoMCwgTnVtYmVyKHIuYmVzdFNjb3JlKSkgOiAwLFxuICAgIGJlc3RTdGFyczogTnVtYmVyLmlzRmluaXRlKHIuYmVzdFN0YXJzKSA/IE1hdGgubWF4KDAsIE1hdGgubWluKDMsIE51bWJlcihyLmJlc3RTdGFycykpKSA6IDAsXG4gICAgZGFpbHlCZXN0U2NvcmU6IHNhbWVEYXkgJiYgTnVtYmVyLmlzRmluaXRlKHIuZGFpbHlCZXN0U2NvcmUpID8gTWF0aC5tYXgoMCwgTnVtYmVyKHIuZGFpbHlCZXN0U2NvcmUpKSA6IDAsXG4gICAgZGFpbHlEYXRlS2V5OiBzYW1lRGF5ID8gdG9kYXkgOiAnJyxcbiAgICBydW5zQ29tcGxldGVkLFxuICAgIHRpbWVUcmlhbFVubG9ja2VkOiBCb29sZWFuKHIudGltZVRyaWFsVW5sb2NrZWQpLFxuICAgIG11dGVkOiBCb29sZWFuKHIubXV0ZWQpLFxuICAgIGxhbmcsXG4gICAgdW5sb2NrZWRSb3V0ZXM6IEFycmF5LmZyb20odW5sb2NrZWRTZXQpLFxuICAgIHBpY2t1cHNDb2xsZWN0ZWQ6IE51bWJlci5pc0Zpbml0ZShyLnBpY2t1cHNDb2xsZWN0ZWQpID8gTWF0aC5tYXgoMCwgTnVtYmVyKHIucGlja3Vwc0NvbGxlY3RlZCkpIDogMCxcbiAgICBjb21wbGV0ZWRHb2FscyxcbiAgfTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTYXZlRGF0YSgpOiBQcm9taXNlPFNhdmVEYXRhPiB7XG4gIGNvbnN0IHBmU3RvcmFnZSA9IHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlO1xuICBpZiAocGZTdG9yYWdlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJlc3VsdCA9IGF3YWl0IFByb21pc2UucmFjZShbXG4gICAgICAgIHBmU3RvcmFnZS5nZXQ8U2F2ZURhdGE+KFNUT1JBR0VfS0VZLCBERUZBVUxUX1NBVkUpLFxuICAgICAgICBuZXcgUHJvbWlzZTxudWxsPigocmVzb2x2ZSkgPT4gc2V0VGltZW91dCgoKSA9PiByZXNvbHZlKG51bGwpLCA1MDApKSxcbiAgICAgIF0pO1xuICAgICAgaWYgKHJlc3VsdCkge1xuICAgICAgICByZXR1cm4gaHlkcmF0ZVNhdmUocmVzdWx0KTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGZhbGwgdGhyb3VnaFxuICAgIH1cbiAgfVxuICBjb25zdCBsb2NhbFJhdyA9IHNhZmVMb2NhbEdldChTVE9SQUdFX0tFWSk7XG4gIGlmIChsb2NhbFJhdykge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gaHlkcmF0ZVNhdmUoSlNPTi5wYXJzZShsb2NhbFJhdykpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgLi4uREVGQVVMVF9TQVZFLFxuICAgICAgICB1bmxvY2tlZFJvdXRlczogWy4uLkRFRkFVTFRfU0FWRS51bmxvY2tlZFJvdXRlc10sXG4gICAgICAgIGNvbXBsZXRlZEdvYWxzOiBbXSxcbiAgICAgIH07XG4gICAgfVxuICB9XG4gIHJldHVybiB7XG4gICAgLi4uREVGQVVMVF9TQVZFLFxuICAgIHVubG9ja2VkUm91dGVzOiBbLi4uREVGQVVMVF9TQVZFLnVubG9ja2VkUm91dGVzXSxcbiAgICBjb21wbGV0ZWRHb2FsczogW10sXG4gIH07XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBwZXJzaXN0U2F2ZURhdGEoZGF0YTogU2F2ZURhdGEpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3QgY2xlYW4gPSBoeWRyYXRlU2F2ZShkYXRhKTtcbiAgY29uc3QgcGZTdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChwZlN0b3JhZ2UpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgcGZTdG9yYWdlLnNldChTVE9SQUdFX0tFWSwgY2xlYW4pO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gZmFsbGJhY2tcbiAgICB9XG4gIH1cbiAgc2FmZUxvY2FsU2V0KFNUT1JBR0VfS0VZLCBKU09OLnN0cmluZ2lmeShjbGVhbikpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShnZXRTbmFwc2hvdDogKCkgPT4gU2F2ZURhdGEpOiAoKSA9PiB2b2lkIHtcbiAgY29uc3QgcGZTdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChwZlN0b3JhZ2U/Lm9uQXV0b1NhdmUpIHtcbiAgICByZXR1cm4gcGZTdG9yYWdlLm9uQXV0b1NhdmUoKCkgPT4gKHsgW1NUT1JBR0VfS0VZXTogZ2V0U25hcHNob3QoKSB9KSwgeyBpbnRlcnZhbE1zOiAxMjAwMCB9KTtcbiAgfVxuICByZXR1cm4gKCkgPT4ge307XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaEZsaWdodENvbnRyb2xzKGFjdGl2ZTogYm9vbGVhbiwgbGFuZzogTG9jYWxlID0gJ3poLVRXJyk6IHZvaWQge1xuICBpZiAoIWFjdGl2ZSkge1xuICAgIHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhudWxsKTtcbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3QgbGFiZWxzID0gZ2V0U3RyaW5ncyhsYW5nKS50b3VjaExhYmVscztcbiAgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKHtcbiAgICBkcGFkOiAnd2FzZCcsXG4gICAgeTogeyBsYWJlbDogbGFiZWxzLnVwLCBrZXk6ICdTcGFjZScgfSxcbiAgICBiOiB7IGxhYmVsOiBsYWJlbHMuZG93biwga2V5OiAnS2V5QycgfSxcbiAgICBhOiB7IGxhYmVsOiBsYWJlbHMuYm9vc3QsIGtleTogJ1NoaWZ0JyB9LFxuICAgIHg6IHsgbGFiZWw6IGxhYmVscy5yZXNldCwga2V5OiAnS2V5UicgfSxcbiAgfSk7XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBDb250cmFjdERlZiwgSXNsYW5kSWQsIElzbGFuZE1ldGEsIExvYWRvdXREZWYsIFJvdXRlR3JvdXBJZCwgUnVuTW9kZSB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgZ2V0VG9kYXlEYXRlS2V5IH0gZnJvbSAnLi9wbGF0Zm9ybSc7XG5cbmV4cG9ydCBjb25zdCBJU0xBTkRTOiBSZWNvcmQ8SXNsYW5kSWQsIElzbGFuZE1ldGE+ID0ge1xuICAvLyA9PT0gVjEgQ0xBU1NJQyBJU0xBTkRTIChwcmVzZXJ2ZWQgYXQgZXhhY3QgY29vcmRpbmF0ZXMpID09PVxuICB3aW5kbWlsbDoge1xuICAgIGlkOiAnd2luZG1pbGwnLFxuICAgIGNlbnRlcjogWzAsIDAsIDBdLFxuICAgIHJhZGl1czogMzQsXG4gICAgcGlja3VwUG9zOiBbMCwgNy41LCAxNl0sXG4gICAgZG9ja1BvczogWy0xMiwgOS41LCAtMTRdLFxuICAgIHNwYXduUG9zOiBbMCwgMTEuNSwgMzRdLFxuICAgIHNwYXduWWF3OiAwLFxuICB9LFxuICBncmVlbmhvdXNlOiB7XG4gICAgaWQ6ICdncmVlbmhvdXNlJyxcbiAgICBjZW50ZXI6IFstOTIsIDE2LCAtNzhdLFxuICAgIHJhZGl1czogMzEsXG4gICAgcGlja3VwUG9zOiBbLTc4LCAyMi41LCAtNjZdLFxuICAgIGRvY2tQb3M6IFstOTgsIDI0LjUsIC04OF0sXG4gICAgc3Bhd25Qb3M6IFstNjIsIDI2LCAtNDZdLFxuICAgIHNwYXduWWF3OiAwLjU1LFxuICB9LFxuICBoYXJib3I6IHtcbiAgICBpZDogJ2hhcmJvcicsXG4gICAgY2VudGVyOiBbOTIsIC04LCAtODRdLFxuICAgIHJhZGl1czogMzMsXG4gICAgcGlja3VwUG9zOiBbNzYsIC0xLjUsIC03Ml0sXG4gICAgZG9ja1BvczogWzEwNCwgLTAuNSwgLTk0XSxcbiAgICBzcGF3blBvczogWzU4LCA0LCAtNTJdLFxuICAgIHNwYXduWWF3OiAtMC42NSxcbiAgfSxcblxuICAvLyA9PT0gVjIgSVNMQU5EUyAocHJlc2VydmVkIGF0IGV4YWN0IGNvb3JkaW5hdGVzKSA9PT1cbiAgaWNlbWlzdDoge1xuICAgIGlkOiAnaWNlbWlzdCcsXG4gICAgY2VudGVyOiBbLTE2OCwgMjQsIC0xMl0sXG4gICAgcmFkaXVzOiAzMixcbiAgICBwaWNrdXBQb3M6IFstMTUyLCAzMC41LCA0XSxcbiAgICBkb2NrUG9zOiBbLTE4MCwgMzIuNSwgLTI0XSxcbiAgICBzcGF3blBvczogWy0xMzAsIDM0LCAyMF0sXG4gICAgc3Bhd25ZYXc6IDAuNzgsXG4gIH0sXG4gIHRodW5kZXJidW95OiB7XG4gICAgaWQ6ICd0aHVuZGVyYnVveScsXG4gICAgY2VudGVyOiBbMTY4LCAyLCAtMTRdLFxuICAgIHJhZGl1czogMzMsXG4gICAgcGlja3VwUG9zOiBbMTUyLCA4LjUsIDJdLFxuICAgIGRvY2tQb3M6IFsxODIsIDEwLjUsIC0yNl0sXG4gICAgc3Bhd25Qb3M6IFsxMzAsIDEyLjUsIDIwXSxcbiAgICBzcGF3bllhdzogLTAuNzgsXG4gIH0sXG4gIHN1bnNldGJlbGw6IHtcbiAgICBpZDogJ3N1bnNldGJlbGwnLFxuICAgIGNlbnRlcjogWzAsIDMwLCAtMTY4XSxcbiAgICByYWRpdXM6IDM0LFxuICAgIHBpY2t1cFBvczogWzEyLCAzNi41LCAtMTUwXSxcbiAgICBkb2NrUG9zOiBbLTE0LCAzOC41LCAtMTgyXSxcbiAgICBzcGF3blBvczogWzIyLCAzOCwgLTEyNF0sXG4gICAgc3Bhd25ZYXc6IDAuMzIsXG4gIH0sXG5cbiAgLy8gPT09IFYzIE5FVyBQTEFZQUJMRSBJU0xBTkRTID09PVxuICBvdXRlcnNxdWFsbDoge1xuICAgIGlkOiAnb3V0ZXJzcXVhbGwnLFxuICAgIGNlbnRlcjogWzIxMCwgLTQsIC0xMzVdLFxuICAgIHJhZGl1czogMzQsXG4gICAgcGlja3VwUG9zOiBbMTkwLCAyLjUsIC0xMThdLFxuICAgIGRvY2tQb3M6IFsyMjQsIDMuNSwgLTE0OF0sXG4gICAgc3Bhd25Qb3M6IFsxNzIsIDEwLCAtOTZdLFxuICAgIHNwYXduWWF3OiAtMC42OCxcbiAgfSxcbiAgbmlnaHRsYW50ZXJuOiB7XG4gICAgaWQ6ICduaWdodGxhbnRlcm4nLFxuICAgIGNlbnRlcjogWy0xMTgsIDI4LCAtMTg4XSxcbiAgICByYWRpdXM6IDMyLFxuICAgIHBpY2t1cFBvczogWy0xMDAsIDM0LjUsIC0xNzJdLFxuICAgIGRvY2tQb3M6IFstMTMyLCAzNi41LCAtMjAwXSxcbiAgICBzcGF3blBvczogWy03MiwgMzYsIC0xMzBdLFxuICAgIHNwYXduWWF3OiAwLjU4LFxuICB9LFxuICBmcm96ZW5yaWRnZToge1xuICAgIGlkOiAnZnJvemVucmlkZ2UnLFxuICAgIGNlbnRlcjogWy0yMjUsIDM2LCAtMTA4XSxcbiAgICByYWRpdXM6IDMzLFxuICAgIHBpY2t1cFBvczogWy0yMDYsIDQyLjUsIC05NF0sXG4gICAgZG9ja1BvczogWy0yMzgsIDQ0LjUsIC0xMjBdLFxuICAgIHNwYXduUG9zOiBbLTE4NiwgNDQsIC02NF0sXG4gICAgc3Bhd25ZYXc6IDAuNjYsXG4gIH0sXG4gIGNsaWZmY2l0eToge1xuICAgIGlkOiAnY2xpZmZjaXR5JyxcbiAgICBjZW50ZXI6IFsxMjYsIDIyLCAtMjA1XSxcbiAgICByYWRpdXM6IDM1LFxuICAgIHBpY2t1cFBvczogWzE0MiwgMjYuNSwgLTE4Nl0sXG4gICAgZG9ja1BvczogWzExMiwgMzQuNSwgLTIyMF0sXG4gICAgc3Bhd25Qb3M6IFsxNTYsIDMyLCAtMTUyXSxcbiAgICBzcGF3bllhdzogMC41OCxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBST1VURV9HUk9VUFM6IFJvdXRlR3JvdXBJZFtdID0gW1xuICAnY2xhc3NpYycsXG4gICdpY2VtaXN0JyxcbiAgJ3RodW5kZXJidW95JyxcbiAgJ3N1bnNldGJlbGwnLFxuICAnb3V0ZXJzcXVhbGwnLFxuICAnbmlnaHRsYW50ZXJuJyxcbiAgJ2Zyb3plbnJpZGdlJyxcbiAgJ2NsaWZmY2l0eScsXG5dO1xuXG5leHBvcnQgY29uc3QgTE9BRE9VVFM6IExvYWRvdXREZWZbXSA9IFtcbiAgeyBpZDogJ2N1c2hpb24nLCBpY29uOiAnd29vbCcgfSxcbiAgeyBpZDogJ3R1cmJvJywgaWNvbjogJ3dpbmQnIH0sXG4gIHsgaWQ6ICdjYW5vcHknLCBpY29uOiAndW1icmVsbGEnIH0sXG5dO1xuXG5mdW5jdGlvbiBtdWxiZXJyeTMyKHNlZWQ6IG51bWJlcik6ICgpID0+IG51bWJlciB7XG4gIGxldCBhID0gc2VlZCA+Pj4gMDtcbiAgcmV0dXJuICgpID0+IHtcbiAgICBhIHw9IDA7XG4gICAgYSA9IChhICsgMHg2ZDJiNzlmNSkgfCAwO1xuICAgIGxldCB0ID0gTWF0aC5pbXVsKGEgXiAoYSA+Pj4gMTUpLCAxIHwgYSk7XG4gICAgdCA9ICh0ICsgTWF0aC5pbXVsKHQgXiAodCA+Pj4gNyksIDYxIHwgdCkpIF4gdDtcbiAgICByZXR1cm4gKCh0IF4gKHQgPj4+IDE0KSkgPj4+IDApIC8gNDI5NDk2NzI5NjtcbiAgfTtcbn1cblxuZXhwb3J0IGNvbnN0IEFMTF9DT05UUkFDVFM6IENvbnRyYWN0RGVmW10gPSBbXG4gIC8vID09PSBWMSBDTEFTU0lDIENPTlRSQUNUUyA9PT1cbiAge1xuICAgIGlkOiAnY190ZWFjdXAnLFxuICAgIHJ1bGU6ICdmcmFnaWxlJyxcbiAgICBzdGlja2VyUGF0aDogJ2Fzc2V0cy91aS9zdGlja2VyX2ZyYWdpbGUucG5nJyxcbiAgICBwaWNrdXBJc2xhbmQ6ICd3aW5kbWlsbCcsXG4gICAgZGVsaXZlcnlJc2xhbmQ6ICdncmVlbmhvdXNlJyxcbiAgICByb3V0ZUdyb3VwOiAnY2xhc3NpYycsXG4gICAgYmFzZVBvaW50czogNDUwLFxuICAgIHdhcm1EdXJhdGlvblNlYzogMCxcbiAgICBjaGlsbGVkRHVyYXRpb25TZWM6IDAsXG4gICAgZ29hbEtpbmQ6ICdtaW50JyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY19iZW50bycsXG4gICAgcnVsZTogJ3dhcm0nLFxuICAgIHN0aWNrZXJQYXRoOiAnYXNzZXRzL3VpL3N0aWNrZXJfd2FybS5wbmcnLFxuICAgIHBpY2t1cElzbGFuZDogJ2dyZWVuaG91c2UnLFxuICAgIGRlbGl2ZXJ5SXNsYW5kOiAnaGFyYm9yJyxcbiAgICByb3V0ZUdyb3VwOiAnY2xhc3NpYycsXG4gICAgYmFzZVBvaW50czogNTIwLFxuICAgIHdhcm1EdXJhdGlvblNlYzogNjUsXG4gICAgY2hpbGxlZER1cmF0aW9uU2VjOiAwLFxuICAgIGdvYWxLaW5kOiAnc3dpZnQnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjX2xldHRlcicsXG4gICAgcnVsZTogJ3JhaW4nLFxuICAgIHN0aWNrZXJQYXRoOiAnYXNzZXRzL3VpL3N0aWNrZXJfcmFpbi5wbmcnLFxuICAgIHBpY2t1cElzbGFuZDogJ3dpbmRtaWxsJyxcbiAgICBkZWxpdmVyeUlzbGFuZDogJ2hhcmJvcicsXG4gICAgcm91dGVHcm91cDogJ2NsYXNzaWMnLFxuICAgIGJhc2VQb2ludHM6IDQ4MCxcbiAgICB3YXJtRHVyYXRpb25TZWM6IDAsXG4gICAgY2hpbGxlZER1cmF0aW9uU2VjOiAwLFxuICAgIGdvYWxLaW5kOiAnYnVsbHNleWUnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjX2phbScsXG4gICAgcnVsZTogJ2ZyYWdpbGUnLFxuICAgIHN0aWNrZXJQYXRoOiAnYXNzZXRzL3VpL3N0aWNrZXJfZnJhZ2lsZS5wbmcnLFxuICAgIHBpY2t1cElzbGFuZDogJ2hhcmJvcicsXG4gICAgZGVsaXZlcnlJc2xhbmQ6ICd3aW5kbWlsbCcsXG4gICAgcm91dGVHcm91cDogJ2NsYXNzaWMnLFxuICAgIGJhc2VQb2ludHM6IDUwMCxcbiAgICB3YXJtRHVyYXRpb25TZWM6IDAsXG4gICAgY2hpbGxlZER1cmF0aW9uU2VjOiAwLFxuICAgIGdvYWxLaW5kOiAnbWludCcsXG4gIH0sXG5cbiAgLy8gPT09IFYyIFJPVVRFIDE6IElDRS1NSVNUIEdPUkdFID09PVxuICB7XG4gICAgaWQ6ICdjX2ljZV9mcnVpdCcsXG4gICAgcnVsZTogJ2NoaWxsZWRfZnJ1aXQnLFxuICAgIHN0aWNrZXJQYXRoOiAnc3ZnOmNoaWxsZWRfZnJ1aXQnLFxuICAgIHBpY2t1cElzbGFuZDogJ2ljZW1pc3QnLFxuICAgIGRlbGl2ZXJ5SXNsYW5kOiAnZ3JlZW5ob3VzZScsXG4gICAgcm91dGVHcm91cDogJ2ljZW1pc3QnLFxuICAgIGJhc2VQb2ludHM6IDU4MCxcbiAgICB3YXJtRHVyYXRpb25TZWM6IDAsXG4gICAgY2hpbGxlZER1cmF0aW9uU2VjOiA1OCxcbiAgICBnb2FsS2luZDogJ21pbnQnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjX2ljZV9jcmF0ZScsXG4gICAgcnVsZTogJ292ZXJzaXplJyxcbiAgICBzdGlja2VyUGF0aDogJ3N2ZzpvdmVyc2l6ZScsXG4gICAgcGlja3VwSXNsYW5kOiAnZ3JlZW5ob3VzZScsXG4gICAgZGVsaXZlcnlJc2xhbmQ6ICdpY2VtaXN0JyxcbiAgICByb3V0ZUdyb3VwOiAnaWNlbWlzdCcsXG4gICAgYmFzZVBvaW50czogNTYwLFxuICAgIHdhcm1EdXJhdGlvblNlYzogMCxcbiAgICBjaGlsbGVkRHVyYXRpb25TZWM6IDAsXG4gICAgZ29hbEtpbmQ6ICdidWxsc2V5ZScsXG4gIH0sXG5cbiAgLy8gPT09IFYyIFJPVVRFIDI6IFRIVU5ERVIgQlVPWSBIQVJCT1IgPT09XG4gIHtcbiAgICBpZDogJ2NfYnVveV9nbGFzcycsXG4gICAgcnVsZTogJ2ZyYWdpbGVfZ2xhc3MnLFxuICAgIHN0aWNrZXJQYXRoOiAnc3ZnOmZyYWdpbGVfZ2xhc3MnLFxuICAgIHBpY2t1cElzbGFuZDogJ3RodW5kZXJidW95JyxcbiAgICBkZWxpdmVyeUlzbGFuZDogJ2hhcmJvcicsXG4gICAgcm91dGVHcm91cDogJ3RodW5kZXJidW95JyxcbiAgICBiYXNlUG9pbnRzOiA2MDAsXG4gICAgd2FybUR1cmF0aW9uU2VjOiAwLFxuICAgIGNoaWxsZWREdXJhdGlvblNlYzogMCxcbiAgICBnb2FsS2luZDogJ2J1bGxzZXllJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY19idW95X2V4cHJlc3MnLFxuICAgIHJ1bGU6ICdleHByZXNzX3NhdGNoZWwnLFxuICAgIHN0aWNrZXJQYXRoOiAnc3ZnOmV4cHJlc3Nfc2F0Y2hlbCcsXG4gICAgcGlja3VwSXNsYW5kOiAnaGFyYm9yJyxcbiAgICBkZWxpdmVyeUlzbGFuZDogJ3RodW5kZXJidW95JyxcbiAgICByb3V0ZUdyb3VwOiAndGh1bmRlcmJ1b3knLFxuICAgIGJhc2VQb2ludHM6IDU5MCxcbiAgICB3YXJtRHVyYXRpb25TZWM6IDAsXG4gICAgY2hpbGxlZER1cmF0aW9uU2VjOiAwLFxuICAgIGdvYWxLaW5kOiAnc3dpZnQnLFxuICB9LFxuXG4gIC8vID09PSBWMiBST1VURSAzOiBTVU5TRVQgQkVMTCBHQVJERU5TID09PVxuICB7XG4gICAgaWQ6ICdjX2JlbGxfZXhwcmVzcycsXG4gICAgcnVsZTogJ2V4cHJlc3Nfc2F0Y2hlbCcsXG4gICAgc3RpY2tlclBhdGg6ICdzdmc6ZXhwcmVzc19zYXRjaGVsJyxcbiAgICBwaWNrdXBJc2xhbmQ6ICdzdW5zZXRiZWxsJyxcbiAgICBkZWxpdmVyeUlzbGFuZDogJ2dyZWVuaG91c2UnLFxuICAgIHJvdXRlR3JvdXA6ICdzdW5zZXRiZWxsJyxcbiAgICBiYXNlUG9pbnRzOiA2MjAsXG4gICAgd2FybUR1cmF0aW9uU2VjOiAwLFxuICAgIGNoaWxsZWREdXJhdGlvblNlYzogMCxcbiAgICBnb2FsS2luZDogJ3N3aWZ0JyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY19iZWxsX2dsYXNzJyxcbiAgICBydWxlOiAnZnJhZ2lsZV9nbGFzcycsXG4gICAgc3RpY2tlclBhdGg6ICdzdmc6ZnJhZ2lsZV9nbGFzcycsXG4gICAgcGlja3VwSXNsYW5kOiAnd2luZG1pbGwnLFxuICAgIGRlbGl2ZXJ5SXNsYW5kOiAnc3Vuc2V0YmVsbCcsXG4gICAgcm91dGVHcm91cDogJ3N1bnNldGJlbGwnLFxuICAgIGJhc2VQb2ludHM6IDY0MCxcbiAgICB3YXJtRHVyYXRpb25TZWM6IDAsXG4gICAgY2hpbGxlZER1cmF0aW9uU2VjOiAwLFxuICAgIGdvYWxLaW5kOiAnbWludCcsXG4gIH0sXG5cbiAgLy8gPT09IFYzIFJPVVRFIDE6IE9VVEVSIFNRVUFMTCBIQVJCT1IgKENyb3Nzd2luZCBkb2NraW5nKSA9PT1cbiAge1xuICAgIGlkOiAnY19zcXVhbGxfY2xvY2tzJyxcbiAgICBydWxlOiAnZnJhZ2lsZV9jbG9ja3MnLFxuICAgIHN0aWNrZXJQYXRoOiAnc3ZnOmZyYWdpbGVfY2xvY2tzJyxcbiAgICBwaWNrdXBJc2xhbmQ6ICdvdXRlcnNxdWFsbCcsXG4gICAgZGVsaXZlcnlJc2xhbmQ6ICdvdXRlcnNxdWFsbCcsXG4gICAgcm91dGVHcm91cDogJ291dGVyc3F1YWxsJyxcbiAgICBiYXNlUG9pbnRzOiA2NjAsXG4gICAgd2FybUR1cmF0aW9uU2VjOiAwLFxuICAgIGNoaWxsZWREdXJhdGlvblNlYzogMCxcbiAgICBnb2FsS2luZDogJ2J1bGxzZXllJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY19zcXVhbGxfcmVsYXknLFxuICAgIHJ1bGU6ICdyZWxheV9jYXJnbycsXG4gICAgc3RpY2tlclBhdGg6ICdzdmc6cmVsYXlfY2FyZ28nLFxuICAgIHBpY2t1cElzbGFuZDogJ291dGVyc3F1YWxsJyxcbiAgICByZWxheUlzbGFuZHM6IFsndGh1bmRlcmJ1b3knLCAnaGFyYm9yJ10sXG4gICAgZGVsaXZlcnlJc2xhbmQ6ICdvdXRlcnNxdWFsbCcsXG4gICAgcm91dGVHcm91cDogJ291dGVyc3F1YWxsJyxcbiAgICBiYXNlUG9pbnRzOiA3NjAsXG4gICAgd2FybUR1cmF0aW9uU2VjOiAwLFxuICAgIGNoaWxsZWREdXJhdGlvblNlYzogMCxcbiAgICBnb2FsS2luZDogJ3N3aWZ0JyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY19zcXVhbGxfcGxhbnRzJyxcbiAgICBydWxlOiAnbGl2aW5nX3BsYW50cycsXG4gICAgc3RpY2tlclBhdGg6ICdzdmc6bGl2aW5nX3BsYW50cycsXG4gICAgcGlja3VwSXNsYW5kOiAnZ3JlZW5ob3VzZScsXG4gICAgZGVsaXZlcnlJc2xhbmQ6ICdvdXRlcnNxdWFsbCcsXG4gICAgcm91dGVHcm91cDogJ291dGVyc3F1YWxsJyxcbiAgICBiYXNlUG9pbnRzOiA2NDAsXG4gICAgd2FybUR1cmF0aW9uU2VjOiAwLFxuICAgIGNoaWxsZWREdXJhdGlvblNlYzogMCxcbiAgICBnb2FsS2luZDogJ21pbnQnLFxuICB9LFxuXG4gIC8vID09PSBWMyBST1VURSAyOiBOSUdIVCBMQU5URVJOIFJPVVRFIChJbGx1bWluYXRlZCBzZXF1ZW50aWFsIGJlYWNvbnMpID09PVxuICB7XG4gICAgaWQ6ICdjX25pZ2h0X3JlbGF5JyxcbiAgICBydWxlOiAncmVsYXlfY2FyZ28nLFxuICAgIHN0aWNrZXJQYXRoOiAnc3ZnOnJlbGF5X2NhcmdvJyxcbiAgICBwaWNrdXBJc2xhbmQ6ICduaWdodGxhbnRlcm4nLFxuICAgIHJlbGF5SXNsYW5kczogWydncmVlbmhvdXNlJywgJ3N1bnNldGJlbGwnXSxcbiAgICBkZWxpdmVyeUlzbGFuZDogJ25pZ2h0bGFudGVybicsXG4gICAgcm91dGVHcm91cDogJ25pZ2h0bGFudGVybicsXG4gICAgYmFzZVBvaW50czogNzgwLFxuICAgIHdhcm1EdXJhdGlvblNlYzogMCxcbiAgICBjaGlsbGVkRHVyYXRpb25TZWM6IDAsXG4gICAgZ29hbEtpbmQ6ICdzd2lmdCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NfbmlnaHRfY2xvY2tzJyxcbiAgICBydWxlOiAnZnJhZ2lsZV9jbG9ja3MnLFxuICAgIHN0aWNrZXJQYXRoOiAnc3ZnOmZyYWdpbGVfY2xvY2tzJyxcbiAgICBwaWNrdXBJc2xhbmQ6ICdzdW5zZXRiZWxsJyxcbiAgICBkZWxpdmVyeUlzbGFuZDogJ25pZ2h0bGFudGVybicsXG4gICAgcm91dGVHcm91cDogJ25pZ2h0bGFudGVybicsXG4gICAgYmFzZVBvaW50czogNjgwLFxuICAgIHdhcm1EdXJhdGlvblNlYzogMCxcbiAgICBjaGlsbGVkRHVyYXRpb25TZWM6IDAsXG4gICAgZ29hbEtpbmQ6ICdidWxsc2V5ZScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NfbmlnaHRfcGxhbnRzJyxcbiAgICBydWxlOiAnbGl2aW5nX3BsYW50cycsXG4gICAgc3RpY2tlclBhdGg6ICdzdmc6bGl2aW5nX3BsYW50cycsXG4gICAgcGlja3VwSXNsYW5kOiAnbmlnaHRsYW50ZXJuJyxcbiAgICBkZWxpdmVyeUlzbGFuZDogJ2dyZWVuaG91c2UnLFxuICAgIHJvdXRlR3JvdXA6ICduaWdodGxhbnRlcm4nLFxuICAgIGJhc2VQb2ludHM6IDY1MCxcbiAgICB3YXJtRHVyYXRpb25TZWM6IDAsXG4gICAgY2hpbGxlZER1cmF0aW9uU2VjOiAwLFxuICAgIGdvYWxLaW5kOiAnbWludCcsXG4gIH0sXG5cbiAgLy8gPT09IFYzIFJPVVRFIDM6IEZST1pFTiBSSURHRSBDT0xEIENIQUlOIChXYXJtIHpvbmVzICsgY29vbGluZyBwaWNrdXBzKSA9PT1cbiAge1xuICAgIGlkOiAnY19yaWRnZV9wbGFudHMnLFxuICAgIHJ1bGU6ICdsaXZpbmdfcGxhbnRzJyxcbiAgICBzdGlja2VyUGF0aDogJ3N2ZzpsaXZpbmdfcGxhbnRzJyxcbiAgICBwaWNrdXBJc2xhbmQ6ICdmcm96ZW5yaWRnZScsXG4gICAgZGVsaXZlcnlJc2xhbmQ6ICdncmVlbmhvdXNlJyxcbiAgICByb3V0ZUdyb3VwOiAnZnJvemVucmlkZ2UnLFxuICAgIGJhc2VQb2ludHM6IDcwMCxcbiAgICB3YXJtRHVyYXRpb25TZWM6IDAsXG4gICAgY2hpbGxlZER1cmF0aW9uU2VjOiAwLFxuICAgIGdvYWxLaW5kOiAnbWludCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NfcmlkZ2VfY2hpbGxlZCcsXG4gICAgcnVsZTogJ2NoaWxsZWRfZnJ1aXQnLFxuICAgIHN0aWNrZXJQYXRoOiAnc3ZnOmNoaWxsZWRfZnJ1aXQnLFxuICAgIHBpY2t1cElzbGFuZDogJ2Zyb3plbnJpZGdlJyxcbiAgICBkZWxpdmVyeUlzbGFuZDogJ2ljZW1pc3QnLFxuICAgIHJvdXRlR3JvdXA6ICdmcm96ZW5yaWRnZScsXG4gICAgYmFzZVBvaW50czogNjYwLFxuICAgIHdhcm1EdXJhdGlvblNlYzogMCxcbiAgICBjaGlsbGVkRHVyYXRpb25TZWM6IDU0LFxuICAgIGdvYWxLaW5kOiAnc3dpZnQnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjX3JpZGdlX3JlbGF5JyxcbiAgICBydWxlOiAncmVsYXlfY2FyZ28nLFxuICAgIHN0aWNrZXJQYXRoOiAnc3ZnOnJlbGF5X2NhcmdvJyxcbiAgICBwaWNrdXBJc2xhbmQ6ICdmcm96ZW5yaWRnZScsXG4gICAgcmVsYXlJc2xhbmRzOiBbJ2ljZW1pc3QnLCAnZ3JlZW5ob3VzZSddLFxuICAgIGRlbGl2ZXJ5SXNsYW5kOiAnZnJvemVucmlkZ2UnLFxuICAgIHJvdXRlR3JvdXA6ICdmcm96ZW5yaWRnZScsXG4gICAgYmFzZVBvaW50czogNzkwLFxuICAgIHdhcm1EdXJhdGlvblNlYzogMCxcbiAgICBjaGlsbGVkRHVyYXRpb25TZWM6IDAsXG4gICAgZ29hbEtpbmQ6ICdidWxsc2V5ZScsXG4gIH0sXG5cbiAgLy8gPT09IFYzIFJPVVRFIDQ6IENMSUZGU0lERSBDSVRZIFNMSU5HIExJRlQgKFN1c3BlbmRlZCBoZWF2eSBsb2FkICsgZHJvcCB6b25lcykgPT09XG4gIHtcbiAgICBpZDogJ2NfY2xpZmZfc2xpbmdfY2xvY2tzJyxcbiAgICBydWxlOiAnZnJhZ2lsZV9jbG9ja3MnLFxuICAgIHN0aWNrZXJQYXRoOiAnc3ZnOmZyYWdpbGVfY2xvY2tzJyxcbiAgICBwaWNrdXBJc2xhbmQ6ICdjbGlmZmNpdHknLFxuICAgIGRlbGl2ZXJ5SXNsYW5kOiAnY2xpZmZjaXR5JyxcbiAgICBkZWxpdmVyeVBvc092ZXJyaWRlOiBbMTEyLCAzNC41LCAtMjIwXSxcbiAgICByb3V0ZUdyb3VwOiAnY2xpZmZjaXR5JyxcbiAgICBiYXNlUG9pbnRzOiA3MTAsXG4gICAgd2FybUR1cmF0aW9uU2VjOiAwLFxuICAgIGNoaWxsZWREdXJhdGlvblNlYzogMCxcbiAgICBzbGluZ0xvYWQ6IHRydWUsXG4gICAgZ29hbEtpbmQ6ICdidWxsc2V5ZScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NfY2xpZmZfc2xpbmdfaGVhdnknLFxuICAgIHJ1bGU6ICdvdmVyc2l6ZScsXG4gICAgc3RpY2tlclBhdGg6ICdzdmc6b3ZlcnNpemUnLFxuICAgIHBpY2t1cElzbGFuZDogJ3N1bnNldGJlbGwnLFxuICAgIGRlbGl2ZXJ5SXNsYW5kOiAnY2xpZmZjaXR5JyxcbiAgICBkZWxpdmVyeVBvc092ZXJyaWRlOiBbMTM0LCAyOS41LCAtMjE0XSxcbiAgICByb3V0ZUdyb3VwOiAnY2xpZmZjaXR5JyxcbiAgICBiYXNlUG9pbnRzOiA2ODAsXG4gICAgd2FybUR1cmF0aW9uU2VjOiAwLFxuICAgIGNoaWxsZWREdXJhdGlvblNlYzogMCxcbiAgICBzbGluZ0xvYWQ6IHRydWUsXG4gICAgZ29hbEtpbmQ6ICdtaW50JyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY19jbGlmZl9zbGluZ19yZWxheScsXG4gICAgcnVsZTogJ3JlbGF5X2NhcmdvJyxcbiAgICBzdGlja2VyUGF0aDogJ3N2ZzpyZWxheV9jYXJnbycsXG4gICAgcGlja3VwSXNsYW5kOiAnY2xpZmZjaXR5JyxcbiAgICByZWxheUlzbGFuZHM6IFsnc3Vuc2V0YmVsbCcsICdoYXJib3InXSxcbiAgICBkZWxpdmVyeUlzbGFuZDogJ2NsaWZmY2l0eScsXG4gICAgZGVsaXZlcnlQb3NPdmVycmlkZTogWzExMiwgMzQuNSwgLTIyMF0sXG4gICAgcm91dGVHcm91cDogJ2NsaWZmY2l0eScsXG4gICAgYmFzZVBvaW50czogODIwLFxuICAgIHdhcm1EdXJhdGlvblNlYzogMCxcbiAgICBjaGlsbGVkRHVyYXRpb25TZWM6IDAsXG4gICAgc2xpbmdMb2FkOiB0cnVlLFxuICAgIGdvYWxLaW5kOiAnc3dpZnQnLFxuICB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdlbmVyYXRlQ29udHJhY3RzRm9yUm91dGUoXG4gIG1vZGU6IFJ1bk1vZGUsXG4gIHJvdXRlR3JvdXA6IFJvdXRlR3JvdXBJZCxcbiAgdW5sb2NrZWRSb3V0ZXM6IFJvdXRlR3JvdXBJZFtdXG4pOiBDb250cmFjdERlZltdIHtcbiAgLy8gU3BlY2lmaWMgVjIgb3IgVjMgcm91dGUgc2VsZWN0ZWQgKG5vIGdyaW5kIGJhcnJpZXJzIHRvIHByYWN0aWNlIG9yIHJlcGxheSEpXG4gIGlmIChyb3V0ZUdyb3VwICE9PSAnY2xhc3NpYycpIHtcbiAgICBjb25zdCByb3V0ZUNvbnRyYWN0cyA9IEFMTF9DT05UUkFDVFMuZmlsdGVyKChjKSA9PiBjLnJvdXRlR3JvdXAgPT09IHJvdXRlR3JvdXApLm1hcCgoYykgPT4gKHsgLi4uYyB9KSk7XG4gICAgaWYgKHJvdXRlQ29udHJhY3RzLmxlbmd0aCA8IDMpIHtcbiAgICAgIGNvbnN0IGV4dHJhID1cbiAgICAgICAgcm91dGVHcm91cCA9PT0gJ2ljZW1pc3QnXG4gICAgICAgICAgPyBBTExfQ09OVFJBQ1RTLmZpbmQoKGMpID0+IGMuaWQgPT09ICdjX3RlYWN1cCcpXG4gICAgICAgICAgOiByb3V0ZUdyb3VwID09PSAndGh1bmRlcmJ1b3knXG4gICAgICAgICAgICA/IEFMTF9DT05UUkFDVFMuZmluZCgoYykgPT4gYy5pZCA9PT0gJ2NfbGV0dGVyJylcbiAgICAgICAgICAgIDogQUxMX0NPTlRSQUNUUy5maW5kKChjKSA9PiBjLmlkID09PSAnY19iZW50bycpO1xuICAgICAgaWYgKGV4dHJhKSByb3V0ZUNvbnRyYWN0cy5wdXNoKHsgLi4uZXh0cmEgfSk7XG4gICAgfVxuICAgIHJldHVybiByb3V0ZUNvbnRyYWN0cztcbiAgfVxuXG4gIC8vIENsYXNzaWMgb3IgbWl4ZWQgcHJvZ3Jlc3Npb24gcG9vbFxuICBjb25zdCB1bmxvY2tlZFNldCA9IG5ldyBTZXQ8Um91dGVHcm91cElkPihbXG4gICAgJ2NsYXNzaWMnLFxuICAgICdvdXRlcnNxdWFsbCcsXG4gICAgJ25pZ2h0bGFudGVybicsXG4gICAgJ2Zyb3plbnJpZGdlJyxcbiAgICAnY2xpZmZjaXR5JyxcbiAgICAuLi51bmxvY2tlZFJvdXRlcyxcbiAgXSk7XG4gIGNvbnN0IHBvb2wgPSBBTExfQ09OVFJBQ1RTLmZpbHRlcigoYykgPT4gdW5sb2NrZWRTZXQuaGFzKGMucm91dGVHcm91cCkpLm1hcCgoYykgPT4gKHsgLi4uYyB9KSk7XG5cbiAgaWYgKG1vZGUgPT09ICdkYWlseScpIHtcbiAgICBjb25zdCBzZWVkID0gcGFyc2VJbnQoZ2V0VG9kYXlEYXRlS2V5KCksIDEwKSB8fCAyMDI2MTIwNjtcbiAgICBjb25zdCBybmcgPSBtdWxiZXJyeTMyKHNlZWQpO1xuICAgIGZvciAobGV0IGkgPSBwb29sLmxlbmd0aCAtIDE7IGkgPiAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGogPSBNYXRoLmZsb29yKHJuZygpICogKGkgKyAxKSk7XG4gICAgICBbcG9vbFtpXSwgcG9vbFtqXV0gPSBbcG9vbFtqXSwgcG9vbFtpXV07XG4gICAgfVxuICAgIGNvbnN0IGZpcnN0V2luZG1pbGxJZHggPSBwb29sLmZpbmRJbmRleCgoYykgPT4gYy5waWNrdXBJc2xhbmQgPT09ICd3aW5kbWlsbCcpO1xuICAgIGlmIChmaXJzdFdpbmRtaWxsSWR4ID4gMCkge1xuICAgICAgW3Bvb2xbMF0sIHBvb2xbZmlyc3RXaW5kbWlsbElkeF1dID0gW3Bvb2xbZmlyc3RXaW5kbWlsbElkeF0sIHBvb2xbMF1dO1xuICAgIH1cbiAgICByZXR1cm4gcG9vbC5zbGljZSgwLCA0KTtcbiAgfVxuXG4gIGlmIChtb2RlID09PSAndGltZXRyaWFsJykge1xuICAgIHJldHVybiBwb29sLnNsaWNlKDAsIDQpLm1hcCgoYykgPT4gKHtcbiAgICAgIC4uLmMsXG4gICAgICBiYXNlUG9pbnRzOiBNYXRoLnJvdW5kKGMuYmFzZVBvaW50cyAqIDEuMjUpLFxuICAgICAgd2FybUR1cmF0aW9uU2VjOiBjLndhcm1EdXJhdGlvblNlYyA+IDAgPyBNYXRoLnJvdW5kKGMud2FybUR1cmF0aW9uU2VjICogMC44NSkgOiAwLFxuICAgICAgY2hpbGxlZER1cmF0aW9uU2VjOiBjLmNoaWxsZWREdXJhdGlvblNlYyA+IDAgPyBNYXRoLnJvdW5kKGMuY2hpbGxlZER1cmF0aW9uU2VjICogMC44NSkgOiAwLFxuICAgIH0pKTtcbiAgfVxuXG4gIC8vIEZyZWUgbW9kZTogc2hvdyA0IGNsYXNzaWMgKyAyIGFkZGl0aW9uYWwgdW5sb2NrZWQvVjMgaGlnaGxpZ2h0c1xuICBjb25zdCBjbGFzc2ljTGlzdCA9IHBvb2wuZmlsdGVyKChjKSA9PiBjLnJvdXRlR3JvdXAgPT09ICdjbGFzc2ljJyk7XG4gIGNvbnN0IGV4dHJhTGlzdCA9IHBvb2wuZmlsdGVyKChjKSA9PiBjLnJvdXRlR3JvdXAgIT09ICdjbGFzc2ljJykuc2xpY2UoMCwgMik7XG4gIHJldHVybiBbLi4uY2xhc3NpY0xpc3QsIC4uLmV4dHJhTGlzdF07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRTcGF3bkZvclJvdXRlKHJvdXRlR3JvdXA6IFJvdXRlR3JvdXBJZCk6IHsgcG9zOiBbbnVtYmVyLCBudW1iZXIsIG51bWJlcl07IHlhdzogbnVtYmVyIH0ge1xuICBpZiAocm91dGVHcm91cCA9PT0gJ2ljZW1pc3QnKSB7XG4gICAgcmV0dXJuIHsgcG9zOiBJU0xBTkRTLmljZW1pc3Quc3Bhd25Qb3MsIHlhdzogSVNMQU5EUy5pY2VtaXN0LnNwYXduWWF3IH07XG4gIH1cbiAgaWYgKHJvdXRlR3JvdXAgPT09ICd0aHVuZGVyYnVveScpIHtcbiAgICByZXR1cm4geyBwb3M6IElTTEFORFMudGh1bmRlcmJ1b3kuc3Bhd25Qb3MsIHlhdzogSVNMQU5EUy50aHVuZGVyYnVveS5zcGF3bllhdyB9O1xuICB9XG4gIGlmIChyb3V0ZUdyb3VwID09PSAnc3Vuc2V0YmVsbCcpIHtcbiAgICByZXR1cm4geyBwb3M6IElTTEFORFMuc3Vuc2V0YmVsbC5zcGF3blBvcywgeWF3OiBJU0xBTkRTLnN1bnNldGJlbGwuc3Bhd25ZYXcgfTtcbiAgfVxuICBpZiAocm91dGVHcm91cCA9PT0gJ291dGVyc3F1YWxsJykge1xuICAgIHJldHVybiB7IHBvczogSVNMQU5EUy5vdXRlcnNxdWFsbC5zcGF3blBvcywgeWF3OiBJU0xBTkRTLm91dGVyc3F1YWxsLnNwYXduWWF3IH07XG4gIH1cbiAgaWYgKHJvdXRlR3JvdXAgPT09ICduaWdodGxhbnRlcm4nKSB7XG4gICAgcmV0dXJuIHsgcG9zOiBJU0xBTkRTLm5pZ2h0bGFudGVybi5zcGF3blBvcywgeWF3OiBJU0xBTkRTLm5pZ2h0bGFudGVybi5zcGF3bllhdyB9O1xuICB9XG4gIGlmIChyb3V0ZUdyb3VwID09PSAnZnJvemVucmlkZ2UnKSB7XG4gICAgcmV0dXJuIHsgcG9zOiBJU0xBTkRTLmZyb3plbnJpZGdlLnNwYXduUG9zLCB5YXc6IElTTEFORFMuZnJvemVucmlkZ2Uuc3Bhd25ZYXcgfTtcbiAgfVxuICBpZiAocm91dGVHcm91cCA9PT0gJ2NsaWZmY2l0eScpIHtcbiAgICByZXR1cm4geyBwb3M6IElTTEFORFMuY2xpZmZjaXR5LnNwYXduUG9zLCB5YXc6IElTTEFORFMuY2xpZmZjaXR5LnNwYXduWWF3IH07XG4gIH1cbiAgcmV0dXJuIHsgcG9zOiBJU0xBTkRTLndpbmRtaWxsLnNwYXduUG9zLCB5YXc6IElTTEFORFMud2luZG1pbGwuc3Bhd25ZYXcgfTtcbn1cbiIsICJleHBvcnQgdHlwZSBTZnhOYW1lID0gJ2NsaWNrJyB8ICdwaWNrdXAnIHwgJ2RlbGl2ZXInIHwgJ2Jvb3N0JyB8ICdidW1wJyB8ICdkb2NrJztcblxuZXhwb3J0IGNsYXNzIEF1ZGlvU3lzdGVtIHtcbiAgcHJpdmF0ZSBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYmdtRWw6IEhUTUxBdWRpb0VsZW1lbnQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBiZ21Tb3VyY2U6IE1lZGlhRWxlbWVudEF1ZGlvU291cmNlTm9kZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcHJvcE9zYzogT3NjaWxsYXRvck5vZGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBwcm9wR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSByYWluTm9pc2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHJhaW5HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHNmeEJ1ZmZlcnMgPSBuZXcgTWFwPFNmeE5hbWUsIEF1ZGlvQnVmZmVyPigpO1xuICBwcml2YXRlIHVubG9ja2VkID0gZmFsc2U7XG4gIHByaXZhdGUgbXV0ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBsb2FkaW5nUHJvbWlzZTogUHJvbWlzZTx2b2lkPiB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKGluaXRpYWxNdXRlZCA9IGZhbHNlKSB7XG4gICAgdGhpcy5tdXRlZCA9IGluaXRpYWxNdXRlZDtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm11dGVkO1xuICB9XG5cbiAgcHVibGljIHNldE11dGVkKG11dGU6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLm11dGVkID0gbXV0ZTtcbiAgICBpZiAodGhpcy5tYXN0ZXJHYWluICYmIHRoaXMuY3R4KSB7XG4gICAgICB0aGlzLm1hc3RlckdhaW4uZ2Fpbi5zZXRUYXJnZXRBdFRpbWUobXV0ZSA/IDAgOiAxLCB0aGlzLmN0eC5jdXJyZW50VGltZSwgMC4wNCk7XG4gICAgfVxuICAgIGlmICh0aGlzLmJnbUVsKSB7XG4gICAgICB0aGlzLmJnbUVsLm11dGVkID0gbXV0ZTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLnNldE11dGVkKCF0aGlzLm11dGVkKTtcbiAgICByZXR1cm4gdGhpcy5tdXRlZDtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2soKTogdm9pZCB7XG4gICAgaWYgKHRoaXMudW5sb2NrZWQpIHtcbiAgICAgIGlmICh0aGlzLmN0eCAmJiB0aGlzLmN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgdm9pZCB0aGlzLmN0eC5yZXN1bWUoKTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmJnbUVsICYmIHRoaXMuYmdtRWwucGF1c2VkICYmICF0aGlzLm11dGVkKSB7XG4gICAgICAgIHZvaWQgdGhpcy5iZ21FbC5wbGF5KCkuY2F0Y2goKCkgPT4ge30pO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLnVubG9ja2VkID0gdHJ1ZTtcblxuICAgIGNvbnN0IEF1ZGlvQ3R4ID0gd2luZG93LkF1ZGlvQ29udGV4dCB8fCAod2luZG93IGFzIHVua25vd24gYXMgeyB3ZWJraXRBdWRpb0NvbnRleHQ6IHR5cGVvZiBBdWRpb0NvbnRleHQgfSkud2Via2l0QXVkaW9Db250ZXh0O1xuICAgIGlmICghQXVkaW9DdHgpIHJldHVybjtcblxuICAgIHRoaXMuY3R4ID0gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgdGhpcy5tYXN0ZXJHYWluID0gdGhpcy5jdHguY3JlYXRlR2FpbigpO1xuICAgIHRoaXMubWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gdGhpcy5tdXRlZCA/IDAgOiAxO1xuICAgIHRoaXMubWFzdGVyR2Fpbi5jb25uZWN0KHRoaXMuY3R4LmRlc3RpbmF0aW9uKTtcblxuICAgIC8vIExvb3BpbmcgQkdNXG4gICAgdGhpcy5iZ21FbCA9IG5ldyBBdWRpbygnYXNzZXRzL2F1ZGlvL2JnbV9za3lfcG9zdC5tcDMnKTtcbiAgICB0aGlzLmJnbUVsLmxvb3AgPSB0cnVlO1xuICAgIHRoaXMuYmdtRWwudm9sdW1lID0gMC4zNDtcbiAgICB0aGlzLmJnbUVsLm11dGVkID0gdGhpcy5tdXRlZDtcbiAgICB0cnkge1xuICAgICAgdGhpcy5iZ21Tb3VyY2UgPSB0aGlzLmN0eC5jcmVhdGVNZWRpYUVsZW1lbnRTb3VyY2UodGhpcy5iZ21FbCk7XG4gICAgICB0aGlzLmJnbUdhaW4gPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgICB0aGlzLmJnbUdhaW4uZ2Fpbi52YWx1ZSA9IDAuNDI7XG4gICAgICB0aGlzLmJnbVNvdXJjZS5jb25uZWN0KHRoaXMuYmdtR2Fpbik7XG4gICAgICB0aGlzLmJnbUdhaW4uY29ubmVjdCh0aGlzLm1hc3RlckdhaW4pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbGJhY2sgaWYgbWVkaWEgZWxlbWVudCByb3V0aW5nIGlzbid0IHBlcm1pdHRlZFxuICAgIH1cbiAgICB2b2lkIHRoaXMuYmdtRWwucGxheSgpLmNhdGNoKCgpID0+IHt9KTtcblxuICAgIC8vIFN1YnRsZSBzb2Z0IHByb3BlbGxlciBodW1cbiAgICB0aGlzLnByb3BPc2MgPSB0aGlzLmN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgdGhpcy5wcm9wT3NjLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgIHRoaXMucHJvcE9zYy5mcmVxdWVuY3kudmFsdWUgPSA1NDtcbiAgICBjb25zdCBwcm9wRmlsdGVyID0gdGhpcy5jdHguY3JlYXRlQmlxdWFkRmlsdGVyKCk7XG4gICAgcHJvcEZpbHRlci50eXBlID0gJ2xvd3Bhc3MnO1xuICAgIHByb3BGaWx0ZXIuZnJlcXVlbmN5LnZhbHVlID0gMTc1O1xuICAgIHRoaXMucHJvcEdhaW4gPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgdGhpcy5wcm9wR2Fpbi5nYWluLnZhbHVlID0gMDtcbiAgICB0aGlzLnByb3BPc2MuY29ubmVjdChwcm9wRmlsdGVyKTtcbiAgICBwcm9wRmlsdGVyLmNvbm5lY3QodGhpcy5wcm9wR2Fpbik7XG4gICAgdGhpcy5wcm9wR2Fpbi5jb25uZWN0KHRoaXMubWFzdGVyR2Fpbik7XG4gICAgdGhpcy5wcm9wT3NjLnN0YXJ0KCk7XG5cbiAgICAvLyBTb2Z0IGZpbHRlcmVkIG5vaXNlIGZvciByYWluL3dpbmQgYW1iaWVuY2VcbiAgICBjb25zdCBub2lzZUxlbiA9IHRoaXMuY3R4LnNhbXBsZVJhdGUgKiAyO1xuICAgIGNvbnN0IG5vaXNlQnVmID0gdGhpcy5jdHguY3JlYXRlQnVmZmVyKDEsIG5vaXNlTGVuLCB0aGlzLmN0eC5zYW1wbGVSYXRlKTtcbiAgICBjb25zdCBkYXRhID0gbm9pc2VCdWYuZ2V0Q2hhbm5lbERhdGEoMCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBub2lzZUxlbjsgaSsrKSB7XG4gICAgICBkYXRhW2ldID0gKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiAwLjU7XG4gICAgfVxuICAgIHRoaXMucmFpbk5vaXNlID0gdGhpcy5jdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgdGhpcy5yYWluTm9pc2UuYnVmZmVyID0gbm9pc2VCdWY7XG4gICAgdGhpcy5yYWluTm9pc2UubG9vcCA9IHRydWU7XG4gICAgY29uc3QgcmFpbkZpbHRlciA9IHRoaXMuY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgIHJhaW5GaWx0ZXIudHlwZSA9ICdiYW5kcGFzcyc7XG4gICAgcmFpbkZpbHRlci5mcmVxdWVuY3kudmFsdWUgPSA5NTA7XG4gICAgcmFpbkZpbHRlci5RLnZhbHVlID0gMC44O1xuICAgIHRoaXMucmFpbkdhaW4gPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgdGhpcy5yYWluR2Fpbi5nYWluLnZhbHVlID0gMDtcbiAgICB0aGlzLnJhaW5Ob2lzZS5jb25uZWN0KHJhaW5GaWx0ZXIpO1xuICAgIHJhaW5GaWx0ZXIuY29ubmVjdCh0aGlzLnJhaW5HYWluKTtcbiAgICB0aGlzLnJhaW5HYWluLmNvbm5lY3QodGhpcy5tYXN0ZXJHYWluKTtcbiAgICB0aGlzLnJhaW5Ob2lzZS5zdGFydCgpO1xuXG4gICAgdGhpcy5sb2FkaW5nUHJvbWlzZSA9IHRoaXMucHJlbG9hZFNmeCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBwcmVsb2FkU2Z4KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICghdGhpcy5jdHgpIHJldHVybjtcbiAgICBjb25zdCBmaWxlczogUmVjb3JkPFNmeE5hbWUsIHN0cmluZz4gPSB7XG4gICAgICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2JyxcbiAgICAgIHBpY2t1cDogJ2Fzc2V0cy9hdWRpby9zZnhfcGlja3VwLndhdicsXG4gICAgICBkZWxpdmVyOiAnYXNzZXRzL2F1ZGlvL3NmeF9kZWxpdmVyLndhdicsXG4gICAgICBib29zdDogJ2Fzc2V0cy9hdWRpby9zZnhfYm9vc3Qud2F2JyxcbiAgICAgIGJ1bXA6ICdhc3NldHMvYXVkaW8vc2Z4X2J1bXAud2F2JyxcbiAgICAgIGRvY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2RvY2sud2F2JyxcbiAgICB9O1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgKE9iamVjdC5rZXlzKGZpbGVzKSBhcyBTZnhOYW1lW10pLm1hcChhc3luYyAobmFtZSkgPT4ge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IHJlc3AgPSBhd2FpdCBmZXRjaChmaWxlc1tuYW1lXSk7XG4gICAgICAgICAgaWYgKCFyZXNwLm9rKSByZXR1cm47XG4gICAgICAgICAgY29uc3QgYXJyID0gYXdhaXQgcmVzcC5hcnJheUJ1ZmZlcigpO1xuICAgICAgICAgIGlmICh0aGlzLmN0eCkge1xuICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgdGhpcy5jdHguZGVjb2RlQXVkaW9EYXRhKGFycik7XG4gICAgICAgICAgICB0aGlzLnNmeEJ1ZmZlcnMuc2V0KG5hbWUsIGJ1Zik7XG4gICAgICAgICAgfVxuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBpZ25vcmUgZGVjb2RlL2ZldGNoIGZhaWx1cmUgaW4gaGVhZGxlc3MgbW9kZVxuICAgICAgICB9XG4gICAgICB9KVxuICAgICk7XG4gIH1cblxuICBwdWJsaWMgcGxheVNmeChuYW1lOiBTZnhOYW1lLCB2b2x1bWUgPSAwLjY1KTogdm9pZCB7XG4gICAgaWYgKHRoaXMubXV0ZWQgfHwgIXRoaXMuY3R4IHx8ICF0aGlzLm1hc3RlckdhaW4pIHJldHVybjtcbiAgICBjb25zdCBidWYgPSB0aGlzLnNmeEJ1ZmZlcnMuZ2V0KG5hbWUpO1xuICAgIGlmICghYnVmKSB7XG4gICAgICB2b2lkIHRoaXMubG9hZGluZ1Byb21pc2U7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNyYyA9IHRoaXMuY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgIHNyYy5idWZmZXIgPSBidWY7XG4gICAgY29uc3QgZyA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBnLmdhaW4udmFsdWUgPSB2b2x1bWU7XG4gICAgc3JjLmNvbm5lY3QoZyk7XG4gICAgZy5jb25uZWN0KHRoaXMubWFzdGVyR2Fpbik7XG4gICAgc3JjLnN0YXJ0KCk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlQW1iaWVuY2UoaXNGbHlpbmc6IGJvb2xlYW4sIHNwZWVkUmF0aW86IG51bWJlciwgaXNCb29zdGluZzogYm9vbGVhbiwgaW5SYWluOiBib29sZWFuLCBpbldpbmQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY3R4IHx8ICF0aGlzLnByb3BPc2MgfHwgIXRoaXMucHJvcEdhaW4gfHwgIXRoaXMucmFpbkdhaW4pIHJldHVybjtcbiAgICBjb25zdCBub3cgPSB0aGlzLmN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCB0YXJnZXRQcm9wR2FpbiA9IGlzRmx5aW5nID8gKDAuMDM1ICsgc3BlZWRSYXRpbyAqIDAuMDQ1ICsgKGlzQm9vc3RpbmcgPyAwLjAzIDogMCkpIDogMDtcbiAgICBjb25zdCB0YXJnZXRQcm9wRnJlcSA9IDQ4ICsgc3BlZWRSYXRpbyAqIDM0ICsgKGlzQm9vc3RpbmcgPyAyNCA6IDApO1xuICAgIHRoaXMucHJvcEdhaW4uZ2Fpbi5zZXRUYXJnZXRBdFRpbWUodGFyZ2V0UHJvcEdhaW4sIG5vdywgMC4wOCk7XG4gICAgdGhpcy5wcm9wT3NjLmZyZXF1ZW5jeS5zZXRUYXJnZXRBdFRpbWUodGFyZ2V0UHJvcEZyZXEsIG5vdywgMC4wOCk7XG5cbiAgICBjb25zdCB0YXJnZXRBbWIgPSBpc0ZseWluZyA/ICgoaW5SYWluID8gMC4wOSA6IDApICsgKGluV2luZCA/IDAuMDUgOiAwKSkgOiAwO1xuICAgIHRoaXMucmFpbkdhaW4uZ2Fpbi5zZXRUYXJnZXRBdFRpbWUodGFyZ2V0QW1iLCBub3csIDAuMTIpO1xuICB9XG59XG4iLCAiaW1wb3J0ICogYXMgVEhSRUUgZnJvbSAndGhyZWUnO1xuaW1wb3J0IHR5cGUge1xuICBDb2xsaWRlclNwaGVyZSxcbiAgQ3Jvc3N3aW5kWm9uZSxcbiAgRnJvc3RHdXN0Wm9uZSxcbiAgSXNsYW5kRmxvb3JDb2xsaWRlcixcbiAgTG9hZG91dElkLFxuICBOaWdodEJlYWNvbixcbiAgUGFyY2VsUnVsZSxcbiAgUmFpbkNsb3VkLFxuICBTa3lIYXphcmQsXG4gIFN0b3JtQ2xvdWQsXG4gIFRoZXJtYWxab25lLFxuICBVcGRyYWZ0UmluZyxcbiAgV2luZFpvbmUsXG59IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBGbGlnaHRJbnB1dCB7XG4gIGZvcndhcmQ6IG51bWJlcjsgLy8gLTEuLjFcbiAgdHVybjogbnVtYmVyOyAvLyAtMSAobGVmdCkgLi4gMSAocmlnaHQpXG4gIGFzY2VuZDogbnVtYmVyOyAvLyAtMS4uMVxuICBib29zdDogYm9vbGVhbjtcbiAgcmVjb3ZlclByZXNzZWQ6IGJvb2xlYW47XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgRmxpZ2h0U3RlcFJlc3VsdCB7XG4gIGNvbGxpZGVkOiBib29sZWFuO1xuICBpblJhaW46IGJvb2xlYW47XG4gIGluV2luZDogYm9vbGVhbjtcbiAgaW5TaG9ydGN1dFdpbmQ6IGJvb2xlYW47XG4gIGluRnJvc3RHdXN0OiBib29sZWFuO1xuICBmcm9zdEJsb2NrZWRCeUNoYXJtOiBib29sZWFuO1xuICBpblN0b3JtQ2xvdWQ6IGJvb2xlYW47XG4gIGluQ3Jvc3N3aW5kOiBib29sZWFuO1xuICBpbldhcm1ab25lOiBib29sZWFuO1xuICBpbkNvbGRab25lOiBib29sZWFuO1xuICBoaXROaWdodEJlYWNvbkluZGV4OiBudW1iZXI7XG4gIGhpdFVwZHJhZnRSaW5nOiBib29sZWFuO1xuICBoaXRIYXphcmRLaW5kOiAnZ3VzdF9raXRlJyB8ICdwb3N0YWxfZHJvbmUnIHwgbnVsbDtcbiAgYXV0b1N0YWJpbGl6aW5nOiBib29sZWFuO1xuICByZWNvdmVyZWQ6IGJvb2xlYW47XG4gIGJvb3N0U3RhcnRlZDogYm9vbGVhbjtcbiAgYXBwcm9hY2hTcGVlZDogbnVtYmVyO1xuICB2ZXJ0aWNhbFNwZWVkOiBudW1iZXI7XG4gIHNsaW5nU3dpbmdNYWc6IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBGbGlnaHRFbnYge1xuICBjb2xsaWRlcnM6IENvbGxpZGVyU3BoZXJlW107XG4gIGlzbGFuZEZsb29yczogSXNsYW5kRmxvb3JDb2xsaWRlcltdO1xuICB3aW5kWm9uZXM6IFdpbmRab25lW107XG4gIGNyb3Nzd2luZFpvbmVzOiBDcm9zc3dpbmRab25lW107XG4gIG5pZ2h0QmVhY29uczogTmlnaHRCZWFjb25bXTtcbiAgdGhlcm1hbFpvbmVzOiBUaGVybWFsWm9uZVtdO1xuICByYWluQ2xvdWRzOiBSYWluQ2xvdWRbXTtcbiAgZnJvc3RHdXN0czogRnJvc3RHdXN0Wm9uZVtdO1xuICBzdG9ybUNsb3VkczogU3Rvcm1DbG91ZFtdO1xuICB1cGRyYWZ0UmluZ3M6IFVwZHJhZnRSaW5nW107XG4gIGhhemFyZHM6IFNreUhhemFyZFtdO1xufVxuXG5leHBvcnQgY2xhc3MgRmxpZ2h0Q29udHJvbGxlciB7XG4gIHB1YmxpYyByZWFkb25seSByb290ID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIHByaXZhdGUgcmVhZG9ubHkgdmlzdWFsVGlsdCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBwcml2YXRlIHJlYWRvbmx5IHNsaW5nUGl2b3QgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgcHJpdmF0ZSBwcm9wZWxsZXI6IFRIUkVFLk9iamVjdDNEIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgc2NhcmZUYWlsOiBUSFJFRS5PYmplY3QzRCB8IG51bGwgPSBudWxsO1xuXG4gIHB1YmxpYyBwb3MgPSBuZXcgVEhSRUUuVmVjdG9yMygwLCAxMi41LCAzNCk7XG4gIHB1YmxpYyB2ZWwgPSBuZXcgVEhSRUUuVmVjdG9yMygwLCAwLCAwKTtcbiAgcHVibGljIHlhdyA9IDA7IC8vIDAgZmFjZXMgLVpcbiAgcHVibGljIHNwZWVkID0gMDtcbiAgcHVibGljIGJvb3N0RW5lcmd5ID0gMTAwOyAvLyAwLi4xMDBcbiAgcHVibGljIGlzQm9vc3RpbmcgPSBmYWxzZTtcblxuICBwcml2YXRlIHlhd1ZlbCA9IDA7XG4gIHByaXZhdGUgbGFzdFNhZmVQb3MgPSBuZXcgVEhSRUUuVmVjdG9yMygwLCAxMi41LCAzNCk7XG4gIHByaXZhdGUgbGFzdFNhZmVZYXcgPSAwO1xuICBwcml2YXRlIGJ1bXBDb29sZG93biA9IDA7XG4gIHByaXZhdGUgdXBkcmFmdENvb2xkb3duID0gMDtcbiAgcHJpdmF0ZSB3YXNCb29zdGluZyA9IGZhbHNlO1xuICBwcml2YXRlIGJhbmtBbmdsZSA9IDA7XG4gIHByaXZhdGUgcGl0Y2hBbmdsZSA9IDA7XG4gIHByaXZhdGUgcHJvcEJvdW5jZVBoYXNlID0gMDtcblxuICAvLyBWMyBTdXNwZW5kZWQgU2xpbmcgTG9hZCBwZW5kdWx1bSBzdGF0ZVxuICBwcml2YXRlIHByZXZWZWwgPSBuZXcgVEhSRUUuVmVjdG9yMygpO1xuICBwcml2YXRlIHNsaW5nQW5nbGVYID0gMDtcbiAgcHJpdmF0ZSBzbGluZ0FuZ2xlWiA9IDA7XG4gIHByaXZhdGUgc2xpbmdWZWxYID0gMDtcbiAgcHJpdmF0ZSBzbGluZ1ZlbFogPSAwO1xuXG4gIC8vIENhbWVyYSBlYXNpbmcgc3RhdGVcbiAgcHJpdmF0ZSBjYW1Qb3MgPSBuZXcgVEhSRUUuVmVjdG9yMygwLCAxOCwgNDgpO1xuICBwcml2YXRlIGNhbUxvb2sgPSBuZXcgVEhSRUUuVmVjdG9yMygwLCAxMiwgMjQpO1xuXG4gIGNvbnN0cnVjdG9yKGFpcnNoaXBNb2RlbDogVEhSRUUuR3JvdXAsIHNsaW5nQ3JhdGVNb2RlbD86IFRIUkVFLkdyb3VwKSB7XG4gICAgdGhpcy52aXN1YWxUaWx0LmFkZChhaXJzaGlwTW9kZWwpO1xuICAgIHRoaXMucm9vdC5hZGQodGhpcy52aXN1YWxUaWx0KTtcbiAgICB0aGlzLnByb3BlbGxlciA9IGFpcnNoaXBNb2RlbC5nZXRPYmplY3RCeU5hbWUoJ1Byb3BlbGxlcicpID8/IG51bGw7XG4gICAgdGhpcy5zY2FyZlRhaWwgPSBhaXJzaGlwTW9kZWwuZ2V0T2JqZWN0QnlOYW1lKCdTY2FyZlRhaWwnKSA/PyBudWxsO1xuXG4gICAgLy8gQnVpbGQgdmlzaWJsZSBzdXNwZW5kZWQgc2xpbmcgY2FibGUgKyBjcmF0ZSB1bmRlcm5lYXRoIGFpcnNoaXBcbiAgICB0aGlzLnNsaW5nUGl2b3QucG9zaXRpb24uc2V0KDAsIDAuMiwgMCk7XG4gICAgdGhpcy5zbGluZ1Bpdm90LnZpc2libGUgPSBmYWxzZTtcbiAgICBjb25zdCBjYWJsZUdlbyA9IG5ldyBUSFJFRS5DeWxpbmRlckdlb21ldHJ5KDAuMDU1LCAwLjA1NSwgMi44LCA4KTtcbiAgICBjb25zdCBjYWJsZU1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweDNiM2Q0Miwgcm91Z2huZXNzOiAwLjUsIG1ldGFsbmVzczogMC40NSB9KTtcbiAgICBjb25zdCBjYWJsZSA9IG5ldyBUSFJFRS5NZXNoKGNhYmxlR2VvLCBjYWJsZU1hdCk7XG4gICAgY2FibGUucG9zaXRpb24ueSA9IC0xLjQ7XG4gICAgdGhpcy5zbGluZ1Bpdm90LmFkZChjYWJsZSk7XG5cbiAgICBjb25zdCBob29rUmluZyA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgbmV3IFRIUkVFLlRvcnVzR2VvbWV0cnkoMC4yNCwgMC4wNiwgOCwgMTYpLFxuICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4ZjRiNzQwLCByb3VnaG5lc3M6IDAuMywgbWV0YWxuZXNzOiAwLjQgfSlcbiAgICApO1xuICAgIGhvb2tSaW5nLnBvc2l0aW9uLnkgPSAtMi44O1xuICAgIHRoaXMuc2xpbmdQaXZvdC5hZGQoaG9va1JpbmcpO1xuXG4gICAgaWYgKHNsaW5nQ3JhdGVNb2RlbCkge1xuICAgICAgY29uc3QgY3JhdGUgPSBzbGluZ0NyYXRlTW9kZWwuY2xvbmUodHJ1ZSk7XG4gICAgICBjcmF0ZS5wb3NpdGlvbi55ID0gLTQuNjU7XG4gICAgICB0aGlzLnNsaW5nUGl2b3QuYWRkKGNyYXRlKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgYm94ID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICAgIG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSgxLjYsIDEuNCwgMS42KSxcbiAgICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4ZDA4ODRhLCByb3VnaG5lc3M6IDAuNyB9KVxuICAgICAgKTtcbiAgICAgIGJveC5wb3NpdGlvbi55ID0gLTMuNztcbiAgICAgIHRoaXMuc2xpbmdQaXZvdC5hZGQoYm94KTtcbiAgICB9XG4gICAgdGhpcy5yb290LmFkZCh0aGlzLnNsaW5nUGl2b3QpO1xuICAgIHRoaXMuc3luY1RyYW5zZm9ybSgpO1xuICB9XG5cbiAgcHVibGljIHJlc2V0VG9TdGFydCgpOiB2b2lkIHtcbiAgICB0aGlzLnJlc2V0VG9TcGF3bihbMCwgMTEuNSwgMzRdLCAwKTtcbiAgfVxuXG4gIHB1YmxpYyByZXNldFRvU3Bhd24oc3Bhd25Qb3M6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyXSwgc3Bhd25ZYXc6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMucG9zLnNldChzcGF3blBvc1swXSwgc3Bhd25Qb3NbMV0sIHNwYXduUG9zWzJdKTtcbiAgICB0aGlzLnZlbC5zZXQoMCwgMCwgMCk7XG4gICAgdGhpcy5wcmV2VmVsLnNldCgwLCAwLCAwKTtcbiAgICB0aGlzLnlhdyA9IHNwYXduWWF3O1xuICAgIHRoaXMueWF3VmVsID0gMDtcbiAgICB0aGlzLnNwZWVkID0gNjtcbiAgICB0aGlzLmJvb3N0RW5lcmd5ID0gMTAwO1xuICAgIHRoaXMuaXNCb29zdGluZyA9IGZhbHNlO1xuICAgIHRoaXMud2FzQm9vc3RpbmcgPSBmYWxzZTtcbiAgICB0aGlzLmJhbmtBbmdsZSA9IDA7XG4gICAgdGhpcy5waXRjaEFuZ2xlID0gMDtcbiAgICB0aGlzLnNsaW5nQW5nbGVYID0gMDtcbiAgICB0aGlzLnNsaW5nQW5nbGVaID0gMDtcbiAgICB0aGlzLnNsaW5nVmVsWCA9IDA7XG4gICAgdGhpcy5zbGluZ1ZlbFogPSAwO1xuICAgIHRoaXMuc2xpbmdQaXZvdC52aXNpYmxlID0gZmFsc2U7XG4gICAgdGhpcy5sYXN0U2FmZVBvcy5jb3B5KHRoaXMucG9zKTtcbiAgICB0aGlzLmxhc3RTYWZlWWF3ID0gdGhpcy55YXc7XG5cbiAgICBjb25zdCBiYWNrWCA9IE1hdGguc2luKHNwYXduWWF3KSAqIDE2O1xuICAgIGNvbnN0IGJhY2taID0gTWF0aC5jb3Moc3Bhd25ZYXcpICogMTY7XG4gICAgdGhpcy5jYW1Qb3Muc2V0KHRoaXMucG9zLnggKyBiYWNrWCwgdGhpcy5wb3MueSArIDUuNSwgdGhpcy5wb3MueiArIGJhY2taKTtcbiAgICB0aGlzLmNhbUxvb2suc2V0KHRoaXMucG9zLnggLSBiYWNrWCAqIDAuNiwgdGhpcy5wb3MueSArIDAuNSwgdGhpcy5wb3MueiAtIGJhY2taICogMC42KTtcbiAgICB0aGlzLnN5bmNUcmFuc2Zvcm0oKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRTYWZlUG9pbnQocDogVEhSRUUuVmVjdG9yMywgeWF3OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmxhc3RTYWZlUG9zLmNvcHkocCk7XG4gICAgdGhpcy5sYXN0U2FmZVBvcy55ICs9IDQuNTtcbiAgICB0aGlzLmxhc3RTYWZlWWF3ID0geWF3O1xuICB9XG5cbiAgcHVibGljIHJlY292ZXJUb1NhZmVQb2ludCgpOiB2b2lkIHtcbiAgICB0aGlzLnBvcy5jb3B5KHRoaXMubGFzdFNhZmVQb3MpO1xuICAgIHRoaXMudmVsLnNldCgwLCAwLCAwKTtcbiAgICB0aGlzLnByZXZWZWwuc2V0KDAsIDAsIDApO1xuICAgIHRoaXMueWF3ID0gdGhpcy5sYXN0U2FmZVlhdztcbiAgICB0aGlzLnlhd1ZlbCA9IDA7XG4gICAgdGhpcy5zcGVlZCA9IDQ7XG4gICAgdGhpcy5zbGluZ0FuZ2xlWCA9IDA7XG4gICAgdGhpcy5zbGluZ0FuZ2xlWiA9IDA7XG4gICAgdGhpcy5zbGluZ1ZlbFggPSAwO1xuICAgIHRoaXMuc2xpbmdWZWxaID0gMDtcbiAgICB0aGlzLnN5bmNUcmFuc2Zvcm0oKTtcbiAgfVxuXG4gIHB1YmxpYyBzbmFwTmVhcih0YXJnZXRQb3M6IFRIUkVFLlZlY3RvcjMpOiB2b2lkIHtcbiAgICB0aGlzLnBvcy5zZXQodGFyZ2V0UG9zLngsIHRhcmdldFBvcy55ICsgMS41LCB0YXJnZXRQb3MueiArIDEuMik7XG4gICAgdGhpcy52ZWwuc2V0KDAsIDAsIDApO1xuICAgIHRoaXMucHJldlZlbC5zZXQoMCwgMCwgMCk7XG4gICAgdGhpcy5zcGVlZCA9IDI7XG4gICAgdGhpcy5zbGluZ0FuZ2xlWCA9IDA7XG4gICAgdGhpcy5zbGluZ0FuZ2xlWiA9IDA7XG4gICAgdGhpcy5zbGluZ1ZlbFggPSAwO1xuICAgIHRoaXMuc2xpbmdWZWxaID0gMDtcbiAgICB0aGlzLnN5bmNUcmFuc2Zvcm0oKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwKFxuICAgIGR0OiBudW1iZXIsXG4gICAgaW5wdXQ6IEZsaWdodElucHV0LFxuICAgIGxvYWRvdXQ6IExvYWRvdXRJZCxcbiAgICBlbnY6IEZsaWdodEVudixcbiAgICBhY3RpdmVEb2NrUG9zOiBUSFJFRS5WZWN0b3IzIHwgbnVsbCxcbiAgICBjYXJyeWluZ1J1bGU6IFBhcmNlbFJ1bGUgfCBudWxsLFxuICAgIHdpbmRCb29zdEFjdGl2ZTogYm9vbGVhbixcbiAgICBmcm9zdFNoaWVsZEFjdGl2ZTogYm9vbGVhbixcbiAgICBzbGluZ0FjdGl2ZSA9IGZhbHNlXG4gICk6IEZsaWdodFN0ZXBSZXN1bHQge1xuICAgIHRoaXMuYnVtcENvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5idW1wQ29vbGRvd24gLSBkdCk7XG4gICAgdGhpcy51cGRyYWZ0Q29vbGRvd24gPSBNYXRoLm1heCgwLCB0aGlzLnVwZHJhZnRDb29sZG93biAtIGR0KTtcblxuICAgIGxldCByZWNvdmVyZWQgPSBmYWxzZTtcbiAgICBpZiAoaW5wdXQucmVjb3ZlclByZXNzZWQpIHtcbiAgICAgIHRoaXMucmVjb3ZlclRvU2FmZVBvaW50KCk7XG4gICAgICByZWNvdmVyZWQgPSB0cnVlO1xuICAgIH1cblxuICAgIGNvbnN0IHR1cmJvQm9udXMgPSBsb2Fkb3V0ID09PSAndHVyYm8nID8gMS4zIDogMS4wO1xuICAgIGNvbnN0IGN1c2hpb25Cb251cyA9IGxvYWRvdXQgPT09ICdjdXNoaW9uJyA/IDEuMjUgOiAxLjA7XG4gICAgY29uc3Qgd2luZFRva2VuTXVsdCA9IHdpbmRCb29zdEFjdGl2ZSA/IDEuMjUgOiAxLjA7XG5cbiAgICAvLyBCb29zdCBlbmVyZ3kgbWFuYWdlbWVudFxuICAgIGNvbnN0IHdhbnRzQm9vc3QgPSBpbnB1dC5ib29zdCAmJiB0aGlzLmJvb3N0RW5lcmd5ID4gNjtcbiAgICB0aGlzLmlzQm9vc3RpbmcgPSB3YW50c0Jvb3N0O1xuICAgIGNvbnN0IGJvb3N0U3RhcnRlZCA9IHRoaXMuaXNCb29zdGluZyAmJiAhdGhpcy53YXNCb29zdGluZztcbiAgICB0aGlzLndhc0Jvb3N0aW5nID0gdGhpcy5pc0Jvb3N0aW5nO1xuICAgIGlmICh0aGlzLmlzQm9vc3RpbmcpIHtcbiAgICAgIHRoaXMuYm9vc3RFbmVyZ3kgPSBNYXRoLm1heCgwLCB0aGlzLmJvb3N0RW5lcmd5IC0gZHQgKiAod2luZEJvb3N0QWN0aXZlID8gMTggOiAzMikpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJvb3N0RW5lcmd5ID0gTWF0aC5taW4oMTAwLCB0aGlzLmJvb3N0RW5lcmd5ICsgZHQgKiAobG9hZG91dCA9PT0gJ3R1cmJvJyA/IDI0IDogMTYpKTtcbiAgICB9XG5cbiAgICAvLyBZYXcgdHVybmluZzogT3ZlcnNpemUgb3IgU2xpbmcgTG9hZCBpbmNyZWFzZXMgdHVybiBpbmVydGlhIVxuICAgIGNvbnN0IGlzT3ZlcnNpemUgPSBjYXJyeWluZ1J1bGUgPT09ICdvdmVyc2l6ZSc7XG4gICAgY29uc3QgaGVhdnlDYXJyeSA9IGlzT3ZlcnNpemUgfHwgc2xpbmdBY3RpdmU7XG4gICAgY29uc3QgdHVyblJhdGUgPSBpc092ZXJzaXplID8gMS40OCA6IHNsaW5nQWN0aXZlID8gMS42NSA6IDEuOTU7XG4gICAgY29uc3QgdGFyZ2V0WWF3VmVsID0gLWlucHV0LnR1cm4gKiB0dXJuUmF0ZTtcbiAgICBjb25zdCB5YXdSZXNwb25zaXZlbmVzcyA9IGlzT3ZlcnNpemUgPyAyLjYgOiBzbGluZ0FjdGl2ZSA/IDQuOCA6IDEyLjA7XG4gICAgdGhpcy55YXdWZWwgKz0gKHRhcmdldFlhd1ZlbCAtIHRoaXMueWF3VmVsKSAqIE1hdGgubWluKDEsIGR0ICogeWF3UmVzcG9uc2l2ZW5lc3MpO1xuICAgIHRoaXMueWF3ICs9IHRoaXMueWF3VmVsICogZHQ7XG5cbiAgICAvLyBGb3J3YXJkIHNwZWVkICYgdGhyb3R0bGVcbiAgICBjb25zdCB3ZWlnaHRTY2FsZSA9IHNsaW5nQWN0aXZlID8gMC45IDogMS4wO1xuICAgIGNvbnN0IG1heFNwZWVkID0gKHRoaXMuaXNCb29zdGluZyA/IDM0ICogdHVyYm9Cb251cyA6IDIyKSAqIHdpbmRUb2tlbk11bHQgKiB3ZWlnaHRTY2FsZTtcbiAgICBjb25zdCBtaW5TcGVlZCA9IC01O1xuICAgIGxldCB0YXJnZXRTcGVlZCA9IDguNSAqIHdpbmRUb2tlbk11bHQgKiB3ZWlnaHRTY2FsZTtcbiAgICBpZiAoaW5wdXQuZm9yd2FyZCA+IDAuMDUpIHtcbiAgICAgIHRhcmdldFNwZWVkID0gMjIgKiBpbnB1dC5mb3J3YXJkICogd2luZFRva2VuTXVsdCAqIHdlaWdodFNjYWxlO1xuICAgIH0gZWxzZSBpZiAoaW5wdXQuZm9yd2FyZCA8IC0wLjA1KSB7XG4gICAgICB0YXJnZXRTcGVlZCA9IDUgKiBpbnB1dC5mb3J3YXJkO1xuICAgIH1cbiAgICBpZiAodGhpcy5pc0Jvb3N0aW5nKSB7XG4gICAgICB0YXJnZXRTcGVlZCA9IG1heFNwZWVkO1xuICAgIH1cbiAgICB0aGlzLnNwZWVkICs9ICh0YXJnZXRTcGVlZCAtIHRoaXMuc3BlZWQpICogTWF0aC5taW4oMSwgZHQgKiAzLjYpO1xuICAgIHRoaXMuc3BlZWQgPSBNYXRoLm1heChtaW5TcGVlZCwgTWF0aC5taW4obWF4U3BlZWQsIHRoaXMuc3BlZWQpKTtcblxuICAgIGNvbnN0IGZ3ZFggPSAtTWF0aC5zaW4odGhpcy55YXcpO1xuICAgIGNvbnN0IGZ3ZFogPSAtTWF0aC5jb3ModGhpcy55YXcpO1xuXG4gICAgY29uc3QgZGVzaXJlZFZ4ID0gZndkWCAqIHRoaXMuc3BlZWQ7XG4gICAgY29uc3QgZGVzaXJlZFZ6ID0gZndkWiAqIHRoaXMuc3BlZWQ7XG4gICAgY29uc3QgY2xpbWJSYXRlID0gaXNPdmVyc2l6ZSA/IDEwLjUgOiBzbGluZ0FjdGl2ZSA/IDEwLjIgOiAxMi41O1xuICAgIGNvbnN0IHdlaWdodFNpbmsgPSBzbGluZ0FjdGl2ZSAmJiBNYXRoLmFicyhpbnB1dC5hc2NlbmQpIDwgMC4wNSA/IC0wLjQ1IDogMDtcbiAgICBjb25zdCBkZXNpcmVkVnkgPSBpbnB1dC5hc2NlbmQgKiBjbGltYlJhdGUgKyB3ZWlnaHRTaW5rO1xuXG4gICAgY29uc3QgaG9yaXpSZXNwb25zZSA9IGhlYXZ5Q2FycnkgPyAyLjggOiA0LjI7XG4gICAgdGhpcy52ZWwueCArPSAoZGVzaXJlZFZ4IC0gdGhpcy52ZWwueCkgKiBNYXRoLm1pbigxLCBkdCAqIGhvcml6UmVzcG9uc2UpO1xuICAgIHRoaXMudmVsLnogKz0gKGRlc2lyZWRWeiAtIHRoaXMudmVsLnopICogTWF0aC5taW4oMSwgZHQgKiBob3JpelJlc3BvbnNlKTtcbiAgICB0aGlzLnZlbC55ICs9IChkZXNpcmVkVnkgLSB0aGlzLnZlbC55KSAqIE1hdGgubWluKDEsIGR0ICogNC44KTtcblxuICAgIC8vIFdpbmQgc3RyZWFtbGluZSBmb3JjZXNcbiAgICBsZXQgaW5XaW5kID0gZmFsc2U7XG4gICAgbGV0IGluU2hvcnRjdXRXaW5kID0gZmFsc2U7XG4gICAgZm9yIChjb25zdCB3eiBvZiBlbnYud2luZFpvbmVzKSB7XG4gICAgICBjb25zdCBzZWcgPSB3ei5lbmQuY2xvbmUoKS5zdWIod3ouc3RhcnQpO1xuICAgICAgY29uc3QgbGVuU3EgPSBzZWcubGVuZ3RoU3EoKTtcbiAgICAgIGNvbnN0IHQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCB0aGlzLnBvcy5jbG9uZSgpLnN1Yih3ei5zdGFydCkuZG90KHNlZykgLyBNYXRoLm1heChsZW5TcSwgMC4wMDEpKSk7XG4gICAgICBjb25zdCBjbG9zZXN0ID0gd3ouc3RhcnQuY2xvbmUoKS5hZGRTY2FsZWRWZWN0b3Ioc2VnLCB0KTtcbiAgICAgIGlmICh0aGlzLnBvcy5kaXN0YW5jZVRvKGNsb3Nlc3QpIDw9IHd6LnJhZGl1cykge1xuICAgICAgICBpbldpbmQgPSB0cnVlO1xuICAgICAgICBpZiAod3ouaXNTaG9ydGN1dCkgaW5TaG9ydGN1dFdpbmQgPSB0cnVlO1xuICAgICAgICB0aGlzLnZlbC5hZGRTY2FsZWRWZWN0b3Iod3ouZGlyLCB3ei5zdHJlbmd0aCAqIGR0ICogMS40NSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVjMgT3V0ZXIgU3F1YWxsIEhhcmJvciBsYXRlcmFsIGNyb3Nzd2luZCBkb2NraW5nIHpvbmVzXG4gICAgbGV0IGluQ3Jvc3N3aW5kID0gZmFsc2U7XG4gICAgZm9yIChjb25zdCBjdyBvZiBlbnYuY3Jvc3N3aW5kWm9uZXMpIHtcbiAgICAgIGNvbnN0IGhvcml6ID0gTWF0aC5oeXBvdCh0aGlzLnBvcy54IC0gY3cuY2VudGVyLngsIHRoaXMucG9zLnogLSBjdy5jZW50ZXIueik7XG4gICAgICBpZiAoaG9yaXogPD0gY3cucmFkaXVzICYmIE1hdGguYWJzKHRoaXMucG9zLnkgLSBjdy5jZW50ZXIueSkgPD0gMTgpIHtcbiAgICAgICAgaW5Dcm9zc3dpbmQgPSB0cnVlO1xuICAgICAgICBpbldpbmQgPSB0cnVlO1xuICAgICAgICBjb25zdCBmYWxsb2ZmID0gMS4wIC0gKGhvcml6IC8gY3cucmFkaXVzKSAqIDAuMzU7XG4gICAgICAgIHRoaXMudmVsLmFkZFNjYWxlZFZlY3Rvcihjdy5kaXIsIGN3LnN0cmVuZ3RoICogZmFsbG9mZiAqIGR0ICogMS44NSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVjIgTW92aW5nIEZyb3N0IEd1c3RzIChJY2UtTWlzdCBHb3JnZSlcbiAgICBsZXQgaW5Gcm9zdEd1c3QgPSBmYWxzZTtcbiAgICBsZXQgZnJvc3RCbG9ja2VkQnlDaGFybSA9IGZhbHNlO1xuICAgIGZvciAoY29uc3QgZmcgb2YgZW52LmZyb3N0R3VzdHMpIHtcbiAgICAgIGlmICh0aGlzLnBvcy5kaXN0YW5jZVRvKGZnLmNlbnRlcikgPD0gZmcucmFkaXVzKSB7XG4gICAgICAgIGlmIChmcm9zdFNoaWVsZEFjdGl2ZSkge1xuICAgICAgICAgIGZyb3N0QmxvY2tlZEJ5Q2hhcm0gPSB0cnVlO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGluRnJvc3RHdXN0ID0gdHJ1ZTtcbiAgICAgICAgICB0aGlzLnZlbC5hZGRTY2FsZWRWZWN0b3IoZmcucHVzaERpciwgZmcuc3RyZW5ndGggKiBkdCAqIDEuNSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBWMyBXYXJtICYgQ29sZCBUaGVybWFsIFpvbmVzIChGcm96ZW4gUmlkZ2UgQ29sZCBDaGFpbiAmIHdhcm0gcGxhemFzKVxuICAgIGxldCBpbldhcm1ab25lID0gZmFsc2U7XG4gICAgbGV0IGluQ29sZFpvbmUgPSBmYWxzZTtcbiAgICBmb3IgKGNvbnN0IHR6IG9mIGVudi50aGVybWFsWm9uZXMpIHtcbiAgICAgIGlmICh0aGlzLnBvcy5kaXN0YW5jZVRvKHR6LmNlbnRlcikgPD0gdHoucmFkaXVzKSB7XG4gICAgICAgIGlmICh0ei5raW5kID09PSAnd2FybScpIHtcbiAgICAgICAgICBpbldhcm1ab25lID0gdHJ1ZTtcbiAgICAgICAgICAvLyBHZW50bGUgdGhlcm1hbCB1cGRyYWZ0IGJ1b3lhbmN5IVxuICAgICAgICAgIHRoaXMudmVsLnkgKz0gMi4yICogZHQ7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgaW5Db2xkWm9uZSA9IHRydWU7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGluV2FybVpvbmUpIHtcbiAgICAgIGluQ29sZFpvbmUgPSBmYWxzZTtcbiAgICB9XG5cbiAgICAvLyBWMyBTZXF1ZW50aWFsIE5pZ2h0IExhbnRlcm4gQmVhY29uc1xuICAgIGxldCBoaXROaWdodEJlYWNvbkluZGV4ID0gLTE7XG4gICAgZm9yIChjb25zdCBuYiBvZiBlbnYubmlnaHRCZWFjb25zKSB7XG4gICAgICBpZiAobmIucGFzc2VkKSBjb250aW51ZTtcbiAgICAgIGlmICh0aGlzLnBvcy5kaXN0YW5jZVRvKG5iLnBvcykgPD0gbmIucmFkaXVzKSB7XG4gICAgICAgIG5iLnBhc3NlZCA9IHRydWU7XG4gICAgICAgIGhpdE5pZ2h0QmVhY29uSW5kZXggPSBuYi5pbmRleDtcbiAgICAgICAgaW5XaW5kID0gdHJ1ZTtcbiAgICAgICAgaW5TaG9ydGN1dFdpbmQgPSB0cnVlO1xuICAgICAgICB0aGlzLmJvb3N0RW5lcmd5ID0gTWF0aC5taW4oMTAwLCB0aGlzLmJvb3N0RW5lcmd5ICsgMjQpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBWMiBTd2VlcGluZyBIYXJtbGVzcyBTdG9ybSBDbG91ZHMgKFRodW5kZXIgQnVveSBIYXJib3IpXG4gICAgbGV0IGluU3Rvcm1DbG91ZCA9IGZhbHNlO1xuICAgIGZvciAoY29uc3Qgc2Mgb2YgZW52LnN0b3JtQ2xvdWRzKSB7XG4gICAgICBjb25zdCBob3JpeiA9IE1hdGguaHlwb3QodGhpcy5wb3MueCAtIHNjLmNlbnRlci54LCB0aGlzLnBvcy56IC0gc2MuY2VudGVyLnopO1xuICAgICAgaWYgKGhvcml6IDwgc2MucmFkaXVzICYmIE1hdGguYWJzKHRoaXMucG9zLnkgLSBzYy5jZW50ZXIueSkgPCAxMSkge1xuICAgICAgICBpblN0b3JtQ2xvdWQgPSB0cnVlO1xuICAgICAgICBpbldpbmQgPSB0cnVlO1xuICAgICAgICB0aGlzLnZlbC54ICs9IE1hdGguc2luKHNjLnBoYXNlICsgdGhpcy5wb3MueiAqIDAuMSkgKiA5LjUgKiBkdDtcbiAgICAgICAgdGhpcy52ZWwueiArPSBNYXRoLmNvcyhzYy5waGFzZSArIHRoaXMucG9zLnggKiAwLjEpICogOS41ICogZHQ7XG4gICAgICAgIHRoaXMudmVsLnkgKz0gTWF0aC5zaW4odGhpcy5wb3MueCAqIDAuMjUpICogNC4wICogZHQ7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVjIgVGltZWQgVXBkcmFmdCBSaW5ncyAoU3Vuc2V0IEJlbGwgR2FyZGVucylcbiAgICBsZXQgaGl0VXBkcmFmdFJpbmcgPSBmYWxzZTtcbiAgICBmb3IgKGNvbnN0IHVyIG9mIGVudi51cGRyYWZ0UmluZ3MpIHtcbiAgICAgIGlmICghdXIuYWN0aXZlKSBjb250aW51ZTtcbiAgICAgIGlmICh0aGlzLnBvcy5kaXN0YW5jZVRvKHVyLmNlbnRlcikgPD0gdXIucmFkaXVzICYmIHRoaXMudXBkcmFmdENvb2xkb3duIDw9IDApIHtcbiAgICAgICAgaGl0VXBkcmFmdFJpbmcgPSB0cnVlO1xuICAgICAgICBpbldpbmQgPSB0cnVlO1xuICAgICAgICBpblNob3J0Y3V0V2luZCA9IHRydWU7XG4gICAgICAgIHRoaXMudmVsLmFkZFNjYWxlZFZlY3Rvcih1ci5kaXIsIDIyKTtcbiAgICAgICAgdGhpcy5ib29zdEVuZXJneSA9IE1hdGgubWluKDEwMCwgdGhpcy5ib29zdEVuZXJneSArIDMwKTtcbiAgICAgICAgdGhpcy51cGRyYWZ0Q29vbGRvd24gPSAxLjQ7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVjEgUmFpbiBjbG91ZCBkZXRlY3Rpb25cbiAgICBsZXQgaW5SYWluID0gZmFsc2U7XG4gICAgZm9yIChjb25zdCByYyBvZiBlbnYucmFpbkNsb3Vkcykge1xuICAgICAgY29uc3QgaG9yaXogPSBNYXRoLmh5cG90KHRoaXMucG9zLnggLSByYy5jZW50ZXIueCwgdGhpcy5wb3MueiAtIHJjLmNlbnRlci56KTtcbiAgICAgIGlmIChob3JpeiA8IHJjLnJhZGl1cyAmJiB0aGlzLnBvcy55IDwgcmMuY2VudGVyLnkgKyA3ICYmIHRoaXMucG9zLnkgPiByYy5jZW50ZXIueSAtIDE2KSB7XG4gICAgICAgIGluUmFpbiA9IHRydWU7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQXV0by1zdGFiaWxpemUgd2hlbiBhcHByb2FjaGluZyBhY3RpdmUgZG9jayBsYW5kaW5nIHJpbmdcbiAgICBsZXQgYXV0b1N0YWJpbGl6aW5nID0gZmFsc2U7XG4gICAgaWYgKGFjdGl2ZURvY2tQb3MpIHtcbiAgICAgIGNvbnN0IHRvRG9jayA9IGFjdGl2ZURvY2tQb3MuY2xvbmUoKS5zdWIodGhpcy5wb3MpO1xuICAgICAgY29uc3QgZGlzdCA9IHRvRG9jay5sZW5ndGgoKTtcbiAgICAgIGNvbnN0IGdlbnRsZVJlcXVpcmVkID0gY2FycnlpbmdSdWxlID09PSAnZnJhZ2lsZV9nbGFzcycgfHwgY2FycnlpbmdSdWxlID09PSAnZnJhZ2lsZV9jbG9ja3MnO1xuICAgICAgY29uc3QgcHVsbFJhZGl1cyA9IGluQ3Jvc3N3aW5kID8gOS41IDogMTMuNTtcbiAgICAgIGlmIChkaXN0IDwgcHVsbFJhZGl1cyAmJiAhdGhpcy5pc0Jvb3N0aW5nICYmICghZ2VudGxlUmVxdWlyZWQgfHwgdGhpcy52ZWwubGVuZ3RoKCkgPCAxNSkpIHtcbiAgICAgICAgYXV0b1N0YWJpbGl6aW5nID0gdHJ1ZTtcbiAgICAgICAgY29uc3QgYmFzZVB1bGwgPSBnZW50bGVSZXF1aXJlZCA/IDMuMCA6IGluQ3Jvc3N3aW5kID8gMi40IDogNC4yO1xuICAgICAgICBjb25zdCBwdWxsID0gKDEgLSBkaXN0IC8gcHVsbFJhZGl1cykgKiBiYXNlUHVsbCAqIGN1c2hpb25Cb251cztcbiAgICAgICAgdGhpcy52ZWwueCArPSAodG9Eb2NrLnggKiAxLjYgLSB0aGlzLnZlbC54KSAqIE1hdGgubWluKDEsIGR0ICogcHVsbCk7XG4gICAgICAgIHRoaXMudmVsLnkgKz0gKCh0b0RvY2sueSArIDAuOCkgKiAxLjggLSB0aGlzLnZlbC55KSAqIE1hdGgubWluKDEsIGR0ICogcHVsbCk7XG4gICAgICAgIHRoaXMudmVsLnogKz0gKHRvRG9jay56ICogMS42IC0gdGhpcy52ZWwueikgKiBNYXRoLm1pbigxLCBkdCAqIHB1bGwpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFYzIFN1c3BlbmRlZCBTbGluZyBMb2FkIHBlbmR1bHVtIGR5bmFtaWNzXG4gICAgdGhpcy5zbGluZ1Bpdm90LnZpc2libGUgPSBzbGluZ0FjdGl2ZTtcbiAgICBpZiAoc2xpbmdBY3RpdmUpIHtcbiAgICAgIGNvbnN0IGF4ID0gKHRoaXMudmVsLnggLSB0aGlzLnByZXZWZWwueCkgLyBNYXRoLm1heChkdCwgMC4wMDUpO1xuICAgICAgY29uc3QgYXogPSAodGhpcy52ZWwueiAtIHRoaXMucHJldlZlbC56KSAvIE1hdGgubWF4KGR0LCAwLjAwNSk7XG4gICAgICAvLyBUcmFuc2Zvcm0gd29ybGQgYWNjZWwgaW50byBzaGlwLWxvY2FsIHJpZ2h0IC8gZm9yd2FyZCBheGVzXG4gICAgICBjb25zdCByaWdodFggPSBNYXRoLmNvcyh0aGlzLnlhdyk7XG4gICAgICBjb25zdCByaWdodFogPSAtTWF0aC5zaW4odGhpcy55YXcpO1xuICAgICAgY29uc3QgbG9jYWxSaWdodEFjYyA9IGF4ICogcmlnaHRYICsgYXogKiByaWdodFo7XG4gICAgICBjb25zdCBsb2NhbEZ3ZEFjYyA9IGF4ICogZndkWCArIGF6ICogZndkWjtcblxuICAgICAgY29uc3Qgc3ByaW5nSyA9IDE1LjA7XG4gICAgICBjb25zdCBkYW1waW5nID0gMy4yO1xuICAgICAgY29uc3QgYWNjWCA9IGxvY2FsRndkQWNjICogMC4wMjUgLSB0aGlzLnNsaW5nQW5nbGVYICogc3ByaW5nSyAtIHRoaXMuc2xpbmdWZWxYICogZGFtcGluZztcbiAgICAgIGNvbnN0IGFjY1ogPSAtbG9jYWxSaWdodEFjYyAqIDAuMDI1IC0gdGhpcy5zbGluZ0FuZ2xlWiAqIHNwcmluZ0sgLSB0aGlzLnNsaW5nVmVsWiAqIGRhbXBpbmc7XG4gICAgICB0aGlzLnNsaW5nVmVsWCArPSBhY2NYICogZHQ7XG4gICAgICB0aGlzLnNsaW5nVmVsWiArPSBhY2NaICogZHQ7XG4gICAgICB0aGlzLnNsaW5nQW5nbGVYID0gTWF0aC5tYXgoLTAuNTUsIE1hdGgubWluKDAuNTUsIHRoaXMuc2xpbmdBbmdsZVggKyB0aGlzLnNsaW5nVmVsWCAqIGR0KSk7XG4gICAgICB0aGlzLnNsaW5nQW5nbGVaID0gTWF0aC5tYXgoLTAuNTUsIE1hdGgubWluKDAuNTUsIHRoaXMuc2xpbmdBbmdsZVogKyB0aGlzLnNsaW5nVmVsWiAqIGR0KSk7XG5cbiAgICAgIC8vIFN1YnRsZSBwZW5kdWx1bSBmZWVkYmFjayBmb3JjZSBvbnRvIGFpcnNoaXAgdmVsb2NpdHlcbiAgICAgIHRoaXMudmVsLnggKz0gKHJpZ2h0WCAqIE1hdGguc2luKHRoaXMuc2xpbmdBbmdsZVopIC0gZndkWCAqIE1hdGguc2luKHRoaXMuc2xpbmdBbmdsZVgpKSAqIDMuNSAqIGR0O1xuICAgICAgdGhpcy52ZWwueiArPSAocmlnaHRaICogTWF0aC5zaW4odGhpcy5zbGluZ0FuZ2xlWikgLSBmd2RaICogTWF0aC5zaW4odGhpcy5zbGluZ0FuZ2xlWCkpICogMy41ICogZHQ7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc2xpbmdBbmdsZVggKj0gMC44NTtcbiAgICAgIHRoaXMuc2xpbmdBbmdsZVogKj0gMC44NTtcbiAgICAgIHRoaXMuc2xpbmdWZWxYID0gMDtcbiAgICAgIHRoaXMuc2xpbmdWZWxaID0gMDtcbiAgICB9XG4gICAgdGhpcy5wcmV2VmVsLmNvcHkodGhpcy52ZWwpO1xuXG4gICAgLy8gSW50ZWdyYXRlIHBvc2l0aW9uXG4gICAgdGhpcy5wb3MuYWRkU2NhbGVkVmVjdG9yKHRoaXMudmVsLCBkdCk7XG5cbiAgICAvLyBTb2Z0IHdvcmxkIGJvdW5kcyAmIGxvdy1hbHRpdHVkZSBjbG91ZCBjdXNoaW9uIHJlY292ZXJ5IChleHBhbmRlZCBmb3IgYWxsIDEwIFYzIGlzbGFuZHMpXG4gICAgaWYgKHRoaXMucG9zLnkgPCAtMzIpIHtcbiAgICAgIHRoaXMucmVjb3ZlclRvU2FmZVBvaW50KCk7XG4gICAgICByZWNvdmVyZWQgPSB0cnVlO1xuICAgIH1cbiAgICB0aGlzLnBvcy55ID0gTWF0aC5taW4oODUsIHRoaXMucG9zLnkpO1xuICAgIHRoaXMucG9zLnggPSBNYXRoLm1heCgtMjk1LCBNYXRoLm1pbigyOTUsIHRoaXMucG9zLngpKTtcbiAgICB0aGlzLnBvcy56ID0gTWF0aC5tYXgoLTI4NSwgTWF0aC5taW4oMTMwLCB0aGlzLnBvcy56KSk7XG5cbiAgICAvLyBHZW50bGUgYm91bmNlIGNvbGxpc2lvbiBhZ2FpbnN0IGlzbGFuZCBmbG9vciBzbGFicywgbGFuZG1hcmsgdG93ZXJzICYgbW92aW5nIHNreSBoYXphcmRzXG4gICAgbGV0IGNvbGxpZGVkID0gZmFsc2U7XG4gICAgbGV0IGhpdEhhemFyZEtpbmQ6ICdndXN0X2tpdGUnIHwgJ3Bvc3RhbF9kcm9uZScgfCBudWxsID0gbnVsbDtcbiAgICBjb25zdCBzaGlwUmFkaXVzID0gMS44O1xuXG4gICAgZm9yIChjb25zdCBmbCBvZiBlbnYuaXNsYW5kRmxvb3JzKSB7XG4gICAgICBjb25zdCBob3JpeiA9IE1hdGguaHlwb3QodGhpcy5wb3MueCAtIGZsLmNlbnRlclgsIHRoaXMucG9zLnogLSBmbC5jZW50ZXJaKTtcbiAgICAgIGlmIChob3JpeiA8IGZsLnJhZGl1cyAmJiB0aGlzLnBvcy55IDwgZmwudG9wWSArIHNoaXBSYWRpdXMgJiYgdGhpcy5wb3MueSA+IGZsLmJvdHRvbVkpIHtcbiAgICAgICAgdGhpcy5wb3MueSA9IGZsLnRvcFkgKyBzaGlwUmFkaXVzICsgMC4yNTtcbiAgICAgICAgaWYgKHRoaXMudmVsLnkgPCAtNC41ICYmIHRoaXMuYnVtcENvb2xkb3duIDw9IDApIHtcbiAgICAgICAgICBjb2xsaWRlZCA9IHRydWU7XG4gICAgICAgICAgdGhpcy5idW1wQ29vbGRvd24gPSAwLjc1O1xuICAgICAgICB9XG4gICAgICAgIHRoaXMudmVsLnkgPSBNYXRoLm1heCh0aGlzLnZlbC55LCA0LjUpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAoY29uc3QgY29sIG9mIGVudi5jb2xsaWRlcnMpIHtcbiAgICAgIGNvbnN0IGRpZmYgPSB0aGlzLnBvcy5jbG9uZSgpLnN1Yihjb2wuY2VudGVyKTtcbiAgICAgIGNvbnN0IGQgPSBkaWZmLmxlbmd0aCgpO1xuICAgICAgY29uc3QgbWluRCA9IGNvbC5yYWRpdXMgKyBzaGlwUmFkaXVzO1xuICAgICAgaWYgKGQgPCBtaW5EICYmIGQgPiAwLjAwMSkge1xuICAgICAgICBkaWZmLmRpdmlkZVNjYWxhcihkKTtcbiAgICAgICAgdGhpcy5wb3MuY29weShjb2wuY2VudGVyKS5hZGRTY2FsZWRWZWN0b3IoZGlmZiwgbWluRCArIDAuMzUpO1xuICAgICAgICB0aGlzLnZlbC5hZGRTY2FsZWRWZWN0b3IoZGlmZiwgOS41KTtcbiAgICAgICAgdGhpcy52ZWwueSA9IE1hdGgubWF4KHRoaXMudmVsLnksIDMuNSk7XG4gICAgICAgIGlmICh0aGlzLmJ1bXBDb29sZG93biA8PSAwKSB7XG4gICAgICAgICAgY29sbGlkZWQgPSB0cnVlO1xuICAgICAgICAgIHRoaXMuYnVtcENvb2xkb3duID0gMC43NTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIE1vdmluZyBTa3kgSGF6YXJkcyAoR3VzdCBLaXRlcyAmIFJvZ3VlIFBvc3RhbCBEcm9uZXMpXG4gICAgZm9yIChjb25zdCBoeiBvZiBlbnYuaGF6YXJkcykge1xuICAgICAgY29uc3QgZGlmZiA9IHRoaXMucG9zLmNsb25lKCkuc3ViKGh6LnBvcyk7XG4gICAgICBjb25zdCBkID0gZGlmZi5sZW5ndGgoKTtcbiAgICAgIGNvbnN0IG1pbkQgPSBoei5yYWRpdXMgKyBzaGlwUmFkaXVzO1xuICAgICAgaWYgKGQgPCBtaW5EICYmIGQgPiAwLjAwMSkge1xuICAgICAgICBkaWZmLmRpdmlkZVNjYWxhcihkKTtcbiAgICAgICAgdGhpcy5wb3MuY29weShoei5wb3MpLmFkZFNjYWxlZFZlY3RvcihkaWZmLCBtaW5EICsgMC41KTtcbiAgICAgICAgdGhpcy52ZWwuYWRkU2NhbGVkVmVjdG9yKGRpZmYsIGh6LmtpbmQgPT09ICdndXN0X2tpdGUnID8gMTIuMCA6IDEwLjUpO1xuICAgICAgICB0aGlzLnZlbC55ID0gTWF0aC5tYXgodGhpcy52ZWwueSwgMy4yKTtcbiAgICAgICAgaWYgKHRoaXMuYnVtcENvb2xkb3duIDw9IDApIHtcbiAgICAgICAgICBjb2xsaWRlZCA9IHRydWU7XG4gICAgICAgICAgaGl0SGF6YXJkS2luZCA9IGh6LmtpbmQ7XG4gICAgICAgICAgdGhpcy5idW1wQ29vbGRvd24gPSAwLjk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBWaXN1YWwgYW5pbWF0aW9uczogYmFua2luZywgcGl0Y2gsIHByb3BlbGxlciwgd2F2aW5nIHNjYXJmLCBzbGluZyBwZW5kdWx1bVxuICAgIGNvbnN0IHRhcmdldEJhbmsgPSAtaW5wdXQudHVybiAqIChoZWF2eUNhcnJ5ID8gMC4yOCA6IDAuMzYpO1xuICAgIGNvbnN0IHRhcmdldFBpdGNoID0gaW5wdXQuYXNjZW5kICogMC4yNCArICh0aGlzLmlzQm9vc3RpbmcgPyAtMC4wOCA6IDApO1xuICAgIHRoaXMuYmFua0FuZ2xlICs9ICh0YXJnZXRCYW5rIC0gdGhpcy5iYW5rQW5nbGUpICogTWF0aC5taW4oMSwgZHQgKiA2LjUpO1xuICAgIHRoaXMucGl0Y2hBbmdsZSArPSAodGFyZ2V0UGl0Y2ggLSB0aGlzLnBpdGNoQW5nbGUpICogTWF0aC5taW4oMSwgZHQgKiA2LjUpO1xuXG4gICAgdGhpcy5wcm9wQm91bmNlUGhhc2UgKz0gZHQgKiAodGhpcy5pc0Jvb3N0aW5nID8gMzYgOiAyMCArIE1hdGguYWJzKHRoaXMuc3BlZWQpICogMC42KTtcbiAgICBpZiAodGhpcy5wcm9wZWxsZXIpIHtcbiAgICAgIHRoaXMucHJvcGVsbGVyLnJvdGF0aW9uLnogKz0gZHQgKiAodGhpcy5pc0Jvb3N0aW5nID8gMzQgOiAxOCArIE1hdGguYWJzKHRoaXMuc3BlZWQpICogMC41NSk7XG4gICAgICBjb25zdCBib3VuY2UgPSAxICsgTWF0aC5zaW4odGhpcy5wcm9wQm91bmNlUGhhc2UpICogMC4wNztcbiAgICAgIHRoaXMucHJvcGVsbGVyLnNjYWxlLnNldChib3VuY2UsIDEgLyBNYXRoLnNxcnQoYm91bmNlKSwgMSk7XG4gICAgfVxuICAgIGlmICh0aGlzLnNjYXJmVGFpbCkge1xuICAgICAgdGhpcy5zY2FyZlRhaWwucm90YXRpb24ueSA9IE1hdGguc2luKHRoaXMucHJvcEJvdW5jZVBoYXNlICogMC40NSkgKiAwLjI4O1xuICAgIH1cblxuICAgIHRoaXMuc3luY1RyYW5zZm9ybSgpO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIGNvbGxpZGVkLFxuICAgICAgaW5SYWluLFxuICAgICAgaW5XaW5kLFxuICAgICAgaW5TaG9ydGN1dFdpbmQsXG4gICAgICBpbkZyb3N0R3VzdCxcbiAgICAgIGZyb3N0QmxvY2tlZEJ5Q2hhcm0sXG4gICAgICBpblN0b3JtQ2xvdWQsXG4gICAgICBpbkNyb3Nzd2luZCxcbiAgICAgIGluV2FybVpvbmUsXG4gICAgICBpbkNvbGRab25lLFxuICAgICAgaGl0TmlnaHRCZWFjb25JbmRleCxcbiAgICAgIGhpdFVwZHJhZnRSaW5nLFxuICAgICAgaGl0SGF6YXJkS2luZCxcbiAgICAgIGF1dG9TdGFiaWxpemluZyxcbiAgICAgIHJlY292ZXJlZCxcbiAgICAgIGJvb3N0U3RhcnRlZCxcbiAgICAgIGFwcHJvYWNoU3BlZWQ6IHRoaXMudmVsLmxlbmd0aCgpLFxuICAgICAgdmVydGljYWxTcGVlZDogdGhpcy52ZWwueSxcbiAgICAgIHNsaW5nU3dpbmdNYWc6IE1hdGguaHlwb3QodGhpcy5zbGluZ0FuZ2xlWCwgdGhpcy5zbGluZ0FuZ2xlWiksXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGVJZGxlU2hvd2Nhc2UoZHQ6IG51bWJlciwgZWxhcHNlZDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5zbGluZ1Bpdm90LnZpc2libGUgPSBmYWxzZTtcbiAgICB0aGlzLnBvcy5zZXQoTWF0aC5zaW4oZWxhcHNlZCAqIDAuMjYpICogMjQsIDE1LjUgKyBNYXRoLnNpbihlbGFwc2VkICogMS4xKSAqIDEuMiwgMjggKyBNYXRoLmNvcyhlbGFwc2VkICogMC4yNikgKiAxNCk7XG4gICAgdGhpcy55YXcgPSAtZWxhcHNlZCAqIDAuMjYgKyBNYXRoLlBJICogMC41O1xuICAgIHRoaXMuYmFua0FuZ2xlID0gMC4xNDtcbiAgICB0aGlzLnBpdGNoQW5nbGUgPSBNYXRoLmNvcyhlbGFwc2VkICogMS4xKSAqIDAuMDU7XG4gICAgaWYgKHRoaXMucHJvcGVsbGVyKSB7XG4gICAgICB0aGlzLnByb3BlbGxlci5yb3RhdGlvbi56ICs9IGR0ICogMTY7XG4gICAgfVxuICAgIGlmICh0aGlzLnNjYXJmVGFpbCkge1xuICAgICAgdGhpcy5zY2FyZlRhaWwucm90YXRpb24ueSA9IE1hdGguc2luKGVsYXBzZWQgKiA3LjUpICogMC4yNDtcbiAgICB9XG4gICAgdGhpcy5zeW5jVHJhbnNmb3JtKCk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlQ2FtZXJhKGNhbWVyYTogVEhSRUUuUGVyc3BlY3RpdmVDYW1lcmEsIGR0OiBudW1iZXIsIGlzVGl0bGU6IGJvb2xlYW4sIGVsYXBzZWQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmIChpc1RpdGxlKSB7XG4gICAgICBjb25zdCBkZXNpcmVkUG9zID0gbmV3IFRIUkVFLlZlY3RvcjModGhpcy5wb3MueCArIDEyLCB0aGlzLnBvcy55ICsgNi41LCB0aGlzLnBvcy56ICsgMTgpO1xuICAgICAgY29uc3QgZGVzaXJlZExvb2sgPSBuZXcgVEhSRUUuVmVjdG9yMygwLCA2LCAtMTggKyBNYXRoLnNpbihlbGFwc2VkICogMC4zKSAqIDQpO1xuICAgICAgdGhpcy5jYW1Qb3MubGVycChkZXNpcmVkUG9zLCBNYXRoLm1pbigxLCBkdCAqIDMuMCkpO1xuICAgICAgdGhpcy5jYW1Mb29rLmxlcnAoZGVzaXJlZExvb2ssIE1hdGgubWluKDEsIGR0ICogMy4wKSk7XG4gICAgICBjYW1lcmEucG9zaXRpb24uY29weSh0aGlzLmNhbVBvcyk7XG4gICAgICBjYW1lcmEubG9va0F0KHRoaXMuY2FtTG9vayk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgZGlzdEJhY2sgPSB0aGlzLmlzQm9vc3RpbmcgPyAxOC41IDogdGhpcy5zbGluZ1Bpdm90LnZpc2libGUgPyAxNy41IDogMTUuNTtcbiAgICBjb25zdCBoZWlnaHRVcCA9IHRoaXMuaXNCb29zdGluZyA/IDYuMiA6IHRoaXMuc2xpbmdQaXZvdC52aXNpYmxlID8gNi4wIDogNS42O1xuICAgIGNvbnN0IGJhY2tYID0gTWF0aC5zaW4odGhpcy55YXcpICogZGlzdEJhY2s7XG4gICAgY29uc3QgYmFja1ogPSBNYXRoLmNvcyh0aGlzLnlhdykgKiBkaXN0QmFjaztcblxuICAgIGNvbnN0IGRlc2lyZWRQb3MgPSBuZXcgVEhSRUUuVmVjdG9yMyh0aGlzLnBvcy54ICsgYmFja1gsIHRoaXMucG9zLnkgKyBoZWlnaHRVcCwgdGhpcy5wb3MueiArIGJhY2taKTtcbiAgICBjb25zdCBkZXNpcmVkTG9vayA9IG5ldyBUSFJFRS5WZWN0b3IzKFxuICAgICAgdGhpcy5wb3MueCAtIE1hdGguc2luKHRoaXMueWF3KSAqIDEwLFxuICAgICAgdGhpcy5wb3MueSArICh0aGlzLnNsaW5nUGl2b3QudmlzaWJsZSA/IDAuMiA6IDEuMiksXG4gICAgICB0aGlzLnBvcy56IC0gTWF0aC5jb3ModGhpcy55YXcpICogMTBcbiAgICApO1xuXG4gICAgY29uc3QgZWFzZSA9IE1hdGgubWluKDEsIGR0ICogNi41KTtcbiAgICB0aGlzLmNhbVBvcy5sZXJwKGRlc2lyZWRQb3MsIGVhc2UpO1xuICAgIHRoaXMuY2FtTG9vay5sZXJwKGRlc2lyZWRMb29rLCBNYXRoLm1pbigxLCBkdCAqIDguMCkpO1xuICAgIGNhbWVyYS5wb3NpdGlvbi5jb3B5KHRoaXMuY2FtUG9zKTtcbiAgICBjYW1lcmEubG9va0F0KHRoaXMuY2FtTG9vayk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNUcmFuc2Zvcm0oKTogdm9pZCB7XG4gICAgdGhpcy5yb290LnBvc2l0aW9uLmNvcHkodGhpcy5wb3MpO1xuICAgIHRoaXMucm9vdC5yb3RhdGlvbi55ID0gdGhpcy55YXc7XG4gICAgdGhpcy52aXN1YWxUaWx0LnJvdGF0aW9uLnogPSB0aGlzLmJhbmtBbmdsZTtcbiAgICB0aGlzLnZpc3VhbFRpbHQucm90YXRpb24ueCA9IHRoaXMucGl0Y2hBbmdsZTtcbiAgICB0aGlzLnNsaW5nUGl2b3Qucm90YXRpb24ueCA9IHRoaXMuc2xpbmdBbmdsZVg7XG4gICAgdGhpcy5zbGluZ1Bpdm90LnJvdGF0aW9uLnogPSB0aGlzLnNsaW5nQW5nbGVaO1xuICB9XG59XG4iLCAiZXhwb3J0IHR5cGUgU3RpY2tlckZhbGxiYWNrS2V5ID1cbiAgfCAnZnJhZ2lsZSdcbiAgfCAnd2FybSdcbiAgfCAncmFpbidcbiAgfCAncGFuZGEnXG4gIHwgJ292ZXJzaXplJ1xuICB8ICdmcmFnaWxlX2dsYXNzJ1xuICB8ICdjaGlsbGVkX2ZydWl0J1xuICB8ICdleHByZXNzX3NhdGNoZWwnXG4gIHwgJ2xpdmluZ19wbGFudHMnXG4gIHwgJ2ZyYWdpbGVfY2xvY2tzJ1xuICB8ICdyZWxheV9jYXJnbyc7XG5cbmZ1bmN0aW9uIHN2Z0RhdGFVcmkoc3ZnOiBzdHJpbmcpOiBzdHJpbmcge1xuICByZXR1cm4gYGRhdGE6aW1hZ2Uvc3ZnK3htbDtjaGFyc2V0PXV0Zi04LCR7ZW5jb2RlVVJJQ29tcG9uZW50KHN2Zy50cmltKCkpfWA7XG59XG5cbmV4cG9ydCBjb25zdCBQQVJDRUxfRkFMTEJBQ0tfREFUQV9VUkkgPSBzdmdEYXRhVXJpKGBcbjxzdmcgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiIHZpZXdCb3g9XCIwIDAgNjQgNjRcIj5cbiAgPHJlY3QgeD1cIjhcIiB5PVwiMTJcIiB3aWR0aD1cIjQ4XCIgaGVpZ2h0PVwiNDJcIiByeD1cIjEwXCIgZmlsbD1cIiNmM2RjYzBcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMy41XCIvPlxuICA8cGF0aCBkPVwiTTggMjVoNDhNMzIgMTJ2NDJcIiBzdHJva2U9XCIjOGY1ZDM4XCIgc3Ryb2tlLXdpZHRoPVwiNC41XCIvPlxuICA8Y2lyY2xlIGN4PVwiMzJcIiBjeT1cIjMxXCIgcj1cIjcuNVwiIGZpbGw9XCIjZDk0NjMyXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjIuNVwiLz5cbiAgPHBhdGggZD1cIk0yNSAyNmMtMy00LTgtMy03IDJzNiA0IDcgM00zOSAyNmMzLTQgOC0zIDcgMnMtNiA0LTcgM1wiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiIzhmNWQzOFwiIHN0cm9rZS13aWR0aD1cIjIuNVwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+XG48L3N2Zz5cbmApO1xuXG5leHBvcnQgY29uc3QgU1RJQ0tFUl9GQUxMQkFDS19VUklTOiBSZWNvcmQ8U3RpY2tlckZhbGxiYWNrS2V5LCBzdHJpbmc+ID0ge1xuICBmcmFnaWxlOiBQQVJDRUxfRkFMTEJBQ0tfREFUQV9VUkksXG4gIHdhcm06IHN2Z0RhdGFVcmkoYFxuPHN2ZyB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCIgdmlld0JveD1cIjAgMCA2NCA2NFwiPlxuICA8cGF0aCBkPVwiTTEyIDI4aDQwbC01IDI0SDE3elwiIGZpbGw9XCIjZTI5NDNhXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjMuNVwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPlxuICA8cGF0aCBkPVwiTTE4IDI4YzAtOSA2LTEzIDYtNk00NiAyOGMwLTktNi0xMy02LTZcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiNkOTQ2MzJcIiBzdHJva2Utd2lkdGg9XCI0XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz5cbiAgPHBhdGggZD1cIk0yNiAxOGMtMi00IDItNyAwLTExTTM0IDE5Yy0yLTQgMi03IDAtMTFNNDEgMThjLTItNCAyLTcgMC0xMVwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiI2Y0Yjc0MFwiIHN0cm9rZS13aWR0aD1cIjNcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPlxuICA8Y2lyY2xlIGN4PVwiMzJcIiBjeT1cIjQwXCIgcj1cIjZcIiBmaWxsPVwiI2ZmZjZlNFwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIyLjVcIi8+XG4gIDxwYXRoIGQ9XCJNMzIgMzd2My41bDIuNSAxLjVcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz5cbjwvc3ZnPlxuYCksXG4gIHJhaW46IHN2Z0RhdGFVcmkoYFxuPHN2ZyB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCIgdmlld0JveD1cIjAgMCA2NCA2NFwiPlxuICA8cGF0aCBkPVwiTTEyIDI4YzAtMTEgOS0xOSAyMC0xOXMyMCA4IDIwIDE5elwiIGZpbGw9XCIjZjRiNzQwXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjMuNVwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPlxuICA8cGF0aCBkPVwiTTMyIDl2MzhjMCA0LTQgNS01IDJcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIzXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz5cbiAgPHJlY3QgeD1cIjEzXCIgeT1cIjM4XCIgd2lkdGg9XCIzOFwiIGhlaWdodD1cIjE0XCIgcng9XCI3XCIgZmlsbD1cIiNmM2RjYzBcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiM1wiLz5cbiAgPHJlY3QgeD1cIjI5XCIgeT1cIjM3XCIgd2lkdGg9XCI2XCIgaGVpZ2h0PVwiMTZcIiByeD1cIjJcIiBmaWxsPVwiIzFkOGE4YVwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIyXCIvPlxuICA8cGF0aCBkPVwiTTE2IDE0Yy0yIDQtMiA2IDAgN3MyLTMgMC03ek01MCAxNWMtMiA0LTIgNiAwIDdzMi0zIDAtN3pcIiBmaWxsPVwiIzYzYzdlNlwiIHN0cm9rZT1cIiMxNDVlNjNcIiBzdHJva2Utd2lkdGg9XCIxLjVcIi8+XG48L3N2Zz5cbmApLFxuICBwYW5kYTogc3ZnRGF0YVVyaShgXG48c3ZnIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIiB2aWV3Qm94PVwiMCAwIDY0IDY0XCI+XG4gIDxjaXJjbGUgY3g9XCIxNlwiIGN5PVwiMTdcIiByPVwiN1wiIGZpbGw9XCIjZDk0NjMyXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjNcIi8+XG4gIDxjaXJjbGUgY3g9XCI0OFwiIGN5PVwiMTdcIiByPVwiN1wiIGZpbGw9XCIjZDk0NjMyXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjNcIi8+XG4gIDxjaXJjbGUgY3g9XCIzMlwiIGN5PVwiMzRcIiByPVwiMjBcIiBmaWxsPVwiI2Q5NTYzMlwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIzLjVcIi8+XG4gIDxlbGxpcHNlIGN4PVwiMzJcIiBjeT1cIjM5XCIgcng9XCIxMlwiIHJ5PVwiOVwiIGZpbGw9XCIjZmZmNmU0XCIvPlxuICA8cmVjdCB4PVwiMTZcIiB5PVwiMThcIiB3aWR0aD1cIjE0XCIgaGVpZ2h0PVwiMTBcIiByeD1cIjVcIiBmaWxsPVwiIzFkOGE4YVwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIyLjVcIi8+XG4gIDxyZWN0IHg9XCIzNFwiIHk9XCIxOFwiIHdpZHRoPVwiMTRcIiBoZWlnaHQ9XCIxMFwiIHJ4PVwiNVwiIGZpbGw9XCIjMWQ4YThhXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjIuNVwiLz5cbiAgPGNpcmNsZSBjeD1cIjI1XCIgY3k9XCIzNVwiIHI9XCIyLjJcIiBmaWxsPVwiIzM4MjQxOVwiLz5cbiAgPGNpcmNsZSBjeD1cIjM5XCIgY3k9XCIzNVwiIHI9XCIyLjJcIiBmaWxsPVwiIzM4MjQxOVwiLz5cbiAgPGVsbGlwc2UgY3g9XCIzMlwiIGN5PVwiMzlcIiByeD1cIjNcIiByeT1cIjJcIiBmaWxsPVwiIzM4MjQxOVwiLz5cbiAgPHBhdGggZD1cIk0xOCA0OWgyOHY3SDE4elwiIGZpbGw9XCIjZDk0NjMyXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjIuNVwiLz5cbjwvc3ZnPlxuYCksXG4gIG92ZXJzaXplOiBzdmdEYXRhVXJpKGBcbjxzdmcgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiIHZpZXdCb3g9XCIwIDAgNjQgNjRcIj5cbiAgPHJlY3QgeD1cIjZcIiB5PVwiMTRcIiB3aWR0aD1cIjUyXCIgaGVpZ2h0PVwiMzhcIiByeD1cIjhcIiBmaWxsPVwiI2M5OGU1MlwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIzLjVcIi8+XG4gIDxwYXRoIGQ9XCJNNiAyNmg1Mk02IDQwaDUyTTIyIDE0djM4TTQyIDE0djM4XCIgc3Ryb2tlPVwiIzdkNGYyOFwiIHN0cm9rZS13aWR0aD1cIjNcIi8+XG4gIDxyZWN0IHg9XCIyNFwiIHk9XCIyNVwiIHdpZHRoPVwiMTZcIiBoZWlnaHQ9XCIxNFwiIHJ4PVwiNFwiIGZpbGw9XCIjZmZmNmU0XCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjIuNVwiLz5cbiAgPHBhdGggZD1cIk0yOCAzMmg4TTMyIDI4djhcIiBzdHJva2U9XCIjZDk0NjMyXCIgc3Ryb2tlLXdpZHRoPVwiMi41XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz5cbjwvc3ZnPlxuYCksXG4gIGZyYWdpbGVfZ2xhc3M6IHN2Z0RhdGFVcmkoYFxuPHN2ZyB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCIgdmlld0JveD1cIjAgMCA2NCA2NFwiPlxuICA8cmVjdCB4PVwiMTBcIiB5PVwiMTBcIiB3aWR0aD1cIjQ0XCIgaGVpZ2h0PVwiNDRcIiByeD1cIjEyXCIgZmlsbD1cIiNkOWY0ZmJcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMy41XCIvPlxuICA8cGF0aCBkPVwiTTIyIDE4aDIwbC0zIDE1YTcgNyAwIDAgMS0xNCAwelwiIGZpbGw9XCIjN2NkOGYwXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjNcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz5cbiAgPHBhdGggZD1cIk0zMiAzOXY5TTI0IDQ4aDE2XCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjNcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPlxuICA8cGF0aCBkPVwiTTI3IDIybDQgNS0yIDRcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiNmZmZcIiBzdHJva2Utd2lkdGg9XCIyLjJcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPlxuPC9zdmc+XG5gKSxcbiAgY2hpbGxlZF9mcnVpdDogc3ZnRGF0YVVyaShgXG48c3ZnIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIiB2aWV3Qm94PVwiMCAwIDY0IDY0XCI+XG4gIDxyZWN0IHg9XCI5XCIgeT1cIjE0XCIgd2lkdGg9XCI0NlwiIGhlaWdodD1cIjQwXCIgcng9XCIxMVwiIGZpbGw9XCIjY2ZlZmZmXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjMuNVwiLz5cbiAgPGNpcmNsZSBjeD1cIjI2XCIgY3k9XCIzNlwiIHI9XCIxMFwiIGZpbGw9XCIjZjQ5YjM2XCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjIuOFwiLz5cbiAgPGNpcmNsZSBjeD1cIjM5XCIgY3k9XCIzOFwiIHI9XCI5XCIgZmlsbD1cIiNlNjUxNDJcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMi44XCIvPlxuICA8cGF0aCBkPVwiTTMyIDEwdjEyTTI2IDE0bDEyIDRNMzggMTRsLTEyIDRcIiBzdHJva2U9XCIjMWQ4YThhXCIgc3Ryb2tlLXdpZHRoPVwiMi44XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz5cbjwvc3ZnPlxuYCksXG4gIGV4cHJlc3Nfc2F0Y2hlbDogc3ZnRGF0YVVyaShgXG48c3ZnIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIiB2aWV3Qm94PVwiMCAwIDY0IDY0XCI+XG4gIDxyZWN0IHg9XCI4XCIgeT1cIjE2XCIgd2lkdGg9XCI0OFwiIGhlaWdodD1cIjM2XCIgcng9XCIxMFwiIGZpbGw9XCIjZDk0NjMyXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjMuNVwiLz5cbiAgPHBhdGggZD1cIk04IDI0bDI0IDE0IDI0LTE0XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjZmZmNmU0XCIgc3Ryb2tlLXdpZHRoPVwiMy4yXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+XG4gIDxwYXRoIGQ9XCJNMzUgMTBsLTkgMTdoOGwtMiAxNSAxMS0xOGgtOHpcIiBmaWxsPVwiI2ZmZDU1YVwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIyLjJcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz5cbjwvc3ZnPlxuYCksXG4gIGxpdmluZ19wbGFudHM6IHN2Z0RhdGFVcmkoYFxuPHN2ZyB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCIgdmlld0JveD1cIjAgMCA2NCA2NFwiPlxuICA8cmVjdCB4PVwiMTBcIiB5PVwiMTBcIiB3aWR0aD1cIjQ0XCIgaGVpZ2h0PVwiNDRcIiByeD1cIjEyXCIgZmlsbD1cIiNlNGY3ZGNcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMy41XCIvPlxuICA8cGF0aCBkPVwiTTIxIDM2aDIybC0zIDE0SDI0elwiIGZpbGw9XCIjZDg2ZjQyXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjNcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz5cbiAgPHJlY3QgeD1cIjE5XCIgeT1cIjMyXCIgd2lkdGg9XCIyNlwiIGhlaWdodD1cIjVcIiByeD1cIjIuNVwiIGZpbGw9XCIjZTg4YTVhXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjIuNVwiLz5cbiAgPHBhdGggZD1cIk0zMiAzMlYxOU0zMiAyNWMtNi02LTEzLTQtMTIgMnM4IDQgMTItMk0zMiAyM2M2LTcgMTMtNSAxMiAxcy04IDUtMTItMVwiIGZpbGw9XCIjNTJiODY0XCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjIuNFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPlxuICA8Y2lyY2xlIGN4PVwiNDhcIiBjeT1cIjE4XCIgcj1cIjVcIiBmaWxsPVwiI2Y0Yjc0MFwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIyXCIvPlxuPC9zdmc+XG5gKSxcbiAgZnJhZ2lsZV9jbG9ja3M6IHN2Z0RhdGFVcmkoYFxuPHN2ZyB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCIgdmlld0JveD1cIjAgMCA2NCA2NFwiPlxuICA8cmVjdCB4PVwiMTBcIiB5PVwiMTBcIiB3aWR0aD1cIjQ0XCIgaGVpZ2h0PVwiNDRcIiByeD1cIjEyXCIgZmlsbD1cIiNmZmYxZDZcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMy41XCIvPlxuICA8Y2lyY2xlIGN4PVwiMzJcIiBjeT1cIjM0XCIgcj1cIjE1XCIgZmlsbD1cIiNmNGI3NDBcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiM1wiLz5cbiAgPGNpcmNsZSBjeD1cIjMyXCIgY3k9XCIzNFwiIHI9XCIxMC41XCIgZmlsbD1cIiNmZmZhZjBcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMlwiLz5cbiAgPHBhdGggZD1cIk0zMiAyN3Y3bDUgM00yNyAxNWgxME0zMiAxNXY0XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMi42XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz5cbjwvc3ZnPlxuYCksXG4gIHJlbGF5X2NhcmdvOiBzdmdEYXRhVXJpKGBcbjxzdmcgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiIHZpZXdCb3g9XCIwIDAgNjQgNjRcIj5cbiAgPHJlY3QgeD1cIjhcIiB5PVwiMTJcIiB3aWR0aD1cIjQ4XCIgaGVpZ2h0PVwiNDBcIiByeD1cIjExXCIgZmlsbD1cIiNmZmU2ZDZcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMy41XCIvPlxuICA8Y2lyY2xlIGN4PVwiMTlcIiBjeT1cIjM4XCIgcj1cIjUuNVwiIGZpbGw9XCIjMWQ4YThhXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjIuNFwiLz5cbiAgPGNpcmNsZSBjeD1cIjMyXCIgY3k9XCIyNFwiIHI9XCI1LjVcIiBmaWxsPVwiI2Y0Yjc0MFwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIyLjRcIi8+XG4gIDxjaXJjbGUgY3g9XCI0NVwiIGN5PVwiMzhcIiByPVwiNS41XCIgZmlsbD1cIiNkOTQ2MzJcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMi40XCIvPlxuICA8cGF0aCBkPVwiTTIyLjUgMzRsNi02LjVNMzUuNSAyNy41bDYgNi41XCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjNcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPlxuPC9zdmc+XG5gKSxcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBzdGlja2VyS2V5RnJvbVBhdGgocGF0aDogc3RyaW5nKTogU3RpY2tlckZhbGxiYWNrS2V5IHtcbiAgaWYgKHBhdGguaW5jbHVkZXMoJ2xpdmluZ19wbGFudHMnKSkgcmV0dXJuICdsaXZpbmdfcGxhbnRzJztcbiAgaWYgKHBhdGguaW5jbHVkZXMoJ2ZyYWdpbGVfY2xvY2tzJykpIHJldHVybiAnZnJhZ2lsZV9jbG9ja3MnO1xuICBpZiAocGF0aC5pbmNsdWRlcygncmVsYXlfY2FyZ28nKSkgcmV0dXJuICdyZWxheV9jYXJnbyc7XG4gIGlmIChwYXRoLmluY2x1ZGVzKCdvdmVyc2l6ZScpKSByZXR1cm4gJ292ZXJzaXplJztcbiAgaWYgKHBhdGguaW5jbHVkZXMoJ2ZyYWdpbGVfZ2xhc3MnKSkgcmV0dXJuICdmcmFnaWxlX2dsYXNzJztcbiAgaWYgKHBhdGguaW5jbHVkZXMoJ2NoaWxsZWRfZnJ1aXQnKSkgcmV0dXJuICdjaGlsbGVkX2ZydWl0JztcbiAgaWYgKHBhdGguaW5jbHVkZXMoJ2V4cHJlc3Nfc2F0Y2hlbCcpKSByZXR1cm4gJ2V4cHJlc3Nfc2F0Y2hlbCc7XG4gIGlmIChwYXRoLmluY2x1ZGVzKCd3YXJtJykpIHJldHVybiAnd2FybSc7XG4gIGlmIChwYXRoLmluY2x1ZGVzKCdyYWluJykpIHJldHVybiAncmFpbic7XG4gIGlmIChwYXRoLmluY2x1ZGVzKCdwYW5kYScpKSByZXR1cm4gJ3BhbmRhJztcbiAgcmV0dXJuICdmcmFnaWxlJztcbn1cblxuY29uc3QgcmVzb2x2ZWRCbG9iVXJscyA9IG5ldyBNYXA8c3RyaW5nLCBzdHJpbmc+KCk7XG5jb25zdCBmYWlsZWRGZXRjaGVzID0gbmV3IFNldDxzdHJpbmc+KCk7XG5cbmFzeW5jIGZ1bmN0aW9uIHJlc29sdmVWaWFGZXRjaChzcmNQYXRoOiBzdHJpbmcpOiBQcm9taXNlPHN0cmluZyB8IG51bGw+IHtcbiAgaWYgKHJlc29sdmVkQmxvYlVybHMuaGFzKHNyY1BhdGgpKSByZXR1cm4gcmVzb2x2ZWRCbG9iVXJscy5nZXQoc3JjUGF0aCkhO1xuICBpZiAoZmFpbGVkRmV0Y2hlcy5oYXMoc3JjUGF0aCkpIHJldHVybiBudWxsO1xuICB0cnkge1xuICAgIGNvbnN0IHJlc3AgPSBhd2FpdCBmZXRjaChzcmNQYXRoKTtcbiAgICBpZiAoIXJlc3Aub2spIHtcbiAgICAgIGZhaWxlZEZldGNoZXMuYWRkKHNyY1BhdGgpO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICAgIGNvbnN0IGJsb2IgPSBhd2FpdCByZXNwLmJsb2IoKTtcbiAgICBpZiAoIWJsb2Iuc2l6ZSB8fCAoYmxvYi50eXBlICYmICFibG9iLnR5cGUuc3RhcnRzV2l0aCgnaW1hZ2UvJykpKSB7XG4gICAgICBmYWlsZWRGZXRjaGVzLmFkZChzcmNQYXRoKTtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgICBjb25zdCBvYmpVcmwgPSBVUkwuY3JlYXRlT2JqZWN0VVJMKGJsb2IpO1xuICAgIHJlc29sdmVkQmxvYlVybHMuc2V0KHNyY1BhdGgsIG9ialVybCk7XG4gICAgcmV0dXJuIG9ialVybDtcbiAgfSBjYXRjaCB7XG4gICAgZmFpbGVkRmV0Y2hlcy5hZGQoc3JjUGF0aCk7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJpbmRTdGlja2VySW1hZ2UoXG4gIGltZzogSFRNTEltYWdlRWxlbWVudCxcbiAgc3JjUGF0aDogc3RyaW5nLFxuICBmYWxsYmFja0tleTogU3RpY2tlckZhbGxiYWNrS2V5ID0gc3RpY2tlcktleUZyb21QYXRoKHNyY1BhdGgpXG4pOiB2b2lkIHtcbiAgaWYgKHNyY1BhdGguc3RhcnRzV2l0aCgnc3ZnOicpKSB7XG4gICAgY29uc3Qga2V5ID0gc3JjUGF0aC5zbGljZSg0KSBhcyBTdGlja2VyRmFsbGJhY2tLZXk7XG4gICAgaW1nLmRhdGFzZXQudGFyZ2V0U3JjID0gc3JjUGF0aDtcbiAgICBpbWcuZGF0YXNldC5mYWxsYmFja0FwcGxpZWQgPSAnMSc7XG4gICAgaW1nLm9uZXJyb3IgPSBudWxsO1xuICAgIGltZy5zcmMgPSBTVElDS0VSX0ZBTExCQUNLX1VSSVNba2V5XSA/PyBQQVJDRUxfRkFMTEJBQ0tfREFUQV9VUkk7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgaW1nLmRlY29kaW5nID0gJ3N5bmMnO1xuICBjb25zdCBjYWNoZWRCbG9iID0gcmVzb2x2ZWRCbG9iVXJscy5nZXQoc3JjUGF0aCk7XG4gIGNvbnN0IGRlc2lyZWRTcmMgPSBjYWNoZWRCbG9iID8/IHNyY1BhdGg7XG5cbiAgaWYgKFxuICAgIGltZy5kYXRhc2V0LnRhcmdldFNyYyA9PT0gc3JjUGF0aCAmJlxuICAgIChpbWcuZGF0YXNldC5mYWxsYmFja0FwcGxpZWQgPT09ICcxJyB8fCAoaW1nLmNvbXBsZXRlICYmIGltZy5uYXR1cmFsV2lkdGggPiAwKSlcbiAgKSB7XG4gICAgcmV0dXJuO1xuICB9XG4gIGltZy5kYXRhc2V0LnRhcmdldFNyYyA9IHNyY1BhdGg7XG4gIGltZy5kYXRhc2V0LmZhbGxiYWNrQXBwbGllZCA9ICcwJztcblxuICBjb25zdCBhcHBseUZhbGxiYWNrID0gKCk6IHZvaWQgPT4ge1xuICAgIGlmIChpbWcuZGF0YXNldC50YXJnZXRTcmMgIT09IHNyY1BhdGggfHwgaW1nLmRhdGFzZXQuZmFsbGJhY2tBcHBsaWVkID09PSAnMScpIHJldHVybjtcbiAgICBpbWcuZGF0YXNldC5mYWxsYmFja0FwcGxpZWQgPSAnMSc7XG4gICAgaW1nLnNyYyA9IFNUSUNLRVJfRkFMTEJBQ0tfVVJJU1tmYWxsYmFja0tleV0gPz8gUEFSQ0VMX0ZBTExCQUNLX0RBVEFfVVJJO1xuXG4gICAgdm9pZCByZXNvbHZlVmlhRmV0Y2goc3JjUGF0aCkudGhlbigoYmxvYlVybCkgPT4ge1xuICAgICAgaWYgKGJsb2JVcmwgJiYgaW1nLmRhdGFzZXQudGFyZ2V0U3JjID09PSBzcmNQYXRoKSB7XG4gICAgICAgIGltZy5vbmVycm9yID0gbnVsbDtcbiAgICAgICAgaW1nLnNyYyA9IGJsb2JVcmw7XG4gICAgICB9XG4gICAgfSk7XG4gIH07XG5cbiAgaW1nLm9uZXJyb3IgPSBhcHBseUZhbGxiYWNrO1xuICBpbWcuc3JjID0gZGVzaXJlZFNyYztcbn1cblxuY29uc3QgcHJlbG9hZGVkSW1hZ2VzOiBIVE1MSW1hZ2VFbGVtZW50W10gPSBbXTtcblxuZXhwb3J0IGZ1bmN0aW9uIHByZWxvYWRVaVN0aWNrZXJzKCk6IHZvaWQge1xuICBpZiAocHJlbG9hZGVkSW1hZ2VzLmxlbmd0aCA+IDApIHJldHVybjtcbiAgY29uc3QgZW50cmllczogc3RyaW5nW10gPSBbXG4gICAgJ2Fzc2V0cy91aS9zdGlja2VyX2ZyYWdpbGUucG5nJyxcbiAgICAnYXNzZXRzL3VpL3N0aWNrZXJfd2FybS5wbmcnLFxuICAgICdhc3NldHMvdWkvc3RpY2tlcl9yYWluLnBuZycsXG4gICAgJ2Fzc2V0cy91aS9zdGlja2VyX3BhbmRhLnBuZycsXG4gIF07XG4gIGZvciAoY29uc3QgcGF0aCBvZiBlbnRyaWVzKSB7XG4gICAgY29uc3QgcHJlID0gbmV3IEltYWdlKCk7XG4gICAgcHJlLmRlY29kaW5nID0gJ3N5bmMnO1xuICAgIHByZS5zcmMgPSBwYXRoO1xuICAgIHByZS5kZWNvZGU/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICBwcmVsb2FkZWRJbWFnZXMucHVzaChwcmUpO1xuICB9XG59XG5cbmV4cG9ydCB0eXBlIFVpU3ZnTmFtZSA9XG4gIHwgJ3N0YXInXG4gIHwgJ3N0YXJFbXB0eSdcbiAgfCAndHJvcGh5J1xuICB8ICdzdGFtcCdcbiAgfCAncGFyY2VsJ1xuICB8ICdjbG91ZEFycm93J1xuICB8ICdjbG91ZFN1bidcbiAgfCAnY2FsZW5kYXInXG4gIHwgJ3N0b3B3YXRjaCdcbiAgfCAnbG9jaydcbiAgfCAnc3BlYWtlck9uJ1xuICB8ICdzcGVha2VyT2ZmJ1xuICB8ICdoZWxwJ1xuICB8ICdtZW51J1xuICB8ICdwYXVzZSdcbiAgfCAncGxheSdcbiAgfCAnZ2xvYmUnXG4gIHwgJ3JlY292ZXInXG4gIHwgJ2JvbHQnXG4gIHwgJ2JhY2snXG4gIHwgJ2hvbWUnXG4gIHwgJ3dvb2wnXG4gIHwgJ3dpbmQnXG4gIHwgJ3VtYnJlbGxhJ1xuICB8ICdzcGFya2xlJ1xuICB8ICdyYWluJ1xuICB8ICd3YXJuJ1xuICB8ICdjbG9zZSdcbiAgfCAnc25vd2ZsYWtlJ1xuICB8ICdiZWxsJ1xuICB8ICdyZXBhaXInXG4gIHwgJ3ByYWN0aWNlJ1xuICB8ICdjcm9zc3dpbmQnXG4gIHwgJ2xhbnRlcm4nXG4gIHwgJ2ZsYW1lJ1xuICB8ICdwbGFudCdcbiAgfCAnY2xvY2snXG4gIHwgJ3JlbGF5J1xuICB8ICdzbGluZyc7XG5cbmV4cG9ydCBjb25zdCBVSV9TVkc6IFJlY29yZDxVaVN2Z05hbWUsIHN0cmluZz4gPSB7XG4gIHN0YXI6IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNMTIgMi40bDIuOCA1LjcgNi4zLjktNC41IDQuNCAxLjEgNi4zTDEyIDE2LjdsLTUuNyAzIDEuMS02LjNMMi45IDlsNi4zLS45elwiIGZpbGw9XCIjZjRiNzQwXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjEuOFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPjwvc3ZnPmAsXG4gIHN0YXJFbXB0eTogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBhdGggZD1cIk0xMiAyLjRsMi44IDUuNyA2LjMuOS00LjUgNC40IDEuMSA2LjNMMTIgMTYuN2wtNS43IDMgMS4xLTYuM0wyLjkgOWw2LjMtLjl6XCIgZmlsbD1cInJnYmEoNTYsMzYsMjUsMC4xMilcIiBzdHJva2U9XCIjOWU4MjY5XCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgdHJvcGh5OiBgPHN2ZyBjbGFzcz1cInVpLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cGF0aCBkPVwiTTcgNGgxMHY1YTUgNSAwIDAgMS0xMCAwVjR6XCIgZmlsbD1cIiNmNGI3NDBcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PHBhdGggZD1cIk03IDZINC41YTIgMiAwIDAgMCAwIDRIN00xNyA2aDIuNWEyIDIgMCAwIDEgMCA0SDE3TTEyIDE0djRNOC41IDIwaDdcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIxLjhcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjwvc3ZnPmAsXG4gIHN0YW1wOiBgPHN2ZyBjbGFzcz1cInVpLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cmVjdCB4PVwiM1wiIHk9XCI0XCIgd2lkdGg9XCIxOFwiIGhlaWdodD1cIjE2XCIgcng9XCIzXCIgZmlsbD1cIiNmZmY2ZTRcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyXCIvPjxwYXRoIGQ9XCJNNiA4aDEyTTYgMTJoN1wiIHN0cm9rZT1cIiNkOTQ2MzJcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48Y2lyY2xlIGN4PVwiMTUuNVwiIGN5PVwiMTQuNVwiIHI9XCIyLjZcIiBmaWxsPVwiI2Q5NDYzMlwiLz48L3N2Zz5gLFxuICBwYXJjZWw6IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxyZWN0IHg9XCI0XCIgeT1cIjVcIiB3aWR0aD1cIjE2XCIgaGVpZ2h0PVwiMTRcIiByeD1cIjNcIiBmaWxsPVwiI2YwZDNhYVwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIxLjhcIi8+PHBhdGggZD1cIk00IDExaDE2TTEyIDV2MTRcIiBzdHJva2U9XCIjOGY1ZDM4XCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIvPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTFcIiByPVwiMi4zXCIgZmlsbD1cIiNkOTQ2MzJcIi8+PC9zdmc+YCxcbiAgY2xvdWRBcnJvdzogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBhdGggZD1cIk02LjUgMTguNWgxMC44YTMuOCAzLjggMCAwIDAgLjUtNy42QTUuMiA1LjIgMCAwIDAgNy43IDkuNmEzLjkgMy45IDAgMCAwLTEuMiA4Ljl6XCIgZmlsbD1cImN1cnJlbnRDb2xvclwiIGZpbGwtb3BhY2l0eT1cIjAuMjJcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIxLjhcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48cGF0aCBkPVwiTTEyIDE1VjcuNW0wIDBsLTMgM20zLTNsMyAzXCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyLjFcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgY2xvdWRTdW46IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxjaXJjbGUgY3g9XCIxNi4yXCIgY3k9XCI3LjhcIiByPVwiMy40XCIgZmlsbD1cIiNmNGI3NDBcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIxLjVcIi8+PHBhdGggZD1cIk02LjIgMTguNWgxMC41YTMuNSAzLjUgMCAwIDAgLjQtNyA0LjkgNC45IDAgMCAwLTkuNS0xLjIgMy43IDMuNyAwIDAgMC0xLjQgOC4yelwiIGZpbGw9XCIjZmZmNmU0XCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgY2FsZW5kYXI6IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxyZWN0IHg9XCI0XCIgeT1cIjVcIiB3aWR0aD1cIjE2XCIgaGVpZ2h0PVwiMTVcIiByeD1cIjNcIiBmaWxsPVwiI2ZmZjZlNFwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjEuOFwiLz48cGF0aCBkPVwiTTQgMTBoMTZNOCAzLjV2M00xNiAzLjV2M1wiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjEuOFwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PGNpcmNsZSBjeD1cIjEyXCIgY3k9XCIxNVwiIHI9XCIyLjJcIiBmaWxsPVwiI2Q5NDYzMlwiLz48L3N2Zz5gLFxuICBzdG9wd2F0Y2g6IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTMuNVwiIHI9XCI3XCIgZmlsbD1cIiNmZmY2ZTRcIiBmaWxsLW9wYWNpdHk9XCIwLjE4XCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIvPjxwYXRoIGQ9XCJNOS41IDMuNWg1TTEyIDMuNXYzTTEyIDEzLjVsMi44LTIuNFwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBsb2NrOiBgPHN2ZyBjbGFzcz1cInVpLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cmVjdCB4PVwiNVwiIHk9XCIxMC41XCIgd2lkdGg9XCIxNFwiIGhlaWdodD1cIjEwXCIgcng9XCIyLjVcIiBmaWxsPVwiY3VycmVudENvbG9yXCIgZmlsbC1vcGFjaXR5PVwiMC4xNlwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjEuOFwiLz48cGF0aCBkPVwiTTguNSAxMC41VjcuOGEzLjUgMy41IDAgMCAxIDcgMHYyLjdcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjEuOFwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgc3BlYWtlck9uOiBgPHN2ZyBjbGFzcz1cInVpLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cGF0aCBkPVwiTTQuNSA5LjVoMy44bDQuNy00djEzbC00LjctNEg0LjV6XCIgZmlsbD1cImN1cnJlbnRDb2xvclwiIGZpbGwtb3BhY2l0eT1cIjAuMlwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjEuOFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPjxwYXRoIGQ9XCJNMTYuMiA4LjhhNC44IDQuOCAwIDAgMSAwIDYuNE0xOC44IDYuNWE4IDggMCAwIDEgMCAxMVwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBzcGVha2VyT2ZmOiBgPHN2ZyBjbGFzcz1cInVpLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cGF0aCBkPVwiTTQuNSA5LjVoMy44bDQuNy00djEzbC00LjctNEg0LjV6XCIgZmlsbD1cImN1cnJlbnRDb2xvclwiIGZpbGwtb3BhY2l0eT1cIjAuMTRcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIxLjhcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48cGF0aCBkPVwiTTE2LjIgOS41bDQuNSA1TTIwLjcgOS41bC00LjUgNVwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiI2Q5NDYzMlwiIHN0cm9rZS13aWR0aD1cIjJcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjwvc3ZnPmAsXG4gIGhlbHA6IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTJcIiByPVwiOVwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIiBmaWxsLW9wYWNpdHk9XCIwLjFcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIxLjhcIi8+PHBhdGggZD1cIk05LjYgOS4zYTIuNiAyLjYgMCAwIDEgNC45IDEuMWMwIDEuNi0yLjUgMi0yLjUgMy42XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIxLjlcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTcuMlwiIHI9XCIxLjFcIiBmaWxsPVwiY3VycmVudENvbG9yXCIvPjwvc3ZnPmAsXG4gIG1lbnU6IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNNSA3aDE0TTUgMTJoMTRNNSAxN2gxNFwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMi4yXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBwYXVzZTogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHJlY3QgeD1cIjZcIiB5PVwiNVwiIHdpZHRoPVwiNC41XCIgaGVpZ2h0PVwiMTRcIiByeD1cIjEuNVwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIi8+PHJlY3QgeD1cIjEzLjVcIiB5PVwiNVwiIHdpZHRoPVwiNC41XCIgaGVpZ2h0PVwiMTRcIiByeD1cIjEuNVwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIi8+PC9zdmc+YCxcbiAgcGxheTogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBhdGggZD1cIk03IDUuNWwxMSA2LjUtMTEgNi41elwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIxLjVcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBnbG9iZTogYDxzdmcgY2xhc3M9XCJ1aS1zdmcgZ2xvYmUtc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTJcIiByPVwiOVwiIGZpbGw9XCIjNjNkMWNmXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjEuOFwiLz48cGF0aCBkPVwiTTEyIDNjMi44IDIuNCA0LjIgNS40IDQuMiA5cy0xLjQgNi42LTQuMiA5Yy0yLjgtMi40LTQuMi01LjQtNC4yLTlTOS4yIDUuNCAxMiAzelwiIGZpbGw9XCIjZmZmNmU0XCIgZmlsbC1vcGFjaXR5PVwiMC41XCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjEuNVwiLz48cGF0aCBkPVwiTTMuNSAxMmgxN001IDcuOGMyLjIgMSA0LjYgMS41IDcgMS41czQuOC0uNSA3LTEuNU01IDE2LjJjMi4yLTEgNC42LTEuNSA3LTEuNXM0LjguNSA3IDEuNVwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjEuNFwiLz48L3N2Zz5gLFxuICByZWNvdmVyOiBgPHN2ZyBjbGFzcz1cInVpLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cGF0aCBkPVwiTTQuNSAxMWE3LjUgNy41IDAgMSAxIDIuMiA1LjNcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjJcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjxwYXRoIGQ9XCJNNC41IDYuNVYxMUg5XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPjwvc3ZnPmAsXG4gIGJvbHQ6IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNMTMuNSAyLjVMNi41IDEzaDVsLTEgOC41TDE3LjUgMTFoLTV6XCIgZmlsbD1cIiNmZmQ1NWFcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMS41XCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgYmFjazogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBhdGggZD1cIk0xOCAxMkg2bTAgMGw1LTVtLTUgNWw1IDVcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjIuMlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBob21lOiBgPHN2ZyBjbGFzcz1cInVpLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cGF0aCBkPVwiTTQgMTEuNUwxMiA0LjVsOCA3VjIwaC01LjV2LTVoLTV2NUg0elwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIiBmaWxsLW9wYWNpdHk9XCIwLjE0XCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgd29vbDogYDxzdmcgY2xhc3M9XCJ1aS1zdmcgdWktc3ZnLWxnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTJcIiByPVwiOC41XCIgZmlsbD1cIiNmN2M4YjhcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIvPjxwYXRoIGQ9XCJNNiA5LjVjMy41LTIuNSA4LjUtMi41IDEyIDBNNS41IDEzLjVjNC41LTIgOS41IDEgMTMtMU05IDUuNWMyIDQuNSAyIDkgMCAxM1wiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiI2Q5NDYzMlwiIHN0cm9rZS13aWR0aD1cIjEuNlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgd2luZDogYDxzdmcgY2xhc3M9XCJ1aS1zdmcgdWktc3ZnLWxnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNMy41IDkuNWgxMS41YTIuNSAyLjUgMCAxIDAtMi41LTIuNU0zLjUgMTRoMTQuNWEyLjUgMi41IDAgMSAxLTIuNSAyLjVNMy41IDE4aDdcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiMxZDhhOGFcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48L3N2Zz5gLFxuICB1bWJyZWxsYTogYDxzdmcgY2xhc3M9XCJ1aS1zdmcgdWktc3ZnLWxnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNMy41IDEyLjVhOC41IDguNSAwIDAgMSAxNyAwelwiIGZpbGw9XCIjZjRiNzQwXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjEuOFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPjxwYXRoIGQ9XCJNMTIgNHYxNC41YTIgMiAwIDAgMS0zLjguN1wiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjEuOFwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgc3BhcmtsZTogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBhdGggZD1cIk0xMiAyLjVsMi4yIDYuOEwyMSAxMS41bC02LjggMi4yTDEyIDIwLjVsLTIuMi02LjhMMyAxMS41bDYuOC0yLjJ6XCIgZmlsbD1cIiNmNGI3NDBcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMS41XCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgcmFpbjogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBhdGggZD1cIk02LjUgMTQuNWgxMC41YTMuMiAzLjIgMCAwIDAgLjQtNi40IDQuNiA0LjYgMCAwIDAtOC45LTEuMSAzLjQgMy40IDAgMCAwLTIgNy41elwiIGZpbGw9XCIjNjM4NzliXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjEuNlwiLz48cGF0aCBkPVwiTTguNSAxNy41bC0xIDNNMTIuNSAxNy41bC0xIDNNMTYuNSAxNy41bC0xIDNcIiBzdHJva2U9XCIjMWQ4YThhXCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48L3N2Zz5gLFxuICB3YXJuOiBgPHN2ZyBjbGFzcz1cInVpLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cGF0aCBkPVwiTTEyIDMuNUwyMSAxOS41SDN6XCIgZmlsbD1cIiNmNGI3NDBcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PHBhdGggZD1cIk0xMiA5LjV2NC41XCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjJcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTYuN1wiIHI9XCIxLjFcIiBmaWxsPVwiIzM4MjQxOVwiLz48L3N2Zz5gLFxuICBjbG9zZTogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBhdGggZD1cIk02IDZsMTIgMTJNMTggNkw2IDE4XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyLjJcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjwvc3ZnPmAsXG4gIHNub3dmbGFrZTogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBhdGggZD1cIk0xMiAzdjE4TTQuMiA3LjVsMTUuNiA5TTE5LjggNy41bC0xNS42IDlcIiBzdHJva2U9XCIjMmY5ZWM0XCIgc3Ryb2tlLXdpZHRoPVwiMlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PGNpcmNsZSBjeD1cIjEyXCIgY3k9XCIxMlwiIHI9XCIyLjVcIiBmaWxsPVwiI2Q4ZjVmZlwiIHN0cm9rZT1cIiMyZjllYzRcIiBzdHJva2Utd2lkdGg9XCIxLjVcIi8+PC9zdmc+YCxcbiAgYmVsbDogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBhdGggZD1cIk0xMiA0YTUgNSAwIDAgMC01IDV2NGwtMiAyLjVoMTRMMTcgMTNWOWE1IDUgMCAwIDAtNS01elwiIGZpbGw9XCIjZjRiNzQwXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjEuOFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPjxwYXRoIGQ9XCJNOS44IDE4YTIuMiAyLjIgMCAwIDAgNC40IDBcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIxLjhcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjwvc3ZnPmAsXG4gIHJlcGFpcjogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHJlY3QgeD1cIjRcIiB5PVwiNlwiIHdpZHRoPVwiMTZcIiBoZWlnaHQ9XCIxMlwiIHJ4PVwiNFwiIGZpbGw9XCIjZmZlNGQ2XCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjEuOFwiLz48cGF0aCBkPVwiTTEyIDl2Nk05IDEyaDZcIiBzdHJva2U9XCIjZDk0NjMyXCIgc3Ryb2tlLXdpZHRoPVwiMi4yXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBwcmFjdGljZTogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PGNpcmNsZSBjeD1cIjEyXCIgY3k9XCIxMlwiIHI9XCI4LjVcIiBmaWxsPVwiI2UxZjZmNVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjEuOFwiLz48cGF0aCBkPVwiTTEyIDd2NWwzLjUgMlwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMS45XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBjcm9zc3dpbmQ6IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNMyA4aDEzbC0yLjUtMi41TTMgMTNoMTZsLTIuNSAyLjVNNCAxNy41aDEwXCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjNmJlNWZmXCIgc3Ryb2tlLXdpZHRoPVwiMlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBsYW50ZXJuOiBgPHN2ZyBjbGFzcz1cInVpLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cGF0aCBkPVwiTTEyIDN2M004IDYuNWg4bDEuNSA0LjUtMS41IDYuNUg4TDYuNSAxMXpcIiBmaWxsPVwiI2ZmYmU1NVwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIxLjhcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48cGF0aCBkPVwiTTEyIDE3LjVWMjFcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMS44XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBmbGFtZTogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBhdGggZD1cIk0xMi41IDMuNWMyLjUgMy4yIDUgNS42IDUgOS41YTUuNSA1LjUgMCAxIDEtMTEgMGMwLTIuNiAxLjQtNC43IDMtNi41LjIgMS44IDEuMiAyLjggMiAzIC40LTIuMi4yLTQuMSAxLTZ6XCIgZmlsbD1cIiNmZjhlM2NcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMS42XCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgcGxhbnQ6IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNOCAxNWg4bC0xIDVIOXpcIiBmaWxsPVwiI2Q4NmY0MlwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIxLjZcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48cGF0aCBkPVwiTTEyIDE1VjlNMTIgMTJjLTMtMy02LTItNiAxczQgMiA2LTFNMTIgMTFjMy0zIDYtMiA2IDFzLTQgMi02LTFcIiBmaWxsPVwiIzUyYjg2NFwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIxLjVcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz48L3N2Zz5gLFxuICBjbG9jazogYDxzdmcgY2xhc3M9XCJ1aS1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PGNpcmNsZSBjeD1cIjEyXCIgY3k9XCIxMlwiIHI9XCI4LjVcIiBmaWxsPVwiI2ZmZjFkNlwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIxLjhcIi8+PHBhdGggZD1cIk0xMiA3LjV2NC44bDMuMiAyXCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjZDk0NjMyXCIgc3Ryb2tlLXdpZHRoPVwiMlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+PC9zdmc+YCxcbiAgcmVsYXk6IGA8c3ZnIGNsYXNzPVwidWktc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxjaXJjbGUgY3g9XCI2XCIgY3k9XCIxNVwiIHI9XCIzXCIgZmlsbD1cIiMxZDhhOGFcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMS41XCIvPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiOFwiIHI9XCIzXCIgZmlsbD1cIiNmNGI3NDBcIiBzdHJva2U9XCIjMzgyNDE5XCIgc3Ryb2tlLXdpZHRoPVwiMS41XCIvPjxjaXJjbGUgY3g9XCIxOFwiIGN5PVwiMTVcIiByPVwiM1wiIGZpbGw9XCIjZDk0NjMyXCIgc3Ryb2tlPVwiIzM4MjQxOVwiIHN0cm9rZS13aWR0aD1cIjEuNVwiLz48cGF0aCBkPVwiTTguMiAxMi44bDItMi42TTEzLjggMTAuMmwyIDIuNlwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIxLjZcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjwvc3ZnPmAsXG4gIHNsaW5nOiBgPHN2ZyBjbGFzcz1cInVpLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cGF0aCBkPVwiTTEyIDN2N005IDEwYTMgMyAwIDAgMCA2IDBcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiNmZmQ1NWFcIiBzdHJva2Utd2lkdGg9XCIxLjhcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPjxyZWN0IHg9XCI3XCIgeT1cIjEzXCIgd2lkdGg9XCIxMFwiIGhlaWdodD1cIjhcIiByeD1cIjJcIiBmaWxsPVwiI2Q4OTI0ZVwiIHN0cm9rZT1cIiMzODI0MTlcIiBzdHJva2Utd2lkdGg9XCIxLjdcIi8+PC9zdmc+YCxcbn07XG4iLCAiaW1wb3J0IHsgTE9BRE9VVFMsIFJPVVRFX0dST1VQUyB9IGZyb20gJy4uL2NvbnRyYWN0cyc7XG5pbXBvcnQgeyBnZXRTdHJpbmdzIH0gZnJvbSAnLi4vaTE4bic7XG5pbXBvcnQgdHlwZSB7XG4gIEFjdGl2ZUJ1ZmZzLFxuICBBY3RpdmVDb250cmFjdFN0YXRlLFxuICBDb250cmFjdERlZixcbiAgTG9hZG91dElkLFxuICBMb2NhbGUsXG4gIFBhcmNlbFJ1bGUsXG4gIFBpY2t1cEtpbmQsXG4gIFJvdXRlR3JvdXBJZCxcbiAgUnVuTW9kZSxcbiAgU2F2ZURhdGEsXG4gIFNjcmVlblN0YXRlLFxufSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQge1xuICBQQVJDRUxfRkFMTEJBQ0tfREFUQV9VUkksXG4gIFVJX1NWRyxcbiAgYmluZFN0aWNrZXJJbWFnZSxcbiAgcHJlbG9hZFVpU3RpY2tlcnMsXG4gIHN0aWNrZXJLZXlGcm9tUGF0aCxcbiAgdHlwZSBVaVN2Z05hbWUsXG59IGZyb20gJy4uL3VpL2ljb25zJztcblxuZXhwb3J0IGludGVyZmFjZSBIdWRDYWxsYmFja3Mge1xuICBvblNlbGVjdE1vZGU6IChtb2RlOiBSdW5Nb2RlKSA9PiB2b2lkO1xuICBvblN0YXJ0RnJvbVRpdGxlOiAoKSA9PiB2b2lkO1xuICBvbkJhY2tUb1RpdGxlOiAoKSA9PiB2b2lkO1xuICBvblNlbGVjdFJvdXRlOiAocm91dGU6IFJvdXRlR3JvdXBJZCkgPT4gdm9pZDtcbiAgb25Ub2dnbGVDb250cmFjdDogKGlkOiBzdHJpbmcpID0+IHZvaWQ7XG4gIG9uU2VsZWN0TG9hZG91dDogKGlkOiBMb2Fkb3V0SWQpID0+IHZvaWQ7XG4gIG9uTGF1bmNoRmxpZ2h0OiAoKSA9PiB2b2lkO1xuICBvblJlcGxheTogKCkgPT4gdm9pZDtcbiAgb25Ub2dnbGVNdXRlOiAoKSA9PiB2b2lkO1xuICBvblRvZ2dsZUxhbmc6ICgpID0+IHZvaWQ7XG4gIG9uUmVjb3ZlcjogKCkgPT4gdm9pZDtcbiAgb25QYXVzZVRvZ2dsZTogKHBhdXNlZDogYm9vbGVhbikgPT4gdm9pZDtcbiAgb25IZWxwVG9nZ2xlPzogKG9wZW46IGJvb2xlYW4pID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgUmVzdWx0c1BhcmFtcyB7XG4gIHN0YXJzOiBudW1iZXI7XG4gIHNjb3JlOiBudW1iZXI7XG4gIGF2Z0NvbmRpdGlvbjogbnVtYmVyO1xuICB0b3RhbEJvbnVzOiBudW1iZXI7XG4gIHVubG9ja0Jhbm5lclRleHQ6IHN0cmluZyB8IG51bGw7XG4gIHNhdmU6IFNhdmVEYXRhO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEh1ZFdlYXRoZXJTbmFwc2hvdCB7XG4gIGluQ3Jvc3N3aW5kOiBib29sZWFuO1xuICBpbkNvbGRab25lOiBib29sZWFuO1xuICBpbldhcm1ab25lOiBib29sZWFuO1xuICBpblJhaW46IGJvb2xlYW47XG4gIGluU3Rvcm06IGJvb2xlYW47XG4gIGlzTmlnaHRSb3V0ZTogYm9vbGVhbjtcbiAgYmVhY29uc0xpdDogbnVtYmVyO1xuICB0b3RhbEJlYWNvbnM6IG51bWJlcjtcbiAgc2xpbmdBY3RpdmU6IGJvb2xlYW47XG59XG5cbmV4cG9ydCBjbGFzcyBIdWRTeXN0ZW0ge1xuICBwcml2YXRlIHNjcmVlblRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NjcmVlbi10aXRsZScpITtcbiAgcHJpdmF0ZSBzY3JlZW5Db250cmFjdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2NyZWVuLWNvbnRyYWN0cycpITtcbiAgcHJpdmF0ZSBzY3JlZW5IdWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2NyZWVuLWh1ZCcpITtcbiAgcHJpdmF0ZSBzY3JlZW5SZXN1bHRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NjcmVlbi1yZXN1bHRzJykhO1xuXG4gIHByaXZhdGUgdGl0bGVTdGlja2VySW1nID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLXN0aWNrZXItaW1nJykgYXMgSFRNTEltYWdlRWxlbWVudDtcbiAgcHJpdmF0ZSB0aXRsZU1haW5IZWFkaW5nID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW1haW4taGVhZGluZycpITtcbiAgcHJpdmF0ZSB0aXRsZVN1YkhlYWRpbmcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtc3ViLWhlYWRpbmcnKSE7XG4gIHByaXZhdGUgdGl0bGVSZWNvcmRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLXJlY29yZHMnKSE7XG4gIHByaXZhdGUgYnRuTGFuZ1RpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1sYW5nLXRpdGxlJykhO1xuICBwcml2YXRlIGJ0bk11dGVUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZS10aXRsZScpITtcbiAgcHJpdmF0ZSBidG5IZWxwVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWhlbHAtdGl0bGUnKSE7XG4gIHByaXZhdGUgYnRuU3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0JykhO1xuICBwcml2YXRlIG1vZGVGcmVlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGUtZnJlZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIG1vZGVEYWlseSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RlLWRhaWx5JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgbW9kZVRpbWVUcmlhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RlLXRpbWV0cmlhbCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIG1vZGVQcmFjdGljZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RlLXByYWN0aWNlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBib2FyZFRpdGxlSGVhZGluZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdib2FyZC10aXRsZS1oZWFkaW5nJykhO1xuICBwcml2YXRlIGNvbnRyYWN0TW9kZUJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbnRyYWN0LW1vZGUtYmFkZ2UnKSE7XG4gIHByaXZhdGUgcm91dGVTZWxlY3RMYmwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncm91dGUtc2VsZWN0LWxibCcpITtcbiAgcHJpdmF0ZSByb3V0ZVJvdyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyb3V0ZS1yb3cnKSE7XG4gIHByaXZhdGUgY29udHJhY3RQcm9tcHRMYmwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29udHJhY3QtcHJvbXB0LWxibCcpITtcbiAgcHJpdmF0ZSBjb250cmFjdENvdW50TGJsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbnRyYWN0LWNvdW50LWxibCcpITtcbiAgcHJpdmF0ZSBjb250cmFjdEdyaWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29udHJhY3QtZ3JpZCcpITtcbiAgcHJpdmF0ZSBsb2Fkb3V0U2VsZWN0TGJsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xvYWRvdXQtc2VsZWN0LWxibCcpITtcbiAgcHJpdmF0ZSBsb2Fkb3V0Um93ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xvYWRvdXQtcm93JykhO1xuICBwcml2YXRlIGJ0bkJhY2tUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tYmFjay10aXRsZScpITtcbiAgcHJpdmF0ZSBidG5MYXVuY2ggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWxhdW5jaCcpITtcblxuICBwcml2YXRlIGh1ZFBhcmNlbEltZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcGFyY2VsLWltZycpIGFzIEhUTUxJbWFnZUVsZW1lbnQ7XG4gIHByaXZhdGUgaHVkUGFyY2VsVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXBhcmNlbC10aXRsZScpITtcbiAgcHJpdmF0ZSBodWRQcm9ncmVzcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcHJvZ3Jlc3MnKSE7XG4gIHByaXZhdGUgaHVkQ29uZEZpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWNvbmQtZmlsbCcpITtcbiAgcHJpdmF0ZSBodWRCdWZmcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYnVmZnMnKSE7XG4gIHByaXZhdGUgaHVkQXJyb3cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWFycm93JykhO1xuICBwcml2YXRlIGh1ZFRhcmdldEljb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRhcmdldC1pY29uJykhO1xuICBwcml2YXRlIGh1ZFRhcmdldE5hbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRhcmdldC1uYW1lJykhO1xuICBwcml2YXRlIGh1ZFRhcmdldERpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRhcmdldC1kaXN0JykhO1xuICBwcml2YXRlIGh1ZEFsdEJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1hbHQtYmFkZ2UnKSE7XG4gIHByaXZhdGUgaHVkVGltZXJQaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10aW1lci1waWxsJykhO1xuICBwcml2YXRlIGh1ZFRpbWVySWNvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdGltZXItaWNvbicpITtcbiAgcHJpdmF0ZSBodWRUaW1lclRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRpbWVyLXRleHQnKSE7XG4gIHByaXZhdGUgaHVkU2NvcmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNjb3JlJykhO1xuICBwcml2YXRlIGh1ZEJvb3N0UGlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYm9vc3QtcGlsbCcpITtcbiAgcHJpdmF0ZSBodWRCb29zdEljb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJvb3N0LWljb24nKSE7XG4gIHByaXZhdGUgaHVkQm9vc3RGaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1ib29zdC1maWxsJykhO1xuICBwcml2YXRlIGh1ZFRvYXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10b2FzdCcpITtcbiAgcHJpdmF0ZSBodWRUb2FzdEljb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRvYXN0LWljb24nKSE7XG4gIHByaXZhdGUgaHVkVG9hc3RUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10b2FzdC10ZXh0JykhO1xuICBwcml2YXRlIGJ0blBhdXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYXVzZScpITtcblxuICBwcml2YXRlIHBhdXNlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwYXVzZS1vdmVybGF5JykhO1xuICBwcml2YXRlIHBhdXNlVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncGF1c2UtdGl0bGUnKSE7XG4gIHByaXZhdGUgYnRuTGFuZ1BhdXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1sYW5nLXBhdXNlJykhO1xuICBwcml2YXRlIGJ0blJlc3VtZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdW1lJykhO1xuICBwcml2YXRlIGJ0blJlY292ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlY292ZXInKSE7XG4gIHByaXZhdGUgYnRuTXV0ZVBhdXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlLXBhdXNlJykhO1xuICBwcml2YXRlIGJ0blBhdXNlSGVscCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UtaGVscCcpITtcbiAgcHJpdmF0ZSBidG5QYXVzZVRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYXVzZS10aXRsZScpITtcblxuICBwcml2YXRlIGhlbHBEcmF3ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGVscC1kcmF3ZXInKSE7XG4gIHByaXZhdGUgaGVscFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hlbHAtdGl0bGUnKSE7XG4gIHByaXZhdGUgaGVscEJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGVscC1ib2R5JykhO1xuICBwcml2YXRlIGJ0bkNsb3NlSGVscCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtaGVscCcpITtcbiAgcHJpdmF0ZSBidG5IZWxwT2sgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWhlbHAtb2snKSE7XG5cbiAgcHJpdmF0ZSByZXNTdGFycyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXMtc3RhcnMnKSE7XG4gIHByaXZhdGUgcmVzVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzLXRpdGxlJykhO1xuICBwcml2YXRlIHJlc1Njb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy1zY29yZScpITtcbiAgcHJpdmF0ZSByZXNTY29yZUxibCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXMtc2NvcmUtbGJsJykhO1xuICBwcml2YXRlIHJlc0NvbmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzLWNvbmQnKSE7XG4gIHByaXZhdGUgcmVzQ29uZExibCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXMtY29uZC1sYmwnKSE7XG4gIHByaXZhdGUgcmVzQWNjID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy1hY2MnKSE7XG4gIHByaXZhdGUgcmVzQWNjTGJsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy1hY2MtbGJsJykhO1xuICBwcml2YXRlIHJlc1VubG9jayA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXMtdW5sb2NrJykhO1xuICBwcml2YXRlIHJlc0Jlc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzLWJlc3QnKSE7XG4gIHByaXZhdGUgYnRuUmVwbGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXBsYXknKSE7XG4gIHByaXZhdGUgYnRuVG9UaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdG8tdGl0bGUnKSE7XG5cbiAgcHJpdmF0ZSBsYW5nOiBMb2NhbGUgPSAnemgtVFcnO1xuICBwcml2YXRlIG11dGVkID0gZmFsc2U7XG4gIHByaXZhdGUgcGF1c2VPcGVuID0gZmFsc2U7XG4gIHByaXZhdGUgdG9hc3RUaW1lciA9IDA7XG4gIHByaXZhdGUgbGFzdEh1ZFN0aWNrZXJQYXRoID0gJyc7XG4gIHByaXZhdGUgbGFzdFRhcmdldEtpbmQ6ICdwaWNrdXAnIHwgJ3JlbGF5JyB8ICdkZWxpdmVyeScgfCAnbm9uZScgfCAnJyA9ICcnO1xuICBwcml2YXRlIGxhc3RSZXN1bHRzUGFyYW1zOiBSZXN1bHRzUGFyYW1zIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3IocHJpdmF0ZSBjYjogSHVkQ2FsbGJhY2tzLCBpbml0aWFsTGFuZzogTG9jYWxlID0gJ3poLVRXJykge1xuICAgIHRoaXMubGFuZyA9IGluaXRpYWxMYW5nO1xuICAgIHByZWxvYWRVaVN0aWNrZXJzKCk7XG4gICAgYmluZFN0aWNrZXJJbWFnZSh0aGlzLnRpdGxlU3RpY2tlckltZywgJ2Fzc2V0cy91aS9zdGlja2VyX3BhbmRhLnBuZycsICdwYW5kYScpO1xuICAgIGJpbmRTdGlja2VySW1hZ2UodGhpcy5odWRQYXJjZWxJbWcsICdhc3NldHMvdWkvc3RpY2tlcl9mcmFnaWxlLnBuZycsICdmcmFnaWxlJyk7XG4gICAgaWYgKCF0aGlzLmh1ZFBhcmNlbEltZy5nZXRBdHRyaWJ1dGUoJ3NyYycpKSB7XG4gICAgICB0aGlzLmh1ZFBhcmNlbEltZy5zcmMgPSBQQVJDRUxfRkFMTEJBQ0tfREFUQV9VUkk7XG4gICAgfVxuXG4gICAgdGhpcy5odWRUaW1lckljb24uaW5uZXJIVE1MID0gVUlfU1ZHLnN0b3B3YXRjaDtcbiAgICB0aGlzLmh1ZEJvb3N0SWNvbi5pbm5lckhUTUwgPSBVSV9TVkcuYm9sdDtcbiAgICB0aGlzLmJ0blBhdXNlLmlubmVySFRNTCA9IFVJX1NWRy5wYXVzZTtcbiAgICB0aGlzLmJ0bkNsb3NlSGVscC5pbm5lckhUTUwgPSBVSV9TVkcuY2xvc2U7XG5cbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gY2Iub25TdGFydEZyb21UaXRsZSgpKTtcbiAgICB0aGlzLmJ0bkJhY2tUaXRsZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGNiLm9uQmFja1RvVGl0bGUoKSk7XG4gICAgdGhpcy5idG5MYXVuY2guYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiBjYi5vbkxhdW5jaEZsaWdodCgpKTtcbiAgICB0aGlzLmJ0blJlcGxheS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGNiLm9uUmVwbGF5KCkpO1xuICAgIHRoaXMuYnRuVG9UaXRsZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGNiLm9uQmFja1RvVGl0bGUoKSk7XG5cbiAgICB0aGlzLmJ0bkxhbmdUaXRsZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGNiLm9uVG9nZ2xlTGFuZygpKTtcbiAgICB0aGlzLmJ0bkxhbmdQYXVzZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGNiLm9uVG9nZ2xlTGFuZygpKTtcbiAgICB0aGlzLmJ0bk11dGVUaXRsZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGNiLm9uVG9nZ2xlTXV0ZSgpKTtcbiAgICB0aGlzLmJ0bkhlbHBUaXRsZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2V0SGVscE9wZW4odHJ1ZSkpO1xuICAgIHRoaXMuYnRuQ2xvc2VIZWxwLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zZXRIZWxwT3BlbihmYWxzZSkpO1xuICAgIHRoaXMuYnRuSGVscE9rLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zZXRIZWxwT3BlbihmYWxzZSkpO1xuICAgIHRoaXMuaGVscERyYXdlci5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBpZiAoZS50YXJnZXQgPT09IHRoaXMuaGVscERyYXdlcikgdGhpcy5zZXRIZWxwT3BlbihmYWxzZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blBhdXNlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zZXRQYXVzZU9wZW4odHJ1ZSkpO1xuICAgIHRoaXMuYnRuUmVzdW1lLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zZXRQYXVzZU9wZW4oZmFsc2UpKTtcbiAgICB0aGlzLmJ0blJlY292ZXIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNldFBhdXNlT3BlbihmYWxzZSk7XG4gICAgICBjYi5vblJlY292ZXIoKTtcbiAgICB9KTtcbiAgICB0aGlzLmJ0bk11dGVQYXVzZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGNiLm9uVG9nZ2xlTXV0ZSgpKTtcbiAgICB0aGlzLmJ0blBhdXNlSGVscC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2V0SGVscE9wZW4odHJ1ZSkpO1xuICAgIHRoaXMuYnRuUGF1c2VUaXRsZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2V0UGF1c2VPcGVuKGZhbHNlKTtcbiAgICAgIGNiLm9uQmFja1RvVGl0bGUoKTtcbiAgICB9KTtcbiAgICB0aGlzLnBhdXNlT3ZlcmxheS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBpZiAoZS50YXJnZXQgPT09IHRoaXMucGF1c2VPdmVybGF5KSB0aGlzLnNldFBhdXNlT3BlbihmYWxzZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLm1vZGVGcmVlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gY2Iub25TZWxlY3RNb2RlKCdmcmVlJykpO1xuICAgIHRoaXMubW9kZURhaWx5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gY2Iub25TZWxlY3RNb2RlKCdkYWlseScpKTtcbiAgICB0aGlzLm1vZGVUaW1lVHJpYWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAoIXRoaXMubW9kZVRpbWVUcmlhbC5kaXNhYmxlZCkgY2Iub25TZWxlY3RNb2RlKCd0aW1ldHJpYWwnKTtcbiAgICB9KTtcbiAgICB0aGlzLm1vZGVQcmFjdGljZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGNiLm9uU2VsZWN0TW9kZSgncHJhY3RpY2UnKSk7XG5cbiAgICB0aGlzLmFwcGx5U3RhdGljTG9jYWxlKCk7XG4gICAgdGhpcy51cGRhdGVNdXRlSWNvbihmYWxzZSk7XG4gIH1cblxuICBwdWJsaWMgc2V0TG9jYWxlKGxhbmc6IExvY2FsZSk6IHZvaWQge1xuICAgIHRoaXMubGFuZyA9IGxhbmc7XG4gICAgdGhpcy5hcHBseVN0YXRpY0xvY2FsZSgpO1xuICAgIHRoaXMudXBkYXRlTXV0ZUljb24odGhpcy5tdXRlZCk7XG4gICAgaWYgKHRoaXMubGFzdFJlc3VsdHNQYXJhbXMpIHtcbiAgICAgIHRoaXMuc2hvd1Jlc3VsdHModGhpcy5sYXN0UmVzdWx0c1BhcmFtcyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJHbG9iZVBpbGxIdG1sKCk6IHN0cmluZyB7XG4gICAgY29uc3QgemhBY3RpdmUgPSB0aGlzLmxhbmcgPT09ICd6aC1UVycgPyAnIGFjdGl2ZScgOiAnJztcbiAgICBjb25zdCBlbkFjdGl2ZSA9IHRoaXMubGFuZyA9PT0gJ2VuJyA/ICcgYWN0aXZlJyA6ICcnO1xuICAgIHJldHVybiBgJHtVSV9TVkcuZ2xvYmV9PHNwYW4gY2xhc3M9XCJsYW5nLW9wdCR7emhBY3RpdmV9XCI+XHU0RTJEXHU2NTg3PC9zcGFuPjxzcGFuIGNsYXNzPVwibGFuZy1zZXBcIj4vPC9zcGFuPjxzcGFuIGNsYXNzPVwibGFuZy1vcHQke2VuQWN0aXZlfVwiPkVOPC9zcGFuPmA7XG4gIH1cblxuICBwcml2YXRlIGFwcGx5U3RhdGljTG9jYWxlKCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSBnZXRTdHJpbmdzKHRoaXMubGFuZyk7XG4gICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LmxhbmcgPSB0aGlzLmxhbmcgPT09ICd6aC1UVycgPyAnemgtSGFudCcgOiAnZW4nO1xuICAgIGRvY3VtZW50LnRpdGxlID0gcy5wYWdlVGl0bGU7XG5cbiAgICBjb25zdCBnbG9iZUh0bWwgPSB0aGlzLnJlbmRlckdsb2JlUGlsbEh0bWwoKTtcbiAgICB0aGlzLmJ0bkxhbmdUaXRsZS5pbm5lckhUTUwgPSBnbG9iZUh0bWw7XG4gICAgdGhpcy5idG5MYW5nVGl0bGUuc2V0QXR0cmlidXRlKCdhcmlhLWxhYmVsJywgcy5sYW5nQXJpYSk7XG4gICAgdGhpcy5idG5MYW5nVGl0bGUudGl0bGUgPSBzLmxhbmdBcmlhO1xuICAgIHRoaXMuYnRuTGFuZ1BhdXNlLmlubmVySFRNTCA9IGdsb2JlSHRtbDtcbiAgICB0aGlzLmJ0bkxhbmdQYXVzZS5zZXRBdHRyaWJ1dGUoJ2FyaWEtbGFiZWwnLCBzLmxhbmdBcmlhKTtcbiAgICB0aGlzLmJ0bkxhbmdQYXVzZS50aXRsZSA9IHMubGFuZ0FyaWE7XG5cbiAgICB0aGlzLnRpdGxlU3RpY2tlckltZy5hbHQgPSBzLmdhbWVUaXRsZTtcbiAgICB0aGlzLnRpdGxlTWFpbkhlYWRpbmcudGV4dENvbnRlbnQgPSBzLmdhbWVUaXRsZTtcbiAgICB0aGlzLnRpdGxlU3ViSGVhZGluZy50ZXh0Q29udGVudCA9IHMuZ2FtZVN1YnRpdGxlO1xuICAgIHRoaXMuYnRuSGVscFRpdGxlLmlubmVySFRNTCA9IGAke1VJX1NWRy5oZWxwfTxzcGFuPiR7cy5oZWxwQnRufTwvc3Bhbj5gO1xuICAgIHRoaXMuYnRuSGVscFRpdGxlLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsIHMuaGVscEFyaWEpO1xuICAgIHRoaXMuYnRuSGVscFRpdGxlLnRpdGxlID0gcy5oZWxwQXJpYTtcbiAgICB0aGlzLmJ0bk11dGVUaXRsZS5zZXRBdHRyaWJ1dGUoJ2FyaWEtbGFiZWwnLCBzLm11dGVBcmlhKTtcbiAgICB0aGlzLmJ0bk11dGVUaXRsZS50aXRsZSA9IHMubXV0ZUFyaWE7XG4gICAgdGhpcy5idG5TdGFydC5pbm5lckhUTUwgPSBgJHtVSV9TVkcuY2xvdWRBcnJvd308c3Bhbj4ke3Muc3RhcnRCdG59PC9zcGFuPmA7XG5cbiAgICB0aGlzLm1vZGVGcmVlLmlubmVySFRNTCA9IGAke1VJX1NWRy5jbG91ZFN1bn08c3Bhbj4ke3MubW9kZXMuZnJlZX08L3NwYW4+YDtcbiAgICB0aGlzLm1vZGVEYWlseS5pbm5lckhUTUwgPSBgJHtVSV9TVkcuY2FsZW5kYXJ9PHNwYW4+JHtzLm1vZGVzLmRhaWx5fTwvc3Bhbj5gO1xuICAgIHRoaXMubW9kZVByYWN0aWNlLmlubmVySFRNTCA9IGAke1VJX1NWRy5wcmFjdGljZX08c3Bhbj4ke3MubW9kZXMucHJhY3RpY2V9PC9zcGFuPmA7XG5cbiAgICB0aGlzLmJvYXJkVGl0bGVIZWFkaW5nLmlubmVySFRNTCA9IGAke1VJX1NWRy5zdGFtcH08c3Bhbj4ke3MuYm9hcmRUaXRsZX08L3NwYW4+YDtcbiAgICB0aGlzLnJvdXRlU2VsZWN0TGJsLnRleHRDb250ZW50ID0gcy5yb3V0ZVNlbGVjdExhYmVsO1xuICAgIHRoaXMuY29udHJhY3RQcm9tcHRMYmwudGV4dENvbnRlbnQgPSBzLmNvbnRyYWN0U2VsZWN0UHJvbXB0O1xuICAgIHRoaXMubG9hZG91dFNlbGVjdExibC50ZXh0Q29udGVudCA9IHMubG9hZG91dFNlbGVjdExhYmVsO1xuICAgIHRoaXMuYnRuQmFja1RpdGxlLmlubmVySFRNTCA9IGAke1VJX1NWRy5iYWNrfTxzcGFuPiR7cy5iYWNrQnRufTwvc3Bhbj5gO1xuICAgIHRoaXMuYnRuTGF1bmNoLmlubmVySFRNTCA9IGAke1VJX1NWRy5jbG91ZEFycm93fTxzcGFuPiR7cy5sYXVuY2hCdG59PC9zcGFuPmA7XG5cbiAgICB0aGlzLmJ0blBhdXNlLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsIHMucGF1c2VBcmlhKTtcbiAgICB0aGlzLmJ0blBhdXNlLnRpdGxlID0gcy5wYXVzZUFyaWE7XG4gICAgdGhpcy5odWRTY29yZS5zZXRBdHRyaWJ1dGUoJ2FyaWEtbGFiZWwnLCBzLmh1ZFNjb3JlQXJpYSk7XG4gICAgdGhpcy5odWRCb29zdFBpbGwuc2V0QXR0cmlidXRlKCdhcmlhLWxhYmVsJywgcy5odWRCb29zdEFyaWEpO1xuXG4gICAgdGhpcy5wYXVzZVRpdGxlLnRleHRDb250ZW50ID0gcy5wYXVzZVRpdGxlO1xuICAgIHRoaXMuYnRuUmVzdW1lLmlubmVySFRNTCA9IGAke1VJX1NWRy5wbGF5fTxzcGFuPiR7cy5yZXN1bWVCdG59PC9zcGFuPmA7XG4gICAgdGhpcy5idG5SZWNvdmVyLmlubmVySFRNTCA9IGAke1VJX1NWRy5yZWNvdmVyfTxzcGFuPiR7cy5yZWNvdmVyQnRufTwvc3Bhbj5gO1xuICAgIHRoaXMuYnRuUGF1c2VIZWxwLmlubmVySFRNTCA9IGAke1VJX1NWRy5oZWxwfTxzcGFuPiR7cy5oZWxwQnRufTwvc3Bhbj5gO1xuICAgIHRoaXMuYnRuUGF1c2VUaXRsZS5pbm5lckhUTUwgPSBgJHtVSV9TVkcuaG9tZX08c3Bhbj4ke3MuYmFja1RpdGxlQnRufTwvc3Bhbj5gO1xuXG4gICAgdGhpcy5yZXNTY29yZUxibC50ZXh0Q29udGVudCA9IHMucmVzU2NvcmVMYmw7XG4gICAgdGhpcy5yZXNDb25kTGJsLnRleHRDb250ZW50ID0gcy5yZXNDb25kTGJsO1xuICAgIHRoaXMucmVzQWNjTGJsLnRleHRDb250ZW50ID0gcy5yZXNBY2NMYmw7XG4gICAgdGhpcy5idG5SZXBsYXkuaW5uZXJIVE1MID0gYCR7VUlfU1ZHLmNsb3VkQXJyb3d9PHNwYW4+JHtzLnJlcGxheUJ0bn08L3NwYW4+YDtcbiAgICB0aGlzLmJ0blRvVGl0bGUuaW5uZXJIVE1MID0gYCR7VUlfU1ZHLmhvbWV9PHNwYW4+JHtzLmhvbWVCdG59PC9zcGFuPmA7XG5cbiAgICB0aGlzLmhlbHBUaXRsZS5pbm5lckhUTUwgPSBgJHtVSV9TVkcuc3RhbXB9PHNwYW4+JHtzLmhlbHBUaXRsZX08L3NwYW4+YDtcbiAgICB0aGlzLmJ0bkNsb3NlSGVscC5zZXRBdHRyaWJ1dGUoJ2FyaWEtbGFiZWwnLCBzLmNsb3NlQXJpYSk7XG4gICAgdGhpcy5idG5DbG9zZUhlbHAudGl0bGUgPSBzLmNsb3NlQXJpYTtcbiAgICB0aGlzLmJ0bkhlbHBPay50ZXh0Q29udGVudCA9IHMuaGVscE9rQnRuO1xuICAgIHRoaXMucmVuZGVySGVscEJvZHkoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVySGVscEJvZHkoKTogdm9pZCB7XG4gICAgY29uc3QgcyA9IGdldFN0cmluZ3ModGhpcy5sYW5nKTtcbiAgICBjb25zdCBjYXJnb0tleXM6IFBhcmNlbFJ1bGVbXSA9IFtcbiAgICAgICdsaXZpbmdfcGxhbnRzJyxcbiAgICAgICdmcmFnaWxlX2Nsb2NrcycsXG4gICAgICAncmVsYXlfY2FyZ28nLFxuICAgICAgJ292ZXJzaXplJyxcbiAgICAgICdmcmFnaWxlX2dsYXNzJyxcbiAgICAgICdjaGlsbGVkX2ZydWl0JyxcbiAgICAgICdleHByZXNzX3NhdGNoZWwnLFxuICAgICAgJ2ZyYWdpbGUnLFxuICAgICAgJ3dhcm0nLFxuICAgICAgJ3JhaW4nLFxuICAgIF07XG4gICAgY29uc3QgcGlja3VwS2V5czogUGlja3VwS2luZFtdID0gWyd3aW5kX3Rva2VuJywgJ3JlcGFpcl9wYXRjaCcsICdmcm9zdF9jaGFybScsICdjb29saW5nX3BhY2snXTtcbiAgICB0aGlzLmhlbHBCb2R5LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJoZWxwLXNlY3Rpb25cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImhlbHAtc2VjdGlvbi10aXRsZVwiPiR7cy5oZWxwS2V5Ym9hcmRUaXRsZX08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImhlbHAta2V5cy1ncmlkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImhlbHAta2V5LXJvd1wiPjxzcGFuPiR7cy5oZWxwU3RlZXJ9PC9zcGFuPjxzcGFuIGNsYXNzPVwia2JkLWNoaXBcIj4ke3MuaGVscFN0ZWVyS2V5fTwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaGVscC1rZXktcm93XCI+PHNwYW4+JHtzLmhlbHBDbGltYn08L3NwYW4+PHNwYW4gY2xhc3M9XCJrYmQtY2hpcFwiPlNwYWNlIC8gRTwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaGVscC1rZXktcm93XCI+PHNwYW4+JHtzLmhlbHBEZXNjZW5kfTwvc3Bhbj48c3BhbiBjbGFzcz1cImtiZC1jaGlwXCI+QyAvIFE8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImhlbHAta2V5LXJvd1wiPjxzcGFuPiR7cy5oZWxwQm9vc3R9PC9zcGFuPjxzcGFuIGNsYXNzPVwia2JkLWNoaXBcIj5TaGlmdDwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaGVscC1rZXktcm93XCI+PHNwYW4+JHtzLmhlbHBSZWNvdmVyfTwvc3Bhbj48c3BhbiBjbGFzcz1cImtiZC1jaGlwXCI+Ujwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaGVscC1rZXktcm93XCI+PHNwYW4+JHtzLmhlbHBQYXVzZX08L3NwYW4+PHNwYW4gY2xhc3M9XCJrYmQtY2hpcFwiPkVzYyAvIFA8L3NwYW4+PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiaGVscC1zZWN0aW9uXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJoZWxwLXNlY3Rpb24tdGl0bGVcIj4ke3MuaGVscFRvdWNoVGl0bGV9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJoZWxwLXJ1bGVzLXJvd1wiPjxzcGFuPiR7cy5oZWxwVG91Y2hEZXNjfTwvc3Bhbj48L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImhlbHAtc2VjdGlvblwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaGVscC1zZWN0aW9uLXRpdGxlXCI+JHtzLmhlbHBDYXJnb1RpdGxlfTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaGVscC1ydWxlcy1yb3dcIj5cbiAgICAgICAgICAke2NhcmdvS2V5cy5tYXAoKGspID0+IGA8c3BhbiBjbGFzcz1cImhlbHAtcnVsZS1jaGlwXCI+JHtzLnJ1bGVTaG9ydEhlbHBba119PC9zcGFuPmApLmpvaW4oJycpfVxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImhlbHAtc2VjdGlvblwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaGVscC1zZWN0aW9uLXRpdGxlXCI+JHtzLmhlbHBQaWNrdXBUaXRsZX08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImhlbHAtcnVsZXMtcm93XCI+XG4gICAgICAgICAgJHtwaWNrdXBLZXlzLm1hcCgoaykgPT4gYDxzcGFuIGNsYXNzPVwiaGVscC1ydWxlLWNoaXBcIj4ke3MucGlja3Vwc1trXS5uYW1lfVx1RkYxQSR7cy5waWNrdXBzW2tdLmRlc2N9PC9zcGFuPmApLmpvaW4oJycpfVxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImhlbHAtc2VjdGlvblwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaGVscC1zZWN0aW9uLXRpdGxlXCI+JHtzLmhlbHBIYXphcmRUaXRsZX08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImhlbHAtcnVsZXMtcm93XCI+PHNwYW4+JHtzLmhlbHBIYXphcmREZXNjfTwvc3Bhbj48L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwdWJsaWMgc2V0U2NyZWVuKHNjcmVlbjogU2NyZWVuU3RhdGUpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlblRpdGxlLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNjcmVlbiAhPT0gJ3RpdGxlJyk7XG4gICAgdGhpcy5zY3JlZW5Db250cmFjdHMuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc2NyZWVuICE9PSAnY29udHJhY3RzJyk7XG4gICAgdGhpcy5zY3JlZW5IdWQuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc2NyZWVuICE9PSAncGxheWluZycpO1xuICAgIHRoaXMuc2NyZWVuUmVzdWx0cy5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzY3JlZW4gIT09ICdnYW1lb3ZlcicpO1xuICAgIGlmIChzY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zZXRQYXVzZU9wZW4oZmFsc2UsIGZhbHNlKTtcbiAgICB9XG4gICAgaWYgKHNjcmVlbiAhPT0gJ3RpdGxlJyAmJiBzY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zZXRIZWxwT3BlbihmYWxzZSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGlzSGVscE9wZW4oKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuICF0aGlzLmhlbHBEcmF3ZXIuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRIZWxwT3BlbihvcGVuOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5oZWxwRHJhd2VyLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFvcGVuKTtcbiAgICB0aGlzLmNiLm9uSGVscFRvZ2dsZT8uKG9wZW4pO1xuICB9XG5cbiAgcHVibGljIGlzUGF1c2VPcGVuKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLnBhdXNlT3BlbjtcbiAgfVxuXG4gIHB1YmxpYyBzZXRQYXVzZU9wZW4ob3BlbjogYm9vbGVhbiwgbm90aWZ5ID0gdHJ1ZSk6IHZvaWQge1xuICAgIHRoaXMucGF1c2VPcGVuID0gb3BlbjtcbiAgICB0aGlzLnBhdXNlT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhb3Blbik7XG4gICAgaWYgKG5vdGlmeSkge1xuICAgICAgdGhpcy5jYi5vblBhdXNlVG9nZ2xlKG9wZW4pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGVNdXRlSWNvbihtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMubXV0ZWQgPSBtdXRlZDtcbiAgICBjb25zdCBzID0gZ2V0U3RyaW5ncyh0aGlzLmxhbmcpO1xuICAgIGNvbnN0IHN2ZyA9IG11dGVkID8gVUlfU1ZHLnNwZWFrZXJPZmYgOiBVSV9TVkcuc3BlYWtlck9uO1xuICAgIHRoaXMuYnRuTXV0ZVRpdGxlLmlubmVySFRNTCA9IHN2ZztcbiAgICB0aGlzLmJ0bk11dGVQYXVzZS5pbm5lckhUTUwgPSBgJHtzdmd9PHNwYW4+JHttdXRlZCA/IHMuc291bmRPZmZMYWJlbCA6IHMuc291bmRPbkxhYmVsfTwvc3Bhbj5gO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZVRpdGxlU2F2ZShzYXZlOiBTYXZlRGF0YSwgYWN0aXZlTW9kZTogUnVuTW9kZSk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSBnZXRTdHJpbmdzKHRoaXMubGFuZyk7XG4gICAgdGhpcy50aXRsZVJlY29yZHMuaW5uZXJIVE1MID0gYCR7VUlfU1ZHLnN0YXJ9PHNwYW4+JHtzLmJlc3RMYWJlbH0gJHtzYXZlLmJlc3RTdGFyc308L3NwYW4+PHNwYW4gY2xhc3M9XCJyZWMtc2VwXCI+XHVGRjVDPC9zcGFuPiR7VUlfU1ZHLnRyb3BoeX08c3Bhbj4ke3NhdmUuYmVzdFNjb3JlfTwvc3Bhbj5gO1xuICAgIHRoaXMubW9kZVRpbWVUcmlhbC5kaXNhYmxlZCA9ICFzYXZlLnRpbWVUcmlhbFVubG9ja2VkO1xuICAgIGNvbnN0IHR0SWNvbiA9IHNhdmUudGltZVRyaWFsVW5sb2NrZWQgPyBVSV9TVkcuc3RvcHdhdGNoIDogVUlfU1ZHLmxvY2s7XG4gICAgdGhpcy5tb2RlVGltZVRyaWFsLmlubmVySFRNTCA9IGAke3R0SWNvbn08c3Bhbj4ke3MubW9kZXMudGltZXRyaWFsfTwvc3Bhbj5gO1xuICAgIHRoaXMubW9kZUZyZWUuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgYWN0aXZlTW9kZSA9PT0gJ2ZyZWUnKTtcbiAgICB0aGlzLm1vZGVEYWlseS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBhY3RpdmVNb2RlID09PSAnZGFpbHknKTtcbiAgICB0aGlzLm1vZGVUaW1lVHJpYWwuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgYWN0aXZlTW9kZSA9PT0gJ3RpbWV0cmlhbCcpO1xuICAgIHRoaXMubW9kZVByYWN0aWNlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIGFjdGl2ZU1vZGUgPT09ICdwcmFjdGljZScpO1xuICB9XG5cbiAgcHVibGljIHJlbmRlckNvbnRyYWN0Qm9hcmQoXG4gICAgbW9kZTogUnVuTW9kZSxcbiAgICByb3V0ZUdyb3VwOiBSb3V0ZUdyb3VwSWQsXG4gICAgdW5sb2NrZWRSb3V0ZXM6IFJvdXRlR3JvdXBJZFtdLFxuICAgIHBvb2w6IENvbnRyYWN0RGVmW10sXG4gICAgc2VsZWN0ZWRJZHM6IFNldDxzdHJpbmc+LFxuICAgIHNlbGVjdGVkTG9hZG91dDogTG9hZG91dElkLFxuICAgIGNvbXBsZXRlZEdvYWxzOiBzdHJpbmdbXSA9IFtdXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSBnZXRTdHJpbmdzKHRoaXMubGFuZyk7XG4gICAgY29uc3QgbW9kZUljb24gPVxuICAgICAgbW9kZSA9PT0gJ2RhaWx5J1xuICAgICAgICA/IFVJX1NWRy5jYWxlbmRhclxuICAgICAgICA6IG1vZGUgPT09ICd0aW1ldHJpYWwnXG4gICAgICAgICAgPyBVSV9TVkcuc3RvcHdhdGNoXG4gICAgICAgICAgOiBtb2RlID09PSAncHJhY3RpY2UnXG4gICAgICAgICAgICA/IFVJX1NWRy5wcmFjdGljZVxuICAgICAgICAgICAgOiBVSV9TVkcuY2xvdWRTdW47XG4gICAgdGhpcy5jb250cmFjdE1vZGVCYWRnZS5pbm5lckhUTUwgPSBgJHttb2RlSWNvbn08c3Bhbj4ke3MubW9kZXNbbW9kZV19PC9zcGFuPmA7XG4gICAgdGhpcy5jb250cmFjdENvdW50TGJsLnRleHRDb250ZW50ID0gcy5zZWxlY3RlZENvdW50KHNlbGVjdGVkSWRzLnNpemUsIE1hdGgubWluKDMsIHBvb2wubGVuZ3RoKSk7XG5cbiAgICAvLyBSb3V0ZSBzZWxlY3RvciBiYXIgKGFsbCBWMiAmIFYzIHJvdXRlcyBzZWxlY3RhYmxlIHdpdGhvdXQgZ3JpbmQgYmFycmllcnMhKVxuICAgIHRoaXMucm91dGVSb3cuaW5uZXJIVE1MID0gJyc7XG4gICAgY29uc3QgdW5sb2NrZWRTZXQgPSBuZXcgU2V0PFJvdXRlR3JvdXBJZD4oWydjbGFzc2ljJywgLi4udW5sb2NrZWRSb3V0ZXNdKTtcbiAgICBjb25zdCB2M1JvdXRlcyA9IG5ldyBTZXQ8Um91dGVHcm91cElkPihbJ291dGVyc3F1YWxsJywgJ25pZ2h0bGFudGVybicsICdmcm96ZW5yaWRnZScsICdjbGlmZmNpdHknXSk7XG4gICAgZm9yIChjb25zdCByZyBvZiBST1VURV9HUk9VUFMpIHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSBgcm91dGUtcGlsbCR7cm91dGVHcm91cCA9PT0gcmcgPyAnIHNlbGVjdGVkJyA6ICcnfWA7XG4gICAgICBidG4uZGF0YXNldC5yb3V0ZSA9IHJnO1xuICAgICAgY29uc3QgaWNvbiA9XG4gICAgICAgIHJnID09PSAnaWNlbWlzdCdcbiAgICAgICAgICA/IFVJX1NWRy5zbm93Zmxha2VcbiAgICAgICAgICA6IHJnID09PSAndGh1bmRlcmJ1b3knXG4gICAgICAgICAgICA/IFVJX1NWRy5ib2x0XG4gICAgICAgICAgICA6IHJnID09PSAnc3Vuc2V0YmVsbCdcbiAgICAgICAgICAgICAgPyBVSV9TVkcuYmVsbFxuICAgICAgICAgICAgICA6IHJnID09PSAnb3V0ZXJzcXVhbGwnXG4gICAgICAgICAgICAgICAgPyBVSV9TVkcuY3Jvc3N3aW5kXG4gICAgICAgICAgICAgICAgOiByZyA9PT0gJ25pZ2h0bGFudGVybidcbiAgICAgICAgICAgICAgICAgID8gVUlfU1ZHLmxhbnRlcm5cbiAgICAgICAgICAgICAgICAgIDogcmcgPT09ICdmcm96ZW5yaWRnZSdcbiAgICAgICAgICAgICAgICAgICAgPyBVSV9TVkcuZmxhbWVcbiAgICAgICAgICAgICAgICAgICAgOiByZyA9PT0gJ2NsaWZmY2l0eSdcbiAgICAgICAgICAgICAgICAgICAgICA/IFVJX1NWRy5zbGluZ1xuICAgICAgICAgICAgICAgICAgICAgIDogVUlfU1ZHLmNsb3VkU3VuO1xuICAgICAgY29uc3QgaXNVbmxvY2tlZCA9IHVubG9ja2VkU2V0LmhhcyhyZyk7XG4gICAgICBjb25zdCB0YWdIdG1sID1cbiAgICAgICAgcmcgPT09ICdjbGFzc2ljJ1xuICAgICAgICAgID8gJydcbiAgICAgICAgICA6IHYzUm91dGVzLmhhcyhyZylcbiAgICAgICAgICAgID8gYDxzcGFuIGNsYXNzPVwicm91dGUtdGFnIG9wZW5cIj4ke3Mucm91dGVPcGVuVGFnfTwvc3Bhbj5gXG4gICAgICAgICAgICA6IGlzVW5sb2NrZWRcbiAgICAgICAgICAgICAgPyBgPHNwYW4gY2xhc3M9XCJyb3V0ZS10YWcgdW5sb2NrZWRcIj4ke3Mucm91dGVVbmxvY2tlZFRhZ308L3NwYW4+YFxuICAgICAgICAgICAgICA6IGA8c3BhbiBjbGFzcz1cInJvdXRlLXRhZ1wiPiR7cy5yb3V0ZVByYWN0aWNlVGFnfTwvc3Bhbj5gO1xuICAgICAgYnRuLmlubmVySFRNTCA9IGAke2ljb259PHNwYW4+JHtzLnJvdXRlc1tyZ119PC9zcGFuPiR7dGFnSHRtbH1gO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYi5vblNlbGVjdFJvdXRlKHJnKSk7XG4gICAgICB0aGlzLnJvdXRlUm93LmFwcGVuZENoaWxkKGJ0bik7XG4gICAgfVxuXG4gICAgLy8gQ29udHJhY3QgY2FyZHNcbiAgICBjb25zdCBnb2FsU2V0ID0gbmV3IFNldChjb21wbGV0ZWRHb2Fscyk7XG4gICAgdGhpcy5jb250cmFjdEdyaWQuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCBjIG9mIHBvb2wpIHtcbiAgICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGNhcmQuY2xhc3NOYW1lID0gYGNvbnRyYWN0LWNhcmQke3NlbGVjdGVkSWRzLmhhcyhjLmlkKSA/ICcgc2VsZWN0ZWQnIDogJyd9YDtcbiAgICAgIGNvbnN0IGZyb21OYW1lID0gcy5pc2xhbmRzW2MucGlja3VwSXNsYW5kXTtcbiAgICAgIGNvbnN0IHRvTmFtZSA9IHMuaXNsYW5kc1tjLmRlbGl2ZXJ5SXNsYW5kXTtcbiAgICAgIGNvbnN0IHRpdGxlID0gcy5jb250cmFjdHNbYy5pZF0gPz8gYy5pZDtcbiAgICAgIGNvbnN0IHJvdXRlQXJyb3dUZXh0ID1cbiAgICAgICAgYy5yZWxheUlzbGFuZHMgJiYgYy5yZWxheUlzbGFuZHMubGVuZ3RoID09PSAyXG4gICAgICAgICAgPyBgJHtmcm9tTmFtZX0gXHUyMTkyICR7cy5pc2xhbmRzW2MucmVsYXlJc2xhbmRzWzBdXX0gXHUyMTkyICR7cy5pc2xhbmRzW2MucmVsYXlJc2xhbmRzWzFdXX0gXHUyMTkyICR7dG9OYW1lfWBcbiAgICAgICAgICA6IGAke2Zyb21OYW1lfSBcdTIxOTIgJHt0b05hbWV9YDtcblxuICAgICAgY29uc3QgaW1nID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW1nJyk7XG4gICAgICBpbWcuYWx0ID0gdGl0bGU7XG4gICAgICBiaW5kU3RpY2tlckltYWdlKGltZywgYy5zdGlja2VyUGF0aCwgYy5ydWxlKTtcblxuICAgICAgY29uc3QgZ29hbERvbmUgPSBnb2FsU2V0LmhhcyhjLmlkKTtcbiAgICAgIGNvbnN0IGdvYWxIdG1sID0gYy5nb2FsS2luZFxuICAgICAgICA/IGA8c3BhbiBjbGFzcz1cImdvYWwtcGlsbCR7Z29hbERvbmUgPyAnIGRvbmUnIDogJyd9XCI+JHtnb2FsRG9uZSA/ICdcdTI3MTMgJyA6ICcnfSR7cy5nb2Fsc1tjLmdvYWxLaW5kXX08L3NwYW4+YFxuICAgICAgICA6ICcnO1xuXG4gICAgICBjb25zdCBpbmZvID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBpbmZvLmNsYXNzTmFtZSA9ICdjb250cmFjdC1pbmZvJztcbiAgICAgIGluZm8uaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29udHJhY3QtdGl0bGVcIj4ke3RpdGxlfTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29udHJhY3Qtcm91dGVcIj4ke3JvdXRlQXJyb3dUZXh0fTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29udHJhY3QtdGFnc1wiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwicnVsZS10YWcgcnVsZS0ke2MucnVsZX1cIj4ke3MucnVsZXNbYy5ydWxlXX08L3NwYW4+XG4gICAgICAgICAgJHtnb2FsSHRtbH1cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuXG4gICAgICBjYXJkLmFwcGVuZENoaWxkKGltZyk7XG4gICAgICBjYXJkLmFwcGVuZENoaWxkKGluZm8pO1xuICAgICAgY2FyZC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25Ub2dnbGVDb250cmFjdChjLmlkKSk7XG4gICAgICB0aGlzLmNvbnRyYWN0R3JpZC5hcHBlbmRDaGlsZChjYXJkKTtcbiAgICB9XG5cbiAgICAvLyBMb2Fkb3V0IGNhcmRzXG4gICAgdGhpcy5sb2Fkb3V0Um93LmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgbG8gb2YgTE9BRE9VVFMpIHtcbiAgICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGNhcmQuY2xhc3NOYW1lID0gYGxvYWRvdXQtY2FyZCR7c2VsZWN0ZWRMb2Fkb3V0ID09PSBsby5pZCA/ICcgc2VsZWN0ZWQnIDogJyd9YDtcbiAgICAgIGNvbnN0IHN2Z0ljb24gPSBVSV9TVkdbKGxvLmljb24gYXMgVWlTdmdOYW1lKSBpbiBVSV9TVkcgPyAobG8uaWNvbiBhcyBVaVN2Z05hbWUpIDogJ3dvb2wnXTtcbiAgICAgIGNvbnN0IGxvYyA9IHMubG9hZG91dHNbbG8uaWRdO1xuICAgICAgY2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJsb2Fkb3V0LWljb25cIj4ke3N2Z0ljb259PC9kaXY+XG4gICAgICAgIDxkaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImxvYWRvdXQtbmFtZVwiPiR7bG9jLm5hbWV9PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImxvYWRvdXQtZGVzY1wiPiR7bG9jLmRlc2N9PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIGNhcmQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uU2VsZWN0TG9hZG91dChsby5pZCkpO1xuICAgICAgdGhpcy5sb2Fkb3V0Um93LmFwcGVuZENoaWxkKGNhcmQpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzaG93VG9hc3QobXNnOiBzdHJpbmcsIGR1cmF0aW9uID0gMi4wLCBpY29uOiBVaVN2Z05hbWUgPSAncGFyY2VsJyk6IHZvaWQge1xuICAgIHRoaXMuaHVkVG9hc3RJY29uLmlubmVySFRNTCA9IFVJX1NWR1tpY29uXSA/PyBVSV9TVkcucGFyY2VsO1xuICAgIHRoaXMuaHVkVG9hc3RUZXh0LnRleHRDb250ZW50ID0gbXNnO1xuICAgIHRoaXMuaHVkVG9hc3QuY2xhc3NMaXN0LmFkZCgnc2hvdycpO1xuICAgIHRoaXMudG9hc3RUaW1lciA9IGR1cmF0aW9uO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZUZsaWdodEh1ZChwYXJhbXM6IHtcbiAgICBkdDogbnVtYmVyO1xuICAgIHNjb3JlOiBudW1iZXI7XG4gICAgYm9vc3RFbmVyZ3k6IG51bWJlcjtcbiAgICBhY3RpdmVDb250cmFjdDogQWN0aXZlQ29udHJhY3RTdGF0ZSB8IG51bGw7XG4gICAgYWN0aXZlQnVmZnM6IEFjdGl2ZUJ1ZmZzO1xuICAgIHdlYXRoZXI6IEh1ZFdlYXRoZXJTbmFwc2hvdDtcbiAgICBkZWxpdmVyZWRDb3VudDogbnVtYmVyO1xuICAgIHRvdGFsQ29udHJhY3RzOiBudW1iZXI7XG4gICAgcmVsQW5nbGVSYWQ6IG51bWJlcjtcbiAgICBkaXN0TWV0ZXJzOiBudW1iZXI7XG4gICAgZGVsdGFZOiBudW1iZXI7XG4gICAgdGFyZ2V0TGFiZWw6IHN0cmluZztcbiAgICB0YXJnZXRLaW5kOiAncGlja3VwJyB8ICdyZWxheScgfCAnZGVsaXZlcnknIHwgJ25vbmUnO1xuICAgIHJ1bkVsYXBzZWRTZWM6IG51bWJlcjtcbiAgICBzaG93VGltZXI6IGJvb2xlYW47XG4gIH0pOiB2b2lkIHtcbiAgICBjb25zdCBzID0gZ2V0U3RyaW5ncyh0aGlzLmxhbmcpO1xuICAgIGlmICh0aGlzLnRvYXN0VGltZXIgPiAwKSB7XG4gICAgICB0aGlzLnRvYXN0VGltZXIgLT0gcGFyYW1zLmR0O1xuICAgICAgaWYgKHRoaXMudG9hc3RUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuaHVkVG9hc3QuY2xhc3NMaXN0LnJlbW92ZSgnc2hvdycpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuaHVkU2NvcmUudGV4dENvbnRlbnQgPSBgJHtNYXRoLnJvdW5kKHBhcmFtcy5zY29yZSl9YDtcbiAgICB0aGlzLmh1ZEJvb3N0RmlsbC5zdHlsZS53aWR0aCA9IGAke01hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgcGFyYW1zLmJvb3N0RW5lcmd5KSl9JWA7XG4gICAgdGhpcy5odWRQcm9ncmVzcy50ZXh0Q29udGVudCA9IGAke3BhcmFtcy5kZWxpdmVyZWRDb3VudH0vJHtwYXJhbXMudG90YWxDb250cmFjdHN9YDtcblxuICAgIGlmIChwYXJhbXMuYWN0aXZlQ29udHJhY3QpIHtcbiAgICAgIGNvbnN0IGMgPSBwYXJhbXMuYWN0aXZlQ29udHJhY3Q7XG4gICAgICBpZiAodGhpcy5sYXN0SHVkU3RpY2tlclBhdGggIT09IGMuZGVmLnN0aWNrZXJQYXRoKSB7XG4gICAgICAgIHRoaXMubGFzdEh1ZFN0aWNrZXJQYXRoID0gYy5kZWYuc3RpY2tlclBhdGg7XG4gICAgICAgIGJpbmRTdGlja2VySW1hZ2UodGhpcy5odWRQYXJjZWxJbWcsIGMuZGVmLnN0aWNrZXJQYXRoLCBzdGlja2VyS2V5RnJvbVBhdGgoYy5kZWYuc3RpY2tlclBhdGgpKTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGNUaXRsZSA9IHMuY29udHJhY3RzW2MuZGVmLmlkXSA/PyBjLmRlZi5pZDtcbiAgICAgIGxldCBsYWJlbFRleHQgPSBjLnBpY2tlZFVwID8gY1RpdGxlIDogYCR7cy5odWRQaWNrdXBQcmVmaXh9JHtjVGl0bGV9YDtcbiAgICAgIGlmIChjLnBpY2tlZFVwICYmIGMuZGVmLnJ1bGUgPT09ICdjaGlsbGVkX2ZydWl0Jykge1xuICAgICAgICBsYWJlbFRleHQgPSBgJHtjVGl0bGV9ICR7TWF0aC5jZWlsKGMuY2hpbGxlZFJlbWFpbmluZyl9c2A7XG4gICAgICB9IGVsc2UgaWYgKGMucGlja2VkVXAgJiYgYy5kZWYucnVsZSA9PT0gJ3dhcm0nKSB7XG4gICAgICAgIGxhYmVsVGV4dCA9IGAke2NUaXRsZX0gJHtNYXRoLmNlaWwoYy53YXJtUmVtYWluaW5nKX1zYDtcbiAgICAgIH0gZWxzZSBpZiAoYy5waWNrZWRVcCkge1xuICAgICAgICBsYWJlbFRleHQgPSBgJHtjVGl0bGV9ICR7TWF0aC5yb3VuZChjLmNvbmRpdGlvbil9JWA7XG4gICAgICB9XG4gICAgICB0aGlzLmh1ZFBhcmNlbFRpdGxlLnRleHRDb250ZW50ID0gbGFiZWxUZXh0O1xuXG4gICAgICBsZXQgcGN0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBjLmNvbmRpdGlvbikpO1xuICAgICAgbGV0IGlzQ2hpbGxCYXIgPSBmYWxzZTtcbiAgICAgIGlmIChjLmRlZi5ydWxlID09PSAnd2FybScgJiYgYy5waWNrZWRVcCkge1xuICAgICAgICBwY3QgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIChjLndhcm1SZW1haW5pbmcgLyBNYXRoLm1heCgxLCBjLmRlZi53YXJtRHVyYXRpb25TZWMpKSAqIDEwMCkpO1xuICAgICAgfSBlbHNlIGlmIChjLmRlZi5ydWxlID09PSAnY2hpbGxlZF9mcnVpdCcgJiYgYy5waWNrZWRVcCkge1xuICAgICAgICBwY3QgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIChjLmNoaWxsZWRSZW1haW5pbmcgLyBNYXRoLm1heCgxLCBjLmRlZi5jaGlsbGVkRHVyYXRpb25TZWMpKSAqIDEwMCkpO1xuICAgICAgICBpc0NoaWxsQmFyID0gdHJ1ZTtcbiAgICAgIH1cbiAgICAgIHRoaXMuaHVkQ29uZEZpbGwuc3R5bGUud2lkdGggPSBgJHtwY3R9JWA7XG4gICAgICB0aGlzLmh1ZENvbmRGaWxsLmNsYXNzTGlzdC50b2dnbGUoJ2NoaWxsJywgaXNDaGlsbEJhciAmJiBwY3QgPj0gMzApO1xuICAgICAgdGhpcy5odWRDb25kRmlsbC5jbGFzc0xpc3QudG9nZ2xlKCd3YXJuJywgIWlzQ2hpbGxCYXIgJiYgcGN0IDwgNjAgJiYgcGN0ID49IDMwKTtcbiAgICAgIHRoaXMuaHVkQ29uZEZpbGwuY2xhc3NMaXN0LnRvZ2dsZSgnZGFuZ2VyJywgcGN0IDwgMzApO1xuICAgIH1cblxuICAgIC8vIENvbXBhY3Qgd2VhdGhlciwgY2FyZ28gJiBhY3RpdmUgYnVmZiBpY29uIGNoaXBzIChubyBjcm93ZGVkIEhVRCEpXG4gICAgY29uc3QgY2hpcHM6IHN0cmluZ1tdID0gW107XG4gICAgY29uc3QgdyA9IHBhcmFtcy53ZWF0aGVyO1xuICAgIGlmICh3LmluQ3Jvc3N3aW5kKSB7XG4gICAgICBjaGlwcy5wdXNoKGA8c3BhbiBjbGFzcz1cImJ1ZmYtY2hpcCBjcm9zc3dpbmRcIj4ke1VJX1NWRy5jcm9zc3dpbmR9JHtzLndlYXRoZXJDaGlwcy5jcm9zc3dpbmR9PC9zcGFuPmApO1xuICAgIH1cbiAgICBpZiAody5pbldhcm1ab25lKSB7XG4gICAgICBjaGlwcy5wdXNoKGA8c3BhbiBjbGFzcz1cImJ1ZmYtY2hpcCB3YXJtXCI+JHtVSV9TVkcuZmxhbWV9JHtzLndlYXRoZXJDaGlwcy53YXJtfTwvc3Bhbj5gKTtcbiAgICB9IGVsc2UgaWYgKHcuaW5Db2xkWm9uZSkge1xuICAgICAgY2hpcHMucHVzaChgPHNwYW4gY2xhc3M9XCJidWZmLWNoaXAgZnJvc3RcIj4ke1VJX1NWRy5zbm93Zmxha2V9JHtzLndlYXRoZXJDaGlwcy5jb2xkfTwvc3Bhbj5gKTtcbiAgICB9XG4gICAgaWYgKHcuaW5SYWluKSB7XG4gICAgICBjaGlwcy5wdXNoKGA8c3BhbiBjbGFzcz1cImJ1ZmYtY2hpcCBmcm9zdFwiPiR7VUlfU1ZHLnJhaW59JHtzLndlYXRoZXJDaGlwcy5yYWlufTwvc3Bhbj5gKTtcbiAgICB9XG4gICAgaWYgKHcuaW5TdG9ybSkge1xuICAgICAgY2hpcHMucHVzaChgPHNwYW4gY2xhc3M9XCJidWZmLWNoaXBcIj4ke1VJX1NWRy5ib2x0fSR7cy53ZWF0aGVyQ2hpcHMuc3Rvcm19PC9zcGFuPmApO1xuICAgIH1cbiAgICBpZiAody5pc05pZ2h0Um91dGUpIHtcbiAgICAgIGNoaXBzLnB1c2goYDxzcGFuIGNsYXNzPVwiYnVmZi1jaGlwIG5pZ2h0XCI+JHtVSV9TVkcubGFudGVybn0ke3cuYmVhY29uc0xpdH0vJHt3LnRvdGFsQmVhY29uc308L3NwYW4+YCk7XG4gICAgfVxuICAgIGlmICh3LnNsaW5nQWN0aXZlKSB7XG4gICAgICBjaGlwcy5wdXNoKGA8c3BhbiBjbGFzcz1cImJ1ZmYtY2hpcCBzbGluZ1wiPiR7VUlfU1ZHLnNsaW5nfSR7cy53ZWF0aGVyQ2hpcHMuc2xpbmd9PC9zcGFuPmApO1xuICAgIH1cbiAgICBpZiAocGFyYW1zLmFjdGl2ZUNvbnRyYWN0Py5waWNrZWRVcCAmJiBwYXJhbXMuYWN0aXZlQ29udHJhY3QuZGVmLnJ1bGUgPT09ICdyZWxheV9jYXJnbycpIHtcbiAgICAgIGNoaXBzLnB1c2goXG4gICAgICAgIGA8c3BhbiBjbGFzcz1cImJ1ZmYtY2hpcCByZWxheVwiPiR7VUlfU1ZHLnJlbGF5fSR7cy53ZWF0aGVyQ2hpcHMucmVsYXkocGFyYW1zLmFjdGl2ZUNvbnRyYWN0LnJlbGF5U3RlcCwgMyl9PC9zcGFuPmBcbiAgICAgICk7XG4gICAgfVxuICAgIGlmIChwYXJhbXMuYWN0aXZlQnVmZnMud2luZEJvb3N0U2VjID4gMC4xKSB7XG4gICAgICBjaGlwcy5wdXNoKGA8c3BhbiBjbGFzcz1cImJ1ZmYtY2hpcFwiPiR7VUlfU1ZHLndpbmR9JHtNYXRoLmNlaWwocGFyYW1zLmFjdGl2ZUJ1ZmZzLndpbmRCb29zdFNlYyl9czwvc3Bhbj5gKTtcbiAgICB9XG4gICAgaWYgKHBhcmFtcy5hY3RpdmVCdWZmcy5mcm9zdENoYXJtU2VjID4gMC4xKSB7XG4gICAgICBjaGlwcy5wdXNoKGA8c3BhbiBjbGFzcz1cImJ1ZmYtY2hpcCBmcm9zdFwiPiR7VUlfU1ZHLnNub3dmbGFrZX0ke01hdGguY2VpbChwYXJhbXMuYWN0aXZlQnVmZnMuZnJvc3RDaGFybVNlYyl9czwvc3Bhbj5gKTtcbiAgICB9XG4gICAgdGhpcy5odWRCdWZmcy5pbm5lckhUTUwgPSBjaGlwcy5qb2luKCcnKTtcblxuICAgIGNvbnN0IGRlZyA9IChwYXJhbXMucmVsQW5nbGVSYWQgKiAxODApIC8gTWF0aC5QSTtcbiAgICB0aGlzLmh1ZEFycm93LnN0eWxlLnRyYW5zZm9ybSA9IGByb3RhdGUoJHtkZWcudG9GaXhlZCgxKX1kZWcpYDtcbiAgICBpZiAodGhpcy5sYXN0VGFyZ2V0S2luZCAhPT0gcGFyYW1zLnRhcmdldEtpbmQpIHtcbiAgICAgIHRoaXMubGFzdFRhcmdldEtpbmQgPSBwYXJhbXMudGFyZ2V0S2luZDtcbiAgICAgIHRoaXMuaHVkVGFyZ2V0SWNvbi5pbm5lckhUTUwgPVxuICAgICAgICBwYXJhbXMudGFyZ2V0S2luZCA9PT0gJ2RlbGl2ZXJ5J1xuICAgICAgICAgID8gVUlfU1ZHLnN0YW1wXG4gICAgICAgICAgOiBwYXJhbXMudGFyZ2V0S2luZCA9PT0gJ3JlbGF5J1xuICAgICAgICAgICAgPyBVSV9TVkcucmVsYXlcbiAgICAgICAgICAgIDogVUlfU1ZHLnBhcmNlbDtcbiAgICB9XG4gICAgdGhpcy5odWRUYXJnZXROYW1lLnRleHRDb250ZW50ID0gcGFyYW1zLnRhcmdldExhYmVsO1xuICAgIHRoaXMuaHVkVGFyZ2V0RGlzdC50ZXh0Q29udGVudCA9IGAke01hdGgucm91bmQocGFyYW1zLmRpc3RNZXRlcnMpfW1gO1xuXG4gICAgaWYgKHBhcmFtcy5kZWx0YVkgPiAzLjApIHtcbiAgICAgIHRoaXMuaHVkQWx0QmFkZ2UudGV4dENvbnRlbnQgPSBzLmh1ZEFsdFVwKE1hdGgucm91bmQocGFyYW1zLmRlbHRhWSkpO1xuICAgICAgdGhpcy5odWRBbHRCYWRnZS5jbGFzc05hbWUgPSAnYWx0LWJhZGdlIHVwJztcbiAgICB9IGVsc2UgaWYgKHBhcmFtcy5kZWx0YVkgPCAtMy4wKSB7XG4gICAgICB0aGlzLmh1ZEFsdEJhZGdlLnRleHRDb250ZW50ID0gcy5odWRBbHREb3duKE1hdGgucm91bmQoLXBhcmFtcy5kZWx0YVkpKTtcbiAgICAgIHRoaXMuaHVkQWx0QmFkZ2UuY2xhc3NOYW1lID0gJ2FsdC1iYWRnZSBkb3duJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5odWRBbHRCYWRnZS50ZXh0Q29udGVudCA9IHMuaHVkQWx0TGV2ZWw7XG4gICAgICB0aGlzLmh1ZEFsdEJhZGdlLmNsYXNzTmFtZSA9ICdhbHQtYmFkZ2UnO1xuICAgIH1cblxuICAgIHRoaXMuaHVkVGltZXJQaWxsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFwYXJhbXMuc2hvd1RpbWVyKTtcbiAgICBpZiAocGFyYW1zLnNob3dUaW1lcikge1xuICAgICAgY29uc3QgbWlucyA9IE1hdGguZmxvb3IocGFyYW1zLnJ1bkVsYXBzZWRTZWMgLyA2MCk7XG4gICAgICBjb25zdCBzZWNzID0gTWF0aC5mbG9vcihwYXJhbXMucnVuRWxhcHNlZFNlYyAlIDYwKTtcbiAgICAgIHRoaXMuaHVkVGltZXJUZXh0LnRleHRDb250ZW50ID0gYCR7U3RyaW5nKG1pbnMpLnBhZFN0YXJ0KDIsICcwJyl9OiR7U3RyaW5nKHNlY3MpLnBhZFN0YXJ0KDIsICcwJyl9YDtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2hvd1Jlc3VsdHMocGFyYW1zOiBSZXN1bHRzUGFyYW1zKTogdm9pZCB7XG4gICAgdGhpcy5sYXN0UmVzdWx0c1BhcmFtcyA9IHBhcmFtcztcbiAgICBjb25zdCBzID0gZ2V0U3RyaW5ncyh0aGlzLmxhbmcpO1xuICAgIGNvbnN0IGNvdW50ID0gTWF0aC5tYXgoMSwgTWF0aC5taW4oMywgcGFyYW1zLnN0YXJzKSk7XG4gICAgY29uc3Qgc3RhcnNIdG1sOiBzdHJpbmdbXSA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICBzdGFyc0h0bWwucHVzaChgPHNwYW4gY2xhc3M9XCJyZXMtc3Rhci1pdGVtXCI+JHtpIDwgY291bnQgPyBVSV9TVkcuc3RhciA6IFVJX1NWRy5zdGFyRW1wdHl9PC9zcGFuPmApO1xuICAgIH1cbiAgICB0aGlzLnJlc1N0YXJzLmlubmVySFRNTCA9IHN0YXJzSHRtbC5qb2luKCcnKTtcbiAgICB0aGlzLnJlc1RpdGxlLnRleHRDb250ZW50ID0gcy5yZXN1bHRzVGl0bGVzW2NvdW50IC0gMV07XG4gICAgdGhpcy5yZXNTY29yZS50ZXh0Q29udGVudCA9IGAke01hdGgucm91bmQocGFyYW1zLnNjb3JlKX1gO1xuICAgIHRoaXMucmVzQ29uZC50ZXh0Q29udGVudCA9IGAke01hdGgucm91bmQocGFyYW1zLmF2Z0NvbmRpdGlvbil9JWA7XG4gICAgdGhpcy5yZXNBY2MudGV4dENvbnRlbnQgPSBgKyR7TWF0aC5yb3VuZChwYXJhbXMudG90YWxCb251cyl9YDtcblxuICAgIGlmIChwYXJhbXMudW5sb2NrQmFubmVyVGV4dCkge1xuICAgICAgdGhpcy5yZXNVbmxvY2suaW5uZXJIVE1MID0gYCR7VUlfU1ZHLnNwYXJrbGV9PHNwYW4+JHtwYXJhbXMudW5sb2NrQmFubmVyVGV4dH08L3NwYW4+YDtcbiAgICAgIHRoaXMucmVzVW5sb2NrLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnJlc1VubG9jay5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG4gICAgdGhpcy5yZXNCZXN0LmlubmVySFRNTCA9IGAke1VJX1NWRy50cm9waHl9PHNwYW4+JHtzLnJlc0Jlc3RGbXQocGFyYW1zLnNhdmUuYmVzdFNjb3JlKX08L3NwYW4+PHNwYW4gY2xhc3M9XCJyZWMtc2VwXCI+XHVGRjVDPC9zcGFuPiR7VUlfU1ZHLnN0YXJ9PHNwYW4+JHtwYXJhbXMuc2F2ZS5iZXN0U3RhcnN9PC9zcGFuPmA7XG4gIH1cbn1cbiIsICJpbXBvcnQgKiBhcyBUSFJFRSBmcm9tICd0aHJlZSc7XG5pbXBvcnQgeyBHTFRGTG9hZGVyIH0gZnJvbSAndGhyZWUvYWRkb25zL2xvYWRlcnMvR0xURkxvYWRlci5qcyc7XG5pbXBvcnQgeyBJU0xBTkRTIH0gZnJvbSAnLi4vY29udHJhY3RzJztcbmltcG9ydCB0eXBlIHtcbiAgQ2xvdWRHdWxsLFxuICBDb2xsaWRlclNwaGVyZSxcbiAgQ3Jvc3N3aW5kWm9uZSxcbiAgRnJvc3RHdXN0Wm9uZSxcbiAgSXNsYW5kRmxvb3JDb2xsaWRlcixcbiAgSXNsYW5kSWQsXG4gIE5pZ2h0QmVhY29uLFxuICBQaWNrdXBLaW5kLFxuICBSYWluQ2xvdWQsXG4gIFNreUhhemFyZCxcbiAgU3Rvcm1DbG91ZCxcbiAgVGhlcm1hbFpvbmUsXG4gIFVwZHJhZnRSaW5nLFxuICBXaW5kWm9uZSxcbiAgV29ybGRQaWNrdXAsXG59IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBMb2FkZWRNb2RlbHMge1xuICBhaXJzaGlwOiBUSFJFRS5Hcm91cDtcbiAgd2luZG1pbGw6IFRIUkVFLkdyb3VwO1xuICBncmVlbmhvdXNlOiBUSFJFRS5Hcm91cDtcbiAgaGFyYm9yQm9hdDogVEhSRUUuR3JvdXA7XG4gIGNvdHRhZ2U6IFRIUkVFLkdyb3VwO1xuICBwYXJjZWxDcmF0ZTogVEhSRUUuR3JvdXA7XG4gIC8vIFYyIG1vZGVsc1xuICBpY2VBcmNoOiBUSFJFRS5Hcm91cDtcbiAgaWNlU3BpcmU6IFRIUkVFLkdyb3VwO1xuICB0aHVuZGVyQnVveTogVEhSRUUuR3JvdXA7XG4gIGhhcmJvckxpZ2h0aG91c2U6IFRIUkVFLkdyb3VwO1xuICBiZWxsVG93ZXI6IFRIUkVFLkdyb3VwO1xuICBnYXJkZW5MYW50ZXJuOiBUSFJFRS5Hcm91cDtcbiAgY2xvdWRHdWxsOiBUSFJFRS5Hcm91cDtcbiAgZ3VzdEtpdGU6IFRIUkVFLkdyb3VwO1xuICBwb3N0YWxEcm9uZTogVEhSRUUuR3JvdXA7XG4gIC8vIFYzIG1vZGVsc1xuICBicmVha3dhdGVyQmVhY29uOiBUSFJFRS5Hcm91cDtcbiAgbGFudGVybkFyY2h3YXk6IFRIUkVFLkdyb3VwO1xuICB0aGVybWFsQnJhemllcjogVEhSRUUuR3JvdXA7XG4gIGNsaWZmQ3JhbmU6IFRIUkVFLkdyb3VwO1xuICBzbGluZ0NyYXRlOiBUSFJFRS5Hcm91cDtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBXb3JsZFJlZnMge1xuICBncm91cDogVEhSRUUuR3JvdXA7XG4gIHNreU1hdDogVEhSRUUuU2hhZGVyTWF0ZXJpYWw7XG4gIGNvbGxpZGVyczogQ29sbGlkZXJTcGhlcmVbXTtcbiAgaXNsYW5kRmxvb3JzOiBJc2xhbmRGbG9vckNvbGxpZGVyW107XG4gIHdpbmRab25lczogV2luZFpvbmVbXTtcbiAgY3Jvc3N3aW5kWm9uZXM6IENyb3Nzd2luZFpvbmVbXTtcbiAgbmlnaHRCZWFjb25zOiBOaWdodEJlYWNvbltdO1xuICB0aGVybWFsWm9uZXM6IFRoZXJtYWxab25lW107XG4gIHJhaW5DbG91ZHM6IFJhaW5DbG91ZFtdO1xuICBmcm9zdEd1c3RzOiBGcm9zdEd1c3Rab25lW107XG4gIHN0b3JtQ2xvdWRzOiBTdG9ybUNsb3VkW107XG4gIHVwZHJhZnRSaW5nczogVXBkcmFmdFJpbmdbXTtcbiAgcGlja3VwczogV29ybGRQaWNrdXBbXTtcbiAgaGF6YXJkczogU2t5SGF6YXJkW107XG4gIGd1bGxzOiBDbG91ZEd1bGxbXTtcbiAgd2luZG1pbGxTYWlsczogVEhSRUUuT2JqZWN0M0RbXTtcbiAgYm9hdHM6IHsgb2JqOiBUSFJFRS5PYmplY3QzRDsgYmFzZVk6IG51bWJlcjsgcGhhc2U6IG51bWJlciB9W107XG4gIHN0cmVhbWxpbmVzOiB7IG1lc2g6IFRIUkVFLk1lc2g7IG1hdDogVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWw7IHBoYXNlOiBudW1iZXIgfVtdO1xuICBjbG91ZHM6IHsgb2JqOiBUSFJFRS5Hcm91cDsgYmFzZVBvczogVEhSRUUuVmVjdG9yMzsgc3BlZWQ6IG51bWJlcjsgcGhhc2U6IG51bWJlciB9W107XG4gIHBpY2t1cE1hcmtlcjogVEhSRUUuR3JvdXA7XG4gIGRlbGl2ZXJ5TWFya2VyOiBUSFJFRS5Hcm91cDtcbiAgZG9ja1JpbmdzOiBNYXA8c3RyaW5nLCBUSFJFRS5NZXNoPjtcbn1cblxuZnVuY3Rpb24gbm9ybWFsaXplTW9kZWwoc2NlbmU6IFRIUkVFLkdyb3VwLCB0YXJnZXRIZWlnaHQ6IG51bWJlcik6IFRIUkVFLkdyb3VwIHtcbiAgY29uc3Qgd3JhcCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICB3cmFwLmFkZChzY2VuZSk7XG4gIHNjZW5lLnRyYXZlcnNlKChjaGlsZCkgPT4ge1xuICAgIGlmICgoY2hpbGQgYXMgVEhSRUUuTWVzaCkuaXNNZXNoKSB7XG4gICAgICBjb25zdCBtID0gY2hpbGQgYXMgVEhSRUUuTWVzaDtcbiAgICAgIG0uY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgICBtLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgIH1cbiAgfSk7XG4gIGNvbnN0IGJveCA9IG5ldyBUSFJFRS5Cb3gzKCkuc2V0RnJvbU9iamVjdChzY2VuZSk7XG4gIGNvbnN0IHNpemUgPSBuZXcgVEhSRUUuVmVjdG9yMygpO1xuICBjb25zdCBjZW50ZXIgPSBuZXcgVEhSRUUuVmVjdG9yMygpO1xuICBib3guZ2V0U2l6ZShzaXplKTtcbiAgYm94LmdldENlbnRlcihjZW50ZXIpO1xuICBjb25zdCBzY2FsZSA9IHNpemUueSA+IDAuMDAxID8gdGFyZ2V0SGVpZ2h0IC8gc2l6ZS55IDogMTtcbiAgc2NlbmUuc2NhbGUuc2V0U2NhbGFyKHNjYWxlKTtcbiAgc2NlbmUucG9zaXRpb24uc2V0KC1jZW50ZXIueCAqIHNjYWxlLCAtYm94Lm1pbi55ICogc2NhbGUsIC1jZW50ZXIueiAqIHNjYWxlKTtcbiAgcmV0dXJuIHdyYXA7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkQWxsTW9kZWxzKCk6IFByb21pc2U8TG9hZGVkTW9kZWxzPiB7XG4gIGNvbnN0IGxvYWRlciA9IG5ldyBHTFRGTG9hZGVyKCk7XG4gIGNvbnN0IFtcbiAgICBhaXJzaGlwLFxuICAgIHdpbmRtaWxsLFxuICAgIGdyZWVuaG91c2UsXG4gICAgaGFyYm9yQm9hdCxcbiAgICBjb3R0YWdlLFxuICAgIHBhcmNlbENyYXRlLFxuICAgIGljZUFyY2gsXG4gICAgaWNlU3BpcmUsXG4gICAgdGh1bmRlckJ1b3ksXG4gICAgaGFyYm9yTGlnaHRob3VzZSxcbiAgICBiZWxsVG93ZXIsXG4gICAgZ2FyZGVuTGFudGVybixcbiAgICBjbG91ZEd1bGwsXG4gICAgZ3VzdEtpdGUsXG4gICAgcG9zdGFsRHJvbmUsXG4gICAgYnJlYWt3YXRlckJlYWNvbixcbiAgICBsYW50ZXJuQXJjaHdheSxcbiAgICB0aGVybWFsQnJhemllcixcbiAgICBjbGlmZkNyYW5lLFxuICAgIHNsaW5nQ3JhdGUsXG4gIF0gPSBhd2FpdCBQcm9taXNlLmFsbChbXG4gICAgbG9hZGVyLmxvYWRBc3luYygnYXNzZXRzL21vZGVscy9haXJzaGlwX3BhbmRhLmdsYicpLFxuICAgIGxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy9tb2RlbHMvd2luZG1pbGwuZ2xiJyksXG4gICAgbG9hZGVyLmxvYWRBc3luYygnYXNzZXRzL21vZGVscy9ncmVlbmhvdXNlLmdsYicpLFxuICAgIGxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy9tb2RlbHMvaGFyYm9yX2JvYXQuZ2xiJyksXG4gICAgbG9hZGVyLmxvYWRBc3luYygnYXNzZXRzL21vZGVscy9jb3R0YWdlLmdsYicpLFxuICAgIGxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy9tb2RlbHMvcGFyY2VsX2NyYXRlLmdsYicpLFxuICAgIGxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy9tb2RlbHMvaWNlX2FyY2guZ2xiJyksXG4gICAgbG9hZGVyLmxvYWRBc3luYygnYXNzZXRzL21vZGVscy9pY2Vfc3BpcmUuZ2xiJyksXG4gICAgbG9hZGVyLmxvYWRBc3luYygnYXNzZXRzL21vZGVscy90aHVuZGVyX2J1b3kuZ2xiJyksXG4gICAgbG9hZGVyLmxvYWRBc3luYygnYXNzZXRzL21vZGVscy9oYXJib3JfbGlnaHRob3VzZS5nbGInKSxcbiAgICBsb2FkZXIubG9hZEFzeW5jKCdhc3NldHMvbW9kZWxzL2JlbGxfdG93ZXIuZ2xiJyksXG4gICAgbG9hZGVyLmxvYWRBc3luYygnYXNzZXRzL21vZGVscy9nYXJkZW5fbGFudGVybi5nbGInKSxcbiAgICBsb2FkZXIubG9hZEFzeW5jKCdhc3NldHMvbW9kZWxzL2Nsb3VkX2d1bGwuZ2xiJyksXG4gICAgbG9hZGVyLmxvYWRBc3luYygnYXNzZXRzL21vZGVscy9ndXN0X2tpdGUuZ2xiJyksXG4gICAgbG9hZGVyLmxvYWRBc3luYygnYXNzZXRzL21vZGVscy9wb3N0YWxfZHJvbmUuZ2xiJyksXG4gICAgbG9hZGVyLmxvYWRBc3luYygnYXNzZXRzL21vZGVscy9icmVha3dhdGVyX2JlYWNvbi5nbGInKSxcbiAgICBsb2FkZXIubG9hZEFzeW5jKCdhc3NldHMvbW9kZWxzL2xhbnRlcm5fYXJjaHdheS5nbGInKSxcbiAgICBsb2FkZXIubG9hZEFzeW5jKCdhc3NldHMvbW9kZWxzL3RoZXJtYWxfYnJhemllci5nbGInKSxcbiAgICBsb2FkZXIubG9hZEFzeW5jKCdhc3NldHMvbW9kZWxzL2NsaWZmX2NyYW5lLmdsYicpLFxuICAgIGxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy9tb2RlbHMvc2xpbmdfY3JhdGUuZ2xiJyksXG4gIF0pO1xuXG4gIHJldHVybiB7XG4gICAgYWlyc2hpcDogbm9ybWFsaXplTW9kZWwoYWlyc2hpcC5zY2VuZSwgMy42KSxcbiAgICB3aW5kbWlsbDogbm9ybWFsaXplTW9kZWwod2luZG1pbGwuc2NlbmUsIDE0LjUpLFxuICAgIGdyZWVuaG91c2U6IG5vcm1hbGl6ZU1vZGVsKGdyZWVuaG91c2Uuc2NlbmUsIDExLjIpLFxuICAgIGhhcmJvckJvYXQ6IG5vcm1hbGl6ZU1vZGVsKGhhcmJvckJvYXQuc2NlbmUsIDYuMiksXG4gICAgY290dGFnZTogbm9ybWFsaXplTW9kZWwoY290dGFnZS5zY2VuZSwgNi40KSxcbiAgICBwYXJjZWxDcmF0ZTogbm9ybWFsaXplTW9kZWwocGFyY2VsQ3JhdGUuc2NlbmUsIDIuMiksXG4gICAgaWNlQXJjaDogbm9ybWFsaXplTW9kZWwoaWNlQXJjaC5zY2VuZSwgMTQuMCksXG4gICAgaWNlU3BpcmU6IG5vcm1hbGl6ZU1vZGVsKGljZVNwaXJlLnNjZW5lLCAxMS41KSxcbiAgICB0aHVuZGVyQnVveTogbm9ybWFsaXplTW9kZWwodGh1bmRlckJ1b3kuc2NlbmUsIDYuOCksXG4gICAgaGFyYm9yTGlnaHRob3VzZTogbm9ybWFsaXplTW9kZWwoaGFyYm9yTGlnaHRob3VzZS5zY2VuZSwgMTguNSksXG4gICAgYmVsbFRvd2VyOiBub3JtYWxpemVNb2RlbChiZWxsVG93ZXIuc2NlbmUsIDE2LjUpLFxuICAgIGdhcmRlbkxhbnRlcm46IG5vcm1hbGl6ZU1vZGVsKGdhcmRlbkxhbnRlcm4uc2NlbmUsIDQuNCksXG4gICAgY2xvdWRHdWxsOiBub3JtYWxpemVNb2RlbChjbG91ZEd1bGwuc2NlbmUsIDEuNCksXG4gICAgZ3VzdEtpdGU6IG5vcm1hbGl6ZU1vZGVsKGd1c3RLaXRlLnNjZW5lLCA0LjYpLFxuICAgIHBvc3RhbERyb25lOiBub3JtYWxpemVNb2RlbChwb3N0YWxEcm9uZS5zY2VuZSwgMy40KSxcbiAgICBicmVha3dhdGVyQmVhY29uOiBub3JtYWxpemVNb2RlbChicmVha3dhdGVyQmVhY29uLnNjZW5lLCAxOS4wKSxcbiAgICBsYW50ZXJuQXJjaHdheTogbm9ybWFsaXplTW9kZWwobGFudGVybkFyY2h3YXkuc2NlbmUsIDEyLjApLFxuICAgIHRoZXJtYWxCcmF6aWVyOiBub3JtYWxpemVNb2RlbCh0aGVybWFsQnJhemllci5zY2VuZSwgNS42KSxcbiAgICBjbGlmZkNyYW5lOiBub3JtYWxpemVNb2RlbChjbGlmZkNyYW5lLnNjZW5lLCAxMi41KSxcbiAgICBzbGluZ0NyYXRlOiBub3JtYWxpemVNb2RlbChzbGluZ0NyYXRlLnNjZW5lLCAyLjApLFxuICB9O1xufVxuXG5mdW5jdGlvbiBjcmVhdGVTdW5zZXRTa3lEb21lKCk6IHsgbWVzaDogVEhSRUUuTWVzaDsgbWF0OiBUSFJFRS5TaGFkZXJNYXRlcmlhbCB9IHtcbiAgY29uc3QgZ2VvID0gbmV3IFRIUkVFLlNwaGVyZUdlb21ldHJ5KDcyMCwgMzYsIDI0KTtcbiAgY29uc3QgbWF0ID0gbmV3IFRIUkVFLlNoYWRlck1hdGVyaWFsKHtcbiAgICBzaWRlOiBUSFJFRS5CYWNrU2lkZSxcbiAgICBkZXB0aFdyaXRlOiBmYWxzZSxcbiAgICB1bmlmb3Jtczoge1xuICAgICAgdG9wQ29sb3I6IHsgdmFsdWU6IG5ldyBUSFJFRS5Db2xvcignIzFhNmY4NicpIH0sXG4gICAgICBtaWRDb2xvcjogeyB2YWx1ZTogbmV3IFRIUkVFLkNvbG9yKCcjNGRiNmI4JykgfSxcbiAgICAgIGhvcml6b25Db2xvcjogeyB2YWx1ZTogbmV3IFRIUkVFLkNvbG9yKCcjZjliYjZjJykgfSxcbiAgICAgIGJvdHRvbUNvbG9yOiB7IHZhbHVlOiBuZXcgVEhSRUUuQ29sb3IoJyNkZjhiNWMnKSB9LFxuICAgICAgbmlnaHRUb3A6IHsgdmFsdWU6IG5ldyBUSFJFRS5Db2xvcignIzExMWQ0MicpIH0sXG4gICAgICBuaWdodE1pZDogeyB2YWx1ZTogbmV3IFRIUkVFLkNvbG9yKCcjMjQzODZlJykgfSxcbiAgICAgIG5pZ2h0SG9yaXpvbjogeyB2YWx1ZTogbmV3IFRIUkVFLkNvbG9yKCcjNjk0ZjgyJykgfSxcbiAgICAgIG5pZ2h0Qm90dG9tOiB7IHZhbHVlOiBuZXcgVEhSRUUuQ29sb3IoJyMyZDI5NGQnKSB9LFxuICAgICAgbmlnaHRNaXg6IHsgdmFsdWU6IDAuMCB9LFxuICAgICAgc3VuRGlyOiB7IHZhbHVlOiBuZXcgVEhSRUUuVmVjdG9yMygwLjUyLCAwLjI0LCAtMC44Mikubm9ybWFsaXplKCkgfSxcbiAgICB9LFxuICAgIHZlcnRleFNoYWRlcjogYFxuICAgICAgdmFyeWluZyB2ZWMzIHZXb3JsZERpcjtcbiAgICAgIHZvaWQgbWFpbigpIHtcbiAgICAgICAgdmVjNCB3cCA9IG1vZGVsTWF0cml4ICogdmVjNChwb3NpdGlvbiwgMS4wKTtcbiAgICAgICAgdldvcmxkRGlyID0gbm9ybWFsaXplKHBvc2l0aW9uKTtcbiAgICAgICAgZ2xfUG9zaXRpb24gPSBwcm9qZWN0aW9uTWF0cml4ICogdmlld01hdHJpeCAqIHdwO1xuICAgICAgfVxuICAgIGAsXG4gICAgZnJhZ21lbnRTaGFkZXI6IGBcbiAgICAgIHVuaWZvcm0gdmVjMyB0b3BDb2xvcjtcbiAgICAgIHVuaWZvcm0gdmVjMyBtaWRDb2xvcjtcbiAgICAgIHVuaWZvcm0gdmVjMyBob3Jpem9uQ29sb3I7XG4gICAgICB1bmlmb3JtIHZlYzMgYm90dG9tQ29sb3I7XG4gICAgICB1bmlmb3JtIHZlYzMgbmlnaHRUb3A7XG4gICAgICB1bmlmb3JtIHZlYzMgbmlnaHRNaWQ7XG4gICAgICB1bmlmb3JtIHZlYzMgbmlnaHRIb3Jpem9uO1xuICAgICAgdW5pZm9ybSB2ZWMzIG5pZ2h0Qm90dG9tO1xuICAgICAgdW5pZm9ybSBmbG9hdCBuaWdodE1peDtcbiAgICAgIHVuaWZvcm0gdmVjMyBzdW5EaXI7XG4gICAgICB2YXJ5aW5nIHZlYzMgdldvcmxkRGlyO1xuICAgICAgdm9pZCBtYWluKCkge1xuICAgICAgICB2ZWMzIGQgPSBub3JtYWxpemUodldvcmxkRGlyKTtcbiAgICAgICAgZmxvYXQgaCA9IGQueTtcbiAgICAgICAgdmVjMyB0Q29sID0gbWl4KHRvcENvbG9yLCBuaWdodFRvcCwgbmlnaHRNaXgpO1xuICAgICAgICB2ZWMzIG1Db2wgPSBtaXgobWlkQ29sb3IsIG5pZ2h0TWlkLCBuaWdodE1peCk7XG4gICAgICAgIHZlYzMgaENvbCA9IG1peChob3Jpem9uQ29sb3IsIG5pZ2h0SG9yaXpvbiwgbmlnaHRNaXgpO1xuICAgICAgICB2ZWMzIGJDb2wgPSBtaXgoYm90dG9tQ29sb3IsIG5pZ2h0Qm90dG9tLCBuaWdodE1peCk7XG5cbiAgICAgICAgdmVjMyBjb2wgPSBtaXgoaENvbCwgbUNvbCwgc21vb3Roc3RlcCgtMC4wMiwgMC4yNywgaCkpO1xuICAgICAgICBjb2wgPSBtaXgoY29sLCB0Q29sLCBzbW9vdGhzdGVwKDAuMjQsIDAuNzIsIGgpKTtcbiAgICAgICAgY29sID0gbWl4KGJDb2wsIGNvbCwgc21vb3Roc3RlcCgtMC4zNSwgLTAuMDIsIGgpKTtcblxuICAgICAgICAvLyBTb2Z0IHBhaW50ZXJseSBjaXJydXMgY2xvdWQgd2lzcHMgaW4gdXBwZXIgc2t5XG4gICAgICAgIGZsb2F0IGF6ID0gYXRhbihkLnosIGQueCk7XG4gICAgICAgIGZsb2F0IGJhbmQgPSBzbW9vdGhzdGVwKDAuMDYsIDAuMzQsIGgpICogKDEuMCAtIHNtb290aHN0ZXAoMC4zNiwgMC42OCwgaCkpO1xuICAgICAgICBmbG9hdCB3aXNwID0gc2luKGF6ICogNy4wICsgaCAqIDE4LjApICogMC41ICsgMC41O1xuICAgICAgICB3aXNwICo9IHNpbihheiAqIDEzLjAgLSBoICogMTEuMCkgKiAwLjUgKyAwLjU7XG4gICAgICAgIHZlYzMgd2lzcFRpbnQgPSBtaXgodmVjMygxLjAsIDAuOTQsIDAuODQpLCB2ZWMzKDAuNjUsIDAuNzQsIDAuOTgpLCBuaWdodE1peCk7XG4gICAgICAgIGNvbCA9IG1peChjb2wsIHdpc3BUaW50LCBiYW5kICogc21vb3Roc3RlcCgwLjUyLCAwLjg4LCB3aXNwKSAqIDAuMjIpO1xuXG4gICAgICAgIC8vIFR3aW5rbGluZyBzdGFycyBpbiB0d2lsaWdodC9uaWdodCBtb2RlXG4gICAgICAgIGlmIChuaWdodE1peCA+IDAuMDIgJiYgaCA+IDAuMDgpIHtcbiAgICAgICAgICBmbG9hdCBzdGFyR3JpZCA9IHNpbihkLnggKiA5NS4wKSAqIHNpbihkLnkgKiA5NS4wKSAqIHNpbihkLnogKiA5NS4wKTtcbiAgICAgICAgICBmbG9hdCBzdGFycyA9IHNtb290aHN0ZXAoMC45MiwgMC45OSwgc3RhckdyaWQpICogc21vb3Roc3RlcCgwLjA4LCAwLjM1LCBoKTtcbiAgICAgICAgICBjb2wgKz0gdmVjMygxLjAsIDAuOTUsIDAuODIpICogc3RhcnMgKiBuaWdodE1peCAqIDAuOTU7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBXYXJtIGF0bW9zcGhlcmljIGhvcml6b24gcmltICYgZ29sZGVuIHN1bi9tb29uIGRpc2tcbiAgICAgICAgZmxvYXQgc3VuQW10ID0gbWF4KGRvdChkLCBzdW5EaXIpLCAwLjApO1xuICAgICAgICB2ZWMzIHN1bkdsb3cgPSBtaXgodmVjMygxLjAsIDAuODQsIDAuNDgpLCB2ZWMzKDAuNzUsIDAuODIsIDEuMCksIG5pZ2h0TWl4KTtcbiAgICAgICAgY29sICs9IHN1bkdsb3cgKiBwb3coc3VuQW10LCAxNi4wKSAqIG1peCgwLjU1LCAwLjMyLCBuaWdodE1peCk7XG4gICAgICAgIGNvbCArPSB2ZWMzKDEuMCwgMC45NiwgMC44NikgKiBzbW9vdGhzdGVwKDAuOTk2LCAwLjk5OSwgc3VuQW10KSAqIG1peCgwLjk1LCAwLjY1LCBuaWdodE1peCk7XG4gICAgICAgIGdsX0ZyYWdDb2xvciA9IHZlYzQoY29sLCAxLjApO1xuICAgICAgfVxuICAgIGAsXG4gIH0pO1xuICByZXR1cm4geyBtZXNoOiBuZXcgVEhSRUUuTWVzaChnZW8sIG1hdCksIG1hdCB9O1xufVxuXG5mdW5jdGlvbiBjcmVhdGVTY3VscHRlZElzbGFuZE1lc2goXG4gIHJhZGl1czogbnVtYmVyLFxuICBoZWlnaHQ6IG51bWJlcixcbiAgZ3Jhc3NNYXQ6IFRIUkVFLk1hdGVyaWFsLFxuICBjbGlmZk1hdDogVEhSRUUuTWF0ZXJpYWwsXG4gIHRlcnJhY2VTdGVwczogbnVtYmVyXG4pOiBUSFJFRS5Hcm91cCB7XG4gIGNvbnN0IGlzbGFuZCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuXG4gIGNvbnN0IGNsaWZmUHRzOiBUSFJFRS5WZWN0b3IyW10gPSBbXG4gICAgbmV3IFRIUkVFLlZlY3RvcjIoMC4wMSwgLWhlaWdodCksXG4gICAgbmV3IFRIUkVFLlZlY3RvcjIocmFkaXVzICogMC4yOCwgLWhlaWdodCAqIDAuNzIpLFxuICAgIG5ldyBUSFJFRS5WZWN0b3IyKHJhZGl1cyAqIDAuNTYsIC1oZWlnaHQgKiAwLjQ0KSxcbiAgICBuZXcgVEhSRUUuVmVjdG9yMihyYWRpdXMgKiAwLjg0LCAtaGVpZ2h0ICogMC4xOCksXG4gICAgbmV3IFRIUkVFLlZlY3RvcjIocmFkaXVzICogMS4wMiwgMC4wKSxcbiAgICBuZXcgVEhSRUUuVmVjdG9yMihyYWRpdXMgKiAwLjk1LCAxLjYpLFxuICBdO1xuICBjb25zdCBjbGlmZkdlbyA9IG5ldyBUSFJFRS5MYXRoZUdlb21ldHJ5KGNsaWZmUHRzLCAyNCk7XG4gIGNvbnN0IHBvcyA9IGNsaWZmR2VvLmF0dHJpYnV0ZXMucG9zaXRpb247XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgcG9zLmNvdW50OyBpKyspIHtcbiAgICBjb25zdCB4ID0gcG9zLmdldFgoaSk7XG4gICAgY29uc3QgeSA9IHBvcy5nZXRZKGkpO1xuICAgIGNvbnN0IHogPSBwb3MuZ2V0WihpKTtcbiAgICBjb25zdCBhbmcgPSBNYXRoLmF0YW4yKHosIHgpO1xuICAgIGNvbnN0IHIgPSBNYXRoLmh5cG90KHgsIHopO1xuICAgIGlmIChyID4gMC41KSB7XG4gICAgICBjb25zdCB3b2JibGUgPSAxICsgMC4wNiAqIE1hdGguc2luKGFuZyAqIDUgKyB5ICogMC4yNSkgKyAwLjA0ICogTWF0aC5jb3MoYW5nICogMyAtIHkgKiAwLjE4KTtcbiAgICAgIHBvcy5zZXRYKGksIHggKiB3b2JibGUpO1xuICAgICAgcG9zLnNldFooaSwgeiAqIHdvYmJsZSk7XG4gICAgfVxuICB9XG4gIGNsaWZmR2VvLmNvbXB1dGVWZXJ0ZXhOb3JtYWxzKCk7XG4gIGNvbnN0IGNsaWZmTWVzaCA9IG5ldyBUSFJFRS5NZXNoKGNsaWZmR2VvLCBjbGlmZk1hdCk7XG4gIGNsaWZmTWVzaC5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgY2xpZmZNZXNoLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICBpc2xhbmQuYWRkKGNsaWZmTWVzaCk7XG5cbiAgZm9yIChsZXQgc3RlcCA9IDA7IHN0ZXAgPCB0ZXJyYWNlU3RlcHM7IHN0ZXArKykge1xuICAgIGNvbnN0IHRSYWQgPSByYWRpdXMgKiAoMC45OCAtIHN0ZXAgKiAwLjIyKTtcbiAgICBjb25zdCB0WSA9IDEuNCArIHN0ZXAgKiAyLjI7XG4gICAgY29uc3QgY2FwR2VvID0gbmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkodFJhZCAqIDAuOTQsIHRSYWQsIDIuMywgMjQsIDEpO1xuICAgIGNvbnN0IGNhcCA9IG5ldyBUSFJFRS5NZXNoKGNhcEdlbywgZ3Jhc3NNYXQpO1xuICAgIGNhcC5wb3NpdGlvbi5zZXQoc3RlcCAqIC0yLjIsIHRZLCBzdGVwICogLTEuOCk7XG4gICAgY2FwLmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgIGNhcC5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgICBpc2xhbmQuYWRkKGNhcCk7XG4gIH1cblxuICByZXR1cm4gaXNsYW5kO1xufVxuXG5mdW5jdGlvbiBjcmVhdGVEb2NrUGFkKGNvbG9ySGV4OiBudW1iZXIpOiBUSFJFRS5Hcm91cCB7XG4gIGNvbnN0IGcgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgY29uc3Qgd29vZE1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweDhiNWEzNCwgcm91Z2huZXNzOiAwLjcyIH0pO1xuICBjb25zdCB0cmltTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4ZjdlY2Q0LCByb3VnaG5lc3M6IDAuNDUgfSk7XG4gIGNvbnN0IHJpbmdNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiBjb2xvckhleCxcbiAgICBlbWlzc2l2ZTogY29sb3JIZXgsXG4gICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNjUsXG4gICAgcm91Z2huZXNzOiAwLjI1LFxuICB9KTtcblxuICBjb25zdCBkZWNrID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoNi40LCA2LjksIDAuNzUsIDIyKSwgd29vZE1hdCk7XG4gIGRlY2sucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gIGRlY2suY2FzdFNoYWRvdyA9IHRydWU7XG4gIGcuYWRkKGRlY2spO1xuXG4gIGNvbnN0IGlubmVyUGFpbnQgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuUmluZ0dlb21ldHJ5KDIuNiwgMy4zNSwgMjQpLCB0cmltTWF0KTtcbiAgaW5uZXJQYWludC5yb3RhdGlvbi54ID0gLU1hdGguUEkgLyAyO1xuICBpbm5lclBhaW50LnBvc2l0aW9uLnkgPSAwLjQxO1xuICBnLmFkZChpbm5lclBhaW50KTtcblxuICBjb25zdCBvdXRlclJpbSA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Ub3J1c0dlb21ldHJ5KDYuMywgMC4yOCwgMTAsIDI4KSwgdHJpbU1hdCk7XG4gIG91dGVyUmltLnJvdGF0aW9uLnggPSBNYXRoLlBJIC8gMjtcbiAgb3V0ZXJSaW0ucG9zaXRpb24ueSA9IDAuMzY7XG4gIGcuYWRkKG91dGVyUmltKTtcblxuICBmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykge1xuICAgIGNvbnN0IGFuZyA9IChpICogTWF0aC5QSSkgLyAyICsgTWF0aC5QSSAvIDQ7XG4gICAgY29uc3QgYnggPSBNYXRoLmNvcyhhbmcpICogNS45O1xuICAgIGNvbnN0IGJ6ID0gTWF0aC5zaW4oYW5nKSAqIDUuOTtcbiAgICBjb25zdCBwb3N0ID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoMC4xOCwgMC4yMiwgMS4xNSwgOCksIHdvb2RNYXQpO1xuICAgIHBvc3QucG9zaXRpb24uc2V0KGJ4LCAwLjg1LCBieik7XG4gICAgZy5hZGQocG9zdCk7XG4gICAgY29uc3QgYnVsYiA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5TcGhlcmVHZW9tZXRyeSgwLjMyLCAxMCwgOCksIHJpbmdNYXQpO1xuICAgIGJ1bGIucG9zaXRpb24uc2V0KGJ4LCAxLjUsIGJ6KTtcbiAgICBnLmFkZChidWxiKTtcbiAgfVxuXG4gIGNvbnN0IHJpbmcgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuVG9ydXNHZW9tZXRyeSg1LjIsIDAuMzIsIDEyLCAzMiksIHJpbmdNYXQpO1xuICByaW5nLnJvdGF0aW9uLnggPSBNYXRoLlBJIC8gMjtcbiAgcmluZy5wb3NpdGlvbi55ID0gMS44O1xuICByaW5nLm5hbWUgPSAnTGFuZGluZ1JpbmcnO1xuICBnLmFkZChyaW5nKTtcblxuICBjb25zdCBidWxsID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoMS41LCAxLjUsIDAuMTQsIDE4KSwgcmluZ01hdCk7XG4gIGJ1bGwucG9zaXRpb24ueSA9IDAuNDI7XG4gIGcuYWRkKGJ1bGwpO1xuXG4gIHJldHVybiBnO1xufVxuXG5mdW5jdGlvbiBjcmVhdGVCZWFjb25NYXJrZXIoY29sb3JIZXg6IG51bWJlciwgY3JhdGVNb2RlbD86IFRIUkVFLkdyb3VwKTogVEhSRUUuR3JvdXAge1xuICBjb25zdCBnID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIGNvbnN0IGJlYW1NYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiBjb2xvckhleCxcbiAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICBvcGFjaXR5OiAwLjI2LFxuICAgIHNpZGU6IFRIUkVFLkRvdWJsZVNpZGUsXG4gICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gIH0pO1xuICBjb25zdCBiZWFtID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoMi4yLCA1LjAsIDQ0LCAxOCwgMSwgdHJ1ZSksIGJlYW1NYXQpO1xuICBiZWFtLnBvc2l0aW9uLnkgPSAyMjtcbiAgZy5hZGQoYmVhbSk7XG5cbiAgY29uc3QgaGFsb01hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgY29sb3I6IGNvbG9ySGV4LFxuICAgIGVtaXNzaXZlOiBjb2xvckhleCxcbiAgICBlbWlzc2l2ZUludGVuc2l0eTogMC45LFxuICAgIHJvdWdobmVzczogMC4yLFxuICB9KTtcbiAgY29uc3QgaGFsbyA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Ub3J1c0dlb21ldHJ5KDUuNiwgMC4zOCwgMTIsIDMyKSwgaGFsb01hdCk7XG4gIGhhbG8ucm90YXRpb24ueCA9IE1hdGguUEkgLyAyO1xuICBoYWxvLnBvc2l0aW9uLnkgPSA0LjI7XG4gIGhhbG8ubmFtZSA9ICdCZWFjb25IYWxvJztcbiAgZy5hZGQoaGFsbyk7XG5cbiAgaWYgKGNyYXRlTW9kZWwpIHtcbiAgICBjb25zdCBjcmF0ZSA9IGNyYXRlTW9kZWwuY2xvbmUodHJ1ZSk7XG4gICAgY3JhdGUucG9zaXRpb24ueSA9IDEuNjtcbiAgICBjcmF0ZS5uYW1lID0gJ0Zsb2F0aW5nQ3JhdGUnO1xuICAgIGcuYWRkKGNyYXRlKTtcbiAgfVxuICByZXR1cm4gZztcbn1cblxuY29uc3Qgc2hhcmVkQ2xvdWRTcGhlcmUgPSBuZXcgVEhSRUUuU3BoZXJlR2VvbWV0cnkoMSwgMTgsIDEyKTtcblxuZnVuY3Rpb24gY3JlYXRlQ2xvdWRDbHVzdGVyKHNjYWxlOiBudW1iZXIsIHRpbnQgPSAweGZmZjNkZSk6IFRIUkVFLkdyb3VwIHtcbiAgY29uc3QgZyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBjb25zdCBtYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiB0aW50LFxuICAgIHJvdWdobmVzczogMC45NCxcbiAgICBtZXRhbG5lc3M6IDAuMCxcbiAgfSk7XG4gIGNvbnN0IHB1ZmZzOiBbbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyLCBudW1iZXIsIG51bWJlcl1bXSA9IFtcbiAgICBbMCwgMCwgMCwgNS40LCAzLjIsIDQuNV0sXG4gICAgWy0zLjcsIC0wLjM1LCAwLjcsIDQuMSwgMi40NSwgMy41XSxcbiAgICBbMy45LCAtMC4yNSwgLTAuNSwgNC4zLCAyLjU1LCAzLjZdLFxuICAgIFsxLjMsIDEuMzUsIDAuNDUsIDMuNywgMi4zNSwgMy4xXSxcbiAgICBbLTEuOSwgMC45NSwgLTAuNiwgMy40LCAyLjE1LCAyLjldLFxuICAgIFstNS42LCAtMC43LCAwLjEsIDIuNiwgMS42NSwgMi4zXSxcbiAgICBbNS44LCAtMC42NSwgMC4yLCAyLjcsIDEuNywgMi4zXSxcbiAgXTtcbiAgZm9yIChjb25zdCBbeCwgeSwgeiwgc3gsIHN5LCBzel0gb2YgcHVmZnMpIHtcbiAgICBjb25zdCBtID0gbmV3IFRIUkVFLk1lc2goc2hhcmVkQ2xvdWRTcGhlcmUsIG1hdCk7XG4gICAgbS5wb3NpdGlvbi5zZXQoeCwgeSwgeik7XG4gICAgbS5zY2FsZS5zZXQoc3gsIHN5LCBzeik7XG4gICAgZy5hZGQobSk7XG4gIH1cbiAgZy5zY2FsZS5zZXRTY2FsYXIoc2NhbGUpO1xuICByZXR1cm4gZztcbn1cblxuZnVuY3Rpb24gY3JlYXRlUmFpbkNsb3VkR3JvdXAoKTogVEhSRUUuR3JvdXAge1xuICBjb25zdCBnID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIGNvbnN0IGRhcmtNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiAweDRmNjQ3OCxcbiAgICByb3VnaG5lc3M6IDAuOTIsXG4gICAgbWV0YWxuZXNzOiAwLjAsXG4gIH0pO1xuICBjb25zdCBwdWZmczogW251bWJlciwgbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyLCBudW1iZXJdW10gPSBbXG4gICAgWzAsIDQsIDAsIDYuMiwgMy45LCA1LjRdLFxuICAgIFstNC4zLCAzLjIsIDEuMSwgNC43LCAzLjAsIDQuMV0sXG4gICAgWzQuNSwgMy41LCAtMC45LCA0LjksIDMuMSwgNC4zXSxcbiAgICBbMC41LCA1LjcsIC0wLjUsIDQuMywgMi44LCAzLjhdLFxuICAgIFstNi4yLCAyLjgsIDAuMiwgMy4xLCAyLjAsIDIuOF0sXG4gICAgWzYuNCwgMi45LCAtMC4xLCAzLjIsIDIuMDUsIDIuOV0sXG4gIF07XG4gIGZvciAoY29uc3QgW3gsIHksIHosIHN4LCBzeSwgc3pdIG9mIHB1ZmZzKSB7XG4gICAgY29uc3QgbSA9IG5ldyBUSFJFRS5NZXNoKHNoYXJlZENsb3VkU3BoZXJlLCBkYXJrTWF0KTtcbiAgICBtLnBvc2l0aW9uLnNldCh4LCB5LCB6KTtcbiAgICBtLnNjYWxlLnNldChzeCwgc3ksIHN6KTtcbiAgICBnLmFkZChtKTtcbiAgfVxuICBjb25zdCBkcm9wTWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICBjb2xvcjogMHg3ZGQ0ZjAsXG4gICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgb3BhY2l0eTogMC41NSxcbiAgfSk7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgMTY7IGkrKykge1xuICAgIGNvbnN0IGFuZyA9IChpIC8gMTYpICogTWF0aC5QSSAqIDI7XG4gICAgY29uc3QgcmFkID0gMS44ICsgKGkgJSA0KSAqIDEuNDU7XG4gICAgY29uc3QgZHJvcCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5DeWxpbmRlckdlb21ldHJ5KDAuMDgsIDAuMDgsIDMuNiwgNSksIGRyb3BNYXQpO1xuICAgIGRyb3AucG9zaXRpb24uc2V0KE1hdGguY29zKGFuZykgKiByYWQsIC0yLjUgLSAoaSAlIDMpICogMi41LCBNYXRoLnNpbihhbmcpICogcmFkKTtcbiAgICBnLmFkZChkcm9wKTtcbiAgfVxuICByZXR1cm4gZztcbn1cblxuZnVuY3Rpb24gY3JlYXRlU3Rvcm1DbG91ZEdyb3VwKCk6IHsgZ3JvdXA6IFRIUkVFLkdyb3VwOyBmbGFzaE1lc2g6IFRIUkVFLk1lc2ggfSB7XG4gIGNvbnN0IGcgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgY29uc3Qgc3Rvcm1NYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiAweDNiNDg2MSxcbiAgICByb3VnaG5lc3M6IDAuOSxcbiAgICBtZXRhbG5lc3M6IDAuMDUsXG4gIH0pO1xuICBjb25zdCBwdWZmczogW251bWJlciwgbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyLCBudW1iZXJdW10gPSBbXG4gICAgWzAsIDMuNiwgMCwgNy4yLCA0LjEsIDYuMl0sXG4gICAgWy01LjEsIDIuOCwgMS4xLCA1LjIsIDMuMSwgNC40XSxcbiAgICBbNS4zLCAzLjAsIC0xLjAsIDUuNCwgMy4yLCA0LjZdLFxuICAgIFswLjgsIDUuOCwgLTAuNCwgNC44LCAzLjAsIDQuMV0sXG4gIF07XG4gIGZvciAoY29uc3QgW3gsIHksIHosIHN4LCBzeSwgc3pdIG9mIHB1ZmZzKSB7XG4gICAgY29uc3QgbSA9IG5ldyBUSFJFRS5NZXNoKHNoYXJlZENsb3VkU3BoZXJlLCBzdG9ybU1hdCk7XG4gICAgbS5wb3NpdGlvbi5zZXQoeCwgeSwgeik7XG4gICAgbS5zY2FsZS5zZXQoc3gsIHN5LCBzeik7XG4gICAgZy5hZGQobSk7XG4gIH1cbiAgY29uc3QgZmxhc2hNYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiAweDhlZjNmZixcbiAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICBvcGFjaXR5OiAwLjAsXG4gIH0pO1xuICBjb25zdCBmbGFzaEdlbyA9IG5ldyBUSFJFRS5Db25lR2VvbWV0cnkoMS4xLCA2LjgsIDUpO1xuICBjb25zdCBmbGFzaE1lc2ggPSBuZXcgVEhSRUUuTWVzaChmbGFzaEdlbywgZmxhc2hNYXQpO1xuICBmbGFzaE1lc2gucm90YXRpb24ueCA9IE1hdGguUEk7XG4gIGZsYXNoTWVzaC5wb3NpdGlvbi5zZXQoMCwgLTIuMiwgMCk7XG4gIGcuYWRkKGZsYXNoTWVzaCk7XG4gIHJldHVybiB7IGdyb3VwOiBnLCBmbGFzaE1lc2ggfTtcbn1cblxuZnVuY3Rpb24gY3JlYXRlRnJvc3RHdXN0R3JvdXAoKTogVEhSRUUuR3JvdXAge1xuICBjb25zdCBnID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIGNvbnN0IHJpYmJvbk1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7XG4gICAgY29sb3I6IDB4YjdmM2ZmLFxuICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgIG9wYWNpdHk6IDAuNTUsXG4gIH0pO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IDM7IGkrKykge1xuICAgIGNvbnN0IHRvcnVzID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLlRvcnVzR2VvbWV0cnkoNC4yICsgaSAqIDEuMSwgMC4xOCwgOCwgMjIsIE1hdGguUEkgKiAxLjM1KSwgcmliYm9uTWF0KTtcbiAgICB0b3J1cy5wb3NpdGlvbi55ID0gKGkgLSAxKSAqIDEuOTtcbiAgICB0b3J1cy5yb3RhdGlvbi54ID0gTWF0aC5QSSAvIDI7XG4gICAgdG9ydXMucm90YXRpb24ueiA9IGkgKiAxLjI7XG4gICAgZy5hZGQodG9ydXMpO1xuICB9XG4gIGNvbnN0IGNyeXN0YWxNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiAweDdjZTRmZixcbiAgICBlbWlzc2l2ZTogMHgzZWM1ZjAsXG4gICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNzUsXG4gICAgcm91Z2huZXNzOiAwLjIsXG4gIH0pO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IDU7IGkrKykge1xuICAgIGNvbnN0IGFuZyA9IChpIC8gNSkgKiBNYXRoLlBJICogMjtcbiAgICBjb25zdCBzaGFyZCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5PY3RhaGVkcm9uR2VvbWV0cnkoMC40MiwgMCksIGNyeXN0YWxNYXQpO1xuICAgIHNoYXJkLnBvc2l0aW9uLnNldChNYXRoLmNvcyhhbmcpICogNC41LCAoaSAlIDMgLSAxKSAqIDEuNiwgTWF0aC5zaW4oYW5nKSAqIDQuNSk7XG4gICAgZy5hZGQoc2hhcmQpO1xuICB9XG4gIHJldHVybiBnO1xufVxuXG5mdW5jdGlvbiBjcmVhdGVVcGRyYWZ0UmluZ0dyb3VwKCk6IHsgZ3JvdXA6IFRIUkVFLkdyb3VwOyByaW5nTWF0OiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCB9IHtcbiAgY29uc3QgZyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBjb25zdCByaW5nTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICBjb2xvcjogMHhmZmQ3NmEsXG4gICAgZW1pc3NpdmU6IDB4MzVlMGQ0LFxuICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAwLjksXG4gICAgcm91Z2huZXNzOiAwLjI1LFxuICB9KTtcbiAgY29uc3Qgb3V0ZXIgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuVG9ydXNHZW9tZXRyeSg2LjQsIDAuNDIsIDEyLCAzMiksIHJpbmdNYXQpO1xuICBvdXRlci5yb3RhdGlvbi54ID0gTWF0aC5QSSAvIDI7XG4gIGcuYWRkKG91dGVyKTtcblxuICBjb25zdCBmaW5NYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiAweGZmZjNjOCxcbiAgICBlbWlzc2l2ZTogMHhmNGI3NDAsXG4gICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNCxcbiAgICByb3VnaG5lc3M6IDAuMzUsXG4gIH0pO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykge1xuICAgIGNvbnN0IGFuZyA9IChpICogTWF0aC5QSSkgLyAyO1xuICAgIGNvbnN0IGZpbiA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Db25lR2VvbWV0cnkoMC41NSwgMS42LCA0KSwgZmluTWF0KTtcbiAgICBmaW4ucG9zaXRpb24uc2V0KE1hdGguY29zKGFuZykgKiA2LjQsIDAuOCwgTWF0aC5zaW4oYW5nKSAqIDYuNCk7XG4gICAgZy5hZGQoZmluKTtcbiAgfVxuICByZXR1cm4geyBncm91cDogZywgcmluZ01hdCB9O1xufVxuXG5mdW5jdGlvbiBjcmVhdGVQaWNrdXBNZXNoKGtpbmQ6IFBpY2t1cEtpbmQpOiBUSFJFRS5Hcm91cCB7XG4gIGNvbnN0IGcgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgY29uc3QgaGFsb0NvbG9yID1cbiAgICBraW5kID09PSAnd2luZF90b2tlbidcbiAgICAgID8gMHgzYmU2ZDhcbiAgICAgIDoga2luZCA9PT0gJ3JlcGFpcl9wYXRjaCdcbiAgICAgICAgPyAweGZmNzA1MlxuICAgICAgICA6IGtpbmQgPT09ICdjb29saW5nX3BhY2snXG4gICAgICAgICAgPyAweDQ1ZDNmZlxuICAgICAgICAgIDogMHg3YWU4ZmY7XG4gIGNvbnN0IGhhbG9NYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiBoYWxvQ29sb3IsXG4gICAgZW1pc3NpdmU6IGhhbG9Db2xvcixcbiAgICBlbWlzc2l2ZUludGVuc2l0eTogMC44NSxcbiAgICByb3VnaG5lc3M6IDAuMjIsXG4gIH0pO1xuICBjb25zdCByaW5nID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLlRvcnVzR2VvbWV0cnkoMS43NSwgMC4xOCwgMTAsIDI0KSwgaGFsb01hdCk7XG4gIGcuYWRkKHJpbmcpO1xuXG4gIGlmIChraW5kID09PSAnd2luZF90b2tlbicpIHtcbiAgICBjb25zdCBjb3JlID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICBuZXcgVEhSRUUuT2N0YWhlZHJvbkdlb21ldHJ5KDAuOTUsIDApLFxuICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4ZmZkZjZiLCBlbWlzc2l2ZTogMHhmNGI3NDAsIGVtaXNzaXZlSW50ZW5zaXR5OiAwLjUsIHJvdWdobmVzczogMC4yNSB9KVxuICAgICk7XG4gICAgZy5hZGQoY29yZSk7XG4gIH0gZWxzZSBpZiAoa2luZCA9PT0gJ3JlcGFpcl9wYXRjaCcpIHtcbiAgICBjb25zdCBiYXJNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHhmZmY2ZTQsIGVtaXNzaXZlOiAweGZmNjI0NywgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNDUsIHJvdWdobmVzczogMC4zNSB9KTtcbiAgICBjb25zdCBoID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDEuNSwgMC40NSwgMC40NSksIGJhck1hdCk7XG4gICAgY29uc3QgdiA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSgwLjQ1LCAxLjUsIDAuNDUpLCBiYXJNYXQpO1xuICAgIGcuYWRkKGgsIHYpO1xuICB9IGVsc2UgaWYgKGtpbmQgPT09ICdjb29saW5nX3BhY2snKSB7XG4gICAgY29uc3QgY3J5b01hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweDlkZjBmZiwgZW1pc3NpdmU6IDB4MjJiOGY1LCBlbWlzc2l2ZUludGVuc2l0eTogMC43NSwgcm91Z2huZXNzOiAwLjIgfSk7XG4gICAgY29uc3QgY2FuaXN0ZXIgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQ3lsaW5kZXJHZW9tZXRyeSgwLjY1LCAwLjY1LCAxLjU1LCAxMCksIGNyeW9NYXQpO1xuICAgIGNvbnN0IGNhcCA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgbmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoMC43NSwgMC43NSwgMC4yOCwgMTApLFxuICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4ZmZmNmU0LCByb3VnaG5lc3M6IDAuMzUgfSlcbiAgICApO1xuICAgIGNhcC5wb3NpdGlvbi55ID0gMC44MjtcbiAgICBnLmFkZChjYW5pc3RlciwgY2FwKTtcbiAgfSBlbHNlIHtcbiAgICBjb25zdCBpY2VNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHhkZmY5ZmYsIGVtaXNzaXZlOiAweDUyZDZmZiwgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNywgcm91Z2huZXNzOiAwLjE4IH0pO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICBjb25zdCBiYXIgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkoMS43LCAwLjI2LCAwLjI2KSwgaWNlTWF0KTtcbiAgICAgIGJhci5yb3RhdGlvbi56ID0gKGkgKiBNYXRoLlBJKSAvIDM7XG4gICAgICBnLmFkZChiYXIpO1xuICAgIH1cbiAgfVxuICByZXR1cm4gZztcbn1cblxuZnVuY3Rpb24gY3JlYXRlUm9vZlNob3J0Y3V0QXJjaChwb3M6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyXSwgcm90WTogbnVtYmVyKTogVEhSRUUuR3JvdXAge1xuICBjb25zdCBnID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIGNvbnN0IGFyY2hNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiAweGY2YzI0YSxcbiAgICBlbWlzc2l2ZTogMHhkOThhMWEsXG4gICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuMzUsXG4gICAgcm91Z2huZXNzOiAwLjM1LFxuICB9KTtcbiAgY29uc3QgYXJjaCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Ub3J1c0dlb21ldHJ5KDQuNCwgMC4yNiwgMTAsIDI0LCBNYXRoLlBJKSwgYXJjaE1hdCk7XG4gIGcuYWRkKGFyY2gpO1xuICBnLnBvc2l0aW9uLnNldChwb3NbMF0sIHBvc1sxXSwgcG9zWzJdKTtcbiAgZy5yb3RhdGlvbi55ID0gcm90WTtcbiAgcmV0dXJuIGc7XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZUJsb3Nzb21UcmVlKCk6IFRIUkVFLkdyb3VwIHtcbiAgY29uc3QgZyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBjb25zdCB0cnVuayA9IG5ldyBUSFJFRS5NZXNoKFxuICAgIG5ldyBUSFJFRS5DeWxpbmRlckdlb21ldHJ5KDAuMjgsIDAuNDIsIDMuMiwgOCksXG4gICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4NmY0MzI4LCByb3VnaG5lc3M6IDAuOCB9KVxuICApO1xuICB0cnVuay5wb3NpdGlvbi55ID0gMS42O1xuICB0cnVuay5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgZy5hZGQodHJ1bmspO1xuICBjb25zdCBmb2xpYWdlTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4ZjdhODljLCByb3VnaG5lc3M6IDAuNzggfSk7XG4gIGZvciAoY29uc3QgW3gsIHksIHosIHJdIG9mIFtcbiAgICBbMCwgMy42LCAwLCAxLjg1XSxcbiAgICBbMS4xLCAzLjEsIDAuNSwgMS4zNV0sXG4gICAgWy0xLjAsIDMuMiwgLTAuNSwgMS40XSxcbiAgXSkge1xuICAgIGNvbnN0IHB1ZmYgPSBuZXcgVEhSRUUuTWVzaChzaGFyZWRDbG91ZFNwaGVyZSwgZm9saWFnZU1hdCk7XG4gICAgcHVmZi5wb3NpdGlvbi5zZXQoeCwgeSwgeik7XG4gICAgcHVmZi5zY2FsZS5zZXRTY2FsYXIocik7XG4gICAgcHVmZi5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICBnLmFkZChwdWZmKTtcbiAgfVxuICByZXR1cm4gZztcbn1cblxuZnVuY3Rpb24gY3JlYXRlV2luZFZhbmVQb3N0KHdpbmREaXI6IFRIUkVFLlZlY3RvcjMpOiB7IGdyb3VwOiBUSFJFRS5Hcm91cDsgdmFuZTogVEhSRUUuT2JqZWN0M0QgfSB7XG4gIGNvbnN0IGcgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgY29uc3QgcG9sZSA9IG5ldyBUSFJFRS5NZXNoKFxuICAgIG5ldyBUSFJFRS5DeWxpbmRlckdlb21ldHJ5KDAuMTIsIDAuMTYsIDQuNCwgOCksXG4gICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4NGUzNzI5LCByb3VnaG5lc3M6IDAuNyB9KVxuICApO1xuICBwb2xlLnBvc2l0aW9uLnkgPSAyLjI7XG4gIGcuYWRkKHBvbGUpO1xuXG4gIGNvbnN0IHZhbmUgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgdmFuZS5wb3NpdGlvbi55ID0gNC4zO1xuICBjb25zdCBzb2NrTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICBjb2xvcjogMHhmZjVhM2QsXG4gICAgZW1pc3NpdmU6IDB4ZDk0NjMyLFxuICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAwLjM1LFxuICAgIHJvdWdobmVzczogMC41LFxuICB9KTtcbiAgY29uc3Qgc3RyaXBlTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4ZmZmNmU0LCByb3VnaG5lc3M6IDAuNDUgfSk7XG4gIGNvbnN0IGNvbmUxID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkNvbmVHZW9tZXRyeSgwLjQyLCAxLjQsIDgpLCBzb2NrTWF0KTtcbiAgY29uZTEucm90YXRpb24ueCA9IE1hdGguUEkgLyAyO1xuICBjb25lMS5wb3NpdGlvbi56ID0gMC43O1xuICBjb25zdCBjb25lMiA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5DeWxpbmRlckdlb21ldHJ5KDAuMjQsIDAuMzQsIDEuMSwgOCksIHN0cmlwZU1hdCk7XG4gIGNvbmUyLnJvdGF0aW9uLnggPSBNYXRoLlBJIC8gMjtcbiAgY29uZTIucG9zaXRpb24ueiA9IDEuNjtcbiAgdmFuZS5hZGQoY29uZTEsIGNvbmUyKTtcbiAgdmFuZS5yb3RhdGlvbi55ID0gTWF0aC5hdGFuMih3aW5kRGlyLngsIHdpbmREaXIueik7XG4gIGcuYWRkKHZhbmUpO1xuICByZXR1cm4geyBncm91cDogZywgdmFuZSB9O1xufVxuXG5mdW5jdGlvbiBjcmVhdGVUaGVybWFsQXVyYU1lc2goa2luZDogJ3dhcm0nIHwgJ2NvbGQnKTogVEhSRUUuR3JvdXAge1xuICBjb25zdCBnID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIGNvbnN0IGNvbG9yID0ga2luZCA9PT0gJ3dhcm0nID8gMHhmZjlkNDIgOiAweDc2ZTBmZjtcbiAgY29uc3QgbWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICBjb2xvcixcbiAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICBvcGFjaXR5OiBraW5kID09PSAnd2FybScgPyAwLjM2IDogMC4yOCxcbiAgICBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlLFxuICAgIGRlcHRoV3JpdGU6IGZhbHNlLFxuICB9KTtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHtcbiAgICBjb25zdCByaW5nID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLlRvcnVzR2VvbWV0cnkoNi44IC0gaSAqIDEuMywgMC4xNiwgOCwgMjgpLCBtYXQpO1xuICAgIHJpbmcucm90YXRpb24ueCA9IE1hdGguUEkgLyAyO1xuICAgIHJpbmcucG9zaXRpb24ueSA9IGkgKiAzLjA7XG4gICAgZy5hZGQocmluZyk7XG4gIH1cbiAgcmV0dXJuIGc7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBidWlsZFdvcmxkKHNjZW5lOiBUSFJFRS5TY2VuZSwgbW9kZWxzOiBMb2FkZWRNb2RlbHMpOiBXb3JsZFJlZnMge1xuICBjb25zdCBncm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBzY2VuZS5hZGQoZ3JvdXApO1xuXG4gIGNvbnN0IHsgbWVzaDogc2t5TWVzaCwgbWF0OiBza3lNYXQgfSA9IGNyZWF0ZVN1bnNldFNreURvbWUoKTtcbiAgZ3JvdXAuYWRkKHNreU1lc2gpO1xuXG4gIGNvbnN0IHRleExvYWRlciA9IG5ldyBUSFJFRS5UZXh0dXJlTG9hZGVyKCk7XG4gIGNvbnN0IGdyYXNzVGV4ID0gdGV4TG9hZGVyLmxvYWQoJ2Fzc2V0cy90ZXh0dXJlcy9mZWx0X2dyYXNzLnBuZycpO1xuICBncmFzc1RleC5jb2xvclNwYWNlID0gVEhSRUUuU1JHQkNvbG9yU3BhY2U7XG4gIGdyYXNzVGV4LndyYXBTID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gIGdyYXNzVGV4LndyYXBUID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gIGdyYXNzVGV4LnJlcGVhdC5zZXQoNCwgNCk7XG5cbiAgY29uc3QgY2xpZmZUZXggPSB0ZXhMb2FkZXIubG9hZCgnYXNzZXRzL3RleHR1cmVzL2NsYXlfY2xpZmYucG5nJyk7XG4gIGNsaWZmVGV4LmNvbG9yU3BhY2UgPSBUSFJFRS5TUkdCQ29sb3JTcGFjZTtcbiAgY2xpZmZUZXgud3JhcFMgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgY2xpZmZUZXgud3JhcFQgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgY2xpZmZUZXgucmVwZWF0LnNldCg1LCAzKTtcblxuICBjb25zdCBncmFzc01hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IG1hcDogZ3Jhc3NUZXgsIHJvdWdobmVzczogMC44OCwgbWV0YWxuZXNzOiAwLjAgfSk7XG4gIGNvbnN0IG9yY2hhcmRHcmFzc01hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IG1hcDogZ3Jhc3NUZXgsIGNvbG9yOiAweGNmZjVjNCwgcm91Z2huZXNzOiAwLjg2IH0pO1xuICBjb25zdCBoYXJib3JTdG9uZU1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IG1hcDogY2xpZmZUZXgsIGNvbG9yOiAweDlhYjViZCwgcm91Z2huZXNzOiAwLjc4IH0pO1xuICBjb25zdCBjbGlmZk1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IG1hcDogY2xpZmZUZXgsIHJvdWdobmVzczogMC44NCwgbWV0YWxuZXNzOiAwLjAgfSk7XG4gIC8vIFYyIHRoZW1lZCBjb2hlc2l2ZSBpc2xhbmQgbWF0ZXJpYWxzXG4gIGNvbnN0IHNub3dDYXBNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHhlNmY0ZmMsIHJvdWdobmVzczogMC43OCwgbWV0YWxuZXNzOiAwLjA0IH0pO1xuICBjb25zdCBmcm9zdENsaWZmTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgbWFwOiBjbGlmZlRleCwgY29sb3I6IDB4NmY5NGI4LCByb3VnaG5lc3M6IDAuOCB9KTtcbiAgY29uc3QgdGh1bmRlclN0b25lTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgbWFwOiBjbGlmZlRleCwgY29sb3I6IDB4NzY4ZmE2LCByb3VnaG5lc3M6IDAuNzQgfSk7XG4gIGNvbnN0IGdhcmRlbkdvbGRNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBtYXA6IGdyYXNzVGV4LCBjb2xvcjogMHhmZmQ5OTYsIHJvdWdobmVzczogMC44NCB9KTtcbiAgLy8gVjMgdGhlbWVkIGNvaGVzaXZlIGlzbGFuZCBtYXRlcmlhbHNcbiAgY29uc3Qgc3F1YWxsU3RvbmVNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBtYXA6IGNsaWZmVGV4LCBjb2xvcjogMHg3YTk2YTMsIHJvdWdobmVzczogMC43NiB9KTtcbiAgY29uc3QgbmlnaHRQbHVtTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgbWFwOiBncmFzc1RleCwgY29sb3I6IDB4NWM3ZjdjLCByb3VnaG5lc3M6IDAuODQgfSk7XG4gIGNvbnN0IHJpZGdlSWNlTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4ZGZmMmZmLCByb3VnaG5lc3M6IDAuNzIsIG1ldGFsbmVzczogMC4wNiB9KTtcbiAgY29uc3QgY2xpZmZDaXR5TWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgbWFwOiBjbGlmZlRleCwgY29sb3I6IDB4ZDE5Zjc0LCByb3VnaG5lc3M6IDAuODIgfSk7XG5cbiAgY29uc3QgY29sbGlkZXJzOiBDb2xsaWRlclNwaGVyZVtdID0gW107XG4gIGNvbnN0IGlzbGFuZEZsb29yczogSXNsYW5kRmxvb3JDb2xsaWRlcltdID0gW107XG4gIGNvbnN0IHdpbmRtaWxsU2FpbHM6IFRIUkVFLk9iamVjdDNEW10gPSBbXTtcbiAgY29uc3QgYm9hdHM6IHsgb2JqOiBUSFJFRS5PYmplY3QzRDsgYmFzZVk6IG51bWJlcjsgcGhhc2U6IG51bWJlciB9W10gPSBbXTtcbiAgY29uc3QgZG9ja1JpbmdzID0gbmV3IE1hcDxzdHJpbmcsIFRIUkVFLk1lc2g+KCk7XG4gIGNvbnN0IHN0cmVhbWxpbmVzOiB7IG1lc2g6IFRIUkVFLk1lc2g7IG1hdDogVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWw7IHBoYXNlOiBudW1iZXIgfVtdID0gW107XG5cbiAgLy8gPT09IDEuIFdJTkRNSUxMIFRFUlJBQ0VTIChWMSkgPT09XG4gIGNvbnN0IHdtTWV0YSA9IElTTEFORFMud2luZG1pbGw7XG4gIGNvbnN0IHdtSXNsYW5kID0gY3JlYXRlU2N1bHB0ZWRJc2xhbmRNZXNoKHdtTWV0YS5yYWRpdXMsIDIyLCBncmFzc01hdCwgY2xpZmZNYXQsIDMpO1xuICB3bUlzbGFuZC5wb3NpdGlvbi5zZXQoLi4ud21NZXRhLmNlbnRlcik7XG4gIGdyb3VwLmFkZCh3bUlzbGFuZCk7XG4gIGlzbGFuZEZsb29ycy5wdXNoKHsgY2VudGVyWDogMCwgY2VudGVyWjogMCwgcmFkaXVzOiAzMSwgdG9wWTogNC40LCBib3R0b21ZOiAtMjIgfSk7XG5cbiAgZm9yIChjb25zdCBbeCwgeSwgeiwgcnldIG9mIFtcbiAgICBbLTEwLCA2LjIsIC0yLCAwLjM1XSxcbiAgICBbMTMsIDQuMCwgLTEwLCAtMC41XSxcbiAgXSBhcyBbbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyXVtdKSB7XG4gICAgY29uc3QgbWlsbCA9IG1vZGVscy53aW5kbWlsbC5jbG9uZSh0cnVlKTtcbiAgICBtaWxsLnBvc2l0aW9uLnNldCh4LCB5LCB6KTtcbiAgICBtaWxsLnJvdGF0aW9uLnkgPSByeTtcbiAgICBncm91cC5hZGQobWlsbCk7XG4gICAgY29uc3Qgc2FpbHMgPSBtaWxsLmdldE9iamVjdEJ5TmFtZSgnU2FpbHMnKTtcbiAgICBpZiAoc2FpbHMpIHdpbmRtaWxsU2FpbHMucHVzaChzYWlscyk7XG4gICAgY29sbGlkZXJzLnB1c2goeyBjZW50ZXI6IG5ldyBUSFJFRS5WZWN0b3IzKHgsIHkgKyA2LCB6KSwgcmFkaXVzOiAzLjYgfSk7XG4gIH1cbiAgZm9yIChjb25zdCBbeCwgeSwgeiwgcnldIG9mIFtcbiAgICBbMTIsIDIuNSwgOCwgLTAuN10sXG4gICAgWy0xNiwgNC42LCA3LCAwLjZdLFxuICAgIFszLCA0LjYsIC0xOCwgMC4xXSxcbiAgXSBhcyBbbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyXVtdKSB7XG4gICAgY29uc3QgY290ID0gbW9kZWxzLmNvdHRhZ2UuY2xvbmUodHJ1ZSk7XG4gICAgY290LnBvc2l0aW9uLnNldCh4LCB5LCB6KTtcbiAgICBjb3Qucm90YXRpb24ueSA9IHJ5O1xuICAgIGdyb3VwLmFkZChjb3QpO1xuICB9XG4gIGdyb3VwLmFkZChjcmVhdGVSb29mU2hvcnRjdXRBcmNoKFsxMiwgOC44LCA4XSwgLTAuNykpO1xuXG4gIC8vID09PSAyLiBHUkVFTkhPVVNFIE9SQ0hBUkRTIChWMSkgPT09XG4gIGNvbnN0IGdoTWV0YSA9IElTTEFORFMuZ3JlZW5ob3VzZTtcbiAgY29uc3QgZ2hJc2xhbmQgPSBjcmVhdGVTY3VscHRlZElzbGFuZE1lc2goZ2hNZXRhLnJhZGl1cywgMjAsIG9yY2hhcmRHcmFzc01hdCwgY2xpZmZNYXQsIDIpO1xuICBnaElzbGFuZC5wb3NpdGlvbi5zZXQoLi4uZ2hNZXRhLmNlbnRlcik7XG4gIGdyb3VwLmFkZChnaElzbGFuZCk7XG4gIGlzbGFuZEZsb29ycy5wdXNoKHtcbiAgICBjZW50ZXJYOiBnaE1ldGEuY2VudGVyWzBdLFxuICAgIGNlbnRlclo6IGdoTWV0YS5jZW50ZXJbMl0sXG4gICAgcmFkaXVzOiAyOSxcbiAgICB0b3BZOiBnaE1ldGEuY2VudGVyWzFdICsgNC4yLFxuICAgIGJvdHRvbVk6IGdoTWV0YS5jZW50ZXJbMV0gLSAyMCxcbiAgfSk7XG5cbiAgZm9yIChjb25zdCBbZHgsIGR5LCBkeiwgc10gb2YgW1xuICAgIFstNCwgNC42LCAtMywgMS4wNV0sXG4gICAgWzEyLCAyLjYsIDYsIDAuODJdLFxuICBdKSB7XG4gICAgY29uc3QgZ2ggPSBtb2RlbHMuZ3JlZW5ob3VzZS5jbG9uZSh0cnVlKTtcbiAgICBnaC5wb3NpdGlvbi5zZXQoZ2hNZXRhLmNlbnRlclswXSArIGR4LCBnaE1ldGEuY2VudGVyWzFdICsgZHksIGdoTWV0YS5jZW50ZXJbMl0gKyBkeik7XG4gICAgZ2guc2NhbGUuc2V0U2NhbGFyKHMpO1xuICAgIGdyb3VwLmFkZChnaCk7XG4gICAgY29sbGlkZXJzLnB1c2goeyBjZW50ZXI6IG5ldyBUSFJFRS5WZWN0b3IzKGdoLnBvc2l0aW9uLngsIGdoLnBvc2l0aW9uLnkgKyA0LjUsIGdoLnBvc2l0aW9uLnopLCByYWRpdXM6IDQuOCAqIHMgfSk7XG4gIH1cbiAgY29uc3QgZ2hDb3QgPSBtb2RlbHMuY290dGFnZS5jbG9uZSh0cnVlKTtcbiAgZ2hDb3QucG9zaXRpb24uc2V0KGdoTWV0YS5jZW50ZXJbMF0gLSAxNCwgZ2hNZXRhLmNlbnRlclsxXSArIDIuNiwgZ2hNZXRhLmNlbnRlclsyXSArIDkpO1xuICBnaENvdC5yb3RhdGlvbi55ID0gMC45O1xuICBncm91cC5hZGQoZ2hDb3QpO1xuICBncm91cC5hZGQoY3JlYXRlUm9vZlNob3J0Y3V0QXJjaChbZ2hNZXRhLmNlbnRlclswXSAtIDE0LCBnaE1ldGEuY2VudGVyWzFdICsgOC44LCBnaE1ldGEuY2VudGVyWzJdICsgOV0sIDAuOSkpO1xuXG4gIC8vID09PSAzLiBCTFVFIExBTlRFUk4gSEFSQk9SIChWMSkgPT09XG4gIGNvbnN0IGhiTWV0YSA9IElTTEFORFMuaGFyYm9yO1xuICBjb25zdCBoYklzbGFuZCA9IGNyZWF0ZVNjdWxwdGVkSXNsYW5kTWVzaChoYk1ldGEucmFkaXVzLCAxOSwgaGFyYm9yU3RvbmVNYXQsIGNsaWZmTWF0LCAyKTtcbiAgaGJJc2xhbmQucG9zaXRpb24uc2V0KC4uLmhiTWV0YS5jZW50ZXIpO1xuICBncm91cC5hZGQoaGJJc2xhbmQpO1xuICBpc2xhbmRGbG9vcnMucHVzaCh7XG4gICAgY2VudGVyWDogaGJNZXRhLmNlbnRlclswXSxcbiAgICBjZW50ZXJaOiBoYk1ldGEuY2VudGVyWzJdLFxuICAgIHJhZGl1czogMzAsXG4gICAgdG9wWTogaGJNZXRhLmNlbnRlclsxXSArIDQuMCxcbiAgICBib3R0b21ZOiBoYk1ldGEuY2VudGVyWzFdIC0gMTksXG4gIH0pO1xuXG4gIGNvbnN0IHBpZXJNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHg2ZjQ3MmIsIHJvdWdobmVzczogMC43MiB9KTtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCAyOyBpKyspIHtcbiAgICBjb25zdCBwaWVyID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDQuNSwgMC44LCAxNiksIHBpZXJNYXQpO1xuICAgIHBpZXIucG9zaXRpb24uc2V0KGhiTWV0YS5jZW50ZXJbMF0gLSAxMiArIGkgKiAyNCwgaGJNZXRhLmNlbnRlclsxXSArIDIuNCwgaGJNZXRhLmNlbnRlclsyXSArIDE1KTtcbiAgICBwaWVyLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgIHBpZXIuY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgZ3JvdXAuYWRkKHBpZXIpO1xuICB9XG4gIGNvbnN0IGJvYXRPZmZzZXRzOiBbbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyXVtdID0gW1xuICAgIFstMjIsIDMuMiwgMjIsIDAuNF0sXG4gICAgWzI0LCAyLjgsIDIwLCAtMC41XSxcbiAgICBbNCwgNC41LCAtMjQsIDIuN10sXG4gIF07XG4gIGJvYXRPZmZzZXRzLmZvckVhY2goKFtkeCwgZHksIGR6LCByeV0sIGlkeCkgPT4ge1xuICAgIGNvbnN0IGIgPSBtb2RlbHMuaGFyYm9yQm9hdC5jbG9uZSh0cnVlKTtcbiAgICBiLnBvc2l0aW9uLnNldChoYk1ldGEuY2VudGVyWzBdICsgZHgsIGhiTWV0YS5jZW50ZXJbMV0gKyBkeSwgaGJNZXRhLmNlbnRlclsyXSArIGR6KTtcbiAgICBiLnJvdGF0aW9uLnkgPSByeTtcbiAgICBncm91cC5hZGQoYik7XG4gICAgYm9hdHMucHVzaCh7IG9iajogYiwgYmFzZVk6IGIucG9zaXRpb24ueSwgcGhhc2U6IGlkeCAqIDIuMSB9KTtcbiAgfSk7XG5cbiAgY29uc3QgbGFudGVybkdsb3dNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiAweDUyZTBmZixcbiAgICBlbWlzc2l2ZTogMHgyNmM2ZjUsXG4gICAgZW1pc3NpdmVJbnRlbnNpdHk6IDEuOCxcbiAgICByb3VnaG5lc3M6IDAuMixcbiAgfSk7XG4gIGZvciAoY29uc3QgW2R4LCBkeSwgZHosIHJ5XSBvZiBbXG4gICAgWy04LCA0LjYsIC02LCAwLjNdLFxuICAgIFsxMCwgNC42LCAtMiwgLTAuOF0sXG4gIF0gYXMgW251bWJlciwgbnVtYmVyLCBudW1iZXIsIG51bWJlcl1bXSkge1xuICAgIGNvbnN0IGNvdCA9IG1vZGVscy5jb3R0YWdlLmNsb25lKHRydWUpO1xuICAgIGNvdC5wb3NpdGlvbi5zZXQoaGJNZXRhLmNlbnRlclswXSArIGR4LCBoYk1ldGEuY2VudGVyWzFdICsgZHksIGhiTWV0YS5jZW50ZXJbMl0gKyBkeik7XG4gICAgY290LnJvdGF0aW9uLnkgPSByeTtcbiAgICBncm91cC5hZGQoY290KTtcbiAgfVxuICBmb3IgKGxldCBpID0gMDsgaSA8IDY7IGkrKykge1xuICAgIGNvbnN0IGFuZyA9IChpIC8gNikgKiBNYXRoLlBJICogMjtcbiAgICBjb25zdCBseCA9IGhiTWV0YS5jZW50ZXJbMF0gKyBNYXRoLmNvcyhhbmcpICogMjA7XG4gICAgY29uc3QgbHogPSBoYk1ldGEuY2VudGVyWzJdICsgTWF0aC5zaW4oYW5nKSAqIDIwO1xuICAgIGNvbnN0IHBvc3QgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQ3lsaW5kZXJHZW9tZXRyeSgwLjE2LCAwLjIyLCA1LjIsIDgpLCBwaWVyTWF0KTtcbiAgICBwb3N0LnBvc2l0aW9uLnNldChseCwgaGJNZXRhLmNlbnRlclsxXSArIDUuMCwgbHopO1xuICAgIGdyb3VwLmFkZChwb3N0KTtcbiAgICBjb25zdCBvcmIgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuU3BoZXJlR2VvbWV0cnkoMC42NSwgMTIsIDEwKSwgbGFudGVybkdsb3dNYXQpO1xuICAgIG9yYi5wb3NpdGlvbi5zZXQobHgsIGhiTWV0YS5jZW50ZXJbMV0gKyA3LjcsIGx6KTtcbiAgICBncm91cC5hZGQob3JiKTtcbiAgfVxuICBjb25zdCBoYXJib3JMaWdodCA9IG5ldyBUSFJFRS5Qb2ludExpZ2h0KDB4NDVkOGZmLCAzMCwgNjIsIDEuNSk7XG4gIGhhcmJvckxpZ2h0LnBvc2l0aW9uLnNldChoYk1ldGEuY2VudGVyWzBdLCBoYk1ldGEuY2VudGVyWzFdICsgMTAsIGhiTWV0YS5jZW50ZXJbMl0pO1xuICBncm91cC5hZGQoaGFyYm9yTGlnaHQpO1xuXG4gIC8vID09PSA0LiBJQ0UtTUlTVCBHT1JHRSAoVjIpID09PVxuICBjb25zdCBpbU1ldGEgPSBJU0xBTkRTLmljZW1pc3Q7XG4gIGNvbnN0IGltSXNsYW5kID0gY3JlYXRlU2N1bHB0ZWRJc2xhbmRNZXNoKGltTWV0YS5yYWRpdXMsIDIyLCBzbm93Q2FwTWF0LCBmcm9zdENsaWZmTWF0LCAzKTtcbiAgaW1Jc2xhbmQucG9zaXRpb24uc2V0KC4uLmltTWV0YS5jZW50ZXIpO1xuICBncm91cC5hZGQoaW1Jc2xhbmQpO1xuICBpc2xhbmRGbG9vcnMucHVzaCh7XG4gICAgY2VudGVyWDogaW1NZXRhLmNlbnRlclswXSxcbiAgICBjZW50ZXJaOiBpbU1ldGEuY2VudGVyWzJdLFxuICAgIHJhZGl1czogMzAsXG4gICAgdG9wWTogaW1NZXRhLmNlbnRlclsxXSArIDQuNCxcbiAgICBib3R0b21ZOiBpbU1ldGEuY2VudGVyWzFdIC0gMjIsXG4gIH0pO1xuXG4gIGNvbnN0IGFyY2ggPSBtb2RlbHMuaWNlQXJjaC5jbG9uZSh0cnVlKTtcbiAgYXJjaC5wb3NpdGlvbi5zZXQoaW1NZXRhLmNlbnRlclswXSAtIDIsIGltTWV0YS5jZW50ZXJbMV0gKyA0LjIsIGltTWV0YS5jZW50ZXJbMl0gLSAyKTtcbiAgYXJjaC5yb3RhdGlvbi55ID0gMC43O1xuICBncm91cC5hZGQoYXJjaCk7XG5cbiAgZm9yIChjb25zdCBbZHgsIGR5LCBkeiwgc2MsIHJ5XSBvZiBbXG4gICAgWy0xNiwgNS4wLCA4LCAxLjE1LCAwLjRdLFxuICAgIFsxNCwgMy42LCAtMTIsIDEuMCwgLTAuNl0sXG4gICAgWy02LCA0LjIsIC0xOCwgMC44OCwgMS4yXSxcbiAgXSBhcyBbbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyLCBudW1iZXJdW10pIHtcbiAgICBjb25zdCBzcGlyZSA9IG1vZGVscy5pY2VTcGlyZS5jbG9uZSh0cnVlKTtcbiAgICBzcGlyZS5wb3NpdGlvbi5zZXQoaW1NZXRhLmNlbnRlclswXSArIGR4LCBpbU1ldGEuY2VudGVyWzFdICsgZHksIGltTWV0YS5jZW50ZXJbMl0gKyBkeik7XG4gICAgc3BpcmUuc2NhbGUuc2V0U2NhbGFyKHNjKTtcbiAgICBzcGlyZS5yb3RhdGlvbi55ID0gcnk7XG4gICAgZ3JvdXAuYWRkKHNwaXJlKTtcbiAgICBjb2xsaWRlcnMucHVzaCh7IGNlbnRlcjogbmV3IFRIUkVFLlZlY3RvcjMoc3BpcmUucG9zaXRpb24ueCwgc3BpcmUucG9zaXRpb24ueSArIDQuNSwgc3BpcmUucG9zaXRpb24ueiksIHJhZGl1czogMy4wICogc2MgfSk7XG4gIH1cbiAgY29uc3QgaWNlTGlnaHQgPSBuZXcgVEhSRUUuUG9pbnRMaWdodCgweDdiZTZmZiwgMjYsIDYwLCAxLjUpO1xuICBpY2VMaWdodC5wb3NpdGlvbi5zZXQoaW1NZXRhLmNlbnRlclswXSwgaW1NZXRhLmNlbnRlclsxXSArIDEyLCBpbU1ldGEuY2VudGVyWzJdKTtcbiAgZ3JvdXAuYWRkKGljZUxpZ2h0KTtcblxuICAvLyA9PT0gNS4gVEhVTkRFUiBCVU9ZIEhBUkJPUiAoVjIpID09PVxuICBjb25zdCB0Yk1ldGEgPSBJU0xBTkRTLnRodW5kZXJidW95O1xuICBjb25zdCB0YklzbGFuZCA9IGNyZWF0ZVNjdWxwdGVkSXNsYW5kTWVzaCh0Yk1ldGEucmFkaXVzLCAyMCwgdGh1bmRlclN0b25lTWF0LCBjbGlmZk1hdCwgMik7XG4gIHRiSXNsYW5kLnBvc2l0aW9uLnNldCguLi50Yk1ldGEuY2VudGVyKTtcbiAgZ3JvdXAuYWRkKHRiSXNsYW5kKTtcbiAgaXNsYW5kRmxvb3JzLnB1c2goe1xuICAgIGNlbnRlclg6IHRiTWV0YS5jZW50ZXJbMF0sXG4gICAgY2VudGVyWjogdGJNZXRhLmNlbnRlclsyXSxcbiAgICByYWRpdXM6IDMxLFxuICAgIHRvcFk6IHRiTWV0YS5jZW50ZXJbMV0gKyA0LjIsXG4gICAgYm90dG9tWTogdGJNZXRhLmNlbnRlclsxXSAtIDIwLFxuICB9KTtcblxuICBjb25zdCBsaWdodGhvdXNlID0gbW9kZWxzLmhhcmJvckxpZ2h0aG91c2UuY2xvbmUodHJ1ZSk7XG4gIGxpZ2h0aG91c2UucG9zaXRpb24uc2V0KHRiTWV0YS5jZW50ZXJbMF0gLSA2LCB0Yk1ldGEuY2VudGVyWzFdICsgNC4yLCB0Yk1ldGEuY2VudGVyWzJdIC0gNCk7XG4gIGdyb3VwLmFkZChsaWdodGhvdXNlKTtcbiAgY29sbGlkZXJzLnB1c2goe1xuICAgIGNlbnRlcjogbmV3IFRIUkVFLlZlY3RvcjModGJNZXRhLmNlbnRlclswXSAtIDYsIHRiTWV0YS5jZW50ZXJbMV0gKyAxMiwgdGJNZXRhLmNlbnRlclsyXSAtIDQpLFxuICAgIHJhZGl1czogMy42LFxuICB9KTtcblxuICBjb25zdCBidW95U3BvdHM6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyXVtdID0gW1xuICAgIFstMjUsIDMuOCwgMThdLFxuICAgIFsyNSwgNC4yLCAxNl0sXG4gICAgWzI0LCA1LjIsIC0yMF0sXG4gICAgWy0yMiwgNC44LCAtMjJdLFxuICBdO1xuICBidW95U3BvdHMuZm9yRWFjaCgoW2R4LCBkeSwgZHpdLCBpZHgpID0+IHtcbiAgICBjb25zdCBidW95ID0gbW9kZWxzLnRodW5kZXJCdW95LmNsb25lKHRydWUpO1xuICAgIGJ1b3kucG9zaXRpb24uc2V0KHRiTWV0YS5jZW50ZXJbMF0gKyBkeCwgdGJNZXRhLmNlbnRlclsxXSArIGR5LCB0Yk1ldGEuY2VudGVyWzJdICsgZHopO1xuICAgIGdyb3VwLmFkZChidW95KTtcbiAgICBib2F0cy5wdXNoKHsgb2JqOiBidW95LCBiYXNlWTogYnVveS5wb3NpdGlvbi55LCBwaGFzZTogaWR4ICogMS42ICsgMC43IH0pO1xuICB9KTtcbiAgY29uc3QgdGJDb3QgPSBtb2RlbHMuY290dGFnZS5jbG9uZSh0cnVlKTtcbiAgdGJDb3QucG9zaXRpb24uc2V0KHRiTWV0YS5jZW50ZXJbMF0gKyAxMSwgdGJNZXRhLmNlbnRlclsxXSArIDMuOCwgdGJNZXRhLmNlbnRlclsyXSArIDgpO1xuICB0YkNvdC5yb3RhdGlvbi55ID0gLTAuNjtcbiAgZ3JvdXAuYWRkKHRiQ290KTtcblxuICAvLyA9PT0gNi4gU1VOU0VUIEJFTEwgR0FSREVOUyAoVjIpID09PVxuICBjb25zdCBzYk1ldGEgPSBJU0xBTkRTLnN1bnNldGJlbGw7XG4gIGNvbnN0IHNiSXNsYW5kID0gY3JlYXRlU2N1bHB0ZWRJc2xhbmRNZXNoKHNiTWV0YS5yYWRpdXMsIDIyLCBnYXJkZW5Hb2xkTWF0LCBjbGlmZk1hdCwgMyk7XG4gIHNiSXNsYW5kLnBvc2l0aW9uLnNldCguLi5zYk1ldGEuY2VudGVyKTtcbiAgZ3JvdXAuYWRkKHNiSXNsYW5kKTtcbiAgaXNsYW5kRmxvb3JzLnB1c2goe1xuICAgIGNlbnRlclg6IHNiTWV0YS5jZW50ZXJbMF0sXG4gICAgY2VudGVyWjogc2JNZXRhLmNlbnRlclsyXSxcbiAgICByYWRpdXM6IDMyLFxuICAgIHRvcFk6IHNiTWV0YS5jZW50ZXJbMV0gKyA0LjYsXG4gICAgYm90dG9tWTogc2JNZXRhLmNlbnRlclsxXSAtIDIyLFxuICB9KTtcblxuICBjb25zdCBiZWxsVG93ZXIgPSBtb2RlbHMuYmVsbFRvd2VyLmNsb25lKHRydWUpO1xuICBiZWxsVG93ZXIucG9zaXRpb24uc2V0KHNiTWV0YS5jZW50ZXJbMF0gLSAyLCBzYk1ldGEuY2VudGVyWzFdICsgNS44LCBzYk1ldGEuY2VudGVyWzJdIC0gMik7XG4gIGdyb3VwLmFkZChiZWxsVG93ZXIpO1xuICBjb2xsaWRlcnMucHVzaCh7XG4gICAgY2VudGVyOiBuZXcgVEhSRUUuVmVjdG9yMyhzYk1ldGEuY2VudGVyWzBdIC0gMiwgc2JNZXRhLmNlbnRlclsxXSArIDEzLCBzYk1ldGEuY2VudGVyWzJdIC0gMiksXG4gICAgcmFkaXVzOiA0LjAsXG4gIH0pO1xuXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgNjsgaSsrKSB7XG4gICAgY29uc3QgYW5nID0gKGkgLyA2KSAqIE1hdGguUEkgKiAyICsgMC4zO1xuICAgIGNvbnN0IGxhbnRlcm4gPSBtb2RlbHMuZ2FyZGVuTGFudGVybi5jbG9uZSh0cnVlKTtcbiAgICBsYW50ZXJuLnBvc2l0aW9uLnNldChzYk1ldGEuY2VudGVyWzBdICsgTWF0aC5jb3MoYW5nKSAqIDE5LCBzYk1ldGEuY2VudGVyWzFdICsgMy40LCBzYk1ldGEuY2VudGVyWzJdICsgTWF0aC5zaW4oYW5nKSAqIDE5KTtcbiAgICBncm91cC5hZGQobGFudGVybik7XG4gIH1cbiAgZm9yIChjb25zdCBbZHgsIGR5LCBkel0gb2YgW1xuICAgIFsxNSwgMy40LCAtMTBdLFxuICAgIFstMTcsIDMuNiwgMTBdLFxuICAgIFsxMSwgMy42LCAxNV0sXG4gICAgWy0xNSwgNC4wLCAtMTRdLFxuICBdKSB7XG4gICAgY29uc3QgdHJlZSA9IGNyZWF0ZUJsb3Nzb21UcmVlKCk7XG4gICAgdHJlZS5wb3NpdGlvbi5zZXQoc2JNZXRhLmNlbnRlclswXSArIGR4LCBzYk1ldGEuY2VudGVyWzFdICsgZHksIHNiTWV0YS5jZW50ZXJbMl0gKyBkeik7XG4gICAgZ3JvdXAuYWRkKHRyZWUpO1xuICB9XG4gIGNvbnN0IGJlbGxMaWdodCA9IG5ldyBUSFJFRS5Qb2ludExpZ2h0KDB4ZmZjZjcwLCAzMiwgNjUsIDEuNSk7XG4gIGJlbGxMaWdodC5wb3NpdGlvbi5zZXQoc2JNZXRhLmNlbnRlclswXSwgc2JNZXRhLmNlbnRlclsxXSArIDE1LCBzYk1ldGEuY2VudGVyWzJdKTtcbiAgZ3JvdXAuYWRkKGJlbGxMaWdodCk7XG5cbiAgLy8gPT09IDcuIE9VVEVSIFNRVUFMTCBIQVJCT1IgKFYzIC0gQ3Jvc3N3aW5kIERvY2tpbmcgKyBCcmVha3dhdGVyIExpZ2h0aG91c2UpID09PVxuICBjb25zdCBvc01ldGEgPSBJU0xBTkRTLm91dGVyc3F1YWxsO1xuICBjb25zdCBvc0lzbGFuZCA9IGNyZWF0ZVNjdWxwdGVkSXNsYW5kTWVzaChvc01ldGEucmFkaXVzLCAyMSwgc3F1YWxsU3RvbmVNYXQsIGNsaWZmTWF0LCAyKTtcbiAgb3NJc2xhbmQucG9zaXRpb24uc2V0KC4uLm9zTWV0YS5jZW50ZXIpO1xuICBncm91cC5hZGQob3NJc2xhbmQpO1xuICBpc2xhbmRGbG9vcnMucHVzaCh7XG4gICAgY2VudGVyWDogb3NNZXRhLmNlbnRlclswXSxcbiAgICBjZW50ZXJaOiBvc01ldGEuY2VudGVyWzJdLFxuICAgIHJhZGl1czogMzEsXG4gICAgdG9wWTogb3NNZXRhLmNlbnRlclsxXSArIDQuMixcbiAgICBib3R0b21ZOiBvc01ldGEuY2VudGVyWzFdIC0gMjEsXG4gIH0pO1xuXG4gIC8vIFN0b25lIEJyZWFrd2F0ZXIgU2VhIFdhbGwgKyBCcmVha3dhdGVyIFN0b3JtIEJlYWNvbiBMYW5kbWFya1xuICBjb25zdCBid1dhbGxNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHg2MDcwN2MsIHJvdWdobmVzczogMC44IH0pO1xuICBjb25zdCBid1dhbGwgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkoMjgsIDMuNCwgNC4yKSwgYndXYWxsTWF0KTtcbiAgYndXYWxsLnBvc2l0aW9uLnNldChvc01ldGEuY2VudGVyWzBdICsgNCwgb3NNZXRhLmNlbnRlclsxXSArIDQuNSwgb3NNZXRhLmNlbnRlclsyXSAtIDI0KTtcbiAgYndXYWxsLnJvdGF0aW9uLnkgPSAwLjQ1O1xuICBid1dhbGwuY2FzdFNoYWRvdyA9IHRydWU7XG4gIGJ3V2FsbC5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgZ3JvdXAuYWRkKGJ3V2FsbCk7XG5cbiAgY29uc3QgYndCZWFjb24gPSBtb2RlbHMuYnJlYWt3YXRlckJlYWNvbi5jbG9uZSh0cnVlKTtcbiAgYndCZWFjb24ucG9zaXRpb24uc2V0KG9zTWV0YS5jZW50ZXJbMF0gLSA4LCBvc01ldGEuY2VudGVyWzFdICsgNC40LCBvc01ldGEuY2VudGVyWzJdIC0gMTIpO1xuICBncm91cC5hZGQoYndCZWFjb24pO1xuICBjb2xsaWRlcnMucHVzaCh7XG4gICAgY2VudGVyOiBuZXcgVEhSRUUuVmVjdG9yMyhvc01ldGEuY2VudGVyWzBdIC0gOCwgb3NNZXRhLmNlbnRlclsxXSArIDEyLjUsIG9zTWV0YS5jZW50ZXJbMl0gLSAxMiksXG4gICAgcmFkaXVzOiAzLjYsXG4gIH0pO1xuXG4gIGNvbnN0IG9zQ290ID0gbW9kZWxzLmNvdHRhZ2UuY2xvbmUodHJ1ZSk7XG4gIG9zQ290LnBvc2l0aW9uLnNldChvc01ldGEuY2VudGVyWzBdIC0gMTIsIG9zTWV0YS5jZW50ZXJbMV0gKyAzLjYsIG9zTWV0YS5jZW50ZXJbMl0gKyA4KTtcbiAgb3NDb3Qucm90YXRpb24ueSA9IDAuNztcbiAgZ3JvdXAuYWRkKG9zQ290KTtcblxuICBjb25zdCBvc0JvYXQgPSBtb2RlbHMuaGFyYm9yQm9hdC5jbG9uZSh0cnVlKTtcbiAgb3NCb2F0LnBvc2l0aW9uLnNldChvc01ldGEuY2VudGVyWzBdICsgMjQsIG9zTWV0YS5jZW50ZXJbMV0gKyAzLjAsIG9zTWV0YS5jZW50ZXJbMl0gKyAxNCk7XG4gIG9zQm9hdC5yb3RhdGlvbi55ID0gLTAuNjtcbiAgZ3JvdXAuYWRkKG9zQm9hdCk7XG4gIGJvYXRzLnB1c2goeyBvYmo6IG9zQm9hdCwgYmFzZVk6IG9zQm9hdC5wb3NpdGlvbi55LCBwaGFzZTogMS4xIH0pO1xuXG4gIC8vIENyb3Nzd2luZCBab25lIGFyb3VuZCBPdXRlciBTcXVhbGwgRG9jayArIEFuaW1hdGVkIFdpbmQtVmFuZSBDdWVzICsgTGF0ZXJhbCBTdHJlYW1saW5lc1xuICBjb25zdCBjcm9zc3dpbmRab25lczogQ3Jvc3N3aW5kWm9uZVtdID0gW107XG4gIGNvbnN0IHNxdWFsbFdpbmREaXIgPSBuZXcgVEhSRUUuVmVjdG9yMygwLjc2LCAwLCAwLjY1KS5ub3JtYWxpemUoKTtcbiAgY29uc3Qgc3F1YWxsVmFuZXM6IFRIUkVFLk9iamVjdDNEW10gPSBbXTtcbiAgZm9yIChjb25zdCBbdngsIHZ5LCB2el0gb2YgW1xuICAgIFtvc01ldGEuZG9ja1Bvc1swXSAtIDksIG9zTWV0YS5kb2NrUG9zWzFdIC0gMS40LCBvc01ldGEuZG9ja1Bvc1syXSAtIDZdLFxuICAgIFtvc01ldGEuZG9ja1Bvc1swXSArIDgsIG9zTWV0YS5kb2NrUG9zWzFdIC0gMS40LCBvc01ldGEuZG9ja1Bvc1syXSArIDZdLFxuICAgIFtvc01ldGEuZG9ja1Bvc1swXSAtIDQsIG9zTWV0YS5kb2NrUG9zWzFdIC0gMS40LCBvc01ldGEuZG9ja1Bvc1syXSArIDldLFxuICBdKSB7XG4gICAgY29uc3QgeyBncm91cDogdkdyb3VwLCB2YW5lIH0gPSBjcmVhdGVXaW5kVmFuZVBvc3Qoc3F1YWxsV2luZERpcik7XG4gICAgdkdyb3VwLnBvc2l0aW9uLnNldCh2eCwgdnksIHZ6KTtcbiAgICBncm91cC5hZGQodkdyb3VwKTtcbiAgICBzcXVhbGxWYW5lcy5wdXNoKHZhbmUpO1xuICB9XG4gIGNyb3Nzd2luZFpvbmVzLnB1c2goe1xuICAgIGNlbnRlcjogbmV3IFRIUkVFLlZlY3RvcjMob3NNZXRhLmRvY2tQb3NbMF0sIG9zTWV0YS5kb2NrUG9zWzFdICsgMiwgb3NNZXRhLmRvY2tQb3NbMl0pLFxuICAgIHJhZGl1czogMjYsXG4gICAgZGlyOiBzcXVhbGxXaW5kRGlyLFxuICAgIHN0cmVuZ3RoOiAxMS41LFxuICAgIGRvY2tJZDogJ291dGVyc3F1YWxsJyxcbiAgICB2YW5lczogc3F1YWxsVmFuZXMsXG4gIH0pO1xuXG4gIC8vIFZpc2libGUgbGF0ZXJhbCBjcm9zc3dpbmQgcmliYm9ucyBhY3Jvc3MgdGhlIE91dGVyIFNxdWFsbCBkb2NrXG4gIGZvciAobGV0IHIgPSAtMjsgciA8PSAyOyByKyspIHtcbiAgICBjb25zdCBwMCA9IG5ldyBUSFJFRS5WZWN0b3IzKG9zTWV0YS5kb2NrUG9zWzBdIC0gMTgsIG9zTWV0YS5kb2NrUG9zWzFdICsgMi41ICsgKHIgJSAyKSAqIDIuMiwgb3NNZXRhLmRvY2tQb3NbMl0gLSAxNCArIHIgKiA0LjUpO1xuICAgIGNvbnN0IHAxID0gcDAuY2xvbmUoKS5hZGRTY2FsZWRWZWN0b3Ioc3F1YWxsV2luZERpciwgMzYpO1xuICAgIGNvbnN0IG1pZCA9IHAwLmNsb25lKCkubGVycChwMSwgMC41KTtcbiAgICBtaWQueSArPSAxLjQ7XG4gICAgY29uc3QgY3VydmUgPSBuZXcgVEhSRUUuQ2F0bXVsbFJvbUN1cnZlMyhbcDAsIG1pZCwgcDFdKTtcbiAgICBjb25zdCB0dWJlR2VvID0gbmV3IFRIUkVFLlR1YmVHZW9tZXRyeShjdXJ2ZSwgMTgsIDAuMjIsIDYsIGZhbHNlKTtcbiAgICBjb25zdCBtYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoeyBjb2xvcjogMHg3NGVjZmYsIHRyYW5zcGFyZW50OiB0cnVlLCBvcGFjaXR5OiAwLjQ4IH0pO1xuICAgIGNvbnN0IG1lc2ggPSBuZXcgVEhSRUUuTWVzaCh0dWJlR2VvLCBtYXQpO1xuICAgIGdyb3VwLmFkZChtZXNoKTtcbiAgICBzdHJlYW1saW5lcy5wdXNoKHsgbWVzaCwgbWF0LCBwaGFzZTogNC4yICsgciAqIDAuNyB9KTtcbiAgfVxuXG4gIC8vID09PSA4LiBOSUdIVCBMQU5URVJOIFJPVVRFIChWMyAtIFNlcXVlbnRpYWwgSWxsdW1pbmF0ZWQgTGFudGVybiBCZWFjb25zKSA9PT1cbiAgY29uc3QgbmxNZXRhID0gSVNMQU5EUy5uaWdodGxhbnRlcm47XG4gIGNvbnN0IG5sSXNsYW5kID0gY3JlYXRlU2N1bHB0ZWRJc2xhbmRNZXNoKG5sTWV0YS5yYWRpdXMsIDIxLCBuaWdodFBsdW1NYXQsIGZyb3N0Q2xpZmZNYXQsIDMpO1xuICBubElzbGFuZC5wb3NpdGlvbi5zZXQoLi4ubmxNZXRhLmNlbnRlcik7XG4gIGdyb3VwLmFkZChubElzbGFuZCk7XG4gIGlzbGFuZEZsb29ycy5wdXNoKHtcbiAgICBjZW50ZXJYOiBubE1ldGEuY2VudGVyWzBdLFxuICAgIGNlbnRlclo6IG5sTWV0YS5jZW50ZXJbMl0sXG4gICAgcmFkaXVzOiAzMCxcbiAgICB0b3BZOiBubE1ldGEuY2VudGVyWzFdICsgNC40LFxuICAgIGJvdHRvbVk6IG5sTWV0YS5jZW50ZXJbMV0gLSAyMSxcbiAgfSk7XG5cbiAgY29uc3QgbmxTaHJpbmUgPSBtb2RlbHMuYmVsbFRvd2VyLmNsb25lKHRydWUpO1xuICBubFNocmluZS5wb3NpdGlvbi5zZXQobmxNZXRhLmNlbnRlclswXSAtIDQsIG5sTWV0YS5jZW50ZXJbMV0gKyA1LjIsIG5sTWV0YS5jZW50ZXJbMl0gLSAyKTtcbiAgZ3JvdXAuYWRkKG5sU2hyaW5lKTtcbiAgY29sbGlkZXJzLnB1c2goe1xuICAgIGNlbnRlcjogbmV3IFRIUkVFLlZlY3RvcjMobmxNZXRhLmNlbnRlclswXSAtIDQsIG5sTWV0YS5jZW50ZXJbMV0gKyAxMi41LCBubE1ldGEuY2VudGVyWzJdIC0gMiksXG4gICAgcmFkaXVzOiAzLjgsXG4gIH0pO1xuXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgNjsgaSsrKSB7XG4gICAgY29uc3QgYW5nID0gKGkgLyA2KSAqIE1hdGguUEkgKiAyICsgMC4yO1xuICAgIGNvbnN0IGxhbnRlcm4gPSBtb2RlbHMuZ2FyZGVuTGFudGVybi5jbG9uZSh0cnVlKTtcbiAgICBsYW50ZXJuLnBvc2l0aW9uLnNldChubE1ldGEuY2VudGVyWzBdICsgTWF0aC5jb3MoYW5nKSAqIDE4LCBubE1ldGEuY2VudGVyWzFdICsgMy40LCBubE1ldGEuY2VudGVyWzJdICsgTWF0aC5zaW4oYW5nKSAqIDE4KTtcbiAgICBncm91cC5hZGQobGFudGVybik7XG4gIH1cbiAgY29uc3QgbmxUcmVlID0gY3JlYXRlQmxvc3NvbVRyZWUoKTtcbiAgbmxUcmVlLnBvc2l0aW9uLnNldChubE1ldGEuY2VudGVyWzBdICsgMTIsIG5sTWV0YS5jZW50ZXJbMV0gKyAzLjQsIG5sTWV0YS5jZW50ZXJbMl0gKyA5KTtcbiAgZ3JvdXAuYWRkKG5sVHJlZSk7XG5cbiAgY29uc3QgbmxMaWdodCA9IG5ldyBUSFJFRS5Qb2ludExpZ2h0KDB4ZmZiNTU0LCAzOCwgNzIsIDEuNCk7XG4gIG5sTGlnaHQucG9zaXRpb24uc2V0KG5sTWV0YS5jZW50ZXJbMF0sIG5sTWV0YS5jZW50ZXJbMV0gKyAxNCwgbmxNZXRhLmNlbnRlclsyXSk7XG4gIGdyb3VwLmFkZChubExpZ2h0KTtcblxuICAvLyA1IFNlcXVlbnRpYWwgSWxsdW1pbmF0ZWQgTGFudGVybiBBcmNod2F5cyBndWlkaW5nIHRoZSBOaWdodCBMYW50ZXJuIGZsaWdodCBwYXRoXG4gIGNvbnN0IG5pZ2h0QmVhY29uczogTmlnaHRCZWFjb25bXSA9IFtdO1xuICBjb25zdCBiZWFjb25Qb3NpdGlvbnM6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyLCBudW1iZXJdW10gPSBbXG4gICAgWy02NCwgMzUsIC0xMjQsIDAuNjVdLFxuICAgIFstNzYsIDM2LCAtMTQwLCAwLjYyXSxcbiAgICBbLTg4LCAzNi41LCAtMTU2LCAwLjU4XSxcbiAgICBbLTEwNCwgMzYsIC0xNzQsIDAuNjVdLFxuICAgIFstMTE4LCAzNywgLTE5MCwgMC42OF0sXG4gIF07XG4gIGJlYWNvblBvc2l0aW9ucy5mb3JFYWNoKChbYngsIGJ5LCBieiwgcnldLCBpZHgpID0+IHtcbiAgICBjb25zdCBhcmNoTWVzaCA9IG1vZGVscy5sYW50ZXJuQXJjaHdheS5jbG9uZSh0cnVlKTtcbiAgICBhcmNoTWVzaC5wb3NpdGlvbi5zZXQoYngsIGJ5IC0gNS4yLCBieik7XG4gICAgYXJjaE1lc2gucm90YXRpb24ueSA9IHJ5O1xuICAgIGdyb3VwLmFkZChhcmNoTWVzaCk7XG5cbiAgICBjb25zdCBvcmJNYXRzOiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbFtdID0gW107XG4gICAgY29uc3QgcmluZ01hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogMHhmZmM5NTIsXG4gICAgICBlbWlzc2l2ZTogMHhmZmE4MjgsXG4gICAgICBlbWlzc2l2ZUludGVuc2l0eTogMS4yLFxuICAgICAgcm91Z2huZXNzOiAwLjIsXG4gICAgfSk7XG4gICAgb3JiTWF0cy5wdXNoKHJpbmdNYXQpO1xuICAgIGNvbnN0IGhhbG8gPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuVG9ydXNHZW9tZXRyeSg0LjYsIDAuMjgsIDEwLCAyOCksIHJpbmdNYXQpO1xuICAgIGhhbG8ucG9zaXRpb24uc2V0KGJ4LCBieSwgYnopO1xuICAgIGhhbG8ucm90YXRpb24ueSA9IHJ5O1xuICAgIGdyb3VwLmFkZChoYWxvKTtcblxuICAgIG5pZ2h0QmVhY29ucy5wdXNoKHtcbiAgICAgIGluZGV4OiBpZHgsXG4gICAgICBwb3M6IG5ldyBUSFJFRS5WZWN0b3IzKGJ4LCBieSwgYnopLFxuICAgICAgcmFkaXVzOiA4LjUsXG4gICAgICBtZXNoOiBhcmNoTWVzaCxcbiAgICAgIG9yYk1hdHMsXG4gICAgICBwYXNzZWQ6IGZhbHNlLFxuICAgIH0pO1xuICB9KTtcblxuICAvLyA9PT0gOS4gRlJPWkVOIFJJREdFIENPTEQgQ0hBSU4gKFYzIC0gV2FybSBUaGVybWFsIEJyYXppZXJzICsgQ29sZCBSaWRnZSBab25lcyArIENvb2xpbmcgUGlja3VwcykgPT09XG4gIGNvbnN0IGZyTWV0YSA9IElTTEFORFMuZnJvemVucmlkZ2U7XG4gIGNvbnN0IGZySXNsYW5kID0gY3JlYXRlU2N1bHB0ZWRJc2xhbmRNZXNoKGZyTWV0YS5yYWRpdXMsIDIyLCByaWRnZUljZU1hdCwgZnJvc3RDbGlmZk1hdCwgMyk7XG4gIGZySXNsYW5kLnBvc2l0aW9uLnNldCguLi5mck1ldGEuY2VudGVyKTtcbiAgZ3JvdXAuYWRkKGZySXNsYW5kKTtcbiAgaXNsYW5kRmxvb3JzLnB1c2goe1xuICAgIGNlbnRlclg6IGZyTWV0YS5jZW50ZXJbMF0sXG4gICAgY2VudGVyWjogZnJNZXRhLmNlbnRlclsyXSxcbiAgICByYWRpdXM6IDMxLFxuICAgIHRvcFk6IGZyTWV0YS5jZW50ZXJbMV0gKyA0LjQsXG4gICAgYm90dG9tWTogZnJNZXRhLmNlbnRlclsxXSAtIDIyLFxuICB9KTtcblxuICBjb25zdCBmckFyY2ggPSBtb2RlbHMuaWNlQXJjaC5jbG9uZSh0cnVlKTtcbiAgZnJBcmNoLnBvc2l0aW9uLnNldChmck1ldGEuY2VudGVyWzBdICsgNCwgZnJNZXRhLmNlbnRlclsxXSArIDQuMiwgZnJNZXRhLmNlbnRlclsyXSArIDIpO1xuICBmckFyY2gucm90YXRpb24ueSA9IC0wLjU7XG4gIGdyb3VwLmFkZChmckFyY2gpO1xuXG4gIGZvciAoY29uc3QgW2R4LCBkeSwgZHosIHNjLCByeV0gb2YgW1xuICAgIFstMTYsIDQuNiwgMTAsIDEuMSwgMC4zXSxcbiAgICBbMTUsIDMuOCwgLTE0LCAwLjk1LCAtMC43XSxcbiAgXSBhcyBbbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyLCBudW1iZXJdW10pIHtcbiAgICBjb25zdCBzcCA9IG1vZGVscy5pY2VTcGlyZS5jbG9uZSh0cnVlKTtcbiAgICBzcC5wb3NpdGlvbi5zZXQoZnJNZXRhLmNlbnRlclswXSArIGR4LCBmck1ldGEuY2VudGVyWzFdICsgZHksIGZyTWV0YS5jZW50ZXJbMl0gKyBkeik7XG4gICAgc3Auc2NhbGUuc2V0U2NhbGFyKHNjKTtcbiAgICBzcC5yb3RhdGlvbi55ID0gcnk7XG4gICAgZ3JvdXAuYWRkKHNwKTtcbiAgICBjb2xsaWRlcnMucHVzaCh7IGNlbnRlcjogbmV3IFRIUkVFLlZlY3RvcjMoc3AucG9zaXRpb24ueCwgc3AucG9zaXRpb24ueSArIDQuNSwgc3AucG9zaXRpb24ueiksIHJhZGl1czogMy4wICogc2MgfSk7XG4gIH1cblxuICAvLyBXYXJtICYgQ29sZCBUaGVybWFsIFpvbmVzXG4gIGNvbnN0IHRoZXJtYWxab25lczogVGhlcm1hbFpvbmVbXSA9IFtdO1xuICBjb25zdCB3YXJtQnJhemllclNwb3RzOiBbbnVtYmVyLCBudW1iZXIsIG51bWJlcl1bXSA9IFtcbiAgICBbZnJNZXRhLmNlbnRlclswXSArIDEyLCBmck1ldGEuY2VudGVyWzFdICsgNC4wLCBmck1ldGEuY2VudGVyWzJdICsgMTJdLFxuICAgIFtmck1ldGEuY2VudGVyWzBdIC0gOCwgZnJNZXRhLmNlbnRlclsxXSArIDQuNiwgZnJNZXRhLmNlbnRlclsyXSAtIDhdLFxuICAgIFstMTc2LCAzNiwgLTYwXSwgLy8gTWlkd2F5IHdhcm0gcmVzdCBicmF6aWVyIHBsYXRmb3JtXG4gIF07XG4gIHdhcm1CcmF6aWVyU3BvdHMuZm9yRWFjaCgoW3d4LCB3eSwgd3pdLCBpZHgpID0+IHtcbiAgICBjb25zdCBicmF6aWVyID0gbW9kZWxzLnRoZXJtYWxCcmF6aWVyLmNsb25lKHRydWUpO1xuICAgIGJyYXppZXIucG9zaXRpb24uc2V0KHd4LCB3eSwgd3opO1xuICAgIGdyb3VwLmFkZChicmF6aWVyKTtcbiAgICBjb25zdCBhdXJhID0gY3JlYXRlVGhlcm1hbEF1cmFNZXNoKCd3YXJtJyk7XG4gICAgYXVyYS5wb3NpdGlvbi5zZXQod3gsIHd5ICsgMi4wLCB3eik7XG4gICAgZ3JvdXAuYWRkKGF1cmEpO1xuICAgIHRoZXJtYWxab25lcy5wdXNoKHtcbiAgICAgIGNlbnRlcjogbmV3IFRIUkVFLlZlY3RvcjMod3gsIHd5ICsgNC41LCB3eiksXG4gICAgICByYWRpdXM6IDE0LjUsXG4gICAgICBraW5kOiAnd2FybScsXG4gICAgICBtZXNoOiBhdXJhLFxuICAgICAgcGhhc2U6IGlkeCAqIDEuMyxcbiAgICB9KTtcbiAgfSk7XG4gIC8vIEdyZWVuaG91c2UgJiBTdW5zZXQgQmVsbCBhbHNvIGFjdCBhcyBuYXR1cmFsIFdhcm0gWm9uZXMgZm9yIExpdmluZyBQbGFudHMhXG4gIHRoZXJtYWxab25lcy5wdXNoKHtcbiAgICBjZW50ZXI6IG5ldyBUSFJFRS5WZWN0b3IzKGdoTWV0YS5jZW50ZXJbMF0sIGdoTWV0YS5jZW50ZXJbMV0gKyA2LCBnaE1ldGEuY2VudGVyWzJdKSxcbiAgICByYWRpdXM6IDI2LFxuICAgIGtpbmQ6ICd3YXJtJyxcbiAgICBwaGFzZTogMCxcbiAgfSk7XG4gIHRoZXJtYWxab25lcy5wdXNoKHtcbiAgICBjZW50ZXI6IG5ldyBUSFJFRS5WZWN0b3IzKHNiTWV0YS5jZW50ZXJbMF0sIHNiTWV0YS5jZW50ZXJbMV0gKyA2LCBzYk1ldGEuY2VudGVyWzJdKSxcbiAgICByYWRpdXM6IDI0LFxuICAgIGtpbmQ6ICd3YXJtJyxcbiAgICBwaGFzZTogMC43LFxuICB9KTtcblxuICAvLyBDb2xkIFJpZGdlIFpvbmVzIGFsb25nIEZyb3plbiBSaWRnZSAmIEljZS1NaXN0IGFpciBsYW5lc1xuICBjb25zdCBjb2xkWm9uZVNwZWNzOiBbbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyXVtdID0gW1xuICAgIFtmck1ldGEuY2VudGVyWzBdICsgMjQsIGZyTWV0YS5jZW50ZXJbMV0gKyA2LCBmck1ldGEuY2VudGVyWzJdICsgMjQsIDE3XSxcbiAgICBbZnJNZXRhLmNlbnRlclswXSAtIDE4LCBmck1ldGEuY2VudGVyWzFdICsgNywgZnJNZXRhLmNlbnRlclsyXSAtIDQsIDE2XSxcbiAgICBbLTE5NCwgMzgsIC00MiwgMThdLFxuICAgIFtpbU1ldGEuY2VudGVyWzBdLCBpbU1ldGEuY2VudGVyWzFdICsgOCwgaW1NZXRhLmNlbnRlclsyXSwgMjBdLFxuICBdO1xuICBjb2xkWm9uZVNwZWNzLmZvckVhY2goKFtjeCwgY3ksIGN6LCByYWRdLCBpZHgpID0+IHtcbiAgICBjb25zdCBhdXJhID0gY3JlYXRlVGhlcm1hbEF1cmFNZXNoKCdjb2xkJyk7XG4gICAgYXVyYS5wb3NpdGlvbi5zZXQoY3gsIGN5IC0gMS41LCBjeik7XG4gICAgYXVyYS5zY2FsZS5zZXRTY2FsYXIocmFkIC8gOS4wKTtcbiAgICBncm91cC5hZGQoYXVyYSk7XG4gICAgdGhlcm1hbFpvbmVzLnB1c2goe1xuICAgICAgY2VudGVyOiBuZXcgVEhSRUUuVmVjdG9yMyhjeCwgY3ksIGN6KSxcbiAgICAgIHJhZGl1czogcmFkLFxuICAgICAga2luZDogJ2NvbGQnLFxuICAgICAgbWVzaDogYXVyYSxcbiAgICAgIHBoYXNlOiBpZHggKiAxLjcsXG4gICAgfSk7XG4gIH0pO1xuXG4gIC8vID09PSAxMC4gQ0xJRkZTSURFIENJVFkgU0xJTkcgTElGVCAoVjMgLSBNdWx0aS10aWVyZWQgQ2xpZmYgQ2l0eSArIENyYW5lcyArIE1hcmtlZCBEcm9wIFpvbmVzKSA9PT1cbiAgY29uc3QgY2NNZXRhID0gSVNMQU5EUy5jbGlmZmNpdHk7XG4gIGNvbnN0IGNjSXNsYW5kID0gY3JlYXRlU2N1bHB0ZWRJc2xhbmRNZXNoKGNjTWV0YS5yYWRpdXMsIDI0LCBjbGlmZkNpdHlNYXQsIGNsaWZmTWF0LCAzKTtcbiAgY2NJc2xhbmQucG9zaXRpb24uc2V0KC4uLmNjTWV0YS5jZW50ZXIpO1xuICBncm91cC5hZGQoY2NJc2xhbmQpO1xuICBpc2xhbmRGbG9vcnMucHVzaCh7XG4gICAgY2VudGVyWDogY2NNZXRhLmNlbnRlclswXSxcbiAgICBjZW50ZXJaOiBjY01ldGEuY2VudGVyWzJdLFxuICAgIHJhZGl1czogMzIsXG4gICAgdG9wWTogY2NNZXRhLmNlbnRlclsxXSArIDQuNCxcbiAgICBib3R0b21ZOiBjY01ldGEuY2VudGVyWzFdIC0gMjQsXG4gIH0pO1xuXG4gIC8vIEVsZXZhdGVkIENsaWZmIFRlcnJhY2VzIHdpdGggcmVhbCBjb2xsaXNpb24gZmxvb3JzICYgZHJvcCBwYWRzXG4gIGNvbnN0IGNsaWZmVGllck1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IG1hcDogY2xpZmZUZXgsIGNvbG9yOiAweGUzYjQ4OCwgcm91Z2huZXNzOiAwLjggfSk7XG4gIGNvbnN0IHRpZXIxID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoMTMuNSwgMTEuNSwgOS41LCAxOCksIGNsaWZmVGllck1hdCk7XG4gIHRpZXIxLnBvc2l0aW9uLnNldCgxMTIsIDI4LjAsIC0yMjApO1xuICB0aWVyMS5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgdGllcjEucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gIGdyb3VwLmFkZCh0aWVyMSk7XG4gIGlzbGFuZEZsb29ycy5wdXNoKHsgY2VudGVyWDogMTEyLCBjZW50ZXJaOiAtMjIwLCByYWRpdXM6IDEzLjUsIHRvcFk6IDMyLjgsIGJvdHRvbVk6IDIyIH0pO1xuXG4gIGNvbnN0IHRpZXIyID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoMTEuNSwgMTAuMCwgNi41LCAxNiksIGNsaWZmVGllck1hdCk7XG4gIHRpZXIyLnBvc2l0aW9uLnNldCgxMzQsIDI0LjgsIC0yMTQpO1xuICB0aWVyMi5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgdGllcjIucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gIGdyb3VwLmFkZCh0aWVyMik7XG4gIGlzbGFuZEZsb29ycy5wdXNoKHsgY2VudGVyWDogMTM0LCBjZW50ZXJaOiAtMjE0LCByYWRpdXM6IDExLjUsIHRvcFk6IDI4LjAsIGJvdHRvbVk6IDIwIH0pO1xuXG4gIC8vIENvbm5lY3RpbmcgQ2xpZmZzaWRlIFdvb2RlbiBCcmlkZ2VcbiAgY29uc3QgYnJpZGdlID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDE4LCAwLjgsIDQuMiksIHBpZXJNYXQpO1xuICBicmlkZ2UucG9zaXRpb24uc2V0KDEyMywgMzAuMiwgLTIxNyk7XG4gIGJyaWRnZS5yb3RhdGlvbi56ID0gLTAuMjI7XG4gIGJyaWRnZS5yb3RhdGlvbi55ID0gLTAuMjY7XG4gIGJyaWRnZS5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgYnJpZGdlLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICBncm91cC5hZGQoYnJpZGdlKTtcblxuICAvLyBDbGlmZnNpZGUgQ3JhbmVzICYgQ290dGFnZXNcbiAgZm9yIChjb25zdCBbY3gsIGN5LCBjeiwgcnldIG9mIFtcbiAgICBbMTQ0LCAyNS4wLCAtMTk2LCAwLjVdLFxuICAgIFsxMDQsIDMyLjgsIC0yMjQsIC0wLjhdLFxuICAgIFsxMzgsIDI4LjAsIC0yMjIsIC0yLjFdLFxuICBdIGFzIFtudW1iZXIsIG51bWJlciwgbnVtYmVyLCBudW1iZXJdW10pIHtcbiAgICBjb25zdCBjcmFuZSA9IG1vZGVscy5jbGlmZkNyYW5lLmNsb25lKHRydWUpO1xuICAgIGNyYW5lLnBvc2l0aW9uLnNldChjeCwgY3ksIGN6KTtcbiAgICBjcmFuZS5yb3RhdGlvbi55ID0gcnk7XG4gICAgZ3JvdXAuYWRkKGNyYW5lKTtcbiAgICBjb2xsaWRlcnMucHVzaCh7IGNlbnRlcjogbmV3IFRIUkVFLlZlY3RvcjMoY3gsIGN5ICsgNi41LCBjeiksIHJhZGl1czogMi44IH0pO1xuICB9XG4gIGZvciAoY29uc3QgW2N4LCBjeSwgY3osIHJ5XSBvZiBbXG4gICAgWzEyMiwgMjYuMiwgLTE5NCwgMC40XSxcbiAgICBbMTE4LCAzMi44LCAtMjI1LCAtMC40XSxcbiAgXSBhcyBbbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyXVtdKSB7XG4gICAgY29uc3QgY290ID0gbW9kZWxzLmNvdHRhZ2UuY2xvbmUodHJ1ZSk7XG4gICAgY290LnBvc2l0aW9uLnNldChjeCwgY3ksIGN6KTtcbiAgICBjb3Qucm90YXRpb24ueSA9IHJ5O1xuICAgIGdyb3VwLmFkZChjb3QpO1xuICB9XG5cbiAgLy8gTWFya2VkIENsaWZmc2lkZSBEcm9wIFpvbmVzIChoaWdoIGxlZGdlICsgbWlkIGxlZGdlKVxuICBmb3IgKGNvbnN0IFtkeCwgZHksIGR6LCBrZXldIG9mIFtcbiAgICBbMTEyLCAzNC41LCAtMjIwLCAnY2xpZmZfaGlnaCddLFxuICAgIFsxMzQsIDI5LjUsIC0yMTQsICdjbGlmZl9taWQnXSxcbiAgXSBhcyBbbnVtYmVyLCBudW1iZXIsIG51bWJlciwgc3RyaW5nXVtdKSB7XG4gICAgY29uc3QgZHJvcFBhZCA9IGNyZWF0ZURvY2tQYWQoMHhmZjhlM2MpO1xuICAgIGRyb3BQYWQucG9zaXRpb24uc2V0KGR4LCBkeSAtIDEuOSwgZHopO1xuICAgIGdyb3VwLmFkZChkcm9wUGFkKTtcbiAgICBjb25zdCBkciA9IGRyb3BQYWQuZ2V0T2JqZWN0QnlOYW1lKCdMYW5kaW5nUmluZycpIGFzIFRIUkVFLk1lc2g7XG4gICAgaWYgKGRyKSBkb2NrUmluZ3Muc2V0KGtleSwgZHIpO1xuICB9XG5cbiAgLy8gPT09IERPQ0sgUEFEUyAoUGlja3VwICYgRGVsaXZlcnkgZm9yIGFsbCAxMCBpc2xhbmRzKSA9PT1cbiAgKE9iamVjdC5rZXlzKElTTEFORFMpIGFzIElzbGFuZElkW10pLmZvckVhY2goKGlkKSA9PiB7XG4gICAgY29uc3QgbSA9IElTTEFORFNbaWRdO1xuICAgIGNvbnN0IHBEb2NrID0gY3JlYXRlRG9ja1BhZCgweGY0Yjc0MCk7XG4gICAgcERvY2sucG9zaXRpb24uc2V0KG0ucGlja3VwUG9zWzBdLCBtLnBpY2t1cFBvc1sxXSAtIDIuMCwgbS5waWNrdXBQb3NbMl0pO1xuICAgIGdyb3VwLmFkZChwRG9jayk7XG4gICAgY29uc3QgcHIgPSBwRG9jay5nZXRPYmplY3RCeU5hbWUoJ0xhbmRpbmdSaW5nJykgYXMgVEhSRUUuTWVzaDtcbiAgICBpZiAocHIpIGRvY2tSaW5ncy5zZXQoYCR7aWR9X3BpY2t1cGAsIHByKTtcblxuICAgIC8vIENsaWZmc2lkZSBoaWdoIGRvY2sgcGFkIGFscmVhZHkgY3JlYXRlZCBhYm92ZSBhdCBbMTEyLCAzNC41LCAtMjIwXVxuICAgIGlmIChpZCAhPT0gJ2NsaWZmY2l0eScpIHtcbiAgICAgIGNvbnN0IGREb2NrID0gY3JlYXRlRG9ja1BhZCgweDJjZDRjOCk7XG4gICAgICBkRG9jay5wb3NpdGlvbi5zZXQobS5kb2NrUG9zWzBdLCBtLmRvY2tQb3NbMV0gLSAyLjAsIG0uZG9ja1Bvc1syXSk7XG4gICAgICBncm91cC5hZGQoZERvY2spO1xuICAgICAgY29uc3QgZHIgPSBkRG9jay5nZXRPYmplY3RCeU5hbWUoJ0xhbmRpbmdSaW5nJykgYXMgVEhSRUUuTWVzaDtcbiAgICAgIGlmIChkcikgZG9ja1JpbmdzLnNldChgJHtpZH1fZGVsaXZlcnlgLCBkcik7XG4gICAgfVxuICB9KTtcblxuICAvLyBBY3RpdmUgdGFyZ2V0IG1hcmtlcnNcbiAgY29uc3QgcGlja3VwTWFya2VyID0gY3JlYXRlQmVhY29uTWFya2VyKDB4ZmZjOTQ3LCBtb2RlbHMucGFyY2VsQ3JhdGUpO1xuICBjb25zdCBkZWxpdmVyeU1hcmtlciA9IGNyZWF0ZUJlYWNvbk1hcmtlcigweDM2ZTZkNCk7XG4gIHBpY2t1cE1hcmtlci52aXNpYmxlID0gZmFsc2U7XG4gIGRlbGl2ZXJ5TWFya2VyLnZpc2libGUgPSBmYWxzZTtcbiAgZ3JvdXAuYWRkKHBpY2t1cE1hcmtlcik7XG4gIGdyb3VwLmFkZChkZWxpdmVyeU1hcmtlcik7XG5cbiAgLy8gPT09IFdJTkQgU1RSRUFNTElORSBDT1JSSURPUlMgKFYxICsgVjIgKyBWMyByb3V0ZXMpID09PVxuICBjb25zdCB3aW5kWm9uZXM6IFdpbmRab25lW10gPSBbXTtcblxuICBjb25zdCBjb3JyaWRvckRlZnM6IHsgc3RhcnQ6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyXTsgZW5kOiBbbnVtYmVyLCBudW1iZXIsIG51bWJlcl07IHN0cmVuZ3RoOiBudW1iZXI7IGlzU2hvcnRjdXQ6IGJvb2xlYW4gfVtdID0gW1xuICAgIC8vIFYxIGNvcnJpZG9yc1xuICAgIHsgc3RhcnQ6IFstMTgsIDEyLCAtMTZdLCBlbmQ6IFstNzQsIDI0LCAtNjJdLCBzdHJlbmd0aDogMTMuNSwgaXNTaG9ydGN1dDogZmFsc2UgfSxcbiAgICB7IHN0YXJ0OiBbLTYyLCAyMCwgLTgyXSwgZW5kOiBbNjYsIDYsIC04NF0sIHN0cmVuZ3RoOiAxNi41LCBpc1Nob3J0Y3V0OiB0cnVlIH0sXG4gICAgeyBzdGFydDogWzIwLCA5LCAtMThdLCBlbmQ6IFs3MCwgMywgLTY0XSwgc3RyZW5ndGg6IDE0LjUsIGlzU2hvcnRjdXQ6IHRydWUgfSxcbiAgICB7IHN0YXJ0OiBbNjgsIDQsIC01Ml0sIGVuZDogWzE2LCAxMywgNF0sIHN0cmVuZ3RoOiAxMy4wLCBpc1Nob3J0Y3V0OiBmYWxzZSB9LFxuICAgIC8vIFYyIGNvcnJpZG9yc1xuICAgIHsgc3RhcnQ6IFstMTQ0LCAzMCwgLTI0XSwgZW5kOiBbLTEwNiwgMjUsIC02Ml0sIHN0cmVuZ3RoOiAxNS4wLCBpc1Nob3J0Y3V0OiB0cnVlIH0sXG4gICAgeyBzdGFydDogWzE0OCwgOCwgLTI4XSwgZW5kOiBbMTEwLCAzLCAtNjhdLCBzdHJlbmd0aDogMTUuNSwgaXNTaG9ydGN1dDogdHJ1ZSB9LFxuICAgIHsgc3RhcnQ6IFstMjIsIDM2LCAtMTUyXSwgZW5kOiBbLTcyLCAyNiwgLTk4XSwgc3RyZW5ndGg6IDE2LjAsIGlzU2hvcnRjdXQ6IHRydWUgfSxcbiAgICAvLyBWMyBPdXRlciBTcXVhbGwgPC0+IEhhcmJvci9UaHVuZGVyIEJ1b3kgY29ycmlkb3JcbiAgICB7IHN0YXJ0OiBbMTIwLCAyLCAtOTJdLCBlbmQ6IFsxODIsIDQsIC0xMjBdLCBzdHJlbmd0aDogMTUuMCwgaXNTaG9ydGN1dDogdHJ1ZSB9LFxuICAgIC8vIFYzIE5pZ2h0IExhbnRlcm4gPC0+IFN1bnNldCBCZWxsIGNvcnJpZG9yXG4gICAgeyBzdGFydDogWy0yNCwgMzgsIC0xNzJdLCBlbmQ6IFstOTIsIDM2LCAtMTg0XSwgc3RyZW5ndGg6IDE1LjAsIGlzU2hvcnRjdXQ6IHRydWUgfSxcbiAgICAvLyBWMyBGcm96ZW4gUmlkZ2UgPC0+IEljZS1NaXN0ICYgR3JlZW5ob3VzZSBjb3JyaWRvclxuICAgIHsgc3RhcnQ6IFstMTc1LCAzNCwgLTI4XSwgZW5kOiBbLTIwMiwgNDIsIC04NF0sIHN0cmVuZ3RoOiAxNS41LCBpc1Nob3J0Y3V0OiBmYWxzZSB9LFxuICAgIHsgc3RhcnQ6IFstMTk4LCA0MiwgLTk4XSwgZW5kOiBbLTExMCwgMjcsIC04NF0sIHN0cmVuZ3RoOiAxNi4wLCBpc1Nob3J0Y3V0OiB0cnVlIH0sXG4gICAgLy8gVjMgQ2xpZmZzaWRlIENpdHkgPC0+IFN1bnNldCBCZWxsIGNvcnJpZG9yXG4gICAgeyBzdGFydDogWzIyLCAzOCwgLTE3NF0sIGVuZDogWzExNiwgMzAsIC0xOTZdLCBzdHJlbmd0aDogMTUuNSwgaXNTaG9ydGN1dDogdHJ1ZSB9LFxuICBdO1xuXG4gIGNvcnJpZG9yRGVmcy5mb3JFYWNoKChkZWYsIGlkeCkgPT4ge1xuICAgIGNvbnN0IHN0YXJ0ID0gbmV3IFRIUkVFLlZlY3RvcjMoLi4uZGVmLnN0YXJ0KTtcbiAgICBjb25zdCBlbmQgPSBuZXcgVEhSRUUuVmVjdG9yMyguLi5kZWYuZW5kKTtcbiAgICBjb25zdCBkaXIgPSBlbmQuY2xvbmUoKS5zdWIoc3RhcnQpLm5vcm1hbGl6ZSgpO1xuICAgIHdpbmRab25lcy5wdXNoKHsgc3RhcnQsIGVuZCwgZGlyLCByYWRpdXM6IDEzLjUsIHN0cmVuZ3RoOiBkZWYuc3RyZW5ndGgsIGlzU2hvcnRjdXQ6IGRlZi5pc1Nob3J0Y3V0IH0pO1xuXG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCAzOyByKyspIHtcbiAgICAgIGNvbnN0IG1pZCA9IHN0YXJ0LmNsb25lKCkubGVycChlbmQsIDAuNSk7XG4gICAgICBtaWQueSArPSAociAtIDEpICogMi42ICsgKGRlZi5pc1Nob3J0Y3V0ID8gMy4wIDogMS40KTtcbiAgICAgIG1pZC54ICs9IChyIC0gMSkgKiAyLjg7XG4gICAgICBjb25zdCBjdXJ2ZSA9IG5ldyBUSFJFRS5DYXRtdWxsUm9tQ3VydmUzKFtcbiAgICAgICAgc3RhcnQuY2xvbmUoKS5hZGQobmV3IFRIUkVFLlZlY3RvcjMoMCwgKHIgLSAxKSAqIDEuNSwgMCkpLFxuICAgICAgICBtaWQsXG4gICAgICAgIGVuZC5jbG9uZSgpLmFkZChuZXcgVEhSRUUuVmVjdG9yMygwLCAociAtIDEpICogMS41LCAwKSksXG4gICAgICBdKTtcbiAgICAgIGNvbnN0IHR1YmVHZW8gPSBuZXcgVEhSRUUuVHViZUdlb21ldHJ5KGN1cnZlLCAyMiwgZGVmLmlzU2hvcnRjdXQgPyAwLjI4IDogMC4yLCA2LCBmYWxzZSk7XG4gICAgICBjb25zdCBtYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgICAgICBjb2xvcjogZGVmLmlzU2hvcnRjdXQgPyAweGZmZTI3YSA6IDB4YWVmNmYwLFxuICAgICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgICAgb3BhY2l0eTogMC40MixcbiAgICAgIH0pO1xuICAgICAgY29uc3QgbWVzaCA9IG5ldyBUSFJFRS5NZXNoKHR1YmVHZW8sIG1hdCk7XG4gICAgICBncm91cC5hZGQobWVzaCk7XG4gICAgICBzdHJlYW1saW5lcy5wdXNoKHsgbWVzaCwgbWF0LCBwaGFzZTogaWR4ICogMS43ICsgciAqIDAuOSB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vID09PSBWMSBSQUlOIENMT1VEUyA9PT1cbiAgY29uc3QgcmFpbkNsb3VkczogUmFpbkNsb3VkW10gPSBbXTtcbiAgY29uc3QgcmFpblBvc2l0aW9uczogW251bWJlciwgbnVtYmVyLCBudW1iZXJdW10gPSBbXG4gICAgWzQ2LCA2LCAtNDJdLFxuICAgIFstNCwgMTYsIC04NF0sXG4gICAgWy00NiwgMjAsIC00MF0sXG4gIF07XG4gIHJhaW5Qb3NpdGlvbnMuZm9yRWFjaCgocnAsIGlkeCkgPT4ge1xuICAgIGNvbnN0IHJjID0gY3JlYXRlUmFpbkNsb3VkR3JvdXAoKTtcbiAgICByYy5wb3NpdGlvbi5zZXQoLi4ucnApO1xuICAgIGdyb3VwLmFkZChyYyk7XG4gICAgcmFpbkNsb3Vkcy5wdXNoKHsgY2VudGVyOiBuZXcgVEhSRUUuVmVjdG9yMyguLi5ycCksIHJhZGl1czogMTMuNSwgbWVzaDogcmMsIHBoYXNlOiBpZHggKiAxLjkgfSk7XG4gIH0pO1xuXG4gIC8vID09PSBWMiBNT1ZJTkcgRlJPU1QgR1VTVFMgKEljZS1NaXN0IEdvcmdlICsgRnJvemVuIFJpZGdlKSA9PT1cbiAgY29uc3QgZnJvc3RHdXN0czogRnJvc3RHdXN0Wm9uZVtdID0gW107XG4gIGNvbnN0IGZyb3N0RGVmczogeyBjZW50ZXI6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyXTsgYXhpczogW251bWJlciwgbnVtYmVyLCBudW1iZXJdOyBhbXA6IG51bWJlcjsgcHVzaDogW251bWJlciwgbnVtYmVyLCBudW1iZXJdOyBzcGVlZDogbnVtYmVyIH1bXSA9IFtcbiAgICB7IGNlbnRlcjogWy0xMzYsIDMxLCAtMzhdLCBheGlzOiBbMC42LCAwLCAwLjhdLCBhbXA6IDE2LCBwdXNoOiBbMC44LCAwLjEsIC0wLjZdLCBzcGVlZDogMC43NSB9LFxuICAgIHsgY2VudGVyOiBbLTE2OCwgMzQsIC0xMF0sIGF4aXM6IFswLjgsIDAsIC0wLjZdLCBhbXA6IDE0LCBwdXNoOiBbLTAuNiwgMC4xNSwgLTAuOF0sIHNwZWVkOiAwLjkgfSxcbiAgICB7IGNlbnRlcjogWy0xMjAsIDI4LCAtNTRdLCBheGlzOiBbMC41LCAwLCAtMC44NV0sIGFtcDogMTUsIHB1c2g6IFswLjcsIDAuMSwgMC43XSwgc3BlZWQ6IDAuNjUgfSxcbiAgICB7IGNlbnRlcjogWy0yMTYsIDQ0LCAtMTA4XSwgYXhpczogWzAuNywgMCwgMC43XSwgYW1wOiAxNCwgcHVzaDogWzAuNiwgMC4xLCAtMC43XSwgc3BlZWQ6IDAuNzIgfSxcbiAgXTtcbiAgZnJvc3REZWZzLmZvckVhY2goKGZkLCBpZHgpID0+IHtcbiAgICBjb25zdCBmZ01lc2ggPSBjcmVhdGVGcm9zdEd1c3RHcm91cCgpO1xuICAgIGZnTWVzaC5wb3NpdGlvbi5zZXQoLi4uZmQuY2VudGVyKTtcbiAgICBncm91cC5hZGQoZmdNZXNoKTtcbiAgICBmcm9zdEd1c3RzLnB1c2goe1xuICAgICAgYmFzZUNlbnRlcjogbmV3IFRIUkVFLlZlY3RvcjMoLi4uZmQuY2VudGVyKSxcbiAgICAgIGNlbnRlcjogbmV3IFRIUkVFLlZlY3RvcjMoLi4uZmQuY2VudGVyKSxcbiAgICAgIHN3ZWVwQXhpczogbmV3IFRIUkVFLlZlY3RvcjMoLi4uZmQuYXhpcykubm9ybWFsaXplKCksXG4gICAgICBzd2VlcEFtcDogZmQuYW1wLFxuICAgICAgc3dlZXBTcGVlZDogZmQuc3BlZWQsXG4gICAgICBwaGFzZTogaWR4ICogMi4xLFxuICAgICAgcHVzaERpcjogbmV3IFRIUkVFLlZlY3RvcjMoLi4uZmQucHVzaCkubm9ybWFsaXplKCksXG4gICAgICByYWRpdXM6IDExLjUsXG4gICAgICBzdHJlbmd0aDogMTQuNSxcbiAgICAgIG1lc2g6IGZnTWVzaCxcbiAgICB9KTtcbiAgfSk7XG5cbiAgLy8gPT09IFYyICsgVjMgU1dFRVBJTkcgSEFSTUxFU1MgU1RPUk0gQ0xPVURTID09PVxuICBjb25zdCBzdG9ybUNsb3VkczogU3Rvcm1DbG91ZFtdID0gW107XG4gIGNvbnN0IHN0b3JtRGVmczogeyBjZW50ZXI6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyXTsgYXhpczogW251bWJlciwgbnVtYmVyLCBudW1iZXJdOyBhbXA6IG51bWJlcjsgc3BlZWQ6IG51bWJlciB9W10gPSBbXG4gICAgeyBjZW50ZXI6IFsxMzQsIDExLCAtMzZdLCBheGlzOiBbMC43LCAwLCAwLjddLCBhbXA6IDE4LCBzcGVlZDogMC41NSB9LFxuICAgIHsgY2VudGVyOiBbMTc2LCAxNCwgMTRdLCBheGlzOiBbMC45LCAwLCAtMC40XSwgYW1wOiAxNiwgc3BlZWQ6IDAuNjUgfSxcbiAgICB7IGNlbnRlcjogWzEzNiwgOCwgLTcyXSwgYXhpczogWzAuNCwgMCwgMC45XSwgYW1wOiAxNywgc3BlZWQ6IDAuNSB9LFxuICAgIHsgY2VudGVyOiBbMTg4LCA2LCAtMTM4XSwgYXhpczogWzAuNSwgMCwgMC44Nl0sIGFtcDogMTUsIHNwZWVkOiAwLjYgfSxcbiAgXTtcbiAgc3Rvcm1EZWZzLmZvckVhY2goKHNkLCBpZHgpID0+IHtcbiAgICBjb25zdCB7IGdyb3VwOiBzY01lc2gsIGZsYXNoTWVzaCB9ID0gY3JlYXRlU3Rvcm1DbG91ZEdyb3VwKCk7XG4gICAgc2NNZXNoLnBvc2l0aW9uLnNldCguLi5zZC5jZW50ZXIpO1xuICAgIGdyb3VwLmFkZChzY01lc2gpO1xuICAgIHN0b3JtQ2xvdWRzLnB1c2goe1xuICAgICAgYmFzZUNlbnRlcjogbmV3IFRIUkVFLlZlY3RvcjMoLi4uc2QuY2VudGVyKSxcbiAgICAgIGNlbnRlcjogbmV3IFRIUkVFLlZlY3RvcjMoLi4uc2QuY2VudGVyKSxcbiAgICAgIHN3ZWVwQXhpczogbmV3IFRIUkVFLlZlY3RvcjMoLi4uc2QuYXhpcykubm9ybWFsaXplKCksXG4gICAgICBzd2VlcEFtcDogc2QuYW1wLFxuICAgICAgc3dlZXBTcGVlZDogc2Quc3BlZWQsXG4gICAgICBwaGFzZTogaWR4ICogMi4zLFxuICAgICAgcmFkaXVzOiAxMy41LFxuICAgICAgbWVzaDogc2NNZXNoLFxuICAgICAgZmxhc2hNZXNoLFxuICAgIH0pO1xuICB9KTtcblxuICAvLyA9PT0gVjIgKyBWMyBUSU1FRCBVUERSQUZUIFJJTkdTID09PVxuICBjb25zdCB1cGRyYWZ0UmluZ3M6IFVwZHJhZnRSaW5nW10gPSBbXTtcbiAgY29uc3QgcmluZ0RlZnM6IHsgY2VudGVyOiBbbnVtYmVyLCBudW1iZXIsIG51bWJlcl07IGRpcjogW251bWJlciwgbnVtYmVyLCBudW1iZXJdOyBwZXJpb2Q6IG51bWJlcjsgcGhhc2U6IG51bWJlciB9W10gPSBbXG4gICAgeyBjZW50ZXI6IFs0LCAxNiwgLTY4XSwgZGlyOiBbMCwgMC42NSwgLTAuNzZdLCBwZXJpb2Q6IDUuNSwgcGhhc2U6IDAuMCB9LFxuICAgIHsgY2VudGVyOiBbOCwgMjYsIC0xMTBdLCBkaXI6IFswLCAwLjYsIC0wLjhdLCBwZXJpb2Q6IDUuNSwgcGhhc2U6IDEuNCB9LFxuICAgIHsgY2VudGVyOiBbLTE4LCAzNiwgLTEzOF0sIGRpcjogWy0wLjU1LCAwLjUsIC0wLjY2XSwgcGVyaW9kOiA1LjUsIHBoYXNlOiAyLjYgfSxcbiAgICB7IGNlbnRlcjogWy00NCwgMzQsIC0xMjJdLCBkaXI6IFstMC43LCAwLjM1LCAwLjYyXSwgcGVyaW9kOiA1LjUsIHBoYXNlOiAwLjggfSxcbiAgICAvLyBDbGlmZnNpZGUgQ2l0eSAmIE91dGVyIFNxdWFsbCB1cGRyYWZ0IHJpbmdzXG4gICAgeyBjZW50ZXI6IFsxNDgsIDI5LCAtMTcyXSwgZGlyOiBbLTAuNiwgMC41NSwgLTAuNThdLCBwZXJpb2Q6IDUuNSwgcGhhc2U6IDAuNSB9LFxuICAgIHsgY2VudGVyOiBbMTc0LCA4LCAtMTA0XSwgZGlyOiBbMC42NSwgMC40LCAtMC42NF0sIHBlcmlvZDogNS41LCBwaGFzZTogMS45IH0sXG4gIF07XG4gIHJpbmdEZWZzLmZvckVhY2goKHJkKSA9PiB7XG4gICAgY29uc3QgeyBncm91cDogck1lc2gsIHJpbmdNYXQgfSA9IGNyZWF0ZVVwZHJhZnRSaW5nR3JvdXAoKTtcbiAgICByTWVzaC5wb3NpdGlvbi5zZXQoLi4ucmQuY2VudGVyKTtcbiAgICBncm91cC5hZGQock1lc2gpO1xuICAgIHVwZHJhZnRSaW5ncy5wdXNoKHtcbiAgICAgIGNlbnRlcjogbmV3IFRIUkVFLlZlY3RvcjMoLi4ucmQuY2VudGVyKSxcbiAgICAgIGRpcjogbmV3IFRIUkVFLlZlY3RvcjMoLi4ucmQuZGlyKS5ub3JtYWxpemUoKSxcbiAgICAgIHJhZGl1czogOC41LFxuICAgICAgcGVyaW9kOiByZC5wZXJpb2QsXG4gICAgICBwaGFzZTogcmQucGhhc2UsXG4gICAgICBhY3RpdmU6IHRydWUsXG4gICAgICBtZXNoOiByTWVzaCxcbiAgICAgIHJpbmdNYXQsXG4gICAgfSk7XG4gIH0pO1xuXG4gIC8vID09PSBDT0xMRUNUSUJMRSBVVElMSVRZIFBJQ0tVUFMgKFdpbmQgVG9rZW4sIFJlcGFpciBQYXRjaCwgRnJvc3QgQ2hhcm0sIENvb2xpbmcgUGFjaykgPT09XG4gIGNvbnN0IHBpY2t1cHM6IFdvcmxkUGlja3VwW10gPSBbXTtcbiAgY29uc3QgcGlja3VwU3BlY3M6IHsgaWQ6IHN0cmluZzsga2luZDogUGlja3VwS2luZDsgcG9zOiBbbnVtYmVyLCBudW1iZXIsIG51bWJlcl0gfVtdID0gW1xuICAgIC8vIENsYXNzaWMgJiBuZWFyLXNwYXduXG4gICAgeyBpZDogJ3BrX3dpbmRfMScsIGtpbmQ6ICd3aW5kX3Rva2VuJywgcG9zOiBbLTI2LCAxNSwgLTI0XSB9LFxuICAgIHsgaWQ6ICdwa19yZXBhaXJfMScsIGtpbmQ6ICdyZXBhaXJfcGF0Y2gnLCBwb3M6IFsyOCwgMTIsIC0yNl0gfSxcbiAgICB7IGlkOiAncGtfZnJvc3RfMScsIGtpbmQ6ICdmcm9zdF9jaGFybScsIHBvczogWy01NiwgMjIsIC01Ml0gfSxcbiAgICAvLyBJY2UtTWlzdCBHb3JnZVxuICAgIHsgaWQ6ICdwa19mcm9zdF9pY2UnLCBraW5kOiAnZnJvc3RfY2hhcm0nLCBwb3M6IFstMTQyLCAzMywgLTEyXSB9LFxuICAgIHsgaWQ6ICdwa193aW5kX2ljZScsIGtpbmQ6ICd3aW5kX3Rva2VuJywgcG9zOiBbLTExOCwgMjgsIC00Ml0gfSxcbiAgICB7IGlkOiAncGtfcmVwYWlyX2ljZScsIGtpbmQ6ICdyZXBhaXJfcGF0Y2gnLCBwb3M6IFstMTc2LCAzNSwgNl0gfSxcbiAgICAvLyBUaHVuZGVyIEJ1b3kgSGFyYm9yXG4gICAgeyBpZDogJ3BrX3dpbmRfYnVveScsIGtpbmQ6ICd3aW5kX3Rva2VuJywgcG9zOiBbMTQwLCAxMiwgLTE0XSB9LFxuICAgIHsgaWQ6ICdwa19yZXBhaXJfYnVveScsIGtpbmQ6ICdyZXBhaXJfcGF0Y2gnLCBwb3M6IFsxMjIsIDcsIC00OF0gfSxcbiAgICAvLyBTdW5zZXQgQmVsbCBHYXJkZW5zXG4gICAgeyBpZDogJ3BrX3dpbmRfYmVsbCcsIGtpbmQ6ICd3aW5kX3Rva2VuJywgcG9zOiBbMTQsIDM4LCAtMTM0XSB9LFxuICAgIHsgaWQ6ICdwa19yZXBhaXJfYmVsbCcsIGtpbmQ6ICdyZXBhaXJfcGF0Y2gnLCBwb3M6IFstMjYsIDM4LCAtMTU2XSB9LFxuICAgIC8vIFYzIE91dGVyIFNxdWFsbCBIYXJib3JcbiAgICB7IGlkOiAncGtfd2luZF9zcXVhbGwnLCBraW5kOiAnd2luZF90b2tlbicsIHBvczogWzE4MiwgOCwgLTEwNl0gfSxcbiAgICB7IGlkOiAncGtfcmVwYWlyX3NxdWFsbCcsIGtpbmQ6ICdyZXBhaXJfcGF0Y2gnLCBwb3M6IFsyMDQsIDYsIC0xMzRdIH0sXG4gICAgLy8gVjMgTmlnaHQgTGFudGVybiBSb3V0ZVxuICAgIHsgaWQ6ICdwa193aW5kX25pZ2h0Jywga2luZDogJ3dpbmRfdG9rZW4nLCBwb3M6IFstODIsIDM3LCAtMTQ4XSB9LFxuICAgIHsgaWQ6ICdwa19yZXBhaXJfbmlnaHQnLCBraW5kOiAncmVwYWlyX3BhdGNoJywgcG9zOiBbLTExMiwgMzcsIC0xODJdIH0sXG4gICAgLy8gVjMgRnJvemVuIFJpZGdlIENvbGQgQ2hhaW4gKENvb2xpbmcgUGlja3VwcyArIFdhcm10aC9SZXBhaXIpXG4gICAgeyBpZDogJ3BrX2Nvb2xfcmlkZ2VfMScsIGtpbmQ6ICdjb29saW5nX3BhY2snLCBwb3M6IFstMTk0LCA0NCwgLTc2XSB9LFxuICAgIHsgaWQ6ICdwa19jb29sX3JpZGdlXzInLCBraW5kOiAnY29vbGluZ19wYWNrJywgcG9zOiBbLTIyMiwgNDYsIC0xMDRdIH0sXG4gICAgeyBpZDogJ3BrX3JlcGFpcl9yaWRnZScsIGtpbmQ6ICdyZXBhaXJfcGF0Y2gnLCBwb3M6IFstMjEwLCA0NCwgLTEyMF0gfSxcbiAgICAvLyBWMyBDbGlmZnNpZGUgQ2l0eSBTbGluZyBMaWZ0XG4gICAgeyBpZDogJ3BrX3dpbmRfY2xpZmYnLCBraW5kOiAnd2luZF90b2tlbicsIHBvczogWzE0OCwgMzAsIC0xNzBdIH0sXG4gICAgeyBpZDogJ3BrX3JlcGFpcl9jbGlmZicsIGtpbmQ6ICdyZXBhaXJfcGF0Y2gnLCBwb3M6IFsxMjYsIDM0LCAtMjA2XSB9LFxuICBdO1xuICBwaWNrdXBTcGVjcy5mb3JFYWNoKChwcywgaWR4KSA9PiB7XG4gICAgY29uc3QgbWVzaCA9IGNyZWF0ZVBpY2t1cE1lc2gocHMua2luZCk7XG4gICAgbWVzaC5wb3NpdGlvbi5zZXQoLi4ucHMucG9zKTtcbiAgICBncm91cC5hZGQobWVzaCk7XG4gICAgcGlja3Vwcy5wdXNoKHtcbiAgICAgIGlkOiBwcy5pZCxcbiAgICAgIGtpbmQ6IHBzLmtpbmQsXG4gICAgICBwb3M6IG5ldyBUSFJFRS5WZWN0b3IzKC4uLnBzLnBvcyksXG4gICAgICBiYXNlWTogcHMucG9zWzFdLFxuICAgICAgcGhhc2U6IGlkeCAqIDEuMyxcbiAgICAgIGNvbGxlY3RlZDogZmFsc2UsXG4gICAgICBtZXNoLFxuICAgIH0pO1xuICB9KTtcblxuICAvLyA9PT0gTU9WSU5HIFNLWSBIQVpBUkRTIChHdXN0IEtpdGVzICYgUm9ndWUgUG9zdGFsIERyb25lcykgPT09XG4gIGNvbnN0IGhhemFyZHM6IFNreUhhemFyZFtdID0gW107XG4gIGNvbnN0IGhhemFyZFNwZWNzOiB7XG4gICAgaWQ6IHN0cmluZztcbiAgICBraW5kOiAnZ3VzdF9raXRlJyB8ICdwb3N0YWxfZHJvbmUnO1xuICAgIGNlbnRlcjogW251bWJlciwgbnVtYmVyLCBudW1iZXJdO1xuICAgIHJ4OiBudW1iZXI7XG4gICAgcno6IG51bWJlcjtcbiAgICByeTogbnVtYmVyO1xuICAgIHNwZWVkOiBudW1iZXI7XG4gIH1bXSA9IFtcbiAgICB7IGlkOiAnaHpfa2l0ZV8xJywga2luZDogJ2d1c3Rfa2l0ZScsIGNlbnRlcjogWy00NiwgMTksIC0zMl0sIHJ4OiAxNCwgcno6IDEwLCByeTogMi41LCBzcGVlZDogMC43MiB9LFxuICAgIHsgaWQ6ICdoel9raXRlXzInLCBraW5kOiAnZ3VzdF9raXRlJywgY2VudGVyOiBbLTEzMiwgMzIsIC0yNl0sIHJ4OiAxNSwgcno6IDEyLCByeTogMy4wLCBzcGVlZDogMC42OCB9LFxuICAgIHsgaWQ6ICdoel9raXRlXzMnLCBraW5kOiAnZ3VzdF9raXRlJywgY2VudGVyOiBbOCwgMzAsIC0xMjRdLCByeDogMTYsIHJ6OiAxMSwgcnk6IDIuOCwgc3BlZWQ6IDAuNyB9LFxuICAgIHsgaWQ6ICdoel9raXRlXzQnLCBraW5kOiAnZ3VzdF9raXRlJywgY2VudGVyOiBbLTE5NiwgNDQsIC04NF0sIHJ4OiAxMywgcno6IDEwLCByeTogMi40LCBzcGVlZDogMC42NiB9LFxuICAgIHsgaWQ6ICdoel9kcm9uZV8xJywga2luZDogJ3Bvc3RhbF9kcm9uZScsIGNlbnRlcjogWzUyLCA4LCAtNTBdLCByeDogMTYsIHJ6OiAxMiwgcnk6IDIuMCwgc3BlZWQ6IDAuODUgfSxcbiAgICB7IGlkOiAnaHpfZHJvbmVfMicsIGtpbmQ6ICdwb3N0YWxfZHJvbmUnLCBjZW50ZXI6IFsxMzgsIDEyLCAtMzJdLCByeDogMTgsIHJ6OiAxNCwgcnk6IDIuNCwgc3BlZWQ6IDAuOSB9LFxuICAgIHsgaWQ6ICdoel9kcm9uZV8zJywga2luZDogJ3Bvc3RhbF9kcm9uZScsIGNlbnRlcjogWy0zNiwgMzIsIC0xMzBdLCByeDogMTUsIHJ6OiAxNSwgcnk6IDIuMiwgc3BlZWQ6IDAuODIgfSxcbiAgICB7IGlkOiAnaHpfZHJvbmVfNCcsIGtpbmQ6ICdwb3N0YWxfZHJvbmUnLCBjZW50ZXI6IFsxMzIsIDMzLCAtMTk2XSwgcng6IDE0LCByejogMTIsIHJ5OiAyLjIsIHNwZWVkOiAwLjc4IH0sXG4gIF07XG4gIGhhemFyZFNwZWNzLmZvckVhY2goKGhzLCBpZHgpID0+IHtcbiAgICBjb25zdCBtZXNoID0gKGhzLmtpbmQgPT09ICdndXN0X2tpdGUnID8gbW9kZWxzLmd1c3RLaXRlIDogbW9kZWxzLnBvc3RhbERyb25lKS5jbG9uZSh0cnVlKTtcbiAgICBtZXNoLnBvc2l0aW9uLnNldCguLi5ocy5jZW50ZXIpO1xuICAgIGdyb3VwLmFkZChtZXNoKTtcbiAgICBjb25zdCByb3RvcnM6IFRIUkVFLk9iamVjdDNEW10gPSBbXTtcbiAgICBpZiAoaHMua2luZCA9PT0gJ3Bvc3RhbF9kcm9uZScpIHtcbiAgICAgIGNvbnN0IHJsID0gbWVzaC5nZXRPYmplY3RCeU5hbWUoJ1JvdG9yTCcpO1xuICAgICAgY29uc3QgcnIgPSBtZXNoLmdldE9iamVjdEJ5TmFtZSgnUm90b3JSJyk7XG4gICAgICBpZiAocmwpIHJvdG9ycy5wdXNoKHJsKTtcbiAgICAgIGlmIChycikgcm90b3JzLnB1c2gocnIpO1xuICAgIH1cbiAgICBoYXphcmRzLnB1c2goe1xuICAgICAgaWQ6IGhzLmlkLFxuICAgICAga2luZDogaHMua2luZCxcbiAgICAgIGJhc2VDZW50ZXI6IG5ldyBUSFJFRS5WZWN0b3IzKC4uLmhzLmNlbnRlciksXG4gICAgICBwb3M6IG5ldyBUSFJFRS5WZWN0b3IzKC4uLmhzLmNlbnRlciksXG4gICAgICBvcmJpdFJ4OiBocy5yeCxcbiAgICAgIG9yYml0Uno6IGhzLnJ6LFxuICAgICAgb3JiaXRSeTogaHMucnksXG4gICAgICBzcGVlZDogaHMuc3BlZWQsXG4gICAgICBwaGFzZTogaWR4ICogMS44LFxuICAgICAgcmFkaXVzOiBocy5raW5kID09PSAnZ3VzdF9raXRlJyA/IDMuOCA6IDMuNCxcbiAgICAgIG1lc2gsXG4gICAgICByb3RvcnMsXG4gICAgfSk7XG4gIH0pO1xuXG4gIC8vID09PSBGUklFTkRMWSBDTE9VRCBHVUxMUyA9PT1cbiAgY29uc3QgZ3VsbHM6IENsb3VkR3VsbFtdID0gW107XG4gIGNvbnN0IGd1bGxDZW50ZXJzOiBbbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyXVtdID0gW1xuICAgIFswLCAxOCwgMiwgMjRdLFxuICAgIFstOTIsIDMyLCAtNzgsIDIyXSxcbiAgICBbOTIsIDEwLCAtODQsIDI0XSxcbiAgICBbLTE2OCwgNDAsIC0xMiwgMjJdLFxuICAgIFsxNjgsIDIwLCAtMTQsIDI1XSxcbiAgICBbMCwgNDgsIC0xNjgsIDI0XSxcbiAgICBbMjEwLCAxMiwgLTEzNSwgMjRdLFxuICAgIFstMTE4LCA0NCwgLTE4OCwgMjJdLFxuICAgIFstMjI1LCA1MiwgLTEwOCwgMjJdLFxuICAgIFsxMjYsIDQwLCAtMjA1LCAyNV0sXG4gIF07XG4gIGd1bGxDZW50ZXJzLmZvckVhY2goKFtjeCwgY3ksIGN6LCByYWRdLCBpZHgpID0+IHtcbiAgICBmb3IgKGxldCBrID0gMDsgayA8IDI7IGsrKykge1xuICAgICAgY29uc3QgZ01lc2ggPSBtb2RlbHMuY2xvdWRHdWxsLmNsb25lKHRydWUpO1xuICAgICAgZ3JvdXAuYWRkKGdNZXNoKTtcbiAgICAgIGd1bGxzLnB1c2goe1xuICAgICAgICBiYXNlQ2VudGVyOiBuZXcgVEhSRUUuVmVjdG9yMyhjeCwgY3kgKyBrICogMi44LCBjeiksXG4gICAgICAgIG9yYml0UmFkaXVzOiByYWQgKyBrICogNSxcbiAgICAgICAgaGVpZ2h0QW1wOiAxLjYsXG4gICAgICAgIHNwZWVkOiAwLjQyICsgKGlkeCAlIDMpICogMC4wOCxcbiAgICAgICAgcGhhc2U6IGlkeCAqIDEuNCArIGsgKiBNYXRoLlBJLFxuICAgICAgICBtZXNoOiBnTWVzaCxcbiAgICAgICAgd2luZ0w6IGdNZXNoLmdldE9iamVjdEJ5TmFtZSgnV2luZ0wnKSA/PyBudWxsLFxuICAgICAgICB3aW5nUjogZ01lc2guZ2V0T2JqZWN0QnlOYW1lKCdXaW5nUicpID8/IG51bGwsXG4gICAgICB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vID09PSBNVUxUSS1MQVlFUkVEIENVTVVMVVMgQ0xPVURTID09PVxuICBjb25zdCBjbG91ZHM6IHsgb2JqOiBUSFJFRS5Hcm91cDsgYmFzZVBvczogVEhSRUUuVmVjdG9yMzsgc3BlZWQ6IG51bWJlcjsgcGhhc2U6IG51bWJlciB9W10gPSBbXTtcbiAgY29uc3QgY2xvdWRTcG90czogW251bWJlciwgbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyXVtdID0gW1xuICAgIFstNTUsIC0yNCwgMzAsIDIuMiwgMHhmZmU3YzJdLFxuICAgIFs1OCwgLTIyLCAyNCwgMi40LCAweGZmZGZiYV0sXG4gICAgWzAsIC0yOCwgLTQ4LCAyLjgsIDB4ZmFkN2IyXSxcbiAgICBbLTEzMCwgLTE0LCAtNDAsIDIuNiwgMHhmZmU4YzZdLFxuICAgIFsxMzUsIC0yMiwgLTQ1LCAyLjUsIDB4ZmZlNGJlXSxcbiAgICBbMCwgLTI2LCAtMTQ1LCAzLjIsIDB4ZmZkOWFlXSxcbiAgICBbLTU1LCA0MiwgLTEzMCwgMS45LCAweGZmZjNkZV0sXG4gICAgWzY4LCAzOCwgLTEzNSwgMi4xLCAweGZmZjNkZV0sXG4gICAgWy0xMjUsIDM0LCAtMTI1LCAyLjAsIDB4ZmZmMGQ0XSxcbiAgICBbMTI1LCAyOCwgLTEyOCwgMi4wLCAweGZmZjBkNF0sXG4gICAgWy0yMTUsIDEwLCAtMjUsIDIuOSwgMHhlOGY2ZmZdLFxuICAgIFsyMjAsIC0xNCwgLTIwLCAyLjgsIDB4ZGNlNGVkXSxcbiAgICBbMCwgMTIsIC0yMzAsIDMuNCwgMHhmZmUyYjVdLFxuICAgIFstOTUsIDUyLCAtMTk1LCAyLjMsIDB4ZmZmM2RlXSxcbiAgICBbOTUsIDUwLCAtMTk1LCAyLjMsIDB4ZmZmM2RlXSxcbiAgICAvLyBWMyBvdXRlciBza3kgZGVjayBjbG91ZHNcbiAgICBbMjQ1LCAtMTgsIC0xNDUsIDIuNywgMHhkY2U4ZjBdLFxuICAgIFstMTYwLCAxOCwgLTIyNSwgMi42LCAweGQ3ZGZmMF0sXG4gICAgWy0yNjAsIDIyLCAtMTE1LCAyLjgsIDB4ZThmNmZmXSxcbiAgICBbMTUwLCA4LCAtMjQ1LCAyLjksIDB4ZmZkZmI4XSxcbiAgXTtcbiAgY2xvdWRTcG90cy5mb3JFYWNoKChbeCwgeSwgeiwgc2MsIHRpbnRdLCBpKSA9PiB7XG4gICAgY29uc3QgYyA9IGNyZWF0ZUNsb3VkQ2x1c3RlcihzYywgdGludCk7XG4gICAgYy5wb3NpdGlvbi5zZXQoeCwgeSwgeik7XG4gICAgZ3JvdXAuYWRkKGMpO1xuICAgIGNsb3Vkcy5wdXNoKHsgb2JqOiBjLCBiYXNlUG9zOiBuZXcgVEhSRUUuVmVjdG9yMyh4LCB5LCB6KSwgc3BlZWQ6IDAuNCArIChpICUgMykgKiAwLjI1LCBwaGFzZTogaSAqIDEuMSB9KTtcbiAgfSk7XG5cbiAgcmV0dXJuIHtcbiAgICBncm91cCxcbiAgICBza3lNYXQsXG4gICAgY29sbGlkZXJzLFxuICAgIGlzbGFuZEZsb29ycyxcbiAgICB3aW5kWm9uZXMsXG4gICAgY3Jvc3N3aW5kWm9uZXMsXG4gICAgbmlnaHRCZWFjb25zLFxuICAgIHRoZXJtYWxab25lcyxcbiAgICByYWluQ2xvdWRzLFxuICAgIGZyb3N0R3VzdHMsXG4gICAgc3Rvcm1DbG91ZHMsXG4gICAgdXBkcmFmdFJpbmdzLFxuICAgIHBpY2t1cHMsXG4gICAgaGF6YXJkcyxcbiAgICBndWxscyxcbiAgICB3aW5kbWlsbFNhaWxzLFxuICAgIGJvYXRzLFxuICAgIHN0cmVhbWxpbmVzLFxuICAgIGNsb3VkcyxcbiAgICBwaWNrdXBNYXJrZXIsXG4gICAgZGVsaXZlcnlNYXJrZXIsXG4gICAgZG9ja1JpbmdzLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVzZXRXb3JsZFBpY2t1cHMod29ybGQ6IFdvcmxkUmVmcyk6IHZvaWQge1xuICBmb3IgKGNvbnN0IHBrIG9mIHdvcmxkLnBpY2t1cHMpIHtcbiAgICBway5jb2xsZWN0ZWQgPSBmYWxzZTtcbiAgICBway5tZXNoLnZpc2libGUgPSB0cnVlO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZXNldFdvcmxkQmVhY29ucyh3b3JsZDogV29ybGRSZWZzKTogdm9pZCB7XG4gIGZvciAoY29uc3QgbmIgb2Ygd29ybGQubmlnaHRCZWFjb25zKSB7XG4gICAgbmIucGFzc2VkID0gZmFsc2U7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHVwZGF0ZVdvcmxkVmlzdWFscyh3b3JsZDogV29ybGRSZWZzLCBlbGFwc2VkOiBudW1iZXIsIGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBzYWlscyBvZiB3b3JsZC53aW5kbWlsbFNhaWxzKSB7XG4gICAgc2FpbHMucm90YXRpb24ueiArPSBkdCAqIDEuMTU7XG4gIH1cblxuICBmb3IgKGNvbnN0IGIgb2Ygd29ybGQuYm9hdHMpIHtcbiAgICBiLm9iai5wb3NpdGlvbi55ID0gYi5iYXNlWSArIE1hdGguc2luKGVsYXBzZWQgKiAxLjYgKyBiLnBoYXNlKSAqIDAuNDU7XG4gICAgYi5vYmoucm90YXRpb24ueiA9IE1hdGguc2luKGVsYXBzZWQgKiAxLjEgKyBiLnBoYXNlKSAqIDAuMDU7XG4gIH1cblxuICBmb3IgKGNvbnN0IHMgb2Ygd29ybGQuc3RyZWFtbGluZXMpIHtcbiAgICBzLm1hdC5vcGFjaXR5ID0gMC4yNSArIDAuMjUgKiAoMC41ICsgMC41ICogTWF0aC5zaW4oZWxhcHNlZCAqIDMuMiArIHMucGhhc2UpKTtcbiAgfVxuXG4gIC8vIEZsdXR0ZXJpbmcgd2luZCB2YW5lcyBpbiBjcm9zc3dpbmQgem9uZXNcbiAgZm9yIChjb25zdCBjdyBvZiB3b3JsZC5jcm9zc3dpbmRab25lcykge1xuICAgIGNvbnN0IGJhc2VZYXcgPSBNYXRoLmF0YW4yKGN3LmRpci54LCBjdy5kaXIueik7XG4gICAgY3cudmFuZXMuZm9yRWFjaCgodiwgaWR4KSA9PiB7XG4gICAgICB2LnJvdGF0aW9uLnkgPSBiYXNlWWF3ICsgTWF0aC5zaW4oZWxhcHNlZCAqIDcuNSArIGlkeCAqIDEuMykgKiAwLjE2O1xuICAgIH0pO1xuICB9XG5cbiAgLy8gU2VxdWVudGlhbCBOaWdodCBMYW50ZXJuIEJlYWNvbnNcbiAgY29uc3QgbmV4dEJlYWNvbklkeCA9IHdvcmxkLm5pZ2h0QmVhY29ucy5maW5kSW5kZXgoKG5iKSA9PiAhbmIucGFzc2VkKTtcbiAgZm9yIChjb25zdCBuYiBvZiB3b3JsZC5uaWdodEJlYWNvbnMpIHtcbiAgICBjb25zdCBpc05leHQgPSBuYi5pbmRleCA9PT0gbmV4dEJlYWNvbklkeDtcbiAgICBmb3IgKGNvbnN0IG1hdCBvZiBuYi5vcmJNYXRzKSB7XG4gICAgICBpZiAobmIucGFzc2VkKSB7XG4gICAgICAgIG1hdC5jb2xvci5zZXRIZXgoMHg0ZWYyYjgpO1xuICAgICAgICBtYXQuZW1pc3NpdmUuc2V0SGV4KDB4MjhkMTk4KTtcbiAgICAgICAgbWF0LmVtaXNzaXZlSW50ZW5zaXR5ID0gMS4wO1xuICAgICAgfSBlbHNlIGlmIChpc05leHQpIHtcbiAgICAgICAgbWF0LmNvbG9yLnNldEhleCgweGZmZTE3OCk7XG4gICAgICAgIG1hdC5lbWlzc2l2ZS5zZXRIZXgoMHhmZmI0MjkpO1xuICAgICAgICBtYXQuZW1pc3NpdmVJbnRlbnNpdHkgPSAxLjUgKyBNYXRoLnNpbihlbGFwc2VkICogNi4wKSAqIDAuNDU7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBtYXQuY29sb3Iuc2V0SGV4KDB4ZmZiMDY2KTtcbiAgICAgICAgbWF0LmVtaXNzaXZlLnNldEhleCgweGQ5NmUyNik7XG4gICAgICAgIG1hdC5lbWlzc2l2ZUludGVuc2l0eSA9IDAuNjU7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLy8gV2FybSAvIENvbGQgdGhlcm1hbCB6b25lIHJpc2luZy9zd2lybGluZyByaW5nc1xuICBmb3IgKGNvbnN0IHR6IG9mIHdvcmxkLnRoZXJtYWxab25lcykge1xuICAgIGlmICghdHoubWVzaCkgY29udGludWU7XG4gICAgdHoubWVzaC5yb3RhdGlvbi55ICs9IGR0ICogKHR6LmtpbmQgPT09ICd3YXJtJyA/IDEuMSA6IC0xLjQpO1xuICAgIHR6Lm1lc2guY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGQsIGlkeCkgPT4ge1xuICAgICAgaWYgKHR6LmtpbmQgPT09ICd3YXJtJykge1xuICAgICAgICBjb25zdCB5TG9vcCA9ICgoZWxhcHNlZCAqIDEuNiArIHR6LnBoYXNlICsgaWR4ICogMC45KSAlIDMuMCkgKiAyLjg7XG4gICAgICAgIGNoaWxkLnBvc2l0aW9uLnkgPSB5TG9vcDtcbiAgICAgICAgY29uc3Qgc2MgPSAwLjc1ICsgKHlMb29wIC8gOC40KSAqIDAuNDU7XG4gICAgICAgIGNoaWxkLnNjYWxlLnNldFNjYWxhcihzYyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjaGlsZC5wb3NpdGlvbi55ID0gaWR4ICogMi42ICsgTWF0aC5zaW4oZWxhcHNlZCAqIDIuMCArIGlkeCkgKiAwLjU7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmb3IgKGNvbnN0IGMgb2Ygd29ybGQuY2xvdWRzKSB7XG4gICAgYy5vYmoucG9zaXRpb24ueCA9IGMuYmFzZVBvcy54ICsgTWF0aC5zaW4oZWxhcHNlZCAqIDAuMTIgKiBjLnNwZWVkICsgYy5waGFzZSkgKiA0LjU7XG4gICAgYy5vYmoucG9zaXRpb24ueSA9IGMuYmFzZVBvcy55ICsgTWF0aC5jb3MoZWxhcHNlZCAqIDAuMjIgKyBjLnBoYXNlKSAqIDAuOTtcbiAgfVxuXG4gIGZvciAoY29uc3QgcmMgb2Ygd29ybGQucmFpbkNsb3Vkcykge1xuICAgIHJjLm1lc2gucG9zaXRpb24ueSA9IHJjLmNlbnRlci55ICsgTWF0aC5zaW4oZWxhcHNlZCAqIDEuMiArIHJjLnBoYXNlKSAqIDAuNTU7XG4gIH1cblxuICBmb3IgKGNvbnN0IGZnIG9mIHdvcmxkLmZyb3N0R3VzdHMpIHtcbiAgICBjb25zdCBvZmYgPSBNYXRoLnNpbihlbGFwc2VkICogZmcuc3dlZXBTcGVlZCArIGZnLnBoYXNlKSAqIGZnLnN3ZWVwQW1wO1xuICAgIGZnLmNlbnRlci5jb3B5KGZnLmJhc2VDZW50ZXIpLmFkZFNjYWxlZFZlY3RvcihmZy5zd2VlcEF4aXMsIG9mZik7XG4gICAgZmcubWVzaC5wb3NpdGlvbi5jb3B5KGZnLmNlbnRlcik7XG4gICAgZmcubWVzaC5yb3RhdGlvbi55ICs9IGR0ICogMS45O1xuICB9XG5cbiAgZm9yIChjb25zdCBzYyBvZiB3b3JsZC5zdG9ybUNsb3Vkcykge1xuICAgIGNvbnN0IG9mZiA9IE1hdGguc2luKGVsYXBzZWQgKiBzYy5zd2VlcFNwZWVkICsgc2MucGhhc2UpICogc2Muc3dlZXBBbXA7XG4gICAgc2MuY2VudGVyLmNvcHkoc2MuYmFzZUNlbnRlcikuYWRkU2NhbGVkVmVjdG9yKHNjLnN3ZWVwQXhpcywgb2ZmKTtcbiAgICBzYy5tZXNoLnBvc2l0aW9uLmNvcHkoc2MuY2VudGVyKTtcbiAgICBzYy5tZXNoLnBvc2l0aW9uLnkgKz0gTWF0aC5zaW4oZWxhcHNlZCAqIDEuMyArIHNjLnBoYXNlKSAqIDAuNTtcbiAgICBjb25zdCBwdWxzZSA9IE1hdGguc2luKGVsYXBzZWQgKiA0LjIgKyBzYy5waGFzZSAqIDMuMCk7XG4gICAgY29uc3QgZmxhc2hNYXQgPSBzYy5mbGFzaE1lc2gubWF0ZXJpYWwgYXMgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWw7XG4gICAgZmxhc2hNYXQub3BhY2l0eSA9IHB1bHNlID4gMC44NiA/IDAuNzggOiAwLjA7XG4gIH1cblxuICBmb3IgKGNvbnN0IHVyIG9mIHdvcmxkLnVwZHJhZnRSaW5ncykge1xuICAgIGNvbnN0IGN5Y2xlID0gKChlbGFwc2VkICsgdXIucGhhc2UpICUgdXIucGVyaW9kKSAvIHVyLnBlcmlvZDtcbiAgICB1ci5hY3RpdmUgPSBjeWNsZSA8IDAuNjg7XG4gICAgdXIubWVzaC5yb3RhdGlvbi55ICs9IGR0ICogKHVyLmFjdGl2ZSA/IDEuOCA6IDAuNCk7XG4gICAgdXIucmluZ01hdC5lbWlzc2l2ZUludGVuc2l0eSA9IHVyLmFjdGl2ZSA/IDAuOTUgKyBNYXRoLnNpbihlbGFwc2VkICogNikgKiAwLjIgOiAwLjEyO1xuICAgIHVyLnJpbmdNYXQub3BhY2l0eSA9IHVyLmFjdGl2ZSA/IDEuMCA6IDAuNDU7XG4gICAgdXIucmluZ01hdC50cmFuc3BhcmVudCA9ICF1ci5hY3RpdmU7XG4gICAgY29uc3QgcyA9IHVyLmFjdGl2ZSA/IDEuMCArIE1hdGguc2luKGVsYXBzZWQgKiA1ICsgdXIucGhhc2UpICogMC4wNiA6IDAuODg7XG4gICAgdXIubWVzaC5zY2FsZS5zZXRTY2FsYXIocyk7XG4gIH1cblxuICBmb3IgKGNvbnN0IHBrIG9mIHdvcmxkLnBpY2t1cHMpIHtcbiAgICBpZiAocGsuY29sbGVjdGVkKSBjb250aW51ZTtcbiAgICBway5tZXNoLnJvdGF0aW9uLnkgKz0gZHQgKiAyLjE7XG4gICAgcGsubWVzaC5wb3NpdGlvbi55ID0gcGsuYmFzZVkgKyBNYXRoLnNpbihlbGFwc2VkICogMi44ICsgcGsucGhhc2UpICogMC41NTtcbiAgICBway5wb3MueSA9IHBrLm1lc2gucG9zaXRpb24ueTtcbiAgfVxuXG4gIGZvciAoY29uc3QgaHogb2Ygd29ybGQuaGF6YXJkcykge1xuICAgIGNvbnN0IGEgPSBlbGFwc2VkICogaHouc3BlZWQgKyBoei5waGFzZTtcbiAgICBjb25zdCB4ID0gaHouYmFzZUNlbnRlci54ICsgTWF0aC5zaW4oYSkgKiBoei5vcmJpdFJ4O1xuICAgIGNvbnN0IHogPVxuICAgICAgaHoua2luZCA9PT0gJ2d1c3Rfa2l0ZSdcbiAgICAgICAgPyBoei5iYXNlQ2VudGVyLnogKyBNYXRoLnNpbihhICogMikgKiBoei5vcmJpdFJ6ICogMC42NVxuICAgICAgICA6IGh6LmJhc2VDZW50ZXIueiArIE1hdGguY29zKGEpICogaHoub3JiaXRSejtcbiAgICBjb25zdCB5ID0gaHouYmFzZUNlbnRlci55ICsgTWF0aC5zaW4oYSAqIDEuNSkgKiBoei5vcmJpdFJ5O1xuICAgIGNvbnN0IGR4ID0geCAtIGh6LnBvcy54O1xuICAgIGNvbnN0IGR6ID0geiAtIGh6LnBvcy56O1xuICAgIGh6LnBvcy5zZXQoeCwgeSwgeik7XG4gICAgaHoubWVzaC5wb3NpdGlvbi5jb3B5KGh6LnBvcyk7XG4gICAgaWYgKE1hdGguaHlwb3QoZHgsIGR6KSA+IDAuMDAxKSB7XG4gICAgICBoei5tZXNoLnJvdGF0aW9uLnkgPSBNYXRoLmF0YW4yKGR4LCBkeik7XG4gICAgfVxuICAgIGlmIChoei5raW5kID09PSAnZ3VzdF9raXRlJykge1xuICAgICAgaHoubWVzaC5yb3RhdGlvbi56ID0gTWF0aC5zaW4oZWxhcHNlZCAqIDMuNSArIGh6LnBoYXNlKSAqIDAuMjQ7XG4gICAgfSBlbHNlIHtcbiAgICAgIGZvciAoY29uc3QgciBvZiBoei5yb3RvcnMpIHtcbiAgICAgICAgci5yb3RhdGlvbi55ICs9IGR0ICogMjI7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgZm9yIChjb25zdCBnIG9mIHdvcmxkLmd1bGxzKSB7XG4gICAgY29uc3QgYSA9IGVsYXBzZWQgKiBnLnNwZWVkICsgZy5waGFzZTtcbiAgICBjb25zdCB4ID0gZy5iYXNlQ2VudGVyLnggKyBNYXRoLmNvcyhhKSAqIGcub3JiaXRSYWRpdXM7XG4gICAgY29uc3QgeiA9IGcuYmFzZUNlbnRlci56ICsgTWF0aC5zaW4oYSkgKiBnLm9yYml0UmFkaXVzO1xuICAgIGNvbnN0IHkgPSBnLmJhc2VDZW50ZXIueSArIE1hdGguc2luKGEgKiAyLjIpICogZy5oZWlnaHRBbXA7XG4gICAgZy5tZXNoLnBvc2l0aW9uLnNldCh4LCB5LCB6KTtcbiAgICBnLm1lc2gucm90YXRpb24ueSA9IC1hO1xuICAgIGNvbnN0IGZsYXAgPSBNYXRoLnNpbihlbGFwc2VkICogNy41ICsgZy5waGFzZSkgKiAwLjQyO1xuICAgIGlmIChnLndpbmdMKSBnLndpbmdMLnJvdGF0aW9uLnogPSBmbGFwO1xuICAgIGlmIChnLndpbmdSKSBnLndpbmdSLnJvdGF0aW9uLnogPSAtZmxhcDtcbiAgfVxuXG4gIGlmICh3b3JsZC5waWNrdXBNYXJrZXIudmlzaWJsZSkge1xuICAgIGNvbnN0IGNyYXRlID0gd29ybGQucGlja3VwTWFya2VyLmdldE9iamVjdEJ5TmFtZSgnRmxvYXRpbmdDcmF0ZScpO1xuICAgIGlmIChjcmF0ZSkge1xuICAgICAgY3JhdGUucm90YXRpb24ueSArPSBkdCAqIDEuODtcbiAgICAgIGNyYXRlLnBvc2l0aW9uLnkgPSAxLjggKyBNYXRoLnNpbihlbGFwc2VkICogMy4wKSAqIDAuNDU7XG4gICAgfVxuICAgIGNvbnN0IGhhbG8gPSB3b3JsZC5waWNrdXBNYXJrZXIuZ2V0T2JqZWN0QnlOYW1lKCdCZWFjb25IYWxvJyk7XG4gICAgaWYgKGhhbG8pIHtcbiAgICAgIGNvbnN0IHNjID0gMSArIE1hdGguc2luKGVsYXBzZWQgKiA0LjApICogMC4wODtcbiAgICAgIGhhbG8uc2NhbGUuc2V0KHNjLCBzYywgMSk7XG4gICAgfVxuICB9XG4gIGlmICh3b3JsZC5kZWxpdmVyeU1hcmtlci52aXNpYmxlKSB7XG4gICAgY29uc3QgaGFsbyA9IHdvcmxkLmRlbGl2ZXJ5TWFya2VyLmdldE9iamVjdEJ5TmFtZSgnQmVhY29uSGFsbycpO1xuICAgIGlmIChoYWxvKSB7XG4gICAgICBjb25zdCBzYyA9IDEgKyBNYXRoLnNpbihlbGFwc2VkICogNC4yKSAqIDAuMTtcbiAgICAgIGhhbG8uc2NhbGUuc2V0KHNjLCBzYywgMSk7XG4gICAgfVxuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQUEsWUFBWUEsWUFBVzs7O0FDRXZCLElBQU0sV0FBVztBQUNqQixJQUFNLFVBQVUsb0JBQUksSUFBb0I7QUFFakMsU0FBUyxtQkFBMkI7QUFDekMsTUFBSTtBQUNGLFVBQU0sTUFBTSxPQUFPLGFBQWEsUUFBUSxRQUFRO0FBQ2hELFFBQUksUUFBUSxRQUFRLFFBQVEsUUFBUyxRQUFPO0FBQUEsRUFDOUMsUUFBUTtBQUNOLFVBQU0sSUFBSSxRQUFRLElBQUksUUFBUTtBQUM5QixRQUFJLE1BQU0sUUFBUSxNQUFNLFFBQVMsUUFBTztBQUFBLEVBQzFDO0FBQ0EsU0FBTztBQUNUO0FBRU8sU0FBUyxpQkFBaUIsTUFBb0I7QUFDbkQsVUFBUSxJQUFJLFVBQVUsSUFBSTtBQUMxQixNQUFJO0FBQ0YsV0FBTyxhQUFhLFFBQVEsVUFBVSxJQUFJO0FBQUEsRUFDNUMsUUFBUTtBQUFBLEVBRVI7QUFDRjtBQXlIQSxJQUFNLFFBQWlCO0FBQUEsRUFDckIsV0FBVztBQUFBLEVBQ1gsV0FBVztBQUFBLEVBQ1gsY0FBYztBQUFBLEVBQ2QsV0FBVztBQUFBLEVBQ1gsU0FBUztBQUFBLEVBQ1QsVUFBVTtBQUFBLEVBQ1YsVUFBVTtBQUFBLEVBQ1YsVUFBVTtBQUFBLEVBQ1YsV0FBVztBQUFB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QU0sS0FBSyxZQUFZLGVBQWUsRUFBRSxJQUFJO0FBQUEsTUFDL0QsZUFBZSxLQUFLLE1BQU0sS0FBSyxZQUFZLGdCQUFnQixFQUFFLElBQUk7QUFBQSxJQUNuRTtBQUNBLFFBQUksS0FBSyxRQUFRO0FBQ2YsYUFBTyxLQUFLLE1BQU0sU0FBUztBQUFBLFFBQ3pCLEdBQUcsS0FBSyxNQUFNLEtBQUssT0FBTyxJQUFJLElBQUksR0FBRyxJQUFJO0FBQUEsUUFDekMsR0FBRyxLQUFLLE1BQU0sS0FBSyxPQUFPLElBQUksSUFBSSxHQUFHLElBQUk7QUFBQSxRQUN6QyxHQUFHLEtBQUssTUFBTSxLQUFLLE9BQU8sSUFBSSxJQUFJLEdBQUcsSUFBSTtBQUFBLFFBQ3pDLEtBQUssS0FBSyxNQUFNLEtBQUssT0FBTyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ3pDLE9BQU8sS0FBSyxNQUFNLEtBQUssT0FBTyxRQUFRLEdBQUcsSUFBSTtBQUFBLE1BQy9DO0FBQUEsSUFDRjtBQUNBLFdBQU8sS0FBSyxNQUFNLFNBQVM7QUFBQSxNQUN6QixHQUFHLE9BQU8sSUFBSTtBQUFBLE1BQ2QsR0FBRyxPQUFPLElBQUk7QUFBQSxNQUNkLEdBQUcsT0FBTyxJQUFJO0FBQUEsTUFDZCxPQUFPLE9BQU87QUFBQSxNQUNkLE1BQU0sT0FBTztBQUFBLElBQ2Y7QUFBQSxFQUNGO0FBQ0Y7QUFFQSxJQUFJLGNBQWM7IiwKICAibmFtZXMiOiBbIlRIUkVFIiwgImRlc2lyZWRQb3MiLCAiZGVzaXJlZExvb2siLCAiVEhSRUUiLCAiaXNsIl0KfQo=
