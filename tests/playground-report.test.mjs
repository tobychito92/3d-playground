import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');

test('V5 scores are independent of old shared V5/V6 records',async()=>{
  const src=read('scrap-kingdom/dist/bundle.js');
  const constants=src.match(/var LEGACY_BEST_KEY = .*;\nvar BEST_KEY = .*;/)[0];
  const storage=new Map();
  const localStorage={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)};
  const functions=src.slice(src.indexOf('async function loadBestScore('),src.indexOf('async function loadNoShake('));
  const game=new Function('window','memStore','hasPlatformStorage',constants+functions+
    'return {loadBestScore,saveBestScore,LEGACY_BEST_KEY}')({localStorage},new Map(),()=>false);
  assert.equal(await game.loadBestScore(),0);
  storage.set(game.LEGACY_BEST_KEY,'55');
  assert.equal(await game.loadBestScore(),0);
  await game.saveBestScore(27);
  assert.equal(await game.loadBestScore(),27);
  assert.equal(await game.loadBestScore(game.LEGACY_BEST_KEY),55);
});

test('both bar assets resolve from the bundle and retry once on a network error',async()=>{
  const src=read('moonlight-mix/bundle.js');
  const code=src.slice(src.indexOf('async function loadBarAsset(')).replace('import.meta.url','base');
  const load=new Function('base',code+'\nreturn loadBarAsset')('https://example.org/3d-playground/moonlight-mix/bundle.js?v=1');
  for(const file of ['patrons.glb','walnut_wood.png']){
    const requests=[];
    const result=await load({async loadAsync(url){
      requests.push(url);
      if(requests.length===1)throw new Error('interrupted');
      return 'loaded';
    }},file);
    const expected='https://example.org/3d-playground/moonlight-mix/'+file;
    assert.equal(result,'loaded');
    assert.deepEqual(requests,[expected,expected+'?retry=1']);
  }
});

test('the arena summary is descriptive and only the level control opens the picker',()=>{
  const html=read('bubble-squad/index.html');
  assert.equal(html.match(/aria-label="選擇場地與里程碑"/g)?.length,1);
  assert.match(html,/<div class="arena-preview-bar" id="btn-arena-pill"/);
  assert.doesNotMatch(read('bubble-squad/dist/bundle.js'),/"btn-arena-pill"\).addEventListener/);
});
