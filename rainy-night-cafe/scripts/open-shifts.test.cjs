const test = require('node:test');
const assert = require('node:assert/strict');
const { resolve } = require('node:path');
const { GameSimulation, NIGHT_CONFIGS, RECIPE_LIST, RECIPES, getStationOptions, getRecipeName, marketStream } =
  require(resolve(process.argv[2] ?? '/tmp/cafe-upgrade-test.cjs'));
const silent = () => {};
global.window = {localStorage:{setItem:silent,getItem:()=>null}};
const fresh = () => new GameSimulation({playSfx:silent,unlock:silent,setPaused:silent,setRush:silent});
test('Eight complete shift schedules, all start on a fresh save and finish in standalone mode', () => {
  assert.equal(NIGHT_CONFIGS.length, 8);
  const signatures = new Set();
  for (const {night, duration, arrivals} of NIGHT_CONFIGS) {
    const sim = fresh(); sim.startShift(night);
    assert.equal(sim.screen, 'playing'); assert.equal(sim.singleShift, true);
    assert.equal(sim.night, night); assert.equal(sim.nightTimer, duration);
    assert.ok(arrivals.length >= 8 && arrivals.at(-1).time < duration);
    assert.ok(arrivals.every((a, i) => !i || a.time > arrivals[i - 1].time));
    signatures.add(JSON.stringify(arrivals.map(a => [a.kind, a.recipe, a.groupItems])));
    sim.introArrivalPaused = false;
    sim.step(arrivals[0].time + 0.01, {x:0,z:0});
    assert.ok(sim.getActiveCustomerCount() > 0, 'actual customer admitted');
    sim.clearing = true; sim.nextArrivalIdx = arrivals.length;
    sim.setupMarketResult(); sim.checkNightCompletion();
    assert.equal(sim.screen, 'night_summary');
    sim.startShift(night); assert.equal(sim.night, night);
  }
  assert.equal(signatures.size, 8);
  const invalid = fresh(); invalid.startShift(99); assert.equal(invalid.screen, 'title');
});
test('64 unique bilingual recipes actually cook at named stations and appear in playable orders', () => {
  assert.equal(RECIPE_LIST.length, 64);
  assert.equal(new Set(RECIPE_LIST.map(x => x.id)).size, 64);
  const orderPool = new Set(NIGHT_CONFIGS.flatMap(n => n.arrivals.flatMap(a => a.groupItems || [a.recipe])));
  const stream = marketStream(421);
  for(let i=0;i<1500;i++){
    const {entry} = stream(80);
    for(const id of entry.groupItems || [entry.recipe])orderPool.add(id);
  }
  for (const recipe of RECIPE_LIST) {
    assert.notEqual(getRecipeName(recipe.id, 'zh-HK'), getRecipeName(recipe.id, 'en'));
    assert.ok(orderPool.has(recipe.id), recipe.id + ' never ordered');
    const sim = fresh(); sim.startShift(8);
    for (const { station } of RECIPES[recipe.id].steps) {
      const i = getStationOptions(station, sim.player.heldItem).findIndex(o => o.targetRecipes.includes(recipe.id));
      assert.ok(i >= 0, recipe.id + ' cannot be cooked at ' + station);
      sim.interactStation(station, i);
      if (sim.stations[station].status === 'cooking') {
        sim.updateStations(4);
        sim.interactStation(station);
      }
    }
    assert.deepEqual(sim.player.heldItem, {kind:'dish',recipe:recipe.id});
    const table = sim.tables[0]; sim.spawnDineInCustomer(table, recipe.id);
    table.customer.status = 'ordered'; table.customer.option = undefined;
    sim.interactTable(table.id);
    assert.equal(table.customer.status, 'eating');
  }
});
test('Endless is directly available without erasing best and can order all 64 items', () => {
  const sim = fresh(); sim.marketBest = 37; sim.startNightMarket(421);
  assert.equal(sim.endless, true); assert.equal(sim.marketBest, 37);
  const draw = marketStream(421); const seen = new Set();
  for (let i = 0; i < 1500; i++) {
    const {entry} = draw(80);
    for (const id of entry.groupItems || [entry.recipe]) seen.add(id);
  }
  assert.equal(seen.size, 64);
});
