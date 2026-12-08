export const RADAR_MAX = 3;
const clamp = (x,a,b) => Math.min(b,Math.max(a,x));
export function clutchTravel(forgiving) {
  return forgiving ? {start:.18,end:.78} : {start:.28,end:.72};
}
export function vehicleCorners(cx,cz,width,length,yaw) {
  const c=Math.cos(yaw),s=Math.sin(yaw), w=width/2,l=length/2;
  return [[-w,-l],[w,-l],[-w,l],[w,l]].map(([x,z])=>({x:cx+c*x+s*z,z:cz-s*x+c*z}));
}
function hitBox(x,z,dx,dz,box) {
  const c=Math.cos(box.yaw??0),s=Math.sin(box.yaw??0), px=x-box.x,pz=z-box.z;
  const origin=[px*c-pz*s,px*s+pz*c], d=[dx*c-dz*s,dx*s+dz*c];
  let near=0,far=RADAR_MAX;
  for(const [i,h] of [box.width*.5,box.length*.5].entries()) {
    if(Math.abs(d[i])<1e-8){if(Math.abs(origin[i])>h)return Infinity;continue;}
    const a=(-h-origin[i])/d[i],b=(h-origin[i])/d[i];
    near=Math.max(near,Math.min(a,b));far=Math.min(far,Math.max(a,b));
    if(near>far)return Infinity;
  }
  return near;
}
export function parkingRadar(state, vehicle, obstacles, bounds, rear) {
  const s=Math.sin(state.yaw),c=Math.cos(state.yaw), direction=rear?1:-1;
  return [-1,0,1].map(side=>{
    const x0=side*vehicle.width*.38, z0=direction*vehicle.length*.5;
    const x=state.x+c*x0+s*z0,z=state.z-s*x0+c*z0;
    let nearest=Infinity;
    for(const degree of [-12,0,12]){
      const theta=(side*35+degree)*Math.PI/180, sx=Math.sin(theta),sz=Math.cos(theta)*direction;
      const dx=c*sx+s*sz,dz=-s*sx+c*sz;
      if(bounds){
        const xb=dx<0?bounds.minX:bounds.maxX,zb=dz<0?bounds.minZ:bounds.maxZ;
        if(dx!==0) nearest=Math.min(nearest,Math.max(0,(xb-x)/dx));
        if(dz!==0) nearest=Math.min(nearest,Math.max(0,(zb-z)/dz));
      }
      for(const obs of obstacles)nearest=Math.min(nearest,hitBox(x,z,dx,dz,obs));
    }
    return nearest<=RADAR_MAX ? nearest : null;
  });
}
export function radarBeepInterval(distance) {
  return distance===null || distance>RADAR_MAX ? Infinity : clamp(.105+distance*.30,.105,.99);
}
export function reverseGuide(state, vehicle, challenge) {
  const curve=Math.tan(state.steerAngle)/vehicle.wheelbase;
  const length=vehicle.length*.5;
  return [-1,1].map(side=>Array.from({length:25},(_,i)=>{
    const ds=-i*.25, y=state.yaw+ds*curve;
    const cx=Math.abs(curve)<1e-7?state.x-Math.sin(state.yaw)*ds:state.x+(Math.cos(y)-Math.cos(state.yaw))/curve;
    const cz=Math.abs(curve)<1e-7?state.z-Math.cos(state.yaw)*ds:state.z+(Math.sin(state.yaw)-Math.sin(y))/curve;
    const width=side*(vehicle.width*.5+.07);
    const x=cx+Math.sin(y)*length+Math.cos(y)*width, z=cz+Math.cos(y)*length-Math.sin(y)*width;
    return {x,z,y:-z*challenge.slopeGrade+.055};
  }));
}
export function countSteering(state, steerAngle, moving) {
  // Count a substantive turn only; re-centering and stationary corrections cannot pad the count.
  if(!moving)return;
  const sign=Math.abs(steerAngle)>.15?Math.sign(steerAngle):0;
  if(Math.abs(steerAngle)<.045)state.steerCutSign=0;
  if(sign&&state.steerCutSign!==sign){state.steeringCuts++;state.steerCutSign=sign;}
}
export function parkingMetrics(state, vehicle, bay) {
  const c=Math.cos(bay.yaw),s=Math.sin(bay.yaw);
  // Swap bayside labels when either direction is legal and the player faces the opposite heading.
  const reverse=bay.anyDirection&&Math.cos(state.yaw-bay.yaw)<0?-1:1;
  const across=vehicleCorners(state.x,state.z,vehicle.width,vehicle.length,state.yaw).map(p=>
    ((p.x-bay.x)*c-(p.z-bay.z)*s)*reverse);
  return {leftCm:Math.max(0,Math.round((bay.width/2+Math.min(...across))*100)),
    rightCm:Math.max(0,Math.round((bay.width/2-Math.max(...across))*100)),
    headingDeg:state.headingErrDeg, steeringCuts:state.steeringCuts, stalls:state.stalls};
}
export function medalFor(state) {
  if(!state.parkReady)return "none";
  if(state.contacts===0&&state.steeringCuts<3&&state.headingErrDeg<3&&
    state.stalls===0)return "gold";
  if(state.contacts<=1&&state.accuracyPct>=62)return "silver";
  return "bronze";
}
export class ParkingReplay {
  reset(state) { this.samples=[];this.time=0;if(state)this.capture(0,state); }
  constructor(){this.reset();}
  capture(dt,state) {
    this.time+=dt;
    const item={t:this.time,x:state.x,z:state.z,yaw:state.yaw};
    if(this.samples.at(-1)?.t===item.t)this.samples[this.samples.length-1]=item;
    else this.samples.push(item);
    while(this.samples.length>1&&this.samples[1].t<this.time-3)this.samples.shift();
  }
  snapshot() {
    const frames=this.samples.map(p=>({...p}));
    const start=Math.max(0,this.time-3);
    return {frames,start,duration:Math.max(0,this.time-start)};
  }
}
export function replayAt(replay,elapsed) {
  const {frames,start,duration}=replay;
  const t=start+Math.max(0,Math.min(duration,elapsed));
  const i=frames.findIndex(p=>p.t>=t);
  if(i<0)return frames.at(-1);
  if(i===0)return frames[i];
  const a=frames[i-1],b=frames[i],mix=(t-a.t)/(b.t-a.t);
  const turn=Math.atan2(Math.sin(b.yaw-a.yaw),Math.cos(b.yaw-a.yaw));
  return {x:a.x+(b.x-a.x)*mix,z:a.z+(b.z-a.z)*mix,yaw:a.yaw+turn*mix};
}
export function drawParkingReplay(canvas,replay,elapsed,challenge,vehicle) {
  const ctx=canvas.getContext("2d");if(!ctx)return;
  const {width:w,height:h}=canvas;
  const points=[...replay.frames,...vehicleCorners(challenge.bay.x,challenge.bay.z,challenge.bay.width,challenge.bay.length,challenge.bay.yaw)];
  const minX=Math.min(...points.map(p=>p.x)),maxX=Math.max(...points.map(p=>p.x));
  const minZ=Math.min(...points.map(p=>p.z)),maxZ=Math.max(...points.map(p=>p.z));
  const cx=(minX+maxX)*.5,cz=(minZ+maxZ)*.5, margin=vehicle.length+1.7;
  const scale=Math.min(20,w/(maxX-minX+margin),h/(maxZ-minZ+margin));
  const grid=(x,z)=>[w/2+(x-cx)*scale,h/2+(z-cz)*scale];
  const box=(obj,fill,stroke,dash=[])=>{
    const [x,y]=grid(obj.x,obj.z);ctx.save();ctx.translate(x,y);ctx.rotate(obj.yaw);
    const pw=obj.width*scale,ph=obj.length*scale;ctx.lineWidth=2;
    if(fill){ctx.fillStyle=fill;ctx.fillRect(-pw/2,-ph/2,pw,ph);}
    if(stroke){ctx.setLineDash(dash);ctx.strokeStyle=stroke;ctx.strokeRect(-pw/2,-ph/2,pw,ph);}
    ctx.restore();
  };
  ctx.fillStyle="#122329";ctx.fillRect(0,0,w,h);
  for(const o of challenge.obstacles)box(o,o.kind==="npc_car"?"#3c535e":"#384046",null);
  box(challenge.bay,"#214a3a","#91f4b7",[6,5]);
  ctx.strokeStyle="#ffe49c99";ctx.lineWidth=2.5;ctx.beginPath();
  const visited=replay.frames.filter(p=>p.t<=replay.start+elapsed);
  for(const [i,p] of visited.entries())i===0?ctx.moveTo(...grid(p.x,p.z)):ctx.lineTo(...grid(p.x,p.z));
  ctx.stroke();
  const pose=replayAt(replay,elapsed);
  if(pose){
    box({...vehicle,...pose},"#f5bb5e","#fff3c4");
    const nose=vehicle.length*.48;
    ctx.beginPath();ctx.arc(...grid(pose.x-Math.sin(pose.yaw)*nose,pose.z-Math.cos(pose.yaw)*nose),3.5,0,2*Math.PI);
    ctx.fillStyle="#fff4c8";ctx.fill();
  }
}
