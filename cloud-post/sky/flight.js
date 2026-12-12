// SI units. Position is the gondola keel, not the centre of the balloon.
import * as T from 'three';

const clamp = T.MathUtils.clamp;
const mix = T.MathUtils.damp;
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const padZ = a => a.z + a.r * .56;
const BODY = 3.4;
const REST = .81; // Pad surface is .46 above terrain.
const dist = (p, a) => Math.hypot(p.x - a.x, p.z - padZ(a));
// Mean wind in m/s. The order follows the weather table in the flight HUD.
const WINDS = [1, 2, 3, 1, 8, 4, 9, 2, 1];

/** Radial wind lanes connect nearby docks. Keep the middle of each arc clear of cliffs. */
export function makeRings(islands) {
  const lanes = new Set(), rings = [];
  for (const a of islands) {
    const ordered = islands.filter(b => a !== b)
      .sort((b, c) => Math.hypot(a.x-b.x, a.z-b.z) - Math.hypot(a.x-c.x, a.z-c.z));
    for (const b of ordered.slice(0, 2)) {
      const key = [a.id,b.id].sort().join('-');
      if (lanes.has(key)) continue;
      lanes.add(key);
      const dx = b.x-a.x, dz = padZ(b)-padZ(a);
      const length = Math.hypot(dx,dz);
      const count = clamp(Math.floor((length-85)/27),1,5);
      for(let n=0;n<count;n++) {
        const t=.5 + (n-(count-1)*.5)*26/length;
        const x=a.x+dx*t, z=padZ(a)+dz*t;
        const y=Math.max(a.y,b.y) + 15 + 5*Math.sin(Math.PI*t);
        if (islands.some(i => Math.hypot(i.x-x,i.z-z) < i.r+8)) continue;
        if (rings.some(r => Math.hypot(r.x-x,r.y-y,r.z-z) < 16)) continue;
        rings.push({x,y,z,yaw:Math.atan2(dx,dz)});
      }
    }
  }
  return rings;
}

export class Flight {
  constructor(islands) {
    this.islands = islands;
    this.rings = makeRings(islands);
    this.pos = new T.Vector3();
    this.vel = new T.Vector3();
    this.wind = new T.Vector3();
    this.look = new T.Vector3();
    this.eye = new T.Vector3();
    this.bounds = new T.Box3().setFromPoints(islands).expandByVector(new T.Vector3(160,38,160));
    this.bounds.max.y+=72;
    this.spawn(0);
  }

  spawn(id) {
    const a = this.islands[id];
    this.pos.set(a.x,a.y+REST,padZ(a));
    this.vel.setScalar(0);
    this.wind.setScalar(0);
    this.yaw=this.pitch=this.roll=this.spin=0;
    this.swingX=this.swingZ=this.wx=this.wz=0;
    this.energy=100;
    this.boosting=this.depleted=false;
    this.chain=this.chainTime=this.slip=this.cooldown=0;
    this.recent = new Map();
    this.departure=id;
    this.dock=null;
    this.grade=0;
    this.orbit=0;
    this.elevation=.28;
    this.snapCamera=true;
    this.boomFraction=1;
  }

  step(dt,input,p) {
    // Fixed maximum step avoids tunnelling, including on slower mobile GPUs.
    const count=clamp(Math.ceil(dt*60),1,15);
    const h=clamp(dt,.00001,.25)/count;
    let hit=0,ring=false;
    for (let i=0;i<count;i++) {
      hit+=this.move(h,input,p);
      if (this.passRing(h,p.gear.includes(6))) ring=true;
    }
    return {hit:Math.min(100,hit),dock:this.dock,grade:this.grade,wind:this.wind,
      chain:this.chain,ring,boost:this.boosting};
  }

