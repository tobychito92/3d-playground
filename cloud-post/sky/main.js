import {sideOffer,certified,letter,ambience,radar} from './extras.js'
import * as T from 'three'
import {makeWorld} from './world.js'
import {Flight} from './flight.js'
import {thumbLayout,thumbDeflection,thumbChannels} from './thumb.js'
import {makeShip} from './fleet.js'
import {islands,regions,regionFor,missions,ships,goods,offers,settlement,distance} from './career.js'
import {shop} from './shop.js'
import {explore} from './explore.js'
import {office, tickOffice, passengerOffers, passengerTrip, tickTrip, closeTrip, seatCapacity, seatsFor, activeContract, bidContract, contractLeg, settleContract} from './operations.js'

const $=id=>document.getElementById(id)
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
function write(k,d){try{localStorage.setItem(k,JSON.stringify(d))}catch{toast(t('未能儲存，請匯出備份','Storage unavailable. Export a backup.'))}}
const prefs={slot:1,en:false,sound:true,assist:true,quality:3,oneHand:"off",...read('sky.settings',{})}
const t=(zh,en)=>prefs.en?en:zh
const coarseTouch=matchMedia('(any-pointer: coarse)')
const activeThumbSide=()=>thumbLayout(prefs.oneHand,coarseTouch.matches)
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const tr=a=>esc(t(...a))
const name=id=>tr(islands[id].name)
const item=j=>goods[j.good]
const key=n=>'sky.career.'+n
const fresh=()=>({version:2,crew:[0,0,0,0,0,0],friends:[],mission:0,cash:0,xp:0,day:1,time:0,port:0,delivered:0,combo:0,level:1,staff:[],facilities:[],branches:[],owned:[0],ship:0,mods:{0:[1,1,1,1,1,1]},looks:{0:{color:'',pattern:0,flag:0,trail:0,charm:0,name:''}},gear:[],equipment:[],collection:{},mode:'story',cargo:[],visited:[0],records:{},license:0,perfect:0,rings:0})
function valid(d){
  try{
    const ids=(a,n)=>Array.isArray(a)&&a.every(k=>Number.isInteger(k)&&k>=0&&k<n)
    if(!d||d.version!==2||!Object.keys(fresh()).every(k=>Object.hasOwn(d,k)&&typeof d[k]===typeof fresh()[k]))return false
    if(![d.cash,d.xp,d.time,d.combo,d.delivered,d.mission,d.license,d.level,d.port,d.ship,d.rings,d.perfect,d.day].every(n=>Number.isFinite(n)&&n>=0))return false
    if(!Number.isInteger(d.mission)||d.mission>60||!islands[d.port]||!Number.isInteger(d.license)||d.license>5||!Number.isInteger(d.level)||d.level<1||d.level>5)return false
    if(!ids(d.crew,10000000)||d.crew.length!==6)return false
    if(!ids(d.owned,12)||!d.owned.includes(d.ship)||!d.owned.includes(0)||!ids(d.staff,6)||!ids(d.equipment,10)||!ids(d.gear,10)||!ids(d.facilities,9)||!ids(d.branches,36)||!ids(d.visited,36)||!ids(d.friends,7))return false
    if(!d.owned.every(k=>ids(d.mods[k],6)&&d.mods[k].length===6&&d.mods[k].every(n=>n>0)&&typeof d.looks[k]?.name==='string'&&(!d.looks[k].color||/^#[a-f0-9]{6}$/i.test(d.looks[k].color))))return false
    if(!d.collection||!d.records||!Array.isArray(d.cargo)||d.cargo.length>16||d.cargo.filter(j=>j.story).length>1)return false
    const ev=d.collection.event
    if(ev&&(!ids([ev.i],8)||![ev.x,ev.y,ev.z,ev.until].every(Number.isFinite)))return false
    const scenery=stops=>Array.isArray(stops)&&stops.length<=3&&stops.every(p=>p&&[p.x,p.y,p.z].every(n=>Number.isFinite(n)&&Math.abs(n)<2000))
    return d.cargo.every(j=>goods[j.good]&&ids(j.via,36)&&ids([j.from,j.to],36)&&[j.pay,j.condition,j.elapsed,j.stop].every(Number.isFinite)&&(!j.story||missions[d.mission]?.to===j.to)&&
      (!j.transit||(typeof j.transit.id==='string'&&ids([j.transit.kind],2)&&ids([j.transit.seats],6)&&scenery(j.transit.stops)))&&
      (!j.trip||(ids([j.trip.kind],2)&&ids([j.trip.seats],6)&&scenery(j.trip.stops)&&[j.trip.comfort,j.trip.elapsed,j.trip.deadline,j.trip.seen].every(n=>Number.isFinite(n)&&n>=0)&&Number.isInteger(j.trip.seen)&&j.trip.seen<=j.trip.stops.length)))
  }catch{return false}
}
const stored=read(key(prefs.slot))
if(stored?.version===2)stored.crew??=fresh().crew
const s=valid(stored)?stored:fresh()
office(s)
if(stored&&!valid(stored))write('sky.recovery.'+prefs.slot,stored)
let switching=false
let home=true,landed=true,auto=false,view=0,nav=null,tracking=null,photo=false,panel='',cleanup,back,tipTimer,elapsed=0,ship,signature='',session=null
const body=$('body')
const specialist=(id)=>s.staff.includes(id)?Math.min(4,Math.floor(s.crew[id]/5)):0
const load=()=>s.cargo.reduce((a,j)=>a+(j.transit?0:item(j).weight),0)
const seats=()=>s.cargo.reduce((sum,j)=>sum+seatsFor(j),0)
const cabins=()=>seatCapacity(ships[s.ship])
const tourPoint=()=>nav==null&&!stops.length?s.cargo[0]?.trip?.stops[s.cargo[0].trip.seen]:null
const tourLabel=()=>t('觀景點 ' ,'Lookout ')+((s.cargo[0]?.trip?.seen??0)+1)+' / 3'
const capacity=()=>ships[s.ship].load+s.mods[s.ship][3]-1+Number(s.staff.includes(4))+Number(specialist(4)>=3)+Number(s.facilities.includes(2))
const next=j=>j.via[j.stop]??j.to
let stops=[]
const target=()=>islands[nav??stops[0]??(s.cargo.length?next(s.cargo[0]):null)]
const point=a=>new T.Vector3(a.x,a.y+.81,a.z+.56*a.r)
const scene=new T.Scene(),camera=new T.PerspectiveCamera(56,1,.25,1900)
const renderer=new T.WebGLRenderer({canvas:$('world'),antialias:true,powerPreference:'high-performance'})
const world=makeWorld(scene,islands)
const f=new Flight(islands)
f.spawn(s.port)
const dispatchModels=new Map()
function drawDispatch(time,dt){
  for(const mesh of dispatchModels.values())mesh.visible=false
  if(home||session)return
  for(const job of office(s).routes){
    if(job.progress>=job.eta)continue
    const a=islands[job.from],b=islands[job.to],p=job.progress/job.eta
    const x=T.MathUtils.lerp(a.x,b.x,p),z=T.MathUtils.lerp(a.z,b.z,p)
    if(Math.hypot(x-f.pos.x,z-f.pos.z)>350)continue
    let model=dispatchModels.get(job.worker)
    if(!model){
      model=makeShip(job.worker===0?1:2,[1,1,1,1,1,1],{color:job.worker===0?'#5fd1be':'#ffb354',pattern:1,flag:1,trail:0,charm:0,name:''},[])
      model.scale.setScalar(.68);scene.add(model);dispatchModels.set(job.worker,model)
    }
    model.visible=true
    model.position.set(x,Math.max(a.y,b.y)+45+Math.sin(Math.PI*p)*22,z)
    model.rotation.y=Math.atan2(a.x-b.x,a.z-b.z)
    model.userData.update({time,dt,speed:17,boost:false,load:.25,sling:false,swingX:0,swingZ:0})
  }
}
function save(){
  if(switching)return
  write('sky.settings',prefs)
  if(!session)write(key(prefs.slot),s)
  $('funds').textContent='$'+s.cash.toLocaleString()
}
function toast(msg){$('toast').textContent=msg;$('toast').className='on';clearTimeout(tipTimer);tipTimer=setTimeout(()=>$('toast').className='',2800)}
const context={s,t,save,toast,close,el:body,track:p=>{stops=[];tracking=p;nav=null;auto=false;fly()},
  encounter:(title,subtitle,choices)=>modal('encounter',title,box(esc(subtitle),'main')+
    row(...choices.map(([id,label])=>btn('event:'+id,esc(label),'sea'))),close,true)}
const journal=explore(context,scene)
const bgm=new Audio('../assets/audio/bgm_sky_post.mp3')
bgm.loop=true;bgm.volume=.24
const sounds=Object.fromEntries(['boost','bump','click','deliver','dock','pickup'].map(k=>[k,new Audio('../assets/audio/sfx_'+k+'.wav')]))
let audio,osc,volume,windMusic
function unlock(){
  if(!prefs.sound)return
  if(!audio&&window.AudioContext){
    audio=new AudioContext();windMusic=ambience(audio);osc=audio.createOscillator();volume=audio.createGain()
    osc.type='triangle';osc.connect(volume).connect(audio.destination);volume.gain.value=0;osc.start()
  }
  audio?.resume().catch(()=>{})
  if(bgm.paused)bgm.play().catch(()=>{})
}
function sound(k){if(prefs.sound){const a=sounds[k];a.volume=.4;a.currentTime=0;a.play().catch(()=>{})}}
addEventListener('pointerdown',unlock)
const btn=(id,label,cl='',disable=false)=>'<button class="'+cl+'" data-act="'+id+'" '+(disable?'disabled':'')+'>'+label+'</button>'
const row=(...a)=>'<div class="row">'+a.join('')+'</div>'
const box=(txt,cl='')=>'<div class="ticket '+cl+'">'+txt+'</div>'
const money=n=>'$'+Math.round(n).toLocaleString('en-US')
const weatherNames=[['晴','Clear'],['多雲','Clouds'],['雨','Rain'],['霧','Mist'],['強風','Wind'],['雪','Snow'],['雷暴','Storm'],['彩虹','Rainbow'],['極光','Aurora']]
const dayTime=()=> (9+s.time/60)%24
const clock=()=>[Math.floor(dayTime()),Math.floor(s.time%60)].map(x=>('0'+x).slice(-2)).join(':')
let region=islands[s.port].region,weather=0
function forecast(t=0){
  const i=Math.floor((s.time+t)/75)
  if(session)return session.weather
  return [[0,1,7,2,0,4],[1,7,0,4,2,3],[2,0,3,1,4,7],[5,3,4,8,5,1],[4,6,2,6,1,4],[8,3,7,1,0,4]][region][i%6]
}
function title(){
  $('title').classList.toggle('english',prefs.en)
  document.documentElement.lang=t('zh-Hant','en')
  $('logo').innerHTML=t('雲上郵差','Cloud Post')+'<b>2</b>'
  $('sub').textContent=t('SKYBOUND EXPRESS','SKYBOUND EXPRESS')
  $('utilities').innerHTML='<a class="sky-back" href="../../">← '+t('遊樂場','Playground')+'</a>'+btn('lang',t('EN','中文'))+btn('settings','⚙ '+t('設定','Settings'))
  $('launch').innerHTML=btn('career','<span>▶　'+(s.delivered||s.cargo.length?t('繼續旅程','Continue'):t('展開旅程','Start career'))+'</span><small>'+s.mission+' / 60</small>','gold')+
    btn('modes',t('飛行模式','Flight modes'))+btn('garage',t('飛艇工場','Hangar'))
  $('base').innerHTML=btn('slots',t('生涯存檔','Saves'))+btn('office',t('郵局','Office'))+btn('journal',t('圖鑑','Journal'))+'<a class="link" href="../">'+t('舊版 ↗','Classic ↗')+'</a>'
}
function clear(){cleanup?.();cleanup=null;resetInput();panel='';$('overlay').hidden=true;body.replaceChildren()}
function modal(id,label,html='',onBack=close,slim=false){
  clear();panel=id;back=onBack;$('overlay').hidden=false
  $('heading').textContent=label;$('funds').textContent=money(s.cash)
  $('overlay').firstElementChild.className=slim?'slim':''
  body.innerHTML=html;body.scrollTop=0
  $('dismiss').focus({preventScroll:true})
}
function close(){clear();if(home)title();else hud()}
$('dismiss').onclick=()=>back()
function mainMenu(){
  if(!session){landed=true;f.spawn(s.port)}
  if(session){
    const records=s.records,license=s.license
    Object.assign(s,session.saved,{records,license});session=null
    landed=true;f.spawn(s.port)
  }
  auto=false;tracking=null;nav=null;stops=[];home=true;photo=false;save()
  $('hud').hidden=true;$('title').hidden=false;close()
}
function fly(){
  home=false;$('title').hidden=true;$('hud').hidden=false;clear();hud();save()
}
function pick(id){nav=id;tracking=null;auto=false;stops=[]}
function board(){
  if(session)return
  let story=missions[s.mission]
  const here=story?.from===s.port
  let content='<div class="tag">'+tr(regions[islands[s.port].region])+'　·　'+clock()+' '+tr(weatherNames[forecast()])+
   ((s.gear.includes(9)||s.staff.includes(3)||s.facilities.includes(4))?' → '+tr(weatherNames[forecast(75+specialist(3)*12)]):'')+'</div>'
  content+=row(btn('map',t('航線圖','Map'),'line'),btn('garage',t('工場','Hangar'),'line'),btn('office',t('郵局 Lv.','Office Lv.')+s.level,'line'),btn('journal',t('圖鑑','Journal'),'line'))
  content+='<h3>'+t('貨艙','Hold')+'　'+load()+' / '+capacity()+'　<span class="muted">'+tr(ships[s.ship].name)+'</span></h3>'
  content+=cargoList()
  if(!s.cargo.some(j=>j.story)){
    if(story){
      content+=box('<div class="tag">'+t('第 ','Chapter ')+(regionFor(s.mission)+1)+'　•　'+(s.mission+1)+' / 60　'+tr(story.npc)+'</div><h3>'+tr(story.title)+'</h3><p>'+tr(story.dialog)+'</p>'+
      (here?card(story,'story'):row(btn('returnStory',t('導航至取件點 · ','Fly to pickup · ')+name(story.from),'sea'))),'main')
    }else content+=box(t('最後一封信已送達。爺爺嘅郵路再次連接六大群島。星航者已解鎖！','The final letter arrived. All six regions are connected. Star Voyager unlocked!'),'main')
  }
  if(s.mission===0&&!s.delivered)content+=box(t('先接主線郵件，按「起飛」。可用自動領航試飛，或按 W 前進、A / D 轉向、E / Q 升降、Shift 加速、空白鍵制動。飛近黃色光柱，對準圓形泊位慢慢降落。','Take the story letter, then launch. Use Pilot or steer with WASD, E/Q altitude, Shift boost and Space brake. Descend slowly on the marked pad.' ))
  const trips=passengerOffers(s)
  if(s.mission>=2)content+='<h3>'+t('客運','Passenger service')+'　'+seats()+'/'+cabins()+'　'+t('座','seats')+'</h3><div class="grid2">'+trips.map((j,i)=>box(card(j,'trip-'+i))).join('')+'</div>'
  if(s.level>=5){
    const contract=activeContract(s), leg=contractLeg(s)
    if(contract){
      const pickup=contract.route[contract.next]
      content+=box('<h3>'+t('分站合約','Branch contract')+'　'+contract.next+'/3</h3><p>⏱ '+Math.ceil(contract.until-s.time)+'s · '+contract.route.map(name).join(' → ')+'</p>'+
        (leg?card(leg,'contract'):row(btn('goto-contract',t('飛去取件','Fly to pickup')+' · '+name(pickup),'line'))),'main')
    }else if([0,...s.branches].includes(s.port)&&office(s).finishedDay!==s.day){
      content+=box('<h3>'+t('分站專屬合約','Branch logistics contract')+'</h3>'+t('三程配送，完成有額外獎金。','Complete three legs for a contract bonus.')+row(btn('bid-contract',t('簽約','Sign contract'),'sea')))
    }
  }
  const friend=sideOffer(s),pro=certified(s)
  if(friend)content+=box('<div class="tag">'+tr(friend.npc)+' · '+tr(friend.title)+'</div><p>'+tr(friend.dialog)+'</p>'+card(friend,'friend'))
  if(pro)content+=box(card(pro,'pro'))
  content+='<h3>'+t('順路委託','Local jobs')+'</h3><div class="grid2">'+offers(s).map((j,i)=>box(card(j,i))).join('')+'</div>'
  content+='<div style="position:sticky;bottom:-12px;padding:8px;background:#fff9ed">'+row(btn('home',t('主頁','Home'),'line'),btn('launch',stops.length?t('下一航點 →','Next stop →'):s.cargo.length?t('起飛派送 →','Depart →'):t('自由起飛 →','Free flight →'),'gold'))+'</div>'
  modal('board',name(s.port).replaceAll('&#39;',"'"),content,home?close:fly)
}
function card(j,id){
  const g=item(j),trip=passengerTrip(j),full=load()+(j.transit?0:g.weight)>capacity()||seats()+(trip?.seats??0)>cabins(),
    taken=s.cargo.some(k=>!k.story&&(j.transit?k.transit?.id===j.transit.id:!k.transit&&k.from===j.from&&k.to===j.to&&k.good===j.good))
  if(j.transit)return '<div class="tag">'+tr(j.type)+'　·　'+distance(j)+'m　·　'+money(j.pay)+'</div><h3>'+tr(j.npc)+' → '+name(j.to)+'</h3><div class="muted">'+tr(j.dialog)+' · '+trip.seats+' '+t('座','seats')+'</div>'+
    row(btn('take:'+id,full?t('座位已滿','Cabin full'):taken?t('已登艇','Boarded'):t('＋ 登艇','＋ Board'),'sea',full||taken))
  return '<div class="tag">'+tr(j.type)+'　·　'+distance(j)+' m　·　'+money(j.pay)+'</div><h3>'+tr(g.name)+' → '+name(j.to)+'</h3><div class="muted">'+tr(g.hint)+(g.limit?' · '+g.limit+'s':'')+' · '+g.weight+t(' 格',' units')+(j.via.length?'<br>'+t('途經 ','Via ')+j.via.map(name).join(' → '):'')+'</div>'+
    row(btn('take:'+id,full?t('貨艙已滿','Hold full'):taken&&id!=='story'?t('已接','Loaded'):t('＋ 接單','＋ Load'),id==='story'?'sea':'line',full||taken&&id!=='story'))
}
function cargoList(){
  return s.cargo.map((j,i)=>box('<span class="tag">'+(i===0?'◆ ':'')+(j.story?t('主線 · ','Story · '):'')+Math.ceil(j.trip?.comfort??j.condition)+'%　'+money(j.pay)+'</span>　'+tr(j.transit?j.npc:item(j).name)+' → '+name(next(j))+(j.trip?.stops.length?'　'+j.trip.seen+'/'+j.trip.stops.length:'' )+
    row(btn('first:'+i,t('設為下一站','Set next'),'sea'),btn('drop:'+i,t('退單','Cancel'),'line',!!session)))).join('')
}
function take(id){
  const story=id==='story', j=story?missions[s.mission]:id==='friend'?sideOffer(s):id==='pro'?certified(s):id==='contract'?contractLeg(s):id.startsWith('trip-')&&s.mission>=2?passengerOffers(s)[+id.slice(5)]:offers(s)[+id]
  if(!j||!landed||j.from!==s.port||load()+(j.transit?0:item(j).weight)>capacity())return
  const trip=passengerTrip(j)
  if(seats()+(trip?.seats??0)>cabins()||s.cargo.length>=16||
     s.cargo.some(k=>story?k.story:j.transit?k.transit?.id===j.transit.id:!k.story&&!k.transit&&k.good===j.good&&k.from===j.from&&k.to===j.to))return
  s.cargo.push({...j,story,elapsed:0,condition:100,stop:0,...(trip?{trip}:{})});nav=null;tracking=null;auto=false;s.mode=s.mode==='endless'?'endless':'story'
  sound('pickup');save();board()
}
function quality(){return prefs.quality===3?(innerWidth<800?0:1):prefs.quality}
function resize(){
  camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
  renderer.setPixelRatio(Math.min(devicePixelRatio,[.85,1.25,1.8][quality()]))
  renderer.setSize(innerWidth,innerHeight)
}
addEventListener('resize',resize);resize()
function settings(){
  const toggle=x=>x?t('開','On'):t('關','Off')
  const hand=activeThumbSide()??'off'
  const handChoices=coarseTouch.matches?box('<strong>'+t('單手操作','One-hand touch')+'</strong>'+
    row(...[['off',t('關','Off')],['left',t('左手','Left')],['right',t('右手','Right')]].map(([value,label])=>
      '<button type="button" class="'+(hand===value?'sea':'line')+'" data-act="thumb:'+value+'" aria-pressed="'+(hand===value)+'">'+label+'</button>'))+
    '<small>'+t('左右扭軚；撳「飛行／升降」切換上下方向。放手就停止輸入。','Move left/right to turn. Tap Flight/Lift to choose the stick’s up/down action. Release to stop input.')+'</small>'):''

  modal('settings',t('飛行設定','Flight settings'),
    row(btn('sound',t('音效 ','Sound ')+toggle(prefs.sound),'line'),btn('assist',t('輔助降落 ','Assist ')+toggle(prefs.assist),'line'),btn('lang',t('English','繁體中文'),'line'))+
    row(btn('quality',t('畫質 · ','Quality · ')+t(['低','中','高','自動'],['Low','Medium','High','Auto'])[prefs.quality],'sea'))+handChoices+
    box(t('W / S 前進後退，A / D 轉向，E / Q 升降，Shift 加速，空白鍵制動。C 換鏡頭，M 地圖，P 暫停。手機用左搖桿、右方升降及加速掣，拖動畫面轉視角。','W/S throttle, A/D turn, E/Q up/down, Shift boost, Space brake. C camera, M map, P pause. On touch, use the left stick, right controls and drag to look.'))+
    box(t('黃色光柱指向目的地，穿過青色氣流環可連鎖加速。領航期間手動操控即可接管。','Follow gold beams to your destination. Chain teal wind rings for boost. Steer to override Pilot.')),home?close:pause,true)
}
function pause(){
  auto=false
  modal('pause',t('航程暫停','Paused'),row(btn('resume',t('繼續飛行','Resume'),'gold'),btn('map',t('地圖','Map'),'line'))+
   row(btn('journal',t('探索圖鑑','Journal'),'line'),btn('settings',t('設定及操作','Settings & controls'),'line'))+
   '<a class="sky-back" href="../../">← '+t('遊樂場','Playground')+'</a>'+
   row(btn('photo',t('攝影模式','Photo mode'),'line'),btn('reset',t('回上個泊位','Recover'),'line'),btn('home',t('回主頁','Home'),'dark'))+
   (session?'':cargoList()),close,true)
}


const modesList=()=>[
 ['free',t('自由飛行','Free flight'),t('由現時泊位出發，探索六大地區。','Explore all six regions from your current dock.')],
 ['race',t('極速配送','Time trial'),t('手動挑戰風車、果園、鐘園、海港。','Fly the Orchard, Bell Garden and Bay circuit by hand.')],
 ['daily',t('每日郵差','Daily run'),t('每日指定航線及天氣，以 UTC 為準。','A fixed route and weather each UTC day.')],
 ['endless',t('無盡接單','Endless'),t('連續完成隨機委託，貨損會中斷連擊。','Chain random jobs. Damage breaks your streak.')],
 ['academy',t('飛行學院','Academy'),t('由 C 級到 S+ 級，手動駕駛考取執照。','Earn C to S+ licenses with manual flying.')],
 ['photo',t('攝影模式','Photo'),t('拖動鏡頭，隱藏介面或下載相片。','Orbit, hide the HUD and download a picture.')]
]
function modes(){
  modal('modes',t('飛行模式','Flight modes'),'<div class="grid2">'+modesList().map(([id,n,d])=>box('<h3>'+n+'</h3><p>'+d+'</p>'+btn('mode:'+id,t('進入 →','Enter →'),'sea'))).join('')+'</div>'+row(btn('achievements',t('成就及紀錄','Achievements & records'),'line')))
}
const ranks=['C','B','A','S','S+']
function achievements(){
  const ach=[[t('初次送達','First delivery'),s.delivered,1],[t('輕盈著陸','Soft touch'),s.perfect,10],[t('乘風高手','Ring runner'),s.rings,50],[t('世界旅客','Globetrotter'),s.visited.length,36],[t('天空物流王','Sky courier'),s.mission,60],[t('大收藏家','Collector'),journal.count(),280],[t('傳奇船隊','Fleet'),s.owned.length,12],[t('王牌郵差','Ace'),s.license,5]]
  modal('achievements',t('成就及紀錄','Achievements & records'),box('XP '+s.xp+'　·　'+t('聲望 Lv.','Rank ')+(1+Math.floor(s.xp/200)))+ach.map(([a,b,c])=>box((b>=c?'★　':'☆　')+a+'　'+Math.min(b,c)+' / '+c)).join('')+
  s.friends.map(i=>box(tr(letter(i)))).join('')+Object.entries(s.records).map(([a,b])=>box(esc(a)+'　'+esc(b)+' s')).join(''),modes,true)
}
function exam(){
  modal('exam',t('飛行學院','Academy'),'<p>'+t('手動駕駛，貨物保留 65%。用 W / 搖桿前進，接近泊位放開並下降。','Steer manually and retain 65% integrity. W or stick to fly. Release and descend over the pad.')+'</p>'+
  ranks.map((n,i)=>row(btn('exam:'+i,(s.license>i?'✓ ':'')+n+'　'+t(['起飛與降落','精準降落 · Great','吊掛運輸','風暴急件 · 105 秒','接力夜航 · Perfect'],['Takeoff & landing','Great landing','Sling haul','Storm · 105s','Night relay · Perfect'])[i],s.license===i?'gold':'line',i>s.license))).join(''),modes,true)
}
function challenge(mode,i=0){
  const day=Math.floor(Date.now()/86400000),daily=mode==='daily',test=mode==='academy'
  const to=daily?1+day*7%35:test?[1,2,3,26,14][i]:2
  const id=daily?'UTC '+new Date().toISOString().slice(0,10):test?ranks[i]:'Time trial'
  session={saved:structuredClone(s),id,i,weather:daily?day%9:test?[0,1,4,6,8][i]:0}
  const j={from:0,to,via:daily?[(to+7)%36||1]:test?(i===4?[3,9]:[]):[1,3],good:daily?day%18:test?[0,2,22,17,20][i]:16,story:false,condition:100,elapsed:0,stop:0,pay:0}
  Object.assign(s,{mode,cargo:[j],ship:0,gear:[],mods:{0:[1,1,1,1,1,1]},port:0,time:i===4?720:0})
  f.spawn(0);pick(null);landed=true
  modal('brief',id,box('<h3>'+[0,...j.via,to].map(name).join(' → ')+'</h3>'+tr(item(j).hint)+' · '+distance(j)+' m')+
  '<p>'+t('手動駕駛。對準光柱，減速降落。P 暫停，M 查看航線。','Manual flight. Slow down at the beacon and descend. P pauses, M opens the map.')+'</p>'+row(btn('launch',t('起飛','Launch'),'gold')),mainMenu,true)
}
function finishChallenge(j,grade){
  const {i,id}=session
  const pass=j.condition>=65&&(s.mode!=='academy'||(grade>=[0,2,0,0,3][i]&&(i!==3||j.elapsed<=105)))
  if(pass){
    if(s.mode==='academy')s.license=Math.max(i+1,s.license)
    s.records[id]=Math.min(s.records[id]??Infinity,+j.elapsed.toFixed(2))
  }
  write(key(prefs.slot),{...session.saved,records:s.records,license:s.license})
  modal('result',pass?t('挑戰成功','Success'):t('再試一次','Try again'),box(id+'　'+j.elapsed.toFixed(2)+' s　·　'+Math.ceil(j.condition)+'%　'+grades[grade])+
    row(btn('retry',t('重試','Retry'),'line'),btn('home',t('回主頁','Home'),'gold')),mainMenu,true)
}
const grades=['Rough','Good','Great','Perfect']
function dock(id,grade){
  auto=false;landed=true;s.port=id;nav=null;tracking=null;stops=stops.filter(k=>k!==id)
  region=islands[id].region;weather=forecast()
  if(!s.visited.includes(id))s.visited.push(id)
  let receipts='',sum=s.cash
  for(const j of [...s.cargo]){
    if(next(j)!==id)continue
    if(grade===0)j.condition=Math.max(0,j.condition-12)
    if(j.stop<j.via.length){
      j.stop++;receipts+=box(t('中繼蓋章 → ','Stamped → ')+name(next(j)));continue
    }
    const arrival=closeTrip(j,grade)
    if(!arrival.ready){receipts+=box(t('觀光未完成。原團友留喺艇上，飛過餘下觀景點再泊位。','Tour not finished. Your guests will stay aboard. Visit the remaining lookouts and dock again.'));continue}
    s.cargo.splice(s.cargo.indexOf(j),1)
    if(session)return finishChallenge(j,grade)
    const lines=settlement(s,j,grade,arrival)
    if(j.contract){
      const contract=settleContract(s,j,grade)
      if(contract.completed)lines.push([t('合約完成','Contract completion'),t('合約完成','Contract completion'),contract.bonus])
      else if(contract.stamped)receipts+=box(t('合約已蓋章。到站可取下一程。','Contract stamped. Pick up the next leg here.'))
      else receipts+=box(t('未達合約要求，返回起點可再接呢段。','This leg did not pass inspection. Return to its origin to retry.'))
    }
    if(grade===3)s.perfect++
    receipts+=box('<h3>'+tr(j.transit?j.npc:item(j).name)+'　·　'+(j.trip?t('舒適 ','Comfort ')+Math.ceil(arrival.comfort):Math.ceil(j.condition))+'%</h3>'+
      lines.map(([zh,en,n])=>'<div class="muted">'+t(zh,en)+'<b style="float:right">'+money(n)+'</b></div>').join(''))
    const stars=grade===3&&j.condition>=92?3:grade>0&&j.condition>=65?2:1
    receipts+='<p style="color:#966115;text-align:center">'+'★'.repeat(stars)+'☆'.repeat(3-stars)+'</p>'
    write('sky.medal',Math.max(read('sky.medal',0),stars===3?3:1))
    if(j.thread!=null){
      s.friends.push(j.thread)
      receipts+=box(tr(j.npc)+'　·　'+tr(letter(j.thread)),'main')
    }
    if(j.story&&s.mission===60)receipts+=box(t('六區郵路重新接通。你終於送到爺爺最後一封信。星航者已解鎖！','Six regions reconnected. Grandfather’s last letter arrived. Star Voyager unlocked!'),'main')
  }
  f.spawn(id);sound(receipts?'deliver':'dock');save()
  if(session){toast(receipts?t('中繼完成','Relay stamped'):t('繼續航程','Continue'));landed=false;return}
  if(!receipts)return board()
  modal('result',name(id),box('<h3>'+grades[grade]+'　+'+money(s.cash-sum)+'</h3>'+t('連續配送 × ','Streak × ')+s.combo+'　·　XP '+s.xp,'main')+receipts+
    row(btn('board',t('接單','Jobs'),'line'),btn('launch',s.mode==='endless'?t('下一張單 →','Next job →'):s.cargo.length?t('繼續配送','Continue'):t('自由起飛','Take off'),'gold')),board,true)
}
function launch(){
  if(load()>capacity()||seats()>cabins()){toast(t('超重或超額，請卸載或換艇','Hold or cabin over capacity. Unload or change ship.'));return}
  if(s.mode==='endless'&&!s.cargo.length){
    const jobs=offers(s),j=jobs[s.delivered%jobs.length];s.cargo.push({...j,condition:100,elapsed:0,story:false,stop:0})
  }
  if(landed){f.spawn(s.port);thumbAxis='flight';if(sling())f.pos.y+=3}
  landed=false;fly()
}
function slots(){
  modal('slots',t('生涯存檔','Career saves'),[1,2,3].map(n=>{
    const d=read(key(n))
    return box('<h3>#'+n+'　'+(d?esc(d.mission)+'/60　'+money(d.cash):t('新生涯','New career'))+'</h3>'+btn('slot:'+n,n===prefs.slot?t('使用中','Active'):t('開啟','Open'),'line',n===prefs.slot))
  }).join('')+row(btn('export',t('匯出備份','Export'),'sea'),btn('import',t('匯入空白格','Import to empty slot'),'line'))+'<input id="import" type="file" accept=".json" hidden>',close,true)
  $('import').onchange=async e=>{
    try{
      const file=e.target.files[0]
      if(!file||file.size>200000)throw Error()
      const d=JSON.parse(await file.text(),(k,v)=>{
        if(['__proto__','prototype','constructor'].includes(k)||/[<>]/.test(k)||typeof v==='string'&&/[<>]/.test(v))throw Error()
        return v
      })
      if(d?.version===2)d.crew??=fresh().crew
      if(!valid(d))throw Error()
      const slot=[1,2,3].find(n=>n!==prefs.slot&&!read(key(n)))
      if(!slot)return toast(t('沒有空白格','No empty slot'))
      write(key(slot),d);slots()
    }catch{toast(t('無效存檔','Invalid save'))}
  }
}
function download(url,n){
  const a=document.createElement('a');a.href=url;a.download=n;a.click()
}
function chart(){
  const prior=panel==='board'?board:close
  modal('map',t('航線圖','Flight chart'),'<canvas id="chart" width="1100" height="600"></canvas><div id="loc"></div>'+row(btn('zoomin','＋','line'),btn('zoomout','−','line'),btn('center',t('定位','Center'),'line'),btn('route',t('跟隨貨單','Follow jobs'),'sea'))+
    '<div class="muted">'+t('點選島嶼，再按「＋ 航點」加入最多六站。選「跟隨貨單」清除航點。','Tap an island and add up to six stops. Follow jobs resets the route.')+'</div>'+cargoList(),prior)
  const cv=$('chart'),g=cv.getContext('2d')
  let cx=f.pos.x,cz=f.pos.z,z=1.1,selection=target()?.id??s.port,drag=null
  const X=x=>550+(x-cx)*z,Y=y=>300+(y-cz)*z
  function draw(){
    g.clearRect(0,0,1100,600);g.lineWidth=2;g.strokeStyle='#ffffff60'
    for(let x=-1000;x<2000;x+=100){g.beginPath();g.moveTo(X(x),0);g.lineTo(X(x),600);g.moveTo(0,Y(x));g.lineTo(1100,Y(x));g.stroke()}
    g.beginPath();g.setLineDash([8,7]);g.moveTo(X(f.pos.x),Y(f.pos.z))
    const path=[...(nav==null?[]:[nav]),...stops,...s.cargo.flatMap(j=>[...j.via.slice(j.stop),j.to])]
    for(const k of path)g.lineTo(X(islands[k].x),Y(islands[k].z))
    g.strokeStyle='#d7603f';g.lineWidth=4;g.stroke();g.setLineDash([])
    for(const p of journal.points()){g.fillStyle='#107f80';g.fillRect(X(p.x)-4,Y(p.z)-4,8,8)}
    for(const a of islands){
      let x=X(a.x),y=Y(a.z)
      g.fillStyle=a.id===selection?'#ffca58':s.visited.includes(a.id)?'#107f80':'#fff9ed'
      g.strokeStyle='#193c53';g.beginPath();g.arc(x,y,17,0,Math.PI*2);g.fill();g.stroke()
      g.fillStyle='#193c53';g.font='bold 21px sans-serif';g.textAlign='center'
      if(z>.62||a.id===selection)g.fillText(t(...a.name),x,y-27)
    }
    g.save();g.translate(X(f.pos.x),Y(f.pos.z));g.rotate(-f.yaw);g.fillStyle='#ed6852';g.beginPath();g.moveTo(0,-20);g.lineTo(14,13);g.lineTo(-14,13);g.fill();g.restore()
    const a=islands[selection],d=Math.round(f.pos.distanceTo(point(a)))
    $('loc').innerHTML=row('<span>'+name(selection)+' · '+d+' m · ~'+Math.ceil(d/20)+'s</span>',btn('addStop',t('＋ 航點','＋ Stop'),'line',session!==null||stops.includes(selection)||stops.length>=6||landed&&selection===s.port),btn('go:'+selection,t('導航 →','Navigate →'),'gold',landed&&selection===s.port))+
      (stops.length?row(stops.map(name).join(' → '),btn('undoStop','↶','line'),btn('followStops',t('沿航點飛行','Fly route'),'sea')):'')+
      '<span class="tag">'+t('已探索 ','Discovered ')+s.visited.length+'/36 · '+tr(regions[a.region])+'</span>'
    $('loc').querySelector('[data-act=addStop]').onclick=()=>{nav=null;tracking=null;stops.push(selection);draw()}
    const undo=$('loc').querySelector('[data-act=undoStop]')
    if(undo)undo.onclick=()=>{stops.pop();draw()}
  }
  cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,cx,cz}}
  cv.onpointermove=e=>{if(!drag)return;cx=drag.cx-(e.clientX-drag.x)*1100/cv.clientWidth/z;cz=drag.cz-(e.clientY-drag.y)*600/cv.clientHeight/z;draw()}
  cv.onpointerup=e=>{
    if(!drag)return
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<9){
      const x=cx+(e.offsetX/cv.clientWidth-.5)*1100/z,y=cz+(e.offsetY/cv.clientHeight-.5)*600/z
      const dist=a=>Math.hypot(a.x-x,a.z-y)
      selection=[...islands].sort((a,b)=>dist(a)-dist(b))[0].id;draw()
    }
    drag=null
  }
  cv.onpointercancel=()=>drag=null
  for(const [id,fn] of Object.entries({zoomin:()=>z=Math.min(4,z*1.6),zoomout:()=>z=Math.max(.29,z/1.6),center:()=>{cx=f.pos.x;cz=f.pos.z}}))body.querySelector('[data-act='+id+']').onclick=()=>{fn();draw()}
  const cards=body.querySelectorAll('.ticket')
  let from
  cards.forEach((c,i)=>{c.draggable=true;c.ondragstart=()=>from=i;c.ondragover=e=>e.preventDefault();c.ondrop=e=>{e.preventDefault();if(from!=null){s.cargo.splice(i,0,...s.cargo.splice(from,1));pick(null);save();chart()}}})
  draw()
}


