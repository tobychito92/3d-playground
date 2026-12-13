import {homeText,gameCopy,languageEvent,currentHomeLanguage} from './home-language.mjs?v=public-1';
/* Read-only adapters for saves on the same GitHub Pages origin. Do not use
   feedback, account data or fake a win from a high score. */
const deck=[
  ['soda-bay-racers','汽水灣飛車','🏎️'],
  ['yokai-movers','妖怪搬屋公司','📦'],
  ['scrap-kingdom','垃圾王國','🧲'],
  ['cloud-post','雲上郵差 2','✈️'],
  ['monster-wash','怪獸洗衣房','🧼'],
  ['bubble-squad','泡泡特攻隊','🎯'],
  ['rainy-night-cafe','港式茶記','☕'],
  ['lantern-bastion','風雪燈城','🏮'],
  ['moonlight-mix','月光小酌','🌙'],
  ['marble-keep','彈珠守城','🔮'],
  ['hong-kong-parking-diary','香港泊車誌','🚙']
];
export const medalGames=Object.freeze(deck.map(x=>Object.freeze(x)));
function table(v){return v&&typeof v==='object'&&!Array.isArray(v)?Object.values(v):[]}
function anyId(v){return Array.isArray(v)&&v.some(x=>typeof x==='string'&&x.trim().length>0)}
function numbered(v,min,max){return Array.isArray(v)&&v.some(x=>Number.isInteger(x)&&x>=min&&x<=max)}
const rank=(clear,gold=false)=>gold?'gold':clear?'cleared':'locked';
function sodaCareerMedal(profile){
  const stages=profile?.log?.stages;
  if(!stages||typeof stages!=='object'||Array.isArray(stages))return 'locked';
  // V16 records objective bits 1, 2 and 4 per stage. Bit 1 is the clear;
  // all three in the same stage earn gold. Garage totals include unrelated stars.
  let cleared=false;
  for(const [stage,bits] of Object.entries(stages)){
    if(!/^(?:[0-9]|[1-5][0-9])$/.test(stage))continue;
    if(bits===7)return 'gold';
    if(bits===1||bits===3||bits===5)cleared=true;
  }
  return rank(cleared);
}
export function readMedals(storage){
  const read=key=>{try{const value=storage.getItem(key);return typeof value==='string'&&value.length<500000?JSON.parse(value):null}catch{return null}};
  const moves=table(read('yuujing_campaign_v3')?.levels).filter(v=>v?.completed===true);
  const scrap=read('scrap_kingdom_open_world_v3'),classic=read('scrap_kingdom_classic_clear_v1');
  const scrap6=read('scrap_kingdom_open_world_v6_playground')??read('scrap_kingdom_open_world_v6_playground_recovery');
  const scrap6Objectives=Array.isArray(scrap6?.completedObjectives) ? scrap6.completedObjectives : [];
  const scrap6Boss=scrap6Objectives.includes('obj_fortress_boss');

  const sky=read('sky.medal');
  const cloud=read('cloud_post_save_v1'),wash=table(read('monster_wash_save_v1')?.records);
  const bubble=read('bubble_squad_records_v1'),cafe=read('hk_cafe_market_v1');
  const lantern=table(read('lantern_bastion_completed_stages'));
  const lanternStars=table(read('lantern-bastion:campaign-stars-v1'));
  const moon=read('moonlight_mix_save_v1'),marble=read('marblekeep_campaign-v1');
  const parking=table(read('hk_parking_diary_v1')?.medals);
  return {
    'soda-bay-racers':sodaCareerMedal(read('bay16/career')),
    'yokai-movers':rank(moves.length>0,moves.some(v=>['金','S'].includes(v.bestGrade))),
    'scrap-kingdom':rank(classic===true||(Number.isSafeInteger(classic)&&classic>0)||
        Array.isArray(scrap?.completedMissions)&&scrap.completedMissions.some(v=>['mission_scrapyard','mission_harbor','mission_landfill'].includes(v)) ||
        scrap6Objectives.some(v=>['obj_v4_relay_1','obj_v4_relay_2','obj_v4_relay_3','obj_fortress_boss'].includes(v)),
        scrap6Boss&&scrap6?.kingdom?.tier===6),
    'cloud-post':rank(sky===1||sky===3||Number.isInteger(cloud?.runsCompleted)&&cloud.runsCompleted>0,
        sky===3||Number.isInteger(cloud?.runsCompleted)&&cloud.runsCompleted>0&&cloud.bestStars===3),
    'monster-wash':rank(wash.some(v=>['bronze','silver','gold'].includes(v?.medal)),wash.some(v=>v?.medal==='gold')),
    'bubble-squad':rank(anyId(bubble?.arenasCleared)),
    'rainy-night-cafe':rank(cafe?.unlocked===true),
    'lantern-bastion':rank(lantern.some(v=>v===true)||lanternStars.some(v=>v===1||v===2),lanternStars.some(v=>v===3)),
    'moonlight-mix':rank(numbered(moon?.completedShifts,0,9999)),
    'marble-keep':rank(numbered(marble?.done,0,19)),
    'hong-kong-parking-diary':rank(parking.some(v=>['bronze','silver','gold'].includes(v)),parking.includes('gold'))
  };
}
function draw(){
  const rail=document.getElementById('medal-list');if(!rail)return;
  const summary=document.getElementById('medal-status'),data=readMedals({getItem:key=>window.localStorage.getItem(key)});
  const total=medalGames.filter(([key])=>data[key]!=='locked').length;
  summary.textContent=homeText('medalCount').replace('{count}',total).replace('{total}',medalGames.length);
  const nodes=medalGames.map(([key,zhName,icon])=>{
    const name=currentHomeLanguage()==='en'?gameCopy(key)[0]:zhName;
    const label=homeText(data[key]);
    const a=document.createElement('a');a.className='medal-chip';
    a.href='#game-'+key;
    a.dataset.medal=data[key];
    a.title=name+(currentHomeLanguage()==='en'?': ':'：')+label;
    a.setAttribute('aria-label',a.title);
    const img=document.createElement('span');if(key==='monster-wash'){
      img.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="2" width="18" height="20" rx="3"/><circle cx="12" cy="14" r="5"/><path d="M7 14q2-2 5 0t5 0M6 6h5m4 0h3"/></svg>';
    }else img.textContent=icon;
    img.setAttribute('aria-hidden','true');
    const txt=document.createElement('span');txt.textContent=name;
    const note=document.createElement('small');note.textContent=label;
    a.append(img,txt,note);return a;
  });
  const active=document.activeElement?.getAttribute('href');
  rail.replaceChildren(...nodes);
  if(active?.startsWith('#game-'))nodes.find(x=>x.getAttribute('href')===active)?.focus({preventScroll:true});
  document.getElementById('playground-medals').hidden=false;
}
if(typeof window!=='undefined'){
  draw();
  document.addEventListener(languageEvent,draw);
  window.addEventListener('pageshow',draw);
  window.addEventListener('storage',draw);
}
