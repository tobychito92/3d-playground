// Campaign data: by hand encounter composition; letters are unit keys, not difficulty multipliers.
const KEY = {s:"spearman", j:"slime", g:"golem", h:"shield", p:"split_slime", r:"raider", d:"scout", m:"medic", b:"boss",t:"war_drummer",u:"tunnel_miner"};
export const SPECIALISTS = {
  war_drummer:{habit:"drum",mesh:"medic",hp:3,speed:.46,radius:.56,color:0xf6be68},
  tunnel_miner:{habit:"burrow",mesh:"raider",hp:3,speed:.53,radius:.54,color:0x9e779f},
  mist_sentinel:{habit:"breach",mesh:"raider", hp:3, speed:.45, radius:.56, color:0xb5e2d8},
  bamboo_ambusher:{habit:"leap",mesh:"scout",hp:2,speed:.65,radius:.49,color:0xb7f05d},
  tide_crab:{habit:"shell",mesh:"raider",hp:4,speed:.44,radius:.60,color:0xffb47a},
  forge_carrier:{habit:"forge",mesh:"medic",hp:4,speed:.48,radius:.59,color:0xff795c},
  frost_wisp:{habit:"chill",mesh:"scout",hp:2,speed:.56,radius:.51,color:0x9ce7ff},
  moon_divider:{habit:"moon",mesh:"raider",hp:3,speed:.45,radius:.57,color:0xf5a2e9},
  silk_mender:{habit:"stitch",mesh:"medic",hp:3,speed:.5,radius:.54,color:0xecc47e},
  crystal_reflector:{habit:"reflect",mesh:"raider",hp:4,speed:.4,radius:.62,color:0xe07dff},
  storm_runner:{habit:"surge",mesh:"scout",hp:3,speed:.59,radius:.49,color:0xffe379},
  jade_guard:{habit:"formation",mesh:"raider",hp:5,speed:.42,radius:.61,color:0x90f0a8},
  citadel_acolyte:{habit:"ward",mesh:"medic",hp:4,speed:.52,radius:.57,color:0xb5ddff},
};
const PROFILES=[
  ["mistvale_outpost","霧谷前哨","Mistvale Outpost","mist_sentinel","霧谷哨兵突破會扣兩心。","A Mist Sentinel costs two hearts if it breaches."],
  ["bamboo_grove","竹影林","Bamboo Grove","bamboo_ambusher","竹影伏兵跳越低空彈珠，等佢落地。","Bamboo ambushers leap over low shots. Catch them on landing."],
  ["drowned_docks","沉船碼頭","Drowned Docks","tide_crab","潮蟹縮入硬殼嗰陣，等佢探頭或用破甲稜鏡。","Wait for tide crabs to leave their shells, or use a Prism."],
  ["ember_forge","熔火鍛坊","Ember Forge","forge_carrier","熔爐搬運兵唔怕熔岩槽。","Forge carriers ignore lava damage."],
  ["frost_monastery","霜鐘寺","Frost Monastery","frost_wisp","霜靈被擊中會拖慢彈珠。","Frost wisps chill the marble that hits them."],
  ["moon_shrine","月輪神社","Moon Shrine","moon_divider","月影怪會分成兩個快速小怪。","Moon doubles split into two fast minions."],
  ["silk_caravan","絲路驛站","Silk Caravan","silk_mender","絲匠會幫附近受傷嘅敵人補血，先擊倒佢。","Silk menders patch nearby wounded foes. Prioritize them."],
  ["crystal_cavern","晶簇深窟","Crystal Cavern","crystal_reflector","晶甲獸會強力反彈低速波；用高速波或稜鏡打穿。","Crystal backs reflect slow shots. Use high speed or a Prism."],
  ["storm_observatory","雷塔天文台","Storm Observatory","storm_runner","雷行兵會連續提速；霜燈可拖慢衝刺。","Storm runners chain dashes. Frost Lanterns slow the rush."],
  ["jade_palace","碧玉宮","Jade Palace","jade_guard","玉衛會保護附近護甲較薄嘅同伴。","Jade guards shield nearby weaker allies. Break the formation."],
  ["shattered_citadel","破碎王城","Shattered Citadel","citadel_acolyte","王城祭衛會替隊長重鑄一層護甲。","Citadel acolytes rebuild one captain armor plate."],
];
const WAVE_LABELS_ZH=["踏入關口","第一梯隊","兩翼交鋒","交錯陣線","機關試煉","守住中線","壓境","精銳突擊","終局"];
const WAVE_LABELS_EN=["The Approach","Vanguard","Flanking Clash","Crossfire","Contraption Trial","Hold the Center","Closing Ranks","Elite Push","Final Stand"];
// "/" separates timed squads. Letters encode distinct units; x is the world's specialist.
const ENCOUNTERS=[
 ["ss/j","jjj/s","hsh/xs","pjp/rj","hss/xhj/j","gjg/dj/ss","rhdrp/xj/ss","sgds/xhj/jj","xhbx/mx/hjr"],
 ["xjs/jx","xxj/rx","rjx/sx/j","xjhr/jx/r","xpjx/xx/rd","gdxx/rx/jx","xghxr/dx/xx","pxhxp/xx/dj","xdbjx/rx/xpj"],
 ["xjx/xx","jxs/xhx","xhx/jx/x","jpxj/xhx/d","xxhd/jxx/hr","pxxp/hx/xj","ghxx/hx/xmj","xrjpg/xx/hhx","xhbjx/xhx/xhj"],
 ["xgs/gx","xgx/gxx","xgjs/gx/ts","gxgx/xxt/hs","pxgj/xxg/tj","xxhd/ggx/xr","ggxx/xht/gxd","hxgdx/tgx/gxx","xgbgx/xxht/gxd"],
 ["xjx/xdx","hxx/xxx","xjjx/xrd/jx","xrjx/xxh/dx","xghx/dxx/gx","pxdx/xht/jdx","xhhdx/xrd/jxx","jxgjx/xxh/dxr","xhbpx/xxxh/dxrx"],
 ["xsxp/xxj","pxj/xpxx","xxrx/pux/px","jxhx/xpx/uxx","pxxp/xux/prx","dxjrx/pxu/xpx","xhghx/upx/pxrx","pxrxp/xxu/xppx","xpbpx/pxux/xpxp"],
 ["xsxt/hxj","xhjx/htx/rs","xgjx/hxt/gx","xhxg/txh/rgx","xpdj/xhg/xmt","ghxx/txx/ghx","mxhxr/txhg/xrdx","xghgx/xmht/gxhj","xhbgx/mxtx/hxgx"],
 ["xxgx/uhx","xgxh/uxx/gx","pjxx/xug/hxx","gxgxx/xxu/hx","xhhx/xgux/xxh","xdpx/gxxu/xgxx","xggxr/xuhx/xghx","xhxgx/gxux/xxgxx","xgbhx/uuxx/xgxhx"],
 ["xdrx/dxx/r","xdxx/dxx/rd","rdxx/xxd/xtx","xjdxx/dxrx/dx","xrxrx/dxxt/xxx","dxxpx/xdrx/xxt","rxhxd/xxdx/rxdx","xgxdr/tddx/xxrxd","xdbxr/xxtdx/drxxx"],
 ["xsxh/hxgt/x","xshxx/gxh/xt","xhgxx/hxtx/xg","xhjxx/xhgm/xxt","xxhpx/gxht/hxx","rxhxx/gxht/uxgx","xmhxx/txhxx/xghx","xgxhx/hmxtx/xgxuh","xhbmx/gxtxx/xgxhx"],
 ["xhxgt/pxdx/xx","xpdxu/xhxt/gxx","xmgxx/hgxut/dxx","hxrgx/dxxtu/xgh","dxxgx/thgx/hxxu","xhpxr/xgtxx/hxgu","xhgxd/xthux/gxhxx","xgmpx/txhxu/xgdhx","xhbxx/gxthx/uxgxx/xhx"]
];
const TACTICS=[
 // zh/en label, stagger seconds, group lane orders, speed multiplier, shot interval, ammo cap
 ["前後梯隊","Follow-up ranks",4.1,[[1,3,2,0,4],[2,1,3,0,4],[0,4,2,3,1]],1.04,.34,7],
 ["兩翼伏擊","Pincer ambush",2.5,[[0,4,1,3,2],[4,0,3,1,2],[1,3,0,4,2]],1.08,.37,7],
 ["沿岸縱隊","Shoreline columns",3.6,[[0,1,0,1,2],[4,3,4,3,2],[2,2,1,3,4]],1.12,.40,7],
 ["重甲壓線","Armored push",3.1,[[1,2,3,0,4],[2,1,3,0,4],[2,0,4,1,3]],1.16,.43,7],
 ["疏陣冰潮","Wide frost surge",2.9,[[4,0,2,1,3],[1,3,4,0,2],[3,1,2,4,0]],1.20,.46,7],
 ["分裂包抄","Splitting encirclement",2.8,[[1,3,1,3,2],[0,4,2,1,3],[4,2,0,3,1]],1.23,.47,7],
 ["補給護送","Support convoy",2.65,[[2,1,3,2,0],[1,2,3,1,4],[3,2,1,3,0]],1.25,.49,7],
 ["晶甲封道","Crystal choke",2.6,[[1,2,3,1,3],[3,1,2,4,0],[0,2,4,0,4]],1.27,.51,7],
 ["疾風連襲","Rapid relay",1.65,[[0,4,2,1,3],[3,1,0,4,2],[4,2,0,3,1]],1.28,.52,8],
 ["盾陣換線","Rotating shield wall",2.35,[[0,1,2,3,4],[4,3,2,1,0],[1,3,2,0,4]],1.31,.55,8],
 ["四面合圍","Four-squad siege",1.95,[[0,4,1,3,2],[2,1,3,2,4],[4,0,3,1,2],[2,3,1,4,0]],1.34,.58,8]
];
export function makeChapters() {
 return PROFILES.map(([id,nameZh,nameEn,signature,cueZh,cueEn],ci)=>{
  const [patternZh,patternEn,gap,laneSets,speed,interval,ammo]=TACTICS[ci];
  return {index:ci,id,nameZh,nameEn,signature,cueZh,cueEn,patternZh,patternEn,difficulty:ci+1,speed,interval,ammo,
   stages:ENCOUNTERS[ci].map((wave,wi)=>{
    const spawns=wave.split("/").flatMap((squad,gi)=>{
     const squadLanes=laneSets[(gi+Math.floor(wi/3))%laneSets.length];
     const at=gi===0?0:Math.round((gi*gap+((wi*11+gi*7+ci*3)%5)*.13)*100)/100;
     return [...squad].map((key,si)=>({
      kind:key==="x"?signature:KEY[key],at,
      col:key==="b"?2:(wi%3===2 ? 4-squadLanes[si]:squadLanes[si]),
      zOffset:key==="b"?-7.4:-6.0-((si*2+wi+ci+gi)%5)*.41
     }));
    });
    return {index:wi,nameZh:(wi+1)+"・"+WAVE_LABELS_ZH[wi],nameEn:(wi+1)+" · "+WAVE_LABELS_EN[wi],
     cueZh:patternZh+"： "+(wi===8?"隊長來襲！":"")+cueZh,
     cueEn:patternEn+": "+(wi===8?"Captain incoming! ":"")+cueEn,spawns};
   })};
 });
}
export function chapterDrafts(chapterIndex, wave, baseline) {
  if(chapterIndex===0&&wave<7)return baseline(wave);
  const toolkit=[
    ["prism","frost","rail"],["frost","rail","wind"],["prism","ramp","bumper"],
    ["rail","frost","bumper"],["frost","rail","ramp"],["rail","prism","portal"],
    ["prism","frost","wind"],["prism","rail","ramp"],["frost","rail","wind"],
    ["prism","ramp","rail"],["prism","frost","rail"]
  ][chapterIndex];
  if(wave===1||wave===5||wave===7)return toolkit.slice();
  return [...new Set([...baseline((wave+chapterIndex)%7),...toolkit])].slice(0,3);
}
