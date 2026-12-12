// All locations and cargo use persistent numeric IDs. Append new entries without reordering.
export const regions = [
  ['晨曦群島','Dawn Isles'], ['櫻風諸島','Cherry Reach'], ['星燈空港','Starlight Port'],
  ['冰霧北境','Frost North'], ['雷暴群島','Stormbelt'], ['遺忘天域','Forgotten Sky']
]
export const chapters = [0,8,18,28,38,50,60]
export function regionFor(mission) {
  return chapters.slice(1,6).filter(start => mission >= start).length
}

export const islands = [
  [0,0,0,0,36,'風車梯田','Windmill Terraces'],
  [0,-98,14,-143,33,'溫室果園','Glasshouse Orchard'],
  [0,134,5,-129,34,'藍燈港灣','Blue Lantern Bay'],
  [0,6,31,-274,35,'日落鐘園','Sunset Bell Garden'],
  [0,-171,8,41,30,'鵝絨牧場','Downy Meadow'],
  [0,6,17,165,29,'棉雲村','Cotton Village'],
  [0,164,10,51,32,'朝露茶莊','Dew Tea House'],

  [1,312,19,-33,33,'櫻花渡','Cherry Ferry'],
  [1,322,40,-207,29,'飛瀑神社','Falls Shrine'],
  [1,482,12,-129,35,'紙傘町','Paper Parasol'],
  [1,476,30,61,30,'風鈴小徑','Chime Trail'],
  [1,648,49,-35,31,'紅葉山','Maple Peak'],
  [1,340,6,169,37,'鶴舞溫泉','Crane Springs'],

  [2,192,24,285,37,'星燈空港','Starlight Terminal'],
  [2,361,12,349,32,'夜燈航道','Nightlight Channel'],
  [2,221,48,479,34,'懸崖城','Cliff City'],
  [2,36,15,439,35,'霓虹夜市','Neon Bazaar'],
  [2,-127,36,311,28,'雲軌總站','Skyrail Central'],
  [2,-283,8,408,33,'黃銅船塢','Brass Shipyard'],
  [2,-143,21,539,31,'月牙碼頭','Crescent Quay'],

  [3,-159,16,-323,35,'冰霧峽谷','Frost Canyon'],
  [3,-289,38,-444,30,'冰脊冷鏈','Ice Ridge Depot'],
  [3,-99,50,-574,31,'極光塔','Aurora Tower'],
  [3,83,27,-457,34,'晶雪湖','Crystal Lake'],
  [3,242,11,-335,36,'白熊營地','Bear Camp'],

  [4,-331,11,-192,32,'雷浮標港','Thunder Buoy'],
  [4,-491,28,-272,35,'外海狂風港','Gale Harbor'],
  [4,-635,7,-135,31,'雲眼灣','Eye Bay'],
  [4,-477,42,-49,34,'雷霆觀測站','Thunder Station'],
  [4,-346,24,99,32,'斷橋村','Broken Bridge'],
  [4,-549,14,164,30,'迴聲燈塔','Echo Light'],

  [5,26,31,653,31,'沉睡之門','Sleeping Gate'],
  [5,-162,52,745,33,'水晶花園','Crystal Gardens'],
  [5,186,14,772,35,'遠古郵亭','Ancient Post'],
  [5,4,22,874,31,'星河書庫','Celestial Archives'],
  [5,-178,38,974,36,'歸雲島','Homecloud']
].map(([region,x,y,z,r,zh,en],id)=>({id,region,x,y,z,r,name:[zh,en]}))

