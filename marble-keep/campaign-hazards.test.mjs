import { strict as assert } from "node:assert";
import {campaignHazards, fixturePose, stepCampaignHazards, renderCampaignHazards, disposeCampaignHazards} from "./campaign-hazards.mjs";
import {registerHooks} from "node:module";
const vendor=new URL("../vendor/three/",import.meta.url);
registerHooks({resolve(specifier,context,nextResolve) {
  if(specifier==="three") return {url:new URL("build/three.module.js",vendor).href,shortCircuit:true};
  if(specifier.startsWith("three/addons/")) return {url:new URL("examples/jsm/"+specifier.slice(13),vendor).href,shortCircuit:true};
  return nextResolve(specifier,context);
}});
const THREE=await import("three");
const {PinballSim}=await import("./game.mjs");
const cb={onSound(){},onSpark(){},onHudDirty(){},onScreenChange(){},onFloatingCue(){}};
const stage=(chapter,wave)=>{const sim=new PinballSim(cb);sim.startNewChapter(chapter);if(wave)sim.loadStage(wave);return sim;};
for(let c=0;c<20;c++) for(let w=0;w<9;w++){
  const h=campaignHazards(c,w);
  if(c<10){assert.equal(h.length,0);continue;}
  assert.equal(campaignHazards(c,w),h);
  assert.ok(h.length>=1 && h.length<=3);
  for(const f of h) for(let q=0;q<60;q++){
    const p=fixturePose(f,q/10);
    assert.ok(Math.abs(p.x)<4.5 && p.z>-8.9 && p.z<3);
    if(f.kind==='baffle')assert.ok(Math.abs(p.x)+f.length/2<5.95);
  }
}
assert(campaignHazards(10,0).some(f=>f.kind==="baffle"));
assert(campaignHazards(11,0).some(f=>f.kind==="vortex"));
assert(campaignHazards(13,8).length===3);
const me=(x,z,vx=0,vz=0,hopY=0)=>({x,z,vx,vz,hopY,radius:.38});
{
 const sim=stage(10,0),f=campaignHazards(10,0)[0], pose=fixturePose(f,1.28);
 const m=me(pose.x,pose.z+.43,0,-12);
 stepCampaignHazards(sim,m,1/180,1.28);
 assert(m.vz>4,"moving baffle reflects a falling pearl");
 assert.notEqual(fixturePose(f,2.00).x,pose.x,"baffle moves in simulation time");
 const a=me(pose.x,pose.z+.43,0,-12,.42);
 stepCampaignHazards(sim,a,1/180,1.28);
 assert.equal(a.vz,-12,"jump crosses fixture");
 sim.duelMode=true;
 const b=me(pose.x,pose.z+.43,0,-12);
 stepCampaignHazards(sim,b,1/180,1.28);
 assert.equal(b.vz,-12,"no effects in versus");
}
{
 const sim=stage(11,0),f=campaignHazards(11,0)[0], pose=fixturePose(f,1);
 let m=me(pose.x+.9,pose.z);
 stepCampaignHazards(sim,m,1/180,1);
 assert(m.vx<0 && m.vz!==0,"vortex attracts and bends a rolling pearl");
 m=me(pose.x+.1,pose.z+.1);
 stepCampaignHazards(sim,m,1/180,1);
 assert(m.vz>=9 && Math.abs(m.vx)>=8,"core releases pearl");
 const v=m.vz;
 stepCampaignHazards(sim,m,1/180,1.1);
 assert.equal(m.vz,v,"exit does not repeatedly kick while inside");
}
{
 const group = new THREE.Group(), sim=stage(13,8);
 renderCampaignHazards(THREE,group,sim);
 assert.equal(group.children.length,3);
 const parts=group.children.map(g=>g.children[0]);
 const p=parts.map(c=>[c.position.x,c.position.z]);
 sim.waveTime=1;
 renderCampaignHazards(THREE,group,sim);
 assert(parts.some((c,i)=>c.position.x!==p[i][0]||c.position.z!==p[i][1]));
 sim.screen="placing";sim.stageIndex=7;
 renderCampaignHazards(THREE,group,sim);
 assert.equal(group.children.length,3);
 sim.duelMode=true;
 renderCampaignHazards(THREE,group,sim);
 assert.equal(group.children.length,0);
 disposeCampaignHazards(group);
}
console.log("PASS: 180 stage layouts, reference PinballSim moving bounce, well attraction and ejection/cooldown, jump and duel isolation, Three fixture pose/update/dispose.");
