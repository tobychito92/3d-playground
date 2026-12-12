import {RaceSimulation,buildTrack,buildRacerConfigs,DRIVER_PROFILES,COURSE_LIST,season} from './model.js';
import {settings} from './handling.js';
import {unpack} from './drive.js';
export const ids=DRIVER_PROFILES.map(d=>d.id),courses=COURSE_LIST.map(c=>c.id);
const silent=new Proxy({},{get:()=>()=>{}});
const all=new Map();
function track(id){
 if(!courses.includes(id))throw Error('course');
 if(!all.has(id))all.set(id,buildTrack(id));
 return all.get(id);
}
export function startMatch(room){
 const sim=new RaceSimulation(track(room.course),silent,'server',{},true,false,room.players[0].driver);
 sim.host=true;sim.double=room.rule==='double';sim.commands=[];
 sim.startRace();sim.state.racers.length=room.players.length;
 sim.state.countdownTimer=4.2;
 if(room.rule==='clean')sim.state.itemBoxes=[];
 for(const [i,r] of sim.state.racers.entries()){
   const p=room.players[i];
   r.config={...buildRacerConfigs(p.driver)[0],id:i,isPlayer:false};
   const off=-14-Math.floor(i/2)*3.8;
   r.s=sim.track.length+off;r.totalDist=off;r.lateral=i%2?-2.1:2.1;
   r.pos=sim.track.at(r.s,r.lateral);r.prevPos={...r.pos};r.prevS=r.s;
 }
 room.sim=sim;room.frame=0;
}
export function stepMatch(room,now){
 const sim=room.sim;
 if(!sim||room.ended)return;
 const limit=Math.min(room.frame+15,Math.floor((now-room.start)*.06));
 while(room.frame<limit){
   sim.commands=room.players.map(p=>{
     const packet=unpack(now-p.last<1300?p.keys:512+100);
     // Pressure buttons fire once per submitted command, even during a slow poll.
     p.keys&=8191;
     return packet;
   });
   sim.step(1/60,null);room.frame++;
   const s=sim.state;
   if(s.racers.some(r=>r.finished)&&!room.first)room.first=now;
   if(s.racers.every(r=>r.finished)||now-room.first>45000||s.raceTime>=300){
     room.ended=true;return;
   }
 }
}
const keys='tow gasLock launch airPitch trick hop wobble spring surface foamBumperTimer s speed lateral yaw pitch roll bodyPitch lateralVel headingOffset wheelSpin wheelSteerAngle steerVisual lap totalDist rank finished finishTime drifting driftDir driftSlip driftCharge spinoutTimer shieldTimer boostTimer driftBoostTimer draftTimer hitFlashTimer air item itemCharges itemRouletteTimer reserve gas slip onDockCut brakeAmount earSway bouncePhase'.split(' ');
const round=x=>typeof x==='number'?Math.round(x*1000)/1000:x;
export function statePacket(room){
 const s=room.sim.state;
 return {time:s.time,raceTime:s.raceTime,count:s.countdownTimer,ended:room.ended,
 racers:s.racers.map(r=>({pos:r.pos,...Object.fromEntries(keys.map(k=>[k,round(r[k])]))})),
 boxes:s.itemBoxes.map(x=>+x.active).join(''),traps:s.traps,gates:s.speedGates,pulses:s.pulseRings};
}
// Time trial uploads carry input only. The server creates all ghost coordinates.
export function verify(course,driver,proof){
 if(!ids.includes(driver)||!proof||!Array.isArray(proof.inputs)||proof.inputs.length>18000||
 ![0,1,2].includes(proof.tyre)||![0,1,2].includes(proof.assist)||![.72,1,1.36].includes(proof.recovery))throw Error('proof');
 const prev={...settings},oldMode=season.mode;
 try{
   Object.assign(settings,{assist:proof.assist,tyre:proof.tyre,recovery:proof.recovery});
   const sim=new RaceSimulation(track(course),silent,'server',{},true,!!proof.auto,driver);
   season.mode='time';sim.startRace();const s=sim.state,p=s.racers[0];s.racers.length=1;s.itemBoxes=[];
   const sample=(d)=>[d===1?p.finishTime:s.raceTime,d,...[p.pos.x,p.pos.y,p.pos.z,p.yaw].map(round)];
   const frames=[sample(0)];let progress=0,steps=0;
   for(const pair of proof.inputs){
     if(!Array.isArray(pair))throw Error();
     const [n,count]=pair;
     if(!Number.isInteger(n)||n<0||n>=32768||(n&255)>200||!Number.isInteger(count)||count<1||(steps+=count)>18200)throw Error();
     const input=unpack(n);
     for(let j=0;j<count;j++){
       sim.step(1/60,input);
       progress=Math.max(progress,Math.min(.999,p.totalDist/(sim.track.length*3)));
       if(p.finished){
         frames.push(sample(1));
         if(s.raceTime>300)throw Error();
         return {course,time:p.finishTime,frames};
       }
       if(s.raceTime-frames.at(-1)[0]>.145)frames.push(sample(progress));
     }
   }
   throw Error('incomplete');
 }finally{Object.assign(settings,prev);season.mode=oldMode}
}
