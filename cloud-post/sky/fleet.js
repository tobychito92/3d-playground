// Local frame: keel at y=0, nose towards -Z. All rigid decorations are
// baked into one indexed, vertex-coloured mesh. Moving parts pivot locally.
import * as T from 'three';

const PI = Math.PI, tau = PI*2;
const ink=0x23304a, ivory=0xfff3d0, brass=0xffb53d, teak=0x984b30, red=0xda3734;
const models = [
  // envelope, trim, face/belly, beam, height, length, deck half-width
  [0xffc326,red,0xffea95,1.74,1.56,3.18,.89],
  [0xe94137,0x377747,0xff9882,1.8,1.54,3.05,1],
  [0xffba20,0x422836,0xffe798,1.45,1.37,3,.8],
  [0x43935b,0x1b6056,0xffd771,2,1.48,3.37,1.26],
  [0x257ee4,0x143661,ivory,1.32,1.26,3.68,.79],
  [0xffbfc9,0xb86799,0xfff0e3,1.64,1.34,3.11,1.03],
  [0x183656,0xf46632,ivory,1.64,1.5,3.24,1.09],
  [0x6649cb,0x2e1854,0xffd030,1.48,1.37,3.53,1],
  [0x3189cb,0x184f96,0xb3ecff,1.91,1.52,3.55,1.34],
  [0xfff8fd,0x9b57ce,0xeacbff,1.53,1.27,3.36,.93],
  [0x039c8b,0x9d2833,brass,1.44,1.3,3.62,1.12],
  [0x362e84,0xd99633,0x64e5ff,1.56,1.34,3.41,1.08]
];
const v = (x,y,z)=>new T.Vector3(x,y,z);
const shade = (c,k)=>new T.Color(c).lerp(new T.Color(0xffffff),k);
const yAxis=v(0,1,0);
const unitBox=new T.BoxGeometry(), sphere=new T.SphereGeometry(1,16,10);
const pin=new T.CylinderGeometry(1,1,1,10), cone=new T.ConeGeometry(1,1,10);
function batch(){
  const pos=[], norm=[], colors=[], indices=[];
  const mat=new T.Matrix4(),normal=new T.Matrix3(),tmp=v(0,0,0);
  function vert(p,n,c){
    pos.push(p.x,p.y,p.z);
    norm.push(n.x,n.y,n.z);
    colors.push(c.r,c.g,c.b);
  }
  function put(shape,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
    const col=new T.Color(c);
    const rot=rx?.isQuaternion?rx:new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz));
    mat.compose(v(x,y,z),rot,v(w,h,d));
    normal.getNormalMatrix(mat);
    const base=pos.length/3;
    for(const n of shape.index.array)indices.push(base+n);
    const a=shape.attributes;
    for(let j=0;j<a.position.count;j++){
      const p=tmp.fromBufferAttribute(a.position,j).applyMatrix4(mat);
      pos.push(p.x,p.y,p.z);
      tmp.fromBufferAttribute(a.normal,j).applyNormalMatrix(normal);
      norm.push(tmp.x,tmp.y,tmp.z);
      colors.push(col.r,col.g,col.b);
    }
  }
  function pole(c,a,b,r,tip=false){
    const d=v(...b).sub(v(...a)),mid=v(...a).addScaledVector(d,.5),h=d.length();
    put(tip?cone:pin,c,mid.x,mid.y,mid.z,r,h,r,new T.Quaternion().setFromUnitVectors(yAxis,d.normalize()));
  }
  function mesh(glow=false){
    const g=new T.BufferGeometry();
    for(const [key,values] of [['position',pos],['color',colors],['normal',norm]])
      g.setAttribute(key,new T.Float32BufferAttribute(values,3));
    g.setIndex(indices);
    const material=glow?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshStandardMaterial({vertexColors:true,roughness:.68});
    return new T.Mesh(g,material);
  }
  return {put,pole,mesh,vert,indices,get vertexCount(){return pos.length/3},box:(...args)=>put(unitBox,...args),ball:(...args)=>put(sphere,...args),
    ring:(c,x,y,z,r,w,rx=0,ry=0,rz=0)=>put(new T.TorusGeometry(r,w,6,36),c,x,y,z,1,1,1,rx,ry,rz)};
}

