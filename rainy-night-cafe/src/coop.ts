import { OnlineRoom } from './online';
import * as THREE from 'three';
import type { GameSimulation } from './simulation';
import type { CafeRenderer, Vec2 } from './types';
import { getLanguage, getHeldItemLabel } from './i18n';
import { SHIFT_LABELS } from './shifts';

const controls = [
  [],
  ['KeyW','KeyA','KeyS','KeyD','KeyE','KeyQ','KeyX','KeyZ','Tab','KeyN'],
  ['ArrowUp','ArrowLeft','ArrowDown','ArrowRight','Enter','ShiftRight','Slash','Period','Comma','Semicolon'],
  ['KeyI','KeyJ','KeyK','KeyL','KeyU','KeyO','KeyY','BracketRight','Digit0','BracketLeft'],
  ['KeyT','KeyF','KeyG','KeyH','KeyR','KeyV','KeyB','Minus','Backquote','Backslash'],
];
const shades = ['','#ffd880','#8de7fc','#a7edab','#ffb2dc'];
const copy = (zh:string,en:string) => getLanguage()==='en'?en:zh;
type Hands = Pick<GameSimulation,'player'|'trayItem'|'selectedOrderKey'|'stationChoiceOverride'>;
type Seat = Hands & { id:number; call:number; hint:string };
type Command = 'use'|'pass'|'adjust'|'swap'|'cycle'|'call'|'focus';
type Motion = Vec2 & { at:number };
const commands:Command[] = ['use','pass','adjust','swap','cycle','call'];

// Replicate only the shift, never methods, audio, browser settings or career saves.
const fields = [
  'screen','singleShift','night','nightTimer','nightElapsed','clearing','endless','cash',
  'totalRevenue','totalOrders','totalLost','nightStats','upgrades','tables','groupTable',
  'takeawayCustomers','checkoutQueue','stations','counters','popups','feedbackSpec',
  'feedbackKind','feedbackTimer','rushAnnounced','timelyStreak',
] as const;

function hands(sim:Hands):Hands {
  const {player,trayItem,selectedOrderKey,stationChoiceOverride}=sim;
  return {player,trayItem,selectedOrderKey,stationChoiceOverride};
}

// Swap only the operator context. Timers, inventory at stations and customers
// belong to a single shared simulation and advance exactly once per frame.
function operate(sim:GameSimulation, seat:Seat, fn:()=>void) {
  const first=hands(sim);
  Object.assign(sim,hands(seat));
  try {fn();}
  finally {
    Object.assign(seat,hands(sim));
    Object.assign(sim,first);
  }
}

