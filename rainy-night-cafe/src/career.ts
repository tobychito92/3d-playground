import { kitchenTeam } from './brigade';
import type { GameSimulation } from './simulation';
import type { NightConfig, NightStats, RecipeId, KitchenStationId, Vec2 } from './types';
import { getLanguage, getRecipeName } from './i18n';
import { RECIPE_LIST, RECIPES } from './recipes';

const L = (zh: string, en: string) => getLanguage() === 'en' ? en : zh;
const cap = (n:number) => Math.max(0, Math.min(100,Math.round(n)));
const names = (zh:string, en:string) => L(zh,en).split('|');
const districtNames = () => names('深水埗|旺角|中環|銅鑼灣|油麻地|西貢|大澳|山頂','Sham Shui Po|Mong Kok|Central|Causeway Bay|Yau Ma Tei|Sai Kung|Tai O|The Peak');
const rents = [8,14,25,21,17,23,18,41];
const themes = () => names('六十年代冰室|八十年代懷舊茶記|九十年代街坊茶記|現代港式茶記|霓虹深夜冰室','1960s ice room|1980s classic|1990s diner|Contemporary café|Midnight neon');
const jobs = () => names('樓面|水吧師傅|大廚|收銀員|洗碗阿姐|學徒','Waiter|Barista|Chef|Cashier|Dishwasher|Apprentice');
const wages = [10,9,12,13,7,5];
const guests = () => names('報紙伯伯|中環阿傑|的士陳叔|放學嘅阿悠|街坊娟姐|退休梁師傅|食家阿晴|神秘食評家','Uncle Po|Jason|Taxi Chan|Yau|Auntie Kuen|Chef Leung|Food blogger Ching|Mystery critic');
const favourites:RecipeId[] = ['hot_milk_tea','pineapple_butter','beef_hor_fun','french_toast','red_bean_ice','curry_fishballs','egg_tart','yuenyeung'];
const scenes = () => names(
  '幫我留返窗邊個位，睇馬經要夠光。|趕住搭荃灣綫，幫我包起吖！|啱啱交更，雨夜跑咗成晚。|聽日考試，食完仲要返去溫書。|帶咗老街坊嚟，俾個靚位吖。|收咗山，仲係掛住老豆嗰陣鑊氣。|今日想影吓茶記啲舊招牌。|茶膽夠濃，先飲得出間鋪嘅功夫。',
  'Save me the window seat for my paper.|Got a train to catch!|Been driving in the rain all night.|One last meal before my exams.|The neighbours are coming too.|I still miss Dad’s wok hei.|Can I take a picture of the sign?|A strong brew is the mark of a great café.');
const endings = () => names(
  '張報紙登咗你間舖，幫你剪低咗！|成個寫字樓都要訂你嘅早餐。|我將你間舖加咗落車行宵夜地圖。|考到啦！等我請返你食西多。|夾埋成條街送咗個開張花牌俾你。|呢本係我後生寫低嘅食譜，交俾你喇。|你個招牌上咗我本相集封面。|我畀你五粒星，留返個窗邊位我呀。',
  'Your café made the paper. Here’s the clipping!|My whole office wants your breakfasts.|I put you on our taxi supper map.|I passed! French toast is on me.|The whole street chipped in for a flower stand.|Here is my old recipe book. It’s yours now.|Your sign made my photobook cover.|Five stars. Save me that window seat.');
