export const MARBLE_ELEMENTS=Object.freeze({
  plain:{icon:"●",zh:"普通",en:"Classic",tipZh:"無限使用，平衡彈道",tipEn:"Unlimited, balanced shots",color:0x7df9eb,glow:0x26b8ad,speed:1},
  ember:{icon:"♨",zh:"烈焰珠",en:"Ember",tipZh:"點燃敵人，兩段灼傷亦能削甲",tipEn:"Burns twice and chips armor",color:0xffa048,glow:0xf04722,speed:1},
  storm:{icon:"ϟ",zh:"雷霆珠",en:"Storm",tipZh:"跳電去附近另一名敵人",tipEn:"Chains to a nearby enemy",color:0xd2abff,glow:0x7954ef,speed:1},
  split:{icon:"✣",zh:"雙星珠",en:"Split",tipZh:"首擊散出兩粒短命碎珠",tipEn:"First hit scatters two short-lived shards",color:0x97f5cb,glow:0x2fea87,speed:1},
  frost:{icon:"❄",zh:"冰霜珠",en:"Frost",tipZh:"凍住再打會碎冰",tipEn:"Freeze, then shatter",color:0x99eaff,glow:0x37baee,speed:1},
  void:{icon:"◉",zh:"空間珠",en:"Rift",tipZh:"擊中開漩渦，穿門複製",tipEn:"Impact vortex and portal echo",color:0xe1aeff,glow:0xa438e9,speed:1},
  crit:{icon:"♦",zh:"暴擊珠",en:"Ricochet",tipZh:"高速或反彈後暴擊",tipEn:"Critical after speed or banks",color:0xffde91,glow:0xf0a125,speed:1.07},
  iron:{icon:"◆",zh:"沉鐵珠",en:"Iron",tipZh:"速度較慢，一擊額外破甲",tipEn:"Slower, with an extra armor break",color:0xf1dac0,glow:0xffb870,speed:.84}
});
export const ELEMENT_KEYS=Object.freeze(Object.keys(MARBLE_ELEMENTS));
export function elementalStock(wave, chapter=0, duel=false) {
  if(duel) return {ember:0,storm:0,split:0,iron:0};
  return {ember:wave>0||chapter>=3?2:1,storm:wave>0||chapter>=3?2:1,
    split:wave>=2||chapter>=4?1:0,iron:wave>=3||chapter>=4?1:0};
}
export function chainTargets(enemies, source, limit=1, range=3.25) {
  const visited=new Set([source.id]), hits=[];
  let from=source;
  for(let n=0;n<limit;n++){
    let best=null,dist=range;
    for(const e of enemies){
      if(!e.alive||visited.has(e.id)||e.warded||e.war?.ability==="float"&&e.skillActive>0)continue;
      const d=Math.hypot(e.x-from.x,e.z-from.z);
      if(d<dist||d===dist&&best&&e.id<best.id){best=e;dist=d;}
    }
    if(!best)break;
    visited.add(best.id);hits.push([from,best]);from=best;
  }
  return hits;
}
export function resonancePartner(devices, source, tileToWorld, rotationToDir) {
  if(!source||!["wind","rail","ramp"].includes(source.kind))return null;
  const isRamp=source.kind==="ramp";
  const origin=tileToWorld(source.col,source.row);
  for(const other of devices){
    if(!other||other.id===source.id||(isRamp?!["wind","rail"].includes(other.kind):other.kind!=="ramp"))continue;
    const dest=tileToWorld(other.col,other.row);
    const boost=isRamp?other:source,ramp=isRamp?source:other;
    const dir=rotationToDir(boost.rotation),rampDir=rotationToDir(ramp.rotation);
    const dx=(dest.x-origin.x)*(isRamp?-1:1),dz=(dest.z-origin.z)*(isRamp?-1:1);
    const along=dx*dir.x+dz*dir.z,side=Math.abs(-dx*dir.z+dz*dir.x);
    if(along>1.35&&along<4.85&&side<.62&&dir.x*rampDir.x+dir.z*rampDir.z>.72)return other;
  }
  return null;
}