  move(dt,input,p) {
    const {pos:q,vel:v}=this;
    const {levels:l,gear,ship,time:t,load,sling,target}=p;
    const oldX=v.x,oldZ=v.z;
    const mass=load*(1.08-ship.load*.033);
    const turnRate=(1.03+.11*ship.handling)*(1+.09*(l[2]-1));
    const response=(2.6+.15*ship.handling)*(1-mass*.48);
    const engine=l[1]-1;
    const top=(17+ship.speed*2.25)*(1+engine*.06)*(1-.23*mass);
    const rise=14*(1+.1*(l[0]-1))*(1-mass*.31);
    const stability=(1-.12*(l[4]-1))*(gear.includes(4) ? 0.5:1);
    const base=REST+(sling?3:0);
    const auto=!!(input.auto && target);
    const assist=p.assist||auto;
    const lift=input.lift||0, throttle=input.throttle||0;
    const brake=!!input.brake;
    const gust=(WINDS[p.weather]??1)*(1+.3*Math.sin(t*1.75));
    const bearing=1.5*Math.sin(t*.13)+t*.08;
    this.wind.set(Math.cos(bearing)*gust,0,Math.sin(bearing)*gust);

    const destination=target ? dist(q,target) : Infinity;
    const touching=this.dock!==null && !auto && !throttle && !lift;
    let pad=target;
    let distance=destination;
    for (const a of this.islands) {
      const d=dist(q,a);
      if (d<distance && d<14 && !auto) {pad=a;distance=d;}
      if (this.departure===a.id && d>15) this.departure=null;
    }
    const magnet=!!(assist && pad && !lift && this.departure!==pad.id &&
      (auto || (distance<13 && (pad===target || !throttle) && q.y>pad.y-1)));
    // Steering remains inertial even under assistance. The autopilot can strafe
    // toward a pad while the pilot's view catches up with the new course.
    const steer=auto && destination>.8 ? clamp(
      wrap(this.yaw-Math.atan2(q.x-target.x,q.z-padZ(target)))*3/turnRate,-1,1
    ) : input.turn||0;
    this.spin=mix(this.spin,-steer*turnRate*(1-.22*mass),response*1.9,dt);
    this.yaw=wrap(this.yaw+dt*this.spin);
    const s=Math.sin(this.yaw),c=Math.cos(this.yaw);
    const horizontal=Math.hypot(v.x,v.z);

    if (this.energy>=22) this.depleted=false;
    this.boosting=!!(input.boost && !this.depleted && !brake && !magnet);
    const tailwind=Math.max(0,-this.wind.x*s-this.wind.z*c);
    // Ride the cloud deck below the ports, or climb to the high jet stream.
    // Both are quicker than ordinary cruise but require a manual altitude change.
    const stream=clamp(Math.max((-q.y-3)/9,(q.y-125)/16),0,1);
    let speed=top*(this.boosting?1.48:1)*(this.slip>0?1.22:1)*(1+.22*stream);
    const direction=auto ? 1 : this.boosting?1:throttle<0?throttle*.48:throttle;
    speed*=direction;
    let vx=-s*speed,vz=-c*speed,vy=lift*rise;
    const drift=stability*(assist ? 0.52:1)*(touching||this.departure!=null&&!direction?0:1);
    vx+=this.wind.x*drift;
    vz+=this.wind.z*drift;
    const recharge=9+Math.min(1,horizontal/15)*(tailwind*2+stream*13);
    this.energy=clamp(this.energy+(this.boosting?-21*(gear.includes(5) ? 0.6:1):recharge)*dt,0,100);
    if(this.energy===0) this.depleted=true;

    if (magnet) {
      const speed=Math.min(auto ? 0.85*top:12, distance*1.9);
      vx=(pad.x-q.x)*speed/Math.max(distance,.001);
      vz=(padZ(pad)-q.z)*speed/Math.max(distance,.001);
      if (distance<6) vy=clamp((pad.y+base-q.y)*1.8,-rise,rise);
    }
    if (assist && !lift && (!magnet||distance>=6) && !brake &&
        (auto || Math.abs(direction)>.05 || horizontal>2)) {
      // Sweep forward and climb before arriving at a high cliff or tower.
      // When too close to climb, brake horizontally until above its roof.
      const aim=Math.hypot(vx,vz);
      const ux=aim>.1?vx/aim:-s, uz=aim>.1?vz/aim:-c;
      const reach=auto?Math.min(destination,112):Math.max(20,aim*1.8);
      let desired=auto ? Math.max(q.y, target.y+base+12) : q.y;
      let allowed=aim;
      const avoid=(b,r,top,margin)=>{
        const dx=b.x-q.x,dz=b.z-q.z;
        const along=dx*ux+dz*uz,side=dx*uz-dz*ux;
        if(Math.abs(side)>r||along < -r||along>reach+r) return;
        const entry=along-Math.sqrt(Math.max(0,r*r-side*side));
        if(entry>reach || entry<0 && along<0 && dx*dx+dz*dz>r*r) return;
        desired=Math.max(desired,top+margin);
        if (q.y<top+.4) allowed=Math.min(allowed,Math.max(0,entry-.35)*1.55);
      };
      for(const a of this.islands) {
        if (Math.abs(q.x-a.x)>reach+a.r+12 || Math.abs(q.z-a.z)>reach+a.r+12) continue;
        avoid(a,a.r+BODY+1,a.y+base,auto?12:9);
        for(const b of a.obstacles||[]) avoid(b,b.r+BODY+1,b.y+base,4);
      }
      if(aim>0) {vx*=allowed/aim;vz*=allowed/aim;}
      vy=clamp((desired-q.y)*2,-rise,rise);
    }
    if(brake) {
      vx=vz=0;
      this.energy=Math.max(0,this.energy-horizontal*dt*.19);
    }
    if(gear.includes(7) && vy< -6 && !auto) vy*=.5;
    const k=brake || magnet && distance<14 ?
      (this.energy>0?8:5)*(1+.09*(l[2]-1)) :
      response*(1+engine*.055)*(auto?1.8:1);
    v.x=mix(v.x,vx,k,dt);
    v.z=mix(v.z,vz,k,dt);
    v.y=mix(v.y,vy,5.8-mass*1.4,dt);
    const prevY=q.y;
    q.addScaledVector(v,dt);
    this.bounds.clampPoint(q,q);
    const hit=this.collide(dt,base,prevY,gear);
    const side=(v.x-oldX)*c-(v.z-oldZ)*s;
    const forward=-(v.x-oldX)*s-(v.z-oldZ)*c;
    this.pitch=mix(this.pitch,.018*v.y-.11*forward,4,dt);
    this.roll=mix(this.roll,.18*this.spin*Math.min(1,horizontal/8)-.02*side,5,dt);
    // Driven damped pendulum. Local accelerations make the crate trail turns.
    this.wx+=(-18*this.swingX-3*this.wx)*dt+(sling?-forward*.056*stability:0);
    this.wz+=(-18*this.swingZ-3*this.wz)*dt+(sling?-side*.056*stability:0);
    this.swingX=clamp(this.swingX+this.wx*dt,-.72,.72);
    this.swingZ=clamp(this.swingZ+this.wz*dt,-.72,.72);
    return hit;
  }