export const ships = [
  ['小黃鳥','Canary',5,3,8,0],
  ['蘋果號','Apple',6,5,7,2500],
  ['蜜蜂號','Honeybee',7,3,10,4000],
  ['大海龜','Sea Turtle',4,9,5,6500],
  ['青燕號','Swift',9,3,8,8000],
  ['棉花糖','Marshmallow',5,6,9,10000],
  ['企鵝號','Penguin',6,7,7,14000],
  ['雷鳥號','Thunderbird',8,5,8,18000],
  ['藍鯨號','Blue Whale',4,10,4,25000],
  ['月兔號','Moon Rabbit',8,6,9,32000],
  ['雲龍號','Cloud Dragon',10,7,8,50000],
  ['星航者','Star Voyager',9,8,9,0]
].map(([zh,en,speed,load,handling,price])=>({name:[zh,en],speed,load,handling,price}))

export const goods = [
  ['郵件','Letters',1,'normal',0,'首次試飛，慢慢嚟','No rush on your first flight'],
  ['圖則','Blueprints',1,'normal',0,'穩妥送到收件人手上','Deliver to the addressee'],
  ['陶瓷茶具','Tea set',1,'fragile',0,'避開碰撞，輕放','Avoid impact and land gently'],
  ['玻璃風鈴','Glass chimes',1,'fragile',0,'保持距離，減速靠岸','Leave space and brake early'],
  ['熱湯','Hot soup',1,'warm',120,'趁熱送達','Serve while hot'],
  ['現烤麵包','Fresh rolls',1,'warm',150,'別讓麵包放涼','Beat the chill'],
  ['雪糕','Ice cream',1,'cold',90,'快送或用冷藏箱','Hurry or use refrigeration'],
  ['冷藏鮮果','Chilled fruit',2,'cold',150,'保持低溫','Keep the crate chilled'],
  ['古書','Rare books',1,'rain',0,'雨水會浸壞書頁','Shield pages from rain'],
  ['水彩畫','Watercolours',1,'rain',0,'避開雨帶','Dodge the rain'],
  ['沉木箱','Oak trunk',3,'heavy',0,'慣性大，提早減速','Heavy load, brake early'],
  ['蒸汽機','Steam engine',3,'heavy',0,'上升較慢，預留高度','Allow extra time to climb'],
  ['櫻花苗','Cherry sapling',1,'plant',0,'避開低溫','Keep the roots warm'],
  ['迷途小鳥','Lost chick',1,'plant',0,'遠離寒風','Shelter from the cold'],
  ['精密座鐘','Mantel clock',2,'precise',0,'小心震動，輕力降落','Land softly to protect the gears'],
  ['氣壓計','Barometer',1,'precise',0,'避免震動','Avoid jolts'],
  ['限時郵袋','Priority mail',1,'express',90,'把握順風趕時間','Use the tailwind'],
  ['急救物資','First aid',2,'express',105,'盡快送去救援站','Reach the rescue team in time'],
  ['封蠟包裹','Sealed parcel',1,'special',0,'保持封印完整','Protect the seal'],
  ['星光水晶','Star crystal',2,'special',0,'小心運送稀有晶石','Protect the rare crystal'],
  ['接力信件','Relay letters',1,'relay',0,'依序停靠中繼站','Visit each relay in order'],
  ['巡迴郵袋','Tour satchel',2,'relay',0,'沿途收集郵戳','Collect transit stamps'],
  ['大型傢俬','Furniture',3,'sling',0,'大轉彎後等吊貨回穩','Let the sling settle after turns'],
  ['鋼樑','Steel beams',3,'sling',0,'留意吊掛擺動','Mind the swing']
].map(([zh,en,weight,rule,limit,h,hEn])=>({name:[zh,en],hint:[h,hEn],weight,rule,limit}))

const people = [['阿晴','Ching'],['阿鐵','Tin'],['小米','Mai'],['白博士','Dr White'],['阿梟','Owl'],['洛克船長','Captain Lock'],['神秘收件人','Unknown recipient']]
const types = [['普通配送','Delivery'],['多站配送','Multi-stop'],['緊急速遞','Express'],['吊掛運輸','Sling lift'],['乘客接送','Passenger'],['觀光飛行','Sightseeing'],['郵件尋回','Recovery'],['空中救援','Rescue'],['指定航線','Charter'],['秘密配送','Secret post'],['商業合約','Trade'],['跨區物流','Logistics']]

