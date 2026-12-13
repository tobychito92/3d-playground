import {PinballSim,BOARD} from "./game.mjs?v=2.0.0";
export const DUEL_UNITS=[
 {kind:"scout",cost:5,unlock:0,icon:"➤",color:"#f28d69",zh:"斥候",en:"Scout",hintZh:"突然衝刺",hintEn:"Bursts forward"},
 {kind:"shield",cost:8,unlock:0,icon:"⬟",color:"#8bd5fa",zh:"盾兵",en:"Guard",hintZh:"擋正面低彈",hintEn:"Blocks frontal shots"},
 {kind:"war_drummer",cost:9,unlock:0,icon:"◉",color:"#ffd57e",zh:"戰鼓手",en:"Drummer",hintZh:"加速附近敵軍",hintEn:"Rallies nearby troops"},
 {kind:"golem",cost:12,unlock:22,icon:"◆",color:"#d1a5fa",zh:"石魔",en:"Golem",hintZh:"厚甲重壓",hintEn:"Durable heavy push"},
 {kind:"medic",cost:9,unlock:6,icon:"✚",color:"#a2ffc0",zh:"醫師",en:"Medic",hintZh:"為附近友軍補血",hintEn:"Heals nearby troops"},
 {kind:"tide_crab",cost:10,unlock:13,icon:"❧",color:"#ffb997",zh:"潮蟹",en:"Tide Crab",hintZh:"縮殼擋珠",hintEn:"Shelters in its shell"},
 {kind:"tunnel_miner",cost:10,unlock:18,icon:"⛏",color:"#e2a0ff",zh:"地道兵",en:"Miner",hintZh:"鑽地突襲鄰線",hintEn:"Tunnels between lanes"},
 {kind:"forge_carrier",cost:13,unlock:30,icon:"♨",color:"#ff9373",zh:"熔岩兵",en:"Forge Guard",hintZh:"厚身慢速壓線",hintEn:"Tough infantry"}
];
const UNITS=DUEL_UNITS;
export const DUEL_DIFFICULTY=Object.freeze({scout:{aim:.32,shot:1.12,buy:2.67,predict:.55},captain:{aim:.16,shot:.62,buy:1.85,predict:.80},siege:{aim:.068,shot:.36,buy:1.43,predict:.99}});
const ACTIVE_LIMIT=10, MAX_SUPPLY=24, STEP=1/60;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const angleTo=(x,z)=>Math.atan2(x,Math.max(1,BOARD.LAUNCH_Z-z));
export function createDuel({mode="cpu",difficulty="captain",seed=1709,onSpark=()=>{},onSound=()=>{},onEvent=()=>{}}={}) {
 let state=(seed>>>0)||1709;
 const random=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)>>>8)/16777216;
 const ai=DUEL_DIFFICULTY[difficulty]||DUEL_DIFFICULTY.captain;
 const game={mode,difficulty,elapsed:0,ended:false,winner:null,phase:0,sides:[],nextRift:18,riftIndex:0,cpuNextBuy:ai.buy+.75,cpuNextShot:ai.shot+.53,seed};
 const alive=side=>side.sim.enemies.reduce((n,e)=>n+Number(e.alive),0);
 function make(side){
  const sim=new PinballSim({onSound:(...a)=>onSound(side,...a),onSpark:ev=>onSpark(side,ev),onFloatingCue:()=>{},onScreenChange:()=>{},onHudDirty:()=>{},onChapterCleared:()=>{}});
  sim.duelMode=true;
  sim.duelRules={ammo:3,interval:.43};
  sim.lives=sim.maxLives=5;
  sim.setScreen("playing");
  return {sim,gold:8,lane:2,nextBuy:0,pending:[],angle:0,power:.88};
 }
 game.sides=[make(0),make(1)];
 function fire(i,angle=game.sides[i].angle,power=game.sides[i].power){
  if(game.ended||!Number.isFinite(angle)||!Number.isFinite(power))return false;
  const s=game.sides[i];
  angle=clamp(angle,-1.32,1.32);
  s.angle=angle;s.power=clamp(power,.40,1);
  return s.sim.launchMarble(Math.sin(angle),-Math.cos(angle),s.power);
 }
 function put(i,kind,lane,neutral=false){
  const s=game.sides[i];
  const e=s.sim.createEnemy(kind,lane,-7.4);
  if(neutral)e.speed*=1+game.phase*.08;
  s.sim.enemies.push(e);
  onSpark(i,{x:e.x,y:.45,z:e.z,color:i===0?0xe88d62:0x83d6c4,count:9});
 }
 function canSend(i,u){
  const s=game.sides[i],opp=game.sides[1-i],unit=UNITS[u];
  return !game.ended&&unit&&game.elapsed>=unit.unlock&&s.gold>=unit.cost&&game.elapsed>=s.nextBuy&&alive(opp)+opp.pending.length<ACTIVE_LIMIT;
 }
 function send(i,u,lane=game.sides[i].lane){
  if(!canSend(i,u)||!Number.isInteger(lane)||lane<0||lane>4)return false;
  const s=game.sides[i],target=game.sides[1-i],unit=UNITS[u];
  s.gold-=unit.cost;s.nextBuy=game.elapsed+.82;
  target.pending.push({unit:u,lane,at:game.elapsed+.85});
  onEvent("send",i,u,lane);
  return true;
 }
 function updateCPU(){
  const i=1,s=game.sides[i],opp=game.sides[0];
  if(game.elapsed>=game.cpuNextBuy){
   const population=opp.sim.enemies.filter(e=>e.alive);
   const union=[...population.map(e=>e.laneCol),...opp.pending.map(e=>e.lane)];
   const weights=[0,0,0,0,0].map((_,lane)=>union.filter(c=>c===lane).length);
   const threatened=population.some(e=>e.z>1.5);
   const priority=UNITS.map((unit,k)=>({k,rank:random()*2+(threatened&&[2,4].includes(k)?2.4:0)+
    (population.length===0&&k===0?2:0)+(s.gold>=12&&[3,7].includes(k)?1.9:0)+(difficulty==="siege"&&k===6?1.4:0)})).sort((a,b)=>b.rank-a.rank);
   const available=[0,4,1,3,2].sort((a,b)=>weights[a]-weights[b]);
   s.lane=available[Math.floor(random()*(difficulty==="siege"?2:Math.min(4,available.length)))];
   const chosen=priority.find(o=>canSend(i,o.k));
   if(chosen&&send(i,chosen.k,s.lane)) game.cpuNextBuy=game.elapsed+ai.buy+random()*.95;
   else game.cpuNextBuy=game.elapsed+.48;
  }
  if(game.elapsed<game.cpuNextShot)return;
  const targets=s.sim.enemies.filter(e=>e.alive).sort((a,b)=>(b.z+(b.trait==="drum"?1:0))-(a.z+(a.trait==="drum"?1:0)));
  if(!targets.length)return;
  const e=targets[random()<ai.predict?0:Math.floor(random()*Math.min(3,targets.length))];
  const remaining=Math.max(1,BOARD.LAUNCH_Z-e.z);
  let x=e.x,z=e.z+e.speed*remaining/24*ai.predict;
  if(e.kind==="shield"&&random()<.82){x=(e.x<0?-1:1)*(BOARD.HALF_W*2-Math.abs(e.x));z-=.88;}
  const error=(random()-.5)*ai.aim*(e.z>2?.72:1);
  if(fire(i,angleTo(x,z)+error,.84+.16*random()))game.cpuNextShot=game.elapsed+ai.shot+random()*.32;
  else game.cpuNextShot=game.elapsed+.13;
 }
 function tick(dt=STEP){
  if(game.ended)return;
  game.elapsed+=dt;
  const phase=game.elapsed>=112?2:game.elapsed>=45?1:0;
  if(phase!==game.phase){game.phase=phase;onEvent("phase",phase);}
  const gain=phase===0?1.50:phase===1?1.95:2.4;
  for(const s of game.sides) s.gold=Math.min(MAX_SUPPLY,s.gold+gain*dt);
  if(game.mode==="cpu")updateCPU();
  if(game.elapsed>=game.nextRift){
   const kinds=phase===2?["scout","shield","golem","war_drummer"]:phase===1?["scout","shield","raider"]:["spearman"];
   const offsets=[0,4,2,1,3];
   for(let i=0;i<2;i++){
    const s=game.sides[i];
    for(const [j,k] of kinds.entries())if(alive(s)<ACTIVE_LIMIT+3)put(i,k,offsets[(game.riftIndex+j)%5],true);
   }
   game.riftIndex++;
   game.nextRift=game.elapsed+(phase===2?5.8:phase===1?12:19);
   onEvent("rift",phase);
  }
  for(let i=0;i<2;i++){
   const s=game.sides[i];
   while(s.pending[0]&&s.pending[0].at<=game.elapsed){
    const order=s.pending.shift();put(i,UNITS[order.unit].kind,order.lane);
   }
   const prior=s.sim.lives;
   s.sim.step(dt);
   if(s.sim.lives<prior)onEvent("gate",i,prior-s.sim.lives);
   if(s.sim.enemies.length>50)s.sim.enemies=s.sim.enemies.filter(e=>e.alive);
  }
  const l=game.sides.map(s=>s.sim.lives);
  if(l[0]<=0||l[1]<=0){
   game.ended=true;game.winner=l[0]===l[1]?null:l[0]>0?0:1;onEvent("end",game.winner);
  }
 }
 Object.assign(game,{fire,send,canSend,tick,alive});
 return game;
}
