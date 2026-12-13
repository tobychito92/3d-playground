/** Physical board fixtures. They are generated once per chapter/wave and sampled by the fixed-step clock. */
const layouts = new Map();
const COOLING = .65;
const ledgers = new WeakMap();
const tracks = new WeakMap();
export function campaignHazards(chapter, wave) {
  if (!Number.isInteger(chapter) || chapter<10 || chapter>19 || !Number.isInteger(wave) || wave<0 || wave>8) return [];
  const key=chapter*10+wave;
  if (layouts.has(key)) return layouts.get(key);
  const p=(chapter-10)%4, flip=(chapter+wave)%2===0?1:-1, phase=wave*.73+chapter*.35;
  // Sweep tracks stay clear of the launcher and leave a continuous open side.
  const rail=(x,z,dx,dz,length,angle,rate=1) => ({kind:"baffle",x,z,dx,dz,length,angle,rate:rate*(.96+wave*.035),phase});
  const well=(x,z,dx=0,dz=0) => ({kind:"vortex",x,z,dx,dz,r:2.0+.05*(wave%4),rate:.73+wave*.024,phase,spin:flip});
  let list;
  if (p===0) list = wave<3?[rail(flip*1.4,-4.55,1.25,0,2.8,flip*.20)]:[rail(flip*2.05,-2.48,1.2,0,2.55,flip*.23),well(-flip*2.1,-6.55,.40,.18)];
  else if(p===1) list = wave<3?[well(flip*2.3,-4.52,.5,.2)]:[well(flip*2.05,-2.55,.46,.45),rail(-flip*2.1,-6.55,.55,.9,2.6,flip*-.26)];
  else if(p===2) list = wave<3?[rail(flip*1.8,-5.05,.70,.85,2.8,flip*-.45)]:[rail(flip*2.50,-4.60,.62,.74,2.4,flip*-.51),rail(-flip*2.45,-1.47,.72,.18,2.25,flip*.27,.84),...(wave>=6?[well(flip*.05,-7.12,.22)]:[])];
  else list = wave<3?[well(0,-5.9,.68,.32)]:[well(flip*2.44,-5.04,.52,.32),well(-flip*2.35,-1.85,.48,.27),...(wave>=6?[rail(0,-7.5,1.40,0,2.4,flip*-.18)]:[])];
  const result=Object.freeze(list.map(Object.freeze));
  layouts.set(key,result);
  return result;
}

export function fixturePose(f,time) {
  const a=time*f.rate+f.phase, speed=Math.cos(a)*f.rate, off=Math.sin(a);
  return {x:f.x+f.dx*off,z:f.z+f.dz*off,vx:f.dx*speed,vz:f.dz*speed};
}

// No influence while airborne. Core exits have a bounded ejection and immunity,
// so a pearl cannot circle the sink indefinitely, and player fixtures still work.
export function stepCampaignHazards(sim,m,dt,clock=sim.waveTime) {
  if(sim.duelMode||m.hopY>.35) return;
  const fixtures=campaignHazards(sim.playedWorld??sim.chapterIndex,Math.min(sim.stageIndex,8));
  if(!fixtures.length) return;
  let ledger=ledgers.get(m);
  if(!ledger) { ledger=new Map(); ledgers.set(m,ledger); }
  for (const f of fixtures) {
    const {x,z,vx,vz}=fixturePose(f,clock);
    if(f.kind==="baffle") {
      const tx=Math.cos(f.angle)*f.length*.5,tz=Math.sin(f.angle)*f.length*.5;
      const ox=m.vx,oz=m.vz;
      if(sim.collideCircleSegment(m,x-tx,z-tz,x+tx,z+tz,.19,.88,vx,vz,"wall")&&Math.hypot(m.vx-ox,m.vz-oz)>1)m.timeSinceMeaningfulContact=0;
      continue;
    }
    let shield=ledger.get(f);
    if(shield && clock<shield.until) continue;
    const dx=x-m.x,dz=z-m.z,d=Math.hypot(dx,dz);
    if(d>=f.r) {
      ledger.delete(f);
      continue;
    }
    if(!shield || shield.until) {
      shield={entered:clock,until:0};
      ledger.set(f,shield);
    }
    if(d<.37 || clock-shield.entered>.88) {
      const sideways=Math.abs(dx)>.17?-Math.sign(dx):f.spin;
      m.vx=sideways*Math.max(8,Math.min(12,Math.abs(m.vx)));
      m.vz=Math.max(9,Math.min(14,Math.abs(m.vz)+3));
      shield.until=clock+COOLING;
      m.timeSinceMeaningfulContact=0;
      sim.cb.onSound("wind",.37);
      sim.cb.onSpark({x:m.x,y:.22,z:m.z,color:0x7cdbff,count:6});
    } else {
      const a=1-d/f.r, pull=24*a, turn=13*a*f.spin;
      m.vx+=(pull*dx-turn*dz)*dt/d;
      m.vz+=(pull*dz+turn*dx)*dt/d;
    }
  }
}