export function distance({from,via=[],to}) {
  let last=islands[from], total=0
  for (const id of [...via,to]) {
    const next=islands[id]
    total+=Math.hypot(next.x-last.x,next.y-last.y,next.z-last.z)
    last=next
  }
  return Math.round(total)
}
function quote(job) {
  const item=goods[job.good]
  const risk=(item.rule==='normal'?0:70)+(item.limit?50:0)+(item.rule==='sling'?100:0)
  return 120 + 65*item.weight + 90*job.via.length + Math.round(distance(job)*0.55) + risk
}

// Each chapter picks up at the preceding story dock. The post bag is the plot thread.
const story=[]
function task(to,good,actor,kind,zh,en,line,translation,...via) {
  const from=story.at(-1)?.to??0
  const job={from,to,via,good,title:[zh,en],npc:people[actor],dialog:[line,translation],type:types[kind]}
  job.pay=quote(job)+110+regionFor(story.length)*120
  story.push(job)
}
// I. The first letter
task(1,0,0,0,'第一封信','First letter','爺爺間郵局重開喇！跟住導航，將開張信送畀小米。','Grandpa’s post is open again! Follow the marker to Mai.')
task(2,7,2,10,'第一筐收成','First harvest','果園想同海港重新做生意。第一筐蜜柑靠你喇。','The orchard needs a trading partner. Deliver our first oranges.')
task(3,14,1,0,'停咗十年嘅鐘','Ten lost years','修好喇。記住慢慢泊，隻鐘怕震。','All fixed. Ease in gently or the clock may stop again.')
task(4,13,2,7,'跌出巢嘅信差','Feathered courier','呢隻雀仔腳上有個郵局腳環。送佢返牧場啦。','The chick wears a postal ring. Take it back to the farm.')
task(5,5,0,2,'第一爐麵包','Fresh from the oven','村口小朋友等緊早餐，飛快兩步啦！','The children are waiting for breakfast. Make it hot!')
task(6,2,2,0,'借來的瓷杯','Borrowed china','我哋搵到爺爺借落嘅茶具。還畀茶莊老闆呀。','Grandpa borrowed these cups. Return them to the tea house.')
task(0,8,3,6,'舊航海日誌','Old logbook','杯底刻住嘅符號，喺呢本航海日誌都出現過。','The mark on that cup appears in this weathered journal.')
task(6,20,0,1,'未寄出嘅信','Letter in the drawer','櫃桶有封冇地址嘅信。先搵港主認一認個郵戳。','A letter with no address. Ask the harbor master about the stamp.',2)

// II. Letters on the wind
task(7,12,2,0,'櫻花郵戳','Cherry postmark','港主話圖案係櫻花。帶棵花苗去渡頭問路。','A cherry blossom! Bring a sapling as a gift for the ferryman.')
task(8,3,2,0,'風鈴響起','Hear the chime','風鈴掛返上神社，旅人就有路可循。','Hang a chime at the shrine so travelers can find the path.')
task(9,9,4,6,'褪色嘅畫','Faded picture','幅畫一路收埋喺屋簷下，千祈唔好畀雨淋濕。','This painting spent years under the eaves. Keep it dry.')
task(10,16,0,2,'紙傘來信','Paper express','畫師認得幅畫，快啲通知風鈴匠。','The artist knows this view! Get word to the chime maker.')
task(11,21,5,5,'紅葉觀光團','Maple tour','帶團友繞過紙傘町同神社，再上山頂。','Take the scenic route through the town and shrine.',9,8)
task(12,4,2,2,'泉邊晚餐','Dinner at the springs','山腳間旅店爐頭壞咗，送鍋熱湯過去。','The inn stove is broken. Their guests need a hot meal.')
task(9,22,1,3,'工匠新枱','Workshop desk','試吓吊起張枱。轉彎之後等佢定返先泊。','Try the sling. Let the desk stop swinging before docking.')
task(7,10,5,10,'渡頭第一單','Ferry trade','船隊落咗第一張單。箱貨好重，預早收慢。','Our first trade deal. Start braking early with this trunk.')
task(10,18,4,9,'月下封蠟','Wax and moonlight','個封蠟印同你封信一樣。問吓風鈴匠。','The wax seal matches yours. Show it to the chime maker.')
task(12,20,0,8,'通往星燈','Road to Starlight','信上嘅郵戳欠咗半邊。去渡頭蓋印，攞張入城紙。','Half the postmark is missing. Get an entry pass at the ferry.',7)

