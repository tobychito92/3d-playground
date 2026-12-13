import * as T from 'three';
import {settings,clamp} from './handling.js';
import {raceFogRange} from './visibility.js?rev=corner-fog-1';

export function horizon(renderer,sea){
 const world=renderer.worldGroup,p=renderer.track.meta.palette;
 const sky=new T.Mesh(new T.SphereGeometry(750,28,18),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,
  uniforms:{topColor:{value:new T.Color(p.skyTop)},haze:{value:new T.Color(p.skyMid)},sun:{value:new T.Vector3().copy(p.sunDir).normalize()}},
  vertexShader:'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.9999;}',
  fragmentShader:`uniform vec3 topColor,haze,sun; varying vec3 ray;
    void main(){vec3 dir=normalize(ray);
    vec3 col=mix(haze,topColor,smoothstep(-.06,.55,dir.y));
    vec2 p=dir.xz/max(.06,dir.y);
    float cloudMask=sin(p.x*2.3)+sin(p.y*3.1)+.46*cos(p.x*3.8+p.y*5.2);
    col=mix(col,clamp(haze*1.46+.06,0.,1.),smoothstep(.89,1.38,cloudMask)*smoothstep(.05,.27,dir.y)*.62);
    col+=vec3(1.,.73,.48)*pow(max(dot(sun,dir),0.),18.)*.5;
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
    }`
 }));
 sky.frustumCulled=false;sky.renderOrder=-10;world.add(sky);
 renderer.sky=sky;
 const waterTime=renderer.wave={value:0};
 if(!p.hasWater)return;
 sea.material.onBeforeCompile=shader=>{
   shader.uniforms.clock=waterTime;
   shader.vertexShader='varying vec3 ocean;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n ocean=(modelMatrix*vec4(position,1.)).xyz;');
   shader.fragmentShader='uniform float clock; varying vec3 ocean;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     vec2 v=ocean.xz;
     float ripple=sin(v.x*.8+v.y*1.9+clock*2.)*.2+sin(v.y*2.7+sin(v.x*.65+clock)+clock*1.3);
     float gloss=smoothstep(.98,1.16,ripple);
     float fresnel=pow(1.-abs(normalize(cameraPosition-ocean).y),4.);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.68,.88,1.),fresnel*.34)+vec3(.52,.54,.48)*gloss;`);
 };
}
const projected=new T.Vector3();
export function labels(cam,s){
 const layer=document.getElementById('plates');
 if(!layer)return;
 layer.hidden=!settings.plates||s.screen!=='playing';
 if(layer.hidden)return;
 for(let i=0;i<layer.children.length;i++){
   const el=layer.children[i],r=s.racers[i+1];
   el.hidden=true;
   if(!r||r.out||r.finished)continue;
   projected.copy(r.pos);projected.y+=3.65;
   const d=cam.position.distanceTo(projected);
   if(d>47||d<10)continue;
   projected.project(cam);
   if(projected.z>1||projected.z<0||Math.abs(projected.x)>.92||projected.y>.6||projected.y<-.56)continue;
   el.hidden=false;el.textContent='#'+r.rank;
   el.style.left=(projected.x+1)*50+'%';el.style.top=(1-projected.y)*50+'%';
 }
}
export function quality(view,dt,st){
 const auto=settings.detail===0;
 view.avg=view.avg?view.avg*.96+dt*.04:dt;
 view.adapt=(view.adapt||0)+dt;
 if(auto && view.adapt>2.8&&st.screen==='playing'){
    view.adapt=0;
    const target=1/Math.min(settings.fps,60);
    const delta=view.avg>target*1.42?-1:view.avg<target*1.09?1:0;
    view.level=clamp((view.level||2)+delta,1,3);
 }
 const lev=auto?(view.level||2):settings.detail;
 if(lev!==view.quality){
    view.quality=lev;
    view.renderer.setPixelRatio(Math.min(devicePixelRatio||1,[0,.8,1.13,1.55,2][lev]));
    view.renderer.shadowMap.enabled=lev>=2;
    const fog=raceFogRange(view.track.meta.palette,lev);
    view.scene.fog.near=fog.near; view.scene.fog.far=fog.far;
 }
 const main=st.racers[0];
 view.wave.value=st.time;
 const inTunnel=st.courseId==='slush_cavern'&&main.s/view.track.length>.1&&main.s/view.track.length<.35;
 view.renderer.toneMappingExposure+=((inTunnel?1.44:1.1)-view.renderer.toneMappingExposure)*Math.min(1,dt*3.6);
 for(const obj of view.detailProps||[]){
   obj.visible=st.screen==='title'||Math.hypot(main.pos.x-obj.position.x,main.pos.z-obj.position.z)<[0,53,85,125,175][lev];
 }
}
export function suit(cfg,group,body,accent){
 if(!cfg.isPlayer)return;
 function part(geo,mat,x,y,z){
   const m=new T.Mesh(geo,mat);m.position.set(x,y,z);group.add(m);return m
 }
 if(settings.wing){
   for(const side of [-1,1])part(new T.BoxGeometry(.092,.65,.24),body,side*.73,1.27,-1.42);
   for(let i=0;i<settings.wing;i++)part(new T.BoxGeometry(2.66,.1,.47),accent,0,1.48+i*.26,-1.4).rotation.x=.21;
 }
 if(settings.decals){
   const cv=document.createElement('canvas');cv.width=cv.height=128;
   const g=cv.getContext('2d');g.font='bold 100px sans-serif';g.textAlign='center';g.fillStyle='#ffe349';g.fillText(settings.decals===1?'ϟ':'★',64,100);
   const mat=new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,side:T.DoubleSide});
   mat.map.userData.decal=true;
   for(const dir of [-1,1])part(new T.PlaneGeometry(.48,.48),mat,dir*.74,.78,-1.16).rotation.y=Math.PI-dir*.47;
 }
}
export function atmosphere(t,world,moves){
 const night=['neon_pier','crystal_quarry','rainspill_run'].includes(t.id);
 const material=new T.MeshBasicMaterial({color:night?'#84ffff':'#fff6a4'});
 const glow=document.createElement('canvas');glow.width=glow.height=64;
 const g=glow.getContext('2d'),grad=g.createRadialGradient(32,32,0,32,32,32);
 grad.addColorStop(0,'white');grad.addColorStop(1,'#ffffff00');g.fillStyle=grad;g.fillRect(0,0,64,64);
 const glowMat=new T.MeshBasicMaterial({transparent:true,map:new T.CanvasTexture(glow),color:night?'#4beaff':'#ffeda8',depthWrite:false,blending:T.AdditiveBlending,opacity:night?.7:.19});
 const count=36;
 const signs=new T.InstancedMesh(new T.PlaneGeometry(1.2,.22),material,count);
 const lights=new T.InstancedMesh(new T.PlaneGeometry(5,4),glowMat,count);
 const obj=new T.Object3D();
 for(let j=0;j<count;j++){
   const s=j*t.length/count,w=t.point(s),dir=j%2?1:-1;
   obj.position.copy(t.at(s,(w.halfWidth+1.3)*dir,1.5));
   obj.rotation.y=Math.atan2(w.tangent.x,w.tangent.z)+Math.PI;
   obj.updateMatrix();lights.setMatrixAt(j,obj.matrix);signs.setMatrixAt(j,obj.matrix);
 }
 world.add(signs,lights);
 if(night){
  const beam=new T.SpotLight(0xfff7bc,124,34,.55,.64,1.45);
  world.add(beam,beam.target);
  moves.push((time,race,st)=>{
    const p=st.racers[0];beam.position.copy(t.at(p.s+2,p.lateral,1.25));beam.target.position.copy(t.at(p.s+13,p.lateral,.1));
  });
 }
 if(['soda_bay','fizz_skyway','windmill_causeway'].includes(t.id))parade(t,world,moves);
 if(t.id!=='soda_bay')return;
 const gulls=new T.Group();world.add(gulls);
 for(let j=0;j<7;j++)for(const d of [-1,1]){
   const wing=new T.Mesh(new T.SphereGeometry(1,7,4),new T.MeshStandardMaterial({color:0xffffee}));
   wing.scale.set(.78,.1,.25);wing.position.set(j*4+d*.67,Math.sin(j)*2,j*1.55);gulls.add(wing);
 }
 moves.push(time=>{
  gulls.position.copy(t.at(105+Math.sin(time*.18)*38,15,11));
  gulls.children.forEach((wing,j)=>wing.rotation.z=(j%2?1:-1)*.53*Math.sin(time*5+Math.floor(j/2)));
 });
 const trolley=new T.Group();world.add(trolley);
 for(const [w,h,d,y,color] of [[2.65,2.8,7.4,1.9,0xf65446],[2.74,1.12,7.5,2.34,0x254266],[2.6,.18,7.5,3.3,0xffd945]]){
   const part=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color}));part.position.y=y;trolley.add(part);
 }
 for(let i=0;i<4;i++){
  const tyre=new T.Mesh(new T.CylinderGeometry(.65,.65,.34,12),new T.MeshStandardMaterial({color:0x1d2840}));
  tyre.position.set(i%2?1.35:-1.35,.65,i>1?-2:2);tyre.rotation.z=Math.PI/2;trolley.add(tyre);
 }
 moves.push(time=>{const s=39+time*5%100,v=t.point(s);trolley.position.copy(t.at(s,17,0));trolley.rotation.y=Math.atan2(v.tangent.x,v.tangent.z)});
}

// Reuse the track UVs for broken streaks of reflected light along both rails.
export function wetRoad(mat,night){
 mat.onBeforeCompile=shader=>{
   shader.uniforms.neon={value:night?1:0};
   shader.fragmentShader='uniform float neon;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
     vec2 road = vMapUv;
     float band = abs(road.x-.5);
     float phase = road.y*5.7+sin(road.x*139.+road.y*3.)*.2;
     float spec = pow(max(0.,sin(phase)),3.)*smoothstep(.10,.38,band);
     vec3 hue=mix(vec3(.1,.74,.98),vec3(.92,.08,.54),step(.5,road.x));
     totalEmissiveRadiance += mix(vec3(.41,.63,.78),hue,neon)*spec*(.084+.25*neon);
   `);
 };
}
function parade(t,world,moves){
 const blimp=new T.Group(),hull=new T.SphereGeometry(1,22,12);
 const add=(shape,color,scale,pos)=>{
   const m=new T.Mesh(shape,new T.MeshStandardMaterial({color}));
   m.scale.set(...scale);m.position.set(...pos);blimp.add(m);return m;
 };
 add(hull,0xffbd35,[8,3.55,3.55],[0,0,0]);
 for(const d of [-1,1]){
   add(hull,0xff6046,[1.42,3.48,3.48],[d*2.45,0,0]);
   add(new T.BoxGeometry(),0x008d9e,[3,.35,2.1],[-6.45,0,d*2.3]);
 }
 add(new T.BoxGeometry(),0xff6242,[2.75,3.4,.35],[-6.35,1.78,0]).rotation.z=.42;
 add(new T.BoxGeometry(),0x173558,[4,1.47,2.3],[0,-3.66,0]);
 add(new T.BoxGeometry(),0x8afafa,[4.05,.56,2.35],[0,-3.51,0]);
 world.add(blimp);
 moves.push(time=>{
   const s=t.length*.137+Math.sin(time*.093)*34,dir=t.point(s).tangent;
   blimp.position.copy(t.at(s,-13+Math.cos(time*.14)*9,17+Math.sin(time*.71)*1.25));
   blimp.rotation.y=Math.atan2(dir.x,dir.z);
 });
 const count=48,balloons=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshStandardMaterial(),count);
 const temp=new T.Object3D(),spots=[];
 for(let j=0;j<count;j++){
   const s=(j%24)*1.56-15;
   spots.push(t.at(s,t.point(s).halfWidth+3.4+Math.floor(j/24)*1.4,2+Math.floor(j/24)*1.12));
   balloons.setColorAt(j,new T.Color([0x12eace,0xff5862,0xffce2d,0xfff4bd][j%4]));
 }
 balloons.frustumCulled=false;
 world.add(balloons);
 moves.push((time,race,st)=>{
   const near=Math.min(st.racers[0].s,t.length-st.racers[0].s)<110;
   balloons.visible=near;
   if(!near)return;
   for(let j=0;j<count;j++){
     temp.position.copy(spots[j]);temp.position.y+=.42*Math.sin(time*5-j*.56);
     temp.scale.set(.31,.46,.31);temp.updateMatrix();balloons.setMatrixAt(j,temp.matrix);
   }
   balloons.instanceMatrix.needsUpdate=true;
 });
}