const events = () => names('黑雨避雨客|打風前外賣潮|球賽直播|旅行團到埗|製冰機故障|電視台到訪|新年利是|中秋團圓|聖誕約會|奶茶比賽|大廚請假|食材延誤','Black rain|Typhoon warning|Football final|Tour group|Ice machine fault|TV crew|Lunar New Year|Mid-Autumn|Christmas dates|Tea contest|Chef away|Late supplies');
const jobsInfo = () => names('自動幫堂食客落單|製作指定飲品|製作指定熱食|自動接外賣、埋單|自動執枱、改善衛生|協助備餐板同麵包櫃','Takes dine-in orders|Quicker drinks|Quicker hot dishes|Takes takeaway orders and bills|Clears tables and improves hygiene|Speeds up bakery and prep');
const prep = () => names('煲茶膽|蒸飯煮麵|切料|備咖喱|補冰|摺外賣盒','Brew tea|Rice & noodles|Cut ingredients|Curry|Stock ice|Fold boxes');
const stations:KitchenStationId[] = ['kettle','stove','prep','curry','ice'];
const upgrades = () => names('快手爐頭|加開卡位|雙手托盤|後廚雪櫃|外賣窗口','Fast hob|Extra booth|Double tray|Cold storage|Takeaway window');
const prices = [85,65,50,100,125];
const eventInfo = () => names('堂食多兩單|外賣多兩單|加兩張孖人單|多三張單|加冰需時兩倍|口碑獎勵翻倍|每單利是 $5|家庭客增加|孖人枱增加|達標獎 $75|熱廚幫手休息一日|入貨成本升至 42%','Two extra tables|Two extra takeaways|Two extra pairs|Three extra orders|Ice takes twice as long|Double reputation gain|$5 extra per order|Family groups|Couple orders|$75 on target|Hot kitchen helper off duty|Food cost rises to 42%');
interface Daily extends NightStats {
  day:number; cost:number; salary:number; lease:number; rewards:number; delta:number; guest:number;
  met:boolean; best:number; review:number; theme:number; district:number; top:RecipeId;
}
const souvenirs=()=>names('頭版剪報|舊車票|的士模型|手繪明信片|花牌|金鑊獎章|美食專欄|星級證書','Newspaper clipping|Train ticket|Taxi miniature|Postcard|Flower plaque|Golden wok|Food column|Star award');
const memories=()=>names('啱啱睇到篇報道寫老店，你呢度就係我第二個屋企。|坐低慢慢食，今日終於唔使追車。|個女今日畢業，收工買多份返屋企。|考完試喇，想畫張畫送俾你。|我同成班街坊講，你記得我哋食乜。|當年我學廚，師傅都係叫我先煲好一壺茶。|訪問咗好多名店，最掛住呢度嘅蛋撻。|你估到我係邊個未？','This feels like my second home.|Finally, time to sit down.|My daughter graduates today!|My exams are over. I made a drawing for you.|You remember every order.|My first lesson was brewing tea.|Nothing beats this egg tart.|Have you guessed my secret yet?');
interface Profile {
  display?:number;
  v:1; name:string; day:number; money:number; rep:number; hygiene:number; mood:number;
  district:number; theme:number; branches:number[]; designs:number[]; tools:number[]; crew:number[];
  xp:number[]; stock:number[]; menu:RecipeId[]; bonds:number[]; event:number; choice:number;
  history:Daily[]; difficulty:number; guest:number;
}
const initial = ():Profile=>({
  v:1,name:L('金記茶餐廳','Kam Kee Café'),day:1,money:145,rep:20,hygiene:95,mood:85,district:0,theme:1,
  branches:[0],designs:[1],tools:[],crew:[],xp:wages.map(()=>0),stock:prep().map(()=>0),
  menu:['pineapple_bun','hot_milk_tea','egg_tart','pineapple_butter'],bonds:favourites.map(()=>0),
  event:-1,choice:0,history:[],difficulty:1,guest:0,
});
const safe = (s:string) => s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const key = (i:number) => 'hk_cafe_life_v1_'+i;
const memory = new Map<number,Profile>();
let saveError = false;
function read(i:number): Profile | undefined {
  if(memory.has(i)) return memory.get(i);
  try {
    const p = JSON.parse(localStorage.getItem(key(i)) || 'null');
    if(p?.v===1 && typeof p.name==='string' && Array.isArray(p.menu) && Array.isArray(p.history)
      && Array.isArray(p.crew) && p.menu.length>=2 && p.menu.every((id:string)=>Object.hasOwn(RECIPES,id))) return p;
  } catch {saveError = true;}
}
function save(i:number,p:Profile) {
  memory.set(i,p);
  try {localStorage.setItem(key(i),JSON.stringify(p)); saveError=false;}
  catch {saveError=true;}
}
const salary=(p:Profile)=>p.crew.reduce((s,j)=>s+wages[j],0);
const lease=(p:Profile)=>rents[p.district]+5;
const goal=(p:Profile)=>Math.min(8,3+Math.floor(p.day/3))+(p.difficulty-1);
const affected=(p:Profile)=>p.choice!==1;
const extra=(p:Profile)=>[0,1,2,3].includes(p.event)&&affected(p)?(p.event===3?3:2):0;
const count=(p:Profile)=>6+Math.min(6,Math.floor(p.day/3))+Math.floor(p.rep/40)+extra(p)+(p.district===1?2:0);
const unlocked=(p:Profile)=>RECIPE_LIST.slice(0,16+5*p.day+3*p.bonds.reduce((a,b)=>a+b,0));
const distance=(p:Profile)=>[1,1.08,1.35,1.2,1.14,1.23,1.08,1.55][p.district];
function plan(p:Profile): NightConfig {
  const n=count(p);
  const duration=Math.min(220,100+n*7);
  const wait=Math.round((100+(p.theme===0?9:0)+(p.district===6?25:p.district===2?-12:0)
    +(p.hygiene<50?-15:0)+(p.choice===1?12:0))*[1.5,1,.78][p.difficulty]);
  const cfg:NightConfig={night:2,duration,arrivals:[],preOrderPatience:wait-20,orderPatience:wait,
    takeawayPatience:wait+(p.tools.includes(4)?25:0)+(p.stock[5]?15:0),groupPatience:wait+30,checkoutPatience:wait-26};
  const fave=favourites[p.guest];
  const arr=cfg.arrivals;
  for(let i=0;i<n;i++){
    const recipe=i===0?fave:p.menu[(i+p.day-2)%p.menu.length];
    const time=2+Math.floor(i*(duration-14)/n);
    const takeaway=(i===0?p.guest===1:(p.event===1&&affected(p)&&i<=3)||((i%3===1||p.district===2&&i%2===1)&&p.event!==0));
    const pair=i>0&&(i%5===4||([2,7,8].includes(p.event)&&affected(p)||p.district===5)&&i%4===2);
    if(pair) arr.push({time,kind:'group',groupItems:[recipe,p.menu[(i+p.day-1)%p.menu.length]]});
    else arr.push({time,kind:takeaway?'takeaway':'dine_in',recipe});
  }
  return cfg;
}

