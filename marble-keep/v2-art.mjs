import {SKINS,seedHash} from "./v2-rules.mjs";

export function toyEnvironment(T,scene){
 const c=document.createElement("canvas");c.width=128;c.height=64;
 const g=c.getContext("2d"),sky=g.createLinearGradient(0,0,0,64);
 sky.addColorStop(0,"#bfd4f8");sky.addColorStop(.38,"#fff1d9");sky.addColorStop(.51,"#63717e");sky.addColorStop(1,"#262634");
 g.fillStyle=sky;g.fillRect(0,0,128,64);g.fillStyle="#fff7e3";g.fillRect(20,7,20,15);g.fillStyle="#bee4ff";g.fillRect(84,17,20,10);
 const t=new T.CanvasTexture(c);t.mapping=T.EquirectangularReflectionMapping;t.colorSpace=T.SRGBColorSpace;
 scene.environment=t;scene.environmentIntensity=.55;return t;
}
export function makeToyFinish(T,scene,board){
 const group=new T.Group();board.add(group);group.name="Miniature keep detail";
 const o=new T.Object3D();let signature=-1,detail=null,water=null,waterCtr=0;
 const canvas=document.createElement("canvas");canvas.width=64;canvas.height=64;
 const ctx=canvas.getContext("2d"),rad=ctx.createRadialGradient(32,32,2,32,32,32);
 rad.addColorStop(0,"rgba(29,18,34,.76)");rad.addColorStop(.4,"rgba(29,18,34,.36)");rad.addColorStop(1,"rgba(29,18,34,0)");
 ctx.fillStyle=rad;ctx.fillRect(0,0,64,64);const shade=new T.CanvasTexture(canvas);
 const shadows=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false,opacity:.68}),50);
 shadows.instanceMatrix.setUsage(T.DynamicDrawUsage);shadows.frustumCulled=false;board.add(shadows);
 const fieldGeom=new T.RingGeometry(.84,1,44).rotateX(-Math.PI/2),fields=Array.from({length:12},()=>{
   const m=new T.Mesh(fieldGeom,new T.MeshBasicMaterial({color:0xffaa66,transparent:true,opacity:.58,depthWrite:false}));
   m.visible=false;board.add(m);return m;
 });
 const particles=54,pos=new Float32Array(particles*3);
 const geo=new T.BufferGeometry();geo.setAttribute("position",new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage));
 const dust=new T.Points(geo,new T.PointsMaterial({color:0xffddab,size:.075,transparent:true,opacity:.78,depthWrite:false}));
 dust.frustumCulled=false;board.add(dust);
 function rebuild(world,index){
  if(detail){group.remove(detail);const geo=new Set(),mat=new Set();detail.traverse(x=>{if(x.isMesh){geo.add(x.geometry);mat.add(x.material);}});for(const q of geo)q.dispose();for(const q of mat)q.dispose();}
  detail=new T.Group();group.add(detail);water=null;
  let h=seedHash(world.id),rng=()=>((h=Math.imul(h,1664525)+1013904223>>>0)>>>8)/16777216;
  const ct=new T.Color(world.color);
  const base=new T.MeshStandardMaterial({color:ct.clone().lerp(new T.Color(0x36324e),.73),roughness:.82});
  const mid=new T.MeshStandardMaterial({color:ct.clone().lerp(new T.Color(0x8a7892),.49),roughness:.65});
  const gold=new T.MeshStandardMaterial({color:0xd0a079,metalness:.68,roughness:.28});
  const bright=new T.MeshStandardMaterial({color:ct,emissive:ct,emissiveIntensity:.45,roughness:.25,metalness:.31});
  const dark=new T.MeshStandardMaterial({color:0x212236,roughness:.86});
  const box=new T.BoxGeometry(1,1,1), tor=new T.TorusGeometry(.29,.038,7,18), cyl=new T.CylinderGeometry(.48,.5,1,10), tip=new T.ConeGeometry(.60,1,6);
  const gem=new T.OctahedronGeometry(.5,0), bark=new T.CylinderGeometry(.095,.14,1,7), bush=new T.IcosahedronGeometry(1,1);
  const groups=new Map();
  const livery=new T.MeshStandardMaterial({color:ct,roughness:.82,metalness:.14});detail.userData.livery=livery;
  function put(g,m,x,y,z,sx,sy,sz,rot=0){
   const key=g.uuid+m.uuid, item=groups.get(key)||{g,m,vals:[]};
   item.vals.push([x,y,z,sx,sy,sz,rot]);groups.set(key,item);
  }
  const towerHeight=index===19?3.08:1.92+index%4*.24;
  for(const side of [-1,1]){
   const x=side*5.54,z=5.9;
   put(box,base,x,.15,z,1.43,.30,1.60);put(cyl,mid,x,towerHeight*.5,z,1.20,towerHeight,1.2,Math.PI/10);
   put(cyl,dark,x,towerHeight*.43,z,1.22,.14,1.22,Math.PI/10);put(cyl,gold,x,towerHeight*.68,z,1.24,.09,1.24,Math.PI/10);
   put(cyl,mid,x,towerHeight+.05,z,1.46,.28,1.46);
   for(let k=0;k<7;k++){
    const a=2*Math.PI*k/7;put(box,base,x+Math.sin(a)*.64,towerHeight+.28,z+Math.cos(a)*.64,.3,.32,.26,-a);
   }
   put(box,dark,x,.98,z+.57,.24,.6,.05);put(box,bright,x,1.00,z+.60,.08,.52,.034);
   put(tip,base,x,towerHeight+.58,z,1.18,1.06,1.18);put(gem,bright,x,towerHeight+1.07,z,.41,.76,.41);
   put(tor,gold,x,towerHeight+1.04,z,.78,.78,.78);put(box,gold,x,1.09,z+.66,.35,.06,.12);
   put(box,livery,x,1.57,z+.67,.38,.65,.075);put(gem,gold,x,1.57,z+.73,.31,.31,.14);put(box,gold,x,1.93,z+.69,.52,.05,.06);
   put(cyl,livery,x,towerHeight+.115,z,1.49,.10,1.49);
   for(let i=0;i<10;i++){
    const z0=-8.0+i*1.34,edge=side*(6.65+rng()*1.28),a=rng()*6.28,scale=.58+rng()*.65;
    if(world.region==="grove"){
     put(bark,base,edge,.48*scale,z0,1,scale,1,a);
     for(let k=0;k<3;k++)put(bush,k%2?bright:mid,edge+(k-1)*.17,(.70+k*.29)*scale,z0,.37*scale,.43*scale,.39*scale,a+k);
    }else if(world.region==="ice"){
     const n=i%3+1;
     for(let j=0;j<n;j++)put(gem,j===0?bright:mid,edge+j*.24,.28+j*.14,z0+j*.12,.6*scale,(1.1+j*.48)*scale,.57*scale,a);
    }else if(world.region==="water"){
     put(box,base,edge,.13,z0,.90,.26,1.18,a*.05);put(bark,gold,edge,.49,z0,1.14,.79,1.14);
     if(i%2===0){put(gem,bright,edge,.96,z0,.46,.68,.46);put(cyl,mid,edge,.78,z0,.48,.1,.48);}
    }else{
     put(box,base,edge,.11,z0,.73,.25,.81,a);put(cyl,mid,edge,.43*scale,z0,.55,scale*.65,.55,a);
     put(gem,bright,edge,.87*scale,z0,.49,.96*scale,.49,a);put(cyl,gold,edge,.64*scale,z0,.75,.08,.76);
    }
   }
   for(let i=0;i<8;i++){
    const x0=side*(.75+i*.65),z0=-9.7;
    put(box,base,x0,.33,z0,.62,.63,.52);
    if(i%2===0)put(box,mid,x0,.77,z0,.45,.30,.47);
    if(index===19&&i<4)put(gem,i%2?gold:bright,x0,.95+i*.18,z0-.05,.48,1.0,.36,side*(i*.30));
   }
  }
  if(world.region==="water"||world.region==="forge"){
   const m=new T.MeshStandardMaterial({color:world.region==="water"?0x257c9b:0x8a3526,roughness:.27,metalness:.33,emissive:world.region==="water"?0x0d527b:0xe64613,emissiveIntensity:.32,transparent:true,opacity:.85});
   water=new T.Mesh(new T.PlaneGeometry(15,1.7,19,7),m);water.rotation.x=-Math.PI/2;water.position.set(0,.145,-10.1);detail.add(water);
  }
  if(world.id==="bamboo"){
   detail.userData.bamboo=[-2.24,2.24].map((x,j)=>{
    const a=new T.Group();
    for(let k=-2;k<=2;k++){
      const m=new T.Mesh(new T.CylinderGeometry(.061,.082,.43,7),mid.clone());m.position.set(k*.20,.22,0);m.rotation.z=k*.10;m.castShadow=true;a.add(m);
      const c=new T.Mesh(new T.SphereGeometry(.10,7,4),bright.clone());c.scale.set(2,.50,.54);c.position.set(k*.20,.32,k%2*.07);a.add(c);
    }
    a.position.set(x,.012,-3.2-j*.72);a.name="Breakable bamboo";detail.add(a);return a;
   });
  }
  for(const {g,m,vals} of groups.values()){
   const instances=new T.InstancedMesh(g,m,vals.length);
   let k=0;for(const [x,y,z,a,b,c,rot] of vals){o.position.set(x,y,z);o.rotation.set(0,rot,0);o.scale.set(a,b,c);o.updateMatrix();instances.setMatrixAt(k++,o.matrix);}
   instances.castShadow=true;instances.receiveShadow=true;detail.add(instances);
  }
 }
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 function step(sim,visible){
  const world=sim.world;if(!world){group.visible=false;return;}group.visible=true;
  if(signature!==sim.playedWorld){signature=sim.playedWorld;rebuild(world,signature);}
  if(detail?.userData.bamboo)detail.userData.bamboo.forEach((b,i)=>{b.visible=!sim.duelMode&&(sim.bambooHP?.[i]||0)>0;b.scale.y=sim.bambooHP?.[i]===1?.53:1;});
  const t=sim.time, current=sim.screen==="title"?0:sim.waveTime;
  if(water){const data=water.geometry.attributes.position;for(let i=0;i<data.count;i++)data.setZ(i,.055*Math.sin(data.getX(i)*2.7+t*2.2)+.029*Math.sin(data.getY(i)*4.2-t*1.6));data.needsUpdate=true;if(++waterCtr%6===0)water.geometry.computeVertexNormals();}
  for(let i=0;i<particles;i++){
   const q=(i*7.131)%1,s=(i*3.969)%1,k=(i*2.173)%1;
   const snow=world.weather==="snow",rain=world.weather==="rain",leaf=world.weather==="leaves",up=world.weather==="embers";
   const drift=snow?.19:rain?.13:leaf?.63:.31,phase=t*drift+k;
   pos[i*3]=(q-.5)*21+Math.sin(t*.55+i)*(.5+(leaf?1.0:0));
   pos[i*3+1]=.22+(up?(phase%1):(1-(phase%1)))*(rain?5.7:3.6);
   pos[i*3+2]=(s-.50)*21+Math.sin(i*2+t*.45)*.92;
  }
  dust.visible=!reduced;dust.material.color.setHex(world.weather==="snow"?0xe9faff:world.weather==="rain"?0xb0dcff:world.color);
  dust.material.size=world.weather==="leaves"?.13:world.weather==="rain"?.045:.083;
  geo.attributes.position.needsUpdate=true;
  let count=0;
  if(visible)for(const e of sim.enemies){
   if(!e.alive||count>=50)continue;
   o.position.set(e.x,.045,e.z);o.rotation.set(-Math.PI/2,0,0);o.scale.setScalar((e.bossStyle?3.0:1.7)*(e.bossReborn>0?.7:1));o.updateMatrix();shadows.setMatrixAt(count++,o.matrix);
  }
  shadows.count=count;shadows.instanceMatrix.needsUpdate=true;
  const rule=sim.duelMode?null:world.rule;
  const tint=SKINS.find(s=>s.id===sim.profile.skin);
  for(let i=0;i<fields.length;i++){
   const m=fields[i],f=i===0&&rule?{kind:"board",x:rule[0],z:rule[1],range:rule[2]}:sim.fieldEffects[i-1];
   m.visible=!!f&&visible;if(!m.visible)continue;
   m.position.set(f.x,.064+i*.001,f.z);
   const pulse=1+Math.sin(t*3+i)*.043;m.scale.setScalar(f.range*pulse);
   m.material.color.setHex(f.kind==="board"?world.color:f.kind==="void"?0xc2a1ff:0xff874d);
   m.material.opacity=f.kind==="board"?.19+Math.abs(Math.sin(current*1.8))*.16:.48;
  }
  const desired=sim.duelMode?world.color:(tint?.id==="original"?world.color:tint?.gate??world.color);
  if(detail?.userData.livery)detail.userData.livery.color.setHex(desired);
  return desired;
 }
 return {step};
}

