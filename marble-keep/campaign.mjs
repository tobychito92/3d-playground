// Campaign data: by hand encounter composition; letters are unit keys, not difficulty multipliers.
const KEY = {s:"spearman", j:"slime", g:"golem", h:"shield", p:"split_slime", r:"raider", d:"scout", m:"medic", b:"boss"};
export const SPECIALISTS = {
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
  ["mistvale_outpost","霧谷前哨","Mistvale Outpost","mist_sentinel","霧谷哨兵突破會扣兩心。","A Mist Sentinel costs two hearts if it breaches.",["ss","jjj","hsh","pjp","hssh","gjg","rhdrp","sbds","xhbxm"]],
  ["bamboo_grove","竹影林","Bamboo Grove","bamboo_ambusher","竹影伏兵跳越低空彈珠，等佢落地。","Bamboo ambushers leap over low shots. Catch them on landing.",["xjs","jxxj","rjx","xjhr","xpjx","gdxx","xghxr","pxhxp","xdbjx"]],
  ["drowned_docks","沉船碼頭","Drowned Docks","tide_crab","潮蟹縮入硬殼嗰陣，等佢探頭或用破甲稜鏡。","Wait for tide crabs to leave their shells, or use a Prism.",["xx","jxs","xhx","jpxj","xxhd","pxxp","ghxx","xrjpg","xhbjx"]],
  ["ember_forge","熔火鍛坊","Ember Forge","forge_carrier","熔爐搬運兵唔怕熔岩槽。","Forge carriers ignore lava damage.",["xs","xgx","xgjs","gxgx","pxgj","xxhd","ggxx","hxgdx","xgbgx"]],
  ["frost_monastery","霜鐘寺","Frost Monastery","frost_wisp","霜靈被擊中會拖慢彈珠。","Frost wisps chill the marble that hits them.",["xjx","hxx","xjjx","xrjx","xghx","pxdx","xhhdx","jxgjx","xhbpx"]],
  ["moon_shrine","月輪神社","Moon Shrine","moon_divider","月影怪會分成兩個快速小怪。","Moon doubles split into two fast minions.",["xsx","pxj","xxrx","jxhx","pxxp","dxjrx","xhghx","pxrxp","xpbpx"]],
  ["silk_caravan","絲路驛站","Silk Caravan","silk_mender","絲匠會幫附近受傷嘅敵人補血，先擊倒佢。","Silk menders patch nearby wounded foes. Prioritize them.",["xsx","xhj","xgjx","xhxg","xpdj","ghxx","mxhxr","xghgx","xhbgx"]],
  ["crystal_cavern","晶簇深窟","Crystal Cavern","crystal_reflector","晶甲獸會強力反彈低速波；用高速波或稜鏡打穿。","Crystal backs reflect slow shots. Use high speed or a Prism.",["xx","xgx","pjxx","gxgx","xhhx","xdpx","xggxr","xhxgx","xgbhx"]],
  ["storm_observatory","雷塔天文台","Storm Observatory","storm_runner","雷行兵會連續提速；霜燈可拖慢衝刺。","Storm runners chain dashes. Frost Lanterns slow the rush.",["xdr","xdx","rdxx","xjdx","xrxr","dxxp","rxhxd","xgxdr","xdbxr"]],
  ["jade_palace","碧玉宮","Jade Palace","jade_guard","玉衛會保護附近護甲較薄嘅同伴。","Jade guards shield nearby weaker allies. Break the formation.",["xsx","xshx","xhg","xhjx","xxhp","rxhx","xmhxx","xgxhx","xhbmx"]],
  ["shattered_citadel","破碎王城","Shattered Citadel","citadel_acolyte","王城祭衛會替隊長重鑄一層護甲。","Citadel acolytes rebuild one captain armor plate.",["xhx","xpdx","xmgx","hxrg","dxxg","xhpxr","xhgxd","xgmpx","xhbxx"]],
];
const WAVE_LABELS_ZH=["踏入關口","第一梯隊","兩翼交鋒","交錯陣線","機關試煉","守住中線","壓境","精銳突擊","終局"];
const WAVE_LABELS_EN=["The Approach","Vanguard","Flanking Clash","Crossfire","Contraption Trial","Hold the Center","Closing Ranks","Elite Push","Final Stand"];
const PAIRINGS=[[1,3],[0,2,4],[0,1,3,4],[0,1,2,3,4]];
export function makeChapters(legacy) {
  return PROFILES.map(([id,nameZh,nameEn,signature,cueZh,cueEn,compositions], ci)=>({
    index:ci,id,nameZh,nameEn,signature,cueZh,cueEn,
    stages:compositions.map((word,wi)=>{
      if(ci===0&&wi<8)return legacy[wi];
      const  lanes=PAIRINGS[word.length-2];
      return {
        index:wi,
        nameZh:String(wi+1)+"・"+WAVE_LABELS_ZH[wi],
        nameEn:String(wi+1)+" · "+WAVE_LABELS_EN[wi],
        cueZh:wi===8?"破甲隊長來襲！"+cueZh:cueZh,
        cueEn:wi===8?"Captain incoming! "+cueEn:cueEn,
        spawns:[...word].map((key,si)=>({
          kind:key==="x"?signature:KEY[key],
          col:ci%2===0?lanes[si]:4-lanes[si],
          zOffset:key==="b"?-6.8:-5.2-((ci*2+wi*3+si*5)%6)*.46,
        }))
      };
    })
  }));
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