// III. City of light
task(13,1,1,0,'空港入境','Arrival papers','有張舊圖則藏咗喺入城紙入面。','There’s a folded blueprint inside the arrival papers.')
task(14,15,3,4,'博士夜航','Night shift','帶埋我同氣壓計過去。夜燈航道缺人當值。','Take me and my barometer to the night watch.')
task(15,23,1,3,'懸崖新橋','Cliff span','空港要駁通懸崖城，靠你吊條鋼樑過去。','Lift the bridge beam into Cliff City.')
task(16,6,2,2,'夜市特賣','Night special','趁雪糕未溶，送到夜市攤檔！','Race the melting ice cream down to the night market!')
task(17,17,4,7,'尾班車','Last train','雲軌急停，有乘客受傷。快送急救箱。','The skyrail stopped suddenly. Rush this kit to the injured.')
task(18,11,1,10,'船塢開工','Back to work','火車引擎要返廠，揀條平穩航線。','Return the rail engine for repairs. Choose a smooth route.')
task(19,20,0,1,'第一位同事','First recruit','幫新同事巡一次站，教佢認路。','Show our new recruit the central stations.',17,16)
task(15,9,5,6,'星燈地圖','Light map','碼頭執到一幅手繪航線圖，入面有爺爺個名。','A route map washed ashore. Your grandfather signed it.')
task(13,18,4,9,'燈塔暗號','Beacon code','封蠟印其實係座燈塔！由空港翻查出發紀錄。','The seal is a lighthouse. Check the flight records.')
task(3,21,3,11,'北行通行證','Northern permit','紀錄指向冰霧峽谷。去舊郵局蓋印，再去鐘園集合。','The logs point north. Stamp the permit at home and meet at the bells.',0)

// IV. Frozen route
task(20,10,5,10,'重開北線','Northern freight','峽谷冇收過一封信足足十年，今次帶埋補給。','No post in ten years. Bring supplies for the canyon.')
task(21,7,2,0,'雪地果籃','Snow basket','營地需要新鮮水果。送去冷鏈站分發。','The camp needs fruit. Take it to the cold store.')
task(22,17,3,7,'極光求救','Aurora SOS','極光塔發出求救訊號，醫療隊已經出發。','The tower sent a distress call. Bring the medical supplies.')
task(23,15,3,4,'湖面讀數','Lake readings','載我去湖邊量氣壓。塔頂嘅讀數好古怪。','Fly me down to the lake. The tower readings look strange.')
task(24,4,0,2,'暖手暖心','Hand warmers','營地熄咗火，快啲送熱湯過去。','The campfire is out. Bring something warm.')
task(20,12,2,0,'雪中櫻','Cherry in the snow','將最後一棵樹苗帶去避風嘅峽谷。','Carry the last seedling to the sheltered canyon.')
task(22,23,1,3,'起回天線','Antenna lift','塔頂天線冧咗，吊起新支架。','Lift a fresh mast up to the damaged tower.')
task(21,8,4,6,'冰封名冊','Frozen names','積雪下面有份舊郵差名冊，攞去冷鏈站解凍。','An old courier ledger! Let the depot thaw it safely.')
task(24,20,5,8,'失蹤船員','Missing crew','名冊上有我個副手。沿途問吓佢最後去向。','My first mate is listed. Ask at each station.',20,23)
task(20,18,3,9,'雷雲深處','Into thunder','副手留低嘅座標，正正就喺雷暴中心。','The coordinates point right into the storms.')