// Scalloped fabric gores. Each longitudinal strip shares normals within its
// panel but has a distinct dye from the next, like a sewn hot air balloon.
function canopy(b,id,paint,trim,belly,X,Y,Z,pattern){
  const count=16, steps=4, length=32;
  const primary=new T.Color(paint), alt=shade(paint,.14);
  const second=new T.Color(trim), under=new T.Color(belly);
  for(let i=0;i<count;i++){
    for(let j=0;j<length;j++){
      let color=i%2?primary:alt;
      const bottom=Math.abs(i-7.5)<3;
      if(bottom)color=under;
      if(id===2 && (j===10||j===11||j===16||j===17||j===22||j===23))color=second;
      if(id===3 && (j+(i%2)*2)%5===0 && !bottom)color=second;
      if(id===6 && j<5)color=under;
      if(id===11 && (i%4===1||j===7||j===25))color=under;
      if(pattern===1 && (i%4===1||i%4===2)) color=second;
      if(pattern===2 && (j+i*2)%9<2) color=under;
      if(pattern===3 && ((i+Math.floor(j/2))%2)) color=second;
      if(j===26||j===6)color=new T.Color(brass);
      if(j>27||j<4)color=second;
      const start=b.vertexCount;
      for(let k=0;k<=steps;k++){
        const angle=(i+k/steps)*tau/count;
        const scallop=Math.sin(k/steps*PI)*.027;
        for(let t=0;t<2;t++){
          const f=(j+t)*PI/length, rad=Math.sin(f), z=-Math.cos(f);
          const x=Math.sin(angle)*rad,y=Math.cos(angle)*rad;
          const taper=1-z*((id===4||id===10) ? .19 : .08);
          const scale=(1+scallop)*taper;
          const point=v(x*X*scale,3.85+y*Y*scale,z*Z);
          const a=angle-(Math.cos(k/steps*PI)*.15);
          const n=v(Math.sin(a)*rad/X,Math.cos(a)*rad/Y,z/Z).normalize();
          b.vert(point,n,color);
        }
        if(k<steps){
          const a=start+k*2;
          b.indices.push(a,a+1,a+2,a+2,a+1,a+3);
        }
      }
    }
  }
}

