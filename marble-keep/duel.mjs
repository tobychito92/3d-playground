import {hudIcon} from "./hud-icons.mjs";
import {DioramaRenderer,BOARD} from "./game.mjs?v=2.0.0";
import {Mesh,RingGeometry,MeshBasicMaterial,DoubleSide} from "three";
import {createDuel,DUEL_UNITS as UNITS} from "./duel-core.mjs";
import {aimLaunchAngle,normalizeCode,roomCode} from "./duel-online-core.mjs?v=1.0.0";
import {DuelOnlineSession} from "./duel-online-session.mjs?v=1.0.0";
const STEP=1/60;
const coarsePointer=matchMedia("(pointer: coarse)");
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const I18N={
 zh:{title:"雙城對決",campaign:"‹ 戰役",cpu:"對戰電腦",local:"同機雙人",start:"開始對決",restart:"重開一局",intro:"同時守城同派兵。先攻破對方 5 顆心珠即勝。",p0:"琥珀堡",p1:"青玉堡",computer:"電腦 · 青玉堡",lane:"派兵路線",fire:"● 發射",role0:"拖曳瞄準／放手發射",role1:"拖曳瞄準／放手發射",roleCPU:"對手戰場 · 即時 3D",hint0:"Q / E 瞄準 · 空白發射 · A / D 揀線 · 1–4 派兵",hint1:"← / → 瞄準 · Enter 發射 · J / L 揀線 · 7–0 派兵",hintCPU:"電腦會守城同派兵；雙方都會遇到中立攻勢。",wait:"揀模式，撳「開始對決」。",round:"守城！有補給就可以派兵。",phase:["前哨","增兵","決戰"],rift:"中立攻勢向兩邊推進！",queued:"已派出",toLane:"號路線",breach:"被攻破",win:"勝出",draw:"同時失守 · 平手",again:"再打一局",mute:"音效",fallback:"兩邊 3D 畫面未能啟動。請重新載入，或試用支援 WebGL 嘅瀏覽器。"},
 en:{title:"Castle Duel",campaign:"‹ Campaign",cpu:"Vs CPU",local:"Local 2P",start:"Start duel",restart:"Restart match",intro:"Defend and dispatch together. First to break all 5 enemy hearts wins.",p0:"Amber Keep",p1:"Jade Keep",computer:"CPU · Jade Keep",lane:"Send lane",fire:"● Fire",role0:"Drag to aim • release to fire",role1:"Drag to aim • release to fire",roleCPU:"Opponent board • live 3D",hint0:"Q/E aim · Space fire · A/D lane · 1–4 send",hint1:"←/→ aim · Enter fire · J/L lane · 7–0 send",hintCPU:"The CPU defends and dispatches. Neutral attacks hit both keeps.",wait:"Choose a mode and start the duel.",round:"Defend the keep. Spend supply to dispatch.",phase:["Outpost","Mobilize","Siege"],rift:"Neutral reinforcements hit both keeps!",queued:"Sent",toLane:"lane",breach:"breached",win:"wins",draw:"Double breach · Draw",again:"Rematch",mute:"Sound",fallback:"Both 3D boards are required. Reload or try a WebGL-capable browser."}
};
const NET={
 zh:{online:"網上對戰",intro:"開私人房，同朋友攻守五顆心珠。",create:"開房",join:"加入",code:"私人房碼",short:"房碼",copy:"複製邀請",invite:"邀請連結",leave:"離房",back:"返回房間",hostStart:"開始對決",hostAgain:"再打一局",self:"你嘅戰場",other:"對手戰場 · 即時 3D",idle:"開房或者輸入朋友畀你嘅房碼。",connecting:"連線中…",searching:"搵緊房主…",waiting:"等朋友加入。",paired:"雙方已連線。",guestReady:"雙方已連線，等房主開始。",reconnecting:"等對方返嚟，對局暫停。",full:"房間已滿。",notFound:"搵唔到房主。請確認房碼同房主仲喺度。",service:"暫時連唔到。可以再開房或玩離線。",left:"已離開房間。",ended:"房主離開咗。",departed:"朋友離開咗，可以再邀請。",invalid:"房碼唔啱，請貼上完整房碼。",copied:"已複製邀請連結。",copyManual:"可長按或者選取連結複製。",timeDraw:"對局逾時 · 平手"},
 en:{online:"Online 1v1",intro:"Invite a friend and battle for five hearts.",create:"Create room",join:"Join",code:"Private room code",short:"Room code",copy:"Copy invite",invite:"Invite link",leave:"Leave",back:"Back to room",hostStart:"Start duel",hostAgain:"Rematch",self:"Your board",other:"Rival board · live 3D",idle:"Create a room or enter a friend's code.",connecting:"Connecting…",searching:"Looking for the host…",waiting:"Waiting for a friend.",paired:"Both players connected.",guestReady:"Connected. Waiting for the host to start.",reconnecting:"Waiting for your friend. Match paused.",full:"That room is full.",notFound:"Host not found. Check the code and ask them to stay on this page.",service:"Could not connect. Retry or play offline.",left:"You left the room.",ended:"The host left.",departed:"Your friend left. Invite another player.",invalid:"Paste a complete room code.",copied:"Invite link copied.",copyManual:"Select and copy this invite link.",timeDraw:"Time limit · Draw"}
};
const $=id=>document.getElementById(id);
function saved(key){try{return localStorage.getItem(key)}catch{return null}}
function save(key,v){try{localStorage.setItem(key,v)}catch{}}
const langParam=new URLSearchParams(location.search).get("lang");
let lang=langParam==="en"||langParam==="zh"?langParam:(saved("marblekeep_lang")==="en"?"en":"zh");
const renderers = [null,null], warningRings = [[],[]];
let graphicsReady=false, graphicsFailed=false;
let mode="cpu", difficulty="captain", match=null, ready=false, visible=!document.hidden, soundOn=saved("marblekeep_muted")!=="1",audio=null, lastMessage=null, lastHud=0, lastSig=["",""];
const canvases=[$("duel-board"),$("duel-board-1")];
const positions=[{angle:0,power:.9},{angle:0,power:.9}];
const originalWidth=canvas=>canvas.getBoundingClientRect();
let roomNotice=null,limitDraw=false,lastNetState=null;
const netText=()=>NET[lang];
const net=new DuelOnlineSession({
 active:()=>visible&&graphicsReady&&!graphicsFailed,
 match:()=>match,
 newRound:()=>{roomNotice=null;makeMatch(true);canvases[net.player].focus({preventScroll:true});},
 change:()=>{
  if(net.state!==lastNetState&&["copied","copyManual"].includes(roomNotice))roomNotice=null;
  lastNetState=net.state;renderNet();if(match){renderOnlineOwnership();updateHUD();}
 },
 error:kind=>{roomNotice=kind;renderNet();},
 abandon:()=>{roomNotice="departed";if(mode==="online")makeMatch(false);},
 limit:()=>{limitDraw=true;showResult();}
});
const mySide=i=>mode!=="online"||!!net.room&&i===net.player;
const controllable=i=>mySide(i)&&!(mode==="cpu"&&i===1);
const matchLive=()=>Boolean(ready&&match&&!match.ended);
const laneFor=i=>match.sides[i].lane;

