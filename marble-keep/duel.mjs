import {PinballSim,DioramaRenderer,BOARD} from "./game.mjs?v=warfront1";

const UNITS=[
 {kind:"scout",cost:5,unlock:0,icon:"➤",color:"#f28d69",zh:"斥候",en:"Scout",hintZh:"突然衝刺",hintEn:"Bursts forward"},
 {kind:"shield",cost:8,unlock:0,icon:"⬟",color:"#8bd5fa",zh:"盾兵",en:"Guard",hintZh:"擋正面低彈",hintEn:"Blocks frontal shots"},
 {kind:"war_drummer",cost:9,unlock:0,icon:"◉",color:"#ffd57e",zh:"戰鼓手",en:"Drummer",hintZh:"加速附近敵軍",hintEn:"Rallies nearby troops"},
 {kind:"golem",cost:12,unlock:22,icon:"◆",color:"#d1a5fa",zh:"石魔",en:"Golem",hintZh:"厚甲重壓",hintEn:"Durable heavy push"}
];
const ACTIVE_LIMIT=10, MAX_SUPPLY=24, STEP=1/60;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const angleTo=(x,z)=>Math.atan2(x,Math.max(1,BOARD.LAUNCH_Z-z));
export function createDuel({mode="cpu",seed=1709,onSpark=()=>{},onSound=()=>{},onEvent=()=>{}}={}) {
 let state=(seed>>>0)||1709;
 const random=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)>>>8)/16777216;
 const game={mode,elapsed:0,ended:false,winner:null,phase:0,sides:[],nextRift:18,riftIndex:0,cpuNextBuy:2.6,cpuNextShot:1.15,seed};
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
   const deployment=game.elapsed>=27&&s.gold>=12&&random()<.35?3:population.length>1&&s.gold>=9&&random()<.56?2:s.gold>=8&&random()<.54?1:0;
   const available=[0,4,1,3,2].sort((a,b)=>weights[a]-weights[b]);
   s.lane=available[Math.floor(random()*Math.min(3,available.length))];
   if(send(i,deployment,s.lane)) game.cpuNextBuy=game.elapsed+1.85+random()*1.25;
   else game.cpuNextBuy=game.elapsed+.48;
  }
  if(game.elapsed<game.cpuNextShot)return;
  const targets=s.sim.enemies.filter(e=>e.alive).sort((a,b)=>(b.z+(b.trait==="drum"?1:0))-(a.z+(a.trait==="drum"?1:0)));
  if(!targets.length)return;
  const e=targets[random()<.77?0:Math.floor(random()*Math.min(3,targets.length))];
  const remaining=Math.max(1,BOARD.LAUNCH_Z-e.z);
  let x=e.x,z=e.z+e.speed*remaining/24;
  if(e.kind==="shield"&&random()<.82){x=(e.x<0?-1:1)*(BOARD.HALF_W*2-Math.abs(e.x));z-=.88;}
  const error=(random()-.5)*(e.z>2?.120:.16);
  if(fire(i,angleTo(x,z)+error,.84+.16*random()))game.cpuNextShot=game.elapsed+.62+random()*.36;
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

