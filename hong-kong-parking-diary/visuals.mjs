import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries, mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";

const mats = new Map(), geos = new Map(), textures = new Map(), vehicleCache=new Map();
function material(color, roughness=.55, metalness=0, glow=0) {
  const k=[color,roughness,metalness,glow].join("|");
  if(!mats.has(k)) mats.set(k,new T.MeshStandardMaterial({color,roughness,metalness,...(glow?{emissive:color,emissiveIntensity:glow}:{})}));
  return mats.get(k);
}
function round(w,h,d,r=.04){
  const radius=Math.min(r,w/2-.001,h/2-.001,d/2-.001);
  const key=[w,h,d,radius].map(v=>v.toFixed(4)).join("|");
  if(!geos.has(key)) {
    const smallest=Math.min(w,h,d);
    geos.set(key,smallest<.036||radius<.006?new T.BoxGeometry(w,h,d):new RoundedBoxGeometry(w,h,d,smallest<.18?1:2,Math.max(.001,radius)));
  }
  return geos.get(key);
}
function box(g, m, w,h,d,x,y,z,r=.04,rx=0,ry=0,rz=0){
  const b = new T.Mesh(round(w,h,d,r),m);
  b.position.set(x,y,z); b.rotation.set(rx,ry,rz);
  g.add(b); return b;
}
function cylinder(g,m,r1,r2,h,x,y,z,rx=0,ry=0,rz=0,seg=24){
  const key=[r1,r2,h,seg].join("|");
  if(!geos.has(key)) geos.set(key,new T.CylinderGeometry(r1,r2,h,seg));
  const mesh=new T.Mesh(geos.get(key),m);
  mesh.position.set(x,y,z);mesh.rotation.set(rx,ry,rz);g.add(mesh);return mesh;
}
function texCanvas(key,w,h,paint){
  if(textures.has(key)) return textures.get(key);
  const c=document.createElement("canvas");c.width=w;c.height=h;
  paint(c.getContext("2d"),w,h);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
  textures.set(key,tex);return tex;
}
function meshFrom(g,geometry,m,x=0,y=0,z=0){
  const mesh=new T.Mesh(geometry,m);
  mesh.position.set(x,y,z);g.add(mesh);return mesh;
}
function fuse(g, source, shadows=false){
  source.updateMatrixWorld(true);
  const batches=new Map();
  source.traverse(o=>{
    if(!o.isMesh) return;
    const raw=o.geometry;
    const geo=(raw.index?raw.toNonIndexed():raw.clone()).applyMatrix4(o.matrixWorld);
    if(!batches.has(o.material))batches.set(o.material,[]);
    batches.get(o.material).push(geo);
  });
  for(const [m,list] of batches){
    const geo=list.length===1?list[0]:mergeGeometries(list);
    if(!geo) throw new Error("Visual batch geometry mismatch");
    const indexed=mergeVertices(geo,1e-5);
    const b=meshFrom(g,indexed,m);b.castShadow=shadows;b.receiveShadow=true;
    if(list.length>1)for(const item of list)item.dispose();
    geo.dispose();
  }
}
function label(g,key,title,sub,w,h,x,y,z,angle=0,{bg="#1f343c",ink="#f8eecd",glow=.08,accent="#e8ab5a"}={}){
  const tx=texCanvas("label:"+key,512,160,(c)=>{
    c.fillStyle=bg;c.fillRect(0,0,512,160);
    c.fillStyle=accent;c.fillRect(0,0,512,8);
    c.strokeStyle=ink;c.globalAlpha=.38;c.lineWidth=3;c.strokeRect(13,15,486,130);c.globalAlpha=1;
    c.textAlign="center";c.textBaseline="middle";c.fillStyle=ink;
    c.font='700 53px "PingFang HK","Microsoft JhengHei","Noto Sans CJK TC",sans-serif';
    c.fillText(title,256,65,455);c.font="700 25px monospace";c.fillText(sub,256,119,453);
  });
  const id="labelmat:"+key;
  if(!mats.has(id))mats.set(id,new T.MeshStandardMaterial({map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:glow,roughness:.51}));
  const backing=box(g,material(0x273138,.67),w+.045,h+.045,.044,x,y,z,.02,0,angle);
  const planeKey=["labelplane",w,h].join("|");
  if(!geos.has(planeKey))geos.set(planeKey,new T.PlaneGeometry(w,h));
  const board=meshFrom(g,geos.get(planeKey),mats.get(id),x+Math.sin(angle)*.024,y,z+Math.cos(angle)*.024);board.rotation.y=angle;
  return backing;
}
function finishShell(spec,profiles,m,g,arch=null){
  const width=spec.width/2, L=spec.length, H=spec.height;
  if(arch){
    const extra=arch.axles.flatMap(ax=>[-1,-.84,-.57,-.3,0,.3,.57,.84,1].map(k=>(ax+k*arch.r*1.05)/L));
    profiles=[...profiles,...extra.filter(z=>z>profiles[0][0] && z<profiles.at(-1)[0]).map(z=>{
      let hi=profiles.findIndex(p=>p[0]>z); const a=profiles[hi-1],b=profiles[hi]; const t=(z-a[0])/(b[0]-a[0]);
      return [z,...a.slice(1).map((v,i)=>T.MathUtils.lerp(v,b[i+1],t))];
    })].sort((a,b)=>a[0]-b[0]);
  }
  // Convex section, slight shoulder, and an inboard sill: fewer polygons than spinning many primitives.
  const ring=[[-.74,0],[-.9,.09],[-1,.25],[-1,.67],[-.94,.84],[-.8,.94],[-.58,1],[.58,1],[.8,.94],[.94,.84],[1,.67],[1,.25],[.9,.09],[.74,0]];
  const positions=[],indices=[],uv=[];
  for(let i=0;i<profiles.length;i++){
    const [z,w,y0,y1] = profiles[i];
    for(let j=0;j<ring.length;j++){
      const [dx,dy]=ring[j];
      const near=arch?Math.min(...arch.axles.map(ax=>Math.abs(ax-z*L))):Infinity;
      const amount=arch&&near<arch.r*1.05 ? Math.sqrt((arch.r*1.05)**2-near**2) : 0;
      const minimum=amount>0?Math.min(y1-.015,Math.max(y0,(arch.r+amount)/H)):y0;
      const support=Math.min(1,Math.max(0,(Math.abs(dx)-.74)/.155));
      const seat=T.MathUtils.lerp(y0,minimum,support);
      positions.push(dx*width*w,(seat+(y1-seat)*dy)*H,z*L);uv.push(j/ring.length,i/(profiles.length-1));
    }
  }
  const n=ring.length;
  for(let i=0;i<profiles.length-1;i++)for(let j=0;j<n;j++){
    const l=i*n+j,k=i*n+((j+1)%n);indices.push(l,l+n,k,k,l+n,k+n);
  }
  const last=(profiles.length-1)*n;
  for(let j=1;j<n-1;j++){indices.push(0,j,j+1,last,last+j+1,last+j);}
  const geom=new T.BufferGeometry();geom.setAttribute("position",new T.Float32BufferAttribute(positions,3));geom.setAttribute("uv",new T.Float32BufferAttribute(uv,2)); geom.setIndex(indices);geom.computeVertexNormals();
  // The section is clockwise viewed nose-on. Surface normals use the outside winding.
  return meshFrom(g,geom,m);
}
function wheel(g,x,z,r,depth,s){
  const tyre=material(0x15191b,.96), rubber=material(0x292e30,.88), alloy=material(0xb3b4ac,.31,.64), shadow=material(0x343b41,.68,.25), hub=material(0x56656b,.7,.16);
  const section=new T.TorusGeometry(r*.84,r*.16,9,28);
  const t=meshFrom(g,section,tyre,x,r,z);t.rotation.y=Math.PI/2;t.scale.z=Math.max(.78,depth/(r*.32));
  cylinder(g,tyre,r*.884,r*.884,depth*.93,x,r,z,0,0,Math.PI/2);
  cylinder(g,rubber,r*.71,r*.71,.029,x+s*depth*.455,r,z,0,0,Math.PI/2);
  cylinder(g,shadow,r*.56,r*.56,.03,x+s*depth*.51,r,z,0,0,Math.PI/2);
  let outer=meshFrom(g,new T.TorusGeometry(r*.54,r*.042,6,24),alloy,x+s*depth*.57,r,z);outer.rotation.y=Math.PI/2;
  for(let k=0;k<6;k++){
    const a=k*Math.PI/3;
    box(g,alloy,.018,r*.34,r*.086,x+s*depth*.56,r+Math.cos(a)*r*.31,z+Math.sin(a)*r*.31,.007,a);
  }
  cylinder(g,hub,r*.18,r*.18,.042,x+s*depth*.565,r,z,0,0,Math.PI/2);
}
// Original game silhouettes, front to rear in normalized vehicle units.
const fleetProfiles={
  yaris:{shell:[[-.496,.71,.19,.40],[-.427,.95,.16,.47],[-.29,1,.16,.51],[-.08,.98,.17,.53],[.24,1,.18,.548],[.40,.91,.19,.56],[.49,.66,.23,.49]],cab:[[-.295,.86,.50,.54],[-.18,.83,.515,.73],[-.055,.76,.53,.954],[.09,.74,.53,.99],[.24,.75,.54,.946],[.39,.78,.55,.79],[.447,.78,.56,.61]],r:.283,sport:true},
  jazz:{shell:[[-.496,.84,.17,.43],[-.40,.98,.16,.46],[-.24,.99,.17,.54],[.21,1,.17,.54],[.43,.985,.16,.546],[.49,.91,.19,.49]],cab:[[-.335,.87,.48,.50],[-.245,.855,.51,.68],[-.087,.82,.53,.951],[.024,.81,.53,.995],[.29,.82,.53,.983],[.405,.81,.54,.887],[.465,.82,.54,.59]],r:.287},
  mx5:{shell:[[-.496,.59,.20,.34],[-.452,.87,.16,.44],[-.29,.97,.15,.49],[-.15,1,.14,.53],[.12,.90,.17,.519],[.31,1,.16,.54],[.453,.93,.17,.53],[.49,.66,.22,.50]],r:.282,sport:true,open:true},
  model3:{shell:[[-.495,.67,.19,.36],[-.45,.88,.15,.43],[-.26,1,.15,.52],[-.09,.99,.16,.544],[.24,1,.16,.55],[.44,.92,.18,.56],[.49,.74,.22,.51]],cab:[[-.276,.82,.5,.54],[-.143,.865,.52,.735],[-.035,.83,.54,.969],[.081,.80,.545,.997],[.172,.797,.55,.958],[.29,.82,.55,.79],[.432,.88,.56,.59]],r:.32,sport:true,glassRoof:true},
  defender:{shell:[[-.496,.93,.16,.50],[-.437,1,.13,.56],[-.275,.985,.16,.57],[.39,.992,.16,.57],[.486,.949,.17,.54]],cab:[[-.325,.86,.55,.57],[-.254,.89,.56,.936],[-.204,.884,.56,.986],[.334,.895,.56,.992],[.424,.90,.56,.964],[.46,.90,.56,.58]],r:.368,boxy:true},
  alphard:{shell:[[-.495,.87,.13,.43],[-.437,.98,.12,.46],[-.283,1,.128,.55],[.374,.987,.13,.57],[.49,.9,.15,.54]],cab:[[-.371,.88,.48,.49],[-.254,.90,.535,.66],[-.085,.85,.546,.953],[.028,.86,.548,.989],[.335,.856,.55,.986],[.415,.873,.551,.912],[.47,.872,.55,.58]],r:.322,bigGrille:true},
  nv200:{shell:[[-.495,.79,.15,.38],[-.431,.948,.123,.42],[-.285,.981,.128,.496],[.409,1,.12,.53],[.49,.948,.15,.51]],cab:[[-.35,.85,.435,.49],[-.242,.894,.48,.762],[-.15,.855,.505,.983],[.365,.90,.515,.998],[.454,.923,.522,.945],[.484,.927,.52,.56]],r:.307,panel:true},
};
function makeFleetBody(spec,profile,src,m,arch){
  const {length:L,width:W,height:H}=spec,{paint,roof,chrome,black,glass,gasket,lip,red,led}=m;
  const side=W/2,nose=-L/2+.035,tail=L/2-.033;
  finishShell(spec,profile.shell,paint,src,arch);
  if(profile.open){
    // A windscreen with framed glass over the low dash and an intentionally open cabin.
    finishShell(spec,[[-.157,.85,.511,.531],[-.073,.8,.52,.716],[-.025,.77,.52,.916],[.012,.739,.52,.928]],glass,src);
    box(src,black,W*.61,.032,.065,0,H*.908,L*.002,.015);
    box(src,black,W*.79,.045,L*.279,0,H*.502,L*.122,.019);
    for(const s of [-1,1]){
      box(src,black,.238,H*.21,.143,s*W*.178,H*.647,L*.214,.062,-.20);
      tube(src,chrome,.019,[s*W*.175,H*.634,L*.262],[s*W*.175,H*.774,L*.246],8);
    }
  } else {
    const cab=profile.cab;
    finishShell(spec,cab,glass,src);
    if(!profile.glassRoof){
      const topTint=profile.boxy?material(0x323d37,.52,.22):roof;
      const crown=cab.filter(p=>p[3]>.90).map(([z,w,,y])=>[z,w*.92,y-.037,y+.013]);
      if(crown.length>1)finishShell(spec,crown,topTint,src);
    }
    for(const s of [-1,1]){
      const panels=profile.panel?[[.148,.70,.855,.389],[.378,.70,.865,.094]]:profile.boxy?[[.385,.722,.867,.115]]:[];
      for(const [z,y,w,len] of panels)box(src,paint,.053,H*.37,L*len,s*side*w,H*y,L*z,.023);
      const posts=profile.panel?[[-.098,.717,.42,.04],[.342,.724,.42,0]]:profile.boxy?[[-.228,.725,.43,-.12],[-.015,.72,.44,0],[.251,.725,.44,0]]:[[-.002,.72,.39,-.07],[.249,.72,.39,.09]];
      for(const [z,y,h,rot] of posts)box(src,gasket,.025,H*h,.053,s*side*.866,H*y,L*z,.009,rot);
    }
  }
  for(const s of [-1,1]){
    box(src,lip,.037,.077,L*.69,s*side*.94,H*.186,0,.021);
    box(src,profile.boxy?black:chrome,.022,.018,L*(profile.open?.44:.72),s*side*.974,H*.518,L*.023,.007);
    for(const z of profile.open?[.135]:[-.014,.242])box(src,chrome,.033,.023,.13,s*side*.992,H*.496,L*z,.008);
  }
  if(profile.boxy){
    for(const s of [-1,1]){
      cylinder(src,black,.119,.119,.075,s*W*.312,H*.475,nose,Math.PI/2);
      cylinder(src,led,.079,.079,.079,s*W*.312,H*.475,nose-.016,Math.PI/2);
      box(src,red,.105,.267,.054,s*W*.41,H*.60,tail,.019);
    }
    for(const z of [-.22,.25])box(src,black,W*.99,.053,.093,0,H*.985,L*z,.019);
  }
  if(profile.bigGrille){
    box(src,black,W*.68,.40,.07,0,H*.292,nose,.04);
    for(let i=-4;i<=4;i++)box(src,chrome,.016,.30,.017,i*W*.065,H*.296,nose-.043,.005);
    box(src,chrome,W*.68,.024,.087,0,H*.382,nose-.012,.01);
  }
  if(profile.panel){
    box(src,gasket,.015,H*.61,.015,0,H*.55,tail,.003);
    for(const s of [-1,1])box(src,red,.102,.265,.065,s*W*.408,H*.562,tail,.018);
  }
  if(profile.sport){
    for(const s of [-1,1]){
      box(src,led,W*.222,.033,.048,s*W*.322,H*.47,nose-.048,.013,0,s*.18);
      box(src,red,W*.236,.042,.047,s*W*.324,H*.50,tail+.036,.012,0,-s*.115);
    }
    if(profile.open)for(const s of [-1,1]){
      cylinder(src,black,.067,.067,.077,s*W*.295,H*.41,tail,Math.PI/2);
      cylinder(src,red,.047,.047,.078,s*W*.295,H*.41,tail+.02,Math.PI/2);
    }
  }
}
export function makeVehicle(spec){
  const cacheKey=[spec.id,spec.length,spec.width,spec.height,spec.color??null].join("|");
  if(vehicleCache.has(cacheKey))return vehicleCache.get(cacheKey).clone(true);
  const src=new T.Group(), group=new T.Group(), {length:L,width:W,height:H}=spec;
  const half=W/2, pick=spec.id, profile=fleetProfiles[pick];
  const legacyColor=spec.color;
  const paintColor=legacyColor??({hatchback:0x6eaac2,sedan:0x91a6b1,mpv:0x92a7b5,van:0xdce3e0,minibus:0xe0d3a8,bus:0xf2c99a,truck:0x469ab4}[pick]??0x4c829a);
  const compact=pick==="hatchback"||pick==="sedan", mpv=pick==="mpv", bus=pick==="bus", minibus=pick==="minibus", truck=pick==="truck", van=pick==="van";
  const coach=bus||minibus, tall=coach||truck, people=coach||mpv;
  const paint=material(paintColor,.28,.30), roof=material(minibus?0x2e7151:bus?0xa7463f:paintColor,.34,.14);
  const chrome=material(0xc1cfcd,.24,.70), black=material(0x172531,.38,.14), glass=material(0x304e62,.22,.51), rearGlass=spec.hasRearCam?glass:material(0x516b78,.25,.35),
    gasket=material(0x213139,.78), lip=material(tall?0x454a4a:0x3a4d55,.55,.26), amber=material(0xffbe54,.25,.05,.7), red=material(0xe84d39,.28,.05,.82), led=material(0xe4f8ff,.18,.06,.85), reverse=material(0xb1d4de,.25,.1);
  const bumperY=compact?.31:van?.35:.45;
  const r=profile?.r??(tall?(bus?.48:truck?.47:.42):compact?.296:.33);
  // Wheel positions use the exact wheelbase and overhang data, leaving collision and camera calibration in sync.
  const axF= -L/2+(spec.frontOverhang??L*.185),axR=axF+(spec.wheelbase??L*.62);
  const arch={r,axles:[axF,axR]};
  const rockerY=compact?.24:.30;
  const nose=-L/2+.075, tail=L/2-.075;
  if(profile){
    makeFleetBody(spec,profile,src,{paint,roof,chrome,black,glass,gasket,lip,red,led},arch);
  } else if (compact) {
    finishShell(spec,[
      [-.496,.75,.19,.42],[-.478,.94,.16,.47],[-.41,.987,.16,.51],[-.27,1,.17,.55],
      [-.06,.99,.17,.55],[.20,1,.17,.55],[.36,.99,.17,.58],[.45,.94,.17,.56],[.49,.76,.20,.51]
    ],paint,src,arch);
    // The roof and glazing share the same cross sections. Window dividers
    // are narrow slices of this surface, so no free-standing posts poke through.
    const cab=[
      [-.267,.89,.492,.555],[-.20,.91,.49,.695],[-.09,.855,.49,.881],
      [-.016,.826,.49,.933],[.12,.818,.49,.946],[.23,.818,.49,.932],
      [.32,.849,.49,.864],[.4,.90,.49,pick==="sedan"?.66:.73]
    ];
    finishShell(spec,cab,glass,src);
    finishShell(spec,[[-.099,.55,.85,.882],[-.016,.72,.85,.966],
      [.12,.727,.87,.982],[.23,.717,.85,.97],[.331,.62,.808,.867]],roof,src);
    for(const at of [-.09,.12,.32]){
      const column=cab.findIndex(section=>section[0]===at);
      const band=[-.009,.009].map(offset=>{
        const base=cab[column],next=cab[column+Math.sign(offset)];
        const t=offset/(next[0]-at);
        return [at+offset,T.MathUtils.lerp(base[1],next[1],t)+.006,.49,T.MathUtils.lerp(base[3],next[3],t)+.003];
      });
      finishShell(spec,band,at===.12?gasket:paint,src);
    }
    for(const sign of [-1,1]){
      const sides=sign*half*.877;
      box(src,chrome,.025,.023,L*.56,sides,H*.554,L*.056,.009);
      for(const at of [-.017,.20])box(src,chrome,.034,.03,.154,sign*half*.981,H*.55,L*at,.013);
      box(src,lip,.04,.057,L*.66,sign*half*.94,rockerY,0,.025);
      box(src,gasket,.016,.086,L*.66,sign*half*.991,H*.318,0,.006);
    }
  } else {
    const end=truck?.10:.487;
    const bot=truck?.14:.109, chest=truck?.54:coach?.39:mpv?.46:.46;
    finishShell(spec,[[-.498,.75,bot,chest-.03],[-.486,.94,bot,chest],[-.445,.985,bot,chest+.015],[-.27,1,bot,chest],[end-.08,1,bot,chest],[end-.018,.985,bot,chest],[end,.85,bot,chest-.02]],paint,src,arch);
    if(truck) {
      box(src,paint,W*.956,H*.454,L*.26,0,H*.576,-L*.318,.16);
      box(src,material(0xbac7ca,.57,.33),W*.97,H*.64,L*.65,0,H*.665,L*.158,.09);
      for(const s of [-1,1]){
        for(let i=0;i<11;i++) box(src,material(0x95a7ab,.61,.21),.022,.024,L*.624,s*half*.968,H*.37+i*H*.05,L*.157,.006);
        box(src,black,.017,.64,.38,s*half*.912,H*.664,-L*.345,.009);
        box(src,chrome,.033,.04,.17,s*half*.961,H*.556,-L*.317,.008);
      }
      box(src,glass,W*.87,H*.225,.12,0,H*.69,nose+.15,.035,-.07);
    } else {
      const cabY=bus?.69:minibus?.67:mpv?.71:.72;
      const cabH=bus?.527:minibus?.54:mpv?.47:.52;
      box(src,roof,W*.967,H*cabH,L*.963,0,H*cabY,0,coach?.13:.12);
      const rearY=bus?.77:mpv?.705:.714;
      const bandY=bus?.493:coach?.658:mpv?.711:.714;
      const bandH=bus?.191:minibus?.275:mpv?.23:.242;
      box(src,glass,W*.885,H*bandH,.115,0,H*bandY,nose+.052,.038,-.05);
      box(src,rearGlass,W*.84,H*(bus?.17:.23),.067,0,H*rearY,tail-.03,.023,.025);
      if(bus)box(src,glass,W*.883,H*.197,.091,0,H*.805,nose+.065,.032);
      if(bus)box(src,material(0x392d2d,.43,.2),W*.94,H*.043,L*.95,0,H*.645,0,.017);
      for(const s of [-1,1]){
        const x=s*half*.967;
        const panes=bus?7:minibus?5:mpv?3:1;
        for(let i=0;i<panes;i++){
          const z=van?-L*.313:L*(-.407+i*(.815/(panes-1)));
          const len=van?L*.22:L*(.82/panes-.014);
          box(src,glass,.025,H*bandH*.89,len,x,H*bandY,z,.009);
          if(bus)box(src,glass,.025,H*.168,len,x,H*.807,z,.01);
        }
        const stripCol=minibus?0xbf5335:bus?0xa7463f:paintColor;
        box(src,material(stripCol,.45,.12),.026,H*.045,L*.91,x,H*(bus?.335:.454),0,.009);
        box(src,lip,.045,.072,L*.95,x,H*.173,0,.016);
        for(const at of van?[-.24,.09]:[-.29,.19])box(src,chrome,.023,.037,.15,x*1.018,H*.53,L*at,.007);
        if(people) for(let i=0;i<4;i++)box(src,amber,.025,.062,.104,x*1.018,H*.204,L*(-.38+i*.26),.011);
      }
      if(coach){
        const displayY=H*(bus?.655:.856);
        label(src,pick+"-route",bus?"九龍城":"專線小巴",bus?"92  KOWLOON CITY":"GREEN MINIBUS",W*.67,.235,0,displayY,nose-.025,Math.PI,{bg:"#262820",ink:"#ffe582",accent:"#c99743",glow:.45});
      }
    }
  }
  const lampW=compact||profile?.sport?W*.24:W*.22, lampY=profile?(profile.boxy||profile.sport?H*.42:H*.391):compact?H*.421:truck?H*.215:H*.296;
  for(const s of [-1,1]){
    const at=s*W*.324;
    if(!profile?.boxy&&!profile?.sport)box(src,black,lampW+.025,.134,.105,at,lampY,nose-.018,.025);
    if(!profile?.boxy&&!profile?.sport)box(src,led,lampW*.85,.079,.047,at,lampY+.012,nose-.066,.016);
    box(src,amber,.052,.059,.045,s*(Math.abs(at)+lampW*.31),lampY-.02,nose-.067,.01);
    const ry=compact||profile?H*.426:truck?H*.202:H*.345;
    box(src,black,lampW+.022,.145,.09,at,ry,tail+.01,.019);
    box(src,red,lampW*.91,.077,.042,at,ry+.023,tail+.059,.015);
    box(src,reverse,lampW*.61,.028,.038,at,ry-.035,tail+.057,.008);
  }
  box(src,lip,W*.948,.115,.089,0,bumperY,nose-.023,.035);
  box(src,lip,W*.959,.122,.089,0,bumperY,tail+.025,.033);
  const gy=compact?H*.374:truck?H*.253:H*.282;
  if(!profile?.glassRoof&&!profile?.bigGrille){
    box(src,black,W*(profile?.sport?.53:.43),.122,.076,0,gy,nose-.043,.031);
    for(let i=0;i<3;i++)box(src,chrome,W*.39,.012,.026,0,gy+(i-1)*.03,nose-.092,.004);
  }
  label(src,"plate-front","HK DIARY","TRAINING",W*.26,.123,0,bumperY-.019,nose-.079,Math.PI,{ink:"#172630",bg:"#f4f0de",accent:"#b1bbb9",glow:0});
  label(src,"plate-rear","HK DIARY","TRAINING",W*.26,.123,0,bumperY+.106,tail+.051,0,{ink:"#302c20",bg:"#e6b83f",accent:"#8c702e",glow:0});
  const deckDepth=compact?.18:.22;
  for(const z of [axF,axR])for(const s of [-1,1]){
    wheel(src,s*(half-deckDepth*.46),z,r,deckDepth,s);
    if(compact||mpv||van||profile){
      const archLip=meshFrom(src,new T.RingGeometry(r*1.035,r*1.092,22,1,.085,Math.PI-.17),lip,s*half*.983,r,z);
      archLip.rotation.y=s*Math.PI/2;
    }
  }
  for(const s of [-1,1]){
    const pos=s<0?spec.leftMirrorPos:spec.rightMirrorPos;
    if(!pos) continue;
    // Keep the mirror model just outside the lens point; its reflection ray never starts inside the shell.
    const x=pos.x-s*.13,z=pos.z-.138;
    box(src,lip,.165,.049,.057,x-s*.035,pos.y-.055,z,.013);
    box(src,black,.121,tall?.21:.08,.085,x,pos.y+.011,z,.03);
    box(src,glass,.095,tall?.169:.065,.01,x,pos.y+.015,z+.049,.006);
  }
  fuse(group,src,true);
  vehicleCache.set(cacheKey,group);
  return group.clone(true);
}
function tube(g,m,r,xyz1,xyz2,n=10){
  const a=new T.Vector3(...xyz1),b=new T.Vector3(...xyz2),d=b.clone().sub(a);
  const mesh=meshFrom(g,new T.CylinderGeometry(r,r,d.length(),n),m);
  mesh.position.copy(a).addScaledVector(d,.5);
  mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return mesh;
}
export function enrichCockpit(group,spec){
  const detail=new T.Group(), W=spec.width,d=spec.dashY,z=spec.dashZ, driver=spec.driverEye.x;
  const top=material(0x24303a,.87), plastic=material(0x111c24,.65), rubber=material(0x171b21,.77), metal=material(0x889ca9,.32,.45), trim=material(0x506a71,.5,.24), amber=material(0xf7ae61,.46,0,.28), cool=material(0x8cedde,.36,0,.45);
  const binnacleWidth=spec.id==="bus"||spec.id==="truck"?.62:.49;
  box(detail,top,.865*W,.153,.39,0,d+.111,z-.04,.066,-.075);
  box(detail,trim,W*.82,.036,.085,0,d+.013,z+.214,.013,-.07);
  box(detail,rubber,binnacleWidth,.174,.224,driver,d+.17,z-.017,.059);
  const tx=texCanvas("gauge-detail",512,224,(c)=>{
    c.fillStyle="#152932";c.fillRect(0,0,512,224);
    c.textAlign="center";c.textBaseline="middle";c.lineCap="round";
    for(const x of [124,386]){
      c.strokeStyle="#334d54";c.lineWidth=13;c.beginPath();c.arc(x,119,80,.74*Math.PI,2.26*Math.PI);c.stroke();
      for(let i=0;i<=12;i++){
        const a=(.78+i*.122)*Math.PI;
        c.strokeStyle=i%3===0?"#d4ecda":"#668a92";c.lineWidth=i%3===0?5:2;
        c.beginPath();c.moveTo(x+65*Math.cos(a),120+65*Math.sin(a));c.lineTo(x+75*Math.cos(a),120+75*Math.sin(a));c.stroke();
      }
      c.strokeStyle="#f5a96b";c.lineWidth=5;c.beginPath();c.moveTo(x,120);c.lineTo(x-43,147);c.stroke();
      c.fillStyle="#9ee7d7";c.font="bold 17px monospace";c.fillText(x===124?"km/h":"r/min",x,170);
    }
    c.fillStyle="#8bc5c7";c.font="700 18px monospace";c.fillText("HK",256,60);c.fillText("DRIVE",256,82);
  });
  const key="cockpit-gauges";
  if(!mats.has(key))mats.set(key,new T.MeshStandardMaterial({map:tx,emissiveMap:tx,emissive:0xffffff,emissiveIntensity:.36,roughness:.52}));
  const dials=meshFrom(detail,new T.PlaneGeometry(binnacleWidth-.093,.118),mats.get(key),driver,d+.175,z+.162);dials.rotation.x=-.13;
  for(const x of [-W*.355,W*.351,-.18,.02]){
    box(detail,plastic,.134,.074,.035,x,d+.071,z+.176,.012);
    for(let i=0;i<4;i++)box(detail,trim,.106,.005,.009,x,d+.05+i*.013,z+.197,.002);
  }
  box(detail,rubber,.294,.148,.069,-W*.16,d+.004,z+.23,.025,-.08);
  box(detail,cool,.268,.113,.025,-W*.16,d+.007,z+.273,.012,-.08);
  box(detail,top,.259,.099,.009,-W*.16,d+.008,z+.29,.008,-.08);
  for(let i=0;i<8;i++)box(detail,i===3?amber:metal,.014,.008,.013,-W*.16+(i-3.5)*.028,d-.079,z+.26,.003);
  if(spec.id==="bus"||spec.id==="truck"){
    for(let i=0;i<8;i++)box(detail,i%3?metal:amber,.021,.021,.015,-W*.296+i*.037,d+.01,z+.20,.004);
  }
  // Wipers sit at the glass base, outside the sightline and well below the virtual mirrors.
  for(const dx of [-.28,.27]){
    tube(detail,plastic,.011,[dx,d+.16,z-.25],[dx-.18,d+.20,z-.31]);
    tube(detail,metal,.006,[dx-.30,d+.212,z-.31],[dx+.028,d+.196,z-.31]);
  }
  fuse(group,detail);
}
const boxPrimitive = new T.BoxGeometry(1,1,1);
function batchBoxes(g){
  const map=new Map();
  const dummy=new T.Object3D();
  return {
    add(m,w,h,d,x,y,z,rx=0,ry=0,rz=0){
      const list=map.get(m)||[];
      list.push([w,h,d,x,y,z,rx,ry,rz]);map.set(m,list);
    },
    done(){
      for(const [m,entries] of map){
        const inst=new T.InstancedMesh(boxPrimitive,m,entries.length);
        entries.forEach(([w,h,d,x,y,z,rx,ry,rz],i)=>{
          dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(rx,ry,rz);dummy.updateMatrix();inst.setMatrixAt(i,dummy.matrix);
        });
        inst.instanceMatrix.needsUpdate=true;inst.receiveShadow=true;inst.computeBoundingSphere();inst.userData.disposableVisualBatch=true;g.add(inst);
      }
    }
  };
}
const styles = {
  cloud:material(0xb7c6c6,.88), darker:material(0x485f68,.76), dark:material(0x2a3c45,.73), brick:material(0x82645b,.84),
  terrazzo:material(0x9aab9b,.86), cream:material(0xe6dbc3,.85), ash:material(0x677479,.86), red:material(0x9b5147,.49),
  amber:material(0xe8b467,.55), mutedGold:material(0xaf844b,.76), glass:material(0x45687d,.28,.23),
  windowDark:material(0x2f4858,.35,.28), windowCool:material(0x60999d,.44,.12,.04), windowLit:material(0xe4ab77,.62,.08,.42),
  light:material(0xffebc4,.58,0,.67), fluorescent:material(0xe4fffa,.65,0,.92), plant:material(0x4d7455,.95)
};
const randomUnit=(i)=>{const n=Math.sin(i*91.3807+4.817)*43758.5453123;return n-Math.floor(n)};
function streetLamp(boxes,g,x,z,b,height,side,wet=false){
  const m=styles.dark;
  boxes.add(m,.15,height,.15,x,b+height/2,z);
  boxes.add(m,1.28,.095,.12,x+side*.60,b+height-.05,z,0,0,.035*side);
  boxes.add(m,.66,.14,.35,x+side*1.08,b+height-.055,z);
  boxes.add(wet?styles.light:styles.fluorescent,.53,.023,.257,x+side*1.07,b+height-.134,z);
  boxes.add(styles.darker,.31,.25,.31,x,b+.125,z);
}
function pot(boxes,x,y,z,seed){
  boxes.add(styles.brick,.66,.37,.61,x,y+.195,z);
  boxes.add(styles.dark,.59,.018,.52,x,y+.39,z);
  for(let i=0;i<6;i++){
    const u=randomUnit(seed+i*4),v=randomUnit(seed+i*7+1);
    boxes.add(i%2?styles.plant:material(0x69895a,.9),.14,.24+v*.31,.18,x+(u-.5)*.45,y+.44+v*.15,z+(v-.5)*.39,.18,(u-v)*1.2,(u-.5)*.8);
  }
}
function utilityCabinet(boxes,x,y,z,side){
  boxes.add(styles.terrazzo,.45,.97,.68,x,y+.484,z);
  boxes.add(styles.darker,.47,.09,.72,x,y+.948,z);
  boxes.add(styles.dark,.04,.018,.15,x-side*.23,y+.68,z+.18);
  for(let i=0;i<5;i++)boxes.add(styles.darker,.03,.018,.27,x-side*.233,y+.454-i*.034,z);
}
function paintFloor(boxes,challenge,height,x,z,w,d,m){
  boxes.add(m,w,.007,d,x,height(x,z)+.017,z,Math.atan(challenge.slopeGrade));
}
export function dressLocation(group,challenge,height,signs) {
  const id=challenge.locationId, boxes=batchBoxes(group), s=styles, night=challenge.lighting==="wet_night";
  const mark=material(0xcacac1,.86), yellow=material(0xdaad4b,.77);
  const rim=material(0x4e5662,.72), blue=material(0x315d68,.53), orange=material(0x95816b,.69);
  if(id==="lok_fu"){
    const isB=challenge.index===2, color=isB?0x448882:0x47798e;
    const zone=material(color,.72), shadowLine=material(0x394b50,.8);
    boxes.add(s.ash,17.15,.19,24.1,-.32,3.52,0);
    for(let col=-7;col<=7;col+=3.5){
      boxes.add(s.darker,.18,.3,23.3,col,3.33,0);
      boxes.add(s.dark,.24,.08,23.4,col+.46,3.35,0);
      for(let z=-10;z<=10;z+=4){
        boxes.add(s.dark,1.53,.105,.38,col+.83,3.297,z);
        boxes.add(z%8===2?s.light:s.fluorescent,1.28,.03,.12,col+.83,3.236,z+.087);
        boxes.add(s.fluorescent,1.28,.03,.12,col+.83,3.236,z-.087);
      }
    }
    for(const x of [-7.66,7.08]){
      boxes.add(zone,.019,.47,21.9,x,1.39,0);
      boxes.add(s.cream,.022,.047,21.9,x,1.658,0);
      boxes.add(shadowLine,.027,.057,21.9,x,1.104,0);
      for(let z=-9;z<=9;z+=2.2){
        boxes.add(s.ash,.024,.837,.06,x,2.5,z);
        boxes.add(s.cream,.035,.065,1.73,x,2.972,z);
      }
    }
    boxes.add(zone,16,.46,.032,-.23,1.39,-11.15);
    boxes.add(zone,16,.46,.032,-.23,1.39,11.15);
    boxes.add(s.cream,16,.048,.045,-.23,1.65,-11.13);
    boxes.add(s.cream,16,.048,.045,-.23,1.65,11.13);
    for(let z=-8.8;z<=9;z+=3.15){
      paintFloor(boxes,challenge,height,6.0,z,2.49,.048,mark);
      paintFloor(boxes,challenge,height,-5.95,z,2.86,.049,mark);
    }
    for(const [x,z]of [[-7.76,-8.7],[7.19,7.3]]){
      boxes.add(s.red,.17,.6,.42,x,1.22,z);
      boxes.add(s.cream,.18,.22,.30,x,1.31,z);
    }
    signs("garage-a"+isB,isB?"B 區":"A 區",isB?"ZONE B  •  2/F":"ZONE A  •  2/F",2.3,.59,-4.2,2.23,-11.11,0,{bg:isB?"#28735f":"#356079"});
    signs("garage-a-exit","出口方向","EXIT  →",1.65,.51,3.89,2.36,-11.11,0,{bg:"#206453"});
    for (const y of [2.85,2.99])for(let x=-6.8;x<=6.5;x+=2.3)boxes.add(s.red,2.23,.062,.062,x,y,-10.98);
  } else if(id==="sham_shui_po"||id==="sai_ying_pun"){
    const hill=id==="sai_ying_pun";
    const storeNames=[["榮記士多","WING KEE STORE"],["福隆五金","FUK LUNG HARDWARE"],["大南茶記","TAI NAN CAFE"],["華豐裁縫","WA FUNG TAILOR"],["新興茶檔","SUN HING TEA"],["金記電器","KAM KEE ELECTRIC"]];
    const facades=[0xb5a684,0x9b8a7c,0xaeb5aa,0xaa956e,0xa49a9b,0xb8ac9d];
    const awnings=[0xab5c48,0x357368,0x405c82,0x981e43,0x866439,0x5f776d];
    for(const side of [-1,1]){
      for(let i=0;i<7;i++){
        const z=-15.8+i*5.1;
        const ground=height(0,z);
        const faceX=side*(hill?5.85:5.53);
        const w=hill?4.2:4.72, Stories=hill?3+(i%2):4+(i*3%2), h=Stories*2.42;
        const facade=material(facades[(i+3+(side+1))%facades.length],.81);
        boxes.add(facade,4.19,h,w,faceX+side*2.08,ground+h*.5-.035,z);
        boxes.add(s.ash,4.36,.14,w+.12,faceX+side*2.02,ground+h+.05,z);
        boxes.add(s.cream,.045,.11,w+.15,faceX-side*.037,ground+2.74,z);
        for(let floor=1;floor<Stories;floor++){
          const y=ground+floor*2.42+1.12;
          boxes.add(s.cream,.084,.062,w-.26,faceX-side*.025,y-.69,z);
          for(let j=0;j<3;j++){
            const winZ=z+(j-1)*1.42;
            const lit=night&&randomUnit(i*7+floor*5+j+side*61)>.51;
            boxes.add(s.darker,.07,1.18,1.01,faceX-side*.033,y,winZ);
            boxes.add(lit?s.windowLit:floor===1?s.windowCool:s.windowDark,.045,.975,.856,faceX-side*.079,y+.005,winZ);
            boxes.add(s.cream,.029,.98,.045,faceX-side*.11,y,winZ);
            boxes.add(s.cream,.028,.047,.86,faceX-side*.11,y+.122,winZ);
            boxes.add(s.ash,.195,.071,1.14,faceX-side*.095,y-.59,winZ);
            if((i+floor+j)%3===0){
              boxes.add(s.cloud,.31,.37,.56,faceX-side*.21,y-.45,winZ+.37);
              boxes.add(s.dark,.03,.19,.36,faceX-side*.374,y-.45,winZ+.38);
              for(let lin=0;lin<3;lin++)boxes.add(s.cloud,.018,.012,.31,faceX-side*.4,y-.49+lin*.045,winZ+.38);
            }
          }
        }
        boxes.add(s.darker,.10,1.94,w*.84,faceX-side*.055,ground+1.235,z);
        boxes.add(night?s.windowLit:s.glass,.068,1.61,w*.743,faceX-side*.11,ground+1.352,z);
        for(let k=0;k<5;k++) boxes.add(s.cream,.055,1.81,.035,faceX-side*.164,ground+1.32,z+(k-2)*.70);
        if(i%3===1){
          const shutter=material(0x8b9389,.84,.18);
          boxes.add(shutter,.115,1.978,1.28,faceX-side*.20,ground+1.21,z+.72);
          for(let k=0;k<11;k++) boxes.add(s.darker,.025,.021,1.17,faceX-side*.269,ground+.39+k*.15,z+.72);
        }
        const awn=material(awnings[(i+2*(side===1))%awnings.length],.6);
        boxes.add(awn,.64,.095,w*.9,faceX-side*.28,ground+2.80,z,0,0,side*.15);
        boxes.add(awn,.055,.20,w*.91,faceX-side*.58,ground+2.68,z);
        for(let k=0;k<8;k++) boxes.add(s.cream,.057,.144,.082,faceX-side*.61,ground+2.68,z+(k-3.5)*w*.105);
        const store=storeNames[(i+(side===1?2:0))%storeNames.length];
        signs(id+"-store-"+i+"-"+side,store[0],store[1],w*.66,.58,faceX-side*.102,ground+3.15,z,-side*Math.PI/2,{bg:"#"+awnings[(i+2*(side===1))%awnings.length].toString(16).padStart(6,"0"),glow:night?.35:.08});
        if(!hill&&i%2===0){
          boxes.add(s.dark,.8,.074,.065,faceX-side*.402,ground+4.3,z+.94);
          signs("projecting-"+i+"-"+side,store[0].slice(0,2),i%4===0?"24H":"SHOP",.66,1.4,faceX-side*.72,ground+3.98,z+.94,0,{bg:"#294c58",ink:"#fff1ab",accent:"#d66853",glow:night?.65:.12});
          if(night){
            for(let j=0;j<4;j++)paintFloor(boxes,challenge,height,side*(4.0-j*.083),z+1.18+j*.077,.048,.54-j*.077,material(i%4===0?0x754d38:0x386068,.46,.2,.15));
          }
        }
        if(hill&&i%2===0)pot(boxes,faceX-side*.33,ground+.24,z-1.62,i+50);
        if(i%2===1)utilityCabinet(boxes,faceX-side*.25,ground+.24,z-1.67,side);
      }
      for(const z of [-12,-2,8,16])streetLamp(boxes,group,side*5.13,z,height(0,z)+.13,4.78,-side,night);
      for(let z=-14;z<16;z+=2.25)paintFloor(boxes,challenge,height,side*4.24,z,.075,1.78,yellow);
    }
    // Frame both ends with a non-drivable T junction and terrace skyline, behind lot limits.
    for(const end of [-1,1]){
      const junction=end*21.9, blockZ=end*25.8;
      const ground=height(0,junction), base=height(0,blockZ);
      boxes.add(s.ash,27,.028,4.5,0,ground+.027,junction,Math.atan(challenge.slopeGrade));
      boxes.add(s.darker,26.8,.12,.77,0,height(0,end*24.4)+.062,end*24.4);
      for(let i=0;i<8;i++) paintFloor(boxes,challenge,height,(i-3.5)*.61,end*20.57,.33,1.65,mark);
      const masses=[-11.3,-5.6,.02,5.7,11.5];
      for(let i=0;i<masses.length;i++){
        const x=masses[i],w=5.37+(i%3)*.13,floors=3+((i+1)*5)%3+(hill?1:0),h=2.2*floors;
        const facade=i%3===0?s.cloud:i%3===1?s.terrazzo:s.cream;
        boxes.add(facade,w,h,2.65,x,base+h*.5,blockZ);
        boxes.add(s.ash,w+.12,.14,2.73,x,base+h+.064,blockZ);
        boxes.add(s.darker,w*.86,1.7,.067,x,base+1.05,blockZ-end*1.345);
        boxes.add(night?s.windowLit:s.windowDark,w*.82,1.32,.076,x,base+1.24,blockZ-end*1.39);
        boxes.add(s.cream,w*.88,.116,.27,x,base+2.11,blockZ-end*1.43);
        for(let j=0;j<3;j++){
          const xpos=x+(j-1)*w*.275;
          boxes.add(s.cream,.078,1.68,.049,xpos,base+1.13,blockZ-end*1.43);
          for(let k=1;k<floors;k++){
            const y=base+k*2.2+1.12;
            const m=night&&randomUnit(k*37+j*33+i*12+end*15)>.56?s.windowLit:s.windowDark;
            boxes.add(s.darker,w*.184,1.03,.053,xpos,y,blockZ-end*1.353);
            boxes.add(m,w*.147,.83,.044,xpos,y,blockZ-end*1.385);
            boxes.add(s.ash,w*.212,.08,.217,xpos,y-.57,blockZ-end*1.391);
          }
        }
      }
      if(hill){
        const y=height(0,end*22.6);
        for(let i=0;i<4;i++)boxes.add(s.terrazzo,3.2,.126+i*.10,.2,8.75,y+.063+i*.05,end*(22.92+i*.23));
      }
    }
    for(let z=-13;z<15;z+=5.1){
      const x=z%2>0?3.8:-3.86;
      paintFloor(boxes,challenge,height,x,z,.37,.46,s.dark);
      for(let k=0;k<5;k++)paintFloor(boxes,challenge,height,x-.121+k*.06,z,.02,.374,s.ash);
    }
  } else if(id==="west_kowloon"){
    if(!geos.has("harbourwater"))geos.set("harbourwater",new T.PlaneGeometry(94,164));
    const water=new T.Mesh(geos.get("harbourwater"),material(0x3a7490,.31,.39));
    water.rotation.x=-Math.PI/2;water.position.set(55,-.53,0);group.add(water);
    boxes.add(s.terrazzo,2.88,.152,31,10.75,.061,0);
    for(let i=0;i<25;i++)boxes.add(i%3===0?material(0x628ea3,.26,.25):material(0x416f8f,.42,.23),.12,.008,1.3+(i%5)*.67,15+i*2.7,-.521,-16+(i*13%43));
    for(let i=0;i<16;i++){
      const x=35+((i*13)%15),z=-53+i*6.8,h=11+((i*17)%24),w=3.1+((i*7)%7+.4*i%5);
      boxes.add(i%3===0?s.darker:i%3===1?blue:s.dark,w,h,w,x,h/2-.45,z);
      boxes.add(s.ash,w*.72,h*.07,w*.6,x,h*.99,z);
      for(let floor=1;floor<h/1.7;floor++){
        const y=floor*1.7+.1;
        for(let a=0;a<4;a++){
          const m=(i+floor+a)%5===0?s.windowLit:s.windowCool;
          boxes.add(m,.042,.78,w*.15,x-w/2-.025,y,z+(a-1.5)*w*.206);
          boxes.add(m,w*.16,.74,.035,x+(a-1.5)*w*.205,y,z+w/2+.024);
        }
      }
    }
    for(const z of [-11,-4,3,10]){
      streetLamp(boxes,group,9.88,z,.13,4.52,-1,challenge.lighting==="dusk");
      boxes.add(s.dark,.27,.43,1.22,11.28,.42,z+1.0);
      boxes.add(s.mutedGold,.44,.076,1.63,11.35,.62,z+1.0);
      boxes.add(s.mutedGold,.075,.33,1.63,11.58,.79,z+1.0);
    }
    for(const z of [-9,1,8])pot(boxes,-7.71,.26,z,2+z);
    signs("harbour-walk","海濱長廊","WATERFRONT PROMENADE",2.5,.53,10.67,1.78,-9,-Math.PI/2,{bg:"#267561"});
  } else if(id==="kowloon_city"){
    boxes.add(s.darker,18.5,.28,22,-1,5.18,-2.5);
    boxes.add(s.cream,18.4,.075,22.1,-1,5.38,-2.5);
    for(let z=-12;z<=6;z+=2.7){
      boxes.add(s.dark,18.2,.13,.14,-1,4.975,z);
      for(const x of [-7,-2,3,7]){
        boxes.add(s.dark,1.81,.12,.37,x,4.90,z);
        boxes.add(s.fluorescent,1.59,.025,.20,x,4.823,z);
      }
    }
    for(const x of [-9,8.4]){
      const side=Math.sign(x);
      boxes.add(s.terrazzo,1.48,.13,18,x,.067,-2);
      for(let z=-8;z<=5;z+=3.9){
        boxes.add(s.ash,.29,.47,1.22,x,.31,z);
        boxes.add(s.cream,.43,.095,1.28,x,.58,z);
        boxes.add(s.dark,.12,1.04,.11,x-side*.42,.99,z+.95);
        boxes.add(s.glass,.045,1.22,1.48,x+side*.52,.81,z+.16);
      }
    }
    // Wrap the otherwise open terminal edge in a street-wall outside the largest lot.
    for(const end of [-1,1]){
      const z=end*25.5;
      boxes.add(s.terrazzo,21.5,.21,1.17,0,.105,z-end*2.4);
      for(let i=0;i<6;i++){
        const x=(i-2.5)*4.45,h=6.8+((i*5)%4)*1.37;
        const f=i%3===0?s.cream:i%3===1?s.terrazzo:s.cloud;
        boxes.add(f,4.31,h,2.36,x,h*.5,z);
        boxes.add(s.ash,4.48,.12,2.47,x,h+.047,z);
        boxes.add(s.darker,3.94,2.16,.075,x,1.21,z-end*1.193);
        boxes.add(i%2===0?s.windowCool:s.windowDark,3.71,1.63,.049,x,1.21,z-end*1.24);
        boxes.add(i%2===0?s.red:s.darker,4.14,.16,.62,x,2.42,z-end*1.47);
        for(let y=3.58;y<h-.52;y+=1.62)for(let j=0;j<3;j++){
          boxes.add(s.glass,.77,.89,.061,x+(j-1)*1.18,y,z-end*1.212);
          boxes.add(s.ash,.93,.056,.19,x+(j-1)*1.18,y-.51,z-end*1.221);
        }
      }
    }
    boxes.add(s.terrazzo,1.2,.12,31,-11.48,.065,1);
    for(let z=-16;z<=15;z+=2.63){
      boxes.add(s.darker,.075,1.1,.078,-11.7,.62,z);
      boxes.add(s.darker,.065,.067,2.64,-11.7,.975,z+1.3);
      if(Math.abs(z)%6<2)pot(boxes,-11.52,.12,z,90+z);
    }
    signs("terminal-queue","排隊上車","QUEUE HERE",1.57,.54,8.35,1.68,-6.9,-Math.PI/2,{bg:"#426c59"});
    signs("terminal-routes","專線候車區","MINIBUS / BUS",2.25,.64,-8.96,2.5,-9.8,Math.PI/2,{bg:"#1f6458"});
    for(const x of [-6.8,4.62]) for(let z=-10;z<8;z+=1.4)paintFloor(boxes,challenge,height,x,z,.055,1,yellow);
    for(let i=0;i<4;i++){
      const c=i%2===0?material(0x97a698,.85):material(0xb6a594,.82);
      const x=12.55+i*3.9,y=4.4+(i*2%3),z=-15;
      boxes.add(c,3.72,y,3.6,x,y*.5,z);
      for(let f=1;f<y;f+=1.13)for(let row=0;row<3;row++)boxes.add(s.windowDark,.041,.66,.79,x-1.87,f,z+(row-1)*1.09);
    }
  } else if(id==="kwai_chung"){
    const crane=material(0x897b61,.59,.26), frame=material(0x434f51,.63,.23);
    for(let i=0;i<3;i++){
      const z=-17+i*16;
      boxes.add(crane,.89,20.5,.85,21,10.25,z);
      boxes.add(crane,.89,18.9,.85,26,9.45,z);
      boxes.add(frame,19,.82,.81,18,19.4,z);
      for(let k=0;k<6;k++){
        boxes.add(crane,.24,1.29,.24,11+k*2.66,20.02,z,0,0,k%2?.68:-.68);
        boxes.add(frame,.26,2.21,.2,24,2+k*2.75,z,0,0,k%2?.75:-.75);
      }
      boxes.add(frame,.06,4.8,.055,12.3,16.7,z);
      boxes.add(s.amber,1.35,.30,.38,12.3,14.25,z);
    }
    for(const obs of challenge.obstacles){
      if(obs.kind!=="container")continue;
      const col=obs.color??0x437378, edge=material(new T.Color(col).multiplyScalar(.61).getHex(),.66,.2), rib=material(new T.Color(col).multiplyScalar(1.1).getHex(),.67,.17);
      const cos=Math.cos(obs.yaw),sin=Math.sin(obs.yaw), h=obs.height;
      const on=(m,w,hh,l,x,y,z)=>boxes.add(m,w,hh,l,obs.x+x*cos+z*sin,y,obs.z+z*cos-x*sin,0,obs.yaw);
      for(const side of [-1,1]){
        for(let z=-obs.length/2+.18;z<=obs.length/2-.10;z+=.23)on(rib,.032,h*.82,.041,side*(obs.width/2+.02),h*.51,z);
        for(const yy of [.115,h-.12])on(edge,.043,.10,obs.length,side*(obs.width/2+.027),yy,0);
        for(const z of [-obs.length/2-.023,obs.length/2+.023]){
          on(edge,.099,h,.073,side*obs.width*.472,h/2,z);
          on(s.mutedGold,.26,.087,.053,side*obs.width*.34,.25,z);
          on(edge,.035,h*.84,.051,side*obs.width*.245,h*.49,z);
        }
      }
    }
    for(const z of [-7.4,3.4,10])streetLamp(boxes,group,13.8,z,.1,7.2,-1);
  }
  boxes.done();
}

export function disposeDressing(group){group.traverse(o=>{if(o.userData.disposableVisualBatch)o.dispose();});}
