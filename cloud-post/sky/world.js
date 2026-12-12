import * as T from 'three';

// Bake coloured primitives into one indexed buffer per cullable object.
// Positions are local, so the same batches can animate without per-frame uploads.
const tau = Math.PI * 2, {sin, cos, PI} = Math;
const seed = n => () => ((n = Math.imul(1664525, n) + 1013904223 | 0) >>> 0) / 4294967296;
const shapes = new Map();
function batch() {
  const positions = [], normals = [], colours = [], indices = [];
  const v = new T.Vector3(), attr = new T.Color(), mat = new T.Matrix4(), norm = new T.Matrix3();
  function add(key, make, color,x,y,z,w,h,d,rx=0,ry=0,rz=0) {
    if (!shapes.has(key)) shapes.set(key, make());
    const {attributes:{position,normal},index} = shapes.get(key);
    mat.makeRotationFromEuler(new T.Euler(rx,ry,rz)).scale(v.set(w,h,d)).setPosition(x,y,z);
    norm.getNormalMatrix(mat);
    const off = positions.length/3;
    attr.set(color);
    for (let i=0;i<position.count;i++) {
      const shade = 0.9+0.16*position.getY(i);
      v.fromBufferAttribute(position,i).applyMatrix4(mat);
      positions.push(v.x,v.y,v.z);
      v.fromBufferAttribute(normal,i).applyNormalMatrix(norm);
      normals.push(v.x,v.y,v.z);
      colours.push(attr.r*shade,attr.g*shade,attr.b*shade);
    }
    for (let i=0;i<(index?.count??position.count);i++) indices.push(off+(index?index.getX(i):i));
  }
  return {
    box:(...p)=>add('b',()=>new T.BoxGeometry(),...p),
    ball:(...p)=>add('s',()=>new T.SphereGeometry(1,8,6),...p),
    tube:(c,x,y,z,r,h,b=r,n=10,...a)=>add(n+'_'+(b/r).toFixed(3),
      ()=>new T.CylinderGeometry(1,b/r,1,n),c,x,y,z,r,h,r,...a),
    mesh(parent,material,x=0,y=0,z=0) {
      const g = new T.BufferGeometry();
      for (const [name,data] of [['position',positions],['normal',normals],['color',colours]])
        g.setAttribute(name,new T.Float32BufferAttribute(data,3));
      g.setIndex(indices);
      const mesh = new T.Mesh(g,material);
      mesh.position.set(x,y,z);
      parent.add(mesh);
      return mesh;
    }
  };
}

