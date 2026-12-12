import {settings,clamp} from './handling.js';
import {season,ITEM_LABELS} from './model.js';
import {eventNames} from './events.js';
const $=q=>document.querySelector(q);
let wheel=0,gyro=null,zero=null,pop='',lastPad=0;
function deviceTilt(e){
 const axis=screen.orientation?.angle||0;
 const v=axis===90?e.beta:axis===270?-e.beta:e.gamma;
 if(!Number.isFinite(v))return;
 zero??=v;gyro=clamp((v-zero)/24,-1,1);
}
export async function preferences(key){
 const style=document.body.classList;
 style.toggle('wheel-mode',settings.controller===1);
 style.toggle('minimal',!settings.hud);
 if(settings.controller===2){
  try{
   if(typeof DeviceOrientationEvent==='undefined')throw Error();
   if(DeviceOrientationEvent.requestPermission){
     if(key!=='controller')return;
     if(await DeviceOrientationEvent.requestPermission()!=='granted')throw Error();
   }
   zero=null;window.addEventListener('deviceorientation',deviceTilt);
  }catch{
   settings.controller=0;const el=$('[data-pref="controller"]');
   if(el){el.value='0';el.parentNode.append('未能使用感應，已保留觸控。')}
  }
 }else{window.removeEventListener('deviceorientation',deviceTilt);gyro=zero=null}
}
export function initPilot(app){
 $('#hud-overlay').insertAdjacentHTML('beforeend',`<div id="gauge">
 <div id="gasline"><b>汽泡</b><meter max="100" value="0"></meter><span>0</span></div>
 <div id="valves"><button data-pop="quick">快閃 30</button><button data-pop="guard">護盾 55</button><button data-pop="burst">爆汽 100</button></div>
 </div><div id="rev"><strong></strong><i></i><small></small></div>
 <button class="pilot16" id="cycle" data-go="cycle">切換車手</button>
 <div id="alerts"></div><div id="plates">${Array.from({length:6},()=>'<span hidden></span>').join('')}</div>
 <div id="spare"></div><div id="startTip"></div>`);
 $('#touch-controls .touch-left').insertAdjacentHTML('beforeend','<button id="wheel16" aria-label="方向盤">▲</button>');
 document.body.insertAdjacentHTML('beforeend','<button id="exitClip" hidden>結束重播 ✕</button>');
 $('#exitClip').onclick=stopReplay;
 $('#valves').addEventListener('pointerdown',e=>{if(e.target.dataset.pop)pop=e.target.dataset.pop});
 window.addEventListener('keydown',e=>{
   if(e.code==='Escape'&&season.playback)stopReplay();
   if(!e.repeat&&app.sim.state.screen==='playing')pop={KeyQ:'quick',KeyR:'guard',KeyF:'burst'}[e.code]||pop;
 });
 const w=$('#wheel16');
 function adjust(e){
   const rect=w.getBoundingClientRect();
   wheel=clamp((e.clientX-rect.left-rect.width/2)/(rect.width*.4),-1,1);
   w.style.rotate=wheel*85+'deg';
 }
 w.onpointerdown=e=>{w.setPointerCapture(e.pointerId);adjust(e)};
 w.onpointermove=e=>{if(w.hasPointerCapture(e.pointerId))adjust(e)};
 w.onlostpointercapture=()=>{wheel=0;w.style.rotate=''};
 window.addEventListener('blur',()=>{pop='';wheel=0});
}
export function pilotInput(inp){
 if(settings.controller===1&&wheel||settings.controller===2&&gyro!=null&&Math.abs(gyro)>.08&&!inp.steerAxis){
   inp.thumbSteering=true;inp.steerAxis=settings.controller===1?wheel:gyro;
 }
 const pad=navigator.getGamepads?.()?.[0];
 const key=pad?.buttons[12]?.pressed?1:pad?.buttons[13]?.pressed?2:pad?.buttons[8]?.pressed?3:0;
 if(key&&key!==lastPad)pop=['','quick','guard','burst'][key];lastPad=key;
 inp.pop=pop;pop='';return inp;
}
export function showInstruments(sim,mode,net,changed){
 const s=sim.state,p=s.racers[0];
 if(changed){
  if(s.screen!=='gameover')stopReplay();
  $('#cycle').hidden=!(mode==='live'&&net?.watch);
  document.body.classList.toggle('watching',!!net?.watch);
  document.body.classList.toggle('launching',s.screen==='countdown');
  if(s.screen==='countdown'){zero=null;gyro=null;pop=''}
 }
 if(!['playing','countdown'].includes(s.screen))return;
 const gas=Math.floor(p.gas||0);
 $('#gasline meter').value=gas;$('#gasline span').textContent=gas;
 for(const b of $('#valves').children)b.disabled=gas<Number(b.textContent.split(' ')[1])||p.gasLock>0;
 $('#rev strong').textContent=Math.round(Math.max(0,p.speed*3.6))+' km/h';
 const degree=Math.round((p.slip||0)*57.296);
 $('#rev i').style.setProperty('--ratio',Math.min(1,p.drifting?p.driftCharge:p.speed/55));
 $('#rev small').textContent=p.drifting?degree+'° · '+(Math.abs(p.lateralVel)<3.7&&Math.abs(p.headingOffset)<.32&&p.driftCharge>=.28?'放手！':'控滑'):p.tow>.4?'尾流 '+Math.round(p.tow*100)+'%':'巡航';
 $('#spare').textContent=p.reserve?'備用 · '+ITEM_LABELS[p.reserve]:'';
 const cue=s.countdownTimer>.27&&s.countdownTimer<.63;
 $('#startTip').textContent=s.screen==='countdown'?(cue?'立即加油！':'最後一刻按油門起步'):s.raceTime<1.4&&p.launch?'完美起步！':'';
 const h=!s.challenge&&sim.track.hazards.list.find(o=>o.s>p.s&&o.s-p.s<Math.max(p.speed*1.45,18));
 const trap=s.traps.find(o=>o.s>p.s&&o.s-p.s<28);
 const danger=trap?.lateral??(h?h.lane(s.raceTime+(h.s-p.s)/Math.max(12,p.speed),s.fixedEvents?1:p.lap):null);
 $('#alerts').textContent=danger==null||p.onDockCut?'':(danger<p.lateral?'◀ ':'')+(trap?'陷阱':eventNames[sim.track.meta.index-1])+(danger>=p.lateral?' ▶':'');
}
export function saveClip(s){
 if(s.raceTime<s.clipAt&&s.screen!=='gameover')return;
 s.clipAt=s.raceTime+.083;
 s.tape.push({time:s.time,raceTime:s.raceTime,racers:s.racers.map(p=>({pos:{...p.pos},yaw:p.yaw,s:p.s,lateral:p.lateral,wheelSpin:p.wheelSpin,rank:p.rank,speed:p.speed,drifting:p.drifting,headingOffset:p.headingOffset,boostTimer:p.boostTimer,air:p.air,roll:p.roll,pitch:p.pitch,onDockCut:p.onDockCut,out:p.out}))});
 if(s.tape.length>94)s.tape.shift();
}
export function captureFinish(s,canvas){
 if(s.screen!=='gameover'||!s.playerFinished||s.challenge||s.photo||season.mode==='live')return;
 const target=$('#summary');
 try{
   s.photo=canvas.toDataURL('image/jpeg',.87);
   target.insertAdjacentHTML('beforeend',' <button data-go="photo">終點相</button>');
 }catch{s.photo='unavailable'}
}
export function review(s,p){
 const target=$('#summary'),opponent=s.racers.filter(r=>r!==p&&r.finished).sort((a,b)=>b.finishTime-a.finishTime)[0];
 const gap=opponent?Math.abs(opponent.finishTime-p.finishTime):0;
 if(s.bonus)target.append('　'+s.bonus);
 const div=document.createElement('div');div.id='stats16';
 div.textContent='開瓶 '+(p.pops||0)+'　捷徑 '+(p.cuts||0)+'　碰牆 '+(p.hits||0)+'　超車 '+(p.passes||0);
 if(gap&&gap<.5)div.append(' · 終點差距 '+gap.toFixed(3)+'s');
 target.append(div);
 if(s.tape?.length>2)target.insertAdjacentHTML('beforeend','<button data-go="replay">▶ 最後 8 秒</button>');
 if(s.racers.length>1){
   const podium=document.createElement('div');podium.id='podium';
   for(const r of s.racers.slice().sort((a,b)=>a.rank-b.rank).slice(0,3)){
    const name=document.createElement('b');name.textContent=r.rank+' '+r.config.nameZh;podium.append(name)
   }
   target.append(podium);
 }
}
export function openReplay(s){
 if(!s.tape?.length)return;
 season.playback=performance.now();$('#exitClip').hidden=false;document.body.classList.add('playing-clip');
}
function stopReplay(){season.playback=null;$('#exitClip').hidden=true;document.body.classList.remove('playing-clip')}
export function replayState(s,now){
 if(!season.playback)return s;
 const t=s.tape[0].raceTime+(now-season.playback)*.00082;
 const idx=s.tape.findIndex(k=>k.raceTime>t);
 if(idx<0){stopReplay();return s}
 const b=s.tape[idx],a=s.tape[Math.max(0,idx-1)],k=clamp((t-a.raceTime)/Math.max(.001,b.raceTime-a.raceTime),0,1);
 const racers=s.racers.map((r,i)=>{
  const x=a.racers[i],y=b.racers[i],m={...r,...x};
  for(const key of ['s','lateral','wheelSpin','pitch','roll'])if(Math.abs(y[key]-x[key])<100)m[key]=x[key]+(y[key]-x[key])*k;
  m.pos={};for(const key of ['x','y','z'])m.pos[key]=x.pos[key]+(y.pos[key]-x.pos[key])*k;
  m.prevPos=m.pos;m.yaw=x.yaw+Math.atan2(Math.sin(y.yaw-x.yaw),Math.cos(y.yaw-x.yaw))*k;
  m.prevYaw=m.yaw;m.prevS=m.s;m.prevLateral=m.lateral;m.prevPitch=m.pitch;m.prevRoll=m.roll;return m;
 });
 return {...s,screen:'playing',time:a.time,raceTime:t,racers,traps:[],pulseRings:[],speedGates:[],itemBoxes:[],particles:[],skids:[],ghostPose:null};
}
