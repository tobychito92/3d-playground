import {clamp,buzz,settings} from './handling.js';

export function wheels(){
 return [-1,1].flatMap(side=>[1,-1].map(axle=>({side,axle,z:0,v:0,load:1})));
}
// Load transfer and a friction ellipse for each contact patch in track coordinates.
export function tyres(r,sp,mu,cmd,authority,dt,t){
 const v=Math.abs(r.speed),u=r.brakeAmount, slip=r.driftSlip;
 const opt=r.config.isPlayer?settings.assist:1, tight=r.config.isPlayer?settings.tyre:0;
 const radius=sp.curvature*v*v, pitch=clamp(-r.acceleration/100,-.24,.38);
 const roll=clamp((radius+r.lateralVel*2)*.006,-.32,.32);
 const friction=mu*[1,1.09,.95][tight]*(r.mud>0?.72:1);
 const contact=r.wheels16??=wheels();
 let front=0,rear=0;
 for(const w of contact){
   const curb=!r.onDockCut&&Math.abs(r.lateral+1.09*w.side)>sp.halfWidth-.53;
   const s=r.s+w.axle*.91;
   const ground=r.air?-.08:(curb?.11+.042*Math.sin(s*7):r.surface==='dirt'?.032*Math.sin(s*3+w.side):.003*Math.sin(s*2));
   w.v+=(280*(ground-w.z)-20*w.v)*dt;
   w.z+=w.v*dt;
   w.load=r.air?0:clamp(1+w.axle*pitch-w.side*roll+(ground-w.z)*1.8,.22,1.8);
   const longitudinal=w.axle===1?.83*u:.56*u+.29*r.throttle;
   const capacity=Math.pow(w.load,.88)*Math.sqrt(1-longitudinal**2);
   if(w.axle>0)front+=capacity;else rear+=capacity;
 }
 front*=8.7*friction;rear*=8.7*friction*(1-.47*slip);
 const direction=Math.sin(r.headingOffset)*v;
 const angle=cmd*(1+.38*u-.15*r.throttle*clamp((v-21)/19,0,1));
 const ask=(angle*22+direction*1.25)*authority*Math.min(1,v/6);
 const f=clamp(ask*.58,-front,front);
 const b=clamp(ask*.42-r.lateralVel*.26,-rear,rear);
 const aid=opt===0?clamp(-r.lateral*1.4,-6,6):0;
 const wind=t.id==='windmill_causeway'&&r.s/t.length>.3&&r.s/t.length<.72?Math.sin(r.s*.05)*(5+r.lap):0;
 const drag=(5.05-2.55*slip)*(.38+.62*mu)*(r.recarbStableTimer>0?1.4:r.config.stats.stabilityMult);
 const drift=cmd*19+direction*.46+r.driftDir*(6+u*2);
 const force=r.drifting?clamp(drift,-front-rear,front+rear):f+b;
 if(!r.air){
   r.lateralVel+=dt*(force+aid-radius*[.38,.62,.85][opt]-14*Math.sin(sp.camber)+wind-r.lateralVel*drag);
   r.headingOffset+=clamp(f-b,-7,7)*.011*dt;
   if(opt===2 && Math.abs(ask)>(front+rear))r.speed*=1-.06*dt;
 }else{
   r.airPitch=clamp((r.airPitch||0)+(r.throttle-u-.5)*dt,-.4,.4);
   r.lateralVel+=dt*(cmd*3-radius*.5+wind);
 }
 r.slip=Math.abs(r.headingOffset-Math.atan2(r.lateralVel,Math.max(6,v)));
 if(r.drifting&&r.slip>.45)r.speed-=dt*5;
 r.wobble=contact.reduce((sum,w)=>sum+w.z,0)/4;
}
export const actionCodes=['','quick','burst','guard'];
export function pack(input){
 const axis=Math.round(clamp(input.steerAxis||0,-1,1)*100)+100;
 return axis | (input.throttle?256:0)|(input.brake?512:0)|(input.drift?1024:0)|(input.useItem?2048:0)|(input.thumbSteering?4096:0)|(Math.max(0,actionCodes.indexOf(input.pop))<<13);
}
export function unpack(n){
 return {steerAxis:((n&255)-100)/100,throttle:!!(n&256),brake:!!(n&512),drift:!!(n&1024),useItem:!!(n&2048),thumbSteering:!!(n&4096),pop:actionCodes[n>>13&3]};
}
export function earn(sim,r,n,title){
 r.gas=Math.min(100,(r.gas||0)+n);
 if(r.config.isPlayer&&title&&!sim.host)sim.showToast(title+'  +'+n,.78);
}
export function boostStart(sim,r,pressed,dt){
 if(pressed&&!r.startHeld)r.launchWindow=sim.state.countdownTimer-.2;
 r.startHeld=pressed;
 if(sim.state.countdownTimer<=.2+dt&&pressed&&r.launchWindow>.07&&r.launchWindow<.43){
   r.boostTimer=.92;r.speed=10;r.launch=true;earn(sim,r,10,'完美起步');
 }
}
export function techniques(sim,r,input,dt){
 const s=sim.state,axis=input.steerAxis;
 r.mud=Math.max(0,(r.mud||0)-dt);
 r.hop=Math.max(0,(r.hop||0)-dt);
 r.gasLock=Math.max(0,(r.gasLock||0)-dt);
 if(Math.abs(axis)>.18){
   r.intent= Math.sign(axis);
   r.steerTime=s.raceTime;
 }
 if(!input.drift)r.reversed=false;
 if(input.drift&&!r.air&&r.speed>14){
   if(!r.wasDrift&&Math.abs(axis)>.16){r.hop=.19;r.lateralVel+=1.1*axis}
   if(r.drifting&&axis*r.driftDir<-.78&&!r.reversed&&r.driftSlip>.7){
     r.reversed=true;r.lastDir=r.driftDir;r.chainWindow=1.65;
     r.driftDir=-r.driftDir;r.driftCharge*=.42;r.driftCueTier=0;r.hop=.12;
   }
 }
 if(r.speed>16&&!r.air){
   const other=s.racers.find(o=>o!==r&&!o.out&&!o.finished&&o.totalDist-r.totalDist>3&&o.totalDist-r.totalDist<19&&Math.abs(o.lateral-r.lateral)<1.85&&o.onDockCut===r.onDockCut);
   if(other){r.tow=Math.min(1,(r.tow||0)+dt*.88);earn(sim,r,dt*6)}
   else if(r.tow>=1){
     r.draftTimer=Math.max(r.draftTimer,.95);r.tow=0;earn(sim,r,9,'尾流超車');
   }else r.tow=Math.max(0,(r.tow||0)-dt*.8);
 }
 const choice=input.pop;
 if(!r.gasLock&&choice&&r.gas>=({quick:30,burst:100,guard:55}[choice])&&!r.spinoutTimer){
   r.gasLock=.55;
   if(choice==='guard'){r.gas-=55;r.shieldTimer=Math.max(r.shieldTimer,3.2)}
   else{
     const big=choice==='burst';r.gas-=big?100:30;r.speed=Math.min(60,r.speed+(big?12:5));
     r.boostTimer=Math.max(r.boostTimer,big?2.45:.56);
     if(r.config.isPlayer)s.fovKick=big?1:.6;
   }
   if(r.config.isPlayer&&!sim.host){buzz(22);sim.sound.playPadBoost()}
 }
}
export function laneAI(sim,r,input){
 const st=sim.state, id=r.config.driverId;
 const other=st.racers.find(o=>o!==r&&!o.out&&!o.finished&&o.totalDist>r.totalDist-12&&o.totalDist<r.totalDist+21);
 const diff=settings.difficulty;
 if(other){
   const gap=other.totalDist-r.totalDist,dir=other.lateral>0?-1:1;
   if(gap>0&&gap<10&&Math.abs(r.lateral-other.lateral)<2.2)input.steerAxis+=dir*.38;
   if(id==='pelican'&&gap<0)input.steerAxis+=clamp((other.lateral-r.lateral)*.12,-.32,.32);
   if(id==='seagull'&&gap>11)input.steerAxis+=clamp((other.lateral-r.lateral)*.22,-.35,.35);
   if(id==='puffer'&&gap>5&&gap<12)input.steerAxis+=dir*(Math.sin(st.raceTime*6)>.6?-.37:.48);
   if(id==='otter'&&gap>0&&gap<4&&Math.abs(r.lateral-other.lateral)<1)input.throttle=false;
 }
 if(id==='seal'&&['ice','wet'].includes(r.surface))input.steerAxis*=.83;
 if(id==='crab'&&r.speed>18&&Math.abs(sim.track.point(r.s+7).curvature)>.008)input.drift=true;
 const h=sim.track.hazards.list.find(h=>h.s-r.s>6&&h.s-r.s<34);
 if(h&&Math.abs(h.lane(st.raceTime+(h.s-r.s)/Math.max(15,r.speed),r.lap)-r.lateral)<2.7)input.steerAxis+=r.lateral>0?.52:-.52;
 const error=Math.sin(r.id*77+st.raceTime*2.2)*[.17,.075,.02][diff];
 input.steerAxis=clamp(input.steerAxis+error,-1,1);
 input.pop=r.gas>=55&&st.pulseRings.some(p=>p.ownerId!==r.id&&p.phase==='telegraph')?'guard':r.gas>=100?'burst':r.gas>40&&r.rank>3?'quick':'';
 return input;
}
