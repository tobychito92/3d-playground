import {readFileSync, statSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
const read = p => readFileSync(new URL('../'+p, import.meta.url), 'utf8');
test('the portfolio links to the canonical arcade v16 game', () => {
  const home = read('index.html');
  assert.equal((home.match(/class="game-tile"/g) || []).length, 11);
  assert.match(home, /id="game-soda-bay-racers"><a class="card" href="\.\/soda-bay-racers\/\?v=16"/);
  assert.ok(statSync(new URL('../previews/soda-bay-racers.webp', import.meta.url)).size > 5000);
  const html = read('soda-bay-racers/index.html');
  assert.match(html, /<title>汽水灣飛車 · Soda Bay Racers<\/title>/);
  assert.equal(JSON.parse(html.match(/<script type="importmap">([^<]+)<\/script>/)[1]).imports.three, '../vendor/three/build/three.module.js');
  assert.match(html, /src="v16\/runtime\.js(?:\?rev=[\w-]+)?"/);
  assert.doesNotMatch(html, /cdn\.jsdelivr|www\.gstatic\.com/);
  assert.doesNotMatch(html, /noindex/);
  const runtime = read('soda-bay-racers/v16/runtime.js');
  assert.match(runtime, /v16<\/div>/);
  for (const file of ['handling.js','tour.js','districts.js']) {
    assert.ok(runtime.includes('./'+file));
    assert.ok(read('soda-bay-racers/v16/'+file).length);
  }
  assert.match(read('soda-bay-racers/v11.html'), /src="v11\/runtime\.js"/);
  // Existing bookmarks and cached releases remain playable.
  const bundle = read('soda-bay-racers/dist/bundle.v5.js');
  assert.equal(bundle, read('soda-bay-racers/v5-preview/dist/bundle.js'));
  const legacy = read('soda-bay-racers/dist/bundle.js');
  assert.ok(legacy.includes('v4</div>'), 'keep cached v4 pages working');
  assert.match(read('soda-bay-racers/v5-preview/index.html'), /src="dist\/bundle\.js"/);
  for (const word of ['SODA BAY RACERS', 'v5</div>', 'Change touch steering', 'SUPER POP!', 'SHORTCUT', 'Fizz Skyway', 'Crystal Quarry', 'Rainspill Run', 'Steamworks Sprint', 'Windmill Causeway', 'Dou-Dou', 'Recarb', 'Ginger Pulse']) assert.ok(bundle.includes(word), word);
  assert.doesNotMatch(bundle, /sourceMappingURL=data:/);
});

test('a scrape slides without a bounce, a real impact rebounds once', async () => {
  const {wall} = await import('../soda-bay-racers/v16/handling.js');
  const kart = {speed:35,lateral:7,lateralVel:.1,headingOffset:0,
    config:{stats:{massMult:1}},shieldTimer:0,foamBumperTimer:0};
  wall({},kart,-6,6,1/60);
  assert.equal(kart.lateralVel,0);
  assert.ok(kart.speed>34);
  Object.assign(kart,{contact:0,lateral:7,lateralVel:9});
  wall({},kart,-6,6,1/60);
  assert.ok(kart.lateralVel<0 && kart.speed<32);
  const after=kart.speed;
  Object.assign(kart,{lateral:7,lateralVel:9});
  wall({},kart,-6,6,1/60);
  assert.ok(kart.speed>after*.99);
});

import {RaceSimulation,buildTrack,COURSE_LIST} from '../soda-bay-racers/v16/model.js';
import {ids,verify,startMatch,stepMatch,statePacket} from '../soda-bay-racers/v16/referee.mjs';
import {available,objective} from '../soda-bay-racers/v16/career.js';
const solo = course=>{
  const sim=new RaceSimulation(buildTrack(course),new Proxy({},{get:()=>()=>{}}),'test',{},true,true);
  sim.startRace();
  sim.state.racers.length=1;
  sim.state.itemBoxes=[];
  return sim;
};
const straight={steerAxis:0};
test('paused steam, kart and race clocks stay fixed',()=>{
  const sim=solo('steamworks_sprint');
  for(let i=0;i<310;i++)sim.step(1/60,straight);
  sim.togglePause();
  const before=JSON.stringify(sim.state);
  for(let i=0;i<180;i++)sim.step(1/60,straight);
  assert.equal(JSON.stringify(sim.state),before);
  sim.togglePause();
  assert.equal(sim.state.screen,'playing');
});
test('both directions have two separate shortcuts and coasting never commits to one',()=>{
  for(const {id} of COURSE_LIST)for(const reverse of [true,false]){
    const t=buildTrack(id,reverse);
    assert.equal(t.links.length,2,id);
    const [a,b]=t.links;
    assert.ok(a.sEnd<b.sStart||b.sEnd<a.sStart);
    assert.ok(t.hazards.list.length);
  }
  const sim=solo('neon_pier'),p=sim.state.racers[0];
  for(let i=0;i<12000&&!p.finished;i++)sim.step(1/60,straight);
  assert.ok(p.finished);
  assert.equal(p.cuts||0,0);
  assert.equal(p.wheels16.length,4);
});
test('all 60 stages unlock progressively, including two-star rival branches',()=>{
  const log={stages:{}};
  for(let n=0;n<60;n++){
    assert.equal(available(n,log),true);
    assert.equal(objective(n).tasks.length,3);
    if(n%6===5){
      log.stages[n-2]=1;
      assert.equal(available(n,log),false);
    }
    log.stages[n]=7;
  }
  assert.equal(available(60,log),false);
});
test('referee validates input and computes its own time and path',()=>{
  const proof={inputs:[[100,10500]],assist:1,tyre:0,recovery:1,auto:true,time:1};
  const result=verify('neon_pier',ids[0],proof);
  assert.ok(result.time>30);
  assert.equal(result.frames.at(-1)[1],1);
  assert.throws(()=>verify('neon_pier',ids[0],{...proof,inputs:[[100,10]]}),/incomplete/);
});
test('six live players finish under server control with distinct ranks',()=>{
  const room={players:ids.map(driver=>({driver,keys:356})),course:'soda_bay',start:0,rule:'double'};
  startMatch(room);
  for(let n=1;n<=1200&&!room.ended;n++){
    const now=n*150;
    for(const p of room.players)p.last=now;
    stepMatch(room,now);
  }
  const pkt=statePacket(room);
  assert.ok(pkt.ended);
  assert.ok(pkt.racers.every(p=>p.finished&&Number.isFinite(p.pos.x)&&p.finishTime>0));
  assert.deepEqual(pkt.racers.map(p=>p.rank).sort(),[1,2,3,4,5,6]);
});