// turf, verge, stone, deep stone, roofs, leaves, dark leaves, shadow
const biomes = [
  [0xb9dc63,0x73bb63,0xce8f66,0x775371,0xef5141,0x8cd44c,0x299865,0x85b649],
  [0xcadf81,0x88b777,0xb68786,0x785588,0x534469,0xffaccc,0xee6289,0x9cba64],
  [0xa6c5c0,0x549b98,0x5c7899,0x464670,0xfe7879,0x61e7bc,0x308491,0x789ca1],
  [0xe3f9ff,0x9ce0f8,0x65b5ed,0x4e65b9,0x5d8aed,0xeaffff,0x48999f,0xb0d6ee],
  [0x8ac6a1,0x528891,0x76688d,0x453e73,0xf89534,0x4ec0a2,0x26777c,0x619a8f],
  [0xb3a5ff,0x7863c6,0x8466b8,0x394080,0x7aece3,0xbcfaff,0x5976ec,0x9082de]
];
const cream = 0xffefcd, oak = 0x975031, ink = 0x233754, teal = 0x218887, gold = 0xffbf32, white = 0xffffff;
export function makeWorld(scene,islands) {
  const solid = new T.MeshLambertMaterial({vertexColors:true});
  const lights = new T.MeshBasicMaterial({vertexColors:true});
  const ice = new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.74,depthWrite:false});
  const movers = [], sites = [];
  const sun = new T.DirectionalLight(0xffefd5,2.05);
  const fill = new T.HemisphereLight(0xfffbff,0xe2b2bc,1.85);
  scene.add(sun,fill);
  const fog = scene.fog = new T.Fog(0xfff6ee,70,590);
  const sky = makeSky(scene);
  const clouds = makeClouds(scene,solid);
  const rain = makeRain(scene);
  for (const island of islands) build(island);
  traffic(scene,solid,movers,islands);
  // Suspended metro and service cables pass beneath the city's main docks.
  for(const [a,b] of [[13,14],[14,15],[16,17],[17,18]]) {
    if(islands[a]?.region===2 && islands[b]?.region===2)
      tram(scene,solid,movers,islands[a],islands[b],a===13||a===17);
  }
  function build(island) {
    const {id,x,y,z,r,region:k} = island, q = r/32, pad=r*.56;
    const rand=seed(id*143+90), p = biomes[k];
    const root=new T.Group();
    root.position.set(x,y,z);
    scene.add(root);
    island.obstacles=[];
    const obstacle=(xx,zz,size,h)=>island.obstacles.push({x:x+xx,z:z+zz,r:size,y:y+h});
    const land=batch(), trim=batch(), glow=batch(), {box,tube,ball}=land;
    tube(p[0],0,-.55,0,r,1.1,r+.35,26);
    tube(p[1],0,-2,0,r+.5,2.25,r-.4,26);
    tube(p[2],0,-.31*r,0,r-.35,.49*r,r*.61,16);
    tube(p[3],0,-r*.67,0,r*.66,.52*r,r*.09,13);
    for(let j=0;j<19;j++) {
      const a=j*tau/19, rad=(.12+.095*rand())*r, tx=cos(a)*(r-rad*.85),tz=sin(a)*(r-rad*.85);
      const h=(.16+.37*rand())*r;
      tube(j%2?p[2]:p[3],tx,-h/2-2,tz,rad,h,rad*.42,6);
      tube(p[1],tx,-2,tz,rad*1.04,1.2+rand()*2.4,rad,6);
      if (j%3===0) ball(p[1],tx,-.25,tz,rad,.88,rad);
      if(j%4===1) tube(p[2],tx*1.23,-h-6,tz*1.23,rad*.45,rad,rad*.16,5);
    }
    // Timber quay with contrasting striped lip, brass ring and an airmail envelope.
    const path = 0xefd199;
    box(path,0,.03,pad*.5,5,.065,pad);
    tube(ink,0,.1,pad,9.05,.24,9.2,40);
    tube(gold,0,.235,pad,8.62,.05,8.62,40);
    tube(teal,0,.28,pad,8.03,.07,8.03,40);
    tube(cream,0,.33,pad,6.83,.04,6.83,40);
    tube(teal,0,.36,pad,6.58,.04,6.58,40);
    box(cream,0,.4,pad,7,.06,4.6);
    for(const side of [-1,1]) {
      box(teal,1.78*side,.45,pad-.66,4.58,.05,.42,0,side*.63);
      for(let i=0;i<3;i++) box(white,side*(4.45+i*.44),.45,pad,1.6-i*.36,.08,.28);
      for(const d of [-1,1]) {
        const xx=side*8.35, zz=pad+d*5.9;
        tube(ink,xx,.55,zz,.47,1.1,.7);
        glow.ball(0xffde77,xx,1.16,zz,.47,.41,.47);
      }
    }
    const shadow=(xx,zz,s,d=s)=>ball(p[7],xx,-.015,zz,s,.066,d);
    // Dappled grass and amber wildflowers at the edge of each quay.
    for(let j=0;j<34;j++){
      const xx=(rand()<.5?-1:1)*(9+rand()*14), zz=-7+rand()*27;
      if(Math.hypot(xx,zz)>r-3||Math.hypot(xx,zz-pad)<11) continue;
      const tint=(k===3?0xaadff5:k===5?0xc2b7f1:j%2?p[7]:p[1]);
      trim.box(tint,xx,.06,zz,1.2,.13,.43,0,.26);
      trim.box(tint,xx+1,.06,zz+.74,.64,.13,.38,0,.45);
      if(j%4===0) {
        for(let i=0;i<3;i++) {
          trim.box(p[6],xx+i*.36,.43,zz,.1,.74,.2,0,0,.34-i*.35);
          trim.box(i===0?white:gold,xx+i*.53,.84,zz,.32,.38,.35);
        }
      }
    }
    // Postal lodge & clock with striped awning
    const houseZ=-4, roof=id%3?([p[4],teal,0xf78742,0x3b83b4,0xe34f72,0x5f62a4][(id+k)%6]):p[4];
    shadow(1,-3,11,7);
    box(oak,0,.48,houseZ,14,1,10);
    box(cream,0,4.15,houseZ,13.5,7.2,9.6);
    box(roof,0,7.1,houseZ,14,1,10);
    box(oak,0,2,1.05,2.6,4.2,.5);
    trim.box(0x61382d,0,2,1.4,1.9,3.6,.28);
    trim.ball(gold,.5,1.9,1.6,.13,.13,.13);
    for(const side of [-1,1]){
      box(roof,side*3.75,9,houseZ,9,.7,11.6,0,0,-side*.455);
      box(cream,side*2.15,8.9,houseZ,5,2.8,9.6,0,0,-side*.455);
      box(oak,side*6.4,4,1,.48,7.5,.42);
      box(ink,side*4.1,3,1,2.75,3,.45);
      glow.box(0xffdf91,side*4.1,3,1.25,2.38,2.63,.13);
      trim.box(cream,side*4.1,3,1.4,.14,2.6,.15);
      trim.box(cream,side*4.1,3,1.4,2.38,.13,.15);
      trim.box(oak,side*4.1,1.58,1.35,3.13,.24,1);
      trim.box(cream,side*1.55,6.6,1.82,1.5,.4,.2);
      trim.box(cream,side*1.32,6.1,1.82,.96,.27,.2);
      for(let j=0;j<4;j++) trim.box(0xffa43f,side*4.1+j*.66-1,1.85,1.78,.38,.44,.4);
    }
    box(gold,0,11.04,houseZ,.75,.6,12);
    box(oak,4.5,10,-6,1.7,4.6,1.7);
    box(ink,4.5,12.25,-6,2.1,.53,2.1);
    for(let j=-5;j<=5;j++) {
      trim.box(j%2?cream:teal,j*1.05,5.07,2.05,1.05,.25,2.3,.25);
      trim.box(j%2?cream:teal,j*1.05,4.61,3.13,1.05,.61,.15);
    }
    tube(ink,0,6.98,1.85,1.55,.35,1.55,22,PI/2);
    tube(white,0,6.98,2.08,1.34,.2,1.34,22,PI/2);
    trim.box(ink,0,7.4,2.22,.18,1,.1);
    trim.box(ink,.42,6.76,2.22,1,.18,.1,0,0,-.5);
    obstacle(0,-4,7.1,11.7);
    // Weather vane, mailbox and tied parcels
    tube(oak,-11,5,2,.13,10);
    const windsock=batch();
    for(let j=0;j<4;j++) windsock.tube(j%2?cream:0xf2423f,.78*j,0,0,.65-.07*j,.82,.58-.07*j,8,0,0,PI/2);
    const sock=windsock.mesh(root,solid,-11,9.45,2);
    movers.push((t)=>{sock.rotation.y=.35*sin(t*.9+id);sock.rotation.z=.09*sin(3*t)-.14});
    trim.box(0xd92d36,3,1.08,4,1.4,2.16,1.3);
    trim.tube(0xd92d36,3,2.12,4,.7,1.3,.7,10,PI/2);
    trim.box(ink,3,1.97,4.68,.85,.23,.1);
    for (let j=0;j<4;j++) {
      const xx=-4.7+j%3*2, yy=j===3?2.16:.73;
      trim.box(0xd99a53,xx,yy,4.6,1.85,1.42,1.63);
      trim.box(cream,xx,yy,4.6,.26,1.45,1.66);
      trim.box(oak,xx,yy,4.6,1.88,.19,1.66);
    }
    // Region silhouettes: sails, pagoda, neon towers, ice ridges, semaphore, levitating shrine.
    const mx=-15*q,mz=-11*q;
    shadow(mx,mz,6);
    if (k===0 || k===4) {
      const h=17+id%3*3;
      tube(cream,mx,h*.5,mz,3,h,5.25,12);
      tube(roof,mx,h*.35,mz,4.75,2.7,4.85,12);
      tube(oak,mx,h-.1,mz,4.4,1.1,4.7,12);
      tube(roof,mx,h+3,mz,.3,5,4.7,12);
      ball(gold,mx,h+5.6,mz,.72,.8,.72);
      if(id%3===2) {
        glow.tube(0xffffae,mx,h-1.95,mz,3.29,2.6,3.68,12);
        tube(ink,mx,h-3.4,mz,4.23,.44,4.4,12);
      } else {
        const spin=batch();
        for (let j=0;j<4;j++) {
          const a=j*PI/2;
          spin.box(oak,cos(a)*5,sin(a)*5,0,10.3,.48,.44,0,0,a);
          spin.box(cream,cos(a)*6.62,sin(a)*6.62,.26,6.94,2.14,.21,0,0,a);
          for(let m=0;m<4;m++) spin.box(0xbd6c3b,cos(a)*(4+m*1.68),sin(a)*(4+m*1.68),.41,.22,2.15,.12,0,0,a);
          spin.box(roof,cos(a)*9.68,sin(a)*9.68,.42,1.4,2.17,.16,0,0,a);
        }
        spin.tube(gold,0,0,0,1.06,1.3,1.06,12,PI/2);
        const wheel=spin.mesh(root,solid,mx,h-1.6,mz+5.46);
        movers.push(t=>wheel.rotation.z=id+t*(k===4?1:.48));
      }
      obstacle(mx,mz,5.3,h+7);
    } else if(k===1) {
      for(let j=0;j<4;j++) {
        const size=8-j;
        box(0xd84944,mx,j*6+2.5,mz,size,5,size);
        glow.box(0xffc34c,mx,j*6+3,mz+size*.5,size*.75,1.8,.3);
        tube(roof,mx,j*6+6,mz,size*.32,2.9,size,4,0,PI/4);
        tube(gold,mx,j*6+4.75,mz,size,.28,size,4,0,PI/4);
      }
      tube(gold,mx,27,mz,.06,6,.63);
      obstacle(mx,mz,5.6,30);
      for(const side of [-1,1]) {
        tube(0xee3834,15*q+side*3,5,0,.45,10);
        obstacle(15*q+side*3,0,.5,11);
      }
      box(0xee3834,15*q,8,0,10,.56,.7);
      box(ink,15*q,10,0,11,.88,1.5);
    } else if(k===2) {
      for(let j=0;j<4;j++) {
        const xx=(-15+j*9.5)*q, zz=-(j===0?11:18)*q, h=11+rand()*23;
        box(j%2?ink:0x486886,xx,h*.5,zz,7,h,7);
        tube(ink,xx,h+2.15,zz,.1,5,.3);
        glow.ball(0xff3322,xx,h+5,zz,.33,.33,.33);
        for(let n=3;n<h;n+=3.5) {
          const c=[0xff7e83,0xffd25b,0x70e8ff][(id+j)%3];
          glow.box(c,xx,n,zz+3.46,6.2,.86,.21);
          glow.box(c,xx+3.46,n,zz,.21,.86,6.2);
        }
        obstacle(xx,zz,4.9,h+4.9);
      }
    } else if(k===3) {
      for(let j=0;j<6;j++) {
        const xx=(-17+j*6.1)*q, zz=-(12+rand()*6)*q, h=8+rand()*26;
        tube(0x92d7fb,xx,h*.5,zz,.1,h,6,5);
        tube(white,xx,h*.8,zz,.27,h*.43,3.15,5);
        obstacle(xx,zz,4.48,h+.58);
      }
    } else {
      const gem=batch();
      gem.tube(0x59f4ff,0,2,0,.05,4,2,5);
      gem.tube(0x1fb5f4,0,-2,0,2,4,.05,5);
      const prism=gem.mesh(root,solid,0,19,-17*q);
      movers.push(t=>{prism.rotation.y=t;prism.position.y=19+sin(t)});
      for(const side of [-1,1]) {
        tube(cream,side*8,10,-18*q,1.2,20,1.85);
        tube(gold,side*8,19,-18*q,1.9,1);
        obstacle(side*8,-18*q,1.7,22);
      }
      box(cream,0,21,-18*q,18,2,3);
      obstacle(0,-18*q,4.8,23);
    }
    // Foliage, blossom clusters, cottages, moorings and flowers.
    const pine=(xx,zz,s)=>{
      shadow(xx,zz,s*.36);
      tube(oak,xx,s*.29,zz,.44,s*.58,.76,6);
      if(k===0 && id%2===0 || k===3 || k===4){
        tube(p[6],xx,s*.58,zz,.06,s*.78,s*.36,8);
        tube(p[5],xx,s*.81,zz,.08,s*.69,s*.28,8);
      } else {
        ball(p[6],xx,s*.63,zz,s*.43,s*.35,s*.36);
        ball(p[5],xx,s*.88,zz,s*.32,s*.33,s*.3);
        ball(p[5],xx+s*.28,s*.7,zz,s*.23,s*.27,s*.24);
        ball(p[5],xx-s*.27,s*.62,zz+.63,s*.22,s*.23,s*.2);
      }
    };
    for(let j=0;j<11;j++){
      const a=j/10*4.96+.68-PI, rad=r*(.72+.15*rand()),xx=sin(a)*rad,zz=-cos(a)*rad;
      if(Math.abs(xx)<10&&zz>0 || (k===2||k===3)&&zz<0) continue;
      if(Math.hypot(xx-mx,zz-mz)<8)continue;
      const s=4+rand()*7;
      pine(xx,zz,s);
      obstacle(xx,zz,s*.23,s*1.15);
    }
    if(k!==1&&k!==2) {
      const xx=15*q, zz=-7;
      shadow(xx,zz,6.7);
      box(0xffd993,xx,2.85,zz,8.3,5.7,6.8);
      tube(roof,xx,7.35,zz,.1,4.1,7.06,4,0,PI/4);
      box(oak,xx,1.83,zz+3.42,2,3.66,.34);
      for(const s of [-1,1]) glow.box(0xffdc68,xx+s*2.55,3,zz+3.48,1.46,1.84,.3);
      obstacle(xx,zz,5.1,9);
    }
    for(let j=0;j<40;j++) {
      const a=rand()*tau, rad=(.58+.35*rand())*r, xx=rad*cos(a),zz=rad*sin(a);
      if(Math.abs(xx)<10&&zz>0)continue;
      for(let d=0;d<3;d++)trim.box([0xffcf44,white,0xff7150][j%3],xx+rand()*1.6,.34,zz+rand()*1.6,.38,.52,.38,0,a,rand()-.5);
    }
    for (const side of [-1,1]) {
      for(let i=0;i<6;i++)trim.box(oak,side*12,.96,pad-7+i*2.4,.52,2,.52);
      trim.box(cream,side*12,1.34,pad-1,.31,.39,12.5);
    }
    if(id%2===0) {
      const xx=r*.99, zz=0, fall=batch();
      box(0x58cdf5,xx-5,.07,zz,12,.19,5.3);
      fall.box(0x5cdaf8,xx+.7,-32,zz,1.2,65,5.3);
      for(let j=0;j<6;j++)fall.box(j%2?0xd8fbff:0x8cefff,xx+1.61,-27,zz-2.49+j,.55,55+rand()*8,.44);
      for(let j=0;j<5;j++)ball(white,xx+rand(),.18,zz-2+j,1.56,.84,1);
      const water=fall.mesh(root,ice);
      movers.push(t=>water.scale.y=1+.07*sin(t*2+id));
    }
    const extensions=[], baseColliders=island.obstacles.length;
    const extras=id===0?4:1;
    for(let j=0;j<extras;j++) {
      const e=batch(),side=j%2===0?1:-1, xx=side*(10+j*.7),zz=j<2?6:-9;
      e.box(cream,0,2,0,4.2,4,4.2);
      e.tube(teal,0,4.9,0,.1,2.1,3.65,4,0,.785);
      e.box(teal,0,1,2.14,1.8,2,.23);
      e.box(roof,0,3,2.14,4.4,.6,.62);
      e.tube(oak,0,7,0,.09,3);
      e.box(gold,1.12,7.88,0,2.26,1.28,.12);
      extensions.push(e.mesh(root,solid,xx,0,zz));
    }
    land.mesh(root,solid);
    glow.mesh(root,lights);
    const decorations=trim.mesh(root,solid);
    sites.push({island,root,extensions,decorations,baseColliders});
  }
  const high = new T.Color(), haze = new T.Color(), noon = new T.Color(0x43bbfc);
  const paleBlue=new T.Color(0xcbf3ff), cloudier=new T.Color(0x829bb9), sunset=new T.Color(0xffaa85), dawn=new T.Color(0xffd5ab), rainHaze=new T.Color(0x93a6b8);
  const night=new T.Color(0x252e5b), whiteDay=new T.Color(0xfffdff);
  return function update({pos,time,hour,weather=0,quality=1,level=1,branches=[]}){
    const angle=(hour-6)*tau/24;
    const day=T.MathUtils.smoothstep(sin(angle),-.25,.42);
    const dusk=1-Math.min(1,Math.abs(sin(angle))*3);
    const grey=[0,.27,.68,.55,.23,.46,.94,.05,.03][weather]||0;
    const flash=weather===6 && time%8<.21 && sin(time*49)>0;
    high.set(0x111b4a).lerp(noon,day).lerp(cloudier,grey*(day+.1)).lerp(night,dusk*.18);
    haze.set(0x5961a0).lerp(paleBlue,day).lerp(sunset,dusk).lerp(rainHaze,grey*.86);
    if(flash) haze.set(0xf3faff);
    const range=weather===3?154:weather===6?305:[364,520,685][quality]||520;
    fog.near=range*.17;
    fog.far=range;
    fog.color.copy(haze);
    scene.background=haze;
    sun.position.set(cos(angle),Math.abs(sin(angle))+.42,.52).normalize();
    sun.color.copy(whiteDay).lerp(dawn,.46+dusk*.5);
    sun.intensity=flash?4.85:(.38+1.71*day)*(1-.44*grey);
    fill.color.copy(night).lerp(whiteDay,.55+.45*day);
    fill.groundColor.set(0xe5acbd).lerp(night,1-day);
    fill.intensity=1.51+.32*day;
    lights.color.set(0xffbc4a).lerp(whiteDay,.28+day*.64);
    lights.color.multiplyScalar(2.8-1.75*day);
    sky(pos,high,haze,time,weather,angle,day);
    clouds(pos,time,quality,weather);
    rain(pos,time,weather);
    for(const site of sites) {
      const {island,extensions,root,decorations}=site;
      const dist=Math.hypot(pos.x-root.position.x,pos.y-root.position.y,pos.z-root.position.z);
      root.visible=dist<range+55;
      if(!root.visible)continue;
      decorations.visible=dist<(quality?174:94);
      const count=island.id===0?Math.min(4,level-1):Number(branches.includes(island.id));
      if(site.lastCount!==count){
        island.obstacles.length=site.baseColliders;
        for(let j=0;j<extensions.length;j++) {
          const e=extensions[j];
          e.visible=count>j;
          if(e.visible) island.obstacles.push({x:island.x+e.position.x,z:island.z+e.position.z,r:2.8,y:island.y+6});
        }
        site.lastCount=count;
      }
    }
    for(const move of movers)move(time);
  };
}

