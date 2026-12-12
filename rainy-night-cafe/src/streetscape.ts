import * as T from 'three';
import { STATION_IDS } from './layout';
import type { GameSimulation } from './simulation';

// Batch the miniature props. A row of tenements, all its windows, shopfronts,
// lanterns, tiles and fittings cost only one submission per primitive shape.
class Props {
  private pieces: [number, T.Matrix4, number][] = [];
  private transform = new T.Object3D();
  add(x:number,y:number,z:number,w:number,h:number,d:number,color:number,shape=0,yaw=0,roll=0) {
    const t=this.transform;
    t.position.set(x,y,z);
    t.scale.set(w,h,d);
    t.rotation.set(0,yaw,roll);
    t.updateMatrix();
    this.pieces.push([shape,t.matrix.clone(),color]);
  }
  batch(parent:T.Object3D, lit=true) {
    const material=lit?new T.MeshStandardMaterial({roughness:.62}):new T.MeshBasicMaterial();
    const color=new T.Color();
    for (const kind of new Set(this.pieces.map(p=>p[0]))) {
      const list=this.pieces.filter(p=>p[0]===kind);
      const geometry=kind===1 ? new T.CylinderGeometry(.5,.5,1,12) :
        kind===2 ? new T.SphereGeometry(.5,10,6) : new T.BoxGeometry();
      const batch=new T.InstancedMesh(geometry,material,list.length);
      list.forEach(([,matrix,tint],i)=>{
        batch.setMatrixAt(i,matrix);
        batch.setColorAt(i,color.setHex(tint));
      });
      parent.add(batch);
    }
  }
}

const palettes=[
  [0x23665e,0xe8d4a1,0x376452,0x92baa7,0x6a9386],
  [0x163c38,0xffcf77,0xae2334,0xc5e5d1,0x9ac1b2],
  [0x68332a,0xf1be71,0xb7562a,0xf8dbb6,0xefa96c],
  [0x283955,0xe7b158,0x294675,0xe1e8ea,0xa2b2c1],
  [0x2c234b,0xff79aa,0x77397e,0xa29dd9,0x8276aa],
];
const districts=['深水埗','旺角','中環','銅鑼灣','油麻地','西貢','大澳','山頂'];
const brass=0xe8b266,steel=0xacc2bf,dark=0x203435,ivory=0xffedbe;

function tiles() {
  const c=document.createElement('canvas');
  c.width=c.height=256;
  const ctx=c.getContext('2d')!;
  ctx.fillStyle='#b2aea0';ctx.fillRect(0,0,256,256);
  for(let x=0;x<4;x++)for(let y=0;y<4;y++){
    ctx.fillStyle=(x+y)%2?'#fff8e9':'#e9e6d7';
    ctx.fillRect(64*x+1,64*y+1,62,62);
    ctx.save();
    ctx.translate(x*64,y*64);
    ctx.rotate(Math.PI/4);
    ctx.fillStyle='#708679';ctx.fillRect(-7,-7,14,14);
    ctx.restore();
  }
  const texture=new T.CanvasTexture(c);
  texture.colorSpace=T.SRGBColorSpace;
  texture.wrapS=texture.wrapT=T.RepeatWrapping;
  texture.repeat.set(8,6.333);
  texture.anisotropy=4;
  return texture;
}

function marquee(scene:T.Scene) {
  const c=document.createElement('canvas');
  c.width=768;c.height=256;
  const ctx=c.getContext('2d')!;
  const map=new T.CanvasTexture(c);
  map.colorSpace=T.SRGBColorSpace;
  map.anisotropy=4;
  const sign=new T.Mesh(new T.BoxGeometry(4.56,1.52,.12),new T.MeshBasicMaterial({map}));
  sign.position.set(-7.13,2.74,-7.35);
  scene.add(sign);
  return (name:string,district:number,theme:number)=>{
    const [base,trim]=palettes[theme];
    const css=(n:number)=>'#'+n.toString(16).padStart(6,'0');
    ctx.fillStyle=css(base);ctx.fillRect(0,0,768,256);
    ctx.lineWidth=7;ctx.strokeStyle=css(trim);
    ctx.strokeRect(8,8,752,240);ctx.lineWidth=2;ctx.strokeRect(19,19,730,218);
    ctx.textAlign='center';
    ctx.fillStyle='#fff5cc';ctx.font='900 120px serif';
    ctx.fillText(name,384,150,686);
    ctx.fillStyle=css(trim);ctx.font='bold 42px sans-serif';
    ctx.fillText('◆   '+districts[district]+'   ·   港 式 冰 室   ◆',384,211);
    map.needsUpdate=true;
  };
}