let keys={},stick={x:0,y:0},dx=0,dy=0,lookDrag=null,stickId=null
let thumbAxis='flight'
function resetStick(){
  const held=stickId
  stick.x=stick.y=0;stickId=null
  if(held!==null&&activeThumbSide()&&$('pad').hasPointerCapture(held))$('pad').releasePointerCapture(held)
  $('nub').style.transform=''
}
function resetInput(){
  keys={};dx=dy=0;lookDrag=null
  resetStick()
  for(const b of $('power').children)b.classList.remove('held')
}
function action(id){
  const [a,n]=id.split(':'),i=+n
  switch(a){
    case 'career':
      if(!landed)return fly()
      s.mode='story';region=islands[s.port].region;board();break
    case 'take':take(n);break
    case 'bid-contract':
      if(bidContract(s)){save();board()}break
    case 'goto-contract':{
      const c=activeContract(s)
      if(c){pick(c.route[c.next]);launch()}break
    }
    case 'board':board();break
    case 'launch':launch();break
    case 'returnStory':pick(missions[s.mission].from);launch();break
    case 'settings':settings();break
    case 'home':mainMenu();break
    case 'slots':slots();break
    case 'slot':save();switching=true;write('sky.settings',{...prefs,slot:i});location.reload();break
    case 'export':save();download('data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(s)),'SkyPost-'+prefs.slot+'.json');break
    case 'import':$('import').click();break
    case 'lang':prefs.en=!prefs.en;save();title();if(panel)settings();break
    case 'sound':prefs.sound=!prefs.sound;if(!prefs.sound)bgm.pause();else unlock();save();settings();break
    case 'assist':prefs.assist=!prefs.assist;save();settings();break
    case 'thumb':
      if(coarseTouch.matches&&['off','left','right'].includes(n)){
        prefs.oneHand=n;thumbAxis='flight';write('sky.settings',prefs);settings()
      }
      break
    case 'thumb-axis':
      if(activeThumbSide()&&!panel&&!photo){resetStick();thumbAxis=thumbAxis==='flight'?'lift':'flight';showThumbControls()}
      break
    case 'quality':prefs.quality=(prefs.quality+1)%4;resize();save();settings();break
    case 'garage':case 'office':{
      const prev=panel==='board'?board:close
      modal(a,a==='office'?t('天空郵局','Post office'):t('飛艇工場','Hangar'),'',prev)
      cleanup=shop(context,a);break
    }
    case 'event':
      if(!session&&!landed)journal.interact(n);break
    case 'journal':{
      if(session)return toast(t('挑戰期間暫停探索','Exploration paused in trials'))
      const prev=panel==='board'?board:close
      modal(a,t('探索圖鑑','Field journal'),'',prev);journal.journal(body);break
    }
    case 'modes':modes();break
    case 'achievements':achievements();break
    case 'mode':
      if(n==='academy')return exam()
      if(n==='race'||n==='daily')return challenge(n)
      if(n==='photo'){fly();return action('photo')}
      if(n==='free'&&s.cargo.length)return modal('free',t('自由飛行','Free flight'),'<p>'+t('現有貨物會繼續計時。','Current cargo timers will keep running.')+'</p>'+row(btn('launch',t('照常出發','Fly with cargo'),'gold'),btn('board',t('整理貨單','Manage jobs'),'line')),modes,true)
      s.mode=n;pick(null);launch();break
    case 'exam':challenge('academy',i);break
    case 'retry':{const m=s.mode,k=session.i;mainMenu();challenge(m,k);break}
    case 'followStops':auto=false;launch();break
    case 'go':pick(i);launch();break
    case 'route':pick(null);launch();break
    case 'first':s.cargo.unshift(...s.cargo.splice(i,1));pick(null);save();if(panel==='board')board();else launch();break
    case 'drop':if(!session){s.cargo.splice(i,1);pick(null);save();if(panel==='board')board();else pause()}break
    case 'auto':if(!session){auto=!auto;hud()}break
    case 'pause':pause();break
    case 'resume':close();break
    case 'map':chart();break
    case 'reset':f.spawn(s.port);landed=true;pick(null);session?launch():board();break
    case 'camera':view=(view+1)%4;toast(t(['追尾','遠景','俯視','環繞'],['Chase','Wide','Top','Orbit'])[view]);break
    case 'photo':clear();auto=false;photo=true;view=3;hud();break
    case 'exitphoto':photo=false;view=0;hud();break
    case 'hide':$('north').hidden=true;break
    case 'capture':renderer.render(scene,camera);download(renderer.domElement.toDataURL(),'CloudPost.png');break
  }
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-act]')
  if(!b||b.disabled)return
  sound('click');action(b.dataset.act)
})
const bindings={KeyW:'forward',ArrowUp:'forward',KeyS:'backward',ArrowDown:'backward',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',KeyE:'up',KeyQ:'down',ShiftLeft:'boost',ShiftRight:'boost',Space:'brake'}
addEventListener('keydown',e=>{
  if(e.target.matches('input,textarea,select'))return
  if(e.code==='Escape'||e.code==='KeyP'){
    if(!e.repeat){if(panel)back();else if(photo)action('exitphoto');else if(!home)pause()}
    return
  }
  if(home||panel||photo)return
  if(e.code==='KeyM'&&!e.repeat)chart()
  if(e.code==='KeyC'&&!e.repeat)action('camera')
  if(bindings[e.code]){e.preventDefault();keys[bindings[e.code]]=1;unlock()}
})
addEventListener('keyup',e=>keys[bindings[e.code]]=0)
for(const b of $('power').children){
  const key=b.dataset.key
  b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys[key]=1;b.classList.add('held')}
  b.onlostpointercapture=b.onpointercancel=b.onpointerup=()=>{keys[key]=0;b.classList.remove('held')}
}
$('pad').onpointerdown=e=>{if(stickId!==null)return;stickId=e.pointerId;$('pad').setPointerCapture(stickId);steer(e)}
function steer(e){
  if(e.pointerId!==stickId)return
  const r=$('pad').getBoundingClientRect(),x=e.clientX-r.x-r.width/2,y=e.clientY-r.y-r.height/2
  if(activeThumbSide()){
    const next=thumbDeflection(x,y,r.width*.31)
    stick.x=next.x;stick.y=next.y
  }else{
    const l=Math.max(r.width*.31,Math.hypot(x,y))
    stick.x=x/l;stick.y=-y/l
  }
  $('nub').style.transform='translate('+stick.x*r.width*.31+'px,'+-stick.y*r.width*.31+'px)'
}
$('pad').onpointermove=steer
$('pad').onlostpointercapture=$('pad').onpointercancel=$('pad').onpointerup=e=>{
  if(e.pointerId===stickId)resetStick()
}
coarseTouch.addEventListener?.('change',()=>{
  resetInput();thumbAxis='flight'
  if(!home&&!panel)hud()
})
const resetThumbOnRotation=()=>{if(activeThumbSide())resetInput()}
addEventListener('orientationchange',resetThumbOnRotation)
matchMedia('(orientation: portrait)').addEventListener?.('change',resetThumbOnRotation)
$('drag').onpointerdown=e=>{if(photo)$('north').hidden=false;lookDrag=e.pointerId;$('drag').setPointerCapture(e.pointerId)}
$('drag').onpointermove=e=>{if(e.pointerId===lookDrag){dx+=e.movementX;dy+=e.movementY}}
$('drag').onlostpointercapture=()=>lookDrag=null
function suspend(){
  resetInput();save();bgm.pause();windMusic?.(false);if(volume)volume.gain.value=0
  if(!home&&!photo&&!panel)pause()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend()})
