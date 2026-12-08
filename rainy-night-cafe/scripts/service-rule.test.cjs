/* Build src/simulation.ts to a Node CJS bundle and pass its path here. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { resolve } = require('node:path');
const { GameSimulation } = require(resolve(process.argv[2] ?? '/tmp/cafe-real-sim.cjs'));
const inert = () => {};
global.window = {localStorage:{setItem:inert,getItem:()=>null}};
function start(night = 2){
  const rush=[]; const sim = new GameSimulation({playSfx:inert,unlock:inert,setPaused:inert,setRush:x=>rush.push(x)});
  sim.startNewGame(); if(night>1) sim.startNextNight();
  return {sim,rush};
}
function place(sim,x,z) { Object.assign(sim.player,{x,z}); }
test('Night 1 standard cups remain unchanged; later custom ticket pays once at pickup and earns on-time combo',()=>{
  const {sim:intro}=start(1);
  intro.spawnTakeawayCustomer('iced_milk_tea');
  assert.equal(intro.takeawayCustomers.at(-1).option,undefined);
  const {sim}=start(); sim.seenFlows.takeaway=true;
  for (let i=0;i<2;i++){
    sim.spawnTakeawayCustomer('iced_milk_tea');
    const order = sim.takeawayCustomers.at(-1);
    order.status='waiting_order';
    place(sim,sim.counters.cashier.pos.x,sim.counters.cashier.pos.z);sim.interact();
    assert.equal(order.status,'walking_pickup'); assert.ok(order.option);
    sim.player.heldItem={kind:'dish',recipe:order.recipe};
    for (let x=0; x<2 && order.option!==sim.player.heldItem.option; x++)sim.seasonDrink();
    assert.equal(order.option,sim.player.heldItem.option);
    place(sim,sim.counters.packing.pos.x,sim.counters.packing.pos.z);sim.interact();
    assert.equal(sim.player.heldItem.option,order.option);
    place(sim,sim.counters.pickup.pos.x,sim.counters.pickup.pos.z);sim.interact();
    assert.equal(order.status,'leaving_happy');
    assert.equal(sim.player.heldItem,null);
  }
  assert.equal(sim.nightStats.served,2);assert.equal(sim.nightStats.tips,20);
});
test('Shop buys each upgrade once; second bun swaps and is promoted after service',()=>{
  const {sim}=start(1);
  sim.screen='night_summary';sim.cash=200;
  assert.equal(sim.buyUpgrade('doubleTray'),true);
  assert.equal(sim.buyUpgrade('cashierHelp'),true);
  assert.equal(sim.buyUpgrade('doubleTray'),false);assert.equal(sim.cash,80);
  sim.startNextNight();
  const {pos}=sim.stations.bakery;place(sim,pos.x,pos.z);sim.interact();sim.interact();sim.interact();
  assert.equal(sim.player.heldItem.recipe,'pineapple_bun');assert.equal(sim.trayItem.recipe,'pineapple_bun');
  sim.swapTray();sim.interactDiscard();assert.equal(sim.player.heldItem.recipe,'pineapple_bun');assert.equal(sim.trayItem,null);
  sim.spawnTakeawayCustomer('hot_milk_tea');sim.takeawayCustomers.at(-1).status='waiting_order';
  sim.runClerk(.1);assert.equal(sim.takeawayCustomers.at(-1).status,'walking_pickup');
});
test('Overcooking is gated until Night 2 and resets a streak; rush slows back down at close',()=>{
  for(const night of [1,2]){
    const {sim}=start(night); const st=sim.stations.griddle;
    Object.assign(st,{status:'ready',activeIconKey:'fried_toast',outputItem:{kind:'prep',item:'fried_toast'},readyAge:0});
    sim.timelyStreak=3;sim.updateStations(16);
    assert.equal(st.status, night===1?'ready':'idle');
    assert.equal(sim.timelyStreak, night===1?3:0);
  }
  const {sim,rush}=start();sim.nightTimer=26;sim.updateNightSchedule(2);sim.updateNightSchedule(26);
  assert.deepEqual(rush.slice(-2),[true,false]);
});
test('Endless unlock, immediate seeded service and original three-walkout rule survive',()=>{
  const {sim}=start();
  sim.marketUnlocked=true;sim.startNightMarket(421);
  sim.step(2.1,{x:0,z:0});assert.ok(sim.endless);assert.ok(sim.getActiveCustomerCount()>0);
  sim.nightStats.lost=3;sim.checkNightCompletion();assert.equal(sim.screen,'gameover');
});