function roomInvite(){
 const url=new URL(location.href);
 url.searchParams.set("lang",lang);url.searchParams.set("v","2.1");
 url.hash=new URLSearchParams({room:net.room.code}).toString();
 return url.href;
}
function renderNet(){
 const n=netText(), online=mode==="online",s=net.state, room=net.room;
 $("room-panel").hidden=!online;
 $("online").textContent=n.online;
 if(!online){$("start").hidden=false;$("start").disabled=!graphicsReady||graphicsFailed;return;}
 $("room-create").textContent=n.create;$("room-join").textContent=n.join;
 $("room-code-label").textContent=n.code;$("room-input").placeholder=n.short;
 $("room-display").setAttribute("aria-label",n.code);
 $("room-copy").textContent=n.copy;$("room-leave").textContent=n.leave;
 $("room-invite").setAttribute("aria-label",n.invite);
 const hasRoom=!!room&&!room.closed;
 $("room-menu").hidden=hasRoom;$("room-actions").hidden=!hasRoom;
 $("room-create").disabled=net.opening;$("room-join").disabled=net.opening;
 $("room-display").value=hasRoom?room.code.match(/.{4}/g).join("-"):"";
 $("room-copy").hidden=!hasRoom||!net.host;
 if(!hasRoom||!net.host)$("room-invite").hidden=true;
 const key=room?.closed?s:roomNotice||(s==="paired"&&!net.host&&!matchLive()?"guestReady":s);
 const label=$("room-status");
 if(label.textContent!==n[key])label.textContent=n[key]||"";
 label.dataset.state=s;label.dataset.alert=String(["full","notFound","service","ended","invalid","reconnecting"].includes(key));
 $("start").hidden=hasRoom&&!net.host;
 $("start").disabled=!graphicsReady||!net.host||!net.paired||matchLive();
 $("start").textContent=match?.ended?n.hostAgain:n.hostStart;
 $("replay").textContent=net.host?n.hostAgain:n.back;
 $("replay").disabled=net.host&&!net.paired;
 $("backEnd").textContent=n.leave;
}
function renderOnlineOwnership(){
 const n=netText(),online=mode==="online",d=dic();
 document.body.classList.toggle("online-mode",online);
 for(let i=0;i<2;i++){
  const mine=mySide(i);
  const fort=canvases[i].closest(".fort");
  if(online)fort.dataset.mine=String(mine&&!!net.room);else delete fort.dataset.mine;
  $("controls"+i).hidden=online?!mine:mode==="cpu"&&i===1;
  $("role"+i).textContent=online?(mine?n.self:n.other):i===1&&mode==="cpu"?d.roleCPU:d["role"+i];
  $("hint"+i).textContent=online?(mine?d.hint0:""):i===1&&mode==="cpu"?d.hintCPU:d["hint"+i];
  canvases[i].tabIndex=online&&!mine?-1:0;
 }
}
async function enterRoom(value,host){
 if(net.opening||net.room&&!net.room.closed)return;
 const code=normalizeCode(value);
 if(!code){roomNotice="invalid";renderNet();return;}
 if(net.room?.closed)await net.leave();
 roomNotice=null;await net.open(code,host);
}
async function leaveOnline(){
 await net.leave();if(net.room||net.opening)return;roomNotice="left";
 if(new URLSearchParams(location.hash.slice(1)).has("room"))history.replaceState(null,"",location.pathname+location.search);
 renderNet();
}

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
const canPause=()=>mode!=="online"&&matchLive();
const running=()=>matchLive()&&(mode==="online"?net.paired:!duelPaused);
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
 $("outcome").textContent=limitDraw?netText().timeDraw:winner===null?d.draw:lang==="zh"?sideName(winner)+" "+d.win:sideName(winner)+" "+d.win;
 $("summary").textContent=match.sides.map(s=>s.sim.lives+" ♥").join("   :   ")+" · "+clock(match.elapsed);
 $("result").hidden=false;
 $("replay").focus({preventScroll:true});
}
function clock(sec){const t=Math.floor(sec);return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")}
function makeMatch(live=false){
 ready=live;limitDraw=false;duelPaused=false;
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
 if(mode===choice||matchLive())return;
 if(mode==="online")void leaveOnline();
 mode=choice;roomNotice=null;makeMatch(false);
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
 for(const id of ["cpu","local","online"]){
  $(id).classList.toggle("active",id===mode);$(id).setAttribute("aria-pressed",String(id===mode));$(id).disabled=matchLive();
 }
 if(mode==="online")$("intro").textContent=netText().intro;
 if(mode!=="online"){ $("replay").disabled=!graphicsReady||graphicsFailed;$("backEnd").textContent=d.campaign;}
 renderOnlineOwnership();renderNet();
 if(match?.ended&&!$("result").hidden)showResult();
 renderStatus();
 for(let i=0;i<2;i++){
  canvases[i].setAttribute("aria-label",sideName(i));
  $("lane"+i).setAttribute("aria-label",d.lane);
  for(const button of $("units"+i).children){
   const u=UNITS[+button.dataset.unit];
   button.querySelector(".unitName").textContent=u[lang];
   button.querySelector(".ability").textContent=lang==="zh"?u.hintZh:u.hintEn;
   button.setAttribute("aria-label",u[lang]+" "+u.cost+" "+(lang==="zh"?u.hintZh:u.hintEn));
  }
 }
}
for(let i=0;i<2;i++){
 for(let lane=0;lane<5;lane++){
  const btn=document.createElement("button");btn.type="button";btn.dataset.lane=lane;btn.textContent=lane+1;
  btn.addEventListener("click",()=>{if(!controllable(i))return;wakeAudio();match.sides[i].lane=lane;updateHUD();canvases[i].focus({preventScroll:true})});
  $("lane"+i).append(btn);
 }
 const info=document.createElement("div");
 info.className="unit-info";
 info.id="unit-info"+i;
 info.setAttribute("role","status");
 $("units"+i).after(info);
 for(const [u,unit] of UNITS.entries()){
  const btn=document.createElement("button");btn.type="button";btn.dataset.unit=u;
  btn.style.setProperty("--unit",unit.color);
  btn.innerHTML=hudIcon(unit.kind)+'<span class="unitName"></span><span class="cost">◆'+unit.cost+'</span><span class="ability"></span><span class="unlock"></span>';
  btn.setAttribute("aria-disabled","true");
  const inspect=()=>{info.dataset.unit=u;describeUnit(i)};
  btn.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")inspect()});
  btn.addEventListener("focus",inspect);
  // A long touch previews without spending supply, even if a lock expires mid-press.
  let held=false, timer;
  btn.addEventListener("pointerdown",event=>{
    if(!event.isPrimary)return;
    held=false;
    clearTimeout(timer);
    if(event.pointerType!=="mouse")timer=setTimeout(()=>{held=true;inspect()},400);
  });
  for(const type of ["pointercancel","pointerup","lostpointercapture"])
    btn.addEventListener(type,()=>clearTimeout(timer));
  btn.addEventListener("contextmenu",event=>event.preventDefault());
  btn.addEventListener("click",event=>{
    inspect();
    if(event.detail && held){held=false;return;}
    if(event.detail)btn.blur();
    if(!running()||!controllable(i)||!match.canSend(i,u))return;
    wakeAudio();deploy(i,u);canvases[i].focus({preventScroll:true});
  });
  $("units"+i).append(btn);
 }
 $("fire"+i).addEventListener("click",()=>{wakeAudio();shoot(i);canvases[i].focus({preventScroll:true})});
}
function describeUnit(i){
 const info=$("unit-info"+i),unit=UNITS[info.dataset.unit],zh=lang==="zh";
 const touch=coarsePointer.matches;
 let text=touch?(zh?"長按睇能力 · 輕觸派兵":"Hold for details · Tap to send"):
                (zh?"指向兵種睇能力 · 撳一下派兵":"Hover for details · Click to send");
 if(unit){
   const seconds=Math.ceil(unit.unlock-(match?.elapsed??0));
   text=unit[lang]+" · "+(zh?unit.hintZh:unit.hintEn)+" · ◆"+unit.cost;
   if(seconds>0)text+=zh?" · "+seconds+" 秒後解鎖":" · Unlocks in "+seconds+"s";
   else if(running()&&match.sides[i].gold<unit.cost)text+=zh?" · 補給不足":" · Low supply";
 }
 if(info.textContent!==text)info.textContent=text;
}
function updateHUD(){
 if(!match)return;
 for(let i=0;i<2;i++){
  const s=match.sides[i],l=s.sim.lives,coins=Math.floor(s.gold),live=running()&&controllable(i);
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
  $("units"+i).childNodes.forEach((n,j)=>{
   const seconds=Math.ceil(UNITS[j].unlock-match.elapsed);
   const disabled=String(!live||!match.canSend(i,j));
   if(n.getAttribute("aria-disabled")!==disabled)n.setAttribute("aria-disabled",disabled);
   const badge=n.querySelector(".unlock"),label=seconds>0?seconds+"s":"";
   if(badge.textContent!==label)badge.textContent=label;
  });
  describeUnit(i);
  $("fire"+i).disabled=!live||!s.sim.canLaunch();
 }
 $("time").textContent=clock(match.elapsed);
 $("phase").textContent=dic().phase[match.phase];
 if(match.ended){
  $("start").textContent=mode==="online"?netText().hostAgain:dic().start;
  for(const id of ["cpu","local","online"])$(id).disabled=false;
  renderNet();
 }
}
function shoot(i){
 if(!running()||!controllable(i))return;
 const p=positions[i];
 if(mode==="online")net.input(["f",p.angle,p.power]);else match.fire(i,p.angle,p.power);
 updateHUD();
}
function deploy(i,u){
 if(!running()||!controllable(i))return;
 if(mode==="online")net.input(["s",u,laneFor(i)]);else match.send(i,u);
 updateHUD();
}
function aim(i,e){
 const p=positions[i],b=originalWidth(canvases[i]);
 const pt=renderers[i]?.screenToBoard(e.clientX,e.clientY);
 const tx=pt?pt.x:clamp(((e.clientX-b.left)/b.width-.5)*15,-7,7);
 const tz=pt?pt.z:clamp(-9+((e.clientY-b.top)/b.height-.09)/.84*18,-9,9);
 const dy=BOARD.LAUNCH_Z-tz;
 if(dy>=.4){
  p.angle=clamp(aimLaunchAngle(tx,tz,BOARD.LAUNCH_Z),-1.32,1.32);
  p.power=clamp(.72+dy/42,.73,1);
 }else{
  p.angle=clamp(Math.atan2(-tx,Math.max(.62,-dy)),-1.32,1.32);
  p.power=clamp(.56+Math.hypot(tx,dy)/7,.57,1);
 }
}
for(const [i,c] of canvases.entries()){
 let pointer=null;
 c.addEventListener("pointerdown",e=>{if(!running()||!controllable(i)||pointer!==null||(e.pointerType==="mouse"&&e.button!==0))return;wakeAudio();pointer=e.pointerId;c.setPointerCapture(pointer);aim(i,e);});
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
 const [side,action,v]=cmd,i=mode==="online"?net.player:side;
 if(e.repeat&&action!=="aim")return;
 wakeAudio();
 if(action==="aim")positions[i].angle=clamp(positions[i].angle+v*.095,-1.32,1.32);
 else if(action==="fire")shoot(i);
 else if(action==="lane"){match.sides[i].lane=(match.sides[i].lane+v+5)%5;updateHUD()}
 else if(action==="send")deploy(i,v);
});
function startMatch(){
 if(!graphicsReady||graphicsFailed)return;
 wakeAudio();
 if(mode==="online"){
  if(net.host)net.start();
  else if(match?.ended){$("result").hidden=true;$("room-leave").focus();}
  return;
 }
 makeMatch(true);canvases[0].focus({preventScroll:true});
}
$("cpu").addEventListener("click",()=>applyMode("cpu"));
$("local").addEventListener("click",()=>applyMode("local"));
$("online").addEventListener("click",()=>applyMode("online"));
$("room-create").addEventListener("click",()=>void enterRoom(roomCode(),true));
$("room-menu").addEventListener("submit",e=>{
 e.preventDefault();
 const input=$("room-input").value;
 let raw=input;
 try{const url=new URL(input);raw=new URLSearchParams(url.hash.slice(1)).get("room")??input;}catch{}
 void enterRoom(raw,false);
});
$("room-copy").addEventListener("click",async()=>{
 if(!net.room||net.room.closed)return;
 const link=roomInvite(), field=$("room-invite");
 try{if(!navigator.clipboard)throw new Error("No clipboard");await navigator.clipboard.writeText(link);roomNotice="copied";}
 catch{field.value=link;field.hidden=false;field.focus();field.select();roomNotice="copyManual";}
 renderNet();
});
$("room-leave").addEventListener("click",()=>void leaveOnline());
$("backEnd").addEventListener("click",e=>{if(mode==="online"){e.preventDefault();void leaveOnline();}});
window.addEventListener("pagehide",e=>{if(!e.persisted)void net.room?.leave();});
$("duel-difficulty").addEventListener("change",e=>{difficulty=e.target.value;makeMatch(false);});
$("start").addEventListener("click",startMatch);
$("replay").addEventListener("click",startMatch);
$("lang").addEventListener("click",()=>{lang=lang==="zh"?"en":"zh";save("marblekeep_lang",lang);renderLabels();updateHUD();});
$("mute").addEventListener("click",()=>{soundOn=!soundOn;save("marblekeep_muted",soundOn?"0":"1");wakeAudio();renderLabels()});
document.addEventListener("visibilitychange",()=>{
 visible=!document.hidden;previous=0;accum=0;
 if(net.room?.other)void net.room.send("ping",visible&&graphicsReady&&!graphicsFailed);
});
let previous=0,accum=0;
function failGraphics(){
 graphicsReady=false;graphicsFailed=true;ready=false;
 $("start").disabled=true;$("replay").disabled=true;
 $("graphics-reload").hidden=false;
 status("fallback");
}
$("graphics-reload").addEventListener("click",()=>location.reload());
makeMatch(false);
const invitedCode=new URLSearchParams(location.hash.slice(1)).get("room");
if(invitedCode){applyMode("online");$("room-input").value=invitedCode.slice(0,32);void enterRoom(invitedCode,false);}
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
  graphicsReady=true;renderLabels();if(net.room)net.room.poll();
 }).catch(failGraphics);
}catch{failGraphics();}
function frame(time){
 requestAnimationFrame(frame);
 if(!visible){previous=0;return;}
 const dt=previous?Math.min(.12,(time-previous)*.001):0;previous=time;
 if(running()){
  accum+=dt;
  while(accum>=STEP){
   if(mode==="online"){
    const count=net.catchup?3:1;
    for(let i=0;i<count;i++)net.step();
   }else match.tick(STEP);
   accum-=STEP;
  }
 }
 if(time-lastHud>80){updateHUD();lastHud=time;}
 if(!graphicsReady||graphicsFailed)return;
 for(const [i,r] of renderers.entries()){
  const side=match.sides[i],s=side.sim,a=i===1&&mode==="cpu"?side:positions[i];
  const pts=running()&&s.canLaunch()&&(mode!=="online"||mySide(i))?s.computeAimTrajectory(Math.sin(a.angle),-Math.cos(a.angle),a.power):[];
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
window.duelState=()=>({mode,difficulty,ready,graphicsReady,online:mode==="online"?{state:net.state,player:net.room?net.player:null,round:net.round,paired:net.paired}:null,boards:renderers.map(r=>r?"3d":"unavailable"),elapsed:match.elapsed,phase:match.phase,ended:match.ended,winner:match.winner,sides:match.sides.map(s=>({hearts:s.sim.lives,supply:Math.floor(s.gold),lane:s.lane,queued:s.pending.length,marbles:s.sim.activeMarbleCount,enemies:s.sim.enemies.filter(e=>e.alive).map(e=>({kind:e.kind,lane:e.laneCol,z:Math.round(e.z*100)/100}))}))});
