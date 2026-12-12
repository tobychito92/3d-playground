const zones=['海灣出道','山嶺學院','果園天空聯賽','水晶地下城','海堤世界盃'];
const missions=['執照試','精準出彎','汽泡達人','宿敵對決','區域冠軍','秘密航線'];
const stories=[
 '阿汽收到第一張參賽證。海港燈塔就係佢嘅第一個煞車參考點。',
 '豆豆決定挑戰夜賽。睇準吊臂擺動嘅空檔，一口氣穿過碼頭。',
 '石仔守住山路內線。落斜前收油，再貼住路肩入彎。',
 '雪球帶你穿越冰湖。睇到冰紋就提早回軚，保留出彎速度。',
 '火花同果農打賭。喺果實之間連接兩段飄移，趕及收成前衝線。',
 '風鈴要追上第一班飛艇。跳起後放開飄移再按一次，落地前擺正車頭。',
 '豆豆遺失咗冠軍瓶蓋。跟住發光路牌，喺礦車駛過後抄近路。',
 '雪球發現水渠漲水。踩上乾地，留住汽泡應付最後一圈。',
 '火花修好賽車。避開紅燈下嘅活塞，挑戰工房守門人。',
 '阿汽同風鈴喺海堤再次碰面。用背風一側抽頭，爭奪世界冠軍。'
];
const rivals=[1,2,4,3,5,0,4,1,2,3];
const data=()=>({stages:{},tracks:{},races:0,pops:0,wins:0,passes:0,near:0,km:0,days:{},weeks:{}});
const day=()=>Math.floor(Date.now()/86400000),week=()=>Math.floor((day()+3)/7);
export function initCareer(profile){profile.log??=data()}
export function objective(n){
 const course=Math.floor(n/6),type=n%6;
 const tasks=[
  [['完成三圈',()=>true],['開瓶 2 次',p=>p.pops>=2],['碰牆少於 5 次',p=>p.hits<5||!p.hits]],
  [['完成三圈',()=>true],['完美落地',p=>p.landings>0],['碰牆少於 3 次',p=>!p.hits||p.hits<3]],
  [['開瓶 1 次',p=>p.pops>0],['金色或以上',p=>p.topTier>=2],['開瓶 6 次',p=>p.pops>=6]],
  [['完成對決',()=>true],['擊敗宿敵',p=>p.rank===1],['超車兩次',p=>p.passes>=2]],
  [['完成決賽',()=>true],['登上頒獎台',p=>p.rank<=3],['冠軍',p=>p.rank===1]],
  [['進入捷徑',p=>p.cuts>0],['三次抄近路',p=>p.cuts>=3],['完美起步',p=>p.launch]]
 ][type];
 return {course,type,title:missions[type],tasks,rival:rivals[course],story:stories[course]};
}
export function finishCareer(profile,s,p,n,distance){
 const log=profile.log;
 log.races++;log.pops+=p.pops||0;log.passes+=p.passes||0;log.near+=p.near||0;
 log.km+=Math.max(0,p.totalDist)/1000;
 if(s.racers.length>1&&p.rank===1)log.wins++;
 const old=log.tracks[s.courseId]??={runs:0,best:Infinity};
 old.runs++;if(p.finished)old.best=Math.min(old.best||Infinity,s.playerFinishTime);
 if(!p.finished)return;
 const bonus=[];
 if(!log.days[day()]&&(p.pops||0)>=2){log.days[day()]=true;bonus.push('每日 +2');profile.stars+=2}
 const record=log.weeks[week()]??={};record[s.courseId]=true;
 if(!record.won&&Object.keys(record).length>=3){record.won=true;bonus.push('每週 +5');profile.stars+=5}
 if(n!=null){
   const m=objective(n),before=log.stages[n]||0;
   let bits=before;
   const icons=m.tasks.map(([name,test],i)=>{const passed=test(p);if(passed)bits|=1<<i;return passed?'★':'☆'}).join('');
   if(!(bits&1))bits=before;
   log.stages[n]=bits;
   profile.stars+=count(bits)-count(before);
   bonus.unshift(m.title+' '+icons+(bits&1?'':' · 再試一次'));
 }
 s.bonus=bonus.join('　');
}
const count=n=>[1,2,4].filter(k=>n&k).length;
export function available(n,log){
 if(n<0||n>=60)return false;
 const k=n%6;
 if(k===5)return count(log.stages[n-2])>=2&&!!(log.stages[n-1]&1);
 if(k===0)return n===0||!!(log.stages[n-2]&1);
 return !!(log.stages[n-1]&1);
}
export function careerPage(log,tracks,drivers,button,zone){
 const medals=[['初登賽場',log.races],['三甲之巔',log.wins],['開瓶專家',log.pops>=30],['擦身而過',log.near>=5],['環遊世界',Object.keys(log.tracks).length===10],['海堤霸主',log.stages[58]&4]];
 const total=Object.values(log.stages).reduce((a,n)=>a+count(n),0);
 let body='<div class="atlas">'+zones.map((name,i)=>button('zone/'+i,'0'+(i+1),name,i===zone)).join('')+'</div>';
 body+='<p>生涯星章 '+total+' / 180　·　完成第一個目標解鎖下關。宿敵戰兩星及完成決賽可開秘密航線。</p>';
 for(let i=2*zone;i<2*zone+2;i++){
  const t=tracks[i],stat=log.tracks[t.id];
  body+='<section class="chapter"><h3>'+t.nameZh+'　<small>熟練度 '+Math.min(10,stat?.runs||0)+'/10</small></h3><p>'+stories[i]+'</p><div class="grid">';
  for(let j=0;j<6;j++){
   const n=i*6+j,m=objective(n),ok=available(n,log),bits=log.stages[n]||0;
   const sub=m.tasks.map(([task],k)=>(bits&(1<<k)?'★':'☆')+task).join(' ');
   body+=button('stage/'+n,(j===5&&!ok?'？':String(n+1).padStart(2,'0'))+'　'+m.title+(j===3?' · '+drivers[m.rival].nameZh:''),ok?sub:'尚未解鎖',ok&&!(bits&1)).replace('<button',ok?'<button':'<button disabled');
  }
  body+='</div></section>';
 }
 return body+'<h3>車手手冊</h3><p>'+log.races+' 場　'+log.wins+' 勝　'+log.km.toFixed(1)+' km　'+log.passes+' 次超車　'+log.pops+' 次開瓶</p><p>每日 · 同場開瓶兩次 '+(log.days[day()]?'✓':'＋2')+'　每週 · 完成三條賽道 '+(log.weeks[week()]?.won?'✓':'＋5')+'</p>'+medals.map(([name,on])=>'<span class="badge">'+(on?'★ ':'☆ ')+name+'</span>').join('');
}