  collide(dt,base,prevY,gear) {
    const {pos:q,vel:v}=this;
    let impact=0, dock=null;
    this.cooldown=Math.max(0,this.cooldown-dt);
    const cylinder=(b,r,ceiling)=>{
      const dx=q.x-b.x,dz=q.z-b.z;
      if (dx*dx+dz*dz>=r*r || q.y>ceiling) return;
      if (prevY>=ceiling-.35 || (b.r>15 && dx*dx+dz*dz<(r-BODY)**2)) {
        impact=Math.max(impact,-v.y);
        q.y=ceiling;
        v.y=Math.max(0,v.y);
      } else {
        const d=Math.hypot(dx,dz);
        const nx=d?dx/d:1,nz=d?dz/d:0;
        const into=Math.max(0,-nx*v.x-nz*v.z);
        impact=Math.max(impact,into);
        q.x=b.x+nx*(r+.01);q.z=b.z+nz*(r+.01);
        v.x+=into*nx*1.13;v.z+=into*nz*1.13;
      }
    };
    for(const a of this.islands) {
      if(Math.abs(q.x-a.x)>a.r+10||Math.abs(q.z-a.z)>a.r+10) continue;
      const d=dist(q,a), altitude=q.y-a.y-base;
      if(d<7.2 && altitude<1 && altitude> -1 && this.departure!==a.id) {
        const speed=Math.hypot(v.x,v.z);
        if(speed<8 && v.y<1.2) {
          dock=a.id;
          if(this.dock!==dock) {
            const penalty=d*.65+speed*.62+Math.max(0,-v.y)*.55+
              Math.hypot(this.swingX,this.swingZ)*6;
            this.grade=penalty<2.3?3:penalty<5?2:penalty<7.5?1:0;
            impact=Math.max(impact,-v.y);
          }
          q.y=a.y+base;
          v.y=0;
        }
      }
      cylinder(a,a.r+BODY,a.y+base);
      for(const b of a.obstacles||[]) cylinder(b,b.r+BODY,b.y+base);
    }
    this.dock=dock;
    if(impact>5 && !this.cooldown) {
      this.cooldown=.7;
      return Math.round((impact-4)*(gear.includes(2) ? 0.55:1.1));
    }
    return 0;
  }

