// Marble Keep campaign dioramas. All geometry is original and rebuilt only on chapter changes.
const looks=[
 [0xa6c8d1,0xd8ebdc,0xc2c9ba,0x779d86,0xeaf5e3,0xc2d9e3],
 [0x789d8a,0xc3d79b,0xb4c7a4,0x486e57,0xffedae,0xb4e2a2],
 [0x567e87,0xc5b2a2,0xbfa193,0x386e78,0xffe0b4,0xa9e3ed],
 [0x421f22,0xc8a197,0x8e7775,0x4c3947,0xffd7ae,0xf58952],
 [0x899cbd,0xe5f2ff,0xdceaf4,0x9ebbd1,0xf2fbff,0xb6d4ff],
 [0x35304c,0xc7bbd5,0x9f8eae,0x574b74,0xf7e6d9,0xc3a8ef],
 [0xb88770,0xead1a4,0xd2a681,0xab6551,0xffe1b1,0xe7a568],
 [0x27334b,0xbbcce3,0x8fa1ca,0x34455d,0xcce6ff,0x86efe3],
 [0x4f5172,0xb8b6d5,0xa1aec3,0x4e597b,0xdde9fb,0xa8b2f3],
 [0x648e8b,0xd7daca,0xc4d7c7,0x4a8077,0xffe6bf,0x90dfd1],
 [0x63313c,0xc99ea0,0xbaa2a6,0x5d4052,0xffd9be,0xe58a8f]
];
// Stable seeded ornament placement keeps previews and recordings consistent.
function randomFor(key){
 let n=(key+1)*0x9e3779b1|0;
 return ()=>{n^=n<<13;n^=n>>>17;n^=n<<5; return(n>>>0)/4294967296;};
}
export function createChapterScenery(T,scene,board,{boardGroup,mistPlanes=[]}={}){
 const originals={background:scene.background,fog:scene.fog};
 const root=new T.Group();root.name="chapter-diorama";scene.add(root);
 const legacy=[],paints=[],lamps=[];
 const objects=boardGroup?.children||[];
 const floor=objects.find(o=>o.isMesh&&o.geometry?.type==="BoxGeometry"&&o.position.y===-.45);
 const plinth=objects.find(o=>o.isMesh&&o.geometry?.type==="BoxGeometry"&&o.position.y===-1.75);
 const walls=objects.filter(o=>o.isMesh&&o.geometry?.type==="BoxGeometry"&&(o.position.y===.35||o.position.y===.42));
 if(floor?.material?.color)paints.push([floor.material,floor.material.color.getHex(),1]);
 if(plinth?.material?.color)paints.push([plinth.material,plinth.material.color.getHex(),2]);
 for(const w of walls)if(w.material?.color&&!paints.some(a=>a[0]===w.material))paints.push([w.material,w.material.color.getHex(),2]);
 for (const o of objects){
  const outside=Math.abs(o.position.x)>board.HALF_W+.1||o.position.z<board.TOP_Z-.05;
  if(outside&&(o.geometry?.type==="CylinderGeometry"||o.geometry?.type==="SphereGeometry")||mistPlanes.includes(o))legacy.push([o,o.visible]);
 }
 for(const l of scene.children)if(l.isDirectionalLight||l.isHemisphereLight)lamps.push([l,l.color.getHex(),l.intensity,l.groundColor?.getHex()]);
 const shapes={
  box:new T.BoxGeometry(1,1,1), round:new T.CylinderGeometry(.5,.5,1,10), cap:new T.CylinderGeometry(.43,.5,1,8),
  cone:new T.ConeGeometry(.5,1,9), rock:new T.DodecahedronGeometry(.56,0), gem:new T.OctahedronGeometry(.58,0),
  ball:new T.IcosahedronGeometry(.54,1), ring:new T.TorusGeometry(.39,.065,8,26), wedge:new T.CylinderGeometry(0,.56,1,4),
  point:new T.TetrahedronGeometry(.58,0)
 };
 let active=-1;const mats=new Map();
 const util=new T.Object3D(), batches=new Map();
 function add(shape,c,x,y,z,w,h,d,rx=0,ry=0,rz=0,lit=false){
  const k=shape+":"+c+":"+lit;
  let a=batches.get(k);if(!a){a={shape,c,lit,spots:[]};batches.set(k,a);}
  a.spots.push([x,y,z,w,h,d,rx,ry,rz]);
 }
 const box=(c,x,y,z,w,h,d,rz=0)=>add("box",c,x,y,z,w,h,d,0,0,rz);
 const shine=(shape,c,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>add(shape,c,x,y,z,w,h,d,rx,ry,rz,true);
 const B=Math.max(5.8,board.HALF_W),far=board.TOP_Z-2.2;
 const edge=[-1,1];
 function clear(){
  for(const o of root.children){o.dispose?.();}root.clear();batches.clear();
  for(const m of mats.values())m.dispose();
  mats.clear();
 }
 function material(c,lit){
  const k=c+":"+lit;if(!mats.has(k))mats.set(k,lit?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.84}));
  return mats.get(k);
 }
 function flush(){
  for(const a of batches.values()){
   const mesh=new T.InstancedMesh(shapes[a.shape],material(a.c,a.lit),a.spots.length);
   mesh.name="diorama/"+a.shape;
   for(let i=0;i<a.spots.length;i++){
    const [x,y,z,w,h,d,rx,ry,rz]=a.spots[i];
    util.position.set(x,y,z);util.scale.set(w,h,d);util.rotation.set(rx,ry,rz);
    util.updateMatrix();mesh.setMatrixAt(i,util.matrix);
   }
   mesh.instanceMatrix.needsUpdate=true;
   root.add(mesh);
  }
 }
 function rock(c,x,y,z,w,h,d,turn=0){add("rock",c,x,y,z,w,h,d,.08,turn,.09);}
 function cliff(c,x,z,h,w=4){add("cap",c,x,h*.5-3.3,z,w,h,w,.03,x*.21,.05);}
 function fir(x,z,s,leaf=0x527f70){
  add("round",0x624c4d,x,-.7,z,.32,4.9*s,.32);
  for(let layer=0;layer<3;layer++)add("cone",leaf,x,-.1+(layer+1)*s,z,(4.1-layer*.85)*s,2.15*s,(4.1-layer*.85)*s);
 }
 function lamp(x,y,z,c=0xffca73){
  add("round",0x494253,x,y-.66,z,.1,1.2,.1);
  box(0x59364a,x,y+.18,z,.62,.13,.62);
  shine("cap",c,x,y-.06,z,.47,.37,.47);
  box(0x59364a,x,y-.28,z,.55,.1,.55);
 }
 function pairs(fn){for(const side of edge)for(let j=0;j<5;j++)fn(side,j);}
 function pagoda(x,z,y,w,roof,pier,lit=0){
  box(pier,x,y-.33,z,w+1,.55,2.7);
  for(const side of edge){
   box(pier,x+side*(w*.36),y+.81,z,.33,2.16,.33);
   box(pier,x+side*(w*.36),y+.81,z+.79,.33,2.16,.33);
  }
  box(pier,x,y+1.83,z,w*.92,.46,1.6);
  box(roof,x,y+2.13,z,w*1.18,.27,2.4);
  add("wedge",roof,x,y+2.56,z,w*.93,.89,1.86,0,Math.PI/4,0);
  box(roof,x,y+2.98,z,w*.55,.18,.2);
  if(lit)for(const side of edge)lamp(x+side*w*.3,y+1.36,z+1.12,lit);
 }
 function waves(x,y,z,w,d,color){
  for(let j=0;j<18;j++){
   const a=j%6,b=j/6|0;
   add("box",color,x+(a-2.5)*w*.22+(b%2)*.6,y,z+(b-1)*d*.39,w*.105,.02,.06,0,(j%3-1)*.25,0);
  }
 }
 function scene0(random){
  // Mistvale: pine-studded limestone islands and wandering trail lights.
  for(const side of edge)for(let j=0;j<4;j++){
   const z=-10+j*4.7;
   fir(side*(10.2+random()*1.8),z, .55+random()*.33);
   rock(0x789b91,side*(12.3+random()),-2.6,z-1,3.6,2.1,3.1,j);
  }
  for(let j=0;j<6;j++)cliff(j%2?0x759394:0x577a79,-14+j*5.5,far-4.3-j%2,3.8+j%3,4.7);
  for(const side of edge)lamp(side*7.15,-.05,far+.5,0xa3f3db);
 }
 function scene1(random){
  // Bamboo Hollow: tiered banks, jointed bamboo, suspended pennants and a ceremonial gate.
  pairs((s,j)=>{
   const x=s*(8.8+(j%2)*1.23),z=-10+j*4;
   cliff(j%2?0x648b57:0x517658,x,z,3.4+(j%3)*.38,3.9);
   for(let k=0;k<3;k++){
    const bx=x+(k-1)*.51,bz=z+(k%2)*.52,h=2.4+random()*1.8;
    add("round",k%2?0x93aa50:0x738a42,bx,h/2+.45,bz,.22,h,.22,0,0,(k-1)*.09);
    for(let f=0;f<4;f++)add("round",0xbbcc77,bx,.72+f*h*.22,bz,.29,.045,.29);
    for(const l of edge)add("gem",0x5a9e64,bx+l*.32,h*.75,bz,.7,.18,.35,0,l*.5,l*.4);
   }
  });
  pagoda(0,far-1,-.28,7.1,0x5a854d,0xac9166,0xcaff9b);
  for(const s of edge)for(let i=0;i<4;i++)add("point",i%2?0xf7bc79:0xd9906c,s*(3.2+i*.9),2.9+i*.04,far+1,.58,.53,.22,0,0,Math.PI);
 }
 function scene2(){
  // Drowned Docks: tidal wharves with moored junk silhouettes and cargo.
  box(0x3e6773,0,-2.95,-2,37,.12,36);for(const s of edge)waves(s*10,-2.87,0,10,24,0x81b6b2);
  pairs((s,j)=>{
   const x=s*8.85,z=-10+j*5;
   box(0x785b53,x,-.58,z,3.0,.42,4.88);
   for(let k=0;k<8;k++)box(k%2?0x8c7062:0xac8b72,x,-.345,z+(k-3.5)*.59,3.02,.07,.53);
   for(const sign of edge)add("round",0x5e4b41,x+sign*1.38,-1.13,z-1.87,.27,3.2,.27);
   if(j%2===0){box(0x99785c,x,-.05,z,1.02,.71,.86);box(0xc8a17b,x,.31,z,1.04,.08,.87);}
   if(j%2===1)lamp(x,.75,z,0xf4bd84);
  });
  for(const s of edge){
   const x=s*8,z=far-4;
   add("cap",0x684c49,x,-1.68,z,4.5,.69,1.9,0,s*.24,0);
   add("round",0x655450,x,.34,z,.16,4,.17);
   add("wedge",0xc68569,x+.4,.64,z,2.62,3.1,.24,0,s*.36,-.18);
   box(0xd4a477,x+.4,-.16,z,2.4,.11,.16);
   cliff(0x658391,x+s*5,z-4,3.5,6);
  }
 }
 function scene3(){
  // Ember Forge: basalt chimney batteries, brass routing pipes and a molten spillway.
  box(0x4f3037,0,-3.03,0,39,.15,43);
  pairs((s,j)=>{
   const x=s*(8.5+(j%2)*1.1),z=-10+j*4.75;
   cliff(0x514451,x,z,3.7+(j%3)*.43,4);
   box(0x7e5951,x,-.08,z,2.18,.59,2.04);
   add("cap",0x594952,x,.94,z,1.72,1.5,1.55);
   add("round",0x96705e,x,1.84,z,1.12,.31,1.12);
   shine("box",0xffa659,x,.51,z+1.02,.8,.27,.06);
   shine("box",j%2?0xfcb85d:0xef7548,s*11.75,-2.65,z,1.25,.14,4.48,0,.14*s,0);
  });
  box(0x76565c,0,-.3,far-1,11,1.22,2.1);
  for(const s of edge)for(let j=0;j<3;j++){
   const x=s*(.8+j*1.61);
   box(0x926844,x,1.03,far-.4,.92,2.2,.81);
   add("round",0xca9a68,x,2.15,far-.4,1.09,.25,1.07);
   shine("box",0xff844f,x,.52,far+.06,.53,.49,.04);
  }
 }
 function scene4(random){
  // Frost Monastery: snowy shelves, icicles, pines, a blue bell tower.
  pairs((s,j)=>{
   const x=s*(8.95+(j%2)*1.15),z=-10+j*4.8;
   cliff(0x8ca5c2,x,z,3.48+(j%3)*.5,4.7);
   add("cap",0xe7f6fa,x,.46+(j%3)*.24,z,4.05,.31,3.52);
   for(let k=0;k<3;k++)add("cone",0xb0dceb,x+(k-1)*.61,-.15,z+1.8,.33,.76+random()*.32,.38,0,0,Math.PI);
   fir(x+s*.46,z-1.08,.51+random()*.15,0x7e9dad);
  });
  pagoda(0,far-1.4,.05,7.5,0x9aabc4,0xdccfbd,0xaedfff);
  add("cap",0xc6b58e,0,1.34,far-.51,.78,.61,.78);
  for(let i=0;i<5;i++)rock(0xc7d9ee,(i-2)*3.7,-.2,far-5.3,3.8,7.4+(i%3)*1.15,3.7,i*.4);
 }
 function scene5(){
  // Moon Shrine: flooded approach, rose petal trees and moon portal.
  box(0x4b4a6a,0,-3.12,0,39,.12,43);waves(0,-3.02,far+3.9,22,21,0x8c8ab0);
  pairs((s,j)=>{
   const x=s*(8.95+(j%2)*.82),z=-10+j*4.65;
   cliff(0x6e617d,x,z,3.2,3.85);
   if(j%2===0){
    add("round",0x675166,x,.57,z,.28,2.4,.33,0,0,.12*s);
    add("ball",0xab788f,x+s*.38,1.95,z,2.57,1.63,2.21);
    add("ball",0xe7acb7,x-s*.65,2.36,z-.1,1.83,1.32,1.84);
   }else lamp(x,1.1,z,0xfba7c0);
   box(0x917496,x+s*.7,-.5,z+1.6,.87,.21,.75);
  });
  for(const s of edge)box(0x9e6d90,s*3.3,1.35,far, .48,3.89,.55);
  box(0x754f77,0,3.15,far,8.1,.31,.79);
  box(0xb585a0,0,3.59,far,8.8,.24,.92);
  shine("ring",0xf7e4e7,0,3.16,far-1.1,5.0,5.0,5,.12,0,0);
  for(let j=0;j<12;j++)shine("ball",j%2?0xfbdcd9:0xc9a0dc,-11+j*2,.9+j%4*1.05,far-4.2,.1,.1,.1);
 }
 function scene6(random){
  // Silk Caravan: striped canopies and supply goods overlooking layered dunes.
  pairs((s,j)=>{
   const x=s*(8.9+(j%2)*.76),z=-10+j*4.85;
   rock(0xb88769,x,-1.28,z,3.7,2.63,3.8,j);
   for(let k=0;k<4;k++)add("round",0x90645b,x+(k%2?1:-1),.56,z+(k>1?1.4:-1.4),.11,2.59,.1);
   for(let i=0;i<9;i++){
    const c=i%2?0xe3b787:(j%2?0x9e5061:0x579899),off=(i-4)*.27;
    box(c,x+off,1.96-Math.abs(off)*.34,z,.273,.115,3.32,-off*.25);
   }
   box(0x906d60,x,.13,z,1.88,.42,1);
   add("round",0xbd875e,x+.28,.5,z,.5,.38,.5);
   add("cap",0x86645c,x-.53,.54,z,.52,.53,.48);
  });
  for(let i=0;i<7;i++)rock(i%2?0xcfa176:0xa77569,(i-3)*6,-2.2,far-6-i%2*2.5,7.8,4.8+random()*3,8.8,i*.71);
 }
 function scene7(random){
  // Crystal Cavern: asymmetric geodes, glowing seams and suspended crystal teeth.
  const colors=[0x56c1b5,0x8378c1,0x78a9f0];
  pairs((s,j)=>{
   const x=s*(8.7+(j%2)*1.12),z=-10+j*4.75;
   cliff(0x37475e,x,z,3.28+(j%3)*.44,4.7);
   for(let k=0;k<4;k++){
    const h=1+random()*2.65,c=colors[(j+k)%3];
    add("gem",c,x+(k-1.5)*.68,h*.39,z+(k%2-.5)*1.22,.86,h,1.15,0,j*.2,(k-1.5)*.24);
    if(k%2===0)shine("gem",c,x+(k-1.5)*.68,h*.79,z+(k%2-.5)*1.22,.18,.31,.24,.24,0,.15);
   }
   shine("box",0x68b7b3,x,-.02,z,2.31,.07,.18,0,.58,0);
  });
  for(let k=0;k<9;k++){
   const x=(k-4)*2.6,h=1.8+random()*4;
   add("gem",colors[k%3],x,2.55+h*.33,far-1-k%2,1.36,h,1.3,.18,k*.4,(k%3-1)*.37);
  }
 }
 function scene8(){
  // Storm Observatory: wind coils, vaned towers and an armillary sphere.
  const metal=0x535970,frame=0x8381a2,brass=0xbcb07b;
  pairs((s,j)=>{
   const x=s*(9.2-j%2*.48),z=-10+j*4.7;
   cliff(metal,x,z,3.8,4.05);
   if(j%2===0){
    add("cap",frame,x,.91,z,1.28,2.6,1.28);
    add("ring",brass,x,2.18,z,2.5,2.5,2.5,.24,j*.45,0);
    box(brass,x,2.18,z,1.78,.16,.28);
    box(brass,x,2.18,z,.15,1.78,.28);
    shine("gem",0xe0ddfc,x,2.2,z,.57,.72,.57);
   }else {
    for(let k=0;k<4;k++)add("ring",brass,x,.18+k*.35,z,1.27,1.29,1.24,Math.PI/2,0,0);
    add("cap",frame,x,.41,z,.6,1.79,.6);
   }
  });
  add("cap",metal,0,-.38,far-1.2,6.3,1.8,6.3);
  for(let k=0;k<3;k++)add("ring",brass,0,2.12,far-.8,6,6,6,k*.69,k*.82,.42);
  shine("ball",0xc7d7ff,0,2.12,far-.8,1.08,1.08,1.08);
 }
 function scene9(){
  // Jade Palace: paired roofs, courtyard columns and guardian statues.
  const jade=0x4fa695,dark=0x3d686b,gold=0xdcae70,wall=0xc49277;
  pairs((s,j)=>{
   const x=s*8.69,z=-10+j*4.73;
   box(dark,x,-.4,z,3.17,.79,4.6);
   box(0x9cc4ad,x,.03,z,2.96,.14,4.34);
   add("round",wall,x,1.17,z,.4,2.35,.42);
   for(const y of [.31,1.89,2.2])box(gold,x,y,z,.65,.12,.69);
   box(jade,x,2.49,z,2.46,.23,2.19);
   add("wedge",dark,x,2.83,z,2.02,.76,1.68,0,Math.PI/4,0);
   if(j%2===0){
    add("ball",jade,x,.52,z+1.32,.94,1.13,1.05);
    add("gem",0x7cc4a4,x,.95,z+1.57,.65,.75,.77);
   }
  });
  pagoda(0,far-2.7,.2,9.7,0x37776d,0xc68573,0xead488);
  box(gold,0,2.18,far-1.62,8.42,.09,.28);
  shine("ring",0xe6c07c,0,1.31,far-1.85,1.45,1.5,1.5);
 }
 function scene10(random){
  // Shattered Citadel: irregular broken arches and split, glowing obelisks.
  const slate=0x625163,basalt=0x614456,edgeC=0x916675,coral=0xf28e88;
  pairs((s,j)=>{
   const x=s*(8.95+(j%2)*.65),z=-10+j*4.72,h=1.9+random()*2.4;
   cliff(basalt,x,z,3.5,4.4);
   add("cap",slate,x,h*.48,z,1.75,h,1.78,0,s*.19,s*.14);
   add("gem",edgeC,x+s*.46,h+.44,z,.96,1.2,1.05,0,j*.31,s*.35);
   shine("box",coral,x+s*.33,.75,z+1,.08,1.39,.07,0,0,s*.18);
   rock(0x885868,x+s*.74,-.2,z+1.62,1.32,1.15,1.12,j);
   if(j%2===0)shine("gem",coral,x,h+1.04,z,.26,.47,.22);
  });
  for(const s of edge){
   box(slate,s*3.9,1.07,far,1.21,3.65,1.8,s*.22);
   box(edgeC,s*2.38,2.82,far,.9,2.9,1.55,s*.85);
   add("gem",basalt,s*1.32,3.85,far,.97,1.77,1,.15,s*.4,s*.86);
  }
  shine("gem",0xffb4a0,0,3.02,far+.2,.72,1.77,.72,0,.2,0);
  for(let j=0;j<10;j++)shine("ball",0xf9a88b,-10+j*2.2,1.05+(j%4)*.67,far-2.8,.11,.11,.11);
 }
 const scenes=[scene0,scene1,scene2,scene3,scene4,scene5,scene6,scene7,scene8,scene9,scene10];
 function setChapter(index){
  const normalized=Number.isInteger(index)?Math.max(0,Math.min(scenes.length-1,index)):0;
  if(active===normalized)return normalized;
  clear();active=normalized;
  const [sky,ground,floor,trim,key,rim]=looks[active];
  scene.background=new T.Color(sky);
  scene.fog=new T.Fog(sky,26,76);
  for(const [m,base,kind] of paints)m.color.setHex(active===0?base:kind===1?floor:trim);
  for(const [o,value] of legacy)o.visible=active===0?value:false;
  for(const [l,old,energy,oldGround] of lamps){
   if(l.isHemisphereLight){l.color.setHex(active===0?old:key);if(oldGround!==undefined)l.groundColor.setHex(active===0?oldGround:ground);}
   else l.color.setHex(active===0?old:(l.castShadow?key:rim));
   l.intensity=active===0?energy:(l.isHemisphereLight?energy*.98:l.castShadow?energy*.87:energy*.82);
  }
  scenes[active](randomFor(active));flush();return active;
 }
 function dispose(){
  clear();scene.remove(root);scene.background=originals.background;scene.fog=originals.fog;
  for(const [o,v] of legacy)o.visible=v;
  for(const [m,hex] of paints)m.color.setHex(hex);
  for(const [l,hex,intensity,g] of lamps){l.color.setHex(hex);l.intensity=intensity;if(g!==undefined)l.groundColor.setHex(g);}
  for(const shape of Object.values(shapes))shape.dispose();
  active=-1;
 }
 return {setChapter,dispose};
}