type SceneAdapter = CafeRenderer & {
  scene?:THREE.Scene;
  playerModel?:THREE.Group;
  createItemMesh?:(item:string)=>THREE.Group;
  emitWaiterCharacter?:()=>void;
};
function crewDisplay(renderer:CafeRenderer, sim:GameSimulation) {
  const scene=renderer as SceneAdapter;
  const entries=new Map<number,{label:HTMLElement,model?:THREE.Group,food?:THREE.Group,key?:string}>();
  let members:Seat[]=[];
  let viewer=1;

  // Use the software renderer's existing character and tray primitives too.
  if (scene.emitWaiterCharacter) {
    const draw=scene.emitWaiterCharacter.bind(scene);
    scene.emitWaiterCharacter=()=>{
      draw();
      for (const seat of members) if(seat.id!==viewer)operate(sim,seat,draw);
    };
  }
  return (team:Seat[], me:number)=>{
    members=team; viewer=me;
    for(const [id,e] of entries) {
      if(!team.some(s=>s.id===id)) {
        e.label.remove();
        e.model?.removeFromParent();
        entries.delete(id);
      }
    }
    for(const {id,player:p,hint,call} of team) {
      if(!entries.has(id)){
        const label=document.createElement('span');
        label.className='crew-tag';
        label.style.background=shades[id];
        document.body.append(label);
        entries.set(id,{label});
      }
      const e=entries.get(id)!;
      const pos=new THREE.Vector3(p.x,2.02,p.z).project(renderer.camera);
      e.label.style.left=(pos.x+1)*50+'%';
      e.label.style.top=(1-pos.y)*50+'%';
      const held=p.heldItem?' · '+getHeldItemLabel(p.heldItem):'';
      const message=call>0?copy(' • 搭把手！',' • Help!'):id!==me && hint?' · '+hint:'';
      const text='P'+id+held+message;
      if (text!==e.label.textContent)e.label.textContent=text;
      if(id===me || !scene.playerModel || !scene.scene)continue;
      if(!e.model){
        e.model=scene.playerModel.clone();
        const tray=e.model.getObjectByName('TrayPivot');
        if(tray)for(const child of [...tray.children])if(child instanceof THREE.Group)tray.remove(child);
        scene.scene.add(e.model);
      }
      const model=e.model;
      model.position.set(p.x,0,p.z);
      model.rotation.y=p.yaw;
      const swing=p.isMoving?Math.sin(p.walkPhase)*.55:0;
      for(const [limb,angle] of Object.entries({LegL:swing,LegR:-swing,ArmL:p.heldItem?-.82:-swing*.6,ArmR:p.heldItem?-.82:swing*.6})){
        const bone=model.getObjectByName(limb);
        if(bone)bone.rotation.x=angle;
      }
      const tray=model.getObjectByName('TrayPivot');
      if(tray){
        tray.visible=Boolean(p.heldItem);
        tray.position.y=.96;
        const item=p.heldItem;
        const key=!item?'':item.kind==='bag'?'bag':item.kind==='dish'?item.recipe:item.item;
        if(e.key!==key){
          e.food?.removeFromParent();
          e.key=key;
          if(key && scene.createItemMesh){
            e.food=scene.createItemMesh(key);
            e.food.position.set(0,.02,0);
            tray.add(e.food);
          }
        }
      }
    }
  };
}

function lobby(){
  const style=document.createElement('style');
  style.textContent=`
  #crew {padding:clamp(14px,3vw,26px);max-width:min(94vw,510px);max-height:92dvh;margin:auto;
    overflow:auto;border:3px solid #282223;border-radius:23px;color:#282223;background:#fff5dc;
    box-shadow:0 6px #282223;font:700 14px/1.5 system-ui,sans-serif}
  body[data-crew="guest"] :is(#btn-hud-help,#btn-hud-menu,#btn-pause,#overlay-layer button){display:none}
  #crew::backdrop{background:#0e2027b8}
  #crew h2{font-size:24px;line-height:1.3;margin:0 0 12px;color:#a63425}
  #crew p{margin:10px 0;font-size:13px}
  #crew input,#crew button,#crew select,#crew-bar button{padding:8px 10px;font:inherit;
    color:#21242c;border:2px solid #302525;background:white;border-radius:12px;max-width:100%;min-width:0}
  #crew input{width:100%;user-select:text}
  #crew button,#crew-bar button{cursor:pointer;background:#ffdc87;box-shadow:0 2px #302525}
  #crew button:disabled{opacity:.5}
  #crew button.primary{background:#94e8c3}
  #crew .line{display:flex;align-items:center;gap:7px;margin:10px 0;flex-wrap:wrap}
  #crew .line>*{flex:auto}
  #crew output{display:block;color:#8a2f13;font-size:15px;user-select:text}
  #crew-bar{position:fixed;top:17%;right:6px;text-align:right;z-index:31;
    font:bold 12px system-ui;color:#fff;pointer-events:none;display:grid;justify-items:end;gap:5px}
  #crew-bar[hidden],#crew-bar button[hidden]{display:none}
  #crew-bar button{pointer-events:auto;padding:6px;min-height:30px;background:#fff3ce}
  #crew-bar span{padding:4px 6px;border-radius:8px;background:#261e25dd}
  .crew-tag{position:fixed;transform:translate(-50%,-108%);padding:2px 5px;
    z-index:6;font:800 clamp(10px,1.15vw,13px)/1.25 system-ui;color:#18232d;
    white-space:nowrap;border-radius:6px;border:1px solid #19232c;pointer-events:none}
  `;
  const dialog=document.createElement('dialog');
  dialog.id='crew';
  const bar=document.createElement('div');
  bar.id='crew-bar';
  bar.hidden=true;
  document.head.append(style);
  document.body.append(dialog,bar);
  return {dialog,bar};
}