// V. The storm
task(25,15,3,0,'第一個浮標','First buoy','幫我帶個氣壓計去西面港口校準。','Take a barometer west for calibration.')
task(26,17,5,7,'外海急件','Gale emergency','副手仲活住！外海港急需藥物。','My mate is alive! Gale Harbor needs medicine.')
task(27,22,1,3,'避風屋','Storm shelter','避風屋欠幾張床。記住畀吊貨留位。','The shelter needs beds. Leave room for your sling.')
task(28,14,3,0,'校準風暴鐘','Storm clock','座鐘用嚟預測風眼，落地小心啲。','The clock tracks the storm eye. Touch down gently.')
task(29,21,4,8,'追蹤風向','Wind survey','逐個站收集觀測紀錄，送到斷橋村。','Collect weather logs for the village.',26,25)
task(30,11,1,10,'熄滅嘅燈','Blackout','燈塔要換引擎先點得返著。','A new engine will bring the beacon back.')
task(29,23,5,3,'重建斷橋','Bridge lift','燈塔照到條斷橋喇，運新鋼樑入村。','The beacon reveals the broken bridge. Bring fresh steel.')
task(27,13,2,7,'信鳥歸家','Bird in the gale','呢隻信鳥同牧場嗰隻一樣，都戴住腳環。','Another banded bird! Return it to the bay.')
task(26,8,5,6,'副手回憶錄','The mate’s tale','原來十年前爺爺入過風眼，佢救返成船人。','Grandpa entered the storm ten years ago and saved our crew.')
task(28,19,3,9,'藏在光裡','Light within','佢留低嘅水晶同燈塔發出一樣嘅光。','His crystal glows just like the lighthouse.')
task(30,20,4,1,'重新連線','Relighting','通知各站一齊點燈，拼出最後一段航道。','Signal the stations to light up the hidden route.',25,29)
task(19,21,0,11,'月牙集結','Crescent rendezvous','六個地區嘅線索齊晒。返郵局拎信先出發。','All six clues fit. Fetch the letter at home before we leave.',0)

// VI. The last recipient
task(31,18,0,9,'沉睡之門','The sleeping gate','封信一直等緊呢一日。將封蠟對準門上個印。','The letter has waited so long. Match its seal to the gate.')
task(32,19,3,0,'共鳴花園','Resonance','水晶喺度震。試吓帶去花園。','The crystal is humming. Try the garden.')
task(33,13,2,7,'帶路嘅鳥','Follow the bird','隻雀認得呢度！帶佢返古代郵亭。','The bird knows this place! Take it to the old post.')
task(34,8,4,6,'最後一頁','Last page','郵亭只有半本日誌。書庫或者有另一半。','Half a journal. Perhaps the archives hold the rest.')
task(31,14,1,0,'時間鑰匙','Time key','日誌話要喺大門放返隻舊鐘。','The journal says to return the clock to the gate.')
task(33,23,5,3,'再起郵亭','Rebuild','大家夾手夾腳，等郵亭再開門。','One last steel lift and the old post can reopen.')
task(32,12,2,0,'帶回春天','Spring returns','種返爺爺最鍾意嘅櫻花，佢一定會開心。','Plant his favorite tree in the garden.')
task(34,21,0,8,'失落郵戳','Missing stamp','終於搵到另一半郵戳！去蓋齊最後兩個印。','The matching stamp! Collect the final two impressions.',31,33)
task(33,9,6,6,'收件人畫像','Portrait','畫入面係爺爺、婆婆，同一個揸住小黃鳥嘅細路。','Grandpa, Grandma and a child holding a toy Canary.')
task(35,18,6,11,'最後的收件人','The last recipient','「畀長大後嘅你。多謝你將大家重新連起嚟。歡迎返屋企。」','“To you, all grown up. Thank you for bringing everyone together. Welcome home.”',32)
export const missions = story