  passRing(dt,magnet) {
    this.slip=Math.max(0,this.slip-dt);
    this.chainTime=Math.max(0,this.chainTime-dt);
    if(!this.chainTime) this.chain=0;
    for (const [r,t] of this.recent) {
      if(t<=dt) this.recent.delete(r);
      else this.recent.set(r,t-dt);
    }
    for(const r of this.rings) {
      const dx=this.pos.x-r.x,dz=this.pos.z-r.z,dy=this.pos.y+3-r.y;
      if(Math.abs(dx)>10||Math.abs(dz)>10||Math.abs(dy)>10||this.recent.has(r)) continue;
      const c=Math.cos(r.yaw),s=Math.sin(r.yaw);
      const across=dx*s+dz*c, rate=this.vel.x*s+this.vel.z*c;
      if(Math.abs(rate)<1 || across*(across-rate*dt)>0) continue;
      const offset=Math.hypot(dx*c-dz*s,dy);
      if(offset>(magnet?9.5:7)) continue;
      this.recent.set(r,6);
      this.chain++;
      this.chainTime=4.5;
      this.slip=offset>=5 && offset<=7?2.2:1.45;
      this.energy=Math.min(100,this.energy+16+Math.min(6,this.chain)*3);
      return true;
    }
    return false;
  }

  camera(camera,view,dx=0,dy=0,dt=1/60) {
    const q=this.pos;
    const orbit=view===3;
    if(orbit) {
      this.orbit=wrap(this.orbit-.006*dx);
      this.elevation=clamp(this.elevation+.006*dy,-.2,1.48);
    } else {
      this.orbit=mix(this.orbit-.006*dx,0,dx?0:2.3,dt);
      this.elevation=clamp(mix(this.elevation+.006*dy,.28,dy?0:2.3,dt),-.15,1.35);
    }
    const angle=this.yaw+this.orbit;
    const tilt=view===2?1.30:this.elevation;
    const radius=(view===1?39:view===2?32:orbit?17:this.boosting?25:21)*
      clamp(.85/Math.max(.25,camera.aspect),1,1.6);
    const sx=Math.sin(angle),cz=Math.cos(angle);
    const target=orbit||view===2?0:5;
    const aimX=q.x-sx*target,aimZ=q.z-cz*target;
    const aimY=q.y+(orbit?2.9:3.8)+clamp(this.vel.y*.18,-1.8,2);
    const x=q.x+sx*radius*Math.cos(tilt),z=q.z+cz*radius*Math.cos(tilt);
    const y=q.y+3+radius*Math.sin(tilt);
    if(this.snapCamera) {
      this.eye.set(x,y,z);
      this.look.set(aimX,aimY,aimZ);
      this.snapCamera=false;
    } else {
      const k=orbit?14:9;
      this.eye.set(mix(this.eye.x,x,k,dt),mix(this.eye.y,y,k,dt),mix(this.eye.z,z,k,dt));
      this.look.set(mix(this.look.x,aimX,14,dt),mix(this.look.y,aimY,14,dt),mix(this.look.z,aimZ,14,dt));
    }
    camera.position.copy(this.eye);
    // Shorten a blocked boom rather than looking through a cliff or tower.
    const ax=this.eye.x-q.x,az=this.eye.z-q.z,ay=this.eye.y-(q.y+3);
    const h=Math.hypot(ax,az);
    let free=h;
    const clip=(b,r)=>{
      const bx=b.x-q.x,bz=b.z-q.z;
      const side=(bx*az-bz*ax)/h;
      if(Math.abs(side)>=r) return;
      const along=(bx*ax+bz*az)/h;
      const edge=along-Math.sqrt(Math.max(0,r*r-side*side));
      if(along<0||edge>=free||q.y+3+ay*Math.max(0,edge)/h>b.y+1) return;
      free=Math.max(0,edge-.4);
    };
    if(h>.1) for(const a of this.islands) {
      if(Math.abs(a.x-q.x)>a.r+h+6||Math.abs(a.z-q.z)>a.r+h+6) continue;
      clip(a,a.r+1);
      for(const b of a.obstacles||[]) clip(b,b.r+1);
    }
    // Retract immediately, extend gradually so a roofline cannot cause a camera snap.
    const clearance=h>.1 ? free/h : 1;
    this.boomFraction=Math.min(clearance,mix(this.boomFraction,1,6,dt));
    if(this.boomFraction<.999) {
      const u=this.boomFraction;
      camera.position.set(q.x+ax*u,q.y+3+ay+h*Math.sqrt(1-u*u)*.7,q.z+az*u);
    }
    camera.lookAt(this.look);
  }
}
