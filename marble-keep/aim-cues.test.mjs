import {test} from 'node:test';
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';

const vendor=new URL('../vendor/three/',import.meta.url);
registerHooks({resolve(s,c,next){
  if(s==='three')return {url:new URL('build/three.module.js',vendor).href,shortCircuit:true};
  if(s.startsWith('three/addons/'))return {url:new URL('examples/jsm/'+s.slice(13),vendor).href,shortCircuit:true};
  return next(s,c);
}});
const {PinballSim}=await import('./game.mjs');
const cb={onSound(){},onSpark(){},onFloatingCue(){},onHudDirty(){},onScreenChange(){}};
const create=kind=>{
  const s=new PinballSim(cb);s.startNewChapter(0);
  s.devices=kind?[{id:41,kind,col:2,row:3,rotation:0,pulse:0,slidePhase:0}]:[];
  return s;
};
const aim=(s,enabled,dirX=0,dirZ=-1,power=1)=>s.computeAimTrajectory(dirX,dirZ,power,1,enabled);
const cues=s=>s.aimCaches.get(1).cues;
const state=s=>structuredClone({
  checkpoint:s.snapshotCheckpoint(), time:s.time,waveTime:s.waveTime,score:s.score,lives:s.lives,
  recharge:s.charge,cooldown:s.launchCooldown,nextId:s.nextMarbleId,available:s.availableMarbles,
  devices:s.devices,fields:s.fieldEffects,wall:s.walls,runRanks:s.runRanks,profile:s.profile,marbles:s.marbles
});

test('same trajectory with or without optional campaign device cue; never labels a bank at a wall',()=>{
  const s=create('ramp'),before=state(s);
  const bare=aim(s,false);
  assert.equal(cues(s),null);
  const cued=aim(s,true);
  assert.deepEqual(cued,bare);assert.ok(cued.some(p=>p.y>.95),'the native ramp hops');
  assert.equal(cues(s).device.deviceId,41);
  assert.equal(cues(s).lava,null);
  assert.ok(cues(s).device.z>0&&Number.isFinite(cues(s).device.y));
  assert.deepEqual(state(s),before,'preview cannot change recorded device, progress or ball state');
  assert.equal(aim(s,true),cued,'the native cache is reused');
  aim(s,false);assert.equal(cues(s),null,'turning off clears old cues from cached output');
  const wall=create();
  const preview=aim(wall,true,.48,-1);
  assert.ok(preview.some(p=>p.bank),'a real wall still has its old bank distinction');
  assert.deepEqual(cues(wall),{device:null,lava:null});
});

test('lava overlay marks the actual native endpoint only; hot lava and ranked Ember are not false melts',()=>{
  const s=create('lava');
  const bare=aim(s,false),marked=aim(s,true);
  assert.deepEqual(marked,bare);
  const last=marked.at(-1);
  assert.equal(last.end,'lava');
  assert.deepEqual(cues(s),{device:null,lava:{x:last.x,y:last.y,z:last.z}});
  assert.equal(s.devices[0].hotUntil,undefined);
  s.devices[0].hotUntil=s.time+5;
  assert.ok(!aim(s,true).some(p=>p.end==='lava'));
  assert.equal(cues(s).lava,null);
  const ember=create('lava');
  ember.runRanks.ember=2;ember.elementStock.ember=1;assert.ok(ember.setElement("ember"));
  assert.ok(!aim(ember,true).some(p=>p.end==='lava'));
  assert.equal(cues(ember).lava,null);
});

test('same actual next shots, score, hearts and progression with device/lava cues off and on',()=>{
  for(const kind of ['ramp','lava']){
    const a=create(kind),b=create(kind);
    a.seed=b.seed=19753;
    assert.deepEqual(aim(a,false),aim(b,true));
    for(let i=0;i<90;i++){
      if(i===0||i===43){assert.equal(a.launchMarble(0,-1,1),b.launchMarble(0,-1,1));}
      a.step(1/60);b.step(1/60);
      assert.deepEqual(state(a),state(b),kind+'/'+i);
    }
  }
});

test('competitive, daily, co-op and special runs never get campaign marks',()=>{
  for(const mode of ['coop','daily','rush','endless','sandbox']){
    const s=create('lava');s.mode=mode;
    const bare=aim(s,false);
    assert.deepEqual(aim(s,true),bare);
    assert.equal(cues(s),null,mode);
  }
  const s=create('ramp');s.duelMode=true;
  assert.deepEqual(aim(s,true),aim(s,false));
  assert.equal(cues(s),null);
});
