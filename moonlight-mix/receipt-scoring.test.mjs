import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=readFileSync(new URL('./bundle.js',import.meta.url),'utf8');
// Run the exact shipped method without starting the renderer or touching saves.
const method=source.slice(source.indexOf('completeOrderServe(e,t=!1){'), source.indexOf('serveOrder(e){if(this.screen'));
const rules=source.slice(source.indexOf('function moonQuality('),source.indexOf('function moonPourValue('));
const settle=Function('Ft','kt','vd','setTimeout',rules+';return ({'+method+'}).completeOrderServe')(
  {drink:{baseTip:10,ingredients:['a','b']}},
  () => ({assistantServing:()=>'Assistant',patrons:{customer:'Guest'},feedback:{perfect:'PERFECT',good:'GOOD',quick:'FAST',favorite:'FAVORITE'}}),
  (work, ingredient) => work.measured.includes(ingredient), ()=>{}
);
function serve({measured=['a'],isFavorite=false,isRush=false,patience=.8,assistant=false,rushEnabled=true,fills={},extra=0,mystery=false,correct=true}={}){
  const noOp=()=>{};
  const state={
    servedOrderUids:new Set(), save:{coins:0,totalDrinksServed:0,patronVisits:{},patronFavoritesFound:[],shiftIndex:1,rushEnabled},
    ordersCompleted:0, shiftBaseEarned:0,shiftBonusTipsEarned:0,shiftPrecisionEarned:0,shiftFavoriteEarned:0,shiftRushEarned:0,shiftAssistantEarned:0,
    queue:[],activeOrders:[],saveNow:noOp,scene3d:{triggerAssistantServe:noOp,triggerSeatReaction:noOp,setSelectedBottle:noOp},
    audio:{play:noOp},syncVisuals:noOp,renderUi:noOp,syncGlobalState:noOp,showFeedback(msg){this.feedback=msg.split(' ')[0]},
  };
  settle.call(state,{orderUid:'uid',patronId:'customer',recipeId:'drink',work:{measured,ingredientFills:fills,extraShakeSwings:extra},patience,isFavorite,isRush,mystery,mysteryTarget:correct?'drink':'other'},assistant);
  return state;
}
test('rush bonus does not make an average pour perfect',()=>{
  const s=serve({isRush:true});
  assert.equal(s.feedback,'FAST');
  assert.deepEqual([s.shiftPrecisionEarned,s.shiftRushEarned,s.shiftBonusTipsEarned,s.save.coins],[2,5,7,17]);
});
test('perfect pours and qualifying rush tips are both preserved',()=>{
  const s=serve({measured:['a','b'],isRush:true});
  assert.equal(s.feedback,'PERFECT');
  assert.deepEqual([s.shiftPrecisionEarned,s.shiftRushEarned,s.shiftBonusTipsEarned,s.save.coins],[6,5,11,21]);
});
test('favorite discovery takes precedence and assistant payouts are separate',()=>{
  const f=serve({isFavorite:true,isRush:true});
  assert.equal(f.feedback,'FAVORITE');
  assert.deepEqual(f.save.patronFavoritesFound,['customer']);
  assert.deepEqual([f.shiftPrecisionEarned,f.shiftFavoriteEarned,f.shiftRushEarned,f.shiftBonusTipsEarned],[2,6,5,13]);
  const a=serve({isFavorite:true,isRush:true,assistant:true});
  assert.equal(a.feedback,'Assistant');
  assert.deepEqual(a.save.patronFavoritesFound,[]);
  assert.deepEqual([a.shiftAssistantEarned,a.shiftPrecisionEarned,a.shiftFavoriteEarned,a.shiftRushEarned,a.shiftBonusTipsEarned,a.save.coins],[2,0,0,0,2,12]);
});
test('rush requires qualifying patience and an enabled setting',()=>{
  for (const args of [{patience:.45},{rushEnabled:false}]){
    const s=serve({isRush:true,...args});
    assert.equal(s.feedback,'GOOD');
    assert.deepEqual([s.shiftRushEarned,s.shiftBonusTipsEarned,s.save.coins],[0,2,12]);
  }
});

test('overpour and excess shaking lower the precision paid without failing cosy service',()=>{
  for (const options of [{fills:{a:.97}},{extra:2}]) {
    const s=serve({measured:['a','b'],...options});
    assert.deepEqual([s.shiftPrecisionEarned,s.save.coins],[0,10]);
  }
});
test('a correct mystery recipe pays a distinct high tip; a wrong guess can still be served',()=>{
  assert.deepEqual([serve({mystery:true}).shiftFavoriteEarned,serve({mystery:true,correct:false}).shiftFavoriteEarned],[9,0]);
});
