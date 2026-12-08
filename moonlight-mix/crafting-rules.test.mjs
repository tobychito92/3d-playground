import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=readFileSync(new URL('./bundle.js',import.meta.url),'utf8');
const rules=source.slice(source.indexOf('function Xt('),source.indexOf('var Sc='));
const methods=source.slice(source.indexOf('chooseMoonRecipe(e){'),source.indexOf('selectBottle(e){'));
const Ft={
  harbor_ginger:{id:'harbor_ginger',needsIce:true,ingredients:['ginger','soda'],mixMethod:'build',garnish:'citrus'},
  moonlit_fizz:{id:'moonlit_fizz',needsIce:true,ingredients:['soda','citrus'],mixMethod:'build',garnish:'mint'},
};
let now=100;
const make=Function('Ft','Xs','th','performance',rules+';'+
  'return {methods:new (class{'+methods+'})(),moonQuality,moonRecipeBar,moonPourValue,vd}')(
    Ft,()=>({ingredientFills:{},ingredients:[],actionHistory:[]}),
    ()=> 'ingredients',{now:()=>now}
);
const nop=()=>{};
const setup=()=>{
  const s={chooseMoonRecipe:make.methods.chooseMoonRecipe,moonQuickMeasure:make.methods.moonQuickMeasure,toggleMoonAssistant:make.methods.toggleMoonAssistant,screen:'playing',shopOpen:false,save:{shiftIndex:3,unlockedUpgrades:['assistant','precision_spout']},scene3d:{resetServeSlide:nop,setSelectedBottle:nop},audio:{play:nop},renderUi:nop,saveNow:nop,syncVisuals:nop,syncGlobalState:nop,stopBottlePour:nop,advanceOrderStepIfReady:nop,getActiveOrder:()=>order};
  const order={orderUid:'abc',recipeId:'harbor_ginger',step:'ingredients',work:{ingredientFills:{},ingredients:[],actionHistory:[]},mystery:true,mysteryTarget:'harbor_ginger',mysteryOptions:['harbor_ginger','moonlit_fizz']};
  return {order,s};
};
test('choose a mystery recipe once; catalogue enforces choice',()=>{
 const {order,s}=setup();
 s.chooseMoonRecipe('not_listed');assert.equal(order.mysteryLocked,undefined);
 s.chooseMoonRecipe('moonlit_fizz');assert.equal(order.recipeId,'moonlit_fizz');assert.ok(order.mysteryLocked);
 s.chooseMoonRecipe('harbor_ginger');assert.equal(order.recipeId,'moonlit_fizz');
});
test('unlocked double-tap measures without an automatic first-tap or touching another drink',()=>{
 const {order,s}=setup();
 assert.equal(s.moonQuickMeasure('ginger'),false);
 s.chooseMoonRecipe('harbor_ginger');
 assert.equal(s.moonQuickMeasure('ginger'),false);
 now+=300;assert.equal(s.moonQuickMeasure('ginger'),true);
 assert.equal(order.work.ingredientFills.ginger,.8);
 assert.equal(order.work.actionHistory[0].prevIngredientFill,0);
 assert.equal(s.moonQuickMeasure('whisky'),false);
 order.step='layer_pour';assert.equal(s.moonQuickMeasure('soda'),false);
 s.toggleMoonAssistant();assert.equal(s.save.assistantMode,'serve');s.toggleMoonAssistant();assert.equal(s.save.assistantMode,'ice');
});
test('glass gauge accepts same strict window as final layer grade and reviews completed physical steps',()=>{
 const recipe={mixMethod:'layer',ingredients:['first','second']};
 const work={ingredientFills:{first:.8,second:.8},topLayerFill:.8};
 assert.equal(make.moonPourValue('layer_pour',work,'second'),.8);
 assert.equal(make.moonQuality(recipe,work,make.vd),'perfect');
 work.topLayerFill=.9;assert.equal(make.moonQuality(recipe,work,make.vd),'off');
 const {order}=setup();
 const bar=make.moonRecipeBar(order);
 assert.match(bar,/aria-label="0\/5"/);
});
