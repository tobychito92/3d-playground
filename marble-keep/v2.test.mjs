import { test } from 'node:test';
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
const vendor=new URL('../vendor/three/',import.meta.url);
registerHooks({resolve(s,c,next){if(s==='three')return {url:new URL('build/three.module.js',vendor).href,shortCircuit:true};if(s.startsWith('three/addons/'))return {url:new URL('examples/jsm/'+s.slice(13),vendor).href,shortCircuit:true};return next(s,c);}});
const {PinballSim}=await import('./game.mjs');
const cb={onSound(){},onSpark(){},onFloatingCue(){},onHudDirty(){},onScreenChange(){}};
const mk=(i=0)=>{const s=new PinballSim(cb);s.startNewChapter(i);return s;};
const ticks=(s,n)=>{for(let i=0;i<n;i++)s.step(1/60)};
test('shared trajectory accurately predicts a ramp without changing the board',()=>{
 const s=mk();s.enemies=[];s.spawnCursor=0;s.devices=[{id:1,kind:'ramp',col:2,row:3,rotation:0,pulse:0,slidePhase:0}];
 const pts=s.computeAimTrajectory(0,-1,1);assert.ok(pts.some(p=>p.y>.95));assert.equal(s.devices[0].pulse,0);
 s.launchMarble(0,-1,1);let first=0;for(let i=1;i<110;i++){ticks(s,1);if(s.marbles[0]?.hopY>.65){first=i;break;}}
 assert.ok(first>0);const p=pts.find(p=>p.frame>=first);assert.ok(Math.abs(p.z-s.marbles[0].z)<1.0);
});
test('lava defaults to an outside tile; lost shot costs no heart and overheats the vat',()=>{
 const s=mk();assert.ok([0,4].includes(s.findFirstValidTile('lava',0).col));
 s.devices=[{id:1,kind:'lava',col:2,row:3,rotation:0,pulse:0,slidePhase:0}];
 s.launchMarble(0,-1,1);ticks(s,30);assert.equal(s.lives,5);assert.ok(s.devices[0].hotUntil>s.time);assert.ok(!s.marbles.length);
});
test('20 unique world mechanics, stable daily, and deep endless near spawns',async()=>{
 const m=await import('./v2-rules.mjs');
 assert.equal(new Set(m.WORLDS.map(w=>w.id)).size,20);
 const a=m.dailySpec('2026-12-13'),b=m.dailySpec('2026-12-13'),c=m.dailySpec('2026-12-14');assert.deepEqual(a,b);assert.notEqual(a.seed,c.seed);
 const s=mk();s.startMode('endless');s.loadStage(943);assert.ok(s.activeStage.spawns.length>0);assert.ok(s.activeStage.spawns.every(p=>Number.isInteger(p.col)&&p.col>=0&&p.col<5));
});
test('phoenix progresses three times before it can die',()=>{
 const s=mk(19);s.loadStage(8);const e=s.enemies.find(e=>e.bossPhase===1);assert.ok(e);
 s.damageEnemy(e,999,0,0);assert.equal(e.bossPhase,2);assert.ok(e.alive);ticks(s,50);
 s.damageEnemy(e,999,0,0);assert.equal(e.bossPhase,3);assert.ok(e.alive);ticks(s,50);
 s.damageEnemy(e,999,0,0);assert.equal(e.alive,false);
});
test('draft upgrades, persists checkpoints, and includes two actual co-op launchers',()=>{
 const s=mk();
 s.enemies.forEach(e=>e.alive=false);s.spawnCursor=s.activeStage.spawns.length;s.step(1/60);
 assert.equal(s.screen,'draft');s.selectDraftCard(0);assert.equal(s.confirmPlacement(),true);
 assert.equal(Object.values(s.runRanks).reduce((a,b)=>a+b,0),1);
 const p=s.snapshotCheckpoint();const restored=mk();assert.ok(restored.restoreCheckpoint(p));assert.equal(restored.stageIndex,1);assert.deepEqual(restored.runRanks,s.runRanks);
 restored.startMode('coop',0);assert.ok(restored.launchCoop(0,-1,.94));assert.equal(restored.marbles[0].owner,2);assert.notEqual(restored.marbles[0].x,0);
});
test('sandbox places and deletes a device without campaign rewards',()=>{
 const s=mk();s.startMode('sandbox');assert.ok(s.editSandbox('portal',2,2,0));assert.equal(s.devices.length,1);
 assert.ok(s.editSandbox('erase',2,0,0));assert.equal(s.devices.length,0);ticks(s,120);assert.equal(s.screen,'playing');
});
test('duel offers distinct CPU rates and dispatches the new units to both real fields',async()=>{
 const {createDuel,DUEL_UNITS}=await import('./duel-core.mjs');
 assert.equal(DUEL_UNITS.length,8);
 const easy=createDuel({difficulty:"scout"}),hard=createDuel({difficulty:"siege"});
 assert.ok(easy.cpuNextShot>hard.cpuNextShot);
 const local=createDuel({mode:"local"});local.elapsed=50;local.sides[0].gold=24;local.sides[1].gold=24;
 assert.ok(local.send(0,4,0));assert.ok(local.send(1,7,4));
 for(let i=0;i<57;i++)local.tick();
 assert.ok(local.sides[1].sim.enemies.some(e=>e.kind===DUEL_UNITS[4].kind&&e.laneCol===0));
 assert.ok(local.sides[0].sim.enemies.some(e=>e.kind===DUEL_UNITS[7].kind&&e.laneCol===4));
});
test('six new advancement paths work in the existing loop; board blueprints round-trip',async()=>{
 const {PATHS,draftReward,readProfile,saveProfile}=await import('./v2-rules.mjs');
 for(const [path,{pair}] of Object.entries(PATHS))assert.equal(draftReward(41,0,5,pair,0,{[path]:4}).path,path);
 const s=mk();const e=s.createEnemy("golem",2,-4);s.enemies=[e];s.runRanks={frost:4,storm:5,void:3,split:5};
 const m=s.createLaunchedMarble(0,-20);m.element="frost";s.effectAfterImpact(m,e);assert.ok(e.elementFreeze>1);
 m.element="void";s.effectAfterImpact(m,e);assert.equal(s.fieldEffects[0].kind,"void");
 m.element="split";s.effectAfterImpact(m,e);assert.equal(s.shardQueue.length,3);
 s.charge=100;assert.ok(s.useUltimate());assert.ok(s.profile.unlocks.has("ultimate"));assert.equal(s.charge,0);
 assert.ok(readProfile(saveProfile(s.profile)).unlocks.has("ultimate"));
 s.startMode('sandbox',8);assert.ok(s.editSandbox('rail',0,2,3));const bp=s.sandboxBlueprint();
 assert.ok(s.restoreSandbox(bp));assert.deepEqual(s.sandboxBlueprint(),bp);
});
test('all eight Boss Rush stages include their own boss and never alter campaign progress',()=>{
 const s=mk();s.startMode('rush');
 const roles=[];
 for(let i=0;i<8;i++){
   s.loadStage(i);const b=s.enemies.find(e=>e.bossStyle);
   assert.ok(b);roles.push(b.bossStyle.role);
 }
 assert.equal(s.stageIndex,7);assert.equal(roles.at(-1),"phoenix");assert.equal(new Set(roles).size,8);
 s.enemies.forEach(e=>e.alive=false);s.spawnCursor=s.activeStage.spawns.length;s.step(1/60);
 assert.equal(s.screen,"victory");assert.equal(s.completedChapters.size,0);assert.ok(s.profile.unlocks.has("rush"));
});
