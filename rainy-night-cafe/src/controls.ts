import { Raycaster, Plane, Vector2, Vector3 } from 'three';
import { STATION_BLUEPRINTS, STATION_IDS, TABLE_BLUEPRINTS } from './layout';
import { getLanguage, getStationLabel } from './i18n';
import { route } from './navigation';
import { cooking } from './cooking';
import type { AudioManager } from './audio';
import type { GameSimulation } from './simulation';
import type { CafeRenderer, Vec2, KitchenStationId } from './types';

const slots=STATION_IDS.map(id=>({...STATION_BLUEPRINTS[id].pos}));
const booths=TABLE_BLUEPRINTS.map(t=>({...t.pos}));
const prefs={tables:[0,1,2,3,4],pace:1, large:false, contrast:false, low:false, fps:60, stick:true, tap:true,
  layout:[...STATION_IDS],zoom:1,yaw:0};
const key='hk_cafe_controls_v1';
export function loadControls(){
  try{
    const saved=JSON.parse(localStorage.getItem(key)||'{}');
    for(const k of ['large','contrast','low','stick','tap'] as const)
      if(typeof saved[k]==='boolean')prefs[k]=saved[k];
    if([.75,1,1.25].includes(saved.pace))prefs.pace=saved.pace;
    if(saved.fps===30)prefs.fps=30;
    if(saved.zoom>=.8&&saved.zoom<=1.45)prefs.zoom=Number(saved.zoom);
    if(Math.abs(saved.yaw)<=25)prefs.yaw=Number(saved.yaw);
    if(Array.isArray(saved.tables)&&saved.tables.length===5&&new Set(saved.tables).size===5&&
       saved.tables.every((n:number)=>Number.isInteger(n)&&n>=0&&n<6))prefs.tables=saved.tables;
    if(Array.isArray(saved.layout)&&saved.layout.length===slots.length&&STATION_IDS.every(x=>saved.layout.includes(x)))prefs.layout=saved.layout;
  }catch{}
  prefs.layout.forEach((id,i)=>Object.assign(STATION_BLUEPRINTS[id].pos,slots[i]));
  document.body.dataset.low=prefs.low?'1':'0';
}
export function setupControls(sim:GameSimulation,scene:CafeRenderer,canvas:HTMLCanvasElement,audio:AudioManager){
  const pad=document.createElement('div');
  pad.id='analog-pad';pad.innerHTML='<span></span>';
  document.querySelector('#cafe-touch')!.append(pad);
  const stick={x:0,y:0};
  let pointer=-1,path:Vec2[]=[];
  function reset(){pointer=-1;stick.x=stick.y=0;pad.firstElementChild!.removeAttribute('style');path=[]}
  function drag(e:PointerEvent){
    if(e.pointerId!==pointer)return;
    const rect=pad.getBoundingClientRect();
    const x=e.clientX-rect.left-rect.width/2,y=e.clientY-rect.top-rect.height/2;
    const scale=Math.max(Math.hypot(x,y),32);
    stick.x=x/scale;stick.y=-y/scale;
    (pad.firstElementChild as HTMLElement).style.transform='translate('+stick.x*32+'px,'+(-stick.y*32)+'px)';
  }
  pad.onpointerdown=e=>{pointer=e.pointerId;pad.setPointerCapture(pointer);drag(e)};
  pad.onpointermove=drag;pad.onlostpointercapture=reset;
  window.addEventListener('blur',reset);
  canvas.addEventListener('pointerdown',e=>{
    if(!prefs.tap||sim.screen!=='playing'||e.button!==0)return;
    const r=canvas.getBoundingClientRect(),ray=new Raycaster();
    ray.setFromCamera(new Vector2((e.clientX-r.left)*2/r.width-1,1-(e.clientY-r.top)*2/r.height),scene.camera);
    const hit=ray.ray.intersectPlane(new Plane(new Vector3(0,1,0),0),new Vector3());
    if(hit)path=route(sim.player,hit,sim.upgrades.extraTable);
  });
  function apply(){
    sim.pace=prefs.pace;
    for(const id of ['stick','contrast','large','low','zoom','yaw'] as const)
      document.body.dataset[id]=typeof prefs[id]==='boolean'?(prefs[id]?'1':'0'):String(prefs[id]);
    prefs.layout.forEach((id,i)=>{
      Object.assign(STATION_BLUEPRINTS[id].pos,slots[i]);
      Object.assign(sim.stations[id].pos,slots[i]);
    });
    prefs.tables.forEach((slot,i)=>{
      const pos=booths[slot]??{x:-4.3,z:1.65};
      for(const table of [TABLE_BLUEPRINTS[i],sim.tables[i]]){
        Object.assign(table.pos,pos);
        Object.assign(table.seatPos,pos,{z:pos.z-.58});
      }
    });
    try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}
  }
  apply();
  const box=document.createElement('dialog');box.id='cafe-controls';document.body.append(box);
  window.addEventListener('cafe-settings',()=>{
    reset();
    const en=getLanguage()==='en', t=(zh:string,eng:string)=>en?eng:zh;
    const check=(id:string,label:string,value:boolean)=>'<label><input type="checkbox" name="'+id+'" '+(value?'checked':'')+'>'+label+'</label>';
    box.innerHTML=`<form method="dialog"><header><strong>${t('茶記設定','Café settings')}</strong><button>✓ ${t('完成','Done')}</button></header>
      <section><label>${t('節奏（無盡除外）','Pace (except endless)')}<select name="pace"><option value=".75">${t('休閒','Relaxed')}</option><option value="1">${t('標準','Normal')}</option><option value="1.25">${t('挑戰','Expert')}</option></select></label>
      <label>${t('畫面','Display')}<select name="fps"><option>60</option><option>30</option></select> FPS</label>
      ${check('stick',t('虛擬搖桿','Touch joystick'),prefs.stick)}
      ${check('tap',t('點地行路','Tap to walk'),prefs.tap)}
      ${check('low',t('省電畫質','Low graphics'),prefs.low)}
      ${check('large',t('放大標籤','Large labels'),prefs.large)}
      ${check('contrast',t('高對比圖案','Contrast patterns'),prefs.contrast)}
      ${check('skill',t('煮食挑戰','Cooking challenges'),cooking.enabled)}
      ${check('voice',t('廣東話（裝置語音）','Cantonese (device voice)'),audio.voice)}
      <label>${t('縮放','Zoom')}<input type="range" name="zoom" min=".8" max="1.45" step=".05" value="${prefs.zoom}"></label>
      <label>${t('角度','Angle')}<input type="range" name="yaw" min="-25" max="25" value="${prefs.yaw}"></label></section>
      <fieldset ${sim.screen==='title'?'':'disabled'}><legend>${t('廚房配置 · 點兩個位置對調','Kitchen · choose two spots to swap')}</legend>
      <div id="floor-plan"></div>
      ${t('卡位 · 5 號枱要升級先開放','Booths · #5 requires upgrade')}
      <div id="booth-plan"></div><button type="button" id="default-plan">${t('還原','Reset')}</button></fieldset>
      ${sim.screen!=='title'?t('返回主頁先可以改廚房配置。','Change the layout from the home screen.'):''}</form>`;
    const form=box.querySelector('form')!;
    form.querySelector<HTMLSelectElement>('[name=pace]')!.selectedIndex=[.75,1,1.25].indexOf(prefs.pace);
    form.querySelector<HTMLSelectElement>('[name=fps]')!.value=String(prefs.fps);
    form.oninput=ev=>{
      const el=ev.target as HTMLInputElement;
      switch(el.name){
        case 'skill': cooking.enabled=el.checked;break;
        case 'voice': audio.voice=el.checked;break;
        case 'stick': case 'contrast': case 'large': case 'low': case 'tap': prefs[el.name]=el.checked;break;
        case 'zoom':case 'yaw':case 'pace':case 'fps': prefs[el.name]=Number(el.value);break;
      }
      apply();
    };
    let first=-1,seat=-1;
    function draw(){
      const tables=box.querySelector('#booth-plan')!;
      tables.replaceChildren();
      for(const slot of [0,2,1,3,4,5]){
        const idx=prefs.tables.indexOf(slot);
        const b=document.createElement('button');
        b.type='button';b.textContent=idx<0?t('留空','Empty'):'#'+(idx+1);
        b.setAttribute('aria-pressed',String(seat===slot));
        b.onclick=()=>{
          if(seat<0)seat=slot;
          else{
            prefs.tables=prefs.tables.map(n=>n===seat?slot:n===slot?seat:n);
            seat=-1;apply();
          }
          draw();
        };
        tables.append(b);
      }
      const area=box.querySelector('#floor-plan')!;
      area.replaceChildren();
      prefs.layout.forEach((id:KitchenStationId,i)=>{
        const b=document.createElement('button');b.type='button';b.textContent=getStationLabel(id);
        b.style.gridArea=['1/4','2/4','3/4','4/4','5/4','1/1','1/2','1/3','3/2'][i];
        b.setAttribute('aria-pressed',String(first===i));
        b.onclick=()=>{
          if(first<0)first=i;
          else{[prefs.layout[first],prefs.layout[i]]=[id,prefs.layout[first]];first=-1;apply()}
          draw();
        };
        area.append(b);
      });
    }
    box.querySelector<HTMLButtonElement>('#default-plan')!.onclick=()=>{prefs.tables=[0,1,2,3,4];seat=-1;prefs.layout=[...STATION_IDS];first=-1;apply();draw()};
    draw();box.showModal();
  });
  return {prefs,stick,reset,move(input:Vec2,dt:number){
    if(sim.screen!=='playing'){reset();return input}
    if(input.x||input.z)path=[];
    while(path.length){
      const dx=path[0].x-sim.player.x,dz=path[0].z-sim.player.z,d=Math.hypot(dx,dz);
      if(d<.035){path.shift();continue}
      const factor=Math.min(1,Math.sqrt(d/Math.max(dt*7,.001)))/d;
      return {x:dx*factor,z:dz*factor};
    }
    return input;
  }};
}
