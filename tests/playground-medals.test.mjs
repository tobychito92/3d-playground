import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {medalGames,readMedals} from '../shared/medals.mjs';
import {finishCareer,initCareer} from '../soda-bay-racers/v16/career.js';
const saves=o=>({getItem:k=>Object.hasOwn(o,k)?JSON.stringify(o[k]):null});
test('new, inaccessible and malformed saves never fake a badge',()=>{
  for(const storage of [{getItem:()=>null},{getItem(){throw Error('blocked')}},{getItem:()=>'{ invalid '}]){
    const r=readMedals(storage);assert.equal(Object.keys(r).length,11);
    assert.ok(Object.values(r).every(v=>v==='locked'));
  }
  const r=readMedals(saves({
    'yuujing_campaign_v3':{levels:{1:{completed:false,bestGrade:'金'}}},
    'scrap_kingdom_best_score_v1':10000,
    'scrap_kingdom_open_world_v3':{completedMissions:['not-real']},
    'cloud_post_save_v1':{runsCompleted:0,bestStars:3},
    'monster_wash_save_v1':{records:{x:{bestScore:10,medal:'none'}}},
    'bubble_squad_records_v1':{bestScore:800},
    'hk_cafe_market_v1':{unlocked:false,best:0},
    'lantern_bastion_completed_stages':{snow_bastion:false},
    'moonlight_mix_save_v1':{totalDrinksServed:1},
    'marblekeep_campaign-v1':{done:[20,-1,'1']},
    'hk_parking_diary_v1':{medals:{x:'none'}}
  }));
  assert.ok(Object.values(r).every(v=>v==='locked'));
});
test('existing records across all ten portals, including zero-based chapter/night',()=>{
  const r=readMedals(saves({
    'yuujing_campaign_v3':{levels:{1:{completed:true,bestGrade:'金'}}},
    'scrap_kingdom_open_world_v3':{completedMissions:['mission_harbor']},
    'cloud_post_save_v1':{runsCompleted:1,bestStars:2},
    'monster_wash_save_v1':{records:{x:{medal:'gold'}}},
    'bubble_squad_records_v1':{arenasCleared:['workshop']},
    'hk_cafe_market_v1':{unlocked:true},
    'lantern_bastion_completed_stages':{plum_pass:true},
    'lantern-bastion:campaign-stars-v1':{plum_pass:3},
    'moonlight_mix_save_v1':{completedShifts:[0]},
    'marblekeep_campaign-v1':{done:[0]},
    'hk_parking_diary_v1':{medals:{x:'gold',y:'bronze'}}
  }));
  assert.equal(Object.values(r).filter(v=>v==='gold').length,4);
  assert.equal(Object.values(r).filter(v=>v==='cleared').length,6);
});
test('real Soda Bay career records unlock a clear and upgrade to gold',()=>{
  const profile={stars:0};
  initCareer(profile);
  const race={courseId:'soda-bay',racers:[{},{}],playerFinishTime:90};
  const player={finished:false,rank:3,totalDist:2400,pops:0,hits:6};
  const medal=()=>readMedals(saves({'bay16/career':profile}))['soda-bay-racers'];
  assert.equal(medal(),'locked');
  finishCareer(profile,race,player,0);
  assert.equal(medal(),'locked');
  player.finished=true;
  finishCareer(profile,race,player,null);
  assert.equal(medal(),'locked'); // Ordinary races and garage stars are not career clears.
  finishCareer(profile,race,player,0);
  assert.equal(profile.log.stages[0],1);
  assert.equal(medal(),'cleared');
  player.pops=2;
  finishCareer(profile,race,player,0);
  assert.equal(profile.log.stages[0],3);
  assert.equal(medal(),'cleared');
  player.hits=1;
  finishCareer(profile,race,player,0);
  assert.equal(profile.log.stages[0],7);
  assert.equal(medal(),'gold');
});
test('Soda Bay accepts only a real career stage index and star mask',()=>{
  const medal=(stages)=>readMedals(saves({
    'bay11/career':{stars:999,cups:{'世界盃':1}},
    'bay16/career':{stars:10000,best:{'drift/any':10000},log:{stages}}
  }))['soda-bay-racers'];
  for(const invalid of [null,[7],{'01':7},{'-1':7},{60:7},{0:'7'},{0:true},{0:2},{0:6},{0:15}]){
    assert.equal(medal(invalid),'locked');
  }
  assert.equal(medal({0:0,59:5}),'cleared');
  assert.equal(medal({0:1,59:7}),'gold');
});
test('all homepage cards have matching medal entries and accessible feedback links',async()=>{
  const html=await readFile(new URL('../index.html',import.meta.url),'utf8');
  const tiles=[...html.matchAll(/class="game-tile" id="game-([a-z0-9-]+)"/g)].map(m=>m[1]);
  assert.deepEqual(tiles.sort(),medalGames.map(([slug])=>slug).sort());
  for(const [slug] of medalGames){
    assert.equal(html.split('id="game-'+slug+'"').length,2);
    assert.match(html,new RegExp('feedback/\\?game='+slug+'(?=["&])|data-game="'+slug+'"'));
  }
});
