import {readFileSync, statSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
const read = p => readFileSync(new URL('../'+p, import.meta.url), 'utf8');
test('the portfolio links to an independent arcade v4 game', () => {
  const home = read('index.html');
  assert.equal((home.match(/class="game-tile"/g) || []).length, 11);
  assert.match(home, /id="game-soda-bay-racers"><a class="card" href="\.\/soda-bay-racers\//);
  assert.ok(statSync(new URL('../previews/soda-bay-racers.webp', import.meta.url)).size > 5000);
  const html = read('soda-bay-racers/index.html');
  assert.match(html, /<title>汽水灣飛車 · Soda Bay Racers<\/title>/);
  assert.equal(JSON.parse(html.match(/<script type="importmap">([^<]+)<\/script>/)[1]).imports.three, '../vendor/three/build/three.module.js');
  assert.match(html, /src="dist\/bundle\.js"/);
  assert.doesNotMatch(html, /cdn\.jsdelivr|www\.gstatic\.com/);
  const bundle = read('soda-bay-racers/dist/bundle.js');
  for (const word of ['SODA BAY RACERS', 'v4</div>', 'Fizz Skyway', 'Crystal Quarry', 'Rainspill Run', 'Steamworks Sprint', 'Windmill Causeway', 'Dou-Dou', 'Recarb', 'Ginger Pulse']) assert.ok(bundle.includes(word), word);
  assert.doesNotMatch(bundle, /sourceMappingURL=data:/);
});