function makeMeshes(T,f) {
  const outer=new T.Group(), carriage=new T.Group();
  outer.add(carriage);
  const c=f.kind==="baffle"?0xffc16d:0x71e2fb;
  const matte=new T.MeshStandardMaterial({color:0x282439,metalness:.59,roughness:.36});
  const lit=new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.72,metalness:.39,roughness:.42});
  function mesh(geo,mat,x,y,z,parent=carriage) {
    const obj=new T.Mesh(geo,mat); obj.position.set(x,y,z);parent.add(obj);return obj;
  }
  function flatRing(r,a,mat,tx=0,ty=.025,tz=0,parent=carriage,start=0,arc=2*Math.PI) {
    const o=mesh(new T.RingGeometry(r,r+a,40,1,start,arc),mat,tx,ty,tz,parent);
    o.rotation.x=-Math.PI*.5;
    return o;
  }
  if(f.kind==="baffle") {
    carriage.rotation.y=-f.angle;
    const len=Math.hypot(f.dx,f.dz)*2;
    const path=mesh(new T.BoxGeometry(Math.max(.055,len),.035,.09),matte,f.x,.023,f.z,outer);
    path.rotation.y=-Math.atan2(f.dz,f.dx);
    for(const sign of [-1,1]) {
      mesh(new T.CylinderGeometry(.18,.22,.08,10),lit,f.x+sign*f.dx,.052,f.z+sign*f.dz,outer);
      mesh(new T.CylinderGeometry(.21,.25,.27,10),lit,sign*f.length*.5,.15,0);
    }
    mesh(new T.BoxGeometry(f.length,.32,.37),matte,0,.17,0).castShadow=true;
    mesh(new T.BoxGeometry(f.length,.07,.31),lit,0,.37,0);
    for(let i=-2;i<=2;i++) {
      const hi=mesh(new T.BoxGeometry(.105,.025,.24),matte,i*.32,.42,0);
      hi.rotation.y=.69;
    }
  } else {
    const field=new T.MeshBasicMaterial({color:c,transparent:true,opacity:.56,depthWrite:false,side:T.DoubleSide});
    flatRing(f.r-.044,.044,field);
    mesh(new T.CylinderGeometry(.67,.72,.10,30),matte,0,.055,0);
    flatRing(.42,.070,lit,0,.115,0);
    const spin=new T.Group();carriage.add(spin);
    for(let i=0;i<3;i++) {
      const part=new T.Group();part.rotation.y=i*2*Math.PI/3;spin.add(part);
      for(let q=0;q<5;q++){
        const r=f.r-(q+1)*.22;
        flatRing(r,.035+.008*q,field,0,.049+q*.012,0,part,-q*.41, .72);
      }
    }
    mesh(new T.TorusGeometry(.27,.05,8,22),lit,0,.17,0,spin).rotation.x=Math.PI/2;
    carriage.userData.spin=spin;
  }
  return {outer,carriage};
}

export function renderCampaignHazards(T,boardGroup,sim) {
  const preview=sim.screen==="placing";
  const list=sim.duelMode||sim.screen==="title"?[]:campaignHazards(sim.playedWorld??sim.chapterIndex,Math.min(8,sim.stageIndex+(preview?1:0)));
  let state=tracks.get(boardGroup);
  if(!state || state.list!==list && (state.list.length||list.length)) {
    disposeCampaignHazards(boardGroup);
    state={list,meshes:list.map(f=>makeMeshes(T,f))};
    tracks.set(boardGroup,state);
    for (const {outer} of state.meshes) boardGroup.add(outer);
  }
  const time=preview?(sim.practice?.marble?.hazardClock??0):sim.waveTime;
  list.forEach((f,i)=>{
    const {x,z}=fixturePose(f,time);
    const {carriage}=state.meshes[i];
    carriage.position.set(x,0,z);
    if(carriage.userData.spin) carriage.userData.spin.rotation.y=f.spin*time*3.5;
  });
}

export function disposeCampaignHazards(boardGroup) {
  const state=tracks.get(boardGroup);
  if(!state) return;
  const geometries=new Set(),materials=new Set();
  for (const {outer} of state.meshes) {
    outer.traverse(o=>{if(o.isMesh){geometries.add(o.geometry);materials.add(o.material);}});
    boardGroup.remove(outer);
  }
  for (const g of geometries) g.dispose();
  for (const m of materials) m.dispose();
  tracks.delete(boardGroup);
}