// Do not reroll on closing the dispatch board or reloading a save.
export function offers(state) {
  const from=state.port
  let seed=(((state.day+1)*2377+(state.delivered+1)*7727+from*199)>>>0)
  function pick(list) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    return list[Math.floor(seed/4294967296*list.length)]
  }
  const region=regionFor(state.mission)
  const area=Math.max(region,islands[from].region)
  const ports=islands.filter(i=>i.id!==from && (state.mode!=='story'||i.region<=area)).map(i=>i.id)
  // Keep an affordable, short order available at every port.
  ports.sort((a,b)=>distance({from,to:a})-distance({from,to:b}))
  const manifest=[pick([1,2,5,9,12]), pick([4,6,7,16,17]), pick([3,8,13,14,15,18,19]), pick([10,11,22,23]), pick([20,21])]
  return manifest.map((good,index)=>{
    const to=index===0?ports[0]:pick(ports)
    ports.splice(ports.indexOf(to),1)
    const via=index===4 ? [pick(ports)] : []
    const kind=index===4?1:good===17?7:good>=22?3:index===1?2:index===3?10:0
    const item=goods[good]
    const job={from,to,via,good,title:item.name,npc:pick(people.slice(0,6)),dialog:item.hint,type:types[kind]}
    job.pay=quote(job)
    return job
  })
}

export function settlement(state,job,grade) {
  const {pay,condition}=job
  const item=goods[job.good]
  const lines=[['基本報酬','Base fare',pay]]
  function line(zh,en,value) {
    if(Math.round(value)) lines.push([zh,en,Math.round(value)])
  }
  const intact=condition>=92
  const onTime=item.limit>0 && job.elapsed<=item.limit
  const success=condition>=65 && grade>0
  state.combo=success ? state.combo+1 : 0
  if(job.risk>=5)line('風雪津貼','Storm pay',pay*.15)
  if(job.manual>=5&&grade>=2)line('手動飛行','Pilot skill',pay*.12)
  if(job.type?.[1]==='Passenger'&&!job.comfortLost&&grade>0)line('舒適旅程','Smooth ride',pay*.18)
  if(job.type?.[1]==='Secret post'&&((9+(state.time||0)/60)%24>=19||(9+(state.time||0)/60)%24<5))line('夜航津貼','Night shift',pay*.2)
  if (intact) line('貨物完好','Pristine cargo',pay*.20)
  if (condition<65) line('貨損','Damage',-pay*.35)
  if (item.limit>0) {
    if(onTime) line('準時送達','On time',pay*.15)
    else line('逾時','Late',-pay*.15)
  }
  const facilities=state.facilities??[]
  const tips=[0,0,.15,.25][grade]
  if(tips) line('泊位小費','Dock tip',pay*(tips+(facilities.includes(8)?.05:0)))
  if(state.combo>1) line('連續配送','Streak',pay*Math.min(.30,(state.combo-1)*.03))
  if(!job.story && facilities.includes(6)) line('分類中心','Sorting center',pay*.1)
  line('特殊設備','Instruments',pay*((state.mods?.[state.ship]?.[5]??1)-1)*.04)
  if(state.crew){
    for(const id of state.staff)state.crew[id]++
    const merit=state.staff.reduce((n,id)=>n+Math.min(4,Math.floor(state.crew[id]/5)),0)
    line('團隊經驗','Crew experience',merit*15)
  }
  if(state.staff.includes(0)) {
    const income=120+state.branches.length*30
    line('分站代送','Staff routes',income*(facilities.includes(5)?1.2:1))
  }
  if(state.staff.includes(1) && onTime) line('速遞員','Express courier',100)
  state.cash+=lines.reduce((sum,row)=>sum+row[2],0)
  state.xp+=10+5*grade+(intact?10:0)+(job.story?25:0)
  state.delivered++
  if(job.story && state.mission<missions.length) state.mission++
  return lines
}
