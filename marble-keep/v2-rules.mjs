const w=(id,zh,en,color,weather,region,rule)=>Object.freeze({id,zh,en,color,weather,region,rule});
export const WORLDS=Object.freeze([
 w("carpentry","木工前哨 · 破甲可修城","Carpentry · break armor to repair",0xffc978,"motes","grove",null),
 w("bamboo","破竹引伏兵 · 斜射削竹","Bamboo ambush · bank through reeds",0xa5ee62,"leaves","grove",[-2.24,-3.2,1.35]),
 w("tide","潮水橫推 · 睇浪轉線","Tide · time your cross-current",0x72d9ed,"rain","water",[0,-3.1,4.7]),
 w("forge","熔爐噴發 · 熱槽冷卻前停火","Forge flare · vents overheat",0xff7848,"embers","forge",[2,-3,1.65]),
 w("frost","冰面滑行 · 霜區可凍敵","Ice floor · freezes enemy lanes",0xb5edff,"snow","ice",[0,-2.9,3.1]),
 w("moon","月環 · 低重力增長跳躍","Moon ring · float over enemies",0xc7a0ff,"motes","shrine",[0,-3.65,3.35]),
 w("silk","絲網 · 蓄力穿行","Silk drag · charge through",0xf2c278,"dust","shrine",[-2,0,1.75]),
 w("crystal","晶壁 · 高速反彈","Crystal wall · speed banks",0xdc9eff,"motes","ice",[3.1,-6,2.1]),
 w("storm","雷雲 · 交替吹往兩翼","Storm gust · alternating flanks",0xffe483,"rain","forge",[0,-3,4.6]),
 w("jade","玉磚 · 斜彈擊散盾陣","Jade tiles · angle through shields",0x8ff0af,"leaves","shrine",[0,-3,2.25]),
 w("rift","裂縫 · 波珠順勢拉向後場","Rift · drag toward the ridge",0xedadff,"motes","forge",[0,-6,2.3]),
 w("canopy","樹冠斜坡 · 外線加速","Canopy slope · accelerate out wide",0xaede7c,"leaves","grove",[3,-2,2]),
 w("coral","珊瑚回潮 · 靠邊先會轉向","Coral eddy · banks curl near the edge",0xffa2a1,"rain","water",[3.8,-3.9,1.85]),
 w("piston","活塞地帶 · 單側周期推動","Piston belt · timed side thrust",0xffb163,"embers","forge",[-2.2,-3.5,2.3]),
 w("glacier","高山冰坡 · 下坡加速","Glacier · downhill speed",0xc4eeff,"snow","ice",[0,0,3]),
 w("orchard","落葉帶 · 內線珠較易控","Orchard drift · calm inside line",0xf6a44c,"leaves","grove",[0,-3.5,3.1]),
 w("caldera","熱氣口 · 氣流抬起低珠","Caldera vent · lifts low shots",0xff6549,"embers","forge",[-2.25,-4.2,1.25]),
 w("crypt","浮沙 · 低速黏、快珠穿","Quicksand · slows soft shots",0xf0a472,"dust","shrine",[0,-1.55,2.2]),
 w("astral","星流 · 引珠環繞雙翼","Astral orbit · curves toward flanks",0xbb98ff,"motes","shrine",[0,-4.6,3.15]),
 w("phoenix","鳳凰熱潮 · 對準灰燼核心","Phoenix updraft · aim for the ember core",0xff9947,"embers","forge",[0,-4.05,2.15])
]);
export const MODES=Object.freeze({
 campaign:["戰役","Campaign"],daily:["每日","Daily"],endless:["無盡","Endless"],
 rush:["首領","Boss Rush"],coop:["同機合作","Local Co-op"],sandbox:["機關工房","Sandbox"]
});
export const PATHS=Object.freeze({
 ember:{icon:"♨",label:["烈焰","Inferno"],pair:"lava",bonus:["火池與連爆","Burn pools & blasts"],color:0xff724d},
 storm:{icon:"ϟ",label:["雷電","Tempest"],pair:"rail",bonus:["連環閃電同麻痺","Chain shocks & stun"],color:0xb6a3ff},
 frost:{icon:"❄",label:["冰霜","Glacier"],pair:"frost",bonus:["凍結再碎冰","Freeze then shatter"],color:0x91edff},
 void:{icon:"◉",label:["空間","Rift"],pair:"portal",bonus:["傳送複製同漩渦","Portal echoes & vortex"],color:0xe6aeff},
 crit:{icon:"◆",label:["暴擊","Ricochet"],pair:"bumper",bonus:["高速或反彈後暴擊","Fast & bank criticals"],color:0xffd884},
 split:{icon:"✣",label:["分裂","Splitter"],pair:"prism",bonus:["散射與二次分裂","Scatter & chain splits"],color:0x91ffc5}
});
export const RARITIES=[["普通","Common","#a9e8bf"],["稀有","Rare","#9bc4ff"],["傳奇","Legendary","#ffe39b"]];
export const SKINS=Object.freeze([
 {id:"original",name:["青玉","Jade"],color:0x7df9eb,gate:0x2cc5a2,need:0},
 {id:"amber",name:["琥珀王城","Amber Keep"],color:0xffda80,gate:0xffbf58,need:3},
 {id:"moon",name:["月影城","Moonlit Citadel"],color:0xcbadff,gate:0xad84ff,need:9},
 {id:"dawn",name:["破曉城","Dawnbreak Keep"],color:0xff9989,gate:0xf6857a,need:20},
]);
export const ACHIEVEMENTS=Object.freeze([
 ["first","首勝","First clear"],["perfect","滴水不漏","Perfect defense"],["combo","十連擊","Ten-hit chain"],["boss","破陣","Boss breaker"],
 ["phoenix","熄滅鳳凰","Phoenix defeated"],["device","機關師","Tinkerer"],["daily","每日試煉","Daily victor"],["endless","持久守城","Endless VIII"],
 ["rush","首領獵人","Rush victor"],["coop","一齊守城","Co-op clear"],["all","二十城","All twenty keeps"],["ultimate","守城爆發","Siege Burst"]
]);
export function seedHash(v){let h=2166136261;for(const c of String(v))h=Math.imul(h^c.codePointAt(0),16777619);return h>>>0;}
export function dailySpec(day=new Date().toISOString().slice(0,10)){
 const seed=seedHash(day), keys=Object.keys(PATHS);
 return {day,seed,chapter:seed%20,path:keys[(seed>>>8)%keys.length]};
}
export function draftReward(seed,ch,wave,kind,pick,rank={}){
 const paths=Object.keys(PATHS), matched=paths.find(k=>PATHS[k].pair===kind);
 const h=seedHash([seed,ch,wave,kind,pick].join('/'));
 const path=matched||paths[h%paths.length],rarity=(wave>=5&&h%5===0)?2:(wave>=2&&h%3===0)?1:0;
 const next=Math.min(9,(rank[path]||0)+1+(rarity===2?1:0));
 return {path,rarity,next,tier:next>=5?3:next>=3?2:1};
}
export function starsFor(lives,max){return lives===max?3:lives>=Math.ceil(max*.6)?2:1;}
export function readProfile(raw){
 let p;try{p=typeof raw==="string"?JSON.parse(raw):raw;}catch{}
 const stars={},records={},unlocks=new Set(),seen=new Set();p=p&&typeof p==="object"?p:{};
 for(const [k,v] of Object.entries(p.stars||{}))if(/^\d{1,2}$/.test(k)&&+k<20&&Number.isInteger(v)&&v>=1&&v<=3)stars[k]=v;
 for(const [k,v] of Object.entries(p.records||{}).slice(-70))if(/^(daily:\d{4}-\d\d-\d\d|endless|rush|coop)$/.test(k)&&Number.isFinite(v)&&v>=0)records[k]=v;
 for(const k of Array.isArray(p.unlocks)?p.unlocks:[])if(ACHIEVEMENTS.some(a=>a[0]===k))unlocks.add(k);
 for(const k of Array.isArray(p.seen)?p.seen:[])if(typeof k==="string"&&/^[a-z_]{1,36}$/.test(k)&&seen.size<160)seen.add(k);
 const budget=Object.values(stars).reduce((n,v)=>n+v,0);
 return {stars,records,unlocks,seen,skin:SKINS.find(s=>s.id===p.skin&&s.need<=budget)?.id||"original",checkpoint:p.checkpoint||null};
}
export const saveProfile=p=>JSON.stringify({...p,unlocks:[...p.unlocks],seen:[...p.seen]});
export function variantWave(mode,chapter,n,chapters,seed){
 if(mode==="sandbox")return {spawns:[],nameZh:"機關工房",nameEn:"Sandbox",cueZh:"試擺機關",cueEn:"Build and test"};
 const set=chapters[chapter],base=set.stages[n%set.stages.length];
 if(mode==="daily"){
   const flip=(seed>>>n)&1,cycle=(seed>>>5)%5;
   return {...base,spawns:base.spawns.map(s=>({...s,col:s.kind==="boss"||s.kind==="black_captain"?2:((flip?4-s.col:s.col)+cycle)%5}))};
 }
 if(mode==="endless"){
   const rank=Math.floor(n/9),extra=Math.min(8,rank+Math.floor(n%9/3)),h=seedHash(seed+"/"+n);
   return {...base,nameZh:"無盡・"+(n+1),nameEn:"Endless · "+(n+1),
    spawns:[...base.spawns,...Array.from({length:extra},(_,i)=>({kind:base.spawns[(i*3+h)%base.spawns.length].kind,col:(h+i*3)%5,at:7+i*.67,zOffset:-7.5+(i%3)*.3}))].sort((a,b)=>a.at-b.at)};
 }
 if(mode==="rush"){
   const idx=[0,2,3,4,7,10,15,19][n], from=chapters[idx];
   if(!from)return base;
   const st=from.stages.at(-1),body=st.spawns.find(s=>s.kind==="boss"||s.kind==="black_captain");
   return {...st,nameZh:from.nameZh,nameEn:from.nameEn,styleChapter:idx,
     spawns:[{...(body||st.spawns[0]),kind:"boss",col:2,at:0,zOffset:-7.4,bossWorld:idx},...st.spawns.filter(s=>s!==body&&s.kind!=="boss"&&s.kind!=="black_captain").slice(0,4).map((s,i)=>({...s,at:3+i*1.12}))]};
 }
 return base;
}
export function bossSpec(ch){
 const h=1+Math.floor(ch/4),role=["ram","split","tide","forge","freeze","veil","heal","mirror","shock","ward","ward","root","tide","forge","freeze","heal","ram","veil","mirror","phoenix"][ch];
 const names={ram:["衝城巨將","Siege Colossus"],split:["雙影竹將","Bamboo Twins"],tide:["潮汐蟹王","Tidebreaker"],forge:["熔心鍛匠","Furnace Heart"],freeze:["霜鐘巨靈","Frostbell Titan"],veil:["月輪幻衛","Moonveil"],heal:["回春祭司","Lifeweaver"],mirror:["晶簇巨像","Crystal Mirror"],shock:["霹靂君主","Thunder Regent"],ward:["盾陣統領","Ward Marshal"],root:["千根守護者","Ancient Root"],phoenix:["浴火鳳凰","Phoenix Reborn"]};
 return {role,names:names[role],size:ch===19?1.52:1.30,armor:ch===19?3:Math.min(3,h),hp:5+h,color:WORLDS[ch].color,phases:ch===19?3:2};
}
export function stepWorldBall(world,m,dt,clock){
 const region=world?.rule;if(!region)return;
 const [x,z,r]=region,dx=m.x-x,dz=m.z-z;const k=Math.max(0,1-Math.hypot(dx,dz)/r);
 if(!k)return;
 switch(world.id){
 case "tide": m.vx+=Math.sin(clock*1.65)*13*k*dt;break;
 case "forge":if(Math.sin(clock*2.45)>.50)m.vz-=19*k*dt;break;
 case "frost":m.vx*=1+.46*k*dt;m.vz*=1+.46*k*dt;break;
 case "moon":if(m.hopY>.02)m.vy+=12*k*dt;break;
 case "silk":m.vx*=1-.52*k*dt;m.vz*=1-.52*k*dt;break;
 case "crystal":m.vx+=Math.sign(m.vx||-dx)*12*k*dt;break;
 case "storm":m.vx+=Math.sin(clock*4+dz)*20*k*dt;break;
 case "jade":m.vx+=dx*12*k*dt;break;
 case "rift":m.vz-=14*k*dt;break;
 case "canopy":m.vz-=Math.abs(dx)*18*k*dt;break;
 case "coral":m.vx-=dz*15*k*dt;m.vz+=dx*15*k*dt;break;
 case "piston":m.vx+=Math.sin(clock*3.2)>.32?20*k*dt:0;break;
 case "glacier":m.vz+=17*k*dt;break;
 case "orchard":m.vx*=1-.66*k*dt;break;
 case "caldera":case "phoenix":if(Math.sin(clock*(world.id==="phoenix"?2.4:1.8))>.57&&m.hopY<.05&&!m.thermal){m.vy=world.id==="phoenix"?9:6;m.hopY=.07;m.thermal=1.1;}break;
 case "crypt":if(Math.hypot(m.vx,m.vz)<16){m.vx*=1-1.5*k*dt;m.vz*=1-1.5*k*dt;}break;
 case "astral":m.vx+=(-dx-dz*.8)*11*k*dt;m.vz+=(-dz+dx*.8)*11*k*dt;break;
 }
}
