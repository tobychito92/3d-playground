import {registerHooks} from "node:module";
import assert from 'node:assert/strict';
const vendor=new URL("../../vendor/three/",import.meta.url);
registerHooks({resolve(s,c,next){if(s==="three")return {url:new URL("build/three.module.js",vendor).href,shortCircuit:true};if(s.startsWith("three/addons/"))return {url:new URL("examples/jsm/"+s.slice(13),vendor).href,shortCircuit:true};return next(s,c);}});
const {PinballSim}=await import(process.argv[2]?new URL(process.argv[2],import.meta.url):"../game.mjs");
const policy=process.argv[3]||"fixed";
const picks=[-.34,.34,-.48,.48,0,-.17,.17,.63,-.63];
const cb={onSound(){},onSpark(){},onScreenChange(){},onHudDirty(){},onFloatingCue(){}};
const results=[];
for(let ch=0;ch<20;ch++){
 const s=new PinballSim(cb);s.startNewChapter(ch);let shots=0,t=0;
 for(;t<60*420;t++){
  if(s.screen==="gameover"||s.screen==="victory")break;
  if(s.screen==="draft"){s.selectDraftCard(0);if(!s.confirmPlacement()){if(s.skipDraft)s.skipDraft();else {s.cancelPlacement();s.selectDraftCard(1);if(!s.confirmPlacement())break;}}}
  if(s.availableMarbles&&s.launchCooldown<=0&&s.screen==="playing"){
   let ang=picks[shots%picks.length],target=s.enemies.filter(e=>e.alive).sort((a,b)=>b.z-a.z)[0];
   if(policy==="assisted"&&target){
    ang=Math.atan2(target.x,Math.max(1.2,7.45-target.z-target.speed*.42));
    if(shots%3===2)ang+=shots%2?.31:-.31;
    if(shots%5===2)s.setElement('crit');else if(shots%5===4)s.setElement('storm');
    if(s.charge>=100)s.useUltimate();
   }
   if(s.launchMarble(Math.sin(ang),-Math.cos(ang),.96))shots++;
  }
  s.step(1/60);
 }
 const w=Object.values({world:ch+1,wave:s.stageIndex+1,result:s.screen,hearts:s.lives,shots,seconds:Math.round(t/60)});
 assert.ok(w.every(v=>typeof v!=="number"||Number.isFinite(v)));
 results.push(w);
}
console.log(JSON.stringify({policy,wins:results.filter(r=>r[2]==="victory").length,results}));