function fittings(scene:T.Scene) {
  const props=new Props(),lights=new Props();
  const put=props.add.bind(props), glow=lights.add.bind(lights);
  // Cornice, fluted timber lower wall, brass inlay, enamel floor border.
  put(0,3.93,-7.6,19.6,.2,.44,dark);
  put(0,3.81,-7.37,19.5,.07,.04,brass);
  put(0,1.29,-7.42,19.3,.07,.08,brass);
  for(let x=-9.45;x<9.5;x+=.34) put(x,.58,-7.46,.04,1.1,.04,0x346756);
  for(const x of [-9.23,.57,9.24]) put(x,.017,0,.085,.01,15.15,0x355852);
  for(const z of [-7.26,7.33]) put(0,.02,z,18.52,.012,.095,0x355852);
  put(0,-.28,0,19.42,.54,15.4,dark);
  put(0,-.14,7.72,19.4,.044,.04,brass);
  // Brushed steel extraction hood, swinging ladles and stacked plates.
  put(1.6,2.96,-7.14,1.85,.42,.69,steel);
  put(1.6,3.5,-7.27,.78,.75,.4,0x98a5aa);
  for(let i=0;i<13;i++)put(.8+i*.13,2.96,-6.78,.066,.25,.03,dark);
  glow(1.6,2.71,-6.89,1.68,.08,.12,0xffdd88);
  put(5.9,2.35,-7.32,2.1,.055,.08,brass);
  for(let i=0;i<5;i++){
    put(5.2+i*.35,2.1,-7.31,.048,.48,.06,dark);
    put(5.2+i*.35,1.8,-7.31,.21,.26,.1,steel,2);
  }
  for(const x of [5.35,6.15,6.95]){
    put(x,3.14,-7.21,.31,.41,.31,0xc63726,1);
    put(x,3.15,-7.21,.32,.18,.32,ivory,1);
  }
  put(6.15,2.91,-7.24,2.88,.09,.5,dark);
  for(const z of [-2,-1.52,-1.04,-.56,0,.48,.96]){
    for(let i=0;i<5;i++)put(9.2,1.62+i*.056,z,.36,.04,.36,ivory,1);
  }
  put(9.2,1.55,-.55,.52,.08,3.7,dark);
  // CRT with rotary controls, twin aerial and colour bars.
  put(8.44,2.62,-7.13,1.49,1.15,.65,0x4e2c22);
  put(8.32,2.62,-6.79,1.08,.88,.08,dark);
  [0xe9d5ac,0xefa953,0x48afad,0x49806c,0xde6389,0xb8303e,0x354987].forEach((c,i)=>glow(7.9+i*.14,2.62,-6.735,.14,.72,.04,c));
  for(const dir of [-1,1]){
    put(9,2.63+dir*.18,-6.75,.14,.14,.14,brass,2);
    put(8.44+dir*.15,3.36,-7.13,.035,.64,.04,steel,0,0,-dir*.57);
  }
  for(let z=-6;z<7;z+=3){
    put(-9.6,3.97,z,.35,.12,2.94,brass);
    put(-9.39,1.03,z,.31,.13,2.91,0x6d4330);
    for(let i=-2;i<=2;i++){
      const x=-9.38+i*.035;
      put(x,1.46,z+i*.08,.095,.55,.11,i%2?0x498864:0x77ab66,2,0,-i*.2);
    }
    put(-9.4,1.18,z,.28,.28,.28,0xb85d40,1);
  }
  props.batch(scene);lights.batch(scene,false);
  const fan=new T.Group(), blades=new Props();
  for(let i=0;i<4;i++){
    const a=i*Math.PI/2;
    blades.add(.4*Math.cos(a),.4*Math.sin(a),0,.66,.19,.054,0x689c8a,0,0,a);
  }
  blades.add(0,0,0,.32,.32,.22,brass,2);blades.batch(fan);
  fan.position.set(0,2.7,-6.92);scene.add(fan);
  return fan;
}

