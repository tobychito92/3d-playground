export const clamp = (x,a,b)=>Math.max(a,Math.min(b,x));
export const settings = {assist:1, travel:45, recovery:1, size:1, left:false, vibrate:1, body:0, paint:0, tyre:0, trim:0, trail:0, helmet:0, engine:0, pose:0, quality:1, difficulty:1, controlsX:0,controlsY:0};
export function buzz(ms){
  if(settings.vibrate && typeof navigator!=='undefined' && navigator.userActivation?.hasBeenActive)
    navigator.vibrate?.(Math.round(ms*settings.vibrate));
}
// Tyre forces in track coordinates. Positive curvature points to the inside lane.
export function steer(r,sp,grip,steering,authority,dt,track){
  const speed=Math.abs(r.speed), load=r.brakeAmount, skid=r.driftSlip;
  const help=r.config.isPlayer?settings.assist:1;
  const damp=r.recarbStableTimer>0?1.45:r.config.stats.stabilityMult;
  const force=sp.curvature*speed*speed;
  const push=force*[.39,.62,.83][help];
  const tyre=r.config.isPlayer?[1,1.09,.95][settings.tyre]:1;
  const budget=34*grip*tyre*(1-.23*skid)*Math.sqrt(1-.59*load*load);
  const command=steering*(1+.27*load-.12*r.throttle*clamp((speed-24)/18,0,1));
  const heading=Math.sin(r.headingOffset)*speed;
  const lateral=(command*23+heading*1.06)*authority*Math.min(1,speed/6);
  const slide=r.drifting? r.driftDir*(7+load*4)+steering*18+heading*.52:lateral;
  const drag=(5.1-2.55*skid)*(.38+.62*grip)*damp;
  const wind=track.id==='windmill_causeway' && r.s/track.length>.3 && r.s/track.length<.72?Math.sin(r.s*.05)*6:0;
  const helpForce=help===0?clamp(-r.lateral*1.3,-6,6):0;
  const forceY=clamp(slide+helpForce,-budget,budget)-push-14*Math.sin(sp.camber)+wind;
  r.lateralVel+=dt*(forceY-r.lateralVel*drag);
  r.slip=Math.abs(r.headingOffset-Math.atan2(r.lateralVel,Math.max(6,speed)));
  if(r.drifting && r.slip>.44)r.speed-=dt*5;
}
export function wall(sim,r,min,max,dt){
  const side=r.lateral>max?1:r.lateral<min?-1:0;
  r.contact=Math.max(0,(r.contact||0)-dt);
  if(!side)return;
  r.lateral=side>0?max:min;
  const v=Math.max(0,r.lateralVel*side), hit=!r.contact;
  r.contact=.2;
  const hard=v>3.1 && hit;
  r.lateralVel=hard?-side*Math.min(6,v*.34):0;
  r.headingOffset*=hard?.18:.84;
  if(r.shieldTimer<=0&&r.foamBumperTimer<=0){
    const lost=(hard?Math.min(.36,(v-2)*.027):.46*dt)/r.config.stats.massMult;
    r.speed*=1-lost;
  }
  if(r.config.isPlayer && hit){
    sim.emitParticle("boost",{...r.pos,y:r.pos.y+.28},"#ffd564",hard?9:3);
    if(hard){
      sim.state.cameraShake=Math.min(.62,v*.045);
      sim.sound.playBonk();buzz(34);
      r.driftCharge=0;r.chain=0;
    }
  }
}
export function suspension(sim,r,sp,dt,prev){
  const track=sim.track;
  const edge=Math.abs(r.lateral)>sp.halfWidth-2 && !r.onDockCut;
  const road=r.surface==='dirt'?.045:edge?.065:.006;
  const jump=track.ramp;
  if(prev<jump && r.s>=jump && r.s-prev<5 && r.speed>20 && !r.air && Math.abs(r.lateral)<3.3){
    r.vy=6.8;r.air=.001;r.trick=false;
  }
  if(r.air){
    r.vy-=18*dt;r.air=Math.max(0,r.air+r.vy*dt);
    if(!r.air){
      r.springV=-2.2;
      if(r.config.isPlayer){buzz(23);sim.state.cameraShake=.23}
      if(r.trick){
        r.driftBoostTimer=Math.max(.78,r.driftBoostTimer);r.speed+=3;
        if(r.config.isPlayer){sim.showToast("空中花式 + POP");sim.sound.playDriftBoost(1)}
      }
    }
  }
  r.springV=(r.springV||0)+dt*(-142*(r.spring||0)-12*(r.springV||0));
  r.spring=(r.spring||0)+dt*r.springV;
  r.wobble=road*Math.sin(r.s*4.8);
  r.pos.y+=r.air||0;
}
// Rivals choose a line and controls, then use the same integration and boost rules.
export function pilot(sim,r,near,far,playerDist){
  const cfg=r.config, diff=settings.difficulty;
  const lead=Math.abs(near.curvature)>Math.abs(far.curvature)?near:far;
  const k=near.curvature, speed=r.speed, dock=sim.track.dockCut;
  const gap=playerDist-r.totalDist;
  const bold=cfg.driverId==='crab'||cfg.driverId==='seagull';
  if(dock && (r.onDockCut || (dock.sStart-r.s<90 && dock.sStart>r.s && (r.id+r.lap)%3<=diff)))r.aiTargetLane=dock.lane;
  const corner=Math.max(.006,Math.abs(lead.curvature));
  const limit=Math.min(45,Math.sqrt((r.surface==='ice'?16:28)/corner));
  const pace=[.84,.98,1.08][diff]*cfg.aiSkill*clamp(1+gap*.0006,.94,1.06);
  const target=Math.min(limit,42*pace);
  const brake=speed>target+4 && !r.boostTimer && !r.driftBoostTimer;
  const hold=!brake&&speed>19&&Math.abs(k)>(bold?.011:.016)&&(!r.drifting||r.driftDir*k>0)&&Math.abs(r.lateral)<4.4;
  const err=(r.aiTargetLane-r.lateral)*(2+diff*.8);
  let steer=clamp((k*speed*speed*.62+err-r.lateralVel*1.1)/27,-1,1);
  if(hold && !r.drifting)steer=Math.sign(k)*Math.max(.31,Math.abs(steer));
  return {throttle:speed<target||!!r.driftBoostTimer||!!r.boostTimer,brake,drift:hold,steerAxis:steer,thumbSteering:true};
}