export function decorateBoss(T,body,e){
 if(!e.bossStyle)return null;
 const a=new T.Group(),c=e.bossStyle.color;
 const color=new T.MeshStandardMaterial({color:c,metalness:.48,roughness:.34,emissive:c,emissiveIntensity:.22});
 const dark=new T.MeshStandardMaterial({color:0x402840,metalness:.23,roughness:.42});
 const cream=new T.MeshStandardMaterial({color:0xffdc9f,metalness:.51,roughness:.25});
 function mesh(g,m,x,y,z,rz=0){const v=new T.Mesh(g,m);v.position.set(x,y,z);v.rotation.z=rz;v.castShadow=true;a.add(v);return v;}
 mesh(new T.TorusGeometry(.41,.069,10,26),cream,0,1.05,.38);
 const core=mesh(new T.OctahedronGeometry(.32,0),color,0,1.06,.51);
 mesh(new T.CylinderGeometry(.34,.43,.19,10),dark,0,1.82,0);
 for(let i=0;i<5;i++)mesh(new T.ConeGeometry(.12,.33,5),i===2?color:cream,(i-2)*.13,1.99+.055*(2-Math.abs(i-2)),.08);
 for(const sign of [-1,1]){
  mesh(new T.IcosahedronGeometry(.34,1),cream,sign*.59,1.38,.10);
  if(e.bossStyle.role==="phoenix") for(let j=0;j<5;j++){
   const shape=new T.Shape();shape.moveTo(0,-.4);shape.quadraticCurveTo(.26,-.06,.13,.63);shape.quadraticCurveTo(-.13,.28,0,-.4);
   const g=new T.ExtrudeGeometry(shape,{depth:.05,bevelEnabled:true,bevelThickness:.028,bevelSize:.028,bevelSegments:1,curveSegments:5});
   mesh(g,j%2?color:cream,sign*(.49+j*.21),1.3+j*.05,-.25,-sign*(.42+j*.12));
  }
 }
 body.add(a);return {a,core,color};
}
