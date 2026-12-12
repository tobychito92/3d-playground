import test from 'node:test';
import assert from 'node:assert/strict';
import {buildTrack,COURSE_LIST} from '../soda-bay-racers/v16/model.js';
import {raceClearance,safeLookWeight} from '../soda-bay-racers/v16/visibility.js';

const box = (p, w=1, lo=.65, hi=4) => ({
  min:{x:p.x-w,y:p.y+lo,z:p.z-w},max:{x:p.x+w,y:p.y+hi,z:p.z+w}
});

test('both directions of every course reserve kart clearance on the two shortcut decks',()=>{
  for(const {id} of COURSE_LIST)for(const reverse of [true,false]){
    const track=buildTrack(id,reverse), clear=raceClearance(track);
    for(const link of track.links){
      const center=link.samples[32].pos;
      assert.equal(clear.intersects(box(center)),true,id);
    }
  }
});

test('road markings and high tunnel roofs remain; roadside scenery can move intact',()=>{
  const point=(z)=>({pos:{x:0,y:5,z},right:{x:1,y:0,z:0},halfWidth:4});
  const clear=raceClearance({samples:[point(0),point(15),point(30)],links:[]});
  const center=point(15).pos;
  assert.equal(clear.intersects(box(center,1,.10,.18)),false);
  assert.equal(clear.intersects(box(center,1,8,10)),false);
  const building=box(center,3);
  const shift=clear.relocate(building);
  assert.ok(shift&&Math.hypot(shift.x,shift.z)>0);
  assert.equal(clear.intersects(building,shift.x,shift.z),false);
});

test('intersecting tall terrain is lowered; distant scenery retains its height',()=>{
  for(const id of ['crystal_quarry','lime_ridge']){
    const track=buildTrack(id), clear=raceClearance(track);
    const plateau=track.islandSpecs.find(i=>i.y+i.h/2>8);
    assert.ok(clear.islandCenterY(plateau)<plateau.y-2,id);
    assert.equal(clear.islandCenterY({...plateau,x:10000}),plateau.y);
  }
});

test('the chase camera looks less far ahead on portrait hairpins or branching turns',()=>{
  const wide=safeLookWeight(1.78,0,false);
  assert.ok(wide>safeLookWeight(.54,0,false));
  assert.ok(wide>safeLookWeight(1.78,.06,false));
  assert.ok(safeLookWeight(.54,.024,true)<safeLookWeight(.54,.024,false));
});
