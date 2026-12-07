import assert from "node:assert/strict";
import {registerHooks} from "node:module";
import {elementalStock,chainTargets,resonancePartner} from "./elements.mjs";
const three=new URL("../vendor/three/",import.meta.url);
registerHooks({resolve(spec,ctx,next){
 if(spec==="three") return {url:new URL("build/three.module.js",three).href,shortCircuit:true};
 if(spec.startsWith("three/addons/"))return {url:new URL("examples/jsm/"+spec.slice(13),three).href,shortCircuit:true};
 return next(spec,ctx);
}});
const {PinballSim, BOARD}=await import("./game.mjs");
const cues=[], events=[];
const cb={onSound(){},onSpark(e){events.push(e)},onHudDirty(){},onScreenChange(){},onFloatingCue(e){cues.push(e)}};
const fresh=()=>{const sim=new PinballSim(cb);sim.startNewChapter(0);sim.time=1;return sim;};
const target=(s,id,x=0,z=0,armor=0)=>{const e=s.createEnemy("golem",2,z);Object.assign(e,{id,x,z,armor,maxArmor:armor,hp:7,maxHp:7,speed:0});return e;};
const impact=(s,m,enemy)=>{Object.assign(m,{x:enemy.x-.60,z:enemy.z,vx:16,vz:0,hopY:0});s.collideEnemies(m);};
{
 const s=fresh();const stock=elementalStock(0);assert.equal(s.elementStock.ember,stock.ember);
 assert(s.setElement("ember"));assert(s.launchMarble(0,-1,1));
 const m=s.marbles[0];assert.equal(m.element,"ember");assert.equal(s.loadedElement,"plain");assert.equal(s.elementStock.ember,0);
 const e=target(s,1,0,0,4);s.enemies=[e];impact(s,m,e);
 assert.equal(e.armor,3);assert.equal(e.elementBurn,2);
 for(let i=0;i<84;i++)s.stepEnemies(1/60);
 assert.equal(e.armor,1);assert.equal(e.elementBurn,0);
}
{
 const s=fresh(),a=target(s,1),b=target(s,2,1.8),c=target(s,3,4.2),d=target(s,4,7.4);
 s.enemies=[a,b,c,d];
 const m=s.createLaunchedMarble(16,0);m.element="storm";
 impact(s,m,a);assert.equal(b.hp,6);assert.equal(c.hp,7);assert.equal(m.hitCount,1);
 impact(s,m,c);assert.equal(m.hitCount,2);assert.equal(cues.at(-1).text,"×2");
 const j=chainTargets([a,b,c,d],a,2);assert.deepEqual(j.map(x=>x[1].id),[2,3]);
}
{
 const s=fresh(),a=target(s,6,0,0,4);s.enemies=[a];
 const m=s.createLaunchedMarble(16,0);m.element="iron";impact(s,m,a);assert.equal(a.armor,2);
 s.loadStage(2);assert(s.setElement("split"));assert(s.launchMarble(0,-1,1));
 const p=s.marbles[0];s.enemies=[a];impact(s,p,a);assert.equal(s.shardQueue.length,2);
 s.step(1/60);assert.equal(s.activeMarbleCount,1);assert.equal(s.marbles.filter(m=>m.shard).length,2);
 assert(s.shardQueue.length===0);
}
{
 const s=fresh();
 const boost={kind:"wind",col:2,row:4,rotation:0,id:11,pulse:0};
 const ramp={kind:"ramp",col:2,row:3,rotation:0,id:22,pulse:0};
 const tile=(col,row)=>({x:col*2-4,z:row*2-5.5});
 assert.equal(resonancePartner([boost,ramp],boost,tile,r=>[{x:0,z:-1},{x:1,z:0}][r]),ramp);
 s.devices=[boost,ramp];
 const m=s.createLaunchedMarble(0,-20);m.x=0;m.z=2.5;
 s.collideDevices(m,1/180);assert.equal(m.resonanceTarget,22);
 m.z=.5;s.collideDevices(m,1/180);assert.equal(m.vy,13.1);assert(m.resonantUntil>s.time);
 assert.match(cues.at(-1).text,/機關共振|RESONANCE/);
}
{
 const s=fresh(),points=s.computeAimTrajectory(Math.sin(1.22),-Math.cos(1.22),1);
 assert.equal(points.filter(p=>p.bank).length,2);
 assert(points.at(-1).bankNumber===2 && points.length>12);
 s.duelMode=true;assert(!s.setElement("ember"));assert(s.launchMarble(0,-1,1));
 assert.equal(s.marbles.at(-1).element,"plain");
}
console.log("PASS: stock and campaign-only, fire 2 ticks through armor, lightning 1 chain / 2 on resonance, ×2 hit cues, split shards, iron, live boost + ramp linkage, two predicted banks");
