import {atmosphere} from './scene.js';
import * as T from "three";

const tau=Math.PI*2;
const themes=[
 ["#ff7558","#fff6ce","#14aeac"],["#ed53c1","#37ede7","#494988"],
 ["#b8e046","#ffe886","#248561"],["#6ff7fc","#fffaff","#497bc6"],
 ["#fd8a36","#fff0a4","#6aa635"],["#ff779c","#fff9ea","#467ad7"],
 ["#e672ff","#91eeff","#784598"],["#ffda58","#9adaff","#486d95"],
 ["#ff9837","#fff1b2","#614956"],["#f96354","#fff4ce","#368fab"]
];
// Batch distant architecture by primitive. All instances use local vertex colours.
export function buildDistrict(t,world,clearance,cameraHazards){
 const i=t.meta.index-1,[a,b,c]=themes[i], batches={}, moving=[];
 const geo={block:new T.BoxGeometry(),tube:new T.CylinderGeometry(1,1,1,12),
  tip:new T.ConeGeometry(1,1,8),orb:new T.SphereGeometry(1,10,7),
  ring:new T.TorusGeometry(1,.065,6,36)};
 const bounds=new T.Box3();
 let assembly=null;
 const register=(type,matrix,color)=>(batches[type]??=[]).push([matrix,color]);
 function group(build){
   assembly=[];
   build();
   const entries=assembly;assembly=null;
   if(!entries.length)return;
   const box=entries[0].bounds.clone();
   for(const item of entries)box.union(item.bounds);
   const shift=clearance?clearance.relocate(box):{x:0,z:0};
   if(!shift)return;
   for(const {type,matrix,color} of entries){
     matrix.elements[12]+=shift.x;matrix.elements[14]+=shift.z;
     register(type,matrix,color);
   }
 }
 const add=(type,color,p,x,y,z,rx=0,ry=0,rz=0)=>{
   const obj=new T.Object3D();
   obj.position.copy(p);obj.scale.set(x,y,z);obj.rotation.set(rx,ry,rz,"YXZ");obj.updateMatrix();
   const shape=geo[type];
   if(!shape.boundingBox)shape.computeBoundingBox();
   bounds.copy(shape.boundingBox).applyMatrix4(obj.matrix);
   if(assembly){assembly.push({type,matrix:obj.matrix,color:new T.Color(color),bounds:bounds.clone()});return}
   if(clearance&&clearance.intersects(bounds))return;
   register(type,obj.matrix,new T.Color(color));
 };
 const white="#fffbee", dark="#213253";
 const at=(s,l,h)=>t.at(s,l,h);
 function yaw(s){const v=t.point(s).tangent;return Math.atan2(v.x,v.z)}
 function block(s,l,h,w,d,f,col,angle=0,rx=0){
  add("block",col,at(s,l,h),w,d,f,rx,yaw(s),angle);
 }
 function tower(s,l,h,col,cap){
  add("tube",col,at(s,l,h/2-3),3,h+6,3);
  for(const y of [h*.3,h*.75,h])add("tube",cap,at(s,l,y),3.16,1.4,3.16);
  add("tip",cap,at(s,l,h+2.5),3.8,4,3.8);
 }
 function wheel(s,l,r,wind=false){
  const base=at(s,l,r+5);
  const group=new T.Group();world.add(group);group.position.copy(base);group.rotation.y=yaw(s)+.52;
  const rotor=new T.Group();group.add(rotor);
  const piece=(g,col,x,y,z,rz=0)=>{
   const m=new T.Mesh(g,new T.MeshStandardMaterial({color:col}));m.position.set(x,y,z);m.rotation.z=rz;rotor.add(m);return m
  };
  group.add(piece(new T.CylinderGeometry(.9,1.6,r+10,10),b,0,-(r+10)/2,0));
  if(!wind)piece(new T.TorusGeometry(r,.45,6,36),a,0,0,0);
  const n=wind?4:10;
  for(let j=0;j<n;j++){
   const q=tau*j/n,x=Math.sin(q)*r,y=Math.cos(q)*r;
   piece(new T.BoxGeometry(wind?1.6:.23,r,.36),wind?white:b,x/2,y/2,1,-q);
   piece(new T.BoxGeometry(wind?1.7:2,wind?2.3:1.6,1.7),j%2?a:c,x,y,1,-q);
  }
  piece(new T.SphereGeometry(1.65,12,6),a,0,0,1);
  moving.push(time=>rotor.rotation.z=time*(wind?.85:.14));
 }
 // Shopfronts, distant silhouettes and shoreline.
 for(let j=0;j<48;j++)group(()=>{
   const s=j*t.length/48, side=j%2?1:-1, l=side*(33+9*Math.sin(j*4.9));
   const h=6+Math.sin(j*7)*3;
   if(i===0||i===1||i===7){
    const floors=i===0?1:2+j%5;
    block(s,l,h*floors/2-3,9,h*floors+6,8,i?c:[a,b,"#ffbf53",white][j%4]);
    block(s,l,h*floors,10,.75,9,i?a:c);
    for(let y=0;y<floors;y++)for(let k=-1;k<2;k++)block(s+k*2.4,l-side*4.56,h*(y+.6),.1,1.5,1.6,i?(y%2?a:b):dark);
    if(!i){
      add("tip",j%2?a:c,at(s,l,h+1.8),7,3.5,7,0,yaw(s));
      block(s,l-side*4.57,1.3,.21,2.8,1.7,c);
      for(let k=-3;k<=3;k++)block(s+k,l-side*5.2,3,1.8,.3,1,k%2?white:a,side*.2);
    }
   }else if([2,3,6].includes(i)){
    add("tip",j%2?c:a,at(s,l,3),13,h*4,13);
    add("tip",b,at(s,l,3+h*1.5),3.5,h,3.5);
   }else if(i===5){
    for(let k=0;k<4;k++)add("orb",white,at(s+3*k,l,-3+Math.cos(k)*2),7,4,6);
   }else if(i===8){
    tower(s,l,h+4,c,a);
   }else{
    add("tube","#965639",at(s,l,0),.7,10,.7);
    add("orb",c,at(s,l,6),5,4,5);
    for(let k=0;k<4;k++)add("orb",k%2?a:b,at(s+k*2-3,l-side*4,5+Math.sin(k)*2),.86,.86,.86);
   }
 });
 // Course-specific landmarks.
 if(i===0){
  wheel(t.length*.165,25,13);
  for(const k of [.045,.54,.93]){
    const s=t.length*k;
    tower(s,-23,20,white,a);
    add("tube",c,at(s,-23,24),1.45,6,1.45);
    add("tube",a,at(s,-23,27),1.8,.85,1.8);
    for(const dl of [-1,1]){
      add("orb",b,at(s+dl*7,22,-.2),3,1.3,6,0,yaw(s));
      add("tip",dl===1?white:a,at(s+dl*7,22,4.1),2.3,7,1.25);
    }
  }
 }
 if(i===9||i===2)for(let j=1;j<=5;j++)wheel(j*t.length/6,j%2?-22:22,8,true);
 for(let j=0;j<64;j++){
   const s=t.length*(j+.2)/64, w=t.point(s).halfWidth+1.6;
   if(i===3 && (j>6&&j<23||j>35&&j<48)){
    block(s,0,11,w*2+7,3,t.length/52,j%2?c:a);
    for(const q of [-1,1]){
      block(s,q*(w+2),4,4,14,t.length/54,c,q*.17);
      add("tip",b,at(s,q*(w-2),9),1,3+j%3,1,Math.PI);
      block(s,q*(w+.15),2,.32,.44,14,b);
    }
   }
   if((i===8||i===1||i===7||i===6) && j%5===1){
    const h=8+j%4;
    for(const q of [-1,1]){
     add("tube",c,at(s,q*w,h/2),.68,h+1,.68);
     add("tube",a,at(s,q*w,h-1),.83,1,.83);
    }
    block(s,0,h,2*w,1.4,1.4,c);
    block(s,0,h-.6,2*w,.4,1.52,b);
    if(i===8)add("tube",a,at(s,0,h+1),.88,w*2.7,.88,0,yaw(s),Math.PI/2);
   }
   if(i===2&&j%9===1){
    for(let k=0;k<6;k++)block(s+k*1.5,-w-7,3,.9,22,1.6,k%2?"#86efff":white);
   }
   if(i===5 && j%4===1)add("ring",j%8===1?a:b,at(s,0,2),w+1,w+1,6,0,yaw(s));
   if(j%4===1||i===9){
    const l=(j%3?1:-1)*w;
    block(s,l,1.8,.13,4,.13,dark);
    block(s,l+1,3.2,2,.95,.12,j%2?a:b);
   }
   if(j<4||j>60)for(let k=0;k<9;k++){
    block(s+k-4,w+3+k%3,(k%3)/2-1,1.25,3.5+k%3,1.3,dark);
    const l=w+3+k%3;
    add("orb",[a,b,c,white][(j+k)%4],at(s+k-4,l,1.3+k%3),.61,.66,.61);
    add("orb",dark,at(s+k-4,l-.5,1.4+k%3),.22,.16,.26);
   }
 }
 for(const ob of t.hazards.list){
   const sheet=["wave","crack","pool"].includes(ob.kind),round=["orb","rock"].includes(ob.kind);
   const col={wave:0x19b9dc,crack:0x568bcd,box:0xeb5888,pool:0x51c9fe,cart:0xfbb037,lift:0x55ffa6,rock:0x98634b,piston:0xed7238,flag:0xffdb3c,orb:0xf99712}[ob.kind];
   const geom=round?new T.DodecahedronGeometry(1.34):new T.BoxGeometry(ob.width?ob.width*2-1.25:2.7,sheet?.065:ob.kind==="lift"?.32:ob.kind==="flag"?.66:2.3,sheet?6:ob.kind==="flag"?.1:2.5);
   const m=new T.Mesh(geom,new T.MeshStandardMaterial({color:col,transparent:sheet,opacity:sheet?.76:1,roughness:sheet?.11:.57}));
   world.add(m);m.rotation.y=yaw(ob.s);
   if(cameraHazards&&!sheet&&ob.kind!=="flag"){
    geom.computeBoundingBox();cameraHazards.push(m);
   }
   if(ob.kind==="piston"){block(ob.s,0,9,25,1,3,dark);block(ob.s,ob.lane(0),8,1.8,3,1.8,a)}
   if(ob.kind==="cart"||ob.kind==="box")for(const d of [-1,1])block(ob.s+d*.8,0,.115,17,.05,.18,dark);
   if(ob.kind==="crack")for(let j=0;j<5;j++)block(ob.s+j-2,-2+j,.15,.11,.06,1.28,white);
   moving.push((time,race,st)=>{
     m.visible=!st.challenge;
     const lap=st.fixedEvents?1:st.playerLap,lane=ob.lane(race,lap);
     const height=sheet?.12:ob.kind==="flag"?3.7:ob.kind==="lift"?ob.height(race,lap)*.4:1.25+ob.height(race,lap);
     m.position.copy(at(ob.s,lane,height));
     if(round)m.rotation.z=3*time;
     if(ob.kind==="flag")m.rotation.z=Math.sin(time*4)*.25;
   });
   for(const q of [-1,1])block(ob.s-10,q*(t.point(ob.s).halfWidth+.4),2,1.55,1.55,.3,"#ff602c",Math.PI/4);
 }
 // Independent lane choice, high speed jump and the inside line.
 const jump=t.ramp;
 for(let j=0;j<6;j++)block(jump-5.5+j,0,.07+j*.092,6.6,.15,1.04,j%2?"#ffbe21":dark,0,-.09);
 for(const cut of t.links)for(const l of [cut.lane-2.5,cut.lane+2.5]){
  const s=cut.sStart;
  block(s,l,2,.18,4.4,.2,dark);block(s,l,3.6,.3,1,1.5,"#12ffbf");
 }
 if(i===7||i===3){
   const rain=i===7;
   const flakes=new T.InstancedMesh(new T.BoxGeometry(.04,rain?.9:.09,.055),new T.MeshBasicMaterial({color:rain?"#abdeff":white}),140);
   const temp=new T.Object3D();
   flakes.frustumCulled=false;world.add(flakes);
   moving.push((time,race,st)=>{
    const origin=st.racers[0].pos;flakes.position.copy(origin);
    for(let j=0;j<flakes.count;j++){
     temp.position.set(Math.sin(j*37)*15,16-((time*(rain?20:3)+j*.73)%18),Math.cos(j*3.7)*16);
     temp.rotation.z=rain?.18:time;temp.updateMatrix();flakes.setMatrixAt(j,temp.matrix);
    }
    flakes.instanceMatrix.needsUpdate=true;
   });
 }
 const mat=new T.MeshStandardMaterial({roughness:.76,side:T.DoubleSide});
 for(const [type,items] of Object.entries(batches)){
   const mesh=new T.InstancedMesh(geo[type],mat,items.length);
   items.forEach(([matrix,color],idx)=>{mesh.setMatrixAt(idx,matrix);mesh.setColorAt(idx,color)});
   world.add(mesh);
 }
 atmosphere(t,world,moving);return moving;
}
export function advanceDistrict(moving,st){
 for(const move of moving||[])move(st.time,st.raceTime,st);
}