function street(scene:T.Scene) {
  const buildings=new Props(), bulbs=new Props(),taxi=new Props(),person=new Props();
  const put=buildings.add.bind(buildings),glow=bulbs.add.bind(bulbs);
  put(-13.8,-.19,0,8,.26,31,0x1b2e3c);
  put(-10.55,-.035,0,1.44,.12,24,0x566872);
  for(let k=-6;k<7;k++){
    const z=k*2.2;
    put(-14.6,2.85,z,1.8,6,2.16,k%2?0x243449:0x20505a);
    for(let y=2.7;y<6;y+=1.65){
      for(const dz of [-.48,.48]){
        glow(-13.68,y,z+dz,.05,.89,.77,k%3===0?0xf3b579:dz<0?0x49718a:0x132132);
        put(-13.63,y,z+dz,.07,.96,.045,dark);
      }
      put(-13.53,y-.53,z,.38,.12,2.12,0x708097);
      put(-13.48,y-.36,z+.45,.42,.47,.82,0x83909b);
      for(let j=0;j<3;j++) put(-13.26,y-.49+.11*j,z+.51,.03,.055,.49,dark);
    }
    glow(-13.55,1.62,z,.44,.23,2.1,k%2?0xff6293:0x5bdbc9);
    put(-11.34,.008,z,.07,.02,2.22,0xefad4a);
    put(-11.48,.008,z,.07,.02,2.22,0xefad4a);
    for(let i=0;i<6;i++)glow(-12.6+Math.cos(i*4+k)*.44,.009,z+.03*i,.6+i*.084,.01,.035,k%2?0x8a3953:0x37676c);
  }
  buildings.batch(scene);bulbs.batch(scene,false);
  const cab=new T.Group(),walker=new T.Group();
  taxi.add(0,.53,0,1.48,.57,3.48,0xc92330);
  taxi.add(0,1,-.08,1.28,.47,2.03,0x183141);
  taxi.add(0,1.26,-.08,1.35,.1,2.15,0xd9dce5);
  taxi.add(0,1.43,-.16,.49,.2,.23,ivory);
  for(const dir of [-1,1]){
    taxi.add(dir*.66,1,0,.055,.5,.11,steel);
    taxi.add(dir*.48,.59,1.75,.32,.21,.04,0xffe583);
    for(const z of [-1.12,1.12])taxi.add(dir*.69,.3,z,.23,.59,.59,0x131923,2);
  }
  taxi.batch(cab);
  person.add(0,.83,0,.45,.8,.29,0xeaa04a);
  person.add(0,1.36,0,.38,.41,.39,0xdeae7f,2);
  person.add(0,1.76,0,1.56,.42,1.56,0xe75765,2);
  person.add(.23,1.36,0,.04,.77,.04,steel,1);
  for(const d of [-1,1])person.add(.11*d,.23,.11*d,.14,.53,.14,dark);
  person.batch(walker);
  const bus=new T.Group(),body=new Props();
  body.add(0,.79,0,1.65,1.12,5.2,0xffdd89);
  body.add(0,1.61,0,1.61,.78,5.14,0x233b47);
  body.add(0,2.06,0,1.7,.22,5.25,0x199267);
  for(const dir of [-1,1]){
    for(let k=-2;k<=2;k++)body.add(dir*.81,1.66,k,.05,.87,.095,ivory);
    for(const z of [-1.7,1.7])body.add(dir*.74,.31,z,.28,.7,.7,0x161c23,2);
    body.add(dir*.58,.72,2.61,.28,.16,.05,ivory);
  }
  body.batch(bus);
  scene.add(cab,walker,bus);
  return {cab,walker,bus};
}

export function tableSetting(booth:T.Group) {
  const p=new Props();
  p.add(.4,.765,.02,.27,.018,.42,ivory);
  for(let i=0;i<4;i++)p.add(.4,.778,-.13+.07*i,.22,.008,.025,i===0?0xd23632:dark);
  p.add(-.39,.855,.015,.115,.22,.115,0xb03323,1);
  for(let i=-1;i<2;i++)p.add(-.39+.03*i,1,.015,.016,.225,.016,brass,0,0,-i*.11);
  p.batch(booth);
}

// One instanced stream for all steam, oil sparks and ice shards.
function cooking(scene:T.Scene, sim:GameSimulation) {
  const fx=new T.InstancedMesh(new T.IcosahedronGeometry(.5),new T.MeshBasicMaterial({
    transparent:true,opacity:.69,depthWrite:false,
  }),STATION_IDS.length*9);
  const t=new T.Object3D(),color=new T.Color();
  fx.frustumCulled=false;
  scene.add(fx);
  return (time:number)=>{
    let count=0;
    for(const sid of STATION_IDS){
      const station=sim.stations[sid];
      if(station.status!=='cooking')continue;
      const hot=['griddle','bakery','curry'].includes(sid);
      const cold=sid==='ice'||sid==='prep';
      for(let i=0;i<9;i++){
        const a=i*2.38;
        const phase=(time*(cold?2:hot?1.7:.85)+i/9)%1;
        const r=.1+phase*.14;
        const size=Math.sin(phase*Math.PI)*(hot||cold ? .12 : .18);
        t.position.set(station.pos.x+Math.sin(a+phase)*r,1.15+
          (cold||hot?Math.sin(phase*Math.PI)*.55:phase*.96),station.pos.z+Math.cos(a)*r);
        t.scale.set(size,size*(hot?2.2:1),size);
        t.updateMatrix();
        fx.setMatrixAt(count,t.matrix);
        fx.setColorAt(count++,color.setHex(hot?(i%2?0xff8935:0xffdf78):cold?0xc3efff:0xfffcf5));
      }
    }
    fx.count=count;
    fx.visible=count>0;
    if(count){
      fx.instanceMatrix.needsUpdate=true;
      fx.instanceColor!.needsUpdate=true;
    }
  };
}

