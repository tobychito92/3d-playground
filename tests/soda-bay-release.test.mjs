import {readFileSync, statSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
const read = p => readFileSync(new URL('../'+p, import.meta.url), 'utf8');
test('the portfolio links to the canonical arcade v11 game', () => {
  const home = read('index.html');
  assert.equal((home.match(/class="game-tile"/g) || []).length, 11);
  assert.match(home, /id="game-soda-bay-racers"><a class="card" href="\.\/soda-bay-racers\/\?v=11"/);
  assert.ok(statSync(new URL('../previews/soda-bay-racers.webp', import.meta.url)).size > 5000);
  const html = read('soda-bay-racers/index.html');
  assert.match(html, /<title>汽水灣飛車 · Soda Bay Racers<\/title>/);
  assert.equal(JSON.parse(html.match(/<script type="importmap">([^<]+)<\/script>/)[1]).imports.three, '../vendor/three/build/three.module.js');
  assert.match(html, /src="v11\/runtime\.js"/);
  assert.doesNotMatch(html, /cdn\.jsdelivr|www\.gstatic\.com/);
  assert.doesNotMatch(html, /noindex/);
  const runtime = read('soda-bay-racers/v11/runtime.js');
  assert.match(runtime, /v11<\/div>/);
  for (const file of ['handling.js','tour.js','districts.js']) {
    assert.ok(runtime.includes('./'+file));
    assert.ok(read('soda-bay-racers/v11/'+file).length);
  }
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
  const {wall} = await import('../soda-bay-racers/v11/handling.js');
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
