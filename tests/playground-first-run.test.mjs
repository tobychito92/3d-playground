import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

function read(path) { return readFileSync(new URL('../'+path, import.meta.url),'utf8'); }
function extract(source, name, nextMarker) {
  const start=source.indexOf('  '+name+'('), end=source.indexOf('\n  '+nextMarker, start);
  assert(start>=0 && end>start, name);
  return source.slice(start,end);
}

test('starter blaster traps the tutorial target on shot three and chains on shot four', () => {
  const src=read('bubble-squad/dist/bundle.js');
  const enemies=[], sounds=[];
  class Point { constructor(x,y,z){Object.assign(this,{x,y,z});} distanceTo(v){return Math.hypot(this.x-v.x,this.y-v.y,this.z-v.z);} }
  const workshop={id:'workshop',encounters:[{kind:'wave'}]};
  const make=(kind,x,z,y)=>({id:enemies.length,kind,hp:kind==='spinner'?58:kind==='hopper'?66:26, pos:new Point(x,y,z),alive:true, bubbleShell:{}, height:1, trapMeter:0, trappedTimer:0});
  const THREE3={MathUtils:{clamp:(n,a,b)=>Math.max(a,Math.min(b,n))},Vector3:Point};
  const m=new Function('THREE3','tr','return ({'+extract(src,'startEncounter','spawnWaveList')+','+extract(src,'damageEnemy','killEnemy')+'})')(THREE3,()=> '');
  const cfg=src.match(/id: 0,\s*nameKey: "blaster_0",[\s\S]*?damage: (\d+),\s*trapPower: (\d+),\s*popMultiplier: ([\d.]+)/).slice(1).map(Number);
  const game={...m,getArenaMeta:()=>workshop,entities:{clearAll(){},enemies,spawnPopBurst(){},spawnEnemy(...a){const e=make(...a);enemies.push(e);return e;}},
    arena:{getFloorHeightAt:()=>0},mods:{maxHp:100,popDamageMult:1},hp:100,settings:{lang:'en'},hud:{showToast(){},flashHit(){}},
    spawnArenaPickups(){},syncWindowState(){},audio:{play(s){sounds.push(s);}},hitsConfirmed:0,bubblesPopped:0, score:0,
    killEnemy(e){e.alive=false;}};
  game.startEncounter(1);
  assert.equal(enemies.length,5);
  for(let i=0;i<3;i++) game.damageEnemy(enemies[0],...cfg);
  assert.equal(enemies[0].trapMeter,100);
  assert.equal(enemies[0].alive,true);
  assert(sounds.includes('bubble_trap'));
  game.damageEnemy(enemies[0],...cfg);
  assert.equal(game.bubblesPopped,1);
  assert.deepEqual(enemies.map(e=>e.alive),[false,false,false,true,true]);
});
test('magnet key repeats do not re-toggle ferry; release/repress does',()=>{
  const src=read('scrap-kingdom/dist/bundle.js');
  const m=new Function('return ({'+extract(src,'togglePolarityAtConsole','togglePolarity')+','+extract(src,'onKeyDown','onPointerMove').replace(/\n  onKeyUp\(/,',\n  onKeyUp(')+'})')();
  const game={...m,px:106.5,pz:41,harborConsoleMesh:{},screen:'playing',sound:{unlock(){}},keys:new Set(),toggles:0,togglePolarity(){this.toggles++;}};
  const press=(repeat=false)=>game.onKeyDown({code:'Space',key:' ',repeat,preventDefault(){}});
  press();
  for(let i=0;i<80;i++) press(i%2===0);
  assert.equal(game.toggles,1); assert(game.keys.has('Space'));
  game.onKeyUp({code:'Space'});
  press();
  assert.equal(game.toggles,2);
  game.onKeyUp({code:'Space'}); game.px-=5; press();
  assert.equal(game.toggles,2); assert(game.keys.has('Space'));
});