addEventListener('pagehide',suspend);addEventListener('blur',()=>{if(!panel&&!home)suspend()})
function setHTML(id,html){const e=$(id);if(e._html!==html){e.innerHTML=html;e._html=html}}
function showThumbControls(){
  const side=photo?null:activeThumbSide(), axis=$('thumb-axis'), hud=$('hud')
  if(side){hud.dataset.oneHand=side;hud.dataset.thumbMode=thumbAxis}
  else {delete hud.dataset.oneHand;delete hud.dataset.thumbMode}
  axis.hidden=!side
  axis.textContent=thumbAxis==='lift'?t('↕ 升降','↕ Lift'):t('↔ 飛行','↔ Flight')
  axis.setAttribute('aria-pressed',String(thumbAxis==='lift'))
  axis.setAttribute('aria-label',thumbAxis==='lift'?t('升降模式；撳掣切換飛行','Lift mode; tap for Flight'):
    t('飛行模式；撳掣切換升降','Flight mode; tap for Lift'))
  $('power').querySelectorAll('[data-key="up"],[data-key="down"]').forEach(button=>button.hidden=Boolean(side))
}
function hud(){
  for(const id of ['radar','instruments','way','chips','guide','status','power','pad','freight'])$(id).hidden=photo
  showThumbControls()
  $('north').hidden=false
  if(photo){
    setHTML('north',btn('hide',t('隱藏','Hide'))+btn('capture',t('拍攝','Save'))+btn('exitphoto',t('離開','Exit')));return
  }
  setHTML('north',btn('camera',t('鏡頭','Cam'))+btn('pause','Ⅱ'))
  setHTML('chips',btn('map',t('航圖','Map'))+(!session?btn('journal',t('圖鑑','Log')):''))
  const labels=t(['上升','加速','下降','制動'],['Up','Boost','Down','Brake'])
  Array.from($('power').children).forEach((b,i)=>{b.title=labels[i];b.setAttribute('aria-label',labels[i]);if(i===3)b.textContent=t('停','■')})
  counters()
}
function counters(){
  const a=target(),tour=tourPoint(),dest=tracking??tour??(a?point(a):null)
  let text=tr(regions[region])+'　'+clock()
  if(dest){
    const x=dest.x-f.pos.x,z=dest.z-f.pos.z,y=dest.y-f.pos.y
    const angle=Math.atan2(x,-z)+f.yaw
    text='<b style="transform:rotate('+angle+'rad)">↑</b>　'+(tracking?esc(tracking.label):tour?tourLabel():name(a.id))+'　'+Math.round(Math.hypot(x,z))+'m　'+(y>=0?'↑':'↓')+Math.abs(Math.round(y))+'m'
  }
  setHTML('way',text)
  radar($('radar'),f,dest,journal.points())
  const near=dest&&!tracking&&!tour&&Math.hypot(dest.x-f.pos.x,dest.z-f.pos.z)<30
  const windDir=Math.atan2(f.wind.x,-f.wind.z)+f.yaw
  const msg=near?t('下降 ','Descent ')+(-f.vel.y).toFixed(1)+'m/s · '+t('擺幅 ','Swing ')+Math.round(Math.hypot(f.swingX,f.swingZ)*57.3)+'°':
    '<b style="display:inline-block;transform:rotate('+windDir+'rad)">↑</b> '+f.wind.length().toFixed(1)+'m/s '+(75-s.time%75<12&&forecast(13)!==weather?' → '+tr(weatherNames[forecast(13)]):'')
  setHTML('instruments',msg)

  setHTML('status',Math.round(f.pos.y)+' m　'+Math.round(f.vel.length())+' m/s　ϟ '+Math.round(f.energy)+'%　'+tr(weatherNames[weather])+' '+clock())
  setHTML('freight',s.cargo.map(j=>'<span>'+tr(j.transit?j.npc:item(j).name)+'　'+Math.ceil(j.trip?.comfort??j.condition)+'%'+
    (j.trip?.extras?j.trip.kind?' · '+j.trip.seen+'/3':' · ⏱ '+Math.max(0,Math.ceil(j.trip.deadline-j.trip.elapsed))+'s':item(j).limit?'　'+Math.max(0,Math.ceil(item(j).limit-j.elapsed))+'s':'')+'</span>').join('')+
   (session?'<span>'+session.id+'　'+(s.cargo[0]?.elapsed||0).toFixed(1)+'s</span>':''))
  const encounter=!session&&!landed?journal.nearby(f.pos):null
  const controls=landed&&!session?btn('board',t('郵局','Jobs'),'gold'):tracking?btn('route',t('取消追蹤','Untrack')):tour?'<span class="event-hint">'+tourLabel()+' · '+t('慢飛穿越','Slow fly-by')+'</span>':a&&!session?btn('auto',auto?t('接管','Manual'):t('自動領航','Pilot'),auto?'sea':'gold'):!a?btn('map',t('選目的地','Set course'),'gold'):''
  setHTML('guide',(encounter?.action?btn('event:'+encounter.action,encounter.label,'gold'):encounter?'<span class="event-hint">'+encounter.label+'</span>':'')+controls)
}
function buildShip(){
  const sign=JSON.stringify([s.ship,s.mods[s.ship],s.looks[s.ship],s.gear])
  if(signature===sign)return
  signature=sign
  if(ship){
    scene.remove(ship);ship.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()})
  }
  ship=makeShip(s.ship,s.mods[s.ship],s.looks[s.ship],s.gear);scene.add(ship)
}
const gates=new T.InstancedMesh(new T.TorusGeometry(7,.22,6,44),new T.MeshBasicMaterial({color:0x55ffe9}),f.rings.length)
const temp=new T.Object3D()
f.rings.forEach((r,i)=>{temp.position.set(r.x,r.y,r.z);temp.rotation.y=r.yaw;temp.updateMatrix();gates.setMatrixAt(i,temp.matrix)})
scene.add(gates)
const beacon=new T.Group()
const shaft=new T.Mesh(new T.CylinderGeometry(2,4,64,16),new T.MeshBasicMaterial({color:0xffdc46,transparent:true,opacity:.27,depthWrite:false}))
shaft.position.y=32;beacon.add(shaft)
const arrow=new T.Mesh(new T.ConeGeometry(2,3,5),new T.MeshBasicMaterial({color:0xff9a26}))
arrow.rotation.z=Math.PI;beacon.add(arrow);scene.add(beacon)
const sling=()=>s.cargo.some(j=>item(j).rule==='sling')
let lastTick=performance.now(),lastHUD=0,lastSave=0,prevBoost=false
function update(dt){
  const touch=thumbChannels(stick,activeThumbSide()?thumbAxis:'flight')
  const input={turn:touch.turn+(keys.right||0)-(keys.left||0),throttle:touch.throttle+(keys.forward||0)-(keys.backward||0),
    lift:touch.lift+(keys.up||0)-(keys.down||0),boost:!!keys.boost,brake:!!keys.brake}
  if(input.turn||input.throttle||input.lift||input.boost||input.brake){auto=false;landed=false}
  if(auto)landed=false
  if(landed)return
  s.time+=dt;s.day=1+Math.floor((s.time+540)/1440)
  let nearest=Infinity
  for(const a of islands){
    const d=(a.x-f.pos.x)**2+(a.z-f.pos.z)**2
    if(d<nearest){nearest=d;region=a.region}
  }
  const w=forecast()
  if(w!==weather){weather=w;toast(t('天氣轉變 · ','Weather · ')+tr(weatherNames[w]))}
  input.auto=auto
  const r=f.step(dt,input,{ship:ships[s.ship],gear:s.gear,levels:s.mods[s.ship],load:Math.min(1,(load()+seats()*.22)/capacity()),sling:sling(),time:s.time,assist:prefs.assist,weather,target:tracking||tourPoint()?null:target()})
  if(r.boost&&!prevBoost)sound('boost')
  prevBoost=r.boost
  if(r.ring){sound('pickup');s.rings++;toast(t('氣流連鎖 × ','Wind chain × ')+r.chain)}
  if(r.hit>0){sound('bump');toast(t('碰撞！減速並爬升','Impact! Brake and climb'))}
  for(const j of s.cargo){
    const g=item(j),rule=g.rule
    if(w===4||w===5||w===6)j.risk=(j.risk||0)+dt
    if(!input.auto)j.manual=(j.manual||0)+dt
    j.trip??=passengerTrip(j)
    if(j.trip&&tickTrip(j,dt,{roll:f.roll,hit:r.hit,vertical:f.vel.y,speed:f.vel.length(),weather:w,position:f.pos}).checkpoint){
      sound('pickup');toast(t('觀景點已打卡','Lookout visited')+' · '+j.trip.seen+'/'+j.trip.stops.length);save()
    }
    if(j.transit)continue
    const protectedCold=s.gear.includes(0),insulated=s.gear.includes(8)
    let decay=0
    if(rule==='rain'&&[2,6].includes(w)&&!s.gear.includes(1))decay=.65
    if(rule==='plant'&&(w===5||region===3)&&!insulated)decay=.35
    if(rule==='precise'&&Math.abs(f.roll)>.42)decay=.3
    if(rule==='sling')decay=Math.max(0,Math.hypot(f.swingX,f.swingZ)-.45)
    j.elapsed+=dt*(rule==='cold'?(protectedCold?.4:1)*(s.facilities.includes(3)?.65:1):rule==='warm'&&insulated?.5:1)
    if(g.limit&&j.elapsed>g.limit)decay+=.5
    j.condition=Math.max(0,j.condition-dt*decay-r.hit*(['fragile','precise','special'].includes(rule)?1:.35))
  }
  if(!session){
    tickOffice(s,dt)
    journal.update(dt,f.pos,dayTime(),s.time,weather,f.vel.length())
    if(tracking?.encounter){tracking=journal.activePoint();if(tracking)tracking.encounter=true}
    if(tracking&&!journal.points().some(p=>p.x===tracking.x&&p.z===tracking.z)&&f.pos.distanceTo(tracking)<18)tracking=null
    if(s.time-lastSave>6){lastSave=s.time;save()}
  }
  if(r.dock!==null)dock(r.dock,r.grade)
}
function draw(now){
  const dt=Math.min(.15,Math.max(0,(now-lastTick)/1000));lastTick=now
  windMusic?.(prefs.sound&&!home&&!panel&&!photo,region,f.vel.length(),weather)
  if(audio)bgm.volume=home?.24:.065
  if(panel){if(volume)volume.gain.value=0;return}
  elapsed+=dt
  buildShip()
  if(!home&&!panel&&!photo)update(dt)
  drawDispatch(elapsed,photo?0:dt)
  if(volume){
    volume.gain.value=(!panel&&!home&&!photo&&prefs.sound)?.03:0
    osc.frequency.value=70+s.ship*3+f.vel.length()*2
  }
  const a=target(),tour=tourPoint()
  beacon.visible=!home&&!photo&&!!(tracking||tour||a)
  if(beacon.visible){beacon.position.copy(tracking??tour??point(a));arrow.position.y=10+Math.sin(elapsed*3)}
  gates.visible=!home&&!photo
  if(home||session)journal.visible(false)
  const speed=f.vel.length()
  ship.userData.update({time:elapsed,dt,speed,boost:!home&&f.boosting,load:load()/capacity(),sling:!home&&sling(),swingX:f.swingX,swingZ:f.swingZ})
  if(home){
    const narrow=camera.aspect<1
    const cx=narrow?0:4.7,cz=34
    ship.position.set(cx,14+.28*Math.sin(elapsed),cz)
    ship.rotation.set(.03*Math.sin(elapsed),1.13+.10*Math.sin(.22*elapsed),-.045,'YXZ')
    const dist=narrow?10.5/camera.aspect:Math.max(15,22/camera.aspect)
    camera.position.set(0,19,cz+dist);camera.lookAt(narrow?0:cx-camera.aspect*dist*.253,narrow?16.2:16.1,cz)
    world({pos:ship.position,time:elapsed,hour:10,weather:0,quality:quality(),level:s.level,branches:s.branches})
  }else{
    ship.position.copy(f.pos);ship.rotation.set(f.pitch,f.yaw,f.roll,'YXZ')
    f.camera(camera,view,dx,dy,dt);dx=dy=0
    world({pos:f.pos,time:s.time,hour:dayTime(),weather,quality:quality(),level:s.level,branches:s.branches})
    if(!photo&&now-lastHUD>130){counters();lastHUD=now}
  }
  renderer.render(scene,camera)
}
title();buildShip();draw(performance.now());$('loading').hidden=true
renderer.setAnimationLoop(draw)