function makeSky(scene) {
  const uniforms = {high:{value:new T.Color()}, haze:{value:new T.Color()}, clock:{value:0}, day:{value:1}, weather:{value:0},orb:{value:new T.Vector3()}};
  const material=new T.ShaderMaterial({
    side:T.BackSide, depthTest:false, depthWrite:false, uniforms,
    vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        mat4 rot=mat4(mat3(viewMatrix));
        gl_Position=(projectionMatrix*rot*vec4(position,1.)).xyww;
      }
    `,
    fragmentShader:`
      varying vec3 ray;
      uniform vec3 high,haze,orb;
      uniform float clock,day,weather;
      void main(){
        vec3 d=normalize(ray);
        vec3 col=mix(haze,high,smoothstep(-.08,.69,d.y));
        float a=distance(orb,d);
        col+=mix(vec3(.73,.85,1.),vec3(1.,.84,.47),day)*
             (.29*exp(-a*6.)+.7*(1.-smoothstep(.06,.064,a)));
        // High wisps sit above the rolling cloud deck.
        vec2 uv=d.xz/(.3+abs(d.y));
        float f=cos(uv.x*6.+uv.y*5.+clock*.03)*.34+cos(uv.x*3.-uv.y*2.+clock*.02)*.49;
        f+=sin(uv.x*3.+uv.y*15.+cos(uv.x*2.)*1.8)*.28;
        col=mix(col,vec3(1.,1.,.98),smoothstep(.59,1.12,f)*smoothstep(.05,.32,d.y)*day*.25);
        vec2 grid=vec2(atan(d.z,d.x),d.y)*102.;
        float n=fract(sin(dot(floor(grid),vec2(127.1,387.4)))*3985.);
        float star=1.-smoothstep(.01,.16,length(fract(grid)-.5));
        col+=star*step(.987,n)*smoothstep(.06,.5,d.y)*(1.-day)*(.92+.27*sin(n*751.+clock));
        if(weather>7.5){
          float u=d.y-.36-.11*sin(5.*d.x+clock*.25)-.04*sin(15.*d.z);
          col+=vec3(.08,.57,.36)*smoothstep(-.03,.01,u)*exp(-max(u,0.)*7.)*(.86+.16*sin(169.*d.x+clock));
        }else if(weather>6.5){
          float u=(length(d.xy)-.71)*16.;
          vec3 spectrum=.52+.5*cos(vec3(0.,2.,4.)+u*3.9);
          col+=spectrum*.55*exp(-u*u*5.)*smoothstep(-.01,.13,d.y);
        }
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
  const dome=new T.Mesh(new T.SphereGeometry(1,32,20),material);
  dome.renderOrder=-100;
  dome.frustumCulled=false;
  scene.add(dome);
  return (_,high,haze,t,w,a,day)=>{
    uniforms.high.value.copy(high);
    uniforms.haze.value.copy(haze);
    uniforms.clock.value=t;
    uniforms.weather.value=w;
    uniforms.day.value=day;
    uniforms.orb.value.set(cos(a),.13+.65*Math.abs(sin(a)),-.68).normalize();
  };
}
function makeClouds(scene,solid){
  const rand=seed(654);
  const clouds = [], twins=[];
  // Mesh puffs combine into one draw per cloud bank. Wrap at low altitude behind fog.
  for(let n=0;n<12;n++) {
    const cl=batch();
    for(let j=0;j<9;j++) {
      const x=rand()*1070-535,z=rand()*100-50, r=18+rand()*32;
      const y=(n%3===0&&j%4===0)?164+rand()*44:-65+rand()*22;
      cl.ball(0xdcefff,x,y,z,r*1.34,r*.41,r*.88);
      cl.ball(0xffffff,x-r*.39,y+r*.23,z,r*.68,r*.51,r*.7);
      cl.ball(0xfffffd,x+r*.22,y+r*.37,z+r*.08,r*.61,r*.53,r*.6);
      cl.ball(0xfffaff,x+r*.75,y+r*.21,z,r*.45,r*.42,r*.43);
    }
    const bank=cl.mesh(scene,solid);
    const twin=bank.clone();
    scene.add(twin);
    clouds.push(bank);
    twins.push(twin);
  }
  const wrap = n=>n-1080*Math.floor(n/1080+.5);
  return (pos,t,q,w)=>{
    for(let n=0;n<clouds.length;n++){
      const mesh=clouds[n];
      mesh.position.z=pos.z+wrap(n*90-pos.z);
      mesh.position.x=pos.x+wrap(t*1.5-pos.x+n*135);
      mesh.visible=(q>0 || n%3!==2) && Math.abs(mesh.position.z-pos.z)<(q?510:350);
      // Spread cloud banks at the world boundaries too.
      const side=mesh.position.x>pos.x?-1:1;
      const twin=twins[n];
      twin.visible=mesh.visible;
      twin.position.copy(mesh.position);
      twin.position.x+=side*1080;
    }
  };
}
function makeRain(scene) {
  const g=new T.BufferGeometry(), data=new Float32Array(3*350), rand=seed(3157);
  const p=new T.BufferAttribute(data,3);
  g.setAttribute('position',p);
  const material=new T.PointsMaterial({size:.29,transparent:true,opacity:.82,depthWrite:false});
  const points=new T.Points(g,material);
  points.frustumCulled=false;
  scene.add(points);
  const offsets=Float32Array.from(data,()=>rand()*70);
  return (pos,t,w)=>{
    points.visible=w===2||w===5||w===6;
    if(!points.visible)return;
    points.position.copy(pos);
    material.size=w===5?.35:.19;
    for(let j=0;j<data.length;j+=3){
      data[j]=(offsets[j]+t*(w===6?18:3))%70-35;
      data[j+1]=35-(offsets[j+1]+t*(w===5?6:34))%70;
      data[j+2]=offsets[j+2]-35;
    }
    p.needsUpdate=true;
  };
}
function traffic(scene,solid,movers,islands) {
  for(let n=0;n<islands.length;n+=3) {
    const {x,y,z}=islands[n];
    const b=batch(), accent=[0xff664d,0xffbe33,0x53c4da,0xf4a9ff][n%4];
    b.ball(accent,0,2,0,6.3,2.5,2.5);
    b.ball(cream,0,1.6,0,6.28,2.2,2.57);
    b.box(oak,0,-1.8,0,5.9,1.3,2.3);
    b.box(teal,0,-2.6,0,4.4,.5,1.94);
    b.box(accent,-5.4,2.6,0,2.3,2.45,.32,0,0,.4);
    for(const d of [-1,1]){
      b.box(accent,-5.4,1.85,d*1.43,2.4,.3,2);
      for(const e of [-1,1]) b.box(ink,d*2,-.76,e*.91,.15,2,.14);
    }
    const vessel=b.mesh(scene,solid);
    movers.push(t=>{
      const a=t*.071+n;
      vessel.position.set(x+sin(a)*81,y+37+sin(t*.5+n)*2,z+cos(a)*81);
      vessel.rotation.y=a;
      vessel.rotation.z=.056*sin(1.3*t+n);
    });
    const flock=batch();
    for(let j=0;j<6;j++){
      const xx=-Math.abs(j-3)*2.6,zz=(j-3)*3.4;
      flock.ball(cream,xx,0,zz,.62,.31,.34);
      for(const d of [-1,1])flock.box(white,xx-.07,.18,zz+d*.7,.52,.12,1.33,-d*.37);
    }
    const birds=flock.mesh(scene,solid);
    movers.push(t=>{
      const a=t*.19+n*.7;
      birds.position.set(x+sin(a)*58,y+21+sin(2*t),z+cos(a)*58);
      birds.scale.y=.95+.64*sin(5*t);
      birds.rotation.y=a;
    });
    if(n%6!==0)continue;
    const squid=batch();
    squid.ball(0xa0f4ff,0,.6,0,2.45,1.52,2.45);
    squid.tube(0xfca2d2,0,-.2,0,2.2,.47,2.46,12);
    for(let i=0;i<6;i++){
      const a=i*tau/6;
      squid.tube(0x74c2ff,sin(a)*1.5,-1.57,cos(a)*1.5,.21,2.8,.06,5);
    }
    const jelly=squid.mesh(scene,solid,x+42,y-7,z-14);
    movers.push(t=>{
      jelly.scale.y=.93+.22*sin(t*1.8+n);
      jelly.position.y=y+4+sin(t*.25+n)*12;
      jelly.rotation.z=.17*sin(t*.8);
    });
  }
}


function tram(scene,solid,movers,a,b,rail){
  const span=Math.hypot(a.x-b.x,a.z-b.z);
  const line=new T.Group();
  line.position.set(a.x,Math.min(a.y,b.y)-12,a.z);
  line.rotation.y=Math.atan2(a.z-b.z,b.x-a.x);
  scene.add(line);
  const track=batch(), car=batch();
  for(const sign of [-1,1])
    track.box(ink,span*.5,0,.9*sign,span,.24,.24);
  if(rail){
    for(let j=0;j<span;j+=4)track.box(oak,j,-.24,0,.55,.32,2.4);
    for(let j=-1;j<=1;j++) {
      const x=j*6;
      car.box(teal,x,1.52,0,5.85,2.63,2.8);
      car.box(cream,x,2.89,0,6,.25,3);
      car.box(gold,x,.8,0,6,.27,2.95);
      for(let n=-1;n<=1;n++)
        car.box(0xffdb7c,x+1.7*n,1.88,0,1.36,1.12,2.9);
    }
  } else {
    car.box(ink,0,-1.18,0,1.96,2.6,.48);
    car.box(0xe7513a,0,-4.36,0,5.2,4.85,4.3);
    car.box(0x72e5ff,0,-3.75,0,5.25,1.87,4.34);
    car.box(cream,0,-1.96,0,5.64,.46,4.65);
  }
  track.mesh(line,solid);
  const train=car.mesh(line,solid);
  movers.push(t=>train.position.x=span*(.5+.38*sin(t*.22+a.id)));
}
