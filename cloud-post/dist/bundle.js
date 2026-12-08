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
// Match the actual scoring thresholds; only these fragile deliveries need this cue.
const routeWeather = {
  classic: ["updraft"], icemist: ["cold", "crosswind"], thunderbuoy: ["turbulence", "rain"], sunsetbell: ["updraft", "turbulence"],
  outersquall: ["crosswind", "rain"], nightlantern: ["night", "crosswind"], frozenridge: ["cold", "updraft"], cliffcity: ["turbulence", "crosswind"]
};
const flightCopy = {
  "zh-TW": { lock:"完成 1 趟正式配送即可解鎖限時模式", altitude:"相對停機坪高度", skim:"貼環特技", chain:"氣流連鎖", turn:"減速並與泊位對高", weather:{updraft:"上升氣流",cold:"低溫",crosswind:"強側風",turbulence:"高空亂流",rain:"雨帶",night:"夜航"} },
  en: { lock:"Finish 1 scored run to unlock Time Trial", altitude:"Height versus landing pad", skim:"Ring skim", chain:"Thermal chain", turn:"Slow down and match pad height", weather:{updraft:"Thermals",cold:"Low temperature",crosswind:"Strong crosswind",turbulence:"High-altitude turbulence",rain:"Rain",night:"Night flight"} }
};
function manualDock(mode, rule) {
  return mode === "timetrial" || rule === "fragile_glass" || rule === "fragile_clocks";
}
function fragileApproachIssue(rule, speed, descent, swing) {
  if (rule === "fragile_glass") {
    return descent < -4.2 ? "lift" : speed > 12 ? "slow" : "ready";
  }
  if (rule === "fragile_clocks") {
    return descent < -3 ? "lift" : speed > 9.5 ? "slow" : swing > 0.3 ? "steady" : "ready";
  }
  return "";
}
const APPROACH_LABELS = {
  "zh-TW": { lift: "↑ 收慢下降", slow: "− 減速入港", steady: "↔ 等吊貨回穩", ready: "✓ 平穩入港" },
  en: { lift: "↑ Ease descent", slow: "− Slow approach", steady: "↔ Steady the load", ready: "✓ Gentle approach" }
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
  ringVisits = new Set();
  skimVisits = new Set();
  skimCandidates = new Set();
  ringChain = 0;
  ringWindow = 0;
  windVector = new THREE.Vector3();
  windArrow = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 3.8, 1), 4.5, 0x73edee, 1.3, 0.9);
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
    this.root.add(this.windArrow);
    this.windArrow.visible = false;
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
    this.ringVisits.clear();
    this.skimVisits.clear();
    this.skimCandidates.clear();
    this.ringChain = 0;
    this.ringWindow = 0;
    this.updraftCooldown = 0;
    this.windArrow.visible = false;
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
    this.ringWindow = Math.max(0, this.ringWindow - dt);
    if (!this.ringWindow) this.ringChain = 0;
    this.windVector.set(0, 0, 0);
    let recovered = false;
    if (input.recoverPressed) {
      this.skimCandidates.clear();
      this.ringChain = this.ringWindow = 0;
      this.recoverToSafePoint();
      recovered = true;
    }
    const turboBonus = loadout === "turbo" ? 1.3 : 1;
    const cushionBonus = loadout === "cushion" ? 1.25 : 1;
    const windTokenMult = (windBoostActive ? 1.25 : 1) * (1 + Math.min(3, this.ringChain) * 0.10);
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
        this.windVector.addScaledVector(wz.dir, wz.strength);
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
        this.windVector.addScaledVector(cw.dir, cw.strength * falloff);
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
          this.windVector.addScaledVector(fg.pushDir, fg.strength);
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
        const gustX = Math.sin(sc.phase + this.pos.z * 0.1) * 9.5;
        const gustZ = Math.cos(sc.phase + this.pos.x * 0.1) * 9.5;
        this.vel.x += gustX * dt;
        this.vel.z += gustZ * dt;
        this.windVector.x += gustX;
        this.windVector.z += gustZ;
        this.vel.y += Math.sin(this.pos.x * 0.25) * 4 * dt;
      }
    }
    let hitUpdraftRing = false;
    let skimUpdraftRing = false;
    for (const ur of env.updraftRings) {
      const offset = this.pos.distanceTo(ur.center);
      if (offset <= ur.radius) this.skimCandidates.delete(ur);
      if (offset > ur.radius + 2.6 && this.skimCandidates.delete(ur) && !this.ringVisits.has(ur)) {
        this.skimVisits.add(ur);
        skimUpdraftRing = true;
      }
      if (!ur.active) continue;
      if (offset <= ur.radius && this.updraftCooldown <= 0 && !this.ringVisits.has(ur)) {
        this.ringVisits.add(ur);
        this.ringChain = Math.min(4, this.ringChain + 1);
        this.ringWindow = 10;
        hitUpdraftRing = true;
        inWind = true;
        inShortcutWind = true;
        this.vel.addScaledVector(ur.dir, 20 + 3 * this.ringChain);
        this.boostEnergy = Math.min(100, this.boostEnergy + 25);
        this.updraftCooldown = 0.7;
      }
      if (offset <= ur.radius + 2.6 && offset > ur.radius && this.speed >= 10 &&
          !this.ringVisits.has(ur) && !this.skimVisits.has(ur)) {
        this.skimCandidates.add(ur);
      }
    }
    this.windArrow.visible = this.windVector.lengthSq() > 0.8;
    if (this.windArrow.visible) {
      this.windVector.applyAxisAngle(new THREE.Vector3(0, 1, 0), -this.yaw).normalize();
      this.windArrow.setDirection(this.windVector);
    }
    let inRain = false;
    for (const rc of env.rainClouds) {
      const horiz = Math.hypot(this.pos.x - rc.center.x, this.pos.z - rc.center.z);
      if (horiz < rc.radius && this.pos.y < rc.center.y + 7 && this.pos.y > rc.center.y - 16) {
        inRain = true;
      }
    }
    let autoStabilizing = false;
    if (activeDockPos && !manualDock(env.dockMode, carryingRule)) {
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
      this.skimCandidates.clear();
      this.ringChain = this.ringWindow = 0;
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
      skimUpdraftRing,
      ringChain: this.ringChain,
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
    this.windArrow.visible = false;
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
  timeTrialHint = document.getElementById("time-trial-hint");
  altitude = document.getElementById("altitude-readout");
  altitudeNeedle = document.getElementById("altitude-needle");
  altitudeValue = document.getElementById("altitude-value");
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
  hudApproach = document.getElementById("hud-approach");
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
    this.timeTrialHint.hidden = save.timeTrialUnlocked;
    this.timeTrialHint.textContent = flightCopy[this.lang].lock;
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
    const conditions = flightCopy[this.lang].weather;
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
      btn.title = routeWeather[rg].map((w) => conditions[w]).join(" • ");
      btn.innerHTML = `${icon}<span>${s.routes[rg]}<small class="route-weather">${btn.title}</small></span>${tagHtml}`;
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
    if (params.ringChain > 1) chips.push(`<span class="buff-chip">${UI_SVG.wind}${flightCopy[this.lang].chain} ×${params.ringChain}</span>`);
    this.hudBuffs.innerHTML = chips.join("");
    const y = -Math.round(params.deltaY);
    this.altitude.style.setProperty("--needle", `${(50 - Math.max(-30, Math.min(30, y)) / 30 * 46).toFixed(1)}%`);
    this.altitude.classList.toggle("aligned", Math.abs(y) <= 2);
    this.altitude.hidden = params.targetKind === "none";
    this.altitudeValue.textContent = y === 0 ? "±0 m" : `${y > 0 ? "+" : "−"}${Math.abs(y)} m`;
    this.altitude.setAttribute("aria-label", `${flightCopy[this.lang].altitude}: ${this.altitudeValue.textContent}`);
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
    if (this.hudApproach.dataset.cue !== params.approachCue || this.hudApproach.lang !== this.lang) {
      this.hudApproach.dataset.cue = params.approachCue;
      this.hudApproach.lang = this.lang;
      this.hudApproach.textContent = (APPROACH_LABELS[this.lang] ?? APPROACH_LABELS["zh-TW"])[params.approachCue] ?? (params.approachCue === "manual" ? flightCopy[this.lang].turn : "");
      this.hudApproach.hidden = !params.approachCue;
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
  ringDefs.forEach((rd, index) => {
    const { group: rMesh, ringMat } = createUpdraftRingGroup();
    rMesh.position.set(...rd.center);
    group.add(rMesh);
    updraftRings.push({
      chainLane: index < 4,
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
    ur.active = ur.chainLane || cycle < 0.68;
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
        hazards: this.world.hazards,
        dockMode: this.mode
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
      if (cur) cur.usedShortcut = true;
      this.audio.playSfx("boost", 0.72);
      this.hud.showToast(res.ringChain > 1 ? `${flightCopy[this.lang].chain} ×${res.ringChain}` : s.toasts.updraftBoost, 1.8, "wind");
    } else if (res.skimUpdraftRing) {
      this.score += 45;
      this.totalBonus += 45;
      this.audio.playSfx("pickup", 0.58);
      this.hud.showToast(`${flightCopy[this.lang].skim} +45`, 1.8, "sparkle");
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
      const hardTimedApproach = this.mode === "timetrial" && target.kind !== "pickup" &&
        (res.approachSpeed > 9.5 || Math.abs(this.flight.pos.y - target.pos.y) > 3.5 || Math.abs(res.verticalSpeed) > 3.2);
      if (dist < 7.4 && !hardTimedApproach) {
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
          const approachIssue = fragileApproachIssue(cur.def.rule, res.approachSpeed, res.verticalSpeed, res.slingSwingMag);
          if (cur.def.rule === "fragile_glass" && approachIssue !== "ready") {
            const glassPenalty = Math.round(18 * cushionScale);
            cur.condition = Math.max(25, cur.condition - glassPenalty);
            this.hud.showToast(s.toasts.glassFastApproach, 1.8, "warn");
          }
          let clockBonus = 0;
          if (cur.def.rule === "fragile_clocks") {
            const hardLanding = approachIssue !== "ready";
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
    const contract = this.getCurrentContract();
    const distMeters = this.flight.pos.distanceTo(nextTarget.pos);
    const approachCue = nextTarget.kind === "delivery" && distMeters < 40
      ? fragileApproachIssue(contract?.def.rule, this.flight.vel.length(), this.flight.vel.y, Math.hypot(this.flight.slingAngleX, this.flight.slingAngleZ))
      : "";
    const haloMaterial = this.world.deliveryMarker.getObjectByName("BeaconHalo")?.material;
    if (haloMaterial) {
      const color = !approachCue ? 3598036 : approachCue === "ready" ? 0x6feeaa : 0xffbd64;
      haloMaterial.color.setHex(color);
      haloMaterial.emissive.setHex(color);
    }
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
      distMeters,
      approachCue: approachCue || (this.mode === "timetrial" && nextTarget.kind !== "pickup" && distMeters < 26 ? "manual" : ""),
      ringChain: res?.ringChain ?? 0,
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