export function makeShip(id=0,levels=[1,1,1,1,1,1],look={},gear=[]){
  const [base,trim,belly,width,Y,Z,W]=models[id]||models[0];
  const paint=look.color||base, X=width*(1+.022*(levels[0]-1)), cy=3.85;
  const root=new T.Group(), body=batch();
  const {ball,box,pole,ring}=body;
  const light=[id===9?0xe698ff:0x79f7ff,0xffb13e,0xf783d8,0x65ff86][look.trail||0];
  canopy(body,id,paint,trim,belly,X,Y,Z,look.pattern);
  // Carved hull, guardrails, running boards and glazed wheelhouse
  ball(ink,0,.53,0,W,.51,Z*.76);
  ball(id===0?teak:trim,0,.77,0,W*1.06,.51,Z*.8);
  box(0xbf7642,0,.84,0,W*1.93,.43,Z*1.3);
  box(0xf3b971,0,1.07,0,W*2,.14,Z*1.34);
  box(ivory,0,1.43,-Z*.45,W*1.54,.76,1.19);
  box(0x255377,0,1.51,-Z*.46,W*1.58,.46,1.22);
  box(trim,0,1.84,-Z*.45,W*1.79,.18,1.49);
  for(const s of [-1,1]){
    box(brass,s*W*.66,1.52,-Z*.46-.616,.088,.53,.1);
    for(let j=0;j<3;j++){
      const z=(j-1)*1.13;
      pole(brass,[s*W,.74,z],[s*W*1.06,.74,z],.175);
      pole(ink,[s*W*1.06,.74,z],[s*W*1.08,.74,z],.13);
    }
    for(const d of [-1,1]){
      const z=d*Z*.48;
      pole(ink,[s*W*.95,1,z],[s*X*.93,3.82,z*.8],.054);
      pole(ivory,[s*W*.95,1,z],[s*X*.78,3.5,0],.029);
      ball(brass,s*W*.95,1.2,z,.106,.106,.106);
      ball(trim,s*X*.8,3.15,z,.18,.17,.17);
    }
    pole(ink,[s*.7,.09,-1.55],[s*.7,.09,1.55],.087);
    for(const z of [-1,1])pole(brass,[s*.7,.09,z],[s*.56,.6,z],.085);
    // Rudders grow with stabilizer upgrades
    const finSize=.53+.08*levels[4];
    ball(trim,s*X*.74,3.86,Z*.81,finSize,.105,.86,0,-s*.42,s*.4);
    ball(belly,s*X*.98,4,Z*.84,finSize*.5,.09,.61,0,-s*.42,s*.4);
    if(levels[4]>2)ball(ink,s*X,4.31,Z*.92,.087,.49,.46,-.23);
  }
  // Stern roundel and envelope insignia
  pole(ink,[0,cy,Z-.22],[0,cy,Z+.09],.57);
  pole(brass,[0,cy,Z+.09],[0,cy,Z+.14],.487);
  box(ivory,0,cy,Z+.158,.64,.41,.052);
  for(const s of [-1,1])box(red,s*.15,cy+.06,Z+.19,.38,.047,.02,0,0,s*.59);
  ball(ink,0,3.85,-Z,.19,.147,.118);
  // Character silhouettes and facial features
  for(const s of [-1,1]){
    if(id!==3){
      const eyeX=s*X*.39;
      ball(ink,eyeX,3.97,-Z*.94,.154,.198,.13);
      ball(0xffffff,eyeX-.046,4.045,-Z*.94-.09,.053,.058,.049);
      ball(0xff8275,s*X*.49,3.64,-Z*.89,.16,.078,.088,0,-s*.52);
    }
    switch(id){
      case 0:
        if(s>0)ball(0xf08822,0,3.71,-Z-.1,.42,.2,.36);
        ball(belly,s*X,3.72,.16,.23,.56,1.4,.29);
        ball(paint,s*.16,5.38,-.86,.19,.44,.21,-.38,0,s*.4);
        break;
      case 1:
        if(s>0)pole(teak,[0,5,0],[.18,5.79,-.24],.132);
        ball(0x8dc648,s*.56,5.58,0,.74,.108,.36,0,-s*.38,s*.36);
        ball(0x9ed346,s*X,3.9,.25,.25,.54,.99,.63);
        break;
      case 2:
        pole(ink,[s*.48,4.63,-1.99],[s*.81,5.45,-2.45],.049);
        ball(brass,s*.81,5.45,-2.45,.185,.18,.18);
        for(let j=0;j<2;j++)ball(j?0xc4eeff:ivory,s*1.7,4.5-j*.55,j*.87,1.23,.1,.56,.1,-s*.52,s*.65);
        if(s>0)pole(ink,[0,cy,Z],[0,cy,Z+1.01],.32,true);
        break;
      case 3:
        if(s>0)ball(0x72b86a,0,3.49,-Z,.89,.66,.87);
        ball(ink,s*.48,3.58,-Z-.69,.111,.149,.117);
        ball(0xffffff,s*.48-.03,3.637,-Z-.78,.039,.039,.039);
        if(s>0)ball(brass,0,3.39,0,2.15,.135,Z*.99);
        for(const z of [-1.58,1.58])ball(0x4ab988,s*1.95,3.02,z,.97,.185,.45,.13,-s*.63,s*.12);
        break;
      case 4: case 7:
        for(let j=0;j<(id===7?3:2);j++){
          ball(j%2?belly:paint,s*(1.58-j*.18),3.49,j*.61,1.82-j*.21,.137,.58,0,-s*.72,s*.28);
        }
        pole(trim,[s*.2,4,2.64],[s*1.16,4.64,4.68],.44,true);
        if(s>0)pole(brass,[0,3.84,-Z+.14],[0,3.67,-Z-.81],.264,true);
        if(id===7)pole(brass,[s*.39,4.71,-1.83],[s*.96,5.36,-.59],.212,true);
        break;
      case 5:
        for(let j=-2;j<=2;j++)ball(j%2?belly:paint,s*X*.83,3.5,j*.92,.84,.78,.87);
        ball(ivory,s*.58,4.95,0,.86,.74,.9);
        break;
      case 6:
        ball(trim,s*X,3.97,-.6,.245,.58,.61);
        ball(ink,s*X,3.16,.51,.21,.44,1.48,.45);
        if(s>0)pole(brass,[0,3.73,-Z+.1],[0,3.53,-Z-.5],.3,true);
        if(s>0)ring(trim,0,3.85,-1.56,1.48,.14);
        break;
      case 8:
        ball(0x88d9ff,s*X,3.21,.16,.99,.18,.62,0,-s*.46,s*.35);
        ball(paint,s*.92,4.33,3.74,1.24,.21,.53,0,-s*.36,s*.31);
        for(let j=0;j<3;j++)ball(0xc8ffff,s*(.16+j*.19),5.47+.36*Math.sin(j*1.65),-.26,.096,.15,.1);
        if(s>0)box(trim,0,1.55,.46,2.3,.89,2.69);
        if(s>0)box(brass,0,2,.46,2.42,.098,2.79);
        break;
      case 9:
        ball(paint,s*.68,5.07,-.46,.374,1.44,.249,.57,0,-s*.23);
        ball(0xff9fd1,s*.68,5.1,-.62,.215,1.23,.122,.57,0,-s*.23);
        if(s>0)ball(ivory,0,4.49,Z*.92,.44,.45,.49);
        break;
      case 10:
        pole(brass,[s*.66,4.75,-1.84],[s*1.04,5.78,-.55],.226,true);
        pole(ivory,[s*.52,3.53,-Z*.97],[s*1.92,3.19,-Z],.058);
        pole(ivory,[s*1.92,3.19,-Z],[s*2.19,3.75,-Z],.052,true);
        if(s>0)for(let j=-2;j<4;j++)pole(trim,[0,4.77,j*.73],[0,5.61,j*.73+.42],.34,true);
        for(let j=0;j<4;j++)ball(j%2?brass:trim,s*1.379,3.85,j*.48-.86,.124,.38,.325,-.4);
        break;
      case 11:
        ring(brass,0,3.85,s*.48,1.99,.058,0,s*.43);
        ring(light,0,3.85,s*.48,2.12,.033,0,s*.43);
        ball(light,s*2.3,3.85,0,.29,.68,.29);
        for(let j=0;j<3;j++)pole(brass,[s*.84,3.65,j*.46],[s*(2.89-j*.35),4.8,1.18+j*.57],.254,true);
        break;
    }
  }
  // The starter boat trails its courier scarf from the starboard shroud.
  let scarf;
  if(id===0){
    const fabric=batch();
    ball(red,1.34,2.13,1.36,.256,.19,.17);
    pole(red,[1.1,1.8,1.36],[1.34,2.13,1.36],.118);
    for(const d of [-1,1]){
      const h=d*.16;
      const end=d>0?1.78:1.24;
      fabric.box(red,d*.12,h,end*.5,.133,.265,end,-h,h);
      fabric.box(ivory,d*.12+h*end*.84,h*(1+end*.84),end*.84,.14,.272,.078,-h,h);
    }
    scarf=fabric.mesh();
    scarf.position.set(1.34,2.13,1.36);
    root.add(scarf);
  }
  // Twin (or quad) engine banks. Propellers rotate about the motor shafts.
  const props=[], jets=[];
  const motorSize=.309+levels[1]*.034;
  const banks=id===8?2:1;
  const bladeCount=1+levels[2];
  for(const s of [-1,1]){
    for(let j=0;j<banks;j++){
      const x=s*(W+.45+j*.86),y=1.01+j*.29,z=1.07;
      pole(ink,[x,y,.45],[0,1,.45],.119);
      pole(trim,[x,y,z-1.24],[x,y,z],motorSize);
      ball(brass,x,y,z-1.24,motorSize,motorSize,.29);
      for(const offset of [-.93,-.16])pole(brass,[x,y,z+offset-.1],[x,y,z+offset],motorSize*1.04);
      if(levels[1]>2)ring(brass,x,y,z+.23,motorSize+.194,.041);
      const blade=batch();
      blade.pole(ink,[0,0,-.21],[0,0,.16],.147);
      blade.ball(light,0,0,.16,.13,.13,.09);
      for(let i=0;i<bladeCount;i++){
        const a=i*tau/bladeCount;
        blade.ball(ivory,.32*Math.sin(a),.32*Math.cos(a),0,.102,.303,.044,0,0,-a);
        blade.ball(brass,.55*Math.sin(a),.55*Math.cos(a),0,.070,.078,.051,0,0,-a);
      }
      const fan=blade.mesh();
      fan.position.set(x,y,z+.22);
      props.push(fan);
      root.add(fan);
      const glow=batch();
      glow.pole(light,[0,0,0],[0,0,2.55],.21,true);
      glow.ring(light,0,0,0,.277,.03);
      const jet=glow.mesh(true);
      jet.position.set(x,y,z+.5);
      jets.push(jet);
      root.add(jet);
    }
  }
  // Rear stowage, deck mount and visible gear
  const cargo=batch();
  const height=.69+levels[3]*.086;
  // Upper luggage rack stays on the ship even when no crates are loaded.
  for(const s of [-1,1]){
    const x=s*W*.854;
    pole(ink,[x,1.12,.43],[x,1.16+height*.5,.43],.045);
    pole(ink,[x,1.12,1.73],[x,1.16+height*.5,1.73],.045);
    pole(brass,[x,1.16+height*.5,.43],[x,1.16+height*.5,1.73],.045);
    if(levels[3]>2)box(trim,x,1.28,1.08,.08,.32,1.3);
  }
  cargo.box(levels[3]>2?ink:teak,0,height/2,0,W*1.58,height,1.06);
  for(const side of [-1,1]){
    cargo.box(brass,side*W*.54,height/2,0,.108,height+.038,1.136);
    cargo.box(0xf2bb6a,0,height/2,side*.53,W*1.62,.116,.068);
  }
  cargo.box(ivory,0,height*.55,.596,.31,.234,.054);
  const crates=cargo.mesh();
  crates.position.set(0,1.17,1.1);
  root.add(crates);
  for(let j=0;j<levels[5];j++)
    ball(light,(j-(levels[5]-1)/2)*.23,.67,Z*.769,.063,.063,.087);
  const colors=[0x3ce5ff,0x157ef0,red,0x8fff96,0x9552ee,0x7cdb42,red,0xffa142,0xff6c6c,0x5fcdff];
  gear.forEach((type,index)=>{
    const x=(index-(gear.length-1)/2)*.49, c=colors[type]||ivory;
    pole(ink,[x,1.07,.03],[x,1.39,.03],.176);
    if(type===3||type===9){
      pole(brass,[x,1.39,.03],[x,1.9,.03],.027);
      ball(c,x,1.89,.03,.243,.053,.226,.61);
    }else if(type===4||type===6){
      ring(c,x,1.6,.03,.166,.055);
      pole(brass,[x,1.39,.03],[x,1.84,.03],.027);
    }else{
      box(c,x,1.58,.03,.41,.49,.434);
      box(ivory,x,1.59,.03,.427,.079,.453);
    }
  });
  const flagColor=[red,0x14abaf,0x2451c1,brass][look.flag||0];
  const flag=batch();
  pole(brass,[0,1.01,2.13],[0,2.64,2.13],.033);
  ball(brass,0,2.64,2.13,.078,.078,.078);
  flag.box(flagColor,0,-.222,.458,.056,.46,.919);
  flag.box(ivory,0,-.222,.392,.072,.21,.21,PI/4);
  flag.pole(flagColor,[0,-.08,.878],[0,0,1.23],.116,true);
  flag.pole(flagColor,[0,-.369,.878],[0,-.45,1.23],.116,true);
  const pennant=flag.mesh();
  pennant.position.set(0,2.57,2.13);
  root.add(pennant);
  const charm=look.charm||0;
  if(charm){
    pole(ink,[0,.64,Z*.76],[0,.23,Z*.76],.03);
    if(charm===1)ring(brass,0,.263,Z*.76,.19,.05);
    if(charm===2)box(0xf47186,0,.255,Z*.76,.32,.32,.11,0,0,PI/4);
    if(charm===3)ball(light,0,.245,Z*.76,.196,.227,.194);
  }
  const frame=body.mesh();
  root.add(frame);
  // A pair of registration plates attached to the cabin sides.
  if(look.name && typeof document!=='undefined'){
    const canvas=document.createElement('canvas');
    canvas.width=512;canvas.height=128;
    const ctx=canvas.getContext('2d');
    const name=String(look.name).slice(0,20);
    ctx.fillStyle='#213452';
    ctx.fillRect(0,0,512,128);
    ctx.lineWidth=6;ctx.strokeStyle='#ffc452';
    ctx.strokeRect(4,4,504,120);
    ctx.fillStyle='#fff5da';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font='bold 78px sans-serif';ctx.fillText(name,256,68,463);
    const map=new T.CanvasTexture(canvas);
    map.colorSpace=T.SRGBColorSpace;
    const plate=new T.BufferGeometry();
    const p=[],uv=[],idx=[];
    for(const s of [-1,1]){
      const a=p.length/3;
      for(const y of [1.19,1.54])for(const z of [.698,-.698]){
        p.push(s*W*.814,y,s*z-Z*.45);
        uv.push(z>0?0:1,y>1.4?1:0);
      }
      idx.push(a,a+1,a+2,a+1,a+3,a+2);
    }
    plate.setAttribute('position',new T.Float32BufferAttribute(p,3));
    plate.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    plate.setIndex(idx);
    root.add(new T.Mesh(plate,new T.MeshBasicMaterial({map})));
  }
  const hook=batch();
  for(const s of [-1,1]){
    hook.pole(ink,[0,0,0],[s*.67,-1.65,0],.033);
    hook.box(brass,s*.51,-2.257,0,.124,1.226,1.52);
    hook.box(teak,0,-2.257,s*.71,1.62,1.3,.155);
  }
  hook.box(0xc78848,0,-2.26,0,1.59,1.32,1.42);
  hook.box(ivory,0,-2.25,.803,.61,.37,.039);
  const crate=hook.mesh();
  crate.visible=false;
  root.add(crate);
  root.userData.update=({time=0,dt=0,speed=0,boost=false,load=0,sling=false,swingX=0,swingZ=0})=>{
    const angular=dt*(6+Math.abs(speed)*1.3+(boost?24:0));
    for(let i=0;i<props.length;i++){
      props[i].rotation.z+=angular*(i<banks?1:-1);
      jets[i].visible=boost;
      if(boost)jets[i].scale.z=.8+.17*Math.sin(time*43+i*.7);
    }
    pennant.rotation.y=.49+.24*Math.sin(time*(5+Math.abs(speed)*.08));
    pennant.rotation.x=.11*Math.sin(time*6);
    if(scarf){
      scarf.rotation.y=.14+.13*Math.sin(time*4);
      scarf.rotation.x=.1*Math.sin(time*5)-.003*speed;
    }
    crate.visible=!!sling;
    crate.rotation.set(swingX,0,swingZ);
    crates.visible=load>0;
    crates.scale.y=.62+Math.min(1,load)*.38;
  };
  root.userData.update({});
  return root;
}