interface Session {
  slot:number; p:Profile; sim:GameSimulation; start:(i:number)=>void;
  stock:number[]; stats:NightStats; best:number; paid:Set<number>; sales:Map<RecipeId,number>;
  brigade:ReturnType<typeof kitchenTeam>; visitor?:number; servedGuest:boolean;
}
let active:Session|undefined;
function launch(slot:number,p:Profile,sim:GameSimulation,start:(i:number)=>void){
  const config=plan(p);
  start(2);
  prepare(slot,p,sim,start,config);
}
function prepare(slot:number,p:Profile,sim:GameSimulation,start:(i:number)=>void,config:NightConfig){
  sim.careerConfig=config;
  sim.nightTimer=config.duration;
  sim.upgrades={fastPrep:p.tools.includes(0),extraTable:p.tools.includes(1),doubleTray:p.tools.includes(2),cashierHelp:p.crew.includes(3)};
  for(const table of sim.tables) if(table.id===5) table.unlocked=sim.upgrades.extraTable;
  sim.staff=p.crew.map(j=>({x:1,z:1,role:jobs()[j]}));
  Object.assign(document.body.dataset,{shop:p.name,district:String(p.district),day:String(p.day),goal:String(goal(p)),display:String(p.display??-1),theme:String(p.theme),
    weather:[0,1].includes(p.event)?'storm':p.day%3===0?'clear':'rain'});
  active?.brigade.dispose();
  active={brigade:kitchenTeam(sim,p.crew.map(j=>j===2&&p.event===10&&affected(p)?-1:j)),slot,p,sim,start,stock:[...p.stock],best:0,stats:sim.nightStats,paid:new Set(),sales:new Map(),servedGuest:false};
}
function settle(s:Session){
  const {p,sim}=s;
  const stats=sim.nightStats;
  const met=stats.served>=goal(p);
  const review=cap(45+stats.served*5-stats.lost*6+stats.tips/4+(p.hygiene-80)*.35);
  const cost=Math.round(stats.revenue*(p.event===11&&affected(p)?.42:p.difficulty===2?.34:.22));
  const rewards=Math.round(stats.revenue*(distance(p)-1)+(p.event===6?5:0)*stats.served+(met&&p.event===9?75:0)
    +(s.servedGuest?20:0)+(p.branches.length-1)*5+(met&&p.choice===2?35:0));
  const delta=stats.revenue+rewards-cost-salary(p)-lease(p);
  const top=Array.from(s.sales).sort((a,b)=>b[1]-a[1])[0]?.[0]??favourites[p.guest];
  p.history.unshift({...stats,cost,rewards,delta,review,top,met,best:s.best,guest:p.guest,lease:lease(p),salary:salary(p),day:p.day,theme:p.theme,district:p.district});
  p.history=p.history.slice(0,30);
  p.money=Math.max(0,p.money+delta);
  p.rep=cap(p.rep+(met?(p.event===5?12:6):-3)+Math.round((review-60)/12));
  p.hygiene=cap(p.hygiene-6-sim.getDirtyTableCount()*3+(p.crew.includes(4)?12:0));
  p.mood=cap(p.mood+(met?5:-7));
  for(const j of p.crew) p.xp[j]+=stats.served;
  if(s.servedGuest)p.bonds[p.guest]=Math.min(3,p.bonds[p.guest]+1);
  p.stock.fill(0); p.day++; p.guest=(p.day-1)%8; p.choice=0;
  p.event=(p.event+1+Math.floor(Math.random()*11))%12;
  save(s.slot,p);
}
function service(s:Session,dt:number) {
  const {p,sim}=s;
  s.best=Math.max(s.best,sim.timelyStreak);
  const record=(id:number,items:RecipeId[],status:string)=>{
    s.visitor??=id;
    if(s.paid.has(id)||!['eating','leaving_happy'].includes(status)) return;
    if(id===s.visitor)s.servedGuest=true;
    s.paid.add(id);
    for(const recipe of items)s.sales.set(recipe,(s.sales.get(recipe)??0)+1);
  };
  for(const t of sim.tables)if(t.customer)record(t.customer.id,[t.customer.recipe],t.customer.status);
  for(const t of sim.takeawayCustomers)record(t.id,[t.recipe],t.status);
  const g=sim.groupTable.group;
  if(g)record(g.id,g.items,g.status);
  const speed=(j:number)=>.8+p.mood/250+Math.min(1,p.xp[j]/50);
  const delegated=s.brigade.update(dt,speed);
  const waiting=sim.tables.find(t=>t.customer?.status==='waiting_order');
  const dirty=sim.tables.find(t=>t.dirty&&!t.customer);
  const cook=Object.values(sim.stations);
  const job=(k:KitchenStationId)=>['kettle','ice','cup','espresso'].includes(k)?1:['prep','bakery'].includes(k)?5:2;
  for(let i=0;i<sim.staff.length;i++){
    if(i===delegated)continue;
    const j=p.crew[i];
    const actor=sim.staff[i];
    const aim:Vec2=(j===0?(waiting??(g?.status==='waiting_order'?sim.groupTable:null))?.pos:
      j===4?dirty?.pos:j===3?(sim.getWaitingCheckoutCount()?sim.counters.exit_register:sim.counters.cashier).pos:
      cook.find(t=>t.status==='cooking'&&job(t.id)===j)?.pos)??[{x:-4,z:2},{x:6,z:1},{x:3,z:-4},{x:1,z:4},{x:-4,z:-2},{x:5,z:-1}][j];
    const d=Math.hypot(aim.x-actor.x,aim.z-actor.z);
    if(d>1.25){
      const f=Math.min(1,4*speed(j)*dt/d);
      actor.x+=(aim.x-actor.x)*f;actor.z+=(aim.z-actor.z)*f;
    } else if(j===0||j===4){
      const sel=sim.selectedOrderKey;
      if(j===4&&dirty)sim.interactTable(dirty.id);
      if(j===0){
        if(waiting)sim.interactTable(waiting.id);
        else if(g?.status==='waiting_order')sim.interactGroupTable();
      }
      if(sel)sim.selectedOrderKey=sel;
    }
  }
  for(const st of cook){
    if(st.status!=='cooking')continue;
    const j=job(st.id);
    let k=1;
    if(p.crew.includes(j)&&!(j===2&&p.event===10&&affected(p)))k+=.48*speed(j);
    if(st.id==='ice'&&p.event===4&&affected(p))k*=.5;
    st.progress=Math.min(.999,Math.max(0,st.progress+(k-1)*dt/Math.max(.15,sim.getEffectiveDuration(st.duration))));
    const idx=stations.indexOf(st.id);
    if(idx>=0&&s.stock[idx]>0&&sim.nightElapsed<(p.tools.includes(3)?160:75)&&st.progress<.48){
      st.progress=.52;s.stock[idx]--;
    }
  }
}
export function careerTick(sim:GameSimulation,dt:number) {
  const s=active;
  if(!s||s.sim!==sim)return;
  if(sim.screen==='paused'){s.brigade.update(0,()=>1);return;}
  if(sim.screen==='playing'){
    if(s.stats!==sim.nightStats)prepare(s.slot,s.p,sim,s.start,plan(s.p));
    else if(dt>0)service(s,dt);
    return;
  }
  s.brigade.dispose();
  active=undefined;
  sim.careerConfig=undefined;sim.staff=[];
  for(const k of ['theme','shop','district','weather','day','goal','display'])delete document.body.dataset[k];
  if(sim.screen==='night_summary'||sim.screen==='gameover'){
    settle(s);
    sim.resetAll();
    openCareer(sim,s.start,s.slot,6);
  }
}