export function streetscape(scene:T.Scene,sim:GameSimulation) {
  const {cab,walker,bus}=street(scene);
  const postcard=document.createElement('canvas');
  postcard.width=384;postcard.height=224;
  const paper=new T.CanvasTexture(postcard);paper.colorSpace=T.SRGBColorSpace;
  const frame=new T.Mesh(new T.BoxGeometry(1.88,1.1,.11),new T.MeshBasicMaterial({map:paper}));
  frame.position.set(3.53,2.98,-7.31);scene.add(frame);
  const fan=fittings(scene),paint=marquee(scene),steam=cooking(scene,sim);
  const mesh=(name:string)=>scene.getObjectByName(name) as T.Mesh<T.BufferGeometry,T.MeshStandardMaterial>;
  const floor=mesh('CafeFloor'),kitchen=mesh('KitchenFloor');
  const tileMap=tiles();
  kitchen.material.map=tileMap.clone();
  kitchen.material.map.repeat.set(3.58,4.67);
  kitchen.material.map.needsUpdate=true;
  let lastKey='';
  const daylight=new T.HemisphereLight(0xe5f6ff,0xffdbad,0);
  scene.add(daylight);
  return (time:number)=>{
    const {theme='1',district='0',shop='港式茶記',day,weather='rain',low}=document.body.dataset;
    const gift=Number(document.body.dataset.display??-1);
    const key=[theme,district,shop,day,weather,gift].join('|');
    if(key!==lastKey || floor.material.map!==tileMap){
      const themeId=palettes[Number(theme)]?Number(theme):1;
      const [, ,vinyl,wall,runner]=palettes[themeId];
      frame.visible=gift>=0;
      if(frame.visible){
        const g=postcard.getContext('2d')!;
        g.fillStyle='#773e1e';g.fillRect(0,0,384,224);
        g.fillStyle='#fff0cf';g.fillRect(12,12,360,200);
        g.fillStyle='#143f38';g.textAlign='center';g.font='900 56px serif';
        g.fillText(['街坊日報','地鐵初代票','的士之星','阿悠手繪','街坊至愛','金鑊大獎','美食推介','星級茶記'][gift],192,105,332);
        g.fillStyle='#c74421';g.font='bold 40px sans-serif';g.fillText('★ ★ ★',192,173);
        paper.needsUpdate=true;
      }
      paint(shop,districts[Number(district)]?Number(district):0,themeId);
      scene.traverse(obj=>{
        const m=obj as T.Mesh<T.BufferGeometry,T.MeshStandardMaterial>;
        if(m.isMesh&&m.material.name==='RedVinylMat')m.material.color.setHex(vinyl);
      });
      floor.material.map=tileMap;
      floor.material.needsUpdate=true;
      kitchen.material.color.setHex(runner);
      for(const id of ['BackTileWall','RightBacksplash'])mesh(id).material.color.setHex(wall);
      lastKey=key;
    }
    const sun=weather==='clear'?1:day&&weather!=='storm' ? .22 : 0;
    daylight.intensity=sun*(.68+.35*Math.cos(time*.022));
    (scene.background as T.Color).setHex(sun===1?0x51758a:weather==='storm'?0x14132b:0x091720);
    fan.rotation.z=time*3.5;
    steam(time);
    const traffic=Number(district)===6?.45:Number(district)===1?1.35:1;
    const cycle=(time*4.8*traffic+5)%98;
    bus.visible=cab.visible=walker.visible=low!=='1';
    bus.position.set(-12.42,0,cycle-73);
    if(weather==='storm'&&low!=='1'&&time%27<.12)daylight.intensity=1.2;
    cab.position.set(-12.42,0,cycle-24);
    walker.position.set(-10.53,.04+Math.sin(time*8)*.045,14-(time*1.15)%28);
    walker.rotation.y=Math.PI+Math.sin(time*4)*.08;
  };
}