export function createCoop(sim:GameSimulation,renderer:CafeRenderer,syncTouch:()=>void=()=>{}){
  const {dialog,bar}=lobby();
  const draw=crewDisplay(renderer,sim);
  const seats=new Map<number,Seat>();
  const motion=new Map<number,Motion>();
  const keys=new Set<string>();
  let mode:'off'|'local'|'host'|'guest'='off';
  let me=1,code='',socket:WebSocket|OnlineRoom|undefined;
  let lastSend=0, lastMove='', lastElapsed=0;
  const idle={x:0,z:0};
  const $=<T extends HTMLElement=HTMLElement>(s:string)=>dialog.querySelector<T>(s)!;
  const status=(s:string)=>{ $('output').textContent=s; };
  const send=(msg:object)=>{
    if(socket?.readyState===WebSocket.OPEN && socket.bufferedAmount<131072)socket.send(JSON.stringify(msg));
  };
  function spawn(id:number):Seat{
    const pos=sim.resolveCollisions(1.5+(id===3?1.2:id===4?-1.2:0),id===2?.65:-.6);
    return {id,player:{...sim.player,...pos,heldItem:null},trayItem:null,selectedOrderKey:null,
      stationChoiceOverride:{},hint:'',call:0};
  }
  function resetCrew(){
    for(const id of seats.keys())seats.set(id,spawn(id));
    seats.set(1,{...spawn(1),...hands(sim)});
    motion.clear();
    keys.clear();
  }
  function stop(){
    const guest=mode==='guest';
    mode='off'; me=1; code='';
    lastSend=0;lastMove='';
    const old=socket; socket=undefined; old?.close();
    seats.clear();keys.clear();motion.clear();
    bar.hidden=true; draw([],1);
    delete document.body.dataset.crew;
    if(guest)sim.resetAll();
  }
  function leave(){
    stop();
    dialog.close();
    if(sim.screen!=='title')sim.resetAll();
  }
  function tools(){
    document.body.dataset.crew=mode;
    bar.hidden=false;
    bar.innerHTML=`<span></span>
      <button data-pass>${copy('交收','Pass')} Q</button>
      <button data-call>${copy('幫手','Help')} N</button>
      <button data-out>${copy('離隊','Leave')}</button>`;
    bar.querySelector<HTMLButtonElement>('[data-out]')!.onclick=leave;
    bar.querySelector<HTMLButtonElement>('[data-pass]')!.onclick=()=>action('pass');
    bar.querySelector<HTMLButtonElement>('[data-call]')!.onclick=()=>action('call');
    updateRoster();
  }
  function updateRoster(){
    const text='P'+me+' · '+seats.size+'/4 '+code;
    const label=bar.querySelector('span');
    if(label && label.textContent!==text)label.textContent=text;
    if(dialog.open && mode==='host'){
      status(copy('房號 ','Room ')+code+' · '+seats.size+'/4');
      $<HTMLButtonElement>('[data-start]').disabled=seats.size<2;
    }
  }
  function start(){
    sim.startShift(Number($<HTMLSelectElement>('select').value));
    resetCrew();lastElapsed=0;
    tools();dialog.close();
  }
  function open(note=''){
    stop();
    dialog.innerHTML=`
      <h2>${copy('伙計開工','Team shift')} · 2–4 P</h2>
      <label>${copy('更期','Shift')} <select>${SHIFT_LABELS.map((s,i)=>'<option value="'+(i+1)+'">'+s.title[getLanguage()==='en'?1:0]+'</option>').join('')}</select></label>
      <p>${copy('同機鍵盤 ｜ 移動、互動、交收、改單、換盤、轉單、求助','Keyboard ｜ Move, serve, pass, adjust, tray, ticket, help')}</p>
      <p>P1　WASD　E　Q　X　Z　Tab　N<br>
         P2　←↑↓→　Enter　RShift　/　.　,　;<br>
         P3　IJKL　U　O　Y　]　0　[<br>
         P4　TFGH　R　V　B　–　~　＼</p>
      <div class="line">${[2,3,4].map(n=>'<button class="primary" data-local="'+n+'">'+copy('同機 ','Local ')+n+'P</button>').join('')}</div>
      <details open><summary>${copy('網上合作 · 2–4 人','Online · 2–4 players')}</summary>
        <p>${copy('房主開房後分享房號。只同信任嘅朋友分享，入房後用 P1 鍵位。','Host shares a room code. Join trusted friends only. Each player uses P1 keys.')}</p>
        <details><summary>${copy('進階 · 自訂伺服器','Advanced · custom relay')}</summary><input aria-label="Relay URL" placeholder="Supabase Realtime" type="url" id="crew-url"></details>
        <div class="line"><button data-host>${copy('開房','Host')}</button>
        <input aria-label="Room" placeholder="${copy('10 位房號','Room code')}" maxlength="10" style="width:120px" id="crew-code">
        <button data-join>${copy('加入','Join')}</button></div>
      </details>
      <output aria-live="polite"></output>
      <div class="line"><button data-back>${copy('返回','Back')}</button>
      <button class="primary" data-start disabled>${copy('房主開檔','Start team shift')}</button></div>`;
    if(location.port==='8787')$<HTMLInputElement>('#crew-url').value='ws://'+location.host+'/coop';
    dialog.querySelectorAll<HTMLButtonElement>('[data-local]').forEach(b=>b.onclick=()=>{
      stop();mode='local';
      for(let i=1;i<=Number(b.dataset.local);i++)seats.set(i,spawn(i));
      start();
    });
    $('[data-back]').onclick=leave;
    $('[data-start]').onclick=()=>{if(mode==='host' && seats.size>=2)start();};
    $('[data-host]').onclick=()=>connect(true);
    $('[data-join]').onclick=()=>connect(false);
    status(note);
    if(!dialog.open)dialog.showModal();
  }
  dialog.oncancel=()=>stop();
  function execute(id:number,cmd:Command,option?:number,key?:string){
    const s=seats.get(id);
    if(!s || sim.screen!=='playing')return;
    if(cmd==='call'){s.call=2.5;return;}
    if(cmd==='pass'){
      const p=sim.player;
      const other=[...seats.values()].filter(t=>t.id!==id && !t.player.heldItem)
        .map(t=>({t,d:Math.hypot(t.player.x-p.x,t.player.z-p.z)})).sort((a,b)=>a.d-b.d)[0];
      if(!p.heldItem || !other || other.d>2.1){s.call=1.5;return;}
      other.t.player.heldItem=p.heldItem;
      p.heldItem=sim.trayItem;
      sim.trayItem=null;
    }else if(cmd==='adjust')sim.seasonDrink();
    else if(cmd==='swap')sim.swapTray();
    else if(cmd==='cycle')sim.cycleSelectedOrder();
    else if(cmd==='focus' && key && sim.getActiveOrderedTickets().some(t=>t.key===key))sim.selectOrder(key);
    else if(cmd==='use')sim.interact(option);
  }
  function action(cmd:Command,option?:number,key?:string){
    if(mode==='guest')send({type:'input',data:{cmd,option,key}});
    else execute(1,cmd,option,key);
  }
  function applySnapshot(data:{state:Partial<GameSimulation>,team:Seat[]}){
    if(!data || !Array.isArray(data.team) || !data.team.some(s=>s.id===me))return;
    const mine=data.team.find(s=>s.id===me)!;
    const state=data.state;
    if(!state.singleShift || !['playing','paused','night_summary','gameover'].includes(state.screen!) ||
      !Number.isInteger(state.night) || !SHIFT_LABELS[state.night!-1] || data.team.length>4)throw Error('Bad shift');
    const screen=sim.screen;
    const shift:Partial<GameSimulation>={};
    for(const field of fields){
      if(!Object.hasOwn(state,field))throw Error('Bad shift field');
      Object.assign(shift,{[field]:state[field]});
    }
    Object.assign(sim,shift,hands(mine));
    seats.clear();
    for(const s of data.team)seats.set(s.id,s);
    if(dialog.open){dialog.close();tools();}
    updateRoster();
    if(sim.screen!==screen)syncTouch();
  }
  function handleInput(id:number,data:{cmd?:Command,option?:number,key?:string,x?:number,z?:number}){
    if(!data || id===1 || !seats.has(id) || sim.screen!=='playing')return;
    const {cmd,option,key,x,z}=data;
    if(cmd && (commands.includes(cmd) || cmd==='focus')){
      if(option!==undefined && (!Number.isInteger(option)||option<0||option>100))return;
      operate(sim,seats.get(id)!,()=>execute(id,cmd,option,key));
    }else if(typeof x==='number' && typeof z==='number' && Math.abs(x)<=2 && Math.abs(z)<=2){
      motion.set(id,{x,z,at:performance.now()});
    }
  }
  function connect(host:boolean){
    const room=$<HTMLInputElement>('#crew-code').value.trim().toUpperCase();
    if(!host && !/^[0-9A-F]{10}$/.test(room))return status(copy('請輸入完整房號','Enter a 10-character code'));
    stop();
    let ws:WebSocket|OnlineRoom;
    try{
      const relay=$<HTMLInputElement>('#crew-url').value.trim();
      if(!relay)ws=new OnlineRoom(host,room);
      else {
      const url=new URL(relay);
      if(!['ws:','wss:'].includes(url.protocol))throw Error();
      ws=new WebSocket(url);
      }
    }catch{return status(copy('請檢查連線網址','Check the relay URL'));}
    socket=ws;
    $<HTMLButtonElement>('[data-start]').disabled=true;
    status(copy('連線中…','Connecting…'));
    const timeout=setTimeout(()=>{if(socket===ws && !code)ws.close(host?4002:4001);},15000);
    ws.onopen=()=>{if(socket===ws)send({type:host?'host':'join',code:room});};
    ws.onclose=evt=>{
      clearTimeout(timeout);
      if(socket!==ws)return;
      const issue=evt.code===4001?copy('房號錯誤或已滿','Room unavailable'):
        copy('連線中斷，請檢查網絡或重新開房。','Disconnected. Check relay or create another room.');
      if(mode==='host' && sim.screen!=='title'){stop();sim.resetAll();}
      open(issue);
    };
    ws.onmessage=evt=>{
      if(socket!==ws)return;
      try{
        if(typeof evt.data!=='string'||evt.data.length>65536)throw Error();
        // Received words and captions can end up in the existing badge markup.
        const msg=JSON.parse(evt.data,(k,v)=>{
          if(['__proto__','constructor','prototype'].includes(k) ||
             /[<>"'&]/.test(k) || typeof v==='string' && /[<>"'&]/.test(v))throw Error();
          return v;
        });
        if(msg.type==='welcome' && !code){
          if(!(host?msg.id===1:[2,3,4].includes(msg.id)) || !/^[0-9A-F]{10}$/.test(msg.code))throw Error();
          me=msg.id;code=msg.code;
          mode=host?'host':'guest';
          seats.set(me,spawn(me));
          if(host)updateRoster();
          else status('P'+me+copy(' · 已入房，等房主開檔',' · Waiting for host'));
        }else if(mode==='host' && [2,3,4].includes(msg.id)){
          if(msg.type==='join')seats.set(msg.id,spawn(msg.id));
          if(msg.type==='leave'){seats.delete(msg.id);motion.delete(msg.id);}
          if(msg.type==='input')handleInput(msg.id,msg.data);
          else updateRoster();
        }else if(mode==='guest' && msg.type==='state')applySnapshot(msg.data);
      }catch{ws.close(4000,'invalid data');}
    };
  }

  window.addEventListener('cafe-coop',()=>open());
  window.addEventListener('blur',()=>keys.clear());
  window.addEventListener('keyup',e=>keys.delete(e.code));
  window.addEventListener('keydown',e=>{
    if(dialog.open){e.stopImmediatePropagation();return;}
    if(mode==='off'||e.metaKey||e.ctrlKey||e.altKey)return;
    if(mode==='guest' && ['Escape','KeyC','KeyP'].includes(e.code)){
      e.preventDefault();e.stopImmediatePropagation();return;
    }
    if(sim.screen!=='playing')return;
    for(let id=1;id<=(mode==='local'?seats.size:1);id++){
      const i=controls[id].indexOf(e.code);
      if(i===-1 || id===1 && i<=4)continue;
      e.preventDefault();e.stopImmediatePropagation();
      if(i<4)keys.add(e.code);
      else if(!e.repeat){
        if(id===1)action(commands[i-4]);
        else operate(sim,seats.get(id)!,()=>execute(id,commands[i-4]));
      }
      return;
    }
  },true);
  document.addEventListener('click',e=>{
    if(mode!=='guest' || dialog.open || !(e.target instanceof Element))return;
    const target=e.target.closest<HTMLElement>('[data-order],[data-select-order],[data-station-choice],#cafe-customize,#cafe-tray-swap,#btn-pause,#btn-hud-menu,#btn-hud-help,#overlay-layer');
    if(!target)return;
    e.preventDefault();e.stopImmediatePropagation();
    if(target.dataset.stationChoice!==undefined)action('use',Number(target.dataset.stationChoice));
    else if(target.dataset.order || target.dataset.selectOrder)action('focus',undefined,target.dataset.order||target.dataset.selectOrder);
    else if(target.id==='cafe-customize')action('adjust');
    else if(target.id==='cafe-tray-swap')action('swap');
  },true);
  function localMove(id:number):Vec2{
    const [up,left,down,right]=controls[id].map(k=>Number(keys.has(k)));
    const basis=renderer.getCameraBasisXZ();
    return {
      x:basis.right.x*(right-left)+basis.forward.x*(up-down),
      z:basis.right.y*(right-left)+basis.forward.y*(up-down),
    };
  }
  return {
    get local(){return mode==='local';},
    interact(option?:number){
      if(mode==='guest')action('use',option);
      else sim.interact(option);
    },
    step(dt:number,move:Vec2,tick:()=>void){
      if(mode==='off'){tick();return;}
      if(dialog.open)return;
      const now=performance.now();
      if(mode==='guest'){
        const current=move.x+','+move.z;
        if((current!==lastMove && (current==='0,0'||now-lastSend>=45)) || (current!=='0,0'&&now-lastSend>200)){
          send({type:'input',data:move});
          lastMove=current;lastSend=now;
        }
      }else{
        if(sim.screen==='title'){stop();return;}
        if(sim.nightElapsed<lastElapsed)resetCrew();
        if(sim.screen==='playing'){
          for(const [id,s] of seats){
            s.call=Math.max(0,s.call-dt);
            if(id===1)continue;
            const input=motion.get(id);
            const dir=mode==='local'?localMove(id):input && now-input.at<650?input:idle;
            operate(sim,s,()=>{
              sim.updatePlayer(dt,dir);
              s.hint=sim.getNearestInteractable()?.actionText || '';
            });
          }
        }
        tick();
        lastElapsed=sim.nightElapsed;
        Object.assign(seats.get(1)!,hands(sim),{hint:sim.getNearestInteractable()?.actionText||''});
        if(mode==='host' && now-lastSend>=50){
          lastSend=now;
          const state=Object.fromEntries(fields.map(field=>[field,sim[field]]));
          send({type:'state',data:{state,team:[...seats.values()]}});
        }
      }
      draw(sim.screen==='playing'?[...seats.values()]:[],me);
    }
  };
}