const btn=(a:string,label:string,on=false,disabled=false)=>
  '<button type="button" data-cmd="'+a+'" class="'+(on?'chosen':'')+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
const card=(title:string,desc:string,action='')=>'<article><strong>'+title+'</strong><small>'+desc+'</small>'+action+'</article>';
const cost=(x:number)=>' $'+x;
const signed=(x:number)=>x<0?'−$'+Math.abs(x):'+$'+x;
const text=(k:string,v:number|string)=>'<span>'+k+' <b>'+v+'</b></span>';
function ledger(p:Profile) {
  return p.history.map(d=>card(
    L('第 '+d.day+' 日','Day '+d.day)+' · '+districtNames()[d.district]+' · '+signed(d.delta),
    L('出單 ','Served ')+d.served+L('　流失 ','　Lost ')+d.lost+L('　最高連單 ','　Best streak ')+d.best+
    L('　評分 ','　Rating ')+d.review+'/100'+(d.served?L('　人氣 ','　Top ')+getRecipeName(d.top):'')+
    '<br>'+L('營業額 ','Sales ')+cost(d.revenue)+L('（含小費 ',' (tips ')+cost(d.tips)+')'+L('　獎勵 ','　Bonus ')+cost(d.rewards)+
    L('　入貨 ','　Stock ')+cost(d.cost)+L('　租金水電 ','　Rent & bills ')+cost(d.lease)+L('　薪金 ','　Wages ')+cost(d.salary)+
    '<br>'+ (d.met?L('街坊話「今日招呼周到，聽日再嚟！」','“See you tomorrow!”'):L('街坊話「有啲趕時間，聽日快啲呀！」','“I was in a rush. Faster tomorrow?”')))).join('')
    ||L('開檔之後就有第一張單。','Open the shop to start your ledger.');
}
export function openCareer(sim:GameSimulation,start:(i:number)=>void,slot=-1,tab=0){
  if(active||document.getElementById('life'))return;
  const dialog=document.createElement('dialog');
  dialog.id='life';
  document.body.appendChild(dialog);
  dialog.onclose=()=>dialog.remove();
  dialog.onkeydown=e=>{e.stopPropagation();};
  let p=read(slot)??initial();
  function draw(reset=false){
    const scroll=reset?0:dialog.querySelector('main')?.scrollTop??0;
    const navScroll=dialog.querySelector('nav')?.scrollLeft??0;
    const slots=slot===-1;
    const head=slots?L('茶記人生','Café Life'):safe(p.name);
    const balance=slots?L('揀一本生意簿','Choose a save book'):districtNames()[p.district]+L(' · 第 '+p.day+' 日',' · Day '+p.day);
    const nav=names('開檔|餐牌|入貨|夥計|裝修|街坊|埋數','Today|Menu|Prep|Team|Shop|Locals|Ledger');
    let content='';
    if(slots){
      for(let i=0;i<3;i++){
        const a=read(i);
        content+=card('0'+(i+1)+'　'+(a?safe(a.name):L('新茶記','New shop')),
          a?districtNames()[a.district]+' · '+L('第 '+a.day+' 日','Day '+a.day)+' · '+cost(a.money):
          L('接手深水埗老舖，靠一杯奶茶留住街坊。','Take over a little diner in Sham Shui Po.'),
          btn('slot:'+i,a?L('繼續','Continue'):L('接手','Start')));
      }
    } else if(tab===0){
      content=card(L('今日預約','Reservation')+'　'+guests()[p.guest],
        '「'+scenes()[p.guest]+'」<br>'+L('頭單預留 ','First ticket ')+getRecipeName(favourites[p.guest])+' · '+L('送到獎 ','Serve for ')+cost(20));
      content+=card(L('今日目標','Target')+'　'+goal(p)+' / '+count(p),
        L('租金水電 ','Rent & bills ')+cost(lease(p))+L('　人工 ','　Wages ')+cost(salary(p))+
        L('　入貨隨營業額扣除。餐牌以外另預留熟客頭單。','　Ingredients deducted at close. The first ticket is a special for a regular.'),
        names('休閒|標準|硬核','Easy|Normal|Hard').map((n,i)=>btn('level:'+i,n,p.difficulty===i)).join(''));
      if(p.event!==-1)content+=card(events()[p.event],eventInfo()[p.event]+' · '+L('應變可緩解負面事件並增加耐性，挑戰達標多賺 $35。','Mitigate disruptions and increase patience or meet the target for $35 extra.'),
        p.choice?L('已安排','Booked')+' · '+(p.choice===1?L('應變','Mitigate'):L('挑戰','Challenge')):
        btn('event:1',L('應變','Mitigate')+' $15',false,p.money<15)+btn('event:2',L('挑戰','Challenge')));
      content+=card(L('開舖準備','Ready to open'),p.menu.map(id=>getRecipeName(id)).join(' · '),btn('tab:1',L('編排餐牌','Edit menu'))+btn('tab:2',L('備料','Prep')));
    } else if(tab===1){
      const list=unlocked(p);
      content='<p>'+L('揀 2–8 款。營業同服務熟客可以解鎖新食譜。','Pick 2–8 dishes. Open daily and serve locals to learn recipes.')+'　'+list.length+'/'+RECIPE_LIST.length+'</p>';
      for(const cat of ['bakery','drink','hot']){
        content+='<article><strong>'+({bakery:L('麵包','Bakery'),drink:L('水吧','Drinks'),hot:L('熱廚','Kitchen')}[cat])+'</strong><div>';
        for(const r of list.filter(r=>r.category===cat)){
          const on=p.menu.includes(r.id);
          content+=btn('menu:'+RECIPE_LIST.indexOf(r),(on?'✓ ':'')+getRecipeName(r.id)+cost(r.price),on,on?p.menu.length<=2:p.menu.length>=8);
        }
        content+='</div></article>';
      }
    } else if(tab===2){
      content='<p>'+L('每份加快一次工序，開檔後保鮮 ','One boost per portion. Fresh for ')+(p.tools.includes(3)?160:75)+L(' 秒。備盒可延長外賣等候 15 秒。收檔清貨。','s. Folded boxes give takeaway orders 15s more. Stock expires at close.')+'</p>';
      content+=prep().map((name,i)=>card(name+' × '+p.stock[i],i===5?'+15s':'−52%',btn('stock:'+i,'+ $4',false,p.money<4||p.stock[i]>=(i===5?1:5))+btn('undo:'+i,L('退貨','Refund'),false,!p.stock[i]))).join('');
      content+=card(L('清潔','Cleaning'),L('衛生低過 50 會縮短等候時間。','Below 50 hygiene, customers lose patience faster.'),btn('clean','+30　$10',false,p.hygiene>=100||p.money<10));
    } else if(tab===3){
      content=jobs().map((name,j)=>card(name+'　Lv.'+(1+Math.min(5,Math.floor(p.xp[j]/10))),jobsInfo()[j]+L(' · 日薪 ',' · Pay ')+cost(wages[j]),btn('job:'+j,p.crew.includes(j)?L('休班','Rest'):L('當值','Work'),p.crew.includes(j)))).join('');
      content+=card(L('分工','Delegation'),L('追蹤一張單，撳右邊按鈕交俾水吧、大廚或學徒整飲品、熱食或包點。整好後空手撳同一掣接過，再改單上菜。','Track a ticket and use the right button to assign drinks, hot dishes or bakery to your barista, chef or apprentice. Tap again with empty hands to collect, adjust and serve.'));
      content+=card(L('員工餐','Staff meal'),L('士氣加快工作速度。','Morale improves speed.'),btn('meal','+20　$12',false,p.mood>=100||p.money<12));
    } else if(tab===4){
      content=card(L('招牌','Sign'),L('最多 14 個字','14 characters'),'<input maxlength="14" value="'+safe(p.name)+'" aria-label="'+L('店名','Shop name')+'">'+btn('rename',L('改名','Rename')));
      content+=card(L('設備','Equipment'),L('雪櫃保鮮 160 秒，外賣窗口延長耐性 25 秒。','Storage extends freshness to 160s. Window adds 25s of patience.'),upgrades().map((n,i)=>btn('tool:'+i,n+(p.tools.includes(i)?' ✓':cost(prices[i])),p.tools.includes(i),p.tools.includes(i)||p.money<prices[i])).join(''));
      content+=card(L('裝修','Renovate'),L('冰室額外增加 9 秒耐性。','Ice room adds 9s patience.'),themes().map((n,i)=>btn('design:'+i,n+(p.designs.includes(i)?'':' $65'),p.theme===i,!p.designs.includes(i)&&p.money<65)).join(''));
      content+='<p>'+L('每間其他分店每日分紅 $5，同時只需親身打理一間。','Each other branch earns $5 daily. Run one shop in person.')+'</p>';
      const traits=names('街坊小店|客流 +2|趕時間外賣客|旺區高消費|夜市食客|家庭客|慢活等候 +25 秒|高級餐飲','Neighbourhood|+2 customers|Busy takeaways|High spenders|Late diners|Family groups|+25s patience|Fine dining');
      content+=districtNames().map((n,i)=>card(n+'　'+traits[i],L('日租 ','Rent ')+cost(rents[i])+L('　餐費 ','　Sales ')+Math.round(distance({...p,district:i})*100)+'%',btn('branch:'+i,p.branches.includes(i)?L('駐店','Manage'):L('開分店 ','Open ')+cost(90+i*35),p.district===i,!p.branches.includes(i)&&p.money<90+i*35))).join('');
    } else if(tab===5){
      content=guests().map((n,i)=>card(n+'　'+'♥'.repeat(p.bonds[i])+'♡'.repeat(3-p.bonds[i]),getRecipeName(favourites[i])+'<br>'+ (p.bonds[i]===3?endings()[i]:p.bonds[i]?memories()[i]:scenes()[i]),btn('invite:'+i,L('邀請','Invite'),i===p.guest)+(p.bonds[i]===3?btn('display:'+i,(p.display===i?L('收起 ','Store '):L('展示 ','Display '))+souvenirs()[i],p.display===i):''))).join('');
    } else content=ledger(p);
    dialog.innerHTML='<header><div><small>'+balance+'</small><h2>'+head+'</h2></div>'+(slots?'':'<b>$'+p.money+'</b>')+btn('close','×')+'</header>'+
      (slots?'':'<aside>'+text(L('口碑','Rep'),p.rep)+text(L('衛生','Hygiene'),p.hygiene)+text(L('士氣','Morale'),p.mood)+'</aside><nav>'+nav.map((n,i)=>btn('tab:'+i,n,tab===i)).join('')+'</nav>')+
      '<main>'+content+'</main><footer><small>'+(saveError?L('無法寫入瀏覽器，暫存至離開頁面。','Session only. Storage unavailable.'):L('自動儲存於此瀏覽器','Auto-saved on this browser'))+'</small>'+(slots?'':btn('back',L('轉簿','Saves'))+btn('open',L('開檔 →','Open →'),true))+'</footer>';
    dialog.querySelector('main')!.scrollTop=scroll;
    const navEl=dialog.querySelector('nav');
    if(navEl)navEl.scrollLeft=navScroll;
  }
  dialog.onclick=e=>{
    const button=(e.target as HTMLElement).closest('button');
    if(!button?.dataset.cmd||button.disabled)return;
    const [a,v]=button.dataset.cmd.split(':');
    const i=Number(v);
    if(a==='close'){dialog.close();return;}
    if(a==='back'){slot=-1;draw(true);return;}
    if(a==='slot'){slot=i;p=read(slot)??initial();tab=0;}
    if(a==='tab')tab=i;
    if(a==='open'){dialog.close();launch(slot,p,sim,start);return;}
    if(a==='level')p.difficulty=i;
    if(a==='event'){p.choice=i;if(i===1)p.money-=15;}
    if(a==='menu'){
      const id=RECIPE_LIST[i].id;
      p.menu=p.menu.includes(id)?p.menu.filter(n=>n!==id):[...p.menu,id];
    }
    if(a==='stock'){p.stock[i]++;p.money-=4;}
    if(a==='undo'){p.stock[i]--;p.money+=4;}
    if(a==='job')p.crew=p.crew.includes(i)?p.crew.filter(n=>n!==i):[...p.crew,i];
    if(a==='clean'){p.money-=10;p.hygiene=cap(p.hygiene+30);}
    if(a==='meal'){p.money-=12;p.mood=cap(p.mood+20);}
    if(a==='tool'){p.tools.push(i);p.money-=prices[i];}
    if(a==='design'){if(!p.designs.includes(i)){p.money-=65;p.designs.push(i);}p.theme=i;}
    if(a==='branch'){if(!p.branches.includes(i)){p.money-=90+i*35;p.branches.push(i);}p.district=i;}
    if(a==='rename')p.name=dialog.querySelector('input')!.value.trim().slice(0,14)||p.name;
    if(a==='display')p.display=p.display===i?-1:i;
    if(a==='invite')p.guest=i;
    save(slot,p);
    draw(['slot','tab'].includes(a));
  };
  draw();
  dialog.showModal();
}
