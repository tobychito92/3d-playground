import test from 'node:test';
import assert from 'node:assert/strict';
import { roomCode, normalizeCode, roomCrypto, scrubAction, scrubFrames, FrameLog, TICKS_PER_FRAME, aimLaunchAngle } from './duel-online-core.mjs';

test('invitation is pasteable; the relay never receives the invitation itself', async()=>{
 const code=roomCode();
 assert.match(code,/^[0-9A-HJKMNP-TV-Z]{20}$/);
 assert.equal(normalizeCode(' '+code.match(/.{4}/g).join('-').toLowerCase()+' '),code);
 assert.equal(normalizeCode('invalid'),null);
 const a=await roomCrypto(code), b=await roomCrypto(code), c=await roomCrypto(roomCode());
 assert.equal(a.topic,b.topic);
 assert.ok(!a.topic.includes(code));
 const sample={from:'ABCDEFGHIJKLM',kind:'ping',data:15};
 const sealed=await a.seal(sample);
 assert.deepEqual(await b.open(sealed),sample);
 assert.equal(await c.open(sealed),null);
 assert.equal(await b.open({...sealed, body:sealed.body.slice(0,-4)+'AAAA'}),null);
 assert.equal(await b.open({iv:'broken',body:'fake'}),null);
});

test('input boundary accepts only finite and bounded fire/dispatch intent',()=>{
 assert.deepEqual(scrubAction(['f',0,.9]),['f',0,.9]);
 assert.deepEqual(scrubAction(['s',7,4]),['s',7,4]);
 for(const v of [null,['f',Infinity,1],['f',0,99],['s',8,4],['s',1,5],['s',0.5,2],['score',5],['f',0,.9,0]])assert.equal(scrubAction(v),null,String(v));
 assert.ok(aimLaunchAngle(-3,0,8)<0);
 assert.ok(aimLaunchAngle(3,0,8)>0);
});

test('frame log starts at zero, fills gaps and never rewinds a tick',()=>{
 const l=new FrameLog(), batch=(n,actions=[])=>[n,actions];
 assert.equal(l.accept(batch(2)),true);
 assert.equal(l.accept(batch(2)),false);
 assert.equal(l.read(),null);
 assert.equal(l.accept(batch(0,[[1,'f',.2,.9]])),true);
 assert.deepEqual(l.read(),batch(0,[[1,'f',.2,.9]]));
 assert.equal(l.read(),null);
 assert.equal(l.accept(batch(1)),true);
 assert.deepEqual(l.read(),batch(1));
 assert.deepEqual(l.read(),batch(2));
 assert.equal(l.accept(batch(1)),false);
 assert.ok(TICKS_PER_FRAME>0);
 assert.equal(scrubFrames([batch(2),batch(1)]),null);
 assert.equal(scrubFrames([batch(3,[[2,'s',0,0]])]),null);
 assert.deepEqual(scrubFrames([batch(4),batch(5,[[0,'s',1,3]])]),[batch(4),batch(5,[[0,'s',1,3]])]);
});

test('ordered command replay recovers missing frames and ends with the same five-heart result',async()=>{
 const {registerHooks}=await import('node:module');
 const vendor=new URL('../vendor/three/',import.meta.url);
 const hook=registerHooks({resolve(s,c,next){
  if(s==='three')return {url:new URL('build/three.module.js',vendor).href,shortCircuit:true};
  if(s.startsWith('three/addons/'))return {url:new URL('examples/jsm/'+s.slice(13),vendor).href,shortCircuit:true};
  return next(s,c);
 }});
 try{
  const {DuelOnlineSession}=await import('./duel-online-session.mjs');
  const {createDuel}=await import('./duel-core.mjs');
  let a,b,hostTicks=0;
  const make=()=>{
   let match;
   return new DuelOnlineSession({match:()=>match,newRound:()=>{match=createDuel({mode:'online'});},change(){}});
  };
  a=make();b=make();
  const guestReceive=(kind,data)=>{
   if(kind==='frames'&&hostTicks>120&&hostTicks<168)return; // a real six-frame gap
   b.packet(kind,data);
  };
  a.room={host:true,ready:true,send:guestReceive};
  b.room={host:false,ready:true,send:(kind,data)=>a.packet(kind,data)};
  assert.equal(a.start(),true);
  for(;hostTicks<9500&&!b.cb.match().ended;hostTicks++){
   if(hostTicks%90===0)a.input(['s',0,hostTicks/90%5]);
   if(hostTicks===10||hostTicks===300)b.input(['f',.05,.88]);
   if(hostTicks===240){
    assert.ok(b.frames.next<a.frames.length);
    // A bounded catch-up packet, as sent in response to a real sync request.
    a.sendFrames(b.frames.next);
   }
   if(a.cb.match().ended)a.poll();else a.step();
   for(let j=0;j<(b.catchup?3:1);j++)b.step();
  }
  assert.ok(a.cb.match().ended&&b.cb.match().ended);
  assert.equal(a.cb.match().winner,b.cb.match().winner);
  assert.deepEqual(a.cb.match().sides.map(s=>[s.sim.lives,s.gold]),b.cb.match().sides.map(s=>[s.sim.lives,s.gold]));
  assert.equal(a.cb.match().elapsed,b.cb.match().elapsed);
  assert.equal(a.start(),true);
  assert.equal(b.round,2);
  assert.ok(b.cb.match().sides.every(s=>s.sim.lives===5));
 }finally{hook.deregister();}
});