const I18N={
 zh:{title:"雙城對決",campaign:"‹ 戰役",cpu:"對戰電腦",local:"同機雙人",start:"開始對決",restart:"重開一局",intro:"同時守城同派兵。先攻破對方 5 顆心珠即勝。",p0:"琥珀堡",p1:"青玉堡",computer:"電腦 · 青玉堡",lane:"派兵路線",fire:"● 發射",role0:"拖曳瞄準／放手發射",role1:"戰術地圖 · 拖曳瞄準",roleCPU:"對手戰場 · 即時",hint0:"Q / E 瞄準 · 空白發射 · A / D 揀線 · 1–4 派兵",hint1:"← / → 瞄準 · Enter 發射 · J / L 揀線 · 7–0 派兵",hintCPU:"電腦會守城同派兵；雙方都會遇到中立攻勢。",wait:"揀模式，撳「開始對決」。",round:"守城！有補給就可以派兵。",phase:["前哨","增兵","決戰"],rift:"中立攻勢向兩邊推進！",queued:"已派出",toLane:"號路線",breach:"被攻破",win:"勝出",draw:"同時失守 · 平手",again:"再打一局",mute:"音效",fallback:"3D 暫不可用，已切到戰術視角。"},
 en:{title:"Castle Duel",campaign:"‹ Campaign",cpu:"Vs CPU",local:"Local 2P",start:"Start duel",restart:"Restart match",intro:"Defend and dispatch together. First to break all 5 enemy hearts wins.",p0:"Amber Keep",p1:"Jade Keep",computer:"CPU · Jade Keep",lane:"Send lane",fire:"● Fire",role0:"Drag to aim • release to fire",role1:"Tactical board • drag to aim",roleCPU:"Opponent board • live",hint0:"Q/E aim · Space fire · A/D lane · 1–4 send",hint1:"←/→ aim · Enter fire · J/L lane · 7–0 send",hintCPU:"The CPU defends and dispatches. Neutral attacks hit both keeps.",wait:"Choose a mode and start the duel.",round:"Defend the keep. Spend supply to dispatch.",phase:["Outpost","Mobilize","Siege"],rift:"Neutral reinforcements hit both keeps!",queued:"Sent",toLane:"lane",breach:"breached",win:"wins",draw:"Double breach · Draw",again:"Rematch",mute:"Sound",fallback:"3D unavailable; using the tactical view."}
};
const $=id=>document.getElementById(id);
function saved(key){try{return localStorage.getItem(key)}catch{return null}}
function save(key,v){try{localStorage.setItem(key,v)}catch{}}
const langParam=new URLSearchParams(location.search).get("lang");
let lang=langParam==="en"||langParam==="zh"?langParam:(saved("marblekeep_lang")==="en"?"en":"zh");
let mode="cpu", renderer=null, match=null, ready=false, visible=true, soundOn=saved("marblekeep_muted")!=="1",audio=null, lastMessage=null, lastHud=0, lastSig=["",""];
const canvases=[$("duel-board"),$("duel-tactical")];
const positions=[{angle:0,power:.9},{angle:0,power:.9}];
const originalWidth=canvas=>canvas.getBoundingClientRect();
const staffSounds={launch:[440,.08,"sine"],hit:[260,.08,"triangle"],shield:[510,.06,"triangle"],kill:[620,.08,"sine"],gate_hit:[106,.18,"triangle"]};
function sound(i,kind){
 if(!audio||!soundOn||audio.state!=="running"||!staffSounds[kind])return;
 const [freq,time,wave]=staffSounds[kind];
 const at=audio.currentTime, o=audio.createOscillator(), gain=audio.createGain();
 o.type=wave;o.frequency.setValueAtTime(freq*(i===1?.81:1),at);o.frequency.exponentialRampToValueAtTime(freq*.65,at+time);
 gain.gain.setValueAtTime(i===0?.04:.016,at);gain.gain.exponentialRampToValueAtTime(.0002,at+time);
 o.connect(gain).connect(audio.destination);o.start(at);o.stop(at+time+.01);
}
function wakeAudio(){if(!soundOn) return;try{const C=window.AudioContext||window.webkitAudioContext;if(C&&!audio)audio=new C();if(audio?.state==="suspended")void audio.resume().catch(()=>{});}catch{}}
const dic=()=>I18N[lang];
const unitName=u=>UNITS[u][lang];
const sideName=i=>i===0?dic().p0:mode==="cpu"?dic().computer:dic().p1;
const running=()=>Boolean(ready&&match&&!match.ended);
function status(kind,...args){
 lastMessage={kind,args};
 renderStatus();
}
function renderStatus(){
 if(!lastMessage)return;
 const {kind,args}=lastMessage,d=dic();
 if(kind==="send"){
  $("status").textContent=lang==="zh"?sideName(args[0])+" "+d.queued+" "+unitName(args[1])+" · "+(args[2]+1)+d.toLane:sideName(args[0])+": "+d.queued+" "+unitName(args[1])+" · "+d.toLane+" "+(args[2]+1);
 } else if(kind==="gate"){
  $("status").textContent=sideName(args[0])+" · "+d.breach+" −"+args[1]+" ♥";
 } else if(kind==="phase"){
  $("status").textContent=d.phase[args[0]];
 } else {
  $("status").textContent=d[kind]||"";
 }
}
function event(type,...args){
 if(type==="end"){showResult();return;}
 status(type,...args);
}
function showResult(){
 const d=dic(), winner=match.winner;
 $("outcome").textContent=winner===null?d.draw:lang==="zh"?sideName(winner)+" "+d.win:sideName(winner)+" "+d.win;
 $("summary").textContent=match.sides.map(s=>s.sim.lives+" ♥").join("   :   ")+" · "+clock(match.elapsed);
 $("result").hidden=false;
 $("replay").focus({preventScroll:true});
}
function clock(sec){const t=Math.floor(sec);return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")}
function makeMatch(live=false){
 ready=live;
 match=createDuel({mode,seed:1709,onSound:sound,onSpark:(side,ev)=>{if(side===0&&renderer)renderer.spawnSparks(ev)},onEvent:event});
 if(renderer?.particles?.length){for(const p of renderer.particles){renderer.boardGroup.remove(p.mesh);p.mesh.geometry?.dispose();p.mesh.material?.dispose();}renderer.particles=[];}
 // Board ID ranges persist across restarts so removed meshes cannot retain old model identities.
 let n=(makeMatch.count=(makeMatch.count||0)+1)*10000;
 for(const side of match.sides){side.sim.nextEnemyId=n;side.sim.nextMarbleId=n;}
 for(const p of positions){p.angle=0;p.power=.9}
 lastSig=["",""];
 $("result").hidden=true;
 status(live?"round":"wait");
 renderLabels();updateHUD();
}
function applyMode(choice){
 if(running()||mode===choice)return;
 mode=choice;makeMatch(false);
}
function renderLabels(){
 const d=dic();
 document.documentElement.lang=lang==="zh"?"zh-Hant":"en";
 document.body.classList.toggle("cpu-mode",mode==="cpu");
 for(const [id,v] of Object.entries({title:d.title,campaign:d.campaign,cpu:d.cpu,local:d.local,start:running()?d.restart:d.start,intro:d.intro,fort0:d.p0,fort1:sideName(1),role0:renderer?d.role0:d.fallback,role1:mode==="cpu"?d.roleCPU:d.role1,laneLabel0:d.lane,laneLabel1:d.lane,fire0:d.fire,fire1:d.fire,hint0:d.hint0,hint1:mode==="cpu"?d.hintCPU:d.hint1,lang:lang==="zh"?"EN":"繁中",replay:d.again,backEnd:d.campaign,mute:soundOn?"🔊":"🔇"})) $(id).textContent=v;
 const modeBar=$("cpu").parentElement;
 modeBar.setAttribute("aria-label",lang==="zh"?"對決模式":"Duel mode");
 $("mute").setAttribute("aria-label",d.mute);
 for(const id of ["cpu","local"]){
  $(id).classList.toggle("active",id===mode);$(id).setAttribute("aria-pressed",String(id===mode));$(id).disabled=running();
 }
 $("controls1").hidden=mode==="cpu";
 if(match?.ended&&!$("result").hidden)showResult();
 renderStatus();
 for(let i=0;i<2;i++){
  canvases[i].setAttribute("aria-label",sideName(i));
  $("lane"+i).setAttribute("aria-label",d.lane);
  for(const button of $("units"+i).children){
   const u=UNITS[+button.dataset.unit];
   button.querySelector(".unitName").textContent=u[lang];
   button.title=(lang==="zh"?u.hintZh:u.hintEn)+" · ◆"+u.cost+(u.unlock?" · "+u.unlock+"s":"");
   button.setAttribute("aria-label",u[lang]+" "+u.cost+" "+(lang==="zh"?u.hintZh:u.hintEn));
  }
 }
}
for(let i=0;i<2;i++){
 for(let lane=0;lane<5;lane++){
  const btn=document.createElement("button");btn.type="button";btn.dataset.lane=lane;btn.textContent=lane+1;
  btn.addEventListener("click",()=>{wakeAudio();match.sides[i].lane=lane;updateHUD();canvases[i].focus({preventScroll:true})});
  $("lane"+i).append(btn);
 }
 for(const [u,unit] of UNITS.entries()){
  const btn=document.createElement("button");btn.type="button";btn.dataset.unit=u;
  btn.innerHTML='<span class="symbol">'+unit.icon+'</span><span class="unitName"></span> <span class="cost">'+unit.cost+'</span>';
  btn.addEventListener("click",()=>{wakeAudio();deploy(i,u);canvases[i].focus({preventScroll:true})});$("units"+i).append(btn);
 }
 $("fire"+i).addEventListener("click",()=>{wakeAudio();shoot(i);canvases[i].focus({preventScroll:true})});
}
function updateHUD(){
 if(!match)return;
 for(let i=0;i<2;i++){
  const s=match.sides[i],l=s.sim.lives,coins=Math.floor(s.gold),live=running();
  const sig=[l,coins,s.lane,Math.floor(match.elapsed/.1)].join("|");
  if(sig!==lastSig[i]){
   if(lastSig[i].split("|")[0]!==String(l)){
    $("heart"+i).innerHTML=Array.from({length:5},(_,j)=>j<l?"♥":'<span class="spent">♥</span>').join("");
    $("heart"+i).setAttribute("aria-label",l+"/5");
   }
   $("gold"+i).textContent=coins;
   $("lane"+i).childNodes.forEach((n,j)=>n.setAttribute("aria-pressed",String(j===s.lane)));
   lastSig[i]=sig;
  }
  $("units"+i).childNodes.forEach((n,j)=>{n.disabled=!live||!match.canSend(i,j);n.classList.toggle("locked",match.elapsed<UNITS[j].unlock);});
  $("fire"+i).disabled=!live||!s.sim.canLaunch();
 }
 $("time").textContent=clock(match.elapsed);
 $("phase").textContent=dic().phase[match.phase];
 if(match.ended){
  $("start").textContent=dic().start;
  $("cpu").disabled=false;$("local").disabled=false;
 }
}
function shoot(i){
 if(!running()||(i===1&&mode==="cpu"))return;
 const p=positions[i];
 match.fire(i,p.angle,p.power);
 updateHUD();
}
function deploy(i,u){
 if(!running()||(i===1&&mode==="cpu"))return;
 match.send(i,u);updateHUD();
}
function aim(i,e){
 const p=positions[i],b=originalWidth(canvases[i]);
 const pt=(i===0&&renderer)?renderer.screenToBoard(e.clientX,e.clientY):null;
 const tx=pt?pt.x:clamp(((e.clientX-b.left)/b.width-.5)*15,-7,7);
 const tz=pt?pt.z:clamp(-9+((e.clientY-b.top)/b.height-.09)/.84*18,-9,9);
 const dy=BOARD.LAUNCH_Z-tz;
 if(dy>=.4){
  p.angle=clamp(angleTo(tx,tz),-1.32,1.32);
  p.power=clamp(.72+dy/42,.73,1);
 }else{
  p.angle=clamp(Math.atan2(-tx,Math.max(.62,-dy)),-1.32,1.32);
  p.power=clamp(.56+Math.hypot(tx,dy)/7,.57,1);
 }
}
for(const [i,c] of canvases.entries()){
 let pointer=null;
 c.addEventListener("pointerdown",e=>{if(!running()||(i===1&&mode==="cpu")||pointer!==null||(e.pointerType==="mouse"&&e.button!==0))return;wakeAudio();pointer=e.pointerId;c.setPointerCapture(pointer);aim(i,e);});
 c.addEventListener("pointermove",e=>{if(pointer===e.pointerId)aim(i,e)});
 const end=(e,release)=>{if(pointer!==e.pointerId)return;pointer=null;if(release){aim(i,e);shoot(i)}};
 c.addEventListener("pointerup",e=>end(e,true));
 c.addEventListener("pointercancel",e=>end(e,false));
 c.addEventListener("lostpointercapture",e=>end(e,false));
}
window.addEventListener("keydown",e=>{
 if(!running()||e.ctrlKey||e.altKey||e.metaKey||document.activeElement?.matches("a, input,select,button"))return;
 const inputs={KeyQ:[0,"aim",-1],KeyE:[0,"aim",1],Space:[0,"fire"],KeyA:[0,"lane",-1],KeyD:[0,"lane",1],Digit1:[0,"send",0],Digit2:[0,"send",1],Digit3:[0,"send",2],Digit4:[0,"send",3],ArrowLeft:[1,"aim",-1],ArrowRight:[1,"aim",1],Enter:[1,"fire"],KeyJ:[1,"lane",-1],KeyL:[1,"lane",1],Digit7:[1,"send",0],Digit8:[1,"send",1],Digit9:[1,"send",2],Digit0:[1,"send",3]};
 const cmd=inputs[e.code];if(!cmd||(cmd[0]===1&&mode!=="local"))return;
 e.preventDefault();
 const [i,action,v]=cmd;
 if(e.repeat&&action!=="aim")return;
 wakeAudio();
 if(action==="aim")positions[i].angle=clamp(positions[i].angle+v*.095,-1.32,1.32);
 else if(action==="fire")shoot(i);
 else if(action==="lane"){match.sides[i].lane=(match.sides[i].lane+v+5)%5;updateHUD()}
 else if(action==="send")deploy(i,v);
});
function startMatch(){wakeAudio();makeMatch(true);canvases[0].focus({preventScroll:true})}
$("cpu").addEventListener("click",()=>applyMode("cpu"));
$("local").addEventListener("click",()=>applyMode("local"));
$("start").addEventListener("click",startMatch);
$("replay").addEventListener("click",startMatch);
$("lang").addEventListener("click",()=>{lang=lang==="zh"?"en":"zh";save("marblekeep_lang",lang);renderLabels();updateHUD();});
$("mute").addEventListener("click",()=>{soundOn=!soundOn;save("marblekeep_muted",soundOn?"0":"1");wakeAudio();renderLabels()});
document.addEventListener("visibilitychange",()=>{visible=!document.hidden;previous=0;accum=0;});
const inkMap={scout:"#f18d68",shield:"#8bd1ff",war_drummer:"#ffc970",golem:"#bf9de8",spearman:"#edf0c1",raider:"#f399a0"};
function tactical(i, now){
 const canvas=canvases[i], c=canvas.getContext("2d");
 if(!c)return;
 const b=canvas.getBoundingClientRect();
 if(!b.width||!b.height)return;
 const scale=Math.min(1.6,window.devicePixelRatio||1),w=b.width,h=b.height;
 if(canvas.width!==Math.round(w*scale)||canvas.height!==Math.round(h*scale)){canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale)}
 c.setTransform(scale,0,0,scale,0,0);
 const light=i===0?"#e7c282":"#96dbc4", deep=i===0?"#372b24":"#142e32";
 const sky=c.createLinearGradient(0,0,w,h);sky.addColorStop(0,deep);sky.addColorStop(1,"#0c1c1a");c.fillStyle=sky;c.fillRect(0,0,w,h);
 const sx=Math.min(w*.82,h*.77), ox=(w-sx)/2, head=h*.09, floor=h*.84;
 const Y=z=>head+clamp((z+9)/18,0,1)*floor;
 const X=x=>ox+sx*(x/12+.5);
 const p=positions[i], s=match.sides[i], sim=s.sim;
 c.save();
 c.globalAlpha=.33;c.fillStyle=light;
 for(let q=0;q<8;q++){
  const x=ox+(q*.74%1)*sx;
  c.beginPath();c.arc(x,head*.36+(q%3)*3,1+(q%3)*.25,0,Math.PI*2);c.fill();
 }
 c.globalAlpha=1;
 c.shadowColor="#080c0b";c.shadowBlur=15;c.shadowOffsetY=6;c.fillStyle="#152e29";
 c.beginPath();c.roundRect(ox,head,sx,floor,11);c.fill();c.shadowBlur=0;c.shadowOffsetY=0;
 c.beginPath();c.roundRect(ox,head,sx,floor,11);c.clip();
 const field=c.createLinearGradient(0,head,0,head+floor);field.addColorStop(0,"#485948");field.addColorStop(1,"#223e35");
 c.fillStyle=field;c.fillRect(ox,head,sx,floor);
 for(let row=0;row<15;row++)for(let col=-1;col<8;col++){
  const tw=sx/7.4,th=floor/15,x=ox+tw*(col+(row%2)*.37), y=head+row*th;
  c.fillStyle=row%3===col%3?"#435948":"#2d483a";
  c.fillRect(x+1,y+1,tw-2,th-2);
 }
 c.strokeStyle="#a5c6ad55";c.lineWidth=1;c.setLineDash([4,6]);
 for(let n=0;n<5;n++){c.beginPath();c.moveTo(X(-4+2*n),head);c.lineTo(X(-4+2*n),Y(6.5));c.stroke();}
 c.setLineDash([]);
 for(const o of s.pending){
  const x=X(-4+2*o.lane),y=Y(-7.9), r=6+3*Math.sin(now*7);
  c.strokeStyle=inkMap[UNITS[o.unit].kind];c.lineWidth=2;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.stroke();
 }
 c.fillStyle=light;c.fillRect(ox,Y(BOARD.GATE_Z),sx,3);
 c.fillStyle="#101c18";c.fillRect(ox,Y(BOARD.GATE_Z)+3,sx,4);
 for(const x of [X(-4.85),X(4.85)]){
  c.fillStyle="#1b302b";c.fillRect(x-10,Y(6.2)-9,20,17);
  c.fillStyle=light;c.fillRect(x-12,Y(6.2)-9,24,4);
  for(const d of [-8,0,8])c.fillRect(x+d-2,Y(6.2)-13,4,5);
 }
 c.strokeStyle="#d7f8dcaa";c.lineWidth=1.7;c.setLineDash([3,6]);c.beginPath();c.moveTo(X(0),Y(BOARD.LAUNCH_Z));
 const played=i===0||mode==="local", angle=played?p.angle:s.angle;
 c.lineTo(X(Math.sin(angle)*6.5),Y(BOARD.LAUNCH_Z-Math.cos(angle)*10));c.stroke();c.setLineDash([]);
 for(const m of sim.marbles){
  const trail=m.trail??[];c.strokeStyle="#d0ffee80";c.beginPath();
  for(const [j,t] of trail.entries())j?c.lineTo(X(t.x),Y(t.z)):c.moveTo(X(t.x),Y(t.z));c.stroke();
  c.fillStyle="#efffdf";c.shadowBlur=9;c.shadowColor="#acffe2";c.beginPath();c.arc(X(m.x),Y(m.z),Math.max(3,sx*.019),0,Math.PI*2);c.fill();c.shadowBlur=0;
 }
 if(sim.canLaunch()){c.fillStyle="#adf3d0";c.beginPath();c.arc(X(0),Y(BOARD.LAUNCH_Z),4,0,Math.PI*2);c.fill();}
 for(const e of sim.enemies){
  if(!e.alive)continue;
  const x=X(e.x), y=Y(e.z), r=clamp(sx*e.radius/10.8,4.5,14);
  c.fillStyle="#131c17bb";c.beginPath();c.ellipse(x,y+r*.40,r*1.08,r*.73,0,0,Math.PI*2);c.fill();
  c.fillStyle=inkMap[e.kind]||"#e8b875";
  if(e.kind==="shield"||e.kind==="golem"){
   c.beginPath();for(let j=0;j<6;j++){const theta=j*Math.PI/3,x2=x+Math.cos(theta)*r,y2=y+Math.sin(theta)*r;j?c.lineTo(x2,y2):c.moveTo(x2,y2)}c.closePath();c.fill();
  }else {c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();}
  c.fillStyle="#0b2825";c.beginPath();c.arc(x-r*.32,y+r*.10,Math.max(1,r*.17),0,Math.PI*2);c.arc(x+r*.32,y+r*.10,Math.max(1,r*.17),0,Math.PI*2);c.fill();
  if(e.surgeTimer>0||e.rallyTimer>0){
   c.strokeStyle=e.rallyTimer>0?"#ffdb9b":"#edb676";c.beginPath();c.arc(x,y,r*1.3,0,Math.PI*2);c.stroke();
  }
  const hp=clamp(e.hp/e.maxHp,0,1);
  c.fillStyle="#192322";c.fillRect(x-r,y-r-4,2*r,3);c.fillStyle="#f68871";c.fillRect(x-r,y-r-4,2*r*hp,2);
 }
 c.restore();
 c.strokeStyle=light;c.lineWidth=1.5;c.beginPath();c.roundRect(ox,head,sx,floor,11);c.stroke();
}
let previous=0,accum=0;
try{
 renderer=new DioramaRenderer(canvases[0]);void renderer.loadModels().catch(()=>{});
}catch{
 // Browser may not expose WebGL. Keep full gameplay in either case.
 status("fallback");
}
makeMatch(false);
if(!renderer)$("role0").textContent=dic().fallback;
function frame(time){
 requestAnimationFrame(frame);
 if(!visible){previous=0;return;}
 const dt=previous?Math.min(.05,(time-previous)*.001):0;previous=time;
 if(running()){
  accum+=dt;
  while(accum>=STEP){match.tick(STEP);accum-=STEP;}
 }
 if(time-lastHud>80){updateHUD();lastHud=time;}
 if(renderer){
  const s=match.sides[0].sim,a=positions[0];
  let pts=running()&&s.canLaunch()?s.computeAimTrajectory(Math.sin(a.angle),-Math.cos(a.angle),a.power):[];
  renderer.syncAndRender(s,dt,pts);
 }else{tactical(0,time/1000)}
 tactical(1,time/1000);
}
requestAnimationFrame(frame);
window.duelState=()=>({mode,ready,elapsed:match.elapsed,phase:match.phase,ended:match.ended,winner:match.winner,sides:match.sides.map(s=>({hearts:s.sim.lives,supply:Math.floor(s.gold),lane:s.lane,queued:s.pending.length,marbles:s.sim.activeMarbleCount,enemies:s.sim.enemies.filter(e=>e.alive).map(e=>({kind:e.kind,lane:e.laneCol,z:Math.round(e.z*100)/100}))}))});
