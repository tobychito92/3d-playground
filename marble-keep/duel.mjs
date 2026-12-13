import {DioramaRenderer,BOARD} from "./game.mjs?v=2.0.0";
import {Mesh,RingGeometry,MeshBasicMaterial,DoubleSide} from "three";
import {createDuel,DUEL_UNITS as UNITS} from "./duel-core.mjs";
const STEP=1/60;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const I18N={
 zh:{title:"雙城對決",campaign:"‹ 戰役",cpu:"對戰電腦",local:"同機雙人",start:"開始對決",restart:"重開一局",intro:"同時守城同派兵。先攻破對方 5 顆心珠即勝。",p0:"琥珀堡",p1:"青玉堡",computer:"電腦 · 青玉堡",lane:"派兵路線",fire:"● 發射",role0:"拖曳瞄準／放手發射",role1:"拖曳瞄準／放手發射",roleCPU:"對手戰場 · 即時 3D",hint0:"Q / E 瞄準 · 空白發射 · A / D 揀線 · 1–4 派兵",hint1:"← / → 瞄準 · Enter 發射 · J / L 揀線 · 7–0 派兵",hintCPU:"電腦會守城同派兵；雙方都會遇到中立攻勢。",wait:"揀模式，撳「開始對決」。",round:"守城！有補給就可以派兵。",phase:["前哨","增兵","決戰"],rift:"中立攻勢向兩邊推進！",queued:"已派出",toLane:"號路線",breach:"被攻破",win:"勝出",draw:"同時失守 · 平手",again:"再打一局",mute:"音效",fallback:"兩邊 3D 畫面未能啟動。請重新載入，或試用支援 WebGL 嘅瀏覽器。"},
 en:{title:"Castle Duel",campaign:"‹ Campaign",cpu:"Vs CPU",local:"Local 2P",start:"Start duel",restart:"Restart match",intro:"Defend and dispatch together. First to break all 5 enemy hearts wins.",p0:"Amber Keep",p1:"Jade Keep",computer:"CPU · Jade Keep",lane:"Send lane",fire:"● Fire",role0:"Drag to aim • release to fire",role1:"Drag to aim • release to fire",roleCPU:"Opponent board • live 3D",hint0:"Q/E aim · Space fire · A/D lane · 1–4 send",hint1:"←/→ aim · Enter fire · J/L lane · 7–0 send",hintCPU:"The CPU defends and dispatches. Neutral attacks hit both keeps.",wait:"Choose a mode and start the duel.",round:"Defend the keep. Spend supply to dispatch.",phase:["Outpost","Mobilize","Siege"],rift:"Neutral reinforcements hit both keeps!",queued:"Sent",toLane:"lane",breach:"breached",win:"wins",draw:"Double breach · Draw",again:"Rematch",mute:"Sound",fallback:"Both 3D boards are required. Reload or try a WebGL-capable browser."}
};
const $=id=>document.getElementById(id);
function saved(key){try{return localStorage.getItem(key)}catch{return null}}
function save(key,v){try{localStorage.setItem(key,v)}catch{}}
const langParam=new URLSearchParams(location.search).get("lang");
let lang=langParam==="en"||langParam==="zh"?langParam:(saved("marblekeep_lang")==="en"?"en":"zh");
const renderers = [null,null], warningRings = [[],[]];
let graphicsReady=false, graphicsFailed=false;
let mode="cpu", difficulty="captain", match=null, ready=false, visible=true, soundOn=saved("marblekeep_muted")!=="1",audio=null, lastMessage=null, lastHud=0, lastSig=["",""];
const canvases=[$("duel-board"),$("duel-board-1")];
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
let duelPaused=false;
const canPause=()=>Boolean(ready&&match&&!match.ended);
const running=()=>canPause()&&!duelPaused;
window.arcadeDuel={canPause,pause(){duelPaused=true;},resume(){duelPaused=false;}};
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
 match=createDuel({mode,difficulty,seed:1709,onSound:sound,onSpark:(side,ev)=>{renderers[side]?.spawnSparks(ev)},onEvent:event});
 for(const renderer of renderers){if(renderer?.particles.length){for(const p of renderer.particles){renderer.boardGroup.remove(p.mesh);p.mesh.geometry?.dispose();p.mesh.material?.dispose();}renderer.particles=[];}}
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
 for(const [id,v] of Object.entries({title:d.title,campaign:d.campaign,cpu:d.cpu,local:d.local,start:running()?d.restart:d.start,intro:d.intro,fort0:d.p0,fort1:sideName(1),role0:d.role0,role1:mode==="cpu"?d.roleCPU:d.role1,laneLabel0:d.lane,laneLabel1:d.lane,fire0:d.fire,fire1:d.fire,hint0:d.hint0,hint1:mode==="cpu"?d.hintCPU:d.hint1,lang:lang==="zh"?"EN":"繁中",replay:d.again,backEnd:d.campaign,mute:soundOn?"🔊":"🔇"})) $(id).textContent=v;
 const dl=$("duel-difficulty");dl.hidden=mode!=="cpu";dl.disabled=running();
 dl.setAttribute("aria-label",lang==="zh"?"電腦難度":"CPU difficulty");dl.value=difficulty;
 ["scout","captain","siege"].forEach((k,i)=>{dl.options[i].textContent=(lang==="zh"?["練習","隊長","攻城"]:["Scout","Captain","Siege"])[i]});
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
 const pt=renderers[i]?.screenToBoard(e.clientX,e.clientY);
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
function startMatch(){if(!graphicsReady||graphicsFailed)return;wakeAudio();makeMatch(true);canvases[0].focus({preventScroll:true})}
$("cpu").addEventListener("click",()=>applyMode("cpu"));
$("local").addEventListener("click",()=>applyMode("local"));
$("duel-difficulty").addEventListener("change",e=>{difficulty=e.target.value;makeMatch(false);});
$("start").addEventListener("click",startMatch);
$("replay").addEventListener("click",startMatch);
$("lang").addEventListener("click",()=>{lang=lang==="zh"?"en":"zh";save("marblekeep_lang",lang);renderLabels();updateHUD();});
$("mute").addEventListener("click",()=>{soundOn=!soundOn;save("marblekeep_muted",soundOn?"0":"1");wakeAudio();renderLabels()});
document.addEventListener("visibilitychange",()=>{visible=!document.hidden;previous=0;accum=0;});
let previous=0,accum=0;
function failGraphics(){
 graphicsReady=false;graphicsFailed=true;ready=false;
 $("start").disabled=true;$("replay").disabled=true;
 $("graphics-reload").hidden=false;
 status("fallback");
}
$("graphics-reload").addEventListener("click",()=>location.reload());
makeMatch(false);
try{
 for(const [i,canvas] of canvases.entries()){
  const r=renderers[i]=new DioramaRenderer(canvas);
  const shape=new RingGeometry(.45,.57,28);
  for(let lane=0;lane<5;lane++){
   const mat=new MeshBasicMaterial({color:0xffdab0,side:DoubleSide,transparent:true,opacity:.9,depthWrite:false});
   const ring=new Mesh(shape,mat);
   ring.rotation.x=-Math.PI/2;
   ring.position.set((lane-2)*2,.09,-7.55);
   ring.visible=false;
   r.boardGroup.add(ring);warningRings[i].push(ring);
  }
  canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();failGraphics();});
 }
 Promise.all(renderers.map(r=>r.loadModels())).then(()=>{
  if(graphicsFailed)return;
  graphicsReady=true;$("start").disabled=false;
 }).catch(failGraphics);
}catch{failGraphics();}
function frame(time){
 requestAnimationFrame(frame);
 if(!visible){previous=0;return;}
 const dt=previous?Math.min(.12,(time-previous)*.001):0;previous=time;
 if(running()){
  accum+=dt;
  while(accum>=STEP){match.tick(STEP);accum-=STEP;}
 }
 if(time-lastHud>80){updateHUD();lastHud=time;}
 if(!graphicsReady||graphicsFailed)return;
 for(const [i,r] of renderers.entries()){
  const side=match.sides[i],s=side.sim,a=i===1&&mode==="cpu"?side:positions[i];
  const pts=running()&&s.canLaunch()?s.computeAimTrajectory(Math.sin(a.angle),-Math.cos(a.angle),a.power):[];
  for(const [lane,ring] of warningRings[i].entries()){
   const order=side.pending.find(o=>o.lane===lane);
   ring.visible=!!order;
   if(order){
    ring.material.color.set(UNITS[order.unit].color);
    ring.material.opacity=.72+.25*Math.sin(time*.015);
    ring.scale.setScalar(.91+.17*Math.sin(time*.013));
   }
  }
  r.syncAndRender(s,dt,pts);
 }
}
requestAnimationFrame(frame);
window.duelState=()=>({mode,difficulty,ready,graphicsReady,boards:renderers.map(r=>r?"3d":"unavailable"),elapsed:match.elapsed,phase:match.phase,ended:match.ended,winner:match.winner,sides:match.sides.map(s=>({hearts:s.sim.lives,supply:Math.floor(s.gold),lane:s.lane,queued:s.pending.length,marbles:s.sim.activeMarbleCount,enemies:s.sim.enemies.filter(e=>e.alive).map(e=>({kind:e.kind,lane:e.laneCol,z:Math.round(e.z*100)/100}))}))});
